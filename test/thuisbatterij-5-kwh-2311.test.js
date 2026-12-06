// Wk47: blog thuisbatterij 5 kWh (push 25-11). Alleen de bestaande Anker-partnerlink; overige merken zonder knop.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { PARTNER_NOOT } from '../src/lib/partnerlinks.js';

const PAD = '/blog/thuisbatterij-5-kwh/';
test('thuisbatterij 5 kWh: title/meta, interne links, alleen Anker-knop, datum 25-11', () => {
  const env = { ...process.env, BUILD_DATE: '2026-11-25', PUSH_DATE: '2026-11-25', BASE: '', PREVIEW: '' };
  execSync('node build.mjs', { env, stdio: 'ignore' });
  const h = readFileSync('dist' + PAD + 'index.html', 'utf8');
  const title = h.match(/<title>([^<]*)<\/title>/)[1];
  assert.ok(title.startsWith('Thuisbatterij 5 kWh: prijs, stekker of vast en voor wie'), title);
  const meta = h.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok(meta.length >= 120 && meta.length <= 155, String(meta.length));
  for (const l of ['/capaciteit-thuisaccu-berekenen/', '/thuisaccu-kosten/', '/stekkerbatterij-of-vaste-thuisaccu/', '/terugverdientijd-thuisaccu-berekenen/', '/blog/thuisbatterij-10-kwh/', '/merken/anker-solix/', '/salderingsregeling-stopt-2027/', '/thuisaccu-keuzehulp/']) assert.ok(h.includes(`href="${l}"`), l);
  const sponsored = h.match(/<a\s[^>]*rel="[^"]*sponsored[^"]*"[^>]*>/g) || [];
  // 2-12: plus twee Amazon.nl-productlinks (Solarbank 3 E2700 Pro, P1 Meter) met de verplichte Amazon-zin.
  const amz = sponsored.filter((x) => /data-partner-slot="amazon"/.test(x));
  assert.equal(amz.length, 2);
  assert.ok(h.includes('Als Amazon-partner verdienen wij aan in aanmerking komende aankopen'));
  const merk = sponsored.filter((x) => !/data-partner-slot="amazon"/.test(x));
  assert.equal(merk.length, 1);
  assert.match(merk[0], /href="https:\/\/ankersolixnl\.sjv\.io\/AgOYVR\?u=https%3A%2F%2Fwww\.ankersolix\.com%2Fnl%2Fproducts%2Fa17c5"/);
  assert.ok(h.includes(PARTNER_NOOT));
  assert.equal((h.match(/data-cta="outbound"/g) || []).length, 3);
  assert.doesNotMatch(h, /Marstek|Enphase|\$|USD|Black Friday|korting|actieprijs/i);
  assert.doesNotMatch(h.replace(/<[^>]+>/g, ' '), /\b(volgens|aldus)\b/i);
  assert.match(h, /"datePublished": ?"2026-11-25"/);
  assert.match(h, /"dateModified": ?"2026-12-06"/); // 2-12: Amazon.nl-blok; 4-12 offerteblok; 6-12 korte route
  assert.match(h, /twee stekkerbatterijen \(5,4 kWh\) noemt HomeWizard de beste keuze/);
});
