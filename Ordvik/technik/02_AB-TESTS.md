# A/B-Tests der Landingpages

Stand 24.09.2026. Die Varianten sind **gebaut und im Arbeitstheme abrufbar**. Getestet wird erst,
wenn der Shop live ist und Werbung läuft.

## Die Varianten

Alle fünf nutzen dieselbe Kaufbox, dieselben Preise, denselben Warenkorb. Anders ist nur, was
über dem Kaufknopf steht und in welcher Reihenfolge die Seite erzählt. So misst der Test die
**Botschaft**, nicht die Technik.

| | Variante | Adresse | erster Bildschirm | darunter | Stand |
|---|---|---|---|---|---|
| **A** | Produkt und Nutzen | `/products/ordvik-aroma-stick` | „Der Griff bleibt. Das Nikotin nicht." | Schritte, Vergleich, Garantie, Fragen | ✅ Kontrolle |
| **B** | Problem und Wunsch | `?view=lp-problem` | „Für die Pause ohne Zigarette", „Die Hand sucht noch. Gib ihr etwas." | „Die Zigarette ist weg. Die Pause nicht.", Dreier, Schritte, Garantie, Fragen | ✅ gebaut |
| **C** | Mechanismus | `?view=lp-mechanismus` | „Das Griff-Prinzip", „Etwas in der Hand. Ein Zug. Ein Geschmack." | die drei Teile ausführlich, Schritte, Vergleich, Garantie, Fragen | ✅ gebaut |
| **D** | Angebot | `?view=lp-angebot` | „Das Herbstangebot", Zimt im Kasten, ohne Ankündigungsleiste | Garantie sofort, alle Einstiege, Dreier, Fragen | ✅ gebaut |
| **E** | Vertrauen | geplant `?view=lp-vertrauen` | echte Bewertungen, echte Fotos von Kunden | | ⛔ **erst mit echten Beweisen** |

Alle Varianten stehen auf `noindex`, damit Google nur die Hauptseite kennt. Canonical zeigt auf
die Produktseite ohne Parameter. Geprüft am 24.09.2026.

**Wann E gebaut wird:** ab 20 echten Bewertungen mit Text, davon mindestens fünf mit Foto, alle
aus echten Bestellungen. Keine gestellten, keine gekauften, keine übersetzten fremden.

## Hypothesen

