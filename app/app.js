import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { computeBoundsTree, disposeBoundsTree, acceleratedRaycast } from 'three-mesh-bvh';
import { SkullStudioController, SKULL_SUTURES, CRANIOMETRIC_POINTS, SKULL_BONES, SKULL_FORAMINA, CRANIAL_NERVES } from './skull_studio.js';
import { SpecialStudiosController } from './special_studios.js';
import { GameStudioController } from './game_studio.js';
import { renderWikipediaBox } from './wiki_service.js';
import { initAppI18n, getAppLang, setAppLang, tApp, getLocalizedStructName, getLocalizedCategoryLabel, onAppLangChange } from './i18n.js';

let skullStudio = null;
let specialStudios = null;
let gameStudio = null;
const loadedSystems = new Set();
const loadingSystems = new Set();

// Extend Three.js geometry and raycasting with BVH spatial indexing
THREE.BufferGeometry.prototype.computeBoundsTree = computeBoundsTree;
THREE.BufferGeometry.prototype.disposeBoundsTree = disposeBoundsTree;
THREE.Mesh.prototype.raycast = acceleratedRaycast;

// --- GLOBAL ERROR DIAGNOSTICS FOR IPAD ---
window.onerror = function(msg, url, line, col, error) {
  const status = document.getElementById('loading-status');
  if (status) {
    status.innerHTML = `<span style="color:#ff453a; font-weight:bold;">Errore: ${msg} (riga ${line})</span>`;
  }
  console.error("Window error:", msg, url, line, col, error);
};

window.addEventListener('unhandledrejection', function(event) {
  const status = document.getElementById('loading-status');
  if (status) {
    status.innerHTML = `<span style="color:#ff453a; font-weight:bold;">Errore Promise: ${event.reason}</span>`;
  }
  console.error("Unhandled Promise rejection:", event.reason);
});

// --- APPLICATION STATE (CENTRALIZZATO: appState) ---
const state = {
  structures: {},
  originsInsertions: {},
  
  structuresRegistry: new Map(),
  structureLookup: new Map(),
  
  meshToStructure: new Map(),
  meshOriginalMaterials: new Map(),
  meshSharedBaseMaterial: new Map(),
  selectedMeshClones: new Map(),
  activeRaycastMeshes: [],
  fasciaMeshes: [],
  originInsertionMeshes: [],
  lymphaticMeshes: [],
  hiddenMeshes: new Set(),
  
  organRegistry: [],
  meshToOrgan: new Map(),
  structureToOrgan: new Map(),
  isolatedOrgan: null,
  isolatedOrganMeshes: null,
  isolatedOverlays: {
    cardiovascular: false,
    nervous: false,
    lymphatic: false,
    skeletal: false,
    muscular: false
  },
  isMuscleOIMode: false,
  targetMuscleStruct: null,
  targetMuscleMeshes: null,
  currentOriginObjNames: null,
  currentInsertionObjNames: null,
  hoveredMesh: null,
  
  // STATO DETERMINISTICO DI VISIBILITÀ (MASTER appState)
  systemStates: {
    skeletal: '100%',
    muscular: '100%',
    cardiovascular: '100%',
    nervous: '100%',
    visceral: '100%'
  },
  showFascia: false,
  showOriginsInsertions: false,
  showLymphatic: false,
  
  isIsolated: false,
  isStructureGhost: false,
  selectedMesh: null,
  selectedStructure: null,
  isolatedStructure: null,
  currentLayer: 6, // 1 to 6 (Dissection layers, maxLayer = 6)
  
  toggles: {
    fascia: false,
    originsInsertions: false,
    lymphatic: false
  },
  
  activeTool: 'pointer',
  isGhostMode: false,
  originInsertionViewActive: false,
  currentRegion: 'all',
  currentLanguage: localStorage.getItem('vesalio_language') || 'it',
  historyStack: [],
  activeLandmarkSubpart: null,
  activeLandmarkCoord: null,
  landmarkPointer: null,
  
  systems: {
    skeletal: { label: 'Scheletrico', color: '#dfcfb3', visible: true, opacity: 1.0, file: 'models/skeletal.glb' },
    joints: { label: 'Articolazioni', color: '#8fbddb', visible: true, opacity: 0.95, file: 'models/joints.glb' },
    muscular: { label: 'Muscolare', color: '#a83333', visible: true, opacity: 1.0, file: 'models/muscular.glb' },
    fascia: { label: 'Fasce & Aponeurosi', color: '#b0c4de', visible: false, opacity: 0.85, virtual: true },
    insertions: { label: 'Origini / Inserzioni', color: '#ff3b30', visible: false, opacity: 1.0, file: 'models/insertions.glb' },
    cardiovascular: { label: 'Circolatorio', color: '#dc2626', visible: true, opacity: 1.0, file: 'models/cardiovascular.glb' },
    lymphatic: { label: 'Linfatico', color: '#10b981', visible: false, opacity: 1.0, file: 'models/lymphatic.glb' },
    nervous: { label: 'Nervoso', color: '#f59e0b', visible: true, opacity: 1.0, file: 'models/nervous.glb' },
    visceral: { label: 'Viscerale / Organi', color: '#9333ea', visible: true, opacity: 1.0, file: 'models/visceral.glb' }
  }
};

const appState = state;

// ============================================================================
// FEATURE 1 & 2: REGISTRO ORGANI COMPLESSI & SOVRAPPOSIZIONE SISTEMI
// ============================================================================
const ORGAN_DEFINITIONS = [
  {
    id: 'organ_heart',
    name_it: 'Cuore',
    name_la: 'Cor',
    system: 'cardiovascular',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return (
        sys === 'cardiovascular' && (
          n.includes('atrium') || 
          n.includes('ventricle') || 
          n.includes('papillary muscle') || 
          n.includes('coronary') || 
          n.includes('leaflet') || 
          n.includes('heart') || 
          n.includes('sinus')
        ) && !n.includes('cerebr') && !n.includes('third') && !n.includes('fourth') && !n.includes('lateral ventricle')
      );
    }
  },
  {
    id: 'organ_brain',
    name_it: 'Encefalo / Cervello',
    name_la: 'Encephalon',
    system: 'nervous',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return (
        sys === 'nervous' && (
          n.includes('cerebr') || 
          n.includes('cerebel') || 
          n.includes('thalamus') || 
          n.includes('hypothalamus') || 
          n.includes('midbrain') || 
          n.includes('pons') || 
          n.includes('medulla oblongata') || 
          n.includes('hippocamp') || 
          n.includes('corpus callosum') || 
          n.includes('falx cerebri') || 
          n.includes('tentorium')
        ) && !n.includes('artery') && !n.includes('vein')
      );
    }
  },
  {
    id: 'organ_liver',
    name_it: 'Fegato',
    name_la: 'Hepar',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return sys === 'visceral' && (n.includes('liver') || n.includes('segment of liver')) && !n.includes('artery') && !n.includes('vein') && !n.includes('nerve');
    }
  },
  {
    id: 'organ_stomach',
    name_it: 'Stomaco',
    name_la: 'Gaster',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return sys === 'visceral' && (n.includes('stomach') || n.includes('gastric')) && !n.includes('digastric') && !n.includes('artery') && !n.includes('vein') && !n.includes('nerve');
    }
  },
  {
    id: 'organ_kidney_l',
    name_it: 'Rene Sinistro',
    name_la: 'Ren sinister',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return (n.includes('kidney.l') || n.includes('renal pelvis.l') || n.includes('intrarenal arteries of left') || n.includes('intrarenal veins of left')) && !n.includes('suprarenal');
    }
  },
  {
    id: 'organ_kidney_r',
    name_it: 'Rene Destro',
    name_la: 'Ren dexter',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return (n.includes('kidney.r') || n.includes('renal pelvis.r') || n.includes('intrarenal arteries of right') || n.includes('intrarenal veins of right')) && !n.includes('suprarenal');
    }
  },
  {
    id: 'organ_lung_l',
    name_it: 'Polmone Sinistro',
    name_la: 'Pulmo sinister',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return sys === 'visceral' && (n.includes('left lung') || n.endsWith('.l')) && n.includes('lung') && !n.includes('artery') && !n.includes('vein') && !n.includes('lymph') && !n.includes('node');
    }
  },
  {
    id: 'organ_lung_r',
    name_it: 'Polmone Destro',
    name_la: 'Pulmo dexter',
    system: 'visceral',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return sys === 'visceral' && (n.includes('right lung') || n.endsWith('.r')) && n.includes('lung') && !n.includes('artery') && !n.includes('vein') && !n.includes('lymph') && !n.includes('node');
    }
  },
  {
    id: 'organ_eyeball_l',
    name_it: 'Bulbo Oculare Sinistro',
    name_la: 'Bulbus oculi sinister',
    system: 'nervous',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return n.includes('eyeball.l') || n.includes('eyeball (left');
    }
  },
  {
    id: 'organ_eyeball_r',
    name_it: 'Bulbo Oculare Destro',
    name_la: 'Bulbus oculi dexter',
    system: 'nervous',
    match: (nodeName, sys) => {
      const n = nodeName.toLowerCase();
      return n.includes('eyeball.r') || n.includes('eyeball (right');
    }
  }
];

function initOrganRegistry() {
  state.organRegistry = ORGAN_DEFINITIONS;
  ORGAN_DEFINITIONS.forEach(organ => {
    organ.meshes = [];
  });

  scene.traverse(node => {
    if (!node.isMesh) return;
    const sys = node.userData?.system;
    for (const organ of ORGAN_DEFINITIONS) {
      if (organ.match(node.name, sys)) {
        organ.meshes.push(node);
        state.meshToOrgan.set(node, organ);
        const struct = state.meshToStructure.get(node);
        if (struct) {
          state.structureToOrgan.set(struct, organ);
        }
        break;
      }
    }
  });

  console.log(`[Vesalio Organs] Inizializzati ${ORGAN_DEFINITIONS.length} organi complessi.`);
  ORGAN_DEFINITIONS.forEach(o => {
    if (o.meshes.length > 0) {
      console.log(`   - ${o.name_it}: ${o.meshes.length} mesh`);
    }
  });
}

function isolateWholeOrgan(organ) {
  if (!organ) return;
  appState.isIsolated = true;
  appState.isolatedOrgan = organ;
  appState.isolatedOrganMeshes = new Set(organ.meshes);

  const btnIso = document.getElementById('btn-action-isolate');
  if (btnIso) {
    btnIso.classList.add('active');
    btnIso.style.backgroundColor = POP_COLORS[organ.system] || '#3B82F6';
    btnIso.style.color = '#FFFFFF';
  }

  const btnWhole = document.getElementById('btn-isolate-whole-organ');
  const btnSub = document.getElementById('btn-isolate-subpart');
  if (btnWhole) btnWhole.classList.add('active');
  if (btnSub) btnSub.classList.remove('active');

  const overlaysBox = document.getElementById('isolated-overlays-box');
  if (overlaysBox) overlaysBox.style.display = 'block';

  // Compute bounding box of entire organ to frame it perfectly
  const box = new THREE.Box3();
  organ.meshes.forEach(m => {
    if (m.geometry) {
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      const mBox = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
      box.union(mBox);
    }
  });

  const center = new THREE.Vector3();
  box.getCenter(center);
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z, 0.25);

  syncSceneVisibility();
  wakeRenderLoop(35);
  animateCameraTo(center, maxDim * 2.2);

  showToast(`Isolato: ${organ.name_it} (Intero Organo - ${organ.meshes.length} parti)`);
}

function isolateSinglePart(struct) {
  if (!struct) return;
  appState.isIsolated = true;
  appState.isolatedOrgan = null;
  appState.isolatedOrganMeshes = null;

  const btnIso = document.getElementById('btn-action-isolate');
  if (btnIso) {
    btnIso.classList.add('active');
    const sysKey = struct.system || 'skeletal';
    btnIso.style.backgroundColor = POP_COLORS[sysKey] || '#3B82F6';
    btnIso.style.color = '#FFFFFF';
  }

  const btnWhole = document.getElementById('btn-isolate-whole-organ');
  const btnSub = document.getElementById('btn-isolate-subpart');
  if (btnWhole) btnWhole.classList.remove('active');
  if (btnSub) btnSub.classList.add('active');

  const overlaysBox = document.getElementById('isolated-overlays-box');
  if (overlaysBox) overlaysBox.style.display = 'block';

  syncSceneVisibility();
  wakeRenderLoop(35);
  focusSelected();

  showToast(`Isolata singola parte: ${struct.meta?.name_it || struct.id}`);
}

function initIsolatedOverlays() {
  const box = document.getElementById('isolated-overlays-box');
  if (!box) return;
  box.querySelectorAll('.overlay-sys-pill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const sys = btn.getAttribute('data-overlay');
      state.isolatedOverlays[sys] = !state.isolatedOverlays[sys];
      btn.classList.toggle('active', state.isolatedOverlays[sys]);
      wakeRenderLoop(25);
      syncSceneVisibility();
      showToast(state.isolatedOverlays[sys] 
        ? `Sovrapposizione attiva: ${state.systems[sys]?.label || sys}` 
        : `Sovrapposizione rimossa: ${state.systems[sys]?.label || sys}`);
    });
  });
}


const I18N = {
  it: {
    searchPlaceholder: 'Cerca parte o struttura (es. costa, femore, bicipite)...',
    systems: {
      skeletal: 'Scheletro',
      joints: 'Articolazioni',
      muscular: 'Muscoli',
      fascia: 'Fasce',
      cardiovascular: 'Circolatorio',
      nervous: 'Nervoso',
      lymphatic: 'Linfatico',
      visceral: 'Organi'
    },
    actions: {
      isolate: 'Isola',
      hide: 'Nascondi',
      ghost: 'Ghost',
      focus: 'Focus'
    },
    landmarksTitle: 'Punti di Repere & Parti',
    langToast: 'Lingua: Italiano 🇮🇹',
    undoToast: 'Indietro: ',
    noUndoToast: 'Nessuna azione precedente da annullare'
  },
  en: {
    searchPlaceholder: 'Search part or structure (e.g. rib, femur, biceps)...',
    systems: {
      skeletal: 'Skeletal',
      joints: 'Joints',
      muscular: 'Muscular',
      fascia: 'Fascia',
      cardiovascular: 'Circulatory',
      nervous: 'Nervous',
      lymphatic: 'Lymphatic',
      visceral: 'Organs'
    },
    actions: {
      isolate: 'Isolate',
      hide: 'Hide',
      ghost: 'Ghost',
      focus: 'Focus'
    },
    landmarksTitle: 'Landmarks & Subparts',
    langToast: 'Language: English 🇬🇧',
    undoToast: 'Undo: ',
    noUndoToast: 'No previous action to undo'
  }
};

function setLanguage(lang) {
  state.currentLanguage = lang;
  try {
    localStorage.setItem('vesalio_language', lang);
  } catch(e) {}

  const t = I18N[lang] || I18N.it;

  const searchInput = document.getElementById('global-search-input');
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;

  document.querySelectorAll('#quick-systems-dock .system-pill').forEach(pill => {
    const sys = pill.getAttribute('data-sys');
    const labelSpan = pill.querySelector('span:not(.pill-dot)');
    if (labelSpan && t.systems[sys]) {
      labelSpan.textContent = t.systems[sys];
    }
  });

  const actIsolate = document.querySelector('#btn-action-isolate span');
  if (actIsolate) actIsolate.textContent = t.actions.isolate;
  const actHide = document.querySelector('#btn-action-hide span');
  if (actHide) actHide.textContent = t.actions.hide;
  const actGhost = document.querySelector('#btn-action-ghost span');
  if (actGhost) actGhost.textContent = t.actions.ghost;
  const actFocus = document.querySelector('#btn-action-focus span');
  if (actFocus) actFocus.textContent = t.actions.focus;

  const lmTitle = document.querySelector('.landmarks-title');
  if (lmTitle) lmTitle.textContent = t.landmarksTitle;

  document.getElementById('lang-it')?.classList.toggle('active', lang === 'it');
  document.getElementById('lang-en')?.classList.toggle('active', lang === 'en');

  if (state.selectedStructure) {
    openInspectionPanelForStructure(state.selectedStructure);
  }

  if (state.isolatedStructure) {
    showIsolatedLeaderLines(state.isolatedStructure);
  }

  showToast(t.langToast);
}

const LAYER_DEFINITIONS = {
  6: { name: 'Tutto', desc: 'Anatomia Completa' },
  5: { name: 'Senza Fasce', desc: 'Tutti i muscoli & scheletro' },
  4: { name: 'Muscoli Interm./Prof.', desc: 'Superficiali rimossi' },
  3: { name: 'Solo Profondi', desc: 'Muscoli juxta-scheletrici' },
  2: { name: 'Apparato Locomotore', desc: 'Scheletro & articolazioni' },
  1: { name: 'Solo Ossa', desc: 'Osteologia pura' }
};

// Muscle Layer Classification (Superficial, Intermediate, Deep)
function getMuscleLayer(name, itName) {
  const n = ((name || '') + ' ' + (itName || '')).toLowerCase();
  
  const superficialKeys = [
    'pectoralis major', 'pettorale maggiore', 'deltoid', 'deltoide', 
    'trapezius', 'trapezio', 'latissimus', 'gran dorsale',
    'gluteus maximus', 'grande gluteo', 'rectus abdominis', 'retto dell\'addome',
    'external abdominal oblique', 'obliquo esterno', 'gastrocnemius', 'gastrocnemio',
    'sternocleidomastoid', 'sternocleidomastoideo', 'platysma', 'platisma',
    'biceps brachii', 'bicipite brachiale', 'sartorius', 'sartorio',
    'rectus femoris', 'retto femorale', 'gracilis', 'gracile',
    'tibialis anterior', 'tibiale anteriore', 'brachioradialis', 'brachioradiale'
  ];
  
  const deepKeys = [
    'transversus', 'trasverso', 'intercostal', 'multifid', 'multifido',
    'rotator', 'rotatori', 'subclavius', 'succlavio', 'gluteus minimus', 'piccolo gluteo',
    'piriformis', 'piriforme', 'obturator', 'otturatore', 'gemellus', 'gemello',
    'quadratus femoris', 'quadrato del femore', 'quadratus lumborum', 'quadrato dei lombi',
    'vastus intermedius', 'vasto intermedio', 'iliacus', 'iliaco', 'psoas',
    'pronator quadratus', 'pronatore quadrato', 'supinator', 'supinatore',
    'tibialis posterior', 'tibiale posteriore', 'popliteus', 'popliteo',
    'levator ani', 'elevatore dell\'ano', 'coccygeus', 'coccigeo'
  ];
  
  for (const s of superficialKeys) {
    if (n.includes(s)) return 'superficial';
  }
  for (const d of deepKeys) {
    if (n.includes(d)) return 'deep';
  }
  return 'intermediate';
}

// --- CLASSIFICAZIONE RIGOROSA DI OGNI MESH (userData) ---
function classifyMesh(node, canonicalName, meta = null, fileSystemKey = '') {
  const allText = [
    node.name || '',
    canonicalName || '',
    (node.parent && node.parent.name) || '',
    (node.material && node.material.name) || '',
    (meta && meta.name_it) || '',
    (meta && meta.name_la) || '',
    (meta && meta.name_en) || '',
    (meta && meta.category) || '',
    (meta && meta.region) || '',
    (meta && meta.system) || '',
    fileSystemKey || ''
  ].join(' ').toLowerCase();

  // 1. isOriginInsertion: true se nome/categoria/percorso contiene origin, insertion, origine, inserzione, origini, inserzioni (anche con trattini o slash)
  const isOI = /(?:origin|insertion|origine|inserzione|origini|inserzioni|\.or\b|\.ol\b|\.ir\b|\.il\b|\.er\b|\.el\b)/i.test(allText) ||
               fileSystemKey === 'insertions' || (meta && meta.system === 'insertions');

  // 2. isFascia: true se contiene fascia, aponeurosis, aponeurosi, retinaculum, retinacolo, septum, setto, vagina, guaina
  let isFascia = false;
  if (!isOI) {
    const isTensorFasciaeLatae = allText.includes('tensor_fasciae_latae') || allText.includes('tensore della fascia lata');
    if (!isTensorFasciaeLatae) {
      isFascia = /(?:fascia|aponeurosis|aponeurosi|retinaculum|retinacolo|septum|setto|vagina|guaina)/i.test(allText);
    }
  }

  // 3. isLymphatic: true se contiene lymph, linf, linfonod, thoracic duct, dotto toracico, cisterna, spleen, milza, thymus, timo, tonsil, tonsilla
  let isLymph = false;
  if (!isOI && !isFascia) {
    isLymph = /(?:lymph|linf|linfonod|thoracic duct|dotto toracico|cisterna|spleen|milza|thymus|timo|tonsil|tonsilla)/i.test(allText) ||
              fileSystemKey === 'lymphatic' || (meta && meta.system === 'lymphatic');
  }

  // 4. system: uno tra 'skeletal', 'muscular', 'cardiovascular', 'nervous', 'visceral'
  let system = 'visceral';
  if (fileSystemKey === 'skeletal' || fileSystemKey === 'joints') {
    system = 'skeletal';
  } else if (fileSystemKey === 'muscular') {
    system = 'muscular';
  } else if (fileSystemKey === 'cardiovascular') {
    system = 'cardiovascular';
  } else if (fileSystemKey === 'nervous') {
    system = 'nervous';
  } else if (fileSystemKey === 'visceral') {
    system = 'visceral';
  } else if (fileSystemKey === 'insertions') {
    system = 'skeletal';
  } else if (fileSystemKey === 'lymphatic') {
    system = 'cardiovascular';
  } else {
    if (allText.includes('bone') || allText.includes('osso') || allText.includes('skelet') || allText.includes('joint')) {
      system = 'skeletal';
    } else if (allText.includes('muscl') || allText.includes('muscol')) {
      system = 'muscular';
    } else if (allText.includes('arter') || allText.includes('vein') || allText.includes('cardio') || allText.includes('heart')) {
      system = 'cardiovascular';
    } else if (allText.includes('nerv') || allText.includes('brain')) {
      system = 'nervous';
    }
  }

  return {
    isOriginInsertion: isOI,
    isFascia: isFascia,
    isLymphatic: isLymph,
    system: system
  };
}

function isFasciaMesh(node, canonicalName, meta = null) {
  return classifyMesh(node, canonicalName, meta).isFascia;
}

function isOriginInsertionMesh(node, canonicalName, meta = null) {
  return classifyMesh(node, canonicalName, meta).isOriginInsertion;
}

// --- PROCEDURAL BONE TEXTURES (ORGANIC SATIN BONE GRAIN FOR LIGHT STUDIO #F2F4F7) ---
function createBoneTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  // Neutral luminous base so material albedo (#DDD3C2) controls exact warm bone tone without double-darkening
  ctx.fillStyle = '#f5f2eb';
  ctx.fillRect(0, 0, 512, 512);

  // Delicate longitudinal cortical bone / osteon striations
  for (let s = 0; s < 150; s++) {
    const x = Math.random() * 512;
    const w = 1 + Math.random() * 3.0;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 253, 248, 0.22)' : 'rgba(196, 188, 174, 0.18)';
    ctx.fillRect(x, 0, w, 512);
  }

  const imgData = ctx.getImageData(0, 0, 512, 512);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 16;
    d[i] = Math.min(255, Math.max(0, d[i] + n));
    d[i+1] = Math.min(255, Math.max(0, d[i+1] + n));
    d[i+2] = Math.min(255, Math.max(0, d[i+2] + n * 0.96));
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

function createBoneBumpMap() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);

  for (let s = 0; s < 140; s++) {
    const x = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(195,195,195,0.22)' : 'rgba(55,55,55,0.22)';
    ctx.fillRect(x, 0, 1 + Math.random() * 2.5, 512);
  }

  const imgData = ctx.getImageData(0, 0, 512, 512);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = 128 + (Math.random() - 0.5) * 58;
    d[i] = Math.min(255, Math.max(0, v));
    d[i+1] = Math.min(255, Math.max(0, v));
    d[i+2] = Math.min(255, Math.max(0, v));
  }
  ctx.putImageData(imgData, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  return tex;
}

function createMuscleFiberTextures() {
  const cDiff = document.createElement('canvas');
  cDiff.width = 512;
  cDiff.height = 512;
  const ctx = cDiff.getContext('2d');
  ctx.fillStyle = '#a33235';
  ctx.fillRect(0, 0, 512, 512);

  const cBump = document.createElement('canvas');
  cBump.width = 512;
  cBump.height = 512;
  const bCtx = cBump.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, 512, 512);

  // Striature longitudinali fibrose muscolari realistiche (fasci + perimisio)
  for (let i = 0; i < 340; i++) {
    const x = Math.random() * 512;
    const w = 0.8 + Math.random() * 2.6;
    const isLight = Math.random() > 0.62;
    ctx.fillStyle = isLight ? 'rgba(232, 168, 162, 0.13)' : 'rgba(62, 14, 18, 0.22)';
    ctx.fillRect(x, 0, w, 512);
    bCtx.fillStyle = isLight ? 'rgba(215, 215, 215, 0.26)' : 'rgba(40, 40, 40, 0.28)';
    bCtx.fillRect(x, 0, w, 512);
  }
  // Micro-variazione organica trasversale morbida
  for (let j = 0; j < 45; j++) {
    const y = Math.random() * 512;
    ctx.fillStyle = 'rgba(255, 220, 210, 0.035)';
    ctx.fillRect(0, y, 512, 2 + Math.random() * 6);
  }

  const diffTex = new THREE.CanvasTexture(cDiff);
  diffTex.wrapS = THREE.RepeatWrapping;
  diffTex.wrapT = THREE.RepeatWrapping;
  diffTex.colorSpace = THREE.SRGBColorSpace;
  diffTex.repeat.set(4, 4);

  const bumpTex = new THREE.CanvasTexture(cBump);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(4, 4);
  return { diffTex, bumpTex };
}

const sharedBoneMap = createBoneTexture();
const sharedBoneBumpMap = createBoneBumpMap();
const sharedMuscleTextures = createMuscleFiberTextures();

// --- INITIALIZE THREE.JS ENGINE WITH STUDIO TRANSPARENT OBSIDIAN CANVAS & PBR IBL ---
const canvas = document.getElementById('canvas3d');
const scene = new THREE.Scene();
scene.background = null;

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 50);
camera.position.set(0, 1.2, 2.5);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
  stencil: true,
  preserveDrawingBuffer: false
});
renderer.setClearColor(0x000000, 0); // Lascia trasparire lo sfondo studio obsidian radiale
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = false;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.92;

// Studio Image-Based Lighting (RoomEnvironment via PMREM — calibrato per zero bruciature sulle ossa!)
try {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.48;
  pmrem.dispose();
} catch (e) {
  console.warn('[KORP3D PBR] RoomEnvironment fallback:', e);
}

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.rotateSpeed = 0.8;
controls.panSpeed = 0.8;
controls.target.set(0, 1.1, 0);
controls.touches = {
  ONE: THREE.TOUCH.ROTATE,
  TWO: THREE.TOUCH.DOLLY_PAN
};
controls.minDistance = 0.1;
controls.maxDistance = 10.0;

// Stable capped devicePixelRatio (max 1.5) — avoids GPU framebuffer reallocation stutters mid-drag!
let isDragging = false;
const getCappedDPR = () => Math.min(window.devicePixelRatio || 1, 1.5);
renderer.setPixelRatio(getCappedDPR());

controls.addEventListener('start', () => {
  isDragging = true;
  wakeRenderLoop(30);
});
controls.addEventListener('change', () => {
  wakeRenderLoop(15);
});
controls.addEventListener('end', () => {
  isDragging = false;
  wakeRenderLoop(25);
});

// --- STUDIO LIGHTING SETUP (Apple Spatial Light Studio — Section 8 Calibrated) ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.12);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x969084, 0.58);
hemiLight.position.set(0, 6, 0);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xfffdf6, 1.24);
keyLight.position.set(2.9, 3.8, 2.5);
keyLight.castShadow = false;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xdce8f7, 0.42);
fillLight.position.set(-3.1, 1.5, 1.9);
fillLight.castShadow = false;
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xeef6ff, 0.65);
rimLight.position.set(-0.6, 2.6, -3.4);
rimLight.castShadow = false;
scene.add(rimLight);

const bounceLight = new THREE.DirectionalLight(0xc4bdb0, 0.24);
bounceLight.position.set(0.0, -3.2, 1.2);
bounceLight.castShadow = false;
scene.add(bounceLight);

const camLight = new THREE.DirectionalLight(0xffffff, 0.16);
camLight.position.set(0.35, 0.45, 1.0);
camLight.castShadow = false;
camera.add(camLight);
scene.add(camera);

// System Group Holders
const systemGroups = {};
for (const key in state.systems) {
  if (!state.systems[key].virtual) {
    const grp = new THREE.Group();
    grp.name = key;
    scene.add(grp);
    systemGroups[key] = grp;
  }
}

// Raycaster for Picking (BVH Accelerated)
const raycaster = new THREE.Raycaster();
raycaster.firstHitOnly = true;
const mouse = new THREE.Vector2();
let touchStartX = 0, touchStartY = 0;
let isPointerMoved = false;

// Surface Zone Highlighting Uniforms & Shader Injection (Modulo 3)
const landmarkZoneUniforms = {
  uLandmarkCenter: { value: new THREE.Vector3(0, 0, 0) },
  uLandmarkRadius: { value: 0.035 },
  uLandmarkZoneColor: { value: new THREE.Color(0x8B5CF6) }, // Pop Purple
  uLandmarkIntensity: { value: 0.0 }
};

