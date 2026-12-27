// Voorbeelddag met zonnepanelen en een thuisbatterij, per half uur (homepage). Opwek per dag: Milieu Centraal (ZOMERDAG_PANEEL, WINTERDAG_PANEEL).
// De verdeling over de dag is een aanname: zon van zonsopkomst tot zonsondergang, verbruik met een piek in de ochtend en de avond.
import { ZOMERDAG_PANEEL, WINTERDAG_PANEEL, AANNAMES } from './kosten.js';

export const SEIZOEN = {
  zomer: { naam: 'zomerdag', op: 5.5, onder: 22, perPaneel: ZOMERDAG_PANEEL },
  winter: { naam: 'winterdag', op: 8.75, onder: 16.5, perPaneel: WINTERDAG_PANEEL },
};
const STAP = 0.5; const N = 48; const MAX_KW = 2.5;
const gewicht = (u) => (u < 6.5 ? 0.45 : u < 9 ? 1.15 : u < 16.5 ? 0.8 : u < 22.5 ? 1.9 : 0.8);

/** Verloop van een dag: { uren: [{ uur, zon, huis, accu, laadt, levert, net }], zon, huis, zelf, zonder }. Vermogens in kW, totalen in kWh. */
export function dagverloop(seizoen, { panelen = 10, verbruik = 3500, capaciteit = 5 } = {}) {
  const s = SEIZOEN[seizoen];
  const vorm = []; const last = [];
  for (let i = 0; i < N; i++) {
    const u = (i + 0.5) * STAP; const x = (u - s.op) / (s.onder - s.op);
    vorm.push(x > 0 && x < 1 ? Math.sin(Math.PI * x) ** 1.6 : 0); last.push(gewicht(u));
  }
  const deel = (l, totaal) => { const som = l.reduce((a, b) => a + b, 0); return l.map((w) => (w / som) * totaal); };
  const zon = deel(vorm, panelen * s.perPaneel); const huis = deel(last, verbruik / 365);
  let vol = 0; let uren; let zelf; let zonder;
  // Drie keer dezelfde dag: daarna begint de dag met wat er van de vorige avond over is.
  for (let dag = 0; dag < 3; dag++) {
    uren = []; zelf = 0; zonder = 0;
    for (let i = 0; i < N; i++) {
      const direct = Math.min(zon[i], huis[i]); const over = zon[i] - direct; const tekort = huis[i] - direct;
      const laadt = Math.min(over, capaciteit - vol, MAX_KW * STAP);
      const levert = Math.min(tekort, vol * AANNAMES.rendement, MAX_KW * STAP);
      vol += laadt - levert / AANNAMES.rendement;
      zelf += direct + levert; zonder += direct;
      uren.push({ uur: i * STAP, zon: zon[i] / STAP, huis: huis[i] / STAP, accu: Math.round((vol / capaciteit) * 100), laadt: laadt / STAP, levert: levert / STAP, net: (tekort - levert - (over - laadt)) / STAP });
    }
  }
  return { uren, zon: zon.reduce((a, b) => a + b, 0), huis: verbruik / 365, zelf, zonder };
}
