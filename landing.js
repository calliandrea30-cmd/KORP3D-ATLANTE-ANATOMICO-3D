// ============================================================================
// KORP3D v2.2 — LANDING HUB: 60FPS CINEMATIC HERO SHOWCASE + RIGOROUS IT/EN i18n
// ============================================================================

const LANG_STORAGE_KEY = 'korp3d_lang';

const LANDING_I18N = {
  it: {
    page_title: 'KORP3D — Atlante Anatomico 3D Gratuito Online | Anatomia Umana, Cranio, Articolazioni e Reperi',
    nav_plates: 'Tavole 3D',
    nav_features: 'Funzionalità',
    nav_app: 'App & Offline',
    nav_sources: 'Fonti',
    nav_support: 'Sostieni',
    nav_open_atlas: 'Atlante Completo',
    hero_kicker: 'ATLANTE ANATOMICO 3D · GRATUITO & OFFLINE · RELEASE 2.2',
    hero_lead_main: 'Anatomia umana completa da esplorare, dissezionare e studiare in tre dimensioni.',
    hero_lead_dim: 'Corpo intero, cranio, suture, articolazioni, odontoiatria e reperi ossei — gratis nel browser.',
    search_placeholder: 'Cerca osso, muscolo, nervo, sutura o repere (es. femore, sfenoide, forame)...',
    search_btn: 'Cerca',
    suggested_label: 'Suggeriti:',
    chip_skull: 'Cranio & Suture',
    chip_femur: 'Femore & Reperi',
    chip_cn: 'Nervi Cranici I–XII',
    chip_knee: 'Ginocchio',
    chip_dental: 'Arcate FDI',
    cta_explore: 'Esplora le tavole 3D',
    cta_full_atlas: 'Apri Atlante Completo',
    slide_full: 'Corpo',
    slide_muscles: 'Muscoli & Nervi',
    slide_skull: 'Cranio',
    slide_joints: 'Articolazioni',
    hero_slide_cta_0: 'Apri Corpo 3D ↗',
    hero_slide_cta_1: 'Apri Muscoli & Nervi ↗',
    hero_slide_cta_2: 'Apri Studio del Cranio ↗',
    hero_slide_cta_3: 'Apri Articolazioni 3D ↗',
    badge_systems_t: '8 Apparati 3D',
    badge_systems_s: 'Dissezione a 6 strati',
    badge_lm_t: '1.200+ Reperi Ossei',
    badge_lm_s: 'Pin BVH millimetrici',
    overview_kicker: 'L’ATLANTE',
    overview_h_main: 'Ogni tavola è un modello 3D vivo,',
    overview_h_dim: 'pronto per l’esame.',
    overview_lead: 'Ruota a 360°, sfoglia gli strati anatomici uno per uno, isola singoli organi o studia i rapporti vascolo-nervosi, i rilievi ossei e le suture craniche con schede sistematiche e voci Wikipedia integrate — su PC, Mac, iPad e Smartphone.',
    stat1_l: 'Sistemi 3D completi',
    stat1_s: 'Scheletro, articolazioni, muscoli, vasi, nervi, visceri, fasce e linfatico',
    stat2_l: 'Reperi & rilievi ossei',
    stat2_s: 'Agganciati con precisione millimetrica sulla superficie reale di ogni osso',
    stat3_l: 'Ossa & Suture Cranio',
    stat3_s: 'Più 10 Fori della Base, 12 Nervi Cranici (I–XII) e 28 Denti FDI',
    stat4_l: 'Interattivo & Offline',
    stat4_s: 'Piani di taglio, bisturi virtuale, Raggi X e installazione PWA senza internet',
    plates_kicker: 'INDICE DELLE TAVOLE',
    plates_heading: 'Moduli & Tavole 3D',
    plates_sub: 'Scegli una tavola tematica mirata oppure entra direttamente nell’atlante completo del corpo umano.',
    filter_all: 'Tutte (8)',
    filter_core: 'Moduli Principali',
    filter_joints: 'Articolazioni',
    p1_tag_l: 'ATLANTE COMPLETO',
    p1_tag_r: 'CORPO INTERO',
    p1_title: 'Corpo Intero 3D',
    p1_desc: 'Tutti gli 8 apparati, dissezione 6 strati, bisturi, Raggi X, piani di taglio, origini/inserzioni e reperi ossei 3D.',
    p1_count: 'TUTTI GLI APPARATI · VERSIONE COMPLETA',
    p2_tag_l: 'OSTEOLOGIA',
    p2_tag_r: 'TESTA',
    p2_title: 'Studio del Cranio',
    p2_desc: '22 ossa colorate, 18 suture 3D, esploso cranico 0–100%, calotta e livelli Muscoli/Arterie/Vene/Nervi.',
    p2_count: '22 OSSA · 18 SUTURE · LIVELLI NEUROVASCOLARI',
    p3_tag_l: 'NEUROANATOMIA',
    p3_tag_r: 'BASE CRANICA',
    p3_title: 'Fori & Nervi Cranici I–XII',
    p3_desc: 'Base endocranica interattiva: fori di emergenza, seni venosi, arterie e tutti i 12 nervi cranici.',
    p3_count: '10 FORI DELLA BASE · 12 NERVI CRANICI',
    p4_tag_l: 'ODONTOIATRIA',
    p4_tag_r: 'ARCATE & ATM',
    p4_title: 'Odontoiatria & ATM',
    p4_desc: 'Odontogramma FDI sui 28 denti 3D, apertura bocca, ATM e livelli Muscoli, Arterie, Vene e Trigemino.',
    p4_count: '28 DENTI FDI · ATM · MUSCOLI & VASI',
    p_joint_tag: 'ARTICOLAZIONE',
    p_upper_tag: 'ARTO SUPERIORE',
    p_lower_tag: 'ARTO INFERIORE',
    p5_title: 'Spalla',
    p5_desc: 'Isolata dal resto del corpo: cercine glenoideo, capsula apribile, cuffia dei rotatori, vasi e nervi.',
    p5_count: 'ISOLATA · CAPSULA · CUFFIA · VASI & NERVI',
    p6_title: 'Ginocchio',
    p6_desc: 'Isolato in 3D: crociati (LCA/LCP), menischi, collaterali, capsula, muscoli motori e fascio popliteo.',
    p6_count: 'ISOLATO · LCA · LCP · MENISCHI · VASI',
    p7_title: 'Anca',
    p7_desc: 'Isolata in 3D: acetabolo, legamento di Bertin, muscoli pelvi-trocanterici, vasi femorali e nervo sciatico.',
    p7_count: 'ISOLATA · ACETABOLO · BERTIN · VASI & NERVI',
    p8_title: 'Gomito',
    p8_desc: 'Isolato in 3D: troclea, capitello radiale, legamento anulare, collaterali, vasi brachiali e nervo ulnare.',
    p8_count: 'ISOLATO · ANULARE · COLLATERALI · VASI',
    reg_kicker: 'DISTRETTI ISOLATI IN 3D',
    reg_title: 'Isola subito il distretto anatomico dal resto del corpo',
    reg_head: 'Testa e Collo',
    reg_thorax: 'Torace',
    reg_abdomen: 'Addome & Pelvi',
    reg_upper: 'Arto Superiore',
    reg_lower: 'Arto Inferiore',
    feat_kicker: 'STRUMENTI DI STUDIO',
    feat_h_main: 'Tutta la potenza di un atlante desktop,',
    feat_h_dim: 'senza abbonamenti.',
    f1_t: 'Reperi & Rilievi Ossei Millimetrici',
    f1_d: 'Oltre 1.200 reperi agganciati tramite BVH sulla superficie reale dell’osso (sinistro e destro), con pin 3D, linea guida, filtro rapido e toggle <strong>Pin 3D</strong>.',
    f2_t: 'Dissezione, Bisturi & Piani di Sezione',
    f2_d: 'Ciclo <code>ON → Ghost → OFF</code> per ogni apparato, dissezione progressiva in 6 strati, bisturi al tocco, Raggi X e piani di taglio Assiale, Coronale, Sagittale e Cardiaco.',
    f3_t: 'Origini, Inserzioni & Rapporti 3D',
    f3_d: 'Isola un intero organo o una singola parte, sovrapponi vasi, nervi e linfatici per studiarne i decorsi e visualizza le aree di origine/inserzione muscolare sullo scheletro.',
    f4_t: 'Fonti Wikipedia Dinamiche',
    f4_d: 'Ogni singola struttura 3D, osso, sutura, foro cranico, dente o repere osseo richiama automaticamente la voce Wikipedia verificata nella lingua selezionata (IT / EN).',
    f5_t: 'Moduli Specialistici + Livelli Neurovascolari',
    f5_d: 'Studio del Cranio, Fori & Nervi I–XII, Odontoiatria FDI & ATM e 4 Articolazioni Chiave, ognuno con livelli dedicati Muscoli, Arterie, Vene e Nervi completamente cliccabili.',
    f6_t: 'Rendering PBR da Studio & Eco GPU',
    f6_d: 'Illuminazione ambientale IBL, materiali anatomici realistici, caricamento progressivo e modalità GPU a riposo 0 FPS per preservare la batteria di iPad e laptop.',
    pwa_kicker: 'APP INSTALLABILE · PWA OFFLINE',
    pwa_h_main: 'Ogni modello,',
    pwa_h_dim: 'a portata di mano.',
    pwa_lead: 'Installando <strong>KORP3D</strong> sulla schermata Home del tuo dispositivo si apre a tutto schermo come un’app nativa e salva i modelli 3D in cache per studiare anche in treno, in aula o senza connessione.',
    pwa_btn_install: 'Installa KORP3D App',
    pwa_btn_browser: 'Avvia nel Browser →',
    pwa_hint: 'Compatibile con Safari (iPad/iPhone), Chrome (Android/Desktop) ed Edge.',
    pwa_ios_steps: '<li>Apri <strong>KORP3D</strong> in <strong>Safari</strong>.</li><li>Tocca il pulsante <strong>Condividi</strong> (quadrato con freccia verso l’alto).</li><li>Scorri e seleziona <strong>"Aggiungi alla schermata Home"</strong>, poi conferma su <strong>Aggiungi</strong>.</li><li>Dentro l’app apri il Menu → <strong>Scarica tutto per Offline</strong> per salvare tutti gli 8 modelli 3D.</li>',
    pwa_android_steps: '<li>Apri <strong>KORP3D</strong> in <strong>Google Chrome</strong>.</li><li>Tocca il pulsante <strong>Installa KORP3D App</strong> qui a sinistra (oppure il menu <strong>⋮</strong> in alto a destra).</li><li>Scegli <strong>"Installa app"</strong> o <strong>"Aggiungi a schermata Home"</strong>.</li><li>Avvia l’icona <strong>KORP3D</strong> a schermo intero anche senza connessione.</li>',
    pwa_desktop_steps: '<li>Apri <strong>KORP3D</strong> in <strong>Chrome</strong>, <strong>Edge</strong> o <strong>Safari (macOS Sonoma+)</strong>.</li><li>Clicca sull’icona di <strong>installazione</strong> nella barra indirizzi (o <em>File → Aggiungi al Dock</em> su Safari).</li><li>Usa le scorciatoie rapide <code>Cmd/Ctrl+K</code> (ricerca), <code>Cmd/Ctrl+Z</code> (annulla) ed <code>Esc</code>.</li>',
    comm_kicker: 'PROGETTO INDIPENDENTE & GRATUITO',
    comm_h_main: 'Un atlante che cresce',
    comm_h_dim: 'con chi studia.',
    kofi_eyebrow: '☕ Supporto Volontario',
    kofi_title: 'Sostieni KORP3D su Ko-fi',
    kofi_desc: 'Gli atlanti 3D commerciali costano oltre 40€ l’anno. KORP3D resta <strong>100% gratuito e senza pubblicità</strong>: anche un singolo caffè aiuta a sviluppare nuovi distretti e quiz d’esame.',
    kofi_cta: 'Offri un caffè su Ko-fi ↗',
    kofi_qr_cap: 'Scansiona da telefono',
    gh_eyebrow: 'Open Source & Feedback',
    gh_title: 'Repository GitHub & Segnalazioni',
    gh_desc: 'Vuoi segnalare un miglioramento anatomico, un repere o proporre una nuova sezione specialistica? Il codice e la roadmap sono pubblici su GitHub.',
    gh_cta: 'Apri su GitHub ↗',
    gh_licenses: 'Fonti & Licenze',
    footer_bio: 'Atlante anatomico 3D interattivo, gratuito e open-source in italiano e inglese, pensato per studenti di Medicina, Odontoiatria, Infermieristica, Fisioterapia, Osteopatia e Scienze Motorie.',
    fcol_modules: 'Moduli 3D',
    fcol_joints: 'Articolazioni & Distretti',
    fcol_project: 'Progetto',
    fl_pwa: 'Installa come App (PWA)',
    fl_kofi: 'Sostieni su Ko-fi ↗',
    fl_top: 'Torna in cima ↑',
    footer_credits: '<strong>Fonti, Modelli 3D &amp; Licenze:</strong> Basato su <strong>Z-Anatomy</strong> (CC BY-SA 4.0) e <strong>BodyParts3D</strong> (DBCLS, Kousaku Okubo — CC BY-SA 2.1 Japan), con modelli adattati da <em>University of Dundee CAHID</em> (CC BY 4.0 / CC BY-NC-SA 4.0), <em>Brainder / University of Washington</em> e <em>Lissie Cowley</em>; voci enciclopediche collegate dinamicamente da <strong>Wikipedia</strong> (CC BY-SA 4.0); nomenclatura <strong>Terminologia Anatomica (TA2)</strong>. <a href="./LICENSE">Licenza CC BY-NC-SA 4.0</a> · <a href="./ATTRIBUTIONS.md">Attribuzioni complete</a>.',
    footer_disclaimer: 'Materiale didattico gratuito non commerciale. Non costituisce dispositivo medico né sostituisce manuali accademici o valutazioni cliniche. · <strong>KORP3D Release v2.2</strong>',
    search_open_3d: 'Apri 3D →',
    search_fallback_sub: 'Apri direttamente il viewer completo KORP3D'
  },
  en: {
    page_title: 'KORP3D — Free Interactive 3D Human Anatomy Atlas | Skull, Joints, Dental & Bony Landmarks',
    nav_plates: '3D Plates',
    nav_features: 'Features',
    nav_app: 'App & Offline',
    nav_sources: 'Sources',
    nav_support: 'Support',
    nav_open_atlas: 'Full 3D Atlas',
    hero_kicker: '3D HUMAN ANATOMY ATLAS · FREE & OFFLINE · RELEASE 2.2',
    hero_lead_main: 'Complete human anatomy to explore, dissect, and master in three dimensions.',
    hero_lead_dim: 'Full body, skull, cranial sutures, joints, dentistry, and bony landmarks — free in your browser.',
    search_placeholder: 'Search bone, muscle, nerve, suture, or landmark (e.g. femur, sphenoid, foramen)...',
    search_btn: 'Search',
    suggested_label: 'Popular:',
    chip_skull: 'Skull & Sutures',
    chip_femur: 'Femur & Landmarks',
    chip_cn: 'Cranial Nerves I–XII',
    chip_knee: 'Knee Joint',
    chip_dental: 'FDI Dental Arches',
    cta_explore: 'Explore 3D Plates',
    cta_full_atlas: 'Open Full 3D Atlas',
    slide_full: 'Full Body',
    slide_muscles: 'Muscles & Nerves',
    slide_skull: 'Skull',
    slide_joints: 'Joints',
    hero_slide_cta_0: 'Open Full 3D Body ↗',
    hero_slide_cta_1: 'Open Muscles & Nerves ↗',
    hero_slide_cta_2: 'Open Skull Studio ↗',
    hero_slide_cta_3: 'Open Key Joints 3D ↗',
    badge_systems_t: '8 3D Systems',
    badge_systems_s: '6-layer dissection',
    badge_lm_t: '1,200+ Landmarks',
    badge_lm_s: 'Millimetric BVH pins',
    overview_kicker: 'THE ATLAS',
    overview_h_main: 'Every plate is a live 3D model,',
    overview_h_dim: 'built for exam mastery.',
    overview_lead: 'Orbit 360°, peel back anatomical layers step by step, isolate organs, and inspect neurovascular relationships, bony landmarks, and cranial sutures with systematic notes and live Wikipedia articles — on PC, Mac, iPad, and Smartphone.',
    stat1_l: 'Complete 3D Systems',
    stat1_s: 'Skeleton, joints, muscles, vessels, nerves, viscera, fasciae, and lymphatics',
    stat2_l: 'Bony Landmarks',
    stat2_s: 'Surface-snapped with millimetric BVH precision on every left and right bone',
    stat3_l: 'Skull Bones & Sutures',
    stat3_s: 'Plus 10 Skull Base Foramina, 12 Cranial Nerves (I–XII), and 28 FDI Teeth',
    stat4_l: 'Interactive & Offline',
    stat4_s: 'Clipping planes, virtual scalpel, X-Ray mode, and installable offline PWA',
    plates_kicker: 'INDEX OF PLATES',
    plates_heading: '3D Modules & Plates',
    plates_sub: 'Choose a focused regional plate or jump straight into the full human body atlas.',
    filter_all: 'All (8)',
    filter_core: 'Core Modules',
    filter_joints: 'Key Joints',
    p1_tag_l: 'COMPLETE ATLAS',
    p1_tag_r: 'FULL BODY',
    p1_title: 'Full Body 3D Atlas',
    p1_desc: 'All 8 systems, 6-layer dissection, virtual scalpel, X-Ray, clipping planes, muscle origins/insertions, and 3D bony landmarks.',
    p1_count: 'ALL ANATOMICAL SYSTEMS · FULL EDITION',
    p2_tag_l: 'OSTEOLOGY',
    p2_tag_r: 'HEAD',
    p2_title: 'Skull Studio',
    p2_desc: '22 color-coded bones, 18 interactive 3D sutures, 0–100% exploded view, calvaria cut, plus Muscles/Arteries/Veins/Nerves layers.',
    p2_count: '22 BONES · 18 SUTURES · NEUROVASCULAR LAYERS',
    p3_tag_l: 'NEUROANATOMY',
    p3_tag_r: 'CRANIAL BASE',
    p3_title: 'Foramina & Cranial Nerves I–XII',
    p3_desc: 'Interactive endocranial base: exit foramina, dural venous sinuses, cranial arteries, and all 12 cranial nerves.',
    p3_count: '10 BASE FORAMINA · 12 CRANIAL NERVES',
    p4_tag_l: 'DENTISTRY',
    p4_tag_r: 'ARCHES & TMJ',
    p4_title: 'Dentistry & TMJ',
    p4_desc: 'Interactive FDI odontogram linked to 28 3D teeth, jaw opening slider, TMJ disc, plus Muscles, Arteries, Veins & Trigeminal layers.',
    p4_count: '28 FDI TEETH · TMJ · MUSCLES & VESSELS',
    p_joint_tag: 'ARTICULATION',
    p_upper_tag: 'UPPER LIMB',
    p_lower_tag: 'LOWER LIMB',
    p5_title: 'Shoulder Joint',
    p5_desc: 'Isolated glenohumeral plate: glenoid labrum, openable capsule, rotator cuff muscles, axillary vessels, and brachial nerves.',
    p5_count: 'ISOLATED · CAPSULE · ROTATOR CUFF · VESSELS',
    p6_title: 'Knee Joint',
    p6_desc: 'Isolated 3D knee: ACL & PCL, medial/lateral menisci, collateral ligaments, motor muscles, and popliteal neurovascular bundle.',
    p6_count: 'ISOLATED · ACL · PCL · MENISCI · VESSELS',
    p7_title: 'Hip Joint',
    p7_desc: 'Isolated coxofemoral joint: acetabular labrum, iliofemoral ligament, pelvic muscles, femoral vessels, and sciatic nerve.',
    p7_count: 'ISOLATED · ACETABULUM · LIGAMENTS · VESSELS',
    p8_title: 'Elbow Joint',
    p8_desc: 'Isolated 3D elbow: humeral trochlea, radial head, annular & collateral ligaments, brachial vessels, and ulnar/radial nerves.',
    p8_count: 'ISOLATED · ANNULAR · COLLATERALS · VESSELS',
    reg_kicker: 'ISOLATED 3D REGIONS',
    reg_title: 'Isolate any anatomical region from the rest of the body',
    reg_head: 'Head & Neck',
    reg_thorax: 'Thorax',
    reg_abdomen: 'Abdomen & Pelvis',
    reg_upper: 'Upper Limb',
    reg_lower: 'Lower Limb',
    feat_kicker: 'STUDY TOOLKIT',
    feat_h_main: 'Desktop-grade anatomical power,',
    feat_h_dim: 'zero subscriptions.',
    f1_t: 'Millimetric 3D Bony Landmarks',
    f1_d: 'Over 1,200 landmarks BVH-snapped onto the exact bone surface (left and right), featuring 3D pins, SVG leader lines, instant filter, and a <strong>3D Pins</strong> toggle.',
    f2_t: 'Dissection, Scalpel & Clipping Planes',
    f2_d: 'One-tap <code>ON → Ghost → OFF</code> system cycling, 6-layer progressive dissection, touch scalpel, X-Ray transparency, and Axial, Coronal, Sagittal & Cardiac section planes.',
    f3_t: 'Origins, Insertions & 3D Relations',
    f3_d: 'Isolate a whole organ or individual subpart, overlay vessels, nerves, and lymphatics to study topography, and inspect muscle origin/insertion footprints on bone.',
    f4_t: 'Live Wikipedia Reference Cards',
    f4_d: 'Every 3D structure, bone, suture, cranial foramen, tooth, or bony landmark dynamically fetches its verified Wikipedia article in your selected language (EN / IT).',
    f5_t: 'Specialist Studios + Neurovascular Layers',
    f5_d: 'Skull Studio, Foramina & CN I–XII, Dental FDI & TMJ, and 4 Key Joints — each equipped with fully clickable Muscles, Arteries, Veins, and Nerves layers.',
    f6_t: 'Studio PBR Rendering & Eco GPU',
    f6_d: 'Physically-based IBL lighting, realistic anatomical tissues, progressive web loading, and 0-FPS idle GPU sleep to keep iPads and laptops cool and silent.',
    pwa_kicker: 'INSTALLABLE APP · OFFLINE PWA',
    pwa_h_main: 'Every 3D model,',
    pwa_h_dim: 'right in your pocket.',
    pwa_lead: 'Install <strong>KORP3D</strong> on your home screen for a full-screen native app experience with persistent 3D model caching — study smoothly in lecture halls, libraries, or offline.',
    pwa_btn_install: 'Install KORP3D App',
    pwa_btn_browser: 'Launch in Browser →',
    pwa_hint: 'Works seamlessly on Safari (iPad/iPhone), Chrome (Android/Desktop), and Edge.',
    pwa_ios_steps: '<li>Open <strong>KORP3D</strong> in <strong>Safari</strong>.</li><li>Tap the <strong>Share</strong> icon (square with upward arrow).</li><li>Scroll down, tap <strong>"Add to Home Screen"</strong>, and confirm <strong>Add</strong>.</li><li>Inside the app open Menu → <strong>Download all for Offline</strong> to cache all 8 3D models.</li>',
    pwa_android_steps: '<li>Open <strong>KORP3D</strong> in <strong>Google Chrome</strong>.</li><li>Tap <strong>Install KORP3D App</strong> on the left (or tap the <strong>⋮</strong> menu in the top-right corner).</li><li>Select <strong>"Install app"</strong> or <strong>"Add to Home screen"</strong>.</li><li>Launch the <strong>KORP3D</strong> icon full-screen anytime, even offline.</li>',
    pwa_desktop_steps: '<li>Open <strong>KORP3D</strong> in <strong>Chrome</strong>, <strong>Edge</strong>, or <strong>Safari (macOS Sonoma+)</strong>.</li><li>Click the <strong>Install</strong> icon in the address bar (or <em>File → Add to Dock</em> in Safari).</li><li>Use quick shortcuts: <code>Cmd/Ctrl+K</code> (search), <code>Cmd/Ctrl+Z</code> (undo), and <code>Esc</code>.</li>',
    comm_kicker: 'INDEPENDENT & FREE PROJECT',
    comm_h_main: 'An atlas that grows',
    comm_h_dim: 'with its students.',
    kofi_eyebrow: '☕ Voluntary Support',
    kofi_title: 'Support KORP3D on Ko-fi',
    kofi_desc: 'Commercial 3D anatomy apps charge €40+/year. KORP3D stays <strong>100% free and ad-free</strong> for students worldwide — even a single coffee helps fund new modules and 3D exam quizzes.',
    kofi_cta: 'Buy a coffee on Ko-fi ↗',
    kofi_qr_cap: 'Scan with phone',
    gh_eyebrow: 'Open Source & Feedback',
    gh_title: 'GitHub Repository & Reports',
    gh_desc: 'Spotted an anatomical detail to improve or want to request a new specialist module? The source code and roadmap are open on GitHub.',
    gh_cta: 'View on GitHub ↗',
    gh_licenses: 'Sources & Licenses',
    footer_bio: 'Free, open-source interactive 3D human anatomy atlas in English and Italian, crafted for Medical, Dental, Nursing, Physiotherapy, Osteopathy, and Sports Science students.',
    fcol_modules: '3D Modules',
    fcol_joints: 'Joints & Regions',
    fcol_project: 'Project',
    fl_pwa: 'Install as App (PWA)',
    fl_kofi: 'Support on Ko-fi ↗',
    fl_top: 'Back to top ↑',
    footer_credits: '<strong>Sources, 3D Models &amp; Licenses:</strong> Built on <strong>Z-Anatomy</strong> (CC BY-SA 4.0) and <strong>BodyParts3D</strong> (DBCLS, Kousaku Okubo — CC BY-SA 2.1 Japan), with adapted models from <em>University of Dundee CAHID</em> (CC BY 4.0 / CC BY-NC-SA 4.0), <em>Brainder / University of Washington</em>, and <em>Lissie Cowley</em>; live encyclopedia summaries from <strong>Wikipedia</strong> (CC BY-SA 4.0); <strong>Terminologia Anatomica (TA2)</strong> nomenclature. <a href="./LICENSE">CC BY-NC-SA 4.0 License</a> · <a href="./ATTRIBUTIONS.md">Full Attributions</a>.',
    footer_disclaimer: 'Free non-commercial educational resource. Not a certified medical device and not a substitute for textbooks or clinical evaluation. · <strong>KORP3D Release v2.2</strong>',
    search_open_3d: 'Open 3D →',
    search_fallback_sub: 'Open directly inside KORP3D 3D Viewer'
  }
};

