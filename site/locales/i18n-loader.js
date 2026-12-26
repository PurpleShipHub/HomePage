/**
 * i18n Dynamic Loader
 * - 선택한 언어 파일 한 개만 동적으로 로드합니다.
 * - localStorage/sessionStorage 접근은 모두 예외 처리된 safeStorage를 거칩니다.
 * - "Auto"는 수동 설정을 지우고 navigator.languages로 다시 감지합니다.
 * - 로드 실패 시 en으로 대체하고, 그것도 실패하면 현재 화면(HTML 기본값 또는 직전 언어)을 그대로 둡니다.
 * - 여러 요청이 겹치면 마지막 요청만 화면에 반영합니다.
 * - 언어 선택 모드(Auto/수동)는 메모리에 두고, 마지막 요청의 언어를 실제로 불러온 뒤에만 확정합니다.
 *   저장소 쓰기는 최선 노력이며, 실패해도 현재 페이지의 선택 모드는 유지됩니다. (setLanguage 주석 참고)
 * - 번역 문자열은 textContent / setAttribute로만 적용합니다. (innerHTML 사용 안 함)
 *
 * 화면 반영 후 document에 'i18n:applied' 이벤트(detail: { language, requested, auto, fallback, source })를,
 * 반영할 언어를 하나도 불러오지 못하면 'i18n:error' 이벤트를 보냅니다.
 */