function injectSurfaceZoneShader(material) {
  if (!material) return;
  material.customProgramCacheKey = () => 'korp3d-bone-sculpt-zone-v3';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uLandmarkCenter = landmarkZoneUniforms.uLandmarkCenter;
    shader.uniforms.uLandmarkRadius = landmarkZoneUniforms.uLandmarkRadius;
    shader.uniforms.uLandmarkZoneColor = landmarkZoneUniforms.uLandmarkZoneColor;
    shader.uniforms.uLandmarkIntensity = landmarkZoneUniforms.uLandmarkIntensity;

    shader.vertexShader = 'varying vec3 vWorldPosition;\nvarying vec3 vBoneWorldNormal;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace(
      '#include <worldpos_vertex>',
      `#include <worldpos_vertex>
       vWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;
       vBoneWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
    );

    shader.fragmentShader = `
      uniform vec3 uLandmarkCenter;
      uniform float uLandmarkRadius;
      uniform vec3 uLandmarkZoneColor;
      uniform float uLandmarkIntensity;
      varying vec3 vWorldPosition;
      varying vec3 vBoneWorldNormal;
    ` + shader.fragmentShader;

    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <dithering_fragment>',
      `#include <dithering_fragment>
       // Micro-sculpting osteologico: esalta suture, coste, vertebre e condili anche su sfondo chiaro #F2F4F7
       vec3 boneViewDir = normalize(cameraPosition - vWorldPosition);
       float boneNdotV = clamp(abs(dot(normalize(vBoneWorldNormal), boneViewDir)), 0.0, 1.0);
       float contourAO = mix(0.80, 1.00, smoothstep(0.05, 0.72, boneNdotV));
       gl_FragColor.rgb *= vec3(contourAO, contourAO * 0.996, contourAO * 0.988);

       if (uLandmarkIntensity > 0.001) {
         float dist = distance(vWorldPosition, uLandmarkCenter);
         if (dist < uLandmarkRadius) {
           float factor = 1.0 - smoothstep(uLandmarkRadius * 0.25, uLandmarkRadius, dist);
           gl_FragColor.rgb = mix(gl_FragColor.rgb, uLandmarkZoneColor, factor * uLandmarkIntensity);
         }
       }`
    );
  };
}

function setSurfaceZoneHighlight(coord, landmarkName = '', boneDiagLength = 0.25) {
  if (!coord) {
    landmarkZoneUniforms.uLandmarkIntensity.value = 0.0;
    return;
  }
  landmarkZoneUniforms.uLandmarkCenter.value.copy(coord);

  const scaleBase = THREE.MathUtils.clamp((boneDiagLength || 0.25) * 0.085, 0.007, 0.036);
  const low = (landmarkName || '').toLowerCase();
  if (low.includes('trochanter') || low.includes('trocanter') || low.includes('fossa') || low.includes('sulcus') || low.includes('solco') || low.includes('crest') || low.includes('cresta') || low.includes('head') || low.includes('testa') || low.includes('condyl') || low.includes('condil')) {
    landmarkZoneUniforms.uLandmarkRadius.value = Math.min(0.042, scaleBase * 1.28);
  } else if (low.includes('foramen') || low.includes('foro') || low.includes('spine') || low.includes('spina') || low.includes('tubercle') || low.includes('tubercol') || low.includes('canal') || low.includes('process')) {
    landmarkZoneUniforms.uLandmarkRadius.value = Math.max(0.006, scaleBase * 0.72);
  } else {
    landmarkZoneUniforms.uLandmarkRadius.value = scaleBase;
  }

  landmarkZoneUniforms.uLandmarkIntensity.value = 0.88;
}

// --- CONDIVISIONE MATERIALI PBR ANATOMICI REALISTICI (ZERO CLONAZIONI, 60 FPS) ---
const sharedMaterials = {
  skeletal: new THREE.MeshStandardMaterial({
    color: 0xddd3c2,
    roughness: 0.62,
    metalness: 0.0,
    envMapIntensity: 0.60,
    map: sharedBoneMap,
    bumpMap: sharedBoneBumpMap,
    bumpScale: 0.009,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  cartilage: new THREE.MeshPhysicalMaterial({
    color: 0xb8c7d4,
    roughness: 0.45,
    metalness: 0.0,
    clearcoat: 0.22,
    clearcoatRoughness: 0.32,
    envMapIntensity: 0.48,
    transparent: true,
    opacity: 0.85,
    depthWrite: true
  }),
  suture: new THREE.MeshStandardMaterial({
    color: 0xb8ae9c,
    roughness: 0.82,
    metalness: 0.0,
    envMapIntensity: 0.40,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  teeth: new THREE.MeshPhysicalMaterial({
    color: 0xefeadd,
    roughness: 0.18,
    metalness: 0.0,
    clearcoat: 0.82,
    clearcoatRoughness: 0.12,
    envMapIntensity: 0.65,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  joints: new THREE.MeshPhysicalMaterial({
    color: 0xb8c7d4,
    roughness: 0.45,
    metalness: 0.0,
    clearcoat: 0.16,
    clearcoatRoughness: 0.38,
    envMapIntensity: 0.45,
    transparent: true,
    opacity: 0.85,
    depthWrite: true
  }),
  muscular: new THREE.MeshPhysicalMaterial({
    color: 0xc2494b,
    roughness: 0.46,
    metalness: 0.02,
    clearcoat: 0.18,
    clearcoatRoughness: 0.45,
    envMapIntensity: 0.72,
    map: sharedMuscleTextures.diffTex,
    bumpMap: sharedMuscleTextures.bumpTex,
    bumpScale: 0.0055,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  muscular_deep: new THREE.MeshPhysicalMaterial({
    color: 0x9a3338,
    roughness: 0.50,
    metalness: 0.02,
    clearcoat: 0.15,
    clearcoatRoughness: 0.48,
    envMapIntensity: 0.65,
    map: sharedMuscleTextures.diffTex,
    bumpMap: sharedMuscleTextures.bumpTex,
    bumpScale: 0.005,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  tendon: new THREE.MeshPhysicalMaterial({
    color: 0xe6e0d4,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.80,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  cardiovascular_artery: new THREE.MeshPhysicalMaterial({
    color: 0xcc1e2e,
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.58,
    clearcoatRoughness: 0.18,
    envMapIntensity: 0.92,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  cardiovascular_vein: new THREE.MeshPhysicalMaterial({
    color: 0x2658a8,
    roughness: 0.30,
    metalness: 0.04,
    clearcoat: 0.52,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.88,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  nervous: new THREE.MeshPhysicalMaterial({
    color: 0xe9c456,
    roughness: 0.40,
    metalness: 0.02,
    clearcoat: 0.24,
    clearcoatRoughness: 0.32,
    envMapIntensity: 0.78,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral: new THREE.MeshPhysicalMaterial({
    color: 0xbe726b,
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.28,
    clearcoatRoughness: 0.34,
    envMapIntensity: 0.75,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_heart: new THREE.MeshPhysicalMaterial({
    color: 0xa62630,
    roughness: 0.34,
    metalness: 0.03,
    clearcoat: 0.44,
    clearcoatRoughness: 0.24,
    envMapIntensity: 0.85,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_lung: new THREE.MeshPhysicalMaterial({
    color: 0xc2929a,
    roughness: 0.48,
    metalness: 0.01,
    clearcoat: 0.20,
    clearcoatRoughness: 0.40,
    envMapIntensity: 0.72,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_liver: new THREE.MeshPhysicalMaterial({
    color: 0x73302b,
    roughness: 0.32,
    metalness: 0.03,
    clearcoat: 0.50,
    clearcoatRoughness: 0.22,
    envMapIntensity: 0.88,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_kidney: new THREE.MeshPhysicalMaterial({
    color: 0x8e3e36,
    roughness: 0.36,
    metalness: 0.02,
    clearcoat: 0.40,
    clearcoatRoughness: 0.28,
    envMapIntensity: 0.80,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_gi: new THREE.MeshPhysicalMaterial({
    color: 0xcf8e7c,
    roughness: 0.38,
    metalness: 0.01,
    clearcoat: 0.32,
    clearcoatRoughness: 0.30,
    envMapIntensity: 0.76,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  visceral_brain: new THREE.MeshPhysicalMaterial({
    color: 0xdcb8ad,
    roughness: 0.42,
    metalness: 0.01,
    clearcoat: 0.24,
    clearcoatRoughness: 0.34,
    envMapIntensity: 0.76,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  lymphatic: new THREE.MeshPhysicalMaterial({
    color: 0x22b585,
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.28,
    envMapIntensity: 0.72,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  fascia: new THREE.MeshPhysicalMaterial({
    color: 0xd5dfe8,
    roughness: 0.48,
    metalness: 0.02,
    clearcoat: 0.18,
    envMapIntensity: 0.65,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  }),
  insertion_origin: new THREE.MeshStandardMaterial({
    color: 0xff3b30,
    roughness: 0.35,
    metalness: 0.05,
    emissive: 0x880000,
    emissiveIntensity: 0.55,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  }),
  insertion_ending: new THREE.MeshStandardMaterial({
    color: 0x0a84ff,
    roughness: 0.35,
    metalness: 0.05,
    emissive: 0x0044aa,
    emissiveIntensity: 0.55,
    transparent: false,
    opacity: 1.0,
    depthWrite: true
  })
};

// Inietta la capacità di evidenziazione areale sul materiale osseo condiviso
injectSurfaceZoneShader(sharedMaterials.skeletal);

function showToast(text, duration = 2500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// --- DATA & MODEL LOADING ---
const gltfLoader = new GLTFLoader();
gltfLoader.setMeshoptDecoder(MeshoptDecoder);

async function init() {
  initUI();

  updateLoadingProgress(5, getAppLang() === 'en' ? "Loading anatomical TA2 database..." : "Caricamento database anatomico TA2...");
  
  if (window.STRUCTURES_DATA) {
    state.structures = window.STRUCTURES_DATA;
  }
  if (window.ORIGINS_INSERTIONS_DATA) {
    state.originsInsertions = window.ORIGINS_INSERTIONS_DATA;
  }

  if (Object.keys(state.structures).length === 0) {
    try {
      const [structRes, oiRes] = await Promise.all([
        fetch('data/structures.json'),
        fetch('data/origins_insertions.json')
      ]);
      state.structures = await structRes.json();
      state.originsInsertions = await oiRes.json();
    } catch (err) {
      console.warn("Avviso fallback fetch database:", err);
    }
  }

  for (const name in state.structures) {
    const item = state.structures[name];
    registerStructureAlias(name, name);
    if (item.name_it) registerStructureAlias(item.name_it, name);
    if (item.name_la) registerStructureAlias(item.name_la, name);
    if (item.name_en) registerStructureAlias(item.name_en, name);
    
    const clean = name.replace(/\.[a-z]$/i, '').replace(/_/g, ' ').toLowerCase();
    registerStructureAlias(clean, name);
  }

  console.log(`Database caricato: ${Object.keys(state.structures).length} strutture.`);
  populateCatalog();

  // Inizializza il controller Studio Cranio (con Fori & Nervi Cranici I-XII)
  skullStudio = new SkullStudioController({
    scene,
    camera,
    controls,
    state,
    animateCameraTo,
    syncSceneVisibility,
    wakeRenderLoop,
    showToast,
    openFullAnastasi: (struct) => selectStructure(struct),
    deselectObject,
    ensureSystemLoaded
  });
  skullStudio.initUI();

  // Inizializza i Moduli Specialistici: Odontoiatria FDI/ATM & Articolazioni Chiave
  specialStudios = new SpecialStudiosController({
    scene,
    camera,
    controls,
    state,
    animateCameraTo,
    syncSceneVisibility,
    wakeRenderLoop,
    showToast,
    deselectObject,
    ensureSystemLoaded,
    exitSkullStudio: () => skullStudio?.exit()
  });
  specialStudios.initUI();

  // Inizializza KORP3D Game Studio (Active Recall 3D ispirato ad AnatoMax)
  gameStudio = new GameStudioController({
    scene,
    camera,
    controls,
    state,
    animateCameraTo,
    syncSceneVisibility,
    wakeRenderLoop,
    showToast,
    deselectObject,
    ensureSystemLoaded,
    exitOtherStudios: () => {
      if (skullStudio?.active) skullStudio.exit();
      if (specialStudios?.active) specialStudios.exit();
    },
    inspectMeshInAtlas: (mesh) => {
      if (!mesh) return;
      selectObject(mesh);
      focusSelected();
    }
  });
  gameStudio.initUI();

  // Assicura che cliccando Corpo, Cranio, Odonto o Apparati si esca correttamente dal Game
  document.getElementById('mode-btn-body')?.addEventListener('click', () => {
    if (gameStudio?.active) gameStudio.exit();
    specialStudios?.exit();
  });
  document.getElementById('mode-btn-skull')?.addEventListener('click', () => {
    if (gameStudio?.active) gameStudio.exit();
    if (specialStudios?.active) specialStudios.exit();
  });
  document.getElementById('mode-btn-dental')?.addEventListener('click', () => {
    if (gameStudio?.active) gameStudio.exit();
  });
  document.getElementById('mode-btn-joints')?.addEventListener('click', () => {
    if (gameStudio?.active) gameStudio.exit();
  });

  // CARICAMENTO PROGRESSIVO VELOCE PER WEB / GITHUB PAGES:
  // Fase 1 (Bloccante, ~17 MB): Scheletro + Articolazioni → app subito utilizzabile!
  const immediateSystems = ['skeletal', 'joints'];
  const backgroundSystems = ['muscular', 'visceral', 'cardiovascular', 'nervous'];

  // Segna i sistemi in background come in caricamento sul dock
  backgroundSystems.forEach(k => {
    const btn = document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${k}"]`);
    if (btn) {
      btn.classList.add('loading-sys');
      const badge = btn.querySelector('.dock-state-badge');
      if (badge) badge.textContent = '...';
    }
  });

  for (let i = 0; i < immediateSystems.length; i++) {
    const key = immediateSystems[i];
    const sys = state.systems[key];
    const baseProgress = 12 + Math.round((i / immediateSystems.length) * 80);
    updateLoadingProgress(baseProgress, `Caricamento ${sys.label}...`);
    try {
      loadingSystems.add(key);
      await loadSystemModel(key, sys.file, (loadedBytes, totalBytes) => {
        if (totalBytes > 0) {
          const frac = loadedBytes / totalBytes;
          const stepW = 80 / immediateSystems.length;
          const pct = 12 + Math.round(i * stepW + frac * stepW);
          updateLoadingProgress(Math.min(pct, 96), `Caricamento ${sys.label} (${Math.round(frac * 100)}%)...`);
        }
      });
      loadedSystems.add(key);
    } catch (err) {
      console.warn(`Avviso caricamento sistema ${sys.label}:`, err);
    } finally {
      loadingSystems.delete(key);
    }
  }

  // Snap reperi ossei e indicizzazione immediata Studio Cranio
  snapLandmarksToBoneSurfaces();
  skullStudio.indexSkullMeshes();
  updateActiveRaycastMeshes();

  // Inizializza controlli UI (initBentoDock già chiamato in initUI: nessuna duplicazione!)
  initAccordion();
  initClippingTool();
  updateBreadcrumb(null);

  updateLoadingProgress(100, "KORP3D v8.2 Pronto!");

  // Supporto Deep-Link URL completi da Homepage KORP3D e shortcut PWA:
  // ?mode=body|skull|dental|organs & ?organ=heart|respiratory|digestive|urinary|genital & ?tab=foramina|sutures|points|bones & ?region=... & ?search=...
  const urlParams = new URLSearchParams(window.location.search);
  const urlMode = urlParams.get('mode');
  const urlOrgan = urlParams.get('organ') || urlParams.get('joint');
  const urlTab = urlParams.get('tab');
  const urlRegion = urlParams.get('region');
  const urlSearch = urlParams.get('search');
  const hasExplicitDeepLink = Boolean(urlMode || urlOrgan || urlRegion || urlSearch);

  setTimeout(() => {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => {
        overlay.style.display = 'none';
        if (!hasExplicitDeepLink) {
          maybeShowFirstRunTutorial();
        }
      }, 400);
    }
  }, 220);

  syncSceneVisibility();
  resetCamera('anterior');

  if (urlMode === 'skull') {
    skullStudio?.enter();
    if (urlTab && ['bones', 'sutures', 'foramina', 'points'].includes(urlTab)) {
      skullStudio?.setTab(urlTab);
    }
  } else if (urlMode === 'dental') {
    specialStudios?.enterDental();
  } else if (urlMode === 'organs' || urlMode === 'joints') {
    specialStudios?.enterOrgans(urlOrgan || 'heart');
  } else if (urlMode === 'game') {
    gameStudio?.enter({
      unit: urlParams.get('unit'),
      mode: urlParams.get('gmode'),
      level: urlParams.get('level'),
      daily: urlParams.get('daily') === '1',
      autostart: urlParams.get('play') === '1'
    });
  } else if (urlRegion) {
    focusRegion(urlRegion);
  } else if (urlSearch) {
    setTimeout(() => {
      findAndFocusStructure(urlSearch);
    }, 180);
  }

  // Esci dall'isolamento distretto tramite il banner superiore o il tasto "Corpo"
  document.getElementById('btn-exit-region-isolation')?.addEventListener('click', () => {
    clearRegionIsolation(true);
  });
  document.getElementById('mode-btn-body')?.addEventListener('click', () => {
    if (state.isolatedRegion) clearRegionIsolation(true);
  });

  // Inizializza motore multilingua rigoroso IT ↔ EN sincronizzato con Homepage
  initAppI18n();
  state.currentLanguage = getAppLang();
  onAppLangChange((lang) => {
    state.currentLanguage = lang;
    syncRegionIsolationBanner();
    if (appState.selectedStructure && !(skullStudio && skullStudio.active) && !(specialStudios && specialStudios.active)) {
      openInspectionPanelForStructure(appState.selectedStructure);
    }
    if (skullStudio && skullStudio.active) {
      skullStudio.renderPanelLists();
      skullStudio.renderDetailCard();
    }
    if (specialStudios && specialStudios.active) {
      if (specialStudios.mode === 'dental') specialStudios.renderDentalPanel();
      else if (specialStudios.mode === 'joints') specialStudios.renderJointsPanel();
    }
    if (gameStudio && gameStudio.active) {
      if (gameStudio.phase === 'lobby') gameStudio.renderLobby();
      else if (gameStudio.phase === 'playing') gameStudio._renderPromptCard();
    }
  });

  // Registra Service Worker PWA per installazione e modalità offline
  initPWAOfflineSupport();

  // Fase 2 (Lazy loading progressivo non bloccante):
  // Se l'utente entra direttamente in uno Studio dedicato (Cranio/Odonto/Organi), evita di scaricare 127MB di apparati non richiesti all'avvio!
  const shouldAutoPreloadAll = !urlMode || urlMode === 'body';
  if (shouldAutoPreloadAll) {
    loadBackgroundSystems(backgroundSystems).then(() => {
      if (urlSearch && !appState.selectedStructure) {
        findAndFocusStructure(urlSearch);
      }
    });
  } else {
    // Rimuovi lo stato "..." dai pulsanti dock non precaricati (verranno caricati al clic via ensureSystemLoaded)
    backgroundSystems.forEach(k => {
      const btn = document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${k}"]`);
      if (btn && !loadingSystems.has(k)) {
        btn.classList.remove('loading-sys');
        const badge = btn.querySelector('.dock-state-badge');
        if (badge) badge.textContent = loadedSystems.has(k) ? 'ON' : 'ON';
      }
    });
  }
}

const loadingPromises = new Map();

async function ensureSystemLoaded(key) {
  if (loadedSystems.has(key)) return;
  if (loadingPromises.has(key)) {
    return loadingPromises.get(key);
  }
  const sys = state.systems[key];
  if (!sys || !sys.file) return;
  loadingSystems.add(key);
  const btn = document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${key}"]`);
  if (btn) {
    btn.classList.add('loading-sys');
    const badge = btn.querySelector('.dock-state-badge');
    if (badge) badge.textContent = '...';
  }
  const p = (async () => {
    try {
      await loadSystemModel(key, sys.file);
      loadedSystems.add(key);
      initOrganRegistry();
      syncSceneVisibility();
      updateDrawerHierarchy();
    } catch (err) {
      console.warn(`Errore caricamento differito ${key}:`, err);
    } finally {
      loadingSystems.delete(key);
      loadingPromises.delete(key);
      if (btn) {
        btn.classList.remove('loading-sys');
        const badge = btn.querySelector('.dock-state-badge');
        if (badge) {
          const st = appState.systemStates[key] || '100%';
          badge.textContent = st === '100%' ? 'ON' : st;
        }
      }
    }
  })();
  loadingPromises.set(key, p);
  return p;
}

async function loadBackgroundSystems(keys) {
  const waitIdle = () => new Promise(res => {
    const check = () => {
      if (isDragging) {
        setTimeout(check, 220);
      } else if ('requestIdleCallback' in window) {
        requestIdleCallback(() => res(), { timeout: 600 });
      } else {
        setTimeout(res, 280);
      }
    };
    setTimeout(check, 320);
  });
  for (const key of keys) {
    await waitIdle();
    await ensureSystemLoaded(key);
  }
  console.log('[KORP3D] Tutti i sistemi anatomici principali pronti.');
}

function registerStructureAlias(alias, canonicalName) {
  if (!alias) return;
  const key = alias.trim().toLowerCase();
  if (key.length > 0 && !state.structureLookup.has(key)) {
    state.structureLookup.set(key, canonicalName);
  }
}

function updateActiveRaycastMeshes() {
  const list = [];
  for (const key in state.systems) {
    if (state.systems[key].virtual || !state.systems[key].visible) continue;
    if (key === 'insertions' && !state.originInsertionViewActive) continue;
    const grp = systemGroups[key];
    if (!grp || !grp.visible) continue;

    grp.traverse(child => {
      if (child.isMesh && child.visible && (!child.material || !child.material.transparent || child.material.opacity > 0.05)) {
        if (!child.name || (!child.name.includes('Pointer') && !child.name.includes('Leader') && !child.name.includes('Helper'))) {
          list.push(child);
        }
      }
    });
  }
  state.activeRaycastMeshes = list;
}

function updateLoadingProgress(pct, statusText) {
  const bar = document.getElementById('progress-bar-fill');
  const ring = document.getElementById('loading-ring-progress');
  const status = document.getElementById('loading-status');
  const pctEl = document.getElementById('loading-pct');
  const liveDot = document.getElementById('loading-live-dot');
  const c1 = document.getElementById('load-chip-1');
  const c2 = document.getElementById('load-chip-2');
  const c3 = document.getElementById('load-chip-3');

  const p = Math.max(0, Math.min(100, Math.round(pct)));
  if (bar) {
    bar.style.transform = `scaleX(${p / 100})`;
    bar.parentElement?.setAttribute('aria-valuenow', String(p));
  }
  if (ring) {
    const circumference = 2 * Math.PI * 50; // r = 50 -> 314.159
    ring.style.strokeDashoffset = String(circumference * (1 - p / 100));
  }
  if (pctEl) pctEl.textContent = `${p}%`;
  if (liveDot) liveDot.classList.toggle('ready', p >= 100);

  // Live 3-step chip progression
  if (c1 && c2 && c3) {
    c1.classList.toggle('done', p >= 12);
    c1.classList.toggle('active', p < 12);
    c2.classList.toggle('done', p >= 92);
    c2.classList.toggle('active', p >= 12 && p < 92);
    c3.classList.toggle('done', p >= 100);
    c3.classList.toggle('active', p >= 92 && p < 100);
  }

  if (status) {
    const isEn = getAppLang() === 'en';
    if (isEn) {
      let enTxt = statusText
        .replace('Caricamento database anatomico TA2...', 'Loading anatomical TA2 database...')
        .replace('Caricamento database anatomico...', 'Loading anatomical TA2 database...')
        .replace('Caricamento Scheletrico', 'Loading Skeleton')
        .replace('Caricamento Scheletro', 'Loading Skeleton')
        .replace('Caricamento Articolazioni', 'Loading Joints')
        .replace(/KORP3D v[\d.]+ Pronto!/, 'KORP3D v8.2 Ready!');
      status.textContent = enTxt;
    } else {
      status.textContent = statusText;
    }
  }
}

function loadSystemModel(systemKey, filePath, onProgressCallback) {
  return new Promise((resolve) => {
    gltfLoader.load(
      filePath,
      (gltf) => {
        const group = systemGroups[systemKey];
        
        gltf.scene.traverse((node) => {
          if (node.isMesh) {
            node.userData.system = systemKey;
            
            // Disattiva completamente il pass delle ombre sulle mesh per 60 FPS stabili
            node.castShadow = false;
            node.receiveShadow = false;

            // Indicizzazione spaziale BVH reale e blocco matrici statiche (zero overhead per frame)
            if (node.geometry && !node.geometry.boundsTree) {
              node.geometry.computeBoundsTree();
            }
            node.matrixAutoUpdate = false;
            node.updateMatrix();

            let canonicalName = node.name || '';
            const findNearestNamedAncestor = (startNode) => {
              let anc = startNode;
              while (anc && anc !== gltf.scene) {
                const nm = (anc.userData && anc.userData.name) || anc.name || '';
                if (nm && !/^(mesh|primitive|object)([_\s-]?\d+)?$/i.test(nm)) {
                  return nm;
                }
                anc = anc.parent;
              }
              return '';
            };

            const parent = node.parent && node.parent !== gltf.scene ? node.parent : null;
            // Un Group creato da gltf-transform quantize per un nodo che aveva sia mesh propria sia figli anatomici
            // contiene sempre almeno un figlio senza nome (la mesh quantizzata del genitore).
            // Un Group multi-primitiva di Three.js NON ha figli senza nome: tutte le primitive appartengono al genitore.
            const parentIsQuantWrapperOwner = Boolean(
              parent && !parent.isMesh && parent.children.some((c) => !(c.userData?.name || c.name))
            );
            const nodeIsUnnamedOrPrimitive =
              !canonicalName ||
              /^(mesh|primitive|object)([_\s-]?\d+)?$/i.test(canonicalName) ||
              /_\d+$/.test(canonicalName) ||
              /_primitive\d+$/i.test(canonicalName);

            if (nodeIsUnnamedOrPrimitive) {
              const ancName = findNearestNamedAncestor(parent);
              if (ancName) canonicalName = ancName;
            } else if (parent && !parent.isMesh && !parentIsQuantWrapperOwner) {
              const ancName = findNearestNamedAncestor(parent);
              if (ancName) canonicalName = ancName;
            } else if (node.userData && node.userData.name) {
              canonicalName = node.userData.name;
            }

            if (canonicalName && (!node.name || nodeIsUnnamedOrPrimitive || (parent && !parent.isMesh && !parentIsQuantWrapperOwner))) {
              node.name = canonicalName;
            }

            const cleanSpaced = canonicalName.replace(/_/g, ' ');
            const nodeSpaced = node.name.replace(/_/g, ' ');
            const meta = state.structures[canonicalName] ||
                         state.structures[node.name] ||
                         state.structures[cleanSpaced] ||
                         state.structures[nodeSpaced] || {
              name: cleanSpaced,
              name_it: cleanSpaced,
              name_la: cleanSpaced,
              system: systemKey,
              region: systemKey === 'cardiovascular' ? 'Apparato Circolatorio' : (systemKey === 'lymphatic' ? 'Sistema Linfatico' : 'Corpo')
            };

            node.userData.canonicalName = canonicalName;
            node.userData.meta = meta;

            // Classify muscle depth layer for dissection
            if (systemKey === 'muscular') {
              node.userData.muscleLayer = getMuscleLayer(canonicalName, meta.name_it);
            }

            // Classificazione rigorosa deterministica
            const cls = classifyMesh(node, canonicalName, meta, systemKey);
            node.userData.isOriginInsertion = cls.isOriginInsertion;
            node.userData.isFascia = cls.isFascia;
            node.userData.isLymphatic = cls.isLymphatic;
            node.userData.system = cls.system;

            if (cls.isFascia) {
              state.fasciaMeshes.push(node);
            }
            if (cls.isOriginInsertion) {
              state.originInsertionMeshes.push(node);
            }
            if (cls.isLymphatic) {
              state.lymphaticMeshes.push(node);
            }

            // Inizialmente nascosta: sarà syncSceneVisibility() a determinare la visibilità esatta
            node.visible = false;

            // Condivisione dei materiali per abbattere i draw calls del 95%
            if (node.material) {
              const matName = (node.material.name || '').toLowerCase();
              let baseSharedMat = sharedMaterials[cls.system] || sharedMaterials.visceral;

              if (cls.isFascia) {
                baseSharedMat = sharedMaterials.fascia;
              } else if (cls.isOriginInsertion) {
                const nameLower = canonicalName.toLowerCase();
                if (nameLower.includes('.or') || nameLower.includes('.ol') || nameLower.includes('origin') || nameLower.includes('origine')) {
                  baseSharedMat = sharedMaterials.insertion_origin;
                } else {
                  baseSharedMat = sharedMaterials.insertion_ending;
                }
              } else if (cls.isLymphatic) {
                baseSharedMat = sharedMaterials.lymphatic;
              } else if (cls.system === 'skeletal') {
                const cLow = canonicalName.toLowerCase();
                const isTrueCartilage = matName.includes('cartilage') ||
                  /(cartilage|cartilagin|costal cartilage|meniscus|menisco|labrum|labbro|intervertebral disc|disco intervertebr|symphysis|sinfisi)/i.test(cLow);
                if (isTrueCartilage) {
                  baseSharedMat = sharedMaterials.cartilage;
                } else if (matName.includes('suture')) {
                  baseSharedMat = sharedMaterials.suture;
                } else if (matName.includes('teeth') || /(tooth|teeth|dente|incisor|canine|premolar|molar)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.teeth;
                } else if (systemKey === 'joints') {
                  baseSharedMat = sharedMaterials.joints;
                } else {
                  baseSharedMat = sharedMaterials.skeletal;
                }
              } else if (cls.system === 'muscular') {
                const cLow = canonicalName.toLowerCase();
                if (/(tendon|tendine|aponeurosis|aponeurosi|galea|linea alba|iliotibial|achilles|calcaneal tendon|bursa|retinacul)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.tendon;
                } else if (node.userData?.muscleLayer === 'deep') {
                  baseSharedMat = sharedMaterials.muscular_deep;
                } else {
                  baseSharedMat = sharedMaterials.muscular;
                }
              } else if (cls.system === 'cardiovascular') {
                const cLower = canonicalName.toLowerCase();
                if (/(vein|vena|venous|\.v\b|jugular|sinus|cava|saphenous|cephalic|basilic|azygos|portal|brachiocephalic|plexus)/i.test(cLower)) {
                  baseSharedMat = sharedMaterials.cardiovascular_vein;
                } else {
                  baseSharedMat = sharedMaterials.cardiovascular_artery;
                }
              } else if (cls.system === 'nervous') {
                const cLow = canonicalName.toLowerCase();
                if (/(brain|cerebr|cerebell|cortex|gyrus|sulcus|pons|medulla|thalamus|hippocampus|corpus callosum|ventricle)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_brain;
                } else {
                  baseSharedMat = sharedMaterials.nervous;
                }
              } else if (cls.system === 'visceral') {
                const cLow = canonicalName.toLowerCase();
                if (/(heart|cuore|myocard|atrium|ventricle|pericard|valve|aort)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_heart;
                } else if (/(lung|polmon|lobe of.*lung|pleura)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_lung;
                } else if (/(liver|fegato|hepatic|spleen|milza|gallbladder)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_liver;
                } else if (/(kidney|rene|renal|suprarenal|adrenal)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_kidney;
                } else if (/(trachea|bronch|larynx|cartilage)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.cartilage;
                } else if (/(stomach|intestin|colon|duodenum|jejunum|ileum|cecum|rectum|esophag|pancreas)/i.test(cLow)) {
                  baseSharedMat = sharedMaterials.visceral_gi;
                } else {
                  baseSharedMat = sharedMaterials.visceral;
                }
              }

              node.material = baseSharedMat;
              state.meshSharedBaseMaterial.set(node, baseSharedMat);

              state.meshOriginalMaterials.set(node, {
                material: baseSharedMat,
                color: baseSharedMat.color ? baseSharedMat.color.clone() : new THREE.Color(0xffffff),
                opacity: baseSharedMat.opacity !== undefined ? baseSharedMat.opacity : 1.0,
                transparent: baseSharedMat.transparent || false
              });
            }

            if (!state.structuresRegistry.has(canonicalName)) {
              state.structuresRegistry.set(canonicalName, {
                id: canonicalName,
                meta: meta,
                system: cls.isFascia ? 'fascia' : (cls.isOriginInsertion ? 'insertions' : (cls.isLymphatic ? 'lymphatic' : cls.system)),
                meshes: []
              });
            }
            const structObj = state.structuresRegistry.get(canonicalName);
            structObj.meshes.push(node);
            state.meshToStructure.set(node, structObj);

            registerStructureAlias(canonicalName, canonicalName);
            registerStructureAlias(node.name, canonicalName);
            registerStructureAlias(canonicalName.replace(/_/g, ' '), canonicalName);
            registerStructureAlias(node.name.replace(/_/g, ' '), canonicalName);
            if (meta.name_it) registerStructureAlias(meta.name_it, canonicalName);
            if (meta.name_la) registerStructureAlias(meta.name_la, canonicalName);
            if (meta.name_en) registerStructureAlias(meta.name_en, canonicalName);
          }
        });

        group.add(gltf.scene);
        resolve();
      },
      (xhr) => {
        if (onProgressCallback && xhr.total > 0) {
          onProgressCallback(xhr.loaded, xhr.total);
        }
      },
      (err) => {
        console.warn(`Errore caricamento ${filePath}:`, err);
        resolve();
      }
    );
  });
}

// --- FASCIA VISIBILITY CONTROLLER ---
function setFasciaVisibility(visible) {
  state.systems.fascia.visible = visible;
  state.fasciaMeshes.forEach(m => {
    m.visible = visible;
  });

  const tBtn = document.getElementById('toggle-fascia');
  if (tBtn) {
    tBtn.innerHTML = visible
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M1 1l22 22"/></svg>';
    tBtn.style.opacity = visible ? '1' : '0.45';
  }

  const topBtn = document.getElementById('btn-toggle-fascia');
  if (topBtn) {
    topBtn.classList.toggle('active', visible);
  }

  showToast(visible ? 'Fasce corporee visibili' : 'Fasce corporee nascoste');
}

