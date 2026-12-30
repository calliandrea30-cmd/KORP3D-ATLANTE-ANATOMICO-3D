import * as THREE from 'three';
import { renderWikipediaBox } from './wiki_service.js';
import { getAppLang, tApp, getLocalizedStructName, getLocalizedCategoryLabel } from './i18n.js';

// ============================================================================
// VESALIO STUDIO — MODULO DEDICATO: STUDIO DEL CRANIO (OSSA, SUTURE, RAPPORTI)
// ============================================================================

export const SKULL_BONES = [
  // --- NEUROCRANIO (8 ossa) ---
  {
    id: 'frontal',
    name_it: 'Osso Frontale',
    name_la: 'Os frontale',
    category: 'neurocranium',
    count: 'Impari (1)',
    color: '#F59E0B',
    meshes: ['Frontal bone'],
    explodeDir: [0, 0.45, 0.85],
    role: 'Forma la fronte, la parte anteriore della volta cranica, il tetto delle cavità orbitarie e gran parte della fossa cranica anteriore.',
    articulatesWith: ['parietal', 'sphenoid', 'ethmoid', 'nasal', 'maxilla', 'lacrimal', 'zygomatic'],
    keyFeatures: ['Squama frontale', 'Glabella & arcate sopracciliari', 'Margine sopraorbitario', 'Seni frontali', 'Incisura etmoidale']
  },
  {
    id: 'parietal',
    name_it: 'Ossa Parietali',
    name_la: 'Os parietale (Dx / Sx)',
    category: 'neurocranium',
    count: 'Pari (2)',
    color: '#38BDF8',
    meshes: ['Parietal bone.l', 'Parietal bone.r'],
    explodeDir: [0.85, 0.55, -0.15],
    role: 'Costituiscono la maggior parte della volta e delle pareti laterali del neurocranio, articolandosi tra loro sulla linea mediana.',
    articulatesWith: ['frontal', 'parietal', 'occipital', 'temporal', 'sphenoid'],
    keyFeatures: ['Linee temporali sup. e inf.', 'Solchi arteria meningea media', 'Solco del seno sagittale superiore', 'Foro parietale']
  },
  {
    id: 'occipital',
    name_it: 'Osso Occipitale',
    name_la: 'Os occipitale',
    category: 'neurocranium',
    count: 'Impari (1)',
    color: '#A855F7',
    meshes: ['Occipital bone'],
    explodeDir: [0, -0.05, -0.95],
    role: 'Forma la parte posteriore e inferiore della scatola cranica (fossa cranica posteriore) e si articola con la 1ª vertebra cervicale (Atlante).',
    articulatesWith: ['parietal', 'temporal', 'sphenoid'],
    keyFeatures: ['Forame magno', 'Condili occipitali', 'Clivo (parte basilare)', 'Protuberanza occipitale esterna (Inion)', 'Canale dell’ipoglosso']
  },
  {
    id: 'temporal',
    name_it: 'Ossa Temporali',
    name_la: 'Os temporale (Dx / Sx)',
    category: 'neurocranium',
    count: 'Pari (2)',
    color: '#10B981',
    meshes: ['Temporal bone.l', 'Temporal bone.r'],
    explodeDir: [0.95, -0.15, -0.10],
    role: 'Ospitano gli organi dell’udito e dell’equilibrio nella rocca petrosa e formano la fossa mandibolare per l’articolazione temporo-mandibolare (ATM).',
    articulatesWith: ['parietal', 'occipital', 'sphenoid', 'zygomatic', 'mandible'],
    keyFeatures: ['Squama & processo zigomatico', 'Rocca petrosa (piramide)', 'Processo mastoideo e stiloideo', 'Meato acustico est. e int.', 'Fossa mandibolare (ATM)']
  },
  {
    id: 'sphenoid',
    name_it: 'Osso Sfenoide',
    name_la: 'Os sphenoideum',
    category: 'neurocranium',
    count: 'Impari (1)',
    color: '#F97316',
    meshes: ['Sphenoid bone'],
    explodeDir: [0, 0.0, 0.0], // Chiave di volta centrale: rimane fermo nell'esploso!
    role: 'Chiave di volta della base cranica: situato al centro, si articola con tutte le altre ossa del neurocranio e molte dello splancnocranio (12 ossa in totale).',
    articulatesWith: ['frontal', 'parietal', 'occipital', 'temporal', 'ethmoid', 'zygomatic', 'palatine', 'vomer'],
    keyFeatures: ['Corpo & sella turcica (ipofisi)', 'Piccole e grandi ali', 'Fessura orbitaria superiore', 'Fori rotondo, ovale e spinoso', 'Processi pterigoidei']
  },
  {
    id: 'ethmoid',
    name_it: 'Osso Etmoide',
    name_la: 'Os ethmoideum',
    category: 'neurocranium',
    count: 'Impari (1)',
    color: '#14B8A6',
    meshes: ['Ethmoid bone'],
    explodeDir: [0, 0.10, 0.55],
    role: 'Osso leggero e pneumatico posto tra le due orbite: forma il tetto e parte del setto delle cavità nasali e la parete mediale delle orbite.',
    articulatesWith: ['frontal', 'sphenoid', 'nasal', 'maxilla', 'lacrimal', 'palatine', 'vomer', 'concha'],
    keyFeatures: ['Lamina cribrosa & crista galli', 'Lamina perpendicolare (setto nasale)', 'Labirinti etmoidali (cellule)', 'Cornetti nasali sup. e medio', 'Lamina papiracea (orbita)']
  },

  // --- SPLANCNOCRANIO / MASSICCIO FACCIALE (14 ossa + Ioide) ---
  {
    id: 'maxilla',
    name_it: 'Ossa Mascellari',
    name_la: 'Maxilla (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#FB7185',
    meshes: ['Maxilla.l', 'Maxilla.r'],
    explodeDir: [0.42, -0.35, 0.85],
    role: 'Formano l’arcata dentaria superiore, il pavimento dell’orbita, la parete laterale delle cavità nasali e i 2/3 anteriori del palato duro.',
    articulatesWith: ['frontal', 'ethmoid', 'nasal', 'lacrimal', 'zygomatic', 'palatine', 'vomer', 'concha', 'maxilla'],
    keyFeatures: ['Seno mascellare (antro di Highmoro)', 'Processo alveolare superiore', 'Processo palatino', 'Foro infraorbitario', 'Processo frontale e zigomatico']
  },
  {
    id: 'mandible',
    name_it: 'Mandibola',
    name_la: 'Mandibula',
    category: 'viscerocranium',
    count: 'Impari (1)',
    color: '#EAB308',
    meshes: ['Mandible'],
    explodeDir: [0, -0.95, 0.55],
    role: 'Unico osso mobile del cranio: ospita l’arcata dentaria inferiore e si articola bilateralmente con l’osso temporale tramite l’ATM.',
    articulatesWith: ['temporal'],
    keyFeatures: ['Corpo & sinfisi mentale', 'Ramo mandibolare & angolo (Gonion)', 'Condilo & processo coronoideo', 'Foro mandibolare (canale)', 'Foro mentale']
  },
  {
    id: 'zygomatic',
    name_it: 'Ossa Zigomatiche',
    name_la: 'Os zygomaticum (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#EC4899',
    meshes: ['Zygomatic bone.l', 'Zygomatic bone.r'],
    explodeDir: [0.95, -0.25, 0.65],
    role: 'Formano la sporgenza della guancia (pomello), la parete latero-inferiore dell’orbita e si uniscono al temporale formando l’arcata zigomatica.',
    articulatesWith: ['frontal', 'temporal', 'sphenoid', 'maxilla'],
    keyFeatures: ['Processo frontale', 'Processo temporale (arcata)', 'Superficie orbitaria', 'Foro zigomatico-facciale']
  },
  {
    id: 'nasal',
    name_it: 'Ossa Nasali',
    name_la: 'Os nasale (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#60A5FA',
    meshes: ['Nasal bone.l', 'Nasal bone.r'],
    explodeDir: [0.22, 0.10, 1.15],
    role: 'Piccole lamine ossee pari che formano il ponte osseo superiore del naso e delimitano superiormente l’apertura piriforme.',
    articulatesWith: ['frontal', 'ethmoid', 'maxilla', 'nasal'],
    keyFeatures: ['Margine superiore (Nasion)', 'Sutura internasale', 'Margine inferiore (cartilagini nasali)']
  },
  {
    id: 'lacrimal',
    name_it: 'Ossa Lacrimali',
    name_la: 'Os lacrimale (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#34D399',
    meshes: ['Lacrimal bone.l', 'Lacrimal bone.r'],
    explodeDir: [0.40, 0.05, 0.85],
    role: 'Le ossa più piccole e fragili della faccia: situate nella parte anteriore della parete mediale dell’orbita, ospitano la fossa del sacco lacrimale.',
    articulatesWith: ['frontal', 'ethmoid', 'maxilla', 'concha'],
    keyFeatures: ['Fossa del sacco lacrimale', 'Cresta lacrimale posteriore', 'Uncino lacrimale']
  },
  {
    id: 'palatine',
    name_it: 'Ossa Palatine',
    name_la: 'Os palatinum (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#C084FC',
    meshes: ['Palatine bone.l', 'Palatine bone.r'],
    explodeDir: [0.35, -0.45, 0.45],
    role: 'Ossa a forma di "L" poste posteriormente al mascellare: formano il terzo posteriore del palato duro, parte della cavità nasale e il pavimento orbitario.',
    articulatesWith: ['maxilla', 'sphenoid', 'ethmoid', 'vomer', 'concha', 'palatine'],
    keyFeatures: ['Lamina orizzontale (palato duro)', 'Lamina perpendicolare', 'Foro palatino maggiore', 'Spina nasale posteriore']
  },
  {
    id: 'vomer',
    name_it: 'Vomere',
    name_la: 'Vomer',
    category: 'viscerocranium',
    count: 'Impari (1)',
    color: '#A3E635',
    meshes: ['Vomer'],
    explodeDir: [0, -0.35, 0.50],
    role: 'Sottile lamina impari mediana che costituisce la porzione postero-inferiore del setto nasale osseo, incastrandosi sotto lo sfenoide.',
    articulatesWith: ['sphenoid', 'ethmoid', 'maxilla', 'palatine'],
    keyFeatures: ['Ali del vomere (schindilesi)', 'Margine posteriore (coane)', 'Solco nasopalatino']
  },
  {
    id: 'concha',
    name_it: 'Cornetti Nasali Inferiori',
    name_la: 'Concha nasalis inferior (Dx / Sx)',
    category: 'viscerocranium',
    count: 'Pari (2)',
    color: '#22D3EE',
    meshes: ['Inferior nasal concha bone.l', 'Inferior nasal concha bone.r'],
    explodeDir: [0.38, -0.22, 0.72],
    role: 'Ossa indipendenti ricurve sulla parete laterale delle cavità nasali (a differenza dei cornetti superiore e medio che appartengono all’etmoide).',
    articulatesWith: ['ethmoid', 'maxilla', 'lacrimal', 'palatine'],
    keyFeatures: ['Meato nasale inferiore (sbocco dotto nasolacrimale)', 'Processo mascellare ed etmoidale']
  },
  {
    id: 'hyoid',
    name_it: 'Osso Ioide',
    name_la: 'Os hyoideum',
    category: 'viscerocranium',
    count: 'Impari (1)',
    color: '#94A3B8',
    meshes: ['Hyoid bone'],
    explodeDir: [0, -1.35, 0.35],
    role: 'Osso a ferro di cavallo sospeso sotto la mandibola tramite legamenti stiloioidei e muscoli: non si articola direttamente con nessun altro osso.',
    articulatesWith: [],
    keyFeatures: ['Corpo dell’ioide', 'Grandi corna', 'Piccole corna (legamento stiloioideo)']
  }
];

