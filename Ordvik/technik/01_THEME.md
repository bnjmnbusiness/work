# Theme: eigener Code in Shopify

Stand 24.09.2026. Arbeitstheme **„Ordvik Arbeitstheme v1"**,
`gid://shopify/OnlineStoreTheme/196295917901`, **unveröffentlicht**. Live ist noch Horizon
`196291330381`. ⛔ Veröffentlichen ist Benjamins Knopf.

Vorschau: `https://cusmrj-mz.myshopify.com/?preview_theme_id=196295917901`

## Aufbau

Alles Sichtbare kommt aus eigenen Dateien mit der Vorsilbe `ordvik`. Horizons Dateien liegen noch
im Theme, werden aber von keiner Vorlage mehr benutzt.

| Datei | Aufgabe |
|---|---|
| `layout/theme.liquid` | Grundgerüst: Titel, Beschreibung, Canonical, `noindex` für Vorlagen mit `lp-`, Schriften, CSS, Strukturdaten, Kopf, Fuß, Warenkorb |
| `assets/ordvik.css` | das ganze Design: Farben als Variablen, Schrift, Knöpfe, alle Sektionen |
| `assets/ordvik.js` | Warenkorb-Schublade, Menü, Ankündigung, **Herbstgeschenk automatisch** |
| `assets/ordvik-kaufbox.js` | Kaufbox: Holz, Kerne, Geschmackswahl, Abo, Galerie, mitlaufende Kaufleiste |
| `snippets/ordvik-*.liquid` | Symbole, Strukturdaten, Warenkorb, Karte, Geschmackswahl, Abstände |
| `sections/ordvik-*.liquid` | 25 Sektionen, alle im Theme-Editor einstellbar |

⚪ `sections/ordvik-produktseite.liquid` und `assets/ordvik-produktseite.js` sind ein erster
Entwurf der Produktseite, **von keiner Vorlage benutzt**. Löschen sperrt der Connector
(`themeFilesDelete`), sie stören nicht. Wer aufräumen will: im Code-Editor des Themes löschen.

## Sektionen

| Sektion | Name im Editor | wofür |
|---|---|---|
| `ordvik-ankuendigung` | Ordvik Ankündigung | Leiste ganz oben, Zeilen wechseln, auf Vorlagen ausblendbar |
| `ordvik-kopf` | Ordvik Kopf | Logo, Menü, Warenkorb, **Einstellungen des Herbstgeschenks** |
| `ordvik-fuss` | Ordvik Fuß | zwei Menüs, Rechtstexte automatisch, Zahlarten |
| `ordvik-hero` | Ordvik Hero | großer Einstieg mit Bild |
| `ordvik-ohne` | Ordvik Dreier | drei Punkte mit Symbol |
| `ordvik-split` | Ordvik Bild und Text | Bild neben Text mit Liste |
| `ordvik-geschmaecker` | Ordvik Geschmäcker | Kacheln aus den Varianten der Aromakerne |
| `ordvik-schritte` | Ordvik Schritte | nummerierte Schritte |
| `ordvik-vergleich` | Ordvik Vergleich | Tabelle Zigarette, E-Zigarette, Ordvik |
| `ordvik-produkte` | Ordvik Produkte | Produktkarten, Auswahl per Handle |
| `ordvik-garantie` | Ordvik Garantie | Siegel mit Zahl und Text |
| `ordvik-faq` | Ordvik Fragen | aufklappbare Fragen, auf Wunsch mit Strukturdaten |
| `ordvik-text` | Ordvik Text | Überschrift, Text, Knopf |
| `ordvik-kaufbox` | Ordvik Kaufbox | die Produktseite, drei Arten (siehe unten) |
| `ordvik-kollektion` | | Kollektionsseiten, blendet Zugaben aus |
| `ordvik-korbseite` | | Warenkorbseite |
| `ordvik-seite`, `-kontakt`, `-404`, `-suche`, `-blog`, `-artikel` | | übrige Seitentypen |
| `ordvik-passwort` | Ordvik Passwortseite | was Besucher sehen, solange der Shop geschlossen ist; eigenes `layout/password.liquid`, kein Datenformular |

## Die Kaufbox

Einstellung **„Art der Kaufbox"**:

