# COCKPIT — Zänker E-Commerce

*Nachgeführt: 2026-07-19 · Erste Datei, die man öffnet. Pflege: erster Arbeitstag des Monats.*

---

## Marken auf einen Blick

| Marke | Ampel | Größter Blocker gerade |
|---|---|---|
| **Ordvik** | 🟡 | **Geschäftsadresse fehlt** → Shopify blockt Shop-Eröffnung + Passwortschutz. Zahlung läuft ✓ |
| **Kvistra** | 🟡 | Zahlungsanbieter nicht aktiv · Passwortschutz noch an |
| **Mysvik** | 🟡 | Zahlungsanbieter nicht aktiv · Passwortschutz noch an |
| **Lyftra** | 🔴 | Kein Shopify-Store, keine echten Produkte, Kauf-Links sind Platzhalter |
| **Fokuwa** 🔒 | 🟡 | eigenes Projekt, eigene Sitzung — Status in `Fokuwa/TODO.md` |

Ampel: 🟢 verkauft · 🟡 fast startklar · 🔴 nicht verkaufsfähig · ⚪ Idee

---

## ⚠️ UMSATZ-AMPEL §19 — die wichtigste Zahl der Firma

**Umsatz 2026 kumuliert (alle Marken **plus** sonstige selbständige Tätigkeiten): `[OFFEN: 0 € — noch keine Bestellung]`**
**Grenzen 2026:** 25.000 € (Vorjahr) · 100.000 € (laufendes Jahr, taggenau)
**Ampel:** 🟢
**Quelle:** `20_Finanzen/2026/00_JAHRESUEBERSICHT.md`
**Zuletzt geprüft:** 2026-07-19

> **Der teuerste Denkfehler bei mehreren Marken:** Die Grenze gilt **nicht pro Shop**, sondern
> für die **Summe aller Tätigkeiten derselben Person**. Vier Marken mit je 8.000 € sind
> 32.000 € — Kleinunternehmerstatus weg, rückwirkend Umsatzsteuer fällig, ohne dass sie je
> von Kunden eingesammelt wurde. **Monatlich prüfen. Vorwarnung ab 80.000 €.**
>
> Zählt auch dazu: Einnahmen aus Webdesign o. Ä. → siehe `01_STAMMDATEN.md`, Frage „Ein Unternehmen oder zwei?"

---

## Nächste Fristen
Vollständig in `02_FRISTEN.md`.

| Datum | Was |
|---|---|
| 2026-10-14 | Shopify-Aktionspreis (1 €/Monat) endet — Pläne vorher prüfen |
| 2027-05-15 | LUCID-Jahresmengenmeldung |
| 2027-07-31 | Einkommensteuererklärung + EÜR für 2026 |

---

## Wo finde ich was

| Frage | Datei |
|---|---|
| Wer bin ich steuerlich, welche Nummern | `01_STAMMDATEN.md` |
| Wann ist was fällig | `02_FRISTEN.md` |
| Welche Accounts laufen, was kosten sie | `03_KONTENREGISTER.md` |
| Wie wird gearbeitet | `04_ARBEITSREGELN.md` |
| Wie ist ein Markenordner aufgebaut | `30_Vorlagen/00_ORDNER-STANDARD.md` |
| Handgriffe (Shopify, DSers, Deploy) | `40_Wissen/` |
| Eine bestimmte Marke | `..\10_MARKEN\<Marke>\CLAUDE.md` |

---

## 🔒 Fokuwa
Liegt unter `..\Fokuwa\`, folgt einem **eigenen** Muster und läuft in einer eigenen Sitzung.
**Nicht bearbeiten** — Lesen zum Abschauen ist erwünscht. Einstieg dort: `TODO.md` → `BRIEFING.md`.
Der Deploy-Ordner heißt dort `web/` statt `website/` (bewusste Ausnahme).

**Wichtig für die Buchhaltung:** Fokuwas `verwaltung/` enthält möglicherweise die einzigen
Nachweise zu Gewerbe und LUCID. Bei der EÜR beide Quellen ziehen und die Nummern zusätzlich
in `01_STAMMDATEN.md` eintragen.
