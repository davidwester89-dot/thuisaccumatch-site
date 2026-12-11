// Goedgekeurde partnerlinks per merk-id. Alleen invullen na goedkeuring (SC + MM) en akkoord Dave.
// De keuzehulp en de checklist lezen dit bestand NOOIT: geen invloed op advies, score of volgorde.
import { MERKEN } from './merken.js';
export const PARTNERLINKS = {
  // Dave 3-12-2026: partnerlinks landen op het product uit de tekst (Impact ?u= / Daisycon deeplink-li, getest 3-12).
  anker: 'https://ankersolixnl.sjv.io/AgOYVR?u=https%3A%2F%2Fwww.ankersolix.com%2Fnl%2Fproducts%2Fa17c5', // Solarbank 3 E2700 Pro
  // Daisycon 18407, media TAM 439450. Merk: knop()/uitgaand() gebruiken deze link.
  homewizard: 'https://partner.homewizard.com/c/?si=18407&li=1795784&wi=439450&ws=&dl=nl%2Fplug-in-battery%2F', // Plug-In Battery
  // NextEnergy (Daisycon 17689) weg 3-12-2026: campagne gestopt, link stuurde door naar manymorestores.com.
  // Daisycon 16978, media TAM 439450. Geen merk in de vergelijking.
  frankenergie: 'https://jf79.net/c/?si=16978&li=1731992&wi=439450&ws=&dl=nl%2Fdynamisch-energiecontract', // alleen in context dynamisch contract
  // Daisycon 924, media TAM 439450. Geen merk in de vergelijking.
  energiedirect: 'https://lt45.net/c/?si=924&li=55221&wi=439450&ws=&dl=energie%2Fenergiecontract%2Fdynamisch', // alleen in context dynamisch contract
  // Daisycon 9787, media TAM 439450 (goedgekeurd, 5-12-2026). Deeplink naar dynamisch contract. Geen merk in de vergelijking.
  essent: 'https://lt45.net/c/?si=9787&li=1437653&wi=439450&ws=&dl=energie%2Fenergiecontract%2Fdynamisch',
  // Daisycon 20779 (Zendure NL), media TAM 439450, deeplink getest 7-12-2026. Productpartner: geen merk in de vergelijking.
  zendure: 'https://glp8.net/c/?si=20779&li=1881195&wi=439450&ws=&dl=products%2Fzendure-solarflow-2400-ac-plus', // SolarFlow 2400 AC+
};

/** Productpartners: partner met een productpagina, maar (nog) geen merk in de vergelijking of keuzehulp. */
export const PRODUCT_PARTNERS = {
  zendure: { naam: 'Zendure', product: 'Zendure SolarFlow 2400 AC+', usp: 'Stekkerbatterij van 2,4 kWh, uit te breiden tot 16,8 kWh. Werkt met je bestaande zonnepanelen.' },
  // 10-12-2026: alleen voor de productkaart in het Anker-blog; Anker blijft gewoon merk in vergelijking en keuzehulp.
  // 11-12-2026: alleen voor de productkaart in het HomeWizard-blog; HomeWizard blijft gewoon merk in vergelijking en keuzehulp.
  homewizard: { naam: 'HomeWizard', product: 'HomeWizard Plug-In Battery', usp: 'Thuisbatterij van 2,7 kWh met stekker. Zelf aansluiten, uit te breiden tot 10,8 kWh.' },
  anker: { naam: 'Anker SOLIX', product: 'Anker SOLIX Solarbank 3 E2700 Pro', usp: 'Stekkerbatterij van 2,7 kWh, uit te breiden tot ruim 16 kWh. Zonnepanelen direct aansluiten kan.' },
};
/** Knop naar de productpagina van een productpartner (rel sponsored, geen zichtbaar label). */
export function productKnop(id, pos, tekst, cls = 'btn') {
  const href = PARTNERLINKS[id];
  if (!href || !PRODUCT_PARTNERS[id]) throw new Error('Geen productpartner ' + id);
  return `<a class="${cls}" href="${href}" rel="sponsored nofollow noopener" target="_blank" data-vendor="${id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${id}">${tekst || 'Bekijk de ' + PRODUCT_PARTNERS[id].product}</a>`;
}
/** Productkaart: één knop (productnaam, met merklogo) + partnertag + korte omschrijving eronder. */
export function productKaart(id, pos, ptag = '') {
  const p = PRODUCT_PARTNERS[id];
  return `<div class="out ekaarten"><div class="ekaart">${productKnop(id, pos, 'Bekijk de ' + p.product, 'btn sm')}<p class="ekaart-usp">${p.usp}${ptag}</p></div></div>`;
}

