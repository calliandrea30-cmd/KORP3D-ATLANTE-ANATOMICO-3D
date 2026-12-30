<div align="center">

<img src="app/icon.png" alt="KORP3D Logo" width="96" height="96" />

# KORP3D — Atlante di Anatomia Umana 3D

**Atlante anatomico 3D gratuito e bilingue (IT / EN) utilizzabile direttamente dal browser, pensato per studenti di Medicina, Odontoiatria, Infermieristica, Fisioterapia, Osteopatia e Scienze Motorie.**  
Permette di esplorare gli 8 apparati del corpo umano, oltre 1.200 reperi ossei, lo Studio del Cranio, le arcate dentarie FDI e i moduli dedicati ai singoli organi su PC, Mac, iPad e smartphone senza installare programmi.

[![Apri KORP3D Online](https://img.shields.io/badge/Apri_KORP3D_Online-GitHub_Pages-1D5BFF?style=for-the-badge&logo=githubpages&logoColor=white)](https://calliandrea30-cmd.github.io/KORP3D-ATLANTE-ANATOMICO-3D/)
[![Attribuzioni e Licenze](https://img.shields.io/badge/Fonti-Z--Anatomy_%2B_BodyParts3D_%2B_Wikipedia-10B981?style=for-the-badge)](./ATTRIBUTIONS.md)
[![Licenza](https://img.shields.io/badge/Licenza-CC_BY--SA_/_NC--SA_4.0-334155?style=for-the-badge)](./LICENSE)
[![Sostieni su Ko-fi](https://img.shields.io/badge/Sostieni_su_Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)](https://ko-fi.com/calliandrea)

</div>

---

## Funzionalità principali

| Modulo | Cosa include |
| :--- | :--- |
| **Corpo Intero (8 Apparati)** | Esplorazione di **Scheletro, Articolazioni, Muscoli, Circolatorio, Nervoso, Visceri**, più livelli attivabili per **Fasce connettivali, Sistema linfatico e Origini/Inserzioni muscolari**. Ciclo rapido `ON → Ghost → OFF`, isolamento di organo o singola parte, bisturi, dissezione a 6 strati e piani di sezione (assiale, coronale, sagittale, cardiaco). |
| **Studio Apparati & Organi** | Moduli dedicati a **Cuore e morfologia interna** (4 camere, valvole aortica/polmonare/mitrale/tricuspide, muscoli papillari, coronarie), **Polmoni e albero bronchiale** (trachea, bronchi principali, lobari e segmentali BI–BX), **Apparato Digerente** (fegato negli 8 segmenti di Couinaud, stomaco e mucosa, vie biliari, pancreas, colon), **Apparato Urinario** (reni con pelvi interne, surreni, ureteri, vescica) e **Apparato Genitale**, con controllo **Apri Cavità**, vista **Esplodi (0–100%)** e sovrapposizione di scheletro, arterie, vene e nervi. |
| **Studio del Cranio** | Tutte le **22 ossa craniche** (+ ioide), **18 suture**, **10 fori della base cranica e nervi cranici I–XII**, punti craniometrici, esploso continuo, apertura calotta e sezione sagittale. |
| **Odontoiatria FDI & ATM** | **Odontogramma interattivo FDI (11–47)** collegato ai 28 denti 3D, apertura mandibolare dinamica, disco e legamenti dell'ATM e percorsi del trigemino (V2/V3). |
| **Reperi Ossei & Distretti** | Oltre **1.200 rilievi e reperi ossei** evidenziabili sulla superficie delle ossa con inquadratura automatica e isolamento rapido dei 5 distretti topografici (*Testa e Collo*, *Torace*, *Addome e Pelvi*, *Arto Superiore*, *Arto Inferiore*). |
| **Nomenclatura TA2 & Wikipedia** | Interfaccia bilingue **Italiano / Inglese** con terminologia latina ufficiale **TA2** e collegamento automatico alle voci di **Wikipedia**. |
| **Installazione Offline (PWA)** | Salvabile sulla schermata Home di iPad, iPhone, Android, Mac e Windows con cache locale dei modelli 3D per consultazione anche senza connessione. |

---

## Struttura del repository e stack tecnico

- **Homepage (`index.html`, `landing.css`, `landing.js`)**: dashboard di accesso rapido con anteprime WebP leggere estratte dai modelli 3D reali e link diretti a ciascuno studio (nessun canvas WebGL pesante in homepage).
- **Applicazione 3D (`app/`)**: visualizzatore interattivo basato su **Three.js**, **three-mesh-bvh** (raycasting accelerato), **esbuild** (bundle `app/bundle.js`) e Service Worker (`app/sw.js`).
- **Modelli 3D (`app/models/*.glb`)**: caricamento progressivo e differito per ridurre i tempi di avvio e il consumo di memoria quando si apre direttamente uno studio specifico.

### Avvio e build in locale

Prerequisiti: **Node.js** (18+) e **Python 3** (o qualsiasi server HTTP statico).

```bash
# 1. Installa le dipendenze (Three.js, three-mesh-bvh, esbuild)
npm install

# 2. Rigenera il bundle dell'applicazione (app/bundle.js)
npm run build

# 3. Avvia un server statico dalla root del repository (Homepage + /app/)
python3 -m http.server 8080
```

Apri quindi `http://localhost:8080/` nel browser (o `http://localhost:8080/app/` per il visualizzatore 3D).

---

## Sostegno al progetto

KORP3D è gratuito e privo di pubblicità. Chi desidera sostenere volontariamente il mantenimento e lo sviluppo di nuovi moduli può farlo su Ko-fi: [ko-fi.com/calliandrea](https://ko-fi.com/calliandrea).

---

## Fonti, Licenze e Attribuzioni

Questo progetto utilizza modelli 3D, terminologie e librerie open-source nel rispetto delle rispettive licenze. L'elenco completo con autori e collegamenti alle fonti è disponibile in [`ATTRIBUTIONS.md`](./ATTRIBUTIONS.md) e nei file di licenza [`LICENSE`](./LICENSE) e [`License.txt`](./License.txt).

- **Z-Anatomy** (*Gauthier Kervyn, Marcin Zielinski, Lluis Vinent*; traduzione italiana: *Paola Perin, Daniele Cossellu, Elisa Vivado*) — **CC BY-SA 4.0**
- **BodyParts3D / DBCLS** (*Kousaku Okubo*) — **CC BY-SA 2.1 Japan**
- **Modelli specifici inclusi tramite Z-Anatomy**:
  - *Cranial Nerves and Foramina* (University of Dundee, CAHID) — **CC BY 4.0**
  - *Anatomy of the Inner Ear* (University of Dundee School of Medicine) — **CC BY-NC-SA 4.0**
  - *Kidney* (Lissie Cowley) — **CC BY-NC 4.0**
  - *Brainder* e *White matter* (University of Washington) — inclusi tramite Z-Anatomy
- **Wikipedia** — voci collegate dinamicamente tramite MediaWiki / REST API (**CC BY-SA 3.0 / 4.0**)
- **Terminologia Anatomica (TA2)** — FIPAT / IFAA
- **Librerie e font**: Three.js, three-mesh-bvh, esbuild (**MIT**); Plus Jakarta Sans, Inter, JetBrains Mono (**SIL OFL 1.1**)

> **Avviso didattico e medico-legale:** KORP3D è realizzato esclusivamente a scopo educativo, universitario e informativo (non commerciale). Non è un dispositivo medico certificato e non sostituisce manuali accademici ufficiali, diagnosi o consulenze cliniche professionali.
