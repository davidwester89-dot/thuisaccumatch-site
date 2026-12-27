// Homepage in Apple-stijl (27-12-2026): offerte altijd in beeld, cijfers uit dezelfde rekenregels als de tools, één knop per partner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { home } from '../src/pages.mjs';
import { layout } from '../src/layout.mjs';
import { ROUTING } from '../src/leads.config.mjs';
import { dagverloop } from '../src/lib/dag.js';
import { eindeSalderen, opbrengstHtml, matenHtml } from '../src/lib/terug.js';
import { saldering, terugverdien } from '../src/lib/kosten.js';

const html = layout(home);

test('offerte staat in de kop, bovenaan, bij de vaste batterij en onderaan', () => {
  if (!ROUTING.thuisaccu) return;
  for (const pos of ['kop', 'home_hero', 'home_vast', 'home_slot']) assert.match(html, new RegExp(`href="/offerte/\\?m=thuisaccu" data-lead="thuisaccu" data-pos="${pos}"`), pos);
});

test('elk antwoord van vraag 1 werkt zonder JavaScript', () => {
  const vraag = html.split('id="vraag"')[1].split('id="hq-stekker"')[0];
  assert.equal((vraag.match(/<a class="choice" data-v="\w+" href="\/thuisaccu-keuzehulp\/\?panelen=\w+"/g) || []).length, 4);
});

test('partnerlinks: alleen bij partners, per blok één knop per partner', () => {
  for (const id of ['hq-stekker', 'soorten', 'merklijst']) {
    const blok = html.split(`id="${id}"`)[1].split(/<\/section>|<\/ul>/)[0];
    const knoppen = [...blok.matchAll(/rel="([^"]*sponsored[^"]*)"[^>]*data-vendor="(\w+)"/g)].map((m) => m[2]);
    assert.deepEqual(knoppen, [...new Set(knoppen)], id); assert.ok(knoppen.length, id);
    for (const k of knoppen) assert.ok(['anker', 'homewizard'].includes(k), k);
  }
});

test('beelden van de homepage bestaan', () => {
  const paden = new Set([...html.matchAll(/\/img\/home\/[\w-]+\.webp/g)].map((m) => m[0]));
  assert.ok(paden.size >= 16, `${paden.size}`);
  for (const p of paden) assert.ok(existsSync(`src/assets${p}`), p);
});

test('een dag met een batterij: energie klopt en de batterij blijft binnen zijn grens', () => {
  for (const s of ['zomer', 'winter']) {
    const d = dagverloop(s); assert.equal(d.uren.length, 48);
    for (const u of d.uren) { assert.ok(u.accu >= 0 && u.accu <= 100); assert.ok(!(u.laadt > 0.01 && u.levert > 0.01)); }
    assert.ok(d.zelf <= d.huis + 0.01 && d.zelf >= d.zonder);
  }
  assert.ok(dagverloop('zomer').zelf / dagverloop('zomer').huis > 0.99); assert.ok(dagverloop('winter').zelf / dagverloop('winter').huis < 0.35);
});

test('einde salderen en terugverdientijd zijn gelijk aan de rekentools', () => {
  for (const n of [4, 10, 20]) {
    const e = eindeSalderen(n); const s = saldering({ opwek: n * 350, verbruik: n * 350 });
    assert.equal(e.verschil, s.verschil);
    for (const m of e.maten) assert.equal(m.jaren, terugverdien({ prijs: m.prijs, capaciteit: m.kwh, teruglevering: s.terug }).jaren);
    assert.deepEqual(e.maten.map((m) => m.kwh), [2.7, 5, 10]);
    assert.ok(!/NaN|undefined|null/.test(opbrengstHtml(n) + matenHtml(n)));
  }
});
