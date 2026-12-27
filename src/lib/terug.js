// Einde salderen en terugverdientijd per grootte (homepage). Gebruikt door de build (src/home.mjs) en in de browser (js/home.js).
// Verbruik = evenveel als de panelen opwekken (350 kWh per paneel); prijzen: goedkoopste openbare prijs per soort (thuisaccu-kosten).
import { saldering, terugverdien, capaciteit, OPWEK_PANEEL, komma } from './kosten.js';

export const geld = (n) => `€\u00a0${Math.round(n).toLocaleString('nl-NL')}`;
export const MATEN = [
  { naam: 'Met stekker', kwh: 2.7, prijs: 1095, link: '/stekkerbatterij-of-vaste-thuisaccu/' },
  { naam: 'Vast aangesloten', kwh: 5, prijs: 3550, link: '/thuisaccu-kosten/' },
  { naam: 'Vast aangesloten', kwh: 10, prijs: 5500, link: '/blog/thuisbatterij-10-kwh/' },
];
const SCHAAL = 18; // jaren op een volle balk

export function eindeSalderen(panelen) {
  const opwek = panelen * OPWEK_PANEEL;
  const s = saldering({ opwek, verbruik: opwek });
  const avond = capaciteit({ verbruik: opwek, panelen }).avond;
  const maten = MATEN.map((m) => ({ ...terugverdien({ prijs: m.prijs, capaciteit: m.kwh, teruglevering: s.terug }), ...m, teGroot: m.kwh * 0.7 > avond }));
  return { ...s, opwek, avond, maten };
}

/** Drie balken: wat je panelen opleveren met salderen, zonder salderen, en zonder salderen met een batterij van 5 kWh (2,7 kWh bij een klein dak). */
export function opbrengstHtml(panelen) {
  const e = eindeSalderen(panelen);
  const m = e.maten[1].teGroot ? e.maten[0] : e.maten[1];
  const rij = (id, naam, n) => `<li data-id="${id}"><b>${naam}</b><strong>${geld(n)}</strong><span class="jb"><i style="width:${Math.round((n / e.voor) * 1000) / 10}%"></i></span></li>`;
  return rij('voor', 'Met salderen', e.voor) + rij('na', 'Zonder salderen', e.na) + rij('met', `Zonder salderen, met ${komma(m.kwh).replace(',0', '')}\u00a0kWh batterij`, e.na + m.besparing);
}

export function matenHtml(panelen) {
  const e = eindeSalderen(panelen);
  return e.maten.map((m) => `<li${m.teGroot ? ' class="weg"' : ''}><a href="${m.link}"><b>${m.naam}, ${komma(m.kwh).replace(',0', '')}\u00a0kWh</b><strong>${m.teGroot ? 'te groot' : `${komma(m.jaren)}\u00a0jaar`}</strong><span class="jb"><i style="width:${m.teGroot ? 0 : Math.min(100, Math.round((m.jaren / SCHAAL) * 1000) / 10)}%"></i></span><span>${m.teGroot ? `Je gebruikt ’s avonds en ’s nachts maar ${komma(e.avond)} kWh` : `Kost ${geld(m.prijs)}, bespaart ${geld(m.besparing)} per jaar`}</span></a></li>`).join('');
}
