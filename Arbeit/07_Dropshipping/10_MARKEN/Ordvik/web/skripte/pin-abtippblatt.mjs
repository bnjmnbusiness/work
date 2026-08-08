/* ═══════════════════════════════════════════════════════════════════════════
   PIN-ABTIPPBLATT — erzeugt assets/pinterest/00-PIN-ABTIPPEN.md aus der CSV
   ═══════════════════════════════════════════════════════════════════════════

   WARUM DIESE DATEI EXISTIERT: Pinterest hat für ORGANISCHE Pins keinen
   CSV-Import. Was es gibt, ist Mehrfach-Upload der Bilder ("Wähle mehrere
   Dateien … mit Shift oder Cmd/Ctrl aus", geprüft am 06.08.2026 im
   Pin-Erstellen-Werkzeug) — Titel, Beschreibung, Link und Pinnwand werden je
   Entwurf von Hand gesetzt. Die CSV bleibt die Wahrheit über den Inhalt; dieses
   Blatt bringt sie in die Reihenfolge der Eingabefelder, damit man von oben
   nach unten kopieren kann, ohne zu suchen.

   ⚠️ Die Feldreihenfolge im Blatt = die Reihenfolge im Formular. Wer sie
   ändert, macht das Blatt langsamer als die CSV.

   Aufruf:  node skripte/pin-abtippblatt.mjs
   ═══════════════════════════════════════════════════════════════════════════ */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = dirname(fileURLToPath(import.meta.url));
const csvPfad = join(hier, '..', '..', 'assets', 'pinterest', 'pinterest-massenupload.csv');
const zielPfad = join(hier, '..', '..', 'assets', 'pinterest', '00-PIN-ABTIPPEN.md');

/* Welche Pins tragen ein KI-erzeugtes Szenenbild? Quelle ist ASSETS.md — dort
   stehen genau sechs KI-Dateien, fünf davon sind Pin-Motive. Alle anderen Pins
   zeigen Lieferantenfotos, die brauchen den Schalter NICHT.
   ⛔ Diese Liste nicht raten: Wer ein Lieferantenfoto als KI markiert, behauptet
   etwas Falsches; wer ein KI-Bild NICHT markiert, verstößt gegen AI Act Art. 50
   und Pinterests eigene Regel. Bei neuen Pins in ASSETS.md nachsehen. */
const KI_PINS = new Set([
  'pin-01-koffer-gepackt',      // hero-ordnung.webp
  'pin-05-kulturbeutel-bad',    // kulturbeutel-bad.webp
  'pin-07-spender-bad',         // reise-spender-bad.webp
  'pin-09-tasche-schreibtisch', // organizer-tasche-buero.webp
  'pin-11-kabel-rucksack',      // kabel-organizer-rucksack.webp
]);

/* Winziger CSV-Leser. Reicht hier, weil das Format bekannt ist: alle Felder
   sind in Anführungszeichen, und in den Texten kommen keine vor.
   ⚠️ Leere Felder erscheinen als "" — die Regex trifft sie, das ist gewollt
   (die Spalte `Thumbnail` ist bei Bild-Pins leer und darf nicht wegfallen,
   sonst verrutschen alle folgenden Spalten). */
function csvZeilen(text) {
  return text
    .split(/\r?\n/)
    .filter((z) => z.trim())
    .map((z) => z.match(/"([^"]*)"/g)?.map((f) => f.slice(1, -1)) ?? []);
}

const roh = readFileSync(csvPfad, 'utf8');
const kopf = roh.split(/\r?\n/)[0].split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
const zeilen = csvZeilen(roh);
const pins = zeilen.slice(1).filter((z) => z.length === kopf.length);
if (pins.length !== 15) {
  console.error(`Erwartet 15 Pins, gefunden ${pins.length} — CSV prüfen.`);
  process.exitCode = 1;
}

/* UTC aus der CSV → deutsche Ortszeit für das Formular. MESZ = UTC+2 (bis
   25.10.2026); danach MEZ = UTC+1, dann diesen Wert anpassen. */