export const SKULL_SUTURES = [
  // --- VOLTA CRANICA ---
  {
    id: 'coronal',
    name_it: 'Sutura Coronale',
    name_la: 'Sutura coronalis',
    type: 'Sutura dentata',
    group: 'volta',
    bonesA: ['frontal'],
    bonesB: ['parietal'],
    exactMeshPairs: [
      ['Frontal bone', 'Parietal bone.l'],
      ['Frontal bone', 'Parietal bone.r']
    ],
    cameraOffset: [0.16, 0.16, 0.24],
    landmarks: ['Bregma', 'Pterion'],
    description: 'Decorre trasversalmente sulla volta cranica unendo il margine posteriore dell’osso frontale ai margini anteriori delle due ossa parietali. Si estende dallo Pterion di un lato fino allo Pterion controlaterale passando per il Bregma.'
  },
  {
    id: 'sagittal',
    name_it: 'Sutura Sagittale',
    name_la: 'Sutura sagittalis',
    type: 'Sutura dentata',
    group: 'volta',
    bonesA: ['parietal'],
    bonesB: ['parietal'],
    exactMeshPairs: [
      ['Parietal bone.l', 'Parietal bone.r']
    ],
    singleBoneSplit: ['Parietal bone.l', 'Parietal bone.r'],
    cameraOffset: [0.02, 0.30, 0.04],
    landmarks: ['Bregma', 'Vertex', 'Lambda'],
    description: 'Decorre lungo la linea mediana della volta cranica unendo i margini superiori (sagittali) delle due ossa parietali, dal Bregma anteriormente fino al Lambda posteriormente. Internamente corrisponde al solco per il seno sagittale superiore.'
  },
  {
    id: 'lambdoid',
    name_it: 'Sutura Lambdoidea',
    name_la: 'Sutura lambdoidea',
    type: 'Sutura dentata',
    group: 'volta',
    bonesA: ['occipital'],
    bonesB: ['parietal'],
    exactMeshPairs: [
      ['Occipital bone', 'Parietal bone.l'],
      ['Occipital bone', 'Parietal bone.r']
    ],
    cameraOffset: [0.05, 0.08, -0.30],
    landmarks: ['Lambda', 'Asterion'],
    description: 'Così chiamata per la forma a lettera greca Lambda (Λ), unisce il margine posteriore delle due ossa parietali con la squama dell’osso occipitale. Frequentemente ospita ossa suturali accessorie (ossa wormiane).'
  },

  // --- PARETE LATERALE & BASE CRANICA ---
  {
    id: 'squamous',
    name_it: 'Sutura Squamosa',
    name_la: 'Sutura squamosa',
    type: 'Sutura squamosa',
    group: 'laterale',
    bonesA: ['temporal'],
    bonesB: ['parietal'],
    exactMeshPairs: [
      ['Temporal bone.l', 'Parietal bone.l'],
      ['Temporal bone.r', 'Parietal bone.r']
    ],
    cameraOffset: [0.30, 0.04, 0.04],
    landmarks: ['Pterion', 'Asterion'],
    description: 'Arcuata sulla parete laterale del cranio, unisce il margine superiore della squama dell’osso temporale al margine inferiore del parietale. I margini sono tagliati a becco di flauto (a squama) sovrapponendosi a scaglia.'
  },
  {
    id: 'sphenoparietal',
    name_it: 'Sutura Sfeno-Parietale',
    name_la: 'Sutura sphenoparietalis',
    type: 'Sutura squamosa',
    group: 'laterale',
    bonesA: ['sphenoid'],
    bonesB: ['parietal'],
    exactMeshPairs: [
      ['Sphenoid bone', 'Parietal bone.l'],
      ['Sphenoid bone', 'Parietal bone.r']
    ],
    cameraOffset: [0.26, 0.04, 0.14],
    landmarks: ['Pterion'],
    description: 'Breve ma cruciale sutura che unisce l’estremità superiore della grande ala dello sfenoide all’angolo sfenoidale del parietale. Costituisce il tratto orizzontale della "H" dello Pterion, sopra il decorso dell’arteria meningea media.'
  },
  {
    id: 'sphenofrontal',
    name_it: 'Sutura Sfeno-Frontale',
    name_la: 'Sutura sphenofrontalis',
    type: 'Sutura piana / dentata',
    group: 'laterale',
    bonesA: ['sphenoid'],
    bonesB: ['frontal'],
    exactMeshPairs: [
      ['Sphenoid bone', 'Frontal bone']
    ],
    cameraOffset: [0.24, 0.05, 0.18],
    landmarks: ['Pterion'],
    description: 'Unisce le piccole e grandi ali dello sfenoide con la parte orbitaria e la squama dell’osso frontale. Visibile sia esternamente nella fossa temporale sia internamente tra fossa cranica anteriore e media.'
  },
  {
    id: 'sphenosquamous',
    name_it: 'Sutura Sfeno-Squamosa',
    name_la: 'Sutura sphenosquamosa',
    type: 'Sutura squamosa',
    group: 'laterale',
    bonesA: ['sphenoid'],
    bonesB: ['temporal'],
    exactMeshPairs: [
      ['Sphenoid bone', 'Temporal bone.l'],
      ['Sphenoid bone', 'Temporal bone.r']
    ],
    cameraOffset: [0.28, 0.0, 0.10],
    landmarks: ['Pterion'],
    description: 'Decorre verticalmente nella fossa temporale tra il margine posteriore della grande ala dello sfenoide e il margine anteriore della squama del temporale.'
  },
  {
    id: 'occipitomastoid',
    name_it: 'Sutura Occipito-Mastoidea',
    name_la: 'Sutura occipitomastoidea',
    type: 'Sutura dentata',
    group: 'laterale',
    bonesA: ['occipital'],
    bonesB: ['temporal'],
    exactMeshPairs: [
      ['Occipital bone', 'Temporal bone.l'],
      ['Occipital bone', 'Temporal bone.r']
    ],
    cameraOffset: [0.22, -0.04, -0.22],
    landmarks: ['Asterion'],
    description: 'Prosegue inferiormente la sutura lambdoidea dall’Asterion fino al foro giugulare, unendo l’osso occipitale alla porzione mastoidea del temporale.'
  },
  {
    id: 'sphenooccipital',
    name_it: 'Sincondrosi Sfeno-Occipitale',
    name_la: 'Synchondrosis sphenooccipitalis',
    type: 'Sincondrosi (cartilaginea)',
    group: 'laterale',
    bonesA: ['sphenoid'],
    bonesB: ['occipital'],
    exactMeshPairs: [
      ['Sphenoid bone', 'Occipital bone']
    ],
    cameraOffset: [0.02, 0.24, -0.10],
    suggestEndocranial: true,
    landmarks: ['Fossa Cranica Posteriore'],
    description: 'Articolazione cartilaginea primaria sulla linea mediana della base cranica (Clivo) tra il dorso della sella dello sfenoide e la parte basilare dell’occipitale. Rimane attiva durante la crescita e sinostosa completamente intorno ai 18–25 anni.'
  },
  {
    id: 'tmj',
    name_it: 'Articolazione Temporo-Mandibolare (ATM)',
    name_la: 'Articulatio temporomandibularis',
    type: 'Condilartrosi doppia (Diartrosi)',
    group: 'laterale',
    bonesA: ['mandible'],
    bonesB: ['temporal'],
    exactMeshPairs: [
      ['Mandible', 'Temporal bone.l'],
      ['Mandible', 'Temporal bone.r']
    ],
    cameraOffset: [0.26, -0.03, 0.12],
    landmarks: [],
    description: 'Unica articolazione mobile (diartrosi) del cranio: collega il condilo mandibolare alla fossa mandibolare e al tubercolo articolare del temporale, con l’interposizione di un disco fibrocartilagineo bicavo. Consente apertura, chiusura, protrusione, retrusione e lateralità masticatoria.'
  },

  // --- SPLANCNOCRANIO & PALATO ---
  {
    id: 'frontonasal',
    name_it: 'Sutura Fronto-Nasale',
    name_la: 'Sutura frontonasalis',
    type: 'Sutura piana / armonica',
    group: 'faccia',
    bonesA: ['frontal'],
    bonesB: ['nasal'],
    exactMeshPairs: [
      ['Frontal bone', 'Nasal bone.l'],
      ['Frontal bone', 'Nasal bone.r']
    ],
    cameraOffset: [0.02, 0.02, 0.26],
    landmarks: ['Nasion', 'Glabella'],
    description: 'Unisce il margine nasale dell’osso frontale ai margini superiori delle due ossa nasali. Il suo incrocio mediano con la sutura internasale definisce il punto craniometrico Nasion.'
  },
  {
    id: 'frontozygomatic',
    name_it: 'Sutura Fronto-Zigomatica',
    name_la: 'Sutura frontozygomatica',
    type: 'Sutura dentata',
    group: 'faccia',
    bonesA: ['frontal'],
    bonesB: ['zygomatic'],
    exactMeshPairs: [
      ['Frontal bone', 'Zygomatic bone.l'],
      ['Frontal bone', 'Zygomatic bone.r']
    ],
    cameraOffset: [0.18, 0.02, 0.22],
    landmarks: [],
    description: 'Unisce il processo zigomatico dell’osso frontale al processo frontale dell’osso zigomatico sul margine laterale dell’orbita. Facilmente palpabile ed è un punto di repere nelle fratture del complesso zigomatico-orbitario.'
  },
  {
    id: 'temporozygomatic',
    name_it: 'Sutura Temporo-Zigomatica',
    name_la: 'Sutura temporozygomatica',
    type: 'Sutura obliqua dentata',
    group: 'faccia',
    bonesA: ['temporal'],
    bonesB: ['zygomatic'],
    exactMeshPairs: [
      ['Temporal bone.l', 'Zygomatic bone.l'],
      ['Temporal bone.r', 'Zygomatic bone.r']
    ],
    cameraOffset: [0.26, -0.02, 0.14],
    landmarks: [],
    description: 'Unisce il processo temporale dello zigomatico con il processo zigomatico del temporale, completando l’arcata zigomatica (ponte osseo su cui si inserisce il muscolo massetere).'
  },
  {
    id: 'zygomaticomaxillary',
    name_it: 'Sutura Zigomatico-Mascellare',
    name_la: 'Sutura zygomaticomaxillaris',
    type: 'Sutura piana / dentata',
    group: 'faccia',
    bonesA: ['zygomatic'],
    bonesB: ['maxilla'],
    exactMeshPairs: [
      ['Zygomatic bone.l', 'Maxilla.l'],
      ['Zygomatic bone.r', 'Maxilla.r']
    ],
    cameraOffset: [0.14, -0.04, 0.24],
    landmarks: [],
    description: 'Decorre dal pavimento orbitario fino al pilastro zigomatico-alveolare, unendo l’osso zigomatico al processo zigomatico del mascellare. Punto chiave nella trasmissione dei carichi masticatori.'
  },
  {
    id: 'intermaxillary',
    name_it: 'Sutura Intermascellare & Palatina Mediana',
    name_la: 'Sutura intermaxillaris / palatina mediana',
    type: 'Sutura piana',
    group: 'faccia',
    bonesA: ['maxilla'],
    bonesB: ['maxilla'],
    exactMeshPairs: [
      ['Maxilla.l', 'Maxilla.r']
    ],
    singleBoneSplit: ['Maxilla.l', 'Maxilla.r'],
    cameraOffset: [0.0, -0.18, 0.22],
    landmarks: [],
    description: 'Unisce sulla linea mediana i due processi palatini e alveolari delle ossa mascellari (proseguendo indietro tra le lamine orizzontali dei palatini). In ortodonzia è il sito di apertura dell’espansione rapida del palato (REP).'
  },
  {
    id: 'palatina_transversa',
    name_it: 'Sutura Palatina Trasversa',
    name_la: 'Sutura palatina transversa',
    type: 'Sutura piana',
    group: 'faccia',
    bonesA: ['maxilla'],
    bonesB: ['palatine'],
    exactMeshPairs: [
      ['Maxilla.l', 'Palatine bone.l'],
      ['Maxilla.r', 'Palatine bone.r']
    ],
    cameraOffset: [0.0, -0.26, 0.10],
    landmarks: [],
    description: 'Attraversa trasversalmente il palato duro unendo il margine posteriore dei processi palatini mascellari al margine anteriore delle lamine orizzontali delle ossa palatine. Incrocia la sutura palatina mediana formando la "sutura cruciforme".'
  },
  {
    id: 'sphenovomerian',
    name_it: 'Schindilesi Sfeno-Vomeriana',
    name_la: 'Schindylesis sphenovomeriana',
    type: 'Schindilesi (incastro)',
    group: 'faccia',
    bonesA: ['sphenoid'],
    bonesB: ['vomer'],
    exactMeshPairs: [
      ['Sphenoid bone', 'Vomer']
    ],
    cameraOffset: [0.22, -0.04, 0.08],
    suggestSagittal: true,
    landmarks: [],
    description: 'Unico esempio classico di schindilesi nell’uomo: la cresta inferiore (rostro) del corpo dello sfenoide si incastra a cuneo dentro il solco formato dalle due ali del vomere.'
  },
  {
    id: 'frontoethmoid',
    name_it: 'Sutura Fronto-Etmoidale',
    name_la: 'Sutura frontoethmoidalis',
    type: 'Sutura piana',
    group: 'faccia',
    bonesA: ['frontal'],
    bonesB: ['ethmoid'],
    exactMeshPairs: [
      ['Frontal bone', 'Ethmoid bone']
    ],
    cameraOffset: [0.16, 0.12, 0.22],
    suggestEndocranial: true,
    landmarks: ['Fossa Cranica Anteriore'],
    description: 'Unisce l’incisura etmoidale dell’osso frontale alla lamina cribrosa e ai labirinti dell’etmoide. Lungo il versante orbitario ospita i fori etmoidali anteriore e posteriore (vasi e nervi etmoidali).'
  }
];

export const CRANIOMETRIC_POINTS = [
  {
    id: 'bregma',
    name_it: 'Bregma',
    subtitle: 'Incrocio Coronale + Sagittale',
    bones: ['Frontal bone', 'Parietal bone.l', 'Parietal bone.r'],
    cameraOffset: [0.06, 0.26, 0.14],
    description: 'Punto di incontro tra la sutura coronale e la sutura sagittale sulla volta cranica. Nel neonato corrisponde alla fontanella anteriore (bregmatica), che si ossifica tra i 18 e i 24 mesi.'
  },
  {
    id: 'lambda',
    name_it: 'Lambda',
    subtitle: 'Incrocio Sagittale + Lambdoidea',
    bones: ['Occipital bone', 'Parietal bone.l', 'Parietal bone.r'],
    cameraOffset: [0.04, 0.16, -0.26],
    description: 'Punto posteriore in cui la sutura sagittale incontra la sutura lambdoidea. Nel neonato corrisponde alla fontanella posteriore (lambdoidea), che si chiude precocemente a 2–3 mesi.'
  },
  {
    id: 'pterion',
    name_it: 'Pterion',
    subtitle: 'Giunzione a "H" (4 ossa) — Rischio Meningea Media',
    bones: ['Frontal bone', 'Parietal bone.l', 'Sphenoid bone', 'Temporal bone.l'],
    cameraOffset: [0.26, 0.04, 0.14],
    description: 'Area a forma di "H" nella fossa temporale dove convergono 4 ossa: Frontale, Parietale, Grande ala dello Sfenoide e Squama del Temporale. È il punto più sottile della volta: un trauma qui può lacerare il ramo anteriore dell’arteria meningea media causando un ematoma epidurale.'
  },
  {
    id: 'asterion',
    name_it: 'Asterion',
    subtitle: 'Incrocio Parietale + Occipitale + Temporale',
    bones: ['Parietal bone.l', 'Occipital bone', 'Temporal bone.l'],
    cameraOffset: [0.22, -0.02, -0.20],
    description: 'Punto di incontro a stella tra le suture lambdoidea, parieto-mastoidea e occipito-mastoidea. Fondamentale repere neurochirurgico poiché corrisponde profondamente alla giunzione tra seno trasverso e seno sigmoideo.'
  },
  {
    id: 'nasion',
    name_it: 'Nasion',
    subtitle: 'Radice del Naso (Fronto-Nasale)',
    bones: ['Frontal bone', 'Nasal bone.l', 'Nasal bone.r'],
    cameraOffset: [0.02, 0.02, 0.24],
    description: 'Punto mediano d’incontro tra la sutura fronto-nasale e la sutura internasale, alla radice del naso. Punto cefalometrico cardine in ortodonzia e chirurgia maxillo-facciale.'
  },
  {
    id: 'fossa_ant',
    name_it: 'Fossa Cranica Anteriore',
    subtitle: 'Frontale + Etmoide + Piccole Ali Sfenoide',
    bones: ['Frontal bone', 'Ethmoid bone', 'Sphenoid bone'],
    viewMode: 'endocranial',
    cameraOffset: [0.0, 0.26, 0.08],
    description: 'Ospita i lobi frontali dell’encefalo. Pavimento formato dalle parti orbitarie del frontale, dalla lamina cribrosa dell’etmoide (nervo olfattivo I) e dalle piccole ali dello sfenoide.'
  },
  {
    id: 'fossa_med',
    name_it: 'Fossa Cranica Media',
    subtitle: 'Sfenoide + Rocca Petrosa Temporale',
    bones: ['Sphenoid bone', 'Temporal bone.l', 'Temporal bone.r'],
    viewMode: 'endocranial',
    cameraOffset: [0.0, 0.28, 0.02],
    description: 'Ospita i lobi temporali e l’ipofisi nella sella turcica. Vi si aprono il canale ottico (II), la fessura orbitaria superiore (III, IV, V1, VI), il foro rotondo (V2), il foro ovale (V3) e il foro spinoso (a. meningea media).'
  },
  {
    id: 'fossa_post',
    name_it: 'Fossa Cranica Posteriore',
    subtitle: 'Occipitale + Faccia Post. Temporale',
    bones: ['Occipital bone', 'Temporal bone.l', 'Temporal bone.r'],
    viewMode: 'endocranial',
    cameraOffset: [0.0, 0.26, -0.06],
    description: 'La più profonda: ospita cervelletto, ponte e bulbo. Contiene il forame magno, il meato acustico interno (VII, VIII), il foro giugulare (IX, X, XI e vena giugulare interna) e il canale dell’ipoglosso (XII).'
  }
];

