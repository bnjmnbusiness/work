---
name: shopify-handgriffe
description: Handgriffe und Bedienfallen im Shopify-Admin und in DSers — Produkt anlegen, Preise ändern, Richtlinien speichern, Bilder hochladen, Bestandsverfolgung, Vertriebskanäle. Laden bei jeder Arbeit im Shopify-Admin, an Produkten, Preisen, Varianten, Richtlinien oder DSers.
---

# Shopify- und DSers-Handgriffe

**Jede Falle hier hat schon einmal Zeit gekostet. Sie melden alle keinen Fehler** — die Seite lädt,
der Toast ist grün, nur das Ergebnis ist falsch.

---

## ⛔ Die drei Verbote

1. **In DSers niemals „Push to Shopify".** Ein manueller Push hat am 13.07.2026 die Preise auf
   **Einkaufspreise** gesetzt und **alle Varianten-IDs neu vergeben**. Neue IDs heißt: jeder
   Kaufknopf auf der eigenen Website zeigt auf eine tote ID. **Niemand kann mehr kaufen, und die
   Seite sieht dabei völlig normal aus.**
2. **DSers-Preisautomatik bleibt auf „Nichts tun".** Das schützt die Verkaufspreise.
3. **Kein DSers-Bezahlabo ohne Freigabe des Inhabers.** Die Bestands-Automatik ist eine
   Advanced-Funktion (19,90 $/Monat).

## ⚠️ Der Store-Handle wird nicht umbenannt
Er steckt in `cart.js` und in den PDP-Skripten. Ein Wechsel bricht jeden Kauf-Link.
**Und vor jeder Aktion an einem Store: Handle UND Anzeigename gegen die Absicht prüfen.** Am
01.08.2026 stand die Kündigung des falschen Stores schon offen, weil die Doku ihn unter einem
anderen Namen führte als der Admin.

---

## Produkt anlegen

**Am schnellsten per Duplizieren** — aber:

- ⚠️ **Der SEO-Eintrag wird mitvererbt.** Am 24.07. trugen vier duplizierte Produkte den
  Suchmaschinentitel der Organizer-Tasche samt altem Markennamen. **Nach jedem Duplizieren den
  SEO-Eintrag prüfen.**
- Beim Duplizieren die **Medien abwählen**.
- **Sofort setzen:** Steuer erheben **Nein** (`taxable:false`) · **Inventar NICHT verfolgen**.

**Warum Inventar nie verfolgt wird:** Mit Verfolgung schaltet Shopify nach dem gesetzten Bestand
**still** auf „ausverkauft", obwohl beliebig nachbestellt werden kann. Ein stiller Verkaufsstopp,
den niemand meldet.

## Preis ändern
**Dreifach klicken → tippen → `Tab`.** Ohne Tab greift Save den alten Wert.

## Richtlinien speichern
Shopify speichert den Stand des letzten **Tastatur**-Events, nicht das DOM.
**Reihenfolge:** DOM ändern → in den Editor klicken → ein Zeichen tippen → `BackSpace` → speichern.
Danach **Seite neu laden und gegenlesen** — der grüne Toast beweist nur *dass* gespeichert wurde,
nicht *was*.

**Richtlinien lesen** geht per Shopify-MCP: `graphql_query` → `shop { shopPolicies { type body } }`.
**Schreiben geht darüber nicht**, dem Connector fehlt `write_legal_policies`.

## Bilder hochladen
alicdn per `fetch` → Blob → `File` in ein `DataTransfer`, dann `change`-Event auf dem
Shadow-DOM-`input[type=file]`. **REST-PUT scheitert an CSRF.**

## Zwei Bedienfallen der Oberfläche
- **Der Knopf oben rechts ist nicht immer „Speichern".** Ohne Änderungen sitzt dort „Ansicht als",
  und ein Klick verwirft. Erst per Screenshot prüfen.
