// ============================================================================
// KORP3D v4.0 — RIGOROUS MEDICAL i18n ENGINE (ITALIAN ↔ ENGLISH)
// Shared across app.js, skull_studio.js, special_studios.js & wiki_service.js
// ============================================================================

const LANG_KEY = 'korp3d_lang';
const listeners = new Set();

function detectInitialAppLang() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'en' || urlLang === 'it') {
      localStorage.setItem(LANG_KEY, urlLang);
      return urlLang;
    }
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'it') return saved;
  } catch (_) {}
  const nav = (navigator.language || 'it').toLowerCase();
  return nav.startsWith('it') ? 'it' : 'en';
}

let _lang = detectInitialAppLang();

export function getAppLang() {
  return _lang;
}

export function onAppLangChange(cb) {
  if (typeof cb === 'function') listeners.add(cb);
}

export const APP_I18N = {
  it: {
    home: 'Home',
    mode_body: 'Corpo',
    mode_skull: 'Cranio',
    mode_dental: 'Odonto',
    mode_joints: 'Apparati',
    mode_game: 'Gioca',
    search_ph: 'Cerca struttura, osso o sutura...',
    kofi_pill: 'Offrimi un caffè',
    cam_ant: 'Ant',
    cam_post: 'Post',
    cam_lat: 'Lat',
    cam_top: 'Alto',
    cam_vault: 'Volta',
    cam_base: 'Base',
    cam_endo: 'Interno',
    sys_skeletal: 'Scheletro',
    sys_muscular: 'Muscoli',
    sys_cardiovascular: 'Vasi',
    sys_nervous: 'Nervi',
    sys_visceral: 'Organi',
    sys_joints: 'Articolazioni',
    sys_lymphatic: 'Linfatico',
    sys_fascia: 'Fasce',
    dock_filters: 'Filtri',
    filter_fascia: 'Fasce Connettivali',
    filter_oi: 'Origini & Inserzioni',
    filter_lymph: 'Sistema Linfatico',
    region_isolated_prefix: 'Distretto isolato:',
    show_full_body: 'Mostra Corpo Intero',
    full_body_btn: 'Corpo Intero',
    // Skull dock & panel
    skull_eyebrow: 'Osteologia Cranica',
    skull_heading: 'Studio del Cranio',
    skull_tab_sutures: 'Suture',
    skull_tab_bones: 'Ossa (22)',
    skull_tab_foramina: 'Fori & I–XII',
    skull_tab_points: 'Punti',
    skull_filter_ph: 'Filtra suture, ossa, fori o nervi...',
    skull_colors: 'Colori Ossa',
    skull_sutures_all: 'Linee Suture',
    skull_explode: 'Esplodi',
    skull_calvaria: 'Apri Calotta',
    skull_sagittal: 'Sagittale',
    skull_teeth: 'Denti',
    layer_muscles: 'Muscoli',
    layer_arteries: 'Arterie',
    layer_veins: 'Vene',
    layer_nerves: 'Nervi',
    layer_nerves_v2v3: 'Nervi (V2/V3)',
    // Dental dock & panel
    dental_eyebrow: 'Odontoiatria & Gnatologia',
    dental_heading: 'Arcate FDI & ATM',
    dental_tab_teeth: 'Arcate FDI (28)',
    dental_tab_tmj: 'ATM & Trigemino',
    dental_open_mouth: 'Apri Bocca',
    dental_view_front: 'Vista Arcate',
    dental_view_tmj: 'Vista ATM',
    // Organs Studio dock & panel
    joints_eyebrow: 'Anatomia Sistematica & Organi',
    joints_heading: 'Studio Apparati',
    organ_heart: 'Cuore',
    organ_resp: 'Polmoni',
    organ_dig: 'Digerente',
    organ_urin: 'Urinario',
    organ_gen: 'Genitale',
    organ_cavity: 'Apri Cavità',
    organ_explode: 'Esplodi',
    layer_skeleton: 'Scheletro',
    // Inspection panel
    act_isolate: 'Isola',
    act_ghost: 'Ghost',
    act_hide: 'Nascondi',
    act_focus: 'Focus',
    organ_whole: 'Intero Organo',
    organ_part: 'Singola Parte',
    overlays_title: 'Sovrapponi Sistemi (Rapporti)',
    overlays_hint: 'Attiva un sistema per studiarne il decorso attorno alla struttura isolata:',
    oi_title: 'Origini & Inserzioni 3D',
    oi_btn: 'Isola Origini & Inserzioni sullo Scheletro',
    oi_exit: 'Ripristina Vista Muscolare Completa',
    lm_title: 'Rilievi & Reperi Ossei',
    lm_subtitle: 'Clicca un pulsante per evidenziare e inquadrare il repere sul modello 3D:',
    lm_filter_ph: 'Filtra rilievi (es. trocantere, forame, condilo)...',
    lm_show: 'Mostra',
    lm_active: 'Attivo',
    lm_pins: 'Pin 3D',
    acc_overview: 'Inquadramento & Sede',
    acc_morph: 'Morfologia & Rilievi',
    acc_relations: 'Decorso & Rapporti',
    acc_insertions: 'Inserzioni & Rami',
    acc_clinical: 'Rilevanza Clinica',
    // Clipping
    clip_title: 'Piano di Sezione',
    clip_none: 'Nessuno',
    clip_axial: 'Assiale',
    clip_coronal: 'Coronale',
    clip_sagittal: 'Sagittale',
    clip_cardiac: 'Cardiaco',
    clip_depth: 'Profondità taglio',
    // Drawer
    drawer_title: 'Menu & Navigazione',
    drawer_studios: 'Moduli di Studio',
    drawer_skull_badge: 'Osteologia & Neurocranio',
    drawer_skull_desc: '22 ossa, 18 suture, Fori della Base & Nervi Cranici I–XII, esploso 3D.',
    drawer_dental_sub: 'FDI 11–47 & Trigemino',
    drawer_joints_sub: 'Cuore · Polmoni · Digerente · Urinario · Genitale',
    drawer_game_badge: 'Active Recall 3D · Gratis',
    drawer_game_title: 'KORP3D Game',
    drawer_game_desc: 'Pratica, Trova 3D, Esame e Sfida del Giorno in IT, EN e Latino TA2.',
    drawer_regions: 'Distretti Topografici (Isolati 3D)',
    drawer_pwa: 'App & Modalità Offline',
    drawer_pwa_install: 'Installa App (iPad / PC / Mobile)',
    drawer_pwa_offline: 'Scarica tutti i modelli 3D per Offline',
    drawer_index: 'Indice Rapido Strutture',
    drawer_controls: 'Comandi & Prestazioni',
    drawer_kofi: 'Sostieni KORP3D su Ko-fi',
    drawer_tutorial: 'Guida Rapida & Tutorial',
    drawer_credits: 'Fonti, Licenze & Attribuzioni (CC BY-SA 4.0)',
    // Extra structure card inside specialist studios
    extra_hide_btn: 'Nascondi questa struttura',
    extra_restore_btn: 'Ripristina nascosti',
    extra_back_btn: 'Torna alla scheda',
    extra_hidden_toast: 'Nascosto:',
    extra_restored_toast: 'Strutture nascoste ripristinate',
    wiki_open: 'Apri voce ↗',
    wiki_loading: 'Ricerca voce Wikipedia…',
    wiki_source_cc: 'Fonte libera · Licenza CC BY-SA 4.0',
    wiki_not_found: 'Voce esatta non trovata automaticamente.',
    wiki_search_it: 'Cerca su Wikipedia IT ↗',
    wiki_search_en: 'Cerca su Wikipedia EN ↗',
    // Ko-fi modal
    kofi_eyebrow: 'Progetto Indipendente · 100% Gratuito',
    kofi_title_html: 'Ti sta aiutando a preparare gli esami? <span>Aiutaci a tenerlo gratis.</span>',
    kofi_lead_html: 'Gli atlanti anatomici 3D professionali costano oltre <strong>40€ l’anno</strong>. KORP3D è e resta <strong>completamente gratuito e senza pubblicità</strong> per ogni studente di Medicina, Odontoiatria, Infermieristica e Professioni Sanitarie.',
    kofi_later: 'Continua gratis senza donare',
    kofi_already: 'Ho già sostenuto',
    kofi_appname: 'KORP3D · Atlante 3D',
    kofi_p1_t: 'Nuovi moduli 3D e Quiz d\'esame',
    kofi_p1_d: 'Il tuo caffè finanzia lo sviluppo di Quiz 3D, nuovi distretti e schede accademiche.',
    kofi_p2_t: 'Sempre gratuito, zero pubblicità',
    kofi_p2_d: 'Nessun paywall, nessun abbonamento nascosto e modalità offline per iPad e PC.',
    kofi_p3_t: 'Anche un solo caffè fa la differenza',
    kofi_p3_d: 'Donazione rapida e sicura via Apple Pay, Google Pay, carta o PayPal su Ko-fi.',
    kofi_qr_h: 'Stai studiando da PC o Mac?',
    kofi_qr_p: 'Inquadra il QR Code dal telefono per offrire un caffè in 10 secondi con Apple Pay o PayPal.',
    kofi_legal: 'Contributo volontario allo sviluppo dell\'app educativa gratuita · Licenze CC BY-SA / NC-SA.',
    kofi_ext_html: 'Preferisci aprire la pagina esterna? <strong>ko-fi.com/calliandrea ↗</strong>',
    tip_select: 'Seleziona',
    tip_scalpel: 'Nascondi al tocco',
    tip_xray: 'Trasparenza',
    tip_clipping: 'Piano di Sezione',
    tip_undo: 'Annulla ultima azione (Ctrl+Z)',
    tip_reset: 'Ripristina vista iniziale',
    tip_skull_reset: 'Ripristina vista cranio',
    // Loading screen
    load_subtitle: 'Atlante di Anatomia Umana 3D',
    load_step1: 'Nomenclatura TA2',
    load_step2: 'Modelli 3D',
    load_step3: 'Reperi & Studio',
    load_tip: 'Suggerimento: doppio clic su un organo per isolarlo, oppure apri lo Studio Cranio in alto.',
    // Drawer extra items
    drawer_dental_title: 'Odontoiatria & ATM',
    drawer_joints_title: 'Apparati & Organi',
    drawer_extra_layers: 'Livelli Aggiuntivi',
    drawer_pwa_hint: 'Cache offline attiva automaticamente durante la navigazione.',
    drawer_eco: 'Risparmio Batteria (30 FPS)',
    drawer_fps: 'Mostra FPS',
    reg_all: 'Corpo Intero',
    reg_head: 'Testa e Collo',
    reg_thorax: 'Torace',
    reg_abdomen: 'Addome e Pelvi',
    reg_upper: 'Arto Superiore',
    reg_lower: 'Arto Inferiore',
    sc_click_k: 'Click',
    sc_click_d: 'Seleziona struttura',
    sc_dbl_k: 'Doppio Click',
    sc_dbl_d: 'Isola organo / parte',
    sc_drag_k: 'Trascina',
    sc_drag_d: 'Ruota modello 3D',
    sc_pan_k: '2 Dita / Dx',
    sc_pan_d: 'Sposta inquadratura',
    sc_esc_k: 'Esc',
    sc_esc_d: 'Chiudi / Deseleziona',
    // Categories
    cat_muscle: 'Muscolo',
    cat_artery: 'Arteria',
    cat_vein: 'Vena',
    cat_nerve: 'Nervo',
    cat_bone: 'Osso',
    cat_ligament: 'Legamento / Capsula',
    cat_organ: 'Organo'
  },
  en: {
    home: 'Home',
    mode_body: 'Body',
    mode_skull: 'Skull',
    mode_dental: 'Dental',
    mode_joints: 'Organs',
    mode_game: 'Game',
    search_ph: 'Search structure, bone, or suture...',
    kofi_pill: 'Buy me a coffee',
    cam_ant: 'Ant',
    cam_post: 'Post',
    cam_lat: 'Lat',
    cam_top: 'Top',
    cam_vault: 'Vault',
    cam_base: 'Base',
    cam_endo: 'Inside',
    sys_skeletal: 'Skeleton',
    sys_muscular: 'Muscles',
    sys_cardiovascular: 'Vessels',
    sys_nervous: 'Nerves',
    sys_visceral: 'Organs',
    sys_joints: 'Joints',
    sys_lymphatic: 'Lymphatic',
    sys_fascia: 'Fasciae',
    dock_filters: 'Filters',
    filter_fascia: 'Connective Fasciae',
    filter_oi: 'Origins & Insertions',
    filter_lymph: 'Lymphatic System',
    region_isolated_prefix: 'Isolated region:',
    show_full_body: 'Show Full Body',
    full_body_btn: 'Full Body',
    // Skull dock & panel
    skull_eyebrow: 'Cranial Osteology',
    skull_heading: 'Skull Studio',
    skull_tab_sutures: 'Sutures',
    skull_tab_bones: 'Bones (22)',
    skull_tab_foramina: 'Foramina & I–XII',
    skull_tab_points: 'Landmarks',
    skull_filter_ph: 'Filter sutures, bones, foramina, or nerves...',
    skull_colors: 'Bone Colors',
    skull_sutures_all: 'Suture Lines',
    skull_explode: 'Explode',
    skull_calvaria: 'Open Vault',
    skull_sagittal: 'Sagittal',
    skull_teeth: 'Teeth',
    layer_muscles: 'Muscles',
    layer_arteries: 'Arteries',
    layer_veins: 'Veins',
    layer_nerves: 'Nerves',
    layer_nerves_v2v3: 'Nerves (V2/V3)',
    // Dental dock & panel
    dental_eyebrow: 'Dentistry & Gnathology',
    dental_heading: 'FDI Arches & TMJ',
    dental_tab_teeth: 'FDI Arches (28)',
    dental_tab_tmj: 'TMJ & Trigeminal',
    dental_open_mouth: 'Open Jaw',
    dental_view_front: 'Arches View',
    dental_view_tmj: 'TMJ View',
    // Organs Studio dock & panel
    joints_eyebrow: 'Systematic Organ Anatomy',
    joints_heading: 'Organ Systems',
    organ_heart: 'Heart',
    organ_resp: 'Lungs',
    organ_dig: 'Digestive',
    organ_urin: 'Urinary',
    organ_gen: 'Genital',
    organ_cavity: 'Open Cavity',
    organ_explode: 'Explode',
    layer_skeleton: 'Skeleton',
    // Inspection panel
    act_isolate: 'Isolate',
    act_ghost: 'Ghost',
    act_hide: 'Hide',
    act_focus: 'Focus',
    organ_whole: 'Whole Organ',
    organ_part: 'Single Part',
    overlays_title: 'Overlay Systems (Relations)',
    overlays_hint: 'Toggle a system to study its course around the isolated structure:',
    oi_title: '3D Origins & Insertions',
    oi_btn: 'Isolate Origins & Insertions on Skeleton',
    oi_exit: 'Restore Full Muscular View',
    lm_title: 'Bony Landmarks & Reliefs',
    lm_subtitle: 'Click any button to highlight and frame the landmark on the 3D bone:',
    lm_filter_ph: 'Filter landmarks (e.g. trochanter, foramen, condyle)...',
    lm_show: 'Show',
    lm_active: 'Active',
    lm_pins: '3D Pins',
    acc_overview: 'Overview & Location',
    acc_morph: 'Morphology & Features',
    acc_relations: 'Course & Relations',
    acc_insertions: 'Attachments & Branches',
    acc_clinical: 'Clinical Relevance',
    // Clipping
    clip_title: 'Section Plane',
    clip_none: 'None',
    clip_axial: 'Axial',
    clip_coronal: 'Coronal',
    clip_sagittal: 'Sagittal',
    clip_cardiac: 'Cardiac',
    clip_depth: 'Section depth',
    // Drawer
    drawer_title: 'Menu & Navigation',
    drawer_studios: 'Specialist Studios',
    drawer_skull_badge: 'Osteology & Neurocranium',
    drawer_skull_desc: '22 bones, 18 sutures, Skull Base Foramina & Cranial Nerves I–XII, 3D explode.',
    drawer_dental_sub: 'FDI 11–47 & Trigeminal',
    drawer_joints_sub: 'Heart · Lungs · Digestive · Urinary · Genital',
    drawer_game_badge: '3D Active Recall · Free',
    drawer_game_title: 'KORP3D Game',
    drawer_game_desc: 'Practise, Find in 3D, Exam mode & Daily Challenge in IT, EN & Latin TA2.',
    drawer_regions: 'Topographical Regions (3D Isolated)',
    drawer_pwa: 'App & Offline Mode',
    drawer_pwa_install: 'Install App (iPad / PC / Mobile)',
    drawer_pwa_offline: 'Download all 3D models for Offline',
    drawer_index: 'Quick Structure Index',
    drawer_controls: 'Controls & Performance',
    drawer_kofi: 'Support KORP3D on Ko-fi',
    drawer_tutorial: 'Quick Guide & Tutorial',
    drawer_credits: 'Sources, Licenses & Attributions (CC BY-SA 4.0)',
    // Extra structure card inside specialist studios
    extra_hide_btn: 'Hide this structure',
    extra_restore_btn: 'Restore hidden',
    extra_back_btn: 'Back to panel',
    extra_hidden_toast: 'Hidden:',
    extra_restored_toast: 'Hidden structures restored',
    wiki_open: 'Open article ↗',
    wiki_loading: 'Searching Wikipedia…',
    wiki_source_cc: 'Free source · CC BY-SA 4.0 License',
    wiki_not_found: 'Exact article not found automatically.',
    wiki_search_it: 'Search Wikipedia IT ↗',
    wiki_search_en: 'Search Wikipedia EN ↗',
    // Ko-fi modal
    kofi_eyebrow: 'Independent Project · 100% Free',
    kofi_title_html: 'Helping you ace your anatomy exams? <span>Help keep it free.</span>',
    kofi_lead_html: 'Commercial 3D anatomy apps charge <strong>€40+/year</strong>. KORP3D stays <strong>100% free and ad-free</strong> for Medical, Dental, Nursing, and Health Sciences students worldwide.',
    kofi_later: 'Continue for free',
    kofi_already: 'Already supported',
    kofi_appname: 'KORP3D · 3D Atlas',
    kofi_p1_t: 'New 3D Modules & Exam Quizzes',
    kofi_p1_d: 'Your coffee funds 3D quizzes, new anatomical regions, and clinical dossiers.',
    kofi_p2_t: 'Always Free, Zero Ads',
    kofi_p2_d: 'No paywalls, no hidden subscriptions, and offline PWA mode for iPad & desktop.',
    kofi_p3_t: 'Even One Coffee Makes a Difference',
    kofi_p3_d: 'Fast, secure donation via Apple Pay, Google Pay, card, or PayPal on Ko-fi.',
    kofi_qr_h: 'Studying on PC or Mac?',
    kofi_qr_p: 'Scan the QR code with your phone to buy a coffee in 10 seconds via Apple Pay or PayPal.',
    kofi_legal: 'Voluntary contribution supporting this free educational app · CC BY-SA / NC-SA licenses.',
    kofi_ext_html: 'Prefer to open externally? <strong>ko-fi.com/calliandrea ↗</strong>',
    tip_select: 'Select',
    tip_scalpel: 'Scalpel (Hide)',
    tip_xray: 'X-Ray Ghost',
    tip_clipping: 'Section Plane',
    tip_undo: 'Undo last action (Ctrl+Z)',
    tip_reset: 'Reset initial view',
    tip_skull_reset: 'Reset skull view',
    // Loading screen
    load_subtitle: 'Interactive 3D Human Anatomy Atlas',
    load_step1: 'TA2 Terminology',
    load_step2: '3D Models',
    load_step3: 'Landmarks & Studio',
    load_tip: 'Tip: double-click any organ to isolate it, or switch to Skull Studio in the top bar.',
    // Drawer extra items
    drawer_dental_title: 'Dentistry & TMJ',
    drawer_joints_title: 'Organ Systems',
    drawer_extra_layers: 'Additional Layers',
    drawer_pwa_hint: 'Offline cache activates automatically as you browse.',
    drawer_eco: 'Battery Saver (30 FPS)',
    drawer_fps: 'Show FPS',
    reg_all: 'Full Body',
    reg_head: 'Head & Neck',
    reg_thorax: 'Thorax',
    reg_abdomen: 'Abdomen & Pelvis',
    reg_upper: 'Upper Limb',
    reg_lower: 'Lower Limb',
    sc_click_k: 'Click',
    sc_click_d: 'Select structure',
    sc_dbl_k: 'Double Click',
    sc_dbl_d: 'Isolate organ / part',
    sc_drag_k: 'Drag',
    sc_drag_d: 'Orbit 3D model',
    sc_pan_k: '2 Fingers / Right',
    sc_pan_d: 'Pan camera view',
    sc_esc_k: 'Esc',
    sc_esc_d: 'Close / Deselect',
    // Categories
    cat_muscle: 'Muscle',
    cat_artery: 'Artery',
    cat_vein: 'Vein',
    cat_nerve: 'Nerve',
    cat_bone: 'Bone',
    cat_ligament: 'Ligament / Capsule',
    cat_organ: 'Organ'
  }
};

