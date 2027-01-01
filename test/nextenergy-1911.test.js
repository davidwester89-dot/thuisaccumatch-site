import { jaar27, JAAR27_DATUM } from './nuchter-datums-helper.mjs';
// NextEnergy redactionele partnerplaatsing (push 24-11). Alleen gids + blog dynamisch contract; geen merkenvergelijking, geen E-TAM-1.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { PARTNERLINKS, PARTNER_NOOT, redactiePartner } from '../src/lib/partnerlinks.js';
import { IDS } from '../src/lib/merken.js';
import { OFFERTE_PADEN_TEST, OFFERTE_DATUM, AEO6_PADEN_TEST, AEO6_DATUM } from './nuchter-datums-helper.mjs';
const od = (pad, d) => (jaar27(pad) && !PADEN.includes(pad) /* deze test bouwt met 3-12-2026 */ ? JAAR27_DATUM : AEO6_PADEN_TEST.has(pad) ? AEO6_DATUM : OFFERTE_PADEN_TEST.has(pad) ? OFFERTE_DATUM : d); // 4-12: offerteformulier Slimster

const PADEN = ['/thuisaccu-dynamisch-energiecontract/', '/blog/thuisbatterij-dynamisch-contract/'];
const VERBODEN = ['/thuisaccu-terugverdientijd/', '/onderzoek/thuisbatterij-dynamisch-contract-2026/'];

test('NextEnergy: campagne gestopt (3-12), geen link en sinds 5-12 ook geen naam meer op gids en blog', () => {
  assert.equal(PARTNERLINKS.nextenergy, undefined);
  assert.throws(() => redactiePartner('nextenergy', 'gids_dyn', 'NextEnergy'), /Geen goedgekeurde partnerlink/);
  assert.throws(() => redactiePartner('anker', 'x', 'Anker'), /knop/);
  assert.ok(!IDS.includes('nextenergy'));
  execSync('node build.mjs', { env: { ...process.env, BUILD_DATE: '2026-12-03', PUSH_DATE: '2026-12-03', BASE: '', PREVIEW: '', GO_LIVE: '1', LEADS_PREVIEW: '' }, stdio: 'ignore' });

  const sm = readFileSync('dist/sitemap.xml', 'utf8');
  for (const pad of PADEN) {
    const h = readFileSync('dist' + pad + 'index.html', 'utf8');
    assert.doesNotMatch(h, /partners\.nextenergy|data-vendor="nextenergy"/, pad);
    assert.doesNotMatch(h, /NextEnergy/, pad); // 5-12: naam weg, Essent erbij in de kaarten
    assert.ok(h.includes(PARTNER_NOOT), pad + ': partnerzin (energiedirect, Frank Energie)');
    assert.match(h, new RegExp(`bijgewerkt[^<]*<time datetime="${od(pad, '2026-12-03')}">`, 'i'));
    assert.match(h, new RegExp(`"dateModified": ?"${od(pad, '2026-12-03')}"`));
    assert.ok(sm.includes(`<loc>https://thuisaccumatch.nl${pad}</loc><lastmod>${od(pad, '2026-12-03')}</lastmod>`), pad);
  }

  for (const pad of VERBODEN) {
    const h = readFileSync('dist' + pad + 'index.html', 'utf8');
    assert.doesNotMatch(h, /nextenergy|partners\.nextenergy/i, pad);
  }
  const merken = readFileSync('dist/merken/index.html', 'utf8');
  const vs = readFileSync('dist/vergelijken/index.html', 'utf8');
  assert.doesNotMatch(merken, /partners\.nextenergy|data-vendor="nextenergy"/);
  assert.doesNotMatch(vs, /partners\.nextenergy|data-vendor="nextenergy"/);
  assert.deepEqual([...merken.matchAll(/<li class="pcard" data-id="([^"]+)"/g)].map((m) => m[1]),
    ['anker', 'homewizard', 'sessy', 'zonneplan', 'solaredge', 'byd', 'huawei']); // partners eerst (Dave 2-12)

  const privacy = readFileSync('dist/privacy/index.html', 'utf8');
  assert.match(privacy, /affiliatenetwerk \(Impact, Daisycon\)/);
  assert.match(privacy, /bijgewerkt[^<]*<time datetime="2026-12-25">/i);
  assert.ok(sm.includes(`<loc>https://thuisaccumatch.nl/privacy/</loc><lastmod>2026-12-25</lastmod>`));
});
