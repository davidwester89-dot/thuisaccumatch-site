import { existsSync } from 'node:fs';
// Welk beeld hoort bij welke pagina (zie aankleding.mjs). De eerste regel die past, telt. Beelden: src/assets/img/kop/<naam>.webp en <naam>-k.webp.
// Nieuwe pagina's en blogs krijgen vanzelf een beeld via de woorden in het adres; wil je iets anders, zet dan een regel bovenaan.
// Merken en modellen krijgen de foto van de fabrikant (Dave 28-12: "Veel dezelfde afbeeldingen in de vergelijker. Gebruik fabrikant foto's.").
// Nieuw merk: foto-<adres van de merkpagina>.webp (product) of scene-<...>.webp (sfeer) erbij zetten, elk ook als -k.
const er = (n) => existsSync(`src/assets/img/kop/${n}-k.webp`);
const merk = (pad) => pad.split('/').filter(Boolean).pop();
const fotoVan = (m) => (er(`foto-${m}`) ? `foto-${m}` : `scene-${m}`);
export const REGELS = [
  [/^\/$/, null],
  [/^\/merken\/[^/]+\/$/, (pad) => fotoVan(merk(pad))], [/^\/merken\/$/, 'foto-anker-solix+foto-homewizard+foto-sessy+foto-solaredge'], [/^\/vergelijken\/$/, 'foto-huawei+foto-byd+foto-sessy'],
  [/stekkerbatterij-of-vaste/, 'foto-homewizard+foto-byd'], [/anker/, 'scene-anker-solix'], [/homewizard/, 'scene-homewizard'], [/zendure/, 'foto-zendure'], [/marstek/, 'foto-marstek'],
  [/enphase/, 'foto-enphase'], [/victron/, 'foto-victron'], [/sigenergy/, 'foto-sigenergy'], [/einde-salderen-berekenen/, 'rekenen'], [/^\/terugleverkosten/, 'zon'], [/kopen-voor-of-na/, 'jaar2027'],
  [/^\/blog\/$/, 'blog'], [/^\/gidsen\/$/, 'gidsen'], [/^\/contact\//, 'contact'], [/^\/privacy\//, 'privacy'], [/voorwaarden/, 'privacy'],
  [/^\/over\//, 'huis'], [/keuzehulp/, 'stekkervast'], [/^\/vergelijken\//, 'vergelijken'], [/^\/rekentools\//, 'rekenen'],
  [/stekkerbatterij-of-vaste/, 'stekkervast'], [/homewizard|anker|zendure|marstek|stekker|plug-in/, 'stekker'],
  [/20-kwh/, 'k20'], [/15-kwh/, 'k15'], [/10-kwh/, 'k10'], [/5-kwh/, 'k5'],
  [/capaciteit/, 'k15'], [/btw|subsidie/, 'btw'], [/veilig/, 'veilig'], [/noodstroom/, 'nood'], [/warmtepomp/, 'warmtepomp'],
  [/installe/, 'installeren'], [/offerte/, 'offerte'], [/terugverdien|rendabel/, 'terug'],
  [/dynamisch|zonder-zonnepanelen/, 'dynamisch'], [/salder|terugleverkosten|2027/, 'saldering'], [/zonnepanelen|zonnestroom/, 'zon'],
  [/kosten|prijs/, 'kosten'], [/enphase|victron/, 'k10'], [/byd|solaredge|huawei|sigenergy/, 'k15'], [/^\/merken\//, 'merk'], [/^\//, 'merk'],
];
// Groot beeld halverwege een lang artikel (vóór het derde kopje).
export const MIDDEN = [
  [/^\/merken\/zonneplan\/$/, 'scene-zonneplan-schuur'], [/^\/merken\/[^/]+\/$/, (pad) => `scene-${merk(pad)}`], [/anker/, 'foto-anker-solix'], [/homewizard/, 'foto-homewizard'],
  [/zendure/, 'scene-zendure'], [/victron/, 'scene-victron'], [/sigenergy/, 'scene-sigenergy'], [/laten-installeren/, 'scene-sessy'], [/15-kwh/, 'scene-huawei'], [/20-kwh/, 'scene-solaredge'], [/10-kwh/, 'scene-byd'],
  [/^\/(vergelijken|privacy|over|offerte|onderzoek|merken)/, null],
  [/homewizard|anker|zendure|marstek/, 'zon'], [/kwh/, 'huis'], [/enphase|sigenergy|victron/, 'installeren'], [/btw|subsidie/, 'offerte'],
  [/dynamisch/, 'rekenen'], [/salder|terugleverkosten|2027/, 'huis'], [/warmtepomp/, 'zon'], [/kosten/, 'offerte'], [/terugverdien/, 'zon'],
  [/veilig/, 'installeren'], [/stekker/, 'huis'], [/^\//, 'kosten'],
];
export const SLOT = {
  overslaan: /^\/(offerte|privacy)\//,
  beeld: (pad) => (/keuzehulp|over/.test(pad) ? 'offerte' : 'huis'),
  blok: (pad, base) => (/keuzehulp/.test(pad)
    ? { kop: 'Wat kost het bij jou thuis?', zin: 'Vraag gratis offertes aan voor een thuisaccu en vergelijk ze rustig.', knop: `<a class="btn" href="${base}/offerte/" data-lead="thuisaccu" data-pos="slot">Offertes vergelijken</a>` }
    : { kop: 'Welke thuisaccu past bij jou?', zin: 'Een paar vragen over je huis en je verbruik, en je weet of een stekkerbatterij of een vaste accu bij je past.', knop: `<a class="btn" href="${base}/thuisaccu-keuzehulp/" data-cta="match">Doe de keuzehulp</a>` }),
};
export const KAART_OVERSLAAN = /^$/; // pagina's waar kaarten geen beeld krijgen
// Extra stap voor deze site: in de merkenlijst en de vergelijkingstabel staat bij elk merk de foto van de fabrikant.
const A = '<!--a-->', Z = '<!--/a-->';
export const EIGEN = {
  na(html, pad, beeld) {
    const plaat = (m, klas) => (er(fotoVan(m)) ? `${A}<span class="${klas}">${beeld(fotoVan(m), { klein: true })}</span>${Z}` : '');
    if (pad === '/merken/') html = html.split(/(?=<li class="pcard)/).map((k) => { const m = k.startsWith('<li class="pcard') && k.match(/<h2><a href="\/merken\/([^/"]+)\//); return m ? k.replace(/^<li[^>]*>/, (t) => t + plaat(m[1], 'pc-foto')) : k; }).join('');
    if (pad === '/vergelijken/') html = html.replace(/<th scope="row">(?=<span class="rowlogo">[\s\S]*?<a href="\/merken\/([^/"]+)\/)/g, (t, m) => t + plaat(m, 'rijfoto'));
    return html;
  },
};