function setFasciaOpacity(opacity) {
  state.systems.fascia.opacity = opacity;
  state.fasciaMeshes.forEach(m => {
    if (m.material) {
      m.material.transparent = opacity < 0.99;
      m.material.opacity = opacity;
    }
  });
}

// --- LAYERED DISSECTION CONTROLLER (SFOGLIA A STRATI) ---
function applyLayerDissection(level) {
  appState.currentLayer = Math.max(1, Math.min(6, level));
  state.currentLayer = appState.currentLayer;
  const def = LAYER_DEFINITIONS[appState.currentLayer];

  // Update Stepper in bottom toolbar
  const stepNum = document.getElementById('layer-step-num');
  const stepName = document.getElementById('layer-step-name');
  if (stepNum) stepNum.textContent = `Strato ${appState.currentLayer}/6`;
  if (stepName) stepName.textContent = def.name;

  // Update sidebar cards
  document.querySelectorAll('.layer-card').forEach(card => {
    const cardLvl = parseInt(card.getAttribute('data-level'), 10);
    card.classList.toggle('active', cardLvl === appState.currentLayer);
  });

  if (appState.currentLayer < 6) {
    appState.showFascia = false;
    state.toggles.fascia = false;
    const qF = document.getElementById('btn-quick-toggle-fascia');
    if (qF) {
      qF.classList.remove('active');
      const s = qF.querySelector('.toggle-state');
      if (s) s.textContent = 'OFF';
    }
    const dF = document.getElementById('btn-drawer-toggle-fascia');
    if (dF) {
      dF.classList.remove('active');
      const s = dF.querySelector('.toggle-status');
      if (s) s.textContent = 'Nascoste (OFF)';
    }
  }

  syncSceneVisibility();

  showToast(`Dissezione: ${def.desc} (${appState.currentLayer}/6)`);
}

// --- FEATURE 4: ORIGIN & INSERTION - ISOLAZIONE MUSCOLARE SU APPARATO LOCOMOTORE ---
function isolateMuscleOnLocomotor(struct) {
  if (!struct) return;
  appState.isMuscleOIMode = true;
  appState.targetMuscleStruct = struct;
  appState.targetMuscleMeshes = new Set(struct.meshes);
  state.originInsertionViewActive = true;

  const meta = struct.meta || {};
  const baseName = struct.id.replace(/\.[a-z]$/i, '');

  let oiData = state.originsInsertions[struct.id] || state.originsInsertions[baseName];
  if (!oiData) {
    for (const k in state.originsInsertions) {
      if (struct.id.toLowerCase().startsWith(k.toLowerCase()) || k.toLowerCase().startsWith(baseName.toLowerCase())) {
        oiData = state.originsInsertions[k];
        break;
      }
    }
  }

  appState.currentOriginObjNames = new Set(oiData ? oiData.origins.map(o => o.object) : []);
  appState.currentInsertionObjNames = new Set(oiData ? oiData.insertions.map(i => i.object) : []);

  // Mostra il pulsante di ripristino/uscita
  const exitBtn = document.getElementById('btn-exit-muscle-insertions');
  if (exitBtn) exitBtn.style.display = 'block';

  // Sincronizza lo stato visivo con le regole dedicate di isMuscleOIMode
  syncSceneVisibility();
  wakeRenderLoop(35);

  // Crea i pin e le etichette 3D per Origini (Rosso) e Inserzioni (Blu)
  createMuscleOICallouts(struct, oiData);

  // Metti a fuoco la fotocamera sul muscolo isolato
  focusSelected();

  showToast(`Isolato sull'apparato locomotore: ${meta.name_it || struct.id}. Origini (Rosso) e Inserzioni (Blu) attive!`, 4000);
}

function exitMuscleOIMode() {
  appState.isMuscleOIMode = false;
  appState.targetMuscleStruct = null;
  appState.targetMuscleMeshes = null;
  appState.currentOriginObjNames = null;
  appState.currentInsertionObjNames = null;
  state.originInsertionViewActive = false;

  const exitBtn = document.getElementById('btn-exit-muscle-insertions');
  if (exitBtn) exitBtn.style.display = 'none';

  clearIsolatedLeaderLines();
  syncSceneVisibility();
  wakeRenderLoop(25);
  showToast("Ripristinata visualizzazione muscolare completa");
}

function createMuscleOICallouts(struct, oiData) {
  clearIsolatedLeaderLines();
  if (!oiData) return;

  const originMeshes = [];
  const insertionMeshes = [];

  const originNames = appState.currentOriginObjNames || new Set();
  const insertionNames = appState.currentInsertionObjNames || new Set();

  scene.traverse(node => {
    if (node.isMesh) {
      if (originNames.has(node.name)) originMeshes.push(node);
      if (insertionNames.has(node.name)) insertionMeshes.push(node);
    }
  });

  const container = document.getElementById('leader-callouts-container');
  const svgOverlay = document.getElementById('landmarks-svg-overlay');

  function addAttachmentCallout(mesh, labelText, isOrigin) {
    mesh.updateWorldMatrix(true, false);
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const box = mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
    const P0 = new THREE.Vector3();
    box.getCenter(P0);

    const P1 = P0.clone().add(new THREE.Vector3(isOrigin ? -0.18 : 0.18, 0.08, 0.05));

    let svgPath = null;
    let svgPin = null;
    if (svgOverlay) {
      svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      svgPath.setAttribute('class', 'landmark-svg-path active');
      svgPath.setAttribute('stroke', isOrigin ? '#EF4444' : '#3B82F6');
      svgOverlay.appendChild(svgPath);

      svgPin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      svgPin.setAttribute('class', 'landmark-svg-pin active');
      svgPin.setAttribute('r', '4');
      svgPin.setAttribute('fill', isOrigin ? '#EF4444' : '#3B82F6');
      svgOverlay.appendChild(svgPin);
    }

    let pill = null;
    if (container) {
      pill = document.createElement('div');
      pill.className = `leader-callout-pill active ${isOrigin ? 'origin-pill' : 'insertion-pill'}`;
      pill.style.borderColor = isOrigin ? '#EF4444' : '#3B82F6';
      pill.innerHTML = `<span class="callout-dot" style="background:${isOrigin ? '#EF4444' : '#3B82F6'}"></span><span>${isOrigin ? 'Origine: ' : 'Inserzione: '}${labelText}</span>`;
      container.appendChild(pill);
    }

    activeLeaderCallouts.push({
      P0: P0,
      P1: P1,
      svgPath: svgPath,
      svgPin: svgPin,
      pill: pill,
      isRight: !isOrigin
    });
  }

  // Aggiungi callout mirati per le origini e inserzioni principali
  originMeshes.slice(0, 2).forEach(m => {
    const clean = m.name.replace(/\.o[a-z0-9]*/i, '').replace(/_/g, ' ');
    addAttachmentCallout(m, clean, true);
  });
  insertionMeshes.slice(0, 2).forEach(m => {
    const clean = m.name.replace(/\.e[a-z0-9]*/i, '').replace(/_/g, ' ');
    addAttachmentCallout(m, clean, false);
  });

  _forceLabelUpdate = true;
  updateLeaderCalloutPositions();
}

// --- INDICE GERARCHICO DEL SISTEMA ATTIVO NEL DRAWER (BUG 3) ---
function updateDrawerHierarchy() {
  const container = document.getElementById('drawer-system-hierarchy');
  if (!container) return;

  const sysKeys = ['skeletal', 'muscular', 'cardiovascular', 'visceral', 'nervous'];
  let activeSys = 'skeletal';
  for (const k of sysKeys) {
    if (state.systems[k]?.visible) {
      activeSys = k;
      break;
    }
  }

  const isEn = getAppLang() === 'en';
  const sysLabel = tApp(`sys_${activeSys}`) || state.systems[activeSys]?.label || activeSys;
  const items = [];

  for (const [id, s] of state.structuresRegistry.entries()) {
    if (s.system === activeSys && !id.endsWith('.l') && s.meshes && s.meshes.length > 0) {
      const dispName = getLocalizedStructName(s, s.id);
      items.push({ id, dispName, name_la: s.meta?.name_la || '', struct: s });
    }
  }

  if (items.length === 0) {
    container.innerHTML = `<div class="hierarchy-placeholder">${isEn ? `No structures in ${sysLabel}.` : `Nessuna struttura nel sistema ${sysLabel}.`}</div>`;
    return;
  }

  items.sort((a, b) => a.dispName.localeCompare(b.dispName));
  const slice = items.slice(0, 35);

  container.innerHTML = slice.map(it => `
    <div class="hierarchy-item" data-id="${it.id}">
      <span class="hierarchy-name">${it.dispName}</span>
      <svg class="hierarchy-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>
    </div>
  `).join('');

  container.querySelectorAll('.hierarchy-item').forEach(el => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-id');
      const s = state.structuresRegistry.get(id);
      if (s) {
        selectStructure(s);
        focusSelected();
        document.getElementById('sidebar-left')?.classList.remove('open');
      }
    });
  });
}

// --- USER INTERFACE & CONTROLS ---
function initUI() {
  const sidebar = document.getElementById('sidebar-left');
  const toggleBtn = document.getElementById('btn-toggle-sidebar');
  const closeSidebarBtn = document.getElementById('btn-close-sidebar');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('open');
      if (sidebar.classList.contains('open')) {
        updateDrawerHierarchy();
      }
    });
  }

  if (closeSidebarBtn && sidebar) {
    closeSidebarBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.remove('open');
    });
  }

  // Chiusura al click esterno fuori dal drawer
  document.addEventListener('pointerdown', (e) => {
    if (sidebar && sidebar.classList.contains('open')) {
      if (!sidebar.contains(e.target) && !toggleBtn?.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });

  // Tasti Rapidi Fasce, Origini/Inserzioni & Linfatico (Barra Rapida e Drawer)
  const quickFasciaBtn = document.getElementById('btn-quick-toggle-fascia');
  const drawerFasciaBtn = document.getElementById('btn-drawer-toggle-fascia');
  quickFasciaBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFasciaVisibility();
  });
  drawerFasciaBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFasciaVisibility();
  });

  const quickOiBtn = document.getElementById('btn-quick-toggle-oi');
  const drawerOiBtn = document.getElementById('btn-drawer-toggle-oi');
  quickOiBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleOriginsInsertionsVisibility();
  });
  drawerOiBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleOriginsInsertionsVisibility();
  });

  const quickLymphBtn = document.getElementById('btn-quick-toggle-lymphatic');
  const drawerLymphBtn = document.getElementById('btn-drawer-toggle-lymphatic');
  quickLymphBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLymphaticVisibility();
  });
  drawerLymphBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLymphaticVisibility();
  });

  // Navigazione per Regioni Topografiche nel Drawer (Bug 3)
  sidebar?.querySelectorAll('.drawer-region-card').forEach(card => {
    card.addEventListener('click', () => {
      sidebar.querySelectorAll('.drawer-region-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const region = card.getAttribute('data-region');
      focusRegion(region);
    });
  });

  // Tabs header (Sistemi, Strati, Regioni, Indice)
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-content').forEach(tc => tc.style.display = 'none');
      const target = document.getElementById(targetId);
      if (target) target.style.display = 'block';
    });
  });

  // Populate Systems list
  const systemsList = document.getElementById('systems-list');
  if (systemsList) {
    for (const key in state.systems) {
      const sys = state.systems[key];
      const row = document.createElement('div');
      row.className = 'system-row';
      row.innerHTML = `
        <div class="system-row-top">
          <div class="system-row-info">
            <div class="system-color-dot" style="background: ${sys.color}"></div>
            <span class="system-name">${sys.label}</span>
          </div>
          <div class="system-actions">
            <button class="toggle-icon-btn" id="toggle-${key}" title="Mostra/Nascondi" aria-label="Mostra o nascondi"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg></button>
          </div>
        </div>
        <div class="opacity-slider-row">
          <span class="slider-label">Opacità</span>
          <input type="range" class="opacity-slider" id="slider-${key}" min="0" max="100" value="${Math.round(sys.opacity * 100)}">
        </div>
      `;
      systemsList.appendChild(row);

      const tBtn = row.querySelector(`#toggle-${key}`);
      tBtn.addEventListener('click', () => {
        if (key === 'fascia') {
          setFasciaVisibility(!state.systems.fascia.visible);
        } else {
          sys.visible = !sys.visible;
          systemGroups[key].visible = sys.visible;
          tBtn.innerHTML = sys.visible
            ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
            : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M1 1l22 22"/></svg>';
          tBtn.style.opacity = sys.visible ? '1' : '0.45';
        }
      });

      const slider = row.querySelector(`#slider-${key}`);
      slider.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value) / 100.0;
        if (key === 'fascia') {
          setFasciaOpacity(val);
        } else {
          sys.opacity = val;
          setSystemOpacity(key, val);
        }
      });
    }
  }

  // Layer Dissection Cards (Sidebar)
  document.querySelectorAll('.layer-card').forEach(card => {
    card.addEventListener('click', () => {
      const lvl = parseInt(card.getAttribute('data-level'), 10);
      applyLayerDissection(lvl);
    });
  });

  // Layer Stepper Buttons (Bottom toolbar)
  document.getElementById('btn-layer-down')?.addEventListener('click', () => {
    applyLayerDissection(state.currentLayer - 1);
  });
  document.getElementById('btn-layer-up')?.addEventListener('click', () => {
    applyLayerDissection(state.currentLayer + 1);
  });

  // Quick Fascia toggle button in top bar
  const topFasciaBtn = document.getElementById('btn-toggle-fascia');
  if (topFasciaBtn) {
    topFasciaBtn.classList.add('active');
    topFasciaBtn.addEventListener('click', () => {
      setFasciaVisibility(!state.systems.fascia.visible);
    });
  }

  // Region cards
  document.querySelectorAll('.region-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.region-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const region = card.getAttribute('data-region');
      focusRegion(region);
    });
  });

  // Tasto Indietro (Undo / Azione Precedente)
  const undoBtn = document.getElementById('btn-undo');
  if (undoBtn) {
    undoBtn.addEventListener('click', () => {
      undoLastAction();
    });
  }

  // Inizializzazione Dock Sistemi Bento a 3 stati (Modulo 4)
  initBentoDock();

  // Controllo Cavità Interne Cuore / Organi (Modulo 2)
  document.getElementById('btn-toggle-cavity')?.addEventListener('click', () => {
    toggleCavityInternalState();
  });

  // Camera presets
  document.querySelectorAll('.cam-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      resetCamera(btn.getAttribute('data-cam'));
    });
  });

  // Origin/Insertion Mode quick toggle
  const oiBtn = document.getElementById('btn-origin-insertion-mode');
  if (oiBtn) {
    oiBtn.addEventListener('click', () => {
      toggleGlobalOriginInsertionMode();
    });
  }

  // Reset Scene
  const resetBtn = document.getElementById('btn-reset-scene');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      resetAllScene();
    });
  }

  // Inspection panel close
  const closePanelBtn = document.getElementById('btn-close-panel');
  if (closePanelBtn) {
    closePanelBtn.addEventListener('click', () => {
      deselectObject();
    });
  }

  // Inspection panel actions
  document.getElementById('btn-action-isolate')?.addEventListener('click', () => isolateSelected());
  document.getElementById('btn-action-hide')?.addEventListener('click', () => hideSelected());
  document.getElementById('btn-action-ghost')?.addEventListener('click', () => toggleGhostMode());
  document.getElementById('btn-action-focus')?.addEventListener('click', () => focusSelected());
  document.getElementById('btn-highlight-muscle-insertions')?.addEventListener('click', () => {
    if (state.selectedStructure) {
      isolateMuscleOnLocomotor(state.selectedStructure);
    }
  });
  document.getElementById('btn-exit-muscle-insertions')?.addEventListener('click', () => {
    exitMuscleOIMode();
  });

  // Organ Hierarchy actions (Intero Organo vs Singola Parte)
  document.getElementById('btn-isolate-whole-organ')?.addEventListener('click', () => {
    const organ = state.structureToOrgan.get(appState.selectedStructure) || 
                  (appState.selectedMesh && state.meshToOrgan.get(appState.selectedMesh));
    if (organ) {
      isolateWholeOrgan(organ);
    }
  });
  document.getElementById('btn-isolate-subpart')?.addEventListener('click', () => {
    if (appState.selectedStructure) {
      isolateSinglePart(appState.selectedStructure);
    }
  });

  // Inizializza pannello sovrapposizioni su organi/strutture isolate
  initIsolatedOverlays();
  initPerfHud();

  // Popover Filtri Extra (posizionato fixed esattamente sopra il bottone Filtri: zero clipping!)
  const extraTrigger = document.getElementById('btn-dock-extra');
  const extraPopover = document.getElementById('dock-extra-popover');
  extraTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = extraPopover?.classList.toggle('open');
    extraTrigger.classList.toggle('open', !!isOpen);
    if (isOpen && extraPopover) {
      const rect = extraTrigger.getBoundingClientRect();
      const popW = extraPopover.offsetWidth || 226;
      const leftPx = Math.max(12, Math.min(window.innerWidth - popW - 12, rect.right - popW));
      extraPopover.style.left = `${leftPx}px`;
      extraPopover.style.right = 'auto';
      extraPopover.style.bottom = `${Math.max(68, window.innerHeight - rect.top + 10)}px`;
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (extraPopover?.classList.contains('open') && !extraPopover.contains(e.target) && !extraTrigger?.contains(e.target)) {
      extraPopover.classList.remove('open');
      extraTrigger?.classList.remove('open');
    }
  });

  // Uscita da Studio Cranio dal bottone nell'header del pannello cranio
  document.getElementById('btn-exit-skull-panel')?.addEventListener('click', () => {
    skullStudio?.exit();
  });

  // Toggle Prestazioni & HUD FPS dal Drawer
  const btnEco = document.getElementById('btn-toggle-eco');
  const btnFpsHud = document.getElementById('btn-toggle-fps-hud');
  if (btnEco && _isEcoMode) btnEco.classList.add('active');
  btnEco?.addEventListener('click', () => {
    document.getElementById('perf-hud')?.click();
    btnEco.classList.toggle('active', _isEcoMode);
  });
  btnFpsHud?.addEventListener('click', () => {
    const hud = document.getElementById('perf-hud');
    if (!hud) return;
    const nextShow = hud.style.display === 'none';
    hud.style.display = nextShow ? 'block' : 'none';
    btnFpsHud.classList.toggle('active', nextShow);
    btnFpsHud.textContent = nextShow ? 'Nascondi FPS' : 'Mostra FPS';
  });

  // Modale Fonti, Licenze & Attribuzioni (CC BY-SA 4.0)
  const creditsModal = document.getElementById('credits-modal');
  document.getElementById('btn-open-credits')?.addEventListener('click', () => {
    document.getElementById('sidebar-left')?.classList.remove('open');
    if (creditsModal) creditsModal.style.display = 'flex';
  });
  document.getElementById('btn-close-credits')?.addEventListener('click', () => {
    if (creditsModal) creditsModal.style.display = 'none';
  });
  creditsModal?.addEventListener('click', (e) => {
    if (e.target === creditsModal) creditsModal.style.display = 'none';
  });

  // Tutorial Interattivo al Primo Avvio (riapribile dal menu)
  initOnboardingTutorial();

  // Banner & Modale Ko-fi attivi (calliandrea)
  initKofiSupportBanners();

  // Scorciatoie da tastiera (Esc, Cmd/Ctrl+K, Cmd/Ctrl+Z)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const kofiModal = document.getElementById('kofi-modal');
      if (kofiModal && kofiModal.style.display !== 'none') {
        return; // Richiede clic esplicito su X o "Continua gratis"
      }
      const onboardingModal = document.getElementById('onboarding-modal');
      if (onboardingModal && onboardingModal.style.display !== 'none') {
        closeOnboardingTutorial(true);
        return;
      }
      if (creditsModal && creditsModal.style.display !== 'none') {
        creditsModal.style.display = 'none';
        return;
      }
      if (skullStudio?.active) {
        skullStudio.clearSelection();
      } else {
        deselectObject();
      }
      document.getElementById('sidebar-left')?.classList.remove('open');
      extraPopover?.classList.remove('open');
      extraTrigger?.classList.remove('open');
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('global-search-input')?.focus();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z' && !e.target.closest('input')) {
      e.preventDefault();
      undoLastAction();
    }
  });

  // Bottom toolbar tools (con etichette italiane pulite)
  const toolBtns = [
    { id: 'tool-pointer', name: 'pointer', label: 'Seleziona' },
    { id: 'tool-scalpel', name: 'scalpel', label: 'Bisturi (tocca per nascondere)' },
    { id: 'tool-xray', name: 'xray', label: 'Trasparenza (tocca per sfumare)' }
  ];
  toolBtns.forEach(t => {
    const btn = document.getElementById(t.id);
    if (btn) {
      btn.addEventListener('click', () => {
        toolBtns.forEach(o => document.getElementById(o.id)?.classList.remove('active'));
        btn.classList.add('active');
        state.activeTool = t.name;
        showToast(`Strumento: ${t.label}`);
      });
    }
  });

  setupGlobalSearch();

  // Pointer & Touch interactions for 3D picking with improved Retina touch tolerance
  let touchStartX = 0;
  let touchStartY = 0;
  let isPointerMoved = false;
  let lastHoverTime = 0;

  // Hover feedback state
  let hoveredMesh = null;
  let hoveredOriginalEmissiveHex = 0x000000;
  let hoveredOriginalEmissiveIntensity = 0;
  const hoverTooltip = document.getElementById('hover-tooltip');

  function clearHover() {
    if (hoveredMesh) {
      if (hoveredMesh !== appState.selectedMesh && !state.selectedMeshClones.has(hoveredMesh)) {
        if (hoveredMesh.material && hoveredMesh.material.emissive) {
          hoveredMesh.material.emissive.setHex(hoveredOriginalEmissiveHex);
          hoveredMesh.material.emissiveIntensity = hoveredOriginalEmissiveIntensity;
          wakeRenderLoop(5);
        }
      }
      hoveredMesh = null;
    }
    if (hoverTooltip) {
      hoverTooltip.classList.remove('visible');
      hoverTooltip.style.display = 'none';
    }
    if (canvas) canvas.style.cursor = 'default';
  }

  let isPointerDown = false;

  canvas.addEventListener('pointerdown', (e) => {
    isPointerDown = true;
    touchStartX = e.clientX;
    touchStartY = e.clientY;
    isPointerMoved = false;
    isDragging = false;
    clearHover();
    wakeRenderLoop(30);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (isPointerDown) {
      const dist = Math.hypot(e.clientX - touchStartX, e.clientY - touchStartY);
      if (dist > 5) {
        isPointerMoved = true;
        isDragging = true;
        clearHover();
        wakeRenderLoop(15);
      }
      return;
    }

    if (isDragging || e.pointerType === 'touch') return;
    const now = performance.now();
    if (now - lastHoverTime < 85) return;
    lastHoverTime = now;

    // Raycast BVH ottimizzato per Hover Feedback (firstHitOnly = true per 60 FPS stabili)
    if (state.activeRaycastMeshes && state.activeRaycastMeshes.length > 0) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      raycaster.firstHitOnly = true;

      const hits = raycaster.intersectObjects(state.activeRaycastMeshes, false);

      if (hits.length > 0) {
        hits.sort((a, b) => a.distance - b.distance);
        let topHit = hits[0];
        if (topHit.object.material && topHit.object.material.transparent && topHit.object.material.opacity < 0.20) {
          const solidBehind = hits.find(h => h.object && (!h.object.material?.transparent || h.object.material.opacity >= 0.5) && (h.distance - topHit.distance < 0.08));
          if (solidBehind) topHit = solidBehind;
        }

        const topMesh = topHit.object;
        canvas.style.cursor = 'pointer';

        if (hoveredMesh !== topMesh) {
          clearHover();
          hoveredMesh = topMesh;
          // Non mutare mai il materiale condiviso (altrimenti illumina centinaia di muscoli insieme!)
          const isSharedMat = hoveredMesh.material === state.meshSharedBaseMaterial.get(hoveredMesh);
          if (!isSharedMat && hoveredMesh !== appState.selectedMesh && !state.selectedMeshClones.has(hoveredMesh)) {
            if (hoveredMesh.material && hoveredMesh.material.emissive) {
              hoveredOriginalEmissiveHex = hoveredMesh.material.emissive.getHex();
              hoveredOriginalEmissiveIntensity = hoveredMesh.material.emissiveIntensity;
              hoveredMesh.material.emissive.setHex(0x72B4D0);
              hoveredMesh.material.emissiveIntensity = 0.30;
              wakeRenderLoop(6);
            }
          }
        }

        // Mostra il badge fluttuante con il nome localizzato (IT o EN) della struttura (disattivato in Game Mode per non svelare le risposte!)
        if (hoverTooltip && !(gameStudio && gameStudio.active)) {
          const struct = state.meshToStructure.get(topMesh);
          const organ = state.meshToOrgan.get(topMesh);
          const labelName = struct
            ? getLocalizedStructName(struct, topMesh.name)
            : (organ ? (getAppLang() === 'en' ? (organ.name_en || organ.name_it) : organ.name_it) : topMesh.name.replace(/_/g, ' '));
          const sysKey = struct?.system || organ?.system || topMesh.userData?.system || 'skeletal';
          const sysColor = POP_COLORS[sysKey] || '#72B4D0';

          hoverTooltip.innerHTML = `<span class="tooltip-dot" style="background:${sysColor};"></span><span>${labelName}</span>`;
          hoverTooltip.style.display = 'flex';

          const tipX = Math.min(window.innerWidth - 180, Math.max(10, e.clientX + 14));
          const tipY = Math.min(window.innerHeight - 40, Math.max(10, e.clientY + 14));
          hoverTooltip.style.left = `${tipX}px`;
          hoverTooltip.style.top = `${tipY}px`;
          hoverTooltip.classList.add('visible');
        }
      } else {
        clearHover();
      }
    }
  });

  canvas.addEventListener('pointerleave', () => {
    isPointerDown = false;
    isDragging = false;
    clearHover();
  });

  canvas.addEventListener('pointerup', (e) => {
    const dist = Math.hypot(e.clientX - touchStartX, e.clientY - touchStartY);
    isPointerDown = false;
    isDragging = false;
    clearHover();
    wakeRenderLoop(35);
    if (dist < 5 && !isPointerMoved) {
      handleCanvasClick(e.clientX, e.clientY);
    }
  });

  canvas.addEventListener('wheel', () => {
    wakeRenderLoop(25);
  }, { passive: true });

  // Doppio click su canvas: isolamento rapido intero organo vs sotto-parte
  canvas.addEventListener('dblclick', (e) => {
    if (gameStudio && gameStudio.active) return;
    if (skullStudio && skullStudio.active) {
      if (skullStudio.selectedBoneId) {
        skullStudio.neighborsOnly = !skullStudio.neighborsOnly;
        skullStudio.syncSceneVisibility();
        skullStudio.applySkullMaterialsAndPositions();
        skullStudio.renderDetailCard();
        showToast(skullStudio.neighborsOnly ? 'Isolato osso con i suoi rapporti diretti' : 'Ripristinato tutto il cranio');
      }
      return;
    }
    const rect = canvas.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    raycaster.firstHitOnly = false;

    const candidateMeshes = (state.activeRaycastMeshes && state.activeRaycastMeshes.length > 0)
      ? state.activeRaycastMeshes.filter(m => m.visible && (!m.material?.transparent || m.material.opacity > 0.05))
      : [];
    const hits = raycaster.intersectObjects(candidateMeshes, false);

    if (hits.length > 0) {
      hits.sort((a, b) => a.distance - b.distance);
      const hitMesh = hits[0].object;
      const organ = state.meshToOrgan.get(hitMesh);
      const struct = state.meshToStructure.get(hitMesh);

      if (organ) {
        if (appState.isIsolated && appState.isolatedOrgan === organ) {
          if (struct) isolateSinglePart(struct);
        } else {
          isolateWholeOrgan(organ);
        }
      } else if (struct) {
        isolateSelected();
      }
    }
  });

  window.addEventListener('resize', onWindowResize);
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  _forceLabelUpdate = true;
  if (state.activeLandmarkCoord) updateLandmarkFloatingTag();
  wakeRenderLoop(20);
}

