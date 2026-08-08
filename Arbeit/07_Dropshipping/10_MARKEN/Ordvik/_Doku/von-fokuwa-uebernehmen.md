# Was Ordvik von Fokuwa übernehmen sollte

*Erstellt 20.07.2026. Fokuwa (`..\..\Fokuwa\`) wird **nicht bearbeitet** — nur gelesen. Dort ist einiges gründlicher durchdacht als bei uns. Diese Liste ist nach Nutzen sortiert, nicht nach Aufwand.*

---

## 1. Rechnungen & Buchhaltung — bei uns komplett unbearbeitet ⚠️ wichtigste Lücke

**Fokuwa:** `Fokuwa/buchhaltung/rechnungssystem.md` — sauber recherchiert, mit Paragraphen und Quellen.
**Ordvik:** dazu gibt es **gar nichts**. Kein Beleg-Konzept, keine Rechnungsnummern, keine Ablage.

Die Kernaussagen gelten für uns **eins zu eins** — gleiche Rechtsform (Kleinunternehmer § 19), gleiche Plattform, gleicher B2C-Markt Deutschland:

- **Es besteht keine Rechnungspflicht im B2C.** § 14 Abs. 2 UStG verlangt eine Rechnung nur gegenüber Unternehmern, juristischen Personen und bei Grundstücksleistungen. Eine Tasche an eine Privatperson ist keiner dieser Fälle.
- **Die Shopify-Bestellbestätigung reicht als Beleg** — sie erfüllt § 312f Abs. 2 BGB (Vertragsbestätigung auf dauerhaftem Datenträger), sofern Produkt, Preis, Gesamtbetrag und Widerrufsbelehrung darin stehen. ➡️ **Bei uns ungeprüft. Nachsehen.**
- **Kein Buchhaltungstool kaufen.** Bei null Umsatz sind 12–46 €/Monat ein bis zwei Werbetage für ein Problem, das wir nicht haben.
- **Kleinunternehmer sind dauerhaft von der E-Rechnungs-*Ausstellung* befreit** (§ 34a UStDV). Die kursierende Behauptung „ab 2027 auch Kleinunternehmer" ist falsch. **Empfangen** müssen wir E-Rechnungen aber seit 01.01.2025 — E-Mail-Postfach genügt, das Original-XML muss unverändert archiviert werden, ein PDF-Ausdruck reicht nicht.
- **Pflichtangaben nach § 34a UStDV**, falls wir doch eine Rechnung ausstellen — die Liste steht dort fertig. Achtung: **Steuernummer fehlt bei uns genauso wie bei Fokuwa.**

**Zu tun:** Datei `Ordvik/_Doku/rechnungssystem.md` nach Fokuwa-Vorbild anlegen (Namen/Produkte tauschen), Shopify-Bestellbestätigung auf die Pflichtangaben prüfen, Ordner `buchhaltung/belege/` anlegen.

---

## 2. Retouren-Entscheidungsregeln nach Warenwert — sehr klug, direkt übertragbar

**Fokuwa:** `Fokuwa/support/retouren-regeln.md`

Der Kerngedanke: Die Rücksendeadresse ist **immer Berlin, niemals China**. Was zurückkommt, liegt bei dir zu Hause. Bei billiger Ware kostet die Rücknahme mehr als die Ware wert ist — deshalb feste Regeln, **damit man nicht jedes Mal neu rechnet und am Ende aus Erschöpfung kulant wird.**

Auf unsere Einkaufspreise übertragen:

| Produkt | EK | Regel nach Fokuwa-Logik |
|---|---|---|
| Kulturbeutel | 4,89 € | unter 10 € → **sofort erstatten, Ware behalten lassen** |
| Packwürfel-Set | 7,49 € | unter 10 € → **sofort erstatten, Ware behalten lassen** |
| Kabel-Organizer | 11,85 € | 10–20 € → erstatten ohne Rücksendung bei Mangel; Rücksendung nur beim reinen Widerruf |
| Organizer-Tasche | 24,70 € | über 20 € → **Rücksendung verlangen**, Erstattung nach Eingang |

**Immer erstatten ohne Rücksendung**, unabhängig vom Wert: Paket nie angekommen (>30 Tage ohne Scan), sichtbar beschädigt (Foto genügt), falscher Artikel geliefert.

**Was rechtlich unberührt bleibt:** Das 14-Tage-Widerrufsrecht wird immer vollständig erfüllt. Die Regeln betreffen nur, ob wir die Ware *zusätzlich* zurückverlangen. Rücksendekosten trägt der Kunde — **weil es in unserer Widerrufsbelehrung steht** (§ 357 BGB); stünde es nicht dort, müssten wir sie tragen.

---

## 3. Fertige deutsche E-Mail-Flow-Texte

**Fokuwa:** `Fokuwa/automation/klaviyo/flow-texte.md` — fünf Flows, einfügefertig, du-Form, kein Marketing-Geschrei.

⛔ *Der ursprüngliche Anlass ist weg: Klaviyo wurde am 07.08.2026 gekündigt, das Konto ist
gelöscht — es gibt keinen Newsletter mehr. Die Texte selbst bleiben brauchbar, falls je ein
Mailversand dazukommt. `[OFFEN: ob Shopify E-Mail als Ersatz eingerichtet wird — nicht entschieden]`*

**Der Grundsatz, der sich durch alle Fokuwa-Mails zieht, ist der wertvollste Teil:**
> Die Lieferzeit wird **aktiv angesprochen, bevor der Kunde nervös wird** — nicht versteckt. Das ist der wirksamste Hebel gegen Support-Aufwand und Stornos.

Bei uns sind es **10–15 Werktage**. Das gehört in die Bestellbestätigung und in die erste Willkommens-Mail, nicht ins Kleingedruckte. Kombiniert mit dem Mehrpaket-Hinweis (siehe `CLAUDE.md`) deckt das die zwei häufigsten Support-Anlässe im Dropshipping ab.

---

## 4. Struktur-Ideen, die wir nicht haben

| Fokuwa | Was es bringt | Für Ordvik |
|---|---|---|
| `verwaltung/fokuwa-fristen.ics` | Steuer- und Meldefristen als Kalenderdatei zum Importieren | LUCID-Meldung, EÜR, USt-Voranmeldung — bei uns nirgends terminiert |
| `cro/test-backlog.md` + `cro/ergebnisse/` | CRO-Tests werden **geplant und ausgewertet**, nicht nur gemacht | wir ändern Dinge und messen nichts |
| `support/templates.md` | vorformulierte Antworten auf Standardfragen | spart Zeit ab der ersten Bestellung |
| `legal/produkt-doku/` | Produktsicherheits-/GPSR-Doku je Artikel abgelegt | wir haben GPSR nur auf der Website, keine Ablage |
| `buchhaltung/bestellbestaetigung-baustein.md` | Textbaustein für die Shopify-Bestätigungsmail | unsere Bestätigungsmail ist Shopify-Standard, ungeprüft |

---

## Stand der Umsetzung (20.07.2026)

| | Status |
|---|---|
| Bestellbestätigung prüfen | ✅ **geprüft — war bereits in Ordnung.** Shopify hängt für deutsche Bestellungen AGB und Widerrufsbelehrung automatisch als PDF an (§ 312f BGB erfüllt). Details in `../CLAUDE.md`. |
| Mehrpaket-Hinweis | ✅ eingebaut in Versandseite, Warenkorb, Shopify-Versandrichtlinie und Versandbestätigungsmail |
| Retouren-Regeln | ✅ **`retouren-regeln.md`** angelegt, auf unsere EK gerechnet |
| Rechnungssystem / Buchhaltung | ✅ zentral in `00_FIRMA/20_Finanzen/` — `00_VERFAHRENSDOKU.md` + `01_RECHNUNGSNUMMERN.md` |
| Fristen-Kalender (.ics) | ⬜ offen — Fokuwa hat eine fertige Datei, firmenweite Termine fehlen noch |
| CRO-Test-Backlog | ⬜ offen — wir ändern Dinge und messen nichts |
| Support-Antwortvorlagen | ⬜ offen (eine Vorlage steckt schon in `retouren-regeln.md`) |
| GPSR-Produktdoku ablegen | ⬜ offen — steht nur auf der Website, keine Ablage |
