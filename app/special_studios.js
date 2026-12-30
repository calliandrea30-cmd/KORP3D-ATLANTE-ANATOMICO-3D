import * as THREE from 'three';
import { renderWikipediaBox } from './wiki_service.js';
import { getAppLang, tApp, getLocalizedStructName, getLocalizedCategoryLabel } from './i18n.js';

const normKey = (s) => (s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

// ============================================================================
// 1. STUDIO ODONTOIATRIA — ARCATE FDI (11-47), TRIGEMINO V2/V3 & ATM
// ============================================================================
export const FDI_TEETH = [
  // Quadrante 1: Superiore Destro (.r)
  { fdi: '17', arch: 'upper', quad: 1, mesh: 'Upper second molar tooth.r', name_it: 'Secondo Molare Superiore Dx', name_la: 'Dens molaris secundus superior dexter', roots: '3 radici (2 vestibolari, 1 palatina)', nerve: 'Nervo alveolare superiore posteriore (V2)', clinical: 'Stretto rapporto con il pavimento del seno mascellare.' },
  { fdi: '16', arch: 'upper', quad: 1, mesh: 'Upper first molar tooth.r', name_it: 'Primo Molare Superiore Dx', name_la: 'Dens molaris primus superior dexter', roots: '3 radici (spesso 4 canali: MB1, MB2, DB, P)', nerve: 'Nervi alveolari sup. post. e medio (V2)', clinical: 'Chiave di occlusione di Angle; radice palatina molto vicina al seno mascellare.' },
  { fdi: '15', arch: 'upper', quad: 1, mesh: 'Upper second premolar.r', name_it: 'Secondo Premolare Superiore Dx', name_la: 'Dens premolaris secundus superior dexter', roots: '1 radice (talvolta 2 canali)', nerve: 'Nervo alveolare superiore medio (V2)', clinical: 'Apice in prossimità del pavimento del seno mascellare.' },
  { fdi: '14', arch: 'upper', quad: 1, mesh: 'Upper first premolar.r', name_it: 'Primo Premolare Superiore Dx', name_la: 'Dens premolaris primus superior dexter', roots: '2 radici (vestibolare e palatina)', nerve: 'Nervo alveolare superiore medio (V2)', clinical: 'Unico premolare tipicamente biradicolato.' },
  { fdi: '13', arch: 'upper', quad: 1, mesh: 'Upper canine.r', name_it: 'Canino Superiore Dx', name_la: 'Dens caninus superior dexter', roots: '1 radice (la più lunga dell’arcata)', nerve: 'Nervo alveolare superiore anteriore (V2)', clinical: 'Pilastro canino: guida canina nei movimenti di lateralità.' },
  { fdi: '12', arch: 'upper', quad: 1, mesh: 'Upper lateral incisor.r', name_it: 'Incisivo Laterale Superiore Dx', name_la: 'Dens incisivus lateralis superior dexter', roots: '1 radice', nerve: 'Nervo alveolare superiore anteriore (V2)', clinical: 'Frequente sede di agenesia o variazione conoide.' },
  { fdi: '11', arch: 'upper', quad: 1, mesh: 'Upper medial incisor.r', name_it: 'Incisivo Centrale Superiore Dx', name_la: 'Dens incisivus centralis superior dexter', roots: '1 radice conica', nerve: 'Nervo alveolare superiore anteriore + nasopalatino (V2)', clinical: 'Fondamentale per estetica, fonazione e guida incisiva.' },

  // Quadrante 2: Superiore Sinistro (.l)
  { fdi: '21', arch: 'upper', quad: 2, mesh: 'Upper medial incisor.l', name_it: 'Incisivo Centrale Superiore Sx', name_la: 'Dens incisivus centralis superior sinister', roots: '1 radice conica', nerve: 'Nervo alveolare superiore anteriore + nasopalatino (V2)', clinical: 'Adiacente alla sutura intermascellare e al canale incisivo.' },
  { fdi: '22', arch: 'upper', quad: 2, mesh: 'Upper lateral incisor.l', name_it: 'Incisivo Laterale Superiore Sx', name_la: 'Dens incisivus lateralis superior sinister', roots: '1 radice', nerve: 'Nervo alveolare superiore anteriore (V2)', clinical: 'Radice spesso inclinata distalmente.' },
  { fdi: '23', arch: 'upper', quad: 2, mesh: 'Upper canine.l', name_it: 'Canino Superiore Sx', name_la: 'Dens caninus superior sinister', roots: '1 radice lunga', nerve: 'Nervo alveolare superiore anteriore (V2)', clinical: 'Forma la bozza canina sulla parete anteriore del mascellare.' },
  { fdi: '24', arch: 'upper', quad: 2, mesh: 'Upper first premolar.l', name_it: 'Primo Premolare Superiore Sx', name_la: 'Dens premolaris primus superior sinister', roots: '2 radici (vestibolare e palatina)', nerve: 'Nervo alveolare superiore medio (V2)', clinical: 'Solco mesiale caratteristico sulla corona/radice.' },
  { fdi: '25', arch: 'upper', quad: 2, mesh: 'Upper second premolar.l', name_it: 'Secondo Premolare Superiore Sx', name_la: 'Dens premolaris secundus superior sinister', roots: '1 radice', nerve: 'Nervo alveolare superiore medio (V2)', clinical: 'Stretto rapporto con il seno mascellare.' },
  { fdi: '26', arch: 'upper', quad: 2, mesh: 'Upper first molar tooth.l', name_it: 'Primo Molare Superiore Sx', name_la: 'Dens molaris primus superior sinister', roots: '3 radici (MB, DB, Palatina)', nerve: 'Nervi alveolari sup. post. e medio (V2)', clinical: 'Tubercolo di Carabelli spesso presente sulla cuspide mesiopalatina.' },
  { fdi: '27', arch: 'upper', quad: 2, mesh: 'Upper second molar tooth.l', name_it: 'Secondo Molare Superiore Sx', name_la: 'Dens molaris secundus superior sinister', roots: '3 radici (talvolta fuse)', nerve: 'Nervo alveolare superiore posteriore (V2)', clinical: 'Prossimo alla tuberosità mascellare e al seno mascellare.' },

  // Quadrante 4: Inferiore Destro (.r)
  { fdi: '47', arch: 'lower', quad: 4, mesh: 'Lower second molar tooth.r', name_it: 'Secondo Molare Inferiore Dx', name_la: 'Dens molaris secundus inferior dexter', roots: '2 radici (mesiale e distale)', nerve: 'Nervo alveolare inferiore (V3)', clinical: 'Apici molto vicini al canale mandibolare (blocco tronculare alla spina di Spix).' },
  { fdi: '46', arch: 'lower', quad: 4, mesh: 'Lower first molar tooth.r', name_it: 'Primo Molare Inferiore Dx', name_la: 'Dens molaris primus inferior dexter', roots: '2 radici (mesiale con 2 canali, distale)', nerve: 'Nervo alveolare inferiore (V3)', clinical: 'Dente con 5 cuspidi, primo permanente a erompere (~6 anni).' },
  { fdi: '45', arch: 'lower', quad: 4, mesh: 'Lower second premolar.r', name_it: 'Secondo Premolare Inferiore Dx', name_la: 'Dens premolaris secundus inferior dexter', roots: '1 radice', nerve: 'Nervo alveolare inferiore / mentale (V3)', clinical: 'Repere chiave: il foro mentale si trova tipicamente sotto il suo apice.' },
  { fdi: '44', arch: 'lower', quad: 4, mesh: 'Lower first premolar.r', name_it: 'Primo Premolare Inferiore Dx', name_la: 'Dens premolaris primus inferior dexter', roots: '1 radice', nerve: 'Nervo alveolare inferiore / mentale (V3)', clinical: 'Cuspide linguale ridotta; vicino al foro mentale.' },
  { fdi: '43', arch: 'lower', quad: 4, mesh: 'Lower canine.r', name_it: 'Canino Inferiore Dx', name_la: 'Dens caninus inferior dexter', roots: '1 radice robusta', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Corona più stretta e lunga rispetto al canino superiore.' },
  { fdi: '42', arch: 'lower', quad: 4, mesh: 'Lower lateral incisor.r', name_it: 'Incisivo Laterale Inferiore Dx', name_la: 'Dens incisivus lateralis inferior dexter', roots: '1 radice appiattita', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Leggermente più largo dell’incisivo centrale inferiore.' },
  { fdi: '41', arch: 'lower', quad: 4, mesh: 'Lower medial incisor.r', name_it: 'Incisivo Centrale Inferiore Dx', name_la: 'Dens incisivus centralis inferior dexter', roots: '1 radice sottile', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Il dente più piccolo e simmetrico della dentatura umana.' },

  // Quadrante 3: Inferiore Sinistro (.l)
  { fdi: '31', arch: 'lower', quad: 3, mesh: 'Lower medial incisor.l', name_it: 'Incisivo Centrale Inferiore Sx', name_la: 'Dens incisivus centralis inferior sinister', roots: '1 radice sottile', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Possibile innervazione crociata controlaterale vicino alla sinfisi.' },
  { fdi: '32', arch: 'lower', quad: 3, mesh: 'Lower lateral incisor.l', name_it: 'Incisivo Laterale Inferiore Sx', name_la: 'Dens incisivus lateralis inferior sinister', roots: '1 radice appiattita', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Superficie linguale con cingolo poco pronunciato.' },
  { fdi: '33', arch: 'lower', quad: 3, mesh: 'Lower canine.l', name_it: 'Canino Inferiore Sx', name_la: 'Dens caninus inferior sinister', roots: '1 radice robusta', nerve: 'Ramo incisivo del nervo alveolare inferiore (V3)', clinical: 'Ancoraggio fondamentale nell’arcata mandibolare.' },
  { fdi: '34', arch: 'lower', quad: 3, mesh: 'Lower first premolar.l', name_it: 'Primo Premolare Inferiore Sx', name_la: 'Dens premolaris primus inferior sinister', roots: '1 radice', nerve: 'Nervo alveolare inferiore / mentale (V3)', clinical: 'Piano occlusale inclinato lingualmente.' },
  { fdi: '35', arch: 'lower', quad: 3, mesh: 'Lower second premolar.l', name_it: 'Secondo Premolare Inferiore Sx', name_la: 'Dens premolaris secundus inferior sinister', roots: '1 radice', nerve: 'Nervo alveolare inferiore / mentale (V3)', clinical: 'Apice in stretto rapporto con l’emergenza del nervo mentale.' },
  { fdi: '36', arch: 'lower', quad: 3, mesh: 'Lower first molar tooth.l', name_it: 'Primo Molare Inferiore Sx', name_la: 'Dens molaris primus inferior sinister', roots: '2 radici (mesiale e distale)', nerve: 'Nervo alveolare inferiore + buccale (V3)', clinical: 'Elemento chiave per masticazione e dimensione verticale.' },
  { fdi: '37', arch: 'lower', quad: 3, mesh: 'Lower second molar tooth.l', name_it: 'Secondo Molare Inferiore Sx', name_la: 'Dens molaris secundus inferior sinister', roots: '2 radici (talvolta canale a C)', nerve: 'Nervo alveolare inferiore (V3)', clinical: 'Stretto rapporto con il nervo alveolare inferiore e il nervo linguale.' }
];

export const TMJ_STRUCTURES = [
  { id: 'tmj_disc', name_it: 'Disco Articolare dell’ATM', name_la: 'Discus articulationis temporomandibularis', matchRe: /articular disc of temporomandibular/i, role: 'Fibrocartilagine biconcava che divide l’ATM in compartimento superiore (traslazione) e inferiore (rotazione del condilo). La sua dislocazione anteriore causa il classico "click" articolare.' },
  { id: 'tmj_capsule', name_it: 'Capsula Articolare ATM', name_la: 'Capsula articularis temporomandibularis', matchRe: /articular capsule of temporomandibular/i, role: 'Avvolge il condilo mandibolare e la fossa mandibolare del temporale; lassa superiormente per consentire la traslazione in apertura.' },
  { id: 'tmj_lat_lig', name_it: 'Legamento Temporomandibolare Laterale', name_la: 'Ligamentum temporomandibulare laterale', matchRe: /lateral temporomandibular ligament/i, role: 'Principale rinforzo laterale della capsula: limita la retrusione e la dislocazione laterale/inferiore del condilo.' },
  { id: 'tmj_spheno', name_it: 'Legamento Sfenomandibolare', name_la: 'Ligamentum sphenomandibulare', matchRe: /sphenomandibular ligament/i, role: 'Teso dalla spina dello sfenoide alla lingula mandibolare (spina di Spix): repere anatomico chiave per l’anestesia tronculare del nervo alveolare inferiore!' },
  { id: 'tmj_stylo', name_it: 'Legamento Stilomandibolare', name_la: 'Ligamentum stylomandibulare', matchRe: /stylomandibular ligament/i, role: 'Collega il processo stiloideo del temporale all’angolo della mandibola, limitandone l’eccessiva protrusione.' },
  { id: 'tmj_mandible', name_it: 'Mandibola (Condilo & Canale)', name_la: 'Mandibula', matchRe: /^mandible$/i, role: 'Unico osso mobile del cranio: ospita il canale mandibolare (dal foro mandibolare al foro mentale) in cui decorre il nervo alveolare inferiore.' },
  { id: 'tmj_nerves', name_it: 'Trigemino V2/V3 & Nervo Alveolare Inf.', name_la: 'Nervus alveolaris inferior / Nervus lingualis', matchRe: /inferior alveolar|lingual nerve|mental nerve|maxillary nerve|mandibular nerve/i, isNerve: true, role: 'Il nervo alveolare inferiore (V3) entra nel foro mandibolare sotto la lingula, innerva i denti inferiori ed emerge come nervo mentale. Il nervo linguale decorre medialmente, a rischio nella chirurgia del terzo molare.' }
];

// ============================================================================
// 2. STUDIO ARTICOLAZIONI CHIAVE (SPALLA, GINOCCHIO, ANCA, GOMITO)
// ============================================================================
export const KEY_JOINTS = {
  knee: {
    id: 'knee',
    name_it: 'Ginocchio',
    name_la: 'Articulatio genus',
    type: 'Ginglimo angolare modificato (Trocleartrosi)',
    summary: 'La più grande e complessa articolazione del corpo umano: combina stabilità di carico e flesso-estensione grazie ai legamenti crociati, ai collaterali e ai due menischi fibrocartilaginei.',
    boneNames: ['Femur.r', 'Tibia.r', 'Fibula.r', 'Patella.r'],
    capsuleRe: /articular capsule of knee joint\.?r$/i,
    ligamentRe: /(anterior cruciate|posterior cruciate|medial meniscus|lateral meniscus|tibial collateral|fibular collateral|meniscopatellar|transverse ligament of knee|infrapatellar fat pad|meniscotibial).*\.?r$/i,
    muscleRe: /(rectus femoris|vastus |long head of biceps femoris|short head of biceps femoris|semitendinosus).*\.?r$/i,
    cameraOffset: [-0.26, 0.06, 0.30],
    parts: [
      { id: 'acl', name_it: 'Legamento Crociato Anteriore (LCA)', name_la: 'Ligamentum cruciatum anterius', matchRe: /anterior cruciate ligament\.?r$/i, color: '#EF4444', desc: 'Impedisce lo scivolamento anteriore della tibia rispetto al femore e controlla la rotazione. Test clinici: Lachman e cassetto anteriore.' },
      { id: 'pcl', name_it: 'Legamento Crociato Posteriore (LCP)', name_la: 'Ligamentum cruciatum posterius', matchRe: /posterior cruciate ligament\.?r$/i, color: '#F97316', desc: 'Più robusto dell’LCA: impedisce la traslazione posteriore della tibia rispetto al femore (lesione tipica "da cruscotto").' },
      { id: 'med_men', name_it: 'Menisco Mediale', name_la: 'Meniscus medialis', matchRe: /medial meniscus\.?r$/i, color: '#38BDF8', desc: 'A forma di "C" aperta, aderente al legamento collaterale mediale (LCM): meno mobile del laterale e quindi più soggetto a lesioni.' },
      { id: 'lat_men', name_it: 'Menisco Laterale', name_la: 'Meniscus lateralis', matchRe: /lateral meniscus\.?r$/i, color: '#22D3EE', desc: 'A forma di "O" quasi chiusa, più mobile e non aderente al collaterale laterale.' },
      { id: 'mcl', name_it: 'Legamento Collaterale Mediale (LCM)', name_la: 'Ligamentum collaterale tibiale', matchRe: /tibial collateral ligament\.?r$/i, color: '#A855F7', desc: 'Stabilizza il ginocchio contro stress in valgo; la sua parte profonda si inserisce sul menisco mediale.' },
      { id: 'lcl', name_it: 'Legamento Collaterale Laterale (LCL)', name_la: 'Ligamentum collaterale fibulare', matchRe: /fibular collateral ligament\.?r$/i, color: '#10B981', desc: 'Cordoniforme, teso dall’epicondilo laterale del femore alla testa del perone: resiste allo stress in varo.' }
    ]
  },
  shoulder: {
    id: 'shoulder',
    name_it: 'Spalla (Gleno-omerale)',
    name_la: 'Articulatio humeri',
    type: 'Enartrosi (Articolazione sferica)',
    summary: 'L’articolazione più mobile del corpo umano: sacrifica parte della congruenza ossea a favore della mobilità, affidando la stabilità al cercine glenoideo, ai legamenti gleno-omerali e alla cuffia dei rotatori.',
    boneNames: ['Scapula.r', 'Humerus.r', 'Clavicle.r'],
    capsuleRe: /articular capsule of (glenohumeral|acromioclavicular) joint\.?r$/i,
    ligamentRe: /(glenoid labrum|coracohumeral|glenohumeral ligament|acromioclavicular ligament|articular disc of acromioclavicular).*\.?r$/i,
    muscleRe: /(supraspinatus|infraspinatus|teres minor|subscapularis|deltoid).*\.?r$/i,
    cameraOffset: [-0.28, 0.08, 0.30],
    parts: [
      { id: 'labrum', name_it: 'Cercine (Labbro) Glenoideo', name_la: 'Labrum glenoidale', matchRe: /glenoid labrum\.?r$/i, color: '#38BDF8', desc: 'Anello fibrocartilagineo che approfondisce la cavità glenoidea della scapola (lesioni SLAP e Bankart nelle lussazioni).' },
      { id: 'coracohum', name_it: 'Legamento Coraco-Omerale', name_la: 'Ligamentum coracohumerale', matchRe: /coracohumeral ligament\.?r$/i, color: '#F59E0B', desc: 'Robusto legamento superiore che sospende la testa omerale e limita la rotazione esterna in adduzione.' },
      { id: 'ighl', name_it: 'Legamenti Gleno-Omerali (Sup/Med/Inf)', name_la: 'Ligamenta glenohumeralia', matchRe: /glenohumeral ligament\.?r$/i, color: '#EF4444', desc: 'Rinforzano la capsula anteriormente: il fascio inferiore è il principale freno contro la lussazione anteriore in abduzione-extrarotazione.' },
      { id: 'acromioclav', name_it: 'Legamento Acromio-Clavicolare', name_la: 'Ligamentum acromioclaviculare', matchRe: /acromioclavicular ligament\.?r$/i, color: '#A855F7', desc: 'Stabilizza orizzontalmente l’articolazione tra acromion scapolare ed estremità laterale della clavicola.' }
    ]
  },
  hip: {
    id: 'hip',
    name_it: 'Anca (Coxo-femorale)',
    name_la: 'Articulatio coxae',
    type: 'Enartrosi profonda',
    summary: 'Articolazione sferica ad altissima congruenza e stabilità per il carico bipodalico: la testa femorale è avvolta dall’acetabolo, dal labbro acetabolare e da tre potentissimi legamenti capsulari a spirale.',
    boneNames: ['Hip bone.r', 'Femur.r', 'Sacrum'],
    capsuleRe: /articular capsule of hip joint\.?r$/i,
    ligamentRe: /(acetabular labrum|iliofemoral|ischiofemoral|pubofemoral|transverse acetabular).*\.?r$/i,
    muscleRe: /(gluteus maximus|gluteus medius|psoas major|piriformis).*\.?r$/i,
    cameraOffset: [-0.30, 0.08, 0.34],
    parts: [
      { id: 'iliofem', name_it: 'Legamento Ileofemorale (a Y di Bertin)', name_la: 'Ligamentum iliofemorale', matchRe: /iliofemoral ligament\.?r$/i, color: '#EF4444', desc: 'Il legamento più forte del corpo umano: limita l’iperestensione dell’anca permettendo la stazione eretta con minimo dispendio muscolare.' },
      { id: 'pubofem', name_it: 'Legamento Pubofemorale', name_la: 'Ligamentum pubofemorale', matchRe: /pubofemorale? ligament\.?r$/i, color: '#F59E0B', desc: 'Decorre antero-inferiormente: limita l’eccessiva abduzione e l’estensione dell’anca.' },
      { id: 'ischiofem', name_it: 'Legamento Ischiofemorale', name_la: 'Ligamentum ischiofemorale', matchRe: /ischiofemoral ligament\.?r$/i, color: '#A855F7', desc: 'Rinforzo posteriore a spirale: limita l’intrarotazione e l’adduzione.' },
      { id: 'acetab_labrum', name_it: 'Labbro Acetabolare', name_la: 'Labrum acetabuli', matchRe: /acetabular labrum\.?r$/i, color: '#38BDF8', desc: 'Fibrocartilagine periferica che aumenta la copertura della testa femorale creando un effetto sigillo a ventosa.' }
    ]
  },
  elbow: {
    id: 'elbow',
    name_it: 'Gomito',
    name_la: 'Articulatio cubiti',
    type: 'Complesso Omero-Ulnare, Omero-Radiale, Radio-Ulnare',
    summary: 'Unica capsula che racchiude tre articolazioni: consente flesso-estensione dell’avambraccio (troclea omero-ulnare) e prono-supinazione (capitello radiale e legamento anulare).',
    boneNames: ['Humerus.r', 'Radius.r', 'Ulna.r'],
    capsuleRe: /articular capsule of elbow joint\.?r$/i,
    ligamentRe: /(annular ligament of radius|ulnar collateral ligament|radial collateral ligament)\.?r$/i,
    muscleRe: /(biceps brachii|brachialis|triceps brachii).*\.?r$/i,
    cameraOffset: [-0.24, 0.05, 0.28],
    parts: [
      { id: 'annular', name_it: 'Legamento Anulare del Radio', name_la: 'Ligamentum anulare radii', matchRe: /annular ligament of radius\.?r$/i, color: '#38BDF8', desc: 'Abbraccia a collare la testa del radio mantenendola nell’incisura radiale dell’ulna durante prono-supinazione (sublussazione nel "gomito della balia").' },
      { id: 'ucl', name_it: 'Legamento Collaterale Ulnare (Mediale)', name_la: 'Ligamentum collaterale ulnare', matchRe: /ulnar collateral ligament\.?r$/i, color: '#EF4444', desc: 'Principale stabilizzatore in valgo del gomito (molto sollecitato negli sport di lancio).' },
      { id: 'rcl', name_it: 'Legamento Collaterale Radiale (Laterale)', name_la: 'Ligamentum collaterale radiale', matchRe: /radial collateral ligament\.?r$/i, color: '#10B981', desc: 'Stabilizza il compartimento laterale fondendosi con il legamento anulare del radio.' }
    ]
  }
};

// ============================================================================
// CONTROLLER UNIFICATO PER STUDIO ODONTOIATRIA & STUDIO ARTICOLAZIONI CHIAVE
// ============================================================================
export class SpecialStudiosController {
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
    this.exitSkullStudio = deps.exitSkullStudio;

    this.mode = null; // null | 'dental' | 'joints'

    // Dental state
    this.dentalTab = 'teeth'; // 'teeth' | 'tmj'
    this.selectedToothFdi = null;
    this.selectedTmjId = null;
    this.showTrigeminal = false;
    this.showDentalMuscles = false;
    this.showDentalArteries = false;
    this.showDentalVeins = false;
    this.mouthOpenAmount = 0; // 0..1

    // Joints state
    this.currentJointId = 'knee';
    this.selectedJointPartId = null;
    this.hideCapsule = true;
    this.showJointMuscles = false;
    this.showJointArteries = false;
    this.showJointVeins = false;
    this.showJointNerves = false;

    // Runtime caches
    this.toothByFdi = new Map(FDI_TEETH.map(t => [t.fdi, t]));
    this.toothNormToFdi = new Map(FDI_TEETH.map(t => [normKey(t.mesh), t.fdi]));
    this.savedMaterials = new Map();
    this.studioMaterials = new Map();
    this.origPositions = new Map();

    this.dentalMeshes = new Set();
    this.dentalLowerMeshes = new Set();
    this.dentalNerveMeshes = new Set();
    this.dentalBoneGhostMeshes = new Set();
    this.dentalMuscleMeshes = new Set();
    this.dentalArteryMeshes = new Set();
    this.dentalVeinMeshes = new Set();

    this.jointBoneMeshes = new Set();
    this.jointCapsuleMeshes = new Set();
    this.jointLigamentMeshes = new Set();
    this.jointMuscleMeshes = new Set();
    this.jointArteryMeshes = new Set();
    this.jointVeinMeshes = new Set();
    this.jointNerveMeshes = new Set();

    // Selezione & dissezione strutture extra (Muscoli / Arterie / Vene / Nervi) in Odonto & Articolazioni
    this.selectedExtraMesh = null;
    this.selectedExtraOrigMat = null;
    this.hiddenExtraMeshes = new Set();

    this._uiBound = false;
  }

  get active() {
    return this.mode !== null;
  }

  _getStudioMat(mesh) {
    if (!this.savedMaterials.has(mesh)) {
      this.savedMaterials.set(mesh, mesh.material);
    }
    if (!this.studioMaterials.has(mesh)) {
      const c = mesh.material.clone();
      c.side = THREE.DoubleSide;
      this.studioMaterials.set(mesh, c);
    }
    return this.studioMaterials.get(mesh);
  }

  _clearExtraSelection() {
    if (this.selectedExtraMesh && this.selectedExtraOrigMat) {
      this.selectedExtraMesh.material = this.selectedExtraOrigMat;
    }
    this.selectedExtraMesh = null;
    this.selectedExtraOrigMat = null;
  }

  _selectExtraMesh(mesh) {
    this._clearExtraSelection();
    this.selectedExtraMesh = mesh;
    this.selectedExtraOrigMat = mesh.material;
    const hlMat = mesh.material.clone();
    if (hlMat.emissive) {
      hlMat.emissive.setHex(0xFFB703);
      hlMat.emissiveIntensity = 0.55;
    }
    mesh.material = hlMat;

    const struct = this.state.meshToStructure?.get(mesh);
    const displayName = getLocalizedStructName(struct || { name_en: mesh.name }, mesh.name);
    this.showToast(displayName);
    this.wakeRenderLoop(25);
    if (this.mode === 'dental') this.renderDentalPanel();
    else if (this.mode === 'joints') this.renderJointsPanel();
  }

  _renderExtraDetailInto(detailEl) {
    if (!detailEl || !this.selectedExtraMesh) return false;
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
          ? `${title}${latin ? ` (${latin})` : ''} — ${catLabel} in this anatomical region. Use the controls below to hide it and inspect deeper layers.`
          : `${title}${latin ? ` (${latin})` : ''} — ${catLabel} del distretto selezionato. Usa i comandi qui sotto per nasconderlo e studiare i piani profondi.`);

    const hiddenCount = this.hiddenExtraMeshes.size;
    detailEl.innerHTML = `
      <div class="skull-detail-head">
        <div>
          <span class="skull-detail-kicker" style="color:#F59E0B;">${catLabel}</span>
          <h3 class="skull-detail-title">${title}</h3>
          ${latin ? `<div class="skull-detail-latin">${latin}</div>` : ''}
        </div>
        <button class="bento-close-btn small" id="extra-clear-sel" title="${tApp('extra_back_btn')}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
      </div>
      <p class="skull-detail-desc">${desc}</p>
      <div class="extra-struct-actions">
        <button type="button" class="extra-action-btn danger" id="btn-extra-hide">${tApp('extra_hide_btn')}</button>
        ${hiddenCount > 0 ? `<button type="button" class="extra-action-btn" id="btn-extra-restore">${tApp('extra_restore_btn')} (${hiddenCount})</button>` : ''}
      </div>
      <div class="wiki-source-card compact" id="extra-wiki-box"></div>
    `;

    renderWikipediaBox(detailEl.querySelector('#extra-wiki-box'), {
      nameIt: meta.name_it || title,
      nameLa: latin,
      nameEn: meta.name_en || rawName,
      contextHint: 'anatomia'
    });

    detailEl.querySelector('#extra-clear-sel')?.addEventListener('click', () => {
      this._clearExtraSelection();
      if (this.mode === 'dental') this.renderDentalPanel();
      else if (this.mode === 'joints') this.renderJointsPanel();
    });

    detailEl.querySelector('#btn-extra-hide')?.addEventListener('click', () => {
      this.hiddenExtraMeshes.add(mesh);
      this._clearExtraSelection();
      this.syncSceneVisibility();
      this.showToast(`${tApp('extra_hidden_toast')} ${title}`);
      if (this.mode === 'dental') this.renderDentalPanel();
      else if (this.mode === 'joints') this.renderJointsPanel();
    });

    detailEl.querySelector('#btn-extra-restore')?.addEventListener('click', () => {
      this.hiddenExtraMeshes.clear();
      this.syncSceneVisibility();
      this.showToast(tApp('extra_restored_toast'));
      if (this.mode === 'dental') this.renderDentalPanel();
      else if (this.mode === 'joints') this.renderJointsPanel();
    });

    return true;
  }

  _restoreAllMeshes() {
    this._clearExtraSelection();
    this.hiddenExtraMeshes.clear();
    this.origPositions.forEach((pos, mesh) => {
      mesh.position.copy(pos);
      mesh.updateMatrix();
      mesh.updateMatrixWorld(true);
    });
    this.savedMaterials.forEach((origMat, mesh) => {
      mesh.material = origMat;
    });
  }

  // --- ENTER / EXIT ---
  async enterDental() {
    if (this.mode === 'dental') return;
    if (this.mode === 'joints') this._restoreAllMeshes();
    this.exitSkullStudio();
    this.deselectObject(true);

    this.mode = 'dental';
    this.dentalTab = 'teeth';
    this.selectedToothFdi = null;
    this.selectedTmjId = null;
    this.mouthOpenAmount = 0;
    this.showDentalMuscles = false;
    this.showDentalArteries = false;
    this.showDentalVeins = false;

    const regBanner = document.getElementById('region-isolation-banner');
    if (regBanner) regBanner.style.display = 'none';

    document.body.classList.remove('joints-mode');
    document.body.classList.add('dental-mode');
    this._syncTopModeButtons('dental');
    this._syncExtraLayerButtons();

    this._indexDentalMeshes();
    const slider = document.getElementById('dental-open-slider');
    const val = document.getElementById('dental-open-val');
    if (slider) slider.value = '0';
    if (val) val.textContent = '0%';

    this._applyDentalVisuals();
    this.syncSceneVisibility();
    this.renderDentalPanel();
    this._frameDental('front');
    this.showToast(getAppLang() === 'en'
      ? 'Dentistry & TMJ Studio active — click any tooth or the FDI odontogram'
      : 'Studio Odontoiatria & ATM attivo — clicca un dente o l’odontogramma FDI');
  }

  async enterJoints(jointId = null) {
    if (jointId) this.currentJointId = jointId;
    if (this.mode === 'dental') this._restoreAllMeshes();
    this.exitSkullStudio();
    this.deselectObject(true);

    this.mode = 'joints';
    this.selectedJointPartId = null;

    const regBanner = document.getElementById('region-isolation-banner');
    if (regBanner) regBanner.style.display = 'none';

    document.body.classList.remove('dental-mode');
    document.body.classList.add('joints-mode');
    this._syncTopModeButtons('joints');

    if (this.showJointMuscles) await this.ensureSystemLoaded('muscular');
    if (this.showJointArteries || this.showJointVeins) await this.ensureSystemLoaded('cardiovascular');
    if (this.showJointNerves) await this.ensureSystemLoaded('nervous');

    this._indexCurrentJointMeshes();
    this._syncExtraLayerButtons();
    this._applyJointVisuals();
    this.syncSceneVisibility();
    this.renderJointsPanel();
    this._frameCurrentJoint();
    const jLabelEn = { knee: 'Knee Joint', shoulder: 'Shoulder', hip: 'Hip', elbow: 'Elbow' };
    this.showToast(getAppLang() === 'en'
      ? `Joint Studio: ${jLabelEn[this.currentJointId] || this.currentJointId}`
      : `Studio Articolazione: ${KEY_JOINTS[this.currentJointId].name_it}`);
  }

  exit() {
    if (!this.mode) return;
    this.mode = null;
    this.mouthOpenAmount = 0;
    this.selectedToothFdi = null;
    this.selectedTmjId = null;
    this.selectedJointPartId = null;

    this._restoreAllMeshes();
    document.body.classList.remove('dental-mode', 'joints-mode');
    this._syncTopModeButtons('body');

    this.syncSceneVisibility();
    this.wakeRenderLoop(25);
  }

  _syncTopModeButtons(activeMode) {
    const map = {
      body: 'mode-btn-body',
      skull: 'mode-btn-skull',
      dental: 'mode-btn-dental',
      joints: 'mode-btn-joints'
    };
    Object.entries(map).forEach(([k, id]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('active', k === activeMode);
      el.setAttribute('aria-selected', k === activeMode ? 'true' : 'false');
    });
  }

  _syncExtraLayerButtons() {
    document.getElementById('btn-dental-muscles')?.classList.toggle('active', this.showDentalMuscles);
    document.getElementById('btn-dental-arteries')?.classList.toggle('active', this.showDentalArteries);
    document.getElementById('btn-dental-veins')?.classList.toggle('active', this.showDentalVeins);
    document.getElementById('btn-dental-nerves')?.classList.toggle('active', this.showTrigeminal);
    document.getElementById('btn-joint-arteries')?.classList.toggle('active', this.showJointArteries);
    document.getElementById('btn-joint-veins')?.classList.toggle('active', this.showJointVeins);
    document.getElementById('btn-joint-nerves')?.classList.toggle('active', this.showJointNerves);
  }

  // --- VISIBILITY HOOK FOR MASTER syncSceneVisibility ---
  isMeshVisible(mesh) {
    if (this.hiddenExtraMeshes.has(mesh)) return false;
    if (this.mode === 'dental') {
      if (this.dentalNerveMeshes.has(mesh)) return this.showTrigeminal || this.selectedTmjId === 'tmj_nerves';
      if (this.dentalMuscleMeshes.has(mesh)) return this.showDentalMuscles;
      if (this.dentalArteryMeshes.has(mesh)) return this.showDentalArteries;
      if (this.dentalVeinMeshes.has(mesh)) return this.showDentalVeins;
      return this.dentalMeshes.has(mesh);
    }
    if (this.mode === 'joints') {
      if (this.jointBoneMeshes.has(mesh)) return true;
      if (this.jointLigamentMeshes.has(mesh)) return true;
      if (this.jointCapsuleMeshes.has(mesh)) return !this.hideCapsule;
      if (this.jointMuscleMeshes.has(mesh)) return this.showJointMuscles;
      if (this.jointArteryMeshes.has(mesh)) return this.showJointArteries;
      if (this.jointVeinMeshes.has(mesh)) return this.showJointVeins;
      if (this.jointNerveMeshes.has(mesh)) return this.showJointNerves;
      return false;
    }
    return false;
  }

  handleMeshClick(mesh) {
    if (!mesh) return false;
    const raw = mesh.userData?.canonicalName || mesh.name || '';
    const norm = normKey(raw);

    if (this.mode === 'dental') {
      const fdi = this.toothNormToFdi.get(norm);
      if (fdi) {
        this._clearExtraSelection();
        this.dentalTab = 'teeth';
        this.selectTooth(fdi, false);
        return true;
      }
      const tmj = TMJ_STRUCTURES.find(t => t.matchRe.test(raw.replace(/_/g, ' ')));
      if (tmj) {
        this._clearExtraSelection();
        this.dentalTab = 'tmj';
        this.selectTmjStructure(tmj.id, false);
        return true;
      }
      // Qualsiasi muscolo, arteria, vena, nervo o osso cliccato in Odonto apre subito la scheda nome + Wikipedia + Nascondi!
      if (this.dentalMuscleMeshes.has(mesh) || this.dentalArteryMeshes.has(mesh) || this.dentalVeinMeshes.has(mesh) || this.dentalNerveMeshes.has(mesh) || this.dentalMeshes.has(mesh)) {
        this.selectedToothFdi = null;
        this.selectedTmjId = null;
        this._selectExtraMesh(mesh);
        return true;
      }
    } else if (this.mode === 'joints') {
      const def = KEY_JOINTS[this.currentJointId];
      const part = def.parts.find(p => p.matchRe.test(raw.replace(/_/g, ' ')));
      if (part) {
        this._clearExtraSelection();
        this.selectJointPart(part.id);
        return true;
      }
      if (this.jointMuscleMeshes.has(mesh) || this.jointArteryMeshes.has(mesh) || this.jointVeinMeshes.has(mesh) || this.jointNerveMeshes.has(mesh) || this.jointBoneMeshes.has(mesh) || this.jointCapsuleMeshes.has(mesh)) {
        this.selectedJointPartId = null;
        this._selectExtraMesh(mesh);
        return true;
      }
    }
    return false;
  }

  // ==========================================================================
  // DENTAL IMPLEMENTATION
  // ==========================================================================
  _indexDentalMeshes() {
    this.dentalMeshes.clear();
    this.dentalLowerMeshes.clear();
    this.dentalNerveMeshes.clear();
    this.dentalBoneGhostMeshes.clear();
    this.dentalMuscleMeshes.clear();
    this.dentalArteryMeshes.clear();
    this.dentalVeinMeshes.clear();

    const dentalSkullBones = new Set(['maxillal', 'maxillar', 'mandible', 'temporalbonel', 'temporalboner', 'palatinebonel', 'palatineboner', 'zygomaticbonel', 'zygomaticboner']);
    const tmjRe = /temporomandibular|sphenomandibular|stylomandibular/i;
    const trigemRe = /trigeminal|maxillary nerve|mandibular nerve|inferior alveolar|lingual nerve|mental nerve|facial nerve|buccal nerve|auriculotemporal/i;
    const veinRe = /(vein|vena|venous|sinus|jugular|pterygoid plexus|retromandibular|facial vein|maxillary vein)/i;
    const tmpBox = new THREE.Box3();
    const tmpCenter = new THREE.Vector3();

    this.scene.traverse(node => {
      if (!node.isMesh || !node.geometry) return;
      const ud = node.userData || {};
      const raw = (ud.canonicalName || node.name || '').replace(/_/g, ' ');
      const norm = normKey(raw);
      const sys = ud.system;

      if (sys === 'skeletal' || sys === 'joints') {
        if (this.toothNormToFdi.has(norm)) {
          this.dentalMeshes.add(node);
          if (norm.includes('lower')) this.dentalLowerMeshes.add(node);
          if (!this.origPositions.has(node)) this.origPositions.set(node, node.position.clone());
        } else if (dentalSkullBones.has(norm)) {
          this.dentalMeshes.add(node);
          this.dentalBoneGhostMeshes.add(node);
          if (norm === 'mandible') this.dentalLowerMeshes.add(node);
          if (!this.origPositions.has(node)) this.origPositions.set(node, node.position.clone());
        } else if (tmjRe.test(raw)) {
          this.dentalMeshes.add(node);
          if (!this.origPositions.has(node)) this.origPositions.set(node, node.position.clone());
        }
      } else if (sys === 'nervous' && trigemRe.test(raw) && !/nucleus/i.test(raw)) {
        this.dentalNerveMeshes.add(node);
      } else if ((sys === 'muscular' || sys === 'cardiovascular' || sys === 'nervous') && !ud.isFascia && !ud.isOriginInsertion && !ud.isLymphatic) {
        node.updateWorldMatrix(true, false);
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        tmpBox.getCenter(tmpCenter);
        const inOralZone = (tmpCenter.y >= 1.45 && tmpCenter.y <= 1.63 && Math.abs(tmpCenter.x) <= 0.135 && tmpCenter.z >= -0.05 && tmpCenter.z <= 0.14);
        if (!inOralZone) return;
        if (sys === 'muscular') {
          // Solo muscoli masticatori, sovraioidei e oro-facciali (esclude collo/torace che sporcano le arcate)
          if (!/(sternocleidomastoid|trapezius|platysma|scalene|splenius|omohyoid|sternohyoid|sternothyroid|thyrohyoid|longus colli|longus capitis|levator scapulae|semispinalis|rectus capitis|obliquus capitis|pectoralis|frontalis|occipitofrontalis|orbicularis oculi|procerus|corrugator)/i.test(raw)) {
            this.dentalMuscleMeshes.add(node);
          }
        } else if (sys === 'cardiovascular') {
          if (veinRe.test(raw)) this.dentalVeinMeshes.add(node);
          else this.dentalArteryMeshes.add(node);
        } else if (sys === 'nervous' && !/(nucleus|brain|cerebr|cerebell|cortex|gyrus|sulcus|ventricle|thalamus|hippocampus|amygdala|pons|medulla oblongata|eyeball|cornea|sclera|lens|iris|retina|vitreous|choroid|dura mater)/i.test(raw)) {
          this.dentalNerveMeshes.add(node);
        }
      }
    });
  }

  _applyDentalVisuals() {
    if (this.mode !== 'dental') return;

    const selectedTooth = this.selectedToothFdi ? this.toothByFdi.get(this.selectedToothFdi) : null;
    const selectedToothNorm = selectedTooth ? normKey(selectedTooth.mesh) : null;
    const selectedTmj = this.selectedTmjId ? TMJ_STRUCTURES.find(t => t.id === this.selectedTmjId) : null;
    const ghostBones = this.showTrigeminal || this.selectedTmjId === 'tmj_nerves';

    this.dentalMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      const raw = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
      const norm = normKey(raw);

      // Mouth opening offset (mandible + lower teeth translate gently downward/anteriorly)
      const orig = this.origPositions.get(mesh);
      if (orig) {
        if (this.dentalLowerMeshes.has(mesh) && this.mouthOpenAmount > 0.001) {
          mesh.position.set(orig.x, orig.y - this.mouthOpenAmount * 0.032, orig.z + this.mouthOpenAmount * 0.008);
        } else {
          mesh.position.copy(orig);
        }
        mesh.updateMatrix();
        mesh.updateMatrixWorld(true);
      }

      const isTooth = this.toothNormToFdi.has(norm);
      const isTmjLig = /temporomandibular|sphenomandibular|stylomandibular/i.test(raw);
      let col = isTooth ? 0xF8F5EE : (isTmjLig ? 0x38BDF8 : 0xDDD2BE);
      let emissive = 0x000000;
      let emissiveInt = 0;
      let opacity = 1.0;

      if (selectedToothNorm) {
        if (norm === selectedToothNorm) {
          col = 0xF59E0B;
          emissive = 0xF59E0B;
          emissiveInt = 0.45;
          opacity = 1.0;
        } else if (isTooth) {
          opacity = 0.72;
        } else {
          opacity = ghostBones ? 0.16 : 0.35;
        }
      } else if (selectedTmj) {
        if (!selectedTmj.isNerve && selectedTmj.matchRe.test(raw)) {
          col = 0x38BDF8;
          emissive = 0x38BDF8;
          emissiveInt = 0.42;
          opacity = 1.0;
        } else if (selectedTmj.isNerve) {
          opacity = isTooth ? 0.45 : 0.16;
        } else {
          opacity = isTmjLig ? 0.65 : 0.22;
        }
      } else if (ghostBones && this.dentalBoneGhostMeshes.has(mesh)) {
        opacity = 0.18;
      }

      mat.color.setHex(col);
      if (mat.emissive) {
        mat.emissive.setHex(emissive);
        mat.emissiveIntensity = emissiveInt;
      }
      mat.transparent = opacity < 0.99;
      mat.opacity = opacity;
      mat.depthWrite = opacity >= 0.99;
      mat.needsUpdate = true;
    });

    this.dentalNerveMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      mat.color.setHex(0xFACC15);
      if (mat.emissive) {
        mat.emissive.setHex(0xF59E0B);
        mat.emissiveIntensity = 0.48;
      }
      mat.transparent = false;
      mat.opacity = 1.0;
      mat.depthWrite = true;
      mat.needsUpdate = true;
    });

    this.wakeRenderLoop(25);
  }

  selectTooth(fdi, frame = true) {
    window.__vesalioTrackSelection?.();
    this.selectedToothFdi = fdi;
    this.selectedTmjId = null;
    this._applyDentalVisuals();
    this.syncSceneVisibility();
    this.renderDentalPanel();
    const t = this.toothByFdi.get(fdi);
    if (frame && t) {
      const side = t.quad === 1 || t.quad === 4 ? -0.14 : 0.14;
      const target = new THREE.Vector3(0, 1.545, 0.065);
      this.animateCameraTo(target, 0.24, target.clone().add(new THREE.Vector3(side, 0.02, 0.22)));
    }
    if (t) {
      const disp = getAppLang() === 'en' ? (t.mesh || '').replace(/\.r$/i, ' (R)').replace(/\.l$/i, ' (L)') : t.name_it;
      this.showToast(getAppLang() === 'en' ? `Tooth ${t.fdi} · ${disp}` : `Dente ${t.fdi} · ${t.name_it}`);
    }
  }

  async selectTmjStructure(id, frame = true) {
    const item = TMJ_STRUCTURES.find(t => t.id === id);
    if (!item) return;
    window.__vesalioTrackSelection?.();
    if (item.isNerve) {
      await this.ensureSystemLoaded('nervous');
      this._indexDentalMeshes();
      this.showTrigeminal = true;
    }
    this.selectedTmjId = id;
    this.selectedToothFdi = null;
    this._applyDentalVisuals();
    this.syncSceneVisibility();
    this.renderDentalPanel();
    if (frame) {
      this._frameDental(item.isNerve ? 'lateral' : 'tmj');
    }
    this.showToast(item.name_it);
  }

  _frameDental(view = 'front') {
    const c = new THREE.Vector3(0, 1.55, 0.045);
    let off;
    if (view === 'tmj') off = new THREE.Vector3(0.24, 0.03, 0.08);
    else if (view === 'lateral') off = new THREE.Vector3(0.26, 0.01, 0.14);
    else off = new THREE.Vector3(0.06, 0.02, 0.28);
    this.animateCameraTo(c, off.length(), c.clone().add(off));
  }

  renderDentalPanel() {
    const panel = document.getElementById('dental-studio-panel');
    if (!panel) return;

    panel.querySelectorAll('.dental-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-dental-tab') === this.dentalTab);
    });
    document.getElementById('btn-dental-nerves')?.classList.toggle('active', this.showTrigeminal);

    const detailEl = document.getElementById('dental-detail-card');
    const bodyEl = document.getElementById('dental-body-container');
    if (!detailEl || !bodyEl) return;

    // Detail Card
    const isEn = getAppLang() === 'en';
    const toothDisplayName = (t) => isEn
      ? (t.mesh || '').replace(/\.r$/i, ' (R)').replace(/\.l$/i, ' (L)')
      : t.name_it;
    const tmjEnTitle = {
      tmj_disc: 'TMJ Articular Disc', tmj_capsule: 'TMJ Articular Capsule',
      tmj_lat_lig: 'Lateral Temporomandibular Ligament', tmj_spheno: 'Sphenomandibular Ligament',
      tmj_stylo: 'Stylomandibular Ligament', tmj_mandible: 'Mandible (Condyle & Canal)',
      tmj_nerves: 'Trigeminal V2/V3 & Inferior Alveolar Nerve'
    };

    if (this.selectedExtraMesh && this._renderExtraDetailInto(detailEl)) {
      // Scheda struttura extra (muscolo/arteria/vena/nervo) già renderizzata
    } else if (this.selectedToothFdi) {
      const t = this.toothByFdi.get(this.selectedToothFdi);
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${isEn ? `FDI Code ${t.fdi} · Quadrant ${t.quad}` : `Codice FDI ${t.fdi} · Quadrante ${t.quad}`}</span>
            <h3 class="skull-detail-title">${toothDisplayName(t)}</h3>
            <div class="skull-detail-latin">${t.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        ${isEn
          ? `<div class="dental-meta-list">
              <div><strong>Arch:</strong> ${t.arch === 'upper' ? 'Maxillary (Upper)' : 'Mandibular (Lower)'} · Quadrant ${t.quad}</div>
              <div><strong>Innervation:</strong> ${t.arch === 'upper' ? 'Maxillary nerve branches (CN V2)' : 'Inferior alveolar nerve (CN V3)'}</div>
            </div>`
          : `<div class="dental-meta-list">
              <div><strong>Radici:</strong> ${t.roots}</div>
              <div><strong>Innervazione:</strong> ${t.nerve}</div>
              <div><strong>Nota clinica:</strong> ${t.clinical}</div>
            </div>`}
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `;
      renderWikipediaBox(detailEl.querySelector('#dental-wiki-box'), {
        nameIt: t.name_it.replace(/\s+(Dx|Sx)$/i, ''),
        nameLa: t.name_la,
        nameEn: (t.mesh || '').replace(/\.[lr]$/i, ''),
        contextHint: isEn ? 'tooth dental anatomy' : 'dente odontoiatria anatomia'
      });
      detailEl.querySelector('#dental-clear-sel')?.addEventListener('click', () => {
        this.selectedToothFdi = null;
        this._applyDentalVisuals();
        this.renderDentalPanel();
      });
    } else if (this.selectedTmjId) {
      const item = TMJ_STRUCTURES.find(t => t.id === this.selectedTmjId);
      const itemTitle = isEn ? (tmjEnTitle[item.id] || item.name_la) : item.name_it;
      const itemDesc = isEn
        ? `${itemTitle} (${item.name_la}) — key anatomical component of the temporomandibular joint and trigeminal masticatory apparatus.`
        : item.role;
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${isEn ? 'Temporomandibular Joint (TMJ)' : 'Articolazione Temporo-Mandibolare'}</span>
            <h3 class="skull-detail-title">${itemTitle}</h3>
            <div class="skull-detail-latin">${item.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${itemDesc}</p>
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `;
      renderWikipediaBox(detailEl.querySelector('#dental-wiki-box'), {
        nameIt: item.name_it,
        nameLa: item.name_la,
        nameEn: itemTitle,
        contextHint: isEn ? 'temporomandibular joint anatomy' : 'temporomandibolare anatomia'
      });
      detailEl.querySelector('#dental-clear-sel')?.addEventListener('click', () => {
        this.selectedTmjId = null;
        this._applyDentalVisuals();
        this.syncSceneVisibility();
        this.renderDentalPanel();
      });
    } else {
      const hiddenCount = this.hiddenExtraMeshes.size;
      detailEl.innerHTML = `
        <div class="skull-welcome-title">${isEn ? 'FDI Odontogram &amp; Trigeminal' : 'Odontogramma FDI &amp; Trigemino'}</div>
        <p class="skull-detail-desc">
          ${isEn
            ? 'Select any <strong>tooth on the FDI odontogram</strong> (or click directly on any tooth, muscle, vessel, or nerve in 3D) to inspect roots, innervation, and Wikipedia sources.'
            : 'Seleziona un <strong>dente sull\'odontogramma FDI</strong> (o clicca direttamente su denti, muscoli, vasi o nervi in 3D) per vedere nome, radici, innervazione e fonte Wikipedia.'}
        </p>
        ${hiddenCount > 0 ? `<div class="extra-struct-actions"><button type="button" class="extra-action-btn" id="btn-dental-restore-all">${tApp('extra_restore_btn')} (${hiddenCount})</button></div>` : ''}
      `;
      detailEl.querySelector('#btn-dental-restore-all')?.addEventListener('click', () => {
        this.hiddenExtraMeshes.clear();
        this.syncSceneVisibility();
        this.showToast(tApp('extra_restored_toast'));
        this.renderDentalPanel();
      });
    }

    // Body Content (Odontogram vs TMJ List)
    const isEnBody = isEn;

    if (this.dentalTab === 'teeth') {
      const upper = FDI_TEETH.filter(t => t.arch === 'upper');
      const lower = FDI_TEETH.filter(t => t.arch === 'lower');
      const renderRow = (arr) => arr.map(t => `
        <button class="fdi-tooth-btn ${this.selectedToothFdi === t.fdi ? 'active' : ''}" data-fdi="${t.fdi}" title="${toothDisplayName(t)}">${t.fdi}</button>
      `).join('');

      bodyEl.innerHTML = `
        <div class="odontogram-box">
          <div class="odontogram-arch-label"><span>${isEnBody ? 'Q1 · Upper R' : 'Q1 · Sup. Dx'}</span><span>${isEnBody ? 'Upper Arch' : 'Arcata Superiore'}</span><span>${isEnBody ? 'Upper L · Q2' : 'Sup. Sx · Q2'}</span></div>
          <div class="odontogram-row">${renderRow(upper)}</div>
          <div class="odontogram-midline"></div>
          <div class="odontogram-row">${renderRow(lower)}</div>
          <div class="odontogram-arch-label"><span>${isEnBody ? 'Q4 · Lower R' : 'Q4 · Inf. Dx'}</span><span>${isEnBody ? 'Lower Arch' : 'Arcata Inferiore'}</span><span>${isEnBody ? 'Lower L · Q3' : 'Inf. Sx · Q3'}</span></div>
        </div>
        <div class="skull-group-label" style="margin-top:8px;">${isEnBody ? 'Quick Teeth Index' : 'Elenco Rapido Elementi'}</div>
        <div class="dental-quick-list">
          ${FDI_TEETH.map(t => `
            <button class="skull-list-item ${this.selectedToothFdi === t.fdi ? 'active' : ''}" data-fdi="${t.fdi}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap"><span class="cn-num-badge">${t.fdi}</span><span class="skull-item-title">${toothDisplayName(t)}</span></span>
              </div>
              <div class="skull-item-sub">${isEnBody ? t.name_la : t.nerve}</div>
            </button>
          `).join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-fdi]').forEach(btn => {
        btn.addEventListener('click', () => this.selectTooth(btn.getAttribute('data-fdi')));
      });
    } else {
      bodyEl.innerHTML = `
        <div class="skull-group-label">${isEnBody ? 'TMJ Components, Ligaments & Nerves' : 'Componenti ATM, Legamenti &amp; Nervi'}</div>
        <div class="dental-quick-list">
          ${TMJ_STRUCTURES.map(item => `
            <button class="skull-list-item ${this.selectedTmjId === item.id ? 'active' : ''}" data-tmj-id="${item.id}">
              <div class="skull-item-top">
                <span class="skull-item-title">${isEnBody ? (tmjEnTitle[item.id] || item.name_la) : item.name_it}</span>
                <span class="skull-type-pill">${item.isNerve ? 'V2/V3' : (isEnBody ? 'TMJ' : 'ATM')}</span>
              </div>
              <div class="skull-item-sub">${item.name_la}</div>
            </button>
          `).join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-tmj-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectTmjStructure(btn.getAttribute('data-tmj-id')));
      });
    }
  }

  // ==========================================================================
  // KEY JOINTS IMPLEMENTATION (SPALLA, GINOCCHIO, ANCA, GOMITO)
  // ==========================================================================
  _indexCurrentJointMeshes() {
    this.jointBoneMeshes.clear();
    this.jointCapsuleMeshes.clear();
    this.jointLigamentMeshes.clear();
    this.jointMuscleMeshes.clear();
    this.jointArteryMeshes.clear();
    this.jointVeinMeshes.clear();
    this.jointNerveMeshes.clear();

    const def = KEY_JOINTS[this.currentJointId];
    if (!def) return;
    const boneNorms = new Set(def.boneNames.map(normKey));
    const jointWorldBox = new THREE.Box3();

    this.scene.traverse(node => {
      if (!node.isMesh) return;
      const raw = (node.userData?.canonicalName || node.name || '').replace(/_/g, ' ');
      const norm = normKey(raw);
      const sys = node.userData?.system;

      if (sys === 'skeletal' && boneNorms.has(norm)) {
        this.jointBoneMeshes.add(node);
        node.updateWorldMatrix(true, false);
        if (node.geometry) {
          if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
          jointWorldBox.union(new THREE.Box3().copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld));
        }
      } else if (sys === 'joints') {
        if (def.capsuleRe.test(raw)) {
          this.jointCapsuleMeshes.add(node);
        } else if (def.ligamentRe.test(raw)) {
          this.jointLigamentMeshes.add(node);
        }
      } else if (sys === 'muscular' && !node.userData?.isFascia && !node.userData?.isOriginInsertion && !/bursa/i.test(raw)) {
        if (def.muscleRe.test(raw)) {
          this.jointMuscleMeshes.add(node);
        }
      }
    });

    // Indicizza Arterie, Vene e Nervi che attraversano il volume dell'articolazione isolata
    if (!jointWorldBox.isEmpty()) {
      const expandedBox = jointWorldBox.clone().expandByScalar(0.065);
      const veinRe = /(vein|vena|venous|saphenous|cephalic|basilic|cubital|popliteal vein|femoral vein|axillary vein|subclavian vein|brachial vein|sinus)/i;
      const tmpBox = new THREE.Box3();
      const tmpCenter = new THREE.Vector3();

      this.scene.traverse(node => {
        if (!node.isMesh || !node.geometry) return;
        const ud = node.userData || {};
        if (ud.isFascia || ud.isOriginInsertion || ud.isLymphatic) return;
        const sys = ud.system;
        if (sys !== 'cardiovascular' && sys !== 'nervous') return;

        node.updateWorldMatrix(true, false);
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        tmpBox.getCenter(tmpCenter);
        if (!expandedBox.containsPoint(tmpCenter) && !expandedBox.intersectsBox(tmpBox)) return;

        const raw = (ud.canonicalName || node.name || '').replace(/_/g, ' ');
        if (sys === 'cardiovascular') {
          if (veinRe.test(raw)) this.jointVeinMeshes.add(node);
          else this.jointArteryMeshes.add(node);
        } else if (sys === 'nervous') {
          this.jointNerveMeshes.add(node);
        }
      });
    }
  }

  _applyJointVisuals() {
    if (this.mode !== 'joints') return;
    const def = KEY_JOINTS[this.currentJointId];
    const selectedPart = this.selectedJointPartId ? def.parts.find(p => p.id === this.selectedJointPartId) : null;

    this.jointBoneMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      mat.color.setHex(0xE4DAC6);
      if (mat.emissive) mat.emissiveIntensity = 0;
      const op = selectedPart ? 0.32 : 0.92;
      mat.transparent = op < 0.99;
      mat.opacity = op;
      mat.depthWrite = op >= 0.99;
      mat.needsUpdate = true;
    });

    this.jointCapsuleMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      mat.color.setHex(0x94A3B8);
      if (mat.emissive) mat.emissiveIntensity = 0;
      mat.transparent = true;
      mat.opacity = 0.28;
      mat.depthWrite = false;
      mat.needsUpdate = true;
    });

    this.jointLigamentMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      const raw = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
      const matchedPart = def.parts.find(p => p.matchRe.test(raw));

      if (selectedPart) {
        const isSel = selectedPart.matchRe.test(raw);
        mat.color.setHex(isSel ? new THREE.Color(selectedPart.color).getHex() : 0x64748B);
        if (mat.emissive) {
          mat.emissive.setHex(isSel ? new THREE.Color(selectedPart.color).getHex() : 0x000000);
          mat.emissiveIntensity = isSel ? 0.45 : 0;
        }
        mat.transparent = !isSel;
        mat.opacity = isSel ? 1.0 : 0.20;
        mat.depthWrite = isSel;
      } else {
        const hex = matchedPart ? new THREE.Color(matchedPart.color).getHex() : 0x7DD3FC;
        mat.color.setHex(hex);
        if (mat.emissive) {
          mat.emissive.setHex(hex);
          mat.emissiveIntensity = 0.14;
        }
        mat.transparent = false;
        mat.opacity = 1.0;
        mat.depthWrite = true;
      }
      mat.needsUpdate = true;
    });

    this.jointMuscleMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      mat.color.setHex(0xD9534F);
      if (mat.emissive) mat.emissiveIntensity = 0;
      mat.transparent = true;
      mat.opacity = 0.45;
      mat.depthWrite = false;
      mat.needsUpdate = true;
    });

    this.wakeRenderLoop(25);
  }

  selectJointPart(partId) {
    window.__vesalioTrackSelection?.();
    this.selectedJointPartId = this.selectedJointPartId === partId ? null : partId;
    this._applyJointVisuals();
    this.renderJointsPanel();
  }

  _frameCurrentJoint() {
    const def = KEY_JOINTS[this.currentJointId];
    const box = new THREE.Box3();
    let has = false;
    const focusSet = this.jointLigamentMeshes.size > 0 ? this.jointLigamentMeshes : this.jointBoneMeshes;
    focusSet.forEach(m => {
      m.updateMatrixWorld(true);
      if (m.geometry) {
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        if (!has) { box.copy(b); has = true; }
        else box.union(b);
      }
    });
    const center = new THREE.Vector3(0, 0.9, 0);
    if (has) box.getCenter(center);
    const off = new THREE.Vector3(...(def.cameraOffset || [-0.30, 0.08, 0.34]));
    this.animateCameraTo(center, off.length(), center.clone().add(off));
  }

  renderJointsPanel() {
    const def = KEY_JOINTS[this.currentJointId];
    if (!def) return;
    const isEn = getAppLang() === 'en';
    const jointEnMeta = {
      knee: { name: 'Knee Joint', type: 'Modified Hinge Joint (Ginglymus)', summary: 'Largest and most complex joint in the human body, combining load-bearing stability with flexion-extension via the cruciate ligaments, collaterals, and fibrocartilaginous menisci.' },
      shoulder: { name: 'Shoulder (Glenohumeral)', type: 'Ball-and-Socket Joint (Spheroid)', summary: 'Most mobile joint in the human body, balancing range of motion with stability provided by the glenoid labrum, glenohumeral ligaments, and rotator cuff.' },
      hip: { name: 'Hip (Coxofemoral)', type: 'Deep Ball-and-Socket Joint', summary: 'High-congruence weight-bearing synovial joint stabilized by the acetabular labrum and three spiral capsular ligaments (iliofemoral, pubofemoral, ischiofemoral).' },
      elbow: { name: 'Elbow Joint', type: 'Humeroulnar, Humeroradial & Radioulnar Complex', summary: 'Single articular capsule enclosing three joints enabling flexion-extension of the forearm and pronation-supination around the radial head and annular ligament.' }
    };
    const partEnNames = {
      acl: 'Anterior Cruciate Ligament (ACL)', pcl: 'Posterior Cruciate Ligament (PCL)',
      med_men: 'Medial Meniscus', lat_men: 'Lateral Meniscus',
      mcl: 'Medial Collateral Ligament (MCL)', lcl: 'Lateral Collateral Ligament (LCL)',
      labrum: 'Glenoid Labrum', coracohum: 'Coracohumeral Ligament',
      ighl: 'Glenohumeral Ligaments (Sup/Mid/Inf)', acromioclav: 'Acromioclavicular Ligament',
      iliofem: 'Iliofemoral Ligament (Y-Ligament)', pubofem: 'Pubofemoral Ligament',
      ischiofem: 'Ischiofemoral Ligament', acetab_labrum: 'Acetabular Labrum',
      annular: 'Annular Ligament of Radius', ucl: 'Ulnar Collateral Ligament (Medial)',
      rcl: 'Radial Collateral Ligament (Lateral)'
    };

    const jName = isEn ? (jointEnMeta[def.id]?.name || def.name_la) : def.name_it;
    const jType = isEn ? (jointEnMeta[def.id]?.type || def.type) : def.type;
    const jSummary = isEn ? (jointEnMeta[def.id]?.summary || def.summary) : def.summary;
    const partTitle = (p) => isEn ? (partEnNames[p.id] || p.name_la) : p.name_it;

    document.querySelectorAll('.joint-switch-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-joint-id') === this.currentJointId);
    });
    document.getElementById('btn-joint-capsule')?.classList.toggle('active', this.hideCapsule);
    document.getElementById('btn-joint-muscles')?.classList.toggle('active', this.showJointMuscles);

    const detailEl = document.getElementById('joints-detail-card');
    const listEl = document.getElementById('joints-list-container');
    if (!detailEl || !listEl) return;

    const sel = this.selectedJointPartId ? def.parts.find(p => p.id === this.selectedJointPartId) : null;
    const hiddenCount = this.hiddenExtraMeshes.size;
    if (this.selectedExtraMesh && this._renderExtraDetailInto(detailEl)) {
      // Scheda struttura extra (muscolo/arteria/vena/nervo/osso) già renderizzata
    } else if (sel) {
      const pName = partTitle(sel);
      const pDesc = isEn
        ? `${pName} (${sel.name_la}) — key stabilizing structure of the ${jName.toLowerCase()}.`
        : sel.desc;
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${sel.color};">${jName}</span>
            <h3 class="skull-detail-title">${pName}</h3>
            <div class="skull-detail-latin">${sel.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="joint-clear-sel"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${pDesc}</p>
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `;
      renderWikipediaBox(detailEl.querySelector('#joint-wiki-box'), {
        nameIt: sel.name_it.replace(/\s*\([^)]*\)/g, ''),
        nameLa: sel.name_la,
        nameEn: pName.replace(/\s*\([^)]*\)/g, ''),
        contextHint: isEn ? 'joint ligament anatomy' : 'articolazione legamento anatomia'
      });
      detailEl.querySelector('#joint-clear-sel')?.addEventListener('click', () => {
        this.selectedJointPartId = null;
        this._applyJointVisuals();
        this.renderJointsPanel();
      });
    } else {
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${jType}</span>
            <h3 class="skull-detail-title">${jName}</h3>
            <div class="skull-detail-latin">${def.name_la}</div>
          </div>
        </div>
        <p class="skull-detail-desc">${jSummary}</p>
        ${hiddenCount > 0 ? `<div class="extra-struct-actions"><button type="button" class="extra-action-btn" id="btn-joints-restore-all">${tApp('extra_restore_btn')} (${hiddenCount})</button></div>` : ''}
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `;
      detailEl.querySelector('#btn-joints-restore-all')?.addEventListener('click', () => {
        this.hiddenExtraMeshes.clear();
        this.syncSceneVisibility();
        this.showToast(tApp('extra_restored_toast'));
        this.renderJointsPanel();
      });
      renderWikipediaBox(detailEl.querySelector('#joint-wiki-box'), {
        nameIt: def.name_it.replace(/\s*\([^)]*\)/g, ''),
        nameLa: def.name_la,
        nameEn: jName.replace(/\s*\([^)]*\)/g, ''),
        contextHint: isEn ? 'joint anatomy' : 'articolazione anatomia'
      });
    }

    listEl.innerHTML = `
      <div class="skull-group-label">${isEn ? `Key Ligaments & Structures (${def.parts.length})` : `Legamenti &amp; Strutture Chiave (${def.parts.length})`}</div>
      ${def.parts.map(p => `
        <button class="skull-list-item ${this.selectedJointPartId === p.id ? 'active' : ''}" data-jpart="${p.id}">
          <div class="skull-item-top">
            <span class="skull-bone-name-wrap">
              <span class="skull-color-swatch" style="background:${p.color};"></span>
              <span class="skull-item-title">${partTitle(p)}</span>
            </span>
          </div>
          <div class="skull-item-sub">${p.name_la}</div>
        </button>
      `).join('')}
    `;
    listEl.querySelectorAll('[data-jpart]').forEach(btn => {
      btn.addEventListener('click', () => this.selectJointPart(btn.getAttribute('data-jpart')));
    });
  }

  // --- BIND ALL UI EVENTS ---
  initUI() {
    if (this._uiBound) return;
    this._uiBound = true;

    document.getElementById('mode-btn-dental')?.addEventListener('click', () => this.enterDental());
    document.getElementById('mode-btn-joints')?.addEventListener('click', () => this.enterJoints());
    document.getElementById('btn-exit-dental-panel')?.addEventListener('click', () => this.exit());
    document.getElementById('btn-exit-joints-panel')?.addEventListener('click', () => this.exit());

    document.getElementById('btn-drawer-dental-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enterDental();
    });
    document.getElementById('btn-drawer-joints-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enterJoints();
    });

    // Dental tabs & dock controls
    document.querySelectorAll('.dental-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.dentalTab = btn.getAttribute('data-dental-tab');
        this.renderDentalPanel();
      });
    });

    document.getElementById('btn-dental-nerves')?.addEventListener('click', async () => {
      await this.ensureSystemLoaded('nervous');
      this._indexDentalMeshes();
      this.showTrigeminal = !this.showTrigeminal;
      this._applyDentalVisuals();
      this._syncExtraLayerButtons();
      this.syncSceneVisibility();
      this.renderDentalPanel();
      this.showToast(this.showTrigeminal ? 'Trigemino V2/V3 & Nervi Facciali visibili' : 'Nervi nascosti');
    });

    const toggleDentalLayer = async (prop, sysKey, labelOn, labelOff) => {
      if (!this[prop]) {
        await this.ensureSystemLoaded(sysKey);
        this._indexDentalMeshes();
      }
      this[prop] = !this[prop];
      this._syncExtraLayerButtons();
      this.syncSceneVisibility();
      this.showToast(this[prop] ? labelOn : labelOff);
    };

    document.getElementById('btn-dental-muscles')?.addEventListener('click', () =>
      toggleDentalLayer('showDentalMuscles', 'muscular', 'Muscoli masticatori & mimici attivi', 'Muscoli nascosti'));
    document.getElementById('btn-dental-arteries')?.addEventListener('click', () =>
      toggleDentalLayer('showDentalArteries', 'cardiovascular', 'Arterie maxillo-mandibolari attive', 'Arterie nascoste'));
    document.getElementById('btn-dental-veins')?.addEventListener('click', () =>
      toggleDentalLayer('showDentalVeins', 'cardiovascular', 'Vene & plesso pterigoideo attivi', 'Vene nascoste'));

    const openSlider = document.getElementById('dental-open-slider');
    const openVal = document.getElementById('dental-open-val');
    openSlider?.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10) || 0;
      if (openVal) openVal.textContent = `${pct}%`;
      this.mouthOpenAmount = pct / 100;
      this._applyDentalVisuals();
    });

    document.getElementById('btn-dental-view-front')?.addEventListener('click', () => this._frameDental('front'));
    document.getElementById('btn-dental-view-tmj')?.addEventListener('click', () => this._frameDental('tmj'));

    // Joints selector & dock controls
    document.querySelectorAll('.joint-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const jid = btn.getAttribute('data-joint-id');
        this.enterJoints(jid);
      });
    });

    document.getElementById('btn-joint-capsule')?.addEventListener('click', () => {
      this.hideCapsule = !this.hideCapsule;
      this.syncSceneVisibility();
      this.renderJointsPanel();
      this.showToast(this.hideCapsule ? 'Capsula aperta — legamenti interni in evidenza' : 'Capsula articolare visibile');
    });

    document.getElementById('btn-joint-muscles')?.addEventListener('click', async () => {
      if (!this.showJointMuscles) {
        await this.ensureSystemLoaded('muscular');
        this._indexCurrentJointMeshes();
      }
      this.showJointMuscles = !this.showJointMuscles;
      this._applyJointVisuals();
      this.syncSceneVisibility();
      this.renderJointsPanel();
      this.showToast(this.showJointMuscles ? 'Muscoli motori sovrapposti' : 'Muscoli motori nascosti');
    });

    const toggleJointLayer = async (prop, sysKey, labelOn, labelOff) => {
      if (!this[prop]) {
        await this.ensureSystemLoaded(sysKey);
        this._indexCurrentJointMeshes();
      }
      this[prop] = !this[prop];
      this._syncExtraLayerButtons();
      this.syncSceneVisibility();
      this.showToast(this[prop] ? labelOn : labelOff);
    };

    document.getElementById('btn-joint-arteries')?.addEventListener('click', () =>
      toggleJointLayer('showJointArteries', 'cardiovascular', 'Arterie articolari attive', 'Arterie nascoste'));
    document.getElementById('btn-joint-veins')?.addEventListener('click', () =>
      toggleJointLayer('showJointVeins', 'cardiovascular', 'Vene articolari attive', 'Vene nascoste'));
    document.getElementById('btn-joint-nerves')?.addEventListener('click', () =>
      toggleJointLayer('showJointNerves', 'nervous', 'Nervi articolari attivi', 'Nervi nascosti'));
  }
}