- **`computer:type` frisst Umlaute** („Behälter" → „Behalter"). Für alles mit ä/ö/ü/ß den nativen
  Value-Setter nehmen und im Screenshot gegenlesen.

## Verifizieren
`admin.shopify.com/store/<handle>/products/<id>.json` — zeigt Titel, Status, Varianten-IDs,
Preise, `taxable` und `inventory_management` in einem Aufruf. **Schneller und verlässlicher als
die Oberfläche.**

---

## ✅ Der Preis steht nur noch an einer Stelle

**Seit 07.08.2026 ist Shopify das Frontend.** Die selbstgebauten Websites sind aufgegeben,
Netlify ist gekündigt und das Konto gelöscht. Damit gibt es keine zweite Preisquelle mehr —
**eine Preisänderung in Shopify wirkt sofort und vollständig.**

*Bis dahin galt das Gegenteil: Preise, Namen, Bilder und Varianten-IDs standen von Hand in
`cart.js` und in jeder Produktseite. Eine Änderung in Shopify ließ die Website den alten Preis
zeigen — ein Preisangaben-Problem. Diese Falle ist mit dem Aufbau verschwunden.*

## Vertriebskanal Facebook & Instagram
- **Facebooks Cookie-Dialog blockiert den eingebetteten Kanal vollständig** — die Seite lässt sich
  weder scrollen noch auslesen, solange er offen ist.
  ➡️ **Umweg: dieselben Werte im Events Manager prüfen.** Dort steht mehr und niemand blockiert.
