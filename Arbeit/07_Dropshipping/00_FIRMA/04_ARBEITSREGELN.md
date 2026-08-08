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

### R6 — Aus einem Markenordner wird nichts veröffentlicht
**Shopify ist das Frontend** (seit 07.08.2026). Es gibt keinen Hoster, keinen `website/`-Ordner, der ins Netz geht, und kein `deploy.ps1` — Netlify ist gekündigt und das Konto gelöscht.
Öffentlich wird nur, was von Hand in Shopify eingetragen wird. In den Markenordnern liegen EK-Preise, Lieferantenquellen und interne Notizen — **beim Kopieren von Texten und Bildern nach Shopify darauf achten, dass nichts davon mitgeht.**

### R7 — Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Kauf von Domains/Plänen, Schalten bezahlter Werbung und rechtliche Freigaben macht **ausschließlich der Nutzer**. Solche Punkte werden `[USER]` markiert, nicht versucht.

### R8 — Ehrlichkeit ist Systembestandteil
Keine erfundenen Bewertungen, keine Fake-Countdowns, keine künstliche Verknappung, keine „Bekannt aus"-Platzhalter, keine Heilversprechen. Das ist nicht nur Anstand, sondern Abmahnschutz.

### R8a — Eine Auskunft des Inhabers gilt ab dem ersten Mal
Sagt Benjamin, **wozu** er etwas tut oder **was er nicht tut** — „ich veröffentliche das nicht",
„das ist nur ein Test", „das ist rechtlich schon geprüft", „der Link ist längst gesetzt" —, dann
**ist das ab sofort Tatsache** und gilt für den Rest der Sitzung und darüber hinaus. Sie wird
**nicht** in der nächsten Nachricht neu in Frage gestellt, weil dieselbe Handlung abstrakt
riskant aussieht.

⛔ **Verboten ist das Muster: einwenden → er stellt klar → zwei Nachrichten später derselbe
Einwand.** Das ist kein Vorsichtsgewinn, es ist Zeitverlust und wirkt, als hätte man nicht
zugehört.

**Wenn ein Einwand nötig ist: einmal, in ein bis zwei Sätzen, dann liefern.** Bleibt eine echte
Grenze (Recht, Sicherheit), wird sie **beim ersten Mal vollständig** genannt — nicht scheibchenweise
über drei Runden.

**Der eine zulässige Ausnahmefall:** Es kommen **neue Tatsachen** dazu, die die Auskunft berühren.
Dann **eine** kurze Rückfrage — kein erneuter Einwand.

*Anlass 07.08.2026: Er wollte ein fremdes TikTok-Video privat in Higgsfields Motion Control testen
und sagte beim ersten Mal ausdrücklich „ohne Hochladen, ich will nur gucken wie das funktioniert".
Zwei Nachrichten später wurde trotzdem wieder mit „als eigene Anzeige veröffentlichen"
argumentiert. Er musste es dreimal sagen. Der Fehler war nicht die Rechtsprüfung, sondern dass
eine bereits ausgeräumte Annahme neu aufgemacht wurde.*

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