(() => {
  'use strict';

  const SUPPORTED_LANGUAGES = ['ko', 'en', 'zh', 'ja', 'es', 'fr', 'de', 'ru', 'ar', 'hi', 'vi'];
  const DEFAULT_LANGUAGE = 'ko';   // 브라우저 언어를 지원하지 않을 때 사용할 언어
  const FALLBACK_LANGUAGE = 'en';  // 요청한 언어 파일을 불러오지 못했을 때 시도할 언어
  const STORAGE_KEY = 'preferred-language';
  const RTL_LANGUAGES = ['ar'];
  const OG_LOCALES = {
    ko: 'ko_KR', en: 'en_US', zh: 'zh_CN', ja: 'ja_JP', es: 'es_ES', fr: 'fr_FR',
    de: 'de_DE', ru: 'ru_RU', ar: 'ar_AR', hi: 'hi_IN', vi: 'vi_VN'
  };
  const LANGUAGE_NAMES = {
    ko: '한국어', en: 'English', zh: '中文', ja: '日本語', es: 'Español', fr: 'Français',
    de: 'Deutsch', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', vi: 'Tiếng Việt'
  };

  /* ---------------------------------------------------------------
   * Safe storage: 저장소가 막힌 환경(사생활 보호 모드, 쿠키 차단 등)에서도
   * 예외를 밖으로 던지지 않습니다. window.localStorage 접근 자체도 예외가 날 수 있습니다.
   * ------------------------------------------------------------- */
  function createSafeStorage(areaName) {
    const area = () => {
      try { return window[areaName] || null; } catch (_) { return null; }
    };
    return {
      get(key) {
        try { const s = area(); return s ? s.getItem(key) : null; } catch (_) { return null; }
      },
      set(key, value) {
        try { const s = area(); if (!s) return false; s.setItem(key, String(value)); return true; } catch (_) { return false; }
      },
      remove(key) {
        try { const s = area(); if (!s) return false; s.removeItem(key); return true; } catch (_) { return false; }
      }
    };
  }

  const safeStorage = {
    local: createSafeStorage('localStorage'),
    session: createSafeStorage('sessionStorage')
  };

  /* ---------------------------------------------------------------
   * 언어 감지
   * ------------------------------------------------------------- */
  function normalizeLanguage(code) {
    if (!code) return null;
    const base = String(code).trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED_LANGUAGES.indexOf(base) !== -1 ? base : null;
  }

  /** 브라우저 선호 언어 목록(navigator.languages)에서 지원하는 첫 언어 */
  function detectBrowserLanguage() {
    const candidates = [];
    try {
      if (navigator.languages && navigator.languages.length) {
        for (let i = 0; i < navigator.languages.length; i += 1) candidates.push(navigator.languages[i]);
      }
      if (navigator.language) candidates.push(navigator.language);
    } catch (_) { /* navigator 접근 실패는 무시 */ }
    for (let i = 0; i < candidates.length; i += 1) {
      const lang = normalizeLanguage(candidates[i]);
      if (lang) return lang;
    }
    return DEFAULT_LANGUAGE;
  }

  /* ---------------------------------------------------------------
   * 언어 선택 모드 (메모리 상태)
   * - manualLanguage: 사용자가 직접 고른 언어, null이면 Auto.
   * - 페이지 로드 시 저장소에서 한 번 읽고, 이후에는 이 메모리 값을 기준으로 판단합니다.
   * - 저장소가 막혀 쓰기가 실패해도 현재 페이지에서는 수동 선택이 수동으로 표시됩니다.
   * ------------------------------------------------------------- */
  let manualLanguage = normalizeLanguage(safeStorage.local.get(STORAGE_KEY));

  /** 사용자가 직접 고른 언어 (없으면 null = Auto) */
  function getManualLanguage() {
    return manualLanguage;
  }

  function isAutoMode() {
    return !manualLanguage;
  }

  /** 선택 모드를 확정합니다. lang이 null이면 Auto. 메모리 상태는 저장 성공 여부와 관계없이 바뀝니다. */
  function commitSelection(lang) {
    manualLanguage = normalizeLanguage(lang);
    if (manualLanguage) safeStorage.local.set(STORAGE_KEY, manualLanguage);
    else safeStorage.local.remove(STORAGE_KEY);
  }

  /** 수동 설정이 있으면 그 언어, 없으면 브라우저 언어 */
  function detectLanguage() {
    return getManualLanguage() || detectBrowserLanguage();
  }

  /* ---------------------------------------------------------------
   * 번역 파일 로드 (언어별 캐시, 실패한 요청은 캐시에서 제거해 재시도 허용)
   * ------------------------------------------------------------- */
  const cache = new Map();

  function fetchTranslations(lang) {
    if (cache.has(lang)) return cache.get(lang);
    const request = fetch(`/locales/${lang}.json`, { credentials: 'same-origin' })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status} (${lang}.json)`);
        return response.json();
      })
      .then((data) => {
        if (!data || typeof data !== 'object') throw new Error(`Invalid locale data (${lang}.json)`);
        return data;
      });
    cache.set(lang, request);
    request.catch(() => { if (cache.get(lang) === request) cache.delete(lang); });
    return request;
  }

  /** 요청 언어 → en 순서로 시도. 둘 다 실패하면 null */
  async function loadWithFallback(lang) {
    const chain = lang === FALLBACK_LANGUAGE ? [lang] : [lang, FALLBACK_LANGUAGE];
    for (let i = 0; i < chain.length; i += 1) {
      try {
        const translations = await fetchTranslations(chain[i]);
        return { language: chain[i], translations };
      } catch (error) {
        console.warn(`[i18n] ${chain[i]}.json 로드 실패`, error);
      }
    }
    return null;
  }

  /* ---------------------------------------------------------------
   * 키 해석
   * ------------------------------------------------------------- */
  let currentTranslations = null;
  let currentLanguage = null;  // 실제로 화면에 반영된 언어 (null = HTML 기본값)
  let currentApp = null;       // 앱 네임스페이스 (예: 'movit', 'stampit')
  let requestSeq = 0;

  function getNestedValue(obj, path) {
    return String(path).split('.').reduce(
      (current, key) => (current && typeof current === 'object' ? current[key] : undefined),
      obj
    );
  }

  /** 앱 네임스페이스를 먼저 찾고, 없으면 루트에서 찾습니다. 없으면 null */
  function resolveKey(key, app) {
    if (!currentTranslations || !key) return null;
    const scopeName = app === undefined ? currentApp : app;
    if (scopeName) {
      const scope = currentTranslations[scopeName];
      if (scope && typeof scope === 'object') {
        const scopedKey = key.indexOf(scopeName + '.') === 0 ? key.slice(scopeName.length + 1) : key;
        const scoped = getNestedValue(scope, scopedKey);
        if (typeof scoped === 'string' && scoped) return scoped;
      }
    }
    const value = getNestedValue(currentTranslations, key);
    return typeof value === 'string' && value ? value : null;
  }

  /** 하위 호환용: 값이 없으면 키를 그대로 반환 */
  function getTranslation(app, key) {
    const value = resolveKey(key, app || null);
    return value === null ? key : value;
  }

  /** 현재 언어의 번역 문자열 (없으면 null) */
  function t(key) {
    return resolveKey(key);
  }

  /* ---------------------------------------------------------------
   * 화면 반영
   * ------------------------------------------------------------- */
  const defaultTexts = new WeakMap();

  function applyTranslations(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((element) => {
      if (!defaultTexts.has(element)) defaultTexts.set(element, element.textContent);
      const value = resolveKey(element.getAttribute('data-i18n'));
      if (value) {
        element.textContent = value;
      } else {
        // 이번 언어에 키가 없으면 이전 언어 문구가 남지 않도록 HTML 기본 문구로 되돌립니다.
        const fallbackText = defaultTexts.get(element);
        if (typeof fallbackText === 'string' && element.textContent !== fallbackText) {
          element.textContent = fallbackText;
        }
      }
    });
    scope.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
      const value = resolveKey(element.getAttribute('data-i18n-aria-label'));
      if (value) element.setAttribute('aria-label', value);
    });
  }

  const html = document.documentElement;
  const ORIGINAL_LANGUAGE = normalizeLanguage(html.getAttribute('lang')) || DEFAULT_LANGUAGE;
  let originalMeta = null;

  function captureOriginalMeta() {
    if (originalMeta) return;
    const description = document.querySelector('meta[name="description"]');
    originalMeta = {
      title: document.title,
      description: description ? description.getAttribute('content') : null
    };
  }

  /** <html data-i18n-title="a.b c.d"> 처럼 공백으로 구분한 키들을 " - "로 연결 */
  function composeFromKeys(spec) {
    if (!spec) return null;
    const keys = spec.split(/\s+/).filter(Boolean);
    if (!keys.length) return null;
    const parts = keys.map((key) => resolveKey(key));
    if (parts.some((part) => !part)) return null;
    return parts.join(' - ');
  }

  /**
   * html lang/dir, og:locale, 문서 제목과 설명을 실제 반영된 언어로 맞춥니다.
   * 모든 언어가 같은 URL을 쓰므로 canonical과 hreflang은 바꾸지 않습니다.
   */
  function updateDocumentMeta(lang) {
    html.setAttribute('lang', lang);
    html.setAttribute('dir', RTL_LANGUAGES.indexOf(lang) !== -1 ? 'rtl' : 'ltr');

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale && OG_LOCALES[lang]) ogLocale.setAttribute('content', OG_LOCALES[lang]);

    captureOriginalMeta();
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (lang === ORIGINAL_LANGUAGE) {
      document.title = originalMeta.title;
      if (descriptionMeta && originalMeta.description !== null) {
        descriptionMeta.setAttribute('content', originalMeta.description);
      }
      return;
    }
    document.title = composeFromKeys(html.getAttribute('data-i18n-title')) || originalMeta.title;
    if (descriptionMeta) {
      const description = composeFromKeys(html.getAttribute('data-i18n-description'));
      descriptionMeta.setAttribute('content', description || originalMeta.description || '');
    }
  }

  function dispatch(name, detail) {
    try {
      document.dispatchEvent(new CustomEvent(name, { detail }));
    } catch (_) { /* 오래된 브라우저 */ }
  }

  /* ---------------------------------------------------------------
   * 언어 변경
   * ------------------------------------------------------------- */
  /*
   * 선택 확정 정책: 선택 모드(메모리 + preferred-language)는 로드가 끝난 뒤에만 바꿉니다.
   * - 더 늦게 시작한 요청이 있으면(seq !== requestSeq) 이 요청은 아무것도 바꾸지 않습니다.
   * - 요청 언어와 en이 모두 실패하면 저장값·선택 모드·화면을 모두 그대로 둡니다.
   * - 'auto' 요청: 언어를 불러오면(en 폴백 포함) Auto로 확정하고 저장값을 지웁니다.
   *   Auto는 "브라우저 언어, 불러오지 못하면 en"이므로 폴백되어도 표시와 어긋나지 않습니다.
   * - 사용자 수동 선택(source === 'user'): 실제로 화면에 반영된 언어를 수동 설정으로 확정합니다.
   *   요청 언어가 실패해 en으로 대체되면 en을 저장하고 메뉴도 English로 표시합니다.
   *   요청 언어가 적용된 것처럼 표시하지 않으며, 원하는 언어는 다시 고르면 됩니다.
   * - 초기화(source === 'init')와 API(source === 'api')의 특정 언어 요청은 선택 모드를 바꾸지 않습니다.
   *   초기화 때 저장된 언어가 실패해 en으로 대체되면 저장값은 그대로 두어 다음 방문 때 다시 시도하고,
   *   메뉴는 실제로 반영된 언어(en)를 표시합니다.
   */
  async function setLanguage(requested, source) {
    const wantsAuto = requested === 'auto';
    const target = wantsAuto ? detectBrowserLanguage() : (normalizeLanguage(requested) || DEFAULT_LANGUAGE);

    const seq = ++requestSeq;
    const result = await loadWithFallback(target);

    // 더 늦게 시작한 요청이 있으면 이 결과는 버립니다. (선택 모드도 바꾸지 않음)
    if (seq !== requestSeq) {
      return { applied: false, stale: true, language: currentLanguage, requested: target };
    }

    if (!result) {
      // en까지 실패: 저장값·선택 모드·화면·문서 언어·버튼을 모두 현재 상태 그대로 둡니다.
      const detail = { language: currentLanguage, requested: target, auto: isAutoMode(), source };
      dispatch('i18n:error', detail);
      return Object.assign({ applied: false }, detail);
    }

    if (wantsAuto) commitSelection(null);
    else if (source === 'user') commitSelection(result.language);

    currentTranslations = result.translations;
    currentLanguage = result.language;
    updateDocumentMeta(result.language);
    applyTranslations(document);

    const detail = {
      language: result.language,
      requested: target,
      auto: isAutoMode(),
      fallback: result.language !== target,
      source
    };
    dispatch('i18n:applied', detail);

    // 사용자가 직접 바꾼 경우에만 GA 이벤트 전송 (첫 페이지 로드에서는 보내지 않음)
    if (source === 'user' && typeof window.gtag === 'function') {
      try { window.gtag('event', 'language_change', { language: result.language }); } catch (_) { /* 무시 */ }
    }

    return Object.assign({ applied: true }, detail);
  }

  /**
   * @param {string} lang - 언어 코드 또는 'auto'
   * @param {string|{app?: string, source?: 'user'|'api'}} [options] - 하위 호환을 위해 앱 이름 문자열도 허용
   */
  function changeLanguage(lang, options) {
    let source = 'api';
    if (typeof options === 'string') {
      currentApp = options || null;
    } else if (options && typeof options === 'object') {
      if (options.app !== undefined) currentApp = options.app || null;
      if (options.source) source = options.source;
    }
    return setLanguage(lang, source);
  }

  /**
   * 초기화: 저장된 수동 설정 또는 브라우저 언어를 적용합니다. (저장하지 않음, GA 이벤트 없음)
   * @param {string} [app] - 앱 네임스페이스. 생략하면 <body data-i18n-app>를 사용합니다.
   */
  function initI18n(app) {
    if (typeof app === 'string' && app) {
      currentApp = app;
    } else if (!currentApp && document.body) {
      currentApp = document.body.getAttribute('data-i18n-app') || null;
    }
    return setLanguage(detectLanguage(), 'init');
  }

  /** 하위 호환: 번역 데이터 객체를 반환 (en 폴백 포함, 모두 실패하면 예외) */
  async function loadLanguage(lang) {
    const result = await loadWithFallback(normalizeLanguage(lang) || DEFAULT_LANGUAGE);
    if (!result) throw new Error(`Failed to load language: ${lang}`);
    return result.translations;
  }

  window.safeStorage = safeStorage;
  window.i18n = {
    init: initI18n,
    changeLanguage,
    detectLanguage,
    detectBrowserLanguage,
    isAutoMode,
    getCurrentLanguage: () => currentLanguage,
    getTranslation,
    t,
    apply: applyTranslations,
    loadLanguage,
    normalizeLanguage,
    SUPPORTED_LANGUAGES: SUPPORTED_LANGUAGES.slice(),
    LANGUAGE_NAMES: Object.assign({}, LANGUAGE_NAMES)
  };
})();
