import { SITE, esc, ORG, AUTHOR, fmtDate } from './layout.mjs';
import { AUTEUR } from './auteurs.mjs';
import { MERKEN, CHECKED, FEATURES, STERK_IN } from './lib/merken.js';
import { GROEPEN, PUNTEN, IDS_PUNTEN, score, waardeTekst } from './lib/checklist.js';
import { BRON } from './lib/kosten.js';
import { knop, PARTNERLINKS } from './lib/partnerlinks.js';
import { logoImg } from './lib/logos.js';
export { logoImg };
export const M = MERKEN;
export const DATE = '2026-10-18';
export const by = (d = DATE) => `<p class="src">Door ${AUTEUR} · ${fmtDate(d)}</p>`;
export const bron = (...lists) => {
  const all = lists.flat();
  const seen = new Set();
  const uniq = all.filter(([, u]) => (seen.has(u) ? false : seen.add(u)));
  return `<p class="src bronregel">Bronnen: ${uniq.map(([t, u]) => `<a href="${u}" rel="noopener">${esc(t)}</a>`).join(' · ')}</p>`;
};
/** Bron uit kosten.js als [naam, url]. */
export const B = (...ids) => ids.map((k) => [BRON[k].naam, BRON[k].url]);
/** Bronnen van de checklist van één of meer merken (unieke URL's). */
export const featureBronnen = (...ids) => ids.flatMap((id) => [...new Set(Object.values(FEATURES[id]).map((f) => f.s).filter(Boolean))].map((u) => [`${M[id].naam}: ${bronTekst(u)}`, u]));
/** Leesbare linkteksten voor bron-URL's zonder bruikbare slug (titel van de pagina zelf, gecontroleerd 20-10-2026). */
const BRONTITEL = {
  'https://marketing.solaredge.com/nl/dynamisch-tarief': 'SolarEdge ONE, modus Dynamisch Tarief (solaredge.com)',
};
/** Linktekst van een bron: vaste titel uit BRONTITEL, anders paginatitel uit de URL als die leesbaar is (3+ woorden), anders domein + pad. */
export function bronTekst(u) {
  if (BRONTITEL[u]) return BRONTITEL[u];
  const url = new URL(u); const host = url.hostname.replace(/^www\./, '');
  const slug = decodeURIComponent(url.pathname.replace(/\/$/, '').split('/').pop() || '').replace(/\.html?$/, '').replace(/^\d+-/, '');
  if (slug.split('-').length >= 3) return `${slug.charAt(0).toUpperCase()}${slug.slice(1).replace(/-/g, ' ')} (${host})`;
  return `${host}${url.pathname.replace(/\/$/, '')}`;
}
export const matchCta = (t = 'Twijfel je nog?') => `<div class="cta"><h2>${t}</h2><p>Zes vragen over je zonnepanelen, verbruik, contract en budget. Je krijgt een advies (geen accu, stekkerbatterij of vaste thuisaccu), de capaciteit, de terugverdientijd en de merken die passen.</p><a class="btn" href="/thuisaccu-keuzehulp/" data-cta="match">Start de keuzehulp</a></div>`;
export const article = ({ path, title, h1, description, og, parents, date = DATE, faq, schemaType = 'Article' }) => ({
  path, title, h1, crumb: h1, description, og, parents, ogType: 'article', lastmod: date,
  article: { date, updated: date }, stamp: { checked: CHECKED },
  schema: [
    { '@context': 'https://schema.org', '@type': schemaType, headline: h1, description, mainEntityOfPage: SITE.domain + path, image: `${SITE.domain}/og/${og}.png`, datePublished: date, dateModified: date, author: AUTHOR, publisher: ORG, inLanguage: 'nl' },
    ...(faq ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) }] : []),
  ],
});
export const faqHtml = (faq) => `<h2>Veelgestelde vragen</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}`;
export const eur = (n) => '€ ' + Math.round(n).toLocaleString('nl-NL');

// ---- Checklist-weergave ----
const VCLS = { ja: 'ja', deels: 'deels', nee: 'nee' };
export const fv = (f, note = true) => `<span class="fv ${VCLS[f?.v] || 'nv'}">${waardeTekst(f?.v)}</span>${note && f?.t ? `<span class="fnote">${esc(f.t)}</span>` : ''}`;
/** Tabel met alle 10 punten voor één merk. */
export const checklistTable = (id) => `<div class="table-wrap"><table class="data side"><thead><tr><th scope="col">Checklistpunt</th><th scope="col"><span class="thlogo">${logoImg(id, { maat: 'sm' })}</span></th></tr></thead><tbody>${GROEPEN.map((g) => `<tr><th colspan="2" scope="colgroup" style="background:var(--sand)">${esc(g.naam)}</th></tr>${g.punten.map((k) => `<tr><th scope="row">${esc(PUNTEN[k].lang)}</th><td>${fv(FEATURES[id][k])}${FEATURES[id][k].s ? ` <a class="src" href="${FEATURES[id][k].s}" rel="noopener">bron<span class="sr-only"> ${esc(PUNTEN[k].kort)}</span></a>` : ''}</td></tr>`).join('')}`).join('')}</tbody></table></div>`;

