// ============================================================================
// KORP3D v2.0 — LANDING HUB INTERACTIVITY
// - Floating glass navbar on scroll
// - Live Global Search over structures.js + landmarks_exact.js + curated modules
// - Plate category filters + PWA device install tabs & native install prompt
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Floating Glass Navbar on Scroll
  const topbar = document.getElementById('topbar');
  const syncTopbar = () => {
    if (!topbar) return;
    topbar.classList.toggle('scrolled', window.scrollY > 28);
  };
  window.addEventListener('scroll', syncTopbar, { passive: true });
  syncTopbar();

  // 2. Plate Filter Pills
  const filterBtns = document.querySelectorAll('.plates-filter-bar .filter-pill');
  const plateCards = document.querySelectorAll('#plates-grid .plate-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));
      plateCards.forEach(card => {
        const cardCat = card.getAttribute('data-cat');
        const show = (cat === 'all' || cardCat === cat);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });

  // 3. PWA Device Tabs (iPhone/iPad · Android · Mac/PC)
  const deviceTabs = document.querySelectorAll('.pwa-device-tabs .device-tab');
  const devicePanels = document.querySelectorAll('.pwa-guide-card .device-panel');
  deviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const dev = tab.getAttribute('data-device');
      deviceTabs.forEach(t => t.classList.toggle('active', t === tab));
      devicePanels.forEach(p => p.classList.toggle('active', p.getAttribute('data-panel') === dev));
    });
  });

  // 4. Native PWA Install Prompt
  let deferredInstall = null;
  const installBtn = document.getElementById('btn-landing-pwa-install');
  const statusEl = document.getElementById('landing-pwa-status');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e;
    if (statusEl) statusEl.textContent = 'Pronta per l’installazione diretta su questo dispositivo.';
  });

  installBtn?.addEventListener('click', async () => {
    if (deferredInstall) {
      deferredInstall.prompt();
      const choice = await deferredInstall.userChoice;
      deferredInstall = null;
      if (choice?.outcome === 'accepted' && statusEl) {
        statusEl.textContent = 'KORP3D installata con successo sulla schermata Home!';
      }
      return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS && statusEl) {
      statusEl.textContent = 'Su iPhone/iPad (Safari): tocca Condividi ⎋ in basso → "Aggiungi alla schermata Home".';
    } else if (statusEl) {
      statusEl.textContent = 'Clicca l’icona Installa nella barra indirizzi del browser oppure segui i 3 passi qui a destra.';
    }
  });

  // 5. Global Live Search across KORP3D Modules + Structures + Landmarks
  const searchInput = document.getElementById('landing-search-input');
  const searchClear = document.getElementById('landing-search-clear');
  const searchGo = document.getElementById('landing-search-go');
  const dropdown = document.getElementById('landing-search-dropdown');

  const curatedShortcuts = [
    { label: 'Studio del Cranio & Suture (22 ossa, 18 suture)', sub: 'Neurocranio · Splancnocranio · Esploso 3D', badge: 'Modulo Cranio', url: './app/?mode=skull', keys: 'cranio skull suture coronale sagittale lambdoidea pterion bregma lambda' },
    { label: 'Fori della Base & Nervi Cranici I–XII', sub: 'Forame magno, ovale, rotondo, giugulare, trigemino, vago', badge: 'Neuroanatomia', url: './app/?mode=skull&tab=foramina', keys: 'fori base cranica nervi cranici cn trigemino facciale vago ottico olfattivo forame' },
    { label: 'Odontoiatria — Arcate FDI (11–47) & ATM', sub: '28 denti 3D, apertura mandibolare, Trigemino V2/V3', badge: 'Odonto & ATM', url: './app/?mode=dental', keys: 'denti odontoiatria fdi molare incisivo canino atm temporomandibolare mandibola' },
    { label: 'Articolazione della Spalla', sub: 'Gleno-omerale, cercine, cuffia dei rotatori', badge: 'Articolazioni', url: './app/?mode=joints&joint=shoulder', keys: 'spalla shoulder omero scapola cuffia rotatori cercine glenoideo' },
    { label: 'Articolazione del Ginocchio', sub: 'LCA, LCP, menischi, collaterali, capsula', badge: 'Articolazioni', url: './app/?mode=joints&joint=knee', keys: 'ginocchio knee crociato lca lcp menisco rotula tibia femore' },
    { label: 'Articolazione dell’Anca', sub: 'Coxofemorale, acetabolo, legamento di Bertin', badge: 'Articolazioni', url: './app/?mode=joints&joint=hip', keys: 'anca hip femore acetabolo bertin ileofemorale bacino' },
    { label: 'Articolazione del Gomito', sub: 'Legamento anulare, collaterali ulnare e radiale', badge: 'Articolazioni', url: './app/?mode=joints&joint=elbow', keys: 'gomito elbow omero radio ulna anulare' }
  ];

  let searchIndex = null;
  function buildSearchIndex() {
    if (searchIndex) return searchIndex;
    searchIndex = [];
    const seen = new Set();

    // Strutture principali da structures.js
    const db = window.STRUCTURES_DATA || window.ANATOMY_STRUCTURES || null;
    if (db && typeof db === 'object') {
      const sysLabels = {
        skeletal: 'Scheletro',
        muscular: 'Muscoli',
        cardiovascular: 'Vasi',
        nervous: 'Nervi',
        visceral: 'Organi',
        joints: 'Articolazioni',
        lymphatic: 'Linfatico'
      };
      for (const key in db) {
        const item = db[key];
        if (!item) continue;
        const nameIt = (item.name_it || item.name_en || key).replace(/^\((.+)\)$/, '$1');
        const nameLa = (item.name_la || '').replace(/^\((.+)\)$/, '$1');
        const dedup = nameIt.toLowerCase();
        if (seen.has(dedup)) continue;
        seen.add(dedup);
        searchIndex.push({
          id: key,
          label: nameIt,
          sub: nameLa || item.name_en || '',
          badge: item.isLandmark ? 'Repere 3D' : (sysLabels[item.system] || 'Struttura 3D'),
          url: `./app/?search=${encodeURIComponent(key)}`,
          hay: `${nameIt} ${nameLa} ${item.name_en || ''} ${key}`.toLowerCase()
        });
      }
    }

    // Reperi esatti da landmarks_exact.js
    if (window.LANDMARKS_EXACT) {
      for (const boneKey in window.LANDMARKS_EXACT) {
        const list = window.LANDMARKS_EXACT[boneKey];
        if (!Array.isArray(list)) continue;
        for (const lm of list) {
          const nameIt = (lm.name_it || lm.clean_name || lm.name || '').replace(/^\((.+)\)$/, '$1');
          const dedup = nameIt.toLowerCase();
          if (!nameIt || seen.has(dedup)) continue;
          seen.add(dedup);
          searchIndex.push({
            id: lm.id,
            label: nameIt,
            sub: (lm.name_la || '').replace(/^\((.+)\)$/, '$1'),
            badge: 'Repere Osseo',
            url: `./app/?search=${encodeURIComponent(lm.id)}`,
            hay: `${nameIt} ${lm.name_la || ''} ${lm.clean_name || ''} ${boneKey}`.toLowerCase()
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
    const results = [];

    for (const s of curatedShortcuts) {
      if (s.label.toLowerCase().includes(q) || s.keys.includes(q) || s.keys.includes(qAlt)) {
        results.push(s);
      }
    }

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

    const merged = [...results, ...starts, ...contains].slice(0, 10);
    if (merged.length === 0) {
      dropdown.innerHTML = `
        <a class="landing-search-item" href="./app/?search=${encodeURIComponent(raw.trim())}">
          <div>
            <strong>Cerca "${raw.trim()}" nell'Atlante 3D</strong>
            <small>Apri direttamente il viewer completo KORP3D</small>
          </div>
          <span class="landing-search-badge">Apri 3D →</span>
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
      if (firstLink) {
        window.location.href = firstLink.getAttribute('href');
      } else if (searchInput.value.trim()) {
        window.location.href = `./app/?search=${encodeURIComponent(searchInput.value.trim())}`;
      }
    } else if (e.key === 'Escape') {
      dropdown?.classList.remove('open');
    }
  });

  searchGo?.addEventListener('click', () => {
    const val = (searchInput?.value || '').trim();
    const firstLink = dropdown?.querySelector('a.landing-search-item');
    if (firstLink) {
      window.location.href = firstLink.getAttribute('href');
    } else if (val) {
      window.location.href = `./app/?search=${encodeURIComponent(val)}`;
    } else {
      window.location.href = './app/';
    }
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
});
