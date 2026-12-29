// ============================================================================
// VESALIO STUDIO — CONNETTORE WIKIPEDIA DINAMICO (IT -> LATINO -> EN)
// Usa le API pubbliche MediaWiki / REST (CORS origin=*, nessuna API key)
// ============================================================================

const wikiCache = new Map();

// Pulisce i suffissi di lateralità e tecnici per migliorare il match su Wikipedia
export function cleanAnatomicalTerm(raw) {
  if (!raw) return '';
  return raw
    .replace(/\([^)]*(dx|sx|destr|sinistr|left|right|dexter|sinister)[^)]*\)/gi, '')
    .replace(/\b(destro|sinistro|destra|sinistra|dexter|sinister|left|right)\b/gi, '')
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSearchUrl(lang, term) {
  const q = encodeURIComponent(term);
  return `https://${lang}.wikipedia.org/w/index.php?search=${q}`;
}

async function fetchRestSummary(lang, title) {
  const slug = encodeURIComponent(title.replace(/\s+/g, '_'));
  const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${slug}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || data.type === 'disambiguation' || !data.extract) return null;
  return {
    found: true,
    lang: lang.toUpperCase(),
    title: data.title,
    extract: data.extract,
    url: data.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${slug}`,
    thumbnail: data.thumbnail?.source || null
  };
}

async function searchMediaWikiTitle(lang, query) {
  const params = new URLSearchParams({
    action: 'query',
    list: 'search',
    srsearch: query,
    srlimit: '3',
    format: 'json',
    origin: '*'
  });
  const res = await fetch(`https://${lang}.wikipedia.org/w/api.php?${params.toString()}`);
  if (!res.ok) return null;
  const data = await res.json();
  const hits = data?.query?.search || [];
  if (hits.length === 0) return null;

  // Preferisce risultati chiaramente anatomici / medici
  const anatomyCue = lang === 'it'
    ? /anatom|osso|ossa|muscol|nerv|arteri|ven|sutur|cranio|organ|articolaz|legament|cartilagin|fossa|foro|tessut|corpo umano|scheletr/i
    : /anatom|bone|muscle|nerve|artery|vein|suture|skull|crani|organ|joint|ligament|cartilage|fossa|foramen|human body|skelet/i;

  const stopWords = new Set(['foro', 'osso', 'ossa', 'nervo', 'sutura', 'muscolo', 'arteria', 'vena', 'fossa', 'canale', 'legamento', 'articolazione', 'della', 'dello', 'delle', 'degli', 'bone', 'nerve', 'foramen', 'suture', 'muscle', 'artery', 'vein', 'joint', 'ligament']);
  const allWords = query.toLowerCase().split(/\s+/).filter(w => w.length >= 4);
  const specificWords = allWords.filter(w => !stopWords.has(w));
  const qWords = specificWords.length > 0 ? specificWords : allWords;
  for (const h of hits) {
    const combined = `${h.title} ${h.snippet || ''}`;
    const titleLow = h.title.toLowerCase();
    const sharesWord = qWords.some(w => titleLow.includes(w));
    if (sharesWord && anatomyCue.test(combined)) {
      return h.title;
    }
  }

  // Fallback al primo risultato solo se il titolo contiene almeno una parola chiave
  if (qWords.some(w => hits[0].title.toLowerCase().includes(w))) {
    return hits[0].title;
  }
  return null;
}

/**
 * Risolve una struttura anatomica (o sutura / punto craniometrico) su Wikipedia
 * restituendo estratto verificato, link diretto e lingua (IT o fallback EN).
 */
