// Welk beeld hoort bij welke pagina (zie aankleding.mjs). De eerste regel die past, telt. Beelden: src/assets/img/kop/<naam>.webp en <naam>-k.webp.
// Nieuwe pagina's en blogs krijgen vanzelf een beeld via de woorden in het adres; wil je iets anders, zet dan een regel bovenaan.
export const REGELS = [
  [/^\/$/, null],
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
export const EIGEN = {}; // na(html, pad, beeld): extra stap voor deze site
