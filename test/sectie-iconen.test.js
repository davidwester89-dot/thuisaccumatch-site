// Pictogram in elke tweekolomssectie (.split-txt), onderwerp via de kop, rust bij reduced motion.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { icoonNaam, metSplitIcoon, pictogram } from '../src/sectie-iconen.mjs';
import { home } from '../src/pages.mjs';

const css = readFileSync(new URL('../src/assets/css/style.css', import.meta.url), 'utf8');

test('trefwoordtabel koppelt een kop aan een onderwerp, met een algemene fallback', () => {
  assert.equal(icoonNaam('Wat verandert er in 2027?'), 'saldering');
  assert.equal(icoonNaam('Rekentools'), 'reken');
  assert.equal(icoonNaam('Wat kost een thuisaccu?'), 'kosten');
  assert.equal(icoonNaam('Geen subsidie'), 'subsidie');
  assert.equal(icoonNaam('Energiebespaarlening'), 'lening');
  assert.equal(icoonNaam('Zonnepanelen na 2027'), 'saldering');
  assert.equal(icoonNaam('Zonnepanelen kopen'), 'zon');
  assert.equal(icoonNaam('Hybride warmtepomp'), 'warmtepomp');
  assert.equal(icoonNaam('Thuisaccu plaatsen'), 'accu');
  assert.equal(icoonNaam('Spouwmuurisolatie'), 'isolatie');
  assert.equal(icoonNaam('Stappenplan voor je huis'), 'stappen');
  assert.equal(icoonNaam('Btw terugvragen'), 'btw');
  assert.equal(icoonNaam('Veilig aansluiten'), 'veilig');
  assert.equal(icoonNaam('Iets totaal anders'), 'algemeen');
  assert.match(pictogram('bestaat-niet'), /data-pico="algemeen"/);
});

test('elke split-txt-sectie krijgt een decoratief pictogram, ook zonder herkenbare kop', () => {
  const html = metSplitIcoon(`<div class="wrap split-txt"><h2>Wat kost het?</h2><p>Tekst</p></div><section class="split-txt"><h2>Onbekende qqq-kop</h2><p>Meer</p></section>`);
  const blokken = html.split('split-txt').slice(1);
  assert.equal(blokken.length, 2);
  for (const b of blokken) {
    assert.match(b, /class="split-ico"/);
    assert.match(b, /<svg[^>]*aria-hidden="true"/);
    assert.match(b, /<svg[^>]*focusable="false"/);
    assert.match(b, /data-pico="(kosten|algemeen)"/);
  }
  assert.match(html, /data-pico="kosten"/);
  assert.match(html, /data-pico="algemeen"/);
  const nogmaals = metSplitIcoon(html);
  assert.equal(nogmaals, html);
});

test('homepage: elke tweekolomssectie heeft een passend icoon', () => {
  const html = metSplitIcoon(home.body);
  const blokken = [...html.matchAll(/class="[^"]*\bsplit-txt\b[^"]*"[\s\S]*?data-pico="([^"]+)"/g)];
  assert.ok(blokken.length >= 2, `verwacht minstens twee secties, kreeg ${blokken.length}`);
  const namen = blokken.map((m) => m[1]);
  assert.ok(namen.includes('saldering'), namen.join(','));
  assert.ok(namen.includes('reken'), namen.join(','));
  for (const n of namen) assert.match(pictogram(n), new RegExp(`data-pico="${n}"`));
});

test('reduced motion zet de pictogram-animatie uit', () => {
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)\{[^}]*\.split-ico \*\{[^}]*animation:none!important/);
  assert.match(css, /\.split-ico \.pico-float\{animation:pico-float/);
  assert.match(css, /\.split-ico\{[^}]*width:64px;height:64px/);
  assert.match(css, /@media\(min-width:1040px\)\{[\s\S]*\.split-ico\{width:160px;height:160px/);
});