/** Uitgaande link: partnerlink (rel sponsored nofollow, zonder zichtbaar label) als die er is, anders de officiële site. */
export function uitgaand(id, partnerlinks = PARTNERLINKS) {
  const p = MERKEN[id];
  if (!p) throw new Error('Onbekend merk ' + id);
  const pl = partnerlinks[id];
  return pl ? { href: pl, rel: 'sponsored nofollow noopener', partner: true, naam: p.naam } : { href: p.url, rel: 'noopener', partner: false, naam: p.naam };
}

/** Gewone bronlink (rel=noopener), geen knop/CTA/sponsored/target/ref. */
export function bronlink(id) {
  const p = MERKEN[id];
  if (!p) throw new Error('Onbekend merk ' + id);
  return `<a href="${p.url}" rel="noopener">Bron: ${p.naam}</a>`;
}

/** Knop naar het merk. Partnerlink: rel sponsored nofollow noopener, geen zichtbaar label (uitleg in de FAQ).
 * Geen betaalde route (niet in PARTNERLINKS): gewone bronlink, nooit btn/CTA/sponsored/target/ref/utm. */
export function knop(id, pos, cls = 'btn', partnerlinks = PARTNERLINKS) {
  const o = uitgaand(id, partnerlinks);
  if (!o.partner) return bronlink(id);
  return `<a class="${cls}" href="${o.href}" rel="${o.rel}" target="_blank" data-vendor="${id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${id}">Naar de site van ${o.naam}</a>`;
}


/** Redactionele partnerlink (geen merken-knop, geen zichtbaar label). Alleen voor id's die niet in MERKEN staan. */
export function redactiePartner(id, pos, tekst) {
  const href = PARTNERLINKS[id];
  if (!href) throw new Error('Geen goedgekeurde partnerlink voor ' + id);
  if (MERKEN[id]) throw new Error('Merk ' + id + ' hoort bij knop(), niet bij redactiePartner()');
  return `<a href="${href}" rel="sponsored nofollow noopener" target="_blank" data-vendor="${id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${id}">${tekst}</a>`;
}

/** Energiecontracten (dynamisch) als kaarten met partnertag, alfabetisch op naam. Alleen goedgekeurde Daisycon-partners. */
export const ENERGIE_CONTRACTEN = [
  { id: 'energiedirect', naam: 'energiedirect', usp: 'Dynamisch, vast of variabel stroomcontract' },
  { id: 'essent', naam: 'Essent', usp: 'Dynamisch contract met app en prijzen per kwartier' },
  { id: 'frankenergie', naam: 'Frank Energie', usp: 'App met actuele prijzen en slim sturen van je batterij' },
];
export function energieKaarten(pos, ptag = '') {
  return `<div class="out ekaarten">${ENERGIE_CONTRACTEN.map((p) => `<div class="ekaart"><a class="btn sm" href="${PARTNERLINKS[p.id]}" rel="sponsored nofollow noopener" target="_blank" data-vendor="${p.id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${p.id}">Bekijk ${p.naam}</a><p class="ekaart-usp">${p.usp}${ptag}</p></div>`).join('')}</div>`;
}