// --- 3D INTERACTION & SELECTION (HIGH-PRECISION RETINA TOUCH) ---
function handleCanvasClick(clientX, clientY) {
  wakeRenderLoop(35);
  const rect = canvas.getBoundingClientRect();
  mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  raycaster.firstHitOnly = false; // Tassativamente false per raccogliere e ordinare tutte le intersezioni per distanza

  // Usa l'array pre-filtrato di mesh attive escludendo oggetti invisibili o con opacità <= 0.05
  const candidateMeshes = (state.activeRaycastMeshes && state.activeRaycastMeshes.length > 0)
    ? state.activeRaycastMeshes.filter(m => m.visible && (!m.material?.transparent || m.material.opacity > 0.05))
    : [];

  let intersects = raycaster.intersectObjects(candidateMeshes, false);
  if (intersects.length > 0) {
    intersects.sort((a, b) => a.distance - b.distance);
  }

  // Campionamento di prossimità eseguito SOLO se il raggio diretto non ha toccato nulla
  if (intersects.length === 0 && candidateMeshes.length > 0) {
    const offsets = [
      [-5, 0], [5, 0], [0, -5], [0, 5],
      [-10, 0], [10, 0], [0, -10], [0, 10]
    ];
    for (const [ox, oy] of offsets) {
      const altMouse = new THREE.Vector2(
        ((clientX + ox - rect.left) / rect.width) * 2 - 1,
        -((clientY + oy - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(altMouse, camera);
      raycaster.firstHitOnly = false;
      const altHits = raycaster.intersectObjects(candidateMeshes, false);
      if (altHits.length > 0) {
        altHits.sort((a, b) => a.distance - b.distance);
        intersects = altHits;
        break;
      }
    }
  }

  if (intersects.length > 0) {
    // Seleziona rigorosamente l'oggetto visibile più vicino alla telecamera
    let chosenHit = intersects[0];
    const firstMesh = chosenHit.object;
    if (firstMesh.material && firstMesh.material.transparent && firstMesh.material.opacity < 0.20) {
      const solidBehind = intersects.find(h => {
        const m = h.object;
        return m && m !== firstMesh && (!m.material?.transparent || m.material?.opacity >= 0.5) && (h.distance - chosenHit.distance < 0.08);
      });
      if (solidBehind) {
        chosenHit = solidBehind;
      }
    }

    const hitMesh = chosenHit.object;

    // Se uno dei moduli specialistici (Game / Cranio / Odonto / Articolazioni) è attivo, delega il click
    if (gameStudio && gameStudio.active) {
      gameStudio.handleMeshClick(hitMesh);
      return;
    }
    if (skullStudio && skullStudio.active) {
      if (skullStudio.handleMeshClick(hitMesh)) {
        return;
      }
    }
    if (specialStudios && specialStudios.active) {
      if (specialStudios.handleMeshClick(hitMesh)) {
        return;
      }
    }

    const struct = state.meshToStructure.get(hitMesh);

    if (state.activeTool === 'scalpel') {
      if (struct) {
        struct.meshes.forEach(m => state.hiddenMeshes.add(m));
        showToast(`Nascosto: ${struct.meta?.name_it || struct.id}`);
      } else {
        state.hiddenMeshes.add(hitMesh);
      }
      syncSceneVisibility();
      return;
    } else if (state.activeTool === 'xray') {
      if (struct) {
        struct.meshes.forEach(m => toggleMeshGhost(m));
      } else {
        toggleMeshGhost(hitMesh);
      }
      return;
    }

    // Se la modalità origini/inserzioni è attiva e si clicca su un muscolo, isolalo direttamente
    if (state.originInsertionViewActive && struct && struct.system === 'muscular') {
      isolateMuscleOnLocomotor(struct);
      return;
    }

    if (struct) {
      selectStructure(struct);
    } else {
      selectObject(hitMesh);
    }
  } else {
    if (skullStudio && skullStudio.active) {
      skullStudio.clearSelection();
    } else {
      deselectObject();
    }
  }
}

function selectStructure(struct, customTitle = null, customDesc = null) {
  deselectObject(true);

  appState.selectedStructure = struct;
  appState.selectedMesh = struct.meshes && struct.meshes.length > 0 ? struct.meshes[0] : null;

  // Clona il materiale SOLO sulla singola mesh attualmente selezionata per applicarle l'emissivo caldo
  struct.meshes.forEach(mesh => {
    mesh.visible = true;
    const baseMat = state.meshSharedBaseMaterial.get(mesh) || mesh.material;
    const selMat = baseMat.clone();
    if ((struct.system || mesh.userData?.system) === 'skeletal') {
      injectSurfaceZoneShader(selMat);
    }
    selMat.emissive.setHex(0xFFB703);
    selMat.emissiveIntensity = 0.28;
    mesh.material = selMat;
    state.selectedMeshClones.set(mesh, selMat);
  });

  openInspectionPanelForStructure(struct, customTitle, customDesc);
  updateBreadcrumb(struct, customTitle);
  updateHollowOrganControls(struct);

  syncSceneVisibility();
}

function selectObject(mesh) {
  deselectObject(true);

  const struct = state.meshToStructure.get(mesh);
  if (struct) {
    selectStructure(struct);
    return;
  }

  const rawName = mesh.name;
  const cleanSpaced = rawName.replace(/_/g, ' ');
  const meta = mesh.userData.meta || state.structures[rawName] || state.structures[cleanSpaced] || {
    name: cleanSpaced,
    name_it: cleanSpaced,
    name_la: cleanSpaced,
    system: mesh.userData.system || 'cardiovascular',
    region: 'Torace / Corpo'
  };

  const fallbackStruct = {
    id: rawName,
    meta: meta,
    system: mesh.userData.system || meta.system || 'cardiovascular',
    meshes: [mesh]
  };

  appState.selectedStructure = fallbackStruct;
  appState.selectedMesh = mesh;

  const baseMat = state.meshSharedBaseMaterial.get(mesh) || mesh.material;
  const selMat = baseMat.clone();
  if ((fallbackStruct.system || mesh.userData?.system) === 'skeletal') {
    injectSurfaceZoneShader(selMat);
  }
  selMat.emissive.setHex(0xFFB703);
  selMat.emissiveIntensity = 0.28;
  mesh.material = selMat;
  state.selectedMeshClones.set(mesh, selMat);

  openInspectionPanelForStructure(fallbackStruct);
  updateBreadcrumb(fallbackStruct);
  updateHollowOrganControls(fallbackStruct);

  syncSceneVisibility();
}

function deselectObject(suppressSync = false) {
  clearIsolatedLeaderLines();
  hideLandmarkPointer();
  setSurfaceZoneHighlight(null);
  
  if (appState.isMuscleOIMode) {
    exitMuscleOIMode();
  }

  appState.isIsolated = false;
  appState.isStructureGhost = false;
  appState.selectedMesh = null;
  appState.selectedStructure = null;
  appState.isolatedOrgan = null;
  appState.isolatedOrganMeshes = null;
  state.isolatedStructure = null;
  state.isGhostMode = false;

  for (const k in state.isolatedOverlays) {
    state.isolatedOverlays[k] = false;
  }
  document.querySelectorAll('.overlay-sys-pill').forEach(p => p.classList.remove('active'));
  const organBox = document.getElementById('organ-isolation-box');
  if (organBox) organBox.style.display = 'none';
  const overlaysBox = document.getElementById('isolated-overlays-box');
  if (overlaysBox) overlaysBox.style.display = 'none';

  // Ripristina il materiale condiviso base e distrugge i cloni per liberare la memoria GPU
  state.selectedMeshClones.forEach((cloneMat, mesh) => {
    const baseMat = state.meshSharedBaseMaterial.get(mesh);
    if (baseMat) {
      mesh.material = baseMat;
    }
    cloneMat.dispose();
  });
  state.selectedMeshClones.clear();

  document.getElementById('inspection-panel')?.classList.remove('open');
  document.body.classList.remove('panel-open');

  const btnIso = document.getElementById('btn-action-isolate');
  if (btnIso) {
    btnIso.classList.remove('active');
    btnIso.style.backgroundColor = '';
    btnIso.style.color = '';
  }
  const btnGhost = document.getElementById('btn-action-ghost');
  if (btnGhost) {
    btnGhost.classList.remove('active');
    btnGhost.style.backgroundColor = '';
    btnGhost.style.color = '';
  }

  updateBreadcrumb(null);
  updateHollowOrganControls(null);

  if (!suppressSync) {
    syncSceneVisibility();
  }
  wakeRenderLoop(25);
}

// --- BENTO UI 2D POP COLOR CODING ---
const POP_COLORS = {
  skeletal: '#FFD43B',
  joints: '#7DD3FC',
  muscular: '#FF6B35',
  cardiovascular: '#FF3B5C',
  nervous: '#3B82F6',
  visceral: '#10B981',
  lymphatic: '#34D399'
};

// --- MODULO 4: ANASTASI BENTO ACCORDION & HIGHLIGHTS (100% BILINGUE IT / EN) ---
function populateAnastasiAccordion(rawDesc, titleDisplay, sysKey, region) {
  const isEn = getAppLang() === 'en';
  const sysLabel = tApp(`sys_${sysKey}`) || state.systems[sysKey]?.label || sysKey;
  const cleanRegion = isEn ? (region || 'Human Body') : (region || 'Corpo Umano');

  const sections = isEn ? {
    inquadramento: `${titleDisplay} — Anatomical structure of the ${sysLabel} system (${cleanRegion}).`,
    morfologia: `Three-dimensional morphology, contours, surface landmarks, facets, and structural geometry of ${titleDisplay}.`,
    rapporti: `Topographical relationships of contiguity and continuity with adjacent anatomical structures and regional neurovascular bundles.`,
    inserzioni: `Provides osteotendinous attachment sites, articular stability, or peripheral vascular/nervous distribution.`,
    clinica: `Clinical relevance, joint biomechanics, critical fracture sites, entrapment syndromes, and surface palpation landmarks.`
  } : {
    inquadramento: `Struttura anatomica: ${titleDisplay}. Appartiene al sistema ${sysLabel} nel distretto di ${cleanRegion}.`,
    morfologia: `Morfologia tridimensionale, dettagli di diafisi, epifisi, rilievi, faccette e conformazione caratteristica di ${titleDisplay}.`,
    rapporti: `Rapporti topografici di contiguità e continuità con gli elementi anatomici e i fasci vascolo-nervosi regionali.`,
    inserzioni: `Offre inserzione o ancoraggio a complessi muscolo-tendinei o distribuisce rami vascolari/nervosi periferici.`,
    clinica: `Rilevanza clinica, biomeccanica articolare, siti critici di frattura, sindromi da intrappolamento canalare e reperi palpatori per la semeiotica.`
  };

  if (!isEn && rawDesc && rawDesc.trim().length > 0) {
    const parts = rawDesc.split(/•\s*/);
    for (const part of parts) {
      const p = part.trim();
      if (!p) continue;
      const colonIdx = p.indexOf(':');
      if (colonIdx > 0) {
        const header = p.substring(0, colonIdx).toLowerCase();
        const content = p.substring(colonIdx + 1).trim();
        if (header.includes('inquadramento') || header.includes('sede')) {
          sections.inquadramento = content;
        } else if (header.includes('morfologia') || header.includes('rilievi') || header.includes('capi')) {
          sections.morfologia = content;
        } else if (header.includes('decorso') || header.includes('rapporti')) {
          sections.rapporti = content;
        } else if (header.includes('inserzioni') || header.includes('rami')) {
          sections.inserzioni = content;
        } else if (header.includes('clinica') || header.includes('funzionale') || header.includes('biomeccanica')) {
          sections.clinica = content;
        }
      }
    }
  } else if (isEn && rawDesc && rawDesc.trim().length > 0) {
    sections.inquadramento = rawDesc;
  }

  function highlightClinicalText(text) {
    if (!text) return '';
    if (isEn) {
      return text
        .replace(/\b(fracture|fractures|syndrome|syndromes|entrapment|injury|injuries|dislocation|rupture|ischemia)\b/gi, '<mark class="highlighter-coral">$1</mark>')
        .replace(/\b(artery|arteries|vein|veins|branch|branches|nerve|nerves|bundle|bundles|plexus|anastomosis|neurovascular)\b/gi, '<mark class="highlighter-cyan">$1</mark>')
        .replace(/\b(insertion|insertions|origin|origins|diaphysis|epiphysis|trochanter|tubercle|facet|facets|sulcus|fossa|spine|crest|landmarks)\b/gi, '<mark class="highlighter-yellow">$1</mark>');
    }
    return text
      .replace(/\b(frattura|fratture|sindrome|sindromi|intrappolamento|lesione|lesioni|lussazione|lussazioni|tunnel carpale|canale di guyon|lisfranc|strangolamento|ischemia|rottura)\b/gi, '<mark class="highlighter-coral">$1</mark>')
      .replace(/\b(arteria|arterie|vena|vene|ramo|rami|nervo|nervi|fascio|fasci|plesso|plessi|anastomosi|decorso)\b/gi, '<mark class="highlighter-cyan">$1</mark>')
      .replace(/\b(inserzione|inserzioni|origine|origini|diafisi|epifisi|trocantere|trocanteri|tubercolo|tubercoli|faccetta|faccette|solco|solchi|fossa|fosse|spina|spine|cresta|creste)\b/gi, '<mark class="highlighter-yellow">$1</mark>');
  }

  const elInq = document.getElementById('acc-body-inquadramento');
  if (elInq) elInq.innerHTML = highlightClinicalText(sections.inquadramento);
  const elMorf = document.getElementById('acc-body-morfologia');
  if (elMorf) elMorf.innerHTML = highlightClinicalText(sections.morfologia);
  const elRap = document.getElementById('acc-body-rapporti');
  if (elRap) elRap.innerHTML = highlightClinicalText(sections.rapporti);
  const elIns = document.getElementById('acc-body-inserzioni');
  if (elIns) elIns.innerHTML = highlightClinicalText(sections.inserzioni);
  const elClin = document.getElementById('acc-body-clinica');
  if (elClin) elClin.innerHTML = highlightClinicalText(sections.clinica);

  const heroSummary = document.getElementById('panel-hero-summary');
  if (heroSummary) {
    heroSummary.textContent = sections.inquadramento.split('.')[0] + '.';
  }
}

function initAccordion() {
  const saved = JSON.parse(localStorage.getItem('vesalio_accordion_states') || '{"inquadramento":true,"morfologia":true,"rapporti":false,"inserzioni":false,"clinica":true}');

  document.querySelectorAll('.accordion-item').forEach(item => {
    const sec = item.getAttribute('data-section');
    if (saved[sec]) {
      item.classList.add('open');
    } else {
      item.classList.remove('open');
    }

    item.querySelector('.accordion-header')?.addEventListener('click', (e) => {
      e.stopPropagation();
      item.classList.toggle('open');
      const current = {};
      document.querySelectorAll('.accordion-item').forEach(it => {
        const s = it.getAttribute('data-section');
        current[s] = it.classList.contains('open');
      });
      localStorage.setItem('vesalio_accordion_states', JSON.stringify(current));
    });
  });
}

// --- MODULO 4: BREADCRUMB GERARCHICO INTERATTIVO ---
function updateBreadcrumb(struct, landmarkName = null) {
  const bc = document.getElementById('anatomical-breadcrumb');
  if (!bc) return;

  const isEn = getAppLang() === 'en';
  if (!struct) {
    bc.innerHTML = `<button class="breadcrumb-pill root active" data-level="root">${tApp('full_body_btn')}</button>`;
    bc.querySelector('.root')?.addEventListener('click', () => resetAllScene());
    return;
  }

  const sysKey = struct.system || struct.meta?.system || 'skeletal';
  const sysLabel = tApp(`sys_${sysKey}`) || state.systems[sysKey]?.label || sysKey;
  const sysColor = POP_COLORS[sysKey] || '#2dd4bf';

  const region = struct.meta?.region || (isEn ? 'Human Body' : 'Corpo Umano');
  const structName = getLocalizedStructName(struct, struct.id.replace(/_/g, ' '));

  let html = `
    <button class="breadcrumb-pill root" data-level="root">${tApp('full_body_btn')}</button>
    <span class="breadcrumb-sep">/</span>
    <button class="breadcrumb-pill system-${sysKey}" data-level="system"><span class="bc-sys-dot" style="background:${sysColor}"></span>${sysLabel}</button>
    <span class="breadcrumb-sep">/</span>
    <button class="breadcrumb-pill" data-level="region">${region}</button>
    <span class="breadcrumb-sep">/</span>
    <button class="breadcrumb-pill active" data-level="struct">${structName}</button>
  `;

  if (landmarkName) {
    html += `
      <span class="breadcrumb-sep">/</span>
      <button class="breadcrumb-pill landmark-active" data-level="landmark">${landmarkName}</button>
    `;
  }

  bc.innerHTML = html;

  bc.querySelector('[data-level="root"]')?.addEventListener('click', () => resetAllScene());
  bc.querySelector('[data-level="system"]')?.addEventListener('click', () => isolateSystemOnly(sysKey));
  bc.querySelector('[data-level="region"]')?.addEventListener('click', () => focusRegion(region));
  bc.querySelector('[data-level="struct"]')?.addEventListener('click', () => {
    hideLandmarkPointer();
    clearIsolatedLeaderLines();
    focusSelected();
    updateBreadcrumb(struct, null);
  });
}

function isolateSystemOnly(targetKey) {
  for (const k in state.systems) {
    if (state.systems[k].virtual) continue;
    const isTarget = (k === targetKey || (targetKey === 'skeletal' && k === 'joints'));
    setSystemVisibilityAndOpacity(k, isTarget, 1.0);
  }
  showToast(`Isolato sistema: ${state.systems[targetKey]?.label || targetKey}`);
}

// ============================================================================
// ARCHITETTURA CENTRALIZZATA VISIBILITÀ (MASTER CONTROLLER: syncSceneVisibility)
// ============================================================================
function syncSceneVisibility() {
  wakeRenderLoop(25);

  // 1. Assicura che i gruppi contenitore Three.js siano attivi per consentire il traversal
  for (const k in systemGroups) {
    if (systemGroups[k]) {
      systemGroups[k].visible = true;
    }
  }

  const selectedMeshes = new Set();
  if (appState.selectedMesh) {
    selectedMeshes.add(appState.selectedMesh);
  }
  if (appState.selectedStructure && Array.isArray(appState.selectedStructure.meshes)) {
    appState.selectedStructure.meshes.forEach(m => selectedMeshes.add(m));
  }

  const activeMeshes = [];

  // Traversal deterministico su ogni singola mesh della scena
  scene.traverse(node => {
    if (!node.isMesh) return;
    if (node.name && (node.name.includes('Pointer') || node.name.includes('Leader') || 
                      node.name.includes('Helper') || node.name.includes('clippingOutline'))) {
      return;
    }

    const ud = node.userData || {};

    // --- MODALITÀ DEDICATA: STUDIO DEL CRANIO / ODONTOIATRIA / ARTICOLAZIONI ---
    if (skullStudio && skullStudio.active) {
      const visSkull = skullStudio.isMeshVisibleInSkullMode(node);
      node.visible = visSkull;
      if (visSkull) {
        activeMeshes.push(node);
      }
      return;
    }
    if (specialStudios && specialStudios.active) {
      const visSpec = specialStudios.isMeshVisible(node);
      node.visible = visSpec;
      if (visSpec) {
        activeMeshes.push(node);
      }
      return;
    }

    let isVis = false;

    if (state.hiddenMeshes && state.hiddenMeshes.has(node)) {
      node.visible = false;
      return;
    }

    // --- REGOLA SPECIALIZZATA: STUDIO MUSCOLI (ORIGINI & INSERZIONI) ---
    if (appState.isMuscleOIMode) {
      if (ud.system === 'skeletal' || ud.system === 'joints') {
        isVis = true;
      } else if (ud.system === 'muscular') {
        isVis = appState.targetMuscleMeshes ? appState.targetMuscleMeshes.has(node) : false;
      } else if (ud.isOriginInsertion || ud.system === 'insertions') {
        const isOrigin = appState.currentOriginObjNames && appState.currentOriginObjNames.has(node.name);
        const isInsertion = appState.currentInsertionObjNames && appState.currentInsertionObjNames.has(node.name);
        isVis = isOrigin || isInsertion;
        if (isVis && node.material) {
          if (isOrigin) {
            node.material.color.setHex(0xEF4444); // Rosso vivido Origine
            node.material.emissive.setHex(0xEF4444);
            node.material.emissiveIntensity = 0.9;
          } else {
            node.material.color.setHex(0x3B82F6); // Blu vivido Inserzione
            node.material.emissive.setHex(0x3B82F6);
            node.material.emissiveIntensity = 0.9;
          }
        }
      } else {
        isVis = false;
      }
    } else {
      // --- REGOLA A: FILTRI SPECIALI (Priorità assoluta: mai riaccesi dal Dock se OFF) ---
      if (ud.isOriginInsertion) {
        isVis = !!appState.showOriginsInsertions;
      } else if (ud.isFascia) {
        isVis = !!appState.showFascia;
      } else if (ud.isLymphatic) {
        isVis = !!appState.showLymphatic;
      } else {
        // --- REGOLA B: SISTEMI DEL DOCK & STRATI DI DISSEZIONE ---
        const sys = ud.system || 'visceral';
        const sysState = appState.systemStates[sys] || '100%';

        if (sysState !== 'OFF') {
          if (appState.currentLayer >= 6) {
            isVis = true;
          } else {
            // Filtraggio in base allo strato di dissezione (1-6)
            if (sys === 'skeletal') {
              const isJoint = (node.name && node.name.includes('joint')) || 
                              (node.parent && node.parent.name && node.parent.name.includes('joint'));
              isVis = isJoint ? (appState.currentLayer >= 2) : true;
            } else if (sys === 'muscular') {
              if (appState.currentLayer <= 2) {
                isVis = false;
              } else if (appState.currentLayer === 3) {
                isVis = (ud.muscleLayer === 'deep');
              } else if (appState.currentLayer === 4) {
                isVis = (ud.muscleLayer === 'intermediate' || ud.muscleLayer === 'deep');
              } else {
                isVis = true;
              }
            } else {
              // cardiovascular, nervous, visceral:
              isVis = (appState.currentLayer >= 6);
            }
          }
        } else {
          isVis = false;
        }
      }

      // --- REGOLA C: MODALITÀ ISOLA & SOVRAPPOSIZIONE SISTEMI ---
      if (appState.isIsolated) {
        const isTarget = (appState.isolatedOrganMeshes && appState.isolatedOrganMeshes.has(node)) || 
                         selectedMeshes.has(node);
        if (isTarget) {
          isVis = true;
        } else {
          let isOverlayVis = false;
          if (state.isolatedOverlays.cardiovascular && ud.system === 'cardiovascular') {
            isOverlayVis = true;
          } else if (state.isolatedOverlays.nervous && ud.system === 'nervous') {
            isOverlayVis = true;
          } else if (state.isolatedOverlays.lymphatic && (ud.isLymphatic || ud.system === 'lymphatic')) {
            isOverlayVis = true;
          } else if (state.isolatedOverlays.skeletal && (ud.system === 'skeletal' || ud.system === 'joints')) {
            isOverlayVis = true;
          } else if (state.isolatedOverlays.muscular && ud.system === 'muscular' && !ud.isOriginInsertion && !ud.isFascia) {
            isOverlayVis = true;
          }
          isVis = isOverlayVis;
        }
      } else if (isVis && state.isolatedRegion) {
        // --- REGOLA D: ISOLAMENTO DISTRETTO TOPOGRAFICO (Torace, Addome, Arti, Testa/Collo) ---
        isVis = isMeshInIsolatedRegion(node, state.isolatedRegion);
      }
    }

    node.visible = isVis;

    if (!isVis) return;

    activeMeshes.push(node);

    // --- REGOLA D: MODALITÀ GHOST DALLA SIDEBAR DESTRA & OPACITÀ SISTEMI ---
    if (!node.material) return;

    const isTargetOrSelected = (appState.isolatedOrganMeshes && appState.isolatedOrganMeshes.has(node)) || 
                               selectedMeshes.has(node);

    let targetTransparent = false;
    let targetOpacity = 1.0;
    let targetDepthWrite = true;

    if (appState.isMuscleOIMode) {
      targetTransparent = false;
      targetOpacity = 1.0;
      targetDepthWrite = true;
    } else if (appState.isIsolated) {
      targetTransparent = false;
      targetOpacity = 1.0;
      targetDepthWrite = true;
    } else if (appState.isStructureGhost) {
      if (isTargetOrSelected) {
        // La struttura selezionata resta 100% opaca con il suo highlight
        targetTransparent = false;
        targetOpacity = 1.0;
        targetDepthWrite = true;
      } else {
        // Tutte le altre mesh visibili nella scena (di qualsiasi sistema attivo) vanno a 14%
        targetTransparent = true;
        targetOpacity = 0.14;
        targetDepthWrite = false;
      }
    } else {
      // Modalità normale (non struttura Ghost): l'opacità segue il Dock
      if (isTargetOrSelected) {
        targetTransparent = false;
        targetOpacity = 1.0;
        targetDepthWrite = true;
      } else {
        const sys = ud.system || 'visceral';
        const sysState = appState.systemStates[sys] || '100%';
        if (sysState === 'Ghost') {
          targetTransparent = true;
          targetOpacity = 0.15;
          targetDepthWrite = false;
        } else {
          targetTransparent = false;
          targetOpacity = 1.0;
          targetDepthWrite = true;
        }
      }
    }

    if (node.material.transparent !== targetTransparent || 
        Math.abs(node.material.opacity - targetOpacity) > 0.01 || 
        node.material.depthWrite !== targetDepthWrite) {
      node.material.transparent = targetTransparent;
      node.material.opacity = targetOpacity;
      node.material.depthWrite = targetDepthWrite;
      node.material.needsUpdate = true;
    }
  });

  state.activeRaycastMeshes = activeMeshes;
}

// --- MODULO 4: DOCK SISTEMI BENTO A 3 STATI (100% -> 15% Ghost -> Nascosto) ---
const systemCycleStates = {
  skeletal: 0,
  joints: 0,
  muscular: 0,
  cardiovascular: 0,
  nervous: 0,
  visceral: 0,
  lymphatic: 0
};

function initBentoDock() {
  const dock = document.getElementById('quick-systems-dock');
  if (!dock) return;

  dock.querySelectorAll('.bento-dock-btn[data-sys]').forEach(btn => {
    const sys = btn.getAttribute('data-sys');
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!loadedSystems.has(sys) && !loadingSystems.has(sys)) {
        ensureSystemLoaded(sys);
      }
      let cur = systemCycleStates[sys] || 0;
      cur = (cur + 1) % 3;
      systemCycleStates[sys] = cur;
      applySystemDockState(btn, sys, cur);
    });
  });
}

function applySystemDockState(btn, sysKey, cycleState) {
  const badge = btn.querySelector('.dock-state-badge');
  btn.classList.remove('state-100', 'state-ghost', 'state-hidden');

  let stateStr = '100%';
  if (cycleState === 0) {
    stateStr = '100%';
    btn.classList.add('state-100');
    if (badge) badge.textContent = 'ON';
    showToast(`${state.systems[sysKey]?.label || sysKey}: Visibile`);
  } else if (cycleState === 1) {
    stateStr = 'Ghost';
    btn.classList.add('state-ghost');
    if (badge) badge.textContent = 'Ghost';
    showToast(`${state.systems[sysKey]?.label || sysKey}: Trasparente`);
  } else {
    stateStr = 'OFF';
    btn.classList.add('state-hidden');
    if (badge) badge.textContent = 'OFF';
    showToast(`${state.systems[sysKey]?.label || sysKey}: Nascosto`);
  }

  appState.systemStates[sysKey] = stateStr;
  if (state.systems[sysKey]) {
    state.systems[sysKey].visible = (stateStr !== 'OFF');
    state.systems[sysKey].opacity = (stateStr === 'Ghost') ? 0.15 : 1.0;
  }

  syncSceneVisibility();
  updateDrawerHierarchy();
}

function setSystemVisibilityAndOpacity(sysKey, isVisible, opacity = 1.0) {
  if (!isVisible) {
    appState.systemStates[sysKey] = 'OFF';
  } else if (opacity < 0.99) {
    appState.systemStates[sysKey] = 'Ghost';
  } else {
    appState.systemStates[sysKey] = '100%';
  }
  syncSceneVisibility();
}

function toggleFasciaVisibility(forceState = null) {
  appState.showFascia = (forceState !== null) ? forceState : !appState.showFascia;
  state.toggles.fascia = appState.showFascia;
  const isVis = appState.showFascia;

  const qBtn = document.getElementById('btn-quick-toggle-fascia');
  if (qBtn) {
    qBtn.classList.toggle('active', isVis);
    const st = qBtn.querySelector('.toggle-state');
    if (st) st.textContent = isVis ? 'ON' : 'OFF';
  }

  const dBtn = document.getElementById('btn-drawer-toggle-fascia');
  if (dBtn) {
    dBtn.classList.toggle('active', isVis);
    const st = dBtn.querySelector('.toggle-status');
    if (st) st.textContent = isVis ? 'Attive (ON)' : 'Nascoste (OFF)';
  }

  syncSceneVisibility();
  showToast(isVis ? "Fasce connettivali visibili" : "Fasce connettivali nascoste");
}

function toggleOriginsInsertionsVisibility(forceState = null) {
  appState.showOriginsInsertions = (forceState !== null) ? forceState : !appState.showOriginsInsertions;
  state.toggles.originsInsertions = appState.showOriginsInsertions;
  const isVis = appState.showOriginsInsertions;

  if (isVis && !loadedSystems.has('insertions')) {
    showToast("Caricamento Origini & Inserzioni...");
    ensureSystemLoaded('insertions');
  }

  const qBtn = document.getElementById('btn-quick-toggle-oi');
  if (qBtn) {
    qBtn.classList.toggle('active', isVis);
    const st = qBtn.querySelector('.toggle-state');
    if (st) st.textContent = isVis ? 'ON' : 'OFF';
  }

  const dBtn = document.getElementById('btn-drawer-toggle-oi');
  if (dBtn) {
    dBtn.classList.toggle('active', isVis);
    const st = dBtn.querySelector('.toggle-status');
    if (st) st.textContent = isVis ? 'Attive (ON)' : 'Nascoste (OFF)';
  }

  const oiBtn = document.getElementById('btn-origin-insertion-mode');
  if (oiBtn) {
    oiBtn.classList.toggle('active', isVis);
  }

  syncSceneVisibility();
  showToast(isVis ? "Origini e inserzioni visibili" : "Origini e inserzioni nascoste");
}

function toggleLymphaticVisibility(forceState = null) {
  appState.showLymphatic = (forceState !== null) ? forceState : !appState.showLymphatic;
  state.toggles.lymphatic = appState.showLymphatic;
  const isVis = appState.showLymphatic;

  if (isVis && !loadedSystems.has('lymphatic')) {
    showToast("Caricamento Sistema Linfatico...");
    ensureSystemLoaded('lymphatic');
  }

  const qBtn = document.getElementById('btn-quick-toggle-lymphatic');
  if (qBtn) {
    qBtn.classList.toggle('active', isVis);
    const st = qBtn.querySelector('.toggle-state');
    if (st) st.textContent = isVis ? 'ON' : 'OFF';
  }

  const dBtn = document.getElementById('btn-drawer-toggle-lymphatic');
  if (dBtn) {
    dBtn.classList.toggle('active', isVis);
    const st = dBtn.querySelector('.toggle-status');
    if (st) st.textContent = isVis ? 'Attivo (ON)' : 'Nascosto (OFF)';
  }

  syncSceneVisibility();
  showToast(isVis ? "Sistema linfatico visibile" : "Sistema linfatico nascosto");
}

// --- MODULO 2: APRI CAVITÀ INTERNE ORGANI CAVI (CUORE, VENTRICOLI, ATRI) ---
let cavityCycleState = 0; // 0 = Chiuso 100%, 1 = Pareti Trasparenti 12%, 2 = Pareti Nascoste

function isHeartOrHollowOrgan(struct) {
  if (!struct) return false;
  const id = (struct.id || '').toLowerCase();
  const nameIt = (struct.meta?.name_it || '').toLowerCase();
  return id.includes('heart') || id.includes('atrium') || id.includes('ventric') ||
         nameIt.includes('cuore') || nameIt.includes('atrio') || nameIt.includes('ventricolo');
}

function updateHollowOrganControls(struct) {
  const box = document.getElementById('hollow-organ-controls');
  if (!box) return;
  if (isHeartOrHollowOrgan(struct)) {
    box.style.display = 'block';
    updateCavityButtonLabel();
  } else {
    box.style.display = 'none';
  }
}

function updateCavityButtonLabel() {
  const lbl = document.getElementById('cavity-state-label');
  if (!lbl) return;
  if (cavityCycleState === 0) lbl.textContent = 'Chiuso (100%)';
  else if (cavityCycleState === 1) lbl.textContent = 'Pareti Trasparenti (12%)';
  else lbl.textContent = 'Pareti Nascoste (Esposto)';
}

function toggleCavityInternalState() {
  cavityCycleState = (cavityCycleState + 1) % 3;
  updateCavityButtonLabel();

  const heartChamberWallNames = [
    'Right atrium', 'Left atrium', 'Right ventricle', 'Left ventricle'
  ];

  scene.traverse(node => {
    if (node.isMesh) {
      const match = heartChamberWallNames.some(w => node.name.includes(w)) ||
                    node.name.includes('_wall_anterior') || node.userData?.isCutawayWall;
      if (match) {
        if (cavityCycleState === 0) {
          node.visible = true;
          setMeshOpacity(node, 1.0);
        } else if (cavityCycleState === 1) {
          node.visible = true;
          setMeshOpacity(node, 0.12);
        } else {
          node.visible = false;
        }
      }
    }
  });

  if (cavityCycleState === 0) showToast("Cavità cardiache: Pareti chiuse (100%)");
  else if (cavityCycleState === 1) showToast("Cavità cardiache: Pareti trasparenti (12% Ghost)");
  else showToast("Cavità cardiache: Pareti rimosse (Interno esposto)");
}

// --- MODULO 2: PIANO DI TAGLIO DINAMICO (CLIPPING PLANE PULITO CON WIREFRAME) ---
const activeClippingPlanes = [];
let activeClipPlane = null;
let clippingOutlineMesh = null;
let currentClippingBox = null;

function getVisibleSceneBoundingBox() {
  const box = new THREE.Box3();
  let hasMesh = false;
  scene.traverse(node => {
    if (node.isMesh && node.visible && node !== clippingOutlineMesh && !node.name.includes('Helper') && !node.name.includes('Pointer') && node.name !== 'StencilCap') {
      if (node.geometry) {
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        const b = node.geometry.boundingBox.clone().applyMatrix4(node.matrixWorld);
        if (!hasMesh) {
          box.copy(b);
          hasMesh = true;
        } else {
          box.union(b);
        }
      }
    }
  });

  if (!hasMesh) {
    box.min.set(-0.35, 0.0, -0.2);
    box.max.set(0.35, 1.8, 0.2);
  }
  return box;
}

function updateClippingOutline(normal, point, width, height) {
  if (clippingOutlineMesh) {
    scene.remove(clippingOutlineMesh);
    if (clippingOutlineMesh.geometry) clippingOutlineMesh.geometry.dispose();
    if (clippingOutlineMesh.material) clippingOutlineMesh.material.dispose();
    clippingOutlineMesh = null;
  }

  const planeGeo = new THREE.PlaneGeometry(width, height);
  const edgesGeo = new THREE.EdgesGeometry(planeGeo);
  planeGeo.dispose();

  const lineMat = new THREE.LineBasicMaterial({
    color: 0x8B5CF6,
    transparent: true,
    opacity: 0.8,
    depthTest: true
  });

  clippingOutlineMesh = new THREE.LineSegments(edgesGeo, lineMat);
  clippingOutlineMesh.name = 'ClippingOutline';
  clippingOutlineMesh.position.copy(point);
  clippingOutlineMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  clippingOutlineMesh.matrixAutoUpdate = false;
  clippingOutlineMesh.updateMatrix();

  scene.add(clippingOutlineMesh);
}

