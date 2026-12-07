import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { actievePartners, routing, categorieVan, valideer, iframeUrl, analytics, frameOrigins, LEADPARTNERS, CATEGORIEEN } from '../src/lib/leads.js';
import { OPTIES } from '../src/lib/match.js';
import { buildLive, htmlFiles } from './helpers.js';

const IF = { naam: 'X', type: 'iframe', url: 'https://x.nl/form?a=1', origin: 'https://x.nl', privacy: 'https://x.nl/p', voor: ['thuisaccu'], max: 3, prefill: { postcode: 'pc', panelen: 'np', email: 'mail' }, subidParam: 'sub' };
const RD = { naam: 'Y', type: 'redirect', url: 'https://y.nl/c?x', privacy: 'https://y.nl/p', voor: ['thuisaccu'], max: 1 };
const A = { maatregel: 'thuisaccu', postcode: '3512ab', panelen: '12', verbruik: '3200', wanneer: 'direct' };

test('leads (4-12): Slimster actief (HomeBattery); offertepagina noindex en niet in de sitemap; script van de partner alleen in de CSP van /offerte/', () => {
  assert.deepEqual(Object.keys(LEADPARTNERS), ['slimster']);
  assert.equal(LEADPARTNERS.slimster.product, 'HomeBattery');
  assert.equal(LEADPARTNERS.slimster.max, 4);
  buildLive();
  const o = readFileSync('dist/offerte/index.html', 'utf8');
  assert.match(o, /<meta name="robots" content="noindex">/);
  assert.match(o, /script-src[^;]*https:\/\/slimster\.nl/);
  assert.doesNotMatch(readFileSync('dist/thuisaccu-kosten/index.html', 'utf8'), /script-src[^;]*slimster/);
  assert.match(readFileSync('dist/thuisaccu-kosten/index.html', 'utf8'), /class="leadcta"[\s\S]*Via Slimster\./);
  assert.match(readFileSync('dist/privacy/index.html', 'utf8'), /id="offertes"/);
  assert.match(readFileSync('dist/js/lib/leads.config.js', 'utf8'), /"product":"HomeBattery"/);
  assert.ok(!readFileSync('dist/sitemap.xml', 'utf8').includes('/offerte/'));
});
test('leads: één partner per categorie, eerste wint; validatie partners', () => {
  assert.deepEqual(routing(actievePartners({ partners: { x: IF, y: RD } })), { thuisaccu: 'x' });
  assert.equal(categorieVan('vast'), 'thuisaccu'); assert.equal(categorieVan('stekker'), null); assert.equal(categorieVan('geen'), null);
  assert.throws(() => actievePartners({ partners: { z: { ...IF, url: 'http://x.nl' } } }));
  assert.throws(() => actievePartners({ partners: { z: { ...IF, origin: 'https://ander.nl' } } }));
  assert.throws(() => actievePartners({ partners: { z: { ...RD, voor: ['warmtepomp'] } } }));
});
test('leads: validatie, prefill zonder contactgegevens, GA zonder postcode', () => {
  assert.deepEqual(valideer(A, OPTIES.panelen, OPTIES.verbruik), {});
  const f = valideer({ ...A, postcode: '0123 AB', wanneer: 'x' }, OPTIES.panelen, OPTIES.verbruik);
  assert.ok(f.postcode && f.wanneer);
  const u = new URL(iframeUrl(IF, { ...A, email: 'a@b.nl' }));
  assert.equal(u.searchParams.get('pc'), '3512 AB'); assert.equal(u.searchParams.get('np'), '12'); assert.equal(u.searchParams.get('mail'), null); assert.equal(u.searchParams.get('sub'), 'tam_thuisaccu');
  const g = analytics(A, 'x');
  assert.deepEqual(g, { maatregel: 'thuisaccu', termijn: 'direct', partner: 'x' });
  assert.ok(!JSON.stringify(g).includes('3512'));
  assert.deepEqual(frameOrigins({ x: IF, y: RD }), ['https://x.nl']);
});
test('leads preview (LEADS_PREVIEW=1): offertepagina met toestemming, zonder label partnerlink, overal noindex', () => {
  execSync('node build.mjs', { stdio: 'ignore', env: { ...process.env, BASE: '', GO_LIVE: '', LEADS_PREVIEW: '1' } });
  try {
    const o = readFileSync('dist/offerte/index.html', 'utf8');
    assert.match(o, /name="robots" content="noindex"/);
    assert.doesNotMatch(o, /class="toestemming"/);
    assert.doesNotMatch(o, /<span class="partner">\s*partner ?link/i);
    // korte route 6-12: geen eigen vragenlijst meer; één categorie, dus ook geen keuze (verborgen veld), vinkje + knop direct in beeld
    for (const k of ['maatregel', 'postcode', 'panelen', 'verbruik', 'wanneer']) assert.doesNotMatch(o, new RegExp(`data-q="${k}"`));
    assert.match(o, /<input type="hidden" name="maatregel" value="thuisaccu">/);
    assert.ok(o.indexOf('id="l-door"') > 0 && o.indexOf('id="l-door"') < o.indexOf('<h2>Zo werkt het</h2>'));
  assert.ok(o.indexOf('id="l-label" hidden>Aanvraag via') > o.indexOf('id="l-partner"'), 'Slimster pas onder het formulier genoemd (Dave 7-12)');
  assert.doesNotMatch(o, /type="checkbox"/, "geen vinkje meer (7-12): aanvraag en privacy regelt Slimster in het eigen formulier");
    assert.doesNotMatch(o, /type="email"|type="tel"/);
    for (const c of Object.keys(CATEGORIEEN)) assert.match(o, new RegExp(`value="${c}"`));
    assert.match(readFileSync('dist/thuisaccu-kosten/index.html', 'utf8'), /class="leadcta"[\s\S]*data-lead="thuisaccu"/);
    assert.match(readFileSync('dist/privacy/index.html', 'utf8'), /id="offertes"/);
    assert.equal(readFileSync('dist/robots.txt', 'utf8'), 'User-agent: *\nDisallow: /\n');
    const js = readFileSync('src/assets/js/offerte.js', 'utf8').replace(/^\s*\/\/.*$/gm, '');
    assert.doesNotMatch(js, /fetch\(|sendBeacon|XMLHttpRequest|localStorage/);
    assert.doesNotMatch(js, /ok\.checked/);
  } finally { buildLive(); }
});

test('Slimster (KLAAR): met productcode geldig embed, zonder productcode ongeldig', async () => {
  const { KLAAR, LEADPARTNERS, actievePartners, embedOrigins, frameOrigins } = await import('../src/lib/leads.js');
  const p = actievePartners({ partners: { slimster: { ...KLAAR.slimster, product: 'TestProduct' } } });
  assert.deepEqual(embedOrigins(p), ['https://slimster.nl', 'https://*.slimster.nl']);
  assert.deepEqual(frameOrigins(p), ['https://slimster.nl', 'https://*.slimster.nl']);
  assert.throws(() => actievePartners({ partners: { slimster: { ...KLAAR.slimster, product: '' } } }), /product/);
});
