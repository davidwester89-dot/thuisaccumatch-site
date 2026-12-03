// Conversie-design + partners eerst (Dave 2-12-2026). Betalende partners staan bovenaan in overzichten, met de tag Partner.
// De keuzehulp blijft eerlijk. Eigen bodywijziging op deze pagina's; de partnerzin wordt hier korter.
export const DR_UPD = '2026-12-02';
// Sitecheck 2-12 (live 3-12): partnerzin kort; bodywijziging op deze pagina's en hub /merken/.
export const NOOT_UPD = '2026-12-03';
export const NOOT_PADEN = new Set(['/blog/thuisbatterij-5-kwh/', '/blog/thuisbatterij-dynamisch-contract/', '/merken/anker-solix/', '/merken/homewizard/', '/thuisaccu-dynamisch-energiecontract/', '/merken/']);
export const DR_PADEN = new Set(['/', '/merken/', '/vergelijken/', '/over/']);
export const PEERST_PADEN = new Set(['/', '/merken/', '/vergelijken/']);
export const NOOT_KORT = '<p class="pnoot">Sommige links zijn partnerlinks.</p>';
export const kortNoot = (path, html, noot) => (PEERST_PADEN.has(path) ? html.replaceAll(noot, NOOT_KORT) : html);