export async function resolveWikipediaEntry({ nameIt = '', nameLa = '', nameEn = '', contextHint = 'anatomia' }) {
  const cleanIt = cleanAnatomicalTerm(nameIt);
  const cleanLa = cleanAnatomicalTerm(nameLa);
  const cleanEn = cleanAnatomicalTerm(nameEn);

  const cacheKey = `${cleanIt.toLowerCase()}|${cleanLa.toLowerCase()}|${cleanEn.toLowerCase()}`;
  if (wikiCache.has(cacheKey)) {
    return wikiCache.get(cacheKey);
  }

  const fallback = {
    found: false,
    lang: 'IT',
    title: cleanIt || cleanLa || cleanEn,
    extract: '',
    url: buildSearchUrl('it', cleanIt || cleanLa || cleanEn),
    fallbackEnUrl: cleanEn || cleanLa ? buildSearchUrl('en', cleanEn || cleanLa) : null
  };

  if (!cleanIt && !cleanLa && !cleanEn) {
    return fallback;
  }

  try {
    // 1. Tentativo diretto su Wikipedia Italia (nome italiano, poi nome latino)
    const directItCandidates = [cleanIt, cleanIt.replace(/^Ossa\s+/i, 'Osso '), cleanLa].filter(Boolean);
    for (const cand of [...new Set(directItCandidates)]) {
      const hit = await fetchRestSummary('it', cand);
      if (hit) {
        wikiCache.set(cacheKey, hit);
        return hit;
      }
    }

    // 2. Ricerca mirata su Wikipedia Italia (es. "Sutura coronale", "Osso sfenoide")
    if (cleanIt) {
      const searchedIt = await searchMediaWikiTitle('it', `${cleanIt} ${contextHint}`);
      if (searchedIt) {
        const hit = await fetchRestSummary('it', searchedIt);
        if (hit) {
          wikiCache.set(cacheKey, hit);
          return hit;
        }
      }
    }

    // 3. Fallback Wikipedia Inglese (copertura quasi totale per TA2 / termini anatomici specifici)
    const enQuery = cleanEn || cleanLa;
    if (enQuery) {
      const directEn = await fetchRestSummary('en', enQuery);
      if (directEn) {
        wikiCache.set(cacheKey, directEn);
        return directEn;
      }
      const searchedEn = await searchMediaWikiTitle('en', `${enQuery} anatomy`);
      if (searchedEn) {
        const hit = await fetchRestSummary('en', searchedEn);
        if (hit) {
          wikiCache.set(cacheKey, hit);
          return hit;
        }
      }
    }
  } catch (err) {
    console.warn('[Vesalio Wikipedia] Avviso lookup:', err);
  }

  wikiCache.set(cacheKey, fallback);
  return fallback;
}

/**
 * Renderizza una card pulita "Fonte Wikipedia" dentro un contenitore DOM.
 */
export function renderWikipediaBox(containerEl, params) {
  if (!containerEl) return;

  const reqToken = String(Date.now()) + '_' + Math.random().toString(36).slice(2, 7);
  containerEl.dataset.wikiReq = reqToken;

  const cleanLabel = cleanAnatomicalTerm(params.nameIt || params.nameLa || params.nameEn || 'Anatomia');
  const instantSearchUrl = buildSearchUrl('it', cleanLabel);

  containerEl.style.display = 'block';
  containerEl.innerHTML = `
    <div class="wiki-source-head">
      <div class="wiki-source-brand">
        <span class="wiki-w-badge">W</span>
        <span>Fonte Wikipedia</span>
      </div>
      <a class="wiki-ext-link" href="${instantSearchUrl}" target="_blank" rel="noopener noreferrer">Cerca ↗</a>
    </div>
    <div class="wiki-source-body wiki-loading">Ricerca voce ufficiale su Wikipedia...</div>
  `;

  resolveWikipediaEntry(params).then(info => {
    if (containerEl.dataset.wikiReq !== reqToken) return; // Richiesta superata da un nuovo click

    if (info.found) {
      const shortExtract = info.extract.length > 260
        ? info.extract.slice(0, 257).trimEnd() + '...'
        : info.extract;

      containerEl.innerHTML = `
        <div class="wiki-source-head">
          <div class="wiki-source-brand">
            <span class="wiki-w-badge">W</span>
            <span>Wikipedia · <strong>${info.lang}</strong></span>
          </div>
          <a class="wiki-ext-link" href="${info.url}" target="_blank" rel="noopener noreferrer">Apri voce ↗</a>
        </div>
        <div class="wiki-source-title">${info.title}</div>
        <p class="wiki-source-body">${shortExtract}</p>
        <div class="wiki-source-foot">Fonte libera · Licenza CC BY-SA 4.0</div>
      `;
    } else {
      containerEl.innerHTML = `
        <div class="wiki-source-head">
          <div class="wiki-source-brand">
            <span class="wiki-w-badge">W</span>
            <span>Fonte Wikipedia</span>
          </div>
          <div class="wiki-fallback-links">
            <a class="wiki-ext-link" href="${info.url}" target="_blank" rel="noopener noreferrer">Cerca IT ↗</a>
            ${info.fallbackEnUrl ? `<a class="wiki-ext-link secondary" href="${info.fallbackEnUrl}" target="_blank" rel="noopener noreferrer">EN ↗</a>` : ''}
          </div>
        </div>
        <p class="wiki-source-body muted">Nessuna voce dedicata esatta trovata: usa il link diretto per consultare i risultati su Wikipedia.</p>
      `;
    }
  });
}
