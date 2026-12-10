import { NOOT_KORT } from '../src/l7-design-0212.mjs';
import { revisieDatum } from './nuchter-datums-helper.mjs'; // Latere stijlrevisie, exacte datumtests blijven gelden.
// Anker SOLIX als 7e merk (6-11-2026): merkpagina op feiten van ankersolix.com/nl; partnerlink via PARTNERLINKS; L7 op ANKER_UPD.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';
import { ANKER_UPD, ANKER_PADEN, DD_PADEN, ONDERZOEK_PADEN, NEUTRAAL_PADEN } from '../src/pages.mjs'; // /merken/anker-solix/ en /merken/: op 12-11 opnieuw bijgewerkt, test/anker-solix-1211.test.js
import { MERKEN, FEATURES } from '../src/lib/merken.js';
import { PARTNERLINKS, PARTNER_NOOT } from '../src/lib/partnerlinks.js';

const read = (p) => readFileSync(p, 'utf8');
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : [p]; });
const ANKER_LINK = 'https://ankersolixnl.sjv.io/AgOYVR?u=https%3A%2F%2Fwww.ankersolix.com%2Fnl%2Fproducts%2Fa17c5';

test('Anker SOLIX: merkpagina, bronnen ankersolix.com, partnerlink sjv.io', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '' }, stdio: 'ignore' });
  assert.equal(MERKEN.anker.slug, 'anker-solix');
  assert.equal(PARTNERLINKS.anker, ANKER_LINK);
  const h = read('dist/merken/anker-solix/index.html');
  assert.match(h, /<h1>Anker SOLIX[- ]thuis(accu|batterij)/);
  for (const [, u] of MERKEN.anker.bronnen) assert.match(u, /^https:\/\/www\.ankersolix\.com\/nl\//);
  for (const f of Object.values(FEATURES.anker)) if (f.s) assert.match(f.s, /^https:\/\/www\.ankersolix\.com\/nl\//);
  // CTA op merkpagina: partnerlink + rel + partnernoot
  assert.match(h, /href="https:\/\/ankersolixnl\.sjv\.io\/AgOYVR\?u=https%3A%2F%2Fwww\.ankersolix\.com%2Fnl%2Fproducts%2Fa17c5"[^>]*rel="sponsored nofollow noopener"/);
  assert.ok(h.includes(PARTNER_NOOT), 'partnernoot na partnerblokken');
  // Hub /merken/ heeft ook Anker-pcard met dezelfde partnerlink
  const hub = read('dist/merken/index.html');
  assert.match(hub, /href="https:\/\/ankersolixnl\.sjv\.io\/AgOYVR\?u=https%3A%2F%2Fwww\.ankersolix\.com%2Fnl%2Fproducts%2Fa17c5"[^>]*rel="sponsored nofollow noopener"/);
  assert.ok(hub.includes(PARTNER_NOOT) || hub.includes(NOOT_KORT)); // /merken/: korte zin sinds partners eerst (2-12)
  // AgOYVR / sjv.io alleen op Anker-CTA-pagina's; impact.com alleen privacy (Impact-beleid)
  for (const f of files('dist').filter((x) => /\.(html|js|xml|json|txt)$/.test(x))) {
    const t = read(f);
    if (/AgOYVR|sjv\.io/i.test(t)) {
      // Wk47: de 5 kWh-post heeft de bestaande Anker-knop ({{knop:anker}}) in de modellensectie (briefing: alleen bestaande Anker SOLIX-link).
      assert.ok(f.includes('merken/anker-solix') || f.endsWith('merken/index.html') || f === 'dist/index.html' || f.endsWith('blog/thuisbatterij-5-kwh/index.html') || f.endsWith('blog/anker-solix-solarbank-3-pro/index.html') /* Anker-blog 10-12 */, `sjv.io/AgOYVR alleen Anker-CTA: ${f}`);
    }
    if (/impact\.com/i.test(t)) assert.ok(f.includes('/privacy/'), `impact.com alleen privacy: ${f}`);
  }
  assert.doesNotMatch(h, /\$|USD|dollar/);
});

test('L7 6-11: pagina\'s die de merken opsommen hebben ANKER_UPD', () => {
  const sm = read('dist/sitemap.xml');
  for (const p of [...ANKER_PADEN].filter((x) => !DD_PADEN.has(x) && !ONDERZOEK_PADEN.has(x) && !NEUTRAAL_PADEN.has(x))) {
    assert.ok(sm.includes(`<loc>https://thuisaccumatch.nl${p}</loc><lastmod>${revisieDatum(p, ANKER_UPD)}</lastmod>`), p);
    assert.doesNotMatch(read(`dist${p}index.html`), new RegExp(`"dateModified": ?"(?!${revisieDatum(p, ANKER_UPD)})`), p);
  }
});
