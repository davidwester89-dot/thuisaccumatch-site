// Cookiebanner en Google Analytics 4. Doet niets als er geen Metings-ID is (data-ga op <body> ontbreekt).
// gtag.js wordt pas geladen na "Accepteren". Logica: ./lib/consent.js (getest).
import { createConsent } from './lib/consent.js';

const body = document.body;
const root = document.documentElement;
const gaId = body.dataset.ga || '';
let store;
try { store = window.localStorage; } catch { store = { getItem: () => null, setItem() {} }; }

const consent = createConsent({
  gaId, storage: store, doc: document, win: window, hostname: location.hostname,
  load(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); },
});

/** Stuur een event naar Analytics, alleen als de bezoeker toestemming gaf. Geen persoonsgegevens of invoer meegeven. */
export const track = (name, params) => consent.track(name, params);

/** Cookieloze funnelteller offertepagina (zelfde D1-teller als partnerkliks, telt ook zonder toestemming).
 *  Alleen stap en type (bijv. slimster_formulier / offerte_hybride), nooit invoer, geen cookies, geen IP of ID. */
export function ktOfferte(stap, maatregel) {
  try {
    if (navigator.webdriver) return;
    let bron = 'onbekend';
    try { bron = sessionStorage.getItem('kt_bron') || (document.referrer ? 'onbekend' : 'direct'); } catch {}
    const w = window.innerWidth || 1200, grof = window.matchMedia && matchMedia('(pointer: coarse)').matches;
    const app = w < 768 ? 'mobiel' : (grof && w < 1280 ? 'tablet' : 'desktop');
    const body = JSON.stringify({ s: 'tam', p: location.pathname, l: 'slimster_' + stap, t: 'offerte', b: bron, d: app, k: 'offerte_' + (maatregel || 'onbekend') });
    fetch('https://klikteller.matchteller.workers.dev/', { method: 'POST', body, keepalive: true, credentials: 'omit', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' } }).catch(() => {});
  } catch {}
}

const COPY = 'Mogen we bezoeken meten met Google Analytics? Zonder toestemming plaatsen we geen statistiekcookies.';
const BASE = body.dataset.base || '';
const TOOLS = { [BASE + '/thuisaccu-keuzehulp/']: 'thuisaccu_keuzehulp', [BASE + '/terugverdientijd-thuisaccu-berekenen/']: 'terugverdientijd', [BASE + '/capaciteit-thuisaccu-berekenen/']: 'capaciteit', [BASE + '/einde-salderen-berekenen/']: 'saldering' };

let dialog = null;
let returnFocus = null;

function setOpen(open) {
  if (!dialog) return;
  dialog.hidden = !open;
  root.classList.toggle('consent-needed', open);
  root.classList.toggle('consent-known', !open);
  // Banner, geen muur: niets wordt inert. Alleen ruimte onderaan zodat de footer bereikbaar blijft.
  if (open) root.style.setProperty('--consent-h', `${dialog.offsetHeight}px`);
}

function close() {
  if (!dialog || dialog.hidden) return;
  const wasInside = dialog.contains(document.activeElement);
  setOpen(false);
  if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  else if (wasInside) {
    const m = document.getElementById('inhoud');
    if (m) {
      if (!m.hasAttribute('tabindex')) m.setAttribute('tabindex', '-1');
      m.focus({ preventScroll: true });
    }
  }
  returnFocus = null;
}

function choose(ok) {
  if (ok) consent.accept(); else consent.reject();
  const msg = document.querySelector('.consent-status');
  if (msg) msg.textContent = ok ? 'Bedankt, statistieken staan aan.' : 'Statistieken staan uit.';
  close();
}

function ensureDialog() {
  dialog = document.getElementById('consent');
  if (!dialog) return null;
  const text = document.getElementById('consent-text');
  if (text && !text.textContent.includes(COPY)) {
    const link = text.querySelector('a');
    text.textContent = '';
    const t = document.createElement('strong');
    t.id = 'consent-title';
    t.textContent = 'Cookies';
    text.append(t, ` ${COPY} `);
    if (link) text.append(link);
  }
  const yes = dialog.querySelector('[data-c=yes]');
  const no = dialog.querySelector('[data-c=no]');
  if (yes) yes.textContent = 'Accepteren';
  if (no) no.textContent = 'Alleen essentieel';
  if (!dialog.dataset.wired) {
    dialog.dataset.wired = '1';
    dialog.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-c]');
      if (b) choose(b.dataset.c === 'yes');
    });
  }
  return dialog;
}

