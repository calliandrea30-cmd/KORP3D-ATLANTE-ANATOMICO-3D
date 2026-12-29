import * as THREE from 'three';
import { renderWikipediaBox } from './wiki_service.js';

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

    this.active = false;
    this.colorCoded = true;
    this.explodeAmount = 0; // 0..1
    this.showTeeth = true;
    this.showTMJ = true;
    this.showAllSutures = false;
    this.cutMode = 'none'; // 'none' | 'endocranial' | 'sagittal'
    this.neighborsOnly = false;

    this.activeTab = 'sutures'; // 'sutures' | 'bones' | 'points'
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;

    this.boneById = new Map(SKULL_BONES.map(b => [b.id, b]));
    this.sutureById = new Map(SKULL_SUTURES.map(s => [s.id, s]));
    this.pointById = new Map(CRANIOMETRIC_POINTS.map(p => [p.id, p]));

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
    this.cutMode = 'none';
    this.explodeAmount = 0;
    this.neighborsOnly = false;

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
    this.showToast('Studio Cranio attivo — esplora suture e rapporti ossei');
  }

  exit() {
    if (!this.active) return;
    this.active = false;
    this.explodeAmount = 0;
    this.cutMode = 'none';
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;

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

  // --- VISIBILITY CHECK CALLED BY MASTER syncSceneVisibility ---
  isMeshVisibleInSkullMode(mesh) {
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

    this.selectedSutureId = sutureId;
    this.selectedBoneId = null;
    this.selectedPointId = null;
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
    this.showToast(`${suture.name_it} (${suture.type})`);
  }

  selectBone(boneId, frameCamera = true) {
    const bone = this.boneById.get(boneId);
    if (!bone) return;

    this.selectedBoneId = boneId;
    this.selectedSutureId = null;
    this.selectedPointId = null;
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
    this.showToast(`${bone.name_it} — si articola con ${nCount} ${nCount === 1 ? 'gruppo osseo' : 'gruppi ossei'}`);
  }

  selectCraniometricPoint(pointId) {
    const ptDef = this.pointById.get(pointId);
    if (!ptDef) return;

    this.selectedPointId = pointId;
    this.selectedBoneId = null;
    this.selectedSutureId = null;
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
    this.showToast(`Punto craniometrico: ${ptDef.name_it}`);
  }

  clearSelection() {
    this.selectedBoneId = null;
    this.selectedSutureId = null;
    this.selectedPointId = null;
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
      this.setTab('bones');
      this.selectBone(boneId, false);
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
      this.showToast('Calotta rimossa — vista delle Fosse Craniche interne');
    } else if (this.cutMode === 'sagittal') {
      this.setSkullCamera('sagittal');
      this.showToast('Sezione sagittale — vista setto nasale, vomere e seni');
    } else {
      this.showToast('Cranio completo ripristinato');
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

    document.getElementById('btn-skull-reset')?.addEventListener('click', () => {
      this.cutMode = 'none';
      this.showTeeth = true;
      this.showTMJ = true;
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
  }

  renderPanelLists() {
    const container = document.getElementById('skull-list-container');
    if (!container) return;

    const q = (document.getElementById('skull-filter-input')?.value || '').trim().toLowerCase();

    if (this.activeTab === 'sutures') {
      const groups = [
        { key: 'volta', title: 'Volta Cranica' },
        { key: 'laterale', title: 'Parete Laterale & Base' },
        { key: 'faccia', title: 'Splancnocranio & Palato' }
      ];

      let html = '';
      groups.forEach(g => {
        const items = SKULL_SUTURES.filter(s => {
          if (s.group !== g.key) return false;
          if (!q) return true;
          const bonesText = [...s.bonesA, ...s.bonesB].map(id => this.boneById.get(id)?.name_it || '').join(' ');
          return (s.name_it + ' ' + s.name_la + ' ' + s.type + ' ' + bonesText).toLowerCase().includes(q);
        });
        if (items.length === 0) return;

        html += `<div class="skull-group-label">${g.title}</div>`;
        items.forEach(s => {
          const activeCls = this.selectedSutureId === s.id ? 'active' : '';
          const bonesLabel = s.singleBoneSplit
            ? `${this.boneById.get(s.bonesA[0])?.name_it} (Sx ↔ Dx)`
            : `${this.boneById.get(s.bonesA[0])?.name_it} ↔ ${this.boneById.get(s.bonesB[0])?.name_it}`;
          const shortType = s.type.replace(/^Sutura\s+/i, '').split(/[\s/(]/)[0];
          const typeLabel = shortType.charAt(0).toUpperCase() + shortType.slice(1);
          html += `
            <button class="skull-list-item ${activeCls}" data-suture-id="${s.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${s.name_it}</span>
                <span class="skull-type-pill">${typeLabel}</span>
              </div>
              <div class="skull-item-sub">${bonesLabel}</div>
            </button>
          `;
        });
      });

      container.innerHTML = html || '<div class="skull-empty-msg">Nessuna sutura trovata.</div>';
      container.querySelectorAll('[data-suture-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectSuture(btn.getAttribute('data-suture-id')));
      });
    } else if (this.activeTab === 'bones') {
      const groups = [
        { key: 'neurocranium', title: 'Neurocranio (8 ossa)' },
        { key: 'viscerocranium', title: 'Splancnocranio (14 ossa) + Ioide' }
      ];

      let html = '';
      groups.forEach(g => {
        const items = SKULL_BONES.filter(b => {
          if (b.category !== g.key) return false;
          if (!q) return true;
          return (b.name_it + ' ' + b.name_la + ' ' + b.role).toLowerCase().includes(q);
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
                  <span class="skull-item-title">${b.name_it}</span>
                </span>
                <span class="skull-type-pill">${b.articulatesWith.length} rapp.</span>
              </div>
              <div class="skull-item-sub">${b.name_la} · ${b.count}</div>
            </button>
          `;
        });
      });

      container.innerHTML = html || '<div class="skull-empty-msg">Nessun osso trovato.</div>';
      container.querySelectorAll('[data-bone-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectBone(btn.getAttribute('data-bone-id')));
      });
    } else {
      // Craniometric Points & Fossae
      const items = CRANIOMETRIC_POINTS.filter(p => {
        if (!q) return true;
        return (p.name_it + ' ' + p.subtitle + ' ' + p.description).toLowerCase().includes(q);
      });

      let html = '<div class="skull-group-label">Punti Suturali & Fosse Craniche</div>';
      items.forEach(p => {
        const activeCls = this.selectedPointId === p.id ? 'active' : '';
        html += `
          <button class="skull-list-item ${activeCls}" data-point-id="${p.id}">
            <div class="skull-item-top">
              <span class="skull-item-title">${p.name_it}</span>
              <span class="skull-type-pill">${p.viewMode === 'endocranial' ? 'Base' : 'Repere'}</span>
            </div>
            <div class="skull-item-sub">${p.subtitle}</div>
          </button>
        `;
      });

      container.innerHTML = html || '<div class="skull-empty-msg">Nessun punto trovato.</div>';
      container.querySelectorAll('[data-point-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectCraniometricPoint(btn.getAttribute('data-point-id')));
      });
    }
  }

  renderDetailCard() {
    const card = document.getElementById('skull-detail-card');
    if (!card) return;

    if (this.selectedSutureId) {
      const s = this.sutureById.get(this.selectedSutureId);
      const bA = this.boneById.get(s.bonesA[0]);
      const bB = this.boneById.get(s.bonesB[0]);
      const isSamePair = !!s.singleBoneSplit;

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${s.type}</span>
            <h3 class="skull-detail-title">${s.name_it}</h3>
            <div class="skull-detail-latin">${s.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">✕</button>
        </div>

        <div class="skull-pair-legend">
          <button class="skull-pair-chip chip-a" data-jump-bone="${bA.id}">
            <span class="chip-dot" style="background:#F59E0B;"></span>
            <span>${bA.name_it}${isSamePair ? ' (Sx)' : ''}</span>
          </button>
          <span class="pair-arrow">↔</span>
          <button class="skull-pair-chip chip-b" data-jump-bone="${bB.id}">
            <span class="chip-dot" style="background:#38BDF8;"></span>
            <span>${bB.name_it}${isSamePair ? ' (Dx)' : ''}</span>
          </button>
        </div>

        <p class="skull-detail-desc">${s.description}</p>

        <div class="skull-detail-actions">
          <button class="skull-mini-btn" id="skull-peek-explode">
            ${this.explodeAmount > 0.15 ? 'Richiudi sutura' : 'Apri leggermente (25%)'}
          </button>
          ${s.landmarks && s.landmarks.length > 0 ? s.landmarks.map(lm => {
            const found = CRANIOMETRIC_POINTS.find(p => p.name_it.toLowerCase() === lm.toLowerCase());
            return found ? `<button class="skull-mini-btn accent" data-jump-point="${found.id}">Punto: ${found.name_it}</button>` : '';
          }).join('') : ''}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: s.name_it,
        nameLa: s.name_la,
        nameEn: s.name_la,
        contextHint: 'sutura cranio anatomia'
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
      // Find sutures involving this bone
      const relatedSutures = SKULL_SUTURES.filter(s =>
        s.bonesA.includes(b.id) || s.bonesB.includes(b.id)
      );

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${b.color};">${b.category === 'neurocranium' ? 'Neurocranio' : 'Splancnocranio'} · ${b.count}</span>
            <h3 class="skull-detail-title">${b.name_it}</h3>
            <div class="skull-detail-latin">${b.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">✕</button>
        </div>

        <p class="skull-detail-desc">${b.role}</p>

        <div class="skull-rel-header">
          <span>Rapporti Articolari (${b.articulatesWith.length})</span>
          <button class="skull-mini-btn ${this.neighborsOnly ? 'active' : ''}" id="skull-toggle-neighbors">
            ${this.neighborsOnly ? 'Solo vicini: ON' : 'Isola con vicini'}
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
                    <span>${nb.name_it}</span>
                  </button>
                `;
              }).join('')
            : '<span class="skull-empty-inline">Nessun rapporto osseo diretto (sospeso da legamenti).</span>'}
        </div>

        ${relatedSutures.length > 0 ? `
          <div class="skull-rel-header" style="margin-top:10px;">
            <span>Suture & Articolazioni (${relatedSutures.length})</span>
          </div>
          <div class="skull-chips-wrap">
            ${relatedSutures.map(s => `
              <button class="skull-suture-chip" data-jump-suture="${s.id}">${s.name_it}</button>
            `).join('')}
          </div>
        ` : ''}

        <div class="skull-rel-header" style="margin-top:10px;">
          <span>Reperi & Strutture Chiave</span>
        </div>
        <ul class="skull-features-list">
          ${b.keyFeatures.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: b.name_it,
        nameLa: b.name_la,
        nameEn: b.meshes[0] || b.name_la,
        contextHint: 'osso cranio anatomia'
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

    if (this.selectedPointId) {
      const p = this.pointById.get(this.selectedPointId);
      const uniqueBoneIds = [...new Set(p.bones.map(n => this.meshNameToBoneId.get(normMeshKey(n))).filter(Boolean))];

      card.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${p.viewMode === 'endocranial' ? 'Base Endocranica' : 'Punto Craniometrico'}</span>
            <h3 class="skull-detail-title">${p.name_it}</h3>
            <div class="skull-detail-latin">${p.subtitle}</div>
          </div>
          <button class="bento-close-btn small" id="skull-clear-sel" title="Mostra tutto il cranio">✕</button>
        </div>

        <p class="skull-detail-desc">${p.description}</p>

        <div class="skull-rel-header">
          <span>Ossa Coinvolte</span>
        </div>
        <div class="skull-chips-wrap">
          ${uniqueBoneIds.map(bid => {
            const b = this.boneById.get(bid);
            return b ? `
              <button class="skull-neighbor-chip" data-jump-bone="${b.id}">
                <span class="chip-dot" style="background:${b.color};"></span>
                <span>${b.name_it}</span>
              </button>
            ` : '';
          }).join('')}
        </div>
        <div class="wiki-source-card compact" id="skull-wiki-box"></div>
      `;

      renderWikipediaBox(card.querySelector('#skull-wiki-box'), {
        nameIt: p.name_it,
        nameLa: p.name_it,
        nameEn: p.name_it,
        contextHint: 'cranio anatomia'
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
    card.innerHTML = `
      <div class="skull-welcome-box">
        <div class="skull-welcome-title">Esplora Suture e Rapporti</div>
        <p class="skull-detail-desc">
          Tocca un <strong>osso direttamente sul modello 3D</strong> oppure scegli una <strong>sutura</strong> dall'elenco per evidenziare gli incastri, vedere i rapporti articolari o usare lo slider <strong>Esplodi</strong> in basso.
        </p>
      </div>
    `;
  }
}
