// ============================================================================
// KORP3D v2.1 — INTERACTIVE 3D HERO SHOWCASE (Three.js + Real Atlas Models)
// - Instant poster fallback (korp3d-hero.jpg) while skeletal.glb streams in
// - Cinematic studio lighting, smooth 360° turntable, interactive drag-to-orbit
// - Live preset switcher: Busto 3D · Cranio · Muscoli · Vasi
// - Auto-pauses WebGL loop when scrolled out of viewport (0% idle GPU)
// ============================================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

function initHero3D() {
  const stage = document.getElementById('hero-3d-stage');
  const canvas = document.getElementById('hero-3d-canvas');
  const poster = document.getElementById('hero-3d-poster');
  const statusBadge = document.getElementById('hero-3d-status');
  if (!stage || !canvas) return;

  // Verifica WebGL silenziosa: se non disponibile, mantiene il poster HD senza errori
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.05, 30);
  camera.position.set(0.32, 1.48, 1.18);

  // Illuminazione Cinematografica da Studio Medico (Key calda + Rim Ciano + Fill morbida)
  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e2430, 0.85);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff1dc, 2.2);
  keyLight.position.set(1.8, 2.4, 2.2);
  scene.add(keyLight);

  const rimCyan = new THREE.DirectionalLight(0x72b4d0, 2.4);
  rimCyan.position.set(-2.0, 1.9, -1.6);
  scene.add(rimCyan);

  const warmFill = new THREE.PointLight(0xeab05c, 1.1, 6);
  warmFill.position.set(0.9, 1.1, -1.2);
  scene.add(warmFill);

  // OrbitControls: trascina per ruotare, scroll pagina libero (enableZoom = false)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.target.set(0, 1.38, 0);
  controls.minPolarAngle = Math.PI * 0.24;
  controls.maxPolarAngle = Math.PI * 0.72;
  controls.update();

  const rootPivot = new THREE.Group();
  scene.add(rootPivot);

  const loader = new GLTFLoader();
  const loadedModels = {
    skeletal: null,
    muscular: null,
    cardiovascular: null
  };
  const loadingFlags = {
    muscular: false,
    cardiovascular: false
  };

  // Materiali studio raffinati per la preview Hero
  const boneMat = new THREE.MeshStandardMaterial({
    color: 0xe6dac3,
    roughness: 0.52,
    metalness: 0.04
  });
  const boneGhostMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.5,
    metalness: 0.05,
    transparent: true,
    opacity: 0.30,
    depthWrite: false
  });
  const muscleMat = new THREE.MeshStandardMaterial({
    color: 0xb53c3c,
    roughness: 0.56,
    metalness: 0.06
  });
  const arteryMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0x6b0f1a,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.1
  });
  const veinMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    emissive: 0x0f2557,
    emissiveIntensity: 0.35,
    roughness: 0.35,
    metalness: 0.1
  });

  // Colori didattici discreti per il preset "Cranio" nella Hero
  const skullColors = {
    frontal: 0xe7dcc6,
    parietal: 0xd9a154,
    temporal: 0x6ca9c9,
    sphenoid: 0xc97b7b,
    occipital: 0x9aa8c4,
    maxilla: 0xdccbb0,
    mandible: 0xe4d5bc,
    zygomatic: 0x6ec3a7
  };

  let activePreset = 'bust';
  let userDragging = false;
  let resumeSpinTimer = null;
  let isVisibleInViewport = true;
  let firstReady = false;

  // Camera Tween State
  let camTween = null;
  function tweenCamera(targetPos, targetLook, duration = 850) {
    camTween = {
      startPos: camera.position.clone(),
      endPos: targetPos.clone(),
      startLook: controls.target.clone(),
      endLook: targetLook.clone(),
      startTime: performance.now(),
      duration
    };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  controls.addEventListener('start', () => {
    userDragging = true;
    camTween = null;
    clearTimeout(resumeSpinTimer);
  });
  controls.addEventListener('end', () => {
    clearTimeout(resumeSpinTimer);
    resumeSpinTimer = setTimeout(() => {
      userDragging = false;
    }, 2600);
  });

  function setStatus(txt, hide = false) {
    if (!statusBadge) return;
    statusBadge.textContent = txt;
    statusBadge.style.opacity = hide ? '0' : '1';
  }

  function styleSkeletalForPreset(preset) {
    if (!loadedModels.skeletal) return;
    const isSkull = preset === 'skull';
    const isVessels = preset === 'vessels';

    loadedModels.skeletal.traverse(node => {
      if (!node.isMesh) return;
      const n = (node.name || '').toLowerCase();
      if (isVessels) {
        node.material = boneGhostMat;
      } else if (isSkull) {
        let chosenHex = null;
        for (const k in skullColors) {
          if (n.includes(k)) { chosenHex = skullColors[k]; break; }
        }
        if (chosenHex) {
          if (!node.userData._heroColorMat) {
            node.userData._heroColorMat = new THREE.MeshStandardMaterial({
              color: chosenHex,
              roughness: 0.48,
              metalness: 0.05
            });
          }
          node.material = node.userData._heroColorMat;
        } else {
          node.material = boneMat;
        }
      } else {
        node.material = boneMat;
      }
    });
  }

  function loadExtraModel(key, url) {
    if (loadedModels[key] || loadingFlags[key]) return Promise.resolve();
    loadingFlags[key] = true;
    setStatus(key === 'muscular' ? 'Caricamento Muscoli 3D…' : 'Caricamento Vasi 3D…', false);

    return new Promise((resolve) => {
      loader.load(
        url,
        (gltf) => {
          const obj = gltf.scene;
          obj.traverse(node => {
            if (!node.isMesh) return;
            const n = (node.name || '').toLowerCase();
            if (key === 'muscular') {
              // Nascondi fasce e inserzioni per una preview muscolare pulita
              if (/(fascia|aponeurosis|retinaculum|origin|insertion|\.or\b|\.ol\b|\.ir\b|\.il\b)/i.test(n)) {
                node.visible = false;
              } else {
                node.material = muscleMat;
              }
            } else if (key === 'cardiovascular') {
              const isVein = /(vein|vena|venous|sinus|jugular|saphenous|cephalic|basilic|azygos|cava)/i.test(n);
              node.material = isVein ? veinMat : arteryMat;
            }
          });
          obj.visible = false;
          rootPivot.add(obj);
          loadedModels[key] = obj;
          loadingFlags[key] = false;
          setStatus('3D Interattivo · Trascina per ruotare', false);
          resolve();
        },
        undefined,
        () => {
          loadingFlags[key] = false;
          resolve();
        }
      );
    });
  }

  async function applyPreset(preset) {
    activePreset = preset;
    document.querySelectorAll('.hero-3d-pill').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-hero-preset') === preset);
    });

    if (preset === 'muscles') {
      await loadExtraModel('muscular', './app/models/muscular.glb');
    } else if (preset === 'vessels') {
      await loadExtraModel('cardiovascular', './app/models/cardiovascular.glb');
    }

    if (loadedModels.skeletal) loadedModels.skeletal.visible = true;
    if (loadedModels.muscular) loadedModels.muscular.visible = (preset === 'muscles');
    if (loadedModels.cardiovascular) loadedModels.cardiovascular.visible = (preset === 'vessels');
    styleSkeletalForPreset(preset);

    if (preset === 'skull') {
      tweenCamera(new THREE.Vector3(0.20, 1.62, 0.42), new THREE.Vector3(0, 1.59, 0.01), 900);
    } else if (preset === 'muscles') {
      tweenCamera(new THREE.Vector3(0.36, 1.38, 1.30), new THREE.Vector3(0, 1.28, 0), 900);
    } else if (preset === 'vessels') {
      tweenCamera(new THREE.Vector3(-0.34, 1.34, 1.24), new THREE.Vector3(0, 1.24, 0), 900);
    } else {
      // 'bust': inquadratura iconica busto + cranio + torace
      tweenCamera(new THREE.Vector3(0.34, 1.46, 1.15), new THREE.Vector3(0, 1.36, 0), 900);
    }
  }

  document.querySelectorAll('.hero-3d-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      applyPreset(btn.getAttribute('data-hero-preset') || 'bust');
    });
  });

  // Carica subito il vero modello scheletrico 3D dell'atlante!
  setStatus('Caricamento modello 3D reale…', false);
  loader.load(
    './app/models/skeletal.glb',
    (gltf) => {
      const skel = gltf.scene;
      skel.traverse(node => {
        if (node.isMesh) {
          node.material = boneMat;
        }
      });
      rootPivot.add(skel);
      loadedModels.skeletal = skel;
      firstReady = true;

      // Rivela il canvas 3D dissolvendo il poster statico!
      canvas.classList.add('ready');
      if (poster) poster.classList.add('faded');
      setStatus('3D Live · Trascina per ruotare', false);

      // Leggero ingresso cinematografico della camera
      camera.position.set(0.55, 1.56, 1.42);
      tweenCamera(new THREE.Vector3(0.34, 1.46, 1.15), new THREE.Vector3(0, 1.36, 0), 1100);
    },
    undefined,
    () => {
      // Fallback silenzioso sul poster HD
      setStatus('', true);
    }
  );

  // Risparmio GPU: sospendi render loop quando la Hero esce dallo schermo
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      isVisibleInViewport = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.05 });
    obs.observe(stage);
  }

  const clock = new THREE.Clock();
  function tick(now) {
    requestAnimationFrame(tick);
    if (!firstReady || !isVisibleInViewport || document.hidden) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;

    // Rotazione morbida 360° + leggera levitazione organica
    if (!userDragging) {
      rootPivot.rotation.y += dt * (activePreset === 'skull' ? 0.34 : 0.26);
    }
    rootPivot.position.y = Math.sin(t * 1.35) * 0.008;

    if (camTween) {
      const p = Math.min((now - camTween.startTime) / camTween.duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
      controls.target.lerpVectors(camTween.startLook, camTween.endLook, ease);
      if (p >= 1) camTween = null;
    }

    controls.update();
    renderer.render(scene, camera);
  }

  requestAnimationFrame(tick);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHero3D);
} else {
  initHero3D();
}
