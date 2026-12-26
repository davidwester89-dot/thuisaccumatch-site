// Audit 6-12-2026: Nederland zoekt op "thuisbatterij" (Google Trends 8-14x "thuisaccu").
// Title, H1, meta en eerste alinea zetten "thuisbatterij" voorop; "thuisaccu" blijft als synoniem. URL's blijven.
export const TB_UPD = '2026-12-06';
const S = ' | ThuisaccuMatch';
export const TB = {
  '/': { title: 'Thuisbatterij kiezen: keuzehulp en kosten' + S, h1: 'Thuisbatterij kiezen? Reken eerst.', ogTitle: 'ThuisaccuMatch: past een thuisbatterij bij jou?',
    description: 'Past een thuisbatterij (thuisaccu) bij jou? Doe de keuzehulp, vergelijk 7 merken op een vaste checklist en reken uit wat hij oplevert als salderen stopt.',
    lead: [['Is een thuisaccu dan slim', 'Is een thuisbatterij (ook wel thuisaccu) dan slim']] },
  '/thuisaccu-kosten/': { title: 'Thuisbatterij kosten 2026: thuisaccu prijs per kWh en merk', h1: 'Wat kost een thuisbatterij in 2026?',
    description: 'Wat kost een thuisbatterij? Van € 1.095 met stekker tot € 9.400 voor 15 kWh. Prijs per merk en per kWh, installatie, btw en waarom er geen subsidie is.',
    lead: [['Een thuisaccu kost bij', 'Een thuisbatterij, ook wel thuisaccu, kost bij']] },
  '/vergelijken/': { title: 'Beste thuisbatterij 2026? 7 merken vergeleken op prijs', h1: 'Thuisbatterijen vergelijken: 7 merken op checklist en prijs',
    description: 'Welke thuisbatterij is de beste voor jou? Zeven merken in één tabel op checklist en prijs: stekker of vast, noodstroom, LFP en garantie.',
    lead: [['Zeven merken op 10 vaste punten.', 'Zeven merken thuisbatterij (thuisaccu) op 10 vaste punten.']] },
  '/thuisaccu-keuzehulp/': { title: 'Keuzehulp thuisbatterij: welke past bij jou?', h1: 'Past een thuisbatterij bij jou?',
    description: 'Zes vragen over je zonnepanelen, verbruik, contract en budget. Advies: geen thuisbatterij, een stekkerbatterij of een vaste, met capaciteit en merken.',
    lead: [['of een thuisaccu zin heeft', 'of een thuisbatterij (thuisaccu) zin heeft']] },
  '/merken/': { title: 'Thuisbatterij merken 2026: 7 merken op een rij', h1: 'Alle thuisbatterijmerken op een rij',
    description: 'Thuisbatterijen van Anker SOLIX, HomeWizard, Sessy, Zonneplan, Huawei, SolarEdge en BYD: aanbod, checklist met bron en de prijs als die openbaar is.',
    lead: [['in Nederland thuisaccu’s leveren', 'in Nederland thuisbatterijen (thuisaccu’s) leveren']] },
  '/merken/sessy/': { title: 'Sessy thuisaccu 2026: prijs thuisbatterij 5, 10 en 15 kWh', h1: 'Sessy thuisaccu: prijs, capaciteit en voor wie hij past',
    description: 'Sessy thuisaccu (thuisbatterij) van 5, 10 of 15 kWh. Adviesprijzen van € 3.550 tot € 9.400, checklist van 10 punten met bron en voor wie hij past.' },
  '/merken/zonneplan/': { title: 'Zonneplan thuisbatterij 2026: prijs, capaciteit en voor wie', h1: 'Zonneplan thuisbatterij: aanbod, prijs en voor wie hij past',
    description: 'Zonneplan thuisbatterij van 10 tot 35 kWh, vast aangesloten. Prijs, checklist van 10 punten met bron, sterke punten en voor wie hij past.' },
  '/merken/homewizard/': { title: 'HomeWizard thuisbatterij 2026: prijs, stekker en capaciteit', h1: 'HomeWizard thuisbatterij: aanbod, prijs en voor wie hij past',
    description: 'HomeWizard thuisbatterij met stekker: 4 batterijen, samen 10,8 kWh. Prijs, checklist van 10 punten met bron, sterke punten en voor wie hij past.' },
  '/merken/anker-solix/': { h1: 'Anker SOLIX thuisbatterij: Solarbank-modellen, prijs en voor wie' },
  '/merken/huawei/': { title: 'Huawei thuisbatterij 2026: LUNA2000, capaciteit en voor wie', h1: 'Huawei thuisbatterij: aanbod, checklist en voor wie hij past',
    description: 'Huawei thuisbatterij LUNA2000, vast aangesloten, van 5 tot 20,7 kWh. Checklist van 10 punten met bron, sterke punten en voor wie hij past.' },
  '/merken/solaredge/': { title: 'SolarEdge thuisbatterij 2026: capaciteit en voor wie', h1: 'SolarEdge thuisbatterij: aanbod, checklist en voor wie hij past',
    description: 'SolarEdge thuisbatterij, vast aangesloten: tot 23 kWh (3-fase) of 29,1 kWh (1-fase). Checklist van 10 punten met bron en voor wie hij past.' },
  '/merken/byd/': { title: 'BYD thuisbatterij 2026: capaciteit, checklist en voor wie', h1: 'BYD thuisbatterij: aanbod, checklist en voor wie hij past',
    description: 'BYD thuisbatterij, vast aangesloten: tot 12,8 kWh, drie parallel tot 38,4 kWh. Checklist van 10 punten met bron, sterke punten en voor wie hij past.' },
  '/thuisaccu-terugverdientijd/': { h1: 'Verdien je een thuisbatterij terug?',
    description: 'Verdien je een thuisbatterij terug? Prijs gedeeld door je jaarlijkse besparing. Voorbeeld met 10 zonnepanelen: 2,7 kWh in 8,8 jaar, 5 kWh in 15,4 jaar.',
    lead: [['een thuisaccu kost vooral geld', 'een thuisbatterij (thuisaccu) kost vooral geld']] },
  '/stekkerbatterij-of-vaste-thuisaccu/': { title: 'Thuisbatterij met stekker of vast: de verschillen', h1: 'Thuisbatterij met stekker of vast aangesloten?',
    description: 'Een thuisbatterij met stekker sluit je zelf aan, een vaste laat je plaatsen. Verschillen in capaciteit, vermogen, veiligheid, prijs en AC- of DC-koppeling.',
    lead: [['twee soorten thuisaccu\'s', 'twee soorten thuisbatterijen (thuisaccu\'s)']] },
  '/thuisaccu-dynamisch-energiecontract/': { title: 'Thuisbatterij met dynamisch contract: zo werkt het', h1: 'Thuisbatterij met een dynamisch energiecontract',
    description: 'Met een dynamisch contract laadt je thuisbatterij als stroom goedkoop is en ontlaadt hij als stroom duur is. Hoe het werkt, de risico’s en de btw.',
    lead: [['Een thuisaccu kan dan', 'Een thuisbatterij (thuisaccu) kan dan']] },
  '/btw-thuisaccu/': { title: 'Btw op een thuisbatterij: 21%, en wanneer je hem terugkrijgt', h1: 'Btw op een thuisbatterij terugvragen',
    description: 'Op een thuisbatterij betaal je 21% btw, ook samen met zonnepanelen. Onder welke voorwaarden je de btw terugvraagt en wat je daarvoor moet doen.',
    lead: [['Op een thuisaccu niet', 'Op een thuisbatterij (thuisaccu) niet']] },
  '/gidsen/': { title: 'Thuisbatterij gidsen: salderen, kosten, btw' + S, h1: 'Thuisbatterij kiezen: alle gidsen',
    description: 'Gidsen over de thuisbatterij: einde van salderen in 2027, kosten en terugverdientijd, dynamische contracten, terugleverkosten, btw en veiligheid.' },
  '/rekentools/': { title: 'Rekentools thuisbatterij: terugverdientijd, kWh en salderen', h1: 'Rekentools voor je thuisbatterij',
    description: 'Drie gratis rekentools: de terugverdientijd van een thuisbatterij, de capaciteit die je nodig hebt en wat het einde van salderen in 2027 jou kost.' },
  '/capaciteit-thuisaccu-berekenen/': { title: 'Hoeveel kWh thuisbatterij heb je nodig? Bereken het', h1: 'Hoeveel kWh thuisbatterij heb je nodig?',
    description: 'Bereken hoeveel kWh thuisbatterij je nodig hebt uit je verbruik en zonnepanelen. Niet groter dan je avond- en nachtverbruik, adviseert Milieu Centraal.',
    lead: [['Een thuisaccu hoeft alleen', 'Een thuisbatterij hoeft alleen']] },
  '/blog/': { title: 'Blog: thuisbatterij kiezen' + S, h1: 'Blog: thuisbatterij kiezen', ogTitle: 'Blog: thuisbatterij kiezen',
    description: 'Artikelen over het kiezen van een thuisbatterij: kosten, het einde van salderen, merken en wat past bij jouw huis. Met bronnen.',
    lead: [['Is een thuisaccu slim', 'Is een thuisbatterij slim']] },
  '/einde-salderen-berekenen/': { description: 'Bereken wat je zonnepanelen vanaf 1 januari 2027 minder opleveren als de saldering stopt, en hoeveel een thuisbatterij daarvan terugwint.' },
  '/over/': { description: 'ThuisaccuMatch helpt je beslissen of een thuisbatterij past, hoe groot en welk merk. Hoe we gegevens controleren en hoe we onafhankelijk blijven.' },
};
// Pagina's waarvan de zichtbare tekst (H1 of eerste alinea) verandert: die krijgen de datum van vandaag.
// Plus pagina's waar alleen linkteksten wisselen (gidsenlijst, gerelateerde links).
export const TB_PADEN = new Set([...Object.entries(TB).filter(([, v]) => v.h1 || v.lead).map(([k]) => k), '/terugleverkosten/', '/thuisaccu-veiligheid/']);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const thuisbatterij = (p) => {
  const o = TB[p.path];
  if (!o) return p;
  let body = p.body || '';
  if (o.h1) body = body.replace(/(<h1[^>]*>)([^<]*)(<\/h1>)/, (m, a, t, c) => a + esc(o.h1) + c);
  for (const [a, b] of o.lead || []) body = body.replace(a, b);
  const schema = p.schema && o.h1 ? p.schema.map((x) => (x && x.headline === p.h1 ? { ...x, headline: o.h1 } : x)) : p.schema;
  return { ...p, ...(o.title ? { title: o.title } : {}), ...(o.ogTitle ? { ogTitle: o.ogTitle } : {}), ...(o.h1 ? { h1: o.h1 } : {}), ...(o.description ? { description: o.description } : {}), body, ...(schema ? { schema } : {}) };
};
