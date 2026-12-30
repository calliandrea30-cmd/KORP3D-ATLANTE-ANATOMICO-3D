// ============================================================================
// KORP3D v3.0 — LANDING ENGINE (BILINGUAL IT ↔ EN · BLUEPRINT STAGE · SEARCH)
// Zero heavy WebGL on homepage: 60 FPS GPU-only UI & instant deep-link search
// ============================================================================

(function () {
  const LANG_KEY = 'korp3d_lang';

  const DICT = {
    it: {
      page_title: 'KORP3D — Atlante di Anatomia Umana 3D Gratis | Free 3D Human Anatomy Atlas',
      nav_modules: 'Moduli 3D',
      nav_regions: 'Distretti',
      nav_features: 'Strumenti',
      nav_install: 'App & Offline',
      nav_kofi: 'Ko-fi',
      nav_launch: 'Apri Atlante',
      hero_eyebrow: 'TA2 OPEN ANATOMY ENGINE · 100% GRATUITO',
      hero_headline: 'L’Anatomia Umana.<br><span>Ripensata in 3D.</span>',
      hero_lead: 'Un atlante anatomico tridimensionale ad alta fedeltà direttamente nel browser, senza abbonamenti né installazioni obbligatorie. Progettato per Medicina, Odontoiatria, Fisioterapia e Professioni Sanitarie.',
      search_placeholder: 'Cerca osso, muscolo, nervo, sutura o dente FDI (es. Omero, Pterion, Vago)...',
      cta_launch: 'Avvia Atlante 3D',
      cta_skull: 'Studio del Cranio',
      metric_v1: '1.500+',
      metric_v2: '1.200+',
      metric_structures: 'Strutture TA2',
      metric_landmarks: 'Reperi Ossei BVH',
      metric_systems: 'Apparati 3D',
      metric_free: 'Gratis per sempre',
      bp_open: 'Apri in 3D',
      bp_tab_0: 'Corpo Intero',
      bp_tab_1: 'Muscoli & Nervi',
      bp_tab_2: 'Osteologia Cranica',
      bp_tab_3: 'Articolazioni',
      bp_tag_0: 'CORPO INTERO · 8 APPARATI',
      bp_title_0: 'Anatomia Sistematica Completa',
      bp_sub_0: 'Dissezione a 6 strati · Ossa scolpite PBR · Piani di sezione',
      bp_tag_1: 'MIO-NEUROLOGIA · LIVELLI',
      bp_title_1: 'Muscoli, Nervi & Origini 3D',
      bp_sub_1: 'Fibre striate realistiche · Origini e inserzioni proiettate sullo scheletro',
      bp_tag_2: 'CRANIO · 22 OSSA · 18 SUTURE',
      bp_title_2: 'Studio del Cranio & Base Cranica',
      bp_sub_2: 'Esploso 3D · Apertura calotta · Fori della base e Nervi Cranici I–XII',
      bp_tag_3: 'ARTROLOGIA · BIOMECCANICA',
      bp_title_3: 'Articolazioni Chiave Isolate',
      bp_sub_3: 'Ginocchio, Spalla, Anca e Gomito con capsula apribile e vasi/nervi',
      mod_kicker: 'MODULI SPECIALISTICI 3D',
      mod_title: 'Tavole interattive pronte per lo studio',
      flt_all: 'Tutti (8)',
      flt_neuro: 'Cranio & Neuro',
      flt_dental: 'Odontoiatria',
      flt_joints: 'Articolazioni',
      open_module: 'Apri modulo 3D →',
      m_skull_t: 'Studio del Cranio & Suture',
      m_skull_d: 'Tutte le 22 ossa craniche, 18 suture interattive con tracciato 3D, vista esplosa, apertura calotta, taglio sagittale e livelli Muscoli · Arterie · Vene · Nervi.',
      m_dental_t: 'Odontoiatria, Arcate FDI & ATM',
      m_dental_d: 'Odontogramma interattivo 11–47 con radici e innervazione, apertura mandibolare dinamica, disco/legamenti ATM, Trigemino V2/V3 e muscoli masticatori cliccabili.',
      m_foramina_t: 'Fori della Base & Nervi I–XII',
      m_foramina_d: 'Fosse craniche anteriore, media e posteriore con i 10 fori principali e le 12 paia di nervi cranici mappati in 3D.',
      m_knee_t: 'Ginocchio (LCA · LCP · Menischi)',
      m_knee_d: 'Crociati anteriore e posteriore, menischi mediale e laterale, collaterali, capsula apribile e rapporti neurovascolari poplitei.',
      m_shoulder_t: 'Spalla & Cuffia dei Rotatori',
      m_shoulder_d: 'Cercine glenoideo, legamenti gleno-omerali e coraco-omerale, muscoli della cuffia e plesso brachiale sovrapponibili.',
      m_hip_t: 'Anca (Coxo-Femorale)',
      m_hip_d: 'Labbro acetabolare e legamenti a spirale ileofemorale, pubofemorale e ischiofemorale con capsula apribile.',
      m_elbow_t: 'Gomito & Legamento Anulare',
      m_elbow_d: 'Complesso omero-ulnare, omero-radiale e radio-ulnare con collaterali mediale/laterale e vasi/nervi brachiali.',
      m_body_t: 'Corpo Intero & Dissezione',
      m_body_d: 'Scheletro, Muscoli, Vasi, Nervi, Organi, Articolazioni, Linfatico e Fasce con bisturi, raggi X, sezioni e origini/inserzioni 3D.',
      reg_kicker: 'ANATOMIA TOPOGRAFICA ISOLATA',
      reg_title: 'Isola un intero distretto corporeo in un clic',
      reg_note: 'Ogni distretto isola realmente le proprie strutture dal resto del corpo mantenendo attivi tutti i livelli 3D.',
      r_head_t: 'Testa & Collo',
      r_head_d: 'Cranio, rachide cervicale, carotidi, giugulari, plesso cervicale e muscoli mimici.',
      r_thorax_t: 'Torace & Mediastino',
      r_thorax_d: 'Gabbia toracica, cuore con cavità interne apribili, polmoni, aorta e grandi vasi.',
      r_abdomen_t: 'Addome & Pelvi',
      r_abdomen_d: 'Visceri digerenti, reni, bacino, rachide lombosacrale, vena porta e plesso lombosacrale.',
      r_upper_t: 'Arto Superiore',
      r_upper_d: 'Cingolo scapolare, omero, avambraccio, mano, plesso brachiale e origini/inserzioni.',
      r_lower_t: 'Arto Inferiore',
      r_lower_d: 'Femore, tibia, piede, nervo sciatico, vasi femorali e reperi ossei millimetrici.',
      cap_kicker: 'MOTORE CLINICO & DIDATTICO',
      cap_title: 'Ogni strumento dell’atlante, potenziato',
      c1_t: 'Osteologia Scolpita & 1.200+ Reperi BVH',
      c1_d: 'Shading osseo PBR con profondità di solchi, condili e creste. Ogni repere osseo aggancia la superficie reale tramite BVH con pin 3D e focus automatico.',
      c2_t: 'Dissezione a 6 Strati & Piani di Sezione',
      c2_d: 'Rimuovi strati progressivamente, usa il Bisturi per nascondere al tocco, attiva i Raggi X o seziona il corpo sui piani Assiale, Coronale, Sagittale e Cardiaco.',
      c3_t: 'Origini & Inserzioni 3D sullo Scheletro',
      c3_d: 'Seleziona un muscolo per proiettare e isolare le esatte aree di origine e inserzione direttamente sulle ossa, con nomenclatura TA2 bilingue.',
      c4_t: 'Wikipedia Live & Dossier Clinico Bilingue',
      c4_d: 'Ogni struttura, sutura, nervo o dente si collega dinamicamente a Wikipedia IT o EN in base alla lingua scelta, affiancato a note cliniche e rapporti.',
      c5_t: 'Sovrapposizione Neurovascolare negli Studi',
      c5_d: 'In Cranio, Odontoiatria e Articolazioni puoi sovrapporre Muscoli, Arterie, Vene e Nervi, cliccarli per leggerne il nome e nasconderli uno per uno.',
      c6_t: 'Web App Installabile & Modalità Offline',
      c6_d: 'Funziona su Mac, Windows, iPad, iPhone e Android. Installala come App nativa PWA e scarica i modelli 3D per studiare anche senza connessione.',
      pwa_kicker: 'PWA · SENZA APP STORE',
      pwa_title: 'Installa KORP3D sul tuo dispositivo',
      pwa_desc: 'Salva l’atlante sulla schermata Home di iPad, smartphone o computer per aprirlo a tutto schermo e usarlo offline in aula o in treno.',
      pwa_ios_steps: '<li>Apri <strong>KORP3D</strong> in Safari sul tuo iPad o iPhone.</li><li>Tocca l’icona <strong>Condividi</strong> (quadrato con freccia verso l’alto).</li><li>Scegli <strong>Aggiungi alla schermata Home</strong> e conferma.</li>',
      pwa_android_steps: '<li>Apri <strong>KORP3D</strong> in Google Chrome sul tuo dispositivo Android.</li><li>Tocca il menu <strong>⋮</strong> in alto a destra e seleziona <strong>Installa app</strong>.</li><li>L’icona KORP3D comparirà tra le tue app con supporto offline.</li>',
      pwa_desktop_steps: '<li>Apri <strong>KORP3D</strong> su Chrome, Edge o Safari (macOS Sonoma+).</li><li>Clicca l’icona <strong>Installa App</strong> nella barra degli indirizzi (o <em>File → Aggiungi al Dock</em>).</li><li>Usa il menu laterale nell’atlante per scaricare tutti i modelli offline.</li>',
      pwa_btn_install: 'Installa ora sul dispositivo',
      pwa_btn_open: 'Apri Web App 3D →',
      kofi_kicker: 'PROGETTO INDIPENDENTE · 0€',
      kofi_title: 'Ti aiuta a studiare? Offri un caffè.',
      kofi_desc: 'Gli atlanti 3D commerciali costano oltre 40€/anno. KORP3D è gratuito e senza pubblicità per tutti gli studenti. Un piccolo contributo su Ko-fi sostiene nuovi moduli e miglioramenti.',
      kofi_qr_title: 'Scansiona o dona online',
      kofi_qr_desc: 'Apple Pay, Google Pay, Carta o PayPal in 10 secondi.',
      kofi_cta: 'Sostieni su ko-fi.com/calliandrea ↗',
      footer_tagline: 'Atlante anatomico 3D gratuito e open-knowledge basato su terminologia TA2, progettato per lo studio universitario dell’anatomia umana.',
      footer_explore: 'Esplora',
      footer_credits: 'Fonti & Licenze',
      footer_legal: 'Modelli 3D derivati da <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP) e <strong>University of Dundee CAHID</strong> (CC BY 4.0). Definizioni live da <strong>Wikipedia</strong> (CC BY-SA 4.0) e nomenclatura <strong>TA2</strong>.'
    },
    en: {
      page_title: 'KORP3D — Free Interactive 3D Human Anatomy Atlas | Skull, Dental & Joints',
      nav_modules: '3D Modules',
      nav_regions: 'Regions',
      nav_features: 'Capabilities',
      nav_install: 'App & Offline',
      nav_kofi: 'Ko-fi',
      nav_launch: 'Launch Atlas',
      hero_eyebrow: 'TA2 OPEN ANATOMY ENGINE · 100% FREE',
      hero_headline: 'Human Anatomy.<br><span>Reimagined in 3D.</span>',
      hero_lead: 'A high-fidelity interactive 3D human anatomy atlas right in your browser — zero subscriptions, zero ads. Engineered for Medical, Dental, Physiotherapy, and Health Sciences students worldwide.',
      search_placeholder: 'Search bone, muscle, nerve, suture, or FDI tooth (e.g. Humerus, Pterion, Vagus)...',
      cta_launch: 'Launch 3D Atlas',
      cta_skull: 'Skull Studio',
      metric_v1: '1,500+',
      metric_v2: '1,200+',
      metric_structures: 'TA2 Structures',
      metric_landmarks: 'BVH Landmarks',
      metric_systems: '3D Systems',
      metric_free: 'Free Forever',
      bp_open: 'Open in 3D',
      bp_tab_0: 'Full Body',
      bp_tab_1: 'Muscles & Nerves',
      bp_tab_2: 'Cranial Osteology',
      bp_tab_3: 'Key Joints',
      bp_tag_0: 'FULL BODY · 8 SYSTEMS',
      bp_title_0: 'Complete Systematic Anatomy',
      bp_sub_0: '6-layer dissection · Sculpted PBR osteology · Section planes',
      bp_tag_1: 'MYO-NEUROLOGY · LAYERS',
      bp_title_1: 'Muscles, Nerves & 3D Attachments',
      bp_sub_1: 'Striated muscle shading · Origins & insertions mapped on bone',
      bp_tag_2: 'SKULL · 22 BONES · 18 SUTURES',
      bp_title_2: 'Cranial Osteology & Skull Base',
      bp_sub_2: '3D Explode · Open Calvaria · Skull Base Foramina & CN I–XII',
      bp_tag_3: 'ARTHROLOGY · BIOMECHANICS',
      bp_title_3: 'Isolated Key Joints',
      bp_sub_3: 'Knee, Shoulder, Hip & Elbow with open capsule and neurovascular layers',
      mod_kicker: 'SPECIALIST 3D MODULES',
      mod_title: 'Interactive study plates ready for dissection',
      flt_all: 'All (8)',
      flt_neuro: 'Skull & Neuro',
      flt_dental: 'Dentistry',
      flt_joints: 'Joints',
      open_module: 'Open 3D module →',
      m_skull_t: 'Skull Studio & Sutures',
      m_skull_d: 'All 22 cranial bones, 18 interactive 3D sutures, exploded view, open calvaria, sagittal cut, plus Muscles · Arteries · Veins · Nerves overlays.',
      m_dental_t: 'Dentistry, FDI Arches & TMJ',
      m_dental_d: 'Interactive FDI 11–47 odontogram with roots & innervation, dynamic jaw opening, TMJ disc/ligaments, Trigeminal V2/V3, and clickable masticatory muscles.',
      m_foramina_t: 'Skull Base Foramina & CN I–XII',
      m_foramina_d: 'Anterior, middle, and posterior cranial fossae with 10 key foramina and all 12 cranial nerve pairs mapped in 3D.',
      m_knee_t: 'Knee Joint (ACL · PCL · Menisci)',
      m_knee_d: 'Anterior and posterior cruciate ligaments, medial & lateral menisci, collaterals, open capsule, and popliteal neurovascular relations.',
      m_shoulder_t: 'Shoulder & Rotator Cuff',
      m_shoulder_d: 'Glenoid labrum, glenohumeral and coracohumeral ligaments, rotator cuff muscles, and brachial plexus overlays.',
      m_hip_t: 'Hip (Coxofemoral Joint)',
      m_hip_d: 'Acetabular labrum and spiral iliofemoral, pubofemoral, and ischiofemoral ligaments with openable capsule.',
      m_elbow_t: 'Elbow & Annular Ligament',
      m_elbow_d: 'Humeroulnar, humeroradial, and radioulnar complex with medial/lateral collaterals and brachial vessels & nerves.',
      m_body_t: 'Full Body & 6-Layer Dissection',
      m_body_d: 'Skeleton, Muscles, Vessels, Nerves, Organs, Joints, Lymphatic & Fasciae with scalpel, X-Ray, clipping planes, and 3D attachments.',
      reg_kicker: 'ISOLATED TOPOGRAPHICAL ANATOMY',
      reg_title: 'Isolate any body region in a single click',
      reg_note: 'Each region truly isolates its structures from the rest of the body while keeping every 3D layer interactive.',
      r_head_t: 'Head & Neck',
      r_head_d: 'Skull, cervical spine, carotids, jugulars, cervical plexus, and facial muscles.',
      r_thorax_t: 'Thorax & Mediastinum',
      r_thorax_d: 'Rib cage, heart with openable cavities, lungs, aorta, and great vessels.',
      r_abdomen_t: 'Abdomen & Pelvis',
      r_abdomen_d: 'Digestive viscera, kidneys, pelvis, lumbosacral spine, portal vein, and plexuses.',
      r_upper_t: 'Upper Limb',
      r_upper_d: 'Shoulder girdle, humerus, forearm, hand, brachial plexus, and muscle attachments.',
      r_lower_t: 'Lower Limb',
      r_lower_d: 'Femur, tibia, foot, sciatic nerve, femoral vessels, and millimetric bony landmarks.',
      cap_kicker: 'CLINICAL & EDUCATIONAL ENGINE',
      cap_title: 'Every atlas tool, refined for precision',
      c1_t: 'Sculpted Osteology & 1,200+ BVH Landmarks',
      c1_d: 'PBR bone shading with crisp sulci, condyles, and crests. Every landmark locks onto the real 3D mesh via BVH with interactive 3D pins and smart framing.',
      c2_t: '6-Layer Dissection & Clipping Planes',
      c2_d: 'Peel layers progressively, hide structures with the Scalpel, toggle X-Ray ghosting, or slice on Axial, Coronal, Sagittal, and Cardiac planes.',
      c3_t: '3D Muscle Origins & Insertions',
      c3_d: 'Select any muscle to isolate its exact bony origin and insertion footprints directly on the skeleton, paired with bilingual TA2 terminology.',
      c4_t: 'Live Wikipedia & Bilingual Clinical Dossier',
      c4_d: 'Every structure, suture, nerve, or tooth links dynamically to English or Italian Wikipedia based on your active language, alongside clinical notes.',
      c5_t: 'Neurovascular Overlays in Specialist Studios',
      c5_d: 'Overlay Muscles, Arteries, Veins, and Nerves inside Skull, Dental, and Key Joints — click any structure to inspect its name or hide it individually.',
      c6_t: 'Installable PWA & Full Offline Mode',
      c6_d: 'Runs smoothly on Mac, Windows, iPad, iPhone, and Android. Install as a native PWA and cache all 3D models for offline study anywhere.',
      pwa_kicker: 'PWA · NO APP STORE NEEDED',
      pwa_title: 'Install KORP3D on your device',
      pwa_desc: 'Add the atlas to your iPad, phone, or desktop Home Screen for a full-screen native experience and offline study in lectures or on the go.',
      pwa_ios_steps: '<li>Open <strong>KORP3D</strong> in Safari on your iPad or iPhone.</li><li>Tap the <strong>Share</strong> icon (square with upward arrow).</li><li>Select <strong>Add to Home Screen</strong> and confirm.</li>',
      pwa_android_steps: '<li>Open <strong>KORP3D</strong> in Google Chrome on your Android device.</li><li>Tap the <strong>⋮</strong> menu in the top-right and choose <strong>Install app</strong>.</li><li>KORP3D will appear in your app drawer with offline support.</li>',
      pwa_desktop_steps: '<li>Open <strong>KORP3D</strong> in Chrome, Edge, or Safari (macOS Sonoma+).</li><li>Click the <strong>Install App</strong> icon in the address bar (or <em>File → Add to Dock</em>).</li><li>Use the atlas side menu to cache all 3D models offline.</li>',
      pwa_btn_install: 'Install now on this device',
      pwa_btn_open: 'Open 3D Web App →',
      kofi_kicker: 'INDEPENDENT PROJECT · €0',
      kofi_title: 'Helping you ace anatomy? Buy me a coffee.',
      kofi_desc: 'Commercial 3D anatomy apps cost €40+/year. KORP3D stays 100% free and ad-free for students worldwide. A quick coffee on Ko-fi funds new modules and updates.',
      kofi_qr_title: 'Scan or support online',
      kofi_qr_desc: 'Apple Pay, Google Pay, Card, or PayPal in 10 seconds.',
      kofi_cta: 'Support on ko-fi.com/calliandrea ↗',
      footer_tagline: 'Free open-knowledge 3D human anatomy atlas grounded in TA2 nomenclature, engineered for university-level medical & health sciences study.',
      footer_explore: 'Explore',
      footer_credits: 'Sources & Licenses',
      footer_legal: '3D models derived from <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP), and <strong>University of Dundee CAHID</strong> (CC BY 4.0). Live articles from <strong>Wikipedia</strong> (CC BY-SA 4.0) &amp; <strong>TA2</strong>.'
    }
  };

  const PLATES = [
    { code: 'PLATE 01 / 04', href: 'app/' },
    { code: 'PLATE 02 / 04', href: 'app/?region=head_neck' },
    { code: 'PLATE 03 / 04', href: 'app/?mode=skull' },
    { code: 'PLATE 04 / 04', href: 'app/?mode=joints&joint=knee' }
  ];

  let currentLang = detectLang();
  let activePlate = 0;

  function detectLang() {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q === 'en' || q === 'it') {
        localStorage.setItem(LANG_KEY, q);
        return q;
      }
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'it') return saved;
    } catch (_) {}
    return (navigator.language || 'it').toLowerCase().startsWith('it') ? 'it' : 'en';
  }

  function withLang(url) {
    if (!url) return url;
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}lang=${currentLang}`;
  }

  function updateBlueprintText() {
    const t = DICT[currentLang] || DICT.it;
    const p = PLATES[activePlate] || PLATES[0];
    const codeEl = document.getElementById('bp-code');
    const tagEl = document.getElementById('bp-tag');
    const titleEl = document.getElementById('bp-title');
    const subEl = document.getElementById('bp-sub');
    const linkEl = document.getElementById('bp-launch-link');

    if (codeEl) codeEl.textContent = p.code;
    if (tagEl) tagEl.textContent = t[`bp_tag_${activePlate}`] || '';
    if (titleEl) titleEl.textContent = t[`bp_title_${activePlate}`] || '';
    if (subEl) subEl.textContent = t[`bp_sub_${activePlate}`] || '';
    if (linkEl) {
      linkEl.setAttribute('data-app-link', p.href);
      linkEl.setAttribute('href', withLang(p.href));
    }
  }

  function setPlate(idx) {
    activePlate = idx;
    document.querySelectorAll('.bp-plate').forEach(img => {
      img.classList.toggle('active', Number(img.getAttribute('data-plate')) === idx);
    });
    document.querySelectorAll('.bp-tab').forEach(btn => {
      const isAct = Number(btn.getAttribute('data-plate-btn')) === idx;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    updateBlueprintText();
  }

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'it';
    try {
      localStorage.setItem(LANG_KEY, currentLang);
      localStorage.setItem('vesalio_language', currentLang);
    } catch (_) {}

    const t = DICT[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.page_title;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if (t[k] !== undefined) el.innerHTML = t[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (t[k] !== undefined) el.setAttribute('placeholder', t[k]);
    });
    document.querySelectorAll('[data-app-link]').forEach(a => {
      a.setAttribute('href', withLang(a.getAttribute('data-app-link')));
    });
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isAct = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    updateBlueprintText();
  }

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  // Blueprint stage tabs (clean manual switching — no annoying jump loops!)
  document.querySelectorAll('.bp-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      setPlate(Number(btn.getAttribute('data-plate-btn')) || 0);
    });
  });

  // Module category filter pills
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const f = pill.getAttribute('data-filter');
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('.module-card').forEach(card => {
        const match = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hidden-by-filter', !match);
      });
    });
  });

  // Device install tabs
  document.querySelectorAll('.dev-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const dev = tab.getAttribute('data-dev');
      document.querySelectorAll('.dev-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.dev-guide').forEach(g => {
        g.classList.toggle('active', g.getAttribute('data-dev-panel') === dev);
      });
    });
  });

  // PWA install prompt
  let deferredPrompt = null;
  const pwaBtn = document.getElementById('btn-install-pwa');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (pwaBtn) pwaBtn.hidden = false;
  });
  pwaBtn?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    pwaBtn.hidden = true;
  });

  // Unified Instant Search (Structures + Special Shortcuts)
  const searchInput = document.getElementById('landing-search-input');
  const resultsBox = document.getElementById('landing-search-results');

  const SHORTCUTS = [
    { it: 'Studio del Cranio (22 Ossa & 18 Suture)', en: 'Skull Studio (22 Bones & 18 Sutures)', la: 'Cranium · Suturae', href: 'app/?mode=skull', badge: 'SKULL' },
    { it: 'Fori della Base & Nervi Cranici I–XII', en: 'Skull Base Foramina & Cranial Nerves I–XII', la: 'Nervi craniales I–XII', href: 'app/?mode=skull&tab=foramina', badge: 'NEURO' },
    { it: 'Pterion, Bregma, Lambda, Asterion', en: 'Pterion, Bregma, Lambda, Asterion', la: 'Craniometric Points', href: 'app/?mode=skull&tab=points', badge: 'SKULL' },
    { it: 'Odontoiatria · Arcate FDI 11–47 & ATM', en: 'Dentistry · FDI Arches 11–47 & TMJ', la: 'Dentes · Articulatio temporomandibularis', href: 'app/?mode=dental', badge: 'DENTAL' },
    { it: 'Ginocchio · LCA, LCP & Menischi', en: 'Knee Joint · ACL, PCL & Menisci', la: 'Articulatio genus', href: 'app/?mode=joints&joint=knee', badge: 'JOINT' },
    { it: 'Spalla · Cuffia dei Rotatori & Labbro', en: 'Shoulder · Rotator Cuff & Labrum', la: 'Articulatio humeri', href: 'app/?mode=joints&joint=shoulder', badge: 'JOINT' },
    { it: 'Anca · Legamenti Ileofemorale & Labbro', en: 'Hip Joint · Iliofemoral Ligament & Labrum', la: 'Articulatio coxae', href: 'app/?mode=joints&joint=hip', badge: 'JOINT' },
    { it: 'Gomito · Legamento Anulare & Collaterali', en: 'Elbow Joint · Annular & Collateral Ligaments', la: 'Articulatio cubiti', href: 'app/?mode=joints&joint=elbow', badge: 'JOINT' }
  ];

  let searchIndex = null;
  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    const list = [];
    const data = window.STRUCTURES_DATA || {};
    const seen = new Set();
    for (const key in data) {
      const item = data[key];
      if (!item || (!item.name_it && !item.name_en)) continue;
      const baseKey = key.replace(/\.[lr]$/i, '').toLowerCase();
      if (seen.has(baseKey)) continue;
      seen.add(baseKey);
      list.push({
        key,
        it: (item.name_it || key).replace(/\s*\((sinistro|destro|sx|dx)\)/gi, '').trim(),
        en: (item.name_en || key).replace(/\.[lr]$/i, '').replace(/_/g, ' ').trim(),
        la: item.name_la || '',
        sys: (item.system || '3D').toUpperCase().slice(0, 6)
      });
    }
    searchIndex = list;
    return list;
  }

  function renderSearch(query) {
    if (!resultsBox) return;
    const q = (query || '').trim().toLowerCase();
    if (q.length < 2) {
      resultsBox.hidden = true;
      resultsBox.innerHTML = '';
      return;
    }

    const matches = [];
    SHORTCUTS.forEach(s => {
      if (`${s.it} ${s.en} ${s.la}`.toLowerCase().includes(q)) {
        matches.push({
          title: currentLang === 'en' ? s.en : s.it,
          sub: s.la,
          href: withLang(s.href),
          badge: s.badge
        });
      }
    });

    const idx = buildSearchIndex();
    for (let i = 0; i < idx.length && matches.length < 10; i++) {
      const item = idx[i];
      if (`${item.it} ${item.en} ${item.la}`.toLowerCase().includes(q)) {
        matches.push({
          title: currentLang === 'en' ? item.en : item.it,
          sub: item.la || (currentLang === 'en' ? item.it : item.en),
          href: withLang(`app/?search=${encodeURIComponent(item.key)}`),
          badge: item.sys
        });
      }
    }

    if (matches.length === 0) {
      resultsBox.innerHTML = `<div class="search-result-row"><div class="sr-main"><strong>${currentLang === 'en' ? 'No structure found' : 'Nessuna struttura trovata'}</strong><span>${currentLang === 'en' ? 'Try Humerus, Sphenoid, Vagus, or Knee' : 'Prova Omero, Sfenoide, Vago o Ginocchio'}</span></div></div>`;
      resultsBox.hidden = false;
      return;
    }

    resultsBox.innerHTML = matches.map(m => `
      <a href="${m.href}" class="search-result-row" role="option">
        <div class="sr-main">
          <strong>${m.title}</strong>
          <span>${m.sub}</span>
        </div>
        <span class="sr-badge">${m.badge}</span>
      </a>
    `).join('');
    resultsBox.hidden = false;
  }

  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));
  searchInput?.addEventListener('focus', (e) => {
    if (e.target.value.trim().length >= 2) renderSearch(e.target.value);
  });
  document.addEventListener('click', (e) => {
    if (resultsBox && !resultsBox.contains(e.target) && e.target !== searchInput) {
      resultsBox.hidden = true;
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === 'Escape' && resultsBox) {
      resultsBox.hidden = true;
      searchInput?.blur();
    }
  });

  // Initialize
  applyLang(currentLang);
  setPlate(0);
})();
