// Pictogrammen voor de tweekolomssectie (.split-txt): lijniconen in de huisstijl
// (24-achtige stroke, ronde uiteinden, blauw + amber). Geen externe bibliotheek.
// Het onderwerp komt uit de h2; een onbekende kop krijgt het algemene icoon.

const svg = (naam, inner) => `<svg class="pico" data-pico="${naam}" viewBox="0 0 120 120" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const PICOS = {
  algemeen: svg('algemeen', `<g class="pico-float"><path d="M22 58 60 28l38 30"/><path d="M32 54v40h56V54"/><path d="M52 94V72h16v22"/><rect x="74" y="62" width="24" height="32" rx="4" stroke="#e7a33e"/><path d="M80 62v-5h12v5" stroke="#e7a33e"/><path d="M86 72v10M81 77h10" stroke="#e7a33e"/></g>`),
  saldering: svg('saldering', `<rect x="18" y="34" width="62" height="66" rx="8"/><path d="M18 52h62M34 22v18M64 22v18"/><path d="M32 68h32M32 82h20"/><g class="pico-spin" stroke="#e7a33e"><circle cx="90" cy="36" r="10"/><path d="M90 16v6M90 50v6M70 36h6M104 36h6M76 22l4 4M100 46l4 4M76 50l4-4M100 22l4-4"/></g>`),
  kosten: svg('kosten', `<g class="pico-float"><circle cx="56" cy="68" r="30"/><path d="M66 50a18 18 0 1 0 0 36M40 62h24M40 74h24"/></g><g class="pico-drop" stroke="#e7a33e"><circle cx="98" cy="34" r="9"/><path d="M98 29v10M94 32h8"/></g><g class="pico-drop d2" stroke="#e7a33e"><circle cx="24" cy="40" r="7"/><path d="M24 36v8M21 38.5h6"/></g>`),
  subsidie: svg('subsidie', `<path d="M30 16h36l20 20v68H30z"/><path d="M66 16v20h20"/><path d="M42 50h32M42 64h22"/><g class="pico-wob" stroke="#e7a33e"><circle cx="76" cy="84" r="16"/><path d="M68 84h16M76 76v16"/></g>`),
  lening: svg('lening', `<g class="pico-float"><ellipse cx="64" cy="70" rx="34" ry="24"/><path d="M96 66c10 2 12 10 6 16"/><path d="M46 92v10M80 92v10"/><path d="M40 70H28"/><circle cx="86" cy="62" r="3" fill="currentColor" stroke="none"/></g><g class="pico-drop" stroke="#e7a33e"><circle cx="64" cy="28" r="8"/><path d="M64 24v8M60.5 26.5h7"/></g>`),
  zon: svg('zon', `<g class="pico-spin" stroke="#e7a33e"><circle cx="82" cy="34" r="12"/><path d="M82 12v8M82 48v8M60 34h8M96 34h8M66 18l6 6M92 44l6 6M66 50l6-6M92 18l6-6"/></g><g class="pico-float"><path d="M16 82 58 64l46 18v6H16z"/><path d="M28 80V70M44 74V64M60 70V62M76 74V64M90 80V72"/><path d="M20 96h80"/></g>`),
  warmtepomp: svg('warmtepomp', `<rect x="16" y="28" width="88" height="64" rx="8"/><g class="pico-spin"><circle cx="48" cy="60" r="18"/><path d="M48 42v36M30 60h36M36 48l24 24M36 72l24-24"/></g><path d="M76 44h16M76 58h16M76 72h10" stroke="#e7a33e"/>`),
  accu: svg('accu', `<rect x="36" y="24" width="48" height="78" rx="8"/><path d="M50 24v-8h20v8"/><g class="pico-fill"><rect x="44" y="46" width="32" height="48" rx="4" fill="#1f5fa8" stroke="none"/></g><path d="M64 50 52 68h12l-6 16 18-22H64l6-12z" fill="#e7a33e" stroke="#e7a33e" stroke-width="1.5"/>`),
  isolatie: svg('isolatie', `<g class="pico-float"><path d="M18 56 60 24l42 32"/><path d="M28 52v44h64V52"/><path d="M38 96V62h44v34" stroke="#e7a33e"/><path d="M48 96V74h24v22"/></g>`),
  stappen: svg('stappen', `<g class="pico-float"><circle cx="32" cy="30" r="14"/><circle cx="32" cy="60" r="14"/><circle cx="32" cy="90" r="14" stroke="#e7a33e"/><path d="M32 22v16"/><path d="M25 52c8-8 16-2 8 4-8 4-8 12 2 12h6"/><path d="M24 80c8-6 16-6 16 1s-8 5-8 7 8 3 8 8-8 7-16 1"/><path d="M32 44v2M32 74v2"/><path d="M54 30h40M54 60h32M54 90h24" stroke="#e7a33e"/><path d="M78 78 92 64v28" stroke="#e7a33e"/></g>`),
  stekker: svg('stekker', `<g class="pico-float"><path d="M44 16v24M76 16v24"/><path d="M32 40h56v16a28 28 0 0 1-56 0z"/><path d="M60 84v18"/></g>`),
  veilig: svg('veilig', `<g class="pico-float"><path d="M60 14 94 28v26c0 24-14 38-34 48-20-10-34-24-34-48V28z"/><path d="M42 60l12 12 24-26" stroke="#e7a33e"/></g>`),
  btw: svg('btw', `<path d="M28 16h38l20 20v68H28z"/><path d="M66 16v20h20"/><g class="pico-wob" stroke="#e7a33e"><circle cx="48" cy="62" r="6"/><circle cx="76" cy="88" r="6"/><path d="M80 54 44 96"/></g>`),
  contract: svg('contract', `<path d="M24 16h36l18 18v70H24z"/><path d="M60 16v18h18M36 50h28M36 64h18"/><g class="pico-spin" stroke="#e7a33e"><circle cx="82" cy="84" r="16"/><path d="M82 84V72"/></g>`),
  teruglever: svg('teruglever', `<g class="pico-float"><rect x="14" y="40" width="46" height="34" rx="4"/><path d="M14 52h46M30 40v34M44 40v34"/></g><path class="pico-nudge" d="M70 56h28M88 46l12 10-12 10" stroke="#e7a33e"/><circle cx="96" cy="86" r="10" stroke="#e7a33e"/><path d="M96 80v12M92 84h8" stroke="#e7a33e"/>`),
  klok: svg('klok', `<g class="pico-spin"><circle cx="60" cy="62" r="34"/><path d="M60 62V38"/></g><path d="M60 62l18 12" stroke="#e7a33e"/><circle cx="60" cy="62" r="3" fill="currentColor" stroke="none"/>`),
  reken: svg('reken', `<g class="pico-float"><rect x="30" y="14" width="60" height="92" rx="8"/><rect x="40" y="26" width="40" height="18" rx="3" stroke="#e7a33e"/><g fill="currentColor" stroke="none"><circle cx="46" cy="60" r="3.2"/><circle cx="60" cy="60" r="3.2"/><circle cx="74" cy="60" r="3.2"/><circle cx="46" cy="76" r="3.2"/><circle cx="60" cy="76" r="3.2"/><circle cx="74" cy="76" r="3.2"/><circle cx="46" cy="92" r="3.2"/><circle cx="60" cy="92" r="3.2"/><circle cx="74" cy="92" r="3.2"/></g></g>`),
  merken: svg('merken', `<g class="pico-float"><rect x="14" y="34" width="28" height="36" rx="5"/><rect x="46" y="24" width="28" height="46" rx="5" stroke="#e7a33e"/><rect x="78" y="34" width="28" height="36" rx="5"/><path d="M22 84h12M54 84h12M86 84h12"/></g>`),
  gids: svg('gids', `<g class="pico-float"><path d="M60 30C50 20 30 20 22 30v60c12-8 26-8 38 2 12-10 26-10 38-2V30c-8-10-28-10-38 0z"/><path d="M60 30v62"/></g>`),
};

// Specifiekere trefwoorden eerst. De kop (en als die niets raakt, de rest van de sectie) bepaalt het icoon.
const REGELS = [
  [/subsidie|\bisde\b/, 'subsidie'],
  [/lening|warmtefonds|spaarvarken/, 'lening'],
  [/warmtepomp/, 'warmtepomp'],
  [/isolatie|spouw|gevelisol|dakisol|vloerisol/, 'isolatie'],
  [/stekker|stopcontact/, 'stekker'],
  [/veilig|brand|rookmelder/, 'veilig'],
  [/\bbtw\b/, 'btw'],
  [/dynamisch/, 'contract'],
  [/teruglever/, 'teruglever'],
  [/2027|salder/, 'saldering'],
  [/zonnepan/, 'zon'],
  [/rekentool|\breken/, 'reken'],
  [/terugverdien|formule/, 'klok'],
  [/kosten|\bprijs|wat kost|\bkost\b/, 'kosten'],
  [/capaciteit|\bkwh\b|accu|batterij/, 'accu'],
  [/stap|volgorde/, 'stappen'],
  [/merk/, 'merken'],
  [/gids/, 'gids'],
  [/contract/, 'contract'],
];

const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

/** Sleutel van het pictogram bij een kop (of langere tekst). Altijd een bestaande sleutel. */
export function icoonNaam(tekst) {
  const t = norm(tekst);
  for (const [re, naam] of REGELS) if (re.test(t)) return naam;
  return 'algemeen';
}

export function pictogram(naam) {
  return PICOS[naam] || PICOS.algemeen;
}

function takeElement(html, start) {
  const gt = html.indexOf('>', start);
  const open = html.slice(start, gt + 1);
  const tag = (open.match(/^<([a-z0-9]+)/i) || [])[1];
  if (!tag) return null;
  const re = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'gi');
  re.lastIndex = gt + 1;
  let depth = 1;
  let m;
  while ((m = re.exec(html))) {
    if (m[0][1] === '/') depth--;
    else depth++;
    if (depth === 0) return { open, tag, inner: html.slice(gt + 1, m.index), end: m.index + m[0].length };
  }
  return null;
}

function rebuild(el) {
  const h2m = el.inner.match(/<h2\b[^>]*>[\s\S]*?<\/h2>/);
  const h2 = h2m ? h2m[0] : '';
  const titel = h2.replace(/<[^>]+>/g, ' ');
  const rest = h2m ? (el.inner.slice(0, h2m.index) + el.inner.slice(h2m.index + h2.length)) : el.inner;
  const naam = icoonNaam(titel.trim() ? titel : rest);
  const ico = `<div class="split-ico" aria-hidden="true">${pictogram(naam)}</div>`;
  return `${el.open}<div class="split-kop">${h2}${ico}</div><div class="split-body">${rest}</div></${el.tag}>`;
}

/** Zet in elke .split-txt een pictogram onder (desktop) of naast (mobiel) de h2. Idempotent. */
export function metSplitIcoon(html) {
  let out = '';
  let i = 0;
  const re = /class="[^"]*\bsplit-txt\b[^"]*"/g;
  let m;
  while ((m = re.exec(html))) {
    const tagStart = html.lastIndexOf('<', m.index);
    if (tagStart < i) continue;
    const el = takeElement(html, tagStart);
    if (!el) break;
    out += html.slice(i, tagStart);
    out += el.inner.includes('class="split-ico"') ? html.slice(tagStart, el.end) : rebuild(el);
    i = el.end;
    re.lastIndex = el.end;
  }
  return out + html.slice(i);
}
