import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildLive } from './helpers.js';
import { AMAZON, AMAZON_NOOT, amazonBlok } from '../src/lib/partnerlinks.js';

// Amazon.nl (2-12-2026): productlinks met store-ID matchcheck-21, sponsored nofollow, verplichte Amazon-zin, geen prijzen/afbeeldingen.
const VERWACHT = { '/merken/anker-solix/': ['B0F66YQJGW'], '/merken/homewizard/': ['B0D1CSMQ67'], '/blog/thuisbatterij-5-kwh/': ['B0F66YQJGW', 'B0D1CSMQ67'], '/blog/thuisbatterij-10-kwh/': ['B0D1CSMQ67'] };
test('amazon: blokken alleen op de gekozen pagina’s, met tag, rel en Amazon-zin', () => {
  assert.throws(() => amazonBlok(['B000000000'], 'x'), /ASIN/);
  buildLive();
  for (const [pad, asins] of Object.entries(VERWACHT)) {
    const h = readFileSync('dist' + pad + 'index.html', 'utf8');
    const blokken = h.match(/<div class="amz">[\s\S]*?<\/div>/g) || [];
    assert.equal(blokken.length, 1, pad);
    for (const a of asins) assert.match(blokken[0], new RegExp(`href="https://www\\.amazon\\.nl/dp/${a}\\?tag=matchcheck-21" rel="sponsored nofollow noopener"`), pad + a);
    assert.ok(blokken[0].includes(AMAZON_NOOT), pad);
    assert.doesNotMatch(blokken[0], /€|<img/, pad);
  }
  assert.ok(Object.keys(AMAZON).length === 2);
});