export const SKULL_FORAMINA = [
  {
    id: 'lamina_cribrosa',
    name_it: 'Lamina Cribrosa dell’Etmoide',
    name_la: 'Lamina cribrosa ossis ethmoidalis',
    fossa: 'Fossa Cranica Anteriore',
    boneId: 'ethmoid',
    nerves: ['cn1'],
    structures: ['Nervo Olfattivo (I — filetti olfattivi)', 'Vasi etmoidali anteriori'],
    cameraOffset: [0.02, 0.28, 0.10],
    description: 'Lamina orizzontale perforata ai lati della crista galli: mette in comunicazione la fossa cranica anteriore con la volta delle cavità nasali, dando passaggio ai filuzzi del nervo olfattivo (I). Fratture qui possono causare anosmia e rinoliquorrea.'
  },
  {
    id: 'canale_ottico',
    name_it: 'Canale Ottico',
    name_la: 'Canalis opticus',
    fossa: 'Fossa Cranica Media',
    boneId: 'sphenoid',
    nerves: ['cn2'],
    structures: ['Nervo Ottico (II)', 'Arteria Oftalmica', 'Guaine meningee'],
    cameraOffset: [0.04, 0.28, 0.06],
    description: 'Scavato tra le due radici della piccola ala dello sfenoide: collega la fossa cranica media all’apice della cavità orbitaria, trasmettendo il nervo ottico (II) e l’arteria oftalmica.'
  },
  {
    id: 'fessura_orbitaria_sup',
    name_it: 'Fessura Orbitaria Superiore',
    name_la: 'Fissura orbitalis superior',
    fossa: 'Fossa Cranica Media',
    boneId: 'sphenoid',
    nerves: ['cn3', 'cn4', 'cn5', 'cn6'],
    structures: ['Nervo Oculomotore (III)', 'Nervo Trocleare (IV)', 'Nervo Oftalmico (V1)', 'Nervo Abducente (VI)', 'Vena oftalmica superiore'],
    cameraOffset: [0.06, 0.27, 0.05],
    description: 'Ampia fessura tra piccola e grande ala dello sfenoide: principale porta neurovascolare verso l’orbita. Una lesione qui provoca oftalmoplegia (III, IV, VI) e ipoestesia fronto-orbitaria (V1).'
  },
  {
    id: 'foro_rotondo',
    name_it: 'Foro Rotondo',
    name_la: 'Foramen rotundum',
    fossa: 'Fossa Cranica Media',
    boneId: 'sphenoid',
    nerves: ['cn5'],
    structures: ['Nervo Mascellare (V2 — 2ª branca del Trigemino)'],
    cameraOffset: [0.08, 0.26, 0.04],
    description: 'Situato alla base della grande ala dello sfenoide: conduce il nervo mascellare (V2) nella fossa pterigopalatina, da cui innerva l’arcata dentaria superiore, il palato e la regione zigomatico-mascellare.'
  },
  {
    id: 'foro_ovale',
    name_it: 'Foro Ovale',
    name_la: 'Foramen ovale',
    fossa: 'Fossa Cranica Media',
    boneId: 'sphenoid',
    nerves: ['cn5'],
    structures: ['Nervo Mandibolare (V3 — sensitivo + motorio)', 'Arteria meningea accessoria', 'Nervo piccolo petroso'],
    cameraOffset: [0.09, 0.26, 0.02],
    description: 'Posto postero-lateralmente al foro rotondo nella grande ala dello sfenoide: porta il nervo mandibolare (V3) nella fossa infratemporale per i muscoli masticatori e l’arcata dentaria inferiore.'
  },
  {
    id: 'foro_spinoso',
    name_it: 'Foro Spinoso',
    name_la: 'Foramen spinosum',
    fossa: 'Fossa Cranica Media',
    boneId: 'sphenoid',
    nerves: ['cn5'],
    structures: ['Arteria Meningea Media', 'Vena meningea media', 'Ramo meningeo di V3'],
    cameraOffset: [0.10, 0.26, 0.01],
    description: 'Piccolo foro postero-laterale al foro ovale: punto di ingresso nel cranio dell’arteria meningea media (ramo della mascellare), che risale verso lo Pterion lasciando i caratteristici solchi sulla faccia interna del parietale.'
  },
  {
    id: 'meato_acustico_int',
    name_it: 'Meato Acustico Interno',
    name_la: 'Meatus acusticus internus',
    fossa: 'Fossa Cranica Posteriore',
    boneId: 'temporal',
    nerves: ['cn7', 'cn8'],
    structures: ['Nervo Faciale (VII)', 'Nervo Vestibolococleare (VIII)', 'Arteria labirintica'],
    cameraOffset: [0.06, 0.26, -0.05],
    description: 'Si apre sulla faccia posteriore della rocca petrosa dell’osso temporale. Lo schwannoma vestibolare (neurinoma dell’acustico) in questa sede comprime VIII e VII provocando ipoacusia, acufeni e paresi facciale.'
  },
  {
    id: 'foro_giugulare',
    name_it: 'Foro Giugulare (Lacero Posteriore)',
    name_la: 'Foramen jugulare',
    fossa: 'Fossa Cranica Posteriore',
    boneId: 'occipital',
    nerves: ['cn9', 'cn10', 'cn11'],
    structures: ['Nervo Glossofaringeo (IX)', 'Nervo Vago (X)', 'Nervo Accessorio (XI)', 'Vena Giugulare Interna (dal seno sigmoideo)'],
    cameraOffset: [0.06, 0.26, -0.07],
    description: 'Formato dall’incisura giugulare dell’occipitale e dalla rocca petrosa del temporale: dà passaggio ai nervi cranici IX, X e XI (porzione anteromediale) e alla vena giugulare interna (porzione posterolaterale).'
  },
  {
    id: 'canale_ipoglosso',
    name_it: 'Canale dell’Ipoglosso',
    name_la: 'Canalis nervi hypoglossi',
    fossa: 'Fossa Cranica Posteriore',
    boneId: 'occipital',
    nerves: ['cn12'],
    structures: ['Nervo Ipoglosso (XII)', 'Plesso venoso del canale dell’ipoglosso'],
    cameraOffset: [0.04, 0.25, -0.08],
    description: 'Attraversa la base dei condili occipitali subito antero-lateralmente al forame magno: trasmette il nervo ipoglosso (XII), motore puro dei muscoli intrinseci ed estrinseci della lingua.'
  },
  {
    id: 'forame_magno',
    name_it: 'Forame Magno (Grande Foro Occipitale)',
    name_la: 'Foramen magnum',
    fossa: 'Fossa Cranica Posteriore',
    boneId: 'occipital',
    nerves: ['cn11'],
    structures: ['Giunzione bulbo-midollare', 'Arterie vertebrali', 'Radici spinali del Nervo Accessorio (XI)', 'Meningi'],
    cameraOffset: [0.0, 0.28, -0.08],
    description: 'Il foro più ampio del cranio, nell’osso occipitale: mette in continuità la cavità cranica con il canale vertebrale, consentendo il passaggio del tronco encefalico/midollo spinale e delle arterie vertebrali.'
  }
];

export const CRANIAL_NERVES = [
  { id: 'cn1', num: 'I', name_it: 'Nervo Olfattivo', name_la: 'Nervus olfactorius', type: 'Sensitivo speciale', foramenId: 'lamina_cribrosa', boneId: 'ethmoid', meshRe: /olfactory nerve/i, summary: 'Senso dell’olfatto: i filuzzi attraversano la lamina cribrosa dell’etmoide fino al bulbo olfattivo.' },
  { id: 'cn2', num: 'II', name_it: 'Nervo Ottico', name_la: 'Nervus opticus', type: 'Sensitivo speciale', foramenId: 'canale_ottico', boneId: 'sphenoid', meshRe: /optic nerve|optic chiasm/i, summary: 'Visione: emerge dalla retina, attraversa il canale ottico dello sfenoide e forma il chiasma ottico sopra la sella turcica.' },
  { id: 'cn3', num: 'III', name_it: 'Nervo Oculomotore', name_la: 'Nervus oculomotorius', type: 'Motorio + Parasimpatico', foramenId: 'fessura_orbitaria_sup', boneId: 'sphenoid', meshRe: /oculomotor nerve/i, summary: 'Muove la maggior parte dei muscoli estrinseci dell’occhio, eleva la palpebra e costringe la pupilla (miosi).' },
  { id: 'cn4', num: 'IV', name_it: 'Nervo Trocleare', name_la: 'Nervus trochlearis', type: 'Motorio puro', foramenId: 'fessura_orbitaria_sup', boneId: 'sphenoid', meshRe: /trochlear nerve/i, summary: 'Unico nervo che emerge dorsalmente dal tronco encefalico: innerva il muscolo obliquo superiore dell’occhio.' },
  { id: 'cn5', num: 'V', name_it: 'Nervo Trigemino (V1, V2, V3)', name_la: 'Nervus trigeminus', type: 'Misto (Sensitivo + Motorio)', foramenId: 'foro_ovale', boneId: 'sphenoid', meshRe: /trigeminal|ophthalmic nerve|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve/i, summary: 'Principale nervo sensitivo di volto, cavità orale e denti (V1 fessura orb. sup., V2 foro rotondo, V3 foro ovale) e motore dei muscoli masticatori.' },
  { id: 'cn6', num: 'VI', name_it: 'Nervo Abducente', name_la: 'Nervus abducens', type: 'Motorio puro', foramenId: 'fessura_orbitaria_sup', boneId: 'sphenoid', meshRe: /abducens nerve/i, summary: 'Innerva il muscolo retto laterale dell’occhio (abduzione oculare); lungo decorso intracranico sensibile all’ipertensione endocranica.' },
  { id: 'cn7', num: 'VII', name_it: 'Nervo Faciale', name_la: 'Nervus facialis', type: 'Misto + Parasimpatico', foramenId: 'meato_acustico_int', boneId: 'temporal', meshRe: /facial nerve/i, summary: 'Motore dei muscoli mimici del volto, gusto dei 2/3 anteriori della lingua e secrezione lacrimale/salivare (sottomandibolare e sottolinguale).' },
  { id: 'cn8', num: 'VIII', name_it: 'Nervo Vestibolococleare', name_la: 'Nervus vestibulocochlearis', type: 'Sensitivo speciale', foramenId: 'meato_acustico_int', boneId: 'temporal', meshRe: /vestibulocochlear nerve/i, summary: 'Udito (componente cocleare) ed equilibrio (componente vestibolare) nella rocca petrosa dell’osso temporale.' },
  { id: 'cn9', num: 'IX', name_it: 'Nervo Glossofaringeo', name_la: 'Nervus glossopharyngeus', type: 'Misto + Parasimpatico', foramenId: 'foro_giugulare', boneId: 'occipital', meshRe: /glossopharyngeal nerve/i, summary: 'Sensibilità e gusto del terzo posteriore della lingua, faringe, riflesso faringeo e secrezione della ghiandola parotide.' },
  { id: 'cn10', num: 'X', name_it: 'Nervo Vago', name_la: 'Nervus vagus', type: 'Misto + Parasimpatico', foramenId: 'foro_giugulare', boneId: 'occipital', meshRe: /vagus nerve/i, summary: 'Esce dal foro giugulare: fonazione (laringe), deglutizione e principale controllo parasimpatico di cuore, polmoni e visceri addominali.' },
  { id: 'cn11', num: 'XI', name_it: 'Nervo Accessorio', name_la: 'Nervus accessorius', type: 'Motorio puro', foramenId: 'foro_giugulare', boneId: 'occipital', meshRe: /accessory nerve/i, summary: 'Innerva i muscoli sternocleidomastoideo (rotazione del capo) e trapezio (elevazione della spalla).' },
  { id: 'cn12', num: 'XII', name_it: 'Nervo Ipoglosso', name_la: 'Nervus hypoglossus', type: 'Motorio puro', foramenId: 'canale_ipoglosso', boneId: 'occipital', meshRe: /hypoglossal nerve/i, summary: 'Esce dal canale dell’ipoglosso nell’occipitale: governa tutti i movimenti della lingua (parola e deglutizione).' }
];

// Extra meshes belonging to skull (teeth, sinuses, ossicles, nasal cartilages, TMJ ligaments)
const SKULL_EXTRA_RE = /incus|malleus|stapes|cells of ethmoid|sinus of frontal|sinus of sphenoid|nasal septal cartilage|canine|incisor|premolar|molar|tooth|temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i;
const SKULL_TEETH_RE = /canine|incisor|premolar|molar|tooth/i;
const SKULL_TMJ_RE = /temporomandibular|sphenomandibular|stylomandibular|stylohyoid|pterygospinous/i;
const normMeshKey = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

const CALVARIA_NORM = new Set(['Frontal bone', 'Parietal bone.l', 'Parietal bone.r'].map(normMeshKey));
const RIGHT_HEMI_NORM = new Set([
  'Parietal bone.r', 'Temporal bone.r', 'Maxilla.r', 'Zygomatic bone.r',
  'Nasal bone.r', 'Lacrimal bone.r', 'Palatine bone.r', 'Inferior nasal concha bone.r',
  'Anterior cells of ethmoid bone.r', 'Middle cells of ethmoid bone.r', 'Posterior cells of ethmoid bone.r',
  'Lateral process of nasal septal cartilage.r'
].map(normMeshKey));
const RIGHT_BONE_MESH_NORM = new Set(
  SKULL_BONES.flatMap(b => b.meshes.filter(m => m.endsWith('.r')).map(normMeshKey))
);

// ============================================================================
// SKULL STUDIO CONTROLLER CLASS
// ============================================================================
export class SkullStudioController {
  constructor(deps) {
    this.scene = deps.scene;
    this.camera = deps.camera;
    this.controls = deps.controls;
    this.state = deps.state;
    this.animateCameraTo = deps.animateCameraTo;
    this.syncSceneVisibility = deps.syncSceneVisibility;
    this.wakeRenderLoop = deps.wakeRenderLoop;
    this.showToast = deps.showToast;
    this.openFullAnastasi = deps.openFullAnastasi;
    this.deselectObject = deps.deselectObject;
    this.ensureSystemLoaded = deps.ensureSystemLoaded || (() => Promise.resolve());

    this.active = false;
    this.colorCoded = true;
    this.explodeAmount = 0; // 0..1
    this.showTeeth = true;
    this.showTMJ = true;
    this.showAllSutures = false;
    this.showCranialNerves = false;
    this.showSkullMuscles = false;
    this.showSkullArteries = false;
    this.showSkullVeins = false;
    this.showSkullNervesLayer = false;
    this.cutMode = 'none'; // 'none' | 'endocranial' | 'sagittal'
    this.neighborsOnly = false;

    this.activeTab = 'sutures'; // 'sutures' | 'bones' | 'foramina' | 'points'
    this.foraminaSubMode = 'foramina'; // 'foramina' | 'nerves'
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;

    this.boneById = new Map(SKULL_BONES.map(b => [b.id, b]));
    this.sutureById = new Map(SKULL_SUTURES.map(s => [s.id, s]));
    this.pointById = new Map(CRANIOMETRIC_POINTS.map(p => [p.id, p]));
    this.foramenById = new Map(SKULL_FORAMINA.map(f => [f.id, f]));
    this.nerveById = new Map(CRANIAL_NERVES.map(n => [n.id, n]));
    this.cranialNerveMeshes = new Map();
    this.allCranialNerveMeshes = new Set();
    this.nerveSavedMaterials = new Map();
    this.nerveStudioMaterials = new Map();

    this.meshNameToBoneId = new Map();
    SKULL_BONES.forEach(b => {
      b.meshes.forEach(m => this.meshNameToBoneId.set(normMeshKey(m), b.id));
    });

    // Runtime mesh maps populated on indexSkullMeshes()
    this.boneMeshes = new Map(); // boneId -> THREE.Mesh[]
    this.meshByName = new Map(); // exact mesh name -> THREE.Mesh
    this.allSkullMeshes = new Set();
    this.teethMeshes = new Set();
    this.tmjMeshes = new Set();
    this.skullMuscleMeshes = new Set();
    this.skullArteryMeshes = new Set();
    this.skullVeinMeshes = new Set();
    this.skullNerveExtraMeshes = new Set();
    this.selectedExtraMesh = null;
    this.selectedExtraOrigMat = null;
    this.hiddenExtraMeshes = new Set();
    this.originalPositions = new Map(); // mesh -> THREE.Vector3
    this.skullMaterials = new Map(); // mesh -> THREE.MeshStandardMaterial (cloned for skull studio)
    this.savedBaseMaterials = new Map(); // mesh -> original material before entering skull mode

    this.skullCenter = new THREE.Vector3(0, 1.595, 0.015);
    this.sutureCache = new Map(); // sutureId -> { positions: Float32Array, midpoint: THREE.Vector3 }
    this.pointCache = new Map(); // pointId -> THREE.Vector3

    this.overlayGroup = new THREE.Group();
    this.overlayGroup.name = 'SkullStudioOverlayHelper';
    this.overlayGroup.visible = false;
    this.scene.add(this.overlayGroup);

    this.glowSpriteTexture = this._createGlowTexture();
    this.activeSutureObject = null;
    this.allSuturesObject = null;
    this.activePointMarker = null;
    this.activePointWorldPos = null;

    this._uiBound = false;
  }

