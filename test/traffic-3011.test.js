import { taal0201, TAAL0201_DATUM, jaar27, JAAR27_DATUM } from './nuchter-datums-helper.mjs';
// Checkrapport 30-11: onderzoek (291 dagen) en rekentools aanhalen vanaf kosten, 5 kWh, 10 kWh en vergelijken.
// Geen nieuwe cijfers. Keuzehulp blijft op 24-11 (geen bodywijziging; hercrawl via IndexNow, niet via een datumlift).
import { taal31, TAAL31_DATUM, taal30, TAAL30_DATUM, dubbel28, DUBBEL28_DATUM } from './nuchter-datums-helper.mjs'; import { apple27, APPLE_DATUM } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { hubDatum, tb, TB_DATUM, zendure7, zendureHub, ZENDURE_DATUM, anker10, anker10Hub, ANKER10_DATUM, hw11, hw11Hub, HW11_DATUM, taal14, TAAL14_DATUM, amz11, AMZ11_DATUM, taal19, TAAL19_DATUM, taal20, TAAL20_DATUM, taal21, TAAL21_DATUM } from './nuchter-datums-helper.mjs'; import { zoek21, ZOEK21_DATUM, taal22, TAAL22_DATUM, taal23, TAAL23_DATUM, taal24, TAAL24_DATUM, taal27, TAAL27_DATUM, taal26, TAAL26_DATUM } from './nuchter-datums-helper.mjs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { wordCount } from '../src/markdown.mjs';
import { OFFERTE_PADEN_TEST, OFFERTE_DATUM, AEO6_PADEN_TEST, AEO6_DATUM } from './nuchter-datums-helper.mjs';
const od = (pad, d) => (jaar27(pad) ? JAAR27_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : d); // 4-12: offerteformulier Slimster

const ONDERZOEK = '/onderzoek/thuisbatterij-dynamisch-contract-2026/';
const TOOLS = ['/capaciteit-thuisaccu-berekenen/', '/terugverdientijd-thuisaccu-berekenen/', '/einde-salderen-berekenen/'];
const PADEN = ['/thuisaccu-kosten/', '/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-10-kwh/', '/vergelijken/'];
const DATUM = '2026-11-30';
const G3 = new Set(['/thuisaccu-kosten/', '/blog/thuisbatterij-10-kwh/', '/blog/thuisbatterij-5-kwh/']); // + 5 kWh-blog: Amazon-links 2-12 // Golf 3 (2-12): eigen bodywijziging, datum 2026-12-02
const NOOT = new Set(['/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-dynamisch-contract/', '/merken/anker-solix/', '/merken/homewizard/', '/thuisaccu-dynamisch-energiecontract/', '/merken/']); // partnerzin kort, live 3-12
const HW = new Set(['/thuisaccu-kosten/', '/blog/thuisbatterij-10-kwh/', '/vergelijken/', '/thuisaccu-keuzehulp/', '/gidsen/']); // HomeWizard € 1.095 (webshop), 3-12
const datumVan = (pad) => taal0201(pad) ? TAAL0201_DATUM /* taalronde 2-1 */ : jaar27(pad) ? JAAR27_DATUM : taal31(pad) ? TAAL31_DATUM : taal30(pad) ? TAAL30_DATUM : dubbel28(pad) ? DUBBEL28_DATUM : taal27(pad) ? TAAL27_DATUM /* taalronde 27-12 */ : taal26(pad) ? TAAL26_DATUM /* taalronde 26-12 */ : taal24(pad) ? TAAL24_DATUM /* taalronde 24-12 */ : taal23(pad) ? TAAL23_DATUM /* taalronde 23-12 */ : taal22(pad) ? TAAL22_DATUM /* taalronde 22-12 */ : zoek21(pad) ? ZOEK21_DATUM : taal21(pad) ? TAAL21_DATUM /* taalronde 21-12 */ : taal20(pad) ? TAAL20_DATUM /* taalronde 20-12 */ : taal19(pad) ? TAAL19_DATUM /* taalronde 19-12 */ : amz11(pad) ? AMZ11_DATUM : taal14(pad) ? TAAL14_DATUM : hw11(pad) ? HW11_DATUM : anker10(pad) ? ANKER10_DATUM : zendure7(pad) ? ZENDURE_DATUM : tb(pad) ? TB_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : NOOT.has(pad) || HW.has(pad) ? '2026-12-03' : (G3.has(pad) || pad === '/vergelijken/' ? '2026-12-02' : DATUM); // /vergelijken/: partners eerst 2-12