function initClippingTool() {
  renderer.localClippingEnabled = true;

  const clipToolBtn = document.getElementById('tool-clipping');
  const clipPanel = document.getElementById('clipping-control-panel');
  const closeClipBtn = document.getElementById('btn-close-clipping');
  const sliderContainer = document.getElementById('clipping-slider-container');
  const slider = document.getElementById('clipping-slider');
  const valueLabel = document.getElementById('clipping-value-label');

  clipToolBtn?.addEventListener('click', () => {
    const isShowing = clipPanel.style.display !== 'none';
    clipPanel.style.display = isShowing ? 'none' : 'block';
    clipToolBtn.classList.toggle('active', !isShowing);
    if (!isShowing) {
      currentClippingBox = getVisibleSceneBoundingBox();
    }
  });

  closeClipBtn?.addEventListener('click', () => {
    clipPanel.style.display = 'none';
    clipToolBtn?.classList.remove('active');
  });

  let currentPreset = 'none';

  clipPanel?.querySelectorAll('.clip-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      clipPanel.querySelectorAll('.clip-preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const planeType = btn.getAttribute('data-plane');
      currentPreset = planeType;

      if (planeType === 'none') {
        sliderContainer.style.display = 'none';
        clearClippingPlanes();
        showToast("Sezione anatomica disattivata");
      } else {
        sliderContainer.style.display = 'flex';
        currentClippingBox = getVisibleSceneBoundingBox();
        const pct = slider ? parseFloat(slider.value) : 50;
        applyClippingPreset(planeType, pct);
        showToast(`Sezione ${btn.textContent} attiva`);
      }
    });
  });

  slider?.addEventListener('input', (e) => {
    const pct = parseFloat(e.target.value);
    if (valueLabel) valueLabel.textContent = `${Math.round(pct)}%`;
    if (currentPreset !== 'none') {
      applyClippingPreset(currentPreset, pct);
    }
  });
}

function applyClippingPreset(type, percentage = 50) {
  if (!currentClippingBox) {
    currentClippingBox = getVisibleSceneBoundingBox();
  }
  const box = currentClippingBox;
  const size = new THREE.Vector3();
  box.getSize(size);
  const center = new THREE.Vector3();
  box.getCenter(center);

  const t = Math.max(0, Math.min(100, percentage)) / 100.0;
  let normal = new THREE.Vector3(0, -1, 0);
  let constant = 0;
  let cutPoint = center.clone();
  let outlineW = Math.max(0.35, size.x * 1.25);
  let outlineH = Math.max(0.35, size.z * 1.25);

  if (type === 'axial') {
    // Piano orizzontale X-Z: lama si sposta dall'alto verso il basso lungo Y
    normal.set(0, -1, 0);
    const cutY = box.max.y - t * (box.max.y - box.min.y);
    constant = cutY;
    cutPoint.set(center.x, cutY, center.z);
    outlineW = Math.max(0.35, size.x * 1.25);
    outlineH = Math.max(0.35, size.z * 1.25);
  } else if (type === 'coronal') {
    // Piano frontale X-Y: lama si sposta da anteriore a posteriore lungo Z
    normal.set(0, 0, -1);
    const cutZ = box.max.z - t * (box.max.z - box.min.z);
    constant = cutZ;
    cutPoint.set(center.x, center.y, cutZ);
    outlineW = Math.max(0.35, size.x * 1.25);
    outlineH = Math.max(0.35, size.y * 1.25);
  } else if (type === 'sagittal') {
    // Piano sagittale Y-Z: lama si sposta da destra a sinistra lungo X
    normal.set(-1, 0, 0);
    const cutX = box.max.x - t * (box.max.x - box.min.x);
    constant = cutX;
    cutPoint.set(cutX, center.y, center.z);
    outlineW = Math.max(0.35, size.z * 1.25);
    outlineH = Math.max(0.35, size.y * 1.25);
  } else if (type === 'cardiac') {
    // Asse cardiaco obliquo lungo asse lungo del cuore
    normal.set(-0.4, -0.6, 0.7).normalize();
    const extent = size.length() * 0.55;
    const centerProj = center.dot(normal);
    constant = centerProj + extent - t * (2.0 * extent);
    cutPoint = center.clone().add(normal.clone().multiplyScalar((0.5 - t) * (2.0 * extent)));
    outlineW = Math.max(0.4, size.length() * 0.95);
    outlineH = Math.max(0.4, size.length() * 0.95);
  }

  activeClipPlane = new THREE.Plane(normal, constant);
  activeClippingPlanes.length = 0;
  activeClippingPlanes.push(activeClipPlane);

  // Applica DoubleSide su tutte le mesh visibili per mostrare le cavità interne
  scene.traverse(node => {
    if (node.isMesh && node.material && node !== clippingOutlineMesh) {
      if (!node.name.includes('Pointer') && !node.name.includes('Leader')) {
        node.material.clippingPlanes = activeClippingPlanes;
        node.material.clipShadows = false;
        node.material.side = THREE.DoubleSide;
        node.material.needsUpdate = true;
      }
    }
  });

  // Mostra il riquadro sottile wireframe semitrasparente
  updateClippingOutline(normal, cutPoint, outlineW, outlineH);
}

function clearClippingPlanes() {
  activeClippingPlanes.length = 0;
  activeClipPlane = null;
  currentClippingBox = null;

  scene.traverse(node => {
    if (node.isMesh && node.material && node !== clippingOutlineMesh) {
      node.material.clippingPlanes = null;
      node.material.side = THREE.FrontSide;
      node.material.needsUpdate = true;
    }
  });

  if (clippingOutlineMesh) {
    scene.remove(clippingOutlineMesh);
    if (clippingOutlineMesh.geometry) clippingOutlineMesh.geometry.dispose();
    if (clippingOutlineMesh.material) clippingOutlineMesh.material.dispose();
    clippingOutlineMesh = null;
  }
}

// --- MODULO 3: MOTORE MILLIMETRICO REPERI OSSEI (ALLINEAMENTO + BVH SNAP + PIN 3D) ---
const boneLandmarksCache = new Map(); // uuid -> { items: [...], box, center, size, diag }
let _landmarksExactIndex = null;

