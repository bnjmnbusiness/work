# Shopify — Handgriffe, die funktionieren

*Stand: 2026-07-19 · Hart erarbeitet. Wer das nicht weiß, verliert jedes Mal eine halbe Stunde.*

---

## Produkt anlegen — schnellster Weg
**Nicht neu anlegen, sondern duplizieren.** Ein bestehendes, korrekt konfiguriertes Produkt
duplizieren (Medien abwählen, „Als aktiv festlegen"), dann Titel/Preis/Bilder/Beschreibung ändern.
Spart alle Einstellungen für Steuer, Inventar und Versand.

## ⚠️ Preisfeld — die häufigste Fehlerquelle
Dreifach klicken → Wert tippen → **Tab drücken**.
Ohne das Tab übernimmt „Speichern" den **alten** Wert. Der Fehler fällt erst auf, wenn ein
Kunde den falschen Preis zahlt.

## Beschreibung setzen (das Beschreibungsfeld ist TinyMCE)
```js
window.tinymce.activeEditor.setContent(html);
window.tinymce.activeEditor.setDirty(true);
window.tinymce.activeEditor.fire('change');
```
Für die HTML-Quellansicht: der `</>`-Knopf öffnet CodeMirror 6 —
`document.querySelector('.cm-content').cmView.view.dispatch(...)`

## Bilder hochladen
Der direkte REST-Aufruf (`PUT /admin/products/<id>.json`) **scheitert an CSRF**. Es geht nur über die UI:

```js
// alicdn-Bild holen → als File verpacken → in das (im Shadow-DOM versteckte) Datei-Feld legen
const blob = await (await fetch(url)).blob();
const file = new File([blob], 'bild.webp', { type: blob.type });
const dt = new DataTransfer(); dt.items.add(file);
input.files = dt.files;
input.dispatchEvent(new Event('change', { bubbles: true }));
```
alicdn liefert `.webp` — das akzeptiert Shopify. Das `input[type=file]` liegt im Shadow-DOM,
also rekursiv suchen. Alternativ ein `drop`-Event auf `.Polaris-DropZone` auslösen.

## Varianten-ID herausfinden
`<store>.myshopify.com/admin/products/<produkt-id>.json` im Browser-Tab öffnen → JSON mit
`variants[].id`. **Das ist gleichzeitig die Prüfquelle Nr. 1** bei jedem Zweifel an einer ID.

## Farben/Größen: Warenkorb-Eigenschaft statt echter Variante
Wir legen **eine** Shopify-Variante an und übergeben die Auswahl als Zeileneigenschaft:
```
<store>.myshopify.com/cart/add?id=<VAR>&quantity=1&properties[Farbe]=Rosé
```
**Warum:** Echte Varianten vervielfachen die IDs, brechen bei jedem DSers-Eingriff und
erzwingen die Shopify-Farbtaxonomie (nervige Swatch-Metaobjekte). Nachteil: Die Farbe muss
bei der Bestellung manuell an den Lieferanten übergeben werden — steht dafür in der Bestellung.

Eigene Option **„Farbe"** verwenden, **nicht** die Shopify-Farbtaxonomie.

## Richtlinien-Texte einfügen
Das Richtlinien-Modal ist ebenfalls TinyMCE:
`tinymce.activeEditor.getContent()` / `.setContent()`

Wenn die Zwischenablage blockiert ist („Document not focused", weil parallel im Chrome
gearbeitet wird): in den Editor-Body klicken, Fokus prüfen, dann Text **tippen** — lange Texte
in Stücken von ~800 Zeichen, sonst friert der Tab ein oder die Tastatur löst Admin-Shortcuts aus.

## Pflichteinstellungen je Produkt (§19)
- **Steuer erheben: Nein**
- **Inventar verfolgen: aus** → Produkt ist immer kaufbar
- Gewicht eintragen (für spätere Versandberechnung)
- In allen Vertriebskanälen veröffentlichen

## Prüfen statt glauben
Nach jeder Änderung: `admin.shopify.com/store/<handle>/products/<id>.json` öffnen und den
Wert im JSON ansehen. Die Oberfläche zeigt manchmal noch den alten Stand.