test('traffic 30-11: onderzoek en rekentools in de lopende tekst, datums op de pushdag', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1', LEADS_PREVIEW: '' }, stdio: 'ignore' });
  const sm = readSitemap('dist');
  for (const pad of PADEN) {
    const h = readFileSync('dist' + pad + 'index.html', 'utf8');
    const main = h.split('<main')[1].split('</main>')[0];
    assert.ok(main.includes(`href="${ONDERZOEK}"`), pad + ': onderzoek');
    assert.match(main, /berekening over 291 dagen uurprijzen/, pad);
    for (const tool of TOOLS) assert.ok(main.includes(`href="${tool}"`), pad + ': ' + tool);
    for (const a of main.matchAll(/<a\s[^>]*>/g)) {
      const href = (a[0].match(/href="([^"]+)"/) || [])[1] || '';
      if (href === ONDERZOEK || TOOLS.includes(href)) assert.doesNotMatch(a[0], /\bsponsored\b/, pad + ': ' + href);
    }
    const d = dateFields(h);
    assert.equal(d.visible, datumVan(pad), pad + ': zichtbaar');
    assert.equal(sm.get(pad), datumVan(pad), pad + ': lastmod');
    for (const v of d.ld) assert.equal(v, datumVan(pad), pad + ': dateModified');
    for (const v of d.og) assert.equal(v, datumVan(pad), pad + ': modified_time');
  }
  const vs = readFileSync('dist/vergelijken/index.html', 'utf8');
  assert.match(vs, /"@type":"WebPage"/);
  assert.doesNotMatch(vs, /"@type":"Article"|"@type":"FAQPage"/);
  assert.match(vs, /data-cta="match"/);
  assert.match(vs, /(Thuisaccu’s|Thuisbatterijen) vergelijken: 7 merken op checklist en prijs/);
  const keuze = dateFields(readFileSync('dist/thuisaccu-keuzehulp/index.html', 'utf8'));
  assert.equal(sm.get('/thuisaccu-keuzehulp/'), datumVan('/thuisaccu-keuzehulp/')); // HomeWizard-prijs 3-12
  assert.equal(keuze.ld.join(','), datumVan('/thuisaccu-keuzehulp/'));
  assert.equal(sm.get('/blog/thuisbatterij-5-kwh/'), taal19('/blog/thuisbatterij-5-kwh/') ? TAAL19_DATUM : taal14('/blog/thuisbatterij-5-kwh/') ? TAAL14_DATUM : hw11('/blog/thuisbatterij-5-kwh/') ? HW11_DATUM : anker10('/blog/thuisbatterij-5-kwh/') ? ANKER10_DATUM : zendure7('/blog/thuisbatterij-5-kwh/') ? ZENDURE_DATUM : '2026-12-06'); // Zendure-inlink 7-12; // offerteblok korte route 6-12; Amazon.nl-blok 2-12; partnerzin kort 3-12; offerteblok 4-12
  assert.equal(sm.get('/'), jaar27('/') ? JAAR27_DATUM : apple27('/') ? APPLE_DATUM : zoek21('/') ? ZOEK21_DATUM : taal14('/') ? TAAL14_DATUM : hw11Hub() ? HW11_DATUM : anker10Hub() ? ANKER10_DATUM : zendureHub() ? ZENDURE_DATUM : tb('/') ? TB_DATUM : hubDatum('/', '2026-12-03'), 'home: partnerknoppen naar productpagina 3-12 (eerder conversie-design 2-12)');
  assert.equal(sm.get('/blog/'), jaar27('/blog/') ? JAAR27_DATUM : taal31('/blog/') ? TAAL31_DATUM : zoek21('/blog/') ? ZOEK21_DATUM : taal14('/blog/') ? TAAL14_DATUM : hw11Hub() ? HW11_DATUM : anker10Hub() ? ANKER10_DATUM : zendureHub() ? ZENDURE_DATUM : tb('/blog/') ? TB_DATUM : hubDatum('/blog/', '2026-11-25'), 'bloghub niet meegelift');
  assert.equal(sm.get('/gidsen/'), jaar27('/gidsen/') ? JAAR27_DATUM : tb('/gidsen/') ? TB_DATUM : '2026-12-03', 'gidsen: HomeWizard-prijs 3-12');
});

test('traffic 30-11: leestijd van 5 en 10 kWh blijft 5 minuten', () => {
  for (const [file, max] of [['content/blog/2026-11-23-thuisbatterij-5-kwh.md', 1099], ['content/blog/2026-11-03-thuisbatterij-10-kwh.md', 1099]]) {
    const body = readFileSync(file, 'utf8').split('---').slice(2).join('---');
    const n = wordCount(body);
    assert.equal(Math.max(1, Math.round(n / 200)), 5, file + ': ' + n);
    assert.ok(n <= max, file + ': ' + n);
  }
});
