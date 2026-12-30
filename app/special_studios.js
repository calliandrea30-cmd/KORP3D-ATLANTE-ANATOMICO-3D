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
// 2. STUDIO APPARATI & ORGANI (CUORE, POLMONI, DIGERENTE, URINARIO, GENITALE)
// ============================================================================
export const ORGAN_SYSTEMS = {
  heart: {
    id: 'heart',
    name_it: 'Cuore & Morfologia Interna',
    name_en: 'Heart & Internal Morphology',
    name_la: 'Cor · Valvae et Cavitas cordis',
    type_it: 'Apparato Cardiovascolare · Studio d’Organo',
    type_en: 'Cardiovascular System · Organ Studio',
    summary_it: 'Studia in 3D le 4 camere cardiache, i lembi delle valvole aortica, polmonare, mitrale e tricuspide, i muscoli papillari, il circolo coronarico e i grandi vasi. Attiva "Apri Cavità" per osservare la morfologia interna.',
    summary_en: 'Inspect all 4 cardiac chambers, aortic, pulmonary, mitral and tricuspid valve leaflets, papillary muscles, coronary vessels, and great vessels in 3D. Toggle "Open Cavity" to reveal internal morphology.',
    requiredSystems: ['cardiovascular'],
    defaultOpenCavity: true,
    explodeScale: 0.065,
    cameraOffset: [0.06, 0.04, 0.30],
    includeRe: /^(right atrium|left atrium|right ventricle|left ventricle|ascending aorta|pulmonary trunk|bifurcation of pulmonary trunk|right pulmonary artery|left pulmonary artery|superior vena cava|inferior vena cava \(thoracic part\)|left coronary artery|right coronary artery|circumflex artery of heart|coronary sinus|left superior pulmonary vein|left inferior pulmonary vein|right superior pulmonary vein|right inferior pulmonary vein|left coronary leaflet|right coronary leaflet|non-coronary leaflet|anterior semilunar leaflet of pulmonary valve|left semilunar leaflet of pulmonary valve|right semilunar leaflet of pulmonary valve|posterior leaflet of left atrioventricular valve|inferior leaflet of right atrioventricular valve|septal leaflet of right atrioventricular valve|anterior papillary muscle of right ventricle|inferior papillary muscle of right ventricle|septal papillary muscle of right ventricle|inferior papillary muscle of left ventricle|inferior vein of left ventricle|right inferolateral branch of right coronary artery)/i,
    cavityWallRe: /^(right atrium|left atrium|right ventricle|left ventricle)$/i,
    cavityInnerRe: /(leaflet|valve|papillary muscle)/i,
    parts: [
      { id: 'right_chambers', name_it: 'Atrio & Ventricolo Destro', name_en: 'Right Atrium & Ventricle', name_la: 'Atrium et Ventriculus dexter', matchRe: /^(right atrium|right ventricle)$/i, color: '#3B82F6', desc_it: 'Ricevono sangue venoso dalle vene cave superiore e inferiore e dal seno coronarico, pompando verso il tronco polmonare attraverso la valvola tricuspide e la valvola polmonare.', desc_en: 'Receive deoxygenated blood from superior/inferior venae cavae and coronary sinus, pumping into the pulmonary trunk via the tricuspid and pulmonary valves.' },
      { id: 'left_chambers', name_it: 'Atrio & Ventricolo Sinistro', name_en: 'Left Atrium & Ventricle', name_la: 'Atrium et Ventriculus sinister', matchRe: /^(left atrium|left ventricle)$/i, color: '#EF4444', desc_it: 'Ricevono sangue ossigenato dalle 4 vene polmonari; il ventricolo sinistro possiede la parete miocardica più spessa per sostenere la pressione della circolazione sistemica.', desc_en: 'Receive oxygenated blood from the 4 pulmonary veins; the left ventricle has the thickest myocardium to drive systemic circulation.' },
      { id: 'aortic_valve', name_it: 'Valvola Aortica (3 Lembi)', name_en: 'Aortic Valve (3 Leaflets)', name_la: 'Valva aortae', matchRe: /^(left coronary leaflet|right coronary leaflet|non-coronary leaflet)$/i, color: '#F59E0B', desc_it: 'Valvola semilunare composta dai lembi coronarico destro, coronarico sinistro e non-coronarico (seni di Valsalva da cui originano le arterie coronarie).', desc_en: 'Semilunar valve formed by right coronary, left coronary, and non-coronary leaflets (sinuses of Valsalva giving rise to the coronary arteries).' },
      { id: 'pulm_valve', name_it: 'Valvola Polmonare (3 Lembi)', name_en: 'Pulmonary Valve (3 Leaflets)', name_la: 'Valva trunci pulmonalis', matchRe: /semilunar leaflet of pulmonary valve/i, color: '#06B6D4', desc_it: 'Posta all’emergenza del cono arterioso del ventricolo destro: composta dai lembi semilunari anteriore, destro e sinistro.', desc_en: 'Located at the right ventricular outflow tract: composed of anterior, right, and left semilunar cusps.' },
      { id: 'av_valves', name_it: 'Valvole Mitrale & Tricuspide', name_en: 'Mitral & Tricuspid Valves', name_la: 'Valvae atrioventriculares', matchRe: /atrioventricular valve/i, color: '#8B5CF6', desc_it: 'Apparati valvolari atrioventricolari ancorati ai muscoli papillari tramite corde tendinee per impedire il prolasso dei lembi in sistole.', desc_en: 'Atrioventricular valves anchored to papillary muscles via chordae tendineae to prevent systolic leaflet prolapse.' },
      { id: 'papillary', name_it: 'Muscoli Papillari (Dx & Sx)', name_en: 'Papillary Muscles (R & L)', name_la: 'Musculi papillares', matchRe: /papillary muscle/i, color: '#EC4899', desc_it: 'Estroflessioni muscolari coniche dell’endocardio ventricolare che tendono le corde tendinee durante la contrazione sistolica.', desc_en: 'Conical muscular projections from ventricular walls that tension chordae tendineae during systole.' },
      { id: 'great_arteries', name_it: 'Aorta Ascendente & Arterie Polmonari', name_en: 'Ascending Aorta & Pulmonary Trunk', name_la: 'Aorta ascendens · Truncus pulmonalis', matchRe: /^(ascending aorta|pulmonary trunk|bifurcation of pulmonary trunk|right pulmonary artery|left pulmonary artery)$/i, color: '#DC2626', desc_it: 'Grandi tronchi arteriosi della base cardiaca: il tronco polmonare incrocia anteriormente l’aorta ascendente prima di biforcarsi.', desc_en: 'Great arterial trunks at the cardiac base: the pulmonary trunk crosses anterior to the ascending aorta before bifurcating.' },
      { id: 'great_veins', name_it: 'Vene Cave & Vene Polmonari', name_en: 'Venae Cavae & Pulmonary Veins', name_la: 'Venae cavae · Venae pulmonales', matchRe: /^(superior vena cava|inferior vena cava \(thoracic part\)|.*pulmonary vein)$/i, color: '#2563EB', desc_it: 'Ritorno venoso sistemico nell’atrio destro (VCS/VCI) e ritorno ossigenato dalle 4 vene polmonari nell’atrio sinistro.', desc_en: 'Systemic venous return into the right atrium (SVC/IVC) and oxygenated return via 4 pulmonary veins into the left atrium.' },
      { id: 'coronaries', name_it: 'Arterie Coronarie & Seno Coronarico', name_en: 'Coronary Arteries & Coronary Sinus', name_la: 'Arteriae coronariae · Sinus coronarius', matchRe: /(coronary artery|circumflex artery|coronary sinus|inferior vein of left ventricle)/i, color: '#F97316', desc_it: 'Vascolarizzazione nutritizia del miocardio: arteria coronaria destra, sinistra, ramo circonflesso e drenaggio venoso nel seno coronarico.', desc_en: 'Myocardial blood supply: right and left coronary arteries, circumflex branch, and venous drainage via the coronary sinus.' }
    ]
  },

  respiratory: {
    id: 'respiratory',
    name_it: 'Polmoni & Albero Bronchiale',
    name_en: 'Lungs & Bronchial Tree',
    name_la: 'Systema respiratorium · Arbor bronchialis',
    type_it: 'Apparato Respiratorio · Studio d’Organo',
    type_en: 'Respiratory System · Organ Studio',
    summary_it: 'Esplora trachea, bronchi principali, lobari e tutti i bronchi segmentali (BI–BX) immersi nei lobi polmonari e nella pleura. Attiva "Apri Cavità" per rendere traslucidi i polmoni e studiare l’intero albero bronchiale in 3D.',
    summary_en: 'Explore the trachea, main, lobar, and all segmental bronchi (BI–BX) inside the pulmonary lobes and pleura. Toggle "Open Cavity" to make the lung lobes translucent and inspect the 3D bronchial tree.',
    requiredSystems: ['visceral'],
    defaultOpenCavity: true,
    explodeScale: 0.085,
    cameraOffset: [0.0, 0.04, 0.50],
    includeRe: /^(trachea|epiglottis|nasopharynx|oropharynx|laryngopharynx|pleura|superior lobe of right lung|middle lobe of right lung|inferior lobe of right lung|superior lobe of left lung|inferior lobe of left lung|right main bronchus|left main bronchus|right superior lobar bronchus|intermediate bronchus\.r|middle lobar bronchus\.r|right inferior lobar bronchus|left superior lobar bronchus|left inferior lobar bronchus|.*segmental bronchus.*)/i,
    cavityWallRe: /(lobe of (right|left) lung|^pleura$)/i,
    cavityInnerRe: /(bronchus|^trachea$)/i,
    parts: [
      { id: 'trachea', name_it: 'Trachea & Vie Aeree Superiori', name_en: 'Trachea & Upper Airway', name_la: 'Trachea · Pharynx · Epiglottis', matchRe: /^(trachea|epiglottis|nasopharynx|oropharynx|laryngopharynx)$/i, color: '#0EA5E9', desc_it: 'Condotto aero-cartilagineo di 10–12 cm (16–20 anelli a C incompleti posteriormente) che si biforca alla carena (T4–T5) nei bronchi principali.', desc_en: '10–12 cm fibrocartilaginous airway (16–20 C-shaped rings) bifurcating at the carina (T4–T5) into the main bronchi.' },
      { id: 'main_bronchi', name_it: 'Bronchi Principali (Dx & Sx)', name_en: 'Main Bronchi (Right & Left)', name_la: 'Bronchi principales dexter et sinister', matchRe: /^(right main bronchus|left main bronchus)$/i, color: '#F59E0B', desc_it: 'Il bronco principale destro è più corto, largo e verticale (sede più frequente di corpi estranei inalati); il sinistro è più lungo e orizzontale sotto l’arco aortico.', desc_en: 'The right main bronchus is shorter, wider, and more vertical (common site for aspirated foreign bodies); the left passes longer under the aortic arch.' },
      { id: 'lobar_bronchi', name_it: 'Bronchi Lobari & Intermedio', name_en: 'Lobar & Intermediate Bronchi', name_la: 'Bronchi lobares', matchRe: /(lobar bronchus|intermediate bronchus)/i, color: '#8B5CF6', desc_it: 'Tre bronchi lobari a destra (superiore, medio, inferiore tramite bronco intermedio) e due a sinistra (superiore e inferiore).', desc_en: 'Three lobar bronchi on the right (via intermediate bronchus) and two on the left supplying each pulmonary lobe.' },
      { id: 'seg_right', name_it: 'Bronchi Segmentali Destri (BI–BX)', name_en: 'Right Segmental Bronchi (BI–BX)', name_la: 'Bronchi segmentales dextri (BI–BX)', matchRe: /segmental bronchus of right lung/i, color: '#10B981', desc_it: 'Dieci bronchi segmentali terziari che ventilano i 10 segmenti broncopolmonari autonomi del polmone destro (unità chirurgiche).', desc_en: 'Ten tertiary segmental bronchi supplying the 10 surgically independent bronchopulmonary segments of the right lung.' },
      { id: 'seg_left', name_it: 'Bronchi Segmentali Sinistri (BI–BX)', name_en: 'Left Segmental Bronchi (BI–BX)', name_la: 'Bronchi segmentales sinistri (BI–BX)', matchRe: /segmental bronchus of left lung/i, color: '#14B8A6', desc_it: 'Bronchi segmentali del polmone sinistro inclusi apicoposteriore (BI+BII), lingulari superiore/inferiore (BIV–BV) e basali.', desc_en: 'Segmental bronchi of the left lung including apicoposterior (BI+BII), superior/inferior lingular (BIV–BV), and basal branches.' },
      { id: 'right_lung', name_it: 'Polmone Destro (3 Lobi)', name_en: 'Right Lung (3 Lobes)', name_la: 'Pulmo dexter (Lobi sup., med., inf.)', matchRe: /lobe of right lung/i, color: '#F472B6', desc_it: 'Diviso in lobo superiore, medio e inferiore dalle scissure obliqua e orizzontale; lievemente più corto per la cupola epatica sottostante.', desc_en: 'Divided into superior, middle, and inferior lobes by the oblique and horizontal fissures.' },
      { id: 'left_lung', name_it: 'Polmone Sinistro (2 Lobi & Lingula)', name_en: 'Left Lung (2 Lobes & Lingula)', name_la: 'Pulmo sinister (Lobi sup., inf.)', matchRe: /lobe of left lung/i, color: '#FB7185', desc_it: 'Composto da lobo superiore (con incisura cardiaca e lingula) e lobo inferiore separati dalla scissura obliqua.', desc_en: 'Composed of superior lobe (with cardiac notch and lingula) and inferior lobe separated by the oblique fissure.' },
      { id: 'pleura', name_it: 'Pleura & Sacchi Pleurici', name_en: 'Pleura & Pleural Sacs', name_la: 'Pleura', matchRe: /^pleura$/i, color: '#60A5FA', desc_it: 'Membrana sierosa a doppio foglietto (viscerale e parietale) che avvolge ciascun polmone mantenendo la pressione negativa necessaria all’espansione.', desc_en: 'Double-layered serous membrane enclosing each lung and maintaining negative intrapleural pressure.' }
    ]
  },

  digestive: {
    id: 'digestive',
    name_it: 'Apparato Digerente & Ghiandole',
    name_en: 'Digestive System & Glands',
    name_la: 'Systema digestorium',
    type_it: 'Apparato Digerente · Studio d’Organo',
    type_en: 'Digestive System · Organ Studio',
    summary_it: 'Dal tratto esofageo allo stomaco con mucosa interna, fegato suddiviso negli 8 segmenti di Couinaud (I–VIII), vie biliari, pancreas con dotti pancreatici, duodeno, digiuno, colon e omenti.',
    summary_en: 'From esophagus to stomach with internal mucosa, liver with all 8 Couinaud segments (I–VIII), biliary tract, pancreas with ducts, duodenum, jejunum, colon, and omenta.',
    requiredSystems: ['visceral'],
    defaultOpenCavity: false,
    explodeScale: 0.11,
    cameraOffset: [0.0, 0.02, 0.72],
    includeRe: /^(tongue|oesophagus|stomach|mucosa of stomach|liver|.*segment of liver.*|gallbladder|bile duct|pancreas|pancreatic duct|accessory pancreatic duct|duodenum|jejunum|ascending colon|transverse colon|descending colon|sigmoid colon|vermiform appendix|greater omentum|lesser omentum|mesocolon|meso-appendix|free taenia|mesocolic taenia|omental taenia|parotid gland|submandibular gland|sublingual gland)/i,
    cavityWallRe: /^(liver|stomach|greater omentum|pancreas)$/i,
    cavityInnerRe: /(mucosa of stomach|segment of liver|bile duct|pancreatic duct|gallbladder)/i,
    parts: [
      { id: 'salivary', name_it: 'Lingua & Ghiandole Salivari', name_en: 'Tongue & Salivary Glands', name_la: 'Lingua · Glandulae salivariae', matchRe: /^(tongue|parotid gland|submandibular gland|sublingual gland)/i, color: '#EC4899', desc_it: 'Parotide (dotto di Stenone), sottomandibolare (dotto di Wharton) e sottolinguale insieme alla lingua per masticazione e digestione iniziale.', desc_en: 'Parotid, submandibular, and sublingual glands together with the tongue initiating mastication and enzymatic digestion.' },
      { id: 'oesophagus', name_it: 'Esofago', name_en: 'Esophagus', name_la: 'Oesophagus', matchRe: /^oesophagus$/i, color: '#F97316', desc_it: 'Condotto muscolare di ~25 cm che attraversa il mediastino posteriore e lo iato esofageo del diaframma (T10) fino al cardias gastrico.', desc_en: '25 cm muscular tube descending through the posterior mediastinum and esophageal hiatus (T10) to the gastric cardia.' },
      { id: 'stomach', name_it: 'Stomaco & Mucosa Gastrica', name_en: 'Stomach & Gastric Mucosa', name_la: 'Gaster · Tunica mucosa', matchRe: /^(stomach|mucosa of stomach)$/i, color: '#EF4444', desc_it: 'Fondo, corpo e antro pilorico con pliche mucose interne visibili attivando "Apri Cavità".', desc_en: 'Fundus, body, and pyloric antrum with internal gastric rugae visible when "Open Cavity" is active.' },
      { id: 'liver', name_it: 'Fegato & 8 Segmenti (I–VIII)', name_en: 'Liver & 8 Couinaud Segments (I–VIII)', name_la: 'Hepar · Segmenta hepatis I–VIII', matchRe: /^(liver|.*segment of liver.*)$/i, color: '#B45309', desc_it: 'La più grande ghiandola del corpo umano, suddivisa anatomicamente e chirurgicamente negli 8 segmenti funzionali di Couinaud.', desc_en: 'Largest visceral gland divided anatomically and surgically into 8 independent Couinaud functional segments.' },
      { id: 'biliary', name_it: 'Cistifellea & Dotto Biliare', name_en: 'Gallbladder & Bile Duct', name_la: 'Vesica biliaris · Ductus choledochus', matchRe: /^(gallbladder|bile duct)$/i, color: '#10B981', desc_it: 'Serbatoio e concentrazione della bile; il coledoco sbocca nella papilla duodenale maggiore (di Vater) insieme al dotto di Wirsung.', desc_en: 'Stores and concentrates bile; the common bile duct drains into the major duodenal papilla alongside the main pancreatic duct.' },
      { id: 'pancreas', name_it: 'Pancreas & Dotti Pancreatici', name_en: 'Pancreas & Pancreatic Ducts', name_la: 'Pancreas · Ductus pancreaticus', matchRe: /^(pancreas|pancreatic duct|accessory pancreatic duct)$/i, color: '#F59E0B', desc_it: 'Ghiandola retroperitoneale esocrina ed endocrina con dotto principale (Wirsung) e accessorio (Santorini) visibili aprendo la cavità.', desc_en: 'Retroperitoneal exocrine/endocrine gland containing the main (Wirsung) and accessory (Santorini) ducts.' },
      { id: 'small_intestine', name_it: 'Duodeno & Digiuno', name_en: 'Duodenum & Jejunum', name_la: 'Duodenum · Jejunum', matchRe: /^(duodenum|jejunum)$/i, color: '#EAB308', desc_it: 'Il duodeno a C abbraccia la testa del pancreas ricevendo bile e succo pancreatico; il digiuno è sede del massimo assorbimento.', desc_en: 'C-shaped duodenum framing the pancreatic head and jejunum responsible for primary nutrient absorption.' },
      { id: 'colon', name_it: 'Colon & Appendice Vermiforme', name_en: 'Colon & Vermiform Appendix', name_la: 'Colon · Appendix vermiformis', matchRe: /^(ascending colon|transverse colon|descending colon|sigmoid colon|vermiform appendix|.*taenia)$/i, color: '#8B5CF6', desc_it: 'Intestino crasso con tenie coliche, appendice vermiforme e cornice colica ascendente, trasversa, discendente e sigmoidea.', desc_en: 'Large intestine with taeniae coli, vermiform appendix, and ascending, transverse, descending, and sigmoid segments.' },
      { id: 'peritoneum', name_it: 'Omenti & Mesocolon', name_en: 'Omenta & Mesocolon', name_la: 'Omentum majus/minus · Mesocolon', matchRe: /^(greater omentum|lesser omentum|mesocolon|meso-appendix)$/i, color: '#06B6D4', desc_it: 'Ripiegamenti peritoneali che sospendono, vascolarizzano e proteggono i visceri addominali.', desc_en: 'Peritoneal folds suspending, vascularizing, and protecting the abdominal viscera.' }
    ]
  },

  urinary: {
    id: 'urinary',
    name_it: 'Apparato Urinario & Reni',
    name_en: 'Urinary System & Kidneys',
    name_la: 'Systema urinarium',
    type_it: 'Apparato Urinario · Studio d’Organo',
    type_en: 'Urinary System · Organ Studio',
    summary_it: 'Isola reni destro e sinistro, pelvi renali interne, ghiandole surrenali, ureteri, vescica urinaria e uretra. Usa "Apri Cavità" per vedere le pelvi renali all’interno del parenchima renale.',
    summary_en: 'Isolate right and left kidneys, internal renal pelves, adrenal glands, ureters, urinary bladder, and urethra. Toggle "Open Cavity" to inspect the renal pelves inside both kidneys.',
    requiredSystems: ['visceral'],
    defaultOpenCavity: true,
    explodeScale: 0.08,
    cameraOffset: [0.0, 0.03, 0.56],
    includeRe: /^(kidney\.[lr]|renal pelvis\.[lr]|suprarenal gland\.[lr]|ureter\.[lr]|urinary bladder|urethra)$/i,
    cavityWallRe: /^kidney\.[lr]$/i,
    cavityInnerRe: /^renal pelvis\.[lr]$/i,
    parts: [
      { id: 'kidneys', name_it: 'Reni (Destro & Sinistro)', name_en: 'Kidneys (Right & Left)', name_la: 'Renes dexter et sinister', matchRe: /^kidney\.[lr]$/i, color: '#DC2626', desc_it: 'Organi retroperitoneali (T12–L3): il rene destro è posizionato leggermente più in basso per la presenza del fegato.', desc_en: 'Retroperitoneal bean-shaped organs (T12–L3); the right kidney sits slightly lower beneath the liver.' },
      { id: 'renal_pelvis', name_it: 'Pelvi Renali (Dx & Sx)', name_en: 'Renal Pelves (Right & Left)', name_la: 'Pelvis renalis', matchRe: /^renal pelvis\.[lr]$/i, color: '#F59E0B', desc_it: 'Imbuto collettore del seno renale formato dalla confluenza dei calici maggiori che continua nell’uretere.', desc_en: 'Funnel-shaped collector in the renal sinus formed by major calyces tapering into the ureter.' },
      { id: 'adrenals', name_it: 'Ghiandole Surrenali', name_en: 'Suprarenal (Adrenal) Glands', name_la: 'Glandulae suprarenales', matchRe: /^suprarenal gland\.[lr]$/i, color: '#EAB308', desc_it: 'Ghiandole endocrine appoggiate al polo supero-mediale dei reni (corticale steroidea e midollare catecolaminergica).', desc_en: 'Endocrine glands capping the superomedial pole of each kidney (steroid cortex and catecholamine medulla).' },
      { id: 'ureters', name_it: 'Ureteri (Destro & Sinistro)', name_en: 'Ureters (Right & Left)', name_la: 'Ureteres', matchRe: /^ureter\.[lr]$/i, color: '#10B981', desc_it: 'Condotti retroperitoneali di ~25–30 cm con tre restringimenti fisiologici (giunto pielo-ureterale, incrocio iliaci, sbocco vescicale).', desc_en: '25–30 cm muscular ducts with three classic physiological constrictions (UPJ, iliac vessels, UVJ).' },
      { id: 'bladder', name_it: 'Vescica Urinaria', name_en: 'Urinary Bladder', name_la: 'Vesica urinaria', matchRe: /^urinary bladder$/i, color: '#3B82F6', desc_it: 'Organo muscolare cavo sottoperitoneale retropubico con muscolo detrusore e trigono vescicale.', desc_en: 'Subperitoneal hollow muscular reservoir behind the pubic symphysis containing the detrusor muscle and trigone.' },
      { id: 'urethra', name_it: 'Uretra', name_en: 'Urethra', name_la: 'Urethra', matchRe: /^urethra$/i, color: '#8B5CF6', desc_it: 'Canale terminale di svuotamento vescicale che attraversa prostata, diaframma urogenitale e corpo spongioso.', desc_en: 'Terminal excretory conduit traversing the prostate, urogenital diaphragm, and corpus spongiosum.' }
    ]
  },

  genital: {
    id: 'genital',
    name_it: 'Apparato Genitale & Pelvi',
    name_en: 'Genital System & Pelvis',
    name_la: 'Systema genitale',
    type_it: 'Apparato Genitale · Studio d’Organo',
    type_en: 'Genital System · Organ Studio',
    summary_it: 'Esplora testicoli, epididimi, dotti deferenti, vescicole seminali, prostata, dotti eiaculatori, corpi cavernosi, corpo spongioso e uretra con vista esplosa e apertura cavità.',
    summary_en: 'Explore testes, epididymides, ductus deferens, seminal glands, prostate, ejaculatory ducts, corpora cavernosa, corpus spongiosum, and urethra with 3D explode and cavity cutaway.',
    requiredSystems: ['visceral'],
    defaultOpenCavity: false,
    explodeScale: 0.06,
    cameraOffset: [0.08, 0.02, 0.34],
    includeRe: /^(testis\.[lr]|epididymis\.[lr]|ductus deferens\.[lr]|seminal gland\.[lr]|ejaculatory duct\.[lr]|prostate|corpus cavernosum of penis|corpus spongiosum of penis|glans penis|urethra)$/i,
    cavityWallRe: /^(prostate|corpus cavernosum of penis|corpus spongiosum of penis)$/i,
    cavityInnerRe: /(ejaculatory duct|urethra|ductus deferens)/i,
    parts: [
      { id: 'testes', name_it: 'Testicoli (Dx & Sx)', name_en: 'Testes (Right & Left)', name_la: 'Testes', matchRe: /^testis\.[lr]$/i, color: '#EC4899', desc_it: 'Gonadi pari deputate alla spermatogenesi (tubuli seminiferi) e alla secrezione endocrina di testosterone (cellule di Leydig).', desc_en: 'Paired gonads responsible for spermatogenesis and testosterone secretion.' },
      { id: 'epididymis', name_it: 'Epididimi (Testa, Corpo, Coda)', name_en: 'Epididymides', name_la: 'Epididymis', matchRe: /^epididymis\.[lr]$/i, color: '#F97316', desc_it: 'Organo tubulare appoggiato al margine postero-superiore del testicolo dove gli spermatozoi maturano e acquisiscono motilità.', desc_en: 'Coiled duct along the posterosuperior testis where spermatozoa mature and gain motility.' },
      { id: 'vas_deferens', name_it: 'Dotti Deferenti', name_en: 'Ductus Deferens', name_la: 'Ductus deferens', matchRe: /^ductus deferens\.[lr]$/i, color: '#10B981', desc_it: 'Risalgono nel funicolo spermatico attraverso il canale inguinale fino alla faccia posteriore della vescica formando l’ampolla deferenziale.', desc_en: 'Ascend through the inguinal canal inside the spermatic cord to the posterior bladder wall.' },
      { id: 'seminal', name_it: 'Vescicole Seminali & Dotti Eiaculatori', name_en: 'Seminal Glands & Ejaculatory Ducts', name_la: 'Glandulae vesiculosae · Ductus ejaculatorii', matchRe: /^(seminal gland\.[lr]|ejaculatory duct\.[lr])$/i, color: '#F59E0B', desc_it: 'Producono la maggior parte del liquido seminale alcalino ricco di fruttosio; i dotti eiaculatori attraversano la prostata fino all’uretra.', desc_en: 'Produce fructose-rich seminal fluid; ejaculatory ducts traverse the prostate into the prostatic urethra.' },
      { id: 'prostate', name_it: 'Prostata', name_en: 'Prostate Gland', name_la: 'Prostata', matchRe: /^prostate$/i, color: '#3B82F6', desc_it: 'Ghiandola fibromuscolare posta sotto il collo vescicale che circonda l’uretra prostatica (zone periferica, centrale e di transizione).', desc_en: 'Fibromuscular gland inferior to the bladder neck surrounding the prostatic urethra.' },
      { id: 'erectile', name_it: 'Corpi Cavernosi, Spongioso & Glande', name_en: 'Corpora Cavernosa, Spongiosum & Glans', name_la: 'Corpus cavernosum · Corpus spongiosum · Glans', matchRe: /^(corpus cavernosum of penis|corpus spongiosum of penis|glans penis|urethra)$/i, color: '#8B5CF6', desc_it: 'Tessuti vascolari erettili percorsi ventralmente dall’uretra spongiosa fino al meato uretrale esterno sul glande.', desc_en: 'Vascular erectile tissues with the spongy urethra running ventrally to the external urethral meatus.' }
    ]
  }
};

