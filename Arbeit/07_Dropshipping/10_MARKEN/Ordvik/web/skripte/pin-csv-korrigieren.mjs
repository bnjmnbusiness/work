/* ═══════════════════════════════════════════════════════════════════════════
   PIN-CSV AUF PINTERESTS SPEZIFIKATION BRINGEN
   ═══════════════════════════════════════════════════════════════════════════

   Quelle der Vorgaben: help.pinterest.com/en/business/article/bulk-upload-video-pins,
   Tabelle „.csv file formatting best practices", live gelesen am 06.08.2026.
   Der Bulk-Upload liegt NICHT unter „Erstellen", sondern unter
   Einstellungen → Inhalte importieren (`/settings/bulk-create-pins/`).
   Bis zu 200 Bilder oder Videos je Datei.

   Spalten laut Pinterest, in dieser Reihenfolge und Schreibweise:
     Title (Pflicht, max 100)  ·  Media URL (Pflicht, öffentlich erreichbar)
     Pinterest board (Pflicht) ·  Thumbnail (nur Video — bei Bildern LEER)
     Description (max 500)     ·  Link
     Publish date              ·  Keywords (kommagetrennt)

   🔴 ZWEI FEHLER, DIE DIESES SKRIPT BEHEBT — beide hätten den Upload gekostet:

   1. DATUMSFORMAT. Die Datei hatte `2026-08-07 09:00`. Pinterest verlangt
      `2026-08-07` oder `2026-08-07T08:00:00` und sagt ausdrücklich: „If the date
      is not formatted correctly, you'll receive an error and the Pin will not be
      published." Betroffen waren 15 von 15 Zeilen.

   2. ZEITZONE. Pinterest rechnet die Uhrzeit in **UTC**. Die geplanten Zeiten
      waren als deutsche Ortszeit gedacht (9, 13, 19 Uhr). Im August gilt in
      Deutschland MESZ = UTC+2, also müssen zwei Stunden abgezogen werden — sonst
      erscheinen die Pins um 11, 15 und 21 Uhr und der „Morgen-Pin" ist keiner.
      ⚠️ Diese Umrechnung ist NICHT allgemeingültig: Ab dem 25.10.2026 gilt
      wieder MEZ = UTC+1. Wer später neu terminiert, muss OFFSET_STUNDEN prüfen.

   Aufruf:  node skripte/pin-csv-korrigieren.mjs
   Das Skript ist idempotent — schon korrigierte Dateien bleiben unverändert.
   ═══════════════════════════════════════════════════════════════════════════ */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const hier = dirname(fileURLToPath(import.meta.url));
const csvPfad = join(hier, '..', '..', 'assets', 'pinterest', 'pinterest-massenupload.csv');

/* MESZ (Sommerzeit) = UTC+2. Gilt bis 25.10.2026. */
const OFFSET_STUNDEN = 2;

const SPALTEN = [
  'Title',
  'Media URL',
  'Pinterest board',
  'Thumbnail',
  'Description',
  'Link',
  'Publish date',
  'Keywords',
];

/* Aus den Hashtags der Beschreibung echte Suchbegriffe machen. Bewusst KEINE
   erfundenen Begriffe: Was im Text steht, steht auch in den Keywords. */
function keywordsAus(beschreibung) {
  const tags = beschreibung.match(/#[\wäöüßÄÖÜ-]+/g) ?? [];
  const gesehen = new Set();
  const raus = [];
  for (const t of tags) {
    const w = t.slice(1).toLowerCase();
    if (gesehen.has(w)) continue;
    gesehen.add(w);
    raus.push(w);
  }
  return raus.slice(0, 8).join(', ');
}

/* „2026-08-07 09:00" (deutsche Ortszeit) → „2026-08-07T07:00:00" (UTC).
   Bereits korrektes ISO-Format wird unverändert zurückgegeben. */
function nachUtcIso(wert) {
  const w = wert.trim();
  if (!w) return '';
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(w)) return w; // schon richtig
  const m = w.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!m) throw new Error(`Datum nicht lesbar: "${wert}"`);
  const [, j, mo, t, h, min, s] = m;
  /* Date.UTC statt lokaler Zeitrechnung — sonst hängt das Ergebnis an der
     Zeitzone des Rechners, auf dem das Skript läuft. */
  const ms = Date.UTC(+j, +mo - 1, +t, +h - OFFSET_STUNDEN, +min, +(s ?? 0));
  return new Date(ms).toISOString().replace(/\.\d{3}Z$/, '');
}

function feld(v) {
  return `"${String(v).replace(/"/g, '""')}"`;
}

const roh = readFileSync(csvPfad, 'utf8');
const zeilen = roh.split(/\r?\n/).filter((z) => z.trim());
const kopf = zeilen[0].split(',').map((s) => s.trim().replace(/^"|"$/g, ''));
const daten = zeilen.slice(1).map((z) => (z.match(/"([^"]*)"/g) ?? []).map((f) => f.slice(1, -1)));

/* Spalten der ALTEN Datei nach Namen finden, nicht nach Position — dann
   funktioniert das Skript auch nach einem erneuten Lauf. */
const idx = (name) => kopf.indexOf(name);
const iTitel = idx('Title');
const iMedien = idx('Media URL');
const iBoard = idx('Pinterest board');
const iBeschr = idx('Description');
const iLink = idx('Link');
const iDatum = idx('Publish date');
if ([iTitel, iMedien, iBoard, iBeschr, iLink, iDatum].some((i) => i < 0)) {
  console.error('Kopfzeile unerwartet:', kopf.join(' | '));
  process.exit(1);
}

const neu = [];
let fehler = 0;
for (const [n, z] of daten.entries()) {
  const titel = z[iTitel];
  const beschr = z[iBeschr];
  const datumAlt = z[iDatum];
  const datum = nachUtcIso(datumAlt);

  if (titel.length > 100) { console.error(`Zeile ${n + 1}: Titel ${titel.length} > 100`); fehler++; }
  if (beschr.length > 500) { console.error(`Zeile ${n + 1}: Beschreibung ${beschr.length} > 500`); fehler++; }

  neu.push([
    titel,
    z[iMedien],
    z[iBoard],
    '',                    // Thumbnail — bei Bild-Upload leer, so verlangt es Pinterest
    beschr,
    z[iLink],
    datum,
    keywordsAus(beschr),
  ]);
  console.log(`${String(n + 1).padStart(2)}  ${datumAlt.padEnd(17)} → ${datum}`);
}

if (fehler) { console.error(`\n${fehler} Längenverstoß/Verstöße — nichts geschrieben.`); process.exit(1); }

/* Sicherung nur beim ersten Lauf, damit ein zweiter Lauf sie nicht überschreibt. */
const sicherung = csvPfad.replace(/\.csv$/, '_vor-spec-fix.csv');
if (!existsSync(sicherung)) copyFileSync(csvPfad, sicherung);

const raus = [SPALTEN.join(','), ...neu.map((z) => z.map(feld).join(','))].join('\n') + '\n';
writeFileSync(csvPfad, raus, 'utf8');

console.log(`\ngeschrieben: ${csvPfad}`);
console.log(`Spalten: ${SPALTEN.join(' | ')}`);
console.log(`${neu.length} Pins, Zeiten in UTC (deutsche Ortszeit minus ${OFFSET_STUNDEN} h)`);
