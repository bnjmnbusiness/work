/* ═══════════════════════════════════════════════════════════════════════════
   TOTE CSS-KLASSEN FINDEN            Aufruf:  node skripte/css-tote-klassen.mjs
   ═══════════════════════════════════════════════════════════════════════════

   WARUM (Phase 5): brand.css stammt von der alten 17-Dateien-Seite. Nach dem
   Astro-Umbau tragen viele ihrer Klassen nichts mehr — sie beschweren das
   CSS-Bundle und, schlimmer, sie verwirren: Wer .pcard-price ändert, glaubt
   etwas zu bewirken.

   ⚠️ WARUM MAN NICHT EINFACH GEGEN dist/*.html GREPPEN DARF:
   cart.js, newsletter.js und consent.js ERZEUGEN Markup zur Laufzeit
   (Warenkorb-Schublade, Popup, Cookie-Leiste). Deren Klassen stehen in
   keinem HTML, sind aber lebenswichtig. Dieses Skript durchsucht deshalb
   dist/*.html UND public/*.js UND src/** — erst was nirgends vorkommt,
   gilt als tot.

   Das Skript LÖSCHT NICHTS. Es listet Kandidaten; gelöscht wird von Hand,
   blockweise, mit Build-Kontrolle danach.
   ═══════════════════════════════════════════════════════════════════════════ */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const hier = dirname(fileURLToPath(import.meta.url));
const wurzel = join(hier, '..');

/* Alle Klassennamen aus brand.css ziehen */
const css = readFileSync(join(wurzel, 'src', 'styles', 'brand.css'), 'utf8');
const klassen = new Set(
  [...css.matchAll(/\.([a-zA-Z][a-zA-Z0-9_-]*)/g)].map((m) => m[1])
);

/* Suchkorpus: gebautes HTML + Laufzeit-JS + Quellkomponenten */
const korpus = [];
const sammle = (ordner, endungen) => {
  for (const f of readdirSync(join(wurzel, ordner), { withFileTypes: true, recursive: true })) {
    if (!f.isFile()) continue;
    if (!endungen.some((e) => f.name.endsWith(e))) continue;
    korpus.push(readFileSync(join(f.parentPath ?? f.path, f.name), 'utf8'));
  }
};
sammle('dist', ['.html']);
sammle('public', ['.js']);
sammle('src', ['.astro', '.ts']);
const alles = korpus.join('\n');

/* Pseudo-/Zustandsklassen, die nur zur LAUFZEIT entstehen (classList.add) —
   werden über die JS-Suche gefunden, aber hier zur Sicherheit gelistet: */
const laufzeit = new Set(['on', 'offen', 'leer', 'solid', 'in', 'fehler', 'tipp', 'bereit']);

const tot = [];
for (const k of [...klassen].sort()) {
  if (laufzeit.has(k)) continue;
  /* Vorkommen außerhalb von brand.css selbst? Wortgrenze, damit „p" nicht
     „preis" trifft. */
  const re = new RegExp(`[\\s"'\`.]${k}[\\s"'\`.\\[<)]`);
  if (!re.test(alles)) tot.push(k);
}

console.log(`brand.css: ${klassen.size} Klassen · Suchkorpus: ${korpus.length} Dateien`);
console.log(`\nKANDIDATEN OHNE FUNDSTELLE (${tot.length}):`);
console.log(tot.join('  ') || '  keine — alles in Benutzung');