function open(focus) {
  if (!ensureDialog()) return;
  setOpen(true);
  const c = consent.choice();
  dialog.querySelectorAll('button[data-c]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.c === 'yes' && c === 'granted') || (b.dataset.c === 'no' && c === 'denied'))));
  if (focus) {
    returnFocus = document.activeElement;
    const btn = dialog.querySelector('button');
    if (btn) btn.focus();
  }
}

function onKey(e) {
  // Opnieuw geopend (er is al een keuze): Escape sluit. Eerste bezoek: Escape doet niets; de banner blokkeert ook niets.
  if (!dialog || dialog.hidden || e.key !== 'Escape' || consent.choice() === null) return;
  e.preventDefault();
  close();
}

window.addEventListener('resize', () => { if (dialog && !dialog.hidden) root.style.setProperty('--consent-h', `${dialog.offsetHeight}px`); });

if (consent.enabled) {
  ensureDialog();
  if (consent.init()) open(false);
  else setOpen(false);
  document.addEventListener('keydown', onKey, true);
  // Anonieme klikteller (geen cookies, geen IP, geen ID's; telt ook zonder toestemming).
  // Stuurt per partnerklik: site, pagina, partner, doel (host+pad van de link), bron van het bezoek, apparaattype en knoppositie.
  // De bron (bijv. "google" of "chatgpt") staat alleen tijdens dit tabblad in sessionStorage; niets wordt aan een persoon gekoppeld.
  var ktBron = (function () {
    var K = "kt_bron", eigen = location.hostname.replace(/^www\./, ""), lijst = [
      [/(^|\.)gemini\.google\./, "gemini"], [/(^|\.)(chatgpt\.com|chat\.openai\.com)$/, "chatgpt"], [/(^|\.)perplexity\.ai$/, "perplexity"],
      [/(^|\.)copilot\.microsoft\.com$/, "copilot"], [/(^|\.)claude\.ai$/, "claude"], [/(^|\.)google\./, "google"], [/(^|\.)bing\.com$/, "bing"],
      [/(^|\.)duckduckgo\.com$/, "duckduckgo"], [/(^|\.)ecosia\.org$/, "ecosia"], [/(^|\.)yahoo\./, "yahoo"], [/(^|\.)(facebook\.com|fb\.com)$/, "facebook"],
      [/(^|\.)instagram\.com$/, "instagram"], [/(^|\.)reddit\.com$/, "reddit"], [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"], [/(^|\.)tiktok\.com$/, "tiktok"],
      [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"], [/(^|\.)(x\.com|twitter\.com|t\.co)$/, "x"], [/(^|\.)discord(app)?\.com$/, "discord"],
      [/(^|\.)pinterest\./, "pinterest"], [/(^|\.)whatsapp\.(com|net)$/, "whatsapp"]
    ], bron = null, opgeslagen = null;
    try { opgeslagen = sessionStorage.getItem(K); } catch (e) {}
    try {
      var utm = new URLSearchParams(location.search).get("utm_source");
      if (utm) bron = "utm-" + utm.toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 30);
      else if (!document.referrer) bron = opgeslagen ? null : "direct";
      else {
        var h = new URL(document.referrer).hostname.replace(/^www\./, "");
        if (h !== eigen) {
          bron = h.replace(/[^a-z0-9.-]/g, "").slice(0, 40);
          for (var i = 0; i < lijst.length; i++) if (lijst[i][0].test(h)) { bron = lijst[i][1]; break; }
        }
      }
    } catch (e) {}
    if (bron) { try { sessionStorage.setItem(K, bron); } catch (e) {} return bron; }
    return opgeslagen || "intern";
  })();
  function ktKlik(site, a, partner) {
    try {
      var doel = "";
      try {
        var u = new URL(a.href, location.href);
        // netwerk-redirects (Daisycon, Awin, TradeTracker): het echte productadres staat in een parameter
        u.searchParams.forEach(function (v) { if (/^https?:\/\//.test(v)) { try { u = new URL(v); } catch (e) {} } });
        doel = u.hostname.replace(/^www\./, "") + u.pathname;
      } catch (e) {}
      var w = window.innerWidth || 1200, grof = window.matchMedia && matchMedia("(pointer: coarse)").matches;
      var app = w < 768 ? "mobiel" : (grof && w < 1280 ? "tablet" : "desktop");
      var body = JSON.stringify({ s: site, p: location.pathname, l: partner, t: doel, b: ktBron, d: app, k: (a.dataset && (a.dataset.pos || a.dataset.cta)) || "" });
      fetch("https://klikteller.matchteller.workers.dev/", { method: "POST", body: body, keepalive: true, credentials: "omit", mode: "no-cors", headers: { "Content-Type": "text/plain" } }).catch(function () {});
    } catch (err) {}
  }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent-open], a[data-vendor], a[data-tool], a[data-lead]');
    if (!t) return;
    if (t.matches('[data-consent-open]')) { e.preventDefault(); open(true); return; }
    if (t.dataset.vendor) track('vendor_click', { vendor: t.dataset.vendor, page: location.pathname, position: t.dataset.pos, cta_type: t.dataset.cta });
    if (t.dataset.vendor) ktKlik('tam', t, t.dataset.vendor);
    // Offerteknoppen (data-lead) zonder data-vendor gaan naar onze offertestap van de leadpartner (Slimster): ook tellen in D1.
    if (t.dataset.lead && !t.dataset.vendor) ktKlik('tam', t, 'slimster');
    if (t.dataset.tool) track('calculator_use', { tool_name: t.dataset.tool });
    if (t.dataset.lead) track('lead_cta_click', { maatregel: t.dataset.lead, page: location.pathname, position: t.dataset.pos });
  });
  const tool = TOOLS[location.pathname];
  const form = document.getElementById('form');
  if (tool && form) {
    let used = false;
    const once = (e) => { if (used || !e.isTrusted) return; used = true; track('calculator_use', { tool_name: tool }); };
    form.addEventListener('input', once);
    form.addEventListener('change', once);
    form.addEventListener('click', (e) => { if (e.target.closest('button')) once(e); });
  }
}
