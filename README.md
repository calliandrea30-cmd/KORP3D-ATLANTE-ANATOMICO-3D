<div align="center">

<img src="app/icon.png" alt="KORP3D Logo" width="108" height="108" style="border-radius: 24px;" />

# KORP3D v2.0 — Atlante Anatomico 3D Gratuito Online

**Atlante interattivo di Anatomia Umana 3D in italiano per studenti di Medicina, Odontoiatria, Infermieristica, Fisioterapia, Osteopatia e Scienze Motorie.**  
*Zero installazioni · Funziona su PC, Mac, iPad e Smartphone · Con Portale Tavole 3D, Studio del Cranio, Odontoiatria FDI, Articolazioni Chiave, Reperi Ossei BVH e Wikipedia integrata.*

<br/>

[![Apri KORP3D v2.0 Online](https://img.shields.io/badge/▶_APRI_KORP3D_v2.0_ONLINE-GitHub_Pages-72B4D0?style=for-the-badge&logo=githubpages&logoColor=white)](https://calliandrea30-cmd.github.io/KORP3D-ATLANTE-ANATOMICO-3D/)
[![Sostieni su Ko-fi](https://img.shields.io/badge/☕_Sostieni_il_Progetto-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/calliandrea)
[![Release v2.0](https://img.shields.io/badge/Release-v2.0-F59E0B?style=for-the-badge)](https://github.com/calliandrea30-cmd/KORP3D-ATLANTE-ANATOMICO-3D/releases)
[![Licenza CC BY-NC-SA 4.0](https://img.shields.io/badge/Licenza-CC%20BY--NC--SA%204.0-3B82F6?style=for-the-badge)](./LICENSE)
[![Fonti & Attribuzioni](https://img.shields.io/badge/Fonti-Z--Anatomy_%2B_BodyParts3D_%2B_Wikipedia-10B981?style=for-the-badge)](./ATTRIBUTIONS.md)

<br/><br/>

> ### ☕ Ti è utile KORP3D per preparare gli esami?
> Questo atlante anatomico 3D è **100% gratuito, senza pubblicità e senza abbonamenti** per aiutare tutti gli studenti di Medicina, Odontoiatria, Infermieristica e Professioni Sanitarie.  
> Se vuoi contribuire volontariamente allo sviluppo di nuovi moduli e al mantenimento del progetto, **offrimi un caffè su Ko-fi**:
>
> [![Offri un caffè su Ko-fi](https://storage.ko-fi.com/cdn/kofi3.png?v=3)](https://ko-fi.com/calliandrea)
>
> **👉 https://ko-fi.com/calliandrea**

</div>

---

## Novità Release v2.0

- **Nuova Identità `KORP3D` & Artwork Anatomico ufficiale** (`v1.0` conservata come tag Git di sicurezza).
- **Portale Web Editoriale (`index.html`) in stile Dark Obsidian & Liquid Glass**:
  - **Ricerca Globale live** dalla homepage su strutture anatomiche, reperi ossei, suture, fori cranici e articolazioni con accesso diretto al punto 3D.
  - **Indice delle Tavole & Moduli 3D**: accesso mirato in 1 clic a *Corpo Intero*, *Studio del Cranio*, *Fori & Nervi Cranici I–XII*, *Odontoiatria FDI & ATM*, *Spalla*, *Ginocchio*, *Anca*, *Gomito* e *5 Distretti Topografici*.
  - **Guida Installazione App PWA** dedicata per *iPhone/iPad*, *Android* e *Mac/PC*.
- **Motore Reperi & Rilievi Ossei 3D Millimetrico**: snap BVH corretto su tutte le ossa (sinistra/destra), pin 3D luminoso + linea guida SVG, pulsante `Pin 3D ON/OFF`, pulsanti tattili con filtro rapido nella scheda.

---

## Panoramica delle Funzionalità

| Area | Funzionalità |
| :--- | :--- |
| **Atlante 3D Completo (`Corpo`)** | Esplorazione interattiva di **Scheletro, Articolazioni, Muscoli, Sistema Circolatorio, Sistema Nervoso, Visceri**, più livelli attivabili per **Fasce, Sistema Linfatico e Origini/Inserzioni muscolari**. |
| **Reperi & Rilievi Ossei 3D** | Oltre **1.200 reperi** agganciati sulla superficie reale di ciascun osso con pin 3D, evidenziazione areale proporzionale, linea guida SVG, filtro rapido e toggle `Pin 3D`. |
| **Studio del Cranio (`Cranio`)** | Sezione dedicata all'osteologia cranica con le **22 ossa del cranio** (+ Ioide), **18 suture e articolazioni**, **10 Fori della Base & 12 Nervi Cranici (I–XII)** in 3D, mappa cliccabile dei **rapporti articolari**, **esploso cranico 3D (0–100%)**, rimozione calotta e sezione sagittale. |
| **Odontoiatria & ATM (`Odonto`)** | **Odontogramma interattivo FDI (11–47)** collegato ai 28 denti 3D, slider **Apri Bocca**, **Trigemino V2/V3** in trasparenza e schede complete di **ATM**. |
| **Articolazioni Chiave (`Articolazioni`)** | Tavole dedicate a **Ginocchio**, **Spalla**, **Anca** e **Gomito** con toggle **Apri Capsula** e **Muscoli Motori**. |
| **PWA Installabile & Offline** | Web App installabile su **iPad, iPhone, Mac, Windows e Android** con **Service Worker** e cache persistente dei modelli 3D per studiare anche **offline**. |
| **Fonti Wikipedia Dinamiche** | Ogni singola struttura 3D, osso, sutura, foro, dente o repere osseo richiama automaticamente **Wikipedia (IT con fallback EN)**. |
| **Dissezione & Studio Attivo** | Ciclo rapido **`ON → Ghost → OFF`**, isolamento intero organo o singola parte con sovrapposizione rapporti, **Bisturi virtuale**, **Piani di Sezione** e **Dissezione a Strati (1–6)**. |

---

## Sviluppo & Test in Locale

```bash
# 1. Installa le dipendenze (Three.js, three-mesh-bvh, esbuild)
npm install

# 2. Compila il bundle di produzione (app/bundle.js)
npm run build

# 3. Avvia il server locale dalla root (Homepage + App 3D)
python3 -m http.server 8080
```

---

## Fonti, Licenze e Conformità Legale

Questo progetto è un'opera derivata **esclusivamente educativa e non commerciale**, realizzata nel pieno rispetto delle licenze open-source e Creative Commons delle fonti originali:

- 📄 **Licenza completa:** [`LICENSE`](./LICENSE) · [`License.txt`](./License.txt)
- 📚 **Tutte le fonti, autori e librerie:** [`ATTRIBUTIONS.md`](./ATTRIBUTIONS.md)

### Attribuzioni Principali
- **BodyParts3D** — *The Database Center for Life Science (DBCLS)*, Kousaku Okubo · **CC BY-SA 2.1 Japan**
- **Z-Anatomy** — *The libre 3D atlas of anatomy* (Gauthier Kervyn, Marcin Zielinski, Lluis Vinent; traduzione italiana: Paola Perin, Daniele Cossellu, Elisa Vivado) · **CC BY-SA 4.0**
- **Modelli adattati inclusi tramite Z-Anatomy:** *Brainder & White matter* (University of Washington), *Cranial Nerves and Foramina* (University of Dundee, CAHID — **CC BY 4.0**), *Anatomy of the Inner Ear* (University of Dundee School of Medicine — **CC BY-NC-SA 4.0**), *Kidney* (Lissie Cowley — **CC BY-NC 4.0**)
- **Wikipedia** — Voci collegate dinamicamente tramite MediaWiki / REST API · **CC BY-SA 4.0**
- **Terminologia Anatomica (TA2)** (FIPAT / IFAA) · **Three.js**, **three-mesh-bvh**, **esbuild** (**MIT**)

> *Nota didattica: KORP3D è destinato esclusivamente allo studio universitario e divulgativo; non è un dispositivo medico certificato e non sostituisce manuali accademici o valutazioni cliniche professionali.*