function normBoneKey(str) {
  return (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
}

const LANDMARK_NAME_FIXES_IT = {
  'lateral lip of linea apera': 'Labbro laterale della linea aspra',
  'medial lip of linea apera': 'Labbro mediale della linea aspra',
  'lateral lip of linea aspera': 'Labbro laterale della linea aspra',
  'medial lip of linea aspera': 'Labbro mediale della linea aspra'
};
const LANDMARK_NAME_FIXES_EN = {
  'lateral lip of linea apera': 'Lateral lip of linea aspera',
  'medial lip of linea apera': 'Medial lip of linea aspera'
};

function cleanLandmarkDisplayName(str, langOverride = null) {
  if (!str) return '';
  let s = String(str).trim();
  if (s.startsWith('(') && s.endsWith(')') && s.indexOf('(', 1) === -1) {
    s = s.slice(1, -1).trim();
  }
  const lang = langOverride || getAppLang();
  const map = lang === 'en' ? LANDMARK_NAME_FIXES_EN : LANDMARK_NAME_FIXES_IT;
  return map[s.toLowerCase()] || s;
}

function getLandmarksExactIndex() {
  if (_landmarksExactIndex) return _landmarksExactIndex;
  _landmarksExactIndex = new Map();
  const exactDB = window.LANDMARKS_EXACT;
  if (!exactDB) return _landmarksExactIndex;
  for (const key in exactDB) {
    if (!Array.isArray(exactDB[key])) continue;
    _landmarksExactIndex.set(normBoneKey(key), { key, list: exactDB[key] });
  }
  return _landmarksExactIndex;
}

function distPointToBox3(pt, box) {
  const dx = Math.max(box.min.x - pt.x, 0, pt.x - box.max.x);
  const dy = Math.max(box.min.y - pt.y, 0, pt.y - box.max.y);
  const dz = Math.max(box.min.z - pt.z, 0, pt.z - box.max.z);
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function getExactSnappedLandmarkPoint(rawCoord, boneMesh, boneCenter = null) {
  if (!boneMesh || !boneMesh.geometry) {
    return {
      contact: rawCoord.clone(),
      normal: new THREE.Vector3(0, 1, 0)
    };
  }

  boneMesh.updateWorldMatrix(true, false);
  const rawWorld = rawCoord.clone();
  const localPt = boneMesh.worldToLocal(rawWorld.clone());

  let exactWorldPt = rawWorld.clone();
  let exactWorldNormal = new THREE.Vector3(0, 1, 0);

  if (boneMesh.geometry.boundsTree) {
    // Firma corretta three-mesh-bvh: closestPointToPoint(point, targetObj)
    const hitTarget = { point: new THREE.Vector3(), distance: Infinity, faceIndex: 0 };
    const hit = boneMesh.geometry.boundsTree.closestPointToPoint(localPt, hitTarget);

    if (hit && hit.point) {
      exactWorldPt = boneMesh.localToWorld(hit.point.clone());

      let normalFound = false;
      if (typeof hit.faceIndex === 'number' && hit.faceIndex >= 0) {
        const indexAttr = boneMesh.geometry.index;
        const posAttr = boneMesh.geometry.attributes.position;
        if (posAttr) {
          const baseIdx = hit.faceIndex * 3;
          const i0 = indexAttr ? indexAttr.getX(baseIdx) : baseIdx;
          const i1 = indexAttr ? indexAttr.getX(baseIdx + 1) : baseIdx + 1;
          const i2 = indexAttr ? indexAttr.getX(baseIdx + 2) : baseIdx + 2;
          if (i0 < posAttr.count && i1 < posAttr.count && i2 < posAttr.count) {
            const vA = new THREE.Vector3().fromBufferAttribute(posAttr, i0);
            const vB = new THREE.Vector3().fromBufferAttribute(posAttr, i1);
            const vC = new THREE.Vector3().fromBufferAttribute(posAttr, i2);
            const triNormal = new THREE.Vector3();
            new THREE.Triangle(vA, vB, vC).getNormal(triNormal);
            if (triNormal.lengthSq() > 1e-8) {
              exactWorldNormal.copy(triNormal).transformDirection(boneMesh.matrixWorld).normalize();
              normalFound = true;
            }
          }
        }
      }

      if (boneCenter) {
        const radial = exactWorldPt.clone().sub(boneCenter);
        if (radial.lengthSq() > 1e-8) {
          radial.normalize();
          if (!normalFound) {
            exactWorldNormal.copy(radial);
          } else if (exactWorldNormal.dot(radial) < -0.1) {
            exactWorldNormal.negate();
          }
        }
      }
    }
  } else if (boneCenter) {
    const radial = exactWorldPt.clone().sub(boneCenter);
    if (radial.lengthSq() > 1e-8) exactWorldNormal.copy(radial).normalize();
  }

  return {
    contact: exactWorldPt,
    normal: exactWorldNormal
  };
}

function snapLandmarksToBoneSurfaces() {
  // Invalidazione cache al caricamento completo dello scheletro: i reperi vengono
  // risolti e allineati on-demand per ciascuna specifica mesh (sinistra/destra) in < 2ms.
  boneLandmarksCache.clear();
  _landmarksExactIndex = null;
}

function lookupRawLandmarksEntry(struct) {
  const idx = getLandmarksExactIndex();
  const rawId = (struct.id || '').toLowerCase();
  const cleanSpaced = rawId.replace(/_/g, ' ').replace(/\.[a-z]$/i, '').trim();
  const normFull = normBoneKey(rawId);
  const normBase = normBoneKey(cleanSpaced);
  const meshNameNorm = struct.meshes?.[0]?.name ? normBoneKey(struct.meshes[0].name) : '';

  const directCandidates = [
    normFull,
    meshNameNorm,
    normBase + 'r',
    normBase + 'l',
    normBase
  ].filter(Boolean);

  for (const cand of directCandidates) {
    if (idx.has(cand)) {
      return { entry: idx.get(cand), isTemplate: false };
    }
  }

  // Template coerenti per coste (es. 1a-12a costa -> sixth rib.r) e vertebre tipiche
  if (cleanSpaced.includes('rib') && !cleanSpaced.includes('cartilage') && idx.has(normBoneKey('sixth rib.r'))) {
    return { entry: idx.get(normBoneKey('sixth rib.r')), isTemplate: true };
  }
  if (/vertebra\s+t\d+/i.test(cleanSpaced) && idx.has(normBoneKey('vertebra t8'))) {
    return { entry: idx.get(normBoneKey('vertebra t8')), isTemplate: true };
  }
  if (/vertebra\s+l\d+/i.test(cleanSpaced) && idx.has(normBoneKey('vertebra l3'))) {
    return { entry: idx.get(normBoneKey('vertebra l3')), isTemplate: true };
  }
  if (/vertebra\s+c[3-7]/i.test(cleanSpaced) && idx.has(normBoneKey('vertebra c4'))) {
    return { entry: idx.get(normBoneKey('vertebra c4')), isTemplate: true };
  }
  if (cleanSpaced.includes('metacarpal') && idx.has(normBoneKey('third metacarpal bone.r'))) {
    return { entry: idx.get(normBoneKey('third metacarpal bone.r')), isTemplate: true };
  }
  if (cleanSpaced.includes('metatarsal') && idx.has(normBoneKey('third metatarsal bone.r'))) {
    return { entry: idx.get(normBoneKey('third metatarsal bone.r')), isTemplate: true };
  }

  return { entry: null, isTemplate: false };
}

function resolveAlignedLandmarksForBone(struct) {
  if (!struct || struct.system !== 'skeletal' || !struct.meshes || struct.meshes.length === 0) {
    return { items: [], box: null, center: new THREE.Vector3(), size: new THREE.Vector3(0.2, 0.2, 0.2), diag: 0.2 };
  }

  const boneMesh = struct.meshes[0];
  const cacheKey = `${boneMesh.uuid}::${struct.id}`;
  if (boneLandmarksCache.has(cacheKey)) {
    return boneLandmarksCache.get(cacheKey);
  }

  boneMesh.updateWorldMatrix(true, false);
  if (!boneMesh.geometry.boundingBox) boneMesh.geometry.computeBoundingBox();
  const boneBox = new THREE.Box3().copy(boneMesh.geometry.boundingBox).applyMatrix4(boneMesh.matrixWorld);
  const boneCenter = new THREE.Vector3();
  const boneSize = new THREE.Vector3();
  boneBox.getCenter(boneCenter);
  boneBox.getSize(boneSize);
  const boneDiag = Math.max(0.03, boneSize.length());

  const rawIdLower = (struct.id || '').toLowerCase();
  const cleanBoneBase = rawIdLower.replace(/\.[a-z]$/i, '').replace(/_/g, ' ').trim();
  const normSelfEn = normBoneKey(cleanBoneBase);
  const normSelfIt = normBoneKey(struct.meta?.name_it || '');
  const isLeft = rawIdLower.endsWith('.l') || struct.meta?.side === 'left' || boneCenter.x > 0.025;
  const isUnilateralBone = (boneBox.max.x < 0.015) || (boneBox.min.x > -0.015);

  const { entry, isTemplate } = lookupRawLandmarksEntry(struct);
  const rawItems = [];
  const seenNames = new Set();

  if (entry && Array.isArray(entry.list)) {
    entry.list.forEach((item) => {
      const cleanEn = cleanLandmarkDisplayName(item.clean_name || item.name_en || item.name || '');
      const cleanIt = cleanLandmarkDisplayName(item.name_it || cleanEn || item.id);
      const cleanLa = cleanLandmarkDisplayName(item.name_la || '');
      // Escludi auto-riferimenti (es. "Femur" dentro Femur.r o "Mandible" dentro Mandible)
      if (normBoneKey(cleanEn) === normSelfEn || (normSelfIt && normBoneKey(cleanIt) === normSelfIt)) return;
      const dedupKey = normBoneKey(cleanIt || cleanEn);
      if (!dedupKey || seenNames.has(dedupKey)) return;
      seenNames.add(dedupKey);

      rawItems.push({
        id: item.id,
        name: cleanEn || item.name || item.id,
        name_it: cleanIt,
        name_la: cleanLa,
        name_en: cleanEn,
        description: item.description || (state.structures[item.id]?.description) || '',
        rawContact: Array.isArray(item.contact) && item.contact.length === 3 ? item.contact : null,
        rawAnchor: Array.isArray(item.anchor) && item.anchor.length === 3 ? item.anchor : null
      });
    });
  }

  // Integra eventuali reperi extra da state.structures con parentBone corrispondente
  for (const key in state.structures) {
    const st = state.structures[key];
    if (!st || !st.isLandmark) continue;
    const pBoneNorm = normBoneKey((st.parentBone || '').replace(/\.[a-z]$/i, ''));
    if (!pBoneNorm || pBoneNorm !== normSelfEn) continue;
    const cleanEn = cleanLandmarkDisplayName(st.name_en || st.base || st.name || key.replace(/\.j$/i, ''));
    const cleanIt = cleanLandmarkDisplayName(st.name_it || cleanEn);
    if (normBoneKey(cleanEn) === normSelfEn || (normSelfIt && normBoneKey(cleanIt) === normSelfIt)) continue;
    const dedupKey = normBoneKey(cleanIt || cleanEn);
    if (!dedupKey || seenNames.has(dedupKey)) continue;
    seenNames.add(dedupKey);
    rawItems.push({
      id: key,
      name: cleanEn,
      name_it: cleanIt,
      name_la: cleanLandmarkDisplayName(st.name_la || ''),
      name_en: cleanEn,
      description: st.description || '',
      rawContact: Array.isArray(st.contact) && st.contact.length === 3 ? st.contact : null,
      rawAnchor: Array.isArray(st.anchor) && st.anchor.length === 3 ? st.anchor : null
    });
  }

  // Selezione automatica endpoint (contact vs anchor) + mirroring X (destra vs sinistra)
  // Risolve tutti i 41/53 casi in cui Z-Anatomy aveva contact/anchor invertiti e garantisce lato L/R esatto!
  const itemsWithCoords = rawItems.filter(it => it.rawContact || it.rawAnchor);
  let useAnchorAsContact = false;
  let mirrorX = isLeft;
  let clusterShift = new THREE.Vector3(0, 0, 0);

  if (itemsWithCoords.length > 0) {
    const evalMode = (useAnchor, doMirror) => {
      let sum = 0;
      let count = 0;
      const tmp = new THREE.Vector3();
      for (const it of itemsWithCoords) {
        const arr = (useAnchor && it.rawAnchor) ? it.rawAnchor : (it.rawContact || it.rawAnchor);
        if (!arr) continue;
        tmp.set(doMirror ? -arr[0] : arr[0], arr[1], arr[2]);
        sum += distPointToBox3(tmp, boneBox);
        count++;
      }
      return count > 0 ? sum / count : 999;
    };

    const modes = [
      { useAnchor: false, mirror: false, score: evalMode(false, false) },
      { useAnchor: false, mirror: true,  score: evalMode(false, true) },
      { useAnchor: true,  mirror: false, score: evalMode(true, false) },
      { useAnchor: true,  mirror: true,  score: evalMode(true, true) }
    ];

    // Tie-breaker gentile (2mm): a parità di distanza, preferisce contact e lato coerente con isLeft
    modes.sort((a, b) => {
      const diff = a.score - b.score;
      if (Math.abs(diff) > 0.002) return diff;
      const penA = (a.useAnchor ? 0.001 : 0) + (a.mirror === isLeft ? 0 : 0.0015);
      const penB = (b.useAnchor ? 0.001 : 0) + (b.mirror === isLeft ? 0 : 0.0015);
      return penA - penB;
    });

    const bestMode = modes[0];
    useAnchorAsContact = bestMode.useAnchor;
    mirrorX = bestMode.mirror;

    // Controllo offset sistematico di cluster (es. coste copiate da template, ossa mano/piede o seni spostati)
    const rawPts = [];
    let outsideCount = 0;
    let avgDist = 0;
    const paddedBox = boneBox.clone().expandByScalar(0.012);
    const centroid = new THREE.Vector3();

    for (const it of itemsWithCoords) {
      const arr = (useAnchorAsContact && it.rawAnchor) ? it.rawAnchor : (it.rawContact || it.rawAnchor);
      if (!arr) continue;
      const p = new THREE.Vector3(mirrorX ? -arr[0] : arr[0], arr[1], arr[2]);
      rawPts.push(p);
      centroid.add(p);
      if (!paddedBox.containsPoint(p)) outsideCount++;
      avgDist += distPointToBox3(p, boneBox);
    }

    if (rawPts.length > 0) {
      centroid.divideScalar(rawPts.length);
      avgDist /= rawPts.length;
      if (isTemplate || (outsideCount / rawPts.length > 0.45 && avgDist > 0.014)) {
        clusterShift.copy(boneCenter).sub(centroid);
      }
    }
  }

  // Costruzione finale con snap BVH millimetrico sulla superficie reale dell'osso
  const resolvedItems = rawItems.map((it) => {
    const arr = (useAnchorAsContact && it.rawAnchor) ? it.rawAnchor : (it.rawContact || it.rawAnchor);
    let rawPt;
    if (arr) {
      rawPt = new THREE.Vector3(mirrorX ? -arr[0] : arr[0], arr[1], arr[2]).add(clusterShift);
      // Sicurezza individuale per ossa unilaterali (es. singolo punto con X sul lato opposto)
      if (isUnilateralBone) {
        const dOrig = distPointToBox3(rawPt, boneBox);
        const flipped = new THREE.Vector3(-rawPt.x, rawPt.y, rawPt.z);
        const dFlip = distPointToBox3(flipped, boneBox);
        if (dFlip + 0.012 < dOrig) {
          rawPt.copy(flipped);
        }
      }
    } else {
      rawPt = computeHeuristicLandmarkCoordinate(it, struct, boneBox, boneCenter, boneSize);
    }

    const snapped = getExactSnappedLandmarkPoint(rawPt, boneMesh, boneCenter);
    const P0 = snapped.contact;
    let faceNormal = snapped.normal;
    if (faceNormal.lengthSq() < 0.001) {
      faceNormal = P0.clone().sub(boneCenter).normalize();
    }

    const anchorDist = THREE.MathUtils.clamp(boneDiag * 0.22, 0.032, 0.11);
    const P1 = P0.clone().add(faceNormal.clone().multiplyScalar(anchorDist));

    return {
      id: it.id,
      name: it.name,
      name_it: it.name_it,
      name_la: it.name_la,
      name_en: it.name_en,
      description: it.description,
      contact: P0,
      anchor: P1,
      normal: faceNormal
    };
  });

  // Ordine alfabetico italiano pulito
  resolvedItems.sort((a, b) => a.name_it.localeCompare(b.name_it, 'it'));

  const result = {
    items: resolvedItems,
    box: boneBox,
    center: boneCenter,
    size: boneSize,
    diag: boneDiag
  };
  boneLandmarksCache.set(cacheKey, result);
  return result;
}

function openInspectionPanelForStructure(struct, customTitle = null, customDesc = null) {
  const panel = document.getElementById('inspection-panel');
  if (!panel) return;
  trackKofiStructureSelection();
  const meta = struct.meta || {};
  const isEn = getAppLang() === 'en';
  const namePrimary = customTitle || getLocalizedStructName(struct, struct.id.replace(/_/g, ' '));
  const nameSecondary = meta.name_la || (isEn ? meta.name_it : meta.name_en) || '';
  const sysKey = meta.system || struct.system || 'skeletal';
  const sysLabel = tApp(`sys_${sysKey}`) || state.systems[sysKey]?.label || sysKey;
  const region = meta.region || (isEn ? 'Human Body' : 'Torace / Corpo');

  document.getElementById('panel-title-it').textContent = namePrimary;
  document.getElementById('panel-title-la').textContent = nameSecondary;
  document.getElementById('panel-badge-system').textContent = sysLabel;
  document.getElementById('panel-badge-region').textContent = region;

  // Clinical Dossier Card Accent (v3.0: card scura elegante con accento laterale per sistema, mai accecante!)
  const heroCard = document.getElementById('panel-hero-card') || document.getElementById('bento-hero-card');
  if (heroCard) {
    const popColor = POP_COLORS[sysKey] || '#2dd4bf';
    heroCard.style.setProperty('--hero-accent', popColor);
    heroCard.style.backgroundColor = '';
    heroCard.style.color = '';
    heroCard.setAttribute('data-system', sysKey);
  }

  const muscleCard = document.getElementById('muscle-attachment-card');
  const attachmentDetails = document.getElementById('muscle-attachment-details');

  let oiData = null;
  if (sysKey === 'muscular') {
    const baseName = struct.id.replace(/\.[a-z]$/i, '');
    oiData = state.originsInsertions[struct.id] || state.originsInsertions[baseName];
    if (!oiData) {
      for (const k in state.originsInsertions) {
        if (struct.id.toLowerCase().startsWith(k.toLowerCase()) || k.toLowerCase().startsWith(baseName.toLowerCase())) {
          oiData = state.originsInsertions[k];
          break;
        }
      }
    }
  }

  const cleanAttachmentName = (raw) => (raw || '').replace(/\.(o|e|i)[0-9a-z]*$/i, '').replace(/_/g, ' ').trim();
  if (oiData && (oiData.origins.length > 0 || oiData.insertions.length > 0)) {
    muscleCard.style.display = 'block';
    let html = '';
    if (oiData.origins.length > 0) {
      const uniqOrig = [...new Map(oiData.origins.map(o => [cleanAttachmentName(o.object), o])).values()];
      html += `<div class="attachment-item-origin"><strong>● ${isEn ? 'Origins' : 'Origini'} (${oiData.origins.length}):</strong><br/>`;
      html += uniqOrig.map(o => `• ${cleanAttachmentName(o.object)} <small>(${o.actions.join(', ')})</small>`).slice(0, 4).join('<br/>');
      html += `</div>`;
    }
    if (oiData.insertions.length > 0) {
      const uniqIns = [...new Map(oiData.insertions.map(i => [cleanAttachmentName(i.object), i])).values()];
      html += `<div class="attachment-item-insertion" style="margin-top:6px;"><strong>● ${isEn ? 'Insertions' : 'Inserzioni'} (${oiData.insertions.length}):</strong><br/>`;
      html += uniqIns.map(i => `• ${cleanAttachmentName(i.object)} <small>(${i.actions.join(', ')})</small>`).slice(0, 4).join('<br/>');
      html += `</div>`;
    }
    attachmentDetails.innerHTML = html;
  } else {
    muscleCard.style.display = 'none';
  }

  const rawText = isEn
    ? `${namePrimary}${nameSecondary ? ` (${nameSecondary})` : ''} — Anatomical structure of the ${sysLabel} system (${region}). Consult the live English Wikipedia reference card above and use the 3D dissection tools (Isolate, Ghost, Hide, Landmarks) to inspect its topography and relations.`
    : ((customDesc && customDesc.trim().length > 0)
        ? customDesc
        : ((meta.description && meta.description.trim().length > 0)
            ? meta.description
            : `Struttura anatomica: ${namePrimary}. Fa parte del sistema ${sysLabel} nel distretto di ${region}.`));

  populateAnastasiAccordion(rawText, namePrimary, sysKey, region);

  // Collega dinamicamente la voce ufficiale Wikipedia (IT con fallback EN)
  const wikiCard = document.getElementById('panel-wiki-card');
  if (wikiCard) {
    renderWikipediaBox(wikiCard, {
      nameIt: namePrimary,
      nameLa: meta.name_la || '',
      nameEn: meta.name_en || struct.id,
      contextHint: 'anatomia'
    });
  }

  const landmarksCard = document.getElementById('landmarks-card');
  if (sysKey === 'muscular') {
    if (landmarksCard) landmarksCard.style.display = 'none';
    if (muscleCard) muscleCard.style.display = 'block';
  } else if (sysKey === 'skeletal') {
    if (muscleCard) muscleCard.style.display = 'none';
    populateLandmarksForStructure(struct);
  } else {
    if (muscleCard) muscleCard.style.display = 'none';
    if (landmarksCard) landmarksCard.style.display = 'none';
  }

  updateHollowOrganControls(struct);
  updateBreadcrumb(struct, customTitle);

  // Controllo Gerarchia d'Organo (Intero Organo vs Singola Parte)
  const organ = state.structureToOrgan.get(struct) || (appState.selectedMesh && state.meshToOrgan.get(appState.selectedMesh));
  const organBox = document.getElementById('organ-isolation-box');
  if (organBox) {
    if (organ) {
      organBox.style.display = 'block';
      const organTitle = document.getElementById('organ-box-title');
      if (organTitle) {
        const organName = getAppLang() === 'en' ? (organ.name_en || organ.id || organ.name_it) : organ.name_it;
        organTitle.textContent = `${getAppLang() === 'en' ? 'Organ' : 'Organo'}: ${organName}`;
      }
      const btnWhole = document.getElementById('btn-isolate-whole-organ');
      const btnSub = document.getElementById('btn-isolate-subpart');
      if (appState.isIsolated) {
        if (appState.isolatedOrgan) {
          btnWhole?.classList.add('active');
          btnSub?.classList.remove('active');
        } else {
          btnWhole?.classList.remove('active');
          btnSub?.classList.add('active');
        }
      } else {
        btnWhole?.classList.remove('active');
        btnSub?.classList.remove('active');
      }
    } else {
      organBox.style.display = 'none';
    }
  }

  // Pannello Sovrapposizioni su Oggetto Isolato
  const overlaysBox = document.getElementById('isolated-overlays-box');
  if (overlaysBox) {
    overlaysBox.style.display = appState.isIsolated ? 'block' : 'none';
  }

  panel.classList.add('open');
  document.body.classList.add('panel-open');
}

// --- 3D LANDMARK POINTER & ANATOMICAL CALLOUTS (PIN 3D + LINEA SVG + BADGE SCHERMO) ---
let _bonePinsVisible = false;

function createLandmarkPointer() {
  const group = new THREE.Group();
  group.name = 'LandmarkPointerGroup';
  group.renderOrder = 999;

  // Nucleo 3D luminoso ancorato sulla superficie ossea
  const coreGeo = new THREE.SphereGeometry(1, 20, 20);
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xFFD43B,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    opacity: 1.0
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.renderOrder = 1001;
  group.add(core);

  // Anello esterno ad alto contrasto (orientato sempre verso la camera)
  const haloGeo = new THREE.RingGeometry(1.42, 2.05, 32);
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xA855F7,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    opacity: 0.95
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.name = 'LandmarkPointerHalo';
  halo.renderOrder = 1000;
  group.add(halo);

  // Bordo bianco sottile per staccare sempre su osso giallo/chiaro e sfondo scuro
  const rimGeo = new THREE.RingGeometry(1.05, 1.42, 32);
  const rimMat = new THREE.MeshBasicMaterial({
    color: 0xFFFFFF,
    side: THREE.DoubleSide,
    depthTest: false,
    depthWrite: false,
    transparent: true,
    opacity: 0.95
  });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.name = 'LandmarkPointerRim';
  rim.renderOrder = 1000;
  group.add(rim);

  group.visible = false;
  return group;
}

function ensureLandmarkPointer() {
  if (!state.landmarkPointer) {
    state.landmarkPointer = createLandmarkPointer();
    if (scene) scene.add(state.landmarkPointer);
  }
  return state.landmarkPointer;
}

const _tmpTagProj = new THREE.Vector3();

function clearActiveLandmarkSvg() {
  const grp = document.getElementById('active-landmark-svg-group');
  if (grp) grp.innerHTML = '';
}

function ensureActiveLandmarkSvgElements() {
  const grp = document.getElementById('active-landmark-svg-group');
  if (!grp) return null;
  let line = grp.querySelector('#active-landmark-svg-line');
  let ring = grp.querySelector('#active-landmark-svg-ring');
  let dot = grp.querySelector('#active-landmark-svg-dot');

  if (!line) {
    line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    line.setAttribute('id', 'active-landmark-svg-line');
    line.setAttribute('class', 'active-landmark-svg-line');
    grp.appendChild(line);
  }
  if (!ring) {
    ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    ring.setAttribute('id', 'active-landmark-svg-ring');
    ring.setAttribute('class', 'active-landmark-svg-ring');
    ring.setAttribute('r', '9');
    grp.appendChild(ring);
  }
  if (!dot) {
    dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('id', 'active-landmark-svg-dot');
    dot.setAttribute('class', 'active-landmark-svg-dot');
    dot.setAttribute('r', '4.2');
    grp.appendChild(dot);
  }
  return { line, ring, dot };
}

function updateLandmarkFloatingTag() {
  const tag = document.getElementById('landmark-floating-tag');
  const activeGrp = document.getElementById('active-landmark-svg-group');

  if (!state.activeLandmarkCoord) {
    if (tag && tag.style.display !== 'none') tag.style.display = 'none';
    if (activeGrp && activeGrp.style.display !== 'none') activeGrp.style.display = 'none';
    if (state.landmarkPointer) state.landmarkPointer.visible = false;
    return;
  }

  // Aggiorna posizione, scala chirurgica proporzionale alla distanza e billboard del pin 3D
  const ptr = ensureLandmarkPointer();
  ptr.position.copy(state.activeLandmarkCoord);
  ptr.visible = true;
  const distToCam = camera.position.distanceTo(state.activeLandmarkCoord);
  const pinScale = THREE.MathUtils.clamp(distToCam * 0.0062, 0.0012, 0.0085);
  ptr.scale.setScalar(pinScale);
  const halo = ptr.getObjectByName('LandmarkPointerHalo');
  const rim = ptr.getObjectByName('LandmarkPointerRim');
  if (halo) halo.quaternion.copy(camera.quaternion);
  if (rim) rim.quaternion.copy(camera.quaternion);

  // Proietta esattamente il punto 3D di contatto sulla superficie ossea (ZERO offset in aria!)
  _tmpTagProj.copy(state.activeLandmarkCoord).project(camera);

  if (_tmpTagProj.z > 1) {
    if (tag && tag.style.display !== 'none') tag.style.display = 'none';
    if (activeGrp) activeGrp.style.display = 'none';
    return;
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const x0 = (_tmpTagProj.x * 0.5 + 0.5) * vw;
  const y0 = (-(_tmpTagProj.y * 0.5) + 0.5) * vh;

  if (tag) {
    if (tag.style.display !== 'flex') tag.style.display = 'flex';
    const tagW = tag.offsetWidth || 180;
    const tagH = tag.offsetHeight || 30;
    const panelOpen = document.body.classList.contains('panel-open');
    const rightLimit = panelOpen ? Math.max(260, vw - 404) : (vw - 18);

    // Scegli lato libero del viewport (evita sempre il pannello destro!)
    const placeLeft = (x0 + 36 + tagW > rightLimit);
    let tx = placeLeft ? (x0 - 36 - tagW) : (x0 + 36);
    let ty = y0 - 36 - tagH * 0.5;
    if (ty < 70) ty = y0 + 26;

    tx = THREE.MathUtils.clamp(tx, 76, Math.max(76, rightLimit - tagW));
    ty = THREE.MathUtils.clamp(ty, 68, vh - 96 - tagH);

    tag.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;

    // Aggiorna linea guida SVG dal punto osseo (x0, y0) al bordo esatto del badge
    const svgEls = ensureActiveLandmarkSvgElements();
    if (svgEls && activeGrp) {
      activeGrp.style.display = 'block';
      const anchorX = placeLeft ? (tx + tagW) : tx;
      const anchorY = ty + tagH * 0.5;
      const elbowX = x0 + (anchorX >= x0 ? 18 : -18);
      svgEls.line.setAttribute(
        'points',
        `${x0.toFixed(1)},${y0.toFixed(1)} ${elbowX.toFixed(1)},${anchorY.toFixed(1)} ${anchorX.toFixed(1)},${anchorY.toFixed(1)}`
      );
      svgEls.ring.setAttribute('cx', x0.toFixed(1));
      svgEls.ring.setAttribute('cy', y0.toFixed(1));
      svgEls.dot.setAttribute('cx', x0.toFixed(1));
      svgEls.dot.setAttribute('cy', y0.toFixed(1));
    }
  }
}

function computeHeuristicLandmarkCoordinate(subpart, struct, box, center, size) {
  const n = ((subpart.id || '') + ' ' + (subpart.name_it || '') + ' ' + (subpart.name_la || '') + ' ' + (subpart.name_en || '')).toLowerCase();
  const offset = new THREE.Vector3(0, 0, 0);

  if (n.includes('head') || n.includes('capo') || n.includes('testa') || n.includes('superior') || n.includes('superiore') || n.includes('trochanter major') || n.includes('grande trocantere') || n.includes('fovea')) {
    offset.y = size.y * 0.38;
  } else if (n.includes('neck') || n.includes('collo') || n.includes('trochanter minor') || n.includes('piccolo trocantere') || n.includes('tubercolo') || n.includes('tubercle')) {
    offset.y = size.y * 0.25;
  } else if (n.includes('condyl') || n.includes('condilo') || n.includes('inferior') || n.includes('inferiore') || n.includes('distal') || n.includes('distale') || n.includes('base') || n.includes('malleol') || n.includes('malleolo')) {
    offset.y = -size.y * 0.38;
  } else if (n.includes('epicondyl') || n.includes('epicondilo')) {
    offset.y = -size.y * 0.32;
  }

  const isRight = (struct.id || '').toLowerCase().endsWith('.r') || center.x < 0;
  const medialSign = isRight ? 1 : -1;

  if (n.includes('medial') || n.includes('mediale') || n.includes('head') || n.includes('testa') || n.includes('fovea')) {
    offset.x = size.x * 0.32 * medialSign;
  } else if (n.includes('lateral') || n.includes('laterale') || n.includes('trochanter major') || n.includes('grande trocantere')) {
    offset.x = -size.x * 0.32 * medialSign;
  }

  if (n.includes('anterior') || n.includes('anteriore') || n.includes('patellar') || n.includes('patellare') || n.includes('trochlea')) {
    offset.z = size.z * 0.35;
  } else if (n.includes('posterior') || n.includes('posteriore') || n.includes('linea aspera') || n.includes('aspra') || n.includes('intercondyl') || n.includes('fossa') || n.includes('trochanter minor') || n.includes('piccolo trocantere')) {
    offset.z = -size.z * 0.35;
  }

  return center.clone().add(offset);
}

function computeLandmarkCoordinate(subpart, struct) {
  const resolved = resolveAlignedLandmarksForBone(struct);
  if (resolved && resolved.items.length > 0) {
    const targetId = (subpart.id || '').toLowerCase();
    const targetIt = normBoneKey(subpart.name_it || '');
    const targetName = normBoneKey(subpart.name || subpart.name_en || '');
    const match = resolved.items.find(it =>
      it.id.toLowerCase() === targetId ||
      (targetIt && normBoneKey(it.name_it) === targetIt) ||
      (targetName && normBoneKey(it.name_en || it.name) === targetName)
    );
    if (match) return match.contact.clone();
  }

  const mesh = struct.meshes && struct.meshes[0];
  if (!mesh) return new THREE.Vector3(0, 1, 0);
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const box = new THREE.Box3().copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  const rawPt = computeHeuristicLandmarkCoordinate(subpart, struct, box, center, size);
  return getExactSnappedLandmarkPoint(rawPt, mesh, center).contact;
}

function syncBonePinsToggleUI() {
  const btn = document.getElementById('btn-toggle-bone-pins');
  if (!btn) return;
  btn.classList.toggle('active', _bonePinsVisible);
  btn.setAttribute('aria-pressed', _bonePinsVisible ? 'true' : 'false');
  const lbl = btn.querySelector('.pin-toggle-state');
  if (lbl) lbl.textContent = _bonePinsVisible ? 'ON' : 'OFF';
}

function populateLandmarksForStructure(struct) {
  const card = document.getElementById('landmarks-card');
  const list = document.getElementById('landmarks-list');
  const countBadge = document.getElementById('landmarks-count');
  const filterWrap = document.getElementById('landmarks-filter-wrap');
  const filterInput = document.getElementById('landmarks-filter-input');
  const pinsBtn = document.getElementById('btn-toggle-bone-pins');
  if (!card || !list) return;

  list.innerHTML = '';

  if (!struct || struct.system !== 'skeletal') {
    card.style.display = 'none';
    return;
  }

  const resolved = resolveAlignedLandmarksForBone(struct);
  const matched = resolved.items || [];

  if (matched.length === 0) {
    card.style.display = 'none';
    return;
  }

  card.style.display = 'block';
  const isEn = getAppLang() === 'en';
  if (countBadge) {
    countBadge.textContent = isEn
      ? (matched.length === 1 ? '1 landmark' : `${matched.length} landmarks`)
      : (matched.length === 1 ? '1 repere' : `${matched.length} reperi`);
  }

  // Configura pulsante "Pin 3D" nella card (attiva/disattiva tutti i pin sull'osso selezionato)
  if (pinsBtn) {
    _bonePinsVisible = appState.isIsolated && activeLeaderCallouts.length > 0;
    syncBonePinsToggleUI();
    pinsBtn.onclick = (e) => {
      e.stopPropagation();
      _bonePinsVisible = !_bonePinsVisible;
      if (_bonePinsVisible) {
        showIsolatedLeaderLines(struct);
        const boneDisp = getLocalizedStructName(struct, struct.id);
        showToast(getAppLang() === 'en' ? `3D Pins enabled on ${boneDisp}` : `Pin 3D attivati su ${boneDisp}`);
      } else {
        clearIsolatedLeaderLines();
        showToast(getAppLang() === 'en' ? '3D Pins hidden' : 'Pin 3D nascosti');
      }
      syncBonePinsToggleUI();
      wakeRenderLoop(25);
    };
  }

  const renderButtons = (queryText = '') => {
    list.innerHTML = '';
    const q = queryText.trim().toLowerCase();
    // Sinonimi comuni di ricerca anatomica (es. "foro" -> trova anche "forame" / "foramen")
    const altQueries = [q];
    if (q === 'foro' || q.startsWith('foro ')) altQueries.push(q.replace(/^foro/, 'foram'));
    if (q === 'fori') altQueries.push('foram');
    const filtered = q
      ? matched.filter(sub => {
          const hay = `${sub.name_it || ''} ${sub.name_la || ''} ${sub.name_en || ''}`.toLowerCase();
          return altQueries.some(term => term && hay.includes(term));
        })
      : matched;

    if (filtered.length === 0) {
      const emptyEl = document.createElement('div');
      emptyEl.className = 'landmarks-empty';
      emptyEl.textContent = getAppLang() === 'en' ? 'No landmarks match this filter.' : 'Nessun rilievo corrispondente al filtro.';
      list.appendChild(emptyEl);
      return;
    }

    const activeId = state.activeLandmarkSubpart?.id || null;

    filtered.forEach(sub => {
      const isSelected = activeId && sub.id === activeId;
      const lmPrimary = getAppLang() === 'en' ? (sub.name_en || sub.name || sub.name_it) : sub.name_it;
      const btnEl = document.createElement('button');
      btnEl.type = 'button';
      btnEl.className = `landmark-item-btn${isSelected ? ' active' : ''}`;
      btnEl.setAttribute('data-landmark-id', sub.id);
      btnEl.title = lmPrimary;
      btnEl.innerHTML = `
        <span class="landmark-btn-icon" aria-hidden="true">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.4 7 11.5 7.3 11.8a1 1 0 0 0 1.4 0C13 21.5 20 15.4 20 10a8 8 0 0 0-8-8Z"/></svg>
        </span>
        <span class="landmark-btn-text">
          <span class="landmark-item-name">${lmPrimary}</span>
          ${sub.name_la ? `<span class="landmark-item-la">${sub.name_la}</span>` : ''}
        </span>
        <span class="landmark-btn-cta">${isSelected ? tApp('lm_active') : tApp('lm_show')}</span>
      `;

      btnEl.addEventListener('click', (e) => {
        e.stopPropagation();
        list.querySelectorAll('.landmark-item-btn').forEach(b => {
          b.classList.remove('active');
          const cta = b.querySelector('.landmark-btn-cta');
          if (cta) cta.textContent = tApp('lm_show');
        });
        btnEl.classList.add('active');
        const cta = btnEl.querySelector('.landmark-btn-cta');
        if (cta) cta.textContent = tApp('lm_active');
        focusLandmark(sub, struct);
      });

      list.appendChild(btnEl);
    });
  };

  if (filterWrap && filterInput) {
    filterInput.value = '';
    if (matched.length > 7) {
      filterWrap.style.display = 'block';
      filterInput.oninput = () => renderButtons(filterInput.value);
    } else {
      filterWrap.style.display = 'none';
      filterInput.oninput = null;
    }
  }

  renderButtons('');
}

function focusLandmark(subpart, struct) {
  if (!subpart || !struct) return;
  pushHistoryState(`Repere: ${subpart.name_it || subpart.name}`);

  // Risolvi dal motore allineato per questa specifica mesh ossea (sinistra o destra!)
  const resolved = resolveAlignedLandmarksForBone(struct);
  let matchedItem = null;
  if (resolved && resolved.items.length > 0) {
    const tId = (subpart.id || '').toLowerCase();
    const tIt = normBoneKey(subpart.name_it || '');
    const tEn = normBoneKey(subpart.name_en || subpart.name || '');
    matchedItem = resolved.items.find(it =>
      it.id.toLowerCase() === tId ||
      (tIt && normBoneKey(it.name_it) === tIt) ||
      (tEn && normBoneKey(it.name_en || it.name) === tEn)
    );
  }

  const finalSub = matchedItem || subpart;
  const targetCoord = (matchedItem && matchedItem.contact)
    ? matchedItem.contact.clone()
    : computeLandmarkCoordinate(subpart, struct);
  const faceNormal = (matchedItem && matchedItem.normal && matchedItem.normal.lengthSq() > 0.01)
    ? matchedItem.normal.clone().normalize()
    : targetCoord.clone().sub(resolved.center || new THREE.Vector3(0, 1, 0)).normalize();

  const cleanTitle = cleanLandmarkDisplayName(
    getAppLang() === 'en' ? (finalSub.name_en || finalSub.name || finalSub.name_it || finalSub.id) : (finalSub.name_it || finalSub.name || finalSub.id)
  );
  const cleanLa = cleanLandmarkDisplayName(finalSub.name_la || '');

  state.activeLandmarkSubpart = finalSub;
  state.activeLandmarkCoord = targetCoord;

  // Surface Zone Highlighting proporzionato alle dimensioni reali dell'osso
  setSurfaceZoneHighlight(targetCoord, cleanTitle, resolved.diag || 0.25);

  // Badge fluttuante ancorato con linea guida SVG al punto esatto 3D
  const tag = document.getElementById('landmark-floating-tag');
  if (tag) {
    tag.innerHTML = `<span class="tag-pin-dot"></span><span class="tag-pin-label">${cleanTitle}</span>`;
    tag.style.display = 'flex';
  }

  // Sincronizza stato attivo nei pulsanti lista e nei callout 3D multipli
  const list = document.getElementById('landmarks-list');
  if (list) {
    list.querySelectorAll('.landmark-item-btn').forEach(b => {
      const isMatch = b.getAttribute('data-landmark-id') === finalSub.id;
      b.classList.toggle('active', isMatch);
      const cta = b.querySelector('.landmark-btn-cta');
      if (cta) cta.textContent = isMatch ? tApp('lm_active') : tApp('lm_show');
    });
  }
  activeLeaderCallouts.forEach(c => {
    const isMatch = c.subpart && c.subpart.id === finalSub.id;
    c.element?.classList.toggle('active', isMatch);
    c.svgPin?.classList.toggle('active', isMatch);
  });

  // Aggiorna scheda ispezione (Clinical Dossier dark card + Wikipedia dinamica!)
  const titleItEl = document.getElementById('panel-title-it');
  const titleLaEl = document.getElementById('panel-title-la');
  if (titleItEl) titleItEl.textContent = cleanTitle;
  if (titleLaEl) titleLaEl.textContent = cleanLa;

  const heroCard = document.getElementById('panel-hero-card');
  if (heroCard) {
    const sysKey = struct.system || 'skeletal';
    heroCard.style.setProperty('--hero-accent', POP_COLORS[sysKey] || '#2dd4bf');
    heroCard.style.backgroundColor = '';
    heroCard.style.color = '';
  }

  const isEnLm = getAppLang() === 'en';
  const parentBoneDisp = getLocalizedStructName(struct, struct.id);
  const rawText = (!isEnLm && (finalSub.description || state.structures[finalSub.id]?.description)) ||
    (isEnLm
      ? `${cleanTitle}${cleanLa ? ` (${cleanLa})` : ''} is an osteological landmark of ${parentBoneDisp}.`
      : `${cleanTitle}${cleanLa ? ` (${cleanLa})` : ''} è un punto di repere osseo di: ${parentBoneDisp}.`);
  populateAnastasiAccordion(rawText, cleanTitle, struct.system || 'skeletal', struct.meta?.region || (isEnLm ? 'Human Body' : 'Corpo Umano'));

  const wikiCard = document.getElementById('panel-wiki-card');
  if (wikiCard) {
    renderWikipediaBox(wikiCard, {
      nameIt: cleanTitle,
      nameLa: cleanLa,
      nameEn: finalSub.name_en || finalSub.name || '',
      contextHint: 'anatomia'
    });
  }

  updateBreadcrumb(struct, cleanTitle);
  document.getElementById('inspection-panel')?.classList.add('open');
  document.body.classList.add('panel-open');

  // Inquadratura intelligente sul lato ESTERNO del repere (così non finisce mai dietro l'osso!)
  const boneDiag = resolved.diag || 0.25;
  const distance = THREE.MathUtils.clamp(boneDiag * 0.72, 0.11, 0.44);
  const currentViewDir = camera.position.clone().sub(targetCoord).normalize();
  const camDir = faceNormal.clone();

  if (camDir.lengthSq() < 0.01) {
    camDir.copy(currentViewDir);
  } else if (camDir.dot(currentViewDir) >= 0.35) {
    // Già sul lato giusto: blend morbido con vista corrente
    camDir.lerp(currentViewDir, 0.5).normalize();
  } else {
    // Lato opposto: ruota la camera verso la normale esterna con lieve elevazione
    camDir.add(new THREE.Vector3(0, 0.14, 0)).normalize();
  }

  const camPos = targetCoord.clone().add(camDir.multiplyScalar(distance));
  animateCameraTo(targetCoord, distance, camPos);

  updateLandmarkFloatingTag();
  _forceLabelUpdate = true;
  wakeRenderLoop(50);

  showToast(getAppLang() === 'en' ? `Landmark: ${cleanTitle}` : `Repere: ${cleanTitle}`);
}

function hideLandmarkPointer() {
  if (state.landmarkPointer) {
    state.landmarkPointer.visible = false;
  }
  state.activeLandmarkCoord = null;
  state.activeLandmarkSubpart = null;
  clearActiveLandmarkSvg();
  const activeGrp = document.getElementById('active-landmark-svg-group');
  if (activeGrp) activeGrp.style.display = 'none';
  const tag = document.getElementById('landmark-floating-tag');
  if (tag) tag.style.display = 'none';
}

// --- HISTORY & UNDO SYSTEM (TASTO INDIETRO) ---
function pushHistoryState(actionDesc) {
  if (!scene || !camera || !controls) return;

  const snapshot = {
    desc: actionDesc,
    cameraPos: camera.position.clone(),
    cameraTarget: controls.target.clone(),
    selectedStructId: state.selectedStructure ? state.selectedStructure.id : null,
    activeLandmark: state.activeLandmarkSubpart ? { ...state.activeLandmarkSubpart } : null,
    activeLandmarkCoord: state.activeLandmarkCoord ? state.activeLandmarkCoord.clone() : null,
    hiddenMeshes: []
  };

  scene.traverse(child => {
    if (child.isMesh && !child.visible) {
      snapshot.hiddenMeshes.push(child);
    }
  });

  state.historyStack.push(snapshot);
  if (state.historyStack.length > 25) {
    state.historyStack.shift();
  }
}

function undoLastAction() {
  if (!state.historyStack || state.historyStack.length === 0) {
    showToast("Nessuna azione precedente da annullare");
    return;
  }

  const prev = state.historyStack.pop();

  // 1. Restore hidden / visible meshes
  const hiddenSet = new Set(prev.hiddenMeshes);
  scene.traverse(child => {
    if (child.isMesh) {
      child.visible = !hiddenSet.has(child);
    }
  });

  // 2. Restore selection first (selectStructure clears old pointers)
  if (prev.selectedStructId) {
    const struct = state.structuresRegistry.get(prev.selectedStructId);
    if (struct) {
      selectStructure(struct);
    }
  } else {
    if (skullStudio && skullStudio.active) {
      skullStudio.clearSelection();
    } else {
      deselectObject();
    }
  }

  // 3. Restore landmark pointer after selection
  if (prev.activeLandmark && prev.activeLandmarkCoord && prev.selectedStructId) {
    const parentStruct = state.structuresRegistry.get(prev.selectedStructId);
    if (parentStruct) {
      state.activeLandmarkSubpart = prev.activeLandmark;
      state.activeLandmarkCoord = prev.activeLandmarkCoord;
      const cleanName = cleanLandmarkDisplayName(prev.activeLandmark.name_it || prev.activeLandmark.name || '');
      const tag = document.getElementById('landmark-floating-tag');
      if (tag) {
        tag.innerHTML = `<span class="tag-pin-dot"></span><span class="tag-pin-label">${cleanName}</span>`;
        tag.style.display = 'flex';
      }
      setSurfaceZoneHighlight(prev.activeLandmarkCoord, cleanName);
      updateLandmarkFloatingTag();
    }
  } else {
    hideLandmarkPointer();
  }

  // 4. Restore camera
  animateCameraTo(prev.cameraTarget, prev.cameraPos.distanceTo(prev.cameraTarget), prev.cameraPos);

  showToast(`Indietro: ${prev.desc || 'Ripristinato stato'}`);
}

// --- 3D LEADER LINES & ISOLATED ANATOMICAL CALLOUTS (SVG OVERLAY + ANCORA 3D) ---
let activeLeaderCallouts = [];

function clearIsolatedLeaderLines() {
  const container = document.getElementById('leader-callouts-container');
  if (container) container.innerHTML = '';

  const isoGroup = document.getElementById('isolated-landmarks-svg-group');
  if (isoGroup) {
    isoGroup.innerHTML = '';
  } else {
    const svgOverlay = document.getElementById('landmarks-svg-overlay');
    if (svgOverlay) {
      svgOverlay.querySelectorAll('.landmark-svg-line, .landmark-svg-pin').forEach(n => n.remove());
    }
  }

  activeLeaderCallouts = [];
  _bonePinsVisible = false;
  syncBonePinsToggleUI();
}

function showIsolatedLeaderLines(struct) {
  clearIsolatedLeaderLines();
  if (!struct || !struct.meshes || struct.meshes.length === 0) return;
  if (struct.system !== 'skeletal') return;

  const resolved = resolveAlignedLandmarksForBone(struct);
  if (!resolved || !resolved.items || resolved.items.length === 0) return;

  // Seleziona fino a 12 reperi ben distribuiti nello spazio 3D (evita sovraffollamento)
  const allItems = resolved.items;
  const maxPins = 12;
  const landmarksToRender = [];
  if (allItems.length <= maxPins) {
    landmarksToRender.push(...allItems);
  } else {
    // Campionamento spaziale greedy (Farthest Point Sampling) così i pin coprono tutto l'osso!
    const chosen = [allItems[0]];
    const remaining = allItems.slice(1);
    while (chosen.length < maxPins && remaining.length > 0) {
      let bestIdx = 0;
      let bestMinDist = -1;
      for (let i = 0; i < remaining.length; i++) {
        let minD = Infinity;
        for (let j = 0; j < chosen.length; j++) {
          const d = remaining[i].contact.distanceToSquared(chosen[j].contact);
          if (d < minD) minD = d;
        }
        if (minD > bestMinDist) {
          bestMinDist = minD;
          bestIdx = i;
        }
      }
      chosen.push(remaining.splice(bestIdx, 1)[0]);
    }
    landmarksToRender.push(...chosen);
  }

  const container = document.getElementById('leader-callouts-container');
  const svgParent = document.getElementById('isolated-landmarks-svg-group') || document.getElementById('landmarks-svg-overlay');

  landmarksToRender.forEach((lm) => {
    const P0 = lm.contact;
    const P1 = lm.anchor;
    const normal = lm.normal;
    const title = lm.name_it || lm.name;

    let svgLine = null;
    let svgPin = null;

    if (svgParent) {
      svgLine = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      svgLine.setAttribute('class', 'landmark-svg-line');
      svgParent.appendChild(svgLine);

      svgPin = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      svgPin.setAttribute('class', 'landmark-svg-pin');
      svgPin.setAttribute('r', '4.2');
      svgParent.appendChild(svgPin);
    }

    let pill = null;
    if (container) {
      pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'leader-callout-pill';
      pill.innerHTML = `<span class="callout-dot"></span><span>${title}</span>`;
      container.appendChild(pill);
    }

    const selectThisLandmark = (e) => {
      e.stopPropagation();
      focusLandmark(lm, struct);
    };

    pill?.addEventListener('click', selectThisLandmark);
    svgPin?.addEventListener('click', selectThisLandmark);

    activeLeaderCallouts.push({
      element: pill,
      svgPin: svgPin,
      svgLine: svgLine,
      anchorPoint: P1,
      surfacePoint: P0,
      normal: normal,
      subpart: lm
    });
  });

  _bonePinsVisible = activeLeaderCallouts.length > 0;
  syncBonePinsToggleUI();
  _forceLabelUpdate = true;
  updateLeaderCalloutPositions();
}

// --- MODULO 4: PROIEZIONE 2D ANTI-SOVRAPPOSIZIONE & SOFT BACKFACE DIMMING ---
const _lastCameraMatrix = new THREE.Matrix4();
let _cameraMovedThisFrame = true;
let _forceLabelUpdate = true;
const _tmpSurfaceToCam = new THREE.Vector3();
const _tmpContactProj = new THREE.Vector3();
const _tmpAnchorProj = new THREE.Vector3();
const _defaultNormal = new THREE.Vector3(0, 1, 0);

function updateLeaderCalloutPositions() {
  if (activeLeaderCallouts.length === 0) return;
  if (!_cameraMovedThisFrame && !_forceLabelUpdate) return;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const widthHalf = vw * 0.5;
  const heightHalf = vh * 0.5;
  const camPos = camera.position;
  const panelOpen = document.body.classList.contains('panel-open');
  const rightSafe = panelOpen ? Math.max(260, vw - 404) : (vw - 20);
  const activeId = state.activeLandmarkSubpart?.id || null;

  // 1. Proietta tutti i pin visibili e calcola lato/visibilità
  const frontEntries = [];

  for (let i = 0; i < activeLeaderCallouts.length; i++) {
    const item = activeLeaderCallouts[i];
    const surfacePt = item.surfacePoint;
    const anchorPt = item.anchorPoint;
    const normal = item.normal || _defaultNormal;
    const isActive = activeId && item.subpart && item.subpart.id === activeId;

    _tmpContactProj.copy(surfacePt).project(camera);
    _tmpAnchorProj.copy(anchorPt).project(camera);

    if (_tmpContactProj.z > 1 || _tmpAnchorProj.z > 1) {
      if (item.element) {
        item.element.style.opacity = '0';
        item.element.style.pointerEvents = 'none';
      }
      if (item.svgPin) item.svgPin.style.display = 'none';
      if (item.svgLine) item.svgLine.style.display = 'none';
      continue;
    }

    const x0 = (_tmpContactProj.x * widthHalf) + widthHalf;
    const y0 = -(_tmpContactProj.y * heightHalf) + heightHalf;
    const x1Raw = (_tmpAnchorProj.x * widthHalf) + widthHalf;
    const y1Raw = -(_tmpAnchorProj.y * heightHalf) + heightHalf;

    _tmpSurfaceToCam.subVectors(camPos, surfacePt).normalize();
    const dot = normal.dot(_tmpSurfaceToCam);

    // Il repere attivo viene già mostrato dal tag principale #landmark-floating-tag:
    // teniamo il pin SVG evidenziato senza duplicare la pillola sovrapposta.
    if (isActive) {
      if (item.element) {
        item.element.style.opacity = '0';
        item.element.style.pointerEvents = 'none';
      }
      if (item.svgLine) item.svgLine.style.display = 'none';
      if (item.svgPin) {
        item.svgPin.setAttribute('cx', x0.toFixed(1));
        item.svgPin.setAttribute('cy', y0.toFixed(1));
        item.svgPin.style.display = 'block';
        item.svgPin.style.opacity = '1';
      }
      continue;
    }

    // Back-facing: invece di sparire di colpo, mostra un puntino tenue sul retro dell'osso!
    if (dot < -0.05) {
      if (item.element) {
        item.element.style.opacity = '0';
        item.element.style.pointerEvents = 'none';
      }
      if (item.svgLine) item.svgLine.style.display = 'none';
      if (item.svgPin) {
        item.svgPin.setAttribute('cx', x0.toFixed(1));
        item.svgPin.setAttribute('cy', y0.toFixed(1));
        item.svgPin.style.display = 'block';
        item.svgPin.style.opacity = '0.28';
      }
      continue;
    }

    const pillW = (item.element && item.element.offsetWidth) || 120;
    const sideRight = (x1Raw >= x0) && (x0 + 28 + pillW < rightSafe);
    const tx = sideRight
      ? THREE.MathUtils.clamp(Math.max(x1Raw, x0 + 24), 76, rightSafe - pillW)
      : THREE.MathUtils.clamp(Math.min(x1Raw - pillW, x0 - 24 - pillW), 76, Math.max(76, rightSafe - pillW));
    const ty = THREE.MathUtils.clamp(y1Raw, 76, vh - 126);

    frontEntries.push({
      item,
      x0,
      y0,
      tx,
      ty,
      pillW,
      sideRight,
      dot
    });
  }

  // 2. Anti-sovrapposizione verticale per lato (sinistra / destra), evitando anche il tag attivo
  const activeTag = document.getElementById('landmark-floating-tag');
  const activeRect = (activeTag && activeTag.style.display !== 'none') ? activeTag.getBoundingClientRect() : null;
  const separateColumn = (list) => {
    list.sort((a, b) => a.ty - b.ty);
    const minGap = 30;
    for (let i = 0; i < list.length; i++) {
      if (activeRect && activeRect.width > 0) {
        const horizOverlap = !(list[i].tx + list[i].pillW < activeRect.left - 6 || list[i].tx > activeRect.right + 6);
        const activeMidY = (activeRect.top + activeRect.bottom) * 0.5;
        if (horizOverlap && Math.abs(list[i].ty - activeMidY) < 28) {
          list[i].ty = (list[i].ty >= activeMidY) ? (activeRect.bottom + 18) : (activeRect.top - 18);
        }
      }
      if (i > 0 && list[i].ty - list[i - 1].ty < minGap) {
        list[i].ty = Math.min(vh - 120, list[i - 1].ty + minGap);
      }
    }
  };
  separateColumn(frontEntries.filter(e => e.sideRight));
  separateColumn(frontEntries.filter(e => !e.sideRight));

  // 3. Disegna linee spezzate, pin e pillole con GPU transform
  for (let i = 0; i < frontEntries.length; i++) {
    const { item, x0, y0, tx, ty, pillW, sideRight, dot } = frontEntries[i];
    const anchorX = sideRight ? tx : (tx + pillW);
    const elbowX = x0 + (sideRight ? 14 : -14);
    const softOpacity = dot < 0.15 ? '0.68' : '1';

    if (item.svgLine) {
      item.svgLine.setAttribute('points', `${x0.toFixed(1)},${y0.toFixed(1)} ${elbowX.toFixed(1)},${ty.toFixed(1)} ${anchorX.toFixed(1)},${ty.toFixed(1)}`);
      item.svgLine.style.display = 'block';
      item.svgLine.style.opacity = softOpacity;
    }

    if (item.svgPin) {
      item.svgPin.setAttribute('cx', x0.toFixed(1));
      item.svgPin.setAttribute('cy', y0.toFixed(1));
      item.svgPin.style.display = 'block';
      item.svgPin.style.opacity = softOpacity;
    }

    if (item.element) {
      item.element.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) translateY(-50%)`;
      item.element.style.opacity = softOpacity;
      item.element.style.pointerEvents = 'auto';
    }
  }
}

// --- ADVANCED ACTIONS ---
function isolateSelected() {
  if (!appState.selectedStructure && !appState.selectedMesh) {
    showToast("Seleziona prima una struttura per isolarla");
    return;
  }
  const struct = appState.selectedStructure;
  appState.isIsolated = !appState.isIsolated;
  state.isolatedStructure = appState.isIsolated ? struct : null;

  if (!appState.isIsolated) {
    appState.isolatedOrgan = null;
    appState.isolatedOrganMeshes = null;
    for (const k in state.isolatedOverlays) {
      state.isolatedOverlays[k] = false;
    }
    document.querySelectorAll('.overlay-sys-pill').forEach(p => p.classList.remove('active'));
    const overlaysBox = document.getElementById('isolated-overlays-box');
    if (overlaysBox) overlaysBox.style.display = 'none';
  } else {
    const overlaysBox = document.getElementById('isolated-overlays-box');
    if (overlaysBox) overlaysBox.style.display = 'block';
  }

  const btnIso = document.getElementById('btn-action-isolate');
  if (btnIso) {
    btnIso.classList.toggle('active', appState.isIsolated);
    const sysKey = (struct && (struct.system || struct.meta?.system)) || 'skeletal';
    if (appState.isIsolated) {
      btnIso.style.backgroundColor = POP_COLORS[sysKey] || '#3B82F6';
      btnIso.style.color = (sysKey === 'skeletal' || sysKey === 'joints' || sysKey === 'lymphatic') ? '#111114' : '#FFFFFF';
    } else {
      btnIso.style.backgroundColor = '';
      btnIso.style.color = '';
    }
  }

  if (appState.isIsolated && struct) {
    focusSelected();
    showIsolatedLeaderLines(struct);
  } else {
    clearIsolatedLeaderLines();
  }

  syncSceneVisibility();
  wakeRenderLoop(35);

  const isEn = state.currentLanguage === 'en';
  showToast(appState.isIsolated ? (isEn ? `Isolated: ${struct?.meta?.name_en || struct?.id}` : `Isolato: ${struct?.meta?.name_it || struct?.id}`) : 'Isolamento disattivato');
}

function hideSelected() {
  if (!appState.selectedStructure) return;
  appState.selectedStructure.meshes.forEach(m => state.hiddenMeshes.add(m));
  showToast(`Nascosto: ${appState.selectedStructure.meta?.name_it || appState.selectedStructure.id}`);
  deselectObject();
}

function toggleGhostMode() {
  if (!appState.selectedStructure && !appState.selectedMesh) {
    showToast("Seleziona prima una struttura per la modalità Ghost");
    return;
  }
  appState.isStructureGhost = !appState.isStructureGhost;
  state.isGhostMode = appState.isStructureGhost;

  const btnGhost = document.getElementById('btn-action-ghost');
  if (btnGhost) {
    btnGhost.classList.toggle('active', appState.isStructureGhost);
    const struct = appState.selectedStructure;
    const sysKey = (struct && (struct.system || struct.meta?.system)) || 'skeletal';
    if (appState.isStructureGhost) {
      btnGhost.style.backgroundColor = POP_COLORS[sysKey] || '#3B82F6';
      btnGhost.style.color = (sysKey === 'skeletal' || sysKey === 'joints' || sysKey === 'lymphatic') ? '#111114' : '#FFFFFF';
    } else {
      btnGhost.style.backgroundColor = '';
      btnGhost.style.color = '';
    }
  }

  syncSceneVisibility();

  showToast(appState.isStructureGhost ? "Modalità Ghost: resto della scena trasparente (14%)" : "Modalità Ghost disattivata");
}

function toggleMeshGhost(mesh) {
  const isTrans = mesh.material.transparent && mesh.material.opacity < 0.5;
  setMeshOpacity(mesh, isTrans ? 1.0 : 0.2);
}

function focusSelected() {
  if (!state.selectedStructure || state.selectedStructure.meshes.length === 0) return;
  const box = new THREE.Box3();
  state.selectedStructure.meshes.forEach(m => box.expandByObject(m));

  const center = new THREE.Vector3();
  box.getCenter(center);
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z);

  animateCameraTo(center, Math.max(maxDim * 2.5, 0.4));
}

function toggleGlobalOriginInsertionMode() {
  state.originInsertionViewActive = !state.originInsertionViewActive;
  const btn = document.getElementById('btn-origin-insertion-mode');
  btn?.classList.toggle('active', state.originInsertionViewActive);

  if (state.originInsertionViewActive) {
    if (state.selectedStructure && state.selectedStructure.system === 'muscular') {
      isolateMuscleOnLocomotor(state.selectedStructure);
    } else {
      systemGroups['skeletal'].visible = true;
      systemGroups['joints'].visible = true;
      systemGroups['insertions'].visible = true;
      systemGroups['insertions'].traverse(child => {
        if (child.isMesh) child.visible = true;
      });
      setSystemOpacity('muscular', 0.25);
      showToast("Tocca un muscolo per isolarlo sullo scheletro con Origini e Inserzioni!", 3500);
    }
  } else {
    resetAllScene();
    showToast("Visualizzazione standard");
  }
}

function resetCamera(preset) {
  const target = new THREE.Vector3(0, 1.1, 0);
  let camPos = new THREE.Vector3();

  switch (preset) {
    case 'anterior':
      camPos.set(0, 1.1, 2.3);
      break;
    case 'posterior':
      camPos.set(0, 1.1, -2.3);
      break;
    case 'lateral-r':
      camPos.set(2.3, 1.1, 0);
      break;
    case 'lateral-l':
      camPos.set(-2.3, 1.1, 0);
      break;
    case 'superior':
      camPos.set(0, 2.8, 0.4);
      break;
    case 'reset':
    default:
      camPos.set(0, 1.1, 2.3);
      resetAllScene();
      break;
  }

  animateCameraTo(target, camPos.distanceTo(target), camPos);
}

const REGION_ISOLATION_ALIASES = {
  'head_neck': 'head_neck',
  'head': 'head_neck',
  'neck': 'head_neck',
  'thorax': 'thorax',
  'abdomen_pelvis': 'abdomen_pelvis',
  'abdomen': 'abdomen_pelvis',
  'pelvis': 'abdomen_pelvis',
  'upper_limb': 'upper_limb',
  'upper limb': 'upper_limb',
  'lower_limb': 'lower_limb',
  'lower limb': 'lower_limb'
};

const REGION_ISOLATION_META = {
  head_neck: {
    label: 'Testa e Collo',
    label_en: 'Head & Neck',
    center: new THREE.Vector3(0, 1.54, 0.01),
    distance: 0.58,
    camOffset: new THREE.Vector3(0.08, 0.04, 0.58)
  },
  thorax: {
    label: 'Torace & Mediastino',
    label_en: 'Thorax & Mediastinum',
    center: new THREE.Vector3(0, 1.25, 0.01),
    distance: 0.72,
    camOffset: new THREE.Vector3(0.08, 0.06, 0.72)
  },
  abdomen_pelvis: {
    label: 'Addome & Pelvi',
    label_en: 'Abdomen & Pelvis',
    center: new THREE.Vector3(0, 0.96, 0.01),
    distance: 0.74,
    camOffset: new THREE.Vector3(0.08, 0.05, 0.74)
  },
  upper_limb: {
    label: 'Arto Superiore',
    label_en: 'Upper Limb',
    center: new THREE.Vector3(0.24, 1.12, 0.02),
    distance: 0.98,
    camOffset: new THREE.Vector3(0.18, 0.08, 0.96)
  },
  lower_limb: {
    label: 'Arto Inferiore',
    label_en: 'Lower Limb',
    center: new THREE.Vector3(0, 0.48, 0.02),
    distance: 1.22,
    camOffset: new THREE.Vector3(0.12, 0.08, 1.20)
  }
};

function getMeshWorldBoundsCached(node) {
  if (!node || !node.geometry) return null;
  if (node.userData && node.userData._cachedWorldBounds) {
    return node.userData._cachedWorldBounds;
  }
  node.updateWorldMatrix(true, false);
  if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
  const box = new THREE.Box3().copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
  const center = new THREE.Vector3();
  box.getCenter(center);
  const res = { box, center };
  if (node.userData) node.userData._cachedWorldBounds = res;
  return res;
}

function isMeshInIsolatedRegion(node, regionKey) {
  const b = getMeshWorldBoundsCached(node);
  if (!b) return false;
  const { box, center } = b;
  const absX = Math.abs(center.x);
  const raw = ((node.userData?.canonicalName || node.name || '') + ' ' + (node.userData?.meta?.region || '')).toLowerCase();

  if (regionKey === 'head_neck') {
    if (absX > 0.16) return false;
    return (center.y >= 1.37) || (box.max.y >= 1.44 && box.min.y >= 1.28);
  }

  if (regionKey === 'thorax') {
    // Esclude braccia, vasi brachiali e muscoli addominali/pelvici lunghi che sconfinano
    if (absX > 0.205) return false;
    if (/(humerus|radius|ulna|carpal|metacarpal|phalan|biceps brachii|triceps|brachialis|deltoid|forearm|brachial|axillary|cephalic|basilic|radial|ulnar|rectus abdominis|oblique|transversus abdominis|quadratus lumborum|psoas|iliacus|pyramidalis|glute|femur|hip bone)/i.test(raw)) return false;
    return (center.y >= 1.09 && center.y <= 1.44) || (box.min.y <= 1.38 && box.max.y >= 1.12 && absX <= 0.18 && box.max.y <= 1.46 && box.min.y >= 1.02);
  }

  if (regionKey === 'abdomen_pelvis') {
    // Esclude mani/avambracci ai fianchi e conserva addome, visceri, colonna lombosacrale e bacino
    if (absX > 0.215) return false;
    if (/(humerus|radius|ulna|carpal|metacarpal|phalan|femur|patella|tibia|fibula|forearm|hand|wrist)/i.test(raw)) return false;
    return (center.y >= 0.74 && center.y <= 1.18) || (box.min.y <= 1.10 && box.max.y >= 0.80 && absX <= 0.18 && box.min.y >= 0.68 && box.max.y <= 1.24);
  }

  if (regionKey === 'upper_limb') {
    if (/(clavicle|scapula|humerus|radius|ulna|carpal|metacarpal|phalanx.*hand|finger of hand|deltoid|biceps brachii|triceps|coracobrachialis|brachialis|brachioradialis|pronator|supinator|flexor carpi|extensor carpi|flexor digitorum|extensor digitorum|supraspinatus|infraspinatus|subscapularis|teres major|teres minor|axillary|brachial|radial artery|ulnar artery|cephalic vein|basilic vein|median nerve|ulnar nerve|radial nerve|musculocutaneous|shoulder|elbow|wrist)/i.test(raw)) {
      return center.y >= 0.58 && center.y <= 1.48;
    }
    return absX >= 0.155 && center.y >= 0.60 && center.y <= 1.46;
  }

  if (regionKey === 'lower_limb') {
    if (/(hand|carpal|metacarpal|radius|ulna|humerus|forearm|wrist)/i.test(raw)) return false;
    if (/(femur|patella|tibia|fibula|talus|calcaneus|tarsal|metatarsal|phalanx.*foot|hip bone|glute|quadriceps|rectus femoris|vastus|biceps femoris|semitendinosus|semimembranosus|sartorius|gracilis|adductor|pectineus|piriformis|obturator|iliopsoas|gastrocnemius|soleus|tibialis|fibularis|perone|poplite|femoral|sciatic|saphenous|knee|ankle|hip joint)/i.test(raw)) {
      return center.y <= 1.04;
    }
    return center.y <= 0.92 && (center.y <= 0.72 || absX <= 0.21);
  }

  return true;
}

function syncRegionIsolationBanner() {
  const banner = document.getElementById('region-isolation-banner');
  const labelEl = document.getElementById('region-isolation-label');
  if (!banner) return;
  if (state.isolatedRegion && !(skullStudio && skullStudio.active) && !(specialStudios && specialStudios.active)) {
    const meta = REGION_ISOLATION_META[state.isolatedRegion];
    if (labelEl) labelEl.textContent = meta ? (getAppLang() === 'en' ? meta.label_en : meta.label) : state.isolatedRegion;
    banner.style.display = 'inline-flex';
  } else {
    banner.style.display = 'none';
  }
}

function clearRegionIsolation(showFeedback = true) {
  if (!state.isolatedRegion) return;
  state.isolatedRegion = null;
  state.currentRegion = 'all';
  syncRegionIsolationBanner();
  syncSceneVisibility();
  resetCamera('anterior');
  if (showFeedback) showToast('Vista Corpo Intero ripristinata');
}

function focusRegion(region) {
  const rawKey = (region || '').toString().trim().toLowerCase();
  if (!rawKey || rawKey === 'all') {
    clearRegionIsolation(false);
    resetCamera('anterior');
    return;
  }

  // Se si era in Cranio/Odonto/Articolazioni, rientra pulito in modalità Corpo con Distretto Isolato
  if (skullStudio && skullStudio.active) skullStudio.exit();
  if (specialStudios && specialStudios.active) specialStudios.exit();
  deselectObject(true);

  const normKeyRegion = REGION_ISOLATION_ALIASES[rawKey] || rawKey;
  const meta = REGION_ISOLATION_META[normKeyRegion];
  if (!meta) {
    resetCamera('anterior');
    return;
  }

  state.currentRegion = normKeyRegion;
  state.isolatedRegion = normKeyRegion;
  syncRegionIsolationBanner();
  syncSceneVisibility();

  const camPos = meta.center.clone().add(meta.camOffset);
  animateCameraTo(meta.center, meta.distance, camPos);
  showToast(`Distretto isolato: ${meta.label}`);
}

function animateCameraTo(target, distance = 1.0, explicitCamPos = null) {
  const startCamPos = camera.position.clone();
  const startTarget = controls.target.clone();

  let endCamPos;
  if (explicitCamPos) {
    endCamPos = explicitCamPos;
  } else {
    const dir = camera.position.clone().sub(controls.target).normalize();
    endCamPos = target.clone().add(dir.multiplyScalar(distance));
  }

  const duration = 600;
  const startTime = performance.now();
  _isCameraTweening = true;
  wakeRenderLoop(60);

  function animate(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1.0);
    const ease = 1 - Math.pow(1 - progress, 3);

    camera.position.lerpVectors(startCamPos, endCamPos, ease);
    controls.target.lerpVectors(startTarget, target, ease);
    controls.update();
    wakeRenderLoop(5);

    if (progress < 1.0) {
      requestAnimationFrame(animate);
    } else {
      _isCameraTweening = false;
      wakeRenderLoop(15);
    }
  }

  requestAnimationFrame(animate);
}

function resetAllScene() {
  state.isolatedRegion = null;
  state.currentRegion = 'all';
  syncRegionIsolationBanner();

  // 1. Ripristina tutti i 5 sistemi del Dock su '100%'
  appState.systemStates.skeletal = '100%';
  appState.systemStates.muscular = '100%';
  appState.systemStates.cardiovascular = '100%';
  appState.systemStates.nervous = '100%';
  appState.systemStates.visceral = '100%';

  systemCycleStates.skeletal = 0;
  systemCycleStates.joints = 0;
  systemCycleStates.muscular = 0;
  systemCycleStates.cardiovascular = 0;
  systemCycleStates.nervous = 0;
  systemCycleStates.visceral = 0;
  systemCycleStates.lymphatic = 0;

  for (const k in state.systems) {
    if (state.systems[k]) {
      state.systems[k].visible = (k !== 'fascia' && k !== 'insertions' && k !== 'lymphatic');
      state.systems[k].opacity = 1.0;
    }
  }

  document.querySelectorAll('#quick-systems-dock .bento-dock-btn').forEach(btn => {
    const sys = btn.getAttribute('data-sys');
    if (!sys) return;
    btn.classList.remove('state-ghost', 'state-hidden');
    btn.classList.add('state-100');
    const badge = btn.querySelector('.dock-state-badge');
    if (badge) badge.textContent = loadedSystems.has(sys) ? 'ON' : '...';
  });
  state.hiddenMeshes.clear();

  // 2. Filtri speciali tutti azzerati a false (OFF)
  appState.showFascia = false;
  appState.showOriginsInsertions = false;
  appState.showLymphatic = false;
  state.toggles.fascia = false;
  state.toggles.originsInsertions = false;
  state.toggles.lymphatic = false;
  state.originInsertionViewActive = false;

  const qFascia = document.getElementById('btn-quick-toggle-fascia');
  if (qFascia) {
    qFascia.classList.remove('active');
    const s = qFascia.querySelector('.toggle-state');
    if (s) s.textContent = 'OFF';
  }
  const qOI = document.getElementById('btn-quick-toggle-oi');
  if (qOI) {
    qOI.classList.remove('active');
    const s = qOI.querySelector('.toggle-state');
    if (s) s.textContent = 'OFF';
  }
  const qLymph = document.getElementById('btn-quick-toggle-lymphatic');
  if (qLymph) {
    qLymph.classList.remove('active');
    const s = qLymph.querySelector('.toggle-state');
    if (s) s.textContent = 'OFF';
  }

  const dFascia = document.getElementById('btn-drawer-toggle-fascia');
  if (dFascia) {
    dFascia.classList.remove('active');
    const s = dFascia.querySelector('.toggle-status');
    if (s) s.textContent = 'Nascoste (OFF)';
  }
  const dOI = document.getElementById('btn-drawer-toggle-oi');
  if (dOI) {
    dOI.classList.remove('active');
    const s = dOI.querySelector('.toggle-status');
    if (s) s.textContent = 'Nascoste (OFF)';
  }
  const dLymph = document.getElementById('btn-drawer-toggle-lymphatic');
  if (dLymph) {
    dLymph.classList.remove('active');
    const s = dLymph.querySelector('.toggle-status');
    if (s) s.textContent = 'Nascosto (OFF)';
  }

  document.getElementById('btn-origin-insertion-mode')?.classList.remove('active');

  // 3. Azzeramento isolamento, struttura ghost, gerarchia d'organo e studio muscoli
  appState.isMuscleOIMode = false;
  appState.targetMuscleStruct = null;
  appState.targetMuscleMeshes = null;
  appState.currentOriginObjNames = null;
  appState.currentInsertionObjNames = null;

  appState.isIsolated = false;
  appState.isStructureGhost = false;
  appState.selectedMesh = null;
  appState.selectedStructure = null;
  appState.isolatedOrgan = null;
  appState.isolatedOrganMeshes = null;
  state.isolatedStructure = null;
  state.isGhostMode = false;

  for (const k in state.isolatedOverlays) {
    state.isolatedOverlays[k] = false;
  }
  document.querySelectorAll('.overlay-sys-pill').forEach(p => p.classList.remove('active'));
  const organBox = document.getElementById('organ-isolation-box');
  if (organBox) organBox.style.display = 'none';
  const overlaysBox = document.getElementById('isolated-overlays-box');
  if (overlaysBox) overlaysBox.style.display = 'none';
  const exitBtn = document.getElementById('btn-exit-muscle-insertions');
  if (exitBtn) exitBtn.style.display = 'none';

  clearIsolatedLeaderLines();
  hideLandmarkPointer();
  setSurfaceZoneHighlight(null);

  // Ripristina tutti i materiali clonati ai materiali originali condivisi
  state.selectedMeshClones.forEach((cloneMat, mesh) => {
    const baseMat = state.meshSharedBaseMaterial.get(mesh);
    if (baseMat) mesh.material = baseMat;
    cloneMat.dispose();
  });
  state.selectedMeshClones.clear();

  document.getElementById('inspection-panel')?.classList.remove('open');
  document.body.classList.remove('panel-open');
  updateBreadcrumb(null);
  updateHollowOrganControls(null);

  const btnIso = document.getElementById('btn-action-isolate');
  if (btnIso) {
    btnIso.classList.remove('active');
    btnIso.style.backgroundColor = '';
    btnIso.style.color = '';
  }
  const btnGhost = document.getElementById('btn-action-ghost');
  if (btnGhost) {
    btnGhost.classList.remove('active');
    btnGhost.style.backgroundColor = '';
    btnGhost.style.color = '';
  }

  // 4. Strato di dissezione al massimo (6/6)
  appState.currentLayer = 6;
  state.currentLayer = 6;
  const stepNum = document.getElementById('layer-step-num');
  const stepName = document.getElementById('layer-step-name');
  if (stepNum) stepNum.textContent = 'Strato 6/6';
  if (stepName) stepName.textContent = LAYER_DEFINITIONS[6]?.name || 'Tutto';

  document.querySelectorAll('.layer-card').forEach(card => {
    const cardLvl = parseInt(card.getAttribute('data-level'), 10);
    card.classList.toggle('active', cardLvl === 6);
  });

  // 5. Rimuove eventuali clipping planes attivi
  clearClippingPlanes();

  // 6. Camera reset anterior
  document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.cam-btn[data-cam="anterior"]')?.classList.add('active');
  resetCamera('anterior');

  // 7. Chiamata master sincrona di visibilità
  syncSceneVisibility();
  updateDrawerHierarchy();
  wakeRenderLoop(35);

  showToast('Visualizzazione anatomica ripristinata (Reset 100%)');
}

function setSystemOpacity(systemKey, opacity) {
  const grp = systemGroups[systemKey];
  if (!grp) return;
  grp.traverse(child => {
    if (child.isMesh) {
      setMeshOpacity(child, opacity);
    }
  });
}

function setMeshOpacity(mesh, opacity) {
  if (!mesh.material) return;
  if (opacity >= 0.99) {
    mesh.material.transparent = false;
    mesh.material.opacity = 1.0;
  } else {
    mesh.material.transparent = true;
    mesh.material.opacity = opacity;
  }
}

// --- INSTANT GLOBAL SEARCH WITH INTELLIGENT PARENT FALLBACK ---
function setupGlobalSearch() {
  const input = document.getElementById('global-search-input');
  const dropdown = document.getElementById('search-results-dropdown');
  const clearBtn = document.getElementById('search-clear-btn');
  if (!input || !dropdown) return;

  let debounceTimer = null;

  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    const q = input.value.trim().toLowerCase();
    if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';

    if (q.length < 2) {
      dropdown.style.display = 'none';
      return;
    }

    debounceTimer = setTimeout(() => {
      performSearch(q);
    }, 120);
  });

  clearBtn?.addEventListener('click', () => {
    input.value = '';
    clearBtn.style.display = 'none';
    dropdown.style.display = 'none';
  });

  document.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.search-container') && !e.target.closest('.search-container-center')) {
      dropdown.style.display = 'none';
    }
  });
}

const ANATOMICAL_ROOTS = [
  'femur', 'tibia', 'fibula', 'patella', 'humerus', 'radius', 'ulna', 
  'clavicle', 'scapula', 'sternum', 'rib', 'vertebra', 'sacrum', 'coccyx',
  'pelvis', 'ilium', 'ischium', 'pubis', 'calcaneus', 'talus',
  'mandible', 'maxilla', 'frontal', 'parietal', 'temporal', 'occipital',
  'sphenoid', 'ethmoid', 'zygomatic', 'nasal', 'lacrimal', 'hyoid',
  'biceps', 'triceps', 'deltoid', 'pectoralis', 'rectus', 'trapezius',
  'latissimus', 'gluteus', 'gastrocnemius', 'soleus', 'quadriceps',
  'heart', 'aorta', 'caval', 'carotid', 'jugular', 'pulmonary',
  'brain', 'cerebellum', 'spinal cord', 'optic', 'sciatic', 'vagus',
  'liver', 'stomach', 'lung', 'kidney', 'spleen', 'pancreas', 'bladder', 'colon',
  'femore', 'omero', 'costa', 'scapola', 'clavicola', 'mandibola', 'rotula', 'bacino'
];

function resolveAnatomicalParent(term) {
  if (!term) return null;
  const clean = term.replace(/\.[a-z]$/i, '').toLowerCase();
  
  for (const root of ANATOMICAL_ROOTS) {
    if (clean.includes(root)) {
      return root;
    }
  }
  return null;
}

function openTheoreticalPanel(titleIt, titleLa, systemKey, region, description) {
  const panel = document.getElementById('inspection-panel');
  if (!panel) return;
  const isEn = getAppLang() === 'en';
  const sysLabel = tApp(`sys_${systemKey}`) || state.systems[systemKey]?.label || systemKey;

  document.getElementById('panel-title-it').textContent = titleIt;
  document.getElementById('panel-title-la').textContent = titleLa || '';
  document.getElementById('panel-badge-system').textContent = sysLabel;
  document.getElementById('panel-badge-region').textContent = region || (isEn ? 'Human Body' : 'Corpo Umano');

  const heroCard = document.getElementById('panel-hero-card');
  if (heroCard) {
    heroCard.style.setProperty('--hero-accent', POP_COLORS[systemKey] || '#2dd4bf');
    heroCard.style.backgroundColor = '';
    heroCard.style.color = '';
  }

  const muscleCard = document.getElementById('muscle-attachment-card');
  if (muscleCard) muscleCard.style.display = 'none';
  const landmarksCard = document.getElementById('landmarks-card');
  if (landmarksCard) landmarksCard.style.display = 'none';
  const hollowBox = document.getElementById('hollow-organ-controls');
  if (hollowBox) hollowBox.style.display = 'none';

  const rawText = (!isEn && description) || (isEn
    ? `Anatomical structure: ${titleIt}. Part of the ${sysLabel} system (${region || 'Human Body'}).`
    : `Struttura anatomica: ${titleIt}. Appartiene al sistema ${sysLabel} nel distretto di ${region || 'Corpo Umano'}.`);
  populateAnastasiAccordion(rawText, titleIt, systemKey, region || (isEn ? 'Human Body' : 'Corpo Umano'));

  const wikiCard = document.getElementById('panel-wiki-card');
  if (wikiCard) {
    renderWikipediaBox(wikiCard, {
      nameIt: titleIt,
      nameLa: titleLa || '',
      nameEn: titleLa || titleIt,
      contextHint: 'anatomia'
    });
  }

  updateBreadcrumb({ id: titleIt, system: systemKey, meta: { name_it: titleIt, region: region || 'Corpo Umano' } });

  panel.classList.add('open');
  document.body.classList.add('panel-open');
}

function isStructureOriginInsertion(name, item) {
  if (!item) return false;
  if (item.system === 'insertions') return true;
  const n = (name || '').toLowerCase();
  const it = (item.name_it || '').toLowerCase();
  const en = (item.name_en || '').toLowerCase();
  const cat = (item.category || '').toLowerCase();
  if (cat.includes('origin') || cat.includes('insertion')) return true;
  if (n.includes('.or') || n.includes('.ol') || n.includes('.ir') || n.includes('.il') || n.includes('.er') || n.includes('.el')) return true;
  if (it.includes('origine del muscolo') || it.includes('inserzione del muscolo') || it.startsWith('origine ') || it.startsWith('inserzione ')) return true;
  if (en.includes('origin of') || en.includes('insertion of')) return true;

  const reg = state.structuresRegistry.get(name);
  if (reg && reg.meshes && reg.meshes.some(m => m.userData?.isOriginInsertion)) return true;
  return false;
}

function performSearch(query) {
  const dropdown = document.getElementById('search-results-dropdown');
  const qClean = query.trim().toLowerCase();
  if (qClean.length < 1) {
    dropdown.style.display = 'none';
    return;
  }

  const matches = [];

  // 0. Includi Suture Craniche e Punti Craniometrici dello Studio Cranio nella ricerca globale!
  SKULL_SUTURES.forEach(s => {
    const hay = `${s.name_it} ${s.name_la} ${s.type}`.toLowerCase();
    if (hay.includes(qClean)) {
      matches.push({
        item: {
          name: `SKULL_SUTURE:${s.id}`,
          name_it: s.name_it,
          name_la: s.name_la,
          system: 'skull_suture',
          region: 'Studio Cranio',
          sutureId: s.id,
          sutureType: s.type
        },
        score: s.name_it.toLowerCase().startsWith(qClean) ? 145 : 132,
        isOI: false
      });
    }
  });
  CRANIOMETRIC_POINTS.forEach(p => {
    const hay = `${p.name_it} ${p.subtitle}`.toLowerCase();
    if (hay.includes(qClean)) {
      matches.push({
        item: {
          name: `SKULL_POINT:${p.id}`,
          name_it: p.name_it,
          name_la: p.subtitle,
          system: 'skull_point',
          region: 'Studio Cranio',
          pointId: p.id
        },
        score: p.name_it.toLowerCase().startsWith(qClean) ? 142 : 128,
        isOI: false
      });
    }
  });
  SKULL_FORAMINA.forEach(f => {
    const hay = `${f.name_it} ${f.name_la} ${f.structures.join(' ')}`.toLowerCase();
    if (hay.includes(qClean)) {
      matches.push({
        item: {
          name: `SKULL_FORAMEN:${f.id}`,
          name_it: f.name_it,
          name_la: f.name_la,
          system: 'skull_foramen',
          region: f.fossa
        },
        score: f.name_it.toLowerCase().includes(qClean) ? 144 : 126,
        isOI: false
      });
    }
  });
  CRANIAL_NERVES.forEach(cn => {
    const hay = `${cn.num} ${cn.name_it} ${cn.name_la}`.toLowerCase();
    if (hay.includes(qClean)) {
      matches.push({
        item: {
          name: `SKULL_NERVE:${cn.id}`,
          name_it: `${cn.num} · ${cn.name_it}`,
          name_la: cn.name_la,
          system: 'skull_nerve',
          region: 'Nervi Cranici I–XII'
        },
        score: cn.name_it.toLowerCase().includes(qClean) ? 143 : 124,
        isOI: false
      });
    }
  });

  for (const name in state.structures) {
    const item = state.structures[name];
    const itLower = (item.name_it || '').toLowerCase();
    const laLower = (item.name_la || '').toLowerCase();
    const enLower = (item.name_en || '').toLowerCase();
    const rawLower = name.toLowerCase();

    let score = 0;
    if (itLower === qClean) score = 100;
    else if (itLower.startsWith(qClean)) score = 80;
    else if (itLower.includes(' ' + qClean)) score = 70;
    else if (itLower.includes(qClean)) score = 50;
    else if (laLower === qClean) score = 45;
    else if (laLower.startsWith(qClean)) score = 40;
    else if (laLower.includes(qClean)) score = 30;
    else if (rawLower.includes(qClean)) score = 25;
    else if (enLower.includes(qClean)) score = 20;

    if (score > 0) {
      const isOI = isStructureOriginInsertion(name, item);
      const has3d = state.structuresRegistry.has(name) || state.structuresRegistry.has(name.replace(/\.[a-z]$/i, ''));
      if (has3d) score += 10;
      if (item.isLandmark || item.contact) score += 5;

      // Penalizzazione mirata: i punti di origine/inserzione vengono penalizzati
      // rispetto alle strutture anatomiche reali (muscoli, ossa, vasi, nervi, organi)
      if (isOI) {
        score -= 55;
      } else {
        score += 30;
      }

      matches.push({ item, score, isOI });
    }
  }

  matches.sort((a, b) => b.score - a.score);

  const seen = new Set();
  const results = [];
  for (const m of matches) {
    const item = m.item;
    const displayName = item.name_it || item.name;
    if (!seen.has(displayName)) {
      seen.add(displayName);
      results.push(item);
      if (results.length >= 45) break;
    }
  }

  if (results.length === 0) {
    dropdown.innerHTML = `<div class="search-item" style="color:rgba(255,255,255,0.5)">Nessuna struttura trovata per "${query}"</div>`;
    dropdown.style.display = 'block';
    return;
  }

  const isEnSearch = getAppLang() === 'en';
  const localizeRegion = (reg) => {
    if (!isEnSearch) return reg || 'Corpo Umano';
    const map = {
      'Corpo Umano': 'Human Body', 'Testa e Collo': 'Head & Neck', 'Testa': 'Head', 'Cranio': 'Skull',
      'Torace': 'Thorax', 'Addome': 'Abdomen', 'Addome e Pelvi': 'Abdomen & Pelvis', 'Pelvi': 'Pelvis',
      'Arto Superiore': 'Upper Limb', 'Arto Inferiore': 'Lower Limb', 'Colonna Vertebrale': 'Spine',
      'Base Cranica': 'Skull Base'
    };
    return map[reg] || reg || 'Human Body';
  };

  dropdown.innerHTML = results.map(r => {
    const isDirect3D = state.structuresRegistry.has(r.name) || state.structuresRegistry.has(r.name.replace(/\.[a-z]$/i, ''));
    const isLandmark = r.isLandmark || !!r.contact;
    const isOI = isStructureOriginInsertion(r.name, r);

    let badgeHtml = '';
    if (r.system === 'skull_suture') {
      badgeHtml = `<span class="badge" style="background:rgba(245,158,11,0.22); color:#FBBF24; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">${isEnSearch ? 'Cranial Suture' : 'Sutura Cranio'}</span>`;
    } else if (r.system === 'skull_point') {
      badgeHtml = `<span class="badge" style="background:rgba(245,158,11,0.22); color:#FDE68A; font-size:10px; border:1px solid rgba(245,158,11,0.45); font-weight:700;">${isEnSearch ? 'Cranial Point' : 'Punto Cranico'}</span>`;
    } else if (r.system === 'skull_foramen') {
      badgeHtml = `<span class="badge" style="background:rgba(56,189,248,0.22); color:#7DD3FC; font-size:10px; border:1px solid rgba(56,189,248,0.45); font-weight:700;">${isEnSearch ? 'Base Foramen' : 'Foro Base'}</span>`;
    } else if (r.system === 'skull_nerve') {
      badgeHtml = `<span class="badge" style="background:rgba(250,204,21,0.22); color:#FDE047; font-size:10px; border:1px solid rgba(250,204,21,0.45); font-weight:700;">${isEnSearch ? 'CN I–XII' : 'Nervo I–XII'}</span>`;
    } else if (isOI) {
      badgeHtml = `<span class="badge badge-oi" style="background:rgba(239,68,68,0.22); color:#F87171; font-size:10px; border:1px solid rgba(239,68,68,0.45); font-weight:700;">${isEnSearch ? 'Origin / Insertion' : 'Origine / Inserzione'}</span>`;
    } else if (isDirect3D) {
      badgeHtml = '<span class="badge" style="background:rgba(45,212,191,0.18); color:#2dd4bf; font-size:10px; border:1px solid rgba(45,212,191,0.35);">3D</span>';
    } else if (isLandmark) {
      badgeHtml = `<span class="badge" style="background:rgba(255,215,0,0.18); color:#ffd700; font-size:10px; border:1px solid rgba(255,215,0,0.35);">${isEnSearch ? '3D Landmark' : 'Repere 3D'}</span>`;
    }

    const sysLabel = r.system === 'skull_suture'
      ? (isEnSearch ? 'Cranial Suture' : (r.sutureType || 'Sutura'))
      : r.system === 'skull_point'
        ? (isEnSearch ? 'Craniometry' : 'Craniometria')
        : (isOI ? (isEnSearch ? 'Origins & Insertions' : 'Origini / Inserzioni') : (tApp(`sys_${r.system}`) || state.systems[r.system]?.label || r.system));

    const dispTitle = isEnSearch
      ? getLocalizedStructName(r, r.name)
      : (r.name_it || r.name);

    return `
      <div class="search-item ${isOI ? 'is-oi-result' : ''}" data-canonical="${r.name}">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div class="search-item-it">${dispTitle}</div>
          ${badgeHtml}
        </div>
        <div class="search-item-la">${r.name_la || r.name_en || ''}</div>
        <div class="search-item-meta">
          <span class="badge badge-system">${sysLabel}</span>
          <span class="badge badge-region">${localizeRegion(r.region)}</span>
        </div>
      </div>
    `;
  }).join('');

  dropdown.querySelectorAll('.search-item').forEach(item => {
    const onSelect = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const canonical = item.getAttribute('data-canonical');
      dropdown.style.display = 'none';
      
      const input = document.getElementById('global-search-input');
      if (input) input.blur();
      
      findAndFocusStructure(canonical);
    };

    item.addEventListener('pointerdown', onSelect);
    item.addEventListener('click', onSelect);
  });

  dropdown.style.display = 'block';
}

function findAndFocusStructure(queryName) {
  if (!queryName) return;

  // Accesso diretto dalla ricerca a Suture e Punti Craniometrici nello Studio Cranio
  if (queryName.startsWith('SKULL_SUTURE:')) {
    const sid = queryName.slice('SKULL_SUTURE:'.length);
    if (specialStudios?.active) specialStudios.exit();
    if (skullStudio) {
      skullStudio.enter();
      skullStudio.setTab('sutures');
      skullStudio.selectSuture(sid);
    }
    return;
  }
  if (queryName.startsWith('SKULL_POINT:')) {
    const pid = queryName.slice('SKULL_POINT:'.length);
    if (specialStudios?.active) specialStudios.exit();
    if (skullStudio) {
      skullStudio.enter();
      skullStudio.setTab('points');
      skullStudio.selectCraniometricPoint(pid);
    }
    return;
  }
  if (queryName.startsWith('SKULL_FORAMEN:')) {
    const fid = queryName.slice('SKULL_FORAMEN:'.length);
    if (specialStudios?.active) specialStudios.exit();
    if (skullStudio) {
      skullStudio.enter();
      skullStudio.foraminaSubMode = 'foramina';
      skullStudio.setTab('foramina');
      skullStudio.selectForamen(fid);
    }
    return;
  }
  if (queryName.startsWith('SKULL_NERVE:')) {
    const nid = queryName.slice('SKULL_NERVE:'.length);
    if (specialStudios?.active) specialStudios.exit();
    if (skullStudio) {
      skullStudio.enter();
      skullStudio.foraminaSubMode = 'nerves';
      skullStudio.setTab('foramina');
      skullStudio.selectCranialNerve(nid);
    }
    return;
  }
  if (specialStudios?.active) {
    specialStudios.exit();
  }

  // Se l'utente è in Studio Cranio e cerca una struttura non cranica, esce da Studio Cranio
  if (skullStudio && skullStudio.active) {
    const matchedSkullBone = SKULL_BONES.find(b => b.meshes.includes(queryName));
    if (matchedSkullBone) {
      skullStudio.setTab('bones');
      skullStudio.selectBone(matchedSkullBone.id);
      return;
    }
    skullStudio.exit();
  }

  const qLower = queryName.trim().toLowerCase();
  const queryMeta = state.structures[queryName] || {};

  // 1. GESTIONE PUNTI DI REPERE E PARTI OSSEE (TUBERCOLI, INCISURE, FOSSE, PROCESSI, ECC.)
  if (queryMeta.isLandmark || queryMeta.parentBone) {
    const pBoneKey = (queryMeta.parentBone || '').toLowerCase().replace(/_/g, ' ').trim();
    let parentStruct = null;

    const isLeft = qLower.includes('sinistr') || qLower.endsWith('.l') || (queryMeta.name_it && queryMeta.name_it.toLowerCase().includes('sinistr'));
    const isRight = qLower.includes('destr') || qLower.endsWith('.r') || (queryMeta.name_it && queryMeta.name_it.toLowerCase().includes('destr'));

    for (const [regKey, s] of state.structuresRegistry.entries()) {
      const rLower = regKey.toLowerCase().replace(/_/g, ' ');
      const itLower = (s.meta?.name_it || '').toLowerCase();
      
      const matchesBone = rLower.includes(pBoneKey) || pBoneKey.includes(rLower.replace(/\.[lr]$/i, '')) ||
                          (pBoneKey.includes('femur') && rLower.includes('femur')) ||
                          (pBoneKey.includes('tibia') && rLower.includes('tibia')) ||
                          (pBoneKey.includes('fibula') && rLower.includes('fibula')) ||
                          (pBoneKey.includes('humerus') && rLower.includes('humerus')) ||
                          (pBoneKey.includes('radius') && rLower.includes('radius')) ||
                          (pBoneKey.includes('ulna') && rLower.includes('ulna')) ||
                          (pBoneKey.includes('scapula') && rLower.includes('scapula')) ||
                          (pBoneKey.includes('clavicle') && rLower.includes('clavicle')) ||
                          (pBoneKey.includes('rib') && rLower.includes('rib')) ||
                          (pBoneKey.includes('hip') && (rLower.includes('hip') || rLower.includes('pelvis') || rLower.includes('ilium') || rLower.includes('ischium') || rLower.includes('pubis'))) ||
                          (pBoneKey.includes('mandible') && rLower.includes('mandible')) ||
                          (pBoneKey.includes('atlas') && rLower.includes('atlas')) ||
                          (pBoneKey.includes('occipital') && rLower.includes('occipital')) ||
                          (pBoneKey.includes('temporal') && rLower.includes('temporal')) ||
                          (pBoneKey.includes('sphenoid') && rLower.includes('sphenoid')) ||
                          (pBoneKey.includes('parietal') && rLower.includes('parietal')) ||
                          (pBoneKey.includes('frontal') && rLower.includes('frontal'));

      if (matchesBone) {
        if (isLeft && (rLower.endsWith('.l') || s.meta?.side === 'left')) {
          parentStruct = s;
          break;
        } else if (isRight && (rLower.endsWith('.r') || s.meta?.side === 'right')) {
          parentStruct = s;
          break;
        } else if (!parentStruct) {
          parentStruct = s;
        }
      }
    }

    if (parentStruct) {
      state.systems.skeletal.visible = true;
      if (systemGroups.skeletal) systemGroups.skeletal.visible = true;
      const skPill = document.querySelector('#quick-systems-dock .system-pill[data-sys="skeletal"]');
      if (skPill) {
        skPill.classList.remove('inactive');
        skPill.classList.add('active');
      }

      parentStruct.meshes.forEach(m => m.visible = true);
      selectStructure(parentStruct, queryMeta.name_it || queryName, queryMeta.description);

      focusLandmark({
        id: queryName,
        name: queryMeta.base || queryMeta.name || queryName,
        name_it: queryMeta.name_it || queryName,
        name_la: queryMeta.name_la || queryMeta.name_en || '',
        description: queryMeta.description || '',
        contact: queryMeta.contact,
        anchor: queryMeta.anchor
      }, parentStruct);

      showToast(`Indicato repere 3D: ${queryMeta.name_it || queryName}`);
      return;
    }
  }

  // 2. RICERCA STRUTTURA CON MESH 3D DIRETTA (NERVI, VASI, MUSCOLI, ORGANI, OSSA)
  let struct = state.structuresRegistry.get(queryName);

  if (!struct) {
    const base = queryName.replace(/\.[a-z]$/i, '');
    struct = state.structuresRegistry.get(base) || state.structuresRegistry.get(base + '.r') || state.structuresRegistry.get(base + '.l');
  }

  if (!struct && state.structureLookup.has(qLower)) {
    const canonical = state.structureLookup.get(qLower);
    struct = state.structuresRegistry.get(canonical);
  }

  if (!struct) {
    for (const [key, s] of state.structuresRegistry.entries()) {
      const kLower = key.toLowerCase();
      const itLower = (s.meta?.name_it || '').toLowerCase();
      const laLower = (s.meta?.name_la || '').toLowerCase();
      if (kLower === qLower || itLower === qLower || laLower === qLower ||
          kLower.includes(qLower) || itLower.includes(qLower) || laLower.includes(qLower)) {
        struct = s;
        break;
      }
    }
  }

  let customTitle = null;
  let customDesc = null;

  if (!struct) {
    const parentRoot = resolveAnatomicalParent(queryName) || resolveAnatomicalParent(queryMeta.name_it) || resolveAnatomicalParent(queryMeta.name_la);
    if (parentRoot) {
      for (const [key, s] of state.structuresRegistry.entries()) {
        if (key.toLowerCase().includes(parentRoot)) {
          struct = s;
          customTitle = queryMeta.name_it || queryName;
          customDesc = queryMeta.description || `Punto di repere / componente di: ${s.meta?.name_it || s.id}.`;
          break;
        }
      }
    }
  }

  if (struct && struct.meshes.length > 0) {
    const isOI = isStructureOriginInsertion(struct.id, struct.meta);
    if (isOI) {
      appState.showOriginsInsertions = true;
      state.toggles.originsInsertions = true;
      const qOI = document.getElementById('btn-quick-toggle-oi');
      if (qOI) {
        qOI.classList.add('active');
        const s = qOI.querySelector('.toggle-state');
        if (s) s.textContent = 'ON';
      }
    } else if (struct.system === 'fascia' || (struct.meta && struct.meta.isFascia)) {
      appState.showFascia = true;
      state.toggles.fascia = true;
      const qF = document.getElementById('btn-quick-toggle-fascia');
      if (qF) {
        qF.classList.add('active');
        const s = qF.querySelector('.toggle-state');
        if (s) s.textContent = 'ON';
      }
    } else if (struct.system === 'lymphatic' || (struct.meta && struct.meta.system === 'lymphatic')) {
      appState.showLymphatic = true;
      state.toggles.lymphatic = true;
      const qL = document.getElementById('btn-quick-toggle-lymphatic');
      if (qL) {
        qL.classList.add('active');
        const s = qL.querySelector('.toggle-state');
        if (s) s.textContent = 'ON';
      }
    } else {
      const sysKey = struct.system || struct.meta?.system;
      if (sysKey && appState.systemStates[sysKey] === 'OFF') {
        appState.systemStates[sysKey] = '100%';
        systemCycleStates[sysKey] = 0;
        const dockBtn = document.querySelector(`#quick-systems-dock .bento-dock-btn[data-sys="${sysKey}"]`);
        if (dockBtn) {
          dockBtn.classList.remove('state-hidden', 'state-ghost');
          dockBtn.classList.add('state-100');
          const badge = dockBtn.querySelector('.dock-state-badge');
          if (badge) badge.textContent = '100%';
        }
      }
    }

    if (state.originInsertionViewActive && struct.system === 'muscular') {
      isolateMuscleOnLocomotor(struct);
    } else {
      selectStructure(struct, customTitle, customDesc);
      
      const isSubpart = (queryName !== struct.id && (customTitle || queryMeta.name_it));
      if (isSubpart) {
        focusLandmark({
          id: queryName,
          name_it: queryMeta.name_it || queryName,
          name_la: queryMeta.name_la || queryMeta.name_en || '',
          description: queryMeta.description || '',
          contact: queryMeta.contact,
          anchor: queryMeta.anchor
        }, struct);
      } else {
        focusSelected();
      }
    }
    
    const isEnToast = getAppLang() === 'en';
    if (customTitle) {
      showToast(isEnToast ? `Landmark: ${customTitle}` : `Indicato con freccia: ${customTitle}`);
    } else {
      const dispStruct = getLocalizedStructName(struct, struct.id);
      showToast(isEnToast ? `Selected: ${dispStruct}` : `Evidenziato: ${dispStruct}`);
    }
    return;
  }

  // 3. APERTURA SCHEDA TEORICA COMPLETA PER OGNI ALTRA STRUTTURA DEL DATABASE
  openTheoreticalPanel(
    queryMeta.name_it || queryName,
    queryMeta.name_la || queryMeta.name_en || '',
    queryMeta.system || 'skeletal',
    queryMeta.region || 'Corpo Umano',
    queryMeta.description
  );
  showToast(`Scheda teorica: ${queryMeta.name_it || queryName}`);
}

function populateCatalog() {
  const catalogList = document.getElementById('catalog-list');
  if (!catalogList) return;

  const entries = Object.values(state.structures).slice(0, 100);
  catalogList.innerHTML = entries.map(e => `
    <div class="search-item" data-canonical="${e.name}">
      <div class="search-item-it">${e.name_it}</div>
      <div class="search-item-la">${e.name_la}</div>
    </div>
  `).join('');

  catalogList.querySelectorAll('.search-item').forEach(item => {
    const onSelect = (e) => {
      e.preventDefault();
      const canonical = item.getAttribute('data-canonical');
      findAndFocusStructure(canonical);
    };
    item.addEventListener('pointerdown', onSelect);
    item.addEventListener('click', onSelect);
  });
}

// --- HUD DIAGNOSTICO PRESTAZIONI (FPS, DRAW CALLS, TRIANGOLI, IDLE SLEEP, ECO MODE) ---
let _hudLastTime = performance.now();
let _hudFrames = 0;
let _hudElement = null;

let _renderRequested = true;
let _framesToRenderAfterMotion = 12;
let _stationaryFrameCount = 0;
let _isRenderSleeping = false;
let _isCameraTweening = false;
let _isEcoMode = localStorage.getItem('vesalio_eco_mode') === '1';
let _targetFPS = _isEcoMode ? 30 : 60;
let _frameInterval = 1000 / _targetFPS;
let _lastRenderTime = 0;

function wakeRenderLoop(frames = 20) {
  _stationaryFrameCount = 0;
  if (_framesToRenderAfterMotion < frames) {
    _framesToRenderAfterMotion = frames;
  }
  _renderRequested = true;
  _isRenderSleeping = false;
}

function initPerfHud() {
  const hud = document.getElementById('perf-hud');
  if (!hud) return;
  if (_isEcoMode) hud.classList.add('eco-active');

  hud.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    _isEcoMode = !_isEcoMode;
    _targetFPS = _isEcoMode ? 30 : 60;
    _frameInterval = 1000 / _targetFPS;
    localStorage.setItem('vesalio_eco_mode', _isEcoMode ? '1' : '0');
    hud.classList.toggle('eco-active', _isEcoMode);
    wakeRenderLoop(30);
    showToast(_isEcoMode 
      ? "Risparmio energetico attivo (30 FPS)" 
      : "Prestazioni elevate attive (60 FPS)", 3000);
  });
}

