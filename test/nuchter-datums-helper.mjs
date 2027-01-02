// Onafhankelijke verwachting voor de stijlrelease van 24 november 2026.
export const STIJL_PADEN = new Set([
  "/onderzoek/thuisbatterij-dynamisch-contract-2026/",
  "/blog/thuisbatterij-10-kwh/",
  "/blog/thuisbatterij-dynamisch-contract/",
  "/blog/thuisbatterij-met-noodstroom/",
  "/blog/thuisbatterij-rendabel-2027/",
  "/blog/thuisbatterij-zonder-zonnepanelen/",
  "/btw-thuisaccu/",
  "/einde-salderen-berekenen/",
  "/merken/",
  "/merken/anker-solix/",
  "/merken/byd/",
  "/merken/huawei/",
  "/merken/sessy/",
  "/merken/zonneplan/",
  "/terugleverkosten/",
  "/thuisaccu-dynamisch-energiecontract/",
  "/thuisaccu-keuzehulp/",
  "/thuisaccu-kosten/",
  "/thuisaccu-terugverdientijd/",
  "/thuisaccu-veiligheid/"
]);
// Wk47 (push 25-11): nieuwe post /blog/thuisbatterij-5-kwh/. Alleen als die in de build zit (BUILD_DATE ≥ 25-11) tillen
// de bloglijst (/blog/) en de homepage (nieuwste posts) mee; verder geen pagina.
export const VIJF_KWH_DATUM = '2026-11-25';
export const VIJF_KWH_PADEN = new Set(['/', '/blog/', '/blog/thuisbatterij-5-kwh/']);
// NextEnergy redactionele partnerplaatsing (push 26-11): alleen de twee gewijzigde pagina's + /privacy/ (Daisycon erbij in de netwerkzin).
export const NEXTENERGY_DATUM = '2026-11-26';
export const NEXTENERGY_PADEN = new Set([
  '/thuisaccu-dynamisch-energiecontract/',
  '/blog/thuisbatterij-dynamisch-contract/',
  '/privacy/',
]);
// Daisycon HomeWizard, Frank Energie en energiedirect. Inhaal-pushdag 30-11 (body 27-11, merge 30-11). /privacy/ blijft 26-11 (netwerkzin ongewijzigd).
export const DAISYCON_DATUM = '2026-11-30';
export const DAISYCON_PADEN = new Set([
  '/merken/',
  '/merken/homewizard/',
  '/thuisaccu-dynamisch-energiecontract/',
  '/blog/thuisbatterij-dynamisch-contract/',
]);
// Stijl en titel/meta 30-11: /vergelijken/, /gidsen/ en de toeschrijving op /blog/thuisbatterij-5-kwh/.
export const STIJLFIX_DATUM = '2026-11-30';
export const STIJLFIX_PADEN = new Set(['/vergelijken/', '/gidsen/', '/blog/thuisbatterij-5-kwh/']);
// Interne links naar onderzoek en rekentools (push 30-11). 5 kWh en /vergelijken/ vallen al onder STIJLFIX.
export const TRAFFIC_DATUM = '2026-11-30';
export const TRAFFIC_PADEN = new Set(['/thuisaccu-kosten/', '/blog/thuisbatterij-10-kwh/']);
// Pictogrammen in de tweekolomssecties (push 30-11): alleen de homepage.
export const PICTO_DATUM = '2026-11-30';
export const PICTO_PADEN = new Set(['/']);
const vijfKwhInBuild = () => (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= VIJF_KWH_DATUM;
// 2-12 (AEO + CRO Golf 3 + tekstfix dubbele voorbeeldzin): eigen bodywijziging. Hubs niet tillen.
export const G3_PADEN_TEST = new Set(['/thuisaccu-kosten/', '/blog/thuisbatterij-10-kwh/', '/thuisaccu-dynamisch-energiecontract/', '/blog/thuisbatterij-dynamisch-contract/']);
// 2-12 Amazon.nl-productlinks: twee merkpagina's, hub /merken/ en de 5 kWh-blog.
export const AMAZON_PADEN_TEST = new Set(['/merken/anker-solix/', '/merken/homewizard/', '/merken/', '/blog/thuisbatterij-5-kwh/']);
// Conversie-design + partners eerst (2-12): home, /merken/, /vergelijken/, /over/.
export const DR_PADEN_TEST = new Set(['/', '/merken/', '/vergelijken/', '/over/']);
export const NOOT_PADEN_TEST = new Set(['/blog/thuisbatterij-10-kwh/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-terugleverkosten-2027/', '/capaciteit-thuisaccu-berekenen/', '/einde-salderen-berekenen/', '/gidsen/', '/merken/byd/', '/merken/huawei/', '/merken/sessy/', '/merken/solaredge/', '/merken/zonneplan/', '/stekkerbatterij-of-vaste-thuisaccu/', '/thuisaccu-keuzehulp/', '/thuisaccu-kosten/', '/thuisaccu-terugverdientijd/', '/vergelijken/', '/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-dynamisch-contract/', '/merken/anker-solix/', '/merken/homewizard/', '/thuisaccu-dynamisch-energiecontract/', '/merken/']); // partnerzin kort, live 3-12
// Dave 3-12: partnerknoppen op de home naar de productpagina = bodywijziging home.
// 4-12: zes nieuwe blogs over het einde van salderen. Alleen als ze in de build zitten (BUILD_DATE ≥ 4-12) tillen /blog/ en de home (nieuwste posts) mee.
export const SALDEREN6_DATUM = '2026-12-04';
export const salderen6InBuild = () => (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= SALDEREN6_DATUM;
export const hubDatum = (pad, vorige) => (pad === '/' || pad === '/blog/') && hw11Hub() ? HW11_DATUM : (pad === '/' || pad === '/blog/') && anker10Hub() ? ANKER10_DATUM : (pad === '/' || pad === '/blog/') && zendureHub() ? ZENDURE_DATUM : (pad === '/' || pad === '/blog/') && salderen6InBuild() ? SALDEREN6_DATUM : vorige;
// 4-12-2026: offerteformulier Slimster actief (build.mjs OFFERTE_PADEN).
export const OFFERTE_DATUM = '2026-12-06'; // 6-12 offerteblok korte route
export const OFFERTE_PADEN_TEST = new Set(['/thuisaccu-veiligheid/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-10-kwh/', '/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-met-noodstroom/', '/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-dynamisch-contract/', '/merken/', '/merken/byd/', '/merken/huawei/', '/merken/sessy/', '/merken/solaredge/', '/merken/zonneplan/', '/over/', '/privacy/', '/thuisaccu-keuzehulp/', '/thuisaccu-kosten/']);
// 5-12-2026: energiecontract-kaarten op gids en blog dynamisch contract (alleen in builds vanaf 5-12).
export const ENERGIE5_DATUM = '2026-12-06';
export const ENERGIE5_PADEN_TEST = new Set(['/thuisaccu-dynamisch-energiecontract/', '/blog/thuisbatterij-dynamisch-contract/']);
export const energie5 = (pad) => ENERGIE5_PADEN_TEST.has(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ENERGIE5_DATUM;
// 6-12 (SEO/AEO-ronde): offerteblok onder de lead op kosten, terugverdientijd en saldering (bodywijziging).
export const AEO6_PADEN_TEST = new Set(['/thuisaccu-kosten/', '/thuisaccu-terugverdientijd/', '/salderingsregeling-stopt-2027/']);
export const AEO6_DATUM = '2026-12-06';
// 6-12 (audit): "thuisbatterij" voorop in H1 en eerste alinea (bodywijziging) op 20 pagina's, alleen in builds vanaf 6-12.
export const TB_DATUM = '2026-12-06';
export const TB_PADEN_TEST = new Set(['/', '/thuisaccu-kosten/', '/vergelijken/', '/thuisaccu-keuzehulp/', '/merken/', '/merken/sessy/', '/merken/zonneplan/', '/merken/homewizard/', '/merken/anker-solix/', '/merken/huawei/', '/merken/solaredge/', '/merken/byd/', '/thuisaccu-terugverdientijd/', '/stekkerbatterij-of-vaste-thuisaccu/', '/thuisaccu-dynamisch-energiecontract/', '/btw-thuisaccu/', '/gidsen/', '/rekentools/', '/capaciteit-thuisaccu-berekenen/', '/blog/', '/terugleverkosten/', '/thuisaccu-veiligheid/']);
export const tb = (pad) => TB_PADEN_TEST.has(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TB_DATUM;
// Auteursnamen 6-12 (Dave): geen 'Redactie' meer; bodywijziging op deze pagina's.
export const AUTEUR_TEST = new Set(['/onderzoek/thuisbatterij-dynamisch-contract-2026/']);
// 7-12-2026: Zendure-blog (nieuwste post: home + bloghub) en inlink op 5 kWh (alleen in builds vanaf 7-12).
export const ZENDURE_DATUM = '2026-12-07';
export const ZENDURE_PADEN_TEST = new Set(['/blog/thuisbatterij-5-kwh/', '/thuisaccu-keuzehulp/']); // + keuzehulp-knop 'Ontvang offerte' 7-12 (build KNOP7_PADEN)
export const zendureHub = () => (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ZENDURE_DATUM;
export const zendure7 = (pad) => ZENDURE_PADEN_TEST.has(pad) && zendureHub();
// 10-12-2026: Anker-blog (nieuwste post: home + bloghub) en inlink/prijs op 5 kWh (alleen in builds vanaf 10-12).
export const ANKER10_DATUM = '2026-12-10';
export const anker10Hub = () => (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ANKER10_DATUM;
export const anker10 = (pad) => (pad === '/' || pad === '/blog/' || pad === '/blog/thuisbatterij-5-kwh/') && anker10Hub();
// 11-12-2026: HomeWizard-blog (nieuwste post: home + bloghub) en inlink op 5 kWh (alleen in builds vanaf 11-12).
export const HW11_DATUM = '2026-12-11';
export const hw11Hub = () => (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= HW11_DATUM;
export const hw11 = (pad) => (pad === '/' || pad === '/blog/' || pad === '/blog/thuisbatterij-5-kwh/') && hw11Hub();
// 14-12-2026: taalronde in de 5 en 10 kWh-blogs (alleen in builds vanaf 14-12).
export const TAAL14_DATUM = '2026-12-14';
export const taal14 = (pad) => (pad === '/blog/thuisbatterij-5-kwh/' || pad === '/blog/thuisbatterij-10-kwh/' || pad === '/blog/homewizard-plug-in-battery/' || pad === '/blog/' || pad === '/' || pad === '/vergelijken/') && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL14_DATUM;
// Nachtrun 11-12 (gemerged na 14-12): Amazon.nl-blok op kosten- en soortgids (build AMZ11_PADEN) en blog bij-bestaande-zonnepanelen (frontmatter).
export const AMZ11_DATUM = '2026-12-15';
export const AMZ11_PADEN_TEST = new Set(['/thuisaccu-kosten/', '/stekkerbatterij-of-vaste-thuisaccu/', '/blog/thuisbatterij-bij-bestaande-zonnepanelen/']);
export const amz11 = (pad) => AMZ11_PADEN_TEST.has(pad) && (pad.startsWith('/blog/') || (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= AMZ11_DATUM);
export const XXL17_DATUM = '2026-12-17';
const XXL17_PADEN_TEST = new Set(['/merken/', '/merken/anker-solix/', '/merken/homewizard/', '/merken/sessy/', '/merken/zonneplan/', '/merken/solaredge/', '/merken/byd/']);
export const xxl17 = (pad) => XXL17_PADEN_TEST.has(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= XXL17_DATUM;
export const TAAL19_DATUM = '2026-12-19';
export const taal19 = (pad) => pad === '/blog/thuisbatterij-5-kwh/' && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL19_DATUM;
export const TAAL20_DATUM = '2026-12-20';
export const taal20 = (pad) => ['/blog/thuisbatterij-10-kwh/', '/blog/zendure-solarflow-2400-ac-plus/', '/blog/thuisbatterij-met-noodstroom/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL20_DATUM;
export const TAAL21_DATUM = '2026-12-21';
export const taal21 = (pad) => ['/blog/anker-solix-solarbank-3-pro/', '/vergelijken/', '/thuisaccu-kosten/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL21_DATUM;
export const ZOEK21_DATUM = '2026-12-21';
// Zoekwoordonderzoek 21-12: vier nieuwe blogs; home en bloghub tonen ze.
export const zoek21 = (pad) => ['/', '/blog/', '/blog/thuisbatterij-10-kwh/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ZOEK21_DATUM;
export const TAAL22_DATUM = '2026-12-22';
export const taal22 = (pad) => ['/blog/marstek-thuisbatterij/', '/blog/enphase-thuisbatterij/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL22_DATUM;
export const TAAL24_DATUM = '2026-12-24';
export const taal24 = (pad) => ['/salderingsregeling-stopt-2027/', '/blog/thuisbatterij-offerte-vergelijken/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL24_DATUM;
export const TAAL23_DATUM = '2026-12-23';
export const taal23 = (pad) => ['/blog/anker-solix-solarbank-3-pro/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL23_DATUM;
export const DUBBEL28_DATUM = '2026-12-28';
export const dubbel28 = (pad) => ['/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-dynamisch-contract/', '/onderzoek/thuisbatterij-dynamisch-contract-2026/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= DUBBEL28_DATUM;
export const TAAL27_DATUM = '2026-12-27';
export const taal27 = (pad) => ['/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-dynamisch-contract/', '/vergelijken/', '/over/', '/merken/', '/merken/homewizard/', '/merken/byd/', '/merken/anker-solix/', '/merken/solaredge/', '/merken/huawei/', '/merken/sessy/', '/merken/zonneplan/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL27_DATUM;
export const TAAL26_DATUM = '2026-12-26';
export const taal26 = (pad) => ['/thuisaccu-veiligheid/', '/merken/', '/merken/anker-solix/', '/merken/sessy/', '/merken/zonneplan/', '/thuisaccu-kosten/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL26_DATUM;
// Homepage in Apple-stijl (27-12), build APPLE_PADEN.
export const APPLE_DATUM = '2026-12-29' /* taalronde 29-12 */;
export const apple27 = (pad) => pad === '/' && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= APPLE_DATUM;
export const TAAL30_DATUM = '2026-12-30';
export const taal30 = (pad) => ['/blog/thuisbatterij-en-warmtepomp/', '/salderingsregeling-stopt-2027/', '/einde-salderen-berekenen/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL30_DATUM; // taalronde 30-12
export const TAAL31_DATUM = '2026-12-31';
export const taal31 = (pad) => ['/blog/', '/blog/thuisbatterij-subsidie/', '/blog/thuisbatterij-laten-installeren/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL31_DATUM; // taalronde 31-12
export const JAAR27_DATUM = '2027-01-01';
export const jaar27 = (pad) => ['/', '/thuisaccu-keuzehulp/', '/thuisaccu-dynamisch-energiecontract/', '/merken/', '/blog/', '/blog/anker-solix-solarbank-3-pro/', '/blog/thuisbatterij-bij-bestaande-zonnepanelen/', '/blog/thuisbatterij-kopen-voor-of-na-2027/', '/blog/thuisbatterij-offerte-vergelijken/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-subsidie/', '/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/zendure-solarflow-2400-ac-plus/', '/blog/zonnestroom-zelf-gebruiken-2027/', '/btw-thuisaccu/', '/einde-salderen-berekenen/', '/gidsen/', '/merken/anker-solix/', '/over/', '/salderingsregeling-stopt-2027/', '/stekkerbatterij-of-vaste-thuisaccu/', '/terugleverkosten/', '/terugverdientijd-thuisaccu-berekenen/', '/thuisaccu-kosten/', '/thuisaccu-terugverdientijd/', '/thuisaccu-veiligheid/', '/vergelijken/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= JAAR27_DATUM; // jaarwissel 1-1-2027
export const TAAL0201_DATUM = '2027-01-02';
export const taal0201 = (pad) => ['/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/zonnestroom-zelf-gebruiken-2027/'].includes(pad) && (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL0201_DATUM; // taalronde 2-1
export const revisieDatum = (pad, vorige) => taal0201(pad) ? TAAL0201_DATUM : jaar27(pad) ? JAAR27_DATUM : taal31(pad) ? TAAL31_DATUM : taal30(pad) ? TAAL30_DATUM : pad === '/terugverdientijd-thuisaccu-berekenen/' ? '2026-12-29' /* taalronde 29-12 */ : apple27(pad) ? APPLE_DATUM : dubbel28(pad) ? DUBBEL28_DATUM : taal27(pad) ? TAAL27_DATUM /* taalronde 27-12 */ : taal26(pad) ? TAAL26_DATUM /* taalronde 26-12 */ : taal24(pad) ? TAAL24_DATUM /* taalronde 24-12 */ : taal23(pad) ? TAAL23_DATUM : taal22(pad) ? TAAL22_DATUM : zoek21(pad) ? ZOEK21_DATUM : taal21(pad) ? TAAL21_DATUM : taal20(pad) ? TAAL20_DATUM : taal19(pad) ? TAAL19_DATUM : xxl17(pad) ? XXL17_DATUM : amz11(pad) ? AMZ11_DATUM : taal14(pad) ? TAAL14_DATUM : hw11(pad) ? HW11_DATUM : anker10(pad) ? ANKER10_DATUM : zendure7(pad) || ((pad === '/' || pad === '/blog/') && zendureHub()) ? ZENDURE_DATUM : AUTEUR_TEST.has(pad) ? '2026-12-06' : tb(pad) ? TB_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : energie5(pad) ? ENERGIE5_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : (pad === '/' || pad === '/blog/') && salderen6InBuild() ? SALDEREN6_DATUM : NOOT_PADEN_TEST.has(pad) || pad === '/' ? '2026-12-03' : DR_PADEN_TEST.has(pad) || AMAZON_PADEN_TEST.has(pad) || G3_PADEN_TEST.has(pad) ? '2026-12-02' : PICTO_PADEN.has(pad) ? PICTO_DATUM : STIJLFIX_PADEN.has(pad) ? STIJLFIX_DATUM : TRAFFIC_PADEN.has(pad) ? TRAFFIC_DATUM : DAISYCON_PADEN.has(pad) ? DAISYCON_DATUM : NEXTENERGY_PADEN.has(pad) ? NEXTENERGY_DATUM : VIJF_KWH_PADEN.has(pad) && vijfKwhInBuild() ? VIJF_KWH_DATUM : STIJL_PADEN.has(pad) ? '2026-11-24' : vorige;

// Exacte tekstregels van de stijlronde; operatoren, getallen en alle andere bytes blijven onder de regressiecheck.
const STIJL_REGELS = new Map([
  [
    "    if (dyn) notes.push('Met een dynamisch contract kun je laden als stroom goedkoop is. Handel je met een EMS en krijg je een terugleververgoeding, dan staat de Belastingdienst toe dat je de btw op de accu terugvraagt; je doet dan wel btw-aangifte.');",
    "    if (dyn) notes.push('Met een dynamisch contract kun je laden als stroom goedkoop is. Handel je met een EMS en krijg je een terugleververgoeding, dan kun je volgens de Belastingdienst de btw op de accu terugvragen; je doet dan wel btw-aangifte.');"
  ],
  [
    "    lijnen: [['Sessy 5 kWh', 'Sessy adviseert deze voor zo’n 3.000 kWh verbruik per jaar'], ['Sessy 10 kWh', 'Sessy adviseert deze vanaf 5.000 kWh verbruik per jaar'], ['Sessy 15 kWh (Plus)', 'Met noodstroom ingebouwd; op order gebouwd']],",
    "    lijnen: [['Sessy 5 kWh', 'Volgens Sessy voor zo’n 3.000 kWh verbruik per jaar'], ['Sessy 10 kWh', 'Volgens Sessy vanaf 5.000 kWh verbruik per jaar'], ['Sessy 15 kWh (Plus)', 'Met noodstroom ingebouwd; op order gebouwd']],"
  ],
  [
    "    lijnen: [['Thuisbatterij 10 en 15 kWh', 'Zonneplan noemt deze geschikt voor een 1-fase-aansluiting'], ['Thuisbatterij 20 tot 35 kWh', 'Stapelbaar met modules'], ['Noodstroom', 'Optie voor € 250 extra']],",
    "    lijnen: [['Thuisbatterij 10 en 15 kWh', 'Volgens Zonneplan geschikt voor een 1-fase-aansluiting'], ['Thuisbatterij 20 tot 35 kWh', 'Stapelbaar met modules'], ['Noodstroom', 'Optie voor € 250 extra']],"
  ],
  [
    "    plus: ['Prijzen inclusief installatie op de site', 'Productgarantie 10 jaar of 6.000 cycli, minimaal 70% capaciteit', 'Zonneplan ondersteunt vaste, variabele en dynamische contracten'],",
    "    plus: ['Prijzen inclusief installatie op de site', 'Productgarantie 10 jaar of 6.000 cycli, minimaal 70% capaciteit', 'Werkt volgens Zonneplan met vaste, variabele en dynamische contracten'],"
  ],
  [
    "    plus: ['Modules van 5 en 6,9 kWh te combineren tot 20,7 kWh', 'Huawei noemt deze geschikt voor binnen en buiten, –20 °C tot +55 °C', 'FusionSolar-app'],",
    "    plus: ['Modules van 5 en 6,9 kWh te combineren tot 20,7 kWh', 'Volgens Huawei geschikt voor binnen en buiten, –20 °C tot +55 °C', 'FusionSolar-app'],"
  ],
  [
    "    extra: `<h2>Welke combinatie: capaciteit en vermogen</h2><p>Een LUNA2000-S1 bestaat uit één powermodule met 1 tot 3 batterijmodules van 5 of 6,9 kWh. Je mag ze mengen. Dit zijn de combinaties uit het specificatieblad van Huawei:</p><div class=\"table-wrap\"><table class=\"data stack\"><thead><tr><th scope=\"col\">Batterijmodules</th><th scope=\"col\">Bruikbare energie</th><th scope=\"col\">Max. laden en ontladen</th><th scope=\"col\">Gewicht met vloerstandaard</th></tr></thead><tbody><tr><th scope=\"row\">1 (5 of 7)</th><td data-l=\"Bruikbaar\">5 of 6,9 kWh</td><td data-l=\"Vermogen\">3,5 kW</td><td data-l=\"Gewicht\">80 kg</td></tr><tr><th scope=\"row\">2 (5+5, 5+7, 7+7)</th><td data-l=\"Bruikbaar\">10, 11,9 of 13,8 kWh</td><td data-l=\"Vermogen\">7 kW</td><td data-l=\"Gewicht\">148 kg</td></tr><tr><th scope=\"row\">3 (5+5+5 tot 7+7+7)</th><td data-l=\"Bruikbaar\">15, 16,9, 18,8 of 20,7 kWh</td><td data-l=\"Vermogen\">10,5 kW</td><td data-l=\"Gewicht\">216 kg</td></tr></tbody></table></div><p>Huawei meet de bruikbare energie bij 100% ontlaaddiepte aan het begin van de levensduur. Je kunt later een module bijplaatsen zonder die vooraf te laden of te kalibreren. Hoeveel kWh jij nodig hebt, reken je uit met de <a href=\"/capaciteit-thuisaccu-berekenen/\">capaciteitsberekening</a>.</p>",
    "    extra: `<h2>Welke combinatie: capaciteit en vermogen</h2><p>Een LUNA2000-S1 bestaat uit één powermodule met 1 tot 3 batterijmodules van 5 of 6,9 kWh. Je mag ze mengen. Dit zijn de combinaties volgens het specificatieblad van Huawei:</p><div class=\"table-wrap\"><table class=\"data stack\"><thead><tr><th scope=\"col\">Batterijmodules</th><th scope=\"col\">Bruikbare energie</th><th scope=\"col\">Max. laden en ontladen</th><th scope=\"col\">Gewicht met vloerstandaard</th></tr></thead><tbody><tr><th scope=\"row\">1 (5 of 7)</th><td data-l=\"Bruikbaar\">5 of 6,9 kWh</td><td data-l=\"Vermogen\">3,5 kW</td><td data-l=\"Gewicht\">80 kg</td></tr><tr><th scope=\"row\">2 (5+5, 5+7, 7+7)</th><td data-l=\"Bruikbaar\">10, 11,9 of 13,8 kWh</td><td data-l=\"Vermogen\">7 kW</td><td data-l=\"Gewicht\">148 kg</td></tr><tr><th scope=\"row\">3 (5+5+5 tot 7+7+7)</th><td data-l=\"Bruikbaar\">15, 16,9, 18,8 of 20,7 kWh</td><td data-l=\"Vermogen\">10,5 kW</td><td data-l=\"Gewicht\">216 kg</td></tr></tbody></table></div><p>Huawei meet de bruikbare energie bij 100% ontlaaddiepte aan het begin van de levensduur. Volgens Huawei kun je later een module bijplaatsen zonder die vooraf te laden of te kalibreren. Hoeveel kWh jij nodig hebt, reken je uit met de <a href=\"/capaciteit-thuisaccu-berekenen/\">capaciteitsberekening</a>.</p>"
  ],
  [
    "<h2>Instellingen in de app</h2><p>Huawei geeft in de FusionSolar-app keuze tussen drie standen: laden en ontladen op tijd (TOU), maximaal eigen verbruik en volledige teruglevering aan het net. Met een dynamisch contract is de tijdstand het interessantst; zie <a href=\"/thuisaccu-dynamisch-energiecontract/\">thuisaccu met een dynamisch contract</a>.</p>`,",
    "<h2>Instellingen in de app</h2><p>In de FusionSolar-app kies je volgens Huawei tussen drie standen: laden en ontladen op tijd (TOU), maximaal eigen verbruik en volledige teruglevering aan het net. Met een dynamisch contract is de tijdstand het interessantst; zie <a href=\"/thuisaccu-dynamisch-energiecontract/\">thuisaccu met een dynamisch contract</a>.</p>`,"
  ],
  [
    "    plus: ['LFP-cellen (lithium-ijzerfosfaat)', '10 jaar garantie', 'Modulair: 2 tot 5 modules, tot 38,4 kWh'],",
    "    plus: ['LFP-cellen (lithium-ijzerfosfaat)', '10 jaar garantie volgens het garantiedocument', 'Modulair: 2 tot 5 modules, tot 38,4 kWh'],"
  ]
]);
export const normaliseerStijl = (code) => code.split("\n").map((regel) => STIJL_REGELS.get(regel) || regel).join("\n");
