// Eigen consent-sleutel per site (tam-consent, niet meer sm-consent); keuze en GA-gating blijven werken.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CONSENT_KEY, CONSENT_VERSION, createConsent } from '../src/lib/consent.js';

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });

test('consent-sleutel is tam-consent; geen sm-consent meer in src of dist', () => {
  assert.equal(CONSENT_KEY, 'tam-consent');
  assert.equal(CONSENT_VERSION, 2);
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1', GA_ID: 'G-TEST1234', LEADS_PREVIEW: '' } });
  const files = [...walk('src'), ...walk('dist')].filter((f) => /\.(m?js|html)$/.test(f));
  assert.deepEqual(files.filter((f) => readFileSync(f, 'utf8').includes('sm-consent')), []);
  assert.match(readFileSync('dist/privacy/index.html', 'utf8'), /tam-consent/);
});

test('alleen essentieel en accepteren: GA pas na toestemming, keuze onder de nieuwe sleutel', () => {
  const mk = () => {
    const store = { data: {}, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = v; } };
    const loads = [];
    const c = createConsent({ gaId: 'G-TEST1234', storage: store, doc: { cookie: '', referrer: '' }, win: { location: { href: 'https://example.test/' } }, hostname: 'example.test', load: (s) => loads.push(s) });
    return { store, loads, c };
  };
  const a = mk();
  assert.equal(a.c.init(), true, 'zonder keuze: melding tonen');
  assert.equal(a.loads.length, 0, 'zonder keuze geen gtag.js');
  a.c.reject();
  assert.equal(a.loads.length, 0, 'na Alleen essentieel geen gtag.js');
  assert.equal(JSON.parse(a.store.data['tam-consent']).choice, 'denied');
  assert.equal(a.c.track('x'), false);
  const b = mk();
  b.c.accept();
  assert.equal(b.loads.length, 1);
  assert.match(b.loads[0], /googletagmanager\.com\/gtag\/js\?id=G-TEST1234/);
  assert.equal(JSON.parse(b.store.data['tam-consent']).choice, 'granted');
  b.store.data['sm-consent'] = b.store.data['tam-consent']; delete b.store.data['tam-consent'];
  const c2 = createConsent({ gaId: 'G-TEST1234', storage: b.store, doc: { cookie: '' }, win: {}, hostname: 'example.test', load: () => { throw new Error('mag niet laden'); } });
  assert.equal(c2.init(), true, 'oude sm-consent-keuze telt niet: melding opnieuw (goedgekeurd)');
});

test('versie 1 telt niet meer: het cookievenster komt terug, gtag.js blijft uit', () => {
  const store = { data: { 'tam-consent': JSON.stringify({ v: 1, choice: 'granted', date: new Date().toISOString() }) }, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = v; } };
  const loads = [];
  const c = createConsent({ gaId: 'G-TEST1234', storage: store, doc: { cookie: '', referrer: '' }, win: { location: { href: 'https://example.test/' } }, hostname: 'example.test', load: (s) => loads.push(s) });
  assert.equal(c.init(), true);
  assert.equal(loads.length, 0);
});

test('keuze in localStorage en cookie; Consent Mode v2 default denied, update granted vóór gtag.js', () => {
  const now = new Date('2026-11-30T12:00:00Z');
  const mem = () => ({ data: {}, getItem(k) { return this.data[k] ?? null; }, setItem(k, v) { this.data[k] = v; } });
  const mk = (storage, doc) => {
    const loads = [];
    const win = { location: { href: 'https://example.test/' } };
    const c = createConsent({ gaId: 'G-TEST1234', storage, doc, win, hostname: 'example.test', load: (s) => loads.push(s), now: () => now });
    return { c, loads, win, doc, storage };
  };
  const doc = { cookie: '', referrer: '' };
  const a = mk(mem(), doc);
  a.c.accept();
  assert.equal(a.loads.length, 1);
  assert.match(a.loads[0], /googletagmanager\.com\/gtag\/js\?id=G-TEST1234/);
  const saved = JSON.parse(a.storage.data['tam-consent']);
  assert.equal(saved.v, 2);
  assert.equal(saved.choice, 'granted');
  assert.match(doc.cookie, /^tam-consent=/);
  assert.match(doc.cookie, /Max-Age=31536000/);
  assert.match(doc.cookie, /Path=\//);
  assert.match(doc.cookie, /SameSite=Lax/);
  assert.match(doc.cookie, /Secure/);
  const cmds = [...a.win.dataLayer].map((x) => [...x]);
  const def = cmds.find((x) => x[0] === 'consent' && x[1] === 'default');
  const upd = cmds.find((x) => x[0] === 'consent' && x[1] === 'update');
  assert.equal(def[2].analytics_storage, 'denied');
  assert.equal(def[2].ad_storage, 'denied');
  assert.equal(def[2].ad_user_data, 'denied');
  assert.equal(def[2].ad_personalization, 'denied');
  assert.equal(upd[2].analytics_storage, 'granted');
  assert.ok(cmds.indexOf(def) < cmds.indexOf(upd));
  assert.ok(!cmds.some((x) => x[0] === 'consent' && x[1] === 'default' && x[2].analytics_storage === 'granted'));

  const onlyCookie = { cookie: doc.cookie, referrer: '' };
  const b = mk(mem(), onlyCookie);
  assert.equal(b.c.choice(), 'granted');
  assert.equal(JSON.parse(b.storage.data['tam-consent']).choice, 'granted');

  const onlyStore = mem();
  onlyStore.data['tam-consent'] = JSON.stringify({ v: 2, choice: 'denied', date: now.toISOString() });
  const empty = { cookie: '', referrer: '' };
  const d = mk(onlyStore, empty);
  assert.equal(d.c.init(), false);
  assert.equal(d.loads.length, 0);
  assert.match(empty.cookie, /tam-consent=/);
  assert.equal(JSON.parse(decodeURIComponent(empty.cookie.split(';')[0].split('=').slice(1).join('='))).choice, 'denied');
});
