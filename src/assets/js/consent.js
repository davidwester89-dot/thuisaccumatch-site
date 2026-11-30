// Cookievenster en Google Analytics 4. Doet niets als er geen Metings-ID is (data-ga op <body> ontbreekt).
// gtag.js wordt pas geladen na "Accepteren". Logica: ./lib/consent.js (getest).
import { createConsent } from './lib/consent.js';

const body = document.body;
const root = document.documentElement;
const page = document.getElementById('pagina');
const gaId = body.dataset.ga || '';
let store;
try { store = window.localStorage; } catch { store = { getItem: () => null, setItem() {} }; }

const consent = createConsent({
  gaId, storage: store, doc: document, win: window, hostname: location.hostname,
  load(src) { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); },
});

/** Stuur een event naar Analytics, alleen als de bezoeker toestemming gaf. Geen persoonsgegevens of invoer meegeven. */
export const track = (name, params) => consent.track(name, params);

const COPY = 'We gebruiken cookies om bezoeken te meten en de site te verbeteren.';
const BASE = body.dataset.base || '';
const TOOLS = { [BASE + '/thuisaccu-keuzehulp/']: 'thuisaccu_keuzehulp', [BASE + '/terugverdientijd-thuisaccu-berekenen/']: 'terugverdientijd', [BASE + '/capaciteit-thuisaccu-berekenen/']: 'capaciteit', [BASE + '/einde-salderen-berekenen/']: 'saldering' };

let dialog = null;
let returnFocus = null;

function focusables() {
  if (!dialog) return [];
  return [...dialog.querySelectorAll('a[href],button:not([disabled])')].filter((el) => !el.closest('[hidden]'));
}

function setOpen(open) {
  if (!dialog) return;
  dialog.hidden = !open;
  root.classList.toggle('consent-needed', open);
  root.classList.toggle('consent-known', !open);
  if (page) {
    if (open) page.setAttribute('inert', '');
    else page.removeAttribute('inert');
  }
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
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  if (document.getElementById('consent-sitename')) dialog.setAttribute('aria-labelledby', 'consent-sitename consent-title');
  const text = document.getElementById('consent-text');
  if (text && !text.textContent.includes(COPY)) {
    const link = text.querySelector('a');
    text.textContent = COPY + ' ';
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
  if (!dialog || dialog.hidden) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    if (consent.choice() !== null) close();
    return;
  }
  if (e.key !== 'Tab') return;
  const nodes = focusables();
  if (!nodes.length) return;
  const first = nodes[0];
  const last = nodes[nodes.length - 1];
  const inside = dialog.contains(document.activeElement);
  if (!inside) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
    return;
  }
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}

if (consent.enabled) {
  ensureDialog();
  if (consent.init()) open(false);
  else setOpen(false);
  document.addEventListener('keydown', onKey, true);
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-consent-open], a[data-vendor], a[data-tool], a[data-lead]');
    if (!t) return;
    if (t.matches('[data-consent-open]')) { e.preventDefault(); open(true); return; }
    if (t.dataset.vendor) track('vendor_click', { vendor: t.dataset.vendor, page: location.pathname, position: t.dataset.pos, cta_type: t.dataset.cta });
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
