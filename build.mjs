import { nuchterDatum } from './src/nuchter-datums.mjs';
import { mkdirSync, writeFileSync, cpSync, rmSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { vulAuteur, tilAuteur } from './src/auteurs.mjs';
import { kleedAan } from './src/aankleding.mjs';
import { layout, SITE, BASE, PREVIEW, NAV_OPT, fmtDate } from './src/layout.mjs';
import { partnerNoten, NOOT_HTML } from './src/lib/partnerlinks.js';
import { DR_UPD, DR_PADEN, NOOT_UPD, NOOT_PADEN, HW_PADEN, kortNoot } from './src/l7-design-0212.mjs';
import { loadPosts, postPage, blogIndex, latestHtml, feed } from './src/blog.mjs';
import { LEADS, ROUTING, LEADS_PREVIEW } from './src/leads.config.mjs';
import { maakLogoCellen } from './src/lib/logo-cellen.mjs';
import { MERKEN } from './src/lib/merken.js';
import { thuisbatterij, TB_PADEN, TB_UPD } from './src/thuisbatterij-0612.mjs';
import { ZONDER_LOGO } from './src/lib/logo-rechten.js';
import { LOGO_BESTANDEN } from './src/lib/logos.js';
const OUT = 'dist';
rmSync(OUT, { recursive: true, force: true });
// Logo's in tabelcellen met precies de naam van een aanbieder (30-10); zelfde vak voor iedereen, alleen beeld.
// Niet voor merken in ZONDER_LOGO (merkrichtlijn vraagt toestemming; SC 30-10): daar blijft alleen de naam.
const logoCellen = maakLogoCellen(Object.entries(MERKEN).filter(([id]) => !ZONDER_LOGO.has(id)).filter(([id]) => LOGO_BESTANDEN.has(id)).map(([id, m]) => ({ namen: [...new Set([m.naam, m.naam.split(' ')[0]])], src: `${BASE}/logos/${id}.webp`, merk: m.naam })), { productrijen: true });
const write = (p, s) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, p.endsWith('.html') ? kleedAan(vulAuteur(p, logoCellen(s)), p.slice(OUT.length).replace(/\\/g, '/').replace(/index\.html$/, ''), BASE) : vulAuteur(p, s)); };
// Blog: content/blog/*.md (nieuwste eerst; posts met een datum in de toekomst worden overgeslagen). Geen posts = geen blog in menu en sitemap.
const posts = loadPosts();
NAV_OPT.blog = posts.length > 0;
const P = await import('./src/pages.mjs');
const { calcTvt2027, TVT_DATUM, TVT_TAAL, TVT_PADEN } = await import('./src/tvt2027.mjs');
const { onderzoek, ONDERZOEK_DATUM } = await import('./src/onderzoek.mjs');
const { offertePages } = await import('./src/offerte.mjs');
// L7-hubregel D: 'Nieuw op de blog' op home toont de 3 nieuwste posts, dus home-datum = nieuwste van SCORE_WEG en die posts.; ANKER_UPD: logobalk met 7 merken (6-11)
// PICTO_DATUM uit de home-lift (SC 30-11: pictogrammen nooit in homeUpd). Live stond / al op 30-11; lastmod mag niet terug, dus die datum blijft als vloer.
const HOME_LIVE_VLOER = '2026-11-30';
// Partnerknoppen op de home naar de productpagina (Dave 3-12-2026): bodywijziging, dus home-datum 3-12.
const DEEPLINK_UPD = '2026-12-03';
const TB_HOME = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TB_UPD ? [TB_UPD] : [];
const homeUpd = [...TB_HOME, DEEPLINK_UPD, DR_UPD, P.SCORE_WEG, P.ANKER_UPD, ONDERZOEK_DATUM, TVT_DATUM, HOME_LIVE_VLOER, ...posts.slice(0, 3).map((x) => x.date)].sort().at(-1);
const homeBody = P.home.body.replace('{{latest}}', latestHtml(posts)).replace(`bijgewerkt op <time datetime="${P.SCORE_WEG}">${fmtDate(P.SCORE_WEG)}</time>`, `bijgewerkt op <time datetime="${homeUpd}">${fmtDate(homeUpd)}</time>`);
const home = { ...P.home, body: homeBody, lastmod: homeUpd, schema: P.home.schema.map((x) => ('dateModified' in x ? { ...x, dateModified: homeUpd } : x)) };
// 4-12-2026: offerteformulier (Slimster, HomeBattery) actief: offerteblok op merken van vaste accu's en kosten, privacy/over-tekst, keuzehulp-data.
const OFFERTE_DATUM = '2026-12-06'; // 6-12: offerteblok korte route (was 4-12: formulier actief)
// 5-12-2026: energiecontract-kaarten (energiedirect, Essent, Frank Energie) op gids en blog dynamisch contract (L7).
export const ENERGIE5_UPD = '2026-12-06';
export const ENERGIE5_PADEN = new Set(['/thuisaccu-dynamisch-energiecontract/', '/blog/thuisbatterij-dynamisch-contract/']);
// Oudere testbuilds (BUILD_DATE vóór 5-12) houden hun eigen datums; live en L7 bouwen met vandaag.
// 7-12-2026: inlink naar het Zendure-blog op 5 kWh (L7, alleen in builds vanaf 7-12).
export const ZENDURE_UPD = '2026-12-07';
export const ZENDURE_PADEN = new Set(['/', '/blog/', '/blog/thuisbatterij-5-kwh/']); // home + bloghub tonen het nieuwe blog
// 10-12-2026: Anker-blog (nieuwste post: home + bloghub) en inlink/prijs op 5 kWh.
export const ANKER10_UPD = '2026-12-10';
export const ANKER10_PADEN = new Set(['/', '/blog/', '/blog/thuisbatterij-5-kwh/']);
// 11-12-2026: HomeWizard-blog (nieuwste post: home + bloghub) en inlink op 5 kWh.
export const HW11_UPD = '2026-12-11';
export const HW11_PADEN = new Set(['/', '/blog/', '/blog/thuisbatterij-5-kwh/']);
const HW11_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= HW11_UPD;
// 14-12-2026: taalronde (NEN 1010, "het seizoen") in de 5 en 10 kWh-blogs; bodywijziging, geen hubs.
export const TAAL14_UPD = '2026-12-14';
export const TAAL14_PADEN = new Set(['/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-10-kwh/', '/blog/', '/', '/blog/homewizard-plug-in-battery/' /* titel op bloghub en home; H1 "heb je er nodig" (Dave 14-12) */, '/vergelijken/' /* uitleg- en tellerregel onder merkenfilter weg (Dave 14-12) */]);
// Home draagt de datum ook in de lopende tekst ('bijgewerkt op <time>'): die tilt mee.
const taal14Body = (p) => (p.path === '/' && typeof p.body === 'string' ? { ...p, body: p.body.replace(/bijgewerkt op <time datetime="\d{4}-\d{2}-\d{2}">[^<]*<\/time>/, 'bijgewerkt op <time datetime="2026-12-14">14 december 2026</time>') } : p);
const TAAL14_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL14_UPD;
const ANKER10_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ANKER10_UPD;
// 17-12-2026 (XXL SEO/AEO-ronde): FAQ + FAQPage op de zes merkpagina's zonder eigen vragen; bodywijziging, hub /merken/ niet.
// Taalronde 19-12: 'reken je uit met' (thuisbatterij-5-kwh). Bodywijziging: TAAL19_UPD (L7).
export const TAAL19_UPD = '2026-12-19';
export const TAAL19_PADEN = new Set(['/blog/thuisbatterij-5-kwh/']);
const TAAL19_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL19_UPD;
// Taalronde 20-12: 4.000 kWh, 'reken je uit met', (10 kWh), komma na bijzin (Zendure), 'zegt dat je ... nodig hebt' (noodstroom). L7.
export const TAAL20_UPD = '2026-12-20';
export const TAAL20_PADEN = new Set(['/blog/thuisbatterij-10-kwh/', '/blog/zendure-solarflow-2400-ac-plus/', '/blog/thuisbatterij-met-noodstroom/']);
const TAAL20_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL20_UPD;
// Taalronde 21-12: komma na bijzin (Anker Solix), 'reken je uit met' (vergelijken, thuisaccu kosten). L7.
export const TAAL21_UPD = '2026-12-21';
export const TAAL21_PADEN = new Set(['/blog/anker-solix-solarbank-3-pro/', '/vergelijken/', '/thuisaccu-kosten/']);
const TAAL21_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL21_UPD;
// 21-12-2026 (zoekwoordonderzoek): 4 nieuwe blogs (20 kWh, Marstek, Sigenergy, Victron) op makkelijke zoekwoorden; home + bloghub tonen ze. Inlinks op 15 kWh en subsidie via frontmatter updated.
export const ZOEK21_UPD = '2026-12-21';
export const ZOEK21_PADEN = new Set(['/', '/blog/', '/blog/thuisbatterij-10-kwh/' /* zoekronde 21-12 middag: titel/kop op 'thuisbatterij 10 kwh prijs' (GSC) */]);
const ZOEK21_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ZOEK21_UPD;
const homeDatumBody = (p, d) => (p.path === '/' && typeof p.body === 'string' ? { ...p, body: p.body.replace(/bijgewerkt op <time datetime="\d{4}-\d{2}-\d{2}">[^<]*<\/time>/, `bijgewerkt op <time datetime="${d}">${fmtDate(d)}</time>`) } : p);
// Taalronde 22-12: 'Je zet hem zelf neer' (Marstek), 'Enphase-micro-omvormers' (Enphase). L7.
export const DUBBEL28_UPD = '2026-12-28';
export const DUBBEL28_PADEN = new Set(['/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-dynamisch-contract/', '/onderzoek/thuisbatterij-dynamisch-contract-2026/']); // verbetervraag 28-12: dubbele energiebelasting, besluit Rijksoverheid 7-12
const DUBBEL28_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= DUBBEL28_UPD;
export const TAAL27_UPD = '2026-12-27';
export const TAAL27_PADEN = new Set(['/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-dynamisch-contract/', '/vergelijken/', '/over/', '/merken/', '/merken/homewizard/', '/merken/byd/', '/merken/anker-solix/', '/merken/solaredge/', '/merken/huawei/', '/merken/sessy/', '/merken/zonneplan/']); // taalronde 27-12: 'de datasheet'
const TAAL27_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL27_UPD;
// Homepage in Apple-stijl (27-12): nieuwe opbouw, keuzehulp op de pagina, dag met een batterij. Datum ook in de lopende tekst.
export const APPLE_UPD = '2026-12-29'; // taalronde 29-12 (komma na bijzin); nieuwe opbouw 27-12
export const APPLE_PADEN = new Set(['/']);
const APPLE_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= APPLE_UPD;
export const TAAL26_UPD = '2026-12-26';
export const TAAL26_PADEN = new Set(['/thuisaccu-veiligheid/', '/merken/', '/merken/anker-solix/', '/merken/sessy/', '/merken/zonneplan/', '/thuisaccu-kosten/']); // taalronde 26-12: 'de datasheet'; zoekronde 26-12: 'sessy thuisaccu' en 'thuisaccu prijs', alle prijzen in de merkvraag (hub draagt nieuwste kinddatum)
const TAAL26_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL26_UPD;
export const TAAL24_UPD = '2026-12-24';
export const TAAL24_PADEN = new Set(['/salderingsregeling-stopt-2027/', '/blog/thuisbatterij-offerte-vergelijken/']); // taalronde 24-12
const TAAL24_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL24_UPD;
export const TAAL23_UPD = '2026-12-23';
export const TAAL23_PADEN = new Set(['/blog/anker-solix-solarbank-3-pro/']); // taalronde 23-12
const TAAL23_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL23_UPD;
export const TAAL22_UPD = '2026-12-22';
export const TAAL22_PADEN = new Set(['/blog/marstek-thuisbatterij/', '/blog/enphase-thuisbatterij/']);
const TAAL22_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL22_UPD;
export const XXL17_UPD = '2026-12-17';
export const XXL17_PADEN = new Set(['/merken/' /* hub draagt nieuwste kinddatum (L7) */, '/merken/anker-solix/', '/merken/homewizard/', '/merken/sessy/', '/merken/zonneplan/', '/merken/solaredge/', '/merken/byd/']);
const XXL17_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= XXL17_UPD;
// Nachtrun 11-12 (gemerged na 14-12): Amazon.nl-blok (bestaande, gecontroleerde ASIN's) op kosten- en soortgids. Blog bij-bestaande-zonnepanelen via frontmatter updated.
export const AMZ11_UPD = '2026-12-15';
export const AMZ11_PADEN = new Set(['/thuisaccu-kosten/', '/stekkerbatterij-of-vaste-thuisaccu/']);
const AMZ11_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= AMZ11_UPD;
const ZENDURE_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ZENDURE_UPD;
export const KNOP7_PADEN = new Set(['/thuisaccu-keuzehulp/']); // 7-12: keuzehulp-knop 'Ontvang offerte' (client-side keuzehulp.js)
const ENERGIE5_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= ENERGIE5_UPD;
// 6-12-2026 (SEO/AEO-ronde): offerteblok ook direct onder de lead op kosten, terugverdientijd en salderingsregeling (CTA bovenaan, regel Dave 4-12).
export const AEO6_UPD = '2026-12-06';
export const AEO6_PADEN = new Set(['/thuisaccu-kosten/', '/thuisaccu-terugverdientijd/', '/salderingsregeling-stopt-2027/']);
const AEO6_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= AEO6_UPD;
const OFFERTE_PADEN = new Set(['/thuisaccu-veiligheid/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-10-kwh/', '/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-met-noodstroom/', '/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-dynamisch-contract/', '/merken/', '/merken/byd/', '/merken/huawei/', '/merken/sessy/', '/merken/solaredge/', '/merken/zonneplan/', '/over/', '/thuisaccu-keuzehulp/', '/thuisaccu-kosten/']);
export const TAAL30_UPD = '2026-12-30';
export const TAAL30_PADEN = new Set(['/blog/thuisbatterij-en-warmtepomp/', '/salderingsregeling-stopt-2027/', '/einde-salderen-berekenen/']); // taalronde 30-12: 'nettovergoeding', komma's
const TAAL30_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL30_UPD;
export const TAAL31_UPD = '2026-12-31';
export const TAAL31_PADEN = new Set(['/blog/' /* kaarttitel subsidieblog 2027 */, '/blog/thuisbatterij-subsidie/', '/blog/thuisbatterij-laten-installeren/']); // taalronde 31-12: zinsbouw
const TAAL31_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL31_UPD;
export const TAAL0201_UPD = '2027-01-02';
const TAAL0201_PADEN = new Set(['/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/zonnestroom-zelf-gebruiken-2027/']); // taalronde 2-1
const TAAL0201_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= TAAL0201_UPD;
const JAAR27_UPD = '2027-01-01';
export const JAAR27_PADEN = new Set(['/', '/thuisaccu-keuzehulp/', '/thuisaccu-dynamisch-energiecontract/', '/merken/', '/blog/', '/blog/anker-solix-solarbank-3-pro/', '/blog/thuisbatterij-bij-bestaande-zonnepanelen/', '/blog/thuisbatterij-kopen-voor-of-na-2027/', '/blog/thuisbatterij-offerte-vergelijken/', '/blog/thuisbatterij-rendabel-2027/', '/blog/thuisbatterij-subsidie/', '/blog/thuisbatterij-terugleverkosten-2027/', '/blog/thuisbatterij-zonder-zonnepanelen/', '/blog/zendure-solarflow-2400-ac-plus/', '/blog/zonnestroom-zelf-gebruiken-2027/', '/btw-thuisaccu/', '/einde-salderen-berekenen/', '/gidsen/', '/merken/anker-solix/', '/over/', '/salderingsregeling-stopt-2027/', '/stekkerbatterij-of-vaste-thuisaccu/', '/terugleverkosten/', '/terugverdientijd-thuisaccu-berekenen/', '/thuisaccu-kosten/', '/thuisaccu-terugverdientijd/', '/thuisaccu-veiligheid/', '/vergelijken/']); // jaarwissel 1-1-2027: salderen is voorbij, 2027 in titels en kaarten, nieuwe prijzen Anker SOLIX
const JAAR27_IN_BUILD = (process.env.BUILD_DATE || process.env.PUSH_DATE || new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Amsterdam' })) >= JAAR27_UPD;
export const pages = [home, onderzoek, P.quiz, P.toolHub, calcTvt2027, P.calcCap, P.calcSal, P.merkHub, ...P.merkPages, P.vsHub, P.gidsHub, ...P.guides, ...(posts.length ? [blogIndex(posts), ...posts.map((x) => postPage(x, posts))] : []), ...offertePages, P.over, P.privacy, P.notfound].map((p) => (P.LOGO_PADEN.has(p.path) ? P.bijgewerkt(p, P.LOGO_UPD) : p)).map((p) => (P.EF_PADEN.has(p.path) ? P.bijgewerkt(p, P.EF_UPD) : p)).map((p) => (P.ANKER_PADEN.has(p.path) ? P.bijgewerkt(p, P.ANKER_UPD) : p)).map((p) => (P.DD_PADEN.has(p.path) ? P.bijgewerkt(p, P.DD_UPD) : p)).map((p) => (P.ONDERZOEK_PADEN.has(p.path) ? P.bijgewerkt(p, ONDERZOEK_DATUM) : p)).map((p) => (TVT_PADEN.has(p.path) ? P.bijgewerkt(p, p.path === '/terugverdientijd-thuisaccu-berekenen/' ? TVT_TAAL : TVT_DATUM) : p)).map((p) => (P.NEUTRAAL_PADEN.has(p.path) ? P.bijgewerkt(p, P.NEUTRAAL_DATUM) : p)).map((p) => (P.HW_PARTNER_PADEN.has(p.path) ? P.bijgewerkt(p, P.HW_PARTNER_DATUM) : p)).map((p) => (P.STIJLFIX_PADEN.has(p.path) ? P.bijgewerkt(p, P.STIJLFIX_DATUM) : p)).map((p) => (P.TRAFFIC_PADEN.has(p.path) ? P.bijgewerkt(p, P.TRAFFIC_DATUM) : p)).map((p) => (P.G3_PADEN.has(p.path) ? P.bijgewerkt(p, P.G3_DATUM) : p)).map((p) => (P.AMAZON_PADEN.has(p.path) ? P.bijgewerkt(p, P.AMAZON_DATUM) : p)).map((p) => (DR_PADEN.has(p.path) && p.path !== '/' ? P.bijgewerkt(p, DR_UPD) : p)).map((p) => (NOOT_PADEN.has(p.path) ? P.bijgewerkt(p, NOOT_UPD) : p)).map((p) => (HW_PADEN.has(p.path) ? P.bijgewerkt(p, NOOT_UPD) : p)).map(nuchterDatum).map((p) => (OFFERTE_PADEN.has(p.path) ? P.bijgewerkt(p, OFFERTE_DATUM) : p)).map((p) => (ENERGIE5_PADEN.has(p.path) && ENERGIE5_IN_BUILD ? P.bijgewerkt(p, ENERGIE5_UPD) : p)).map((p) => (AEO6_PADEN.has(p.path) && AEO6_IN_BUILD ? P.bijgewerkt(p, AEO6_UPD) : p)).map(thuisbatterij).map((p) => (TB_PADEN.has(p.path) && AEO6_IN_BUILD ? P.bijgewerkt(p, TB_UPD) : p)).map((p) => (ZENDURE_PADEN.has(p.path) && ZENDURE_IN_BUILD ? P.bijgewerkt(p, ZENDURE_UPD) : p)).map((p) => (ANKER10_PADEN.has(p.path) && ANKER10_IN_BUILD ? P.bijgewerkt(p, ANKER10_UPD) : p)).map((p) => (HW11_PADEN.has(p.path) && HW11_IN_BUILD ? P.bijgewerkt(p, HW11_UPD) : p)).map((p) => (KNOP7_PADEN.has(p.path) && ZENDURE_IN_BUILD ? P.bijgewerkt(p, ZENDURE_UPD) : p)).map((p) => (AMZ11_PADEN.has(p.path) && AMZ11_IN_BUILD ? P.bijgewerkt(p, AMZ11_UPD) : p)).map(tilAuteur).map((p) => (TAAL14_PADEN.has(p.path) && TAAL14_IN_BUILD ? taal14Body(P.bijgewerkt(p, TAAL14_UPD)) : p)).map((p) => (XXL17_PADEN.has(p.path) && XXL17_IN_BUILD ? P.bijgewerkt(p, XXL17_UPD) : p)).map((p) => (TAAL19_PADEN.has(p.path) && TAAL19_IN_BUILD ? P.bijgewerkt(p, TAAL19_UPD) : p)).map((p) => (TAAL20_PADEN.has(p.path) && TAAL20_IN_BUILD ? P.bijgewerkt(p, TAAL20_UPD) : p)).map((p) => (TAAL21_PADEN.has(p.path) && TAAL21_IN_BUILD ? P.bijgewerkt(p, TAAL21_UPD) : p)).map((p) => (ZOEK21_PADEN.has(p.path) && ZOEK21_IN_BUILD ? homeDatumBody(P.bijgewerkt(p, ZOEK21_UPD), ZOEK21_UPD) : p)).map((p) => (TAAL22_PADEN.has(p.path) && TAAL22_IN_BUILD ? P.bijgewerkt(p, TAAL22_UPD) : p)).map((p) => (TAAL23_PADEN.has(p.path) && TAAL23_IN_BUILD ? P.bijgewerkt(p, TAAL23_UPD) : p)).map((p) => (TAAL24_PADEN.has(p.path) && TAAL24_IN_BUILD ? P.bijgewerkt(p, TAAL24_UPD) : p)).map((p) => (TAAL26_PADEN.has(p.path) && TAAL26_IN_BUILD ? P.bijgewerkt(p, TAAL26_UPD) : p)).map((p) => (TAAL27_PADEN.has(p.path) && TAAL27_IN_BUILD ? P.bijgewerkt(p, TAAL27_UPD) : p)).map((p) => (DUBBEL28_PADEN.has(p.path) && DUBBEL28_IN_BUILD ? P.bijgewerkt(p, DUBBEL28_UPD) : p)).map((p) => (APPLE_PADEN.has(p.path) && APPLE_IN_BUILD ? homeDatumBody(P.bijgewerkt(p, APPLE_UPD), APPLE_UPD) : p)).map((p) => (TAAL30_PADEN.has(p.path) && TAAL30_IN_BUILD ? P.bijgewerkt(p, TAAL30_UPD) : p)).map((p) => (TAAL31_PADEN.has(p.path) && TAAL31_IN_BUILD ? P.bijgewerkt(p, TAAL31_UPD) : p)).map((p) => (JAAR27_PADEN.has(p.path) && JAAR27_IN_BUILD ? (p.path === '/' ? homeDatumBody(P.bijgewerkt(p, JAAR27_UPD), JAAR27_UPD) : P.bijgewerkt(p, JAAR27_UPD)) : p)).map((p) => (TAAL0201_PADEN.has(p.path) && TAAL0201_IN_BUILD ? P.bijgewerkt(p, TAAL0201_UPD) : p));
for (const p of pages) write(p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html'), kortNoot(p.path, partnerNoten(layout(p)), NOOT_HTML));
// Offertemodule uit (geen offertepagina's): offerte.js, offerte-bedankt.js en partnerlinks.js niet publiceren (SC 30-10, geen slapende scripts).
const OFFERTE_AAN = offertePages.length > 0;
cpSync('src/assets/js', join(OUT, 'js'), { recursive: true, filter: (p) => OFFERTE_AAN || !/[\\/]offerte(-bedankt)?\.js$/.test(p) });
cpSync('src/lib', join(OUT, 'js/lib'), { recursive: true, filter: (p) => !/logo-(rechten|cellen)\.m?js$/.test(p) && !/[\\/]partnerlinks\.js$/.test(p) }); // alleen build-time, niet publiceren
// Lichte minificatie van de scripts: commentaarregels, blokcommentaar en inspringing eruit (geen bundler nodig).
for (const f of readdirSync(join(OUT, 'js'), { recursive: true })) {
  if (!String(f).endsWith('.js')) continue;
  const p = join(OUT, 'js', String(f));
  writeFileSync(p, readFileSync(p, 'utf8').replace(/^\s*\/\*\*?[\s\S]*?\*\/\s*$/gm, '').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n') + '\n');
}
// Offertepartners voor de browser (leeg = geen offerteknoppen). Alleen velden die de browser nodig heeft.
const pub = Object.fromEntries(Object.entries(LEADS).map(([id, x]) => [id, { naam: x.naam, type: x.type, url: x.url, origin: x.origin, privacy: x.privacy, max: x.max, prefill: x.prefill, subidParam: x.subidParam, klaar: x.klaar, script: x.script, product: x.product }]));
write(join(OUT, 'js/lib/leads.config.js'), `// Gegenereerd door build.mjs${LEADS_PREVIEW ? ' (LEADS_PREVIEW)' : ''}. Niet bewerken.\nexport const LEADS = ${JSON.stringify(pub)};\nexport const ROUTING = ${JSON.stringify(ROUTING)};\n`);
cpSync('src/assets/og', join(OUT, 'og'), { recursive: true });
cpSync('src/assets/img', join(OUT, 'img'), { recursive: true, filter: (f) => !f.endsWith('.md') });
cpSync('src/assets/logos', join(OUT, 'logos'), { recursive: true, filter: (f) => !f.endsWith('.md') });
cpSync('src/assets/icons', OUT, { recursive: true });
cpSync('src/assets/fonts', join(OUT, 'fonts'), { recursive: true });
cpSync('src/root', OUT, { recursive: true });
// CNAME pas bij livegang (GO_LIVE=1, na akkoord Dave). Zonder CNAME blijft dit een test-site op github.io.
if (process.env.GO_LIVE === '1' && !PREVIEW) write(join(OUT, 'CNAME'), `${SITE.host}\n`);
write(join(OUT, '.nojekyll'), '');
if (posts.length) write(join(OUT, 'blog/feed.xml'), feed(posts));
write(join(OUT, 'robots.txt'), PREVIEW ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\n# AI-zoekmachines en antwoordmachines zijn welkom\nUser-agent: GPTBot\nUser-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nUser-agent: PerplexityBot\nUser-agent: Perplexity-User\nUser-agent: ClaudeBot\nUser-agent: Claude-SearchBot\nUser-agent: Google-Extended\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${SITE.domain}/sitemap.xml\n`);
write(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${SITE.domain}${p.path}</loc><lastmod>${p.lastmod || SITE.updated}</lastmod></url>`).join('\n')}\n</urlset>\n`);
// URL-lijst voor Search Console en IndexNow (na livegang).
write(join(OUT, 'urls.txt'), pages.filter((p) => !p.noindex).map((p) => SITE.domain + p.path).join('\n') + '\n');
console.log(`Built ${pages.length} pages (${posts.length} blogposts) → ${OUT}/${PREVIEW ? ` (preview, BASE=${BASE || '/'}, noindex)` : ''}`);
