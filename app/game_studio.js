// ============================================================================
// KORP3D GAME STUDIO — ACTIVE RECALL 3D ANATOMY GAME (Inspired by AnatoMax)
// Modes:
//   - 'type'   (Pratica): Guided speed-typing with ghost answer + UP NEXT
//   - 'find'   (Trova 3D): Spatial 3D picking on real BVH meshes + Zoom hint
//   - 'recall' (Esame): Masked first-letter active recall (ranked personal bests)
//   - Daily Challenge (#N): Deterministic 10-part daily drill (3 easy / 4 med / 3 hard)
// Supports IT / EN / Official Latin TA2 nomenclature, synthesized Web Audio cues,
// segmented progress bar, achievements, and targeted mistake-review rounds.
// ============================================================================
import * as THREE from 'three';
import { getAppLang } from './i18n.js';

const STORAGE_KEY = 'korp3d_game_stats_v1';

// Color palettes for 3D target highlight (selectable in Game Settings)
const HIGHLIGHT_PRESETS = {
  orange: { hex: 0xff6b2b, css: '#FF6B2B', emissive: 0x9a2c00, label_it: 'Corallo', label_en: 'Coral' },
  blue: { hex: 0x1d5bff, css: '#1D5BFF', emissive: 0x0f2d8a, label_it: 'Blu KORP3D', label_en: 'KORP3D Blue' },
  gold: { hex: 0xf59e0b, css: '#F59E0B', emissive: 0x92400e, label_it: 'Oro', label_en: 'Gold' },
  lime: { hex: 0x22c55e, css: '#22C55E', emissive: 0x14532d, label_it: 'Verde', label_en: 'Green' },
  magenta: { hex: 0xec4899, css: '#EC4899', emissive: 0x831843, label_it: 'Rosa', label_en: 'Rose' }
};

// Real transparent 3D WebP renders for each Game Unit (100% real KORP3D geometry)
const UNIT_MEDIA = {
  skull: '../assets/renders/skull-open.webp',
  skeleton: '../assets/renders/body-open.webp',
  muscular: '../assets/renders/hero-body-ecorche.webp',
  cardio: '../assets/renders/heart-open.webp',
  visceral: '../assets/renders/respiratory-open.webp',
  nervous: '../assets/renders/skull.webp',
  dental: '../assets/renders/dental-open.webp'
};

// Deep-link mapping to open the corresponding 3D Atlas Studio from Game Hub
const UNIT_ATLAS_ACTION = {
  skull: 'skull',
  skeleton: 'body',
  muscular: 'body',
  cardio: 'organs:heart',
  visceral: 'organs:respiratory',
  nervous: 'skull',
  dental: 'dental'
};

