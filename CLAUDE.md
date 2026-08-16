# Firmen-Ebene — gilt für alles unter `work\`

Diese Datei wird in **jedem** Chat unterhalb von `work\` automatisch geladen. Sie enthält nur,
was für alle Marken gleichzeitig gilt. Markenspezifisches gehört in die `CLAUDE.md` der Marke,
Details in `00_BASIS\`.

## ⛔ KEINE GIT-AUFRÄUMBEFEHLE IM WORK-ORDNER (Datenverlust vom 23.09.2026, 19:09 Uhr)

Am 23.09.2026 um 19:09 Uhr stehen im Reflog des work-Repos ein `git stash` (`reset: moving to HEAD`)
und um 19:10 Uhr `checkout: moving from theme/cro-redesign to main`. Danach waren alle Dateien weg,
die nie committet waren: der **komplette Ordner `Fokuwa\`** (CLAUDE.md, LOG.md, UEBERGABE.md, alle
Werkzeuge, fast alle Bilder) und **`E Commerce 2026\Steuern\`** (Kasse, `BUCHUNGEN-2026.xlsx`, alle
Belege). Der Windows-Papierkorb hat nichts davon, Git auch nicht. Rettung nur über den
OneDrive-Papierkorb in der Cloud (Stand 24.09.2026: dafür muss Benjamin zuerst die neuen
Microsoft-Nutzungsbedingungen bestätigen).

⛔ **Im work-Repo niemals:** `git stash` (in jeder Form), `git clean`, `git reset --hard`,
`git checkout <branch>` oder `git switch`, `git restore .`, `git checkout -- .`. Der größte Teil der
Geschäftsdateien ist nicht committet, und jeder dieser Befehle löscht sie ohne Rückfrage, auch
Ordner, die in `.gitignore` stehen.
✅ **Wer Git braucht:** ein eigenes Repo im eigenen Unterordner anlegen (zum Beispiel `Ordvik\`) oder
nur gezielt einzelne Dateien mit `git add <datei>` committen. Vor jedem Git-Befehl `git status`
lesen und nichts tun, was ungetrackte Dateien anfasst.

## Unternehmen

Es gibt **ein** Unternehmen und darunter mehrere Marken.

- **Rechtsform:** Einzelunternehmen (Kleingewerbe), *Benjamin Zänker E-Commerce*
- **Inhaber / EU-verantwortliche Person / Importeur:** Benjamin Zänker
- **Adresse für Impressum, GPSR-Label, LUCID, EAR:** Hindenburgdamm 135, 12203 Berlin
- **Finanzamt:** Berlin Steglitz
- **Kleinunternehmerregelung § 19 UStG:** ja — **die Umsatzgrenze gilt für alle Marken zusammen.**
  Bei Umsatzprognosen und Preisentscheidungen immer über alle Marken rechnen, nie pro Marke.
- **E-Mail-Muster je Marke:** `info@<marke>.de` intern, `support@<marke>.de` kundenseitig (IONOS)
- **Werbebudget-Rahmen:** rund 150 €/Monat pro Marke

Steuer-ID, Steuernummer, Passwörter und Bankdaten stehen **nicht** in Dateien. Nicht danach
suchen, nicht hineinschreiben, bei Bedarf erfragen.

## Sortiment und Konventionen

**Produkte** — Hardware und Textil.

**Modellcodes** — `[KÜRZEL]-[Typ][Nr.]`, z. B. `[KÜRZEL]-KB01`. Identisch als Shopify-SKU, auf dem
Produktetikett und in der Auftragsliste des Lieferanten. Farbe als Suffix: `[KÜRZEL]-KB01-BR`.

**Prüfungen laufen gebündelt am Ende**, nicht während der Arbeit — Skill `launch-pruefung`,
Bericht in die Launch-Checkliste der Marke.

## Arbeitsweise

- **In Phasen arbeiten.** Jede Phase endet mit einer Ergebnis-Checkliste. Auf OK warten, bevor
  die nächste startet.
- **Deutsch, du-Form.** Anfängertauglich erklären, aber Ergebnisse vor Theorie. Fachbegriffe
  kurz einordnen.
- **Alles als Datei.** `PLAN.md` und `TODO.md` durchgehend pflegen, Session-Start immer zuerst
  `TODO.md` lesen.
- **Nichts erfinden.** Lücken als `[OFFEN: …]` markieren. Keine erfundenen Zahlen, Reviews,
  Zertifikate.
- **Vor Ads- und Tool-Entscheidungen: Websuche.** Die Plattformen ändern sich schnell.
- **Werkzeuge vor Handarbeit.** Wo API oder Automation geht — besonders Shopify — direkt
  umsetzen statt Klickanleitung schreiben.
- **Was nur du klicken kannst** (Meta, Google, Behördenportale): nummerierte Anleitung mit
  exakten Menünamen. Screenshots kommen von dir.
- **Ton, wenn das Marken-Briefing nichts anderes sagt:** ruhig, klar, selbstbewusst. Kein
  Marktschreier.
- **Vor jedem Launch:** kompletter Ampel-Prüfbericht in der Launch-Checkliste der Marke —
  Konsistenz, Compliance, Recht, Technik, Finanzen, jede Produktseite. Erst wenn alles grün ist,
  Freigabe.

## Grenzen

- **Lizenzen, Registrierungen und Rechtstexte macht Benjamin selbst.** Nicht ungefragt prüfen,
  nicht als Blocker melden, nicht in Ergebnisse einbauen. Wenn er es will, fragt er danach.
- Wichtige Amtsdokumente vor dem Absenden von Benjamins Mutter gegenlesen lassen — sie führt
  ein eigenes Geschäft.

## Wo was liegt

| Ordner | Inhalt |
|---|---|
| `00_BASIS\` | Der wiederverwendbare Gründer-Kontext, 9 Dateien — Details zu allem oben |
| `Arbeit\07_Dropshipping\` | Das Dropshipping-Geschäft, markenübergreifend |
| `Arbeit\07_Dropshipping\10_MARKEN\` | Katzenkorb |
| `Ordvik\` | Ordvik, Aroma-Stick, Neustart seit 23.09.2026, noch nicht live |
| `PROJEKTE.md` | Welchen Ordner du für welche Arbeit öffnest |

In `00_BASIS\` nachschlagen, wenn es konkret wird: `02` Geschäftsmodell und Supplier Ryan,
`03` Recht und Registrierungen, `04` Technik-Setup, `05` Finanzen und Steuern, `06` Verwaltung,
`08` Checkliste für eine neue Marke.

## Konvention für alle Projektdateien

`CLAUDE.md` beschreibt **was gilt**. Was wann passiert ist, gehört in `LOG.md` daneben und wird
nur gelesen, wenn jemand danach fragt. Erledigte Punkte wandern aus der `CLAUDE.md` heraus,
sobald sie erledigt sind — sonst steht der überholte Zustand neben seiner Korrektur und niemand
weiß mehr, was heute stimmt.

## Obsidian-Vault (seit 02.08.2026)

Dieser Ordner ist gleichzeitig ein **Obsidian-Vault**. Er ändert nichts an der Ordnerstruktur und
an keiner Konvention — Obsidian ist eine **Leseschicht**, keine zweite Ablage.

| Datei | Zweck |
|---|---|
| `000_START.md` | Einstieg für Menschen. Verlinkt Firma, Marken, Konventionen |
| `001_FALLEN.md` | die teuren Erkenntnisse, gesammelt aus den LOG-Dateien |
| `002_OFFEN.md` | Suchen, die `[OFFEN:]`, `[USER]`, `[CLAUDE]`, `⛔` über alle Marken einsammeln |

**Drei Regeln, damit es nicht zur zweiten Wahrheit wird:**

1. ⛔ **Keine Fakten in die Hub-Notizen schreiben.** Sie verlinken und sammeln, nichts weiter.
   Zahlen und IDs stehen in `00_FAKTEN.md` bzw. der `CLAUDE.md` der Marke.
2. **Neue Falle gefunden? In `001_FALLEN.md` eintragen** — mit einem Satz, warum sie nicht
   auffällt, und einem Link zur Quelle. Das ist der eigentliche Wert des Vaults: Fallen, die in
   einer 2.600-Zeilen-`LOG.md` niemand mehr findet.
3. **Marker weiter konsequent setzen.** `[OFFEN: …]`, `[USER]`, `[CLAUDE]`, `⛔` sind die
   Grundlage der Suchen in `002_OFFEN.md`. Wer sie weglässt, macht den Punkt unsichtbar.

⚠️ **Wikilinks brauchen den vollen Pfad.** Dateinamen wiederholen sich absichtlich (`CLAUDE.md`,
`01_TODO.md`, `02_LOG.md` gibt es je Marke). `[[CLAUDE]]` ist deshalb mehrdeutig — immer
`[[Arbeit/07_Dropshipping/10_MARKEN/Katzenkorb/CLAUDE|Katzenkorb]]` schreiben.

⛔ **Obsidian Sync und Publish bleiben aus** (in `.obsidian/core-plugins.json` gesperrt). Der
Vault enthält Einkaufspreise; Publish wäre eine Veröffentlichung.
