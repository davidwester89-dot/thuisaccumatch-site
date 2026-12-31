// Homepage in de rustige stijl (27-12-2026). Vormgeving: src/assets/css/home.css; keuzehulp, dag met een batterij, einde salderen en merkenfilter: src/assets/js/home.js.
// Zonder JavaScript werkt vraag 1 ook: elk antwoord is een link naar /thuisaccu-keuzehulp/ met de keuze ingevuld.
// Beelden: src/assets/img/home/ (3D, eigen ontwerp zonder merk): accu-uit en accu-aan liggen precies op elkaar, huis-* is hetzelfde huis op vier momenten.
import { esc, fmtDate } from './layout.mjs';
import { AUTEUR } from './auteurs.mjs';
import { ONDERZOEK_PAD } from './onderzoek.mjs';
import { VRAGEN } from './lib/match.js';
import { opbrengstHtml, matenHtml, eindeSalderen, geld } from './lib/terug.js';
import { STROOMPRIJS, komma } from './lib/kosten.js';
import { CHECKED, FEATURES, MERKEN as M } from './lib/merken.js';
import { uitgaand } from './lib/partnerlinks.js';
import { ranglijst } from './lib/checklist.js';
import { peerst, isPartner, ptag, logoImg } from './parts.mjs';
import { ROUTING, LEADS } from './leads.config.mjs';

const START = 10; // panelen in het voorbeeld
const beeld = (n, [klein, groot], [w, h], extra = ' loading="lazy"') => `<img src="/img/home/${n}-${klein}.webp" srcset="/img/home/${n}-${klein}.webp ${klein}w, /img/home/${n}-${groot}.webp ${groot}w" width="${w}" height="${h}" alt=""${extra} decoding="async">`;
const lijst = (l) => `<ul class="gidslijst">${l.map(([h, t]) => `<li><a href="${h}">${esc(t)}</a></li>`).join('')}</ul>`;
// Offerteknop: alleen als er een offertepartner is voor een vaste thuisbatterij.
const offerte = (pos, tekst, cls = 'btn') => (ROUTING.thuisaccu ? `<a class="${cls}" href="/offerte/?m=thuisaccu" data-lead="thuisaccu" data-pos="${pos}">${tekst}</a>` : '');
const MAX = ROUTING.thuisaccu ? LEADS[ROUTING.thuisaccu].max : 0;
/** Partnerknop met merklogo (scripts/merklogos.mjs zet het logo erin). */
const partnerKnop = (id, pos, cls = 'btn') => { const o = uitgaand(id); return `<a class="${cls}" href="${o.href}" rel="${o.rel}" target="_blank" data-vendor="${id}" data-pos="${pos}" data-cta="outbound" data-partner-slot="${id}">Bekijk ${esc(o.naam)}</a>`; };
const STEKKER = peerst(ranglijst()).filter((id) => M[id].soort === 'stekker' && isPartner(id));

const prijsVan = (id) => { const p = (M[id].prijzen || [])[0]; return p ? `${M[id].prijzen.length > 1 && M[id].soort === 'vast' ? 'vanaf ' : ''}${p[1]}` : 'via installateur'; };
const PRIJSNOOT = { zonneplan: 'met installatie, na btw-teruggave' };
const merkRij = (id) => {
  const f = FEATURES[id]; const s = M[id].soort;
  const data = ['noodstroom', 'bestaand', 'prijs'].filter((k) => ['ja', 'deels'].includes(f[k].v)).join(' ');
  return `<li data-f="${s} ${data}"><div class="m-txt"><h3><a href="/merken/${M[id].slug}/">${logoImg(id, { maat: 'md' })}</a>${ptag(id)}</h3><p>${s === 'stekker' ? 'Met stekker' : 'Vast aangesloten'}. ${esc(f.groot.t)}.</p></div><p class="m-prijs"><b>${esc(prijsVan(id))}</b>${PRIJSNOOT[id] ? `<span>${PRIJSNOOT[id]}</span>` : ''}</p>${isPartner(id) ? partnerKnop(id, 'home_tabel', 'btn sm') : `<a class="btn ghost sm" href="/merken/${M[id].slug}/">Lees meer</a>`}</li>`;
};
const FILTERS = [['', 'Alle 7'], ['stekker', 'Met stekker'], ['vast', 'Vast'], ['noodstroom', 'Noodstroom'], ['bestaand', 'Bestaande omvormer'], ['prijs', 'Open prijs']];