// Backward-compatible export alias
export const KEY_JOINTS = ORGAN_SYSTEMS;

// ============================================================================
// CONTROLLER UNIFICATO PER STUDIO ODONTOIATRIA & STUDIO APPARATI/ORGANI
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

    this.mode = null; // null | 'dental' | 'joints' (internal key 'joints' powers Studio Apparati!)

    // Dental state
    this.dentalTab = 'teeth';
    this.selectedToothFdi = null;
    this.selectedTmjId = null;
    this.showTrigeminal = false;
    this.showDentalMuscles = false;
    this.showDentalArteries = false;
    this.showDentalVeins = false;
    this.mouthOpenAmount = 0;

    // Organ Systems Studio state
    this.currentOrganId = 'heart';
    this.selectedOrganPartId = null;
    this.openCavity = true;
    this.organExplodeAmount = 0; // 0..1
    this.showOrganArteries = false;
    this.showOrganVeins = false;
    this.showOrganNerves = false;
    this.showOrganSkeleton = false;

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

    // Organ Studio meshes & explosion directions
    this.organMeshes = new Set();
    this.organExplodeDirs = new Map();
    this.organArteryMeshes = new Set();
    this.organVeinMeshes = new Set();
    this.organNerveMeshes = new Set();
    this.organSkeletonMeshes = new Set();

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
      hlMat.emissive.setHex(0x0066FF);
      hlMat.emissiveIntensity = 0.45;
    }
    mesh.material = hlMat;

    const struct = this.state.meshToStructure?.get(mesh);
    const displayName = getLocalizedStructName(struct || { name_en: mesh.name }, mesh.name);
    this.showToast(displayName);
    this.wakeRenderLoop(25);
    if (this.mode === 'dental') this.renderDentalPanel();
    else if (this.mode === 'joints') this.renderOrgansPanel();
  }

  _renderExtraDetailInto(detailEl) {
    if (!detailEl || !this.selectedExtraMesh) return false;
    const mesh = this.selectedExtraMesh;
    const struct = this.state.meshToStructure?.get(mesh);
    const meta = struct?.meta || {};
    const rawName = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
    const sysKey = struct?.system || mesh.userData?.system || 'visceral';
    const title = getLocalizedStructName(struct || { name_en: rawName }, rawName);
    const latin = meta.name_la || '';
    const catLabel = getLocalizedCategoryLabel(sysKey, rawName);
    const isEn = getAppLang() === 'en';
    const desc = (!isEn && meta.description)
      ? meta.description.split('\n').filter(Boolean).slice(0, 2).join(' ')
      : (isEn
          ? `${title}${latin ? ` (${latin})` : ''} — ${catLabel} in this anatomical studio. Use the controls below to hide it and inspect deeper structures.`
          : `${title}${latin ? ` (${latin})` : ''} — ${catLabel} del distretto selezionato. Usa i comandi qui sotto per nasconderlo e studiare i piani profondi.`);

    const hiddenCount = this.hiddenExtraMeshes.size;
    detailEl.innerHTML = `
      <div class="skull-detail-head">
        <div>
          <span class="skull-detail-kicker">${catLabel}</span>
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
      else if (this.mode === 'joints') this.renderOrgansPanel();
    });

    detailEl.querySelector('#btn-extra-hide')?.addEventListener('click', () => {
      this.hiddenExtraMeshes.add(mesh);
      this._clearExtraSelection();
      this.syncSceneVisibility();
      this.showToast(`${tApp('extra_hidden_toast')} ${title}`);
      if (this.mode === 'dental') this.renderDentalPanel();
      else if (this.mode === 'joints') this.renderOrgansPanel();
    });

    detailEl.querySelector('#btn-extra-restore')?.addEventListener('click', () => {
      this.hiddenExtraMeshes.clear();
      this.syncSceneVisibility();
      this.showToast(tApp('extra_restored_toast'));
      if (this.mode === 'dental') this.renderDentalPanel();
      else if (this.mode === 'joints') this.renderOrgansPanel();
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

  async enterOrgans(organId = null) {
    if (organId && ORGAN_SYSTEMS[organId]) {
      this.currentOrganId = organId;
    } else if (!ORGAN_SYSTEMS[this.currentOrganId]) {
      this.currentOrganId = 'heart';
    }

    if (this.mode === 'dental' || this.mode === 'joints') this._restoreAllMeshes();
    this.exitSkullStudio();
    this.deselectObject(true);

    const def = ORGAN_SYSTEMS[this.currentOrganId];
    this.mode = 'joints'; // keeps existing .joints-mode / .joints-only-ui visibility hooks!
    this.selectedOrganPartId = null;
    this.openCavity = !!def.defaultOpenCavity;
    this.organExplodeAmount = 0;

    const regBanner = document.getElementById('region-isolation-banner');
    if (regBanner) regBanner.style.display = 'none';

    document.body.classList.remove('dental-mode');
    document.body.classList.add('joints-mode');
    this._syncTopModeButtons('joints');

    // Ensure required 3D systems are loaded (visceral / cardiovascular)
    for (const sysKey of (def.requiredSystems || ['visceral'])) {
      await this.ensureSystemLoaded(sysKey);
    }
    if (this.showOrganArteries || this.showOrganVeins) await this.ensureSystemLoaded('cardiovascular');
    if (this.showOrganNerves) await this.ensureSystemLoaded('nervous');

    const slider = document.getElementById('organ-explode-slider');
    const valEl = document.getElementById('organ-explode-val');
    if (slider) slider.value = '0';
    if (valEl) valEl.textContent = '0%';

    this._indexCurrentOrganMeshes();
    this._syncExtraLayerButtons();
    this._applyOrganVisuals();
    this.syncSceneVisibility();
    this.renderOrgansPanel();
    this._frameCurrentOrgan();

    const isEn = getAppLang() === 'en';
    this.showToast(isEn
      ? `Organ Studio: ${def.name_en}`
      : `Studio Apparati: ${def.name_it}`);
  }

  // Alias for backward compatibility with older links (?mode=joints)
  async enterJoints(id = null) {
    const mapped = ORGAN_SYSTEMS[id] ? id : 'heart';
    return this.enterOrgans(mapped);
  }

  exit() {
    if (!this.mode) return;
    this.mode = null;
    this.mouthOpenAmount = 0;
    this.organExplodeAmount = 0;
    this.selectedToothFdi = null;
    this.selectedTmjId = null;
    this.selectedOrganPartId = null;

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

    document.getElementById('btn-joint-capsule')?.classList.toggle('active', this.openCavity);
    document.getElementById('btn-joint-muscles')?.classList.toggle('active', this.showOrganSkeleton);
    document.getElementById('btn-joint-arteries')?.classList.toggle('active', this.showOrganArteries);
    document.getElementById('btn-joint-veins')?.classList.toggle('active', this.showOrganVeins);
    document.getElementById('btn-joint-nerves')?.classList.toggle('active', this.showOrganNerves);
  }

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
      if (this.organMeshes.has(mesh)) return true;
      if (this.organSkeletonMeshes.has(mesh)) return this.showOrganSkeleton;
      if (this.organArteryMeshes.has(mesh)) return this.showOrganArteries;
      if (this.organVeinMeshes.has(mesh)) return this.showOrganVeins;
      if (this.organNerveMeshes.has(mesh)) return this.showOrganNerves;
      return false;
    }
    return false;
  }

  handleMeshClick(mesh) {
    if (!mesh) return false;
    const raw = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
    const norm = normKey(raw);

    if (this.mode === 'dental') {
      const fdi = this.toothNormToFdi.get(norm);
      if (fdi) {
        this._clearExtraSelection();
        this.dentalTab = 'teeth';
        this.selectTooth(fdi, false);
        return true;
      }
      const tmj = TMJ_STRUCTURES.find(t => t.matchRe.test(raw));
      if (tmj) {
        this._clearExtraSelection();
        this.dentalTab = 'tmj';
        this.selectTmjStructure(tmj.id, false);
        return true;
      }
      if (this.dentalMuscleMeshes.has(mesh) || this.dentalArteryMeshes.has(mesh) || this.dentalVeinMeshes.has(mesh) || this.dentalNerveMeshes.has(mesh) || this.dentalMeshes.has(mesh)) {
        this.selectedToothFdi = null;
        this.selectedTmjId = null;
        this._selectExtraMesh(mesh);
        return true;
      }
    } else if (this.mode === 'joints') {
      const def = ORGAN_SYSTEMS[this.currentOrganId];
      if (def && this.organMeshes.has(mesh)) {
        const part = def.parts.find(p => p.matchRe.test(raw));
        if (part) {
          this._clearExtraSelection();
          this.selectOrganPart(part.id);
          return true;
        }
        this.selectedOrganPartId = null;
        this._selectExtraMesh(mesh);
        return true;
      }
      if (this.organSkeletonMeshes.has(mesh) || this.organArteryMeshes.has(mesh) || this.organVeinMeshes.has(mesh) || this.organNerveMeshes.has(mesh)) {
        this.selectedOrganPartId = null;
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
      } else if (sys === 'nervous' && trigemRe.test(raw)) {
        this.dentalNerveMeshes.add(node);
      } else if (!ud.isFascia && !ud.isOriginInsertion && !ud.isLymphatic && (sys === 'muscular' || sys === 'cardiovascular')) {
        node.updateWorldMatrix(true, false);
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        tmpBox.getCenter(tmpCenter);
        if (tmpCenter.y >= 1.44 && tmpCenter.y <= 1.72 && Math.abs(tmpCenter.x) <= 0.14 && tmpCenter.z >= -0.10) {
          if (sys === 'muscular') this.dentalMuscleMeshes.add(node);
          else if (veinRe.test(raw)) this.dentalVeinMeshes.add(node);
          else this.dentalArteryMeshes.add(node);
        }
      }
    });
  }

  _applyDentalVisuals() {
    if (this.mode !== 'dental') return;
    const selectedTooth = this.selectedToothFdi ? this.toothByFdi.get(this.selectedToothFdi) : null;
    const selectedToothNorm = selectedTooth ? normKey(selectedTooth.mesh) : null;
    const selectedTmj = this.selectedTmjId ? TMJ_STRUCTURES.find(t => t.id === this.selectedTmjId) : null;

    this.dentalMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      const raw = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ');
      const norm = normKey(raw);

      const orig = this.origPositions.get(mesh);
      if (orig) {
        mesh.position.copy(orig);
        if (this.dentalLowerMeshes.has(mesh) && this.mouthOpenAmount > 0.001) {
          mesh.position.y -= this.mouthOpenAmount * 0.028;
          mesh.position.z -= this.mouthOpenAmount * 0.008;
        }
        mesh.updateMatrix();
        mesh.updateMatrixWorld(true);
      }

      const isTooth = this.toothNormToFdi.has(norm);
      const isTmjLig = /temporomandibular|sphenomandibular|stylomandibular/i.test(raw);
      let col = isTooth ? 0xF4F1EA : (isTmjLig ? 0xB8C7D4 : 0xDDD3C2);
      let emissive = 0x000000;
      let emissiveInt = 0;
      let opacity = 1.0;

      if (selectedToothNorm) {
        if (norm === selectedToothNorm) {
          col = 0x0066FF;
          emissive = 0x0066FF;
          emissiveInt = 0.38;
          opacity = 1.0;
        } else {
          opacity = isTooth ? 0.55 : 0.20;
        }
      } else if (selectedTmj) {
        if (!selectedTmj.isNerve && selectedTmj.matchRe.test(raw)) {
          col = 0x0066FF;
          emissive = 0x0066FF;
          emissiveInt = 0.38;
          opacity = 1.0;
        } else {
          opacity = 0.24;
        }
      } else if (this.dentalBoneGhostMeshes.has(mesh)) {
        opacity = this.showTrigeminal ? 0.30 : 0.88;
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
      mat.color.setHex(0xF59E0B);
      if (mat.emissive) {
        mat.emissive.setHex(0xD97706);
        mat.emissiveIntensity = 0.35;
      }
      mat.transparent = false;
      mat.opacity = 1.0;
      mat.depthWrite = true;
      mat.needsUpdate = true;
    });

    this.wakeRenderLoop(25);
  }

  selectTooth(fdi, focusCamera = true) {
    window.__vesalioTrackSelection?.();
    this.selectedTmjId = null;
    this.selectedToothFdi = this.selectedToothFdi === fdi ? null : fdi;
    this._applyDentalVisuals();
    this.renderDentalPanel();

    if (focusCamera && this.selectedToothFdi) {
      const t = this.toothByFdi.get(this.selectedToothFdi);
      const tNorm = normKey(t.mesh);
      for (const m of this.dentalMeshes) {
        if (normKey(m.userData?.canonicalName || m.name) === tNorm) {
          this._focusMesh(m, 0.14);
          break;
        }
      }
    }
  }

  selectTmjStructure(id, focusCamera = true) {
    window.__vesalioTrackSelection?.();
    this.selectedToothFdi = null;
    this.selectedTmjId = this.selectedTmjId === id ? null : id;
    const item = TMJ_STRUCTURES.find(t => t.id === this.selectedTmjId);
    if (item?.isNerve) {
      this.ensureSystemLoaded('nervous').then(() => {
        this._indexDentalMeshes();
        this.showTrigeminal = true;
        this._applyDentalVisuals();
        this.syncSceneVisibility();
        this.renderDentalPanel();
      });
    }
    this._applyDentalVisuals();
    this.syncSceneVisibility();
    this.renderDentalPanel();
    if (focusCamera) this._frameDental('tmj');
  }

  _focusMesh(mesh, dist = 0.18) {
    mesh.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(mesh);
    const c = box.getCenter(new THREE.Vector3());
    const dir = new THREE.Vector3(0.18, 0.06, 1.0).normalize();
    this.animateCameraTo(c, dist, c.clone().addScaledVector(dir, dist));
  }

  _frameDental(view = 'front') {
    const box = new THREE.Box3();
    let has = false;
    this.dentalMeshes.forEach(m => {
      if (this.toothNormToFdi.has(normKey(m.userData?.canonicalName || m.name))) {
        m.updateMatrixWorld(true);
        if (!has) { box.setFromObject(m); has = true; }
        else box.union(new THREE.Box3().setFromObject(m));
      }
    });
    const center = has ? box.getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 1.54, 0.06);
    if (view === 'tmj') {
      const target = center.clone().add(new THREE.Vector3(-0.04, 0.03, -0.05));
      this.animateCameraTo(target, 0.24, target.clone().add(new THREE.Vector3(-0.22, 0.03, 0.08)));
    } else {
      this.animateCameraTo(center, 0.22, center.clone().add(new THREE.Vector3(0.05, 0.01, 0.22)));
    }
  }

  renderDentalPanel() {
    const panel = document.getElementById('dental-studio-panel');
    if (!panel) return;
    const isEn = getAppLang() === 'en';
    panel.querySelectorAll('.dental-tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-dental-tab') === this.dentalTab);
    });
    document.getElementById('btn-dental-nerves')?.classList.toggle('active', this.showTrigeminal);

    const detailEl = document.getElementById('dental-detail-card');
    const bodyEl = document.getElementById('dental-body-container');
    if (!detailEl || !bodyEl) return;

    const selTooth = this.selectedToothFdi ? this.toothByFdi.get(this.selectedToothFdi) : null;
    const selTmj = this.selectedTmjId ? TMJ_STRUCTURES.find(t => t.id === this.selectedTmjId) : null;
    const hiddenCount = this.hiddenExtraMeshes.size;

    const getToothTitle = (t) => isEn
      ? t.mesh.replace(/\.r$/i, ' (Right)').replace(/\.l$/i, ' (Left)')
      : t.name_it;

    if (this.selectedExtraMesh && this._renderExtraDetailInto(detailEl)) {
      // Extra structure detail rendered
    } else if (selTooth) {
      const tTitle = getToothTitle(selTooth);
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${isEn ? `FDI Tooth ${selTooth.fdi} · Quadrant ${selTooth.quad}` : `Dente FDI ${selTooth.fdi} · Quadrante ${selTooth.quad}`}</span>
            <h3 class="skull-detail-title">${tTitle}</h3>
            <div class="skull-detail-latin">${selTooth.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <div class="dental-meta-list">
          ${!isEn ? `<div><strong>Radici:</strong> ${selTooth.roots}</div>` : `<div><strong>Arch:</strong> ${selTooth.arch === 'upper' ? 'Maxillary (V2)' : 'Mandibular (V3)'}</div>`}
          <div><strong>${isEn ? 'Innervation:' : 'Innervazione:'}</strong> ${isEn ? (selTooth.arch === 'upper' ? 'Superior Alveolar Nerves (Maxillary Nerve V2)' : 'Inferior Alveolar Nerve (Mandibular Nerve V3)') : selTooth.nerve}</div>
          ${!isEn ? `<div><strong>Clinica:</strong> ${selTooth.clinical}</div>` : ''}
        </div>
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `;
      renderWikipediaBox(detailEl.querySelector('#dental-wiki-box'), {
        nameIt: selTooth.name_it.replace(/\s+(Dx|Sx)$/i, ''),
        nameLa: selTooth.name_la,
        nameEn: selTooth.mesh.replace(/\.[lr]$/i, ''),
        contextHint: isEn ? 'human tooth anatomy' : 'dente anatomia'
      });
      detailEl.querySelector('#dental-clear-sel')?.addEventListener('click', () => {
        this.selectedToothFdi = null;
        this._applyDentalVisuals();
        this.renderDentalPanel();
      });
    } else if (selTmj) {
      const tmjTitle = isEn ? selTmj.name_la : selTmj.name_it;
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${isEn ? 'TMJ & Gnathology' : 'ATM &amp; Gnatologia'}</span>
            <h3 class="skull-detail-title">${tmjTitle}</h3>
            <div class="skull-detail-latin">${selTmj.name_la}</div>
          </div>
          <button class="bento-close-btn small" id="dental-clear-sel"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="skull-detail-desc">${isEn ? `${selTmj.name_la} — key anatomical component of the temporomandibular joint & trigeminal complex.` : selTmj.role}</p>
        <div class="wiki-source-card compact" id="dental-wiki-box"></div>
      `;
      renderWikipediaBox(detailEl.querySelector('#dental-wiki-box'), {
        nameIt: selTmj.name_it,
        nameLa: selTmj.name_la,
        nameEn: selTmj.name_la,
        contextHint: isEn ? 'temporomandibular joint' : 'articolazione temporomandibolare'
      });
      detailEl.querySelector('#dental-clear-sel')?.addEventListener('click', () => {
        this.selectedTmjId = null;
        this._applyDentalVisuals();
        this.renderDentalPanel();
      });
    } else {
      detailEl.innerHTML = `
        <div class="skull-welcome-title">${isEn ? 'Dentistry, FDI Arches & TMJ' : 'Odontoiatria, Arcate FDI &amp; ATM'}</div>
        <p class="skull-detail-desc">
          ${isEn
            ? 'Click any tooth on the 3D model or on the <strong>FDI Odontogram (11–47)</strong> below to inspect innervation and clinical notes. Toggle Muscles, Arteries, Veins, or Trigeminal Nerves in the bottom dock.'
            : 'Clicca un dente sul modello 3D o sull’<strong>Odontogramma FDI (11–47)</strong> qui sotto per radici, innervazione V2/V3 e note cliniche. Usa il dock per aprire la bocca o sovrapporre Muscoli, Arterie, Vene e Nervi.'}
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

    if (this.dentalTab === 'teeth') {
      const upper = FDI_TEETH.filter(t => t.arch === 'upper');
      const lower = FDI_TEETH.filter(t => t.arch === 'lower');
      bodyEl.innerHTML = `
        <div class="odontogram-box">
          <div class="odontogram-arch-label">
            <span>${isEn ? 'Q1 · Upper Right (17–11)' : 'Q1 · Sup. Dx (17–11)'}</span>
            <span>${isEn ? 'Q2 · Upper Left (21–27)' : 'Q2 · Sup. Sx (21–27)'}</span>
          </div>
          <div class="odontogram-row">
            ${upper.map(t => `<button class="fdi-tooth-btn ${this.selectedToothFdi === t.fdi ? 'active' : ''}" data-fdi="${t.fdi}" title="${getToothTitle(t)}">${t.fdi}</button>`).join('')}
          </div>
          <div class="odontogram-midline"></div>
          <div class="odontogram-row">
            ${lower.map(t => `<button class="fdi-tooth-btn ${this.selectedToothFdi === t.fdi ? 'active' : ''}" data-fdi="${t.fdi}" title="${getToothTitle(t)}">${t.fdi}</button>`).join('')}
          </div>
          <div class="odontogram-arch-label">
            <span>${isEn ? 'Q4 · Lower Right (47–41)' : 'Q4 · Inf. Dx (47–41)'}</span>
            <span>${isEn ? 'Q3 · Lower Left (31–37)' : 'Q3 · Inf. Sx (31–37)'}</span>
          </div>
        </div>
        <div class="skull-group-label" style="margin-top:8px;">${isEn ? 'Complete Tooth List (28)' : 'Elenco Completo Arcate (28 denti)'}</div>
        <div class="dental-quick-list">
          ${FDI_TEETH.map(t => `
            <button class="skull-list-item ${this.selectedToothFdi === t.fdi ? 'active' : ''}" data-fdi="${t.fdi}">
              <div class="skull-item-top">
                <span class="skull-bone-name-wrap">
                  <span class="cn-num-badge">${t.fdi}</span>
                  <span class="skull-item-title">${getToothTitle(t)}</span>
                </span>
              </div>
              <div class="skull-item-sub">${isEn ? t.name_la : `${t.roots} · ${t.nerve}`}</div>
            </button>
          `).join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-fdi]').forEach(btn => {
        btn.addEventListener('click', () => this.selectTooth(btn.getAttribute('data-fdi'), true));
      });
    } else {
      bodyEl.innerHTML = `
        <div class="skull-group-label">${isEn ? 'Temporomandibular Joint & Trigeminal' : 'Articolazione Temporomandibolare &amp; Trigemino'}</div>
        ${TMJ_STRUCTURES.map(item => `
          <button class="skull-list-item ${this.selectedTmjId === item.id ? 'active' : ''}" data-tmj-id="${item.id}">
            <div class="skull-item-top">
              <span class="skull-item-title">${isEn ? item.name_la : item.name_it}</span>
            </div>
            <div class="skull-item-sub">${item.name_la}</div>
          </button>
        `).join('')}
      `;
      bodyEl.querySelectorAll('[data-tmj-id]').forEach(btn => {
        btn.addEventListener('click', () => this.selectTmjStructure(btn.getAttribute('data-tmj-id'), true));
      });
    }
  }

  // ==========================================================================
  // STUDIO APPARATI & ORGANI IMPLEMENTATION (Cuore, Polmoni, Digerente, Urinario, Genitale)
  // ==========================================================================
  _indexCurrentOrganMeshes() {
    this.organMeshes.clear();
    this.organExplodeDirs.clear();
    this.organArteryMeshes.clear();
    this.organVeinMeshes.clear();
    this.organNerveMeshes.clear();
    this.organSkeletonMeshes.clear();

    const def = ORGAN_SYSTEMS[this.currentOrganId];
    if (!def) return;

    const organWorldBox = new THREE.Box3();
    const meshCenters = new Map();
    const tmpBox = new THREE.Box3();

    this.scene.traverse(node => {
      if (!node.isMesh || !node.geometry) return;
      const ud = node.userData || {};
      if (ud.isFascia || ud.isOriginInsertion || ud.isLymphatic) return;
      const raw = (ud.canonicalName || node.name || '').replace(/_/g, ' ').trim();
      const sys = ud.system;

      if ((sys === 'visceral' || sys === 'cardiovascular') && def.includeRe.test(raw)) {
        this.organMeshes.add(node);
        if (!this.origPositions.has(node)) {
          this.origPositions.set(node, node.position.clone());
        }
        node.updateWorldMatrix(true, false);
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        organWorldBox.union(tmpBox);
        meshCenters.set(node, tmpBox.getCenter(new THREE.Vector3()));
      }
    });

    // Compute radial explosion vectors around the organ system centroid
    if (!organWorldBox.isEmpty()) {
      const centroid = organWorldBox.getCenter(new THREE.Vector3());
      meshCenters.forEach((c, mesh) => {
        const dir = c.clone().sub(centroid);
        if (dir.lengthSq() < 1e-6) dir.set(0, 0.2, 1);
        dir.normalize();
        this.organExplodeDirs.set(mesh, dir);
      });

      // Index contextual Arteries, Veins, Nerves & Skeleton around the organ system
      const expanded = organWorldBox.clone().expandByScalar(0.08);
      const veinRe = /(vein|vena|venous|cava|sinus|portal|azygos|iliac vein|jugular|subclavian vein)/i;
      const tmpCenter = new THREE.Vector3();

      this.scene.traverse(node => {
        if (!node.isMesh || !node.geometry) return;
        if (this.organMeshes.has(node)) return;
        const ud = node.userData || {};
        if (ud.isFascia || ud.isOriginInsertion || ud.isLymphatic) return;
        const sys = ud.system;
        if (sys !== 'cardiovascular' && sys !== 'nervous' && sys !== 'skeletal') return;

        node.updateWorldMatrix(true, false);
        if (!node.geometry.boundingBox) node.geometry.computeBoundingBox();
        tmpBox.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        tmpBox.getCenter(tmpCenter);
        if (!expanded.containsPoint(tmpCenter) && !expanded.intersectsBox(tmpBox)) return;

        const raw = (ud.canonicalName || node.name || '').replace(/_/g, ' ');
        if (sys === 'skeletal') {
          this.organSkeletonMeshes.add(node);
        } else if (sys === 'cardiovascular') {
          if (veinRe.test(raw)) this.organVeinMeshes.add(node);
          else this.organArteryMeshes.add(node);
        } else if (sys === 'nervous') {
          this.organNerveMeshes.add(node);
        }
      });
    }
  }

  _applyOrganVisuals() {
    if (this.mode !== 'joints') return;
    const def = ORGAN_SYSTEMS[this.currentOrganId];
    if (!def) return;

    const selectedPart = this.selectedOrganPartId
      ? def.parts.find(p => p.id === this.selectedOrganPartId)
      : null;

    const explodeDist = this.organExplodeAmount * (def.explodeScale || 0.08);

    this.organMeshes.forEach(mesh => {
      const orig = this.origPositions.get(mesh);
      if (orig) {
        mesh.position.copy(orig);
        if (explodeDist > 0.0005) {
          const dir = this.organExplodeDirs.get(mesh);
          if (dir) mesh.position.addScaledVector(dir, explodeDist);
        }
        mesh.updateMatrix();
        mesh.updateMatrixWorld(true);
      }

      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      const origMat = this.savedMaterials.get(mesh);
      const raw = (mesh.userData?.canonicalName || mesh.name || '').replace(/_/g, ' ').trim();

      const isWall = def.cavityWallRe ? def.cavityWallRe.test(raw) : false;
      const isInner = def.cavityInnerRe ? def.cavityInnerRe.test(raw) : false;
      const matchedPart = def.parts.find(p => p.matchRe.test(raw));

      let targetColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0xD9776B);
      let targetEmissive = 0x000000;
      let targetEmissiveInt = 0.0;
      let targetOpacity = 1.0;

      if (selectedPart) {
        const isSel = selectedPart.matchRe.test(raw);
        if (isSel) {
          targetColor = new THREE.Color(selectedPart.color);
          targetEmissive = targetColor.getHex();
          targetEmissiveInt = 0.24;
          targetOpacity = 1.0;
        } else {
          targetOpacity = isWall ? 0.12 : 0.20;
        }
      } else if (this.openCavity) {
        if (isInner) {
          targetColor = matchedPart ? new THREE.Color(matchedPart.color) : targetColor;
          targetEmissive = targetColor.getHex();
          targetEmissiveInt = 0.14;
          targetOpacity = 1.0;
        } else if (isWall) {
          targetOpacity = 0.16;
        } else {
          targetOpacity = 0.96;
        }
      } else {
        targetOpacity = 1.0;
      }

      mat.color.copy(targetColor);
      if (mat.emissive) {
        mat.emissive.setHex(targetEmissive);
        mat.emissiveIntensity = targetEmissiveInt;
      }
      mat.transparent = targetOpacity < 0.99;
      mat.opacity = targetOpacity;
      mat.depthWrite = targetOpacity >= 0.85;
      mat.needsUpdate = true;
    });

    // Subtle translucent bones when Skeleton overlay is enabled around viscera
    this.organSkeletonMeshes.forEach(mesh => {
      const mat = this._getStudioMat(mesh);
      mesh.material = mat;
      mat.color.setHex(0xDDD3C2);
      if (mat.emissive) mat.emissiveIntensity = 0;
      mat.transparent = true;
      mat.opacity = 0.30;
      mat.depthWrite = false;
      mat.needsUpdate = true;
    });

    this.wakeRenderLoop(25);
  }

  selectOrganPart(partId) {
    window.__vesalioTrackSelection?.();
    this.selectedOrganPartId = this.selectedOrganPartId === partId ? null : partId;
    this._applyOrganVisuals();
    this.renderOrgansPanel();
  }

  _frameCurrentOrgan() {
    const def = ORGAN_SYSTEMS[this.currentOrganId];
    const box = new THREE.Box3();
    let has = false;
    this.organMeshes.forEach(m => {
      m.updateMatrixWorld(true);
      if (m.geometry) {
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld);
        if (!has) { box.copy(b); has = true; }
        else box.union(b);
      }
    });
    const center = new THREE.Vector3(0, 1.15, 0);
    if (has) box.getCenter(center);
    const size = has ? box.getSize(new THREE.Vector3()).length() : 0.35;
    const off = new THREE.Vector3(...(def?.cameraOffset || [0.04, 0.04, Math.max(0.32, size * 1.45)]));
    this.animateCameraTo(center, off.length(), center.clone().add(off));
  }

  renderOrgansPanel() {
    const def = ORGAN_SYSTEMS[this.currentOrganId];
    if (!def) return;
    const isEn = getAppLang() === 'en';
    const sysTitle = isEn ? def.name_en : def.name_it;
    const sysType = isEn ? def.type_en : def.type_it;
    const sysSummary = isEn ? def.summary_en : def.summary_it;

    document.querySelectorAll('.joint-switch-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-joint-id') === this.currentOrganId);
    });
    this._syncExtraLayerButtons();

    const detailEl = document.getElementById('joints-detail-card');
    const listEl = document.getElementById('joints-list-container');
    if (!detailEl || !listEl) return;

    const sel = this.selectedOrganPartId ? def.parts.find(p => p.id === this.selectedOrganPartId) : null;
    const hiddenCount = this.hiddenExtraMeshes.size;

    if (this.selectedExtraMesh && this._renderExtraDetailInto(detailEl)) {
      // Extra overlay structure rendered
    } else if (sel) {
      const pName = isEn ? sel.name_en : sel.name_it;
      const pDesc = isEn ? sel.desc_en : sel.desc_it;
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker" style="color:${sel.color};">${sysTitle}</span>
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
        nameEn: sel.name_en.replace(/\s*\([^)]*\)/g, ''),
        contextHint: isEn ? 'human anatomy organ' : 'anatomia organo'
      });
      detailEl.querySelector('#joint-clear-sel')?.addEventListener('click', () => {
        this.selectedOrganPartId = null;
        this._applyOrganVisuals();
        this.renderOrgansPanel();
      });
    } else {
      detailEl.innerHTML = `
        <div class="skull-detail-head">
          <div>
            <span class="skull-detail-kicker">${sysType}</span>
            <h3 class="skull-detail-title">${sysTitle}</h3>
            <div class="skull-detail-latin">${def.name_la}</div>
          </div>
        </div>
        <p class="skull-detail-desc">${sysSummary}</p>
        ${hiddenCount > 0 ? `<div class="extra-struct-actions"><button type="button" class="extra-action-btn" id="btn-joints-restore-all">${tApp('extra_restore_btn')} (${hiddenCount})</button></div>` : ''}
        <div class="wiki-source-card compact" id="joint-wiki-box"></div>
      `;
      detailEl.querySelector('#btn-joints-restore-all')?.addEventListener('click', () => {
        this.hiddenExtraMeshes.clear();
        this.syncSceneVisibility();
        this.showToast(tApp('extra_restored_toast'));
        this.renderOrgansPanel();
      });
      const wikiOverrides = {
        heart: { it: 'Cuore', en: 'Heart', la: 'Cor' },
        respiratory: { it: 'Apparato respiratorio', en: 'Respiratory system', la: 'Systema respiratorium' },
        digestive: { it: 'Apparato digerente', en: 'Human digestive system', la: 'Systema digestorium' },
        urinary: { it: 'Apparato urinario', en: 'Urinary system', la: 'Systema urinarium' },
        genital: { it: 'Apparato genitale maschile', en: 'Male reproductive system', la: 'Systema genitale' }
      };
      const wo = wikiOverrides[def.id];
      renderWikipediaBox(detailEl.querySelector('#joint-wiki-box'), {
        nameIt: wo ? wo.it : def.name_it.split('&')[0].trim(),
        nameLa: wo ? wo.la : def.name_la.split('·')[0].trim(),
        nameEn: wo ? wo.en : def.name_en.split('&')[0].trim(),
        contextHint: ''
      });
    }

    listEl.innerHTML = `
      <div class="skull-group-label">${isEn ? `Anatomical Components (${def.parts.length})` : `Componenti Anatomiche (${def.parts.length})`}</div>
      ${def.parts.map(p => `
        <button class="skull-list-item ${this.selectedOrganPartId === p.id ? 'active' : ''}" data-jpart="${p.id}">
          <div class="skull-item-top">
            <span class="skull-bone-name-wrap">
              <span class="skull-color-swatch" style="background:${p.color};"></span>
              <span class="skull-item-title">${isEn ? p.name_en : p.name_it}</span>
            </span>
          </div>
          <div class="skull-item-sub">${p.name_la}</div>
        </button>
      `).join('')}
    `;
    listEl.querySelectorAll('[data-jpart]').forEach(btn => {
      btn.addEventListener('click', () => this.selectOrganPart(btn.getAttribute('data-jpart')));
    });
  }

  // Backward-compatible method alias for i18n listener in app.js
  renderJointsPanel() {
    this.renderOrgansPanel();
  }

  // --- BIND ALL UI EVENTS ---
  initUI() {
    if (this._uiBound) return;
    this._uiBound = true;

    document.getElementById('mode-btn-dental')?.addEventListener('click', () => this.enterDental());
    document.getElementById('mode-btn-joints')?.addEventListener('click', () => this.enterOrgans());
    document.getElementById('btn-exit-dental-panel')?.addEventListener('click', () => this.exit());
    document.getElementById('btn-exit-joints-panel')?.addEventListener('click', () => this.exit());

    document.getElementById('btn-drawer-dental-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enterDental();
    });
    document.getElementById('btn-drawer-joints-studio')?.addEventListener('click', () => {
      document.getElementById('sidebar-left')?.classList.remove('open');
      this.enterOrgans();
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

    // Organ Studio selector & dock controls
    document.querySelectorAll('.joint-switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const oid = btn.getAttribute('data-joint-id');
        this.enterOrgans(oid);
      });
    });

    document.getElementById('btn-joint-capsule')?.addEventListener('click', () => {
      this.openCavity = !this.openCavity;
      this._applyOrganVisuals();
      this._syncExtraLayerButtons();
      this.showToast(this.openCavity
        ? (getAppLang() === 'en' ? 'Internal cavity / structures revealed' : 'Cavità e strutture interne aperte')
        : (getAppLang() === 'en' ? 'External organ walls restored' : 'Pareti esterne ripristinate'));
    });

    const organExplodeSlider = document.getElementById('organ-explode-slider');
    const organExplodeVal = document.getElementById('organ-explode-val');
    organExplodeSlider?.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10) || 0;
      if (organExplodeVal) organExplodeVal.textContent = `${pct}%`;
      this.organExplodeAmount = pct / 100;
      this._applyOrganVisuals();
    });

    const toggleOrganLayer = async (prop, sysKey, labelOn, labelOff) => {
      if (!this[prop]) {
        await this.ensureSystemLoaded(sysKey);
        this._indexCurrentOrganMeshes();
      }
      this[prop] = !this[prop];
      this._applyOrganVisuals();
      this._syncExtraLayerButtons();
      this.syncSceneVisibility();
      this.showToast(this[prop] ? labelOn : labelOff);
    };

    document.getElementById('btn-joint-muscles')?.addEventListener('click', () =>
      toggleOrganLayer('showOrganSkeleton', 'skeletal', 'Scheletro di riferimento attivo', 'Scheletro nascosto'));
    document.getElementById('btn-joint-arteries')?.addEventListener('click', () =>
      toggleOrganLayer('showOrganArteries', 'cardiovascular', 'Arterie regionali attive', 'Arterie nascoste'));
    document.getElementById('btn-joint-veins')?.addEventListener('click', () =>
      toggleOrganLayer('showOrganVeins', 'cardiovascular', 'Vene regionali attive', 'Vene nascoste'));
    document.getElementById('btn-joint-nerves')?.addEventListener('click', () =>
      toggleOrganLayer('showOrganNerves', 'nervous', 'Innervazione autonoma attiva', 'Nervi nascosti'));
    document.getElementById('btn-organ-reset')?.addEventListener('click', () => {
      this.selectedOrganPartId = null;
      this.organExplodeAmount = 0;
      if (organExplodeSlider) organExplodeSlider.value = '0';
      if (organExplodeVal) organExplodeVal.textContent = '0%';
      this._applyOrganVisuals();
      this.renderOrgansPanel();
      this._frameCurrentOrgan();
    });
  }
}