| Art | für | was passiert |
|---|---|---|
| **Stick mit Kernen** | Aroma-Stick und die Landingpages | 1 Holz wählen, 2 Kerne dazu (nur der Stick, +3 Beutel mit Geschmackswahl, +alle 5), 3 Abo nur bei gewählten Kernen. Der Knopf zeigt die Summe |
| **Geschmäcker wählen** | 3er-Set | N Geschmäcker frei, Mehrfachwahl, Knopf gesperrt bis vollständig. Die Wahl landet als Eigenschaft „Geschmäcker" in der Bestellung |
| **Varianten als Kacheln** | Aromakerne, 5er-Set, 2er-Set | Kacheln je Variante mit Bild, bei nur einer Variante gar kein Schritt |

Weitere Einstellungen: kleine Zeile über dem Titel, kursive Zeile darunter, **Startbild nur für
diese Vorlage** (für Landingpages), Titel der Schritte, Hinweis zur Zugabe, Vorauswahl der
Geschmäcker, Blöcke „Vertrauenspunkt" (bis 3) und „Aufklapper".

⚖️ **Rechtlich eingebaut:** Kein kostenpflichtiger Zusatz ist vorausgewählt (Kerne: „Nur der
Stick", Abo: „Einmal kaufen"). Preiszeile: „Endpreis, keine Umsatzsteuer nach § 19 UStG, zzgl.
Versand". Kein Streichpreis.

## Das Herbstgeschenk

Einstellungen in **Ordvik Kopf**: an oder aus, Produkt (Zimt-Kerne zu 0 €), Produkttyp, der es
auslöst (`Aroma-Stick`), Texte für den Warenkorb.

`ordvik.js` prüft bei jedem Seitenaufruf mit gefülltem Warenkorb, nach jedem Hinzufügen und nach
jeder Mengenänderung: Liegt ein Produkt vom Typ `Aroma-Stick` drin
und noch kein Geschenk, kommt **genau ein** Beutel Zimt dazu, mit der versteckten Eigenschaft
`_geschenk`. Fliegt der letzte Stick raus, fliegt das Geschenk mit. Das 2er-Set ist ebenfalls
vom Typ `Aroma-Stick` und löst es aus.

**Abschalten nach dem Herbst:** Haken „Geschenk aktiv" in Ordvik Kopf entfernen, Zeile in der
Ankündigung löschen, auf Seite D den Hinweis leeren. `[OFFEN: Enddatum]`

## Vorlagen

| Vorlage | Produkt oder Seite |
|---|---|
| `product.stick` | Aroma-Stick, **Variante A** |
| `product.lp-problem` | Landingpage B, `?view=lp-problem` |
| `product.lp-mechanismus` | Landingpage C, `?view=lp-mechanismus` |
| `product.lp-angebot` | Landingpage D, `?view=lp-angebot`, ohne Ankündigungsleiste |
| `product.stick-set` | 2er-Set |
| `product.auswahl` | 3er-Set |
| `product` | Aromakerne, 5er-Set |
| `product.geschenk` | Zimt-Geschenk, falls jemand es direkt aufruft |
| `page.faq`, `page.so-funktionierts`, `page.contact`, `page` | Seiten |
| `index`, `collection`, `list-collections`, `cart`, `search`, `404`, `blog`, `article` | Rest |
| `password` | Passwortseite, Layout `password` |

## Fallen

- 🔴 **Ein leeres Bildfeld zeigt bei Shopify einen Platzhalter**, kein „nichts". Jede Sektion mit
  Bild braucht ein Bild oder ein Produkt als Quelle.
- 🔴 **`product_list` im JSON will Handles, keine GIDs.** Sonst leere Fläche ohne Fehler.
- 🔴 **„Aktiv" heißt nicht „sichtbar".** Produkte brauchen zusätzlich die Veröffentlichung im
  Onlineshop.
- 🔴 **Schema-Grenzen:** `name` höchstens 25 Zeichen, `label` höchstens 70, `range`-Werte auf dem
  `step`. Sonst verwirft Shopify still.
- 🔴 **`assets/*.js` wird von Shopify verkleinert, Kommentare verschwinden.** Wer die ausgelieferte
  Datei prüft, sucht nach Code, nicht nach Kommentaren.
- 🔴 **Der Upsert meldet Erfolg, auch wenn die Seite kaputt ist.** Nach jedem Hochladen im Browser
  prüfen und die Prüfsumme gegen die lokale Datei halten.

## Arbeitsweise

- Quelle liegt unter `Ordvik\theme\`, gespiegelt aus dem Theme am 24.09.2026.
- Hochladen per `themeFilesUpsert`, große Dateien als GraphQL-Blockstring (`"""…"""`), dann
  müssen Anführungszeichen nicht maskiert werden.
- Größe und MD5 der Antwort gegen die lokale Datei prüfen. Shopify schneidet den letzten
  Zeilenumbruch ab.
