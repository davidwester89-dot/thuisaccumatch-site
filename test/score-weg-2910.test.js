import { jaar27, JAAR27_DATUM } from './nuchter-datums-helper.mjs';
import { apple27, APPLE_DATUM } from './nuchter-datums-helper.mjs';
import { TVT_DATUM } from '../src/tvt2027.mjs';
import { ONDERZOEK_DATUM } from '../src/onderzoek.mjs';
// Scores weg (29-10-2026): geen score-badge, scorebalkjes, "Score"-kolom of "x/10" meer bij de merken, op geen enkele pagina.
// De volgorde (ranglijst) blijft gelijk; alleen de weergave van de score is weg.
import test from 'node:test';
import assert from 'node:assert/strict';
import { EF_PADEN, SCORE_WEG, ANKER_PADEN, ANKER_UPD, PICTO_DATUM } from '../src/pages.mjs'; // op 3-11 opnieuw bijgewerkt ('Niet vermeld'): test/niet-vermeld-0311.test.js
import { loadPosts } from '../src/blog.mjs';
import { tb, TB_DATUM, taal14, TAAL14_DATUM } from './nuchter-datums-helper.mjs';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const read = (p) => readFileSync(p, 'utf8');
const files = (d, ext) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p, ext) : p.endsWith(ext) ? [p] : []; });
const zichtbaar = (h) => h.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');

test('geen scores in de gebouwde pagina\'s en scripts', () => {
  execSync('node build.mjs', { env: { ...process.env, BASE: '', PREVIEW: '', GO_LIVE: '1' } });
  const fout = [];
  for (const f of files('dist', '.html')) {
    const h = read(f);
    if (/class="(sc|bars|pc-score)"|aggregateRating|ratingValue|reviewRating/.test(h)) fout.push(`${f}: score-markup of rating-schema`);
    if (/\bscore\b|checklistscore|\d\/10\b/i.test(zichtbaar(h))) fout.push(`${f}: score in zichtbare tekst`);
  }
  for (const f of readdirSync('dist/js').filter((x) => x.endsWith('.js')).map((x) => join('dist/js', x))) if (/checklistscore|fmtScore/i.test(read(f))) fout.push(`${f}: score in script`);
  assert.deepEqual(fout, []);
  assert.doesNotMatch(read('src/assets/css/style.css').replace(/\/\*[\s\S]*?\*\//g, ''), /\.bars\b|\.pc-score\b|\.sc\{/);
});

test('pagina\'s die een score toonden: lastmod en dateModified 2026-10-29', () => {
  const sm = read('dist/sitemap.xml');
  // /merken/sessy/ is op 30-10 opnieuw bijgewerkt (logo's in de tabellen); die datum test test/logo-l7.test.js.
  // Home toont 'Nieuw op de blog' (3 nieuwste posts): L7-hubregel D, datum = nieuwste van SCORE_WEG en die posts
  // (zelfde regel als build.mjs; loadPosts gebruikt dezelfde BUILD_DATE/vandaag als de build hierboven). Vanaf de post van 3-11 dus 2026-11-03.
  const homeUpd = [...(jaar27('/') ? [JAAR27_DATUM] : []), ...(apple27('/') ? [APPLE_DATUM] : []) /* homepage Apple-stijl 27-12 */, ...(taal14('/') ? [TAAL14_DATUM] : []) /* taalronde 14-12 */, ...(tb('/') ? [TB_DATUM] : []), '2026-12-03', SCORE_WEG, ANKER_UPD, ONDERZOEK_DATUM, TVT_DATUM, PICTO_DATUM, ...loadPosts().slice(0, 3).map((x) => x.date)].sort().at(-1);
  assert.match(sm, new RegExp(`<loc>https://thuisaccumatch\\.nl/</loc><lastmod>${homeUpd}</lastmod>`), '/');
  assert.match(read('dist/index.html'), new RegExp(`bijgewerkt op <time datetime="${homeUpd}">`), 'home: zichtbare datum');
  for (const p of ['/thuisaccu-keuzehulp/', '/merken/', '/merken/homewizard/', '/merken/byd/', '/vergelijken/', '/over/'].filter((x) => !EF_PADEN.has(x) && !ANKER_PADEN.has(x)))
    assert.match(sm, new RegExp(`<loc>https://thuisaccumatch\\.nl${p}</loc><lastmod>2026-10-29</lastmod>`), p);
  for (const f of ['merken/homewizard', 'merken/byd'].filter((x) => !EF_PADEN.has(`/${x}/`) && !ANKER_PADEN.has(`/${x}/`))) {
    const h = read(`dist/${f}/index.html`);
    assert.match(h, /"dateModified":"2026-10-29"/, f);
    assert.match(h, /Laatst bijgewerkt <time datetime="2026-10-29">/, f);
  }
});
