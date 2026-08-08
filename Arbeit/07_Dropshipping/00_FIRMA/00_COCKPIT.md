# COCKPIT — Zänker E-Commerce

*Nachgeführt: 2026-08-01 · Erste Datei, die man öffnet. Pflege: erster Arbeitstag des Monats.*

---

## Marken auf einen Blick

| Marke | Ampel | Größter Blocker gerade |
|---|---|---|
| **Ordvik** | 🟡 | **Kaufbar und live, Meta steht.** Offen: **USt-IdNr.** (wartet auf ELSTER-Post) · Conversions API auf „pending" · Geschäftsadresse in Shopify · eigene Produktfotos |
| **Kelnora** | 🔵 | **Im Aufbau.** Name geprüft, Sortiment entschieden (Homewear/Wärmetextilien). Blocker: **Textilkennzeichnung** — Materialangaben unbestätigt. Website ist noch die alte Mysvik-Fassung. Termin: **14.10.2026** |
| **Sipra** | 🟡 | Bestandsverfolgung teils auf 0 → nicht bestellbar |
| **Kurogane** | ⚪ | Shopify-Handle `[OFFEN]` |
| **Fokuwa** 🔒 | 🟡 | eigenes Projekt, eigene Sitzung — Status in `Fokuwa/TODO.md` |

Ampel: 🟢 verkauft · 🟡 fast startklar · 🔴 nicht verkaufsfähig · ⚪ Idee

⛔ **Kvistra und die Marke Mysvik werden eingestellt** (Inhaber, 01.08.2026) — beide haben nie
verkauft, also kein Nachlauf.

⚠️ **Nicht verwechseln:** `pnucva-jn` heißt im Admin **NORDWOLKE** und lief in der Doku bisher
als „Mysvik". **Derselbe Store — und er bleibt.** Der Inhaber will ihn als NORDWOLKE starten.
Aufgegeben ist die *Marke* Mysvik, nicht der Store.

| Store | Anzeigename | Plan | Status |
|---|---|---|---|
| `kvistra` | Kvistra | Basic, 1 € | ✅ gekündigt, Deaktivierung **15.08.2026** |
| `pnucva-jn` | **NORDWOLKE** | 1 €/Monat **bis 14.10.2026, danach 36 €** | 🔵 **bleibt — nicht kündigen** |

⏰ Ab **14.10.2026** kostet NORDWOLKE 36 €/Monat. Bis dahin sollte der Start stehen oder die
Entscheidung fallen.
🆕 `[OFFEN: Namensprüfung NORDWOLKE (DPMA/TMview) + LUCID-Markenname ergänzen — bisher stehen
dort nur Fokuwa, Ordvik, Sipra]`

✅ **DSers-Sorge ausgeräumt:** DSers ist **direkt in `ordvik-store` installiert** — Ordvik hängt
an keiner fremden Verbindung. Kein bezahltes Abo irgendwo (beide Stores **0,00 €**).

⛔ **Lyftra gibt es nicht mehr** (22.07.2026) — Name markenrechtlich belastet (`EUTM 019340040
„LIFTA"` deckt „Bags; Backpacks"). Produkte sind nach Ordvik übernommen.

✅ **Bei Ordvik erledigt (Stand 01.08.):** Domain live samt DNS, Deploy live, Gewerbe, LUCID
(**DE1283151979821**, Marke Ordvik seit 22.07.), Kaufweg verifiziert, Meta-Domain verifiziert,
Facebook-Seite und Datensatz `2475060593004232` im Portfolio, **Werbekonto `1059216810416062`
in EUR mit hinterlegter Zahlungsmethode**, Warenkorbabbrecher-Mail aktiv.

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
| Handgriffe (Shopify, DSers, Bilder) | `40_Wissen/` |
| Eine bestimmte Marke | `..\10_MARKEN\<Marke>\CLAUDE.md` |

---

## 🔒 Fokuwa
Liegt unter `..\Fokuwa\`, folgt einem **eigenen** Muster und läuft in einer eigenen Sitzung.
**Nicht bearbeiten** — Lesen zum Abschauen ist erwünscht. Einstieg dort: `Fokuwa\CLAUDE.md`.
*(Der frühere Hinweis auf Fokuwas Deploy-Ordner `web/` ist gestrichen: Seit dem 07.08.2026 gibt
es keinen Deploy mehr — Netlify ist gekündigt, das Konto gelöscht, Shopify ist das Frontend.)*

**Wichtig für die Buchhaltung:** Fokuwas `verwaltung/` enthält möglicherweise die einzigen
Nachweise zu Gewerbe und LUCID. Bei der EÜR beide Quellen ziehen und die Nummern zusätzlich
in `01_STAMMDATEN.md` eintragen.