export const aanbodTekst = (id) => (M[id].soort === 'stekker' ? 'Stekkerbatterij' : 'Vaste thuisaccu') + (FEATURES[id].groot.t ? ` · ${FEATURES[id].groot.t}` : '');

// ---- Merkkaart (overzicht, home) ----
// Partners eerst (Dave 2-12-2026): merken met goedgekeurde partnerlink bovenaan in overzichten, met de tag Partner en een
// groen vinkje. De keuzehulp en de checklist lezen dit niet.
export const isPartner = (id) => !!PARTNERLINKS[id] && !!MERKEN[id];
export const peerst = (ids) => [...ids.filter(isPartner), ...ids.filter((id) => !isPartner(id))];
export const PTAG = '<span class="ptag">Partner<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 10.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
export const ptag = (id) => (isPartner(id) ? PTAG : '');
export function pcard(id, { rank, level = 'h2', pos = 'lijst' } = {}) {
  const p = M[id]; const f = FEATURES[id];
  const facts = [['Soort', esc(M[id].soort === 'stekker' ? 'Stekkerbatterij' : 'Vaste thuisaccu')], ['Capaciteit', esc(f.groot.t || 'Niet vermeld')], ['LFP-cellen', fv(f.lfp, false)], ['Garantie 10 jaar', fv(f.garantie, false)], ['Prijs openbaar', fv(f.prijs, false)]];
  return `<li class="pcard" data-id="${id}"><div class="pc-head">${rank ? `<span class="pc-rank">${rank}.</span>` : ''}<span class="pc-logo">${logoImg(id, { maat: 'md' })}</span><span><span class="tag best">${esc(STERK_IN[id])}</span></span><${level}><a href="/merken/${p.slug}/">${esc(p.naam)}</a>${ptag(id)}</${level}><p class="pc-kort">${esc(p.kort)}</p></div>
<ul class="pc-facts">${facts.map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`).join('')}</ul>
<div class="pc-pm"><div><p class="lbl ok">Sterk</p><ul>${p.plus.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><p class="lbl warn">Let op</p><ul>${p.min.slice(0, 2).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
<div class="pc-cta"><a class="btn sm" href="/merken/${p.slug}/">Alles over ${esc(p.naam)}</a>${knop(id, pos, 'btn ghost sm')}</div></li>`;
}

/** Vergelijkingstabel: rij per merk, kolom per checklistpunt. Data-attributen voor de filters. */
export function matrix(ids) {
  const head = `<tr><th scope="col">Merk</th>${IDS_PUNTEN.map((k) => `<th scope="col">${esc(PUNTEN[k].kort)}</th>`).join('')}</tr>`;
  const rows = ids.map((id) => {
    const f = FEATURES[id];
    const data = IDS_PUNTEN.map((k) => `data-${k}="${f[k].v || 'nv'}"`).join(' ');
    return `<tr data-id="${id}" data-naam="${esc(M[id].naam)}" data-score="${score(id).totaal}" ${data}><th scope="row"><span class="rowlogo">${logoImg(id, { maat: 'sm' })}</span><a href="/merken/${M[id].slug}/">${esc(M[id].naam)}</a>${ptag(id)}<span class="fnote">${esc(STERK_IN[id])}</span></th>${IDS_PUNTEN.map((k) => `<td data-l="${esc(PUNTEN[k].lang)}">${fv(f[k])}</td>`).join('')}</tr>`;
  }).join('');
  return `<p class="scrollhint mx">Veeg opzij voor alle kolommen →</p><div class="table-wrap"><table class="data matrix stack" id="matrix"><caption class="sr-only">Alle merken naast elkaar: checklist</caption><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
}

export const methodBox = (h = 'h2') => `<section class="method" id="methode"><${h}>Zo vergelijken we</${h}><ol><li><strong>Alleen wat het merk zelf zegt.</strong> Elk checklistpunt komt van de eigen site, het datasheet of het garantiedocument van het merk, met link naar de bron. Stroomprijzen komen van het CBS, regels over salderen van de Rijksoverheid en de ACM.</li><li><strong>Vaste checklist van 10 punten.</strong> We kijken per punt of het merk het zelf noemt: ja, deels, nee of niet vermeld. Geen oordeel over kwaliteit en geen review.</li><li><strong>De keuzehulp is eerlijk.</strong> In overzichten staan partners bovenaan, met de tag Partner. Daarna meeste checklistpunten die het merk noemt, dan naam (A-Z). In het advies van de keuzehulp tellen partnerlinks en offertepartners nooit mee.</li></ol><p class="src">Door ${AUTEUR} · Gegevens gecontroleerd op ${fmtDate(CHECKED)}</p></section>`;
