import { jaar27, JAAR27_DATUM } from './nuchter-datums-helper.mjs';
// AEO + CRO Golf 3 (2-12-2026): direct antwoord 40–60 woorden onder de H1, FAQ zichtbaar = FAQPage (3–5), datums 2026-12-02; voorbeeldzin dynamisch contract één keer.
import { taal31, TAAL31_DATUM, taal30, TAAL30_DATUM, dubbel28, DUBBEL28_DATUM } from './nuchter-datums-helper.mjs'; import { apple27, APPLE_DATUM } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { hubDatum, tb, TB_DATUM, zendureHub, ZENDURE_DATUM, anker10Hub, ANKER10_DATUM, hw11Hub, HW11_DATUM, taal14, TAAL14_DATUM, amz11, AMZ11_DATUM, taal20, TAAL20_DATUM, taal21, TAAL21_DATUM } from './nuchter-datums-helper.mjs'; import { zoek21, ZOEK21_DATUM, taal22, TAAL22_DATUM, taal23, TAAL23_DATUM, taal24, TAAL24_DATUM, taal27, TAAL27_DATUM, taal26, TAAL26_DATUM } from './nuchter-datums-helper.mjs';
import { OFFERTE_PADEN_TEST, OFFERTE_DATUM, AEO6_PADEN_TEST, AEO6_DATUM } from './nuchter-datums-helper.mjs';
const od = (pad, d) => (jaar27(pad) ? JAAR27_DATUM : jaar27(pad) ? JAAR27_DATUM : taal31(pad) ? TAAL31_DATUM : taal30(pad) ? TAAL30_DATUM : dubbel28(pad) ? DUBBEL28_DATUM : taal27(pad) ? TAAL27_DATUM /* taalronde 27-12 */ : taal26(pad) ? TAAL26_DATUM /* taalronde 26-12 */ : taal24(pad) ? TAAL24_DATUM /* taalronde 24-12 */ : taal23(pad) ? TAAL23_DATUM /* taalronde 23-12 */ : taal22(pad) ? TAAL22_DATUM /* taalronde 22-12 */ : zoek21(pad) ? ZOEK21_DATUM : taal21(pad) ? TAAL21_DATUM /* taalronde 21-12 */ : taal20(pad) ? TAAL20_DATUM /* taalronde 20-12 */ : amz11(pad) ? AMZ11_DATUM : taal14(pad) ? TAAL14_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : d); // 4-12: offerteformulier Slimster
const read = (p) => readFileSync(p, 'utf8');
const tekst = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const k = (s) => tekst(s).replace(/\s+/g, '');
const ld = (h) => [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap((m) => { const j = JSON.parse(m[1]); return j['@graph'] || [j]; });
test('Golf 3 TAM: direct antwoord, FAQ-schema, datums, tekstfix', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1' }, stdio: 'ignore' });
  const sm = read('dist/sitemap.xml');
  for (const p of ['/thuisaccu-kosten/', '/blog/thuisbatterij-10-kwh/']) {
    const h = read(`dist${p}index.html`);
    assert.ok(sm.includes(`<loc>https://thuisaccumatch.nl${p}</loc><lastmod>${od(p, '2026-12-03')}</lastmod>`), p); // HomeWizard-prijs 3-12
    const na = h.slice(h.indexOf('</h1>'));
    const eerste = tekst([...na.matchAll(/<p(?: class="lead")?>(.*?)<\/p>/gs)].map((m) => m[1]).find((x) => tekst(x).split(' ').length > 25));
    const n = eerste.split(' ').filter((w) => /\w/.test(w)).length;
    assert.ok(n >= 40 && n <= 60, `${p}: direct antwoord ${n} woorden`);
    const faq = ld(h).find((x) => x['@type'] === 'FAQPage');
    assert.ok(faq && faq.mainEntity.length >= 3 && faq.mainEntity.length <= 5, `${p}: FAQPage`);
    const zichtbaar = [...h.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/gs)].map((m) => [m[1], m[2]]);
    for (const q of faq.mainEntity) assert.ok(zichtbaar.some(([v, a]) => k(v) === k(q.name) && k(a) === k(q.acceptedAnswer.text)), `${p}: ${q.name}`);
  }
  for (const p of ['/thuisaccu-dynamisch-energiecontract/', '/blog/thuisbatterij-dynamisch-contract/']) {
    const h = read(`dist${p}index.html`);
    assert.doesNotMatch(h, /Een voorbeeld van een aanbieder van een dynamisch contract is/, p);
    assert.equal((h.match(/Deze leveranciers bieden een dynamisch stroomcontract/g) || []).length, 1, p); // 5-12: kaarten i.p.v. voorbeeldzin
  }
  for (const [p, d] of [['/', hubDatum('/', '2026-12-03')], ['/blog/', hubDatum('/blog/', '2026-11-25')], ['/gidsen/', '2026-12-03']]) assert.ok(sm.includes(`<loc>https://thuisaccumatch.nl${p}</loc><lastmod>${jaar27(p) ? JAAR27_DATUM : taal31(p) ? TAAL31_DATUM : apple27(p) ? APPLE_DATUM : zoek21(p) ? ZOEK21_DATUM : taal14(p) ? TAAL14_DATUM : (p === '/' || p === '/blog/') && hw11Hub() ? HW11_DATUM : (p === '/' || p === '/blog/') && anker10Hub() ? ANKER10_DATUM : (p === '/' || p === '/blog/') && zendureHub() ? ZENDURE_DATUM : tb(p) ? TB_DATUM : d}</lastmod>`), p);
});
