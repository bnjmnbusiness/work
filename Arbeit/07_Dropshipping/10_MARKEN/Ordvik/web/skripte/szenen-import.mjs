/* ═══════════════════════════════════════════════════════════════════════════
   KI-SZENEN IMPORTIEREN              Aufruf:  node skripte/szenen-import.mjs
   ═══════════════════════════════════════════════════════════════════════════

   Wandelt die in assets/ki-szenen archivierten Higgsfield-Originale (PNG,
   20–30 MB) in Web-Formate um. Zielgrößen folgen dem Galerie-Vertrag:

   - <name>.webp        Vollbild — lädt erst, wenn der Kunde den Thumb klickt
                        (hauptbildSetzen tauscht src). 1200 px reichen: das
                        Hauptbild rendert maximal ~542 px (sizes-Attribut).
   - <name>-400.webp    Thumb-Variante — Galerie.astro erwartet sie per
                        Namenskonvention (onerror-Rückfall existiert, aber
                        der Rückfall lädt dann das Vollbild in ein 84-px-Kästchen).
   - hero-ordnung:      16:9-Aufmacher, 1600 + 800 breit für srcset.

   ⚠️ sharp kommt aus web/node_modules (Astro bringt es mit) — das Skript
   MUSS deshalb aus dem web/-Ordner laufen.
   ═══════════════════════════════════════════════════════════════════════════ */
import sharp from 'sharp';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const hier = dirname(fileURLToPath(import.meta.url));
const quelle = join(hier, '..', '..', 'assets', 'ki-szenen');
const ziel = join(hier, '..', 'public', 'img');

/* Quelle → Zielname. Quadratische Szenen: Vollbild + Thumb.
   Der Hero ist 16:9 (5504×3072) und bekommt Breiten-Varianten. */
const SZENEN = [
  ['kabel-organizer-rucksack_7a57d245.png', 'kabel-organizer-rucksack'],
  ['organizer-tasche-buero_7f4a05b9.png', 'organizer-tasche-buero'],
  ['kulturbeutel-bad_bc3d6e47.png', 'kulturbeutel-bad'],
  ['reise-spender-bad_9e52bbac.png', 'reise-spender-bad'],
];
const HERO = ['hero-ordnung_86247eef.png', 'hero-ordnung'];

const kb = (n) => Math.round(n / 1024) + ' KB';

for (const [datei, name] of SZENEN) {
  const pfad = join(quelle, datei);
  if (!existsSync(pfad)) { console.error(`FEHLT: ${datei}`); process.exitCode = 1; continue; }
  const voll = await sharp(pfad).resize(1200, 1200).webp({ quality: 80 }).toFile(join(ziel, `${name}.webp`));
  const thumb = await sharp(pfad).resize(400, 400).webp({ quality: 75 }).toFile(join(ziel, `${name}-400.webp`));
  console.log(`${name}.webp ${kb(voll.size)} · -400 ${kb(thumb.size)}`);
}

{
  const pfad = join(quelle, HERO[0]);
  if (!existsSync(pfad)) { console.error(`FEHLT: ${HERO[0]}`); process.exitCode = 1; }
  else {
    const g = await sharp(pfad).resize(1600).webp({ quality: 80 }).toFile(join(ziel, `${HERO[1]}.webp`));
    const k = await sharp(pfad).resize(800).webp({ quality: 78 }).toFile(join(ziel, `${HERO[1]}-800.webp`));
    console.log(`${HERO[1]}.webp ${kb(g.size)} · -800 ${kb(k.size)}`);
  }
}
