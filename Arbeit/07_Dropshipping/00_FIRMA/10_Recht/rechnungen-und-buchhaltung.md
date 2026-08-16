# Rechnungen, Retouren und Buchhaltung — firmenweit

*Stand: 2026-08-16 · Gilt für jede Marke des Einzelunternehmens.*

> **Woher das kommt:** Diese Punkte sind aus einer Gegenüberstellung zweier Marken-Ordner
> entstanden — der eine hatte Buchhaltung und Retouren sauber durchdacht, der andere gar nicht.
> Beide Ordner gibt es nicht mehr; die Regeln daraus gelten weiter, weil sie an der Rechtsform
> hängen, nicht an einer Marke. **Sortiert nach Nutzen, nicht nach Aufwand.**

---

## 1. Rechnungen — was im B2C wirklich gilt

Gleiche Rechtsform (Kleinunternehmer § 19 UStG), gleiche Plattform, gleicher B2C-Markt
Deutschland — deshalb gilt das für jede Marke gleich:

- **Es besteht keine Rechnungspflicht im B2C.** § 14 Abs. 2 UStG verlangt eine Rechnung nur
  gegenüber Unternehmern, juristischen Personen und bei Grundstücksleistungen. Ein Konsumartikel
  an eine Privatperson ist keiner dieser Fälle.
- **Die Shopify-Bestellbestätigung reicht als Beleg** — sie erfüllt § 312f Abs. 2 BGB
  (Vertragsbestätigung auf dauerhaftem Datenträger), sofern Produkt, Preis, Gesamtbetrag und
  Widerrufsbelehrung darin stehen.
  ✅ **Einmal geprüft und in Ordnung befunden:** Shopify hängt für deutsche Bestellungen AGB und
  Widerrufsbelehrung automatisch als PDF an. **Bei jedem neuen Store erneut nachsehen** — die
  Einstellung hängt am Store, nicht am Konto.
- **Kein Buchhaltungstool kaufen.** Bei diesem Volumen sind 12–46 €/Monat ein bis zwei
  Werbetage für ein Problem, das es nicht gibt.
- **Kleinunternehmer sind dauerhaft von der E-Rechnungs-*Ausstellung* befreit** (§ 34a UStDV).
  Die kursierende Behauptung „ab 2027 auch Kleinunternehmer" ist falsch. **Empfangen** müssen
  wir E-Rechnungen seit 01.01.2025 — E-Mail-Postfach genügt, das **Original-XML** muss
  unverändert archiviert werden, ein PDF-Ausdruck reicht nicht.
- **Pflichtangaben nach § 34a UStDV**, falls doch eine Rechnung ausgestellt wird: vollständig in
  `..\20_Finanzen\01_RECHNUNGSNUMMERN.md`. ⚠️ Die **Steuernummer fehlt bis heute** — ohne sie ist
  keine formell korrekte Rechnung möglich.

---

## 2. 🔑 Retouren — Entscheidungsregeln nach Warenwert

Der Kerngedanke: **Die Rücksendeadresse ist immer Berlin, niemals das Herkunftsland.** Was
zurückkommt, liegt bei dir zu Hause. Bei billiger Ware kostet die Rücknahme mehr, als die Ware
wert ist — deshalb feste Regeln, **damit man nicht jedes Mal neu rechnet und am Ende aus
Erschöpfung kulant wird.**

| Einkaufswert | Regel |
|---|---|
| **unter 10 €** | sofort erstatten, Ware behalten lassen |
| **10–20 €** | bei Mangel erstatten ohne Rücksendung; Rücksendung nur beim reinen Widerruf |
| **über 20 €** | **Rücksendung verlangen**, Erstattung nach Eingang |

**Immer erstatten ohne Rücksendung**, unabhängig vom Wert: Paket nie angekommen (über 30 Tage
ohne Scan), sichtbar beschädigt (Foto genügt), falscher Artikel geliefert.

🔴 **Bei teurer Ware ist die Retoure der eigentliche Kostenpunkt** — eine einzige Retoure kann
den Deckungsbeitrag von zwei Einzelverkäufen fressen. Das ist ein Argument für ehrliche Maße und
klare Größenberatung auf der Produktseite, nicht für Kulanzregeln.

**Was rechtlich unberührt bleibt:** Das Widerrufsrecht wird **immer vollständig** erfüllt —
gesetzlich 14 Tage, freiwillig eingeräumt sind derzeit 30. Die Regeln oben betreffen nur, ob die
Ware *zusätzlich* zurückverlangt wird. Rücksendekosten trägt der Kunde **nur, weil es in der
Widerrufsbelehrung steht** (§ 357 BGB); stünde es nicht dort, müssten wir sie tragen.

---

## 3. 🔑 Der Grundsatz für jede Kundenmail

> Die Lieferzeit wird **aktiv angesprochen, bevor der Kunde nervös wird** — nicht versteckt.
> Das ist der wirksamste Hebel gegen Support-Aufwand und Stornos.

Die tatsächliche Lieferzeit der Marke gehört in die Bestellbestätigung und in die erste
Willkommens-Mail, nicht ins Kleingedruckte. Zusammen mit dem Hinweis, dass eine Bestellung in
mehreren Paketen ankommen kann, deckt das die zwei häufigsten Support-Anlässe ab.

⛔ Klaviyo ist am 07.08.2026 gekündigt und das Konto gelöscht. E-Mail läuft über **Shopify
Messaging**; die fertigen Flow-Texte von damals sind mit dem Ordner verschwunden, der Grundsatz
oben ist der Teil, der zählt.

---

## 4. Was noch fehlt — und warum es sich lohnt

| Fehlt | Was es bringt |
|---|---|
| **Fristen-Kalender (.ics)** | Steuer- und Meldefristen im Handy statt in einer Datei, die niemand aufmacht. Termine stehen in `..\02_FRISTEN.md` |
| **CRO-Test-Backlog + Ergebnisse** | Tests werden **geplant und ausgewertet**, statt nur gemacht. Ohne das ändert man Dinge und misst nichts |
| **Support-Antwortvorlagen** | vorformulierte Antworten auf Standardfragen — spart Zeit ab der ersten Bestellung |
| **GPSR-Produktdoku je Artikel** | Produktsicherheitsunterlagen abgelegt statt nur auf der Produktseite. Pflicht als Quasi-Hersteller, siehe `behoerden-und-pflichten.md` |
| **Textbaustein für die Bestellbestätigung** | die Bestätigungsmail ist sonst Shopify-Standard |

✅ **Erledigt und nicht wieder zu bauen:** Rechnungssystem und Belegablage stehen zentral in
`..\20_Finanzen\` (`00_VERFAHRENSDOKU.md` + `01_RECHNUNGSNUMMERN.md`). Der Mehrpaket-Hinweis
gehört in Versandseite, Warenkorb, Versandrichtlinie und Versandbestätigungsmail — **an alle
vier Stellen, sonst widerspricht der Shop sich selbst.**