export function tApp(key) {
  return APP_I18N[_lang]?.[key] ?? APP_I18N.it[key] ?? key;
}

export function getLocalizedStructName(metaOrStruct, fallbackRaw = '') {
  const meta = metaOrStruct?.meta ? metaOrStruct.meta : (metaOrStruct || {});
  const clean = (s) => (s || '').replace(/^\((.+)\)$/, '$1').replace(/\.[a-z]$/i, '').replace(/_/g, ' ').trim();
  if (_lang === 'en') {
    const side = meta.side === 'left' ? ' (Left)' : (meta.side === 'right' ? ' (Right)' : '');
    const baseEn = clean(meta.name_en || meta.base || meta.name || fallbackRaw);
    if (!baseEn) return clean(meta.name_it || fallbackRaw);
    return side && !/\((left|right)\)/i.test(baseEn) && !/\b(left|right)\b/i.test(baseEn) ? `${baseEn}${side}` : baseEn;
  }
  return clean(meta.name_it || meta.name_en || meta.name || fallbackRaw);
}

export function getLocalizedCategoryLabel(sysKey, rawName = '') {
  const low = (rawName || '').toLowerCase();
  if (sysKey === 'muscular') return tApp('cat_muscle');
  if (sysKey === 'cardiovascular') {
    if (/(vein|vena|venous|sinus|jugular|cava|saphenous|cephalic|basilic|plexus)/i.test(low)) return tApp('cat_vein');
    return tApp('cat_artery');
  }
  if (sysKey === 'nervous') return tApp('cat_nerve');
  if (sysKey === 'joints') return tApp('cat_ligament');
  if (sysKey === 'visceral') return tApp('cat_organ');
  return tApp('cat_bone');
}

