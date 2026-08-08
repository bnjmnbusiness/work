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

- [[Arbeit/07_Dropshipping/00_FIRMA/00_COCKPIT|Cockpit]] — Ampel je Marke, § 19-Umsatzgrenze. **Erste Datei des Monats.**
- [[Arbeit/07_Dropshipping/00_FIRMA/02_FRISTEN|Fristen]] — die **eine** Terminliste. Nächster harter Termin: **10.10.2026** (1. USt-Voranmeldung wegen Reverse Charge)
- [[Arbeit/07_Dropshipping/00_FIRMA/01_STAMMDATEN|Stammdaten]] · [[Arbeit/07_Dropshipping/00_FIRMA/03_KONTENREGISTER|Kontenregister]] · [[Arbeit/07_Dropshipping/00_FIRMA/04_ARBEITSREGELN|Arbeitsregeln R1–R14]]
- [[Arbeit/07_Dropshipping/00_FIRMA/30_Vorlagen/00_ORDNER-STANDARD|Ordner-Standard]] — die Bauanleitung für jeden Markenordner

## Grundlagen

- [[CLAUDE|Firmen-CLAUDE.md]] — was für alle Marken gilt
- [[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]] — Marken-Übersicht, feste Regeln
- [[00_BASIS/00-LIES-MICH-ZUERST|00_BASIS]] — der wiederverwendbare Gründer-Kontext, 9 Dateien

---

## Marken

### 🟡 Ordvik — Reise-Organizer · geht zuerst live
- [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/CLAUDE|Was gilt]] ← maßgeblich
- [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/00_LAUNCH-CHECKLISTE|Was noch fehlt]]
- [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/_Doku/unit-economics|Unit Economics]] — einzige Quelle für DB und Break-even
- [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/_Doku/behoerden-und-pflichten|Behörden & Pflichten]] — 342 Zeilen, vier Rechtsgebiete
- [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/LOG|Historie]]

### 🔵 Kelnora — im Aufbau
- [[Arbeit/07_Dropshipping/10_MARKEN/Kelnora/CLAUDE|Was gilt]]
- [[Arbeit/07_Dropshipping/10_MARKEN/Kelnora/01_TODO|Die Gates 0–4]]
- [[Arbeit/07_Dropshipping/10_MARKEN/Kelnora/namensrecherche|Namensprüfung]] — drei Namen, zwei gescheitert

### 🟡 Sipra — Trinken, Küche
- [[Arbeit/07_Dropshipping/10_MARKEN/Sipra/00_FAKTEN|Fakten]] · [[Arbeit/07_Dropshipping/10_MARKEN/Sipra/01_TODO|TODO]] · [[Arbeit/07_Dropshipping/10_MARKEN/Sipra/02_LOG|LOG]]

### 🔒 Fokuwa — eigenes Projekt, **nicht bearbeiten**
Lesen zum Abschauen ist erwünscht, schreiben nicht.
- [[Arbeit/07_Dropshipping/Fokuwa/BRIEFING|Briefing]] · [[Arbeit/07_Dropshipping/Fokuwa/TODO|TODO]]

### ⛔ Beendet
**Kvistra** (gekündigt, Deaktivierung 15.08.2026) · **Mysvik** (Marke aufgegeben — der Store lebt als Kelnora weiter, siehe [[001_FALLEN|Falle 2]])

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
