/* ═══════════════════════════════════════════════════════════════════════════
   PINTEREST-BILDER ERZEUGEN        Aufruf:  node skripte/pinterest-bilder.mjs
   ═══════════════════════════════════════════════════════════════════════════

   WARUM: Pinterest bevorzugt 2:3 (1000×1500). Quadratische Pins werden im
   Feed kleiner dargestellt und schlechter ausgespielt — unsere Produktbilder
   sind aber alle 1:1. Dieses Skript erzeugt daraus Pinterest-Fassungen.

   ZWEI VERFAHREN, und die Unterscheidung ist wichtig:
   - SZENE (echter Hintergrund: Bad, Büro, Rucksack, Koffer) → 2:3 BESCHNEIDEN.
     Der Hintergrund trägt den Beschnitt, das Motiv bleibt erhalten.
   - PRODUKT auf Creme → NICHT beschneiden, sondern die Cremefläche nach oben
     und unten VERLÄNGERN. Ein 2:3-Beschnitt würde links und rechts je ein
     Sechstel abschneiden — beim 4-teiligen Set wären Teile weg, und ein
     falsch gezähltes Set ist genau der Fehler, der Retouren erzeugt.

   Ergebnis liegt in Ordvik\assets\pinterest\ — NICHT in web/public, denn diese
   Bilder gehören nicht auf die Website, sondern in den Pinterest-Upload.
   ═══════════════════════════════════════════════════════════════════════════ */
import sharp from 'sharp';
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const hier = dirname(fileURLToPath(import.meta.url));
const quelle = join(hier, '..', 'public', 'img');
const ziel = join(hier, '..', '..', 'assets', 'pinterest');
mkdirSync(ziel, { recursive: true });

const CREME = '#f1ede7';
const B = 1000, H = 1500;

/* [Quelldatei, Zielname, 'szene' | 'produkt'] */
const PINS = [
  ['hero-ordnung.webp',                    'pin-01-koffer-gepackt',        'szene'],
  ['packwuerfel-vorher-nachher.webp',      'pin-02-kompression-beweis',    'produkt'],
  ['packwuerfel.webp',                     'pin-03-set-4-teilig',          'produkt'],
  ['packwuerfel-mint.webp',                'pin-04-farben-mint',           'produkt'],
  ['kulturbeutel-bad.webp',                'pin-05-kulturbeutel-bad',      'szene'],
  ['kulturbeutel-dunkelblau-offen.webp',   'pin-06-kulturbeutel-offen',    'produkt'],
  ['reise-spender-bad.webp',               'pin-07-spender-bad',           'szene'],
  ['reise-spender.webp',                   'pin-08-spender-4-flaschen',    'produkt'],
  ['organizer-tasche-buero.webp',          'pin-09-tasche-schreibtisch',   'szene'],
  ['organizer-tasche-faecher-gefuellt.webp','pin-10-tasche-faecher',       'produkt'],
  ['kabel-organizer-rucksack.webp',        'pin-11-kabel-rucksack',        'szene'],
  ['kabel-organizer-2.webp',               'pin-12-kabel-innen',           'szene'],
  /* 13–15 zeigen auf die RATGEBER-Artikel, nicht auf Produkte. Grund: Auf
     Pinterest werden hilfreiche Inhalte deutlich häufiger gespeichert als
     Produktbilder — und ein gespeicherter Pin arbeitet monatelang weiter.
     Der Artikel verlinkt dann aufs Produkt. Bewusst andere Quellbilder als
     1–12, damit keine Dubletten entstehen (Pinterest wertet die ab). */
  ['packwuerfel-5.webp',                   'pin-13-checkliste',            'produkt'],
  ['reise-spender-2.webp',                 'pin-14-100ml-regel',           'produkt'],
  ['kulturbeutel.webp',                    'pin-15-packwuerfel-ehrlich',   'produkt'],
];

const kb = (n) => Math.round(n / 1024) + ' KB';

for (const [datei, name, art] of PINS) {
  const pfad = join(quelle, datei);
  if (!existsSync(pfad)) { console.error(`FEHLT: ${datei}`); process.exitCode = 1; continue; }

  const bild = sharp(pfad);
  const fertig = art === 'szene'
    /* Beschneiden auf 2:3, Motivmitte behalten */
    ? bild.resize(B, H, { fit: 'cover', position: 'centre' })
    /* Auf volle Breite bringen, dann oben/unten mit Creme auf 2:3 verlängern.
       ⚠️ NICHT `fit:'inside'` mit Höhenangabe: Bei einer 1:1-Vorlage begrenzt
       dann die Höhe, das Ergebnis wird nur 920 px breit und die Kachel ist
       kein sauberes 2:3 mehr (gemessen 06.08.2026). */
    : bild.resize({ width: B })
          .extend({
            top: Math.round((H - B) / 2),
            bottom: H - B - Math.round((H - B) / 2),
            left: 0, right: 0,
            background: CREME,
          })
          .flatten({ background: CREME });

  const r = await fertig.webp({ quality: 84 }).toFile(join(ziel, `${name}.webp`));
  console.log(`${name}.webp  ${r.width}×${r.height}  ${kb(r.size)}  (${art})`);
}