export function applyAppDomTranslations() {
  document.documentElement.lang = _lang;
  document.title = _lang === 'en'
    ? 'KORP3D — Free Interactive 3D Human Anatomy Atlas | Skull, Dental & Joints'
    : 'KORP3D — Atlante Anatomico 3D Gratis Online | Anatomia Umana, Cranio e Suture';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (APP_I18N[_lang]?.[k] !== undefined) el.textContent = APP_I18N[_lang][k];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.getAttribute('data-i18n-html');
    if (APP_I18N[_lang]?.[k] !== undefined) el.innerHTML = APP_I18N[_lang][k];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const k = el.getAttribute('data-i18n-placeholder');
    if (APP_I18N[_lang]?.[k] !== undefined) el.setAttribute('placeholder', APP_I18N[_lang][k]);
  });
  document.querySelectorAll('[data-i18n-tooltip]').forEach(el => {
    const k = el.getAttribute('data-i18n-tooltip');
    if (APP_I18N[_lang]?.[k] !== undefined) {
      el.setAttribute('data-tooltip', APP_I18N[_lang][k]);
      el.setAttribute('title', APP_I18N[_lang][k]);
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const k = el.getAttribute('data-i18n-title');
    if (APP_I18N[_lang]?.[k] !== undefined) {
      el.setAttribute('title', APP_I18N[_lang][k]);
      el.setAttribute('aria-label', APP_I18N[_lang][k]);
    }
  });

  document.querySelectorAll('.app-lang-btn').forEach(btn => {
    const act = btn.getAttribute('data-app-lang') === _lang;
    btn.classList.toggle('active', act);
    btn.setAttribute('aria-pressed', act ? 'true' : 'false');
  });
}

export function setAppLang(lang) {
  const next = (lang === 'en') ? 'en' : 'it';
  _lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
    localStorage.setItem('vesalio_language', next);
  } catch (_) {}
  applyAppDomTranslations();
  listeners.forEach(cb => {
    try { cb(next); } catch (_) {}
  });
}

export function initAppI18n() {
  document.querySelectorAll('.app-lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setAppLang(btn.getAttribute('data-app-lang'));
    });
  });
  applyAppDomTranslations();
}
