# Tracking

Stand 24.09.2026. Ziel: jedes Ereignis **genau einmal** messen, mit Einwilligung, ohne Code im
Theme, den später niemand mehr pflegt.

## Grundsatz: kein Pixel-Code im Theme

Das Theme enthält **keinen** Tracking-Code. Weder Meta-Pixel noch Google-Tag noch Tag Manager.
Gemessen wird ausschließlich über die offiziellen Shopify-Kanäle:

| Werkzeug | wie es eingebunden wird | misst |
|---|---|---|
| **Shopify Analytics** | eingebaut | Sitzungen, Landingpages, UTM, Trichter, Käufe |
| **Meta Pixel und Conversions API** | App **„Facebook & Instagram"** von Meta im Shopify-Admin, Datenfreigabe auf **„Maximal"** | Browser- und Server-Ereignisse, von der App selbst dedupliziert |
| **Google Analytics 4** | App **„Google & YouTube"** | Ereignisse für GA4 |

⛔ **Doppelte Ereignisse entstehen genau dann, wenn zusätzlich zur App ein Pixel von Hand
eingebaut wird** (im Theme, im Tag Manager oder als eigenes Kundenereignis). Deshalb: nur die App.

**Pixel:** `2475060593004232` gehört zum Werbekonto Ordvik `1059216810416062`. Beide stammen aus
der Zeit vor dem Neustart, sind aber laufende Infrastruktur, kein Altbestand.
`[USER: in der App „Facebook & Instagram" genau dieses Pixel verbinden, kein neues anlegen]`

## Einwilligung

Das Shopify-Cookie-Banner ist aktiv („Cookie-Zustimmung" mit „Ablehnen" und „Akzeptieren",
geprüft am 24.09.2026). Die Apps von Meta und Google lesen die Einwilligung über die Customer
Privacy API von Shopify und senden ohne Zustimmung nur, was die Einstellung erlaubt.
`[USER: Banner-Texte und Region unter Einstellungen → Kundendatenschutz prüfen]`

## Ereignisse

| Ereignis | Meta | GA4 | wodurch es ausgelöst wird |
|---|---|---|---|
| Seitenaufruf | PageView | page_view | jede Seite |
| Produkt angesehen | ViewContent | view_item | Produktseite, auch `?view=lp-…` |
| In den Warenkorb | AddToCart | add_to_cart | Kaufbox legt per `/cart/add.js` in den Warenkorb |
| Kasse begonnen | InitiateCheckout | begin_checkout | Knopf „Zur Kasse" |
| Zahlungsdaten | AddPaymentInfo | add_payment_info | Shopify Checkout |
| Kauf | Purchase | purchase | Bestellbestätigung |

⚠️ **Zu prüfen im ersten Testkauf:** Die Kaufbox legt Artikel per `fetch` in den Warenkorb, nicht
per Formular. Shopify veröffentlicht dafür das Standardereignis `product_added_to_cart`. Ob es
bei jeder Kombination (Stick plus Set, Geschenkzeile) genau einmal ankommt, zeigt der
**Meta-Ereignismanager → Testereignisse** und der **Pixel Helper** im Browser. Das
Herbstgeschenk (0 €) darf dabei als eigene Zeile auftauchen, verzerrt aber keinen Umsatz.

## UTM-Schema

Jede Anzeige bekommt dieselben Parameter, damit Shopify Verkäufe der Seite und dem Winkel
zuordnen kann:

```
utm_source=meta
utm_medium=paid_social
utm_campaign={{campaign.name}}
utm_term={{adset.name}}
utm_content=<variante>_<winkel>_<anzeige>
```

Beispiel: `utm_content=b_leere-hand_a01`.

| Teil | Werte |
|---|---|
| Variante | `a`, `b`, `c`, `d` (später `e`) |
| Winkel | `leere-hand`, `pause`, `kaffee`, `nach-dem-essen`, `griff-prinzip`, `kein-akku`, `drei-handgriffe`, `holz`, `geschmaecker`, `hell-dunkel`, `ehrlich`, `testen`, `zimt`, `zu-zweit`, `geschenk` |
| Anzeige | `a01` bis `a30` wie in `kreativ\02_BILDKONZEPTE.md`, Videos `v01` bis `v10` |

**Namen im Werbekonto:** Kampagne `ORD_<ziel>_<datum>`, Anzeigengruppe `<zielgruppe>_<variante>`,
Anzeige `<winkel>_<anzeige>`. Der Name ist ein Ablagezettel, bewertet wird die Anzeige am Bild
und am Text.

## Kennzahlen

| Kennzahl | Formel | Quelle |
|---|---|---|
| Klickrate | Link-Klicks ÷ Impressionen | Meta |
| Kosten je Seitenaufruf | Ausgaben ÷ Landingpage-Aufrufe | Meta |
| In-den-Warenkorb-Rate | Sitzungen mit Warenkorb ÷ Sitzungen | Shopify |
| Kaufrate | Bestellungen ÷ Sitzungen | Shopify |
| Warenkorbwert | Umsatz ÷ Bestellungen | Shopify |
| Anteil mit Kernen | Bestellungen mit Stick und Set ÷ Bestellungen mit Stick | Shopify, Bestellungen |
| Kosten je Kauf | Ausgaben ÷ Käufe | Meta, gegengeprüft mit Shopify |
| Deckungsbeitrag je Bestellung | Umsatz − Einkauf − Versand − Zahlungsgebühr − Werbung | `[OFFEN: Einkaufspreise fehlen]` |

⚠️ Solange die Einkaufspreise fehlen (`unitCost` ist leer), ist **jede Marge eine Annahme**.
Kleinunternehmerregelung: Die Umsatzgrenze gilt für alle Marken zusammen.

## Später, wenn nötig

Eigene Ereignisse für die Kaufbox (Holz gewählt, Kerne gewählt, Abo gewählt) lassen sich über
`Shopify.analytics.publish` an Web-Pixel geben. Erst sinnvoll, wenn genug Verkehr da ist, um die
Schritte einzeln auszuwerten.
