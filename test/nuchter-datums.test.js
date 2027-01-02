import { taal0201, TAAL0201_DATUM, jaar27, JAAR27_DATUM } from './nuchter-datums-helper.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dateFields, readSitemap } from '../scripts/l7check.mjs';
import { taal31, TAAL31_DATUM, taal30, TAAL30_DATUM, dubbel28, DUBBEL28_DATUM } from './nuchter-datums-helper.mjs'; import { taal14, TAAL14_DATUM, STIJL_PADEN, NEXTENERGY_PADEN, NEXTENERGY_DATUM, DAISYCON_PADEN, DAISYCON_DATUM, TRAFFIC_PADEN, TRAFFIC_DATUM, G3_PADEN_TEST, AMAZON_PADEN_TEST, NOOT_PADEN_TEST, tb, TB_DATUM, AUTEUR_TEST, zendure7, ZENDURE_DATUM, amz11, AMZ11_DATUM } from './nuchter-datums-helper.mjs'; import { zoek21, ZOEK21_DATUM, taal22, TAAL22_DATUM, taal23, TAAL23_DATUM, taal24, TAAL24_DATUM, taal27, TAAL27_DATUM, taal26, TAAL26_DATUM } from './nuchter-datums-helper.mjs';
test('stijlrelease 24-11: exacte bijgewerkt-/lastmod-/dateModified-datums, uitsluitend op de vastgelegde pagina’s', () => {
  const out = 'dist';
  const sitemap = readSitemap(out);
  for (const pad of STIJL_PADEN) {
    const verwacht = taal0201(pad) ? TAAL0201_DATUM /* taalronde 2-1 */ : jaar27(pad) ? JAAR27_DATUM : taal31(pad) ? TAAL31_DATUM : taal30(pad) ? TAAL30_DATUM : dubbel28(pad) ? DUBBEL28_DATUM : taal27(pad) ? TAAL27_DATUM /* taalronde 27-12 */ : taal26(pad) ? TAAL26_DATUM /* taalronde 26-12 */ : taal24(pad) ? TAAL24_DATUM /* taalronde 24-12 */ : taal23(pad) ? TAAL23_DATUM /* taalronde 23-12 */ : taal22(pad) ? TAAL22_DATUM /* taalronde 22-12 */ : zoek21(pad) ? ZOEK21_DATUM : taal21(pad) ? TAAL21_DATUM /* taalronde 21-12 */ : taal20(pad) ? TAAL20_DATUM /* taalronde 20-12 */ : taal19(pad) ? TAAL19_DATUM /* taalronde 19-12 */ : xxl17(pad) ? XXL17_DATUM /* XXL AEO-ronde 17-12: merk-FAQ + hub */ : amz11(pad) ? AMZ11_DATUM /* Amazon-blok nachtrun 11-12, live 14-12 */ : taal14(pad) ? TAAL14_DATUM /* taalronde 14-12 */ : zendure7(pad) ? ZENDURE_DATUM /* keuzehulp-knop 7-12 */ : AUTEUR_TEST.has(pad) ? '2026-12-06' /* auteursnamen 6-12 */ : tb(pad) ? TB_DATUM : energie5(pad) ? ENERGIE5_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : NOOT_PADEN_TEST.has(pad) ? '2026-12-03' : AMAZON_PADEN_TEST.has(pad) || G3_PADEN_TEST.has(pad) ? '2026-12-02' : TRAFFIC_PADEN.has(pad) ? TRAFFIC_DATUM : DAISYCON_PADEN.has(pad) ? DAISYCON_DATUM : NEXTENERGY_PADEN.has(pad) ? NEXTENERGY_DATUM : '2026-11-24';
    const file = pad.endsWith('.html') ? out + pad : out + pad + 'index.html';
    const fields = dateFields(readFileSync(file, 'utf8'));
    assert.equal(fields.visible, verwacht, pad + ': zichtbaar');
    assert.equal(sitemap.get(pad), verwacht, pad + ': sitemap');
    for (const date of [...fields.ld, ...fields.og]) assert.equal(date, verwacht, pad + ': dateModified');
  }
});

import { nuchterDatum } from '../src/nuchter-datums.mjs';
import { xxl17, XXL17_DATUM, taal19, TAAL19_DATUM, taal20, TAAL20_DATUM, taal21, TAAL21_DATUM } from './nuchter-datums-helper.mjs';
import { OFFERTE_PADEN_TEST, OFFERTE_DATUM, energie5, ENERGIE5_DATUM, AEO6_PADEN_TEST, AEO6_DATUM } from './nuchter-datums-helper.mjs';
const od = (pad, d) => (jaar27(pad) ? JAAR27_DATUM : zendure7(pad) ? ZENDURE_DATUM : tb(pad) ? TB_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : d); // 4-12: offerteformulier Slimster
test('stijl-datumvloer regresseert een latere inhoudelijke paginadatum niet', () => {
  const pad = [...STIJL_PADEN][0];
  const p = nuchterDatum({ path: pad, updated: '2027-01-02', lastmod: '2027-01-02', body: '<p>Updated <time datetime="2027-01-02">2 January 2027</time></p>', schema: [{ dateModified: '2027-01-02' }] });
  assert.equal(p.updated, '2027-01-02');
  assert.equal(p.lastmod, '2027-01-02');
  assert.equal(p.schema[0].dateModified, '2027-01-02');
  assert.match(p.body, /datetime="2027-01-02"/);
});

test('keuzehulp tilt mee naar 2026-11-24 (adviesnoot), daarna 2026-12-03 (HomeWizard-prijs)', () => {
  const pad = '/thuisaccu-keuzehulp/';
  assert.equal(STIJL_PADEN.has(pad), true);
  const sitemap = readSitemap('dist');
  const fields = dateFields(readFileSync('dist' + pad + 'index.html', 'utf8'));
  assert.equal(fields.visible, od(pad, '2026-12-03'), pad + ': zichtbaar');
  assert.equal(sitemap.get(pad), od(pad, '2026-12-03'), pad + ': sitemap');
  for (const date of [...fields.ld, ...fields.og]) assert.equal(date, od(pad, '2026-12-03'), pad + ': dateModified');
});
