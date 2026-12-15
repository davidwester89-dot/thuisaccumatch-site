import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { AMAZON_NOOT } from '../src/lib/partnerlinks.js';

// Nachtrun 11-12-2026: Amazon.nl-blok (alleen al gecontroleerde ASIN's, geen prijzen/afbeeldingen) op 3 pagina's met koopintentie.
test('amazon 11-12: blok op kosten-, soortgids en blog bij bestaande zonnepanelen', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1' }, stdio: 'ignore' });
  for (const [p, pos] of [['/thuisaccu-kosten/', 'gids_kosten_amazon'], ['/stekkerbatterij-of-vaste-thuisaccu/', 'gids_soort_amazon'], ['/blog/thuisbatterij-bij-bestaande-zonnepanelen/', 'blog_amazon']]) {
    const h = readFileSync(`dist${p}index.html`, 'utf8');
    const blokken = h.match(/<div class="amz">[\s\S]*?<\/div>/g) || [];
    assert.equal(blokken.length, 1, p);
    const blok = blokken[0];
    for (const asin of ['B0F66YQJGW', 'B0D1CSMQ67']) assert.ok(blok.includes(`href="https://www.amazon.nl/dp/${asin}?tag=matchcheck-21" rel="sponsored nofollow noopener"`), p + asin);
    assert.ok(blok.includes(`data-pos="${pos}"`), p);
    assert.ok(blok.includes(AMAZON_NOOT), p);
    assert.doesNotMatch(blok, /€|<img/);
  }
});