function updatePerformanceHUD(now) {
  _hudFrames++;
  if (now - _hudLastTime >= 500) {
    if (!_hudElement) _hudElement = document.getElementById('perf-hud');
    if (_hudElement && renderer && renderer.info) {
      const fps = Math.round((_hudFrames * 1000) / (now - _hudLastTime));
      const calls = renderer.info.render.calls;
      const triangles = renderer.info.render.triangles;
      const triStr = triangles >= 1000000 
        ? `${(triangles / 1000000).toFixed(1)}M` 
        : triangles >= 1000 
          ? `${Math.round(triangles / 1000)}k` 
          : triangles;
      _hudElement.innerHTML = `FPS: ${fps} · Calls: ${calls} · Tri: ${triStr} · ${_isEcoMode ? 'ECO 30' : '60 FPS'}`;
    }
    _hudFrames = 0;
    _hudLastTime = now;
  }
}

function animate(now) {
  requestAnimationFrame(animate);

  // IDLE SLEEP: Se la scena è statica e la GPU è a riposo, salta rendering ed elaborazione per azzerare i consumi
  if (_isRenderSleeping && !_renderRequested) {
    return;
  }

  const currentNow = now || performance.now();
  // Throttle solo in ECO 30 FPS; a 60 FPS usa il vsync nativo di requestAnimationFrame senza micro-scatti
  if (_isEcoMode) {
    const elapsedSinceLastRender = currentNow - _lastRenderTime;
    if (elapsedSinceLastRender < _frameInterval - 1.5) {
      return;
    }
  }
  _lastRenderTime = currentNow;

  const controlsMoving = controls.update(); // returns true se l'inerzia/damping è attiva

  _cameraMovedThisFrame = !camera.matrixWorld.equals(_lastCameraMatrix);
  if (_cameraMovedThisFrame) {
    _lastCameraMatrix.copy(camera.matrixWorld);
  }

  const isSceneActive = controlsMoving || _cameraMovedThisFrame || _isCameraTweening || _renderRequested;

  if (isSceneActive) {
    _stationaryFrameCount = 0;
    _renderRequested = false;
  } else {
    _stationaryFrameCount++;
  }

  if (state.activeLandmarkCoord) {
    updateLandmarkFloatingTag();
  }

  if (skullStudio && skullStudio.active) {
    skullStudio.updateFloatingTags();
  }

  updateLeaderCalloutPositions();
  _forceLabelUpdate = false;

  renderer.render(scene, camera);

  updatePerformanceHUD(currentNow);

  // Se la telecamera è ferma per oltre 12 frame, entra in sonno profondo (0 FPS)
  if (_stationaryFrameCount > _framesToRenderAfterMotion) {
    _isRenderSleeping = true;
    if (!_hudElement) _hudElement = document.getElementById('perf-hud');
    if (_hudElement) {
      _hudElement.innerHTML = `<span style="color:#2dd4bf;font-weight:600;">GPU Idle (0 FPS)</span> · ${_isEcoMode ? 'ECO 30' : '60 FPS'}`;
    }
  }
}

