// ============================================================================
// KORP3D v4.0 — CONNETTORE WIKIPEDIA DINAMICO BILINGUE (IT ↔ EN + LATINO)
// Usa le API pubbliche MediaWiki / REST (CORS origin=*, nessuna API key)
// ============================================================================
import { getAppLang, tApp } from './i18n.js';

const wikiCache = new Map();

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
  if (qWords.some(w => hits[0].title.toLowerCase().includes(w))) {
    return hits[0].title;
  }
  return null;
}

export async function resolveWikipediaEntry({ nameIt = '', nameLa = '', nameEn = '', contextHint = 'anatomia' }) {
  const uiLang = getAppLang();
  const cleanIt = cleanAnatomicalTerm(nameIt);
  const cleanLa = cleanAnatomicalTerm(nameLa);
  const cleanEn = cleanAnatomicalTerm(nameEn);

  const cacheKey = `${uiLang}|${cleanIt.toLowerCase()}|${cleanLa.toLowerCase()}|${cleanEn.toLowerCase()}`;
  if (wikiCache.has(cacheKey)) {
    return wikiCache.get(cacheKey);
  }

  const primaryTerm = uiLang === 'en' ? (cleanEn || cleanLa || cleanIt) : (cleanIt || cleanLa || cleanEn);
  const fallback = {
    found: false,
    lang: uiLang.toUpperCase(),
    title: primaryTerm,
    extract: '',
    url: buildSearchUrl(uiLang, primaryTerm),
    fallbackEnUrl: cleanEn || cleanLa ? buildSearchUrl('en', cleanEn || cleanLa) : null
  };

  if (!cleanIt && !cleanLa && !cleanEn) return fallback;

  try {
    if (uiLang === 'en') {
      // EN Mode: English Wikipedia first (direct -> search), then Italian fallback
      for (const cand of [...new Set([cleanEn, cleanLa].filter(Boolean))]) {
        const hit = await fetchRestSummary('en', cand);
        if (hit) { wikiCache.set(cacheKey, hit); return hit; }
      }
      if (cleanEn || cleanLa) {
        const qEn = `${cleanEn || cleanLa} anatomy`;
        const enTitle = await searchMediaWikiTitle('en', qEn);
        if (enTitle) {
          const hit = await fetchRestSummary('en', enTitle);
          if (hit) { wikiCache.set(cacheKey, hit); return hit; }
        }
      }
    } else {
      // IT Mode: Italian Wikipedia first, then English fallback
      const directItCandidates = [cleanIt, cleanIt.replace(/^Ossa\s+/i, 'Osso '), cleanLa].filter(Boolean);
      for (const cand of [...new Set(directItCandidates)]) {
        const hit = await fetchRestSummary('it', cand);
        if (hit) { wikiCache.set(cacheKey, hit); return hit; }
      }
      const queryIt = contextHint ? `${cleanIt || cleanLa} ${contextHint}` : (cleanIt || cleanLa);
      if (queryIt) {
        const searchedTitle = await searchMediaWikiTitle('it', queryIt);
        if (searchedTitle) {
          const hit = await fetchRestSummary('it', searchedTitle);
          if (hit) { wikiCache.set(cacheKey, hit); return hit; }
        }
      }
      for (const candEn of [...new Set([cleanEn, cleanLa].filter(Boolean))]) {
        const hit = await fetchRestSummary('en', candEn);
        if (hit) { wikiCache.set(cacheKey, hit); return hit; }
      }
      if (cleanEn || cleanLa) {
        const enTitle = await searchMediaWikiTitle('en', `${cleanEn || cleanLa} anatomy`);
        if (enTitle) {
          const hit = await fetchRestSummary('en', enTitle);
          if (hit) { wikiCache.set(cacheKey, hit); return hit; }
        }
      }
    }
  } catch (err) {
    console.warn('[Wikipedia Service]', err);
  }

  wikiCache.set(cacheKey, fallback);
  return fallback;
}

export function renderWikipediaBox(containerEl, queryObj) {
  if (!containerEl) return;
  const reqId = String(Date.now()) + Math.random();
  containerEl.dataset.wikiReq = reqId;
  containerEl.style.display = 'block';
  containerEl.innerHTML = `
    <div class="wiki-box-head">
      <span class="wiki-badge">W</span>
      <span class="wiki-label">Wikipedia</span>
      <span class="wiki-status">${tApp('wiki_loading')}</span>
    </div>
  `;

  resolveWikipediaEntry(queryObj).then((res) => {
    if (containerEl.dataset.wikiReq !== reqId) return;

    if (res.found) {
      const shortExtract = res.extract.length > 260 ? `${res.extract.slice(0, 257).trim()}…` : res.extract;
      containerEl.innerHTML = `
        <div class="wiki-box-head">
          <span class="wiki-badge">W</span>
          <span class="wiki-label">Wikipedia · ${res.lang}</span>
          <a class="wiki-link-btn" href="${res.url}" target="_blank" rel="noopener noreferrer">${tApp('wiki_open')}</a>
        </div>
        <div class="wiki-title">${res.title}</div>
        <p class="wiki-extract">${shortExtract}</p>
        <div class="wiki-license">${tApp('wiki_source_cc')}</div>
      `;
    } else {
      const isEn = getAppLang() === 'en';
      containerEl.innerHTML = `
        <div class="wiki-box-head">
          <span class="wiki-badge">W</span>
          <span class="wiki-label">Wikipedia</span>
        </div>
        <p class="wiki-extract muted">${tApp('wiki_not_found')}</p>
        <div class="wiki-fallback-links">
          ${isEn
            ? `<a class="wiki-link-btn" href="${res.fallbackEnUrl || res.url}" target="_blank" rel="noopener noreferrer">${tApp('wiki_search_en')}</a>`
            : `<a class="wiki-link-btn" href="${res.url}" target="_blank" rel="noopener noreferrer">${tApp('wiki_search_it')}</a>
               ${res.fallbackEnUrl ? `<a class="wiki-link-btn secondary" href="${res.fallbackEnUrl}" target="_blank" rel="noopener noreferrer">${tApp('wiki_search_en')}</a>` : ''}`
          }
        </div>
      `;
    }
  });
}