// ============================================================================
// CURATED ANATOMICAL UNITS (100% verified against KORP3D GLB mesh names!)
// tier: 1 = Base (Basics), 2 = Dettagliato (Detailed), 3 = Avanzato (Advanced)
// ============================================================================
export const GAME_UNITS = {
  skull: {
    id: 'skull',
    icon: '💀',
    accent: '#8B5CF6',
    name_it: 'Cranio',
    name_en: 'Skull',
    sub_it: 'Neurocranio, splancnocranio e ossicini',
    sub_en: 'Neurocranium, facial bones & ossicles',
    systems: ['skeletal'],
    contextRe: /(frontal bone|parietal bone|occipital bone|temporal bone|sphenoid bone|ethmoid bone|mandible|maxilla|zygomatic bone|nasal bone|vomer|palatine bone|lacrimal bone|inferior nasal concha|hyoid bone|malleus|incus|stapes|upper .*incisor|upper canine|upper .*premolar|upper .*molar|lower .*incisor|lower canine|lower .*premolar|lower .*molar)/i,
    items: [
      { id: 'frontal', tier: 1, match: /^frontal bone/i, cat_it: 'Neurocranio', cat_en: 'Cranial bones', it: 'Osso frontale', en: 'Frontal bone', la: 'Os frontale' },
      { id: 'parietal', tier: 1, match: /^parietal bone/i, cat_it: 'Neurocranio', cat_en: 'Cranial bones', it: 'Osso parietale', en: 'Parietal bone', la: 'Os parietale' },
      { id: 'occipital', tier: 1, match: /^occipital bone/i, cat_it: 'Neurocranio', cat_en: 'Cranial bones', it: 'Osso occipitale', en: 'Occipital bone', la: 'Os occipitale' },
      { id: 'temporal', tier: 1, match: /^temporal bone/i, cat_it: 'Neurocranio', cat_en: 'Cranial bones', it: 'Osso temporale', en: 'Temporal bone', la: 'Os temporale' },
      { id: 'mandible', tier: 1, match: /^mandible$/i, cat_it: 'Splancnocranio', cat_en: 'Facial bones', it: 'Mandibola', en: 'Mandible', la: 'Mandibula' },
      { id: 'maxilla', tier: 1, match: /^maxilla/i, cat_it: 'Splancnocranio', cat_en: 'Facial bones', it: 'Osso mascellare', en: 'Maxilla', la: 'Maxilla' },
      { id: 'zygomatic', tier: 1, match: /^zygomatic bone/i, cat_it: 'Splancnocranio', cat_en: 'Facial bones', it: 'Osso zigomatico', en: 'Zygomatic bone', la: 'Os zygomaticum' },
      { id: 'nasal', tier: 1, match: /^nasal bone/i, cat_it: 'Splancnocranio', cat_en: 'Facial bones', it: 'Osso nasale', en: 'Nasal bone', la: 'Os nasale' },
      { id: 'sphenoid', tier: 1, match: /^sphenoid bone/i, cat_it: 'Base cranica', cat_en: 'Cranial base', it: 'Osso sfenoide', en: 'Sphenoid bone', la: 'Os sphenoidale' },
      { id: 'ethmoid', tier: 1, match: /^ethmoid bone/i, cat_it: 'Base cranica', cat_en: 'Cranial base', it: 'Osso etmoide', en: 'Ethmoid bone', la: 'Os ethmoidale' },
      { id: 'vomer', tier: 2, match: /^vomer$/i, cat_it: 'Setto nasale', cat_en: 'Facial bones', it: 'Vomere', en: 'Vomer', la: 'Vomer' },
      { id: 'lacrimal', tier: 2, match: /^lacrimal bone/i, cat_it: 'Orbita mediale', cat_en: 'Facial bones', it: 'Osso lacrimale', en: 'Lacrimal bone', la: 'Os lacrimale' },
      { id: 'palatine', tier: 2, match: /^palatine bone/i, cat_it: 'Palato duro', cat_en: 'Facial bones', it: 'Osso palatino', en: 'Palatine bone', la: 'Os palatinum' },
      { id: 'inf_concha', tier: 2, match: /^inferior nasal concha/i, cat_it: 'Cavità nasale', cat_en: 'Facial bones', it: 'Conca nasale inferiore', en: 'Inferior nasal concha', la: 'Concha nasalis inferior' },
      { id: 'hyoid', tier: 2, match: /^hyoid bone/i, cat_it: 'Collo anteriore', cat_en: 'Anterior neck', it: 'Osso ioide', en: 'Hyoid bone', la: 'Os hyoideum' },
      { id: 'malleus', tier: 3, match: /^malleus/i, cat_it: 'Ossicini udito', cat_en: 'Ear ossicles', it: 'Martello', en: 'Malleus', la: 'Malleus' },
      { id: 'incus', tier: 3, match: /^incus/i, cat_it: 'Ossicini udito', cat_en: 'Ear ossicles', it: 'Incudine', en: 'Incus', la: 'Incus' },
      { id: 'stapes', tier: 3, match: /^stapes/i, cat_it: 'Ossicini udito', cat_en: 'Ear ossicles', it: 'Staffa', en: 'Stapes', la: 'Stapes' }
    ]
  },

  skeleton: {
    id: 'skeleton',
    icon: '🦴',
    accent: '#F59E0B',
    name_it: 'Scheletro',
    name_en: 'Skeleton',
    sub_it: 'Ossa lunghe, cingoli, rachide, carpo e tarso',
    sub_en: 'Long bones, girdles, spine, carpus & tarsus',
    systems: ['skeletal'],
    contextRe: null,
    items: [
      { id: 'femur', tier: 1, match: /^femur/i, cat_it: 'Arto inferiore', cat_en: 'Lower limb', it: 'Femore', en: 'Femur', la: 'Os femoris' },
      { id: 'tibia', tier: 1, match: /^tibia/i, cat_it: 'Gamba', cat_en: 'Lower limb', it: 'Tibia', en: 'Tibia', la: 'Tibia' },
      { id: 'fibula', tier: 1, match: /^fibula/i, cat_it: 'Gamba', cat_en: 'Lower limb', it: 'Fibula', en: 'Fibula', la: 'Fibula' },
      { id: 'patella', tier: 1, match: /^patella/i, cat_it: 'Ginocchio', cat_en: 'Lower limb', it: 'Patella', en: 'Patella', la: 'Patella' },
      { id: 'humerus', tier: 1, match: /^humerus/i, cat_it: 'Braccio', cat_en: 'Upper limb', it: 'Omero', en: 'Humerus', la: 'Humerus' },
      { id: 'radius', tier: 1, match: /^radius/i, cat_it: 'Avambraccio', cat_en: 'Upper limb', it: 'Radio', en: 'Radius', la: 'Radius' },
      { id: 'ulna', tier: 1, match: /^ulna/i, cat_it: 'Avambraccio', cat_en: 'Upper limb', it: 'Ulna', en: 'Ulna', la: 'Ulna' },
      { id: 'clavicle', tier: 1, match: /^clavicle/i, cat_it: 'Cingolo scapolare', cat_en: 'Shoulder girdle', it: 'Clavicola', en: 'Clavicle', la: 'Clavicula' },
      { id: 'scapula', tier: 1, match: /^scapula/i, cat_it: 'Cingolo scapolare', cat_en: 'Shoulder girdle', it: 'Scapola', en: 'Scapula', la: 'Scapula' },
      { id: 'sternum', tier: 1, match: /^(manubrium of sternum|body of sternum|xiphoid process)/i, cat_it: 'Gabbia toracica', cat_en: 'Thoracic cage', it: 'Sterno', en: 'Sternum', la: 'Sternum' },
      { id: 'hip_bone', tier: 1, match: /^hip bone/i, cat_it: 'Bacino', cat_en: 'Pelvic girdle', it: 'Osso anca', en: 'Hip bone', la: 'Os coxae' },
      { id: 'sacrum', tier: 1, match: /^sacrum/i, cat_it: 'Colonna vertebrale', cat_en: 'Vertebral column', it: 'Osso sacro', en: 'Sacrum', la: 'Os sacrum' },
      { id: 'atlas', tier: 2, match: /^atlas \(c1\)/i, cat_it: 'Rachide cervicale', cat_en: 'Cervical spine', it: 'Atlante', en: 'Atlas', la: 'Atlas' },
      { id: 'axis', tier: 2, match: /^axis \(c2\)/i, cat_it: 'Rachide cervicale', cat_en: 'Cervical spine', it: 'Epistrofeo', en: 'Axis', la: 'Axis' },
      { id: 'coccyx', tier: 2, match: /^coccyx/i, cat_it: 'Colonna vertebrale', cat_en: 'Vertebral column', it: 'Coccige', en: 'Coccyx', la: 'Os coccygis' },
      { id: 'calcaneus', tier: 2, match: /^calcaneus/i, cat_it: 'Tarso', cat_en: 'Foot & tarsus', it: 'Calcagno', en: 'Calcaneus', la: 'Calcaneus' },
      { id: 'talus', tier: 2, match: /^talus/i, cat_it: 'Tarso', cat_en: 'Foot & tarsus', it: 'Astragalo', en: 'Talus', la: 'Talus' },
      { id: 'first_rib', tier: 2, match: /^first rib/i, cat_it: 'Gabbia toracica', cat_en: 'Thoracic cage', it: 'Prima costa', en: 'First rib', la: 'Costa prima' },
      { id: 'scaphoid', tier: 3, match: /^scaphoid bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Scafoide', en: 'Scaphoid bone', la: 'Os scaphoideum' },
      { id: 'lunate', tier: 3, match: /^lunate bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Semilunare', en: 'Lunate bone', la: 'Os lunatum' },
      { id: 'triquetrum', tier: 3, match: /^triquetrum bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Piramidale', en: 'Triquetrum bone', la: 'Os triquetrum' },
      { id: 'pisiform', tier: 3, match: /^pisiform bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Pisiforme', en: 'Pisiform bone', la: 'Os pisiforme' },
      { id: 'trapezium', tier: 3, match: /^trapezium bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Trapezio', en: 'Trapezium bone', la: 'Os trapezium' },
      { id: 'capitate', tier: 3, match: /^capitate bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Capitato', en: 'Capitate bone', la: 'Os capitatum' },
      { id: 'hamate', tier: 3, match: /^hamate bone/i, cat_it: 'Carpo', cat_en: 'Carpal bones', it: 'Uncinato', en: 'Hamate bone', la: 'Os hamatum' },
      { id: 'navicular', tier: 3, match: /^navicular bone/i, cat_it: 'Tarso', cat_en: 'Tarsal bones', it: 'Osso navicolare', en: 'Navicular bone', la: 'Os naviculare' },
      { id: 'cuboid', tier: 3, match: /^cuboid bone/i, cat_it: 'Tarso', cat_en: 'Tarsal bones', it: 'Osso cuboide', en: 'Cuboid bone', la: 'Os cuboideum' }
    ]
  },

  muscular: {
    id: 'muscular',
    icon: '💪',
    accent: '#EF4444',
    name_it: 'Muscoli',
    name_en: 'Muscles',
    sub_it: 'Muscolatura superficiale, profonda e cuffia',
    sub_en: 'Superficial, deep & rotator cuff muscles',
    systems: ['muscular'],
    contextRe: null,
    excludeRe: /(fascia|bursa|tendon sheath|septum|retinaculum)/i,
    items: [
      { id: 'deltoid', tier: 1, match: /part of deltoid muscle/i, cat_it: 'Spalla', cat_en: 'Shoulder', it: 'Deltoide', en: 'Deltoid', la: 'Musculus deltoideus' },
      { id: 'pec_major', tier: 1, match: /pectoralis major muscle/i, cat_it: 'Torace', cat_en: 'Thorax', it: 'Grande pettorale', en: 'Pectoralis major', la: 'Musculus pectoralis major' },
      { id: 'biceps_brachii', tier: 1, match: /head of biceps brachii/i, cat_it: 'Braccio anteriore', cat_en: 'Anterior arm', it: 'Bicipite brachiale', en: 'Biceps brachii', la: 'Musculus biceps brachii' },
      { id: 'triceps_brachii', tier: 1, match: /head of triceps brachii/i, cat_it: 'Braccio posteriore', cat_en: 'Posterior arm', it: 'Tricipite brachiale', en: 'Triceps brachii', la: 'Musculus triceps brachii' },
      { id: 'trapezius', tier: 1, match: /part of trapezius muscle/i, cat_it: 'Dorso', cat_en: 'Back', it: 'Trapezio', en: 'Trapezius', la: 'Musculus trapezius' },
      { id: 'latissimus', tier: 1, match: /^latissimus dorsi muscle/i, cat_it: 'Dorso', cat_en: 'Back', it: 'Gran dorsale', en: 'Latissimus dorsi', la: 'Musculus latissimus dorsi' },
      { id: 'rectus_abdominis', tier: 1, match: /^rectus abdominis muscle/i, cat_it: 'Addome', cat_en: 'Abdomen', it: 'Retto addome', en: 'Rectus abdominis', la: 'Musculus rectus abdominis' },
      { id: 'gluteus_max', tier: 1, match: /^gluteus maximus muscle/i, cat_it: 'Regione glutea', cat_en: 'Gluteal region', it: 'Grande gluteo', en: 'Gluteus maximus', la: 'Musculus gluteus maximus' },
      { id: 'rectus_femoris', tier: 1, match: /^rectus femoris muscle/i, cat_it: 'Quadricipite', cat_en: 'Anterior thigh', it: 'Retto femorale', en: 'Rectus femoris', la: 'Musculus rectus femoris' },
      { id: 'sartorius', tier: 1, match: /^sartorius muscle/i, cat_it: 'Coscia anteriore', cat_en: 'Anterior thigh', it: 'Sartorio', en: 'Sartorius', la: 'Musculus sartorius' },
      { id: 'gastrocnemius', tier: 1, match: /head of gastrocnemius/i, cat_it: 'Polpaccio', cat_en: 'Posterior leg', it: 'Gastrocnemio', en: 'Gastrocnemius', la: 'Musculus gastrocnemius' },
      { id: 'scm', tier: 1, match: /^sternocleidomastoid muscle/i, cat_it: 'Collo', cat_en: 'Neck', it: 'Sternocleidomastoideo', en: 'Sternocleidomastoid', la: 'Musculus sternocleidomastoideus' },
      { id: 'ext_oblique', tier: 2, match: /^external abdominal oblique muscle/i, cat_it: 'Addome', cat_en: 'Abdomen', it: 'Obliquo esterno', en: 'External oblique', la: 'Musculus obliquus externus' },
      { id: 'serratus_ant', tier: 2, match: /^serratus anterior muscle/i, cat_it: 'Torace laterale', cat_en: 'Lateral thorax', it: 'Dentato anteriore', en: 'Serratus anterior', la: 'Musculus serratus anterior' },
      { id: 'pec_minor', tier: 2, match: /^pectoralis minor muscle/i, cat_it: 'Torace profondo', cat_en: 'Deep thorax', it: 'Piccolo pettorale', en: 'Pectoralis minor', la: 'Musculus pectoralis minor' },
      { id: 'brachialis', tier: 2, match: /^brachialis muscle/i, cat_it: 'Braccio', cat_en: 'Arm', it: 'Brachiale', en: 'Brachialis', la: 'Musculus brachialis' },
      { id: 'brachioradialis', tier: 2, match: /^brachioradialis muscle/i, cat_it: 'Avambraccio', cat_en: 'Forearm', it: 'Brachioradiale', en: 'Brachioradialis', la: 'Musculus brachioradialis' },
      { id: 'gluteus_med', tier: 2, match: /^gluteus medius muscle/i, cat_it: 'Regione glutea', cat_en: 'Gluteal region', it: 'Medio gluteo', en: 'Gluteus medius', la: 'Musculus gluteus medius' },
      { id: 'vastus_lat', tier: 2, match: /^vastus lateralis muscle/i, cat_it: 'Quadricipite', cat_en: 'Anterior thigh', it: 'Vasto laterale', en: 'Vastus lateralis', la: 'Musculus vastus lateralis' },
      { id: 'vastus_med', tier: 2, match: /^vastus medialis muscle/i, cat_it: 'Quadricipite', cat_en: 'Anterior thigh', it: 'Vasto mediale', en: 'Vastus medialis', la: 'Musculus vastus medialis' },
      { id: 'tibialis_ant', tier: 2, match: /^tibialis anterior muscle/i, cat_it: 'Gamba anteriore', cat_en: 'Anterior leg', it: 'Tibiale anteriore', en: 'Tibialis anterior', la: 'Musculus tibialis anterior' },
      { id: 'soleus', tier: 2, match: /^soleus muscle/i, cat_it: 'Gamba posteriore', cat_en: 'Posterior leg', it: 'Soleo', en: 'Soleus', la: 'Musculus soleus' },
      { id: 'diaphragm', tier: 3, match: /^diaphragm$/i, cat_it: 'Respirazione', cat_en: 'Thorax', it: 'Diaframma', en: 'Diaphragm', la: 'Diaphragma' },
      { id: 'supraspinatus', tier: 3, match: /^supraspinatus muscle/i, cat_it: 'Cuffia rotatori', cat_en: 'Rotator cuff', it: 'Sopraspinato', en: 'Supraspinatus', la: 'Musculus supraspinatus' },
      { id: 'infraspinatus', tier: 3, match: /^infraspinatus muscle/i, cat_it: 'Cuffia rotatori', cat_en: 'Rotator cuff', it: 'Infraspinato', en: 'Infraspinatus', la: 'Musculus infraspinatus' },
      { id: 'subscapularis', tier: 3, match: /^subscapularis muscle/i, cat_it: 'Cuffia rotatori', cat_en: 'Rotator cuff', it: 'Sottoscapolare', en: 'Subscapularis', la: 'Musculus subscapularis' },
      { id: 'psoas_major', tier: 3, match: /^psoas major/i, cat_it: 'Parete posteriore', cat_en: 'Hip flexors', it: 'Grande psoas', en: 'Psoas major', la: 'Musculus psoas major' },
      { id: 'piriformis', tier: 3, match: /^piriformis muscle/i, cat_it: 'Pelvi profonda', cat_en: 'Deep gluteal', it: 'Piriforme', en: 'Piriformis', la: 'Musculus piriformis' },
      { id: 'gracilis', tier: 3, match: /^gracilis muscle/i, cat_it: 'Coscia mediale', cat_en: 'Medial thigh', it: 'Gracile', en: 'Gracilis', la: 'Musculus gracilis' },
      { id: 'semitendinosus', tier: 3, match: /^semitendinosus muscle/i, cat_it: 'Ischiocrurali', cat_en: 'Hamstrings', it: 'Semitendinoso', en: 'Semitendinosus', la: 'Musculus semitendinosus' },
      { id: 'masseter', tier: 3, match: /part of masseter/i, cat_it: 'Masticatori', cat_en: 'Mastication', it: 'Massetere', en: 'Masseter', la: 'Musculus masseter' },
      { id: 'temporalis', tier: 3, match: /^temporalis muscle/i, cat_it: 'Masticatori', cat_en: 'Mastication', it: 'Muscolo temporale', en: 'Temporalis', la: 'Musculus temporalis' }
    ]
  },

  cardio: {
    id: 'cardio',
    icon: '❤️',
    accent: '#E11D48',
    name_it: 'Cuore & Vasi',
    name_en: 'Heart & Vessels',
    sub_it: 'Camere, valvole, coronarie e grandi tronchi',
    sub_en: 'Chambers, valves, coronaries & great vessels',
    systems: ['cardiovascular'],
    contextRe: null,
    items: [
      { id: 'right_atrium', tier: 1, match: /^right atrium$/i, cat_it: 'Cuore', cat_en: 'Heart chambers', it: 'Atrio destro', en: 'Right atrium', la: 'Atrium dextrum' },
      { id: 'left_atrium', tier: 1, match: /^left atrium$/i, cat_it: 'Cuore', cat_en: 'Heart chambers', it: 'Atrio sinistro', en: 'Left atrium', la: 'Atrium sinistrum' },
      { id: 'right_ventricle', tier: 1, match: /^right ventricle$/i, cat_it: 'Cuore', cat_en: 'Heart chambers', it: 'Ventricolo destro', en: 'Right ventricle', la: 'Ventriculus dexter' },
      { id: 'left_ventricle', tier: 1, match: /^left ventricle$/i, cat_it: 'Cuore', cat_en: 'Heart chambers', it: 'Ventricolo sinistro', en: 'Left ventricle', la: 'Ventriculus sinister' },
      { id: 'asc_aorta', tier: 1, match: /^ascending aorta$/i, cat_it: 'Grandi arterie', cat_en: 'Great arteries', it: 'Aorta ascendente', en: 'Ascending aorta', la: 'Aorta ascendens' },
      { id: 'pulm_trunk', tier: 1, match: /^pulmonary trunk$/i, cat_it: 'Grandi arterie', cat_en: 'Great arteries', it: 'Tronco polmonare', en: 'Pulmonary trunk', la: 'Truncus pulmonalis' },
      { id: 'svc', tier: 1, match: /^superior vena cava$/i, cat_it: 'Grandi vene', cat_en: 'Great veins', it: 'Vena cava superiore', en: 'Superior vena cava', la: 'Vena cava superior' },
      { id: 'abd_aorta', tier: 1, match: /^abdominal aorta$/i, cat_it: 'Aorta', cat_en: 'Aorta', it: 'Aorta addominale', en: 'Abdominal aorta', la: 'Aorta abdominalis' },
      { id: 'lca', tier: 1, match: /^left coronary artery$/i, cat_it: 'Circolo coronarico', cat_en: 'Coronary vessels', it: 'Coronaria sinistra', en: 'Left coronary artery', la: 'Arteria coronaria sinistra' },
      { id: 'rca', tier: 1, match: /^right coronary artery$/i, cat_it: 'Circolo coronarico', cat_en: 'Coronary vessels', it: 'Coronaria destra', en: 'Right coronary artery', la: 'Arteria coronaria dextra' },
      { id: 'aortic_valve', tier: 2, match: /^(left coronary leaflet|right coronary leaflet|non-coronary leaflet)$/i, cat_it: 'Valvole cardiache', cat_en: 'Heart valves', it: 'Valvola aortica', en: 'Aortic valve', la: 'Valva aortae' },
      { id: 'pulm_valve', tier: 2, match: /semilunar leaflet of pulmonary valve/i, cat_it: 'Valvole cardiache', cat_en: 'Heart valves', it: 'Valvola polmonare', en: 'Pulmonary valve', la: 'Valva trunci pulmonalis' },
      { id: 'ivc', tier: 2, match: /^inferior vena cava/i, cat_it: 'Grandi vene', cat_en: 'Great veins', it: 'Vena cava inferiore', en: 'Inferior vena cava', la: 'Vena cava inferior' },
      { id: 'thor_aorta', tier: 2, match: /^thoracic aorta$/i, cat_it: 'Aorta', cat_en: 'Aorta', it: 'Aorta toracica', en: 'Thoracic aorta', la: 'Aorta thoracica' },
      { id: 'carotid', tier: 2, match: /common carotid artery/i, cat_it: 'Collo', cat_en: 'Head & neck', it: 'Carotide comune', en: 'Common carotid artery', la: 'Arteria carotis communis' },
      { id: 'int_jugular', tier: 2, match: /^internal jugular vein/i, cat_it: 'Collo', cat_en: 'Head & neck', it: 'Giugulare interna', en: 'Internal jugular vein', la: 'Vena jugularis interna' },
      { id: 'femoral_art', tier: 2, match: /^femoral artery/i, cat_it: 'Arto inferiore', cat_en: 'Lower limb', it: 'Arteria femorale', en: 'Femoral artery', la: 'Arteria femoralis' },
      { id: 'brachial_art', tier: 2, match: /^brachial artery/i, cat_it: 'Arto superiore', cat_en: 'Upper limb', it: 'Arteria brachiale', en: 'Brachial artery', la: 'Arteria brachialis' },
      { id: 'coeliac', tier: 3, match: /^coeliac trunk$/i, cat_it: 'Rami addominali', cat_en: 'Abdominal branches', it: 'Tronco celiaco', en: 'Coeliac trunk', la: 'Truncus coeliacus' },
      { id: 'sma', tier: 3, match: /^superior mesenteric artery$/i, cat_it: 'Rami addominali', cat_en: 'Abdominal branches', it: 'Mesenterica superiore', en: 'Superior mesenteric artery', la: 'Arteria mesenterica superior' },
      { id: 'splenic_art', tier: 3, match: /^splenic artery$/i, cat_it: 'Rami addominali', cat_en: 'Abdominal branches', it: 'Arteria splenica', en: 'Splenic artery', la: 'Arteria splenica' },
      { id: 'radial_art', tier: 3, match: /^radial artery/i, cat_it: 'Avambraccio', cat_en: 'Upper limb', it: 'Arteria radiale', en: 'Radial artery', la: 'Arteria radialis' },
      { id: 'ulnar_art', tier: 3, match: /^ulnar artery/i, cat_it: 'Avambraccio', cat_en: 'Upper limb', it: 'Arteria ulnare', en: 'Ulnar artery', la: 'Arteria ulnaris' },
      { id: 'great_saph', tier: 3, match: /^great saphenous vein/i, cat_it: 'Vene arto inf.', cat_en: 'Lower limb veins', it: 'Grande safena', en: 'Great saphenous vein', la: 'Vena saphena magna' },
      { id: 'azygos', tier: 3, match: /^azygos vein$/i, cat_it: 'Mediastino', cat_en: 'Thoracic veins', it: 'Vena azigos', en: 'Azygos vein', la: 'Vena azygos' },
      { id: 'coronary_sinus', tier: 3, match: /^coronary sinus$/i, cat_it: 'Circolo coronarico', cat_en: 'Coronary vessels', it: 'Seno coronarico', en: 'Coronary sinus', la: 'Sinus coronarius' }
    ]
  },

  visceral: {
    id: 'visceral',
    icon: '🫁',
    accent: '#0EA5E9',
    name_it: 'Organi & Visceri',
    name_en: 'Organs & Viscera',
    sub_it: 'Polmoni, digerente, fegato, reni e ghiandole',
    sub_en: 'Lungs, digestive tract, liver, kidneys & glands',
    systems: ['visceral'],
    contextRe: null,
    items: [
      { id: 'trachea', tier: 1, match: /^trachea$/i, cat_it: 'Respiratorio', cat_en: 'Respiratory', it: 'Trachea', en: 'Trachea', la: 'Trachea' },
      { id: 'right_lung', tier: 1, match: /lobe of right lung/i, cat_it: 'Respiratorio', cat_en: 'Respiratory', it: 'Polmone destro', en: 'Right lung', la: 'Pulmo dexter' },
      { id: 'left_lung', tier: 1, match: /lobe of left lung/i, cat_it: 'Respiratorio', cat_en: 'Respiratory', it: 'Polmone sinistro', en: 'Left lung', la: 'Pulmo sinister' },
      { id: 'liver', tier: 1, match: /^(liver|.*segment of liver.*)$/i, cat_it: 'Digerente', cat_en: 'Digestive', it: 'Fegato', en: 'Liver', la: 'Hepar' },
      { id: 'stomach', tier: 1, match: /^stomach$/i, cat_it: 'Digerente', cat_en: 'Digestive', it: 'Stomaco', en: 'Stomach', la: 'Gaster' },
      { id: 'pancreas', tier: 1, match: /^pancreas$/i, cat_it: 'Digerente', cat_en: 'Digestive', it: 'Pancreas', en: 'Pancreas', la: 'Pancreas' },
      { id: 'gallbladder', tier: 1, match: /^gallbladder$/i, cat_it: 'Vie biliari', cat_en: 'Biliary tract', it: 'Cistifellea', en: 'Gallbladder', la: 'Vesica biliaris' },
      { id: 'kidney', tier: 1, match: /^kidney/i, cat_it: 'Urinario', cat_en: 'Urinary', it: 'Rene', en: 'Kidney', la: 'Ren' },
      { id: 'bladder', tier: 1, match: /^urinary bladder$/i, cat_it: 'Urinario', cat_en: 'Urinary', it: 'Vescica urinaria', en: 'Urinary bladder', la: 'Vesica urinaria' },
      { id: 'oesophagus', tier: 1, match: /^oesophagus$/i, cat_it: 'Digerente', cat_en: 'Digestive', it: 'Esofago', en: 'Esophagus', la: 'Oesophagus' },
      { id: 'duodenum', tier: 2, match: /^duodenum$/i, cat_it: 'Intestino tenue', cat_en: 'Small intestine', it: 'Duodeno', en: 'Duodenum', la: 'Duodenum' },
      { id: 'jejunum', tier: 2, match: /^jejunum$/i, cat_it: 'Intestino tenue', cat_en: 'Small intestine', it: 'Digiuno', en: 'Jejunum', la: 'Jejunum' },
      { id: 'asc_colon', tier: 2, match: /^ascending colon$/i, cat_it: 'Intestino crasso', cat_en: 'Large intestine', it: 'Colon ascendente', en: 'Ascending colon', la: 'Colon ascendens' },
      { id: 'trans_colon', tier: 2, match: /^transverse colon$/i, cat_it: 'Intestino crasso', cat_en: 'Large intestine', it: 'Colon trasverso', en: 'Transverse colon', la: 'Colon transversum' },
      { id: 'desc_colon', tier: 2, match: /^descending colon$/i, cat_it: 'Intestino crasso', cat_en: 'Large intestine', it: 'Colon discendente', en: 'Descending colon', la: 'Colon descendens' },
      { id: 'sig_colon', tier: 2, match: /^sigmoid colon$/i, cat_it: 'Intestino crasso', cat_en: 'Large intestine', it: 'Colon sigmoideo', en: 'Sigmoid colon', la: 'Colon sigmoideum' },
      { id: 'appendix', tier: 2, match: /^vermiform appendix$/i, cat_it: 'Intestino crasso', cat_en: 'Large intestine', it: 'Appendice vermiforme', en: 'Vermiform appendix', la: 'Appendix vermiformis' },
      { id: 'thyroid', tier: 2, match: /^thyroid gland$/i, cat_it: 'Endocrino', cat_en: 'Endocrine', it: 'Tiroide', en: 'Thyroid gland', la: 'Glandula thyroidea' },
      { id: 'adrenal', tier: 3, match: /^suprarenal gland/i, cat_it: 'Endocrino', cat_en: 'Endocrine', it: 'Surrene', en: 'Adrenal gland', la: 'Glandula suprarenalis' },
      { id: 'ureter', tier: 3, match: /^ureter/i, cat_it: 'Urinario', cat_en: 'Urinary', it: 'Uretere', en: 'Ureter', la: 'Ureter' },
      { id: 'renal_pelvis', tier: 3, match: /^renal pelvis/i, cat_it: 'Urinario', cat_en: 'Urinary', it: 'Pelvi renale', en: 'Renal pelvis', la: 'Pelvis renalis' },
      { id: 'prostate', tier: 3, match: /^prostate$/i, cat_it: 'Genitale', cat_en: 'Genital', it: 'Prostata', en: 'Prostate', la: 'Prostata' },
      { id: 'bile_duct', tier: 3, match: /^bile duct$/i, cat_it: 'Vie biliari', cat_en: 'Biliary tract', it: 'Coledoco', en: 'Bile duct', la: 'Ductus choledochus' },
      { id: 'parotid', tier: 3, match: /^parotid gland/i, cat_it: 'Ghiandole salivari', cat_en: 'Salivary glands', it: 'Parotide', en: 'Parotid gland', la: 'Glandula parotidea' },
      { id: 'epiglottis', tier: 3, match: /^epiglottis$/i, cat_it: 'Laringe', cat_en: 'Larynx', it: 'Epiglottide', en: 'Epiglottis', la: 'Epiglottis' }
    ]
  },

  nervous: {
    id: 'nervous',
    icon: '🧠',
    accent: '#D97706',
    name_it: 'Nervoso & I–XII',
    name_en: 'Nervous & CN I–XII',
    sub_it: 'Encefalo, tronco, nervi cranici e periferici',
    sub_en: 'Brain, brainstem, cranial & peripheral nerves',
    systems: ['nervous'],
    contextRe: null,
    items: [
      { id: 'corpus_callosum', tier: 1, match: /^corpus callosum/i, cat_it: 'Telencefalo', cat_en: 'Brain', it: 'Corpo calloso', en: 'Corpus callosum', la: 'Corpus callosum' },
      { id: 'thalamus', tier: 1, match: /^thalamus/i, cat_it: 'Diencefalo', cat_en: 'Diencephalon', it: 'Talamo', en: 'Thalamus', la: 'Thalamus' },
      { id: 'hypothalamus', tier: 1, match: /^hypothalamus/i, cat_it: 'Diencefalo', cat_en: 'Diencephalon', it: 'Ipotalamo', en: 'Hypothalamus', la: 'Hypothalamus' },
      { id: 'hippocampus', tier: 1, match: /^hippocampus/i, cat_it: 'Sistema limbico', cat_en: 'Limbic system', it: 'Ippocampo', en: 'Hippocampus', la: 'Hippocampus' },
      { id: 'midbrain', tier: 1, match: /^midbrain/i, cat_it: 'Tronco encefalico', cat_en: 'Brainstem', it: 'Mesencefalo', en: 'Midbrain', la: 'Mesencephalon' },
      { id: 'pons', tier: 1, match: /^pons/i, cat_it: 'Tronco encefalico', cat_en: 'Brainstem', it: 'Ponte', en: 'Pons', la: 'Pons' },
      { id: 'medulla', tier: 1, match: /^medulla oblongata/i, cat_it: 'Tronco encefalico', cat_en: 'Brainstem', it: 'Midollo allungato', en: 'Medulla oblongata', la: 'Medulla oblongata' },
      { id: 'sciatic', tier: 1, match: /^sciatic nerve/i, cat_it: 'Plesso sacrale', cat_en: 'Lower limb nerve', it: 'Nervo sciatico', en: 'Sciatic nerve', la: 'Nervus ischiadicus' },
      { id: 'median_n', tier: 1, match: /^median nerve/i, cat_it: 'Plesso brachiale', cat_en: 'Upper limb nerve', it: 'Nervo mediano', en: 'Median nerve', la: 'Nervus medianus' },
      { id: 'femoral_n', tier: 1, match: /^femoral nerve/i, cat_it: 'Plesso lombare', cat_en: 'Lower limb nerve', it: 'Nervo femorale', en: 'Femoral nerve', la: 'Nervus femoralis' },
      { id: 'cn1', tier: 2, match: /^olfactory nerve \(i\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo olfattivo', en: 'Olfactory nerve', la: 'Nervus olfactorius' },
      { id: 'cn2', tier: 2, match: /^optic nerve \(ii\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo ottico', en: 'Optic nerve', la: 'Nervus opticus' },
      { id: 'cn3', tier: 2, match: /^oculomotor nerve \(iii\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo oculomotore', en: 'Oculomotor nerve', la: 'Nervus oculomotorius' },
      { id: 'cn5', tier: 2, match: /^trigeminal nerve \(v\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo trigemino', en: 'Trigeminal nerve', la: 'Nervus trigeminus' },
      { id: 'cn7', tier: 2, match: /^facial nerve \(vii\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo facciale', en: 'Facial nerve', la: 'Nervus facialis' },
      { id: 'cn8', tier: 2, match: /^vestibulocochlear nerve \(viii\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo vestibolococleare', en: 'Vestibulocochlear nerve', la: 'Nervus vestibulocochlearis' },
      { id: 'cn10', tier: 2, match: /^vagus nerve \(x\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo vago', en: 'Vagus nerve', la: 'Nervus vagus' },
      { id: 'cn12', tier: 2, match: /^hypoglossal nerve \(xii\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo ipoglosso', en: 'Hypoglossal nerve', la: 'Nervus hypoglossus' },
      { id: 'cn4', tier: 3, match: /^trochlear nerve \(iv\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo trocleare', en: 'Trochlear nerve', la: 'Nervus trochlearis' },
      { id: 'cn6', tier: 3, match: /^abducens nerve \(vi\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo abducente', en: 'Abducens nerve', la: 'Nervus abducens' },
      { id: 'cn9', tier: 3, match: /^glossopharyngeal nerve \(ix\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo glossofaringeo', en: 'Glossopharyngeal nerve', la: 'Nervus glossopharyngeus' },
      { id: 'cn11', tier: 3, match: /^accessory nerve \(xi\)/i, cat_it: 'Nervi cranici', cat_en: 'Cranial nerves', it: 'Nervo accessorio', en: 'Accessory nerve', la: 'Nervus accessorius' },
      { id: 'axillary_n', tier: 3, match: /^axillary nerve/i, cat_it: 'Plesso brachiale', cat_en: 'Brachial plexus', it: 'Nervo ascellare', en: 'Axillary nerve', la: 'Nervus axillaris' },
      { id: 'fibular_n', tier: 3, match: /^common fibular nerve/i, cat_it: 'Arto inferiore', cat_en: 'Lower limb nerve', it: 'Nervo fibulare comune', en: 'Common fibular nerve', la: 'Nervus fibularis communis' }
    ]
  },

  dental: {
    id: 'dental',
    icon: '🦷',
    accent: '#10B981',
    name_it: 'Odontoiatria FDI',
    name_en: 'Dental FDI',
    sub_it: 'Arcate dentarie e codici FDI 11–47',
    sub_en: 'Dental arches & FDI 11–47 notation',
    systems: ['skeletal'],
    contextRe: /(mandible|maxilla|upper .*incisor|upper canine|upper .*premolar|upper .*molar|lower .*incisor|lower canine|lower .*premolar|lower .*molar)/i,
    items: [
      { id: 'd11', tier: 1, match: /^upper medial incisor\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '11', en: '11', la: 'Dens 11', subLabel_it: 'Incisivo centrale sup. dx', subLabel_en: 'Upper right central incisor' },
      { id: 'd13', tier: 1, match: /^upper canine\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '13', en: '13', la: 'Dens 13', subLabel_it: 'Canino superiore dx', subLabel_en: 'Upper right canine' },
      { id: 'd16', tier: 1, match: /^upper first molar tooth\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '16', en: '16', la: 'Dens 16', subLabel_it: 'Primo molare sup. dx', subLabel_en: 'Upper right first molar' },
      { id: 'd21', tier: 1, match: /^upper medial incisor\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '21', en: '21', la: 'Dens 21', subLabel_it: 'Incisivo centrale sup. sx', subLabel_en: 'Upper left central incisor' },
      { id: 'd23', tier: 1, match: /^upper canine\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '23', en: '23', la: 'Dens 23', subLabel_it: 'Canino superiore sx', subLabel_en: 'Upper left canine' },
      { id: 'd26', tier: 1, match: /^upper first molar tooth\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '26', en: '26', la: 'Dens 26', subLabel_it: 'Primo molare sup. sx', subLabel_en: 'Upper left first molar' },
      { id: 'd31', tier: 1, match: /^lower medial incisor\.l$/i, cat_it: 'Quadrante 3 · Inf Sx', cat_en: 'Quadrant 3 · Lower L', it: '31', en: '31', la: 'Dens 31', subLabel_it: 'Incisivo centrale inf. sx', subLabel_en: 'Lower left central incisor' },
      { id: 'd36', tier: 1, match: /^lower first molar tooth\.l$/i, cat_it: 'Quadrante 3 · Inf Sx', cat_en: 'Quadrant 3 · Lower L', it: '36', en: '36', la: 'Dens 36', subLabel_it: 'Primo molare inf. sx', subLabel_en: 'Lower left first molar' },
      { id: 'd41', tier: 1, match: /^lower medial incisor\.r$/i, cat_it: 'Quadrante 4 · Inf Dx', cat_en: 'Quadrant 4 · Lower R', it: '41', en: '41', la: 'Dens 41', subLabel_it: 'Incisivo centrale inf. dx', subLabel_en: 'Lower right central incisor' },
      { id: 'd46', tier: 1, match: /^lower first molar tooth\.r$/i, cat_it: 'Quadrante 4 · Inf Dx', cat_en: 'Quadrant 4 · Lower R', it: '46', en: '46', la: 'Dens 46', subLabel_it: 'Primo molare inf. dx', subLabel_en: 'Lower right first molar' },
      { id: 'd12', tier: 2, match: /^upper lateral incisor\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '12', en: '12', la: 'Dens 12', subLabel_it: 'Incisivo laterale sup. dx', subLabel_en: 'Upper right lateral incisor' },
      { id: 'd14', tier: 2, match: /^upper first premolar\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '14', en: '14', la: 'Dens 14', subLabel_it: 'Primo premolare sup. dx', subLabel_en: 'Upper right first premolar' },
      { id: 'd22', tier: 2, match: /^upper lateral incisor\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '22', en: '22', la: 'Dens 22', subLabel_it: 'Incisivo laterale sup. sx', subLabel_en: 'Upper left lateral incisor' },
      { id: 'd24', tier: 2, match: /^upper first premolar\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '24', en: '24', la: 'Dens 24', subLabel_it: 'Primo premolare sup. sx', subLabel_en: 'Upper left first premolar' },
      { id: 'd33', tier: 2, match: /^lower canine\.l$/i, cat_it: 'Quadrante 3 · Inf Sx', cat_en: 'Quadrant 3 · Lower L', it: '33', en: '33', la: 'Dens 33', subLabel_it: 'Canino inferiore sx', subLabel_en: 'Lower left canine' },
      { id: 'd43', tier: 2, match: /^lower canine\.r$/i, cat_it: 'Quadrante 4 · Inf Dx', cat_en: 'Quadrant 4 · Lower R', it: '43', en: '43', la: 'Dens 43', subLabel_it: 'Canino inferiore dx', subLabel_en: 'Lower right canine' },
      { id: 'd15', tier: 3, match: /^upper second premolar\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '15', en: '15', la: 'Dens 15', subLabel_it: 'Secondo premolare sup. dx', subLabel_en: 'Upper right second premolar' },
      { id: 'd17', tier: 3, match: /^upper second molar tooth\.r$/i, cat_it: 'Quadrante 1 · Sup Dx', cat_en: 'Quadrant 1 · Upper R', it: '17', en: '17', la: 'Dens 17', subLabel_it: 'Secondo molare sup. dx', subLabel_en: 'Upper right second molar' },
      { id: 'd25', tier: 3, match: /^upper second premolar\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '25', en: '25', la: 'Dens 25', subLabel_it: 'Secondo premolare sup. sx', subLabel_en: 'Upper left second premolar' },
      { id: 'd27', tier: 3, match: /^upper second molar tooth\.l$/i, cat_it: 'Quadrante 2 · Sup Sx', cat_en: 'Quadrant 2 · Upper L', it: '27', en: '27', la: 'Dens 27', subLabel_it: 'Secondo molare sup. sx', subLabel_en: 'Upper left second molar' },
      { id: 'd34', tier: 3, match: /^lower first premolar\.l$/i, cat_it: 'Quadrante 3 · Inf Sx', cat_en: 'Quadrant 3 · Lower L', it: '34', en: '34', la: 'Dens 34', subLabel_it: 'Primo premolare inf. sx', subLabel_en: 'Lower left first premolar' },
      { id: 'd37', tier: 3, match: /^lower second molar tooth\.l$/i, cat_it: 'Quadrante 3 · Inf Sx', cat_en: 'Quadrant 3 · Lower L', it: '37', en: '37', la: 'Dens 37', subLabel_it: 'Secondo molare inf. sx', subLabel_en: 'Lower left second molar' },
      { id: 'd44', tier: 3, match: /^lower first premolar\.r$/i, cat_it: 'Quadrante 4 · Inf Dx', cat_en: 'Quadrant 4 · Lower R', it: '44', en: '44', la: 'Dens 44', subLabel_it: 'Primo premolare inf. dx', subLabel_en: 'Lower right first premolar' },
      { id: 'd47', tier: 3, match: /^lower second molar tooth\.r$/i, cat_it: 'Quadrante 4 · Inf Dx', cat_en: 'Quadrant 4 · Lower R', it: '47', en: '47', la: 'Dens 47', subLabel_it: 'Secondo molare inf. dx', subLabel_en: 'Lower right second molar' }
    ]
  }
};

// Achievements (inspired by AnatoMax "Your Flex" Greek-style trophies)
const ACHIEVEMENTS = [
  { id: 'first_blood', icon: '⚡', title_it: 'Prima Dissezione', title_en: 'First Dissection', desc_it: 'Completa il tuo primo round', desc_en: 'Complete your first round' },
  { id: 'hermes_fingers', icon: '🪽', title_it: 'Dita di Mercurio', title_en: "Hermes' Fingers", desc_it: 'Raggiungi 40+ WPM in un round', desc_en: 'Reach 40+ WPM in a round' },
  { id: 'flawless_exam', icon: '👑', title_it: '30 e Lode', title_en: 'Flawless Exam', desc_it: '100% precisione in modalità Esame', desc_en: '100% accuracy in Exam mode' },
  { id: 'sniper_3d', icon: '🎯', title_it: 'Cecchino 3D', title_en: '3D Sniper', desc_it: '100% precisione in Trova 3D', desc_en: '100% accuracy in Find 3D' },
  { id: 'unbroken_chain', icon: '🔥', title_it: 'Catena Ininterrotta', title_en: 'Unbroken Chain', desc_it: 'Streak di almeno 10 di fila', desc_en: 'Hit a streak of 10+ in a row' },
  { id: 'daily_warrior', icon: '📅', title_it: 'Sfida del Giorno', title_en: 'Daily Challenger', desc_it: 'Completa una Sfida del Giorno', desc_en: 'Complete a Daily Challenge' }
];

// ============================================================================
// UTILITY: DIACRITIC-TOLERANT MATCHING, SEEDED RNG, WEB AUDIO CHIMES
// ============================================================================
function normalizeChar(ch) {
  return (ch || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function isTypableChar(ch) {
  return /[a-z0-9]/i.test(normalizeChar(ch));
}

function getTodayKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDailyNumber() {
  const epoch = new Date('2026-01-01T00:00:00Z').getTime();
  const now = new Date();
  const utcToday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.max(1, Math.floor((utcToday - epoch) / 86400000) + 1);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(arr, rng) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

class GameSoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }
  _ensure() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch (_) {
      return null;
    }
  }
  _tone(freq, dur = 0.08, type = 'sine', gainVal = 0.07, delay = 0) {
    const ctx = this._ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }
  tick() { this._tone(680, 0.035, 'triangle', 0.035); }
  miss() { this._tone(185, 0.14, 'sawtooth', 0.05); }
  correct() {
    this._tone(523.25, 0.11, 'sine', 0.07, 0);
    this._tone(659.25, 0.13, 'sine', 0.07, 0.055);
    this._tone(783.99, 0.16, 'sine', 0.06, 0.11);
  }
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this._tone(f, 0.22, 'triangle', 0.075, idx * 0.08);
    });
  }
}

// ============================================================================
// MAIN GAME STUDIO CONTROLLER
// ============================================================================
export class GameStudioController {
  constructor(deps) {
    this.scene = deps.scene;
    this.camera = deps.camera;
    this.controls = deps.controls;
    this.state = deps.state;
    this.animateCameraTo = deps.animateCameraTo;
    this.syncSceneVisibility = deps.syncSceneVisibility;
    this.wakeRenderLoop = deps.wakeRenderLoop;
    this.showToast = deps.showToast;
    this.deselectObject = deps.deselectObject;
    this.ensureSystemLoaded = deps.ensureSystemLoaded;
    this.exitOtherStudios = deps.exitOtherStudios;
    this.inspectMeshInAtlas = deps.inspectMeshInAtlas;

    this.active = false;
    this.phase = 'lobby'; // 'lobby' | 'playing' | 'summary'
    this.lobbyView = 'unit'; // 'home' | 'unit' (AnatoMax 3-column Explorer Hub)
    this.mobileHubPane = 'unit'; // 'home' | 'units' | 'unit'
    this.unitId = 'skull';
    this.level = 1; // 1 = Base, 2 = Dettagliato, 3 = Avanzato
    this.mode = 'type'; // 'type' | 'find' | 'recall'
    this.isDaily = false;
    this.partFilter = '';
    this.sidebarSearch = '';

    this.settings = {
      sound: true,
      nomenclature: 'auto', // 'auto' | 'it' | 'en' | 'la'
      highlight: 'orange',
      background: 'studio', // 'studio' | 'ocean' | 'ember'
      firstLetters: true,
      pulse: true,
      ghostContext: true,
      autoRotate: false,
      onScreenKeyboard: false
    };

    this.stats = this._loadStats();
    this.sound = new GameSoundEngine();
    this.sound.enabled = this.settings.sound;

    // Runtime round state
    this.roundItems = [];
    this.itemMeshes = new Map(); // item.id -> THREE.Mesh[]
    this.meshToItem = new Map(); // THREE.Mesh -> item
    this.contextMeshes = new Set();
    this.foundItemIds = new Set();
    this.solvedStack = [];
    this.currentIndex = 0;
    this.cursorPos = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.totalMisses = 0;
    this.penaltySeconds = 0;
    this.currentItemMisses = 0;
    this.currentItemRevealed = false;
    this.segmentStates = []; // 'pending' | 'active' | 'clean' | 'warn' | 'miss'
    this.missedItems = [];
    this.typedCharsTotal = 0;
    this.startTime = 0;
    this.timerInterval = null;
    this.advancing = false;
    this._pulseTimer = null;

    // Dedicated shared Game PBR materials
    this.matGhost = new THREE.MeshPhysicalMaterial({
      color: 0xd9e1ec,
      roughness: 0.55,
      metalness: 0.0,
      transparent: true,
      opacity: 0.19,
      depthWrite: false
    });
    this.matTarget = new THREE.MeshPhysicalMaterial({
      color: HIGHLIGHT_PRESETS.orange.hex,
      emissive: HIGHLIGHT_PRESETS.orange.emissive,
      emissiveIntensity: 0.42,
      roughness: 0.30,
      metalness: 0.04,
      clearcoat: 0.45,
      transparent: false,
      opacity: 1.0,
      depthWrite: true
    });
    this.matCorrect = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      emissive: 0x065f46,
      emissiveIntensity: 0.48,
      roughness: 0.32,
      metalness: 0.04,
      transparent: false,
      opacity: 1.0,
      depthWrite: true
    });
    this.matWrong = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      emissive: 0x991b1b,
      emissiveIntensity: 0.55,
      roughness: 0.35,
      transparent: false,
      opacity: 1.0,
      depthWrite: true
    });

    this._onKeyDownBound = this._onKeyDown.bind(this);
    this._onHiddenInputBound = this._onHiddenInput.bind(this);
  }

  _loadStats() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw.settings) {
        this.settings = { ...this.settings, ...raw.settings };
      }
      return {
        bests: raw.bests || {}, // key: `${unitId}_${level}_${mode}` -> { wpm, acc, bestStreak }
        masteredItems: raw.masteredItems || [], // array of `${unitId}:${item.id}`
        achievements: raw.achievements || [],
        dailyStreak: raw.dailyStreak || 0,
        lastDailyKey: raw.lastDailyKey || '',
        roundsPlayed: raw.roundsPlayed || 0
      };
    } catch (_) {
      return { bests: {}, masteredItems: [], achievements: [], dailyStreak: 0, lastDailyKey: '', roundsPlayed: 0 };
    }
  }

  _saveStats() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...this.stats,
        settings: this.settings
      }));
    } catch (_) {}
  }

  _t(it, en) {
    return getAppLang() === 'en' ? en : it;
  }

  _getTargetString(item) {
    const nom = this.settings.nomenclature;
    if (nom === 'la') return item.la || item.en || item.it;
    if (nom === 'en') return item.en || item.it;
    if (nom === 'it') return item.it || item.en;
    return getAppLang() === 'en' ? (item.en || item.it) : (item.it || item.en);
  }

  _getCategoryString(item) {
    if (item.subLabel_it || item.subLabel_en) {
      return getAppLang() === 'en'
        ? `${item.cat_en} · ${item.subLabel_en}`
        : `${item.cat_it} · ${item.subLabel_it}`;
    }
    return getAppLang() === 'en' ? item.cat_en : item.cat_it;
  }

  _applyHighlightTheme() {
    const preset = HIGHLIGHT_PRESETS[this.settings.highlight] || HIGHLIGHT_PRESETS.orange;
    this.matTarget.color.setHex(preset.hex);
    this.matTarget.emissive.setHex(preset.emissive);
    document.documentElement.style.setProperty('--game-accent', preset.css);
    document.body.dataset.gameBg = this.settings.background || 'studio';
    this.wakeRenderLoop?.(15);
  }

  _startPulse() {
    this._stopPulse();
    if (!this.settings.pulse || this.phase !== 'playing') {
      this.matTarget.emissiveIntensity = 0.42;
      return;
    }
    let t = 0;
    this._pulseTimer = window.setInterval(() => {
      if (!this.active || this.phase !== 'playing' || !this.settings.pulse) return;
      t += 0.24;
      this.matTarget.emissiveIntensity = 0.32 + Math.sin(t) * 0.20;
      this.wakeRenderLoop?.(4);
    }, 85);
  }

  _stopPulse() {
    if (this._pulseTimer) {
      clearInterval(this._pulseTimer);
      this._pulseTimer = null;
    }
    this.matTarget.emissiveIntensity = 0.42;
  }

  _renderOSK() {
    const el = document.getElementById('game-osk');
    if (!el) return;
    const show = this.settings.onScreenKeyboard && this.mode !== 'find';
    el.style.display = show ? 'flex' : 'none';
    if (!show || el.dataset.built === '1') return;

    const rows = [
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
      ['z', 'x', 'c', 'v', 'b', 'n', 'm']
    ];
    el.innerHTML = rows.map((row) => `
      <div class="game-osk-row">
        ${row.map((k) => `<button type="button" class="game-osk-key" data-osk="${k}">${k.toUpperCase()}</button>`).join('')}
      </div>
    `).join('');
    el.dataset.built = '1';
    el.querySelectorAll('[data-osk]').forEach((btn) => {
      btn.addEventListener('click', () => this._processChar(btn.dataset.osk));
    });
  }

  _renderSolvedStack() {
    const el = document.getElementById('game-solved-stack');
    if (!el) return;
    if (!this.solvedStack.length) {
      el.innerHTML = '';
      el.style.display = 'none';
      return;
    }
    el.style.display = 'flex';
    const recent = this.solvedStack.slice(-5);
    el.innerHTML = recent.map((entry, idx) => `
      <div class="solved-chip tone-${entry.state}" style="opacity:${0.58 + (idx / Math.max(recent.length - 1, 1)) * 0.42}">
        <span class="solved-check">${entry.state === 'clean' ? '✓' : entry.state === 'warn' ? '•' : '!'}</span>
        <span>${entry.label}</span>
      </div>
    `).join('');
  }

  _flashPenalty() {
    const el = document.getElementById('game-penalty-pop');
    if (!el) return;
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }

  initUI() {
    if (this._uiBound) return;
    this._uiBound = true;

    this._applyHighlightTheme();

    // Top bar & Drawer entry buttons
    document.getElementById('mode-btn-game')?.addEventListener('click', () => this.enter());
    document.getElementById('btn-drawer-game-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enter();
    });

    // In-round top bar controls
    document.getElementById('btn-game-back-lobby')?.addEventListener('click', () => this.openLobby());
    document.getElementById('btn-game-recenter')?.addEventListener('click', () => {
      this._frameCurrentItem(true);
      this.sound.tick();
    });
    document.getElementById('btn-game-settings')?.addEventListener('click', () => {
      const el = document.getElementById('game-settings-backdrop');
      const isOpen = el && el.style.display === 'flex';
      this._toggleSettingsModal(!isOpen);
    });
    document.getElementById('btn-close-game-settings')?.addEventListener('click', () => this._toggleSettingsModal(false));
    document.getElementById('game-settings-backdrop')?.addEventListener('click', (e) => {
      if (e.target.id === 'game-settings-backdrop') this._toggleSettingsModal(false);
    });

    // Prompt buttons
    document.getElementById('btn-game-hint')?.addEventListener('click', () => this.triggerHint());
    document.getElementById('btn-game-reveal')?.addEventListener('click', () => this.triggerReveal());
    document.getElementById('btn-game-kbd')?.addEventListener('click', () => this._focusMobileInput());

    // Mobile/Touch hidden input for typing on iPad & Smartphone
    const hiddenInput = document.getElementById('game-mobile-input');
    if (hiddenInput) {
      hiddenInput.addEventListener('input', this._onHiddenInputBound);
    }

    // Focus hidden input when tapping the typing slots card
    document.getElementById('game-typing-slots')?.addEventListener('click', () => {
      if (this.phase === 'playing' && (this.mode === 'type' || this.mode === 'recall')) {
        this._focusMobileInput();
      }
    });

    this._bindSettingsControls();
    this.renderLobby();
  }

  _bindSettingsControls() {
    const syncUI = () => {
      const s = this.settings;
      const setBtn = (id, on) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('active', Boolean(on));
        el.setAttribute('aria-pressed', on ? 'true' : 'false');
        const st = el.querySelector('strong');
        if (st) st.textContent = on ? 'ON' : 'OFF';
      };
      setBtn('gset-sound', s.sound);
      setBtn('gset-firstletters', s.firstLetters);
      setBtn('gset-pulse', s.pulse);
      setBtn('gset-ghost', s.ghostContext);
      setBtn('gset-rotate', s.autoRotate);
      setBtn('gset-osk', s.onScreenKeyboard);

      document.querySelectorAll('[data-gset-nom]').forEach((b) => {
        b.classList.toggle('active', b.dataset.gsetNom === s.nomenclature);
      });
      document.querySelectorAll('[data-gset-bg]').forEach((b) => {
        b.classList.toggle('active', b.dataset.gsetBg === s.background);
      });
      document.querySelectorAll('[data-gset-color]').forEach((b) => {
        b.classList.toggle('active', b.dataset.gsetColor === s.highlight);
      });
    };

    this._syncSettingsUI = syncUI;

    document.getElementById('gset-sound')?.addEventListener('click', () => {
      this.settings.sound = !this.settings.sound;
      this.sound.enabled = this.settings.sound;
      if (this.settings.sound) this.sound.tick();
      this._saveStats();
      syncUI();
    });

    document.getElementById('gset-firstletters')?.addEventListener('click', () => {
      this.settings.firstLetters = !this.settings.firstLetters;
      this._saveStats();
      syncUI();
      if (this.phase === 'playing') this._renderTypingSlots();
    });

    document.getElementById('gset-pulse')?.addEventListener('click', () => {
      this.settings.pulse = !this.settings.pulse;
      this._saveStats();
      syncUI();
      if (this.phase === 'playing') {
        if (this.settings.pulse) this._startPulse();
        else this._stopPulse();
      }
    });

    document.getElementById('gset-ghost')?.addEventListener('click', () => {
      this.settings.ghostContext = !this.settings.ghostContext;
      this._saveStats();
      syncUI();
      if (this.phase === 'playing') this._applyRoundVisuals();
    });

    document.getElementById('gset-rotate')?.addEventListener('click', () => {
      this.settings.autoRotate = !this.settings.autoRotate;
      if (this.controls) {
        this.controls.autoRotate = this.active && this.phase === 'playing' && this.settings.autoRotate;
        this.controls.autoRotateSpeed = 1.1;
      }
      this._saveStats();
      syncUI();
      this.wakeRenderLoop?.(40);
    });

    document.getElementById('gset-osk')?.addEventListener('click', () => {
      this.settings.onScreenKeyboard = !this.settings.onScreenKeyboard;
      this._saveStats();
      syncUI();
      if (this.phase === 'playing') this._renderOSK();
    });

    document.querySelectorAll('[data-gset-nom]').forEach((b) => {
      b.addEventListener('click', () => {
        this.settings.nomenclature = b.dataset.gsetNom;
        this._saveStats();
        syncUI();
        if (this.phase === 'playing') {
          this.cursorPos = 0;
          this._advanceOverNonTypable();
          this._renderPromptCard();
        } else if (this.phase === 'lobby') {
          this.renderLobby();
        }
      });
    });

    document.querySelectorAll('[data-gset-bg]').forEach((b) => {
      b.addEventListener('click', () => {
        this.settings.background = b.dataset.gsetBg;
        this._applyHighlightTheme();
        this._saveStats();
        syncUI();
      });
    });

    document.querySelectorAll('[data-gset-color]').forEach((b) => {
      b.addEventListener('click', () => {
        this.settings.highlight = b.dataset.gsetColor;
        this._applyHighlightTheme();
        this._saveStats();
        syncUI();
      });
    });

    syncUI();
  }

  _toggleSettingsModal(show) {
    const el = document.getElementById('game-settings-backdrop');
    if (el) el.style.display = show ? 'flex' : 'none';
  }

  _focusMobileInput() {
    const inp = document.getElementById('game-mobile-input');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
  }

  // ==========================================================================
  // LIFECYCLE: ENTER / EXIT / LOBBY
  // ==========================================================================
  enter(opts = {}) {
    if (opts.unit && GAME_UNITS[opts.unit]) this.unitId = opts.unit;
    if (opts.mode && ['type', 'find', 'recall'].includes(opts.mode)) this.mode = opts.mode;
    if (opts.level && [1, 2, 3].includes(Number(opts.level))) this.level = Number(opts.level);

    this.exitOtherStudios?.();
    this.deselectObject?.(true);

    this.active = true;
    document.body.classList.add('game-mode-active');

    // Sync top bar active tab
    document.querySelectorAll('.mode-tab').forEach((b) => {
      const isGame = b.id === 'mode-btn-game';
      b.classList.toggle('active', isGame);
      b.setAttribute('aria-selected', isGame ? 'true' : 'false');
    });

    window.addEventListener('keydown', this._onKeyDownBound);

    if (opts.daily) {
      this.startDailyChallenge();
    } else if (opts.autostart) {
      this.startRound();
    } else {
      this.openLobby();
    }
  }

  exit() {
    if (!this.active) return;
    this.active = false;
    this._stopTimer();
    this._stopPulse();
    this._restoreAllMaterials();
    if (this.controls) this.controls.autoRotate = false;

    window.removeEventListener('keydown', this._onKeyDownBound);
    document.body.classList.remove('game-mode-active', 'game-playing', 'game-lobby', 'game-summary');
    delete document.body.dataset.gameBg;
    this._toggleSettingsModal(false);

    // Restore body tab highlight
    document.getElementById('mode-btn-game')?.classList.remove('active');
    document.getElementById('mode-btn-body')?.classList.add('active');

    this.syncSceneVisibility?.();
    this.wakeRenderLoop?.(30);
  }

  openLobby() {
    this._stopTimer();
    this._stopPulse();
    this.phase = 'lobby';
    if (this.controls) this.controls.autoRotate = false;
    document.body.classList.add('game-lobby');
    document.body.classList.remove('game-playing', 'game-summary');

    this._restoreAllMaterials();
    this.syncSceneVisibility?.();
    this.renderLobby();
    this.wakeRenderLoop?.(25);
  }

  _getUnitMasteryCount(unit) {
    const masteredSet = new Set(this.stats.masteredItems || []);
    return unit.items.filter((it) => masteredSet.has(`${unit.id}:${it.id}`)).length;
  }

  _getUnitDotsHtml(unit) {
    return [1, 2, 3].map((lvl) => {
      const done = Boolean(
        this.stats.bests[`${unit.id}_${lvl}_type`] ||
        this.stats.bests[`${unit.id}_${lvl}_find`] ||
        this.stats.bests[`${unit.id}_${lvl}_recall`]
      );
      return `<span class="hub-dot ${done ? 'done' : ''}"></span>`;
    }).join('');
  }

  // ==========================================================================
  // ANATOMAX-GRADE 3-COLUMN GAME HUB (KORP3D BRAND IDENTITY)
  // ==========================================================================
  renderLobby() {
    const container = document.getElementById('game-lobby-content');
    if (!container) return;

    const isEn = getAppLang() === 'en';
    const dailyNum = getDailyNumber();
    const todayKey = getTodayKey();
    const dailyDoneToday = this.stats.lastDailyKey === todayKey;
    const activeUnit = GAME_UNITS[this.unitId] || GAME_UNITS.skull;
    const tierItems = activeUnit.items.filter((x) => x.tier <= this.level);
    const masteredSet = new Set(this.stats.masteredItems || []);
    const masteredInUnit = this._getUnitMasteryCount(activeUnit);
    const totalInUnit = activeUnit.items.length;
    const ringPct = totalInUnit > 0 ? Math.round((masteredInUnit / totalInUnit) * 100) : 0;

    const bestType = this.stats.bests[`${activeUnit.id}_${this.level}_type`];
    const bestFind = this.stats.bests[`${activeUnit.id}_${this.level}_find`];
    const bestRecall = this.stats.bests[`${activeUnit.id}_${this.level}_recall`];
    const unlockedCount = this.stats.achievements.length;

    // 1. Left Sidebar Units Tree (AnatoMax 3-dot mastery style!)
    const qSide = (this.sidebarSearch || '').trim().toLowerCase();
    const sidebarUnitsHtml = Object.values(GAME_UNITS)
      .filter((u) => {
        if (!qSide) return true;
        const nIt = u.name_it.toLowerCase();
        const nEn = u.name_en.toLowerCase();
        const hasItem = u.items.some((it) =>
          (it.it || '').toLowerCase().includes(qSide) ||
          (it.en || '').toLowerCase().includes(qSide) ||
          (it.la || '').toLowerCase().includes(qSide)
        );
        return nIt.includes(qSide) || nEn.includes(qSide) || hasItem;
      })
      .map((u) => {
        const isSel = this.lobbyView === 'unit' && u.id === this.unitId;
        return `
          <button type="button" class="hub-tree-item ${isSel ? 'active' : ''}" data-game-unit="${u.id}" style="--u-accent:${u.accent}">
            <span class="hub-tree-dot" style="background:${u.accent}"></span>
            <span class="hub-tree-name">${isEn ? u.name_en : u.name_it}</span>
            <span class="hub-tree-dots" title="${isEn ? 'Basics · Detailed · Advanced' : 'Base · Dettagliato · Avanzato'}">${this._getUnitDotsHtml(u)}</span>
          </button>
        `;
      }).join('');

    // 2. Center Stage (Home Dashboard OR AnatoMax Engineering-Grid Unit Showcase)
    const achievementsHtml = ACHIEVEMENTS.map((a) => {
      const unlocked = this.stats.achievements.includes(a.id);
      return `
        <div class="game-trophy ${unlocked ? 'unlocked' : ''}" title="${isEn ? a.desc_en : a.desc_it}">
          <span class="trophy-icon">${a.icon}</span>
          <div>
            <strong>${isEn ? a.title_en : a.title_it}</strong>
            <small>${isEn ? a.desc_en : a.desc_it}</small>
          </div>
        </div>
      `;
    }).join('');

    const centerHtml = this.lobbyView === 'home' ? `
      <div class="hub-home-feed">
        <div class="hub-greeting-banner">
          <div>
            <span class="hub-greet-kicker">${isEn ? 'KORP3D ACTIVE RECALL · 100% FREE' : 'KORP3D ACTIVE RECALL · 100% GRATUITO'}</span>
            <h2>${isEn ? '10 minutes today locks anatomy in.' : '10 minuti oggi fissano l’anatomia.'}</h2>
          </div>
          <div class="hub-greet-stats">
            <span>🔥 <strong>${this.stats.dailyStreak}</strong> ${isEn ? 'streak' : 'giorni'}</span>
            <span>🏆 <strong>${unlockedCount}/${ACHIEVEMENTS.length}</strong></span>
          </div>
        </div>

        <!-- AnatoMax Cream Daily Challenge Card with 3-4-3 Step Pills & 3D Bevel Button -->
        <div class="hub-daily-card ${dailyDoneToday ? 'done' : ''}">
          <div class="hub-daily-top">
            <span class="hub-daily-kicker">${isEn ? `DAILY CHALLENGE #${dailyNum}` : `SFIDA DEL GIORNO #${dailyNum}`}</span>
            <span class="hub-daily-free">${isEn ? 'Free · 10 parts' : 'Gratis · 10 parti'}</span>
          </div>
          <h3>${isEn ? 'Today’s 10 Mixed 3D Structures' : 'Le 10 strutture 3D di oggi'}</h3>
          <p>${isEn ? '3 Basics · 4 Detailed · 3 Advanced — same 3D sequence for everyone today.' : '3 Base · 4 Medie · 3 Avanzate — stessa sequenza 3D per tutti oggi.'}</p>
          <div class="daily-diff-bar" aria-hidden="true">
            <span class="seg-easy"></span><span class="seg-easy"></span><span class="seg-easy"></span>
            <span class="seg-med"></span><span class="seg-med"></span><span class="seg-med"></span><span class="seg-med"></span>
            <span class="seg-hard"></span><span class="seg-hard"></span><span class="seg-hard"></span>
          </div>
          <button type="button" class="btn-bevel-primary" id="btn-start-daily">
            ${dailyDoneToday
              ? (isEn ? "PLAY TODAY'S 10 AGAIN →" : 'RIGIOCA I 10 DI OGGI →')
              : (isEn ? "PLAY TODAY'S 10 →" : 'GIOCA I 10 DI OGGI →')
            }
          </button>
        </div>

        <!-- AnatoMax "Pick your first game" 3 Pastel Starter Cards (Press 1, 2 or 3) -->
        <div class="hub-starters-block">
          <div class="hub-block-head">
            <h3>${isEn ? 'Pick a quick 3D game' : 'Inizia subito una sfida 3D'}</h3>
            <span class="hub-kbd-hint">${isEn ? 'Press 1, 2 or 3' : 'Premi 1, 2 o 3'}</span>
          </div>
          <div class="hub-starter-grid">
            <button type="button" class="hub-starter-card st-cream" data-quick-start="skull">
              <span class="starter-num">1</span>
              <img src="${UNIT_MEDIA.skull}" alt="Cranio 3D" width="96" height="96">
              <strong>${isEn ? 'Skull' : 'Cranio'}</strong>
              <small>${GAME_UNITS.skull.items.length} ${isEn ? 'bones' : 'ossa'}</small>
            </button>
            <button type="button" class="hub-starter-card st-rose" data-quick-start="cardio">
              <span class="starter-num">2</span>
              <img src="${UNIT_MEDIA.cardio}" alt="Cuore 3D" width="96" height="96">
              <strong>${isEn ? 'Heart & Vessels' : 'Cuore & Vasi'}</strong>
              <small>${GAME_UNITS.cardio.items.length} ${isEn ? 'parts' : 'parti'}</small>
            </button>
            <button type="button" class="hub-starter-card st-sky" data-quick-start="visceral">
              <span class="starter-num">3</span>
              <img src="${UNIT_MEDIA.visceral}" alt="Polmoni 3D" width="96" height="96">
              <strong>${isEn ? 'Organs & Lungs' : 'Organi & Polmoni'}</strong>
              <small>${GAME_UNITS.visceral.items.length} ${isEn ? 'parts' : 'parti'}</small>
            </button>
          </div>
        </div>

        <!-- Trophies ("Your Flex") -->
        <div class="hub-trophies-block">
          <div class="hub-block-head">
            <h3>🏆 ${isEn ? 'Your Trophies' : 'I tuoi Traguardi'}</h3>
            <span class="hub-kbd-hint">${unlockedCount}/${ACHIEVEMENTS.length}</span>
          </div>
          <div class="game-trophies-grid">${achievementsHtml}</div>
        </div>
      </div>
    ` : `
      <div class="hub-unit-stage">
        <div class="hub-stage-top">
          <button type="button" class="hub-stage-circle" id="btn-hub-back-home" title="${isEn ? 'Game Dashboard' : 'Dashboard Gioco'}" aria-label="Dashboard">‹</button>
          <div class="hub-stage-crumb">
            <span>KORP3D Game</span>
            <span class="crumb-sep">›</span>
            <strong>${isEn ? activeUnit.name_en : activeUnit.name_it}</strong>
          </div>
        </div>

        <div class="hub-stage-visual">
          <div class="hub-stage-glow" style="--u-accent:${activeUnit.accent}"></div>
          <img src="${UNIT_MEDIA[activeUnit.id] || UNIT_MEDIA.skull}" alt="${isEn ? activeUnit.name_en : activeUnit.name_it}" class="hub-stage-render">
        </div>

        <div class="hub-stage-bottom">
          <div class="hub-stage-float-card">
            <strong style="border-top-color:${activeUnit.accent}">${isEn ? activeUnit.name_en : activeUnit.name_it}</strong>
            <p>${isEn ? 'Pick Practise, Find or Exam on the right — or click any part in the list.' : 'Scegli Pratica, Trova 3D o Esame a destra, oppure clicca una parte.'}</p>
            <button type="button" class="hub-open-atlas-mini" id="btn-hub-open-atlas-unit">
              ${isEn ? 'Inspect in 3D Atlas ↗' : 'Apri nell’Atlante 3D ↗'}
            </button>
          </div>
          <span class="hub-stage-microhint">${isEn ? '100% Free · IT / EN / Latin TA2' : '100% Gratuito · IT / EN / Latino TA2'}</span>
        </div>
      </div>
    `;

    // 3. Right Panel: Parts Browser grouped by category (AnatoMax exact structure!)
    const qPart = (this.partFilter || '').trim().toLowerCase();
    const filteredParts = tierItems.filter((it) => {
      if (!qPart) return true;
      return (
        (it.it || '').toLowerCase().includes(qPart) ||
        (it.en || '').toLowerCase().includes(qPart) ||
        (it.la || '').toLowerCase().includes(qPart) ||
        (it.cat_it || '').toLowerCase().includes(qPart) ||
        (it.cat_en || '').toLowerCase().includes(qPart)
      );
    });

    const grouped = new Map();
    filteredParts.forEach((it) => {
      const cat = isEn ? it.cat_en : it.cat_it;
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(it);
    });

    const partsGroupsHtml = Array.from(grouped.entries()).map(([cat, list]) => `
      <div class="hub-parts-group">
        <div class="hub-parts-cat">${cat} <span>${list.length}</span></div>
        <div class="hub-parts-cards">
          ${list.map((it) => {
            const mastered = masteredSet.has(`${activeUnit.id}:${it.id}`);
            return `
              <button type="button" class="hub-part-tile ${mastered ? 'mastered' : ''}" data-drill-item="${it.id}">
                <span class="hub-part-dot"></span>
                <div class="hub-part-text">
                  <strong>${this._getTargetString(it)}</strong>
                  <small>${it.la || (isEn ? it.cat_en : it.cat_it)}</small>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `).join('') || `<div class="hub-parts-empty">${isEn ? 'No parts match this filter.' : 'Nessuna struttura trovata.'}</div>`;

    container.innerHTML = `
      <!-- MOBILE / TABLET TOP SWITCHER (< 1080px) -->
      <div class="hub-mobile-bar">
        <div class="hub-mobile-brand">
          <img src="icon-192.png" alt="KORP3D" width="24" height="24">
          <strong>KORP<span>3D</span></strong><em>GAME</em>
        </div>
        <div class="hub-mobile-tabs" role="tablist">
          <button type="button" class="hub-mtab ${this.mobileHubPane === 'home' ? 'active' : ''}" data-mpane="home">${isEn ? 'Home' : 'Home'}</button>
          <button type="button" class="hub-mtab ${this.mobileHubPane === 'units' ? 'active' : ''}" data-mpane="units">${isEn ? 'Units' : 'Argomenti'}</button>
          <button type="button" class="hub-mtab ${this.mobileHubPane === 'unit' ? 'active' : ''}" data-mpane="unit">${isEn ? 'Play' : 'Gioca'}</button>
        </div>
        <button type="button" class="hub-mobile-exit" id="btn-mobile-exit-atlas" title="${isEn ? 'Back to 3D Atlas' : 'Torna all’Atlante'}">✕</button>
      </div>

      <!-- 3-COLUMN ANATOMAX WORKSPACE -->
      <div class="hub-grid" data-mobile-pane="${this.mobileHubPane}">
        <!-- COL 1: LEFT SIDEBAR (260px) -->
        <aside class="hub-sidebar">
          <div class="hub-side-top">
            <div class="hub-brand-row">
              <div class="hub-brand-lockup">
                <img src="icon-192.png" alt="KORP3D" width="26" height="26">
                <strong>KORP<span>3D</span></strong>
                <em>GAME</em>
              </div>
              <button type="button" class="hub-atlas-back-pill" id="btn-game-exit-atlas" title="${isEn ? 'Return to 3D Atlas' : 'Torna all’Atlante 3D'}">← ${isEn ? 'Atlas' : 'Atlante'}</button>
            </div>

            <div class="hub-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="hub-sidebar-search" placeholder="${isEn ? 'Find a unit or part' : 'Cerca argomento o parte'}" value="${this.sidebarSearch.replace(/"/g, '&quot;')}">
              <kbd>/</kbd>
            </div>
          </div>

          <nav class="hub-side-nav">
            <button type="button" class="hub-nav-row ${this.lobbyView === 'home' ? 'active' : ''}" id="btn-hub-nav-home">
              <span>🏠</span>
              <span>${isEn ? 'Dashboard' : 'Dashboard'}</span>
            </button>
            <button type="button" class="hub-nav-row" id="btn-hub-nav-daily">
              <span>📅</span>
              <span>${isEn ? 'Daily Challenge' : 'Sfida del Giorno'}</span>
              <span class="hub-nav-badge">#${dailyNum}</span>
            </button>

            <div class="hub-tree-label">
              <span>${isEn ? 'ANATOMY UNITS' : 'ARGOMENTI 3D'}</span>
              <span class="hub-free-mini">${isEn ? 'ALL FREE' : 'TUTTI GRATIS'}</span>
            </div>
            <div class="hub-tree-list">${sidebarUnitsHtml}</div>
          </nav>

          <div class="hub-side-footer">
            <a href="https://ko-fi.com/calliandrea" target="_blank" rel="noopener noreferrer" class="hub-kofi-bevel-card">
              <span class="kofi-bevel-icon">☕</span>
              <div>
                <strong>${isEn ? '100% FREE · NO PAYWALL' : '100% GRATIS · ZERO PAYWALL'}</strong>
                <small>${isEn ? 'Support KORP3D on Ko-fi' : 'Sostieni KORP3D su Ko-fi'}</small>
              </div>
            </a>

            <div class="hub-side-utils">
              <button type="button" class="hub-util-btn" id="btn-lobby-settings">⚙️ ${isEn ? 'Settings' : 'Impostazioni'}</button>
              <a href="../" class="hub-util-btn">← Home</a>
            </div>
          </div>
        </aside>

        <!-- COL 2: CENTER STUDIO STAGE (1fr) -->
        <main class="hub-center">${centerHtml}</main>

        <!-- COL 3: RIGHT UNIT INSPECTOR & 1-CLICK GAME MODES (400px) -->
        <aside class="hub-right">
          <div class="hub-right-head">
            <div>
              <div class="hub-unit-meta-row">
                <span class="hub-meta-dot" style="background:${activeUnit.accent}"></span>
                <span class="hub-meta-sys">${isEn ? activeUnit.sub_en.split(',')[0] : activeUnit.sub_it.split(',')[0]}</span>
                <span class="hub-free-pill">${isEn ? 'Free' : 'Gratis'}</span>
              </div>
              <h1>${isEn ? activeUnit.name_en : activeUnit.name_it}</h1>
            </div>
            <div class="hub-mastery-ring" style="--ring-pct:${ringPct}%; --u-accent:${activeUnit.accent}" title="${isEn ? 'Mastered parts' : 'Parti completate'}">
              <span>${masteredInUnit}/${totalInUnit}</span>
            </div>
          </div>

          <!-- 3-Way Difficulty Segmented Control (AnatoMax Exact Style) -->
          <div class="hub-level-seg" role="group" aria-label="Difficulty">
            <button type="button" class="hub-lvl-tab ${this.level === 1 ? 'active' : ''}" data-game-level="1">${isEn ? 'Basics' : 'Base'}</button>
            <button type="button" class="hub-lvl-tab ${this.level === 2 ? 'active' : ''}" data-game-level="2">${isEn ? 'Detailed' : 'Dettagliato'}</button>
            <button type="button" class="hub-lvl-tab ${this.level === 3 ? 'active' : ''}" data-game-level="3">${isEn ? 'Advanced' : 'Avanzato'}</button>
          </div>

          <!-- 3 Square 1-Click Mode Cards (Practise · Find · Exam) -->
          <div class="hub-modes-row">
            <button type="button" class="hub-mode-tile ${this.mode === 'type' ? 'selected' : ''}" data-launch-mode="type">
              <div class="hm-icon-wrap ic-type">⚡${bestType ? '<span class="hm-check">✓</span>' : ''}</div>
              <strong>${isEn ? 'Practise' : 'Pratica'}</strong>
              <small>${bestType ? `${isEn ? 'Best' : 'Record'} ${bestType.wpm || 0} WPM` : (isEn ? 'Type with guide' : 'Digita con guida')}</small>
            </button>

            <button type="button" class="hub-mode-tile ${this.mode === 'find' ? 'selected' : ''}" data-launch-mode="find">
              <div class="hm-icon-wrap ic-find">🎯${bestFind ? '<span class="hm-check">✓</span>' : ''}</div>
              <strong>${isEn ? 'Find 3D' : 'Trova 3D'}</strong>
              <small>${bestFind ? `${bestFind.acc}%` : (isEn ? 'Click the part' : 'Clicca la parte')}</small>
              <span class="hm-rec-pill">${isEn ? 'Recommended' : 'Consigliata'}</span>
            </button>

            <button type="button" class="hub-mode-tile ${this.mode === 'recall' ? 'selected' : ''}" data-launch-mode="recall">
              <div class="hm-icon-wrap ic-exam">🧠${bestRecall ? '<span class="hm-check">✓</span>' : ''}</div>
              <strong>${isEn ? 'Exam' : 'Esame'}</strong>
              <small>${bestRecall ? `${bestRecall.acc}%` : (isEn ? 'Name from memory' : 'Da memoria')}</small>
            </button>
          </div>

          <!-- Nomenclature Quick Switcher (KORP3D Signature: IT / EN / Latin TA2) -->
          <div class="hub-nom-strip">
            <span>${isEn ? 'Answers:' : 'Risposte:'}</span>
            <div class="hub-nom-pills">
              <button type="button" class="hub-nom-btn ${this.settings.nomenclature === 'auto' ? 'active' : ''}" data-quick-nom="auto">Auto</button>
              <button type="button" class="hub-nom-btn ${this.settings.nomenclature === 'it' ? 'active' : ''}" data-quick-nom="it">IT</button>
              <button type="button" class="hub-nom-btn ${this.settings.nomenclature === 'en' ? 'active' : ''}" data-quick-nom="en">EN</button>
              <button type="button" class="hub-nom-btn ${this.settings.nomenclature === 'la' ? 'active' : ''}" data-quick-nom="la">Latino TA2</button>
            </div>
          </div>

          <!-- Parts Browser -->
          <div class="hub-parts-section">
            <div class="hub-parts-head">
              <h2>${isEn ? 'Parts' : 'Parti'} <span>${tierItems.length}</span></h2>
              <button type="button" class="hub-tour-btn" id="btn-hub-quick-start">▶ ${isEn ? 'Start' : 'Avvia'}</button>
            </div>
            <div class="hub-parts-filter">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="hub-parts-filter-input" placeholder="${isEn ? `Filter ${tierItems.length} parts` : `Filtra ${tierItems.length} parti`}" value="${this.partFilter.replace(/"/g, '&quot;')}">
            </div>
            <div class="hub-parts-scroll">${partsGroupsHtml}</div>
          </div>
        </aside>
      </div>
    `;

    // --- Bind Hub Interactions ---
    document.getElementById('btn-game-exit-atlas')?.addEventListener('click', () => this.exit());
    document.getElementById('btn-mobile-exit-atlas')?.addEventListener('click', () => this.exit());

    document.getElementById('btn-hub-nav-home')?.addEventListener('click', () => {
      this.lobbyView = 'home';
      this.mobileHubPane = 'home';
      this.renderLobby();
    });
    document.getElementById('btn-hub-back-home')?.addEventListener('click', () => {
      this.lobbyView = 'home';
      this.mobileHubPane = 'home';
      this.renderLobby();
    });
    document.getElementById('btn-hub-nav-daily')?.addEventListener('click', () => this.startDailyChallenge());
    document.getElementById('btn-start-daily')?.addEventListener('click', () => this.startDailyChallenge());
    document.getElementById('btn-lobby-settings')?.addEventListener('click', () => this._toggleSettingsModal(true));

    // Mobile/Tablet pane tabs
    container.querySelectorAll('[data-mpane]').forEach((b) => {
      b.addEventListener('click', () => {
        this.mobileHubPane = b.dataset.mpane;
        if (this.mobileHubPane === 'home') this.lobbyView = 'home';
        else if (this.mobileHubPane === 'unit') this.lobbyView = 'unit';
        this.renderLobby();
      });
    });

    // Sidebar unit selection
    container.querySelectorAll('[data-game-unit]').forEach((b) => {
      b.addEventListener('click', () => {
        this.unitId = b.dataset.gameUnit;
        this.lobbyView = 'unit';
        this.mobileHubPane = 'unit';
        this.partFilter = '';
        this.renderLobby();
      });
    });

    // Quick starter cards on Dashboard (1, 2, 3) -> instant launch!
    container.querySelectorAll('[data-quick-start]').forEach((b) => {
      b.addEventListener('click', () => {
        this.unitId = b.dataset.quickStart;
        this.level = 1;
        this.mode = 'type';
        this.startRound();
      });
    });

    // Difficulty segmented tabs
    container.querySelectorAll('[data-game-level]').forEach((b) => {
      b.addEventListener('click', () => {
        this.level = Number(b.dataset.gameLevel) || 1;
        this.renderLobby();
      });
    });

    // 1-Click Mode Cards -> IMMEDIATELY START THAT MODE (AnatoMax UX!)
    container.querySelectorAll('[data-launch-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        this.mode = b.dataset.launchMode;
        this.startRound();
      });
    });

    document.getElementById('btn-hub-quick-start')?.addEventListener('click', () => this.startRound());

    // Open corresponding 3D Atlas Studio directly from center stage card
    document.getElementById('btn-hub-open-atlas-unit')?.addEventListener('click', () => {
      const target = UNIT_ATLAS_ACTION[activeUnit.id] || 'body';
      this.exit();
      if (target === 'skull') document.getElementById('mode-btn-skull')?.click();
      else if (target === 'dental') document.getElementById('mode-btn-dental')?.click();
      else if (target.startsWith('organs:')) {
        document.getElementById('mode-btn-joints')?.click();
        const org = target.split(':')[1];
        setTimeout(() => document.querySelector(`.joint-switch-btn[data-joint-id="${org}"]`)?.click(), 180);
      }
    });

    // Quick nomenclature pills
    container.querySelectorAll('[data-quick-nom]').forEach((b) => {
      b.addEventListener('click', () => {
        this.settings.nomenclature = b.dataset.quickNom;
        this._saveStats();
        this._syncSettingsUI?.();
        this.renderLobby();
      });
    });

    // Clicking any part tile starts a focused quick round starting with that part!
    container.querySelectorAll('[data-drill-item]').forEach((b) => {
      b.addEventListener('click', () => {
        const pickedId = b.dataset.drillItem;
        const picked = tierItems.find((x) => x.id === pickedId);
        const rest = tierItems.filter((x) => x.id !== pickedId);
        if (picked) {
          this.mode = this.mode || 'type';
          this.startRound([picked, ...rest.slice(0, 7)]);
        }
      });
    });

    // Live search inputs (preserve focus & caret)
    const sideSearchEl = document.getElementById('hub-sidebar-search');
    if (sideSearchEl) {
      sideSearchEl.addEventListener('input', (e) => {
        this.sidebarSearch = e.target.value;
        this.renderLobby();
        const next = document.getElementById('hub-sidebar-search');
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }
    const partFilterEl = document.getElementById('hub-parts-filter-input');
    if (partFilterEl) {
      partFilterEl.addEventListener('input', (e) => {
        this.partFilter = e.target.value;
        this.renderLobby();
        const next = document.getElementById('hub-parts-filter-input');
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }
  }

  // ==========================================================================
  // START ROUND & DAILY CHALLENGE
  // ==========================================================================
  async startDailyChallenge() {
    this.isDaily = true;
    const todayKey = getTodayKey();
    let seed = 0;
    for (let i = 0; i < todayKey.length; i++) seed = (seed * 31 + todayKey.charCodeAt(i)) | 0;
    const rng = mulberry32(seed);

    // Gather pool across Skull, Skeleton, Muscular, Cardio, Visceral (skip dental numeric codes)
    const poolUnits = ['skull', 'skeleton', 'muscular', 'cardio', 'visceral'];
    const t1 = [], t2 = [], t3 = [];
    for (const uKey of poolUnits) {
      const u = GAME_UNITS[uKey];
      for (const it of u.items) {
        const enriched = { ...it, _unitId: uKey, _systems: u.systems, _excludeRe: u.excludeRe || null };
        if (it.tier === 1) t1.push(enriched);
        else if (it.tier === 2) t2.push(enriched);
        else t3.push(enriched);
      }
    }

    const picked = [
      ...seededShuffle(t1, rng).slice(0, 3),
      ...seededShuffle(t2, rng).slice(0, 4),
      ...seededShuffle(t3, rng).slice(0, 3)
    ];

    // Daily defaults to recall or user's chosen mode (prefer recall/type for speed)
    if (this.mode === 'find') this.mode = 'recall';
    await this._launchWithItems(picked, {
      title: `${this._t('Sfida del Giorno', 'Daily Challenge')} #${getDailyNumber()}`,
      systems: [...new Set(picked.flatMap((x) => x._systems))]
    });
  }

  async startRound(customItems = null) {
    this.isDaily = false;
    const unit = GAME_UNITS[this.unitId] || GAME_UNITS.skull;
    const rawItems = customItems || unit.items.filter((x) => x.tier <= this.level);
    const shuffled = seededShuffle(rawItems, Math.random).map((it) => ({
      ...it,
      _unitId: unit.id,
      _systems: unit.systems,
      _excludeRe: unit.excludeRe || null,
      _contextRe: unit.contextRe || null
    }));

    const lvlLabel = this.level === 1
      ? this._t('Base', 'Basics')
      : this.level === 2
        ? this._t('Dettagliato', 'Detailed')
        : this._t('Avanzato', 'Advanced');
    const unitName = getAppLang() === 'en' ? unit.name_en : unit.name_it;

    await this._launchWithItems(shuffled, {
      title: `${unitName} · ${lvlLabel}`,
      systems: unit.systems
    });
  }

  async _launchWithItems(items, meta) {
    this.showToast?.(this._t('Preparazione modelli 3D per il gioco...', 'Preparing 3D models for game...'), 1800);

    // Ensure all required GLB systems are loaded
    for (const sys of meta.systems) {
      await this.ensureSystemLoaded?.(sys);
    }

    // Index real meshes for every item in the round
    this.itemMeshes.clear();
    this.meshToItem.clear();
    this.contextMeshes.clear();
    this.foundItemIds.clear();

    const activeSystemsSet = new Set(meta.systems);
    const unitObj = !this.isDaily ? GAME_UNITS[this.unitId] : null;
    const unitContextRe = unitObj?.contextRe || null;
    const unitExcludeRe = unitObj?.excludeRe || null;

    this.scene.traverse((node) => {
      if (!node.isMesh) return;
      const sys = node.userData?.system;
      if (!activeSystemsSet.has(sys)) return;
      if (node.userData?.isOriginInsertion || node.userData?.isFascia) return;

      const nm = (node.userData?.canonicalName || node.name || '').replace(/_/g, ' ').trim();
      if (unitExcludeRe && unitExcludeRe.test(nm)) return;

      // Track context meshes for this unit
      if (!unitContextRe || unitContextRe.test(nm)) {
        this.contextMeshes.add(node);
      }

      for (const item of items) {
        if (!item._systems.includes(sys)) continue;
        if (item._excludeRe && item._excludeRe.test(nm)) continue;
        if (item.match.test(nm)) {
          if (!this.itemMeshes.has(item.id)) this.itemMeshes.set(item.id, []);
          this.itemMeshes.get(item.id).push(node);
          this.meshToItem.set(node, item);
          this.contextMeshes.add(node);
        }
      }
    });

    // Keep only items that matched at least 1 real 3D mesh
    this.roundItems = items.filter((it) => (this.itemMeshes.get(it.id) || []).length > 0);
    if (this.roundItems.length === 0) {
      this.showToast?.(this._t('Nessuna mesh trovata per questa unità.', 'No 3D meshes matched this unit.'), 3000);
      this.openLobby();
      return;
    }

    // Reset round metrics
    this.phase = 'playing';
    this.roundTitle = meta.title;
    this.currentIndex = 0;
    this.cursorPos = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.totalMisses = 0;
    this.penaltySeconds = 0;
    this.solvedStack = [];
    this.currentItemMisses = 0;
    this.currentItemRevealed = false;
    this.missedItems = [];
    this.typedCharsTotal = 0;
    this.advancing = false;
    this.segmentStates = this.roundItems.map((_, idx) => (idx === 0 ? 'active' : 'pending'));
    this.startTime = performance.now();

    document.body.classList.remove('game-lobby', 'game-summary');
    document.body.classList.add('game-playing');
    this._applyHighlightTheme();
    this._renderSolvedStack();
    this._renderOSK();
    this._startPulse();

    if (this.controls) {
      this.controls.autoRotate = this.settings.autoRotate;
      this.controls.autoRotateSpeed = 1.1;
    }

    // Update top HUD title
    const titleEl = document.getElementById('game-hud-title');
    if (titleEl) {
      const modeTag = this.mode === 'type'
        ? this._t('Pratica', 'Practise')
        : this.mode === 'find'
          ? this._t('Trova 3D', 'Find 3D')
          : this._t('Esame', 'Exam');
      titleEl.textContent = `${meta.title} · ${modeTag}`;
    }

    this._startTimer();
    this._setupCurrentItem(true);
  }

  _startTimer() {
    this._stopTimer();
    const update = () => {
      const el = document.getElementById('game-hud-timer');
      if (!el || this.phase !== 'playing') return;
      const secs = Math.floor((performance.now() - this.startTime) / 1000) + this.penaltySeconds;
      const mm = Math.floor(secs / 60);
      const ss = String(secs % 60).padStart(2, '0');
      el.textContent = `${mm}:${ss}`;
      this._updateLiveMetricsRow();
    };
    update();
    this.timerInterval = window.setInterval(update, 500);
  }

  _stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  // ==========================================================================
  // CURRENT QUESTION SETUP & 3D VISUALS
  // ==========================================================================
  _setupCurrentItem(isFirst = false) {
    this.currentItemMisses = 0;
    this.currentItemRevealed = false;
    this.cursorPos = 0;
    this.advancing = false;

    const item = this.roundItems[this.currentIndex];
    if (!item) {
      this._finishRound();
      return;
    }

    this._advanceOverNonTypable();
    this._applyRoundVisuals();
    this._frameCurrentItem(isFirst);
    this._renderHUD();
    this._renderPromptCard();
    this._clearFindFeedback();
  }

  _applyRoundVisuals() {
    const currentItem = this.roundItems[this.currentIndex];
    const targetMeshes = new Set(this.itemMeshes.get(currentItem?.id) || []);

    // Collect all currently visible meshes for raycasting in Find mode
    const raycastList = [];

    this.scene.traverse((node) => {
      if (!node.isMesh) return;
      const inContext = this.contextMeshes.has(node);
      const isTarget = targetMeshes.has(node);

      if (!inContext && !isTarget) {
        node.visible = false;
        return;
      }

      if (this.mode === 'find') {
        // In Find 3D: show all unit structures solidly so user can visually search & click them!
        node.visible = true;
        raycastList.push(node);
        const ownerItem = this.meshToItem.get(node);
        if (ownerItem && this.foundItemIds.has(ownerItem.id)) {
          node.material = this.matCorrect;
        } else {
          const baseMat = this.state.meshSharedBaseMaterial?.get(node) || this.state.meshOriginalMaterials?.get(node);
          if (baseMat) node.material = baseMat;
        }
      } else {
        // In Type / Recall: target glows vibrantly, context sits in clean ghost (if enabled)
        if (isTarget) {
          node.visible = true;
          node.material = this.matTarget;
          node.renderOrder = 4;
          raycastList.push(node);
        } else if (this.settings.ghostContext) {
          node.visible = true;
          node.material = this.matGhost;
          node.renderOrder = 1;
        } else {
          node.visible = false;
        }
      }
    });

    // Expose active raycast meshes for Find mode clicking
    this.state.activeRaycastMeshes = raycastList;
    this.wakeRenderLoop?.(40);
  }

  _restoreAllMaterials() {
    this.scene.traverse((node) => {
      if (!node.isMesh) return;
      const baseMat = this.state.meshSharedBaseMaterial?.get(node) || this.state.meshOriginalMaterials?.get(node);
      if (baseMat) node.material = baseMat;
      node.renderOrder = 0;
    });
  }

  _frameCurrentItem(isFirst = false) {
    if (this.mode === 'find') {
      // In Find 3D, frame the whole unit context on the first question so the user actually has to find it!
      if (!isFirst) return;
      const box = new THREE.Box3();
      this.contextMeshes.forEach((m) => {
        m.updateMatrixWorld(true);
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
      });
      if (!box.isEmpty()) {
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const dist = Math.max(size.length() * 1.45, 0.44);
        const target = new THREE.Vector3(center.x, center.y - size.y * 0.08, center.z);
        const camPos = new THREE.Vector3(target.x + dist * 0.24, target.y + dist * 0.08, target.z + dist * 0.96);
        this.animateCameraTo?.(target, dist, camPos);
      }
      return;
    }

    // In Type / Recall: fly smoothly straight to the highlighted 3D structure!
    this._focusMeshes(this.itemMeshes.get(this.roundItems[this.currentIndex]?.id) || []);
  }

  _focusMeshes(meshes, zoomFactor = 1.0) {
    if (!meshes || meshes.length === 0) return;
    const box = new THREE.Box3();
    for (const m of meshes) {
      m.updateMatrixWorld(true);
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
    }
    if (box.isEmpty()) return;

    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.03);
    const dist = Math.max(maxDim * 2.5 * zoomFactor, 0.22);

    // Choose smart viewing angle: posterior muscles/occipital viewed from behind!
    const currentId = this.roundItems[this.currentIndex]?.id || '';
    const isPosterior = /(occipital|trapezius|latissimus|gluteus|gastrocnemius|soleus|triceps|scapula|sacrum|coccyx|infraspinatus|supraspinatus|semitendinosus|piriformis|sciatic|azygos|thor_aorta|popliteal)/i.test(currentId);
    const zSign = isPosterior ? -1 : 1;
    const camPos = new THREE.Vector3(
      center.x + dist * 0.34,
      center.y + dist * 0.14,
      center.z + dist * 0.92 * zSign
    );
    this.animateCameraTo?.(center, dist, camPos);
  }

  // ==========================================================================
  // TYPING INPUT ENGINE (Type & Recall modes — AnatoMax Active Recall Loop)
  // ==========================================================================
  _advanceOverNonTypable() {
    const item = this.roundItems[this.currentIndex];
    if (!item) return;
    const target = this._getTargetString(item);
    while (this.cursorPos < target.length && !isTypableChar(target[this.cursorPos])) {
      this.cursorPos++;
    }
  }

  _onKeyDown(e) {
    if (!this.active) return;
    // Ignore if settings modal open
    const setModal = document.getElementById('game-settings-backdrop');
    if (setModal && setModal.style.display === 'flex') {
      if (e.key === 'Escape') this._toggleSettingsModal(false);
      return;
    }

    // AnatoMax Lobby Shortcuts: '/' focuses search, '1/2/3' launches starter games on Dashboard
    if (this.phase === 'lobby') {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea') {
        if (e.key === 'Escape') document.activeElement.blur();
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        document.getElementById('hub-sidebar-search')?.focus();
      } else if (this.lobbyView === 'home' && ['1', '2', '3'].includes(e.key)) {
        const map = { '1': 'skull', '2': 'cardio', '3': 'visceral' };
        this.unitId = map[e.key];
        this.level = 1;
        this.mode = 'type';
        this.startRound();
      }
      return;
    }

    if (this.phase !== 'playing') return;

    if (e.key === 'Escape') {
      this.openLobby();
      return;
    }

    if (this.mode === 'find') {
      if (e.key === 'Tab') {
        e.preventDefault();
        this.triggerReveal();
      }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === 'Tab') {
      e.preventDefault();
      if (e.shiftKey) this.triggerReveal();
      else this.triggerHint();
      return;
    }

    if (e.key.length === 1 && isTypableChar(e.key)) {
      e.preventDefault();
      this._processChar(e.key);
    }
  }

  _onHiddenInput(e) {
    if (!this.active || this.phase !== 'playing' || this.mode === 'find') return;
    const val = e.target.value || '';
    e.target.value = '';
    for (const ch of val) {
      if (isTypableChar(ch)) this._processChar(ch);
    }
  }

  _processChar(ch) {
    if (this.advancing) return;
    const item = this.roundItems[this.currentIndex];
    if (!item) return;

    const target = this._getTargetString(item);
    this._advanceOverNonTypable();
    if (this.cursorPos >= target.length) return;

    const expected = target[this.cursorPos];
    if (normalizeChar(ch) === normalizeChar(expected)) {
      this.cursorPos++;
      this.typedCharsTotal++;
      this.sound.tick();
      this._advanceOverNonTypable();

      if (this.cursorPos >= target.length) {
        this._completeCurrentItem();
      } else {
        this._renderTypingSlots();
        this._updateLiveMetricsRow();
      }
    } else {
      // Wrong key: reject char, shake slot, increment miss count (+2s penalty in Exam)
      this.totalMisses++;
      this.currentItemMisses++;
      this.streak = 0;
      if (this.mode === 'recall') {
        this.penaltySeconds += 2;
        this._flashPenalty();
      }
      this.sound.miss();
      this._shakePrompt();
      this._renderHUD();
      this._updateLiveMetricsRow();
    }
  }

  triggerHint() {
    if (this.phase !== 'playing' || this.advancing) return;
    const item = this.roundItems[this.currentIndex];
    if (!item) return;

    if (this.mode === 'find') {
      // Zoom camera towards the target area & show directional cue
      this.currentItemMisses++;
      this.totalMisses++;
      this._focusMeshes(this.itemMeshes.get(item.id) || [], 1.55);
      this._showFindFeedback(
        this._t('🎯 La struttura si trova in questa zona della vista!', '🎯 The structure is in this region of the view!'),
        'hint'
      );
      this.sound.tick();
      this._renderHUD();
      return;
    }

    // Type / Recall: reveal next letter
    const target = this._getTargetString(item);
    this._advanceOverNonTypable();
    if (this.cursorPos < target.length) {
      this.cursorPos++;
      this.currentItemMisses++;
      this.totalMisses++;
      this.streak = 0;
      this.sound.tick();
      this._advanceOverNonTypable();
      if (this.cursorPos >= target.length) {
        this._completeCurrentItem();
      } else {
        this._renderTypingSlots();
        this._renderHUD();
        this._updateLiveMetricsRow();
      }
    }
  }

  triggerReveal() {
    if (this.phase !== 'playing' || this.advancing) return;
    const item = this.roundItems[this.currentIndex];
    if (!item) return;

    this.currentItemRevealed = true;
    this.currentItemMisses++;
    this.totalMisses++;
    this.streak = 0;
    this.sound.miss();

    if (this.mode === 'find') {
      // Highlight the target in gold/green & fly camera to it so student learns where it is
      const meshes = this.itemMeshes.get(item.id) || [];
      meshes.forEach((m) => { m.material = this.matTarget; });
      this._focusMeshes(meshes, 1.05);
      this._showFindFeedback(
        `${this._t('Eccola:', 'Here it is:')} ${this._getTargetString(item)}`,
        'reveal'
      );
      this.wakeRenderLoop?.(40);
      this._completeCurrentItem(1450);
    } else {
      const target = this._getTargetString(item);
      this.cursorPos = target.length;
      this._renderTypingSlots();
      this._completeCurrentItem(1100);
    }
  }

  // ==========================================================================
  // 3D CLICK PICKING (Find 3D Mode)
  // ==========================================================================
  handleMeshClick(mesh) {
    if (!this.active || this.phase !== 'playing' || this.mode !== 'find' || this.advancing) {
      return false;
    }

    const currentItem = this.roundItems[this.currentIndex];
    if (!currentItem) return true;

    const targetMeshes = this.itemMeshes.get(currentItem.id) || [];
    const isHit = targetMeshes.includes(mesh);

    if (isHit) {
      this.foundItemIds.add(currentItem.id);
      targetMeshes.forEach((m) => { m.material = this.matCorrect; });
      this._showFindFeedback(`✓ ${this._getTargetString(currentItem)}`, 'ok');
      this.wakeRenderLoop?.(30);
      this._completeCurrentItem(650);
    } else {
      this.totalMisses++;
      this.currentItemMisses++;
      this.streak = 0;
      this.sound.miss();

      // Flash clicked mesh red briefly
      const prevMat = mesh.material;
      mesh.material = this.matWrong;
      this.wakeRenderLoop?.(25);
      setTimeout(() => {
        if (this.active && this.phase === 'playing') {
          mesh.material = prevMat;
          this.wakeRenderLoop?.(15);
        }
      }, 480);

      // Tell learner what they actually clicked!
      const clickedItem = this.meshToItem.get(mesh);
      const clickedName = clickedItem
        ? this._getTargetString(clickedItem)
        : (mesh.userData?.meta?.name_it || mesh.userData?.canonicalName || mesh.name);
      this._showFindFeedback(
        `${this._t('Hai cliccato:', 'You clicked:')} ${clickedName}`,
        'wrong'
      );
      this._shakePrompt();
      this._renderHUD();
    }
    return true;
  }

  _completeCurrentItem(delayMs = 320) {
    if (this.advancing) return;
    this.advancing = true;

    const item = this.roundItems[this.currentIndex];
    const clean = this.currentItemMisses === 0 && !this.currentItemRevealed;

    if (clean) {
      this.streak++;
      if (this.streak > this.bestStreak) this.bestStreak = this.streak;
      this.segmentStates[this.currentIndex] = 'clean';
      this.sound.correct();
      const masterKey = `${item._unitId || this.unitId}:${item.id}`;
      if (!this.stats.masteredItems.includes(masterKey)) {
        this.stats.masteredItems.push(masterKey);
        this._saveStats();
      }
    } else if (this.currentItemRevealed) {
      this.segmentStates[this.currentIndex] = 'miss';
      if (!this.missedItems.find((x) => x.id === item.id)) this.missedItems.push(item);
    } else {
      this.segmentStates[this.currentIndex] = 'warn';
      if (!this.missedItems.find((x) => x.id === item.id)) this.missedItems.push(item);
      this.sound.correct();
    }

    this.solvedStack.push({
      label: this._getTargetString(item),
      state: this.segmentStates[this.currentIndex]
    });
    this._renderSolvedStack();

    // Flash target emerald green on completion in Type/Recall
    if (this.mode !== 'find') {
      const meshes = this.itemMeshes.get(item.id) || [];
      meshes.forEach((m) => { m.material = this.matCorrect; });
      this.wakeRenderLoop?.(25);
    }

    this._renderHUD();
    this._renderProgressSegments();

    setTimeout(() => {
      if (!this.active || this.phase !== 'playing') return;
      this.currentIndex++;
      if (this.currentIndex >= this.roundItems.length) {
        this._finishRound();
      } else {
        this.segmentStates[this.currentIndex] = 'active';
        this._setupCurrentItem(false);
      }
    }, delayMs);
  }

  // ==========================================================================
  // HUD & PROMPT RENDERING
  // ==========================================================================
  _renderHUD() {
    const streakEl = document.getElementById('game-hud-streak');
    const progEl = document.getElementById('game-hud-progress');
    if (streakEl) streakEl.textContent = String(this.streak);
    if (progEl) progEl.textContent = `${Math.min(this.currentIndex + 1, this.roundItems.length)}/${this.roundItems.length}`;
  }

  _renderProgressSegments() {
    const bar = document.getElementById('game-seg-bar');
    if (!bar) return;
    bar.innerHTML = this.segmentStates.map((st) => `<span class="g-seg seg-${st}"></span>`).join('');
  }

  _renderPromptCard() {
    const item = this.roundItems[this.currentIndex];
    if (!item) return;

    const eyebrow = document.getElementById('game-prompt-eyebrow');
    const catEl = document.getElementById('game-prompt-cat');
    const slotsEl = document.getElementById('game-typing-slots');
    const findNameEl = document.getElementById('game-find-target');
    const hintBtn = document.getElementById('btn-game-hint');
    const revealBtn = document.getElementById('btn-game-reveal');
    const kbdBtn = document.getElementById('btn-game-kbd');
    const upNextEl = document.getElementById('game-up-next');

    const stepStr = `${this.currentIndex + 1} / ${this.roundItems.length}`;

    if (this.mode === 'find') {
      if (eyebrow) eyebrow.textContent = `${this._t('TROVA IN 3D', 'FIND IN 3D')} · ${stepStr}`;
      if (findNameEl) {
        findNameEl.style.display = 'block';
        findNameEl.textContent = this._getTargetString(item);
      }
      if (slotsEl) slotsEl.style.display = 'none';
      if (catEl) {
        catEl.style.display = 'block';
        catEl.textContent = this._getCategoryString(item);
      }
      if (hintBtn) hintBtn.textContent = this._t('Indizio: Avvicina', 'Hint: Zoom in');
      if (revealBtn) revealBtn.textContent = this._t('Mostra dov’è', 'Show where');
      if (kbdBtn) kbdBtn.style.display = 'none';
      if (upNextEl) upNextEl.style.display = 'none';
    } else {
      const isRecall = this.mode === 'recall';
      if (eyebrow) {
        eyebrow.textContent = isRecall
          ? `${this._t('ESAME · QUALE STRUTTURA È EVIDENZIATA?', 'EXAM · WHICH STRUCTURE IS HIGHLIGHTED?')} · ${stepStr}`
          : `${this._t('PRATICA · DIGITA IL NOME', 'PRACTISE · TYPE IT')} · ${stepStr}`;
      }
      if (findNameEl) findNameEl.style.display = 'none';
      if (slotsEl) slotsEl.style.display = 'flex';
      if (catEl) {
        // AnatoMax detail: Practise shows category clue; Exam hides category clue (except Dental quadrant)
        const showCat = !isRecall || item._unitId === 'dental';
        catEl.style.display = showCat ? 'block' : 'none';
        catEl.textContent = this._getCategoryString(item);
      }
      if (hintBtn) hintBtn.textContent = this._t('Indizio [Tab]', 'Hint [Tab]');
      if (revealBtn) revealBtn.textContent = this._t('Mostra risposta', 'Show answer');
      if (kbdBtn) kbdBtn.style.display = 'inline-flex';

      // UP NEXT preview badge (Practise mode only, just like AnatoMax!)
      const nextItem = this.roundItems[this.currentIndex + 1];
      if (upNextEl) {
        if (!isRecall && nextItem) {
          upNextEl.style.display = 'flex';
          upNextEl.innerHTML = `<span class="up-next-label">${this._t('PROSSIMO', 'UP NEXT')}</span><strong>${this._getTargetString(nextItem)}</strong>`;
        } else {
          upNextEl.style.display = 'none';
        }
      }
      this._renderTypingSlots();
    }

    this._renderProgressSegments();
    this._updateLiveMetricsRow();
  }

  _renderTypingSlots() {
    const slotsEl = document.getElementById('game-typing-slots');
    const item = this.roundItems[this.currentIndex];
    if (!slotsEl || !item) return;

    const target = this._getTargetString(item);
    const isRecall = this.mode === 'recall';
    let html = '';

    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (!isTypableChar(ch)) {
        html += ch === ' ' ? `<span class="g-slot-space"></span>` : `<span class="g-slot-punct">${ch}</span>`;
        continue;
      }

      const isTyped = i < this.cursorPos;
      const isCursor = i === this.cursorPos;
      // In Exam (recall) mode: reveal the first letter of each word when settings.firstLetters is ON (just like AnatoMax!)
      const isWordStart = i === 0 || !isTypableChar(target[i - 1]);
      const showHintChar = !isRecall || (this.settings.firstLetters && isWordStart);
      const displayChar = isTyped
        ? ch
        : showHintChar ? ch : '_';

      const cls = isTyped
        ? 'g-slot typed'
        : isCursor
          ? 'g-slot cursor'
          : showHintChar ? 'g-slot ghost' : 'g-slot masked';

      html += `<span class="${cls}">${displayChar}</span>`;
    }

    slotsEl.innerHTML = html;
  }

  _updateLiveMetricsRow() {
    const el = document.getElementById('game-live-metrics');
    if (!el || this.phase !== 'playing') return;
    const elapsedSec = Math.max((performance.now() - this.startTime) / 1000, 0.5);
    const done = this.currentIndex;
    const secPerPart = done > 0 ? (elapsedSec / done).toFixed(1) : '—';
    const wpm = this.mode === 'find'
      ? null
      : Math.round((this.typedCharsTotal / 5) / (elapsedSec / 60));

    const parts = [
      `${done}/${this.roundItems.length} ${this._t('fatte', 'done')}`,
      done > 0 ? `${secPerPart}s ${this._t('a parte', 'a part')}` : null,
      this.totalMisses === 0
        ? this._t('0 errori', 'no misses')
        : `${this.totalMisses} ${this.totalMisses === 1 ? this._t('errore', 'miss') : this._t('errori', 'misses')}${this.penaltySeconds > 0 ? ` (+${this.penaltySeconds}s)` : ''}`,
      wpm !== null && wpm > 0 ? `${wpm} WPM` : null
    ].filter(Boolean);

    el.textContent = parts.join(' · ');
  }

  _shakePrompt() {
    const card = document.getElementById('game-prompt-card');
    if (!card) return;
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }

  _showFindFeedback(msg, tone) {
    const el = document.getElementById('game-find-feedback');
    if (!el) return;
    el.className = `game-find-feedback tone-${tone}`;
    el.textContent = msg;
    el.style.display = 'inline-flex';
  }

  _clearFindFeedback() {
    const el = document.getElementById('game-find-feedback');
    if (el) el.style.display = 'none';
  }

  // ==========================================================================
  // END OF ROUND SUMMARY & ACHIEVEMENTS
  // ==========================================================================
  _finishRound() {
    this._stopTimer();
    this._stopPulse();
    this.phase = 'summary';
    if (this.controls) this.controls.autoRotate = false;
    this.sound.fanfare();

    const elapsedSec = Math.max((performance.now() - this.startTime) / 1000 + this.penaltySeconds, 1);
    const total = this.roundItems.length;
    const cleanCount = this.segmentStates.filter((s) => s === 'clean').length;
    const accuracy = Math.round((cleanCount / total) * 100);
    const wpm = this.mode === 'find'
      ? 0
      : Math.round((this.typedCharsTotal / 5) / (elapsedSec / 60));

    // Persist stats & unlock achievements
    this.stats.roundsPlayed = (this.stats.roundsPlayed || 0) + 1;

    if (this.isDaily) {
      const todayKey = getTodayKey();
      if (this.stats.lastDailyKey !== todayKey) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
        this.stats.dailyStreak = this.stats.lastDailyKey === yKey ? this.stats.dailyStreak + 1 : 1;
        this.stats.lastDailyKey = todayKey;
      }
    } else {
      const key = `${this.unitId}_${this.level}_${this.mode}`;
      const prev = this.stats.bests[key];
      if (!prev || accuracy > prev.acc || (accuracy === prev.acc && wpm > prev.wpm)) {
        this.stats.bests[key] = { wpm, acc: accuracy, bestStreak: this.bestStreak };
      }
    }

    const newlyUnlocked = [];
    const unlock = (id) => {
      if (!this.stats.achievements.includes(id)) {
        this.stats.achievements.push(id);
        const def = ACHIEVEMENTS.find((a) => a.id === id);
        if (def) newlyUnlocked.push(def);
      }
    };

    unlock('first_blood');
    if (wpm >= 40) unlock('hermes_fingers');
    if (this.mode === 'recall' && accuracy === 100) unlock('flawless_exam');
    if (this.mode === 'find' && accuracy === 100) unlock('sniper_3d');
    if (this.bestStreak >= 10) unlock('unbroken_chain');
    if (this.isDaily) unlock('daily_warrior');

    this._saveStats();

    document.body.classList.remove('game-playing', 'game-lobby');
    document.body.classList.add('game-summary');

    this._renderSummary({ total, cleanCount, accuracy, wpm, elapsedSec, newlyUnlocked });
  }

  _renderSummary({ total, cleanCount, accuracy, wpm, elapsedSec, newlyUnlocked }) {
    const el = document.getElementById('game-summary-content');
    if (!el) return;

    const isEn = getAppLang() === 'en';
    const mm = Math.floor(elapsedSec / 60);
    const ss = String(Math.floor(elapsedSec % 60)).padStart(2, '0');
    const headline = accuracy === 100
      ? (isEn ? 'Flawless Mastery!' : '30 e Lode! Perfetto!')
      : accuracy >= 75
        ? (isEn ? 'Nicely done.' : 'Ottimo lavoro!')
        : (isEn ? 'Good practice run!' : 'Buon allenamento!');

    const nextMode = this.mode === 'type' ? 'find' : this.mode === 'find' ? 'recall' : null;
    const nextLabel = nextMode === 'find'
      ? (isEn ? 'Next step: Find in 3D' : 'Prossimo passo: Trova in 3D')
      : nextMode === 'recall'
        ? (isEn ? 'Next step: Exam Mode (Recall)' : 'Prossimo passo: Modalità Esame')
        : null;

    const newTrophiesHtml = newlyUnlocked.length > 0 ? `
      <div class="summary-new-trophies">
        ${newlyUnlocked.map((t) => `<span class="new-trophy-pill">${t.icon} ${isEn ? 'Unlocked:' : 'Sbloccato:'} <strong>${isEn ? t.title_en : t.title_it}</strong></span>`).join('')}
      </div>
    ` : '';

    const reviewHtml = this.missedItems.length > 0 ? `
      <div class="summary-review-box">
        <div class="summary-review-head">
          <h3>${isEn ? 'Worth another look' : 'Da ripassare'} (${this.missedItems.length})</h3>
          <button type="button" class="btn-retry-missed" id="btn-game-retry-missed">
            ${isEn ? 'Drill mistakes only' : 'Ripeti solo gli errori'} ↻
          </button>
        </div>
        <div class="summary-review-list">
          ${this.missedItems.map((it) => `
            <div class="review-item-row">
              <div>
                <strong>${this._getTargetString(it)}</strong>
                <small>${it.la || ''} · ${this._getCategoryString(it)}</small>
              </div>
              <button type="button" class="btn-review-3d" data-inspect-item="${it.id}">
                ${isEn ? 'Inspect 3D ↗' : 'Vedi in 3D ↗'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    el.innerHTML = `
      <div class="summary-hero">
        <div class="summary-score-ring">
          <strong>${cleanCount}/${total}</strong>
          <span>${accuracy}%</span>
        </div>
        <div class="summary-hero-copy">
          <span class="summary-kicker">${this.roundTitle}</span>
          <h2>${headline}</h2>
          <p>${this.mode === 'recall'
            ? (isEn ? 'Exam score saved to your personal records.' : 'Punteggio Esame salvato nei tuoi record personali.')
            : (isEn ? 'Keep sharpening speed and spatial recognition.' : 'Continua così per fissare la memoria spaziale e la nomenclatura.')
          }</p>
        </div>
      </div>

      ${newTrophiesHtml}

      <div class="summary-stats-grid">
        <div class="sum-stat">
          <span>${isEn ? 'Accuracy' : 'Precisione'}</span>
          <strong>${accuracy}%</strong>
        </div>
        <div class="sum-stat">
          <span>${this.mode === 'find' ? (isEn ? 'Clean Hits' : 'Centri Puliti') : 'WPM'}</span>
          <strong>${this.mode === 'find' ? `${cleanCount}/${total}` : `${wpm}`}</strong>
        </div>
        <div class="sum-stat">
          <span>${isEn ? 'Best Streak' : 'Miglior Streak'}</span>
          <strong>🔥 ${this.bestStreak}</strong>
        </div>
        <div class="sum-stat">
          <span>${isEn ? 'Time' : 'Tempo'}</span>
          <strong>⏱ ${mm}:${ss}</strong>
        </div>
      </div>

      ${nextLabel && !this.isDaily ? `
        <div class="summary-next-card">
          <div>
            <span class="next-kicker">${isEn ? 'PROGRESSION' : 'PROGRESSIONE'}</span>
            <strong>${nextLabel}</strong>
          </div>
          <button type="button" class="btn-summary-next" id="btn-game-next-mode">${isEn ? 'Start ↗' : 'Avvia ↗'}</button>
        </div>
      ` : ''}

      ${reviewHtml}

      <div class="summary-footer-actions">
        <button type="button" class="btn-summary-primary" id="btn-game-play-again">
          ${isEn ? 'Play Again' : 'Gioca Ancora'} ↻
        </button>
        <button type="button" class="btn-summary-secondary" id="btn-game-to-lobby">
          ${isEn ? 'All Units & Modes' : 'Cambia Argomento'}
        </button>
        <button type="button" class="btn-summary-ghost" id="btn-game-summary-exit">
          ${isEn ? 'Back to 3D Atlas' : 'Torna all’Atlante 3D'}
        </button>
      </div>
    `;

    document.getElementById('btn-game-play-again')?.addEventListener('click', () => {
      if (this.isDaily) this.startDailyChallenge();
      else this.startRound();
    });
    document.getElementById('btn-game-to-lobby')?.addEventListener('click', () => this.openLobby());
    document.getElementById('btn-game-summary-exit')?.addEventListener('click', () => this.exit());
    document.getElementById('btn-game-next-mode')?.addEventListener('click', () => {
      if (nextMode) {
        this.mode = nextMode;
        this.startRound();
      }
    });
    document.getElementById('btn-game-retry-missed')?.addEventListener('click', () => {
      const subset = [...this.missedItems];
      if (subset.length > 0) this.startRound(subset);
    });
    el.querySelectorAll('[data-inspect-item]').forEach((b) => {
      b.addEventListener('click', () => {
        const itemId = b.dataset.inspectItem;
        const meshes = this.itemMeshes.get(itemId);
        const firstMesh = meshes && meshes[0];
        this.exit();
        if (firstMesh && this.inspectMeshInAtlas) {
          this.inspectMeshInAtlas(firstMesh);
        }
      });
    });
  }
}
