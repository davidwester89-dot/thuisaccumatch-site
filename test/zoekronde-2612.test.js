// Zoekronde 26-12: 'sessy thuisaccu' en 'thuisaccu prijs' in titel en kop; de merkvraag noemt elke prijs uit merken.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = (pad) => readFileSync(`dist${pad}index.html`, 'utf8');
const titel = (h) => h.match(/<title>([^<]*)<\/title>/)[1];
const antwoord = (h, vraag) => [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flat()
  .flatMap((j) => (j['@type'] === 'FAQPage' ? j.mainEntity : [])).find((q) => q.name === vraag)?.acceptedAnswer.text;

test('zoekronde 26-12: Sessy-pagina op "Sessy thuisaccu", met alle drie de prijzen in de vraag', () => {
  const h = html('/merken/sessy/');
  assert.match(titel(h), /^Sessy thuisaccu 2026/);
  assert.match(h, /<h1[^>]*>Sessy thuisaccu/);
  const a = antwoord(h, 'Wat kost een Sessy-thuisaccu?');
  for (const p of ['€ 3.550', '€ 5.500', '€ 9.400']) assert.ok(a.includes(p), p);
});

test('zoekronde 26-12: kostengids noemt "thuisaccu prijs" in titel en kop', () => {
  const h = html('/thuisaccu-kosten/');
  assert.match(titel(h), /thuisaccu prijs per kWh/);
  assert.ok(titel(h).length <= 60);
  assert.match(h, /<h2[^>]*>(?:<[^>]+>)*[^<]*Thuisaccu prijs per merk/);
});
