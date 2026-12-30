// ============================================================================
// KORP3D v7.0 — POP-CLINICAL INTERACTIVE 3D DASHBOARD ENGINE
// Real 3D 360° Turntables · Zero-Reload Studio Switcher · Live WebGL Mount
// ============================================================================

(function () {
  const LANG_KEY = 'korp3d_lang';
  const FRAMES = 12;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // --------------------------------------------------------------------------
  // 1. REAL 3D STUDIOS REGISTRY (ALL ASSETS ARE REAL TRANSPARENT GLB RENDERS!)
  // --------------------------------------------------------------------------
  const STUDIOS = {
    heart: {
      code: 'STUDIO 01',
      theme: 'heart',
      spinClosed: 'assets/renders/heart-spin.webp',
      spinOpen: 'assets/renders/heart-open-spin.webp',
      defaultOpen: true,
      url: 'app/?mode=organs&organ=heart',
      it: {
        tag: 'Cuore · Morfologia Interna',
        title: 'Cuore & Morfologia Interna',
        latin: 'Cor · Valvae et Cavitas cordis',
        kicker: 'APPARATO CARDIOVASCOLARE',
        stateOpenLabel: 'Apri Cavità',
        stateClosedLabel: 'Vista Esterna',
        summary: 'Rendi traslucide le pareti di atri e ventricoli per ispezionare valvola aortica, polmonare, mitrale, tricuspide, muscoli papillari e circolo coronarico.',
        specs: ['4 Camere', '4 Valvole', 'Muscoli Papillari', 'Coronarie'],
        parts: [
          { name: 'Valvola Aortica', color: '#F59E0B', desc: 'Valvola semilunare a 3 lembi (coronarico dx, sx e non-coronarico) con i seni di Valsalva da cui nascono le coronarie.', pin: [30, 30] },
          { name: 'Valvola Polmonare', color: '#06B6D4', desc: 'Posta all’emergenza del tronco polmonare: 3 lembi semilunari che impediscono il reflusso nel ventricolo destro.', pin: [70, 29] },
          { name: 'Mitrale & Tricuspide', color: '#8B5CF6', desc: 'Valvole atrioventricolari ancorate ai muscoli papillari tramite corde tendinee per prevenire il prolasso sistolico.', pin: [28, 59] },
          { name: 'Muscoli Papillari', color: '#EC4899', desc: 'Estroflessioni muscolari coniche dell’endocardio ventricolare che tendono le corde tendinee durante la sistole.', pin: [72, 64] },
          { name: 'Arterie Coronarie', color: '#EF4444', desc: 'Circolo nutritizio miocardico: arteria coronaria destra, sinistra, ramo circonflesso e seno coronarico.', pin: [35, 42] },
          { name: 'Vene Cave & Aorta', color: '#2563EB', desc: 'Grandi vasi della base cardiaca: aorta ascendente, tronco polmonare, vena cava superiore/inferiore e 4 vene polmonari.', pin: [34, 20] }
        ]
      },
      en: {
        tag: 'Heart · Internal Morphology',
        title: 'Heart & Internal Morphology',
        latin: 'Cor · Valvae et Cavitas cordis',
        kicker: 'CARDIOVASCULAR SYSTEM',
        stateOpenLabel: 'Open Cavity',
        stateClosedLabel: 'Exterior View',
        summary: 'Turn atrial and ventricular walls translucent to inspect the aortic, pulmonary, mitral and tricuspid valves, papillary muscles, and coronary vessels in 3D.',
        specs: ['4 Chambers', '4 Valves', 'Papillary Muscles', 'Coronaries'],
        parts: [
          { name: 'Aortic Valve', color: '#F59E0B', desc: 'Three semilunar cusps (right, left, and non-coronary) forming the sinuses of Valsalva supplying the coronaries.', pin: [30, 30] },
          { name: 'Pulmonary Valve', color: '#06B6D4', desc: 'Located at the right ventricular outflow tract preventing diastolic regurgitation from the pulmonary trunk.', pin: [70, 29] },
          { name: 'Mitral & Tricuspid', color: '#8B5CF6', desc: 'Atrioventricular valves anchored to papillary muscles via chordae tendineae to stop systolic leaflet prolapse.', pin: [28, 59] },
          { name: 'Papillary Muscles', color: '#EC4899', desc: 'Conical muscular projections from ventricular walls tensioning the chordae tendineae during systole.', pin: [72, 64] },
          { name: 'Coronary Arteries', color: '#EF4444', desc: 'Myocardial arterial supply including right & left coronary arteries, circumflex branch, and coronary sinus.', pin: [35, 42] },
          { name: 'Great Vessels', color: '#2563EB', desc: 'Ascending aorta, pulmonary trunk, superior/inferior venae cavae, and all four pulmonary veins.', pin: [34, 20] }
        ]
      }
    },

    respiratory: {
      code: 'STUDIO 02',
      theme: 'respiratory',
      spinClosed: 'assets/renders/respiratory-spin.webp',
      spinOpen: 'assets/renders/respiratory-open-spin.webp',
      defaultOpen: true,
      url: 'app/?mode=organs&organ=respiratory',
      it: {
        tag: 'Polmoni · Albero Bronchiale',
        title: 'Polmoni & Albero Bronchiale',
        latin: 'Systema respiratorium · Arbor bronchialis',
        kicker: 'APPARATO RESPIRATORIO',
        stateOpenLabel: 'Lobi Traslucidi',
        stateClosedLabel: 'Parenchima Pieno',
        summary: 'Esplora trachea, bronchi principali, lobari e tutti i bronchi segmentali BI–BX immersi nei 5 lobi polmonari e nei sacchi pleurici.',
        specs: ['Trachea', '5 Lobi', 'Bronchi BI–BX', 'Pleura'],
        parts: [
          { name: 'Trachea & Carena', color: '#0EA5E9', desc: 'Condotto di 10–12 cm con 16–20 anelli cartilaginei a C che si biforca a T4–T5 nei bronchi principali.', pin: [50, 26] },
          { name: 'Bronchi Principali', color: '#F59E0B', desc: 'Il bronco destro è più corto, largo e verticale; il sinistro passa più orizzontalmente sotto l’arco aortico.', pin: [52, 47] },
          { name: 'Bronchi Lobari', color: '#8B5CF6', desc: 'Tre bronchi lobari a destra (tramite bronco intermedio) e due a sinistra per i lobi superiore e inferiore.', pin: [38, 56] },
          { name: 'Segmentali BI–BX', color: '#10B981', desc: 'Dieci bronchi segmentali terziari che ventilano i segmenti broncopolmonari autonomi, unità chirurgiche fondamentali.', pin: [68, 64] },
          { name: 'Lobi Polmonari', color: '#F472B6', desc: 'Tre lobi nel polmone destro (scissure obliqua e orizzontale) e due nel sinistro con lingula e incisura cardiaca.', pin: [30, 68] }
        ]
      },
      en: {
        tag: 'Lungs · Bronchial Tree',
        title: 'Lungs & Bronchial Tree',
        latin: 'Systema respiratorium · Arbor bronchialis',
        kicker: 'RESPIRATORY SYSTEM',
        stateOpenLabel: 'Ghost Lobes',
        stateClosedLabel: 'Full Parenchyma',
        summary: 'Inspect the trachea, main, lobar, and all BI–BX segmental bronchi branching inside all 5 pulmonary lobes and pleural sacs.',
        specs: ['Trachea', '5 Lobes', 'BI–BX Bronchi', 'Pleura'],
        parts: [
          { name: 'Trachea & Carina', color: '#0EA5E9', desc: '10–12 cm fibrocartilaginous airway (16–20 C-rings) bifurcating at T4–T5 into right and left main bronchi.', pin: [50, 26] },
          { name: 'Main Bronchi', color: '#F59E0B', desc: 'Right main bronchus is wider, shorter, and more vertical; left passes horizontally beneath the aortic arch.', pin: [52, 47] },
          { name: 'Lobar Bronchi', color: '#8B5CF6', desc: 'Three lobar bronchi on the right (via intermediate bronchus) and two on the left.', pin: [38, 56] },
          { name: 'Segmental BI–BX', color: '#10B981', desc: 'Tertiary segmental bronchi supplying surgically independent bronchopulmonary segments.', pin: [68, 64] },
          { name: 'Pulmonary Lobes', color: '#F472B6', desc: 'Three right lobes and two left lobes featuring the cardiac notch and lingula.', pin: [30, 68] }
        ]
      }
    },

    skull: {
      code: 'STUDIO 03',
      theme: 'skull',
      spinClosed: 'assets/renders/skull-spin.webp',
      spinOpen: 'assets/renders/skull-open-spin.webp',
      defaultOpen: true,
      url: 'app/?mode=skull',
      it: {
        tag: 'Osteologia Cranica · 22 Ossa',
        title: 'Studio del Cranio & Suture',
        latin: 'Cranium · Neurocranium et Viscerocranium',
        kicker: 'OSTEOLOGIA & NEUROCRANIO',
        stateOpenLabel: 'Esploso 22 Ossa',
        stateClosedLabel: 'Cranio Assemblato',
        summary: 'Esplodi tutte le 22 ossa craniche color-coded, apri la calotta per studiare le fosse endocraniche, 18 suture 3D, fori della base e Nervi Cranici I–XII.',
        specs: ['22 Ossa', '18 Suture 3D', 'Fori Base', 'Nervi I–XII'],
        parts: [
          { name: 'Osso Frontale', color: '#F59E0B', desc: 'Forma la fronte, il tetto orbitario, la glabella, i seni frontali e gran parte della fossa cranica anteriore.', pin: [54, 24] },
          { name: 'Ossa Parietali', color: '#38BDF8', desc: 'Volta e pareti laterali del neurocranio articolate tra loro lungo la sutura sagittale.', pin: [31, 22] },
          { name: 'Osso Sfenoide', color: '#F97316', desc: 'Chiave di volta centrale della base cranica con sella turcica, piccole/grandi ali e fori rotondo, ovale e spinoso.', pin: [45, 48] },
          { name: 'Osso Temporale', color: '#10B981', desc: 'Rocca petrosa, meato acustico, processo mastoideo e fossa mandibolare per l’articolazione ATM.', pin: [26, 52] },
          { name: 'Mascellare & Mandibola', color: '#EC4899', desc: 'Massiccio facciale con seni mascellari, arcate alveolari e condilo mandibolare mobile.', pin: [62, 74] }
        ]
      },
      en: {
        tag: 'Cranial Osteology · 22 Bones',
        title: 'Skull Studio & Sutures',
        latin: 'Cranium · Neurocranium et Viscerocranium',
        kicker: 'OSTEOLOGY & NEUROCRANIUM',
        stateOpenLabel: 'Exploded 22 Bones',
        stateClosedLabel: 'Assembled Skull',
        summary: 'Explode all 22 color-coded cranial bones, lift the calvaria to explore the cranial fossae, 18 3D sutures, skull base foramina, and Cranial Nerves I–XII.',
        specs: ['22 Bones', '18 3D Sutures', 'Base Foramina', 'CN I–XII'],
        parts: [
          { name: 'Frontal Bone', color: '#F59E0B', desc: 'Forms the forehead, orbital roof, glabella, frontal sinuses, and anterior cranial fossa.', pin: [54, 24] },
          { name: 'Parietal Bones', color: '#38BDF8', desc: 'Paired vault bones articulating along the midline sagittal suture.', pin: [31, 22] },
          { name: 'Sphenoid Bone', color: '#F97316', desc: 'Central keystone of the skull base housing the sella turcica and foramina rotundum, ovale, and spinosum.', pin: [45, 48] },
          { name: 'Temporal Bone', color: '#10B981', desc: 'Petrous pyramid, acoustic meatus, mastoid process, and mandibular fossa for the TMJ.', pin: [26, 52] },
          { name: 'Maxilla & Mandible', color: '#EC4899', desc: 'Facial skeleton housing maxillary sinuses, alveolar arches, and the mobile mandibular condyle.', pin: [62, 74] }
        ]
      }
    },

    dental: {
      code: 'STUDIO 04',
      theme: 'dental',
      spinClosed: 'assets/renders/dental-spin.webp',
      spinOpen: 'assets/renders/dental-open-spin.webp',
      defaultOpen: true,
      url: 'app/?mode=dental',
      it: {
        tag: 'Odontoiatria · FDI 11–47 & ATM',
        title: 'Odontoiatria, Arcate FDI & ATM',
        latin: 'Arcus dentalis superior/inferior · ATM',
        kicker: 'ODONTOIATRIA & TRIGEMINO',
        stateOpenLabel: 'Quadranti & Apertura',
        stateClosedLabel: 'Occlusione Naturale',
        summary: 'Odontogramma 3D interattivo da 11 a 47 con anatomia radicolare, apertura mandibolare dinamica, disco ATM e innervazione Trigemino V2/V3.',
        specs: ['FDI 11–47', '4 Quadranti', 'Disco ATM', 'Trigemino V2/V3'],
        parts: [
          { name: 'Quadrante 1 (11–17)', color: '#38BDF8', desc: 'Arcata superiore destra innervata dai nervi alveolari superiori (V2) in stretto rapporto con il seno mascellare.', pin: [39, 44] },
          { name: 'Quadrante 2 (21–27)', color: '#8B5CF6', desc: 'Arcata superiore sinistra con incisivi, pilastro canino e molari triradicolati superiori.', pin: [67, 45] },
          { name: 'Quadrante 3 (31–37)', color: '#10B981', desc: 'Arcata inferiore sinistra innervata dal nervo alveolare inferiore (V3) lungo il canale mandibolare.', pin: [64, 70] },
          { name: 'Quadrante 4 (41–47)', color: '#F43F5E', desc: 'Arcata inferiore destra con premolari in rapporto al foro mentale e molari biradicolati.', pin: [36, 70] },
          { name: 'ATM & Mandibola', color: '#F59E0B', desc: 'Condilo mandibolare, disco fibrocartilagineo biconcavo e legamenti temporo/sfenomandibolari.', pin: [24, 34] }
        ]
      },
      en: {
        tag: 'Dentistry · FDI 11–47 & TMJ',
        title: 'Dentistry, FDI Arches & TMJ',
        latin: 'Arcus dentalis superior/inferior · TMJ',
        kicker: 'DENTISTRY & TRIGEMINAL',
        stateOpenLabel: 'Quadrants & Open Jaw',
        stateClosedLabel: 'Natural Occlusion',
        summary: 'Interactive FDI 11–47 3D odontogram with root morphology, dynamic jaw opening, TMJ articular disc, and Trigeminal V2/V3 innervation.',
        specs: ['FDI 11–47', '4 Quadrants', 'TMJ Disc', 'Trigeminal V2/V3'],
        parts: [
          { name: 'Quadrant 1 (11–17)', color: '#38BDF8', desc: 'Upper right arch supplied by superior alveolar nerves (V2) close to the maxillary sinus floor.', pin: [39, 44] },
          { name: 'Quadrant 2 (21–27)', color: '#8B5CF6', desc: 'Upper left arch featuring incisors, canine pillar, and three-rooted maxillary molars.', pin: [67, 45] },
          { name: 'Quadrant 3 (31–37)', color: '#10B981', desc: 'Lower left arch supplied by the inferior alveolar nerve (V3) coursing inside the mandibular canal.', pin: [64, 70] },
          { name: 'Quadrant 4 (41–47)', color: '#F43F5E', desc: 'Lower right arch with premolars adjacent to the mental foramen and two-rooted molars.', pin: [36, 70] },
          { name: 'TMJ & Mandible', color: '#F59E0B', desc: 'Mandibular condyle, biconcave fibrocartilage disc, and temporomandibular ligaments.', pin: [24, 34] }
        ]
      }
    },

    digestive: {
      code: 'STUDIO 05',
      theme: 'digestive',
      spinClosed: 'assets/renders/digestive-spin.webp',
      spinOpen: 'assets/renders/digestive-open-spin.webp',
      defaultOpen: false,
      url: 'app/?mode=organs&organ=digestive',
      it: {
        tag: 'Digerente · Fegato & Visceri',
        title: 'Apparato Digerente & Ghiandole',
        latin: 'Systema digestorium',
        kicker: 'APPARATO DIGERENTE',
        stateOpenLabel: 'Segmenti & Dotti',
        stateClosedLabel: 'Vista Esterna',
        summary: 'Esofago, stomaco con mucosa interna, fegato negli 8 segmenti funzionali di Couinaud (I–VIII), cistifellea, vie biliari, pancreas con dotti e cornice colica.',
        specs: ['8 Segm. Fegato', 'Mucosa Gastrica', 'Vie Biliari', 'Pancreas'],
        parts: [
          { name: 'Fegato (I–VIII)', color: '#B45309', desc: 'Suddiviso negli 8 segmenti chirurgici di Couinaud visibili attivando "Segmenti & Dotti".', pin: [42, 48] },
          { name: 'Stomaco & Mucosa', color: '#EF4444', desc: 'Fondo, corpo e antro pilorico con pliche mucose interne ispezionabili in trasparenza.', pin: [60, 52] },
          { name: 'Cistifellea & Coledoco', color: '#10B981', desc: 'Serbatoio biliare e dotto coledoco che sbocca nella papilla duodenale maggiore (di Vater).', pin: [46, 58] },
          { name: 'Pancreas & Wirsung', color: '#F59E0B', desc: 'Ghiandola retroperitoneale con dotto pancreatico principale (Wirsung) e accessorio (Santorini).', pin: [56, 62] },
          { name: 'Colon & Esofago', color: '#8B5CF6', desc: 'Dall’esofago mediastinico fino a duodeno, digiuno, colon ascendente, trasverso, discendente e sigma.', pin: [48, 76] }
        ]
      },
      en: {
        tag: 'Digestive · Liver & Viscera',
        title: 'Digestive System & Glands',
        latin: 'Systema digestorium',
        kicker: 'DIGESTIVE SYSTEM',
        stateOpenLabel: 'Segments & Ducts',
        stateClosedLabel: 'Exterior View',
        summary: 'Esophagus, stomach with internal mucosa, liver split into all 8 Couinaud segments (I–VIII), gallbladder, bile & pancreatic ducts, and colon.',
        specs: ['8 Liver Segm.', 'Gastric Mucosa', 'Biliary Tract', 'Pancreas'],
        parts: [
          { name: 'Liver (I–VIII)', color: '#B45309', desc: 'Divided into 8 surgically independent Couinaud functional segments revealed in cutaway mode.', pin: [42, 48] },
          { name: 'Stomach & Mucosa', color: '#EF4444', desc: 'Fundus, body, and pyloric antrum with internal gastric rugae exposed in cutaway view.', pin: [60, 52] },
          { name: 'Gallbladder & Duct', color: '#10B981', desc: 'Bile reservoir draining via the common bile duct into the major duodenal papilla.', pin: [46, 58] },
          { name: 'Pancreas & Ducts', color: '#F59E0B', desc: 'Retroperitoneal gland housing the main (Wirsung) and accessory (Santorini) ducts.', pin: [56, 62] },
          { name: 'Colon & Esophagus', color: '#8B5CF6', desc: 'Complete alimentary tract from thoracic esophagus to duodenum, jejunum, and colonic frame.', pin: [48, 76] }
        ]
      }
    },

    urinary: {
      code: 'STUDIO 06',
      theme: 'urinary',
      spinClosed: 'assets/renders/urinary-spin.webp',
      spinOpen: 'assets/renders/urinary-open-spin.webp',
      defaultOpen: true,
      url: 'app/?mode=organs&organ=urinary',
      it: {
        tag: 'Urinario · Reni & Pelvi Interne',
        title: 'Apparato Urinario & Reni',
        latin: 'Systema urinarium',
        kicker: 'APPARATO URINARIO',
        stateOpenLabel: 'Pelvi Interne',
        stateClosedLabel: 'Parenchima Pieno',
        summary: 'Reni destro e sinistro con parenchima apribile per osservare le pelvi renali e i calici interni, ghiandole surrenali, ureteri, vescica e uretra.',
        specs: ['Reni Dx/Sx', 'Pelvi Renali', 'Surreni', 'Ureteri & Vescica'],
        parts: [
          { name: 'Reni & Parenchima', color: '#DC2626', desc: 'Organi retroperitoneali (T12–L3) con il rene destro lievemente più basso sotto il lobo epatico.', pin: [35, 25] },
          { name: 'Pelvi Renali & Calici', color: '#F59E0B', desc: 'Sistema collettore interno del seno renale formato dai calici maggiori che converge nell’uretere.', pin: [63, 24] },
          { name: 'Ghiandole Surrenali', color: '#EAB308', desc: 'Ghiandole endocrine appoggiate al polo supero-mediale dei due reni.', pin: [58, 12] },
          { name: 'Ureteri (Dx & Sx)', color: '#10B981', desc: 'Condotti retroperitoneali di 25–30 cm con i 3 classici restringimenti fisiologici.', pin: [40, 48] },
          { name: 'Vescica & Uretra', color: '#3B82F6', desc: 'Serbatoio muscolare retropubico con muscolo detrusore, trigono vescicale e canale uretrale.', pin: [50, 74] }
        ]
      },
      en: {
        tag: 'Urinary · Kidneys & Pelves',
        title: 'Urinary System & Kidneys',
        latin: 'Systema urinarium',
        kicker: 'URINARY SYSTEM',
        stateOpenLabel: 'Internal Pelves',
        stateClosedLabel: 'Full Parenchyma',
        summary: 'Right and left kidneys with parenchyma cutaway revealing internal renal pelves and calyces, adrenal glands, ureters, bladder, and urethra.',
        specs: ['R/L Kidneys', 'Renal Pelves', 'Adrenals', 'Ureters & Bladder'],
        parts: [
          { name: 'Kidneys', color: '#DC2626', desc: 'Retroperitoneal bean-shaped organs (T12–L3), with the right kidney sitting slightly lower under the liver.', pin: [35, 25] },
          { name: 'Renal Pelves', color: '#F59E0B', desc: 'Internal collecting funnel formed by major calyces tapering smoothly into each ureter.', pin: [63, 24] },
          { name: 'Adrenal Glands', color: '#EAB308', desc: 'Endocrine glands capping the superomedial poles of both kidneys.', pin: [58, 12] },
          { name: 'Ureters', color: '#10B981', desc: '25–30 cm muscular retroperitoneal conduits with three physiological constrictions.', pin: [40, 48] },
          { name: 'Bladder & Urethra', color: '#3B82F6', desc: 'Subperitoneal muscular reservoir containing the detrusor muscle, trigone, and urethra.', pin: [50, 74] }
        ]
      }
    },

    genital: {
      code: 'STUDIO 07',
      theme: 'genital',
      spinClosed: 'assets/renders/genital-spin.webp',
      spinOpen: 'assets/renders/genital-open-spin.webp',
      defaultOpen: false,
      url: 'app/?mode=organs&organ=genital',
      it: {
        tag: 'Genitale · Pelvi & Dotti 3D',
        title: 'Apparato Genitale & Pelvi',
        latin: 'Systema genitale',
        kicker: 'APPARATO GENITALE',
        stateOpenLabel: 'Esploso & Dotti',
        stateClosedLabel: 'Vista Assemblata',
        summary: 'Testicoli, epididimi, dotti deferenti, vescicole seminali, dotti eiaculatori, prostata, corpi cavernosi, corpo spongioso e uretra in 3D.',
        specs: ['Prostata', 'Vescicole Sem.', 'Dotti Deferenti', 'Esploso 3D'],
        parts: [
          { name: 'Testicoli & Epididimi', color: '#EC4899', desc: 'Gonadi pari e condotti epididimari per spermatogenesi e maturazione.', pin: [46, 86] },
          { name: 'Dotti Deferenti', color: '#10B981', desc: 'Risalgono nel canale inguinale fino alla faccia posteriore della vescica formando l’ampolla.', pin: [35, 22] },
          { name: 'Vescicole Seminali', color: '#F59E0B', desc: 'Ghiandole pari che producono il liquido seminale confluendo nei dotti eiaculatori.', pin: [38, 36] },
          { name: 'Prostata', color: '#3B82F6', desc: 'Ghiandola fibromuscolare sotto il collo vescicale attraversata dall’uretra prostatica.', pin: [40, 44] },
          { name: 'Corpi Erettili & Uretra', color: '#8B5CF6', desc: 'Corpi cavernosi, corpo spongioso e glande percorsi ventralmente dall’uretra.', pin: [62, 62] }
        ]
      },
      en: {
        tag: 'Genital · Pelvis & Ducts 3D',
        title: 'Genital System & Pelvis',
        latin: 'Systema genitale',
        kicker: 'GENITAL SYSTEM',
        stateOpenLabel: 'Exploded & Ducts',
        stateClosedLabel: 'Assembled View',
        summary: 'Testes, epididymides, ductus deferens, seminal glands, ejaculatory ducts, prostate, erectile corpora, and urethra with 3D explode.',
        specs: ['Prostate', 'Seminal Glands', 'Ductus Deferens', '3D Explode'],
        parts: [
          { name: 'Testes & Epididymis', color: '#EC4899', desc: 'Paired gonads and coiled epididymal ducts for spermatogenesis and sperm maturation.', pin: [46, 86] },
          { name: 'Ductus Deferens', color: '#10B981', desc: 'Ascends through the inguinal canal to the posterior bladder wall.', pin: [35, 22] },
          { name: 'Seminal Glands', color: '#F59E0B', desc: 'Paired glands secreting seminal fluid joining the ejaculatory ducts.', pin: [38, 36] },
          { name: 'Prostate Gland', color: '#3B82F6', desc: 'Fibromuscular gland below the bladder neck traversed by the prostatic urethra.', pin: [40, 44] },
          { name: 'Corpora & Urethra', color: '#8B5CF6', desc: 'Corpora cavernosa, corpus spongiosum, and glans traversed by the spongy urethra.', pin: [62, 62] }
        ]
      }
    },

    body: {
      code: 'STUDIO 08',
      theme: 'body',
      spinClosed: 'assets/renders/body-spin.webp',
      spinOpen: 'assets/renders/body-open-spin.webp',
      defaultOpen: false,
      url: 'app/',
      it: {
        tag: 'Corpo Intero · 8 Apparati',
        title: 'Anatomia Sistematica Completa',
        latin: 'Corpus humanum · 8 Systemata',
        kicker: 'SISTEMATICA & DISSEZIONE',
        stateOpenLabel: 'Solo Scheletro',
        stateClosedLabel: 'Scheletro + Visceri',
        summary: 'Esplora tutti gli 8 apparati con dissezione a 6 strati, ossa avorio satinato PBR, 1.200+ reperi BVH, bisturi, raggi X, piani di sezione e origini/inserzioni 3D.',
        specs: ['8 Apparati', '6 Strati', '1.200+ Reperi', 'Bisturi & Raggi X'],
        parts: [
          { name: 'Scheletro PBR', color: '#D97706', desc: '206 ossa con shading avorio satinato opaco e 1.200+ reperi ossei agganciati tramite BVH.', pin: [50, 14] },
          { name: 'Gabbia Toracica & Cuore', color: '#EF4444', desc: 'Coste, cartilagini costali, sterno, cuore e polmoni stratificati in 3D.', pin: [50, 34] },
          { name: 'Visceri Addominali', color: '#10B981', desc: 'Fegato, stomaco, intestino, reni e grandi vasi addominali isolabili singolarmente.', pin: [50, 48] },
          { name: 'Arto Superiore & Inferiore', color: '#3B82F6', desc: 'Omero, radio, ulna, femore, tibia e mappe 3D di origini e inserzioni muscolari.', pin: [37, 68] }
        ]
      },
      en: {
        tag: 'Full Body · 8 Systems',
        title: 'Complete Systematic Anatomy',
        latin: 'Corpus humanum · 8 Systemata',
        kicker: 'SYSTEMATIC & DISSECTION',
        stateOpenLabel: 'Skeleton Only',
        stateClosedLabel: 'Skeleton + Viscera',
        summary: 'Explore all 8 body systems with 6-layer dissection, sculpted satin bone PBR, 1,200+ BVH landmarks, scalpel, X-Ray, clipping planes, and 3D muscle attachments.',
        specs: ['8 Systems', '6 Layers', '1,200+ Landmarks', 'Scalpel & X-Ray'],
        parts: [
          { name: 'Sculpted Skeleton', color: '#D97706', desc: '206 bones with warm satin ivory PBR shading and 1,200+ BVH-anchored osseous landmarks.', pin: [50, 14] },
          { name: 'Thorax & Heart', color: '#EF4444', desc: 'Rib cage, costal cartilages, sternum, heart, and lungs layered in real 3D.', pin: [50, 34] },
          { name: 'Abdominal Viscera', color: '#10B981', desc: 'Liver, stomach, intestines, kidneys, and great vessels individually isolatable.', pin: [50, 48] },
          { name: 'Upper & Lower Limbs', color: '#3B82F6', desc: 'Humerus, radius, ulna, femur, tibia, and 3D muscle origins/insertions mapping.', pin: [37, 68] }
        ]
      }
    }
  };

  // --------------------------------------------------------------------------
  // 2. STATIC I18N DICTIONARY
  // --------------------------------------------------------------------------
  const UI_DICT = {
    it: {
      page_title: 'KORP3D — Dashboard Anatomia Umana 3D Interattiva | Free 3D Anatomy Atlas',
      skip_to_content: 'Vai alla dashboard 3D',
      rail_studios: 'STUDI 3D REALI',
      rail_tools: 'STRUMENTI',
      rail_all_cards: 'Tutti gli 8 Studi',
      rail_pwa: 'App & Offline',
      rail_kofi: 'Offri un caffè',
      nav_heart: 'Cuore & Valvole',
      nav_resp: 'Polmoni & Bronchi',
      nav_skull: 'Studio Cranio',
      nav_dental: 'Odontoiatria FDI',
      nav_dig: 'App. Digerente',
      nav_urin: 'App. Urinario',
      nav_gen: 'App. Genitale',
      nav_body: 'Corpo Intero',
      search_placeholder: 'Cerca organo, osso, valvola, bronco, nervo o dente (es. Cuore, Cranio, Bronchi, Omero)...',
      nav_launch: 'Apri Atlante 3D',
      dash_kicker: 'REAL 3D ANATOMY OS · TA2 · 100% GRATUITO',
      dash_title: 'Anatomia 3D <span class="title-pop-highlight">senza barriere.</span>',
      kpi_ta2: 'Strutture TA2',
      kpi_bvh: 'Reperi BVH',
      kpi_studios: 'Studi 3D',
      btn_webgl_live: 'WebGL Live',
      btn_webgl_exit: 'Torna alla vista rapida',
      drag_360: 'Trascina per ruotare 360°',
      btn_open_studio: 'Apri Studio 3D',
      badge_free: 'GRATIS',
      card_parts_kicker: 'COMPONENTI ISPEZIONABILI',
      card_regions_kicker: 'ISOLA UN DISTRETTO IN 3D',
      card_all_body: 'Corpo ↗',
      r_head_short: 'Testa & Collo',
      r_thorax_short: 'Torace',
      r_abdomen_short: 'Addome & Pelvi',
      r_upper_short: 'Arto Sup.',
      r_lower_short: 'Arto Inf.',
      deck_title: 'Esplora tutti gli 8 Studi 3D',
      deck_sub: 'Clicca una scheda per caricare subito il modello 360° qui sopra senza ricaricare la pagina, oppure aprilo a schermo intero.',
      flt_all: 'Tutti (8)',
      flt_organs: 'Apparati',
      flt_neuro: 'Cranio & Odonto',
      m_heart_t: 'Cuore & Valvole',
      m_heart_s: '4 camere · Valvole · Papillari',
      m_resp_t: 'Polmoni & Bronchi',
      m_resp_s: 'Trachea · Albero BI–BX',
      m_skull_t: 'Studio del Cranio',
      m_skull_s: '22 ossa · 18 suture · CN I–XII',
      m_dental_t: 'Odontoiatria FDI',
      m_dental_s: 'Denti 11–47 · ATM · V2/V3',
      m_dig_t: 'Apparato Digerente',
      m_dig_s: 'Fegato 8 segm. · Stomaco · Colon',
      m_urin_t: 'Apparato Urinario',
      m_urin_s: 'Reni · Pelvi interne · Vescica',
      m_gen_t: 'Apparato Genitale',
      m_gen_s: 'Prostata · Dotti · Esploso 3D',
      m_body_t: 'Corpo Intero 3D',
      m_body_s: '8 apparati · 6 strati · Bisturi',
      w_engine_k: 'MOTORE WEBGL 3D',
      w_engine_t: 'Precisione universitaria, zero rigidità',
      f_1: 'Ossa PBR avorio satinato + 1.200 reperi BVH',
      f_2: 'Dissezione a 6 strati, Bisturi, Raggi X & Sezioni',
      f_3: 'Origini e Inserzioni muscolari 3D sullo scheletro',
      f_4: 'Wikipedia live bilingue IT/EN + Nomenclatura TA2',
      f_5: 'Overlay Arterie, Vene, Nervi e Scheletro negli studi',
      w_engine_cta: 'Apri Motore 3D Completo',
      w_pwa_k: 'APP & OFFLINE',
      pwa_title: 'Installa su iPad, iPhone, Android o PC',
      pwa_ios_steps: '<li>Apri <strong>KORP3D</strong> in Safari su iPad o iPhone.</li><li>Tocca <strong>Condividi</strong> nella barra del browser.</li><li>Scegli <strong>Aggiungi alla schermata Home</strong>.</li>',
      pwa_android_steps: '<li>Apri <strong>KORP3D</strong> in Chrome su Android.</li><li>Tocca il menu <strong>⋮</strong> e scegli <strong>Installa app</strong>.</li><li>Usa l’atlante a tutto schermo anche offline.</li>',
      pwa_desktop_steps: '<li>Apri <strong>KORP3D</strong> su Chrome, Edge o Safari.</li><li>Clicca <strong>Installa App</strong> nella barra degli indirizzi.</li><li>Scarica i modelli 3D per studiare senza rete.</li>',
      pwa_btn_install: 'Installa App',
      pwa_btn_open: 'Apri Web App 3D ↗',
      w_kofi_k: 'PROGETTO INDIPENDENTE',
      kofi_title: 'Gratis per sempre. Offri un caffè.',
      kofi_desc: 'Gli atlanti 3D commerciali costano oltre 40€ l’anno. KORP3D resta libero e senza pubblicità per tutti gli studenti.',
      kofi_cta: 'Sostieni su Ko-fi ↗',
      footer_legal: 'Modelli 3D reali da <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP) e <strong>University of Dundee CAHID</strong> (CC BY 4.0). Definizioni live <strong>Wikipedia</strong> &amp; <strong>TA2</strong>.',
      parts_suffix: 'parti'
    },
    en: {
      page_title: 'KORP3D — Interactive 3D Human Anatomy Dashboard | Free 3D Anatomy Atlas',
      skip_to_content: 'Skip to 3D dashboard',
      rail_studios: 'REAL 3D STUDIOS',
      rail_tools: 'TOOLS',
      rail_all_cards: 'All 8 Studios',
      rail_pwa: 'App & Offline',
      rail_kofi: 'Buy a coffee',
      nav_heart: 'Heart & Valves',
      nav_resp: 'Lungs & Bronchi',
      nav_skull: 'Skull Studio',
      nav_dental: 'Dental FDI',
      nav_dig: 'Digestive Sys.',
      nav_urin: 'Urinary Sys.',
      nav_gen: 'Genital Sys.',
      nav_body: 'Full Body',
      search_placeholder: 'Search organ, bone, valve, bronchus, nerve, or tooth (e.g. Heart, Skull, Bronchi, Humerus)...',
      nav_launch: 'Launch 3D Atlas',
      dash_kicker: 'REAL 3D ANATOMY OS · TA2 · 100% FREE',
      dash_title: '3D Anatomy <span class="title-pop-highlight">reimagined.</span>',
      kpi_ta2: 'TA2 Structures',
      kpi_bvh: 'BVH Landmarks',
      kpi_studios: '3D Studios',
      btn_webgl_live: 'WebGL Live',
      btn_webgl_exit: 'Back to quick 360°',
      drag_360: 'Drag to spin 360°',
      btn_open_studio: 'Open 3D Studio',
      badge_free: 'FREE',
      card_parts_kicker: 'INSPECTABLE STRUCTURES',
      card_regions_kicker: 'ISOLATE A REGION IN 3D',
      card_all_body: 'Full Body ↗',
      r_head_short: 'Head & Neck',
      r_thorax_short: 'Thorax',
      r_abdomen_short: 'Abdomen & Pelvis',
      r_upper_short: 'Upper Limb',
      r_lower_short: 'Lower Limb',
      deck_title: 'Explore all 8 Real 3D Studios',
      deck_sub: 'Click any card to swap the live 360° 3D model above with zero page reload, or open full-screen WebGL.',
      flt_all: 'All (8)',
      flt_organs: 'Organ Systems',
      flt_neuro: 'Skull & Dental',
      m_heart_t: 'Heart & Valves',
      m_heart_s: '4 chambers · Valves · Papillary',
      m_resp_t: 'Lungs & Bronchi',
      m_resp_s: 'Trachea · BI–BX Tree',
      m_skull_t: 'Skull Studio',
      m_skull_s: '22 bones · 18 sutures · CN I–XII',
      m_dental_t: 'Dental FDI',
      m_dental_s: 'Teeth 11–47 · TMJ · V2/V3',
      m_dig_t: 'Digestive System',
      m_dig_s: '8 Liver segm. · Stomach · Colon',
      m_urin_t: 'Urinary System',
      m_urin_s: 'Kidneys · Internal pelves · Bladder',
      m_gen_t: 'Genital System',
      m_gen_s: 'Prostate · Ducts · 3D Explode',
      m_body_t: 'Full Body 3D',
      m_body_s: '8 systems · 6 layers · Scalpel',
      w_engine_k: 'WEBGL 3D ENGINE',
      w_engine_t: 'University precision, modern energy',
      f_1: 'Sculpted satin-ivory bone PBR + 1,200 BVH landmarks',
      f_2: '6-layer dissection, Scalpel, X-Ray & Section planes',
      f_3: '3D muscle origins & insertions mapped onto bones',
      f_4: 'Live bilingual Wikipedia IT/EN + TA2 nomenclature',
      f_5: 'Artery, Vein, Nerve & Skeleton overlays in studios',
      w_engine_cta: 'Launch Full 3D Engine',
      w_pwa_k: 'APP & OFFLINE',
      pwa_title: 'Install on iPad, iPhone, Android or PC',
      pwa_ios_steps: '<li>Open <strong>KORP3D</strong> in Safari on iPad or iPhone.</li><li>Tap <strong>Share</strong> in the browser toolbar.</li><li>Select <strong>Add to Home Screen</strong>.</li>',
      pwa_android_steps: '<li>Open <strong>KORP3D</strong> in Chrome on Android.</li><li>Tap the <strong>⋮</strong> menu and choose <strong>Install app</strong>.</li><li>Launch full-screen with offline 3D cache.</li>',
      pwa_desktop_steps: '<li>Open <strong>KORP3D</strong> in Chrome, Edge, or Safari.</li><li>Click <strong>Install App</strong> in the address bar.</li><li>Cache 3D models for offline study anytime.</li>',
      pwa_btn_install: 'Install App',
      pwa_btn_open: 'Open 3D Web App ↗',
      w_kofi_k: 'INDEPENDENT PROJECT',
      kofi_title: 'Free forever. Buy a coffee.',
      kofi_desc: 'Commercial 3D anatomy atlases cost €40+/year. KORP3D stays free and ad-free for students everywhere.',
      kofi_cta: 'Support on Ko-fi ↗',
      footer_legal: 'Real 3D models from <strong>Z-Anatomy</strong> (CC BY-SA 4.0), <strong>BodyParts3D / DBCLS</strong> (CC BY-SA 2.1 JP) &amp; <strong>University of Dundee CAHID</strong> (CC BY 4.0). Live <strong>Wikipedia</strong> &amp; <strong>TA2</strong>.',
      parts_suffix: 'parts'
    }
  };

  // Search index (instant jump to dashboard studio OR deep-link straight into 3D!)
  const SEARCH_INDEX = [
    { it: 'Cuore & Valvole Cardiache', en: 'Heart & Cardiac Valves', cat: 'Studio', studio: 'heart', href: 'app/?mode=organs&organ=heart' },
    { it: 'Valvola Aortica & Mitrale', en: 'Aortic & Mitral Valve', cat: 'Cuore', studio: 'heart', href: 'app/?mode=organs&organ=heart' },
    { it: 'Polmoni & Albero Bronchiale (BI–BX)', en: 'Lungs & Bronchial Tree (BI–BX)', cat: 'Studio', studio: 'respiratory', href: 'app/?mode=organs&organ=respiratory' },
    { it: 'Trachea & Bronchi Segmentali', en: 'Trachea & Segmental Bronchi', cat: 'Respiratorio', studio: 'respiratory', href: 'app/?mode=organs&organ=respiratory' },
    { it: 'Studio del Cranio (22 Ossa)', en: 'Skull Studio (22 Bones)', cat: 'Studio', studio: 'skull', href: 'app/?mode=skull' },
    { it: 'Suture Craniche & Pterion', en: 'Cranial Sutures & Pterion', cat: 'Cranio', studio: 'skull', href: 'app/?mode=skull' },
    { it: 'Nervi Cranici I–XII', en: 'Cranial Nerves I–XII', cat: 'Cranio', studio: 'skull', href: 'app/?mode=skull' },
    { it: 'Odontoiatria FDI 11–47 & ATM', en: 'Dental FDI 11–47 & TMJ', cat: 'Studio', studio: 'dental', href: 'app/?mode=dental' },
    { it: 'Nervo Trigemino (V2 / V3)', en: 'Trigeminal Nerve (V2 / V3)', cat: 'Odonto', studio: 'dental', href: 'app/?mode=dental' },
    { it: 'Apparato Digerente & Fegato (I–VIII)', en: 'Digestive System & Liver (I–VIII)', cat: 'Studio', studio: 'digestive', href: 'app/?mode=organs&organ=digestive' },
    { it: 'Stomaco, Pancreas & Vie Biliari', en: 'Stomach, Pancreas & Biliary Tract', cat: 'Digerente', studio: 'digestive', href: 'app/?mode=organs&organ=digestive' },
    { it: 'Apparato Urinario, Reni & Pelvi', en: 'Urinary System, Kidneys & Pelves', cat: 'Studio', studio: 'urinary', href: 'app/?mode=organs&organ=urinary' },
    { it: 'Apparato Genitale & Prostata', en: 'Genital System & Prostate', cat: 'Studio', studio: 'genital', href: 'app/?mode=organs&organ=genital' },
    { it: 'Omero (Osso & Reperi BVH)', en: 'Humerus (Bone & BVH Landmarks)', cat: 'Scheletro', href: 'app/?search=Humerus' },
    { it: 'Femore & Anca', en: 'Femur & Hip', cat: 'Scheletro', href: 'app/?search=Femur' },
    { it: 'Osso Sfenoide', en: 'Sphenoid Bone', cat: 'Cranio', studio: 'skull', href: 'app/?mode=skull' },
    { it: 'Mandibola & Condilo', en: 'Mandible & Condyle', cat: 'Odonto', studio: 'dental', href: 'app/?mode=dental' },
    { it: 'Testa & Collo (Distretto)', en: 'Head & Neck (Region)', cat: 'Distretto', href: 'app/?region=head_neck' },
    { it: 'Torace & Mediastino', en: 'Thorax & Mediastinum', cat: 'Distretto', href: 'app/?region=thorax' },
    { it: 'Addome & Pelvi', en: 'Abdomen & Pelvis', cat: 'Distretto', href: 'app/?region=abdomen_pelvis' },
    { it: 'Arto Superiore', en: 'Upper Limb', cat: 'Distretto', href: 'app/?region=upper_limb' },
    { it: 'Arto Inferiore', en: 'Lower Limb', cat: 'Distretto', href: 'app/?region=lower_limb' }
  ];

  // --------------------------------------------------------------------------
  // 3. STATE
  // --------------------------------------------------------------------------
  let currentLang = localStorage.getItem(LANG_KEY) || ((navigator.language || 'it').toLowerCase().startsWith('en') ? 'en' : 'it');
  if (currentLang !== 'it' && currentLang !== 'en') currentLang = 'it';

  let activeStudioId = 'heart';
  let isOpenState = true;
  let activePartIndex = 0;
  let currentFrame = 0;
  let autoSpin = !prefersReducedMotion.matches;
  let isDragging = false;
  let dragStartX = 0;
  let dragStartFrame = 0;
  let spinTimer = null;
  let activePwaOs = 'ios';
  let deferredInstallPrompt = null;

  // DOM References
  const stageCard = document.getElementById('stage-card');
  const stageCode = document.getElementById('stage-code');
  const stageTag = document.getElementById('stage-tag');
  const stageTitle = document.getElementById('stage-title');
  const stageLatin = document.getElementById('stage-latin');
  const stageFullscreenLink = document.getElementById('stage-fullscreen-link');
  const btnStageState = document.getElementById('btn-stage-state');
  const stageStateLabel = document.getElementById('stage-state-label');
  const btnStageSpin = document.getElementById('btn-stage-spin');
  const angleReadout = document.getElementById('stage-angle-readout');
  const turntableViewport = document.getElementById('turntable-viewport');
  const turntableSprite = document.getElementById('turntable-sprite');
  const stagePins = document.getElementById('stage-pins');

  const btnStageWebgl = document.getElementById('btn-stage-webgl');
  const webglEmbedLayer = document.getElementById('webgl-embed-layer');
  const webglEmbedFrame = document.getElementById('webgl-embed-frame');
  const btnCloseWebgl = document.getElementById('btn-close-webgl');

  const sideKicker = document.getElementById('side-kicker');
  const sideSummary = document.getElementById('side-summary');
  const sideSpecs = document.getElementById('side-specs');
  const sidePartsCount = document.getElementById('side-parts-count');
  const sidePartsGrid = document.getElementById('side-parts-grid');
  const partNoteTitle = document.getElementById('part-note-title');
  const partNoteDesc = document.getElementById('part-note-desc');

  // --------------------------------------------------------------------------
  // 4. 360° REAL 3D TURNTABLE ENGINE
  // --------------------------------------------------------------------------
  function updateSpriteFrame() {
    const idx = ((Math.round(currentFrame) % FRAMES) + FRAMES) % FRAMES;
    const pct = (idx / (FRAMES - 1)) * 100;
    if (turntableSprite) {
      turntableSprite.style.backgroundPosition = `${pct}% 0%`;
    }
    if (angleReadout) {
      angleReadout.textContent = `${idx * 30}°`;
    }
  }

  function startAutoSpin() {
    stopAutoSpin();
    if (!autoSpin || prefersReducedMotion.matches) return;
    spinTimer = window.setInterval(() => {
      if (!isDragging && webglEmbedLayer.hidden) {
        currentFrame = (currentFrame + 1) % FRAMES;
        updateSpriteFrame();
      }
    }, 320);
  }

  function stopAutoSpin() {
    if (spinTimer) {
      clearInterval(spinTimer);
      spinTimer = null;
    }
  }

  function bindTurntableDrag() {
    if (!turntableViewport) return;

    const onDown = (clientX) => {
      if (!webglEmbedLayer.hidden) return;
      isDragging = true;
      dragStartX = clientX;
      dragStartFrame = currentFrame;
      turntableViewport.classList.add('dragging');
    };

    const onMove = (clientX) => {
      if (!isDragging) return;
      const dx = clientX - dragStartX;
      const stepPx = 22;
      currentFrame = dragStartFrame + Math.round(dx / stepPx);
      updateSpriteFrame();
    };

    const onUp = () => {
      if (!isDragging) return;
      isDragging = false;
      turntableViewport.classList.remove('dragging');
    };

    turntableViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.stage-pin') || e.target.closest('.webgl-embed-layer')) return;
      onDown(e.clientX);
      try { turntableViewport.setPointerCapture(e.pointerId); } catch (_) {}
    });
    turntableViewport.addEventListener('pointermove', (e) => onMove(e.clientX));
    turntableViewport.addEventListener('pointerup', onUp);
    turntableViewport.addEventListener('pointercancel', onUp);
  }

  // --------------------------------------------------------------------------
  // 5. ZERO-RELOAD STUDIO RENDERER
  // --------------------------------------------------------------------------
  function appendLangParam(url) {
    if (!url) return 'app/';
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}lang=${currentLang}`;
  }

  function selectPart(index) {
    const studio = STUDIOS[activeStudioId];
    const copy = studio[currentLang];
    const parts = copy.parts;
    if (!parts || !parts.length) return;
    activePartIndex = Math.max(0, Math.min(index, parts.length - 1));
    const part = parts[activePartIndex];

    if (partNoteTitle) partNoteTitle.textContent = part.name;
    if (partNoteDesc) partNoteDesc.textContent = part.desc;

    sidePartsGrid?.querySelectorAll('.part-chip').forEach((el, i) => {
      el.classList.toggle('active', i === activePartIndex);
    });
    stagePins?.querySelectorAll('.stage-pin').forEach((el, i) => {
      el.classList.toggle('active', i === activePartIndex);
    });
  }

  function renderActiveStudio(resetState = false) {
    const studio = STUDIOS[activeStudioId];
    if (!studio) return;
    if (resetState) {
      isOpenState = studio.defaultOpen;
      activePartIndex = 0;
      currentFrame = 0;
      closeInlineWebGL();
    }

    const copy = studio[currentLang];
    const spriteUrl = isOpenState ? studio.spinOpen : studio.spinClosed;

    // Theme & metadata
    if (stageCard) stageCard.setAttribute('data-theme', studio.theme);
    if (stageCode) stageCode.textContent = studio.code;
    if (stageTag) stageTag.textContent = copy.tag;
    if (stageTitle) stageTitle.textContent = copy.title;
    if (stageLatin) stageLatin.textContent = copy.latin;
    if (stageFullscreenLink) {
      stageFullscreenLink.setAttribute('data-app-link', studio.url);
      stageFullscreenLink.href = appendLangParam(studio.url);
    }

    // Open/Closed state pill
    if (btnStageState) {
      btnStageState.classList.toggle('active', isOpenState);
      btnStageState.setAttribute('aria-pressed', String(isOpenState));
    }
    if (stageStateLabel) {
      stageStateLabel.textContent = isOpenState ? copy.stateOpenLabel : copy.stateClosedLabel;
    }

    // Swap real 3D WebP turntable sprite smoothly
    if (turntableSprite) {
      turntableSprite.classList.add('swapping');
      const img = new Image();
      img.onload = () => {
        turntableSprite.style.backgroundImage = `url("${spriteUrl}")`;
        updateSpriteFrame();
        requestAnimationFrame(() => turntableSprite.classList.remove('swapping'));
      };
      img.onerror = () => turntableSprite.classList.remove('swapping');
      img.src = spriteUrl;
    }

    // Render interactive floating pins (show top 4 cleanest pins so stage stays uncluttered)
    if (stagePins) {
      stagePins.innerHTML = '';
      copy.parts.slice(0, 4).forEach((p, idx) => {
        if (!p.pin) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `stage-pin${idx === activePartIndex ? ' active' : ''}`;
        btn.style.left = `${p.pin[0]}%`;
        btn.style.top = `${p.pin[1]}%`;
        btn.style.setProperty('--pin-color', p.color);
        btn.innerHTML = `<span class="stage-pin-dot"></span><span>${p.name}</span>`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          selectPart(idx);
        });
        stagePins.appendChild(btn);
      });
    }

    // Right Pop Bento Cards
    if (sideKicker) sideKicker.textContent = copy.kicker;
    if (sideSummary) sideSummary.textContent = copy.summary;
    if (sideSpecs) {
      sideSpecs.innerHTML = copy.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('');
    }
    if (sidePartsCount) {
      sidePartsCount.textContent = `${copy.parts.length} ${UI_DICT[currentLang].parts_suffix}`;
    }
    if (sidePartsGrid) {
      sidePartsGrid.innerHTML = '';
      copy.parts.forEach((p, idx) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `part-chip${idx === activePartIndex ? ' active' : ''}`;
        chip.style.setProperty('--pcol', p.color);
        chip.innerHTML = `<span class="part-chip-dot"></span><span>${p.name}</span>`;
        chip.addEventListener('click', () => selectPart(idx));
        sidePartsGrid.appendChild(chip);
      });
    }
    selectPart(activePartIndex);

    // Sync active highlight across left rail & 8-card deck
    document.querySelectorAll('#rail-studio-nav .rail-item').forEach((btn) => {
      const match = btn.getAttribute('data-studio') === activeStudioId;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });
    document.querySelectorAll('[data-studio-card]').forEach((card) => {
      card.classList.toggle('active', card.getAttribute('data-studio-card') === activeStudioId);
    });
  }

  function switchStudio(studioId, scrollToStage = false) {
    if (!STUDIOS[studioId]) return;
    activeStudioId = studioId;
    renderActiveStudio(true);
    if (scrollToStage && stageCard) {
      stageCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // --------------------------------------------------------------------------
  // 6. INLINE LIVE WEBGL 3D MOUNT (ZERO PAGE RELOAD!)
  // --------------------------------------------------------------------------
  function openInlineWebGL() {
    const studio = STUDIOS[activeStudioId];
    if (!studio || !webglEmbedLayer || !webglEmbedFrame) return;
    const base = appendLangParam(studio.url);
    const sep = base.includes('?') ? '&' : '?';
    webglEmbedFrame.src = `${base}${sep}embed=1`;
    webglEmbedLayer.hidden = false;
  }

  function closeInlineWebGL() {
    if (!webglEmbedLayer || !webglEmbedFrame) return;
    webglEmbedLayer.hidden = true;
    webglEmbedFrame.src = 'about:blank';
  }

  // --------------------------------------------------------------------------
  // 7. BILINGUAL I18N + PWA + SPOTLIGHT SEARCH
  // --------------------------------------------------------------------------
  function renderPwaSteps() {
    const el = document.getElementById('pwa-steps-list');
    if (!el) return;
    const dict = UI_DICT[currentLang];
    const key = activePwaOs === 'android' ? 'pwa_android_steps' : (activePwaOs === 'desktop' ? 'pwa_desktop_steps' : 'pwa_ios_steps');
    el.innerHTML = dict[key];
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'it';
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    const dict = UI_DICT[currentLang];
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
      const isAct = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    document.querySelectorAll('[data-app-link]').forEach((a) => {
      const base = a.getAttribute('data-app-link');
      a.href = appendLangParam(base);
    });

    renderPwaSteps();
    renderActiveStudio(false);
  }

  function initSearch() {
    const input = document.getElementById('landing-search-input');
    const results = document.getElementById('landing-search-results');
    if (!input || !results) return;

    const renderResults = (query) => {
      const q = (query || '').trim().toLowerCase();
      if (!q) {
        results.hidden = true;
        results.innerHTML = '';
        return;
      }
      const matches = SEARCH_INDEX.filter((item) =>
        item.it.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.cat.toLowerCase().includes(q)
      ).slice(0, 7);

      if (!matches.length) {
        const directHref = appendLangParam(`app/?search=${encodeURIComponent(query.trim())}`);
        results.innerHTML = `<a href="${directHref}" class="search-result-row"><strong>${query.trim()}</strong><span class="search-result-meta">${currentLang === 'en' ? 'Search in 3D ↗' : 'Cerca in 3D ↗'}</span></a>`;
        results.hidden = false;
        return;
      }

      results.innerHTML = '';
      matches.forEach((m) => {
        const a = document.createElement('a');
        a.className = 'search-result-row';
        a.href = appendLangParam(m.href);
        a.innerHTML = `<strong>${m[currentLang]}</strong><span class="search-result-meta">${m.studio ? (currentLang === 'en' ? 'Preview 360°' : 'Anteprima 360°') : `${m.cat} ↗`}</span>`;
        if (m.studio) {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            switchStudio(m.studio, true);
            results.hidden = true;
            input.value = '';
          });
        }
        results.appendChild(a);
      });
      results.hidden = false;
    };

    input.addEventListener('input', () => renderResults(input.value));
    input.addEventListener('focus', () => { if (input.value.trim()) renderResults(input.value); });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.topbar-search-wrap')) results.hidden = true;
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.focus();
      } else if (e.key === 'Escape') {
        results.hidden = true;
        if (!webglEmbedLayer.hidden) closeInlineWebGL();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 8. INIT EVENT BINDINGS
  // --------------------------------------------------------------------------
  document.querySelectorAll('#rail-studio-nav .rail-item').forEach((btn) => {
    btn.addEventListener('click', () => switchStudio(btn.getAttribute('data-studio'), false));
  });

  document.querySelectorAll('[data-studio-card]').forEach((card) => {
    const id = card.getAttribute('data-studio-card');
    card.addEventListener('click', (e) => {
      if (e.target.closest('.card-ext')) return;
      switchStudio(id, true);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchStudio(id, true);
      }
    });
  });

  document.querySelectorAll('.deck-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      document.querySelectorAll('.deck-filter').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('[data-studio-card]').forEach((card) => {
        const cat = card.getAttribute('data-cat');
        card.hidden = !(f === 'all' || cat === f);
      });
    });
  });

  btnStageState?.addEventListener('click', () => {
    isOpenState = !isOpenState;
    renderActiveStudio(false);
  });

  btnStageSpin?.addEventListener('click', () => {
    autoSpin = !autoSpin;
    btnStageSpin.setAttribute('aria-pressed', String(autoSpin));
    if (autoSpin) startAutoSpin();
    else stopAutoSpin();
  });

  btnStageWebgl?.addEventListener('click', openInlineWebGL);
  btnCloseWebgl?.addEventListener('click', closeInlineWebGL);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
  });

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

  // PWA install prompt support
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

  // Boot!
  bindTurntableDrag();
  initSearch();
  applyLanguage(currentLang);
  startAutoSpin();
})();
