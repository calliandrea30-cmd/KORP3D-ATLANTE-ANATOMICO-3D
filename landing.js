// ============================================================================
// KORP3D v8.0 — ZERO-LAG HYBRID LANDING + DASHBOARD CONTROLLER
// Pure GPU-composited transitions, instant layer switcher, icon-chip filtering,
// bilingual IT/EN support, Spotlight search, and PWA install handler.
// Zero heavy WebGL on Homepage -> guaranteed 60 FPS everywhere!
// ============================================================================

(function () {
  const LANG_KEY = 'korp3d_lang';

  const HERO_LAYERS = {
    ecorche: {
      url: 'app/',
      it: {
        kicker: 'SISTEMA COMPLETO · 8 APPARATI',
        title: 'Corpo Umano Intero',
        desc: 'Scheletro, muscolatura stratificata, cuore, polmoni, visceri addominali e grandi vasi esplorabili per strati e piani di sezione.'
      },
      en: {
        kicker: 'COMPLETE ATLAS · 8 SYSTEMS',
        title: 'Complete Human Body',
        desc: 'Skeleton, layered musculature, heart, lungs, abdominal viscera, and major vessels for layer-by-layer dissection and section planes.'
      }
    },
    viscera: {
      url: 'app/?mode=organs&organ=heart',
      it: {
        kicker: 'VISCERI & CIRCOLAZIONE · STUDIO D’ORGANO',
        title: 'Organi Interni & Vasi',
        desc: 'Cuore con valvole apribili, polmoni e albero bronchiale BI–BX, fegato negli 8 segmenti di Couinaud, reni, pelvi renali e vasi maggiori.'
      },
      en: {
        kicker: 'VISCERA & VESSELS · ORGAN STUDIOS',
        title: 'Internal Organs & Vessels',
        desc: 'Cutaway heart valves, translucent lungs & BI–BX bronchial tree, 8-segment liver, kidneys with internal pelves, and major vascular trunks.'
      }
    },
    skeleton: {
      url: 'app/?mode=skull',
      it: {
        kicker: 'OSTEOLOGIA · 1.200+ REPERI OSSEI',
        title: 'Sistema Scheletrico',
        desc: 'Tutte le 206 ossa con cartilagini articolari, oltre 1.200 rilievi ossei cliccabili in superficie e Studio del Cranio dedicato.'
      },
      en: {
        kicker: 'OSTEOLOGY · 1,200+ BONE LANDMARKS',
        title: 'Skeletal System',
        desc: 'All 206 bones with articular cartilages, over 1,200 clickable surface landmarks, and a dedicated Skull Studio.'
      }
    }
  };

  const DICT = {
    it: {
      page_title: 'KORP3D — Atlante di Anatomia Umana 3D | Free 3D Anatomy Atlas',
      skip_to_content: 'Vai al contenuto principale',
      nav_atlas: 'Atlante',
      nav_organs: 'Apparati',
      nav_skull: 'Cranio',
      nav_dental: 'Odonto',
      nav_game: '🔥 Gioca',
      gp_kicker: '🔥 NUOVO · ACTIVE RECALL 3D · 100% GRATUITO',
      gp_title: 'Impara l’anatomia <span>giocando in 3D.</span>',
      gp_desc: 'Una struttura si illumina sul corpo umano 3D: digita il nome in velocità, cliccala direttamente sul modello o mettiti alla prova in modalità Esame — in Italiano, Inglese e Latino TA2.',
      gp_cta_play: 'Apri KORP3D Game',
      gp_cta_daily: '📅 Sfida del Giorno (10 parti) ↗',
      gp_m1_t: 'Pratica (Speed-Typing)',
      gp_m1_s: 'Digita i nomi con testo guida & WPM',
      gp_m2_t: 'Trova in 3D',
      gp_m2_s: 'Ruota il modello e clicca la struttura',
      gp_m3_t: 'Modalità Esame',
      gp_m3_s: 'Solo prima lettera · Record & Trofei 🏆',
      search_placeholder: 'Cerca organo, osso, nervo...',
      nav_launch: 'Apri Modello 3D',
      hero_kicker: 'ATLANTE ANATOMICO 3D · GRATUITO · IT / EN',
      hero_title: 'Anatomia Umana<br><span>in 3D dal browser.</span>',
      hero_subtitle: 'Studia gli 8 apparati del corpo umano, oltre 1.200 reperi ossei, le 22 ossa del cranio, le arcate dentarie FDI e la morfologia interna degli organi. Gratuito su computer, iPad e smartphone.',
      hero_cta: 'Apri Modello 3D',
      hero_cta_sub: 'Avvio istantaneo · Gratis nel browser',
      hero_figure_cta: 'Tocca per aprire in 3D',
      hero_cta_secondary: 'Scegli Apparato',
      layer_ecorche: 'Muscoli & Scheletro',
      layer_viscera: 'Organi & Vasi',
      layer_skeleton: 'Solo Scheletro',
      corner_title: 'Nomenclatura TA2',
      corner_desc: 'Terminologia anatomica ufficiale in italiano, inglese e latino con schede Wikipedia integrate.',
      corner_stat_label: 'Strutture 3D',
      m_bones: 'Ossa',
      m_bvh: 'Reperi ossei',
      m_layers: 'Strati',
      m_access: 'Accesso',
      m_free: 'Gratis',
      pill_organs: 'Studio Apparati ↗',
      pill_skull: 'Studio Cranio ↗',
      pill_dental: 'Odonto FDI ↗',
      regions_quick: 'Isola Distretto',
      r_head: 'Testa',
      r_thorax: 'Torace',
      r_abdomen: 'Addome',
      r_upper: 'Arto Sup.',
      r_lower: 'Arto Inf.',
      sec_eyebrow_sub: 'STUDI SPECIALISTICI & ORGANI',
      sec_title_sub: 'Studio sistematico e moduli dedicati',
      sec_desc_sub: 'Passa dalla vista del corpo intero ai moduli specialistici con apertura delle cavità, viste esplose e terminologia TA2.',
      cat_heart: 'Cuore',
      cat_lungs: 'Polmoni',
      cat_skull: 'Cranio',
      b1_badge: 'MORFOLOGIA INTERNA',
      b1_title: 'Studio Apparati: apri cavità, valvole e bronchi in 3D',
      b2_badge: 'CRANIO & ODONTOIATRIA',
      b2_title: '22 ossa craniche esplose, 18 suture e arcate FDI 11–47',
      b_open: 'Apri Studio ↗',
      flt_all: 'Tutti gli Studi',
      flt_cardio: 'Cuore & Polmoni',
      flt_viscera: 'Digerente & Pelvi',
      flt_head: 'Cranio & Odonto',
      flt_body: 'Sistematica',
      c_heart_t: 'Cuore & Valvole',
      c_heart_s: '4 camere · Valvole · Papillari',
      c_resp_t: 'Polmoni & Bronchi',
      c_resp_s: 'Trachea · Segmentali BI–BX',
      c_skull_t: 'Studio del Cranio',
      c_skull_s: '22 ossa · 18 suture · CN I–XII',
      c_dental_t: 'Odontoiatria FDI',
      c_dental_s: 'Denti 11–47 · ATM · V2/V3',
      c_dig_t: 'Apparato Digerente',
      c_dig_s: 'Fegato 8 segm. · Stomaco · Colon',
      c_urin_t: 'Apparato Urinario',
      c_urin_s: 'Reni · Pelvi interne · Vescica',
      c_gen_t: 'Apparato Genitale',
      c_gen_s: 'Prostata · Dotti · Esploso 3D',
      c_body_t: 'Corpo Intero',
      c_body_s: '8 apparati · 6 strati · Bisturi',
      h_eng_k: 'STRUMENTI DI STUDIO',
      h_eng_t: 'Pensato per lo studio universitario',
      hb_1: 'Esplorazione fluida su computer, iPad e smartphone senza installare programmi',
      hb_2: 'Oltre 1.200 reperi ossei evidenziabili, origini e inserzioni muscolari e piani di sezione',
      hb_3: 'Schede Wikipedia in italiano e inglese con nomenclatura anatomica TA2',
      h_pwa_k: 'APP & OFFLINE',
      h_pwa_t: 'Salva su iPad, Smartphone o PC',
      pwa_ios: '<li>Apri <strong>KORP3D</strong> in Safari su iPad o iPhone.</li><li>Tocca <strong>Condividi</strong> → <strong>Aggiungi alla schermata Home</strong>.</li>',
      pwa_android: '<li>Apri <strong>KORP3D</strong> in Chrome su Android.</li><li>Tocca il menu <strong>⋮</strong> → <strong>Installa app</strong>.</li>',
      pwa_desktop: '<li>Apri <strong>KORP3D</strong> in Chrome, Edge o Safari.</li><li>Clicca <strong>Installa App</strong> nella barra degli indirizzi.</li>',
      pwa_btn: 'Installa App',
      pwa_open: 'Apri Atlante 3D ↗',
      h_kofi_k: 'PROGETTO GRATUITO',
      h_kofi_t: 'Sostieni lo sviluppo su Ko-fi',
      h_kofi_d: 'Nessun abbonamento e nessuna pubblicità. Se usi KORP3D per preparare gli esami, puoi contribuire volontariamente con un caffè.',
      kofi_cta: 'Sostieni su Ko-fi ↗',
      footer_legal: 'Modelli 3D derivati da <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP) e contributi inclusi in Z-Anatomy (CAHID Dundee CC BY 4.0; Inner Ear CC BY-NC-SA 4.0; Kidney CC BY-NC 4.0). Voci <strong>Wikipedia</strong> (CC BY-SA 4.0) e nomenclatura <strong>TA2</strong>. <a href="https://github.com/korp3d/korp3d.github.io/blob/main/ATTRIBUTIONS.md" target="_blank" rel="noopener">Attribuzioni e licenze</a>.',
      footer_disclaimer: 'Esclusivamente a scopo didattico e informativo: KORP3D non è un dispositivo medico e non sostituisce testi accademici, diagnosi o consulenze mediche.'
    },
    en: {
      page_title: 'KORP3D — Free Interactive 3D Human Anatomy Atlas',
      skip_to_content: 'Skip to main content',
      nav_atlas: 'Atlas',
      nav_organs: 'Organs',
      nav_skull: 'Skull',
      nav_dental: 'Dental',
      nav_game: '🔥 Play',
      gp_kicker: '🔥 NEW · 3D ACTIVE RECALL · 100% FREE',
      gp_title: 'Learn anatomy by <span>playing in 3D.</span>',
      gp_desc: 'A structure lights up on the real 3D body: speed-type its name, find it directly on the model, or test yourself in Exam Mode — in Italian, English & Latin TA2.',
      gp_cta_play: 'Open KORP3D Game',
      gp_cta_daily: '📅 Daily Challenge (10 parts) ↗',
      gp_m1_t: 'Practise (Speed-Typing)',
      gp_m1_s: 'Type names with ghost cue & live WPM',
      gp_m2_t: 'Find in 3D',
      gp_m2_s: 'Rotate the model and click the exact part',
      gp_m3_t: 'Exam Mode',
      gp_m3_s: 'First letter only · Records & Trophies 🏆',
      search_placeholder: 'Search organ, bone, nerve...',
      nav_launch: 'Open 3D Model',
      hero_kicker: '3D ANATOMY ATLAS · FREE · IT / EN',
      hero_title: 'Human Anatomy<br><span>in 3D in your browser.</span>',
      hero_subtitle: 'Study all 8 human body systems, over 1,200 clickable bone landmarks, 22 cranial bones, FDI dental arches, and internal organ morphology. Free on desktop, iPad, and smartphone.',
      hero_cta: 'Open 3D Model',
      hero_cta_sub: 'Instant launch · Free in browser',
      hero_figure_cta: 'Tap to open in 3D',
      hero_cta_secondary: 'Browse Systems',
      layer_ecorche: 'Muscles & Skeleton',
      layer_viscera: 'Organs & Vessels',
      layer_skeleton: 'Skeleton Only',
      corner_title: 'TA2 Nomenclature',
      corner_desc: 'Official anatomical terminology in Italian, English, and Latin with integrated Wikipedia entries.',
      corner_stat_label: '3D Structures',
      m_bones: 'Bones',
      m_bvh: 'Landmarks',
      m_layers: 'Layers',
      m_access: 'Access',
      m_free: 'Free',
      pill_organs: 'Organ Studios ↗',
      pill_skull: 'Skull Studio ↗',
      pill_dental: 'Dental FDI ↗',
      regions_quick: 'Isolate Region',
      r_head: 'Head',
      r_thorax: 'Thorax',
      r_abdomen: 'Abdomen',
      r_upper: 'Upper Limb',
      r_lower: 'Lower Limb',
      sec_eyebrow_sub: 'SPECIALIST STUDIOS & ORGANS',
      sec_title_sub: 'Systematic anatomy and dedicated organ studios',
      sec_desc_sub: 'Move from the full body to focused modules with cavity cutaways, exploded views, and bilingual TA2 terminology.',
      cat_heart: 'Heart',
      cat_lungs: 'Lungs',
      cat_skull: 'Skull',
      b1_badge: 'INTERNAL MORPHOLOGY',
      b1_title: 'Organ Studios: inspect cardiac valves, chambers & bronchi in 3D',
      b2_badge: 'SKULL & DENTISTRY',
      b2_title: '22 exploded cranial bones, 18 sutures & FDI 11–47 arches',
      b_open: 'Open Studio ↗',
      flt_all: 'All Studios',
      flt_cardio: 'Heart & Lungs',
      flt_viscera: 'Digestive & Pelvis',
      flt_head: 'Skull & Dental',
      flt_body: 'Systematic',
      c_heart_t: 'Heart & Valves',
      c_heart_s: '4 chambers · Valves · Papillary',
      c_resp_t: 'Lungs & Bronchi',
      c_resp_s: 'Trachea · BI–BX Segmental',
      c_skull_t: 'Skull Studio',
      c_skull_s: '22 bones · 18 sutures · CN I–XII',
      c_dental_t: 'Dental FDI',
      c_dental_s: 'Teeth 11–47 · TMJ · V2/V3',
      c_dig_t: 'Digestive System',
      c_dig_s: '8 Liver segm. · Stomach · Colon',
      c_urin_t: 'Urinary System',
      c_urin_s: 'Kidneys · Internal pelves · Bladder',
      c_gen_t: 'Genital System',
      c_gen_s: 'Prostate · Ducts · 3D Explode',
      c_body_t: 'Full Body',
      c_body_s: '8 systems · 6 layers · Scalpel',
      h_eng_k: 'STUDY TOOLS',
      h_eng_t: 'Designed for university anatomy study',
      hb_1: 'Smooth navigation on desktop, iPad, and smartphone with no software installation',
      hb_2: 'Over 1,200 highlightable bone landmarks, muscle attachments, and section planes',
      hb_3: 'Integrated Italian and English Wikipedia entries with official TA2 terminology',
      h_pwa_k: 'APP & OFFLINE',
      h_pwa_t: 'Save on iPad, Smartphone, or PC',
      pwa_ios: '<li>Open <strong>KORP3D</strong> in Safari on iPad or iPhone.</li><li>Tap <strong>Share</strong> → <strong>Add to Home Screen</strong>.</li>',
      pwa_android: '<li>Open <strong>KORP3D</strong> in Chrome on Android.</li><li>Tap <strong>⋮</strong> → <strong>Install app</strong>.</li>',
      pwa_desktop: '<li>Open <strong>KORP3D</strong> in Chrome, Edge, or Safari.</li><li>Click <strong>Install App</strong> in the address bar.</li>',
      pwa_btn: 'Install App',
      pwa_open: 'Launch 3D Atlas ↗',
      h_kofi_k: 'FREE PROJECT',
      h_kofi_t: 'Support development on Ko-fi',
      h_kofi_d: 'No subscription and no ads. If KORP3D helps you prepare for exams, you can make a voluntary contribution.',
      kofi_cta: 'Support on Ko-fi ↗',
      footer_legal: '3D models derived from <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP), and sub-models included via Z-Anatomy (CAHID Dundee CC BY 4.0; Inner Ear CC BY-NC-SA 4.0; Kidney CC BY-NC 4.0). <strong>Wikipedia</strong> (CC BY-SA 4.0) &amp; <strong>TA2</strong>. <a href="https://github.com/korp3d/korp3d.github.io/blob/main/ATTRIBUTIONS.md" target="_blank" rel="noopener">Attributions &amp; licenses</a>.',
      footer_disclaimer: 'For educational and informational use only: KORP3D is not a medical device and does not replace academic textbooks, clinical diagnosis, or medical advice.'
    }
  };

  const SEARCH_INDEX = [
    { it: 'Corpo Intero (8 Apparati)', en: 'Full Body (8 Systems)', cat: 'Atlante', href: 'app/' },
    { it: 'Cuore & Valvole Cardiache', en: 'Heart & Cardiac Valves', cat: 'Apparati', href: 'app/?mode=organs&organ=heart' },
    { it: 'Polmoni & Albero Bronchiale (BI–BX)', en: 'Lungs & Bronchial Tree (BI–BX)', cat: 'Apparati', href: 'app/?mode=organs&organ=respiratory' },
    { it: 'Studio del Cranio (22 Ossa & 18 Suture)', en: 'Skull Studio (22 Bones & 18 Sutures)', cat: 'Cranio', href: 'app/?mode=skull' },
    { it: 'Odontoiatria FDI 11–47 & ATM', en: 'Dental FDI 11–47 & TMJ', cat: 'Odonto', href: 'app/?mode=dental' },
    { it: 'Apparato Digerente & Fegato I–VIII', en: 'Digestive System & Liver I–VIII', cat: 'Apparati', href: 'app/?mode=organs&organ=digestive' },
    { it: 'Apparato Urinario & Pelvi Renali', en: 'Urinary System & Renal Pelves', cat: 'Apparati', href: 'app/?mode=organs&organ=urinary' },
    { it: 'Apparato Genitale & Prostata', en: 'Genital System & Prostate', cat: 'Apparati', href: 'app/?mode=organs&organ=genital' },
    { it: 'Omero (Osso & Reperi)', en: 'Humerus (Bone & Landmarks)', cat: 'Scheletro', href: 'app/?search=Humerus' },
    { it: 'Femore & Anca', en: 'Femur & Hip', cat: 'Scheletro', href: 'app/?search=Femur' },
    { it: 'Nervi Cranici I–XII', en: 'Cranial Nerves I–XII', cat: 'Cranio', href: 'app/?mode=skull&tab=foramina' },
    { it: 'Testa & Collo', en: 'Head & Neck', cat: 'Distretto', href: 'app/?region=head_neck' },
    { it: 'Torace & Mediastino', en: 'Thorax & Mediastinum', cat: 'Distretto', href: 'app/?region=thorax' },
    { it: 'Addome & Pelvi', en: 'Abdomen & Pelvis', cat: 'Distretto', href: 'app/?region=abdomen_pelvis' },
    { it: 'Arto Superiore', en: 'Upper Limb', cat: 'Distretto', href: 'app/?region=upper_limb' },
    { it: 'Arto Inferiore', en: 'Lower Limb', cat: 'Distretto', href: 'app/?region=lower_limb' }
  ];

  let currentLang = localStorage.getItem(LANG_KEY) || ((navigator.language || 'it').toLowerCase().startsWith('en') ? 'en' : 'it');
  if (currentLang !== 'it' && currentLang !== 'en') currentLang = 'it';
  let activeHeroLayer = 'ecorche';
  let activePwaOs = 'ios';
  let deferredInstallPrompt = null;

  function withLang(url) {
    if (!url) return 'app/';
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}lang=${currentLang}`;
  }

  function renderHeroLayer() {
    const cfg = HERO_LAYERS[activeHeroLayer] || HERO_LAYERS.ecorche;
    const copy = cfg[currentLang];

    document.querySelectorAll('[data-hero-img]').forEach((img) => {
      img.classList.toggle('active', img.getAttribute('data-hero-img') === activeHeroLayer);
    });
    document.querySelectorAll('[data-hero-layer]').forEach((btn) => {
      const act = btn.getAttribute('data-hero-layer') === activeHeroLayer;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-selected', String(act));
    });

    const kEl = document.getElementById('hero-card-kicker');
    const tEl = document.getElementById('hero-card-title');
    const dEl = document.getElementById('hero-card-desc');
    const lEl = document.getElementById('hero-card-link');
    if (kEl) kEl.textContent = copy.kicker;
    if (tEl) tEl.textContent = copy.title;
    if (dEl) dEl.textContent = copy.desc;
    if (lEl) {
      lEl.setAttribute('data-app-link', cfg.url);
      lEl.href = withLang(cfg.url);
    }
  }

  function renderPwaSteps() {
    const el = document.getElementById('pwa-steps-list');
    if (!el) return;
    const dict = DICT[currentLang];
    el.innerHTML = activePwaOs === 'android' ? dict.pwa_android : (activePwaOs === 'desktop' ? dict.pwa_desktop : dict.pwa_ios);
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'it';
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    const dict = DICT[currentLang];
    document.title = dict.page_title;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const k = el.getAttribute('data-i18n-html');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k]) el.placeholder = dict[k];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const act = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });

    document.querySelectorAll('[data-app-link]').forEach((a) => {
      a.href = withLang(a.getAttribute('data-app-link'));
    });

    renderHeroLayer();
    renderPwaSteps();
  }

  // Hero Layer Switcher (Zero-Lag CSS Crossfade)
  document.querySelectorAll('[data-hero-layer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeHeroLayer = btn.getAttribute('data-hero-layer') || 'ecorche';
      renderHeroLayer();
    });
  });

  // Flix.id Horizontal Icon-Chip Filter
  document.querySelectorAll('.icon-filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.getAttribute('data-filter');
      document.querySelectorAll('.icon-filter-chip').forEach((c) => {
        const act = c === chip;
        c.classList.toggle('active', act);
        c.setAttribute('aria-selected', String(act));
      });
      document.querySelectorAll('#catalog-grid .catalog-card').forEach((card) => {
        const cat = card.getAttribute('data-cat');
        card.hidden = !(f === 'all' || cat === f);
      });
    });
  });

  // Language Toggle
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

  // PWA Tabs & Install Prompt
  document.querySelectorAll('.pwa-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activePwaOs = tab.getAttribute('data-os') || 'ios';
      document.querySelectorAll('.pwa-tab').forEach((t) => {
        const act = t === tab;
        t.classList.toggle('active', act);
        t.setAttribute('aria-selected', String(act));
      });
      renderPwaSteps();
    });
  });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('btn-install-pwa');
    if (btn) btn.hidden = false;
  });
  document.getElementById('btn-install-pwa')?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  });

  // Spotlight Search
  const searchInput = document.getElementById('landing-search-input');
  const searchResults = document.getElementById('landing-search-results');

  function renderSearch(query) {
    if (!searchResults) return;
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      return;
    }
    const matches = SEARCH_INDEX.filter((item) =>
      item.it.toLowerCase().includes(q) ||
      item.en.toLowerCase().includes(q) ||
      item.cat.toLowerCase().includes(q)
    ).slice(0, 6);

    if (!matches.length) {
      const direct = withLang(`app/?search=${encodeURIComponent(query.trim())}`);
      searchResults.innerHTML = `<a href="${direct}" class="search-result-row"><strong>${query.trim()}</strong><span class="search-result-tag">${currentLang === 'en' ? 'Search 3D ↗' : 'Cerca in 3D ↗'}</span></a>`;
      searchResults.hidden = false;
      return;
    }

    searchResults.innerHTML = matches.map((m) =>
      `<a href="${withLang(m.href)}" class="search-result-row"><strong>${m[currentLang]}</strong><span class="search-result-tag">${m.cat} ↗</span></a>`
    ).join('');
    searchResults.hidden = false;
  }

  searchInput?.addEventListener('input', () => renderSearch(searchInput.value));
  searchInput?.addEventListener('focus', () => { if (searchInput.value.trim()) renderSearch(searchInput.value); });
  document.getElementById('rail-search-trigger')?.addEventListener('click', () => {
    searchInput?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pill-search-wrap') && searchResults) {
      searchResults.hidden = true;
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === 'Escape' && searchResults) {
      searchResults.hidden = true;
    }
  });

  applyLanguage(currentLang);
})();