function detectInitialLang() {
  const urlLang = new URLSearchParams(window.location.search).get('lang');
  if (urlLang === 'en' || urlLang === 'it') return urlLang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'it') return saved;
  } catch (_) {}
  const navLang = (navigator.language || 'it').toLowerCase();
  return navLang.startsWith('it') ? 'it' : 'en';
}

let currentLang = detectInitialLang();
let currentSlideIdx = 0;

const HERO_SLIDE_URLS = [
  './app/?mode=body',
  './app/?mode=body',
  './app/?mode=skull',
  './app/?mode=joints&joint=knee'
];

function applyLandingLanguage(lang) {
  currentLang = (lang === 'en') ? 'en' : 'it';
  try { localStorage.setItem(LANG_STORAGE_KEY, currentLang); } catch (_) {}
  document.documentElement.lang = currentLang;
  const dict = LANDING_I18N[currentLang];
  document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isAct = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('active', isAct);
    btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
  });

  // Aggiorna label pulsante Hero slide corrente
  const ctaLabel = document.getElementById('hero-slide-cta-label');
  if (ctaLabel) {
    ctaLabel.textContent = dict[`hero_slide_cta_${currentSlideIdx}`] || dict.hero_slide_cta_0;
  }

  // Invalida indice ricerca così i risultati si aggiornano subito nella nuova lingua
  window.__landingResetSearchIndex?.();
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Language Switcher IT / EN
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyLandingLanguage(btn.getAttribute('data-lang'));
    });
  });

  // 2. Floating Glass Navbar on Scroll
  const topbar = document.getElementById('topbar');
  const syncTopbar = () => {
    if (!topbar) return;
    topbar.classList.toggle('scrolled', window.scrollY > 28);
  };
  window.addEventListener('scroll', syncTopbar, { passive: true });
  syncTopbar();

  // 3. 60 FPS GPU Cinematic Hero Showcase (Zero WebGL Lag + Mouse Parallax)
  const showcase = document.getElementById('hero-showcase');
  const tiltLayer = document.getElementById('hero-tilt-layer');
  const slides = document.querySelectorAll('#hero-showcase .hero-slide');
  const slideBtns = document.querySelectorAll('#hero-showcase [data-slide-btn]');
  const slideCta = document.getElementById('hero-slide-cta');
  const slideCtaLabel = document.getElementById('hero-slide-cta-label');
  const progressBar = document.getElementById('hero-progress-bar');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const SLIDE_DURATION = 5200;
  let slideTimer = null;
  let isHoveringHero = false;

  function restartProgressBar() {
    if (!progressBar || reducedMotion) return;
    progressBar.style.transition = 'none';
    progressBar.style.transform = 'scaleX(0)';
    void progressBar.offsetWidth;
    progressBar.style.transition = `transform ${SLIDE_DURATION}ms linear`;
    progressBar.style.transform = 'scaleX(1)';
  }

  function setHeroSlide(idx) {
    currentSlideIdx = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((img, i) => img.classList.toggle('active', i === currentSlideIdx));
    slideBtns.forEach((b, i) => b.classList.toggle('active', i === currentSlideIdx));
    if (slideCta) slideCta.setAttribute('href', HERO_SLIDE_URLS[currentSlideIdx] || './app/');
    if (slideCtaLabel) {
      const dict = LANDING_I18N[currentLang];
      slideCtaLabel.textContent = dict[`hero_slide_cta_${currentSlideIdx}`] || dict.hero_slide_cta_0;
    }
    restartProgressBar();
  }

  function scheduleNextSlide() {
    clearTimeout(slideTimer);
    if (reducedMotion || isHoveringHero) return;
    slideTimer = setTimeout(() => {
      setHeroSlide(currentSlideIdx + 1);
      scheduleNextSlide();
    }, SLIDE_DURATION);
  }

  slideBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-slide-btn'), 10) || 0;
      setHeroSlide(idx);
      scheduleNextSlide();
    });
  });

  if (showcase && tiltLayer && !reducedMotion) {
    showcase.addEventListener('pointerenter', () => {
      isHoveringHero = true;
      clearTimeout(slideTimer);
    });
    showcase.addEventListener('pointermove', (e) => {
      const rect = showcase.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) - 0.5;
      const ny = ((e.clientY - rect.top) / rect.height) - 0.5;
      tiltLayer.style.transform = `rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 6.5).toFixed(2)}deg) scale(1.02)`;
      showcase.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
      showcase.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
    showcase.addEventListener('pointerleave', () => {
      isHoveringHero = false;
      tiltLayer.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      restartProgressBar();
      scheduleNextSlide();
    });
  }

  setHeroSlide(0);
  scheduleNextSlide();

  // 4. Plate Filter Pills
  const filterBtns = document.querySelectorAll('.plates-filter-bar .filter-pill');
  const plateCards = document.querySelectorAll('#plates-grid .plate-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      plateCards.forEach(card => {
        const cardCat = card.getAttribute('data-cat');
        card.classList.toggle('hidden-card', !(cat === 'all' || cardCat === cat));
      });
    });
  });

  // 5. PWA Device Tabs
  const deviceTabs = document.querySelectorAll('.pwa-device-tabs .device-tab');
  const devicePanels = document.querySelectorAll('.pwa-guide-card .device-panel');
  deviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const dev = tab.getAttribute('data-device');
      deviceTabs.forEach(t => t.classList.toggle('active', t === tab));
      devicePanels.forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === dev));
    });
  });

  // 6. Native PWA Install Prompt
  let deferredInstall = null;
  const installBtn = document.getElementById('btn-landing-pwa-install');
  const statusEl = document.getElementById('landing-pwa-status');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    if (statusEl) {
      statusEl.textContent = currentLang === 'en'
        ? 'Ready for direct installation on this device.'
        : 'Pronta per l’installazione diretta su questo dispositivo.';
    }
  });

  installBtn?.addEventListener('click', async () => {
    if (deferredInstall) {
      deferredInstall.prompt();
      const choice = await deferredInstall.userChoice;
      deferredInstall = null;
      if (choice?.outcome === 'accepted' && statusEl) {
        statusEl.textContent = currentLang === 'en'
          ? 'KORP3D successfully installed on your Home Screen!'
          : 'KORP3D installata con successo sulla schermata Home!';
      }
      return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS && statusEl) {
      statusEl.textContent = currentLang === 'en'
        ? 'On iPhone/iPad (Safari): tap Share ⎋ below → "Add to Home Screen".'
        : 'Su iPhone/iPad (Safari): tocca Condividi ⎋ in basso → "Aggiungi alla schermata Home".';
    } else if (statusEl) {
      statusEl.textContent = currentLang === 'en'
        ? 'Click the Install icon in your browser address bar or follow the 3 steps on the right.'
        : 'Clicca l’icona Installa nella barra indirizzi del browser oppure segui i 3 passi qui a destra.';
    }
  });

  // 7. Global Live Search (IT + EN + Latin)
  const searchInput = document.getElementById('landing-search-input');
  const searchClear = document.getElementById('landing-search-clear');
  const searchGo = document.getElementById('landing-search-go');
  const dropdown = document.getElementById('landing-search-dropdown');

  let searchIndex = null;
  window.__landingResetSearchIndex = () => {
    searchIndex = null;
    if (searchInput && searchInput.value.trim().length >= 2) renderResults(searchInput.value);
  };

  function getCuratedShortcuts() {
    const isEn = currentLang === 'en';
    return [
      {
        label: isEn ? 'Skull Studio & Cranial Sutures (22 bones, 18 sutures)' : 'Studio del Cranio & Suture (22 ossa, 18 suture)',
        sub: isEn ? 'Neurocranium · Viscerocranium · 3D Exploded View' : 'Neurocranio · Splancnocranio · Esploso 3D',
        badge: isEn ? 'Skull Studio' : 'Modulo Cranio',
        url: './app/?mode=skull',
        keys: 'cranio skull suture coronal sagittal lambdoid pterion bregma lambda coronale sagittale lambdoidea'
      },
      {
        label: isEn ? 'Skull Base Foramina & Cranial Nerves I–XII' : 'Fori della Base & Nervi Cranici I–XII',
        sub: isEn ? 'Foramen magnum, ovale, rotundum, jugular, trigeminal, vagus' : 'Forame magno, ovale, rotondo, giugulare, trigemino, vago',
        badge: isEn ? 'Neuroanatomy' : 'Neuroanatomia',
        url: './app/?mode=skull&tab=foramina',
        keys: 'fori foramen foramina base cranica cranial nerves nervi cranici cn trigeminal facial vagus optic trigemino facciale vago ottico'
      },
      {
        label: isEn ? 'Dentistry — FDI Arches (11–47) & TMJ' : 'Odontoiatria — Arcate FDI (11–47) & ATM',
        sub: isEn ? '28 3D teeth, jaw opening slider, Trigeminal V2/V3' : '28 denti 3D, apertura mandibolare, Trigemino V2/V3',
        badge: isEn ? 'Dental & TMJ' : 'Odonto & ATM',
        url: './app/?mode=dental',
        keys: 'denti teeth dental dentistry odontoiatria fdi molar incisor canine tmj atm temporomandibular mandible mandibola'
      },
      {
        label: isEn ? 'Shoulder Joint (Glenohumeral)' : 'Articolazione della Spalla',
        sub: isEn ? 'Glenoid labrum, rotator cuff, axillary vessels' : 'Cercine glenoideo, cuffia dei rotatori, vasi ascellari',
        badge: isEn ? 'Key Joints' : 'Articolazioni',
        url: './app/?mode=joints&joint=shoulder',
        keys: 'spalla shoulder humerus scapula rotator cuff omero scapola cuffia cercine'
      },
      {
        label: isEn ? 'Knee Joint (ACL, PCL, Menisci)' : 'Articolazione del Ginocchio',
        sub: isEn ? 'Cruciate ligaments, menisci, collaterals, popliteal bundle' : 'LCA, LCP, menischi, collaterali, fascio popliteo',
        badge: isEn ? 'Key Joints' : 'Articolazioni',
        url: './app/?mode=joints&joint=knee',
        keys: 'ginocchio knee cruciate acl pcl meniscus patella tibia femur crociato lca lcp menisco rotula'
      },
      {
        label: isEn ? 'Hip Joint (Coxofemoral)' : 'Articolazione dell’Anca',
        sub: isEn ? 'Acetabulum, iliofemoral ligament, femoral vessels' : 'Acetabolo, legamento di Bertin, vasi femorali',
        badge: isEn ? 'Key Joints' : 'Articolazioni',
        url: './app/?mode=joints&joint=hip',
        keys: 'anca hip femur acetabulum iliofemoral bertin pelvis bacino'
      },
      {
        label: isEn ? 'Elbow Joint' : 'Articolazione del Gomito',
        sub: isEn ? 'Annular & collateral ligaments, brachial vessels' : 'Legamento anulare, collaterali, vasi brachiali',
        badge: isEn ? 'Key Joints' : 'Articolazioni',
        url: './app/?mode=joints&joint=elbow',
        keys: 'gomito elbow humerus radius ulna annular omero radio ulna anulare'
      }
    ];
  }

  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    searchIndex = [];
    const seen = new Set();
    const isEn = currentLang === 'en';
    const sysLabels = isEn
      ? { skeletal: 'Skeleton', muscular: 'Muscles', cardiovascular: 'Vessels', nervous: 'Nerves', visceral: 'Organs', joints: 'Joints', lymphatic: 'Lymphatic' }
      : { skeletal: 'Scheletro', muscular: 'Muscoli', cardiovascular: 'Vasi', nervous: 'Nervi', visceral: 'Organi', joints: 'Articolazioni', lymphatic: 'Linfatico' };

    const db = window.STRUCTURES_DATA || null;
    if (db && typeof db === 'object') {
      for (const key in db) {
        const item = db[key];
        if (!item) continue;
        const cleanIt = (item.name_it || item.name_en || key).replace(/^\((.+)\)$/, '$1');
        const cleanEn = (item.name_en || item.base || key.replace(/\.[a-z]$/i, '')).replace(/^\((.+)\)$/, '$1');
        const cleanLa = (item.name_la || '').replace(/^\((.+)\)$/, '$1');
        const primary = isEn ? cleanEn : cleanIt;
        const dedup = primary.toLowerCase();
        if (seen.has(dedup)) continue;
        seen.add(dedup);
        searchIndex.push({
          label: primary,
          sub: cleanLa || (isEn ? cleanIt : cleanEn),
          badge: item.isLandmark ? (isEn ? '3D Landmark' : 'Repere 3D') : (sysLabels[item.system] || (isEn ? '3D Structure' : 'Struttura 3D')),
          url: `./app/?search=${encodeURIComponent(key)}`,
          hay: `${cleanIt} ${cleanEn} ${cleanLa} ${key}`.toLowerCase()
        });
      }
    }

    if (window.LANDMARKS_EXACT) {
      for (const boneKey in window.LANDMARKS_EXACT) {
        const list = window.LANDMARKS_EXACT[boneKey];
        if (!Array.isArray(list)) continue;
        for (const lm of list) {
          const cleanIt = (lm.name_it || lm.clean_name || lm.name || '').replace(/^\((.+)\)$/, '$1');
          const cleanEn = (lm.clean_name || lm.name_en || lm.name || '').replace(/^\((.+)\)$/, '$1');
          const cleanLa = (lm.name_la || '').replace(/^\((.+)\)$/, '$1');
          const primary = isEn ? cleanEn : cleanIt;
          const dedup = primary.toLowerCase();
          if (!primary || seen.has(dedup)) continue;
          seen.add(dedup);
          searchIndex.push({
            label: primary,
            sub: cleanLa,
            badge: isEn ? 'Bony Landmark' : 'Repere Osseo',
            url: `./app/?search=${encodeURIComponent(lm.id)}`,
            hay: `${cleanIt} ${cleanEn} ${cleanLa} ${boneKey}`.toLowerCase()
          });
        }
      }
    }
    return searchIndex;
  }

  function renderResults(raw) {
    if (!dropdown) return;
    const q = (raw || '').trim().toLowerCase();
    if (searchClear) searchClear.style.display = q ? 'inline-block' : 'none';
    if (q.length < 2) {
      dropdown.classList.remove('open');
      dropdown.innerHTML = '';
      return;
    }

    const qAlt = (q === 'foro' || q.startsWith('foro ')) ? q.replace(/^foro/, 'foram') : q;
    const shortcuts = getCuratedShortcuts();
    const results = shortcuts.filter(s => s.label.toLowerCase().includes(q) || s.keys.includes(q) || s.keys.includes(qAlt));

    const idx = buildSearchIndex();
    const starts = [];
    const contains = [];
    for (let i = 0; i < idx.length; i++) {
      const it = idx[i];
      if (it.label.toLowerCase().startsWith(q) || it.label.toLowerCase().startsWith(qAlt)) {
        starts.push(it);
      } else if (it.hay.includes(q) || (qAlt !== q && it.hay.includes(qAlt))) {
        contains.push(it);
      }
      if (starts.length + contains.length >= 24) break;
    }

    const dict = LANDING_I18N[currentLang];
    const merged = [...results, ...starts, ...contains].slice(0, 10);
    if (merged.length === 0) {
      const labelTxt = currentLang === 'en' ? `Search "${raw.trim()}" in 3D Atlas` : `Cerca "${raw.trim()}" nell'Atlante 3D`;
      dropdown.innerHTML = `
        <a class="landing-search-item" href="./app/?search=${encodeURIComponent(raw.trim())}">
          <div>
            <strong>${labelTxt}</strong>
            <small>${dict.search_fallback_sub}</small>
          </div>
          <span class="landing-search-badge">${dict.search_open_3d}</span>
        </a>
      `;
    } else {
      dropdown.innerHTML = merged.map(item => `
        <a class="landing-search-item" href="${item.url}" role="option">
          <div>
            <strong>${item.label}</strong>
            ${item.sub ? `<small>${item.sub}</small>` : ''}
          </div>
          <span class="landing-search-badge">${item.badge}</span>
        </a>
      `).join('');
    }
    dropdown.classList.add('open');
  }

  searchInput?.addEventListener('input', () => renderResults(searchInput.value));
  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const firstLink = dropdown?.querySelector('a.landing-search-item');
      if (firstLink) window.location.href = firstLink.getAttribute('href');
      else if (searchInput.value.trim()) window.location.href = `./app/?search=${encodeURIComponent(searchInput.value.trim())}`;
    } else if (e.key === 'Escape') {
      dropdown?.classList.remove('open');
    }
  });

  searchGo?.addEventListener('click', () => {
    const val = (searchInput?.value || '').trim();
    const firstLink = dropdown?.querySelector('a.landing-search-item');
    if (firstLink) window.location.href = firstLink.getAttribute('href');
    else if (val) window.location.href = `./app/?search=${encodeURIComponent(val)}`;
    else window.location.href = './app/';
  });

  searchClear?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    renderResults('');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.hero-search-wrap')) {
      dropdown?.classList.remove('open');
    }
  });

  // Applica lingua iniziale rilevata (URL ?lang= > localStorage > navigator.language)
  applyLandingLanguage(currentLang);
});