// ============================================================================
// TUTORIAL INTERATTIVO AL PRIMO AVVIO (Desktop, Tablet / iPad & Mobile)
// ============================================================================
const TUTORIAL_STORAGE_KEY = 'vesalio_tutorial_seen_v1';
let _tutorialStep = 0;

function updateOnboardingSlide() {
  const slides = document.querySelectorAll('#onboarding-modal .onboarding-slide');
  const dots = document.querySelectorAll('#onboarding-dots .dot');
  const total = slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === _tutorialStep));
  dots.forEach((d, i) => d.classList.toggle('active', i === _tutorialStep));

  const btnPrev = document.getElementById('btn-tutorial-prev');
  const btnNext = document.getElementById('btn-tutorial-next');
  const btnSkull = document.getElementById('btn-tutorial-go-skull');

  if (btnPrev) btnPrev.style.display = _tutorialStep > 0 ? 'inline-flex' : 'none';
  const isLast = _tutorialStep >= total - 1;
  if (btnNext) btnNext.textContent = isLast ? 'Inizia ad Esplorare' : 'Avanti';
  if (btnSkull) btnSkull.style.display = isLast ? 'inline-flex' : 'none';
}

function openOnboardingTutorial() {
  const modal = document.getElementById('onboarding-modal');
  if (!modal) return;
  _tutorialStep = 0;
  updateOnboardingSlide();
  modal.style.display = 'flex';
}

function closeOnboardingTutorial(markSeen = true) {
  const modal = document.getElementById('onboarding-modal');
  if (modal) modal.style.display = 'none';
  if (markSeen) {
    try { localStorage.setItem(TUTORIAL_STORAGE_KEY, '1'); } catch (_) {}
  }
}

function maybeShowFirstRunTutorial() {
  let seen = false;
  try { seen = localStorage.getItem(TUTORIAL_STORAGE_KEY) === '1'; } catch (_) {}
  if (!seen) {
    openOnboardingTutorial();
  }
}

function initOnboardingTutorial() {
  const modal = document.getElementById('onboarding-modal');
  if (!modal) return;

  document.getElementById('btn-open-tutorial')?.addEventListener('click', () => {
    document.getElementById('sidebar-left')?.classList.remove('open');
    openOnboardingTutorial();
  });

  document.getElementById('btn-tutorial-skip')?.addEventListener('click', () => {
    closeOnboardingTutorial(true);
  });

  document.getElementById('btn-tutorial-prev')?.addEventListener('click', () => {
    if (_tutorialStep > 0) {
      _tutorialStep--;
      updateOnboardingSlide();
    }
  });

  document.getElementById('btn-tutorial-next')?.addEventListener('click', () => {
    const total = document.querySelectorAll('#onboarding-modal .onboarding-slide').length;
    if (_tutorialStep < total - 1) {
      _tutorialStep++;
      updateOnboardingSlide();
    } else {
      closeOnboardingTutorial(true);
    }
  });

  document.getElementById('btn-tutorial-go-skull')?.addEventListener('click', () => {
    closeOnboardingTutorial(true);
    skullStudio?.enter();
  });

  document.querySelectorAll('#onboarding-dots .dot').forEach(dot => {
    dot.addEventListener('click', () => {
      _tutorialStep = parseInt(dot.getAttribute('data-dot'), 10) || 0;
      updateOnboardingSlide();
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeOnboardingTutorial(true);
  });
}

// ============================================================================
// PWA INSTALLABILE & MODALITÀ OFFLINE (iPad / Safari / Chrome / Edge)
// ============================================================================
let _deferredInstallPrompt = null;

function initPWAOfflineSupport() {
  const installBtn = document.getElementById('btn-pwa-install');
  const offlineBtn = document.getElementById('btn-pwa-offline-all');
  const statusEl = document.getElementById('pwa-status-text');

  // Registra il Service Worker (funziona su HTTPS GitHub Pages e localhost)
  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').then(() => {
      if (statusEl) statusEl.textContent = getAppLang() === 'en'
        ? 'Offline mode ready: visited 3D models are cached automatically.'
        : 'Modalità offline pronta: i modelli visitati vengono salvati in cache.';
    }).catch((err) => {
      console.warn('[KORP3D PWA] SW non registrato:', err);
    });

    navigator.serviceWorker.addEventListener('message', (event) => {
      if (event.data?.type === 'OFFLINE_PROGRESS') {
        const { done, total } = event.data;
        if (statusEl) {
          statusEl.textContent = done >= total
            ? `Offline completo pronto (${done}/${total} modelli 3D salvati)!`
            : `Download offline in corso: ${done}/${total} modelli 3D...`;
        }
        if (done >= total) {
          showToast('Tutti i modelli 3D sono ora disponibili anche Offline!', 3500);
        }
      }
    });
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _deferredInstallPrompt = e;
    if (installBtn) installBtn.textContent = 'Installa App su questo dispositivo';
  });

  installBtn?.addEventListener('click', async () => {
    if (_deferredInstallPrompt) {
      _deferredInstallPrompt.prompt();
      const choice = await _deferredInstallPrompt.userChoice;
      _deferredInstallPrompt = null;
      if (choice?.outcome === 'accepted') {
        showToast('KORP3D installata come App!');
      }
    } else {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOS) {
        showToast('Su iPad/iPhone: tocca Condividi ⎋ in Safari → "Aggiungi a schermata Home"', 5000);
      } else {
        showToast('Nel browser: clicca l’icona Installa nella barra indirizzi o "Aggiungi alla schermata Home"', 4500);
      }
    }
  });

  offlineBtn?.addEventListener('click', async () => {
    if (!('serviceWorker' in navigator)) {
      showToast('Modalità offline non supportata da questo browser.');
      return;
    }
    const reg = await navigator.serviceWorker.ready;
    if (reg.active) {
      if (statusEl) statusEl.textContent = 'Avvio salvataggio completo di tutti i modelli 3D...';
      reg.active.postMessage({ type: 'PRECACHE_ALL_MODELS' });
      showToast('Download di tutti gli 8 modelli 3D per uso offline avviato in background');
    }
  });
}

// ============================================================================
// KO-FI FULL-SCREEN SUPPORT EXPERIENCE (https://ko-fi.com/calliandrea)
// Trigger: 70s · 3° cambio sezione · 10 / 20 / 30 strutture · ogni 10 minuti
// ============================================================================
const KOFI_USERNAME = 'calliandrea';
const KOFI_SUPPORTER_KEY = 'vesalio_kofi_supported_until';
let _kofiModalShownCount = 0;
let _kofiStudioSwitchCount = 0;
let _kofiStructureSelectCount = 0;
let _kofiLastShownTs = 0;
let _kofiSecondsSinceLastPrompt = 0;

function isKofiMutedForSupporter() {
  try {
    const until = parseInt(localStorage.getItem(KOFI_SUPPORTER_KEY) || '0', 10);
    return Date.now() < until;
  } catch (_) {
    return false;
  }
}

function isAnyBlockingModalOpen() {
  const ids = ['onboarding-modal', 'credits-modal', 'kofi-modal', 'loading-overlay'];
  return ids.some(id => {
    const el = document.getElementById(id);
    return el && el.style.display !== 'none' && getComputedStyle(el).display !== 'none';
  });
}

function ensureKofiIframeLoaded() {
  const wrap = document.getElementById('kofi-embed-container');
  if (!wrap || wrap.querySelector('iframe')) return;
  wrap.innerHTML = `<iframe src="https://ko-fi.com/${KOFI_USERNAME}/?hidefeed=true&widget=true&embed=true" title="Sostieni KORP3D su Ko-fi" allow="payment"></iframe>`;
}

function openKofiModal() {
  const modal = document.getElementById('kofi-modal');
  if (!modal) return;
  ensureKofiIframeLoaded();
  modal.style.display = 'flex';
  _kofiLastShownTs = Date.now();
  _kofiSecondsSinceLastPrompt = 0;
  _kofiModalShownCount++;
}

function trackKofiStructureSelection() {
  if (isKofiMutedForSupporter()) return;
  _kofiStructureSelectCount++;
  const hitMilestone = (
    _kofiStructureSelectCount === 10 ||
    _kofiStructureSelectCount === 20 ||
    _kofiStructureSelectCount === 30 ||
    (_kofiStructureSelectCount > 30 && (_kofiStructureSelectCount - 30) % 15 === 0)
  );
  if (hitMilestone && Date.now() - _kofiLastShownTs > 20000) {
    setTimeout(() => {
      if (!isAnyBlockingModalOpen() && !isKofiMutedForSupporter()) {
        openKofiModal();
      }
    }, 650);
  }
}
window.__vesalioTrackSelection = trackKofiStructureSelection;

function initKofiSupportBanners() {
  const modal = document.getElementById('kofi-modal');

  // Bannerino fisso sempre presente nella barra in alto
  document.getElementById('btn-kofi-top-pill')?.addEventListener('click', () => {
    openKofiModal();
  });

  document.getElementById('btn-open-kofi-drawer')?.addEventListener('click', () => {
    document.getElementById('sidebar-left')?.classList.remove('open');
    openKofiModal();
  });

  // Chiusura ESPLICITA solo su X, "Continua gratis" o "Ho già sostenuto" (NON cliccando sullo sfondo!)
  document.getElementById('btn-close-kofi-modal')?.addEventListener('click', () => {
    if (modal) modal.style.display = 'none';
  });

  document.getElementById('btn-kofi-later')?.addEventListener('click', () => {
    if (modal) modal.style.display = 'none';
  });

  document.getElementById('btn-kofi-already')?.addEventListener('click', () => {
    if (modal) modal.style.display = 'none';
    try {
      localStorage.setItem(KOFI_SUPPORTER_KEY, String(Date.now() + 7 * 24 * 3600 * 1000));
    } catch (_) {}
    showToast('Grazie per il supporto a KORP3D.', 3500);
  });

  // Contatore di utilizzo effettivo (non perde mai il trigger se l'utente sta leggendo il tutorial!)
  let activeUsageSeconds = 0;
  let first70sFired = false;

  setInterval(() => {
    if (document.hidden || isKofiMutedForSupporter() || isAnyBlockingModalOpen()) return;
    activeUsageSeconds++;
    _kofiSecondsSinceLastPrompt++;

    // Trigger 1: Schermata Ko-fi garantita dopo esattamente 70 secondi di utilizzo effettivo
    if (!first70sFired && activeUsageSeconds >= 70) {
      first70sFired = true;
      openKofiModal();
      return;
    }

    // Trigger 4: Riapertura periodica ogni 20 minuti (1200s) di utilizzo attivo
    if (first70sFired && _kofiSecondsSinceLastPrompt >= 1200) {
      openKofiModal();
    }
  }, 1000);

  // Trigger 2: Al 3° cambio di sezione (Corpo / Cranio / Odonto / Articolazioni)
  ['mode-btn-body', 'mode-btn-skull', 'mode-btn-dental', 'mode-btn-joints'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => {
      _kofiStudioSwitchCount++;
      if (_kofiStudioSwitchCount % 3 === 0 && !isKofiMutedForSupporter() && _kofiSecondsSinceLastPrompt >= 20) {
        setTimeout(() => {
          if (!isAnyBlockingModalOpen() && !isKofiMutedForSupporter()) {
            openKofiModal();
          }
        }, 700);
      }
    });
  });
}

init().then(() => {
  animate();
});
