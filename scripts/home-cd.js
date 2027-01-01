(() => {
  'use strict';

  const HOME_DICT = {
    ko: {
      'nav.games': '게임',
      'nav.apps': '앱',
      'nav.deck': '작품 갤러리',
      'nav.wall': '플레이 월',
      'nav.lab': 'Lab',
      'c.studio_tag': 'INDEPENDENT GAME & APP STUDIO · PURPLESHIP.IO',
      'c.studio_sub': '실제 출시작 플레이 화면으로 보는 퍼플십 스튜디오 쇼케이스',
      'c.stage_pick': '대표작 스테이지 전환',
      'c.act1_kicker': 'ACT 01 · GAMES · iOS & ANDROID',
      'c.act1_h2': '손끝에서 펼쳐지는 오리지널 게임',
      'c.act1_sub': '공식 스토어에 출시된 두 편의 게임 — 실제 플레이 스크린샷 필름스트립으로 확인하세요.',
      'c.act2_kicker': 'ACT 02 · EXPLORATION & DAILY APPS · iOS & ANDROID',
      'c.act2_h2': '일상을 기록하는 스튜디오 앱',
      'c.act2_sub': 'Movit과 Stampit은 전용 페이지에서 기능을 자세히 볼 수 있고, 두 스토어에서 모두 받을 수 있습니다.',
      'c.act3_kicker': 'ACT 03 · ANDROID ORIGINALS',
      'c.act3_h2': 'Android 전용 오리지널 작품',
      'c.act3_sub': 'Google Play 공식 게시작 2종 — Android 단독 출시작입니다.',
      'c.reel_hint': '화면을 클릭해 플레이 장면 전환',
      'c.lab_badge': 'LAB · 개발 중 (IN DEVELOPMENT)',
      'c.lab_h2': '다음 항해를 준비하는 실험실',
      'c.lab_body': '아직 출시하지 않은 작품을 준비하는 공간입니다. 공개하기로 한 작품만 개발 중으로 소개합니다.',
      'c.lab_r1': '출시작 6종과 따로 소개합니다',
      'c.lab_r2': '공개하기로 한 작품만 올립니다',
      'c.lab_r3': '출시 전에는 설치 버튼과 예상 출시일을 싣지 않습니다',
      'd.eyebrow': 'PURPLESHIP INTERACTIVE PLAY GALLERY · 6 OFFICIAL RELEASES',
      'd.title': '직접 넘겨보는 출시작 플레이 갤러리',
      'd.sub': '좌측 카트리지에서 작품을 선택하고, 공식 스토어 실제 플레이 화면을 장면별로 탐색하세요.',
      'd.rail_title': '출시작 카트리지 (01–06)',
      'd.f_all': '전체 6',
      'd.f_games': '게임 2',
      'd.f_apps': '앱 4',
      'd.f_ios': 'iOS 4',
      'd.f_android': 'Android 6',
      'd.prev_shot': '이전 화면',
      'd.next_shot': '다음 화면',
      'd.wall_kicker': 'ALL 6 LIVE PLAY WALL',
      'd.wall_h2': '출시작 6종 플레이 화면 한눈에 보기',
      'd.wall_sub': '각 작품의 공식 스토어 실제 화면과 검증된 설치 링크입니다.',
      'd.inspect_btn': '갤러리에서 크게 보기',
      'd.lab_badge': 'LAB · 개발 중 (별도 구역)',
      'd.lab_h2': '출시 전 스튜디오 실험 구역',
      'd.lab_body': '공식 출시작 6종 카트리지·필터 집계와 완전히 분리되어 운영됩니다. 승인된 실험작만 개발 중 상태로 기록하며 스토어 설치 버튼은 제공하지 않습니다.',
      'd.lab_r1': '필터(전체 6 / 게임 2 / 앱 4 / iOS 4 / Android 6) 집계 제외',
      'd.lab_r2': '공개 승인된 프로젝트만 개발 중 표기',
      'd.lab_r3': '미출시·비공개·추정 정보 표기 금지',
      'kind.game': '게임',
      'kind.app': '앱',
      'badge.official': '공식 스토어 출시작',
      'badge.android_only': 'Android 공식 출시',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Movit 상세 페이지',
      'btn.stampit_detail': 'Stampit 상세 페이지',
      'btn.detail': '상세 페이지',
      'p.squadron': '좌우로 피하고 관문을 골라 드론 편대를 키우는 아케이드 슈터입니다.',
      'p.mural': '고양이가 나갈 순서를 정해 바랜 골목 벽화를 한 줄씩 복원하는 픽셀 퍼즐입니다.',
      'p.movit': '걸어간 곳을 밝혀 나만의 탐험 지도를 완성하는 지도 앱입니다.',
      'p.stampit': '이용권을 쓸 때마다 남은 횟수를 한 번의 탭으로 기록합니다.',
      'p.lifecodex': '일상의 휴대폰 사용 습관 속에서 픽셀 도감을 하나씩 채웁니다.',
      'p.imrich': '가상의 Flex 기록을 쌓고 글로벌 순위를 비교합니다.',
      's.sr1': '관문 선택 · x2 / -1 아케이드 돌파',
      's.sr2': '드론 편대 확장 · 실시간 화력 증강',
      's.sr3': '탄막 강화 · 10단계마다 새 무기',
      's.sr4': '캠페인 보스전 · 보라색 모선 격파',
      's.sr5': '무한 모드 · 고속 보스 웨이브',
      's.mm1': '골목 벽화 복원 · 대형 고양이 픽셀 아트',
      's.mm2': '탭하여 채색 · 색상별 고양이 출동',
      's.mm3': '프론티어 힌트 · 다음 칠할 줄 안내',
      's.mm4': '부스터 활용 · 막힌 구간 돌파',
      's.mm5': '벽화 완성 · 3스타 클리어',
      's.mv1': '걸음이 지도를 그리다 · 다크 탐험 뷰',
      's.mv2': '한 걸음마다 열리는 경로',
      's.mv3': 'You walk · 실시간 발걸음 기록',
      's.mv4': 'The map glows · 도시 야경 탐험망',
      's.st1': 'Track Easily · 모든 이용권을 한곳에',
      's.st2': 'Just Tap · 탭 한 번으로 차감',
      's.st3': 'Stay Clear · 남은 횟수 스탬프 보드',
      's.st4': 'Be Simple · 완료된 이용권 스탬프',
      's.lc1': '도전과제 해금 · 픽셀 아이콘 획득',
      's.lc2': '일상 도감 · 26/30 수집 진행',
      's.lc3': '도감 목록 · 습관별 픽셀 배지',
      's.lc4': '인생도감 대시보드 · 41/150 기록',
      's.ir1': '글로벌 Flex 랭킹 포디엄',
      's.ir2': '국가별 Flex 보드 · 즉시 참여',
      's.ir3': '240+ 국가 랭킹 국기 그리드',
      's.ir4': '글로벌 랭킹 & 국가 보드 전체 뷰',
      'f.brand_desc': '독창적인 앱과 게임을 직접 만들고 출시하는 독립 스튜디오입니다.',
      'f.col_products': 'Products & Support',
      'f.col_legal': 'Legal & Policy',
      'f.langs_note': '11개 언어 지원 (Auto / RTL)'
    },
    en: {
      'nav.games': 'Games',
      'nav.apps': 'Apps',
      'nav.deck': 'Play Gallery',
      'nav.wall': 'Play Wall',
      'nav.lab': 'Lab',
      'c.studio_tag': 'INDEPENDENT GAME & APP STUDIO · PURPLESHIP.IO',
      'c.studio_sub': 'A visual showcase built around real gameplay and live store releases',
      'c.stage_pick': 'Switch Featured Stage',
      'c.act1_kicker': 'ACT 01 · GAMES · iOS & ANDROID',
      'c.act1_h2': 'Original Mobile Games in Action',
      'c.act1_sub': 'Two live store games — explore real gameplay frames across official screenshots.',
      'c.act2_kicker': 'ACT 02 · EXPLORATION & DAILY APPS · iOS & ANDROID',
      'c.act2_h2': 'Focused Studio Apps',
      'c.act2_sub': 'See every feature on the Movit and Stampit pages, and get both apps on either store.',
      'c.act3_kicker': 'ACT 03 · ANDROID ORIGINALS',
      'c.act3_h2': 'Android Original Releases',
      'c.act3_sub': 'Two verified Google Play releases — available on Android.',
      'c.reel_hint': 'Click any frame to spotlight gameplay',
      'c.lab_badge': 'LAB · IN DEVELOPMENT',
      'c.lab_h2': 'Studio Workbench for Next Voyages',
      'c.lab_body': 'A space for work we have not released yet. Only titles we are ready to share appear here, marked as in development.',
      'c.lab_r1': 'Kept apart from the 6 released titles',
      'c.lab_r2': 'Only titles we are ready to share',
      'c.lab_r3': 'No install buttons or release dates before launch',
      'd.eyebrow': 'PURPLESHIP INTERACTIVE PLAY GALLERY · 6 OFFICIAL RELEASES',
      'd.title': 'Interactive Release Play Gallery',
      'd.sub': 'Select any cartridge on the left and flip through official store gameplay screens frame by frame.',
      'd.rail_title': 'Release Cartridges (01–06)',
      'd.f_all': 'All 6',
      'd.f_games': 'Games 2',
      'd.f_apps': 'Apps 4',
      'd.f_ios': 'iOS 4',
      'd.f_android': 'Android 6',
      'd.prev_shot': 'Prev screen',
      'd.next_shot': 'Next screen',
      'd.wall_kicker': 'ALL 6 LIVE PLAY WALL',
      'd.wall_h2': 'All 6 Releases at a Glance',
      'd.wall_sub': 'Official store screenshots and verified download links for every live Purpleship release.',
      'd.inspect_btn': 'Inspect in Gallery',
      'd.lab_badge': 'LAB · IN DEVELOPMENT (SEPARATE)',
      'd.lab_h2': 'Pre-Release Studio Lab',
      'd.lab_body': 'Separated from the 6 official cartridges and release filters. Approved experiments only, with zero store buttons.',
      'd.lab_r1': 'Excluded from release filter counts (6 / iOS 4 / Android 6)',
      'd.lab_r2': 'Only publicly approved experiments are listed',
      'd.lab_r3': 'No unreleased badges, private data, or guessed dates',
      'kind.game': 'Game',
      'kind.app': 'App',
      'badge.official': 'Official Store Release',
      'badge.android_only': 'Android Release',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Movit Details',
      'btn.stampit_detail': 'Stampit Details',
      'btn.detail': 'Details',
      'p.squadron': 'Dodge left and right and pick gates to grow your arcade drone squadron.',
      'p.mural': 'Choose the order cats step out to restore faded alley murals row by row.',
      'p.movit': 'Light up every street you walk to build your own personal exploration map.',
      'p.stampit': 'Track remaining counts on prepaid passes with a single tap.',
      'p.lifecodex': 'Fill a pixel codex from your everyday phone habits.',
      'p.imrich': 'Build virtual Flex records and compare global rankings.',
      's.sr1': 'Gate Choice · Plus, x2, or minus',
      's.sr2': 'Squadron Growth · Expanding drone fire',
      's.sr3': 'Weapon Upgrades · New fire every 10',
      's.sr4': 'Campaign Boss · Purple mothership battle',
      's.sr5': 'Endless Mode · Faster boss waves',
      's.mm1': 'Alley Mural · Bring faded murals back',
      's.mm2': 'Tap to Paint · Color-coded cat order',
      's.mm3': 'Frontier Hints · See which row comes next',
      's.mm4': 'Boosters · Clear tricky sections',
      's.mm5': 'Restored Mural · 3-star stage clear',
      's.mv1': 'Draws Your World · Dark path trails',
      's.mv2': 'Every Step · Expanding fog-of-war map',
      's.mv3': 'You Walk · Live route recording',
      's.mv4': 'The Map Glows · Illuminated city grid',
      's.st1': 'Track Easily · All passes in one place',
      's.st2': 'Just Tap · Instant count tracking',
      's.st3': 'Stay Clear · Visual stamp board',
      's.st4': 'Be Simple · Completed pass stamps',
      's.lc1': 'Achievement Unlocked · Pixel badge drop',
      's.lc2': 'Everyday Codex · 26/30 collected',
      's.lc3': 'Habit Entries · Pixel collection grid',
      's.lc4': 'LifeCodex Dashboard · 41/150 logged',
      's.ir1': 'Global Flex Ranking Podium',
      's.ir2': 'Country Flex Card · Virtual leaderboard',
      's.ir3': '240+ Country Flags Overview',
      's.ir4': 'Global Ranking & Flags Grid',
      'f.brand_desc': 'An independent studio crafting and publishing original apps and games.',
      'f.col_products': 'Products & Support',
      'f.col_legal': 'Legal & Policy',
      'f.langs_note': '11 Languages (Auto / RTL)'
    },
    de: {
      'nav.games': 'Spiele',
      'nav.apps': 'Apps',
      'nav.deck': 'Spielgalerie',
      'nav.wall': 'Bildwand',
      'nav.lab': 'Labor',
      'c.studio_tag': 'UNABHÄNGIGES SPIEL- & APP-STUDIO · PURPLESHIP.IO',
      'c.studio_sub': 'Visuelle Studio-Bühne mit echten Gameplay-Aufnahmen unserer 6 Store-Titel',
      'c.stage_pick': 'Bühnen-Titel wechseln',
      'c.act1_kicker': 'AKT 01 · SPIELE · iOS & ANDROID',
      'c.act1_h2': 'Eigene Spiele in Aktion',
      'c.act1_sub': 'Zwei offizielle Store-Spiele mit echten Gameplay-Filmstreifen.',
      'c.act2_kicker': 'AKT 02 · KARTEN- & ALLTAGS-APPS · iOS & ANDROID',
      'c.act2_h2': 'Fokussierte Studio-Apps',
      'c.act2_sub': 'Eigene Seiten für Movit und Stampit (/movit/, /stampit/) und offizielle Links zu beiden Stores.',
      'c.act3_kicker': 'AKT 03 · ANDROID-ORIGINALE',
      'c.act3_h2': 'Offizielle Android-Veröffentlichungen',
      'c.act3_sub': 'Zwei verifizierte Google-Play-Titel ausschließlich für Android.',
      'c.reel_hint': 'Bild anklicken zum Wechseln',
      'c.lab_badge': 'LABOR · IN ENTWICKLUNG',
      'c.lab_h2': 'Werkstatt für kommende Projekte',
      'c.lab_body': 'Strikt von den 6 veröffentlichten Store-Titeln getrennt. Keine Store-Schaltflächen oder geschätzte Termine.',
      'c.lab_r1': 'Vollständig getrennt von den 6 offiziellen Titeln',
      'c.lab_r2': 'Nur freigegebene Experimente werden gezeigt',
      'c.lab_r3': 'Keine Store-Links für unveröffentlichte Entwürfe',
      'd.eyebrow': 'PURPLESHIP INTERAKTIVE GALERIE · 6 OFFIZIELLE TITEL',
      'd.title': 'Interaktive Werk- und Gameplay-Galerie',
      'd.sub': 'Wähle links ein Modul aus und blättere direkt durch echte offizielle Store-Screenshots.',
      'd.rail_title': 'Veröffentlichungen (01–06)',
      'd.f_all': 'Alle 6',
      'd.f_games': 'Spiele 2',
      'd.f_apps': 'Apps 4',
      'd.f_ios': 'iOS 4',
      'd.f_android': 'Android 6',
      'd.prev_shot': 'Vorheriges Bild',
      'd.next_shot': 'Nächstes Bild',
      'd.wall_kicker': 'ALLE 6 VERÖFFENTLICHUNGEN',
      'd.wall_h2': 'Alle 6 Titel auf einen Blick',
      'd.wall_sub': 'Echte Store-Aufnahmen und verifizierte Store-Links.',
      'd.inspect_btn': 'In Galerie ansehen',
      'd.lab_badge': 'LABOR · IN ENTWICKLUNG',
      'd.lab_h2': 'Getrennter Entwicklungsbereich',
      'd.lab_body': 'Vollständig von den 6 Store-Veröffentlichungen und Filtern getrennt.',
      'd.lab_r1': 'Von allen Filtern (6 / iOS 4 / Android 6) getrennt',
      'd.lab_r2': 'Nur öffentlich freigegebene Studio-Experimente',
      'd.lab_r3': 'Keine unveröffentlichten Store-Badges',
      'kind.game': 'Spiel',
      'kind.app': 'App',
      'badge.official': 'Offizielle Store-Version',
      'badge.android_only': 'Android-Version',
      'btn.movit_detail': 'Movit-Detailseite',
      'btn.stampit_detail': 'Stampit-Detailseite',
      'btn.detail': 'Details',
      'p.squadron': 'Weiche seitlich aus, wähle Tore und vergrößere deine Drohnenstaffel.',
      'p.mural': 'Steuere Katzen in der richtigen Reihenfolge und restauriere Wandbilder.',
      'p.movit': 'Erhelle besuchte Orte und erstelle deine eigene Entdeckungskarte.',
      'p.stampit': 'Behalte bei jeder Nutzung deiner Karte den Restbestand im Blick.',
      'p.lifecodex': 'Fülle ein Pixel-Kompendium aus deinen täglichen Nutzungsgewohnheiten.',
      'p.imrich': 'Sammle virtuelle Flex-Einträge und vergleiche Ranglisten.',
      'f.brand_desc': 'Unabhängiges Studio für eigenständige Apps und Spiele.',
      'f.col_products': 'Produkte & Hilfe',
      'f.col_legal': 'Rechtliches & Richtlinien',
      'f.langs_note': '11 Sprachen (Auto / RTL)',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      's.mm1': 'Gassenwandbild · Verblasste Motive wiederherstellen',
      's.mm2': 'Tippen zum Malen · Katzen nach Farben',
      's.mm3': 'Grenzhinweis · Nächste Malzeile im Blick',
      's.mm4': 'Booster · Knifflige Abschnitte meistern',
      's.mm5': 'Wandbild restauriert · Level mit 3 Sternen',
      's.mv1': 'Deine Welt zeichnen · Dunkle Pfadspuren',
      's.mv3': 'Du gehst · Live-Routenaufzeichnung',
      's.mv4': 'Die Karte leuchtet · Erhelltes Stadtnetz',
      's.st1': 'Einfach verfolgen · Alle Karten an einem Ort',
      's.st3': 'Klarer Überblick · Visuelle Stempelkarte',
      's.st4': 'Ganz schlicht · Abgestempelte Karten',
      's.lc1': 'Erfolg freigeschaltet · Pixel-Abzeichen erhalten',
      's.lc2': 'Alltags-Kodex · 26/30 gesammelt',
      's.ir1': 'Globales Flex-Ranking-Podest',
      's.ir3': 'Übersicht aus über 240 Landesflaggen',
      's.sr1': 'Torwahl · Plus, ×2 oder Minus',
      's.sr2': 'Staffel wächst · Mehr Drohnenfeuer',
      's.sr3': 'Waffen verbessern · Alle zehn Stufen neues Feuer',
      's.sr4': 'Kampagnenboss · Kampf gegen das violette Mutterschiff'
    },
    ar: {
      'nav.games': 'الألعاب',
      'nav.apps': 'التطبيقات',
      'nav.deck': 'معرض اللعب',
      'nav.wall': 'جدار اللقطات',
      'nav.lab': 'المختبر',
      'c.studio_tag': 'استوديو ألعاب وتطبيقات مستقل · PURPLESHIP.IO',
      'c.studio_sub': 'عرض مرئي يركز على لقطات اللعب الحقيقية لإصداراتنا الستة الرسمية',
      'c.stage_pick': 'تبديل العرض الرئيسي',
      'c.act1_kicker': 'الفصل 01 · الألعاب · iOS و Android',
      'c.act1_h2': 'ألعاب أصلية من قلب اللعب',
      'c.act1_sub': 'لعبتان رسميتان على المتاجر — استعرض لقطات اللعب الفعلية.',
      'c.act2_kicker': 'الفصل 02 · تطبيقات الاستكشاف واليوميات · iOS و Android',
      'c.act2_h2': 'تطبيقات الاستوديو اليومية',
      'c.act2_sub': 'صفحتان مخصصتان لـ Movit وStampit (/movit/ و/stampit/) وروابط رسمية لكلا المتجرين.',
      'c.act3_kicker': 'الفصل 03 · إصدارات Android الأصلية',
      'c.act3_h2': 'إصدارات Android الحصرية',
      'c.act3_sub': 'عملان رسميان موثقان على Google Play لنظام Android فقط.',
      'c.reel_hint': 'اضغط على أي لقطة لتكبيرها',
      'c.lab_badge': 'المختبر · قيد التطوير',
      'c.lab_h2': 'مختبر الرحلات القادمة',
      'c.lab_body': 'منفصل تماماً عن الإصدارات الستة الرسمية دون أزرار تثبيت أو مواعيد تقديرية.',
      'c.lab_r1': 'فصل كامل عن الإصدارات الستة الرسمية',
      'c.lab_r2': 'نشر التجارب المعتمدة فقط بحالة قيد التطوير',
      'c.lab_r3': 'لا توجد أزرار متاجر للمشاريع غير المنشورة',
      'd.eyebrow': 'معرض Purpleship التفاعلي · 6 إصدارات رسمية',
      'd.title': 'معرض تفاعلي للقطات الإصدارات',
      'd.sub': 'اختر أي عمل من القائمة واستعرض لقطات المتجر الرسمية شاشةً تلو الأخرى.',
      'd.rail_title': 'بطاقات الإصدارات (01–06)',
      'd.f_all': 'الكل 6',
      'd.f_games': 'ألعاب 2',
      'd.f_apps': 'تطبيقات 4',
      'd.f_ios': 'iOS 4',
      'd.f_android': 'Android 6',
      'd.prev_shot': 'اللقطة السابقة',
      'd.next_shot': 'اللقطة التالية',
      'd.wall_kicker': 'جدار الإصدارات الستة',
      'd.wall_h2': 'جميع الإصدارات الستة بنظرة واحدة',
      'd.wall_sub': 'لقطات رسمية موثقة وروابط تحميل مباشرة.',
      'd.inspect_btn': 'معاينة في المعرض',
      'd.lab_badge': 'المختبر · قيد التطوير',
      'd.lab_h2': 'قسم التجارب المنفصل',
      'd.lab_body': 'منفصل كلياً عن مرشحات الإصدارات الرسمية الستة دون أزرار متاجر.',
      'd.lab_r1': 'مستبعد من عداد المرشحات (6 / iOS 4 / Android 6)',
      'd.lab_r2': 'عرض التجارب المعتمدة علناً فقط',
      'd.lab_r3': 'منع المعلومات التقديرية أو غير الموثقة',
      'kind.game': 'لعبة',
      'kind.app': 'تطبيق',
      'badge.official': 'إصدار رسمي',
      'badge.android_only': 'إصدار Android',
      'btn.movit_detail': 'صفحة Movit',
      'btn.stampit_detail': 'صفحة Stampit',
      'btn.detail': 'التفاصيل',
      'p.squadron': 'تجنب العوائق واختر البوابات لتوسيع سرب الطائرات المسيرة.',
      'p.mural': 'وجّه القطط بالترتيب لترميم الجدارية صفاً بعد صف.',
      'p.movit': 'أنِر الأماكن التي تمشي إليها لتصنع خريطتك الخاصة.',
      'p.stampit': 'تابع العدد المتبقي في كل مرة تستخدم فيها بطاقتك.',
      'p.lifecodex': 'املأ موسوعة بكسل من عادات استخدام هاتفك اليومية.',
      'p.imrich': 'سجّل إنجازات Flex افتراضية وقارن الترتيب.',
      'f.brand_desc': 'استوديو مستقل يبتكر وينشر تطبيقات وألعاباً أصلية.',
      'f.col_products': 'المنتجات والدعم',
      'f.col_legal': 'القانون والسياسات',
      'f.langs_note': '11 لغة (تلقائي / RTL)',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      's.mm1': 'جدارية الزقاق · استعادة اللوحات الباهتة',
      's.mm2': 'انقر للرسم · ترتيب القطط حسب اللون',
      's.mm3': 'تلميح الحافة · معرفة الصف التالي للتلوين',
      's.mm4': 'معززات · تجاوز المقاطع الصعبة',
      's.mm5': 'جدارية مستعادة · اجتياز المرحلة بثلاث نجوم',
      's.mv1': 'ترسم عالمك · مسارات مضيئة في الظلام',
      's.mv3': 'أنت تمشي · تسجيل المسار لحظة بلحظة',
      's.mv4': 'الخريطة تضيء · شبكة المدينة المستكشفة',
      's.st1': 'تتبّع بسهولة · جميع البطاقات في مكان واحد',
      's.st3': 'وضوح دائم · لوحة أختام للرصيد المتبقي',
      's.st4': 'بساطة تامة · بطاقات مكتملة الأختام',
      's.lc1': 'إنجاز مفتوح · الحصول على شارة بكسل',
      's.lc2': 'موسوعة اليوميات · جمع 26/30',
      's.ir1': 'منصة تصنيف Flex العالمية',
      's.ir3': 'شبكة أعلام أكثر من 240 دولة',
      's.sr1': 'اختيار البوابة · جمع أو مضاعفة أو طرح',
      's.sr2': 'نمو السرب · توسيع نيران الطائرات المسيّرة',
      's.sr3': 'ترقية السلاح · قوة نيران جديدة كل عشر مراحل',
      's.sr4': 'زعيم الحملة · مواجهة السفينة الأم البنفسجية'
    },
    ja: {
      'nav.games': 'ゲーム',
      'nav.apps': 'アプリ',
      'nav.deck': 'ギャラリー',
      'nav.wall': 'プレイウォール',
      'nav.lab': 'Lab',
      'c.studio_sub': '配信中6作品の実際のプレイ画面で巡るスタジオショーケース',
      'c.act1_h2': 'オリジナルモバイルゲーム',
      'c.act2_h2': '日常を記録するスタジオアプリ',
      'c.act3_h2': 'Android オリジナル作品',
      'c.lab_h2': '次の航海に向けた実験室',
      'd.title': 'めくって探す作品プレイギャラリー',
      'd.rail_title': 'リリース一覧 (01–06)',
      'd.f_all': 'すべて 6',
      'd.f_games': 'ゲーム 2',
      'd.f_apps': 'アプリ 4',
      'd.wall_h2': '公式リリース6作品一覧',
      'd.inspect_btn': 'ギャラリーで見る',
      'kind.game': 'ゲーム',
      'kind.app': 'アプリ',
      'btn.movit_detail': 'Movit 詳細',
      'btn.stampit_detail': 'Stampit 詳細',
      'btn.detail': '詳細',
      'p.squadron': '左右に避けてゲートを選び、ドローン編隊を増やします。',
      'p.mural': '猫の順番を決めて壁画を一列ずつ修復します。',
      'p.movit': '歩いた場所を照らし、自分だけの地図を作ります。',
      'p.stampit': '回数券を使うたびに残数をすばやく確認できます。',
      'p.lifecodex': 'スマホの利用習慣からピクセル図鑑を埋めます。',
      'p.imrich': 'バーチャルFlex記録を積み上げて順位を比較します。',
      'f.langs_note': '11言語対応 (Auto / RTL)',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'c.act1_kicker': 'ACT 01 · ゲーム · iOS & Android',
      'c.act1_sub': 'ストアで公開中の2作品。公式スクリーンショットを切り替えて、実際のプレイ画面をご覧ください。',
      'c.act2_kicker': 'ACT 02 · 探索・日常アプリ · iOS & Android',
      'c.act2_sub': 'Movit と Stampit の専用ページ（/movit/、/stampit/）と両ストアへの公式リンクをご用意しています。',
      'c.act3_kicker': 'ACT 03 · Android オリジナル作品',
      'c.act3_sub': 'Google Play で公開中の2作品。Android でお楽しみいただけます。',
      'c.lab_badge': 'LAB · 開発中',
      'c.lab_body': 'ストアで公開中の6作品とは明確に区別しています。公開承認済みの試作のみを開発中として掲載し、ストアバッジや推定公開日は表示しません。',
      'c.lab_r1': '公開中の6作品とは明確に区別',
      'c.lab_r2': '公開承認済みの試作のみ開発中として掲載',
      'c.lab_r3': '未公開作品のインストールボタンや未確認情報は表示しません',
      'c.reel_hint': '画面を選んでプレイシーンを切り替え',
      'c.stage_pick': '注目作品を切り替え',
      'c.studio_tag': 'インディーゲーム＆アプリスタジオ · PURPLESHIP.IO',
      'f.brand_desc': 'オリジナルのアプリやゲームを制作・公開する独立系スタジオです。',
      'f.col_legal': '規約・ポリシー',
      'f.col_products': '製品・サポート',
      's.mm1': '路地の壁画 · 色あせた絵をよみがえらせよう',
      's.mm2': 'タップで彩色 · 色ごとに猫を出す',
      's.mm3': 'フロンティアヒント · 次に塗る列を確認',
      's.mm4': 'ブースター · 難しい箇所を突破',
      's.mm5': '壁画完成 · 3つ星クリア',
      's.mv1': '歩みが地図を描く · ダーク探索ビュー',
      's.mv3': 'You Walk · リアルタイムの歩み記録',
      's.mv4': 'The Map Glows · 照らされる街の探索網',
      's.st1': 'Track Easily · すべての回数券を一か所に',
      's.st3': 'Stay Clear · 残数スタンプボード',
      's.st4': 'Be Simple · 使い終えた回数券スタンプ',
      's.lc1': '実績解除 · ピクセルバッジを獲得',
      's.lc2': '日常図鑑 · 26/30 を収集',
      's.ir1': 'グローバル Flex ランキング表彰台',
      's.ir3': '240以上の国旗ランキング一覧',
      's.sr1': 'ゲート選択 · プラス、×2、マイナス',
      's.sr2': '編隊の拡大 · ドローンの火力アップ',
      's.sr3': '武器強化 · 10段階ごとに新しい火力',
      's.sr4': 'キャンペーンボス · 紫の母艦との戦い'
    },
    zh: {
      'nav.games': '游戏',
      'nav.apps': '应用',
      'nav.deck': '作品画廊',
      'nav.wall': '实机展示墙',
      'nav.lab': 'Lab',
      'c.act1_h2': '原创移动游戏实机展示',
      'c.act2_h2': '记录日常的原创应用',
      'c.act3_h2': 'Android 原创发布',
      'd.title': '互动实机作品画廊',
      'd.f_all': '全部 6',
      'd.f_games': '游戏 2',
      'd.f_apps': '应用 4',
      'd.wall_h2': '6 款官方发布一览',
      'kind.game': '游戏',
      'kind.app': '应用',
      'btn.movit_detail': 'Movit 详情',
      'btn.stampit_detail': 'Stampit 详情',
      'btn.detail': '详情',
      'p.squadron': '左右闪避并选择增益门，壮大无人机编队。',
      'p.mural': '安排猫咪出发顺序，逐行修复壁画。',
      'p.movit': '点亮走过的地方，绘制属于自己的探索地图。',
      'p.stampit': '每次使用次卡时即时记录剩余次数。',
      'p.lifecodex': '在日常手机使用习惯中收集像素图鉴。',
      'p.imrich': '累积虚拟 Flex 记录并比较排名。',
      'f.langs_note': '支持 11 种语言 (Auto / RTL)',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'c.act1_kicker': 'ACT 01 · 游戏 · iOS & Android',
      'c.act1_sub': '两款已上架游戏。切换官方截图，探索真实游玩画面。',
      'c.act2_kicker': 'ACT 02 · 探索与日常应用 · iOS & Android',
      'c.act2_sub': 'Movit 和 Stampit 均有专属产品页面（/movit/、/stampit/）及两大商店官方链接。',
      'c.act3_kicker': 'ACT 03 · Android 原创作品',
      'c.act3_sub': '两款已在 Google Play 上架的作品，适用于 Android。',
      'c.lab_badge': 'LAB · 开发中',
      'c.lab_body': '与已上架的6款作品严格区分。仅展示获准公开的开发中原型，不显示商店徽章或预计上线日期。',
      'c.lab_h2': '为下一次航行做准备的实验室',
      'c.lab_r1': '与已上架的6款作品严格区分',
      'c.lab_r2': '仅展示获准公开的开发中原型',
      'c.lab_r3': '未上架作品不提供安装按钮或未经核实的信息',
      'c.reel_hint': '选择截图，切换游玩场景',
      'c.stage_pick': '切换精选作品',
      'c.studio_sub': '通过真实游玩画面，了解已上线的原创作品',
      'c.studio_tag': '独立游戏与应用工作室 · PURPLESHIP.IO',
      'f.brand_desc': '我们是创作和发布原创应用与游戏的独立工作室。',
      'f.col_legal': '条款与政策',
      'f.col_products': '产品与支持',
      's.mm1': '小巷壁画 · 修复褪色图案',
      's.mm2': '点击上色 · 按颜色安排猫咪顺序',
      's.mm3': '前沿提示 · 查看下一行上色位置',
      's.mm4': '使用道具 · 突破困难关卡',
      's.mm5': '壁画完成 · 三星通关',
      's.mv1': '绘制你的世界 · 深色探索轨迹',
      's.mv3': '脚步前行 · 实时记录行走路线',
      's.mv4': '点亮地图 · 发光的城市探索网',
      's.st1': '轻松记录 · 集中管理所有次卡',
      's.st3': '清晰明了 · 剩余次数印章面板',
      's.st4': '简洁直观 · 已完成的次卡印章',
      's.lc1': '解锁成就 · 获取像素徽章',
      's.lc2': '日常图鉴 · 已收集 26/30',
      's.ir1': '全球 Flex 排名领奖台',
      's.ir3': '240+ 国家与地区国旗榜',
      's.sr1': '选择闸门 · 加、×2 或减',
      's.sr2': '编队扩大 · 无人机火力提升',
      's.sr3': '武器升级 · 每十级获得新火力',
      's.sr4': '战役首领 · 对战紫色母舰'
    },
    es: {
      'nav.games': 'Juegos',
      'nav.apps': 'Apps',
      'nav.deck': 'Galería',
      'nav.wall': 'Muro',
      'nav.lab': 'Lab',
      'd.f_all': 'Todos 6',
      'd.f_games': 'Juegos 2',
      'd.f_apps': 'Apps 4',
      'kind.game': 'Juego',
      'kind.app': 'App',
      'btn.detail': 'Detalles',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Detalles de Movit',
      'btn.stampit_detail': 'Detalles de Stampit',
      'c.act1_h2': 'Juegos móviles originales en acción',
      'c.act1_kicker': 'ACTO 01 · JUEGOS · iOS Y ANDROID',
      'c.act1_sub': 'Dos juegos ya publicados: explora escenas reales en sus capturas oficiales.',
      'c.act2_h2': 'Aplicaciones para el día a día',
      'c.act2_kicker': 'ACTO 02 · EXPLORACIÓN Y APLICACIONES · iOS Y ANDROID',
      'c.act2_sub': 'Páginas propias de Movit y Stampit (/movit/, /stampit/) y enlaces oficiales de las tiendas.',
      'c.act3_h2': 'Originales para Android',
      'c.act3_kicker': 'ACTO 03 · ORIGINALES PARA ANDROID',
      'c.act3_sub': 'Dos obras publicadas en Google Play, disponibles para Android.',
      'c.lab_badge': 'LAB · EN DESARROLLO',
      'c.lab_body': 'Un espacio separado de las seis obras publicadas. Solo se muestran prototipos aprobados en desarrollo, sin distintivos de tienda ni fechas estimadas.',
      'c.lab_h2': 'Taller para las próximas aventuras',
      'c.lab_r1': 'Separado de las seis obras publicadas',
      'c.lab_r2': 'Solo prototipos cuya publicación haya sido autorizada',
      'c.lab_r3': 'Sin botones de instalación ni afirmaciones sin verificar sobre títulos inéditos',
      'c.reel_hint': 'Selecciona una imagen para cambiar de escena',
      'c.stage_pick': 'Cambiar obra destacada',
      'c.studio_sub': 'Un escaparate con escenas reales y obras publicadas',
      'c.studio_tag': 'ESTUDIO INDEPENDIENTE DE JUEGOS Y APLICACIONES · PURPLESHIP.IO',
      'f.brand_desc': 'Estudio independiente que crea y publica juegos y aplicaciones originales.',
      'f.col_legal': 'Avisos legales y políticas',
      'f.col_products': 'Productos y soporte',
      'f.langs_note': '11 idiomas (Auto / RTL)',
      'p.imrich': 'Crea registros virtuales de Flex y compara clasificaciones mundiales.',
      'p.lifecodex': 'Completa un códice de píxeles con tus hábitos cotidianos de uso del móvil.',
      'p.movit': 'Ilumina cada calle que recorres y crea tu propio mapa de exploración.',
      'p.mural': 'Elige el orden en que salen los gatos para restaurar murales descoloridos fila a fila.',
      'p.squadron': 'Esquiva a izquierda y derecha y elige puertas para ampliar tu escuadrón de drones.',
      'p.stampit': 'Registra con un toque los usos restantes de tus bonos prepagados.',
      's.mm1': 'Mural del callejón · Recupera sus colores',
      's.mm2': 'Toca para pintar · Gatos por colores',
      's.mm3': 'Pista frontal · Mira qué fila sigue',
      's.mm4': 'Potenciadores · Supera tramos difíciles',
      's.mm5': 'Mural restaurado · Nivel con 3 estrellas',
      's.mv1': 'Dibuja tu mundo · Rutas oscuras iluminadas',
      's.mv3': 'Tú caminas · Registro de ruta en vivo',
      's.mv4': 'El mapa brilla · Red urbana explorada',
      's.st1': 'Control sencillo · Todos tus bonos en un sitio',
      's.st3': 'Siempre claro · Panel visual de sellos',
      's.st4': 'Así de simple · Bonos completados',
      's.lc1': 'Logro desbloqueado · Insignia pixel obtenida',
      's.lc2': 'Códice diario · 26/30 reunidos',
      's.ir1': 'Podio global de clasificación Flex',
      's.ir3': 'Vista general de más de 240 banderas',
      's.sr1': 'Elección de puertas · Suma, ×2 o resta',
      's.sr2': 'Escuadrón en expansión · Más potencia de fuego',
      's.sr3': 'Mejoras de armas · Nueva potencia cada diez fases',
      's.sr4': 'Jefe de campaña · Combate contra la nave nodriza morada'
    },
    fr: {
      'nav.games': 'Jeux',
      'nav.apps': 'Apps',
      'nav.deck': 'Galerie',
      'nav.wall': 'Mur',
      'nav.lab': 'Lab',
      'd.f_all': 'Tous 6',
      'd.f_games': 'Jeux 2',
      'd.f_apps': 'Apps 4',
      'kind.game': 'Jeu',
      'kind.app': 'App',
      'btn.detail': 'Détails',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Détails de Movit',
      'btn.stampit_detail': 'Détails de Stampit',
      'c.act1_h2': 'Des jeux mobiles originaux en action',
      'c.act1_kicker': 'ACTE 01 · JEUX · iOS ET ANDROID',
      'c.act1_sub': 'Deux jeux disponibles en boutique : explorez leurs scènes de jeu dans les captures officielles.',
      'c.act2_h2': 'Des applications pour le quotidien',
      'c.act2_kicker': 'ACTE 02 · EXPLORATION ET APPLICATIONS · iOS ET ANDROID',
      'c.act2_sub': 'Pages dédiées à Movit et Stampit (/movit/, /stampit/) et liens officiels vers les deux boutiques.',
      'c.act3_h2': 'Créations originales sur Android',
      'c.act3_kicker': 'ACTE 03 · CRÉATIONS ANDROID',
      'c.act3_sub': 'Deux créations publiées sur Google Play, disponibles sur Android.',
      'c.lab_badge': 'LAB · EN DÉVELOPPEMENT',
      'c.lab_body': 'Un espace distinct des six créations publiées. Seuls les prototypes autorisés à être présentés y figurent en développement, sans badge de boutique ni date de sortie estimée.',
      'c.lab_h2': 'Un atelier pour les prochaines aventures',
      'c.lab_r1': 'Distinct des six créations déjà publiées',
      'c.lab_r2': 'Uniquement des prototypes dont la présentation a été approuvée',
      'c.lab_r3': 'Pas de bouton d’installation ni d’information non vérifiée pour les titres non publiés',
      'c.reel_hint': 'Sélectionnez une image pour changer de scène',
      'c.stage_pick': 'Changer la création mise en avant',
      'c.studio_sub': 'Une vitrine de scènes réelles et de créations publiées',
      'c.studio_tag': 'STUDIO INDÉPENDANT DE JEUX ET D’APPLICATIONS · PURPLESHIP.IO',
      'f.brand_desc': 'Un studio indépendant qui crée et publie des applications et des jeux originaux.',
      'f.col_legal': 'Mentions légales et politiques',
      'f.col_products': 'Produits et assistance',
      'f.langs_note': '11 langues (Auto / RTL)',
      'p.imrich': 'Créez des records Flex virtuels et comparez les classements mondiaux.',
      'p.lifecodex': 'Complétez un codex en pixels grâce à vos habitudes quotidiennes sur votre téléphone.',
      'p.movit': 'Illuminez les rues que vous parcourez pour créer votre carte d’exploration personnelle.',
      'p.mural': 'Choisissez l’ordre de passage des chats pour restaurer les fresques délavées, ligne par ligne.',
      'p.squadron': 'Esquivez à gauche et à droite et choisissez des portails pour agrandir votre escadron de drones.',
      'p.stampit': 'En un geste, notez les utilisations restantes de vos forfaits prépayés.',
      's.mm1': 'Fresque de ruelle · Redonner des couleurs',
      's.mm2': 'Touchez pour peindre · Chats par couleur',
      's.mm3': 'Indice de frontière · Voir la ligne suivante',
      's.mm4': 'Bonus · Franchir les passages difficiles',
      's.mm5': 'Fresque restaurée · Niveau à 3 étoiles',
      's.mv1': 'Dessine ton monde · Parcours lumineux nocturnes',
      's.mv3': 'Vous marchez · Suivi du trajet en direct',
      's.mv4': 'La carte s’illumine · Réseau urbain exploré',
      's.st1': 'Suivi simple · Tous vos forfaits réunis',
      's.st3': 'Toujours clair · Tableau visuel des tampons',
      's.st4': 'En toute simplicité · Forfaits complétés',
      's.lc1': 'Succès débloqué · Badge pixel obtenu',
      's.lc2': 'Codex quotidien · 26/30 collectés',
      's.ir1': 'Podium du classement mondial Flex',
      's.ir3': 'Vue de plus de 240 drapeaux nationaux',
      's.sr1': 'Choix du portail · Plus, ×2 ou moins',
      's.sr2': 'Escadron agrandi · Puissance de feu accrue',
      's.sr3': 'Armes améliorées · Nouveaux tirs tous les dix niveaux',
      's.sr4': 'Boss de campagne · Bataille contre le vaisseau-mère violet'
    },
    ru: {
      'nav.games': 'Игры',
      'nav.apps': 'Приложения',
      'nav.deck': 'Галерея',
      'nav.wall': 'Витрина',
      'nav.lab': 'Lab',
      'd.f_all': 'Все 6',
      'd.f_games': 'Игры 2',
      'd.f_apps': 'Приложения 4',
      'kind.game': 'Игра',
      'kind.app': 'Приложение',
      'btn.detail': 'Подробнее',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Подробнее о Movit',
      'btn.stampit_detail': 'Подробнее о Stampit',
      'c.act1_h2': 'Оригинальные мобильные игры в действии',
      'c.act1_kicker': 'АКТ 01 · ИГРЫ · iOS И ANDROID',
      'c.act1_sub': 'Две игры уже в магазинах: посмотрите реальные игровые сцены на официальных снимках.',
      'c.act2_h2': 'Приложения для повседневной жизни',
      'c.act2_kicker': 'АКТ 02 · ИССЛЕДОВАНИЕ И ПРИЛОЖЕНИЯ · iOS И ANDROID',
      'c.act2_sub': 'Отдельные страницы Movit и Stampit (/movit/, /stampit/) и официальные ссылки на оба магазина.',
      'c.act3_h2': 'Оригинальные работы для Android',
      'c.act3_kicker': 'АКТ 03 · ОРИГИНАЛЫ ДЛЯ ANDROID',
      'c.act3_sub': 'Две работы, опубликованные в Google Play и доступные на Android.',
      'c.lab_badge': 'LAB · В РАЗРАБОТКЕ',
      'c.lab_body': 'Это отдельный раздел, не относящийся к шести опубликованным работам. Здесь только одобренные к показу прототипы в разработке, без значков магазинов и предполагаемых дат выпуска.',
      'c.lab_h2': 'Мастерская для новых проектов',
      'c.lab_r1': 'Отдельно от шести опубликованных работ',
      'c.lab_r2': 'Только одобренные к показу прототипы',
      'c.lab_r3': 'Без кнопок установки и непроверенных утверждений о невыпущенных играх',
      'c.reel_hint': 'Выберите кадр, чтобы сменить сцену',
      'c.stage_pick': 'Сменить избранную работу',
      'c.studio_sub': 'Витрина с реальными игровыми сценами и опубликованными работами',
      'c.studio_tag': 'НЕЗАВИСИМАЯ СТУДИЯ ИГР И ПРИЛОЖЕНИЙ · PURPLESHIP.IO',
      'f.brand_desc': 'Независимая студия, создающая и выпускающая оригинальные приложения и игры.',
      'f.col_legal': 'Правовые документы и правила',
      'f.col_products': 'Продукты и поддержка',
      'f.langs_note': '11 языков (Auto / RTL)',
      'p.imrich': 'Создавайте виртуальные Flex-рекорды и сравнивайте мировые рейтинги.',
      'p.lifecodex': 'Заполняйте пиксельный кодекс благодаря ежедневным привычкам использования телефона.',
      'p.movit': 'Освещайте улицы, по которым ходите, и создавайте свою карту исследований.',
      'p.mural': 'Выбирайте порядок выхода кошек и восстанавливайте выцветшие фрески ряд за рядом.',
      'p.squadron': 'Уклоняйтесь влево и вправо и выбирайте ворота, чтобы увеличить отряд дронов.',
      'p.stampit': 'Одним касанием отмечайте оставшиеся посещения по предоплаченным абонементам.',
      's.mm1': 'Фреска в переулке · Верните выцветшим рисункам краски',
      's.mm2': 'Коснитесь, чтобы раскрасить · Очередь кошек по цветам',
      's.mm3': 'Подсказка границы · Какой ряд красить дальше',
      's.mm4': 'Усиления · Пройдите сложные участки',
      's.mm5': 'Фреска восстановлена · Уровень на 3 звезды',
      's.mv1': 'Рисует ваш мир · Светящиеся маршруты',
      's.mv3': 'Вы идёте · Запись прогулки в реальном времени',
      's.mv4': 'Карта сияет · Освещённая сеть города',
      's.st1': 'Удобный учёт · Все абонементы в одном месте',
      's.st3': 'Полная ясность · Наглядная доска штампов',
      's.st4': 'Простота · Завершённые абонементы',
      's.lc1': 'Достижение открыто · Получен пиксельный значок',
      's.lc2': 'Повседневный кодекс · Собрано 26/30',
      's.ir1': 'Мировой подиум рейтинга Flex',
      's.ir3': 'Обзор флагов более 240 стран',
      's.sr1': 'Выбор ворот · Плюс, ×2 или минус',
      's.sr2': 'Рост отряда · Больше огня дронов',
      's.sr3': 'Улучшение оружия · Новая огневая мощь каждые десять уровней',
      's.sr4': 'Босс кампании · Битва с фиолетовым кораблём-маткой'
    },
    hi: {
      'nav.games': 'गेम्स',
      'nav.apps': 'ऐप्स',
      'nav.deck': 'गैलरी',
      'nav.wall': 'वॉल',
      'nav.lab': 'Lab',
      'd.f_all': 'सभी 6',
      'd.f_games': 'गेम्स 2',
      'd.f_apps': 'ऐप्स 4',
      'kind.game': 'गेम',
      'kind.app': 'ऐप',
      'btn.detail': 'विवरण',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Movit का विवरण',
      'btn.stampit_detail': 'Stampit का विवरण',
      'c.act1_h2': 'मूल मोबाइल गेम खेलते हुए देखें',
      'c.act1_kicker': 'अंक 01 · गेम · iOS और Android',
      'c.act1_sub': 'स्टोर में उपलब्ध दो गेम: आधिकारिक स्क्रीनशॉट में असली खेल के दृश्य देखें।',
      'c.act2_h2': 'रोज़मर्रा के उपयोग के ऐप',
      'c.act2_kicker': 'अंक 02 · खोज और दैनिक ऐप · iOS और Android',
      'c.act2_sub': 'Movit और Stampit के अपने पेज (/movit/, /stampit/) और दोनों स्टोर के आधिकारिक लिंक।',
      'c.act3_h2': 'Android की मूल रचनाएँ',
      'c.act3_kicker': 'अंक 03 · Android की मूल रचनाएँ',
      'c.act3_sub': 'Google Play पर प्रकाशित दो रचनाएँ, Android के लिए उपलब्ध।',
      'c.lab_badge': 'LAB · विकास जारी है',
      'c.lab_body': 'स्टोर में प्रकाशित छह रचनाओं से यह हिस्सा अलग है। इसमें केवल सार्वजनिक प्रस्तुति के लिए स्वीकृत प्रोटोटाइप दिखाई देते हैं। स्टोर बैज या अनुमानित रिलीज़ तारीख नहीं दिखाई जाती।',
      'c.lab_h2': 'आगे की यात्राओं की प्रयोगशाला',
      'c.lab_r1': 'प्रकाशित छह रचनाओं से पूरी तरह अलग',
      'c.lab_r2': 'केवल प्रस्तुति के लिए स्वीकृत प्रोटोटाइप',
      'c.lab_r3': 'अप्रकाशित शीर्षकों के लिए इंस्टॉल बटन या अपुष्ट दावे नहीं',
      'c.reel_hint': 'दृश्य बदलने के लिए कोई चित्र चुनें',
      'c.stage_pick': 'प्रमुख रचना बदलें',
      'c.studio_sub': 'असल खेल के दृश्यों और प्रकाशित रचनाओं की झलक',
      'c.studio_tag': 'स्वतंत्र गेम व ऐप स्टूडियो · PURPLESHIP.IO',
      'f.brand_desc': 'एक स्वतंत्र स्टूडियो, जो मूल ऐप और गेम बनाता और प्रकाशित करता है।',
      'f.col_legal': 'कानूनी जानकारी और नीतियाँ',
      'f.col_products': 'उत्पाद और सहायता',
      'f.langs_note': '11 भाषाएँ (Auto / RTL)',
      'p.imrich': 'आभासी Flex रिकॉर्ड बनाएं और वैश्विक रैंकिंग की तुलना करें।',
      'p.lifecodex': 'फ़ोन के रोज़मर्रा के उपयोग की आदतों से अपना पिक्सेल कोडेक्स भरें।',
      'p.movit': 'जिन सड़कों पर चलते हैं, उन्हें रोशन करके अपना खोज का नक्शा बनाएं।',
      'p.mural': 'बिल्लियों के निकलने का क्रम चुनें और फीकी दीवार की चित्रकारी को एक-एक पंक्ति में बहाल करें।',
      'p.squadron': 'बाएँ-दाएँ बचते हुए द्वार चुनें और अपने ड्रोन दस्ते को बढ़ाएं।',
      'p.stampit': 'एक टैप में प्रीपेड पास के बचे उपयोग दर्ज करें।',
      's.mm1': 'गली की चित्रकारी · फीके रंग लौटाएं',
      's.mm2': 'रंग भरने के लिए टैप करें · रंगों के अनुसार बिल्लियों का क्रम',
      's.mm3': 'अग्रिम संकेत · अगली पंक्ति देखें',
      's.mm4': 'बूस्टर · कठिन हिस्सों को पार करें',
      's.mm5': 'चित्रकारी पूरी · 3 स्टार से चरण पार',
      's.mv1': 'अपनी दुनिया बनाएं · चमकते रास्तों का नक्शा',
      's.mv3': 'आप चलते हैं · लाइव रास्ता रिकॉर्डिंग',
      's.mv4': 'नक्शा चमकता है · रोशन शहर का जाल',
      's.st1': 'आसान ट्रैकिंग · सभी पास एक जगह',
      's.st3': 'साफ़ नज़र · बचे उपयोग का स्टाम्प बोर्ड',
      's.st4': 'बिल्कुल सरल · पूरे हो चुके पास के स्टाम्प',
      's.lc1': 'उपलब्धि अनलॉक · पिक्सेल बैज प्राप्त',
      's.lc2': 'दैनिक कोडेक्स · 26/30 संकलित',
      's.ir1': 'वैश्विक Flex रैंकिंग पोडियम',
      's.ir3': '240+ देशों के ध्वज ग्रिड का दृश्य',
      's.sr1': 'द्वार चुनें · जोड़, ×2 या घटाव',
      's.sr2': 'दस्ता बढ़ाएं · ड्रोन की मारक क्षमता बढ़ती है',
      's.sr3': 'हथियार उन्नयन · हर दस स्तर पर नई मारक क्षमता',
      's.sr4': 'अभियान का बॉस · बैंगनी विशाल जहाज़ से मुकाबला'
    },
    vi: {
      'nav.games': 'Trò chơi',
      'nav.apps': 'Ứng dụng',
      'nav.deck': 'Thư viện',
      'nav.wall': 'Bức tường',
      'nav.lab': 'Lab',
      'd.f_all': 'Tất cả 6',
      'd.f_games': 'Trò chơi 2',
      'd.f_apps': 'Ứng dụng 4',
      'kind.game': 'Trò chơi',
      'kind.app': 'Ứng dụng',
      'btn.detail': 'Chi tiết',
      'btn.appstore': 'App Store',
      'btn.googleplay': 'Google Play',
      'btn.movit_detail': 'Chi tiết Movit',
      'btn.stampit_detail': 'Chi tiết Stampit',
      'c.act1_h2': 'Trải nghiệm các trò chơi di động nguyên bản',
      'c.act1_kicker': 'HỒI 01 · TRÒ CHƠI · iOS VÀ ANDROID',
      'c.act1_sub': 'Hai trò chơi đã phát hành: khám phá cảnh chơi thực tế qua ảnh chụp chính thức.',
      'c.act2_h2': 'Ứng dụng cho cuộc sống thường ngày',
      'c.act2_kicker': 'HỒI 02 · KHÁM PHÁ VÀ ỨNG DỤNG · iOS VÀ ANDROID',
      'c.act2_sub': 'Trang sản phẩm riêng của Movit và Stampit (/movit/, /stampit/) cùng liên kết chính thức đến hai cửa hàng.',
      'c.act3_h2': 'Tác phẩm nguyên bản trên Android',
      'c.act3_kicker': 'HỒI 03 · TÁC PHẨM ANDROID',
      'c.act3_sub': 'Hai tác phẩm đã phát hành trên Google Play, dành cho Android.',
      'c.lab_badge': 'LAB · ĐANG PHÁT TRIỂN',
      'c.lab_body': 'Khu vực tách biệt với sáu tác phẩm đã phát hành. Chỉ giới thiệu các nguyên mẫu được phép công bố là đang phát triển, không có huy hiệu cửa hàng hay ngày ra mắt dự kiến.',
      'c.lab_h2': 'Xưởng thử nghiệm cho những hành trình mới',
      'c.lab_r1': 'Tách biệt hoàn toàn với sáu tác phẩm đã phát hành',
      'c.lab_r2': 'Chỉ giới thiệu nguyên mẫu được phép công bố',
      'c.lab_r3': 'Không có nút cài đặt hay thông tin chưa xác minh cho tác phẩm chưa phát hành',
      'c.reel_hint': 'Chọn ảnh để chuyển cảnh chơi',
      'c.stage_pick': 'Đổi tác phẩm nổi bật',
      'c.studio_sub': 'Trưng bày cảnh chơi thực tế và các tác phẩm đã phát hành',
      'c.studio_tag': 'STUDIO TRÒ CHƠI VÀ ỨNG DỤNG ĐỘC LẬP · PURPLESHIP.IO',
      'f.brand_desc': 'Studio độc lập tự sáng tạo và phát hành ứng dụng, trò chơi nguyên bản.',
      'f.col_legal': 'Điều khoản và chính sách',
      'f.col_products': 'Sản phẩm và hỗ trợ',
      'f.langs_note': '11 ngôn ngữ (Auto / RTL)',
      'p.imrich': 'Tạo thành tích Flex ảo và so sánh bảng xếp hạng toàn cầu.',
      'p.lifecodex': 'Lấp đầy bộ sưu tập pixel từ thói quen dùng điện thoại mỗi ngày.',
      'p.movit': 'Thắp sáng mọi con đường bạn đi qua và tạo bản đồ khám phá của riêng mình.',
      'p.mural': 'Chọn thứ tự mèo bước ra để khôi phục bức tranh tường đã phai màu, từng hàng một.',
      'p.squadron': 'Né sang trái, phải và chọn cổng để mở rộng phi đội drone.',
      'p.stampit': 'Ghi lại lượt sử dụng còn lại của vé trả trước chỉ bằng một lần chạm.',
      's.mm1': 'Tranh tường trong hẻm · Khôi phục màu đã phai',
      's.mm2': 'Chạm để tô màu · Xếp mèo theo màu',
      's.mm3': 'Gợi ý tuyến đầu · Xem hàng tiếp theo',
      's.mm4': 'Vật phẩm hỗ trợ · Vượt đoạn khó',
      's.mm5': 'Hoàn thành tranh tường · Qua màn 3 sao',
      's.mv1': 'Vẽ thế giới của bạn · Đường đi phát sáng',
      's.mv3': 'Bạn bước đi · Ghi lại lộ trình trực tiếp',
      's.mv4': 'Bản đồ bừng sáng · Mạng lưới thành phố khám phá',
      's.st1': 'Theo dõi dễ dàng · Mọi thẻ lượt tại một nơi',
      's.st3': 'Luôn rõ ràng · Bảng dấu đếm lượt còn lại',
      's.st4': 'Thật đơn giản · Dấu xác nhận thẻ đã hoàn tất',
      's.lc1': 'Mở khóa thành tựu · Nhận huy hiệu pixel',
      's.lc2': 'Bách khoa hằng ngày · Đã thu thập 26/30',
      's.ir1': 'Bục xếp hạng Flex toàn cầu',
      's.ir3': 'Lưới cờ hơn 240 quốc gia',
      's.sr1': 'Chọn cổng · Cộng, ×2 hoặc trừ',
      's.sr2': 'Mở rộng phi đội · Tăng hỏa lực drone',
      's.sr3': 'Nâng cấp vũ khí · Hỏa lực mới sau mỗi mười cấp',
      's.sr4': 'Trùm chiến dịch · Đối đầu tàu mẹ màu tím'
    }
  };

  const TITLES = [
    {
      id: 'squadron',
      name: 'Squadron Rush',
      category: 'game',
      platforms: ['ios', 'android'],
      accent: '#A855F7',
      accentSoft: 'rgba(168, 85, 247, 0.24)',
      icon: '/assets/portfolio/icons/p03_squadron_rush_android_icon.png',
      descKey: 'p.squadron',
      iosUrl: 'https://apps.apple.com/us/app/squadron-rush/id6833396629',
      androidUrl: 'https://play.google.com/store/apps/details?id=io.purpleship.squadronrush',
      detailUrl: null,
      detailKey: null,
      shots: [
        { src: '/assets/portfolio/screenshots/p03_squadron_rush_android_shot4.png', capKey: 's.sr4', alt: 'Squadron Rush campaign boss battle screenshot' },
        { src: '/assets/portfolio/screenshots/p03_squadron_rush_android_shot1.png', capKey: 's.sr1', alt: 'Squadron Rush neon gate gameplay screenshot' },
        { src: '/assets/portfolio/screenshots/p03_squadron_rush_android_shot2.png', capKey: 's.sr2', alt: 'Squadron Rush growing drone swarm screenshot' },
        { src: '/assets/portfolio/screenshots/p03_squadron_rush_android_shot3.png', capKey: 's.sr3', alt: 'Squadron Rush upgraded bullet barrage screenshot' },
        { src: '/assets/portfolio/screenshots/p03_squadron_rush_android_shot5.png', capKey: 's.sr5', alt: 'Squadron Rush endless boss battle screenshot' }
      ]
    },
    {
      id: 'mural',
      name: 'Mural Meow',
      category: 'game',
      platforms: ['ios', 'android'],
      accent: '#F59E0B',
      accentSoft: 'rgba(245, 158, 11, 0.24)',
      icon: '/assets/portfolio/icons/p04_mural_meow_android_icon.png',
      descKey: 'p.mural',
      iosUrl: 'https://apps.apple.com/us/app/mural-meow/id6839172663',
      androidUrl: 'https://play.google.com/store/apps/details?id=io.purpleship.muralmeow',
      detailUrl: null,
      detailKey: null,
      shots: [
        { src: '/assets/portfolio/screenshots/p04_mural_meow_android_shot1.png', capKey: 's.mm1', alt: 'Mural Meow big alley cat mural screenshot' },
        { src: '/assets/portfolio/screenshots/p04_mural_meow_android_shot2.png', capKey: 's.mm2', alt: 'Mural Meow mid-paint puzzle screenshot' },
        { src: '/assets/portfolio/screenshots/p04_mural_meow_android_shot3.png', capKey: 's.mm3', alt: 'Mural Meow frontier hint screenshot' },
        { src: '/assets/portfolio/screenshots/p04_mural_meow_android_shot4.png', capKey: 's.mm4', alt: 'Mural Meow boosters screenshot' },
        { src: '/assets/portfolio/screenshots/p04_mural_meow_android_shot5.png', capKey: 's.mm5', alt: 'Mural Meow restored mural clear screenshot' }
      ]
    },
    {
      id: 'movit',
      name: 'Movit',
      category: 'app',
      platforms: ['ios', 'android'],
      accent: '#10B981',
      accentSoft: 'rgba(16, 185, 129, 0.22)',
      icon: '/assets/portfolio/icons/p01_movit_android_icon.png',
      descKey: 'p.movit',
      iosUrl: 'https://apps.apple.com/us/app/movit-light-your-path/id6747708096',
      androidUrl: 'https://play.google.com/store/apps/details?id=com.purpleship.projectf',
      detailUrl: '/movit/',
      detailKey: 'btn.movit_detail',
      shots: [
        { src: '/assets/portfolio/screenshots/p01_movit_android_shot5.png', capKey: 's.mv3', alt: 'Movit purple header glowing walk map screenshot' },
        { src: '/assets/portfolio/screenshots/p01_movit_android_shot6.png', capKey: 's.mv4', alt: 'Movit glowing explored city map screenshot' },
        { src: '/assets/portfolio/screenshots/p01_movit_android_shot1.png', capKey: 's.mv1', alt: 'Movit draws your world screenshot' },
        { src: '/assets/portfolio/screenshots/p01_movit_android_shot2.png', capKey: 's.mv2', alt: 'Movit every step path screenshot' }
      ]
    },
    {
      id: 'stampit',
      name: 'Stampit',
      category: 'app',
      platforms: ['ios', 'android'],
      accent: '#C084FC',
      accentSoft: 'rgba(192, 132, 252, 0.22)',
      icon: '/assets/portfolio/icons/p02_stampit_android_icon.png',
      descKey: 'p.stampit',
      iosUrl: 'https://apps.apple.com/us/app/stampit-easy-counts/id6753583567',
      androidUrl: 'https://play.google.com/store/apps/details?id=io.purpleship.stampit',
      detailUrl: '/stampit/',
      detailKey: 'btn.stampit_detail',
      shots: [
        { src: '/assets/portfolio/screenshots/p02_stampit_android_shot3.png', capKey: 's.st3', alt: 'Stampit count grid screenshot' },
        { src: '/assets/portfolio/screenshots/p02_stampit_android_shot4.png', capKey: 's.st4', alt: 'Stampit stamped passes screenshot' },
        { src: '/assets/portfolio/screenshots/p02_stampit_android_shot1.png', capKey: 's.st1', alt: 'Stampit track easily screenshot' },
        { src: '/assets/portfolio/screenshots/p02_stampit_android_shot2.png', capKey: 's.st2', alt: 'Stampit just tap screenshot' }
      ]
    },
    {
      id: 'lifecodex',
      name: 'LifeCodex',
      category: 'app',
      platforms: ['android'],
      accent: '#38BDF8',
      accentSoft: 'rgba(56, 189, 248, 0.22)',
      icon: '/assets/portfolio/icons/p05_lifecodex_android_icon.png',
      descKey: 'p.lifecodex',
      iosUrl: null,
      androidUrl: 'https://play.google.com/store/apps/details?id=io.purpleship.lifecodex',
      detailUrl: null,
      detailKey: null,
      shots: [
        { src: '/assets/portfolio/screenshots/p05_lifecodex_android_shot2.png', capKey: 's.lc2', alt: 'LifeCodex pixel codex collection screenshot' },
        { src: '/assets/portfolio/screenshots/p05_lifecodex_android_shot1.png', capKey: 's.lc1', alt: 'LifeCodex achievement unlocked screenshot' },
        { src: '/assets/portfolio/screenshots/p05_lifecodex_android_shot3.png', capKey: 's.lc3', alt: 'LifeCodex everyday habit entries screenshot' },
        { src: '/assets/portfolio/screenshots/p05_lifecodex_android_shot5.png', capKey: 's.lc4', alt: 'LifeCodex 41 of 150 dashboard screenshot' }
      ]
    },
    {
      id: 'imrich',
      name: "I'm Rich",
      category: 'app',
      platforms: ['android'],
      accent: '#E879F9',
      accentSoft: 'rgba(232, 121, 249, 0.24)',
      icon: '/assets/portfolio/icons/p06_im_rich_android_icon.png',
      descKey: 'p.imrich',
      iosUrl: null,
      androidUrl: 'https://play.google.com/store/apps/details?id=io.purpleship.imrich',
      detailUrl: null,
      detailKey: null,
      shots: [
        { src: '/assets/portfolio/screenshots/p06_im_rich_android_shot1.png', capKey: 's.ir1', alt: "I'm Rich global Flex ranking podium screenshot" },
        { src: '/assets/portfolio/screenshots/p06_im_rich_android_shot2.png', capKey: 's.ir2', alt: "I'm Rich country Flex modal screenshot" },
        { src: '/assets/portfolio/screenshots/p06_im_rich_android_shot3.png', capKey: 's.ir3', alt: "I'm Rich world flags grid screenshot" },
        { src: '/assets/portfolio/screenshots/p06_im_rich_android_shot4.png', capKey: 's.ir4', alt: "I'm Rich global leaderboard view screenshot" }
      ]
    }
  ];

  // 버전 번호는 /scripts/app-versions.js에서만 관리합니다.
  function versionLabel(id, separator) {
    const versions = (window.PurpleshipAppVersions || {})[id];
    if (!versions) return '';
    const { ios, android } = versions;
    if (ios && android && ios !== android) return `iOS v${ios} · Android v${android}`;
    const platforms = [ios && 'iOS', android && 'Android'].filter(Boolean).join(separator);
    return `v${ios || android} · ${platforms}`;
  }

  const TITLE_BY_ID = {};
  TITLES.forEach((t) => {
    t.version = versionLabel(t.id, ' & ');
    TITLE_BY_ID[t.id] = t;
  });

  function applyCardVersions() {
    document.querySelectorAll('[data-app-version]').forEach((el) => {
      const label = versionLabel(el.getAttribute('data-app-version'), ' · ');
      if (label) el.textContent = label;
    });
  }

  let currentLang = 'ko';
  let onLangChangedHooks = [];

  const F_TEXT = {
    ko:['현재 전시 중','다른 세상의 작은 장면들.','실제 출시 화면','선택해서 작품 전환','이전 화면','다음 화면','출시작 선택','출시 화면 갤러리'],
    en:['Currently showing','Small scenes from other worlds.','Real release screenshots','Select another work','Previous screenshot','Next screenshot','Released work selection','Release screenshot gallery'],
    zh:['当前展示','来自其他世界的小小场景。','真实发布截图','选择其他作品','上一张截图','下一张截图','选择已发布作品','发布截图画廊'],
    ja:['現在展示中','別の世界の小さな場面。','実際のリリース画面','作品を選択','前の画面','次の画面','リリース作品の選択','リリース画面ギャラリー'],
    es:['En exhibición','Pequeñas escenas de otros mundos.','Capturas de versiones publicadas','Elige otra obra','Captura anterior','Captura siguiente','Seleccionar obra publicada','Galería de capturas'],
    fr:['À découvrir','Petites scènes d’autres mondes.','Captures des versions publiées','Choisir une autre œuvre','Capture précédente','Capture suivante','Choisir une œuvre publiée','Galerie de captures'],
    de:['Aktuell ausgestellt','Kleine Szenen aus anderen Welten.','Screenshots veröffentlichter Werke','Anderes Werk auswählen','Vorheriges Bild','Nächstes Bild','Veröffentlichtes Werk wählen','Screenshot-Galerie'],
    ru:['Сейчас в галерее','Маленькие сцены из других миров.','Снимки выпущенных приложений','Выберите другое произведение','Предыдущий снимок','Следующий снимок','Выбор выпущенной работы','Галерея снимков'],
    ar:['يُعرض الآن','مشاهد صغيرة من عوالم أخرى.','لقطات من الإصدارات الفعلية','اختر عملاً آخر','اللقطة السابقة','اللقطة التالية','اختيار عمل منشور','معرض لقطات الإصدارات'],
    hi:['अभी प्रदर्शित','दूसरी दुनियाओं के छोटे दृश्य।','रिलीज़ के असली स्क्रीनशॉट','दूसरा काम चुनें','पिछला स्क्रीनशॉट','अगला स्क्रीनशॉट','रिलीज़ किया गया काम चुनें','स्क्रीनशॉट गैलरी'],
    vi:['Đang trưng bày','Những khung cảnh nhỏ từ thế giới khác.','Ảnh chụp bản phát hành thật','Chọn tác phẩm khác','Ảnh trước','Ảnh tiếp theo','Chọn tác phẩm đã phát hành','Thư viện ảnh phát hành']
  };
  const F_KEYS = ['f.current','f.tagline','f.real_shots','f.select','f.prev','f.next','f.work','f.gallery'];

  function resolveText(lang, key) {
    if (!key) return null;
    const fIndex = F_KEYS.indexOf(key);
    if (fIndex >= 0) return (F_TEXT[lang] || F_TEXT.en)[fIndex];
    const table = HOME_DICT[lang] || HOME_DICT.en;
    if (table && Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (HOME_DICT.en && Object.prototype.hasOwnProperty.call(HOME_DICT.en, key)) return HOME_DICT.en[key];
    if (HOME_DICT.ko && Object.prototype.hasOwnProperty.call(HOME_DICT.ko, key)) return HOME_DICT.ko[key];
    return null;
  }

  function applyHomeTranslations(lang) {
    currentLang = (lang || document.documentElement.getAttribute('lang') || 'ko').toLowerCase().split('-')[0];
    document.querySelectorAll('[data-home-i18n]').forEach((el) => {
      const key = el.getAttribute('data-home-i18n');
      const val = resolveText(currentLang, key);
      if (val) el.textContent = val;
    });
    onLangChangedHooks.forEach((fn) => fn());
  }

  const C_SHOT_DIMENSIONS = {
    '/assets/portfolio/screenshots/p01_movit_android_shot1.png': [273, 592],
    '/assets/portfolio/screenshots/p01_movit_android_shot5.png': [273, 592],
    '/assets/portfolio/screenshots/p01_movit_android_shot6.png': [273, 592],
    '/assets/portfolio/screenshots/p02_stampit_android_shot1.png': [273, 592],
    '/assets/portfolio/screenshots/p02_stampit_android_shot3.png': [273, 592],
    '/assets/portfolio/screenshots/p02_stampit_android_shot4.png': [273, 592],
    '/assets/portfolio/screenshots/p03_squadron_rush_android_shot1.png': [333, 592],
    '/assets/portfolio/screenshots/p03_squadron_rush_android_shot2.png': [333, 592],
    '/assets/portfolio/screenshots/p03_squadron_rush_android_shot3.png': [333, 592],
    '/assets/portfolio/screenshots/p03_squadron_rush_android_shot4.png': [333, 592],
    '/assets/portfolio/screenshots/p04_mural_meow_android_shot1.png': [333, 592],
    '/assets/portfolio/screenshots/p04_mural_meow_android_shot2.png': [333, 592],
    '/assets/portfolio/screenshots/p04_mural_meow_android_shot3.png': [333, 592],
    '/assets/portfolio/screenshots/p04_mural_meow_android_shot4.png': [333, 592],
    '/assets/portfolio/screenshots/p04_mural_meow_android_shot5.png': [333, 592],
    '/assets/portfolio/screenshots/p05_lifecodex_android_shot1.png': [333, 592],
    '/assets/portfolio/screenshots/p05_lifecodex_android_shot2.png': [333, 592],
    '/assets/portfolio/screenshots/p06_im_rich_android_shot1.png': [333, 592],
    '/assets/portfolio/screenshots/p06_im_rich_android_shot3.png': [333, 592]
  };

  function setShotImage(img, src, alt) {
    const size = C_SHOT_DIMENSIONS[src];
    if (size) {
      img.setAttribute('width', String(size[0]));
      img.setAttribute('height', String(size[1]));
    }
    if (src) img.src = src;
    if (alt) img.alt = alt;
  }

  function initCinemaStage() {
    const hero = document.getElementById('cinemaHero');
    if (!hero) return;
    const stateApi = window.PurpleShipFGallery;
    if (!stateApi) return;
    const entries = stateApi.catalog(TITLES, C_SHOT_DIMENSIONS);
    let state = stateApi.initial(entries, 'mural');
    const $ = (id) => document.getElementById(id);
    const tabs = Array.from(hero.querySelectorAll('[data-stage-pick]'));
    const panel = $('fGallery');
    const imgs = [0,1,2].map((i)=>$('fShot'+i));
    const prev = $('fPrev'), next = $('fNext');
    const rail = hero.querySelector('.f-work-rail');
    const offsets = Array.from(hero.querySelectorAll('[data-f-offset]'));
    const captionEl = $('fSceneCaption');
    const progressEl = $('fSceneProgress');
    let animToken=0, idleTimer=null, pointerStart=null, suppressClickUntil=0;
    const pad = (n) => String(n).padStart(2,'0');
    const local = (key) => resolveText(currentLang,key) || '';
    const isRtl = () => document.documentElement && document.documentElement.getAttribute('dir') === 'rtl';
    const reducedMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const updateLink = (el,url) => {
      if (!el) return;
      el.hidden = !url;
      if (url) el.href=url;
      else el.removeAttribute('href');
    };
    const localizedLabel = (el,key) => {
      if (el) {el.setAttribute('aria-label',local(key));el.title=local(key);}
    };
    const clearMotionClasses = () => {
      hero.classList.remove('f-changing','f-work-switch');
      if (panel) panel.classList.remove('f-scene-next','f-scene-prev');
    };
    const setTransitionState = (kind, dir) => {
      hero.setAttribute('data-f-transition', kind);
      hero.setAttribute('data-f-dir', dir);
      if (panel) {
        panel.setAttribute('data-f-transition', kind);
        panel.setAttribute('data-f-dir', dir);
      }
    };
    const resetDrag = (pointerId) => {
      pointerStart = null;
      if (!panel) return;
      panel.style.setProperty('--f-drag-x', '0px');
      panel.classList.remove('f-dragging');
      if (pointerId !== undefined && typeof panel.releasePointerCapture === 'function') {
        try {
          if (typeof panel.hasPointerCapture !== 'function' || panel.hasPointerCapture(pointerId)) {
            panel.releasePointerCapture(pointerId);
          }
        } catch (_) {}
      }
    };
    function renderStage(animate=false,announce=false,transitionKind='idle',dir='next') {
      const item = entries.find(p=>p.id===state.id);
      const currentIndex = (typeof stateApi.workIndex === 'function' ? stateApi.workIndex(entries, state) : entries.findIndex(p=>p.id===state.id)) + 1;
      const prog = typeof stateApi.progress === 'function' ? stateApi.progress(entries, state) : { index: state.shot, total: item.shots.length, ratio: (state.shot + 1) / item.shots.length };
      hero.setAttribute('data-stage-theme',item.id);
      hero.style.setProperty('--stage-accent',item.accent);
      hero.style.setProperty('--stage-glow',item.accentSoft);
      if (panel) panel.style.setProperty('--f-scene-progress', String(prog.ratio));
      if (progressEl) progressEl.style.setProperty('--f-scene-progress', String(prog.ratio));
      $('stageTitle').textContent=item.name+'.';
      $('stageKind').setAttribute('data-home-i18n',item.category==='game'?'kind.game':'kind.app');
      $('stageKind').textContent=local(item.category==='game'?'kind.game':'kind.app');
      $('stageVersion').textContent=item.version;
      $('stageDesc').setAttribute('data-home-i18n',item.descKey);
      $('stageDesc').textContent=local(item.descKey);
      $('fCurrentNumber').textContent=pad(currentIndex)+'—'+pad(entries.length);
      $('fWorkCount').textContent=pad(currentIndex)+' / '+pad(entries.length);
      $('fSceneNumber').textContent=pad(state.shot+1)+' / '+pad(item.shots.length);
      updateLink($('stageIos'),item.iosUrl);
      updateLink($('stageAndroid'),item.androidUrl);
      updateLink($('stageDetail'),item.detailUrl);
      if (item.detailUrl) {
        $('stageDetail').setAttribute('data-home-i18n',item.detailKey||'btn.detail');
        $('stageDetail').textContent=local(item.detailKey||'btn.detail');
      }
      const images=stateApi.visible(entries,state);
      const leadShot=images[0]||item.shots[0];
      const captionText=leadShot&&leadShot.capKey?local(leadShot.capKey):'';
      if (captionEl) {
        if (leadShot && leadShot.capKey) captionEl.setAttribute('data-home-i18n', leadShot.capKey);
        captionEl.textContent=captionText;
      }
      imgs.forEach((img,i)=>{
        if (!img) return;
        img.parentElement.hidden=!images[i];
        if(images[i])setShotImage(img,images[i].src,images[i].alt);
        else img.removeAttribute('src');
      });
      prev.disabled=next.disabled=item.shots.length<2;
      localizedLabel(prev,'f.prev');localizedLabel(next,'f.next');
      localizedLabel(panel,'f.gallery');localizedLabel(rail,'f.work');
      offsets.forEach((b)=>localizedLabel(b,'f.next'));
      tabs.forEach((btn)=>{
        const on=btn.getAttribute('data-stage-pick')===item.id;
        btn.classList.toggle('is-active',on);
        btn.setAttribute('aria-pressed',String(on));
        btn.setAttribute('tabindex',on?'0':'-1');
      });
      if (announce) {
        const liveParts=[item.name, pad(state.shot+1)+' / '+pad(item.shots.length)];
        if (captionText) liveParts.push(captionText);
        $('fLive').textContent=liveParts.join(' · ');
      }
      if (!animate) {
        clearMotionClasses();
        setTransitionState('idle', dir);
        return;
      }
      if (idleTimer !== null && typeof clearTimeout === 'function') {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
      setTransitionState(transitionKind, dir);
      clearMotionClasses();
      if (reducedMotion()) return;
      const token=++animToken;
      requestAnimationFrame(()=>{
        if(token!==animToken)return;
        hero.classList.add('f-changing');
        if (transitionKind === 'work') {
          hero.classList.add('f-work-switch');
        } else if (transitionKind === 'scene' && panel) {
          panel.classList.add(dir === 'prev' ? 'f-scene-prev' : 'f-scene-next');
        }
        if (typeof setTimeout === 'function') {
          idleTimer = setTimeout(()=>{
            if (token !== animToken) return;
            idleTimer = null;
            clearMotionClasses();
            setTransitionState('idle', dir);
          }, 420);
        }
      });
    }
    function change(nextState,focusWork=false,dirHint=null) {
      if(nextState===state)return;
      const prevState=state;
      const changedWork=nextState.id!==prevState.id;
      const computedDir=typeof stateApi.direction==='function'?stateApi.direction(entries,prevState,nextState):'next';
      const transitionKind=changedWork?'work':'scene';
      const dir=dirHint||(computedDir==='prev'||computedDir==='work-prev'?'prev':'next');
      state=nextState;
      renderStage(true,true,transitionKind,dir);
      if(changedWork&&focusWork) {
        const current=tabs.find(b=>b.getAttribute('data-stage-pick')===state.id);
        if(current){current.focus({preventScroll:true});current.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});}
      }
    }
    function scene(delta) {
      if (!Number.isInteger(delta) || delta === 0) return;
      change(stateApi.move(entries,state,delta),false,delta<0?'prev':'next');
    }
    function jumpShot(targetIndex) {
      const item = entries.find(p=>p.id===state.id);
      if (!item || !item.shots.length) return;
      const clamped = Math.max(0, Math.min(item.shots.length - 1, targetIndex));
      if (clamped === state.shot) return;
      const dir = clamped < state.shot ? 'prev' : 'next';
      change({ id: state.id, shot: clamped }, false, dir);
    }
    tabs.forEach(btn=>{
      btn.addEventListener('click',()=>change(stateApi.select(entries,state,btn.getAttribute('data-stage-pick'))));
      btn.addEventListener('keydown',ev=>{
        if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
          ev.preventDefault();
          const step=(ev.key==='ArrowRight'?1:-1)*(isRtl()?-1:1);
          change(stateApi.cycle(entries,state,step),true,step<0?'prev':'next');
        }else if(ev.key==='Home'||ev.key==='End'){
          ev.preventDefault();
          const targetId=entries[ev.key==='Home'?0:entries.length-1].id;
          change(stateApi.select(entries,state,targetId),true,ev.key==='Home'?'prev':'next');
        }
      });
    });
    prev.addEventListener('click',()=>scene(-1));
    next.addEventListener('click',()=>scene(1));
    offsets.forEach(btn=>btn.addEventListener('click',()=>{
      if(Date.now()>=suppressClickUntil)scene(Number(btn.getAttribute('data-f-offset')));
    }));
    panel.addEventListener('keydown',ev=>{
      if(ev.key==='ArrowRight'||ev.key==='ArrowLeft'){
        ev.preventDefault();
        const step=(ev.key==='ArrowRight'?1:-1)*(isRtl()?-1:1);
        scene(step);
      }else if(ev.key==='Home'){
        ev.preventDefault();
        jumpShot(0);
      }else if(ev.key==='End'){
        ev.preventDefault();
        const item=entries.find(p=>p.id===state.id);
        if(item)jumpShot(item.shots.length-1);
      }
    });
    panel.addEventListener('pointerdown',ev=>{
      if (ev.button!==0 && ev.pointerType==='mouse')return;
      if (ev.target && typeof ev.target.closest === 'function' && ev.target.closest('.f-gallery-controls'))return;
      pointerStart={x:ev.clientX,y:ev.clientY,id:ev.pointerId,locked:null};
      panel.style.setProperty('--f-drag-x','0px');
      panel.classList.remove('f-dragging');
    });
    panel.addEventListener('pointermove',ev=>{
      if(!pointerStart||pointerStart.id!==ev.pointerId)return;
      const dx=ev.clientX-pointerStart.x,dy=ev.clientY-pointerStart.y;
      if(!pointerStart.locked){
        if(Math.abs(dy)>8&&Math.abs(dy)>=Math.abs(dx)){
          pointerStart.locked='y';
          return;
        }
        if(Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){
          pointerStart.locked='x';
          if(typeof panel.setPointerCapture==='function'){
            try{panel.setPointerCapture(ev.pointerId);}catch(_){}
          }
        }
      }
      if(pointerStart.locked==='x'&&!reducedMotion()){
        const damped=Math.max(-48,Math.min(48,Math.round(dx*0.45)));
        panel.style.setProperty('--f-drag-x',damped+'px');
        panel.classList.add('f-dragging');
      }
    });
    panel.addEventListener('pointerup',ev=>{
      if(!pointerStart||pointerStart.id!==ev.pointerId)return;
      const dx=ev.clientX-pointerStart.x,dy=ev.clientY-pointerStart.y;
      const lockedY=pointerStart.locked==='y';
      resetDrag(ev.pointerId);
      if(!lockedY&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){
        suppressClickUntil=Date.now()+300;
        const delta=isRtl()?(dx>0?1:-1):(dx<0?1:-1);
        scene(delta);
      }
    });
    panel.addEventListener('pointercancel',ev=>{resetDrag(ev&&ev.pointerId);});
    panel.addEventListener('lostpointercapture',ev=>{resetDrag(ev&&ev.pointerId);});
    document.querySelectorAll('[data-reel-group]').forEach((group) => {
      const targetImg = group.querySelector('[data-reel-main]');
      const targetCap = group.querySelector('[data-reel-caption]');
      const thumbs = Array.prototype.slice.call(group.querySelectorAll('[data-reel-thumb]'));
      if (!targetImg || !thumbs.length) return;
      thumbs.forEach((btn) => {
        btn.addEventListener('click', () => {
          const src = btn.getAttribute('data-shot-src');
          const alt = btn.getAttribute('data-shot-alt');
          const capKey = btn.getAttribute('data-shot-cap');
          setShotImage(targetImg, src, alt);
          if (targetCap && capKey) {
            targetCap.setAttribute('data-home-i18n', capKey);
            targetCap.textContent = resolveText(currentLang, capKey) || '';
          }
          thumbs.forEach((t) => {
            const active = t === btn;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-pressed', String(active));
          });
        });
      });
    });
    onLangChangedHooks.push(()=>renderStage(false,false));
    renderStage(false,false);
  }

  function initGalleryDeck() {
    const deck = document.getElementById('galleryDeck');
    if (!deck) return;

    const filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-deck-filter]'));
    const railItems = Array.prototype.slice.call(document.querySelectorAll('[data-cartridge-id]'));
    const inspectBtns = Array.prototype.slice.call(document.querySelectorAll('[data-inspect-id]'));

    const dIcon = document.getElementById('deckIcon');
    const dTitle = document.getElementById('deckTitle');
    const dKind = document.getElementById('deckKind');
    const dVersion = document.getElementById('deckVersion');
    const dDesc = document.getElementById('deckDesc');
    const dIos = document.getElementById('deckIos');
    const dAnd = document.getElementById('deckAndroid');
    const dDetail = document.getElementById('deckDetail');
    const dMainImg = document.getElementById('deckMainShot');
    const dNextImg = document.getElementById('deckPeekShot');
    const dCaption = document.getElementById('deckCaption');
    const dCounter = document.getElementById('deckCounter');
    const dThumbs = document.getElementById('deckThumbs');
    const dPrev = document.getElementById('deckPrev');
    const dNext = document.getElementById('deckNext');
    const dCountLabel = document.getElementById('deckVisibleCount');

    let activeFilter = 'all';
    let activeTitleId = 'squadron';
    let activeShotIdx = 0;

    function renderShot() {
      const item = TITLE_BY_ID[activeTitleId] || TITLES[0];
      const shots = item.shots;
      if (activeShotIdx < 0) activeShotIdx = shots.length - 1;
      if (activeShotIdx >= shots.length) activeShotIdx = 0;
      const cur = shots[activeShotIdx];
      const nxt = shots[(activeShotIdx + 1) % shots.length];

      if (dMainImg) {
        dMainImg.src = cur.src;
        dMainImg.alt = cur.alt;
      }
      if (dNextImg && nxt) {
        dNextImg.src = nxt.src;
        dNextImg.alt = nxt.alt;
      }
      if (dCaption) {
        dCaption.setAttribute('data-home-i18n', cur.capKey);
        dCaption.textContent = resolveText(currentLang, cur.capKey) || '';
      }
      if (dCounter) {
        dCounter.textContent = String(activeShotIdx + 1).padStart(2, '0') + ' / ' + String(shots.length).padStart(2, '0');
      }
      if (dThumbs) {
        Array.prototype.slice.call(dThumbs.querySelectorAll('button')).forEach((b, idx) => {
          const on = idx === activeShotIdx;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
      }
    }

    function renderTitle(id, resetShot) {
      const item = TITLE_BY_ID[id] || TITLES[0];
      activeTitleId = item.id;
      if (resetShot) activeShotIdx = 0;

      deck.style.setProperty('--deck-accent', item.accent);
      deck.style.setProperty('--deck-glow', item.accentSoft);

      if (dIcon) {
        dIcon.src = item.icon;
        dIcon.alt = item.name;
      }
      if (dTitle) dTitle.textContent = item.name;
      if (dKind) {
        const kKey = item.category === 'game' ? 'kind.game' : 'kind.app';
        dKind.setAttribute('data-home-i18n', kKey);
        dKind.textContent = resolveText(currentLang, kKey) || item.category;
      }
      if (dVersion) dVersion.textContent = item.version;
      if (dDesc) {
        dDesc.setAttribute('data-home-i18n', item.descKey);
        dDesc.textContent = resolveText(currentLang, item.descKey) || '';
      }
      if (dIos) {
        if (item.iosUrl) {
          dIos.hidden = false;
          dIos.href = item.iosUrl;
        } else {
          dIos.hidden = true;
        }
      }
      if (dAnd && item.androidUrl) {
        dAnd.href = item.androidUrl;
      }
      if (dDetail) {
        if (item.detailUrl) {
          dDetail.hidden = false;
          dDetail.href = item.detailUrl;
          dDetail.setAttribute('data-home-i18n', item.detailKey || 'btn.detail');
          dDetail.textContent = resolveText(currentLang, item.detailKey || 'btn.detail') || 'Details';
        } else {
          dDetail.hidden = true;
        }
      }

      if (dThumbs) {
        while (dThumbs.firstChild) dThumbs.removeChild(dThumbs.firstChild);
        item.shots.forEach((s, idx) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'deck-thumb' + (idx === activeShotIdx ? ' is-active' : '');
          b.setAttribute('aria-pressed', String(idx === activeShotIdx));
          b.setAttribute('aria-label', item.name + ' screen ' + String(idx + 1));
          const im = document.createElement('img');
          im.src = s.src;
          im.alt = s.alt;
          b.appendChild(im);
          b.addEventListener('click', () => {
            activeShotIdx = idx;
            renderShot();
          });
          dThumbs.appendChild(b);
        });
      }

      railItems.forEach((btn) => {
        const on = btn.getAttribute('data-cartridge-id') === item.id;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });

      renderShot();
    }

    function applyFilter(mode) {
      activeFilter = mode || 'all';
      let visibleCount = 0;
      let firstVisibleId = null;
      let activeStillVisible = false;

      railItems.forEach((btn) => {
        const id = btn.getAttribute('data-cartridge-id');
        const item = TITLE_BY_ID[id];
        if (!item) return;
        let show = true;
        if (activeFilter === 'game') show = item.category === 'game';
        else if (activeFilter === 'app') show = item.category === 'app';
        else if (activeFilter === 'ios') show = item.platforms.indexOf('ios') !== -1;
        else if (activeFilter === 'android') show = item.platforms.indexOf('android') !== -1;
        btn.hidden = !show;
        if (show) {
          visibleCount += 1;
          if (!firstVisibleId) firstVisibleId = id;
          if (id === activeTitleId) activeStillVisible = true;
        }
      });

      if (dCountLabel) dCountLabel.textContent = String(visibleCount);

      filterBtns.forEach((btn) => {
        const on = btn.getAttribute('data-deck-filter') === activeFilter;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', String(on));
      });

      if (!activeStillVisible && firstVisibleId) {
        renderTitle(firstVisibleId, true);
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-deck-filter'));
      });
    });

    railItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderTitle(btn.getAttribute('data-cartridge-id'), true);
      });
    });

    inspectBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-inspect-id');
        applyFilter('all');
        renderTitle(id, true);
        deck.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if (dPrev) {
      dPrev.addEventListener('click', () => {
        activeShotIdx -= 1;
        renderShot();
      });
    }
    if (dNext) {
      dNext.addEventListener('click', () => {
        activeShotIdx += 1;
        renderShot();
      });
    }

    onLangChangedHooks.push(() => renderTitle(activeTitleId, false));
    applyFilter('all');
    renderTitle(activeTitleId, true);
  }

  function boot() {
    applyCardVersions();
    initCinemaStage();
    initGalleryDeck();
    const current = window.i18n && window.i18n.getCurrentLanguage ? window.i18n.getCurrentLanguage() : null;
    if (current) applyHomeTranslations(current);
    document.addEventListener('i18n:applied', (ev) => {
      applyHomeTranslations(ev && ev.detail ? ev.detail.language : null);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
