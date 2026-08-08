# 002 · OFFENE PUNKTE — über alle Marken

*Angelegt 2026-08-02 · Zurück zu [[000_START]]*

> **Wozu diese Notiz:** Deine Doku benutzt seit Wochen konsequente Marker — `[OFFEN: …]`,
> `[USER]`, `[CLAUDE]`, `⛔`, `⬜`. Genau deshalb braucht es hier **kein Plugin und keine neue
> Liste**: Obsidians Suche kann sie über alle 237 Dateien einsammeln.
>
> Eine zweite Liste zu führen wäre der Fehler — dann gibt es zwei Wahrheiten.

---

## Was im Vault steckt (Stand 2026-08-02)

| Marker | Bedeutung | Treffer | Dateien |
|---|---|---|---|
| `[OFFEN:` | eine Lücke, die benannt ist statt geraten | **298** | 60 |
| `[USER]` | nur der Inhaber kann es — Login, Zahlung, Identität, OAuth | **150** | 28 |
| `[CLAUDE]` | kann der Assistent übernehmen | **75** | 8 |
| `⛔` | Verbot oder harter Blocker | **141** | 36 |
| `⬜` | offener Haken | **92** | 23 |
| `- [ ]` | Aufgabe in einer Checkliste | **309** | 19 |

Die Zahl 298 ist **kein Rückstand**, sondern Absicht: Regel R5 lautet „nichts erfinden, Lücken
als `[OFFEN: …]` markieren". Jeder dieser Marker ist eine bewusst nicht erfundene Zahl.

---

## Die Suchen, die du brauchst

In Obsidian **Strg + Umschalt + F** (Suche im Vault), dann eine Zeile hier hineinkopieren.
Über den Stern rechts kannst du jede Suche als **Lesezeichen** speichern.

### Was muss ich selbst machen?
```
"[USER]"
```

### Was kann der Assistent übernehmen?
```
"[CLAUDE]"
```

### Wo sind noch echte Lücken?
```
"[OFFEN:"
```

### Nur eine Marke — Beispiel Ordvik
```
path:Ordvik "[OFFEN:"
```

### Alle Verbote und harten Blocker
```
⛔
```

### Nur die Firmen-Ebene (Steuer, Register, Fristen)
```
path:00_FIRMA "[OFFEN:"
```

### Offene Haken in den Gates von Kelnora
```
path:Kelnora "- [ ]"
```

⚠️ **Backups ausschließen, falls doch etwas auftaucht:** `-path:_backup -path:99_ARCHIV`
(die Ausschlüsse in `.obsidian/app.json` sollten das schon erledigen)

---

## Wo die echten Arbeitslisten stehen

Diese Notiz **sammelt** nur. Gearbeitet wird in den Dateien selbst — dort wird auch abgehakt:

| Marke | Arbeitsliste |
|---|---|
| Ordvik | [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/00_LAUNCH-CHECKLISTE\|00_LAUNCH-CHECKLISTE.md]] — 16 Punkte in vier Dringlichkeitsstufen |
| Kelnora | [[Arbeit/07_Dropshipping/10_MARKEN/Kelnora/01_TODO\|01_TODO.md]] — Gates 0–4 |
| Sipra | [[Arbeit/07_Dropshipping/10_MARKEN/Sipra/01_TODO\|01_TODO.md]] |
| Firma | [[Arbeit/07_Dropshipping/00_FIRMA/02_FRISTEN\|02_FRISTEN.md]] · [[Arbeit/07_Dropshipping/00_FIRMA/00_COCKPIT\|00_COCKPIT.md]] |

---

## Die Punkte, die gerade wirklich zählen

*Handpflege — beim nächsten Durchgang gegenlesen. Alles andere findet die Suche.*

### ⏰ Mit Datum
- **10.10.2026** — 1. Umsatzsteuer-Voranmeldung (Reverse Charge auf Meta-Ads, § 13b UStG).
  Der einzige Punkt, dessen Schaden sicher eintritt, wenn nichts passiert.
- **14.10.2026** — Shopify-Aktionspreis endet. Danach 36 €/Monat je Store statt 1 €.
  Betrifft **Kelnora** (`pnucva-jn`) — bis dahin muss der Shop stehen oder die Entscheidung fallen.
- **15.08.2026** — Kvistra wird deaktiviert. Bereits gekündigt, nichts zu tun.

### 🔴 Blockiert den ersten Werbeeuro
- **USt-IdNr.** ins Meta-Werbekonto — wartet auf die ELSTER-Post. Ohne Nummer schlägt Meta 19 %
  auf und § 13b schuldet man trotzdem → Doppelbelastung.
- **Conversions API steht auf „Connection pending"** — bisher nur 3 `PageView`, kein `Purchase`.
  Bei null Bestellungen plausibel, aber unbewiesen.

### 🟠 Hängt an nichts und wird trotzdem vergessen
- **Krankenkasse** anrufen, Status schriftlich feststellen lassen. Die Kasse erfährt nichts von
  der Gewerbeanmeldung, und § 25 SGB IV erlaubt vier Jahre rückwirkende Nachforderung.
- **Produkthaftpflicht** — drei Angebote, China-Bezug offen angeben. Es gibt keinen
  rückwirkenden Versicherungsschutz.

### 🟢 Der größte Qualitätshebel, blockiert aber nichts
- **Eigene Produktfotos.** Solange Lieferantenbilder auf der Seite stehen, führt eine
  Rückwärts-Bildersuche vom 54,95-€- zum 29-€-Angebot desselben Artikels. Das ist keine
  Optikfrage, sondern eine Margenfrage.