| | Hypothese | warum wir das glauben | Hauptmetrik | Nebenmetriken |
|---|---|---|---|---|
| **B gegen A** | Wer über eine Problem-Anzeige kommt, kauft eher, wenn die Seite zuerst sein Problem benennt | Sprachbank: „die Hand greift ins Leere" ist der häufigste Satz | Kaufrate je Sitzung | In-den-Warenkorb-Rate, Absprungrate, Scrolltiefe bis Kaufbox |
| **C gegen A** | Lösungsbewusste Besucher kaufen eher, wenn sie das Prinzip verstehen, bevor sie den Preis sehen | Marktreife Stufe 3: sie kennen die Gattung, zweifeln am Wert („Kugelschreiber") | Kaufrate je Sitzung | Klick auf „Kerne dazu", Warenkorbwert |
| **D gegen A** | Kaufbereite reagieren stärker auf Geschenk und Garantie als auf das Versprechen | Herbstgeschenk, 30 Tage | Kaufrate je Sitzung | Anteil mit Kernen, Warenkorbwert |
| **E gegen A** | Echte Stimmen senken die Angst vor dem Scheitern | Einwand 6: „schon alles probiert" | Kaufrate je Sitzung | Rückgabequote |

## Wie der Verkehr aufgeteilt wird

**Shopify selbst:** Shopify bietet seit Winter 2026 native Tests unter dem Namen **Rollouts**. Der
Verkehr lässt sich laut mehreren Quellen erst ab dem **Advanced-Tarif** aufteilen, der Shop läuft
auf **Basic**. Außerdem testet Rollouts ganze Themes und Sektionen, nicht gezielt Anzeigenverkehr.
[charleagency.com](https://www.charleagency.com/articles/shopify-rollouts/),
[conspireagency.com](https://www.conspireagency.com/blogs/shopify/native-a-b-testing-on-shopify-how-rollouts-works-and-what-it-cant-do-yet)

**Deshalb teilen wir in der Werbung auf, nicht im Shop:**

1. In Meta eine **A/B-Test-Kampagne** anlegen (Werbeanzeigenmanager, „A/B-Test"). Meta teilt die
   Zielgruppe zufällig und ohne Überschneidung.
2. Gleiche Anzeige, gleiche Zielgruppe, gleiches Budget. **Nur die Ziel-URL unterscheidet sich:**
   A ohne Parameter, B mit `?view=lp-problem`, und so weiter.
3. Jede URL trägt `utm_content` mit der Variante (Schema in `03_TRACKING.md`).
4. Ausgewertet wird in Shopify: **Analysen → Berichte → Sitzungen nach Landingpage** und
   **Verkäufe nach UTM-Content**, dazu die Kaufereignisse im Meta-Werbeanzeigenmanager.

Eine Test-App (etwa Shoplift oder Intelligems) wäre die Alternative mit Aufteilung im Shop.
Kostet monatlich und lohnt sich erst bei deutlich mehr Verkehr. `[später prüfen]`

## Wie viel Verkehr ein Test braucht

Rechnung mit der üblichen Faustformel für 95 % Sicherheit und 80 % Trefferchance:
Sitzungen je Variante ≈ 16 × p × (1 − p) ÷ d², mit p = Grundrate und d = gesuchter Unterschied.

| gemessen | angenommene Grundrate | gesuchter Unterschied | Sitzungen je Variante |
|---|---|---|---|
| Kaufrate | 1,5 % | +50 % (auf 2,25 %) | rund **4.200** |
| In-den-Warenkorb-Rate | 8 % | +30 % (auf 10,4 %) | rund **2.000** |

Die Grundraten sind **Annahmen**, keine Messung. `[OFFEN: nach 4 Wochen Werbung durch echte
Werte ersetzen]`

**Was das bei rund 150 € im Monat heißt:** Bei einem Klickpreis von 0,50 bis 1,00 € sind das
150 bis 300 Besuche im Monat, für alle Varianten zusammen. **Ein sauberer Test der Kaufrate ist
damit nicht in Wochen, sondern erst in vielen Monaten möglich.** Deshalb gilt die Reihenfolge:

1. **Zuerst die Winkel in der Anzeige testen.** Klickrate und Klickpreis reagieren schnell, weil
   jede Anzeige tausende Einblendungen hat.
2. **Dann die Seite zum besten Winkel.** Nur zwei Varianten gleichzeitig, nie fünf.
3. **Mehr Budget, schnellerer Test.** Wer den Test beschleunigen will, erhöht für den Zeitraum
   das Budget. `[USER: Entscheidung]`

## Wann ein Sieger feststeht

⛔ **Kein Sieger vor diesen vier Bedingungen, alle zugleich:**

1. mindestens **14 Tage** Laufzeit, zwei volle Wochen mit allen Wochentagen
2. mindestens die Sitzungszahl aus der Tabelle oben **je Variante**
3. Unterschied bei **95 % Sicherheit** (Zwei-Stichproben-Test auf Anteile oder ein
   Bayes-Rechner mit „Wahrscheinlichkeit besser" über 95 %)
4. der Vorsprung hält in **beiden Wochen einzeln**

Vorher heißt jedes Ergebnis **„Tendenz"** und wird als solche ins LOG geschrieben, nicht als
Entscheidung. Während eines Tests wird **nichts** an der Seite geändert, auch keine Preise.

## Testkalender

| Woche | Test | Ziel |
|---|---|---|
| 1 bis 2 | Anzeigen: Winkel Problem, Lösung, Produkt, Angebot, je 2 Bilder | bester Winkel nach Klickrate und Kosten je Seitenaufruf |
| 3 bis 6 | Seite: Gewinner-Winkel auf passender Seite gegen A | Tendenz Kaufrate und Warenkorb-Rate |
| 7 bis 10 | zweiter Winkel gegen den Sieger | |
| ab 20 Bewertungen | Variante E gegen den bisherigen Sieger | |
