// Homepage: keuzehulp in zes schermen, een dag met een thuisbatterij, einde salderen per dak en het merkenfilter.
// Zelfde vragen, regels en cijfers als /thuisaccu-keuzehulp/. De antwoorden blijven in de browser.
import { advies, VRAGEN } from './lib/match.js';
import { komma, jaarTekst } from './lib/kosten.js';
import { dagverloop, SEIZOEN } from './lib/dag.js';
import { eindeSalderen, geld, opbrengstHtml, matenHtml } from './lib/terug.js';
import { ROUTING } from './lib/leads.config.js';
import { track } from './consent.js';

const $ = (id) => document.getElementById(id);
const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const druk = (groep, aan) => groep.querySelectorAll('[aria-pressed]').forEach((k) => k.setAttribute('aria-pressed', String(k === aan)));
const kwh = (n) => `${komma(n).replace(',0', '')}\u00a0kWh`;

// ---- Keuzehulp ----
const vak = $('vraag'); const begin = vak.innerHTML;
let a = {}; let stap = 0; let gestart = false; let geteld = false;

function vraag() {
  if (!stap) { vak.innerHTML = begin; return; }
  const v = VRAGEN[stap];
  vak.innerHTML = `<p class="hero-q-step">Vraag ${stap + 1} van ${VRAGEN.length}</p><div class="hq-balk"><i style="width:${(stap + 1) / VRAGEN.length * 100}%"></i></div>`
    + `<div class="hq-in"><h2 tabindex="-1">${v.vraag}</h2><div class="hero-q-opts">${v.opties.map(([k, l]) => `<button type="button" class="choice" data-v="${k}" aria-pressed="${a[v.id] === k}">${l}</button>`).join('')}</div></div>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button></div>';
}

/** Hoofdknop bij de uitslag: stekkerbatterij = partners die passen, vast = offertes, geen = uitleg over 2027. */
function knoppen(r) {
  if (r.type === 'vast' && ROUTING.thuisaccu) return '<p class="actions"><a class="btn" href="/offerte/?m=thuisaccu" data-lead="thuisaccu" data-pos="home_match">Ontvang offertes</a><a class="meer" href="/vergelijken/">Vergelijk de merken</a></p>';
  if (r.type === 'stekker') {
    const kopie = $('hq-stekker').cloneNode(true);
    kopie.querySelectorAll('[data-vendor]').forEach((k) => { if (!r.merken.includes(k.dataset.vendor)) k.remove(); });
    if (kopie.querySelector('[data-vendor]')) return kopie.innerHTML;
  }
  if (r.type === 'geen') return '<p class="actions"><a class="btn" href="/salderingsregeling-stopt-2027/">Wat verandert er in 2027?</a></p>';
  return '<p class="actions"><a class="btn" href="/vergelijken/">Vergelijk de merken</a></p>';
}

function uitslag() {
  const r = advies(a); const c = r.reken;
  const naam = { geen: 'Nog geen thuisbatterij.', stekker: 'Een stekkerbatterij.', vast: 'Een vaste thuisbatterij.' }[r.type];
  const zelf = `/thuisaccu-keuzehulp/?${new URLSearchParams(a).toString().replace(/&/g, '&amp;')}`;
  vak.innerHTML = `<div class="hq-in"><p class="hero-q-step">Jouw advies</p><h2 tabindex="-1">${naam}</h2>`
    + (c ? `<p class="hq-groot">${kwh(r.kwh)}</p>` : '<p class="intro">Zonder zonnepanelen en zonder dynamisch contract heeft hij niets om op te slaan of mee te handelen.</p>')
    + knoppen(r)
    + (c ? `<dl class="hq-cijfers"><div><dt>Prijs, ongeveer</dt><dd>${geld(c.prijs)}</dd></div><div><dt>Scheelt per jaar</dt><dd>${geld(c.besparing)}</dd></div><div><dt>Terugverdiend</dt><dd>${jaarTekst(c.jaren)}</dd></div></dl>` : '')
    + (r.sal && r.sal.verschil > 0 ? `<p class="intro">Het einde van salderen kost je ongeveer ${geld(r.sal.verschil)} per jaar.</p>` : '')
    + `<p><a class="meer" href="${zelf}" rel="nofollow">Bekijk of bewaar het hele advies</a></p>`
    + '<div class="hq-onder"><button type="button" class="linkbtn" data-terug>Vorige vraag</button><button type="button" class="linkbtn" data-opnieuw>Opnieuw beginnen</button></div></div>';
  if (gestart && !geteld) geteld = track('quiz_complete', { advies: r.type });
}

vak.addEventListener('click', (e) => {
  const b = e.target.closest('[data-v],[data-terug],[data-opnieuw]');
  if (!b || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  if (b.dataset.v) {
    if (e.isTrusted && !gestart) { gestart = true; track('quiz_start', {}); }
    a[VRAGEN[stap].id] = b.dataset.v; stap += 1;
  } else if ('terug' in b.dataset) stap -= 1;
  else { a = {}; stap = 0; }
  if (stap < VRAGEN.length) vraag(); else uitslag();
  vak.querySelector('h2').focus({ preventScroll: true });
  if (vak.getBoundingClientRect().top < 56 || stap === VRAGEN.length) $('match').scrollIntoView();
});

// ---- Een dag met een thuisbatterij ----
const dag = $('dag'); const huis = $('huis'); const tijd = $('tijd'); const speel = $('speel');
const VERLOOP = Object.fromEntries(Object.keys(SEIZOEN).map((s) => [s, dagverloop(s)]));
const LUCHT = { nacht: ['#000000', '#0b1530'], ochtend: ['#26345f', '#85566a'], middag: ['#12406f', '#2f70b8'], avond: ['#241d47', '#87483f'] };
let seizoen = 'zomer';
const tussen = (x, van, tot) => Math.min(1, Math.max(0, (x - van) / (tot - van)));
const meng = (p, q, t) => `#${[1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - t) + parseInt(q.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('')}`;

/** Welk beeld ligt waar bovenop: nacht onderaan, daarna ochtend, middag en avond. Deel 0 tot 1 = dekking van het bovenste beeld. */
function licht(u) {
  const { op, onder } = SEIZOEN[seizoen]; const kort = seizoen === 'winter' ? 0.6 : 1;
  if (u < op + 0.7) return ['nacht', 'ochtend', tussen(u, op - 1, op + 0.7)];
  if (u < onder - 3 * kort) return ['ochtend', 'middag', tussen(u, op + 0.9, op + 3.2 * kort)];
  if (u < onder - 0.2) return ['middag', 'avond', tussen(u, onder - 2.8 * kort, onder - 0.7)];
  return ['nacht', 'avond', 1 - tussen(u, onder - 0.2, onder + 1.2)];
}
function zin(x) {
  if (x.laadt > 0.05) return 'De batterij laadt op met je eigen zonnestroom.';
  if (x.net < -0.05) return 'De batterij is vol. De rest van je zonnestroom gaat het net op.';
  if (x.levert > 0.05) return 'Je huis draait op de batterij.';
  if (x.net > 0.05) return x.zon > 0.05 ? 'De zon levert te weinig. De rest komt van het net.' : 'De batterij is leeg. Je huis krijgt stroom van het net.';
  return 'Je huis draait op je eigen zon.';
}
const kw = (n) => `${komma(n)}\u00a0kW`;
function toonDag(pos) {
  const i = Math.min(47, Math.max(0, Math.round(pos))); const x = VERLOOP[seizoen].uren[i]; const u = pos / 2;
  const [onderop, boven, deel] = licht(u);
  for (const l of huis.querySelectorAll('.laag')) { const d = l.dataset.deel; l.style.opacity = d === boven ? deel : d === onderop || d === 'nacht' ? 1 : 0; }
  dag.style.setProperty('--l1', meng(LUCHT[onderop][0], LUCHT[boven][0], deel)); dag.style.setProperty('--l2', meng(LUCHT[onderop][1], LUCHT[boven][1], deel));
  huis.classList.toggle('zon-aan', x.zon > 0.05); huis.classList.toggle('uit-aan', x.levert > 0.05);
  huis.classList.toggle('net-in', x.net > 0.05); huis.classList.toggle('net-uit', x.net < -0.05);
  const klok = `${String(Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`;
  if ($('d-tijd').textContent !== klok) {
    $('d-tijd').textContent = klok; $('d-zin').textContent = zin(x);
    $('d-zon').textContent = kw(x.zon); $('d-huis').textContent = kw(x.huis); $('d-accu').textContent = `${x.accu}%`;
    tijd.setAttribute('aria-valuetext', `${klok} uur. ${zin(x)}`);
  }
  tijd.style.setProperty('--p', `${(pos / 47) * 100}%`);
}
function toonSom() {
  const v = VERLOOP[seizoen]; const p = (n) => Math.round((n / v.huis) * 100);
  $('d-som').textContent = p(v.zelf) >= 99 ? `Op een zomerdag draait je huis helemaal op eigen stroom. Zonder batterij is dat ${p(v.zonder)}%.`
    : `Op een winterdag komt ${p(v.zelf)}% van je stroom van je eigen dak. Zonder batterij is dat ${p(v.zonder)}%.`;
}
let loopt = 0; let vorig = 0; let plek = 26;
function stop() { cancelAnimationFrame(loopt); loopt = 0; speel.classList.remove('aan'); speel.setAttribute('aria-label', 'Speel de dag af'); }
function start() {
  stop(); vorig = 0; if (plek >= 46.5) plek = 0;
  speel.classList.add('aan'); speel.setAttribute('aria-label', 'Zet de dag stil');
  const tik = (nu) => {
    if (vorig) plek += Math.min(60, nu - vorig) / 300; // een half uur per 0,3 seconde: de hele dag in 14 seconden
    vorig = nu;
    if (plek >= 47) { plek = 47; tijd.value = 47; toonDag(47); stop(); return; }
    tijd.value = Math.round(plek); toonDag(plek); loopt = requestAnimationFrame(tik);
  };
  loopt = requestAnimationFrame(tik);
}
speel.hidden = false;
speel.addEventListener('click', () => (loopt ? stop() : start()));
tijd.addEventListener('input', () => { stop(); plek = Number(tijd.value); toonDag(plek); });
$('seizoen').addEventListener('click', (e) => {
  const k = e.target.closest('[data-s]'); if (!k) return;
  druk($('seizoen'), k); seizoen = k.dataset.s; $('d-tijd').textContent = ''; toonDag(plek); toonSom();
});
toonDag(plek); toonSom();
// Speelt één keer vanzelf af, vanaf zes uur 's ochtends, als het huis in beeld is en de beelden er zijn.
if (!rustig && 'IntersectionObserver' in window) {
  let geraakt = false; dag.addEventListener('pointerdown', () => { geraakt = true; }, { once: true });
  const kijk = new IntersectionObserver(async (l) => {
    if (!l.some((x) => x.isIntersecting)) return;
    kijk.disconnect();
    await Promise.all([...huis.querySelectorAll('img')].map((i) => { i.loading = 'eager'; return i.decode().catch(() => {}); }));
    if (!geraakt) { plek = 11; start(); }
  }, { threshold: 0.55 });
  kijk.observe(huis);
  new IntersectionObserver((l) => { if (loopt && !l.at(-1).isIntersecting) stop(); }).observe(dag);
}

// ---- Einde salderen ----
const pan = $('panelen');
function toonDak() {
  const n = Number(pan.value);
  $('s-groot').textContent = geld(eindeSalderen(n).verschil); $('s-pan').textContent = n;
  pan.style.setProperty('--p', `${((n - 4) / 16) * 100}%`);
  for (const [id, html] of [['opbrengst', opbrengstHtml(n)], ['maten', matenHtml(n)]]) {
    const vorige = [...$(id).querySelectorAll('i')].map((i) => i.style.width); $(id).innerHTML = html;
    if (rustig) continue;
    $(id).querySelectorAll('i').forEach((i, k) => { const w = i.style.width; i.style.width = vorige[k]; requestAnimationFrame(() => requestAnimationFrame(() => { i.style.width = w; })); });
  }
}
pan.addEventListener('input', toonDak);
pan.style.setProperty('--p', `${((Number(pan.value) - 4) / 16) * 100}%`);

// ---- Merkenfilter ----
$('filters').addEventListener('click', (e) => {
  const k = e.target.closest('[data-f]'); if (!k) return;
  druk($('filters'), k);
  for (const li of $('merklijst').children) li.hidden = !!k.dataset.f && !li.dataset.f.split(' ').includes(k.dataset.f);
});
