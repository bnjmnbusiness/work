# 000 · START

*Einstiegsnotiz des Vaults · angelegt 2026-08-02*

> Diese Datei ist **für Menschen in Obsidian**. Für Claude-Sitzungen gilt weiter
> [[CLAUDE|work/CLAUDE.md]] → dann die `CLAUDE.md` der jeweiligen Marke.
> **Diese Notiz ersetzt keine Wahrheitsquelle** — sie verlinkt nur.

---

## Die drei Fragen, mit denen man hier anfängt

| Frage | Notiz |
|---|---|
| **Was ist gerade dran?** | [[002_OFFEN\|Offene Punkte über alle Marken]] |
| **Worauf trete ich schon wieder rein?** | [[001_FALLEN\|Fallen & Lehren]] ← die teuersten Erkenntnisse |
| **Wie ist alles aufgebaut?** | [[PROJEKTE\|PROJEKTE.md]] |

---

## Firma

Alles, was an der **Person** hängt — Steuer, Register, Konten, Fristen, Belege.

- [[Arbeit/07_Dropshipping/00_FIRMA/02_FRISTEN|Fristen]] — die **eine** Terminliste. Nächster harter Termin: **10.10.2026** (1. USt-Voranmeldung wegen Reverse Charge)
- [[Arbeit/07_Dropshipping/00_FIRMA/01_STAMMDATEN|Stammdaten]] · [[Arbeit/07_Dropshipping/00_FIRMA/03_KONTENREGISTER|Kontenregister]] · [[Arbeit/07_Dropshipping/00_FIRMA/04_ARBEITSREGELN|Arbeitsregeln R1–R14]]
- [[Arbeit/07_Dropshipping/00_FIRMA/10_Recht/behoerden-und-pflichten|Behörden & Pflichten]] — die vier Rechtsgebiete
- [[Arbeit/07_Dropshipping/00_FIRMA/30_Vorlagen/00_ORDNER-STANDARD|Ordner-Standard]] — die Bauanleitung für jeden Markenordner

## Grundlagen

- [[CLAUDE|Firmen-CLAUDE.md]] — was für alle Marken gilt
- [[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]] — Marken-Übersicht, feste Regeln
- [[00_BASIS/00-LIES-MICH-ZUERST|00_BASIS]] — der wiederverwendbare Gründer-Kontext, 9 Dateien

---

## Marken

### 🟢 Katzenkorb — Kratzkorb aus Baumwollseil · Shop ist live
- [[Arbeit/07_Dropshipping/10_MARKEN/Katzenkorb/CLAUDE|Was gilt]] ← maßgeblich
- [[Arbeit/07_Dropshipping/10_MARKEN/Katzenkorb/08_LAUNCH-CHECKLISTE|Was noch fehlt]]
- [[Arbeit/07_Dropshipping/10_MARKEN/Katzenkorb/13_UNIT-ECONOMICS|Unit Economics]] — einzige Quelle für DB und Break-even
- [[Arbeit/07_Dropshipping/10_MARKEN/Katzenkorb/LOG|Historie]]

### ⛔ Aufgegeben
Alle früheren Marken sind aufgegeben und werden **nicht** wiederbelebt — auch nicht teilweise, auch
nicht als Vorlage. Die vollständige Sperrliste der Namen steht in
[[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]] § 7.

⚠️ **Ein gelöschter Ordner kündigt keinen Shopify-Store.** Welche Stores noch abgerechnet werden,
ist offen — der Punkt steht in [[002_OFFEN|002_OFFEN.md]] mit Datum.

---

## Die vier Zeitformen — gilt in jedem Markenordner

Das ist die wichtigste Konvention des ganzen Systems. Wer sie bricht, erzeugt
Widersprüche, die niemand mehr auflösen kann.

| Datei | Zeit | Inhalt |
|---|---|---|
| `CLAUDE.md` | **zeitlos** | was gilt, Verbote, Router |
| `00_FAKTEN.md` | **jetzt** | IDs, Preise, Handles |
| `01_TODO.md` | **später** | offene Arbeit, Gates |
| `02_LOG.md` | **früher** | was passiert ist |

**Erledigtes wandert aus `CLAUDE.md` heraus, sobald es erledigt ist** — sonst steht der
überholte Zustand neben seiner Korrektur und niemand weiß mehr, was heute stimmt.

---

## ⚠️ Sicherheit dieses Vaults

Dieser Ordner enthält **Einkaufspreise, Lieferantenquellen, Registernummern und interne
Notizen**. Daraus folgen drei Regeln:

1. ⛔ **Obsidian Sync und Obsidian Publish bleiben aus.** Beide sind in
   `.obsidian/core-plugins.json` bereits auf `false` gesetzt. Nicht einschalten — Publish würde
   Einkaufspreise ins Netz stellen, Sync sie auf fremde Server legen.
2. ⚠️ **Community-Plugins sind fremder Code mit Vollzugriff auf den ganzen Vault.** Nur
   installieren, wenn der Nutzen konkret ist — nicht auf Vorrat.
3. ⚠️ **Backup ist ungelöst.** Es gibt aktuell keine laufende Sicherung dieses Ordners. Die
   Arbeitsregel R14 verlangt ein wöchentliches ZIP auf einen externen Datenträger — das ist die
   einzige Absicherung, solange nichts anderes eingerichtet ist.

🆕 **Seit 07.08.2026 geht aus diesem Ordner gar nichts mehr ins Netz.** Die eigengebaute Website
ist aufgegeben, **Shopify ist das Frontend**, Netlify ist gekündigt und das Konto gelöscht. Damit
gibt es keinen Upload-Weg und kein `deploy.ps1` mehr, über den versehentlich Einkaufspreise oder
Lieferantenquellen veröffentlicht werden könnten.
