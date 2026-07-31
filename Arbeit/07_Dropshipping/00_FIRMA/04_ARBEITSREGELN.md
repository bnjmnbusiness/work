# ARBEITSREGELN — gelten in der ganzen Firma

*Stand: 2026-07-19 · Diese Regeln stehen genau hier und nirgendwo sonst. Marken-`CLAUDE.md` verweisen mit einer Zeile darauf.*

---

### R1 — Ein Fakt, eine Doku-Datei; Ausfertigungen sind listenpflichtig
`00_FAKTEN.md` ist die Wahrheit der Dokumentation. HTML, `consent.js` und das Shopify-Backend sind **Ausfertigungen** — dort sind Kopien unvermeidbar. Deshalb listet `00_FAKTEN.md` zu jeder ID die Codestellen. Ändert sich ein Fakt, ist diese Liste die Abarbeitungsliste. In `.md`-Dateien wird eine Zahl nie ein zweites Mal notiert.

### R2 — Zeitformen trennen
FAKTEN = jetzt · TODO = später · LOG = früher · CLAUDE.md = zeitlos.
Kein Satz der Form „NEU am TT.MM.: X gemacht, Y fehlt noch". Der zerfällt in drei Dateien.

### R3 — Kein Datum in Überschriften
Nur in Logzeilen und Statuszeilen. Sonst veraltet die Gliederung.

### R4 — Löschen ist Pflege
Was nicht mehr gilt, kommt raus (Zeile ins LOG oder nach `99_ARCHIV/`). LOG jahresweise rotieren.

### R5 — Nichts erfinden
Fehlendes wird `[OFFEN: was genau fehlt]` markiert, nie geschätzt. Gilt besonders für Maße, Material, Lieferzeiten, Register-Nummern und alles, was live geht.

### R6 — `website/` ist öffentlich
Dort liegen ausschließlich `.html/.css/.js/.svg`/Bilder/`robots.txt`. Keine `.md`, keine Skripte, keine EK-Preise, keine Lieferanten-Item-IDs. Deployt wird **nur** über `00_FIRMA/50_Skripte/deploy.ps1`. Exit 0 = Freigabe.

### R7 — Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Kauf von Domains/Plänen, Schalten bezahlter Werbung und rechtliche Freigaben macht **ausschließlich der Nutzer**. Solche Punkte werden `[USER]` markiert, nicht versucht.

### R8 — Ehrlichkeit ist Systembestandteil
Keine erfundenen Bewertungen, keine Fake-Countdowns, keine künstliche Verknappung, keine „Bekannt aus"-Platzhalter, keine Heilversprechen. Das ist nicht nur Anstand, sondern Abmahnschutz.

### R9 — Entscheidungen mit Begründung *und* Kosten dokumentieren
Nicht „Preis auf 23,95 €", sondern „23,95 € statt 26,95 €: kostet 2,82 € Deckungsbeitrag, Break-even-ROAS 1,56 → 1,66, Marktvorteil wiegt das auf."

### R10 — Keine Passwörter in Dateien. Niemals.
Passwörter gehören in einen Passwort-Manager (Empfehlung: Bitwarden, kostenlos). In Dateien steht ausschließlich der Eintragsname. Auch nicht „nur kurz", auch nicht das Shop-Vorschaupasswort.

### R11 — Obergrenze
`00_FAKTEN.md` und `CLAUDE.md` bleiben unter 200 Zeilen. Überschuss wandert in eine thematische Datei. Größe allein ist ein Fehler.

### R12 — Sitzungs-Protokoll
**Start:** `01_TODO.md`, dann `00_FAKTEN.md`.
**Ende — drei Handgriffe, unter zwei Minuten:**
1. geänderte Fakten in `00_FAKTEN.md` korrigieren
2. erledigte Punkte aus `01_TODO.md` **löschen**
3. drei Zeilen in `02_LOG.md`

Zusätzlich am ersten Arbeitstag des Monats: `02_FRISTEN.md` durchsehen + Umsatzzeile im Cockpit aktualisieren.
Alles wird Datei. Nichts bleibt im Chat.

### R13 — DSers: firmenweites Verbot
Kein „Push to Shopify", kein Import ohne Rücksprache. Automatische Preisaktualisierung bleibt auf **„Nichts tun"**. Ein Push überschreibt Preise und Varianten-IDs — das ist in diesem Projekt schon einmal passiert und hat alle Kauf-Links zerstört.

### R14 — Backup
`07_Dropshipping` liegt in einem synchronisierten Verzeichnis **oder** wird wöchentlich als ZIP auf einen externen Datenträger kopiert. Verantwortlich: Nutzer. Dieser Ordner enthält Bankdaten, EK-Preise und Belege — er wird nie in ein Repository mit Remote gelegt und nie geteilt.