export const homeBody = (d) => opbouw(d).replace(/€ (?=\d)/g, '€\u00a0'); // bedrag en euroteken blijven op één regel
const opbouw = ({ faq, bijgewerkt, tools, gidsen }) => {
  const e = eindeSalderen(START); const N = VRAGEN.length;
  return `<section class="hs-top hs-mid"><div class="wrap">
<h1>Thuisaccu kiezen? Reken eerst.</h1>
<p class="intro">Zes vragen. Je ziet of een thuisbatterij bij je past, hoe groot hij moet zijn en wanneer je hem terugverdient.</p>
<p class="actions"><a class="btn" href="#match" data-cta="home_hero">Start de keuzehulp</a>${offerte('home_hero', 'Vraag direct offertes aan', 'meer')}</p>
</div>
<div class="hs-accu">${beeld('accu-uit', [900, 1800], [1800, 1028], ' sizes="(min-width:760px) 900px, 122vw" fetchpriority="high"').replace('alt=""', 'alt="Een vaste thuisbatterij van drie modules en een kleine stekkerbatterij"')}${beeld('accu-aan', [900, 1800], [1800, 1028], ' class="aan" sizes="(min-width:760px) 900px, 122vw"')}</div>
</section>

<section class="hs hs-vlak hs-mid" id="match"><div class="wrap"><div class="hero-q" id="vraag">
<p class="hero-q-step">Vraag 1 van ${N}</p><div class="hq-balk"><i style="width:${100 / N}%"></i></div>
<div><h2 tabindex="-1">${esc(VRAGEN[0].vraag)}</h2><div class="hero-q-opts">${VRAGEN[0].opties.map(([v, l]) => `<a class="choice" data-v="${v}" href="/thuisaccu-keuzehulp/?panelen=${v}" rel="nofollow">${esc(l)}</a>`).join('')}</div></div>
</div>
<div id="hq-stekker" hidden><div class="out hq-knoppen">${STEKKER.map((id) => partnerKnop(id, 'home_match')).join('')}</div></div>
</div></section>

<section class="hs" id="soorten"><div class="wrap">
<div class="hs-mid"><h2>Stekker of vast?</h2></div>
<div class="duo">
<article class="soort"><h3>In het stopcontact.</h3><p>Zelf aansluiten, 2,7 kWh per stuk. Vanaf € 1.095.</p><div class="soort-beeld">${beeld('stekker', [550, 1100], [1100, 836], ' sizes="(min-width:800px) 520px, 100vw" loading="lazy"')}</div><div class="out">${STEKKER.map((id) => partnerKnop(id, 'home_pick', 'btn wit')).join('')}</div></article>
<article class="soort"><h3>Door een installateur.</h3><p>Op een eigen groep, 5 kWh of groter. Vanaf € 3.550.</p><div class="soort-beeld">${beeld('vast', [550, 1100], [1100, 836], ' sizes="(min-width:800px) 520px, 100vw" loading="lazy"')}</div><div class="knoprij">${offerte('home_vast', 'Vergelijk offertes') || '<a class="btn" href="/vergelijken/">Vergelijk de merken</a>'}</div></article>
</div>
<p class="hs-mid"><a class="meer" href="/stekkerbatterij-of-vaste-thuisaccu/">Alle verschillen</a></p>
</div></section>

<section class="hs hs-nacht hs-mid" id="dag" style="--l1:#12406f;--l2:#2f70b8"><div class="wrap">
<h2>Een dag met een thuisbatterij.</h2>
<p class="intro"><span>Overdag laadt hij met je eigen zon.</span> <span>’s Avonds draait je huis erop.</span></p>
<div class="schakel" id="seizoen" role="group" aria-label="Kies het seizoen"><button type="button" aria-pressed="true" data-s="zomer">Zomer</button><button type="button" aria-pressed="false" data-s="winter">Winter</button></div>
</div>
<div class="hs-huis daghuis" id="huis">${beeld('huis-nacht', [750, 1500], [1500, 1200], ' class="laag" data-deel="nacht" sizes="(min-width:770px) 860px, 112vw" loading="lazy"')}${['ochtend', 'middag', 'avond'].map((m) => beeld(`huis-${m}`, [750, 1500], [1500, 1200], ` class="laag${m === 'avond' ? ' uit' : ''}" data-deel="${m}" sizes="(min-width:770px) 860px, 112vw" loading="lazy"`)).join('')}
<svg viewBox="0 0 1500 1200" aria-hidden="true" focusable="false"><path class="st zon" d="M766 316 891 334 965 519V738"/><path class="st uit" d="M1004 790C1040 790 1070 770 1076 716"/><path class="st net" d="M1012 1040 846 930"/></svg></div>
<div class="wrap">
<div class="dagstand" id="stand"><p class="hq-groot" id="d-tijd">13:00</p><p id="d-zin">De batterij is vol. De rest van je zonnestroom gaat het net op.</p>
<div class="tijdlijn"><button type="button" class="speel" id="speel" aria-label="Speel de dag af" hidden></button><input type="range" id="tijd" min="0" max="47" value="26" aria-label="Tijdstip op de dag" aria-valuetext="13:00 uur"></div>
<dl class="hq-cijfers"><div><dt>Van je dak</dt><dd id="d-zon">1,7 kW</dd></div><div><dt>Je huis gebruikt</dt><dd id="d-huis">0,3 kW</dd></div><div><dt>Batterij</dt><dd id="d-accu">100%</dd></div></dl>
<p class="dagsom" id="d-som">Op een zomerdag draait je huis helemaal op eigen stroom. Zonder batterij is dat 61%.</p></div>
<p class="hs-bron">Rekenvoorbeeld: 10 zonnepanelen, 3.500 kWh verbruik per jaar en een batterij van 5 kWh. Opwek per dag: Milieu Centraal.</p>
</div></section>

<section class="hs" id="salderen"><div class="wrap">
<div class="hs-mid"><h2>Zonder salderen levert je dak minder op.</h2>
<p class="hq-groot" id="s-groot">${geld(e.verschil)}</p><p class="intro">per jaar minder vanaf 1&nbsp;januari&nbsp;2027, met <span id="s-pan">${START}</span>&nbsp;zonnepanelen.</p>
<div class="schuif"><input type="range" id="panelen" min="4" max="20" value="${START}" aria-label="Aantal zonnepanelen"><span aria-hidden="true">4</span><span aria-hidden="true">20 panelen</span></div></div>
<ol class="jaren" id="opbrengst">${opbrengstHtml(START)}</ol>
<h3 class="hs-kop">Zo snel verdien je een batterij terug.</h3>
<ol class="jaren" id="maten">${matenHtml(START)}</ol>
<p class="hs-bron">Bij een verbruik gelijk aan je opwek (350 kWh per paneel). Stroomprijs: CBS, september 2026. Gegevens gecontroleerd op <time datetime="${CHECKED}">${fmtDate(CHECKED)}</time>, bijgewerkt op <time datetime="${bijgewerkt}">${fmtDate(bijgewerkt)}</time>.</p>
<p><a class="meer" href="/terugverdientijd-thuisaccu-berekenen/">Reken met je eigen verbruik en offerte</a></p>
</div></section>

<section class="hs hs-vlak" id="merken"><div class="wrap">
<div class="hs-mid"><h2>Zeven merken naast elkaar.</h2>
<div class="pillen" id="filters" role="group" aria-label="Filter de merken">${FILTERS.map(([k, t], i) => `<button type="button" aria-pressed="${!i}" data-f="${k}">${t}</button>`).join('')}</div></div>
<ul class="merken out" id="merklijst">${peerst(ranglijst()).map(merkRij).join('')}</ul>
<p class="hs-mid"><a class="meer" href="/vergelijken/">Vergelijk op alle 10 punten</a></p>
</div></section>

<section class="hs hs-lees"><div class="wrap">
<div class="leesrij"><h2>Wat verandert er in 2027?</h2><div>
<p>Tot en met 2026 streepte je teruggeleverde zonnestroom weg tegen de stroom die je op andere momenten van het net haalde. Vanaf 1 januari 2027 kan dat niet meer (Rijksoverheid). Voor teruggeleverde stroom krijg je dan een vergoeding van je leverancier, maar na aftrek van terugleverkosten is dat bij een vast of variabel contract netto rond de halve cent per kWh (Milieu Centraal).</p>
<p>Stroom die je inkoopt, kost gemiddeld zo'n € ${komma(STROOMPRIJS, 2)} per kWh (CBS, september 2026). Elke kWh zonnestroom die je zelf gebruikt in plaats van teruglevert, is dus veel meer waard. Een thuisbatterij, ook wel thuisaccu, is één manier om dat te doen, maar niet de enige en niet altijd de goedkoopste.</p>
<p>Alles over de nieuwe regels lees je in <a href="/salderingsregeling-stopt-2027/">Salderingsregeling stopt in 2027</a>. Wat het jou kost, reken je uit met <a href="/einde-salderen-berekenen/">einde salderen berekenen</a>.</p></div></div>
<div class="leesrij"><h2>Zo vergelijken we.</h2><div>
<p><strong>Bron bij alles.</strong> Merkgegevens komen van de site van het merk, stroomprijzen van het CBS, regels van de Rijksoverheid, de ACM en de Belastingdienst.</p>
<p><strong>Een vaste checklist.</strong> Tien punten, van LFP-cellen en noodstroom tot garantie. We tellen alleen wat het merk zelf noemt.</p>
<p><strong>De keuzehulp is eerlijk.</strong> Eerst wat past bij je situatie. In overzichten staan partners bovenaan, met de tag Partner.</p>
<p>Door ${AUTEUR}. <a href="/over/#methode">Lees hoe we vergelijken</a>.</p></div></div>
<div class="leesrij"><h2>Reken het zelf na.</h2><div>
<p>Controleer de onderbouwing: <a href="${ONDERZOEK_PAD}">291 dagen uurprijzen en de arbitrageberekening</a>, met CSV en methode. Dit zijn historische modeluitkomsten, geen opbrengstbelofte.</p>
<p>Uitleg en aannames per tool staan op <a href="/rekentools/">alle rekentools voor je thuisaccu</a>. De terugverdientijdtool vult geen leveranciersprijs in; overige standaardwaarden komen, waar dat zo is, van Milieu Centraal, het CBS of de merken en staan bij de tool.</p>
${lijst(tools.map(([h, t]) => [h, t]))}</div></div>
<div class="leesrij"><h2>Gidsen</h2>${lijst(gidsen)}</div>
<div class="leesrij nieuw">{{latest}}</div>
<div class="leesrij faq"><h2>Veelgestelde vragen</h2><div>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${a}</p></details>`).join('')}</div></div>
</div></section>

<section class="hs hs-vlak hs-mid"><div class="wrap">
<h2>Klaar voor een prijs op maat?</h2>
<p class="intro">Vraag gratis en vrijblijvend offertes aan bij maximaal ${MAX || 'vier'} installateurs in de buurt.</p>
<p class="actions">${offerte('home_slot', 'Ontvang offertes')}<a class="meer" href="#match" data-cta="home_band">Doe eerst de keuzehulp</a></p>
</div></section>`;
};
