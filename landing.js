// ============================================================================
// KORP3D v4.0 — LANDING ENGINE (BILINGUAL IT ↔ EN · SCROLL CHOREOGRAPHY · SEARCH)
// Zero heavy WebGL on homepage: GPU-only transform/opacity motion & instant search
// ============================================================================

(function () {
  const LANG_KEY = 'korp3d_lang';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const DICT = {
    it: {
      page_title: 'KORP3D — Atlante di Anatomia Umana 3D Gratis | Free 3D Human Anatomy Atlas',
      skip_to_content: 'Vai al contenuto principale',
      nav_layers: 'Strati 3D',
      nav_modules: 'Apparati & Studi',
      nav_regions: 'Distretti',
      nav_features: 'Motore',
      nav_install: 'App & Offline',
      nav_kofi: 'Ko-fi',
      nav_launch: 'Apri Atlante',
      hero_kicker_left: 'ATLANTE ANATOMICO INTERATTIVO · WEBGL 3D · GRATUITO',
      hero_kicker_right: 'TA2 NOMENCLATURE · OPEN ACCESS · IT / EN',
      hero_headline: 'L’Anatomia Umana.<br><span class="headline-serif">Ripensata in 3D.</span>',
      quick_try: 'Prova:',
      idx_0_t: 'Corpo Sistematico',
      idx_0_s: '8 apparati · 6 strati · Sezioni',
      idx_1_t: 'Osteologia Cranica',
      idx_1_s: '22 ossa · 18 suture · Nervi I–XII',
      idx_2_t: 'Odontoiatria & ATM',
      idx_2_s: 'Arcate FDI 11–47 · Trigemino V2/V3',
      idx_3_t: 'Studio Apparati',
      idx_3_s: 'Cuore · Polmoni · Digerente · Urinario · Genitale',
      sec_eyebrow_dissection: 'DISSEZIONE STRATIGRAFICA',
      sec_eyebrow_modules: 'STUDIO APPARATI & TAVOLE SPECIALISTICHE',
      sec_eyebrow_regions: 'ANATOMIA TOPOGRAFICA',
      sec_eyebrow_engine: 'SPECIFICHE DEL MOTORE',
      sec_eyebrow_install: 'DISTRIBUZIONE & SOSTEGNO',
      hero_lead: 'Esplora scheletro, muscoli, Studio del Cranio, Odontoiatria FDI e il nuovo Studio Apparati (Cuore, Polmoni & Albero Bronchiale, Digerente, Urinario e Genitale) gratis su Mac, PC, iPad e Smartphone.',
      search_placeholder: 'Cerca organo, osso, muscolo, nervo o sutura (es. Cuore, Bronchi, Omero, Pterion)...',
      cta_launch: 'Avvia Atlante 3D',
      cta_organs: 'Studio Apparati',
      cta_skull: 'Studio del Cranio',
      cta_dental: 'Odontoiatria FDI',
      metric_v1: '1.500+',
      metric_v2: '1.200+',
      metric_structures: 'Strutture TA2',
      metric_landmarks: 'Reperi Ossei BVH',
      metric_systems: 'Studi Dedicati',
      metric_free: 'Accesso',
      metric_free_val: 'Gratuito',
      bp_open: 'Apri in 3D',
      bp_tab_0: 'Corpo Intero',
      bp_tab_1: 'Cuore & Valvole',
      bp_tab_2: 'Polmoni & Bronchi',
      bp_tab_3: 'Studio Cranio',
      bp_tag_0: 'Corpo Intero · 8 Apparati',
      bp_title_0: 'Anatomia Sistematica Completa',
      bp_sub_0: 'Dissezione a 6 strati, ossa avorio satinato PBR e piani di sezione',
      bp_tag_1: 'Cuore · 4 Camere & Valvole',
      bp_title_1: 'Cuore & Morfologia Interna',
      bp_sub_1: 'Apri le camere per studiare valvole aortica, polmonare, mitrale, tricuspide e papillari',
      bp_tag_2: 'Apparato Respiratorio · BI–BX',
      bp_title_2: 'Polmoni & Albero Bronchiale',
      bp_sub_2: 'Lobi polmonari traslucidi con trachea e bronchi principali, lobari e segmentali',
      bp_tag_3: '22 Ossa · 18 Suture',
      bp_title_3: 'Studio del Cranio & Base Cranica',
      bp_sub_3: 'Esploso 3D, apertura calotta, fori della base e Nervi Cranici I–XII',
      scroll_title: 'Dallo scheletro agli organi interni, strato dopo strato',
      scroll_lead: 'Seleziona o scorri le principali modalità di dissezione dell’atlante: ogni vista si apre direttamente nel visualizzatore WebGL 3D.',
      sc_tag_0: 'Strato 1 · Sistematica',
      sc_t_0: 'Corpo intero e dissezione progressiva',
      sc_d_0: 'Alterna visibilità piena, modalità Ghost trasparente e rimozione mirata su 8 apparati completi. Il bisturi e i piani Assiale, Coronale e Sagittale tagliano il modello in tempo reale.',
      sc_cta_0: 'Apri Corpo Intero',
      sc_tag_1: 'Strato 2 · Cardiologia',
      sc_t_1: 'Cuore, valvole cardiache e muscoli papillari',
      sc_d_1: 'Rendi traslucide le pareti di atri e ventricoli con un clic per osservare i 3 lembi aortici, la valvola polmonare, mitrale, tricuspide, papillari e coronarie.',
      sc_cta_1: 'Apri Studio Cuore',
      sc_tag_2: 'Strato 3 · Pneumologia',
      sc_t_2: 'Polmoni traslucidi e albero bronchiale BI–BX',
      sc_d_2: 'Esplora trachea, bronchi principali, lobari e ogni singolo bronco segmentale all’interno dei 5 lobi polmonari con slider Esplodi e sovrapposizione vasi.',
      sc_cta_2: 'Apri Studio Polmoni',
      sc_tag_3: 'Strato 4 · Neurocranio',
      sc_t_3: 'Studio del Cranio, 18 suture e nervi I–XII',
      sc_d_3: 'Esplodi le 22 ossa craniche con controllo continuo, rimuovi la calotta per osservare le fosse endocraniche e ispeziona i 10 fori della base con i nervi cranici.',
      sc_cta_3: 'Apri Studio del Cranio',
      mod_title: 'Approfondisci ogni apparato e organo in 3D',
      mod_sub: 'Otto ambienti di studio dedicati con apertura cavità, esploso 3D, morfologia interna e Wikipedia live.',
      flt_all: 'Tutti (8)',
      flt_organs: 'Apparati & Organi',
      flt_neuro: 'Cranio & Neuro',
      flt_dental: 'Odontoiatria',
      open_module: 'Apri studio',
      m_heart_t: 'Cuore & Morfologia Interna',
      m_heart_d: 'Apri le pareti di atri e ventricoli per ispezionare in 3D i lembi delle valvole aortica, polmonare, mitrale e tricuspide, i muscoli papillari, le coronarie e i grandi vasi.',
      m_resp_t: 'Polmoni & Albero Bronchiale',
      m_resp_d: 'Rendi traslucidi i lobi polmonari e la pleura per studiare l’intera ramificazione di trachea, bronchi principali, lobari e tutti i bronchi segmentali BI–BX.',
      m_dig_t: 'Apparato Digerente & Ghiandole',
      m_dig_d: 'Esofago, stomaco con mucosa interna, fegato con gli 8 segmenti di Couinaud, vie biliari, pancreas con dotti, duodeno, digiuno e colon.',
      m_urin_t: 'Apparato Urinario & Reni',
      m_urin_d: 'Reni con apertura del parenchima per osservare le pelvi renali interne, ghiandole surrenali, ureteri, vescica urinaria e uretra.',
      m_gen_t: 'Apparato Genitale & Pelvi',
      m_gen_d: 'Testicoli, epididimi, dotti deferenti, vescicole seminali, dotti eiaculatori, prostata, corpi cavernosi e uretra esplorabili in esploso 3D.',
      m_skull_t: 'Studio del Cranio & Suture',
      m_skull_d: 'Tutte le 22 ossa craniche, 18 suture 3D, esploso continuo, apertura calotta, fori della base cranica e Nervi Cranici I–XII.',
      m_dental_t: 'Odontoiatria, Arcate FDI & ATM',
      m_dental_d: 'Odontogramma interattivo 11–47 con radici e innervazione, apertura mandibolare dinamica, disco ATM e Trigemino V2/V3.',
      m_body_t: 'Corpo Intero & Dissezione',
      m_body_d: 'Scheletro, Muscoli, Vasi, Nervi, Organi, Linfatico e Fasce con bisturi, raggi X, piani di sezione e origini/inserzioni 3D.',
      reg_title: 'Isola un intero distretto corporeo in un clic',
      reg_note: 'Ogni distretto isola realmente le proprie strutture dal resto del corpo mantenendo interattivi tutti i livelli anatomici.',
      reg_isolate: 'Isola distretto',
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
      cap_title: 'Costruito per la precisione anatomica',
      cap_sub: 'Ogni strumento risponde al metodo di studio universitario: nomenclatura TA2 rigorosa, reperi agganciati sulla superficie reale e accesso immediato alle fonti.',
      cap_cta: 'Esplora il visualizzatore 3D',
      c1_t: 'Osteologia scolpita e 1.200+ reperi BVH',
      c1_d: 'Shading osseo PBR con profondità di solchi, condili e creste. Ogni repere aggancia la superficie reale tramite BVH con pin 3D e inquadratura automatica.',
      c2_t: 'Dissezione a 6 strati e piani di sezione',
      c2_d: 'Rimuovi strati progressivamente, usa il Bisturi per nascondere al tocco, attiva i Raggi X o seziona il corpo sui piani Assiale, Coronale, Sagittale e Cardiaco.',
      c3_t: 'Origini e inserzioni 3D sullo scheletro',
      c3_d: 'Seleziona un muscolo per proiettare e isolare le esatte aree di origine e inserzione direttamente sulle ossa, con nomenclatura TA2 bilingue.',
      c4_t: 'Wikipedia live e dossier clinico bilingue',
      c4_d: 'Ogni struttura, sutura, nervo o dente si collega dinamicamente a Wikipedia IT o EN in base alla lingua scelta, affiancato a note cliniche e rapporti.',
      c5_t: 'Sovrapposizione neurovascolare negli studi',
      c5_d: 'In Cranio, Odontoiatria e Articolazioni puoi sovrapporre Muscoli, Arterie, Vene e Nervi, cliccarli per leggerne il nome e nasconderli uno per uno.',
      c6_t: 'Web App installabile e modalità offline',
      c6_d: 'Funziona su Mac, Windows, iPad, iPhone e Android. Installala come App nativa PWA e scarica i modelli 3D per studiare anche senza connessione.',
      pwa_title: 'Installa KORP3D sul tuo dispositivo',
      pwa_desc: 'Salva l’atlante sulla schermata Home di iPad, smartphone o computer per aprirlo a tutto schermo e usarlo offline in aula o in treno.',
      pwa_ios_steps: '<li>Apri <strong>KORP3D</strong> in Safari sul tuo iPad o iPhone.</li><li>Tocca l’icona <strong>Condividi</strong> nella barra del browser.</li><li>Scegli <strong>Aggiungi alla schermata Home</strong> e conferma.</li>',
      pwa_android_steps: '<li>Apri <strong>KORP3D</strong> in Google Chrome sul tuo dispositivo Android.</li><li>Tocca il menu <strong>⋮</strong> in alto a destra e seleziona <strong>Installa app</strong>.</li><li>L’icona KORP3D comparirà tra le tue app con supporto offline.</li>',
      pwa_desktop_steps: '<li>Apri <strong>KORP3D</strong> su Chrome, Edge o Safari (macOS Sonoma+).</li><li>Clicca <strong>Installa App</strong> nella barra degli indirizzi (o <em>File / Aggiungi al Dock</em>).</li><li>Usa il menu laterale nell’atlante per salvare tutti i modelli offline.</li>',
      pwa_btn_install: 'Installa sul dispositivo',
      pwa_btn_open: 'Apri Web App 3D',
      kofi_title: 'Ti aiuta a studiare? Offri un caffè.',
      kofi_desc: 'Gli atlanti 3D commerciali costano oltre 40€ l’anno. KORP3D resta gratuito e senza pubblicità per tutti gli studenti. Un piccolo contributo su Ko-fi finanzia nuovi moduli e aggiornamenti.',
      kofi_qr_title: 'Scansiona o sostieni online',
      kofi_qr_desc: 'Apple Pay, Google Pay, Carta o PayPal in 10 secondi.',
      kofi_cta: 'Sostieni su Ko-fi',
      footer_tagline: 'Atlante anatomico 3D gratuito e open-knowledge basato su terminologia TA2, progettato per lo studio universitario dell’anatomia umana.',
      footer_explore: 'Esplora',
      footer_credits: 'Fonti & Licenze',
      footer_legal: 'Modelli 3D derivati da <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP) e <strong>University of Dundee CAHID</strong> (CC BY 4.0). Definizioni live da <strong>Wikipedia</strong> (CC BY-SA 4.0) e nomenclatura <strong>TA2</strong>.'
    },
    en: {
      page_title: 'KORP3D — Free Interactive 3D Human Anatomy Atlas | Skull, Dental & Joints',
      skip_to_content: 'Skip to main content',
      nav_layers: '3D Layers',
      nav_modules: 'Organ Systems',
      nav_regions: 'Regions',
      nav_features: 'Engine',
      nav_install: 'App & Offline',
      nav_kofi: 'Ko-fi',
      nav_launch: 'Launch Atlas',
      hero_kicker_left: 'INTERACTIVE 3D HUMAN ANATOMY ATLAS · FREE & OPEN',
      hero_kicker_right: 'TA2 NOMENCLATURE · OPEN ACCESS · IT / EN',
      hero_headline: 'Human Anatomy.<br><span class="headline-serif">Reimagined in 3D.</span>',
      quick_try: 'Try:',
      idx_0_t: 'Systematic Body',
      idx_0_s: '8 systems · 6 layers · Sections',
      idx_1_t: 'Cranial Osteology',
      idx_1_s: '22 bones · 18 sutures · CN I–XII',
      idx_2_t: 'Dentistry & TMJ',
      idx_2_s: 'FDI 11–47 Arches · Trigeminal V2/V3',
      idx_3_t: 'Organ Systems',
      idx_3_s: 'Heart · Lungs · Digestive · Urinary · Genital',
      sec_eyebrow_dissection: 'STRATIGRAPHIC DISSECTION',
      sec_eyebrow_modules: 'ORGAN SYSTEMS & SPECIALIST STUDIOS',
      sec_eyebrow_regions: 'TOPOGRAPHICAL REGIONS',
      sec_eyebrow_engine: 'ENGINE SPECIFICATIONS',
      sec_eyebrow_install: 'INSTALL & PATRONAGE',
      hero_lead: 'Explore skeleton, muscles, Skull Studio, Dental FDI, and the new Organ Systems Studio (Heart, Lungs & Bronchial Tree, Digestive, Urinary & Genital) free on Mac, PC, iPad, and Smartphone.',
      search_placeholder: 'Search organ, bone, muscle, nerve, or suture (e.g. Heart, Bronchi, Humerus, Pterion)...',
      cta_launch: 'Launch 3D Atlas',
      cta_organs: 'Organ Systems',
      cta_skull: 'Skull Studio',
      cta_dental: 'Dental FDI',
      metric_v1: '1,500+',
      metric_v2: '1,200+',
      metric_structures: 'TA2 Structures',
      metric_landmarks: 'BVH Landmarks',
      metric_systems: '3D Studios',
      metric_free: 'Access',
      metric_free_val: 'Free',
      bp_open: 'Open in 3D',
      bp_tab_0: 'Full Body',
      bp_tab_1: 'Heart & Valves',
      bp_tab_2: 'Lungs & Bronchi',
      bp_tab_3: 'Skull Studio',
      bp_tag_0: 'Full Body · 8 Systems',
      bp_title_0: 'Complete Systematic Anatomy',
      bp_sub_0: '6-layer dissection, sculpted satin bone PBR, and section planes',
      bp_tag_1: 'Heart · 4 Chambers & Valves',
      bp_title_1: 'Heart & Internal Morphology',
      bp_sub_1: 'Open chambers to inspect aortic, pulmonary, mitral & tricuspid valves and papillary muscles',
      bp_tag_2: 'Respiratory · BI–BX Bronchi',
      bp_title_2: 'Lungs & Bronchial Tree',
      bp_sub_2: 'Translucent lung lobes revealing trachea, main, lobar, and segmental bronchi',
      bp_tag_3: '22 Bones · 18 Sutures',
      bp_title_3: 'Skull Studio & Cranial Base',
      bp_sub_3: '3D explode, open calvaria, skull base foramina & CN I–XII',
      scroll_title: 'From osteology to internal organ morphology, layer by layer',
      scroll_lead: 'Select or scroll through the atlas dissection modes: every plate launches directly inside the interactive WebGL 3D viewer.',
      sc_tag_0: 'Layer 1 · Systematic',
      sc_t_0: 'Full body and progressive dissection',
      sc_d_0: 'Cycle full opacity, X-Ray Ghost mode, and targeted hiding across 8 complete systems. Use the scalpel and real-time Axial, Coronal, and Sagittal planes.',
      sc_cta_0: 'Open Full Body',
      sc_tag_1: 'Layer 2 · Cardiology',
      sc_t_1: 'Heart, cardiac valves & papillary muscles',
      sc_d_1: 'Make atrial and ventricular walls translucent in one click to inspect all 3 aortic leaflets, pulmonary, mitral, tricuspid valves, papillary muscles, and coronaries.',
      sc_cta_1: 'Open Heart Studio',
      sc_tag_2: 'Layer 3 · Pulmonology',
      sc_t_2: 'Translucent lungs & BI–BX bronchial tree',
      sc_d_2: 'Explore the trachea, main, lobar, and every segmental bronchus inside all 5 lung lobes with continuous 3D explode and vascular overlays.',
      sc_cta_2: 'Open Lungs Studio',
      sc_tag_3: 'Layer 4 · Neurocranium',
      sc_t_3: 'Skull Studio, 18 sutures & nerves I–XII',
      sc_d_3: 'Explode all 22 cranial bones continuously, open the calvaria to inspect the cranial fossae, and examine all 10 base foramina with cranial nerve paths.',
      sc_cta_3: 'Open Skull Studio',
      mod_title: 'Deep-dive into every organ system in 3D',
      mod_sub: 'Eight dedicated study studios featuring cavity cutaway, 3D explode, internal morphology, and live Wikipedia.',
      flt_all: 'All (8)',
      flt_organs: 'Organ Systems',
      flt_neuro: 'Skull & Neuro',
      flt_dental: 'Dentistry',
      open_module: 'Open studio',
      m_heart_t: 'Heart & Internal Morphology',
      m_heart_d: 'Open atrial and ventricular walls to inspect aortic, pulmonary, mitral & tricuspid valve leaflets, papillary muscles, coronaries, and great vessels in 3D.',
      m_resp_t: 'Lungs & Bronchial Tree',
      m_resp_d: 'Turn lung lobes and pleura translucent to inspect the complete branching trachea, main, lobar, and BI–BX segmental bronchi.',
      m_dig_t: 'Digestive System & Glands',
      m_dig_d: 'Esophagus, stomach with internal mucosa, liver with all 8 Couinaud segments, biliary tract, pancreas & ducts, duodenum, jejunum, and colon.',
      m_urin_t: 'Urinary System & Kidneys',
      m_urin_d: 'Kidneys with parenchyma cutaway revealing internal renal pelves, adrenal glands, ureters, urinary bladder, and urethra.',
      m_gen_t: 'Genital System & Pelvis',
      m_gen_d: 'Testes, epididymides, ductus deferens, seminal glands, ejaculatory ducts, prostate, erectile corpora, and urethra with 3D explode.',
      m_skull_t: 'Skull Studio & Sutures',
      m_skull_d: 'All 22 cranial bones, 18 interactive 3D sutures, exploded view, open calvaria, skull base foramina, and Cranial Nerves I–XII.',
      m_dental_t: 'Dentistry, FDI Arches & TMJ',
      m_dental_d: 'Interactive FDI 11–47 odontogram with roots & innervation, dynamic jaw opening, TMJ disc, and Trigeminal V2/V3.',
      m_body_t: 'Full Body & 6-Layer Dissection',
      m_body_d: 'Skeleton, Muscles, Vessels, Nerves, Organs, Lymphatic & Fasciae with scalpel, X-Ray, clipping planes, and 3D attachments.',
      reg_title: 'Isolate any body region in a single click',
      reg_note: 'Each region truly isolates its structures from the rest of the body while keeping every anatomical layer interactive.',
      reg_isolate: 'Isolate region',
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
      cap_title: 'Built for anatomical precision',
      cap_sub: 'Every tool is engineered around university anatomy study: rigorous TA2 nomenclature, surface-locked BVH landmarks, and instant source access.',
      cap_cta: 'Explore the 3D viewer',
      c1_t: 'Sculpted osteology and 1,200+ BVH landmarks',
      c1_d: 'PBR bone shading with crisp sulci, condyles, and crests. Every landmark locks onto the real 3D mesh via BVH with interactive 3D pins and smart framing.',
      c2_t: '6-layer dissection and section planes',
      c2_d: 'Peel layers progressively, hide structures with the Scalpel, toggle X-Ray ghosting, or slice on Axial, Coronal, Sagittal, and Cardiac planes.',
      c3_t: '3D muscle origins and insertions',
      c3_d: 'Select any muscle to isolate its exact bony origin and insertion footprints directly on the skeleton, paired with bilingual TA2 terminology.',
      c4_t: 'Live Wikipedia and bilingual clinical dossier',
      c4_d: 'Every structure, suture, nerve, or tooth links dynamically to English or Italian Wikipedia based on your active language, alongside clinical notes.',
      c5_t: 'Neurovascular overlays in specialist studios',
      c5_d: 'Overlay Muscles, Arteries, Veins, and Nerves inside Skull, Dental, and Key Joints — click any structure to inspect its name or hide it individually.',
      c6_t: 'Installable PWA and full offline mode',
      c6_d: 'Runs smoothly on Mac, Windows, iPad, iPhone, and Android. Install as a native PWA and cache all 3D models for offline study anywhere.',
      pwa_title: 'Install KORP3D on your device',
      pwa_desc: 'Add the atlas to your iPad, phone, or desktop Home Screen for a full-screen native experience and offline study in lectures or on the go.',
      pwa_ios_steps: '<li>Open <strong>KORP3D</strong> in Safari on your iPad or iPhone.</li><li>Tap the <strong>Share</strong> icon in the browser bar.</li><li>Select <strong>Add to Home Screen</strong> and confirm.</li>',
      pwa_android_steps: '<li>Open <strong>KORP3D</strong> in Google Chrome on your Android device.</li><li>Tap the <strong>⋮</strong> menu in the top-right and choose <strong>Install app</strong>.</li><li>KORP3D will appear in your app drawer with offline support.</li>',
      pwa_desktop_steps: '<li>Open <strong>KORP3D</strong> in Chrome, Edge, or Safari (macOS Sonoma+).</li><li>Click <strong>Install App</strong> in the address bar (or <em>File / Add to Dock</em>).</li><li>Use the atlas side menu to cache all 3D models offline.</li>',
      pwa_btn_install: 'Install on this device',
      pwa_btn_open: 'Open 3D Web App',
      kofi_title: 'Helping you ace anatomy? Buy me a coffee.',
      kofi_desc: 'Commercial 3D anatomy apps cost €40+/year. KORP3D stays 100% free and ad-free for students worldwide. A quick coffee on Ko-fi funds new modules and updates.',
      kofi_qr_title: 'Scan or support online',
      kofi_qr_desc: 'Apple Pay, Google Pay, Card, or PayPal in 10 seconds.',
      kofi_cta: 'Support on Ko-fi',
      footer_tagline: 'Free open-knowledge 3D human anatomy atlas grounded in TA2 nomenclature, engineered for university-level medical & health sciences study.',
      footer_explore: 'Explore',
      footer_credits: 'Sources & Licenses',
      footer_legal: '3D models derived from <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP), and <strong>University of Dundee CAHID</strong> (CC BY 4.0). Live articles from <strong>Wikipedia</strong> (CC BY-SA 4.0) &amp; <strong>TA2</strong>.'
    }
  };

  const PLATES = [
    { codeIt: 'TAV. 01 / 04', codeEn: 'PLATE 01 / 04', href: 'app/' },
    { codeIt: 'TAV. 02 / 04', codeEn: 'PLATE 02 / 04', href: 'app/?mode=organs&organ=heart' },
    { codeIt: 'TAV. 03 / 04', codeEn: 'PLATE 03 / 04', href: 'app/?mode=organs&organ=respiratory' },
    { codeIt: 'TAV. 04 / 04', codeEn: 'PLATE 04 / 04', href: 'app/?mode=skull' }
  ];

  const DISSECTION_STAGES = [
    { index: '01 / 04', href: 'app/' },
    { index: '02 / 04', href: 'app/?mode=organs&organ=heart' },
    { index: '03 / 04', href: 'app/?mode=organs&organ=respiratory' },
    { index: '04 / 04', href: 'app/?mode=skull' }
  ];

  let currentLang = detectLang();
  let activePlate = 0;
  let activeScrollStep = 0;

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

    if (codeEl) codeEl.textContent = currentLang === 'en' ? p.codeEn : p.codeIt;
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
    const indicator = document.getElementById('bp-tab-indicator');
    if (indicator) {
      indicator.style.transform = `translateX(${idx * 100}%)`;
    }
    updateBlueprintText();
  }

  // ==========================================================================
  // SCROLL-LINKED DISSECTION SHOWCASE (Compositor-only transform + opacity)
  // ==========================================================================
  function setDissectionStep(stepIdx) {
    const clamped = Math.max(0, Math.min(DISSECTION_STAGES.length - 1, stepIdx));
    activeScrollStep = clamped;
    const t = DICT[currentLang] || DICT.it;
    const stage = DISSECTION_STAGES[clamped];

    document.querySelectorAll('.dissection-step').forEach(el => {
      el.classList.toggle('active', Number(el.getAttribute('data-step')) === clamped);
    });
    document.querySelectorAll('.dissection-img').forEach(img => {
      img.classList.toggle('active', Number(img.getAttribute('data-stage-img')) === clamped);
    });
    document.querySelectorAll('.d-step-pill').forEach(btn => {
      btn.classList.toggle('active', Number(btn.getAttribute('data-jump-step')) === clamped);
    });

    const hudIdx = document.getElementById('dissection-hud-index');
    const hudLbl = document.getElementById('dissection-hud-label');
    const stageLink = document.getElementById('dissection-stage-link');
    if (hudIdx) hudIdx.textContent = stage.index;
    if (hudLbl) hudLbl.textContent = t[`sc_tag_${clamped}`] || '';
    if (stageLink) {
      stageLink.setAttribute('data-app-link', stage.href);
      stageLink.setAttribute('href', withLang(stage.href));
    }
  }

  function initScrollDissection() {
    const grid = document.getElementById('dissection-grid');
    const steps = Array.from(document.querySelectorAll('.dissection-step'));
    const railFill = document.getElementById('dissection-rail-fill');
    if (!grid || steps.length === 0) return;

    // Clickable chapters & indicator pills for direct control
    steps.forEach((stepEl, i) => {
      stepEl.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        setDissectionStep(i);
      });
    });

    document.querySelectorAll('.d-step-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-jump-step')) || 0;
        setDissectionStep(idx);
        const targetStep = steps[idx];
        if (targetStep && window.innerWidth > 820) {
          targetStep.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
        }
      });
    });

    // rAF-throttled scroll progress (updates scaleY on rail + active plate)
    let ticking = false;
    function onScrollFrame() {
      ticking = false;
      const rect = grid.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const totalScrollable = Math.max(1, rect.height - vh * 0.45);
      const progressed = Math.max(0, Math.min(1, (vh * 0.35 - rect.top) / totalScrollable));

      if (railFill) {
        const scale = Math.max(0.08, Math.min(1, progressed));
        railFill.style.transform = `scaleY(${scale.toFixed(4)})`;
      }

      // Determine step closest to upper-middle reading focus line (38% viewport)
      const focusY = vh * 0.40;
      let closestIdx = activeScrollStep;
      let minDist = Infinity;
      for (let i = 0; i < steps.length; i++) {
        const sr = steps[i].getBoundingClientRect();
        const center = sr.top + sr.height * 0.45;
        const dist = Math.abs(center - focusY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = i;
        }
      }
      if (closestIdx !== activeScrollStep && rect.top < vh && rect.bottom > 0) {
        setDissectionStep(closestIdx);
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(onScrollFrame);
      }
    }, { passive: true });

    onScrollFrame();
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
    setDissectionStep(activeScrollStep);
  }

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  // Hero specimen stage tabs
  document.querySelectorAll('.bp-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      setPlate(Number(btn.getAttribute('data-plate-btn')) || 0);
    });
  });

  // Module category filter pills (instant, interruptible)
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const f = pill.getAttribute('data-filter');
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.toggle('active', p === pill));
      document.querySelectorAll('.module-plate').forEach(card => {
        const match = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('hidden-by-filter', !match);
      });
    });
  });

  // Device install tabs
  document.querySelectorAll('.dev-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const dev = tab.getAttribute('data-dev');
      document.querySelectorAll('.dev-tab').forEach(t => {
        const isAct = t === tab;
        t.classList.toggle('active', isAct);
        t.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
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
    { it: 'Studio Apparati · Cuore & Morfologia Interna', en: 'Organ Studio · Heart & Internal Morphology', la: 'Cor · Valvae · Musculi papillares', href: 'app/?mode=organs&organ=heart', badge: 'HEART' },
    { it: 'Studio Apparati · Polmoni & Albero Bronchiale (BI–BX)', en: 'Organ Studio · Lungs & Bronchial Tree (BI–BX)', la: 'Pulmones · Trachea · Bronchi', href: 'app/?mode=organs&organ=respiratory', badge: 'LUNGS' },
    { it: 'Studio Apparati · Digerente, Fegato I–VIII & Pancreas', en: 'Organ Studio · Digestive, Liver I–VIII & Pancreas', la: 'Systema digestorium · Hepar', href: 'app/?mode=organs&organ=digestive', badge: 'DIGEST' },
    { it: 'Studio Apparati · Urinario, Reni & Pelvi Renali', en: 'Organ Studio · Urinary, Kidneys & Renal Pelves', la: 'Systema urinarium · Renes', href: 'app/?mode=organs&organ=urinary', badge: 'URIN' },
    { it: 'Studio Apparati · Genitale & Pelvi', en: 'Organ Studio · Genital System & Pelvis', la: 'Systema genitale · Prostata', href: 'app/?mode=organs&organ=genital', badge: 'GENIT' },
    { it: 'Studio del Cranio (22 Ossa & 18 Suture)', en: 'Skull Studio (22 Bones & 18 Sutures)', la: 'Cranium · Suturae', href: 'app/?mode=skull', badge: 'SKULL' },
    { it: 'Fori della Base & Nervi Cranici I–XII', en: 'Skull Base Foramina & Cranial Nerves I–XII', la: 'Nervi craniales I–XII', href: 'app/?mode=skull&tab=foramina', badge: 'NEURO' },
    { it: 'Pterion, Bregma, Lambda, Asterion', en: 'Pterion, Bregma, Lambda, Asterion', la: 'Craniometric Points', href: 'app/?mode=skull&tab=points', badge: 'SKULL' },
    { it: 'Odontoiatria · Arcate FDI 11–47 & ATM', en: 'Dentistry · FDI Arches 11–47 & TMJ', la: 'Dentes · Articulatio temporomandibularis', href: 'app/?mode=dental', badge: 'DENTAL' }
  ];

  let searchIndex = null;
  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    const byName = new Map();
    const data = window.STRUCTURES_DATA || {};
    for (const key in data) {
      const item = data[key];
      if (!item || (!item.name_it && !item.name_en)) continue;
      const it = (item.name_it || key).replace(/\s*\((sinistro|destro|sx|dx)\)/gi, '').trim();
      const en = (item.name_en || key).replace(/\.[lr]$/i, '').replace(/_/g, ' ').trim();
      const la = (item.name_la || '').trim();
      const dedupeKey = it.toLowerCase();
      const entry = {
        key,
        it,
        en,
        la,
        sys: (item.system || '3D').toUpperCase().slice(0, 6)
      };
      const existing = byName.get(dedupeKey);
      if (!existing || (!existing.la && entry.la) || (entry.la.length > existing.la.length)) {
        byName.set(dedupeKey, entry);
      }
    }
    searchIndex = Array.from(byName.values());
    return searchIndex;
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
  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const term = chip.getAttribute('data-quick-search') || '';
      if (searchInput) {
        searchInput.value = term;
        searchInput.focus();
      }
      renderSearch(term);
    });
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
  initScrollDissection();
})();