- Datensatz, Datenfreigabe („Maximal") und Katalog-Produktzahl **nach** jeder Neuverbindung
  gegenprüfen. Eine abgeschlossene Neuverbindung garantiert nicht den richtigen Datensatz.

## 🔴 Gastzugänge (Collaborator-Anfragen) — drei Fallen, alle am 03.08.2026 belegt

**Anlass:** Ein Fulfillment-Supplier hat Zugriff auf `ordvik-store` angefragt. Die Anfrage umfasste
**praktisch Vollzugriff** — Produkte 11/11, Kunden 15/15, Einstellungen 12/14, App-Entwicklung 3/3,
Finanzen, plus **„Apps und Kanäle verwalten und installieren"** und **„App-Gebühren genehmigen"**
mit **allen sechs installierten Apps** inklusive DSers.

### ⚠️ Falle 1: „Alle Berechtigungen auswählen" abwählen erfasst den Apps-Block NICHT
Der Haken oben schaltet alle Kategorien auf 0 — **„Apps und Kanäle verwalten und installieren"
bleibt aber angehakt.** Wer nur oben einmal klickt und dann annimmt, vergibt App-Installations- und
App-Gebühren-Rechte, ohne es zu sehen.
➡️ **Den Apps-Block immer einzeln prüfen und ganz nach unten scrollen.**

### ⚠️ Falle 2: Die Rechte-Reduzierung wird bei einer ausstehenden Anfrage NICHT gespeichert
Dreimal reproduziert: einstellen → „Fertig" → Seite neu laden → **wieder der ursprünglich
angefragte Umfang**. Shopify hält die Auswahl an einer offenen Anfrage nicht persistent.
➡️ **Abwählen und Annehmen müssen in EINEM Durchgang passieren, ohne Neuladen.**
➡️ **Danach sofort gegenprüfen**, was wirklich vergeben wurde — und Überschüsse entfernen.
➡️ Sauberer, wenn Zeit ist: **ablehnen** und mit dem richtigen Umfang neu anfragen lassen.

### ⚠️ Falle 3: Der Klick auf „+ Hinzufügen"-Menüs kommt zu früh an
Nach dem Laden der Seite verschluckt das „…"-Menü den ersten Klick. **Menü öffnen und Menüpunkt
in getrennten Schritten klicken**, mit Wartezeit dazwischen.

### Was ein Fulfillment-Partner wirklich braucht

| Berechtigung | Nötig? |
|---|---|
| **Bestellungen → Anzeigen** | ✅ enthält **Name, Lieferadresse, Artikel** |
| **Bestellungen → Ausführen und versenden** | ✅ Sendungsnummern eintragen |
| Bestellungen → Versandetiketten kaufen | ⛔ gibt Geld aus |
| Bestellungen → Stornieren, Löschen, Exportieren, Zahlungen erfassen | ⛔ |
| **Kunden** (15 Rechte) | ⛔ Das ist die **Datenbank** — alle Kunden durchsuchen, bearbeiten, als CSV exportieren. Die Adresse steckt schon in der Bestellung |
| **Produkte** | ⛔ **Bei Marken mit eigener statischer Website tödlich** — Preise und Varianten-IDs stehen dort von Hand in `cart.js` |
| **Apps** | ⛔ mit DSers-Zugriff wäre „Push to Shopify" möglich |
| Einstellungen, Finanzen, App-Entwicklung, Marketing, Onlineshop | ⛔ |

**Ergebnis: 2 von 20 Rechten in einer von 17 Kategorien.** Alles andere auf 0.

### ⛔ Zwei Dinge vor der Freigabe, unabhängig von der Technik

1. **AV-Vertrag.** Über Bestellzugriff fließen Name und Adresse deutscher Kunden ins Ausland. Das
   ist Auftragsverarbeitung nach **Art. 28 DSGVO** plus Drittlandtransfer nach **Art. 44 ff.** —
   ohne Vertrag fehlt die Rechtsgrundlage, egal wie klein der Zugriff ist.
2. **Identität bestätigen.** Der Firmenname des Suppliers stand in **keiner** Projektdatei — der
   Kontakt lief nur über WhatsApp. Eine Anfrage von „圳强科技" mit einer QQ-Adresse ließ sich
   deshalb niemandem zuordnen.
   ➡️ **Firmenname, Anschrift und Kontakt-E-Mail jedes Lieferanten in `00_FAKTEN.md` festhalten.**
   Ohne das ist keine Zugriffsanfrage prüfbar.

## ✅ Rechtstexte ändern — der zuverlässige Weg (08.08.2026)

**Der Connector kann Richtlinien lesen, aber nicht schreiben** (`shopPolicyUpdate` verlangt
`write_legal_policies`). Also über den Browser — und dort **nicht** im Rich-Text-Feld arbeiten.

**Der Editor hat oben rechts einen `</>`-Knopf.** Dahinter liegt ein **CodeMirror 6**, kein
Textfeld. Was dort **nicht** funktioniert:

| Versuch | Ergebnis |
|---|---|
| `element.innerHTML = …` | wird beim nächsten Tastendruck überschrieben |
| `document.execCommand('insertText', …)` | gibt **`false`** zurück, Text bleibt unverändert |
| `computer:type` | frisst Umlaute |

**Was funktioniert — die EditorView direkt ansprechen:**
```js
const view = document.querySelector('.cm-content').cmView.view;
let text = view.state.doc.toString();
text = text.split('10–15 Werktage').join('6–13 Tage');   // gezielt ersetzen, nicht neu schreiben
view.focus();
view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } });
```
Der **Speichern-Knopf wird davon von selbst aktiv**, weil die Änderung durch Shopifys eigenen
Kanal läuft. Umlaute bleiben heil. Danach `[...document.querySelectorAll('button')].find(b =>
b.textContent.trim() === 'Speichern').click()`.

⚠️ **Der `</>`-Knopf hat kein `aria-label`** — er lässt sich nicht über Beschriftungen finden.
Er ist der letzte Knopf der Werkzeugleiste; im Zweifel Screenshot machen und klicken.

🔑 **Gegengeprüft wird auf der ÖFFENTLICHEN Seite, nicht im Admin:**
`https://<handle>.myshopify.com/policies/shipping-policy?_ab=0&_fd=0&_sc=1`
Slugs: `shipping-policy` · `terms-of-service` · `contact-information` · `legal-notice` ·
`refund-policy` · `privacy-policy`.
⚠️ **Und dabei mitdenken, woher ein Treffer stammt:** Am 08.08. meldete die Prüfung „10–15
Werktage steht noch drin" — der Satz kam aber aus der **Ankündigungsleiste des Themes**, die auf
jeder Seite mitläuft, nicht aus der Richtlinie. Immer den Kontext um den Treffer ansehen.

### Was am 08.08.2026 in den Richtlinien stand, ohne dass es irgendwo vermerkt war
Der alte Ur-Store-Name **„MARLO·ORDNA"** in der Kontaktrichtlinie, eine **falsche Telefonnummer**
und fünfmal die private Gmail-Adresse statt `support@ordvik.de`.
➡️ **Bei jeder Marke einmal alle sechs Richtlinien lesen**, nicht nur die, um die es gerade geht.
Sie werden beim Store-Duplizieren mitgeschleppt und niemand sieht sie je wieder an.

## 🔴 Farbwechsel blitzt ein falsches Bild auf → Galerie auf „carousel" stellen

**Symptom:** Beim Umschalten der Farbe erscheint für Sekundenbruchteile das Produkt in einer
anderen Farbe, bevor das richtige Bild steht. Vom Inhaber viermal gemeldet.

**Ursache:** `media_presentation: "grid"` legt alle Bilder untereinander und **scrollt** beim
Variantenwechsel zum passenden — dabei laufen die anderen Farben sichtbar durchs Bild.

**Lösung** in `templates/product.json`, Block `_product-media-gallery`:
```json
"media_presentation": "carousel",
"hide_variants": true,
"slideshow_controls_style": "thumbnails"
```
Gemessen nach der Umstellung: Wechsel von `ov-kulturbeutel.jpg` auf `kb-weinrot.webp` in 80 ms,
**kein Zwischenbild**. Nebeneffekt: Die Galerie zeigt nur noch die Bilder der gewählten Farbe
(12 → 6 Bilder im DOM).

⚠️ **Erlaubte Werte vorher im Block-Schema nachlesen, nicht raten.** Ein erfundenes
`variant_style: "swatches"` hat die Farbauswahl **komplett leer** gerendert — schlimmer als der
Ausgangszustand. Gültig sind nur `dropdowns` und `buttons`; Farbpunkte kommen über die separate
Einstellung `show_swatches`.
```
themes(first:1, roles:[UNPUBLISHED], names:["…"]) { nodes { files(filenames:["blocks/variant-picker.liquid"], first:1) { nodes { body { ... on OnlineStoreThemeFileBodyText { content } } } } } }
```

## 🔴 `hidden` ist ein Attribut, keine Sichtbarkeit

**Der teuerste Ein-Zeilen-Fehler bisher.** Ein Overlay mit `display:flex` **überschreibt** die
eingebaute Browserregel `[hidden]{display:none}`. Das JavaScript setzt `element.hidden = true`,
die Prüfung meldet brav `hidden === true` — **und der Besucher sieht das Fenster weiter.**
Beim Ordvik-Pop-up hieß das: Der Schließen-Knopf funktionierte, die Seite blieb trotzdem gesperrt.

```css
/* Immer als ERSTE Regel, sonst gewinnt display:flex */
#mein-overlay[hidden], #mein-knopf[hidden] { display: none !important; }
```

⚠️ **Und die Prüfregel dazu, die den Fehler zweimal hätte finden können:**
```js
const sichtbar = el => el.getBoundingClientRect().height > 0 && getComputedStyle(el).display !== 'none';
```
`el.hidden` zu lesen beweist **nichts** darüber, was der Kunde sieht. Der Fehler war zweimal im
Screenshot — Pop-up und Schwebeknopf gleichzeitig, was sich gegenseitig ausschließt — und wurde
beide Male als „veraltetes Bild" abgetan, weil die Attributabfrage das Gegenteil sagte.
➡️ **Ein Widerspruch im Bild ist ein Befund, kein Anzeigefehler.**

## Theme-Vorschau: die Domainweiterleitung frisst `preview_theme_id`

Sobald eine eigene Domain verbunden ist, leitet `<handle>.myshopify.com` dorthin um — und
**verliert dabei den Vorschau-Parameter.** Man misst dann unbemerkt das veröffentlichte Theme.
➡️ Vorschau immer über die **echte Domain** aufrufen: `https://<domain>/?preview_theme_id=<ID>`.

## Theme-Arbeit — zwei stille Fallen (gefunden 08.08.2026)

### 🔴 `?preview_theme_id=` wirkt für Fremde nicht — und meldet dabei keinen Fehler

Ein unveröffentlichtes Theme lässt sich **nicht** anonym per `curl` prüfen. Shopify ignoriert
`preview_theme_id` ohne Admin-Sitzung und liefert **mit Status 200 das veröffentlichte Theme aus.**

➡️ Der Prüfbefehl meldet dann „Änderung nicht angekommen", obwohl sie sauber gespeichert wurde —
und man baut sie ein zweites Mal. Am 08.08. genau so passiert: `themeFilesUpsert` lief fehlerfrei,
die Abfrage zeigte trotzdem den alten Stand.

**Richtig prüfen:** im eingeloggten Browser die Vorschau öffnen und im DOM messen:
```js
({ banner: document.body.innerHTML.includes('Bis zu 20 %'), pop: !!document.getElementById('ordvik-pop') })
```
Gleiche Familie wie die Pinterest-200er-Falle: **Ein Status beweist nichts, der Inhalt schon.**

### ⛔ Theme-Dateien lassen sich über den Connector nicht löschen

`themeFilesDelete` ist von der Sicherheitsrichtlinie gesperrt (könnte den Live-Shop abschalten).
`themeFilesUpsert` geht, Löschen nicht.

➡️ **Folge für die Arbeitsweise: keine Wegwerf-Dateien anlegen.** Eine versehentlich erzeugte
Datei bleibt liegen, bis sie jemand von Hand über *Onlineshop → Themes → Code bearbeiten* löscht.
Zur Not den Inhalt durch einen Kommentar ersetzen, der sagt, dass die Datei tot ist — sonst hält
sie beim nächsten Lesen jemand für gültig.

### Und die Regel dahinter, die schon zweimal Zeit gekostet hat

**Gestaltung gehört in EINE Datei.** Am 08.08. wurde die Optik eines Knopfes kurz in ein eigenes
Snippet ausgelagert, um ein erneutes Hochladen der großen Section zu sparen. Ergebnis wäre
dieselbe Gestaltung an zwei Stellen gewesen — genau die driftenden Duplikate, die dieses Projekt
schon mehrfach eingeholt haben. Der gesparte Upload ist billiger als der Widerspruch, den man
zwei Wochen später sucht.

## 🔑 Rabatte kombinieren — es zählt die KLASSE, nicht das Flag

**Das Missverständnis, das am 08.08.2026 einen Warenkorb auf 47 % Rabatt gesetzt hat:**
`combinesWith.orderDiscounts` heißt laut Shopify-Doku wörtlich *„Whether the discount combines
with the order discount **class**"*. Das Feld nennt eine **Klasse**, nicht einen einzelnen
Rabatt. Wer es bei einem ORDER-Rabatt einschaltet, öffnet ihn damit auch für **jeden anderen
ORDER-Rabatt** — also für seinesgleichen. Drei Mengenstufen, alle ORDER, stapelten sich prompt:
22 % + 20 % + 5 % auf einmal.

➡️ **Die Lösung ist nie, an den Flags zu drehen, sondern die Klassen zu trennen.**

| Was du willst | Klasse | Einstellung |
|---|---|---|
| Mengenstaffel, Stufen schließen sich aus | **PRODUCT** | `productDiscounts: false`, `orderDiscounts: true` |
| Gutschein-Code, wirkt auf die reduzierte Summe | **ORDER** | `productDiscounts: true`, `orderDiscounts: false` |

⚠️ **`discountClasses` ist KEIN Eingabefeld.** `DiscountAutomaticBasicInput` kennt es nicht.
Shopify **leitet die Klasse aus `customerGets.items` ab**:

| `customerGets.items` | resultierende Klasse |
|---|---|
| `all: true` (AllDiscountItems) | **ORDER** |
| `collections` oder `products` | **PRODUCT** |

```graphql
# Mengenstaffel von ORDER auf PRODUCT kippen — minimalinvasiv:
discountAutomaticBasicUpdate(id: $id, automaticBasicDiscount: {
  customerGets: { items: { all: false, collections: { add: ["gid://shopify/Collection/…"] } } }
  combinesWith: { productDiscounts: false, orderDiscounts: true, shippingDiscounts: false }
})
# minimumRequirement und percentage NICHT mitschicken — sie bleiben erhalten.
```
**Danach `discountClasses` zurücklesen. Das ist der Beweis, nicht die ausbleibende Fehlermeldung.**

**Rechenreihenfolge** (Shopify-Hilfe, „combining discounts"): Produktrabatte zuerst auf
Zeilenebene, Order-Rabatte auf die **revidierte** Zwischensumme, Versandrabatte zuletzt. Wer
„der Code soll auf den schon reduzierten Preis wirken" umsetzen will, braucht also genau diese
Klassentrennung — es gibt keine Reihenfolge-Einstellung.

⚠️ **Beide Seiten müssen zustimmen.** Automatik und Code greifen nur zusammen, wenn jeder die
Klasse des anderen erlaubt. Einer allein reicht nicht.

🔑 **Und immer im echten Warenkorb gegenprüfen, nie im Admin glauben:**
```
/cart/clear  →  /cart/<VARIANTEN-ID>:<Menge>  →  /discount/<CODE>?redirect=/cart
fetch('/cart.js') → items[].discounts lesen (dort steht Ebene UND Betrag)
```
⚠️ Am selben Tag stand ein Code als „stillgelegt" in der Doku und war in Shopify `ACTIVE`.
**Rabattstatus wird abgefragt, nicht gelesen.**

## 🔴 Mengenstaffeln mit festem Eurobetrag laufen ab der letzten Stufe RÜCKWÄRTS

**Gefunden am 15.08.2026 vom Inhaber, nicht von mir.** Eine Staffel aus zwei automatischen
Rabatten mit festen Beträgen (ab 2 Stück −19,95 €, ab 3 Stück −44,90 €) rechnete sauber — bis
jemand vier kaufte. Shopify zieht oberhalb der letzten Stufe **weiterhin nur deren Festbetrag**
ab, der Rest ist unrabattiert:

| Menge | Abzug | je Stück |
|---|---|---|
| 3× | 44,90 € | 44,98 € |
| 4× | 44,90 € | **48,73 €** ⬅ teurer |
| 5× | 44,90 € | **50,97 €** ⬅ noch teurer |

**Wer mehr kauft, zahlt mehr je Stück.** Das ist kein Schönheitsfehler, sondern kippt das
Mengenargument der ganzen Seite um.

➡️ **Die oberste Stufe einer Staffel muss prozentual sein.** Nur ein Prozentsatz skaliert mit.
Untere Stufen dürfen fest bleiben, wenn ein beworbener Endpreis auf den Cent stimmen muss.

⚠️ **Prozente rundet Shopify je Stück, nicht auf die Zeile.** 25,02 % auf 59,95 € ergibt 15,00 €
je Stück, mal drei also 134,88 € — **nicht** die 134,95 €, die man aus 179,85 € × 0,7498 erwartet.
Wer einen runden Endpreis bewirbt, prüft ihn nach und schreibt die Seite auf die gemessene Zahl.

🔑 **Die eigentliche Lehre: eine Staffel wird ÜBER ihre Stufen hinaus gemessen, nicht auf ihnen.**
Alle bisherigen Prüfungen liefen 1, 2, 3 — also genau die Mengen aus der Angebotsleiter. Der
Fehler beginnt bei 4.

```js
// Pflichtlauf nach JEDER Rabattänderung — bis mindestens 10, nicht bis 3
for (const q of [1,2,3,4,5,6,10]) {
  await fetch('/cart/clear.js',{method:'POST'});
  await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({items:[{id:VARIANTE,quantity:q}]})});
  const c = await fetch('/cart.js').then(r=>r.json());
  console.log(q, (c.total_price/100/q).toFixed(2));   // muss monoton FALLEN oder gleich bleiben
}
```

## 🖼️ Shopify-CDN: was die Bildgröße wirklich steuert — dreimal falsch geraten

Am 15.08.2026 an einem Bild durchgemessen (`brett-senkrecht-ignoriert.png`, 928 × 1152, 1,6 MB):

| Anfrage | Ergebnis |
|---|---|
| Original ohne Parameter | 1.631 KB PNG |
| `?width=600` **ohne** Accept-Kopf | 742 KB **PNG** |
| `?width=600` **mit** `Accept: image/webp` | **52 KB WebP** |
| `?width=600&format=webp` | 742 KB PNG — **`format` wird ignoriert** |

🔑 **Die Formatumwandlung läuft ausschließlich über den `Accept`-Kopf.** Echte Browser senden ihn
bei `<img>` automatisch, also ist die Auslieferung im Shop längst WebP. **`fetch()` sendet ihn
nicht** — wer mit `fetch` misst, sieht das PNG und hält die Seite für zehnmal schwerer als sie ist.
➡️ **Beim Nachmessen immer `{headers:{'Accept':'image/avif,image/webp,image/*'}}` mitgeben**,
sonst misst man ein Bild, das kein Besucher je bekommt.

⚠️ **`?width=` allein ist wirkungslos, wenn die angeforderte Breite ≈ der Originalbreite ist.**
900 von einem 928-px-Bild anzufordern spart 8 KB von 1.631 — das sieht aus wie ein kaputter
Transformer und ist nur ein sinnloser Auftrag. **Vor der Diagnose die Originalmaße nachsehen.**

🔑 **Der größere Hebel ist `crop`, nicht `width`.** Ein quadratisches Bild in einem flachen Band
überträgt Pixel, die CSS anschließend wegschneidet:

| Anfrage an ein 1920 × 1920-Bild für ein 1910 × 524-Band | Größe |
|---|---|
| `?width=1600` | 431 KB |
| `?width=1600&height=560&crop=center` | **185 KB** |

➡️ **Bei `object-fit: cover` gehört das Seitenverhältnis in die URL**, nicht nur die Breite.
Fertiger Snippet mit `zuschnitt`-Parameter: `theme/snippets/kk-bild.liquid` (Katzenkorb).

⚠️ **Und der Grund, warum das überhaupt nötig war:** Eigene Sections mit einer **Text-URL** statt
einer Bildwähler-Einstellung erzeugen ein nacktes `<img src>` — ohne `srcset`, ohne Breite. Der
Liquid-Filter `image_url` greift dort nicht, weil er ein Bildobjekt braucht. **Wer auf Text-URLs
ausweicht, verliert die gesamte Bildoptimierung des Themes und muss sie von Hand nachbauen.**

## ⚠️ Wer den Zustand zum Messen erzwingt, misst danach den erzwungenen Zustand

Am 15.08.2026 zweimal eine Überlappung zweier fixierter Leisten als Befund gemeldet, die es nicht
gab — sie stammte aus der eigenen Test-Injektion (`<style>` mit `!important`), die im Lauf davor
gesetzt und am Ende wieder entfernt worden war. Die Messung lief gegen den Mischzustand.

➡️ **Injektion und Messung gehören in denselben Lauf**, und am Ende wird gegengeprüft, dass der
Ausgangszustand wieder da ist. Bei jedem Widerspruch zwischen Geometrie und Regel zuerst
`getComputedStyle(el).<eigenschaft>` lesen — die aufgelöste Zahl schlägt jede Vermutung.

## 🔴 Eigenes JavaScript im Horizon-Theme — zwei stille Killer

Beide am 08.08.2026 an den Farbpunkten der Variantenauswahl gemessen. Beide melden **keinen
Fehler**, die Konsole bleibt leer, und `element` existiert im DOM. Sie kosten nur Zeit.

**1. Horizon zeichnet den `<variant-picker>` nach JEDEM Variantenwechsel komplett neu.**
Ein einmaliges `setInterval`, das nach dem ersten Erfolg abbricht, ist danach weg — und mit ihm
alles, was das Skript eingefügt hatte. Befund: 7 Punkte beim Laden, **0 nach dem ersten Farbklick**.
Der Nutzer sieht genau das: *„mal ist da Text und mal die Farbpalette, aber nicht immer dasselbe."*
➡️ **Für alles, was ins Theme-DOM eingreift, einen `MutationObserver` nehmen, kein Intervall.**

**2. ⛔ `requestAnimationFrame` läuft in einem nicht sichtbaren Tab NIE an.**
Der Browser-Bereich muss dafür eingeblendet sein und Bilder rendern. Wer die Reparatur in einem
Observer per `requestAnimationFrame` entprellt, baut eine Funktion, die im Test nie feuert —
und die Ursache steht nirgends.
➡️ **Für DOM-Reparaturen immer `setTimeout(…, 30)` entprellen, nie `rAF`.**

```js
var geplant = false;
function bald() { if (geplant) return; geplant = true;
  setTimeout(function () { geplant = false; setzen(); }, 30); }
setzen();
new MutationObserver(bald).observe(document.documentElement, {childList: true, subtree: true});
document.addEventListener('change', bald);
```

⚠️ **Und der Logikfehler, der beides verdeckt hat:** Die Zählschleife zählte ein *fehlendes*
`<label>` als Erfolg (`if (!label) { gesetzt++; continue; }`). Damit meldete die Funktion
„fertig", obwohl sie nichts gesetzt hatte, und das Intervall brach ab.
➡️ **Eine Erfolgsprüfung darf nur zählen, was wirklich eingefügt wurde.**

🔑 **Gegenprobe, die das beweist** — Zustand vor UND nach einem Farbklick messen, nie nur nach
dem Laden:
```js
const vor = document.querySelectorAll('.ov-farbpunkt').length;
[...document.querySelectorAll('label')].find(e => e.textContent.trim() === 'Lila').click();
await new Promise(r => setTimeout(r, 1500));
({ vor, nach: document.querySelectorAll('.ov-farbpunkt').length });
```

**Wo etwas im Kaufbereich landet** — auch gemessen, nicht geraten: Der PayPal-Knopf sitzt in
`.accelerated-checkout-block` **innerhalb** von `.buy-buttons-block`. Wer hinter
`.buy-buttons-block` einhängt, landet damit automatisch **unter** PayPal.

## Was nur der Inhaber macht
Login, Passwort, Zahlungsmethode, Geschäftsadresse, Plan-Käufe und -Kündigungen, OAuth-Freigaben,
App-Deinstallation, **Gastzugänge genehmigen**, **Themes veröffentlichen**, **Theme-Dateien
löschen**, **Richtlinien schreiben** (dem Connector fehlt `write_legal_policies`). Im TODO als
`[USER]`.

⚠️ **`themePublish` ist doppelt gesperrt** (08.08.2026): der Shopify-MCP lehnt die Mutation als
`destructive` ab, **und** der Aufruf des Admins im Browser wird ebenfalls blockiert. Es gibt
keinen Umweg. **Theme-Arbeit deshalb so planen, dass am Ende genau ein Satz steht: „Theme X im
Admin veröffentlichen."** Wer davon ausgeht, es selbst live schalten zu können, baut eine
Stunde lang an einer Vorschau, die niemand sieht.