const OFFSET_STUNDEN = 2;
function ortszeit(iso) {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/);
  if (!m) return `${iso}  [OFFEN: Format unerwartet]`;
  const [, j, mo, t, h, min] = m;
  const d = new Date(Date.UTC(+j, +mo - 1, +t, +h + OFFSET_STUNDEN, +min));
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}.${p(d.getUTCMonth() + 1)}.${d.getUTCFullYear()} · ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} Uhr`;
}

/* Spalten nach NAMEN lesen, nicht nach Position. Am 06.08.2026 kamen `Thumbnail`
   und `Keywords` dazu — eine Positionsannahme hätte hier still Beschreibung und
   Link verwechselt. */
const sp = (zeile, name) => {
  const i = kopf.indexOf(name);
  if (i < 0) throw new Error(`Spalte fehlt in der CSV: ${name}`);
  return zeile[i];
};

const raus = [];
raus.push('# Pinterest: die 15 Pins abtippen — Reihenfolge = Reihenfolge der Felder');
raus.push('');
raus.push('*Erzeugt aus `pinterest-massenupload.csv` von `web/skripte/pin-abtippblatt.mjs`.');
raus.push('Nicht von Hand bearbeiten — sonst läuft es von der CSV weg. Inhalt ändern: in der CSV,');
raus.push('dann das Skript neu laufen lassen.*');
raus.push('');
raus.push('## Vorher einmal');
raus.push('');
raus.push('1. `de.pinterest.com` → **Erstellen** → **Pin erstellen**');
raus.push('2. Im Upload-Feld **alle 15 Bilder auf einmal** wählen — `Strg+A` im Ordner:');
raus.push('   ```');
raus.push('   C:\\Users\\benin\\Desktop\\work\\Arbeit\\07_Dropshipping\\10_MARKEN\\Ordvik\\web\\public\\pin');
raus.push('   ```');
raus.push('3. Links erscheinen **15 Pin-Entwürfe**. Der erste ist offen — dann von oben nach unten.');
raus.push('');
raus.push('**Je Entwurf sind es vier Felder und zwei Schalter, immer in dieser Reihenfolge:**');
raus.push('Titel · Beschreibung · Link · Pinnwand · *Als KI-modifiziert markieren* · *Später veröffentlichen*');
raus.push('');
raus.push('⛔ **„Dieser Pin enthält eine KI-generierte Person" bleibt bei allen 15 AUS** — auf keinem');
raus.push('Bild ist eine Person, und eine falsche Angabe wäre genauso unrichtig wie eine fehlende.');
raus.push('');
raus.push('---');
raus.push('');

pins.forEach((p, i) => {
  const titel = sp(p, 'Title');
  const medien = sp(p, 'Media URL');
  const pinnwand = sp(p, 'Pinterest board');
  const beschreibung = sp(p, 'Description');
  const link = sp(p, 'Link');
  const datum = sp(p, 'Publish date');
  const name = medien.split('/').pop().replace(/\.jpg$/, '');
  const ki = KI_PINS.has(name);
  const nr = String(i + 1).padStart(2, '0');

  raus.push(`## ${nr} · \`${name}.jpg\`${ki ? '  🤖 **KI-Schalter AN**' : ''}`);
  raus.push('');
  raus.push('**Titel**');
  raus.push('```');
  raus.push(titel);
  raus.push('```');
  raus.push('**Beschreibung**');
  raus.push('```');
  raus.push(beschreibung);
  raus.push('```');
  raus.push('**Link**');
  raus.push('```');
  raus.push(link);
  raus.push('```');
  raus.push(`**Pinnwand:** ${pinnwand}`);
  raus.push('');
  raus.push(
    ki
      ? '**Als KI-modifiziert markieren: AN** — das Szenenbild ist mit KI erzeugt (echtes Produktfoto als Referenz). Untervermerk „KI-generierte Person" bleibt AUS.'
      : '**Als KI-modifiziert markieren: AUS** — Lieferantenfoto, keine KI.'
  );
  raus.push('');
  /* 🔴 UMRECHNEN, NICHT DURCHREICHEN. In der CSV steht die Zeit in UTC, weil
     Pinterests Bulk-Upload sie so verlangt. Das Formular im Browser erwartet
     dagegen die ORTSZEIT. Wer den UTC-Wert abtippt, veröffentlicht zwei Stunden
     zu früh — und merkt es nie, weil beide Wege plausibel aussehen. */
  raus.push(`**Später veröffentlichen:** AN → ${ortszeit(datum)} *(deutsche Uhrzeit)*`);
  raus.push('');
  raus.push('---');
  raus.push('');
});

const kiZahl = pins.filter((p) =>
  KI_PINS.has(sp(p, 'Media URL').split('/').pop().replace(/\.jpg$/, ''))
).length;
raus.push('## Kontrolle am Ende');
raus.push('');
raus.push(`- ${pins.length} Entwürfe abgearbeitet, keiner ohne Link`);
raus.push(`- ${kiZahl} Pins mit KI-Schalter AN (01, 05, 07, 09, 11), ${pins.length - kiZahl} ohne`);
raus.push('- jede Pinnwand zeichengenau wie oben — Pinterest legt sonst eine neue an');
raus.push('- Termine liegen zwischen 07.08. und 12.08., 2–3 Pins am Tag');
raus.push('');

writeFileSync(zielPfad, raus.join('\n'), 'utf8');
console.log(`geschrieben: ${zielPfad}`);
console.log(`${pins.length} Pins, davon ${kiZahl} mit KI-Kennzeichnung`);