  _createGlowTexture() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    // Subtle dark outer halo for crisp contrast against bright colored bones
    const g = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.32, 'rgba(255,230,70,1)');
    g.addColorStop(0.58, 'rgba(245,158,11,0.92)');
    g.addColorStop(0.78, 'rgba(17,17,20,0.55)');
    g.addColorStop(1, 'rgba(17,17,20,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.needsUpdate = true;
    return tex;
  }

  indexSkullMeshes() {
    this.boneMeshes.clear();
    this.meshByName.clear();
    this.allSkullMeshes.clear();
    this.teethMeshes.clear();
    this.tmjMeshes.clear();

    SKULL_BONES.forEach(b => this.boneMeshes.set(b.id, []));

    const skullBox = new THREE.Box3();
    let boxInit = false;

    this.scene.traverse(node => {
      if (!node.isMesh) return;
      const rawName = node.userData?.canonicalName || node.name || '';
      const norm = normMeshKey(rawName) || normMeshKey(node.name);
      const sys = node.userData?.system;
      if (sys !== 'skeletal' && sys !== 'joints') return;

      const boneId = this.meshNameToBoneId.get(norm) || this.meshNameToBoneId.get(normMeshKey(node.name));
      if (boneId) {
        this.boneMeshes.get(boneId).push(node);
        this.meshByName.set(norm, node);
        this.meshByName.set(normMeshKey(node.name), node);
        this.allSkullMeshes.add(node);
        if (!this.originalPositions.has(node)) {
          this.originalPositions.set(node, node.position.clone());
        }
        node.updateMatrixWorld(true);
        if (node.geometry) {
          if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
          const b = node.geometry.boundingBox.clone().applyMatrix4(node.matrixWorld);
          if (!boxInit) { skullBox.copy(b); boxInit = true; }
          else skullBox.union(b);
        }
      } else if (SKULL_EXTRA_RE.test(rawName) || SKULL_EXTRA_RE.test(node.name)) {
        this.meshByName.set(norm, node);
        this.meshByName.set(normMeshKey(node.name), node);
        this.allSkullMeshes.add(node);
        if (!this.originalPositions.has(node)) {
          this.originalPositions.set(node, node.position.clone());
        }
        if (SKULL_TEETH_RE.test(rawName) || SKULL_TEETH_RE.test(node.name)) this.teethMeshes.add(node);
        if (SKULL_TMJ_RE.test(rawName) || SKULL_TMJ_RE.test(node.name)) this.tmjMeshes.add(node);
      }
    });

    if (boxInit) {
      skullBox.getCenter(this.skullCenter);
    }

    console.log(`[Skull Studio] Indicizzate ${this.allSkullMeshes.size} mesh craniche. Centro:`, this.skullCenter.toArray().map(n => n.toFixed(3)));
    this.indexCranialNerves();
  }

  indexCranialNerves() {
    this.cranialNerveMeshes.clear();
    this.allCranialNerveMeshes.clear();
    CRANIAL_NERVES.forEach(n => this.cranialNerveMeshes.set(n.id, []));

    this.scene.traverse(node => {
      if (!node.isMesh) return;
      if (node.userData?.system !== 'nervous') return;
      const nm = (node.userData?.canonicalName || node.name || '').replace(/_/g, ' ');
      if (/nucleus/i.test(nm)) return;
      for (const cn of CRANIAL_NERVES) {
        if (cn.meshRe.test(nm)) {
          this.cranialNerveMeshes.get(cn.id).push(node);
          this.allCranialNerveMeshes.add(node);
          if (!this.nerveSavedMaterials.has(node)) {
            this.nerveSavedMaterials.set(node, node.material);
          }
          if (!this.nerveStudioMaterials.has(node)) {
            const m = node.material.clone();
            m.side = THREE.DoubleSide;
            this.nerveStudioMaterials.set(node, m);
          }
          break;
        }
      }
    });
  }

  // --- EXACT 3D SUTURE SEAM COMPUTATION USING BVH ---
  computeSutureGeometry(suture) {
    if (this.sutureCache.has(suture.id)) {
      return this.sutureCache.get(suture.id);
    }

    this.scene.updateMatrixWorld(true);
    const pairs = suture.exactMeshPairs || [];
    const pts = [];
    const tmpWorld = new THREE.Vector3();
    const tmpLocalB = new THREE.Vector3();
    const invMatB = new THREE.Matrix4();
    const hitTarget = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };

    // Threshold in meters (generous 6.5mm contact band to guarantee complete suture capture)
    const threshold = suture.id === 'tmj' ? 0.011 : 0.0068;

    for (const [nameA, nameB] of pairs) {
      const meshA = this.meshByName.get(normMeshKey(nameA));
      const meshB = this.meshByName.get(normMeshKey(nameB));
      if (!meshA || !meshB || !meshA.geometry || !meshB.geometry?.boundsTree) continue;

      meshA.updateMatrixWorld(true);
      meshB.updateMatrixWorld(true);
      invMatB.copy(meshB.matrixWorld).invert();

      const posAttr = meshA.geometry.attributes.position;
      const count = posAttr.count;
      const step = count > 2500 ? 2 : 1;

      for (let i = 0; i < count; i += step) {
        tmpWorld.fromBufferAttribute(posAttr, i).applyMatrix4(meshA.matrixWorld);
        tmpLocalB.copy(tmpWorld).applyMatrix4(invMatB);

        const res = meshB.geometry.boundsTree.closestPointToPoint(tmpLocalB, hitTarget);
        if (res) {
          // Convert closest point back to world to measure true world distance (important because of mirrored scale)
          const closestWorld = res.point.clone().applyMatrix4(meshB.matrixWorld);
          if (closestWorld.distanceTo(tmpWorld) <= threshold) {
            // Midpoint between A and B surface right on the seam
            const midX = (tmpWorld.x + closestWorld.x) * 0.5;
            const midY = (tmpWorld.y + closestWorld.y) * 0.5;
            const midZ = (tmpWorld.z + closestWorld.z) * 0.5;
            pts.push(midX, midY, midZ);
          }
        }
      }
    }

    // Spatial deduplication (2.2mm grid) so beads look smooth and evenly spaced
    const dedup = [];
    const seen = new Set();
    const cell = 0.0022;
    const mid = new THREE.Vector3();
    for (let i = 0; i < pts.length; i += 3) {
      const x = pts[i], y = pts[i + 1], z = pts[i + 2];
      const key = `${Math.round(x / cell)},${Math.round(y / cell)},${Math.round(z / cell)}`;
      if (!seen.has(key)) {
        seen.add(key);
        dedup.push(x, y, z);
        mid.x += x;
        mid.y += y;
        mid.z += z;
      }
    }

    const ptCount = dedup.length / 3;
    if (ptCount > 0) {
      mid.divideScalar(ptCount);
    } else {
      mid.copy(this.skullCenter);
    }

    const result = {
      positions: new Float32Array(dedup),
      midpoint: mid,
      count: ptCount
    };
    this.sutureCache.set(suture.id, result);
    return result;
  }

  computeCraniometricPoint(pointDef) {
    if (this.pointCache.has(pointDef.id)) {
      return this.pointCache.get(pointDef.id);
    }
    this.scene.updateMatrixWorld(true);
    const meshes = pointDef.bones.map(n => this.meshByName.get(normMeshKey(n))).filter(Boolean);
    if (meshes.length < 2) {
      return this.skullCenter.clone();
    }

    // For cranial fossae, compute centroid of the listed bones slightly shifted up
    if (pointDef.id.startsWith('fossa_')) {
      const c = new THREE.Vector3();
      let n = 0;
      meshes.forEach(m => {
        m.updateMatrixWorld(true);
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        const bc = new THREE.Vector3();
        b.getCenter(bc);
        c.add(bc);
        n++;
      });
      if (n > 0) c.divideScalar(n);
      if (pointDef.id === 'fossa_ant') c.set(0, 1.605, 0.055);
      if (pointDef.id === 'fossa_med') c.set(0, 1.585, 0.015);
      if (pointDef.id === 'fossa_post') c.set(0, 1.565, -0.040);
      this.pointCache.set(pointDef.id, c);
      return c;
    }

    // Find vertex on mesh[0] minimizing max distance to all other meshes in pointDef.bones!
    const m0 = meshes[0];
    const others = meshes.slice(1).filter(m => m.geometry?.boundsTree);
    m0.updateMatrixWorld(true);
    const invMats = others.map(m => {
      m.updateMatrixWorld(true);
      return m.matrixWorld.clone().invert();
    });

    const posAttr = m0.geometry.attributes.position;
    const tmpW = new THREE.Vector3();
    const tmpL = new THREE.Vector3();
    const hitTarget = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };

    let bestScore = Infinity;
    let bestPt = this.skullCenter.clone();
    const step = posAttr.count > 2000 ? 2 : 1;

    for (let i = 0; i < posAttr.count; i += step) {
      tmpW.fromBufferAttribute(posAttr, i).applyMatrix4(m0.matrixWorld);
      let maxD = 0;
      for (let j = 0; j < others.length; j++) {
        tmpL.copy(tmpW).applyMatrix4(invMats[j]);
        const res = others[j].geometry.boundsTree.closestPointToPoint(tmpL, hitTarget);
        if (!res) { maxD = Infinity; break; }
        const cw = res.point.clone().applyMatrix4(others[j].matrixWorld);
        const d = cw.distanceTo(tmpW);
        if (d > maxD) maxD = d;
      }
      // Prefer outermost (ectocranial) vertex among ties
      const radialDist = tmpW.distanceTo(this.skullCenter);
      const score = maxD - radialDist * 0.015;
      if (score < bestScore) {
        bestScore = score;
        bestPt.copy(tmpW);
      }
    }

    this.pointCache.set(pointDef.id, bestPt);
    return bestPt;
  }

  // --- ENTER / EXIT SKULL STUDIO ---
  enter() {
    if (this.active) return;
    if (this.allSkullMeshes.size === 0) {
      this.indexSkullMeshes();
    }

    this.deselectObject(true);
    this.active = true;
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this.showCranialNerves = false;
    this.showSkullMuscles = false;
    this.showSkullArteries = false;
    this.showSkullVeins = false;
    this.showSkullNervesLayer = false;
    this._clearExtraSelection();
    this.hiddenExtraMeshes.clear();
    this.cutMode = 'none';
    this.explodeAmount = 0;
    this.neighborsOnly = false;

    const regBanner = document.getElementById('region-isolation-banner');
    if (regBanner) regBanner.style.display = 'none';

    // Clone dedicated materials for all skull meshes so we never mutate shared materials
    this.allSkullMeshes.forEach(mesh => {
      if (!this.savedBaseMaterials.has(mesh)) {
        this.savedBaseMaterials.set(mesh, mesh.material);
      }
      if (!this.skullMaterials.has(mesh)) {
        const clone = mesh.material.clone();
        clone.side = THREE.DoubleSide;
        this.skullMaterials.set(mesh, clone);
      }
      mesh.material = this.skullMaterials.get(mesh);
    });

    this.overlayGroup.visible = true;
    document.body.classList.add('skull-mode');

    // Update mode switcher UI + ARIA
    const bodyTab = document.getElementById('mode-btn-body');
    const skullTab = document.getElementById('mode-btn-skull');
    bodyTab?.classList.remove('active');
    bodyTab?.setAttribute('aria-selected', 'false');
    skullTab?.classList.add('active');
    skullTab?.setAttribute('aria-selected', 'true');

    // Reset slider UI
    const slider = document.getElementById('skull-explode-slider');
    const sliderVal = document.getElementById('skull-explode-val');
    if (slider) slider.value = '0';
    if (sliderVal) sliderVal.textContent = '0%';

    this._syncControlButtonsUI();
    this.renderPanelLists();
    this.renderDetailCard();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();

    // Smooth camera frame on skull (anterior-lateral 3/4 view)
    this.setSkullCamera('front-34');
    this.showToast(this._isEn()
      ? 'Skull Studio active — explore sutures & bone relations'
      : 'Studio Cranio attivo — esplora suture e rapporti ossei');
  }

  exit() {
    if (!this.active) return;
    this.active = false;
    this.explodeAmount = 0;
    this.cutMode = 'none';
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this.showCranialNerves = false;
    this.showSkullMuscles = false;
    this.showSkullArteries = false;
    this.showSkullVeins = false;
    this.showSkullNervesLayer = false;
    this._clearExtraSelection();
    this.hiddenExtraMeshes.clear();

    this.allCranialNerveMeshes.forEach(mesh => {
      const saved = this.nerveSavedMaterials.get(mesh);
      if (saved) mesh.material = saved;
    });

    // Restore exact original positions & materials
    this.allSkullMeshes.forEach(mesh => {
      const origPos = this.originalPositions.get(mesh);
      if (origPos) {
        mesh.position.copy(origPos);
        mesh.updateMatrix();
        mesh.updateMatrixWorld(true);
      }
      const savedMat = this.savedBaseMaterials.get(mesh);
      if (savedMat) {
        mesh.material = savedMat;
      }
    });

    this._clearSutureVisuals();
    this._clearPointMarker();
    this.overlayGroup.visible = false;
    document.body.classList.remove('skull-mode');

    const bodyTab = document.getElementById('mode-btn-body');
    const skullTab = document.getElementById('mode-btn-skull');
    bodyTab?.classList.add('active');
    bodyTab?.setAttribute('aria-selected', 'true');
    skullTab?.classList.remove('active');
    skullTab?.setAttribute('aria-selected', 'false');

    this.syncSceneVisibility();
    this.wakeRenderLoop(30);
  }

  _indexSkullExtraLayers() {
    this.skullMuscleMeshes.clear();
    this.skullArteryMeshes.clear();
    this.skullVeinMeshes.clear();
    this.skullNerveExtraMeshes.clear();

    const veinRe = /(vein|vena|venous|sinus|jugular|petrosal|cavernous|sigmoid|transverse|sagittal|straight|occipital sinus|pterygoid plexus|emissary|diploic)/i;
    const tmpBox = new THREE.Box3();
    const tmpCenter = new THREE.Vector3();

    this.scene.traverse(node => {
      if (!node.isMesh || !node.geometry) return;
      const ud = node.userData || {};
      if (ud.isFascia || ud.isOriginInsertion || ud.isLymphatic) return;
      const sys = ud.system;
      if (sys !== 'muscular' && sys !== 'cardiovascular' && sys !== 'nervous') return;

      node.updateWorldMatrix(true, false);
      if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
      tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
      tmpBox.getCenter(tmpCenter);

      // Volume anatomico cranio-facciale + collo superiore
      const inHead = (tmpCenter.y >= 1.43 && tmpCenter.y <= 1.76 && Math.abs(tmpCenter.x) <= 0.16 && tmpCenter.z >= -0.15 && tmpCenter.z <= 0.15);
      if (!inHead) return;

      const raw = (ud.canonicalName || node.name || '').replace(/_/g, ' ');
      if (sys === 'muscular') {
        this.skullMuscleMeshes.add(node);
      } else if (sys === 'cardiovascular') {
        if (veinRe.test(raw)) this.skullVeinMeshes.add(node);
        else this.skullArteryMeshes.add(node);
      } else if (sys === 'nervous') {
        // Escludi encefalo/bulbi oculari dal livello Nervi per mostrare in modo pulito i nervi cranici e periferici
        if (!/(brain|cerebr|cerebell|cortex|gyrus|sulcus|ventricle|thalamus|hippocampus|amygdala|corpus callosum|fornix|pons|medulla oblongata|eyeball|cornea|sclera|lens|iris|retina|vitreous|choroid|dura mater|pia mater|arachnoid)/i.test(raw)) {
          this.skullNerveExtraMeshes.add(node);
        }
      }
    });
  }

  // --- VISIBILITY CHECK CALLED BY MASTER syncSceneVisibility ---
  isMeshVisibleInSkullMode(mesh) {
    if (this.hiddenExtraMeshes.has(mesh)) return false;
    if (this.showSkullMuscles && this.skullMuscleMeshes.has(mesh)) return true;
    if (this.showSkullArteries && this.skullArteryMeshes.has(mesh)) return true;
    if (this.showSkullVeins && this.skullVeinMeshes.has(mesh)) return true;
    if (this.showSkullNervesLayer && (this.skullNerveExtraMeshes.has(mesh) || this.allCranialNerveMeshes.has(mesh))) return true;

    if (this.allCranialNerveMeshes.has(mesh)) {
      if (this.showCranialNerves) return true;
      if (this.selectedNerveId) {
        return (this.cranialNerveMeshes.get(this.selectedNerveId) || []).includes(mesh);
      }
      if (this.selectedForamenId) {
        const f = this.foramenById.get(this.selectedForamenId);
        if (f && f.nerves) {
          return f.nerves.some(nid => (this.cranialNerveMeshes.get(nid) || []).includes(mesh));
        }
      }
      return false;
    }

    if (!this.allSkullMeshes.has(mesh)) return false;

    if (this.teethMeshes.has(mesh) && !this.showTeeth) return false;
    if (this.tmjMeshes.has(mesh) && !this.showTMJ) return false;

    const norm = normMeshKey(mesh.userData?.canonicalName || mesh.name);

    // Cut modes
    if (this.cutMode === 'endocranial' && CALVARIA_NORM.has(norm)) {
      return false;
    }
    if (this.cutMode === 'sagittal' && RIGHT_HEMI_NORM.has(norm)) {
      return false;
    }

    // Neighbors-only filter when a bone is selected
    if (this.neighborsOnly && this.selectedBoneId) {
      const bone = this.boneById.get(this.selectedBoneId);
      const meshBoneId = this.meshNameToBoneId.get(norm);
      if (!meshBoneId) return false;
      if (meshBoneId !== this.selectedBoneId && !(bone?.articulatesWith || []).includes(meshBoneId)) {
        return false;
      }
    }

    return true;
  }

  // --- MATERIALS, COLOR-CODING, HIGHLIGHTS & EXPLODE ---
  applySkullMaterialsAndPositions() {
    if (!this.active) return;

    const selectedBone = this.selectedBoneId ? this.boneById.get(this.selectedBoneId) : null;
    const neighborSet = new Set(selectedBone ? selectedBone.articulatesWith : []);
    const selectedSuture = this.selectedSutureId ? this.sutureById.get(this.selectedSutureId) : null;
    const selectedPoint = this.selectedPointId ? this.pointById.get(this.selectedPointId) : null;
    const selectedForamen = this.selectedForamenId ? this.foramenById.get(this.selectedForamenId) : null;
    const selectedNerve = this.selectedNerveId ? this.nerveById.get(this.selectedNerveId) : null;
    const activeNerveBoneId = selectedForamen?.boneId || selectedNerve?.boneId || null;

    const highlightedNerveIds = new Set(
      selectedNerve ? [selectedNerve.id] : (selectedForamen ? (selectedForamen.nerves || []) : [])
    );
    this.allCranialNerveMeshes.forEach(mesh => {
      const mat = this.nerveStudioMaterials.get(mesh);
      if (!mat) return;
      mesh.material = mat;
      const isHighlighted = [...highlightedNerveIds].some(nid => (this.cranialNerveMeshes.get(nid) || []).includes(mesh));
      if (isHighlighted || highlightedNerveIds.size === 0) {
        mat.color.setHex(0xFACC15);
        if (mat.emissive) {
          mat.emissive.setHex(0xF59E0B);
          mat.emissiveIntensity = isHighlighted ? 0.55 : 0.25;
        }
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.depthWrite = true;
      } else {
        mat.color.setHex(0x94A3B8);
        if (mat.emissive) mat.emissiveIntensity = 0;
        mat.transparent = true;
        mat.opacity = 0.22;
        mat.depthWrite = false;
      }
      mat.needsUpdate = true;
    });

    const sutureSetA = new Set(selectedSuture ? selectedSuture.bonesA : []);
    const sutureSetB = new Set(selectedSuture ? selectedSuture.bonesB : []);
    const pointBoneNorms = new Set(selectedPoint ? selectedPoint.bones.map(normMeshKey) : []);
    const splitNormA = selectedSuture?.singleBoneSplit ? normMeshKey(selectedSuture.singleBoneSplit[0]) : null;
    const splitNormB = selectedSuture?.singleBoneSplit ? normMeshKey(selectedSuture.singleBoneSplit[1]) : null;

    const boneNaturalColor = new THREE.Color(0xE8DEC8);
    const toothColor = new THREE.Color(0xF8F5EE);
    const tmjColor = new THREE.Color(0x7DD3FC);

    const maxExplodeMeters = 0.068; // ~6.8 cm clean museum-style exploded skull

    this.allSkullMeshes.forEach(mesh => {
      const mat = this.skullMaterials.get(mesh);
      const origPos = this.originalPositions.get(mesh);
      const norm = normMeshKey(mesh.userData?.canonicalName || mesh.name);
      const boneId = this.meshNameToBoneId.get(norm);
      const boneDef = boneId ? this.boneById.get(boneId) : null;

      // 1. Explode position
      if (origPos) {
        if (this.explodeAmount > 0.001) {
          let dir;
          if (boneDef) {
            const sideSign = RIGHT_BONE_MESH_NORM.has(norm) ? -1 : 1;
            dir = new THREE.Vector3(
              boneDef.explodeDir[0] * sideSign,
              boneDef.explodeDir[1],
              boneDef.explodeDir[2]
            );
          } else if (this.teethMeshes.has(mesh)) {
            const isLower = norm.includes('lower');
            const sideSign = norm.endsWith('r') ? -1 : 1;
            dir = isLower
              ? new THREE.Vector3(0, -0.95, 0.55)
              : new THREE.Vector3(0.42 * sideSign, -0.35, 0.85);
          } else if (this.tmjMeshes.has(mesh)) {
            const sideSign = norm.endsWith('r') ? -1 : 1;
            dir = new THREE.Vector3(0.70 * sideSign, -0.35, 0.15);
          } else {
            dir = origPos.clone().sub(this.skullCenter).normalize();
          }
          mesh.position.copy(origPos).addScaledVector(dir, this.explodeAmount * maxExplodeMeters);
        } else {
          mesh.position.copy(origPos);
        }
        mesh.updateMatrix();
        mesh.updateMatrixWorld(true);
      }

      if (!mat) return;

      // 2. Color & Opacity based on mode (Suture focus / Bone relationships / Craniometric point / Overview)
      let baseCol = boneNaturalColor;
      if (this.teethMeshes.has(mesh)) {
        baseCol = toothColor;
      } else if (this.tmjMeshes.has(mesh)) {
        baseCol = tmjColor;
      } else if (this.colorCoded && boneDef) {
        baseCol = new THREE.Color(boneDef.color);
      }

      let targetOpacity = 1.0;
      let targetEmissive = 0x000000;
      let targetEmissiveInt = 0.0;

      if (selectedSuture) {
        // Highlight ONLY the two articulating bones in high-contrast pair!
        let isA = false;
        let isB = false;
        if (splitNormA && splitNormB) {
          isA = norm === splitNormA;
          isB = norm === splitNormB;
        } else {
          isA = boneId && sutureSetA.has(boneId);
          isB = boneId && sutureSetB.has(boneId);
        }

        if (isA) {
          baseCol = new THREE.Color('#F59E0B'); // Warm Amber
          targetEmissive = 0xF59E0B;
          targetEmissiveInt = 0.18;
          targetOpacity = 1.0;
        } else if (isB) {
          baseCol = new THREE.Color('#38BDF8'); // Vivid Cyan
          targetEmissive = 0x38BDF8;
          targetEmissiveInt = 0.18;
          targetOpacity = 1.0;
        } else if (selectedSuture.id === 'tmj' && this.tmjMeshes.has(mesh)) {
          baseCol = new THREE.Color('#10B981');
          targetEmissive = 0x10B981;
          targetEmissiveInt = 0.25;
          targetOpacity = 0.95;
        } else {
          targetOpacity = 0.11;
        }
      } else if (selectedBone) {
        if (boneId === this.selectedBoneId) {
          baseCol = new THREE.Color(selectedBone.color);
          targetEmissive = baseCol.getHex();
          targetEmissiveInt = 0.30;
          targetOpacity = 1.0;
        } else if (boneId && neighborSet.has(boneId)) {
          if (!this.colorCoded) {
            baseCol = new THREE.Color('#7DD3FC');
          }
          targetEmissive = 0x38BDF8;
          targetEmissiveInt = 0.08;
          targetOpacity = 0.92;
        } else {
          targetOpacity = 0.10;
        }
      } else if (activeNerveBoneId) {
        if (boneId === activeNerveBoneId) {
          targetEmissive = 0x38BDF8;
          targetEmissiveInt = 0.16;
          targetOpacity = 0.88;
        } else {
          targetOpacity = 0.16;
        }
      } else if (selectedPoint) {
        if (pointBoneNorms.has(norm)) {
          targetEmissive = 0xF59E0B;
          targetEmissiveInt = 0.16;
          targetOpacity = 1.0;
        } else {
          targetOpacity = 0.22;
        }
      } else {
        targetOpacity = 1.0;
      }

      mat.color.copy(baseCol);
      if (mat.emissive) {
        mat.emissive.setHex(targetEmissive);
        mat.emissiveIntensity = targetEmissiveInt;
      }
      mat.transparent = targetOpacity < 0.99;
      mat.opacity = targetOpacity;
      mat.depthWrite = targetOpacity >= 0.99;
      mat.roughness = this.colorCoded ? 0.50 : 0.62;
      mat.metalness = 0.04;
      mat.needsUpdate = true;
    });

    // Update suture overlay visibility when exploded (hide seam lines if heavily exploded so they don't float mid-air)
    if (this.activeSutureObject) {
      this.activeSutureObject.visible = this.explodeAmount < 0.06;
    }
    if (this.allSuturesObject) {
      this.allSuturesObject.visible = this.showAllSutures && !this.selectedSutureId && this.explodeAmount < 0.06;
    }

    this.wakeRenderLoop(25);
  }

  // --- SELECTION HANDLERS ---
  selectSuture(sutureId) {
    const suture = this.sutureById.get(sutureId);
    if (!suture) return;
    window.__vesalioTrackSelection?.();

    this.selectedSutureId = sutureId;
    this.selectedBoneId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this._clearPointMarker();

    // Auto-switch view for deep internal sutures if needed
    if (suture.suggestEndocranial && this.cutMode !== 'endocranial') {
      this.cutMode = 'endocranial';
    } else if (suture.suggestSagittal && this.cutMode !== 'sagittal') {
      this.cutMode = 'sagittal';
    } else if (!suture.suggestEndocranial && !suture.suggestSagittal && this.cutMode !== 'none') {
      this.cutMode = 'none';
    }

    // Temporarily ensure positions are unexploded to compute true seam
    const prevExplode = this.explodeAmount;
    if (prevExplode > 0.001) {
      this.setExplode(0, false);
    }

    const seam = this.computeSutureGeometry(suture);
    this._renderActiveSutureSeam(seam);

    this._syncControlButtonsUI();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();

    // Frame camera straight onto the suture!
    const target = seam.count > 0 ? seam.midpoint.clone() : this.skullCenter.clone();
    const off = new THREE.Vector3(...(suture.cameraOffset || [0.22, 0.10, 0.22]));
    const camPos = target.clone().add(off);
    this.animateCameraTo(target, off.length(), camPos);
    this.showToast(`${this._sutureName(suture)} (${this._sutureType(suture)})`);
  }

  selectBone(boneId, frameCamera = true) {
    const bone = this.boneById.get(boneId);
    if (!bone) return;
    window.__vesalioTrackSelection?.();

    this.selectedBoneId = boneId;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this._clearSutureVisuals();
    this._clearPointMarker();

    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();

    if (frameCamera) {
      const meshes = this.boneMeshes.get(boneId) || [];
      if (meshes.length > 0) {
        const box = new THREE.Box3();
        meshes.forEach(m => {
          m.updateMatrixWorld(true);
          if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
          box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
        });
        const center = new THREE.Vector3();
        box.getCenter(center);
        const dir = center.clone().sub(this.skullCenter);
        if (dir.lengthSq() < 0.0001) dir.set(0.18, 0.08, 0.28);
        dir.normalize();
        const camPos = center.clone().add(dir.multiplyScalar(0.32));
        this.animateCameraTo(center, 0.32, camPos);
      }
    }

    const nCount = bone.articulatesWith.length;
    this.showToast(this._isEn()
      ? `${this._boneName(bone)} — articulates with ${nCount} ${nCount === 1 ? 'bone group' : 'bone groups'}`
      : `${bone.name_it} — si articola con ${nCount} ${nCount === 1 ? 'gruppo osseo' : 'gruppi ossei'}`);
  }

  selectCraniometricPoint(pointId) {
    const ptDef = this.pointById.get(pointId);
    if (!ptDef) return;
    window.__vesalioTrackSelection?.();

    this.selectedPointId = pointId;
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this._clearSutureVisuals();

    if (ptDef.viewMode === 'endocranial') {
      this.cutMode = 'endocranial';
    } else if (this.cutMode !== 'none') {
      this.cutMode = 'none';
    }

    if (this.explodeAmount > 0.001) {
      this.setExplode(0, false);
    }

    const worldPos = this.computeCraniometricPoint(ptDef);
    this._renderPointMarker(worldPos, ptDef.name_it);

    this._syncControlButtonsUI();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();

    const off = new THREE.Vector3(...(ptDef.cameraOffset || [0.22, 0.12, 0.22]));
    const camPos = worldPos.clone().add(off);
    this.animateCameraTo(worldPos, off.length(), camPos);
    this.showToast(this._isEn() ? `Craniometric point: ${this._pointName(ptDef)}` : `Punto craniometrico: ${ptDef.name_it}`);
  }

  async selectForamen(foramenId) {
    const f = this.foramenById.get(foramenId);
    if (!f) return;
    window.__vesalioTrackSelection?.();

    await this.ensureSystemLoaded('nervous');
    this.indexCranialNerves();

    this.selectedForamenId = foramenId;
    this.selectedNerveId = null;
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this._clearSutureVisuals();
    this._clearPointMarker();

    if (this.explodeAmount > 0.001) this.setExplode(0, false);
    this.cutMode = 'endocranial';

    this._syncControlButtonsUI();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();

    const target = this.skullCenter.clone();
    const off = new THREE.Vector3(...(f.cameraOffset || [0.05, 0.28, 0.02]));
    this.animateCameraTo(target, off.length(), target.clone().add(off));
    this.showToast(`${this._foramenName(f)} (${this._fossaName(f.fossa)})`);
  }

  async selectCranialNerve(nerveId) {
    const n = this.nerveById.get(nerveId);
    if (!n) return;
    window.__vesalioTrackSelection?.();

    await this.ensureSystemLoaded('nervous');
    this.indexCranialNerves();

    this.selectedNerveId = nerveId;
    this.selectedForamenId = null;
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this._clearSutureVisuals();
    this._clearPointMarker();

    if (this.explodeAmount > 0.001) this.setExplode(0, false);
    this.cutMode = 'endocranial';

    this._syncControlButtonsUI();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();

    const f = this.foramenById.get(n.foramenId);
    const target = this.skullCenter.clone();
    const off = new THREE.Vector3(...(f?.cameraOffset || [0.16, 0.24, 0.16]));
    this.animateCameraTo(target, off.length(), target.clone().add(off));
    this.showToast(`${n.num} · ${this._nerveName(n)}`);
  }

  _clearExtraSelection() {
    if (this.selectedExtraMesh && this.selectedExtraOrigMat) {
      this.selectedExtraMesh.material = this.selectedExtraOrigMat;
    }
    this.selectedExtraMesh = null;
    this.selectedExtraOrigMat = null;
  }

  clearSelection() {
    this._clearExtraSelection();
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
    this.selectedForamenId = null;
    this.selectedNerveId = null;
    this.neighborsOnly = false;
    this._clearSutureVisuals();
    this._clearPointMarker();
    this._syncControlButtonsUI();
    this.applySkullMaterialsAndPositions();
    this.syncSceneVisibility();
    this.renderPanelLists();
    this.renderDetailCard();
  }

  handleMeshClick(mesh) {
    if (!this.active || !mesh) return false;
    const boneId = this.meshNameToBoneId.get(normMeshKey(mesh.userData?.canonicalName || mesh.name));
    if (boneId) {
      this._clearExtraSelection();
      this.setTab('bones');
      this.selectBone(boneId, false);
      return true;
    }
    // Click su Muscoli / Arterie / Vene / Nervi sovrapposti al Cranio
    if (this.skullMuscleMeshes.has(mesh) || this.skullArteryMeshes.has(mesh) || this.skullVeinMeshes.has(mesh) || this.skullNerveExtraMeshes.has(mesh) || this.allCranialNerveMeshes.has(mesh)) {
      this._clearExtraSelection();
      this.selectedBoneId = null;
      this.selectedSutureId = null;
      this.selectedPointId = null;
      this.selectedForamenId = null;
      this.selectedNerveId = null;
      this.selectedExtraMesh = mesh;
      this.selectedExtraOrigMat = mesh.material;
      const hlMat = mesh.material.clone();
      if (hlMat.emissive) {
        hlMat.emissive.setHex(0xFFB703);
        hlMat.emissiveIntensity = 0.55;
      }
      mesh.material = hlMat;
      const struct = this.state.meshToStructure?.get(mesh);
      this.showToast(getLocalizedStructName(struct || { name_en: mesh.name }, mesh.name));
      this.renderDetailCard();
      this.wakeRenderLoop(25);
      return true;
    }
    return false;
  }

  // --- 3D OVERLAY HELPERS ---
  _clearSutureVisuals() {
    if (this.activeSutureObject) {
      this.overlayGroup.remove(this.activeSutureObject);
      this.activeSutureObject.geometry.dispose();
      this.activeSutureObject.material.dispose();
      this.activeSutureObject = null;
    }
  }

  _renderActiveSutureSeam(seam) {
    this._clearSutureVisuals();
    if (!seam || seam.count === 0) return;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(seam.positions, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.013,
      map: this.glowSpriteTexture,
      color: 0xFFFFFF,
      transparent: true,
      opacity: 1.0,
      depthTest: false,
      depthWrite: false,
      sizeAttenuation: true
    });

    const pts = new THREE.Points(geo, mat);
    pts.name = 'SkullSutureSeamHelper';
    pts.renderOrder = 999;
    this.activeSutureObject = pts;
    this.overlayGroup.add(pts);
  }

  toggleAllSutures(force = null) {
    this.showAllSutures = force !== null ? force : !this.showAllSutures;
    if (this.showAllSutures) {
      if (!this.allSuturesObject) {
        // Precompute the 6 primary ectocranial sutures for clean overview
        const mainIds = ['coronal', 'sagittal', 'lambdoid', 'squamous', 'sphenoparietal', 'frontonasal', 'frontozygomatic', 'occipitomastoid'];
        const allCoords = [];
        mainIds.forEach(id => {
          const s = this.sutureById.get(id);
          if (!s) return;
          const seam = this.computeSutureGeometry(s);
          for (let i = 0; i < seam.positions.length; i++) {
            allCoords.push(seam.positions[i]);
          }
        });
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(allCoords), 3));
        const mat = new THREE.PointsMaterial({
          size: 0.0085,
          map: this.glowSpriteTexture,
          color: 0xFFF3B0,
          transparent: true,
          opacity: 0.92,
          depthTest: false,
          depthWrite: false,
          sizeAttenuation: true
        });
        this.allSuturesObject = new THREE.Points(geo, mat);
        this.allSuturesObject.name = 'SkullAllSuturesHelper';
        this.allSuturesObject.renderOrder = 500;
        this.overlayGroup.add(this.allSuturesObject);
      }
      this.allSuturesObject.visible = !this.selectedSutureId && this.explodeAmount < 0.06;
    } else if (this.allSuturesObject) {
      this.allSuturesObject.visible = false;
    }
    this._syncControlButtonsUI();
    this.wakeRenderLoop(20);
  }

  _clearPointMarker() {
    if (this.activePointMarker) {
      this.overlayGroup.remove(this.activePointMarker);
      this.activePointMarker.geometry.dispose();
      this.activePointMarker.material.dispose();
      this.activePointMarker = null;
    }
    this.activePointWorldPos = null;
    const tag = document.getElementById('skull-point-tag');
    if (tag) tag.style.display = 'none';
  }

  _renderPointMarker(worldPos, label) {
    this._clearPointMarker();
    const geo = new THREE.SphereGeometry(0.0042, 18, 18);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xFFD43B,
      depthTest: false,
      transparent: true,
      opacity: 0.95
    });
    const sphere = new THREE.Mesh(geo, mat);
    sphere.position.copy(worldPos);
    sphere.name = 'SkullPointMarkerHelper';
    sphere.renderOrder = 1000;
    this.activePointMarker = sphere;
    this.activePointWorldPos = worldPos.clone();
    this.overlayGroup.add(sphere);

    const tag = document.getElementById('skull-point-tag');
    if (tag) {
      tag.textContent = label;
      tag.style.display = 'block';
    }
    this.updateFloatingTags();
  }

  updateFloatingTags() {
    if (!this.active || !this.activePointWorldPos) return;
    const tag = document.getElementById('skull-point-tag');
    if (!tag) return;
    const p = this.activePointWorldPos.clone().project(this.camera);
    if (p.z > 1) {
      tag.style.display = 'none';
      return;
    }
    const x = (p.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-p.y * 0.5 + 0.5) * window.innerHeight;
    tag.style.display = 'block';
    tag.style.transform = `translate3d(${Math.round(x + 12)}px, ${Math.round(y - 16)}px, 0)`;
  }

  // --- CONTROLS ---
  setExplode(val01, syncUI = true) {
    this.explodeAmount = Math.max(0, Math.min(1, val01));
    if (syncUI) {
      const slider = document.getElementById('skull-explode-slider');
      const label = document.getElementById('skull-explode-val');
      if (slider) slider.value = String(Math.round(this.explodeAmount * 100));
      if (label) label.textContent = `${Math.round(this.explodeAmount * 100)}%`;
    }
    this.applySkullMaterialsAndPositions();
  }

  setCutMode(mode) {
    this.cutMode = (this.cutMode === mode) ? 'none' : mode;
    this._syncControlButtonsUI();
    this.syncSceneVisibility();
    this.applySkullMaterialsAndPositions();

    if (this.cutMode === 'endocranial') {
      this.setSkullCamera('endocranial');
      this.showToast(this._isEn() ? 'Calvaria removed — endocranial fossae view' : 'Calotta rimossa — vista delle Fosse Craniche interne');
    } else if (this.cutMode === 'sagittal') {
      this.setSkullCamera('sagittal');
      this.showToast(this._isEn() ? 'Sagittal section — nasal septum, vomer & sinuses' : 'Sezione sagittale — vista setto nasale, vomere e seni');
    } else {
      this.showToast(this._isEn() ? 'Full skull restored' : 'Cranio completo ripristinato');
    }
  }

  setSkullCamera(preset) {
    const c = this.skullCenter.clone();
    c.y -= 0.012; // Centra leggermente più in alto rispetto al dock inferiore
    const d = 0.44;
    let camPos;
    switch (preset) {
      case 'front':
        camPos = c.clone().add(new THREE.Vector3(0, 0.01, d));
        break;
      case 'front-34':
        camPos = c.clone().add(new THREE.Vector3(0.26, 0.09, 0.34));
        break;
      case 'lateral':
        camPos = c.clone().add(new THREE.Vector3(d, 0.02, 0.02));
        break;
      case 'superior':
        camPos = c.clone().add(new THREE.Vector3(0, d, 0.05));
        break;
      case 'posterior':
        camPos = c.clone().add(new THREE.Vector3(0, 0.02, -d));
        break;
      case 'inferior':
        camPos = c.clone().add(new THREE.Vector3(0, -d, 0.06));
        break;
      case 'endocranial':
        camPos = c.clone().add(new THREE.Vector3(0, 0.34, -0.06));
        break;
      case 'sagittal':
        camPos = c.clone().add(new THREE.Vector3(-0.38, 0.01, 0.04));
        break;
      default:
        camPos = c.clone().add(new THREE.Vector3(0, 0.01, d));
    }
    this.animateCameraTo(c, camPos.distanceTo(c), camPos);
  }

  setTab(tabName) {
    this.activeTab = tabName;
    document.querySelectorAll('.skull-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-skull-tab') === tabName);
    });
    this.renderPanelLists();
  }

  // --- UI BINDING & RENDERING ---
  initUI() {
    if (this._uiBound) return;
    this._uiBound = true;

    // Mode switcher buttons in Top Bar
    document.getElementById('mode-btn-body')?.addEventListener('click', () => this.exit());
    document.getElementById('mode-btn-skull')?.addEventListener('click', () => this.enter());
    document.getElementById('btn-drawer-skull-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enter();
    });

    // Skull tabs
    document.querySelectorAll('.skull-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.setTab(btn.getAttribute('data-skull-tab'));
      });
    });

    // Explode slider
    const explodeSlider = document.getElementById('skull-explode-slider');
    const explodeVal = document.getElementById('skull-explode-val');
    explodeSlider?.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10) || 0;
      if (explodeVal) explodeVal.textContent = `${pct}%`;
      this.setExplode(pct / 100, false);
    });

    // Bottom Skull Bar controls
    document.getElementById('btn-skull-colors')?.addEventListener('click', () => {
      this.colorCoded = !this.colorCoded;
      this._syncControlButtonsUI();
      this.applySkullMaterialsAndPositions();
      this.showToast(this.colorCoded ? 'Colori didattici per osso attivi' : 'Aspetto osseo naturale attivo');
    });

    document.getElementById('btn-skull-sutures-all')?.addEventListener('click', () => {
      this.toggleAllSutures();
      this.showToast(this.showAllSutures ? 'Evidenziazione suture principali attiva' : 'Linee suture nascoste');
    });

    document.getElementById('btn-skull-calvaria')?.addEventListener('click', () => {
      this.setCutMode('endocranial');
    });

    document.getElementById('btn-skull-sagittal')?.addEventListener('click', () => {
      this.setCutMode('sagittal');
    });

    document.getElementById('btn-skull-teeth')?.addEventListener('click', () => {
      this.showTeeth = !this.showTeeth;
      this._syncControlButtonsUI();
      this.syncSceneVisibility();
    });

    // Livelli extra nel Cranio: Muscoli · Arterie · Vene · Nervi
    const toggleSkullLayer = async (prop, sysKey, labelOn, labelOff) => {
      if (!this[prop]) {
        await this.ensureSystemLoaded(sysKey);
        this._indexSkullExtraLayers();
        if (sysKey === 'nervous') this._indexCranialNerveMeshes?.();
      }
      this[prop] = !this[prop];
      this._syncControlButtonsUI();
      this.syncSceneVisibility();
      this.showToast(this[prop] ? labelOn : labelOff);
    };

    document.getElementById('btn-skull-layer-muscles')?.addEventListener('click', () =>
      toggleSkullLayer('showSkullMuscles', 'muscular', 'Livello Muscoli del Cranio attivo', 'Muscoli nascosti'));
    document.getElementById('btn-skull-layer-arteries')?.addEventListener('click', () =>
      toggleSkullLayer('showSkullArteries', 'cardiovascular', 'Livello Arterie Craniche attivo', 'Arterie nascoste'));
    document.getElementById('btn-skull-layer-veins')?.addEventListener('click', () =>
      toggleSkullLayer('showSkullVeins', 'cardiovascular', 'Livello Vene & Seni Durali attivo', 'Vene nascoste'));
    document.getElementById('btn-skull-layer-nerves')?.addEventListener('click', () =>
      toggleSkullLayer('showSkullNervesLayer', 'nervous', 'Livello Nervi Cranici & Facciali attivo', 'Nervi nascosti'));

    document.getElementById('btn-skull-reset')?.addEventListener('click', () => {
      this.cutMode = 'none';
      this.showTeeth = true;
      this.showTMJ = true;
      this.showSkullMuscles = false;
      this.showSkullArteries = false;
      this.showSkullVeins = false;
      this.showSkullNervesLayer = false;
      this.setExplode(0, true);
      this.clearSelection();
      this.setSkullCamera('front-34');
      this.showToast('Vista Cranio ripristinata');
    });

    // Skull camera preset buttons
    document.querySelectorAll('.skull-cam-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.getAttribute('data-skull-cam');
        if (preset === 'endocranial') {
          if (this.cutMode !== 'endocranial') this.setCutMode('endocranial');
          else this.setSkullCamera('endocranial');
        } else if (preset === 'sagittal') {
          if (this.cutMode !== 'sagittal') this.setCutMode('sagittal');
          else this.setSkullCamera('sagittal');
        } else {
          if (this.cutMode !== 'none') {
            this.cutMode = 'none';
            this._syncControlButtonsUI();
            this.syncSceneVisibility();
          }
          this.setSkullCamera(preset);
        }
      });
    });

    // Search filter inside Skull Panel
    const skullSearch = document.getElementById('skull-filter-input');
    skullSearch?.addEventListener('input', () => this.renderPanelLists());

    this.renderPanelLists();
    this.renderDetailCard();
  }

  _syncControlButtonsUI() {
    document.getElementById('btn-skull-colors')?.classList.toggle('active', this.colorCoded);
    document.getElementById('btn-skull-sutures-all')?.classList.toggle('active', this.showAllSutures);
    document.getElementById('btn-skull-calvaria')?.classList.toggle('active', this.cutMode === 'endocranial');
    document.getElementById('btn-skull-sagittal')?.classList.toggle('active', this.cutMode === 'sagittal');
    document.getElementById('btn-skull-teeth')?.classList.toggle('active', this.showTeeth);
    document.getElementById('btn-skull-layer-muscles')?.classList.toggle('active', this.showSkullMuscles);
    document.getElementById('btn-skull-layer-arteries')?.classList.toggle('active', this.showSkullArteries);
    document.getElementById('btn-skull-layer-veins')?.classList.toggle('active', this.showSkullVeins);
    document.getElementById('btn-skull-layer-nerves')?.classList.toggle('active', this.showSkullNervesLayer);
  }

  // --- RIGOROUS BILINGUAL HELPERS (IT ↔ EN) ---
  _isEn() { return getAppLang() === 'en'; }

  _boneName(b) {
    if (!b) return '';
    if (!this._isEn()) return b.name_it;
    const map = {
      frontal: 'Frontal Bone', parietal: 'Parietal Bones', occipital: 'Occipital Bone',
      temporal: 'Temporal Bones', sphenoid: 'Sphenoid Bone', ethmoid: 'Ethmoid Bone',
      maxilla: 'Maxillae', mandible: 'Mandible', zygomatic: 'Zygomatic Bones',
      nasal: 'Nasal Bones', lacrimal: 'Lacrimal Bones', palatine: 'Palatine Bones',
      vomer: 'Vomer', concha: 'Inferior Nasal Conchae', hyoid: 'Hyoid Bone'
    };
    return map[b.id] || (b.meshes?.[0] || b.name_it).replace(/\.[lr]$/i, '');
  }

  _boneCount(b) {
    if (!this._isEn()) return b.count;
    return b.count.startsWith('Pari') ? 'Paired (2)' : 'Unpaired (1)';
  }

  _sutureName(s) {
    if (!s) return '';
    if (!this._isEn()) return s.name_it;
    const map = {
      coronal: 'Coronal Suture', sagittal: 'Sagittal Suture', lambdoid: 'Lambdoid Suture',
      squamous: 'Squamous Suture', sphenoparietal: 'Sphenoparietal Suture',
      sphenofrontal: 'Sphenofrontal Suture', sphenosquamous: 'Sphenosquamous Suture',
      occipitomastoid: 'Occipitomastoid Suture', sphenooccipital: 'Spheno-occipital Synchondrosis',
      tmj: 'Temporomandibular Joint (TMJ)', frontonasal: 'Frontonasal Suture',
      frontozygomatic: 'Frontozygomatic Suture', temporozygomatic: 'Temporozygomatic Suture',
      zygomaticomaxillary: 'Zygomaticomaxillary Suture', intermaxillary: 'Intermaxillary & Median Palatine Suture',
      palatina_transversa: 'Transverse Palatine Suture', sphenovomerian: 'Sphenovomerine Schindylesis',
      frontoethmoid: 'Frontoethmoidal Suture'
    };
    return map[s.id] || s.name_la || s.name_it;
  }

  _sutureType(s) {
    if (!this._isEn()) return s.type;
    const map = {
      'Sutura dentata': 'Serrate suture', 'Sutura squamosa': 'Squamous suture',
      'Sutura piana / dentata': 'Plane / serrate suture', 'Sincondrosi (cartilaginea)': 'Synchondrosis (cartilaginous)',
      'Condilartrosi doppia (Diartrosi)': 'Double condyloid synovial joint (TMJ)',
      'Sutura piana / armonica': 'Plane suture', 'Sutura obliqua dentata': 'Oblique serrate suture',
      'Sutura piana': 'Plane suture', 'Schindilesi (incastro)': 'Schindylesis (tongue-in-groove)'
    };
    return map[s.type] || 'Cranial suture';
  }

  _foramenName(f) {
    if (!f) return '';
    if (!this._isEn()) return f.name_it;
    const map = {
      lamina_cribrosa: 'Cribriform Plate of Ethmoid', canale_ottico: 'Optic Canal',
      fessura_orbitaria_sup: 'Superior Orbital Fissure', foro_rotondo: 'Foramen Rotundum',
      foro_ovale: 'Foramen Ovale', foro_spinoso: 'Foramen Spinosum',
      meato_acustico_int: 'Internal Acoustic Meatus', foro_giugulare: 'Jugular Foramen',
      canale_ipoglosso: 'Hypoglossal Canal', forame_magno: 'Foramen Magnum'
    };
    return map[f.id] || f.name_la || f.name_it;
  }

  _fossaName(fossaIt) {
    if (!this._isEn()) return fossaIt;
    if (fossaIt.includes('Anteriore')) return 'Anterior Cranial Fossa';
    if (fossaIt.includes('Media')) return 'Middle Cranial Fossa';
    if (fossaIt.includes('Posteriore')) return 'Posterior Cranial Fossa';
    return fossaIt;
  }

  _nerveName(n) {
    if (!n) return '';
    if (!this._isEn()) return n.name_it;
    const map = {
      cn1: 'Olfactory Nerve', cn2: 'Optic Nerve', cn3: 'Oculomotor Nerve',
      cn4: 'Trochlear Nerve', cn5: 'Trigeminal Nerve (V1, V2, V3)', cn6: 'Abducens Nerve',
      cn7: 'Facial Nerve', cn8: 'Vestibulocochlear Nerve', cn9: 'Glossopharyngeal Nerve',
      cn10: 'Vagus Nerve', cn11: 'Accessory Nerve', cn12: 'Hypoglossal Nerve'
    };
    return map[n.id] || n.name_la || n.name_it;
  }

  _nerveType(t) {
    if (!this._isEn()) return t;
    const map = {
      'Sensitivo speciale': 'Special sensory', 'Motorio + Parasimpatico': 'Motor + Parasympathetic',
      'Motorio puro': 'Pure motor', 'Misto (Sensitivo + Motorio)': 'Mixed (Sensory + Motor)',
      'Misto + Parasimpatico': 'Mixed + Parasympathetic'
    };
    return map[t] || t;
  }

  _pointName(p) {
    if (!p) return '';
    if (!this._isEn()) return p.name_it;
    const map = {
      fossa_ant: 'Anterior Cranial Fossa', fossa_med: 'Middle Cranial Fossa', fossa_post: 'Posterior Cranial Fossa'
    };
    return map[p.id] || p.name_it;
  }

  _pointSub(p) {
    if (!p) return '';
    if (!this._isEn()) return p.subtitle;
    const map = {
      bregma: 'Coronal + Sagittal Suture Junction',
      lambda: 'Sagittal + Lambdoid Suture Junction',
      pterion: 'H-shaped Junction (4 bones) — Middle Meningeal Artery',
      asterion: 'Parietal + Occipital + Temporal Junction',
      nasion: 'Root of Nose (Frontonasal Junction)',
      fossa_ant: 'Frontal + Ethmoid + Lesser Wings of Sphenoid',
      fossa_med: 'Sphenoid + Petrous Temporal Bone',
      fossa_post: 'Occipital + Posterior Temporal Face'
    };
    return map[p.id] || p.subtitle;
  }

  renderPanelLists() {
    const container = document.getElementById('skull-list-container');
    if (!container) return;

    const isEn = this._isEn();
    const q = (document.getElementById('skull-filter-input')?.value || '').trim().toLowerCase();

    if (this.activeTab === 'sutures') {
      const groups = [
        { key: 'volta', title: isEn ? 'Cranial Vault (Calvaria)' : 'Volta Cranica' },
        { key: 'laterale', title: isEn ? 'Lateral Wall & Cranial Base' : 'Parete Laterale & Base' },
        { key: 'faccia', title: isEn ? 'Viscerocranium & Palate' : 'Splancnocranio & Palato' }
      ];

      let html = '';
      groups.forEach(g => {
        const items = SKULL_SUTURES.filter(s => {
          if (s.group !== g.key) return false;
          if (!q) return true;
          const bonesText = [...s.bonesA, ...s.bonesB].map(id => `${this.boneById.get(id)?.name_it || ''} ${this._boneName(this.boneById.get(id))}`).join(' ');
          return (s.name_it + ' ' + this._sutureName(s) + ' ' + s.name_la + ' ' + s.type + ' ' + bonesText).toLowerCase().includes(q);
        });
        if (items.length === 0) return;

        html += `<div class="skull-group-label">${g.title}</div>`;
        items.forEach(s => {
          const activeCls = this.selectedSutureId === s.id ? 'active' : '';
          const bAName = this._boneName(this.boneById.get(s.bonesA[0]));
          const bBName = this._boneName(this.boneById.get(s.bonesB[0]));
          const bonesLabel = s.singleBoneSplit
            ? `${bAName} (${isEn ? 'L ↔ R' : 'Sx ↔ Dx'})`
            : `${bAName} ↔ ${bBName}`;
          const rawT = this._sutureType(s);
          const shortType = rawT.replace(/^Sutura\s+/i, '').split(/[\s/(]/)[0];
          const typeLabel = shortType.charAt(0).toUpperCase() + shortType.slice(1);
          html += `
            <button class="skull-list-item ${activeCls}" data-suture-id="${s.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${this._sutureName(s)}</span>
                <span class="skull-type-pill">${typeLabel}</span>
              </div>
              <div class="skull-item-sub">${bonesLabel}</div>
            </button>
          `;
        });
      });

      container.innerHTML = html || `<div class="skull-empty-msg">${isEn ? 'No sutures found.' : 'Nessuna sutura trovata.'}</div>`;
      container.querySelectorAll('[data-suture-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectSuture(btn.getAttribute('data-suture-id')));
      });
    } else if (this.activeTab === 'bones') {
      const groups = [
        { key: 'neurocranium', title: isEn ? 'Neurocranium (8 bones)' : 'Neurocranio (8 ossa)' },
        { key: 'viscerocranium', title: isEn ? 'Viscerocranium (14 bones) + Hyoid' : 'Splancnocranio (14 ossa) + Ioide' }
      ];

      let html = '';
      groups.forEach(g => {
        const items = SKULL_BONES.filter(b => {
          if (b.category !== g.key) return false;
          if (!q) return true;
          return (b.name_it + ' ' + this._boneName(b) + ' ' + b.name_la + ' ' + b.role).toLowerCase().includes(q);
        });
        if (items.length === 0) return;

        html += `<div class="skull-group-label">${g.title}</div>`;
        items.forEach(b => {
          const activeCls = this.selectedBoneId === b.id ? 'active' : '';
          html += `
            <button class="skull-list-item ${activeCls}" data-bone-id="${b.id}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="skull-color-swatch" style="background:${b.color};"></span>
                  <span class="skull-item-title">${this._boneName(b)}</span>
                </span>
                <span class="skull-type-pill">${b.articulatesWith.length} ${isEn ? 'rel.' : 'rapp.'}</span>
              </div>
              <div class="skull-item-sub">${isEn ? b.name_la.replace('(Dx / Sx)', '(R / L)') : b.name_la} · ${this._boneCount(b)}</div>
            </button>
          `;
        });
      });

      container.innerHTML = html || `<div class="skull-empty-msg">${isEn ? 'No bones found.' : 'Nessun osso trovato.'}</div>`;
      container.querySelectorAll('[data-bone-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectBone(btn.getAttribute('data-bone-id')));
      });
    } else if (this.activeTab === 'foramina') {
      let html = `
        <div class="skull-subtoggle-row">
          <button class="skull-mini-btn ${this.foraminaSubMode === 'foramina' ? 'active' : ''}" data-fmode="foramina">${isEn ? 'Base Foramina (10)' : 'Fori Base (10)'}</button>
          <button class="skull-mini-btn ${this.foraminaSubMode === 'nerves' ? 'active' : ''}" data-fmode="nerves">${isEn ? 'CN I–XII' : 'Nervi I–XII'}</button>
          <button class="skull-mini-btn ${this.showCranialNerves ? 'active' : ''}" id="btn-toggle-all-cn">${isEn ? 'All 3D Nerves' : 'Tutti Nervi 3D'}</button>
        </div>
      `;

      if (this.foraminaSubMode === 'foramina') {
        const groups = ['Fossa Cranica Anteriore', 'Fossa Cranica Media', 'Fossa Cranica Posteriore'];
        groups.forEach(fossa => {
          const items = SKULL_FORAMINA.filter(f => {
            if (f.fossa !== fossa) return false;
            if (!q) return true;
            return (f.name_it + ' ' + this._foramenName(f) + ' ' + f.name_la + ' ' + f.structures.join(' ')).toLowerCase().includes(q);
          });
          if (items.length === 0) return;
          html += `<div class="skull-group-label">${this._fossaName(fossa)}</div>`;
          items.forEach(f => {
            const activeCls = this.selectedForamenId === f.id ? 'active' : '';
            const boneShort = this._boneName(this.boneById.get(f.boneId)).replace(/^(Oss[oa]\s+|Os\s+)/i, '').replace(/\s+Bones?$/i, '');
            const subLine = isEn
              ? (f.nerves || []).map(nid => { const cn = this.nerveById.get(nid); return cn ? `CN ${cn.num} (${this._nerveName(cn)})` : ''; }).filter(Boolean).join(' · ') || f.name_la
              : f.structures.slice(0, 2).join(' · ');
            html += `
              <button class="skull-list-item ${activeCls}" data-foramen-id="${f.id}">
                <div class="skull-item-top">
                  <span class="skull-item-title">${this._foramenName(f)}</span>
                  <span class="skull-type-pill">${boneShort}</span>
                </div>
                <div class="skull-item-sub">${subLine}</div>
              </button>
            `;
          });
        });
      } else {
        const items = CRANIAL_NERVES.filter(n => {
          if (!q) return true;
          return (n.num + ' ' + n.name_it + ' ' + this._nerveName(n) + ' ' + n.name_la + ' ' + n.summary).toLowerCase().includes(q);
        });
        html += `<div class="skull-group-label">${isEn ? '12 Pairs of Cranial Nerves (I–XII)' : '12 Paia di Nervi Cranici (I–XII)'}</div>`;
        items.forEach(n => {
          const activeCls = this.selectedNerveId === n.id ? 'active' : '';
          html += `
            <button class="skull-list-item ${activeCls}" data-nerve-id="${n.id}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="cn-num-badge">${n.num}</span>
                  <span class="skull-item-title">${this._nerveName(n)}</span>
                </span>
                <span class="skull-type-pill">${this._nerveType(n.type).split(' ')[0]}</span>
              </div>
              <div class="skull-item-sub">${isEn ? 'Foramen' : 'Foro'}: ${this._foramenName(this.foramenById.get(n.foramenId))}</div>
            </button>
          `;
        });
      }

      container.innerHTML = html;
      container.querySelectorAll('[data-fmode]').forEach(btn => {
        btn.addEventListener('click', () => {
          this.foraminaSubMode = btn.getAttribute('data-fmode');
          this.renderPanelLists();
        });
      });
      container.querySelector('#btn-toggle-all-cn')?.addEventListener('click', async () => {
        await this.ensureSystemLoaded('nervous');
        this.indexCranialNerves();
        this.showCranialNerves = !this.showCranialNerves;
        if (this.showCranialNerves && this.cutMode === 'none') this.cutMode = 'endocranial';
        this._syncControlButtonsUI();
        this.applySkullMaterialsAndPositions();
        this.syncSceneVisibility();
        this.renderPanelLists();
        this.showToast(this.showCranialNerves
          ? (isEn ? 'Cranial Nerves I–XII visible on skull base' : 'Nervi Cranici I–XII visibili sulla base')
          : (isEn ? 'Cranial nerves hidden' : 'Nervi cranici nascosti'));
      });
      container.querySelectorAll('[data-foramen-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectForamen(btn.getAttribute('data-foramen-id')));
      });
      container.querySelectorAll('[data-nerve-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectCranialNerve(btn.getAttribute('data-nerve-id')));
      });
    } else {
      // Craniometric Points & Fossae
      const items = CRANIOMETRIC_POINTS.filter(p => {
        if (!q) return true;
        return (p.name_it + ' ' + this._pointName(p) + ' ' + p.subtitle + ' ' + this._pointSub(p) + ' ' + p.description).toLowerCase().includes(q);
      });

      let html = `<div class="skull-group-label">${isEn ? 'Craniometric Points & Cranial Fossae' : 'Punti Suturali & Fosse Craniche'}</div>`;
      items.forEach(p => {
        const activeCls = this.selectedPointId === p.id ? 'active' : '';
        html += `
          <button class="skull-list-item ${activeCls}" data-point-id="${p.id}">
            <div class="skull-item-top">
              <span class="skull-item-title">${this._pointName(p)}</span>
              <span class="skull-type-pill">${p.viewMode === 'endocranial' ? (isEn ? 'Base' : 'Base') : (isEn ? 'Point' : 'Repere')}</span>
            </div>
            <div class="skull-item-sub">${this._pointSub(p)}</div>
          </button>
        `;
      });

      container.innerHTML = html || `<div class="skull-empty-msg">${isEn ? 'No landmarks found.' : 'Nessun punto trovato.'}</div>`;
      container.querySelectorAll('[data-point-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectCraniometricPoint(btn.getAttribute('data-point-id')));
      });
    }
  }

  renderDetailCard() {
    const card = document.getElementById('skull-detail-card');
    if (!card) return;

    if (this.selectedExtraMesh) {
      const mesh = this.selectedExtraMesh;
      const struct = this.state.meshToStructure?.get(mesh);
      const meta = struct?.meta || {};
      const rawName = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
      const sysKey = struct?.system || mesh.userData?.system || 'muscular';
      const title = getLocalizedStructName(struct || { name_en: rawName }, rawName);
      const latin = meta.name_la || '';
      const catLabel = getLocalizedCategoryLabel(sysKey, rawName);
      const isEn = getAppLang() === 'en';
      const desc = (!isEn && meta.description)
        ? meta.description.split('\n').filter(Boolean).slice(0, 2).join(' ')
        : (isEn
            ? `${title}${latin ? ` (${latin})` : ''} — ${catLabel} of the cranial/facial region.`
            : `${title}${latin ? ` (${latin})` : ''} — ${catLabel} del distretto cranio-facciale.`);
      const hiddenCount = this.hiddenExtraMeshes.size;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:#F59E0B;">${catLabel}</span>
            <h3 class="skull-detail-title">${title}</h3>
            ${latin ? `<div class="skull-detail-latin">${latin}</div>` : ''}
          </div>
          <button class="bento-close-btn small" id="skull-extra-clear"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${desc}</p>
        <div class="extra-struct-actions">
          <button type="button" class="extra-action-btn danger" id="btn-skull-extra-hide">${tApp('extra_hide_btn')}</button>
          ${hiddenCount > 0 ? `<button type="button" class="extra-action-btn" id="btn-skull-extra-restore">${tApp('extra_restore_btn')} (${hiddenCount})</button>` : ''}
        </div>
        <div class="wiki-source-card compact" id="skull-extra-wiki-box"></div>
      `;
      renderWikipediaBox(card.querySelector('#skull-extra-wiki-box'), {
        nameIt: meta.name_it || title,
        nameLa: latin,
        nameEn: meta.name_en || rawName,
        contextHint: 'anatomia cranio'
      });
      card.querySelector('#skull-extra-clear')?.addEventListener('click', () => this.clearSelection());
      card.querySelector('#btn-skull-extra-hide')?.addEventListener('click', () => {
        this.hiddenExtraMeshes.add(mesh);
        this._clearExtraSelection();
        this.syncSceneVisibility();
        this.showToast(`${tApp('extra_hidden_toast')} ${title}`);
        this.renderDetailCard();
      });
      card.querySelector('#btn-skull-extra-restore')?.addEventListener('click', () => {
        this.hiddenExtraMeshes.clear();
        this.syncSceneVisibility();
        this.showToast(tApp('extra_restored_toast'));
        this.renderDetailCard();
      });
      return;
    }

    const isEn = this._isEn();

    if (this.selectedSutureId) {
      const s = this.sutureById.get(this.selectedSutureId);
      const bA = this.boneById.get(s.bonesA[0]);
      const bB = this.boneById.get(s.bonesB[0]);
      const isSamePair = !!s.singleBoneSplit;
      const bAName = this._boneName(bA);
      const bBName = this._boneName(bB);
      const sDesc = isEn
        ? `${this._sutureName(s)} (${s.name_la}) is a ${this._sutureType(s).toLowerCase()} articulating ${bAName}${isSamePair ? ' (Left)' : ''} with ${bBName}${isSamePair ? ' (Right)' : ''}. Use Explode below to inspect the interdigitation.`
        : s.description;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${this._sutureType(s)}</span>
            <h3 class="skull-detail-title">${this._sutureName(s)}</h3>
            <div class="skull-detail-latin">${s.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="${isEn ? 'Show full skull' : 'Mostra tutto il cranio'}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>

        <div class="skull-pair-legend">
          <button class="skull-pair-chip chip-a" data-jump-bone="${bA.id}">
            <span class="chip-dot" style="background:#F59E0B;"></span>
            <span>${bAName}${isSamePair ? (isEn ? ' (L)' : ' (Sx)') : ''}</span>
          </button>
          <span class="pair-arrow">↔</span>
          <button class="skull-pair-chip chip-b" data-jump-bone="${bB.id}">
            <span class="chip-dot" style="background:#38BDF8;"></span>
            <span>${bBName}${isSamePair ? (isEn ? ' (R)' : ' (Dx)') : ''}</span>
          </button>
        </div>

        <p class="skull-detail-desc">${sDesc}</p>

        <div class="skull-detail-actions">
          <button class="skull-mini-btn" id="skull-peek-explode">
            ${this.explodeAmount > 0.15 ? (isEn ? 'Close suture' : 'Richiudi sutura') : (isEn ? 'Slightly open (25%)' : 'Apri leggermente (25%)')}
          </button>
          ${s.landmarks && s.landmarks.length > 0 ? s.landmarks.map(lm => {
            const found = CRANIOMETRIC_POINTS.find(p => p.name_it.toLowerCase() === lm.toLowerCase());
            return found ? `<button class="skull-mini-btn accent" data-jump-point="${found.id}">${isEn ? 'Point' : 'Punto'}: ${this._pointName(found)}</button>` : '';
          }).join('') : ''}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: s.name_it,
        nameLa: s.name_la,
        nameEn: this._sutureName(s),
        contextHint: isEn ? 'cranial suture anatomy' : 'sutura cranio anatomia'
      });

      card.querySelector('#skull-clear-sel')?.addEventListener('click', () => this.clearSelection());
      card.querySelector('#skull-peek-explode')?.addEventListener('click', () => {
        this.setExplode(this.explodeAmount > 0.15 ? 0 : 0.28, true);
        this.renderDetailCard();
      });
      card.querySelectorAll('[data-jump-bone]').forEach(el => {
        el.addEventListener('click', () => {
          this.setTab('bones');
          this.selectBone(el.getAttribute('data-jump-bone'));
        });
      });
      card.querySelectorAll('[data-jump-point]').forEach(el => {
        el.addEventListener('click', () => {
          this.setTab('points');
          this.selectCraniometricPoint(el.getAttribute('data-jump-point'));
        });
      });
      return;
    }

    if (this.selectedBoneId) {
      const b = this.boneById.get(this.selectedBoneId);
      const relatedSutures = SKULL_SUTURES.filter(s =>
        s.bonesA.includes(b.id) || s.bonesB.includes(b.id)
      );
      const bDesc = isEn
        ? `${this._boneName(b)} (${b.name_la}) is a ${this._boneCount(b).toLowerCase()} bone of the ${b.category === 'neurocranium' ? 'neurocranium' : 'viscerocranium'}, articulating with ${b.articulatesWith.length} neighboring cranial bones.`
        : b.role;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${b.color};">${b.category === 'neurocranium' ? (isEn ? 'Neurocranium' : 'Neurocranio') : (isEn ? 'Viscerocranium' : 'Splancnocranio')} · ${this._boneCount(b)}</span>
            <h3 class="skull-detail-title">${this._boneName(b)}</h3>
            <div class="skull-detail-latin">${b.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="${isEn ? 'Show full skull' : 'Mostra tutto il cranio'}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>

        <p class="skull-detail-desc">${bDesc}</p>

        <div class="skull-rel-header">
          <span>${isEn ? `Articular Relations (${b.articulatesWith.length})` : `Rapporti Articolari (${b.articulatesWith.length})`}</span>
          <button class="skull-mini-btn ${this.neighborsOnly ? 'active' : ''}" id="skull-toggle-neighbors">
            ${this.neighborsOnly ? (isEn ? 'Neighbors only: ON' : 'Solo vicini: ON') : (isEn ? 'Isolate with neighbors' : 'Isola con vicini')}
          </button>
        </div>

        <div class="skull-chips-wrap">
          ${b.articulatesWith.length > 0
            ? b.articulatesWith.map(nid => {
                const nb = this.boneById.get(nid);
                if (!nb) return '';
                return `
                  <button class="skull-neighbor-chip" data-jump-bone="${nb.id}">
                    <span class="chip-dot" style="background:${nb.color};"></span>
                    <span>${this._boneName(nb)}</span>
                  </button>
                `;
              }).join('')
            : `<span class="skull-empty-inline">${isEn ? 'No direct osseous articulation (suspended by ligaments).' : 'Nessun rapporto osseo diretto (sospeso da legamenti).'}</span>`}
        </div>

        ${relatedSutures.length > 0 ? `
          <div class="skull-rel-header" style="margin-top:10px;">
            <span>${isEn ? `Sutures & Joints (${relatedSutures.length})` : `Suture & Articolazioni (${relatedSutures.length})`}</span>
          </div>
          <div class="skull-chips-wrap">
            ${relatedSutures.map(s => `
              <button class="skull-suture-chip" data-jump-suture="${s.id}">${this._sutureName(s)}</button>
            `).join('')}
          </div>
        ` : ''}

        ${!isEn ? `
          <div class="skull-rel-header" style="margin-top:10px;">
            <span>Reperi & Strutture Chiave</span>
          </div>
          <ul class="skull-features-list">
            ${b.keyFeatures.map(f => `<li>${f}</li>`).join('')}
          </ul>
        ` : ''}
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: b.name_it,
        nameLa: b.name_la,
        nameEn: this._boneName(b).replace(/s$/, ''),
        contextHint: isEn ? 'skull bone anatomy' : 'osso cranio anatomia'
      });

      card.querySelector('#skull-clear-sel')?.addEventListener('click', () => this.clearSelection());
      card.querySelector('#skull-toggle-neighbors')?.addEventListener('click', () => {
        this.neighborsOnly = !this.neighborsOnly;
        this.syncSceneVisibility();
        this.applySkullMaterialsAndPositions();
        this.renderDetailCard();
      });
      card.querySelectorAll('[data-jump-bone]').forEach(el => {
        el.addEventListener('click', () => this.selectBone(el.getAttribute('data-jump-bone')));
      });
      card.querySelectorAll('[data-jump-suture]').forEach(el => {
        el.addEventListener('click', () => {
          this.setTab('sutures');
          this.selectSuture(el.getAttribute('data-jump-suture'));
        });
      });
      return;
    }

    if (this.selectedForamenId) {
      const f = this.foramenById.get(this.selectedForamenId);
      const hostBone = this.boneById.get(f.boneId);
      const fDesc = isEn
        ? `${this._foramenName(f)} (${f.name_la}) is a key skull base opening in the ${this._fossaName(f.fossa)} within the ${this._boneName(hostBone)}.`
        : f.description;
      const nerveListEn = (f.nerves || []).map(nid => {
        const cn = this.nerveById.get(nid);
        return cn ? `CN ${cn.num} — ${this._nerveName(cn)} (${cn.name_la})` : '';
      }).filter(Boolean);

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${this._fossaName(f.fossa)}</span>
            <h3 class="skull-detail-title">${this._foramenName(f)}</h3>
            <div class="skull-detail-latin">${f.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="${isEn ? 'Show full skull' : 'Mostra tutto il cranio'}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${fDesc}</p>
        <div class="skull-rel-header"><span>${isEn ? 'Transmitted Structures' : 'Strutture che lo attraversano'}</span></div>
        <ul class="skull-features-list">
          ${(isEn && nerveListEn.length ? nerveListEn : f.structures).map(st => `<li>${st}</li>`).join('')}
        </ul>
        <div class="skull-detail-actions">
          ${hostBone ? `<button class="skull-neighbor-chip" data-jump-bone="${hostBone.id}"><span class="chip-dot" style="background:${hostBone.color};"></span><span>${isEn ? 'Bone' : 'Osso'}: ${this._boneName(hostBone)}</span></button>` : ''}
          ${(f.nerves || []).map(nid => {
            const cn = this.nerveById.get(nid);
            return cn ? `<button class="skull-mini-btn accent" data-jump-nerve="${cn.id}">${cn.num} · ${this._nerveName(cn).replace(/^Nervo\s+|\s+Nerve$/i, '')}</button>` : '';
          }).join('')}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: f.name_it,
        nameLa: f.name_la,
        nameEn: this._foramenName(f),
        contextHint: isEn ? 'skull foramen anatomy' : 'cranio anatomia'
      });

      card.querySelector('#skull-clear-sel')?.addEventListener('click', () => this.clearSelection());
      card.querySelectorAll('[data-jump-bone]').forEach(el => {
        el.addEventListener('click', () => { this.setTab('bones'); this.selectBone(el.getAttribute('data-jump-bone')); });
      });
      card.querySelectorAll('[data-jump-nerve]').forEach(el => {
        el.addEventListener('click', () => { this.foraminaSubMode = 'nerves'; this.selectCranialNerve(el.getAttribute('data-jump-nerve')); });
      });
      return;
    }

    if (this.selectedNerveId) {
      const n = this.nerveById.get(this.selectedNerveId);
      const foramen = this.foramenById.get(n.foramenId);
      const hostBone = this.boneById.get(n.boneId);
      const nDesc = isEn
        ? `Cranial Nerve ${n.num} — ${this._nerveName(n)} (${this._nerveType(n.type)}). Traverses the ${this._foramenName(foramen)} in the ${this._boneName(hostBone)}.`
        : n.summary;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${isEn ? `Cranial Nerve ${n.num}` : `Nervo Cranico ${n.num}`} · ${this._nerveType(n.type)}</span>
            <h3 class="skull-detail-title">${this._nerveName(n)}</h3>
            <div class="skull-detail-latin">${n.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="${isEn ? 'Show full skull' : 'Mostra tutto il cranio'}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${nDesc}</p>
        <div class="skull-detail-actions">
          ${foramen ? `<button class="skull-mini-btn accent" data-jump-foramen="${foramen.id}">${isEn ? 'Foramen' : 'Foro'}: ${this._foramenName(foramen)}</button>` : ''}
          ${hostBone ? `<button class="skull-neighbor-chip" data-jump-bone="${hostBone.id}"><span class="chip-dot" style="background:${hostBone.color};"></span><span>${this._boneName(hostBone)}</span></button>` : ''}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: n.name_it.replace(/\s*\([^)]*\)/g, ''),
        nameLa: n.name_la,
        nameEn: this._nerveName(n).replace(/\s*\([^)]*\)/g, ''),
        contextHint: isEn ? 'cranial nerve anatomy' : 'nervo cranico anatomia'
      });

      card.querySelector('#skull-clear-sel')?.addEventListener('click', () => this.clearSelection());
      card.querySelectorAll('[data-jump-foramen]').forEach(el => {
        el.addEventListener('click', () => { this.foraminaSubMode = 'foramina'; this.selectForamen(el.getAttribute('data-jump-foramen')); });
      });
      card.querySelectorAll('[data-jump-bone]').forEach(el => {
        el.addEventListener('click', () => { this.setTab('bones'); this.selectBone(el.getAttribute('data-jump-bone')); });
      });
      return;
    }

    if (this.selectedPointId) {
      const p = this.pointById.get(this.selectedPointId);
      const uniqueBoneIds = [...new Set(p.bones.map(n => this.meshNameToBoneId.get(normMeshKey(n))).filter(Boolean))];
      const pDesc = isEn
        ? `${this._pointName(p)} — ${this._pointSub(p)}. Key craniometric and neurosurgical landmark involving ${uniqueBoneIds.map(bid => this._boneName(this.boneById.get(bid))).join(', ')}.`
        : p.description;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${p.viewMode === 'endocranial' ? (isEn ? 'Endocranial Base' : 'Base Endocranica') : (isEn ? 'Craniometric Point' : 'Punto Craniometrico')}</span>
            <h3 class="skull-detail-title">${this._pointName(p)}</h3>
            <div class="skull-detail-latin">${this._pointSub(p)}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="${isEn ? 'Show full skull' : 'Mostra tutto il cranio'}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>

        <p class="skull-detail-desc">${pDesc}</p>

        <div class="skull-rel-header">
          <span>${isEn ? 'Involved Bones' : 'Ossa Coinvolte'}</span>
        </div>
        <div class="skull-chips-wrap">
          ${uniqueBoneIds.map(bid => {
            const b = this.boneById.get(bid);
            return b ? `
              <button class="skull-neighbor-chip" data-jump-bone="${b.id}">
                <span class="chip-dot" style="background:${b.color};"></span>
                <span>${this._boneName(b)}</span>
              </button>
            ` : '';
          }).join('')}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: p.name_it,
        nameLa: p.name_it,
        nameEn: this._pointName(p),
        contextHint: isEn ? 'skull landmark anatomy' : 'cranio anatomia'
      });

      card.querySelector('#skull-clear-sel')?.addEventListener('click', () => this.clearSelection());
      card.querySelectorAll('[data-jump-bone]').forEach(el => {
        el.addEventListener('click', () => {
          this.setTab('bones');
          this.selectBone(el.getAttribute('data-jump-bone'));
        });
      });
      return;
    }

    // Default helpful welcome card in Skull Studio
    const hiddenCount = this.hiddenExtraMeshes.size;
    card.innerHTML = `
      <div class="skull-welcome-box">
        <div class="skull-welcome-title">${isEn ? 'Explore Sutures & Bone Relations' : 'Esplora Suture e Rapporti'}</div>
        <p class="skull-detail-desc">
          ${isEn
            ? 'Click any <strong>cranial bone, muscle, vessel, or nerve in 3D</strong>, or pick a <strong>suture</strong> below to inspect articulations and use the <strong>Explode</strong> slider.'
            : 'Tocca un <strong>osso, muscolo, vaso o nervo sul modello 3D</strong> oppure scegli una <strong>sutura</strong> dall\'elenco per evidenziare gli incastri, vedere i rapporti articolari o usare lo slider <strong>Esplodi</strong> in basso.'}
        </p>
        ${hiddenCount > 0 ? `<div class="extra-struct-actions"><button type="button" class="extra-action-btn" id="btn-skull-restore-all">${tApp('extra_restore_btn')} (${hiddenCount})</button></div>` : ''}
      </div>
    `;
    card.querySelector('#btn-skull-restore-all')?.addEventListener('click', () => {
      this.hiddenExtraMeshes.clear();
      this.syncSceneVisibility();
      this.showToast(tApp('extra_restored_toast'));
      this.renderDetailCard();
    });
  }
}
