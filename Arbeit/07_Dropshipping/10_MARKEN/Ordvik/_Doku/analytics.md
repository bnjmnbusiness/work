# Womit gemessen wird — und wo wir blind sind

*Stand: 2026-08-07 · Gilt seit der Entscheidung „nur organisch, keine bezahlten Anzeigen"
und seit dem Umzug in Shopify.*

> 🔴 **Diese Datei ist am 07.08.2026 grundlegend umgeschrieben worden.** Ihre ganze bisherige
> Aussage hing an einem Aufbau, den es nicht mehr gibt: eigene Website auf Netlify, Shopify nur
> als Kasse. **Netlify ist gekündigt und das Konto gelöscht, die eigene Website ist aufgegeben.**
> Damit sind die zwei großen Messlücken, die hier beschrieben standen, **verschwunden** — nicht
> gelöst, sondern gegenstandslos.
>
> *Zur Einordnung, weil es zweimal falsch beantwortet wurde:* Am 03.08.2026 stand hier zuerst
> „Shopify sieht jeden Besuch" (damals falsch), dann als Korrektur „Shopify sieht den Besucher
> erst ab dem Warenkorbklick" (damals richtig). **Seit dem 07.08.2026 stimmt wieder der erste
> Satz.** Die Lehre bleibt dieselbe: **erst den Aufbau prüfen, dann das Werkzeug empfehlen.**

---

## 🔑 Der Aufbau, aus dem alles folgt

**ordvik.de ist ab jetzt ein Shopify-Storefront.** Shopify liefert die Seiten aus, führt den
Warenkorb und macht die Kasse. Es gibt keinen zweiten Anbieter, keinen Domainwechsel im Kaufweg
und keinen eigenen Code mehr zwischen Besucher und Bestellung.

➡️ **Daraus folgt: Shopify sieht den Besuch von der ersten Sekunde an** — welche Seite jemand
ansieht, woher er kam, wo er abspringt.

`[OFFEN: ordvik.de zeigt per DNS noch auf den gelöschten Netlify-Account. Bis die Domain auf
Shopify umgestellt ist, wird gar nichts gemessen, weil die Seite nicht erreichbar ist.]`

## Wer sieht was

| Abschnitt | Wer misst es | Status |
|---|---|---|
| Aufrufe, Zuschauerbindung, Abbruchpunkt im Video | **TikTok / Instagram Insights** | ✅ vorhanden, kostenlos |
| Klick auf den Bio-Link | Plattform-Insights | ✅ vorhanden |
| **Besuch auf ordvik.de, Produktseiten, Absprünge** | **Shopify-Analysen** | ✅ ab dem Umzug abgedeckt |
| Warenkorb → Kasse → Bestellung | **Shopify-Analysen** | ✅ vorhanden |
| Newsletter-Anmeldungen, Öffnungen | **niemand** | Klaviyo gekündigt, Konto gelöscht. `[OFFEN: ob Shopify E-Mail eingerichtet wird — nicht entschieden]` |

## ✅ Was mit dem Umzug wegfällt — beide alten Lücken

**1. Die Lücke zwischen Ankunft und Warenkorbklick ist geschlossen.** Sie war die wichtigste,
weil sich genau dort entscheidet, ob eine Produktseite überzeugt. Shopify misst diesen Abschnitt
jetzt selbst.

**2. Shopifys „Conversion-Rate" bedeutet wieder das Übliche.** Solange Shopify erst ab der
myshopify-Domain zählte, maß die Rate Warenkorb → Kauf und fiel künstlich hoch aus; sie war
**nicht** mit Branchenwerten vergleichbar. Jetzt misst sie Besuch → Kauf und **ist** vergleichbar
(üblicher Rahmen 1–3 %).

**3. Die Herkunft überlebt den Weg zur Kasse**, weil es keinen Domainwechsel mehr gibt. Der
Eigenbau dafür (`cart.js` schrieb `utm_source` als `attributes[Herkunft]` in den Warenkorb) ist
mit der Website weggefallen und wird nicht gebraucht.
`[OFFEN: einmal an einer echten Bestellung nachsehen, ob Shopify die Quelle so ausweist, wie es
soll — nicht annehmen.]`

## Werkzeug für ordvik.de

**Es wird zunächst kein zusätzliches Werkzeug gebraucht.** Shopifys eigene Analysen decken ab, was
vorher fehlte. Die frühere Kandidatenliste (Netlify Analytics, Cloudflare Web Analytics, cookiefreie
Anbieter) ist damit hinfällig — Netlify existiert nicht mehr, und die anderen lösten ein Problem,
das es nicht mehr gibt.

⛔ **Kein Google Analytics.** Einwilligungspflichtig, von Ad-Blockern gefiltert, zusätzlicher Absatz
in der Datenschutzerklärung — und beantwortet unsere Fragen schlechter als Shopifys Bordmittel.

⚠️ **Wenn doch ein Werkzeug dazukommt, gilt weiter:** Erst klären, ob es einwilligungspflichtig ist
(§ 25 TDDDG knüpft an Speicherung auf dem Endgerät an — ein einwilligungspflichtiges Werkzeug misst
nur die Zustimmenden), dann was es kostet, dann was in die Datenschutzerklärung muss.

## Was heute schon geht, ohne einen Euro

- **TikTok/Instagram Insights** sagen dir, ob das Video getragen hat.
- **Shopify-Analysen** sagen dir jetzt Besuch, Weg und Bestellung in einem.

⚠️ **Unter ~100 Besuchern sagt keine Rate etwas.** Ein Kauf bei 40 Besuchern sind 2,5 %, beim
nächsten Mal vielleicht 0 %. Das ist Zufall. **Erst ab etwa 300–500 Besuchern** lohnt es, aus
einer Rate eine Entscheidung abzuleiten.

## Der erste Funktionsnachweis steht noch aus

Bisher ist **keine einzige Bestellung** eingegangen. Damit ist unbewiesen, dass die Kette
Bestellung → Zahlung → Auszahlung → Fulfillment durchläuft. **Die erste echte Bestellung ist
dieser Nachweis.** Ablauf: `..\..\00_FIRMA\40_Wissen\fulfillment-csv-ablauf.md`