// Partnerzin: geen label per knop, maar precies één korte zin direct na elk blok waarin een partnerlink staat
// (rel sponsored). Werkt automatisch: staat er geen partnerlink in een blok, dan komt er ook geen zin.
export const PARTNER_NOOT = 'Sommige links zijn partnerlinks.';
export const NOOT_HTML = `<p class="pnoot">${PARTNER_NOOT}</p>`;
const SPONSORED = /<a\s[^>]*rel="[^"]*\bsponsored\b/;
/** Eén blok als string: de zin erachter als er een partnerlink in staat. */
export const metNoot = (html) => (SPONSORED.test(html) ? html + NOOT_HTML : html);
/** Blokken (op class) met knoppen of links naar aanbieders. Het buitenste blok telt; binnen een blok komt geen tweede zin. */
export const BLOKKEN = ['plist', 'out', 'pc-cta'];
/** Begin en eind van elk blok in html (buitenste eerst), en of er een partnerlink in staat. kaal = ook <p>, <ul>, <ol> zonder class. */
export function partnerBlokken(html, { blokken = BLOKKEN, kaal = false } = {}) {
  const cls = `<(div|ol|ul|p|aside|section)\\s[^>]*class="(?:[^"]*\\s)?(?:${blokken.join('|')})(?:\\s[^"]*)?"[^>]*>`;
  const re = new RegExp(kaal ? `${cls}|<(p|ul|ol)>` : cls, 'g');
  const res = []; let m;
  while ((m = re.exec(html))) {
    const tag = m[1] || m[2];
    const t = new RegExp(`<${tag}\\b|</${tag}>`, 'g'); t.lastIndex = m.index;
    let d = 0, eind = -1, x;
    while ((x = t.exec(html))) { if (x[0][1] === '/') { if (--d === 0) { eind = x.index + x[0].length; break; } } else d++; }
    if (eind < 0) continue;
    res.push({ start: m.index, end: eind, partner: SPONSORED.test(html.slice(m.index, eind)) });
    re.lastIndex = eind;
  }
  return res;
}
/** Hele pagina: precies één zin direct na elk blok met een partnerlink. */
export function partnerNoten(html, opts) {
  let out = '', i = 0;
  for (const b of partnerBlokken(html, opts)) if (b.partner && !html.startsWith(NOOT_HTML, b.end)) { out += html.slice(i, b.end) + NOOT_HTML; i = b.end; }
  return out + html.slice(i);
}

// Amazon.nl (Amazon Associates, store-ID matchcheck-21, 2-12-2026). Alleen producten die op amazon.nl te koop zijn (ASIN gecontroleerd),
// zonder Amazon-prijzen of -afbeeldingen (die mogen alleen via de API). Verplichte zin van het programma onder elk blok.
// Amazon telt nooit mee in de checklist, de volgorde of het advies; het blok staat los van de merkknoppen.
export const AMAZON_TAG = 'matchcheck-21';
export const AMAZON_NOOT = 'Partnerlink. Als Amazon-partner verdienen wij aan in aanmerking komende aankopen; dat verandert ons advies niet.';
export const AMAZON = {
  B0F66YQJGW: 'Anker SOLIX Solarbank 3 E2700 Pro (2,688 kWh)', // verkoper AnkerDirect, gecontroleerd 2-12-2026
  B0D1CSMQ67: 'HomeWizard P1 Meter (wifi)', // gecontroleerd 2-12-2026
};
export const amazonUrl = (asin) => `https://www.amazon.nl/dp/${asin}?tag=${AMAZON_TAG}`;
/** Blok met Amazon.nl-productlinks (rel sponsored nofollow) en de verplichte Amazon-zin. */
export function amazonBlok(asins, pos) {
  for (const a of asins) if (!AMAZON[a]) throw new Error('Onbekende ASIN ' + a);
  const links = asins.map((a) => `<a href="${amazonUrl(a)}" rel="sponsored nofollow noopener" target="_blank" data-vendor="amazon" data-pos="${pos}" data-cta="outbound" data-partner-slot="amazon">${AMAZON[a]}</a>`).join(' · ');
  return `<div class="amz"><p><strong>Ook te koop bij Amazon.nl:</strong> ${links}</p><p class="pnoot">${AMAZON_NOOT}</p></div>`;
}
