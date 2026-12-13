/**
 * Purpleship common page script (모든 페이지 공통, defer로 로드)
 *
 * 초기화 순서 — 각 단계는 서로 독립적으로 예외 처리됩니다.
 *   1) 언어 메뉴 · 모바일 메뉴 · 헤더 스크롤 상태 · 헤더 넘침 감지
 *   2) 페이지 UI: 개인정보 상세 펼치기, URL/이메일 링크화, 후원 클릭 추적
 *   3) 번역 로드(i18n) → 완료(성공/실패 무관) 후 스크롤 표시 효과 활성화
 *   4) WebGL 배경 (마지막. WebGL이 없거나 셰이더가 실패해도 나머지 기능은 그대로 동작)
 *
 * 페이지별 설정은 data 속성으로 전달합니다.
 *   <body data-i18n-app="movit">            앱 번역 네임스페이스
 *   <html data-i18n-title="..." data-i18n-description="...">  언어 전환 시 문서 제목/설명 키 (i18n-loader.js)
 *   [data-linkify]                          하위 [data-i18n] 요소의 URL·이메일을 링크로 표시
 *   .nav-donation-btn[data-ga-label]        후원 클릭 GA 라벨
 */
(() => {
  'use strict';

  const doc = document;
  const root = doc.documentElement;

  const LANGUAGE_NAMES = {
    ko: '한국어', en: 'English', zh: '中文', ja: '日本語', es: 'Español', fr: 'Français',
    de: 'Deutsch', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', vi: 'Tiếng Việt'
  };

  function safely(label, fn) {
    try {
      return fn();
    } catch (error) {
      console.error(`[common] ${label} 초기화 실패`, error);
      return undefined;
    }
  }

  const reducedMotionQuery = (() => {
    try { return window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null; } catch (_) { return null; }
  })();
  const prefersReducedMotion = () => !!(reducedMotionQuery && reducedMotionQuery.matches);

  function onMediaChange(query, handler) {
    if (!query) return;
    if (typeof query.addEventListener === 'function') query.addEventListener('change', handler);
    else if (typeof query.addListener === 'function') query.addListener(handler);
  }

  function i18nApi() {
    return window.i18n && typeof window.i18n === 'object' ? window.i18n : null;
  }

  function isDisplayed(element) {
    return !!element && window.getComputedStyle(element).display !== 'none';
  }

  /* =================================================================
   * 1-a) 언어 메뉴 (menu button 패턴)
   *      aria-haspopup / aria-expanded / aria-controls, 방향키 이동,
   *      Escape로 닫고 버튼으로 포커스 복귀, 바깥 클릭 시 닫기
   * ================================================================= */
  function initLanguageMenu() {
    const button = doc.getElementById('langBtn');
    const menu = doc.getElementById('langMenu');
    const label = doc.getElementById('langLabel');
    if (!button || !menu) return;

    const items = Array.prototype.slice.call(menu.querySelectorAll('button[data-lang]'));

    button.type = 'button';
    button.setAttribute('aria-haspopup', 'menu');
    button.setAttribute('aria-controls', menu.id);
    button.setAttribute('aria-expanded', 'false');
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-labelledby', button.id);
    items.forEach((item) => {
      const code = item.getAttribute('data-lang');
      item.type = 'button';
      item.setAttribute('role', 'menuitemradio');
      item.tabIndex = -1;
      if (code && code !== 'auto') item.setAttribute('lang', code);
    });

    const isOpen = () => !menu.hidden;
    const focusItem = (index) => {
      if (!items.length) return;
      items[(index + items.length) % items.length].focus();
    };
    const checkedIndex = () => {
      const index = items.findIndex((item) => item.getAttribute('aria-checked') === 'true');
      return index === -1 ? 0 : index;
    };

    function open(focusTarget) {
      menu.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      if (focusTarget === 'last') focusItem(items.length - 1);
      else if (focusTarget === 'first') focusItem(0);
      else focusItem(checkedIndex());
    }

    function close(returnFocus) {
      if (!isOpen()) return;
      menu.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (returnFocus) button.focus();
    }

    button.addEventListener('click', () => {
      if (isOpen()) close(false);
      else open('checked');
    });

    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); open('first'); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); open('last'); }
    });

    menu.addEventListener('keydown', (event) => {
      const index = items.indexOf(doc.activeElement);
      switch (event.key) {
        case 'ArrowDown': event.preventDefault(); focusItem(index + 1); break;
        case 'ArrowUp': event.preventDefault(); focusItem(index - 1); break;
        case 'Home': event.preventDefault(); focusItem(0); break;
        case 'End': event.preventDefault(); focusItem(items.length - 1); break;
        case 'Tab': close(false); break;
        default: break;
      }
    });

    // Escape: 언어 메뉴가 열려 있으면 먼저 닫고 버튼으로 포커스 복귀 (모바일 메뉴 Escape보다 우선)
    doc.addEventListener('keydown', (event) => {
      if ((event.key === 'Escape' || event.key === 'Esc') && isOpen()) {
        event.preventDefault();
        event.stopImmediatePropagation();
        close(true);
      }
    });

    // 바깥 클릭 시 닫기
    doc.addEventListener('click', (event) => {
      if (isOpen() && !menu.contains(event.target) && !button.contains(event.target)) close(false);
    });

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const lang = item.getAttribute('data-lang');
        close(true);
        const api = i18nApi();
        if (api && typeof api.changeLanguage === 'function') {
          Promise.resolve(api.changeLanguage(lang, { source: 'user' }))
            .then(sync)
            .catch((error) => console.error('[common] 언어 변경 실패', error));
        }
      });
    });

    // 버튼 라벨과 선택 상태는 "실제로 반영된 언어" 기준으로 맞춥니다.
    // Auto/수동 여부는 i18n의 메모리 선택 모드(isAutoMode)를 따르므로 저장소가 막혀도 수동 선택이 유지됩니다.
    function sync() {
      const api = i18nApi();
      const names = (api && api.LANGUAGE_NAMES) || LANGUAGE_NAMES;
      const applied = (api && api.getCurrentLanguage && api.getCurrentLanguage()) ||
        String(root.getAttribute('lang') || 'ko').toLowerCase().split('-')[0];
      const auto = api && api.isAutoMode ? api.isAutoMode() : true;
      if (label) {
        label.textContent = names[applied] || 'Auto';
        label.setAttribute('lang', applied);
      }
      items.forEach((item) => {
        const code = item.getAttribute('data-lang');
        const checked = code === 'auto' ? auto : (!auto && code === applied);
        item.setAttribute('aria-checked', String(checked));
      });
    }

    sync();
    doc.addEventListener('i18n:applied', sync);
    doc.addEventListener('i18n:error', sync);
  }

  /* =================================================================
   * 1-b) 모바일(햄버거) 메뉴
   * ================================================================= */
  let closeMobileMenu = () => {};

  function initMobileMenu() {
    const burger = doc.querySelector('.nav-burger');
    if (!burger) return;
    const panel = doc.getElementById(burger.getAttribute('aria-controls') || 'mobileMenu');
    if (!panel) return;

    burger.type = 'button';
    const isOpen = () => burger.getAttribute('aria-expanded') === 'true';
    const setOpen = (open, returnFocus) => {
      burger.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
      if (!open && returnFocus) burger.focus();
    };
    closeMobileMenu = () => { if (isOpen()) setOpen(false, false); };

    burger.addEventListener('click', () => setOpen(!isOpen(), false));
    panel.addEventListener('click', (event) => {
      if (event.target.closest && event.target.closest('a')) setOpen(false, false);
    });
    doc.addEventListener('keydown', (event) => {
      if ((event.key === 'Escape' || event.key === 'Esc') && isOpen()) setOpen(false, true);
    });
    doc.addEventListener('click', (event) => {
      if (isOpen() && !panel.contains(event.target) && !burger.contains(event.target)) setOpen(false, false);
    });

    // 화면이 넓어져 햄버거가 사라지면 열린 메뉴도 닫습니다.
    let scheduled = false;
    window.addEventListener('resize', () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        if (isOpen() && !isDisplayed(burger)) setOpen(false, false);
      });
    });
  }

  /* =================================================================
   * 1-c) 헤더 스크롤 상태 + 배경 캔버스 페이드
   * ================================================================= */
  function initNavScroll() {
    const nav = doc.querySelector('.main-nav');
    const canvas = doc.getElementById('bgCanvas');
    if (!nav && !canvas) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      if (nav) nav.classList.toggle('scrolled', y > 50);
      if (canvas) canvas.style.opacity = String(Math.max(0.3, 0.7 - y / 2000));
    };
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  /* =================================================================
   * 1-d) 헤더 넘침 감지: 번역 문구가 길어 메뉴가 한 줄에 들어가지 않으면
   *      (예: 769~1024px의 프랑스어 정책 메뉴) 햄버거 메뉴로 전환합니다.
   *      JS가 꺼져 있으면 기존처럼 메뉴가 그대로 보입니다.
   * ================================================================= */
  function initNavOverflow() {
    const nav = doc.querySelector('.main-nav');
    const container = nav && nav.querySelector('.nav-container');
    const menu = nav && nav.querySelector('.nav-menu');
    const burger = nav && nav.querySelector('.nav-burger');
    if (!container || !menu || !burger) return;

    let scheduled = false;
    const measure = () => {
      scheduled = false;
      nav.classList.remove('nav-overflow');
      if (!isDisplayed(menu)) return; // 이미 CSS(모바일)에서 접힌 상태
      if (container.scrollWidth > container.clientWidth + 1) nav.classList.add('nav-overflow');
      if (!isDisplayed(burger)) closeMobileMenu();
    };
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(measure);
    };

    window.addEventListener('resize', schedule);
    doc.addEventListener('i18n:applied', schedule);
    if (doc.fonts && doc.fonts.ready && typeof doc.fonts.ready.then === 'function') {
      doc.fonts.ready.then(schedule, () => {});
    }
    schedule();
  }

  /* =================================================================
   * 2-a) 개인정보처리방침 서비스별 상세 펼치기
   *      상태(open)에서 번역 키를 정하므로 언어를 바꿔도 문구와 aria-expanded가 일치합니다.
   * ================================================================= */
  function initServiceToggles() {
    const toggles = doc.querySelectorAll('.toggle-service');
    if (!toggles.length) return;

    const OPEN_KEY = 'privacyPage.section8.collapseDetails';    // 펼친 상태 → "접기"
    const CLOSED_KEY = 'privacyPage.section8.toggleDetails';    // 접힌 상태 → "자세히 보기"
    const defaults = {};
    toggles.forEach((button) => {
      const key = button.getAttribute('data-i18n');
      if (key && !defaults[key]) defaults[key] = button.textContent.trim();
    });

    const sync = (button, block) => {
      const open = block.classList.contains('open');
      const key = open ? OPEN_KEY : CLOSED_KEY;
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('data-i18n', key);
      const api = i18nApi();
      const text = (api && typeof api.t === 'function' && api.t(key)) || defaults[key];
      if (text) button.textContent = text;
    };

    toggles.forEach((button) => {
      const block = button.closest('.service-block');
      if (!block) return;
      const details = block.querySelector('.service-details');
      if (details) {
        if (!details.id) details.id = `${block.id || 'service'}Details`;
        button.setAttribute('aria-controls', details.id);
      }
      button.type = 'button';
      sync(button, block);
      button.addEventListener('click', () => {
        block.classList.toggle('open');
        sync(button, block);
      });
    });
  }

  /* =================================================================
   * 2-b) URL · 이메일 링크화 (안전)
   *      textContent로 이미 들어간 문자열을 잘라 텍스트 노드와 <a>만 만듭니다.
   *      http(s) URL, 이메일(mailto:), 알려진 최상위 도메인의 도메인 이름만 링크로 만들고
   *      나머지 문자는 모두 텍스트 노드로 남습니다. (innerHTML 사용 안 함)
   * ================================================================= */
  const LINK_PATTERN = new RegExp(
    [
      // 1: http(s) URL — ASCII URL 문자만 허용 (한글 조사·전각 괄호에서 끝남)
      '(https?:\\/\\/[A-Za-z0-9\\-._~:/?#@!$&*+,;=%]+)',
      // 2: 이메일
      '([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\\.[A-Za-z0-9-]+)*\\.[A-Za-z]{2,})',
      // 3: 도메인 이름 (예: paddle.net, privacy.kisa.or.kr)
      '((?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?\\.)+(?:com|net|org|io|kr))(?![A-Za-z0-9-])'
    ].join('|'),
    'g'
  );
  const SITE_HOSTS = ['purpleship.io', 'www.purpleship.io'];

  function safeHttpUrl(raw) {
    try {
      const url = new URL(raw);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url : null;
    } catch (_) {
      return null;
    }
  }

  function linkifyElement(element) {
    if (element.children.length) return; // 이미 링크화되었거나 하위 요소가 있는 경우
    if (element.closest('a, button, script, style, textarea')) return;
    const text = element.textContent;
    if (!text || (text.indexOf('.') === -1 && text.indexOf('@') === -1)) return;

    const fragment = doc.createDocumentFragment();
    let lastIndex = 0;
    let found = false;
    let match;
    LINK_PATTERN.lastIndex = 0;

    while ((match = LINK_PATTERN.exec(text)) !== null) {
      const start = match.index;
      let visible = match[0];
      let href = null;
      let external = true;

      if (match[1]) {
        visible = visible.replace(/[.,;:!?]+$/, '');
        const url = safeHttpUrl(visible);
        if (url) { href = url.href; external = SITE_HOSTS.indexOf(url.hostname) === -1; }
      } else if (match[2]) {
        href = `mailto:${visible}`;
        external = false;
      } else if (match[3]) {
        const previous = start > 0 ? text.charAt(start - 1) : '';
        if (!/[A-Za-z0-9@._/-]/.test(previous)) {
          const url = safeHttpUrl(`https://${visible}`);
          if (url) { href = url.href; external = SITE_HOSTS.indexOf(url.hostname) === -1; }
        }
      }

      if (!href || !visible) continue;
      if (start > lastIndex) fragment.appendChild(doc.createTextNode(text.slice(lastIndex, start)));
      const anchor = doc.createElement('a');
      anchor.href = href;
      anchor.textContent = visible;
      anchor.className = 'auto-link';
      if (external) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }
      fragment.appendChild(anchor);
      lastIndex = start + visible.length;
      found = true;
    }

    if (!found) return;
    if (lastIndex < text.length) fragment.appendChild(doc.createTextNode(text.slice(lastIndex)));
    while (element.firstChild) element.removeChild(element.firstChild);
    element.appendChild(fragment);
  }

  function linkifyAll() {
    doc.querySelectorAll('[data-linkify] [data-i18n], [data-i18n][data-linkify]').forEach((element) => {
      safely('linkify element', () => linkifyElement(element));
    });
  }

  function initLinkify() {
    linkifyAll(); // 번역 로드 실패 시에도 HTML 기본 문구의 링크가 동작하도록
    doc.addEventListener('i18n:applied', linkifyAll);
  }

  /* =================================================================
   * 2-c) 후원 버튼 클릭 추적
   * ================================================================= */
  function initDonationTracking() {
    doc.querySelectorAll('.nav-donation-btn').forEach((button) => {
      button.addEventListener('click', () => {
        if (typeof window.gtag !== 'function') return;
        window.gtag('event', 'donation_click', {
          event_category: 'engagement',
          event_label: button.getAttribute('data-ga-label') || 'nav_donation_button'
        });
      });
    });
  }

  /* =================================================================
   * 3) 스크롤 표시 효과
   *    기본 CSS는 항상 콘텐츠를 보여 줍니다. CSS 스크롤 애니메이션을 지원하지 않는
   *    브라우저에서만, 초기화가 끝난 뒤 <html class="reveal-ready">를 붙여 페이드 효과를 켭니다.
   *    이미 화면에 보이는 요소는 먼저 표시 상태로 둬서 깜빡이지 않게 합니다.
   * ================================================================= */
  function initReveal() {
    const supportsScrollTimeline = !!(window.CSS && typeof window.CSS.supports === 'function' &&
      window.CSS.supports('animation-timeline', 'view()'));
    if (supportsScrollTimeline || prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    const sections = doc.querySelectorAll('.section');
    const animated = doc.querySelectorAll('[class*="sda-"]');
    if (!sections.length && !animated.length) return;

    const viewportHeight = window.innerHeight || root.clientHeight;
    const inViewport = (element) => {
      const rect = element.getBoundingClientRect();
      return rect.top < viewportHeight && rect.bottom > 0;
    };

    sections.forEach((section) => { if (inViewport(section)) section.classList.add('active'); });
    animated.forEach((element) => { if (inViewport(element)) element.classList.add('in-view'); });

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });

    const elementObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          elementObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    sections.forEach((section) => { if (!section.classList.contains('active')) sectionObserver.observe(section); });
    animated.forEach((element) => { if (!element.classList.contains('in-view')) elementObserver.observe(element); });

    root.classList.add('reveal-ready');
  }

  /* =================================================================
   * 3') 번역 로드
   * ================================================================= */
  function initI18n() {
    const api = i18nApi();
    if (!api || typeof api.init !== 'function') return Promise.resolve(null);
    const app = doc.body ? doc.body.getAttribute('data-i18n-app') : null;
    return Promise.resolve(api.init(app || undefined)).catch((error) => {
      console.error('[common] i18n 초기화 실패', error);
      return null;
    });
  }

  /* =================================================================
   * 4) WebGL 배경
   *    셰이더 원본은 각 페이지의 <script id="vertexShader"/"fragmentShader">에서 그대로 옮겼습니다.
   *    (보존 항목 — 내용 수정 금지)
   * ================================================================= */
  const VERTEX_SHADER_SOURCE = `
    attribute vec2 position;
    void main() {
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER_SOURCE = `
    precision highp float;
    uniform vec2 resolution;
    uniform float time;
    void main(){
      vec2 uv = gl_FragCoord.xy / resolution.xy;
      float aa = max(0.001, 3.0 / resolution.x);
      float e1 = uv.x+sin(uv.y*5.0+time+2.0/2.0)/20.0-0.31;
      float e2 = uv.x+sin(uv.y*5.0+time+3.0/2.5)/20.0-0.32;
      float e3 = uv.x+sin(uv.y*5.0+time/3.0)/20.0-0.32;
      float l1 = smoothstep(0.5-aa,0.5,e1) - smoothstep(0.5,0.5+aa,e1);
      float l2 = smoothstep(0.5-aa,0.5,e2) - smoothstep(0.5,0.5+aa,e2);
      float l3 = smoothstep(0.5-aa,0.5,e3) - smoothstep(0.5,0.5+aa,e3);
      float l = l1 + l2 + l3;
      gl_FragColor = vec4(l, l, l, 1.0);
    }
  `;

  function initBackground() {
    const canvas = doc.getElementById('bgCanvas');
    if (!canvas) return;

    // WebGL을 쓸 수 없으면 캔버스를 숨기고 CSS 배경(검정 + 오로라)만 남깁니다.
    const useStaticBackground = (reason) => {
      canvas.hidden = true;
      root.classList.add('no-webgl');
      console.info('[common] WebGL 배경을 사용하지 않습니다:', reason);
    };

    let gl = null;
    try {
      gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    } catch (_) {
      gl = null;
    }
    if (!gl) { useStaticBackground('context unavailable'); return; }

    const compile = (type, source) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn('[common] shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vertexShader || !fragmentShader) { useStaticBackground('shader compile failed'); return; }

    const program = gl.createProgram();
    if (!program) { useStaticBackground('program creation failed'); return; }
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('[common] program link error:', gl.getProgramInfoLog(program));
      useStaticBackground('program link failed');
      return;
    }
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const timeLocation = gl.getUniformLocation(program, 'time');
    const resolutionLocation = gl.getUniformLocation(program, 'resolution');

    let rafId = 0;
    let contextLost = false;

    const draw = (seconds) => {
      gl.uniform1f(timeLocation, seconds);
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    const frame = (time) => {
      rafId = requestAnimationFrame(frame);
      draw(time * 0.001);
    };
    const shouldAnimate = () => !contextLost && !doc.hidden && !prefersReducedMotion();
    const stop = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const start = () => {
      if (!rafId && shouldAnimate()) rafId = requestAnimationFrame(frame);
    };
    // 모션 감소 설정 또는 일시 정지 상태에서는 정지된 한 프레임만 그립니다.
    const renderStatic = () => {
      if (!contextLost) draw(0);
    };
    const resize = () => {
      if (contextLost) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!rafId) renderStatic();
    };

    window.addEventListener('resize', resize);
    // 탭이 숨겨지면 애니메이션 중지, 다시 보이면 재개
    doc.addEventListener('visibilitychange', () => {
      if (doc.hidden) stop();
      else start();
    });
    onMediaChange(reducedMotionQuery, () => {
      if (prefersReducedMotion()) { stop(); renderStatic(); } else { start(); }
    });
    canvas.addEventListener('webglcontextlost', () => {
      contextLost = true;
      stop();
      useStaticBackground('context lost');
    });

    resize();
    start();
  }

  /* =================================================================
   * Boot
   * ================================================================= */
  function boot() {
    root.classList.add('js');

    // 1) 내비게이션과 언어 메뉴를 가장 먼저 (번역·WebGL과 무관하게 동작)
    safely('language menu', initLanguageMenu);
    safely('mobile menu', initMobileMenu);
    safely('nav scroll', initNavScroll);
    safely('nav overflow', initNavOverflow);

    // 2) 페이지 UI
    safely('service toggles', initServiceToggles);
    safely('linkify', initLinkify);
    safely('donation tracking', initDonationTracking);

    // 3) 번역 → 완료 후 표시 효과
    const i18nReady = safely('i18n', initI18n) || Promise.resolve(null);
    i18nReady.then(() => safely('reveal', initReveal));

    // 4) WebGL 배경 (마지막)
    safely('background', initBackground);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
