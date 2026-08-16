# Website-Strategie

Stand 24.09.2026. Beschreibt, **warum** die Seite so gebaut ist. Wie sie technisch gebaut ist,
steht in `technik\01_THEME.md`.

## Grundsätze

1. **Eine Handlung über dem Falz: kaufen.** Keine Anmeldung, kein Quiz, keine Bewertungsbitte in
   der Kaufzone.
2. **Jede Aussage höchstens einmal je Bildschirm und zweimal je Seite.** Oben kurz, unten
   ausführlich. Gemessen am 24.09.2026: „Nikotin" steht auf der Startseite zweimal, vorher
   dreizehnmal.
3. **Mobil zuerst.** Die meisten Besucher kommen über Anzeigen am Handy. Alles wird bei 375 px
   geprüft.
4. **Ruhig statt laut.** Viel Fläche, wenige Farben, keine Rahmen um alles, kein Countdown.
5. **Nichts, was nicht stimmt.** Keine Sterne, bevor es Bewertungen gibt.

## Seitenplan

| Seite | Adresse | Aufgabe | Hauptknopf |
|---|---|---|---|
| Startseite | `/` | in fünf Sekunden klar machen, was Ordvik ist | Zum Aroma-Stick |
| Aroma-Stick | `/products/ordvik-aroma-stick` | verkaufen, mit Kernen im selben Schritt | In den Warenkorb |
| 2er-Set | `/products/ordvik-aroma-stick-2er-set` | zweites Gerät für Paare und Zweitplatz | In den Warenkorb |
| Aromakerne | `/products/ordvik-aromakerne` | Nachkauf einzelner Beutel | In den Warenkorb |
| 3er-Set | `/products/ordvik-aromakerne-3er-set` | drei Geschmäcker frei wählen | In den Warenkorb |
| 5er-Set | `/products/ordvik-aromakerne-5er-set` | alle fünf, günstigster Kern | In den Warenkorb |
| Kollektionen | `/collections/sticks`, `/collections/kerne`, `/collections/all` | Überblick | Karte |
| So funktioniert's | `/pages/so-funktionierts` | Skeptiker überzeugen | Zum Aroma-Stick |
| Fragen | `/pages/faq` | Einwände beantworten | Kontakt |
| Garantie und Rückgabe | `/pages/garantie` | Risiko nehmen | |
| Über Ordvik | `/pages/ueber-ordvik` | wer dahintersteht | |
| Kontakt | `/pages/contact` | echte Antwort statt Chatbot | Senden |
| Landingpages | `?view=lp-problem`, `lp-mechanismus`, `lp-angebot` | Ziel der Anzeigen, siehe `technik\02_AB-TESTS.md` | In den Warenkorb |

## Startseite: warum diese Reihenfolge

| # | Sektion | Aufgabe |
|---|---|---|
| 1 | Hero: „Der Griff bleibt. Das Nikotin nicht." | Versprechen, Produkt im Bild, ein Knopf |
| 2 | Dreier: „Die Gewohnheit bleibt. Der Rest geht." | ohne Nikotin, ohne Rauch, ohne Akku, einmal ausführlich |
| 3 | Bild und Text: „Holz, das warm wird." | Wert des Geräts, Einwand „nur ein Stück Holz" |
| 4 | Geschmäcker: „Fünf Geschmäcker. Einer wird deiner." | Genuss, Vielfalt, Weg zu den Kernen |
| 5 | Schritte: „Drei Handgriffe. Mehr nicht." | Einfachheit |
| 6 | Produkte: „Wähle deinen Anfang." | vier Einstiege |
| 7 | Garantie: „Erst testen. Dann entscheiden." | Risiko nehmen |
| 8 | Fragen | fünf echte Einwände |
| 9 | Schluss: „Die Hand hört als Letztes auf." | Identität, letzter Knopf |

## Fünf-Sekunden-Test

Geprüft am 24.09.2026 am ersten Bildschirm, Desktop und 375 px:

| Frage | Antwort nach fünf Sekunden | Ergebnis |
|---|---|---|
| Was ist das? | ein Aroma-Stick ohne Nikotin | 🟢 |
| Für wen? | für den Moment, in dem die Hand nach der Zigarette sucht | 🟢 |
| Was soll ich tun? | Zum Aroma-Stick | 🟢 |
| Warum hier? | noch nicht sichtbar: Garantie und Preis erst weiter unten | 🟡 |
| Bild | am Handy erscheint das Bild erst am unteren Rand | 🟡 bis die Higgsfield-Bilder da sind |

## Was noch fehlt, nach Wirkung sortiert

| # | Maßnahme | warum | Stand |
|---|---|---|---|
| 1 | **Echte Produktbilder** statt Lieferantenfotos | das Bild trägt die halbe Seite | `[USER]` Higgsfield |
| 2 | **Eigene Beutel** ohne „BREATHING&HABIT" | fremde Marke auf jedem Kernbild | `[USER]` Lieferant |
| 3 | **Lieferzeit** unter dem Kaufknopf | häufigster Beschwerdegrund bei der Konkurrenz | `[OFFEN: Lieferweg]` |
| 4 | **Inhaltsstoffe der Kerne** als Antwort | Einwand 4, heute unbeantwortbar | `[OFFEN: Lieferant]` |
| 5 | **Versandfrei ab 55 €** sichtbar machen | der Stick liegt darüber, die Konkurrenz wirbt mit „gratis" | ✅ 24.09.2026 als Vertrauenspunkt |
| 6 | **Ehrliche Geschmacksantwort** in den Fragen | häufigste Enttäuschung bei FÜM und HÜM | ✅ 24.09.2026 |
| 7 | **Abo sichtbar** | Wiederkauf | `[USER]` Plan in der App anlegen |
| 8 | **Bewertungen** | Mitläufereffekt | nach den ersten Bestellungen, App `[OFFEN]` |
| 9 | **Fortschritt bis versandfrei** im Warenkorb | hebt Kern-Bestellungen über 55 € | Idee |
| 10 | **Lifestyle-Bilder** mit Männern und Frauen | Einwand „Wie sehe ich damit aus?" | Konzepte in `kreativ\02_BILDKONZEPTE.md` |

## Die zwei neuen Antworten für die Fragen-Seite

**Wie stark ist der Geschmack?**
Dezent. Eher wie ein Tee als wie eine Limonade. Wer vom Dampfen kommt, ist kräftigere Aromen
gewohnt und empfindet ihn am Anfang oft als leicht.

**Werde ich vom Stick abhängig?**
Im Stick ist kein Nikotin, also nichts, wovon dein Körper abhängig werden kann. Er ist ein
Gegenstand für die Hand. Du legst ihn weg, wann du willst.

**Was kostet der Versand?**
In Deutschland 5,99 €, ab 55 € Bestellwert versandfrei. Express kostet 9,99 €.
