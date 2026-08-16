# Launch-Checkliste Ordvik

Stand 24.09.2026. Ampel nach Firmenregel: Freigabe erst, wenn alles grün ist.
🟢 erledigt · 🟡 geht, aber schwach · 🔴 fehlt · ⚪ Benjamins Bereich, hier nur aufgeführt

**Gesamt: 🔴 noch nicht startklar.** Die Seite selbst ist fertig. Es fehlen Dinge, die nur
Benjamin im Admin oder beim Lieferanten erledigen kann, und die echten Bilder.

## 1 · Konsistenz

| Punkt | | Befund |
|---|---|---|
| Preise überall gleich (Kaufbox, Karten, Warenkorb, Texte) | 🟢 | 59,90 / 79,90 / 8,90 / 24,90 / 36,90 € |
| Geschmäcker überall dieselben fünf, nach Geschmack sortiert | 🟢 | Minze, Kaffee, Zitrone, Pfirsich, Blaubeere |
| Profile gleich in Kacheln und Text | 🟢 | Zitrone seit 24.09. „spritzig und sauber" |
| Jede Aussage höchstens einmal je Bildschirm, zweimal je Seite | 🟢 | gemessen 24.09. |
| Keine Gedankenstriche, kein Emoji, kein Ausrufezeichen | 🟢 | |
| Modellcodes als SKU | 🟢 | `ORD-DV01-HE`, `ORD-AR01-MIN` usw. |
| Shopname | 🔴 | heißt noch „Mein Shop" → Einstellungen → Store-Details |
| Produktbilder | 🔴 | Platzhalter vom Lieferanten, Stick-Fotos wirken generiert |
| Verpackung der Kerne | 🔴 | fremder Aufdruck „BREATHING&HABIT" |

## 2 · Compliance und Werbung

| Punkt | | Befund |
|---|---|---|
| Kein Heilversprechen, keine Wirkaussage | 🟢 | Texte geprüft 24.09. |
| Keine erfundenen Zahlen, Bewertungen, Siegel | 🟢 | |
| Kein Streichpreis ohne Preishistorie | 🟢 | |
| Keine Vorauswahl kostenpflichtiger Zusätze | 🟢 | |
| Meta: Regel gegen Produkte, die das Rauchen simulieren | 🔴 | Risiko für jede Anzeige, Umgang in `kreativ\01_CREATIVE-STRATEGIE.md` |
| Google Ads: dieselbe Regel | 🔴 | Suchanzeigen praktisch ausgeschlossen, SEO statt Ads |
| Herkunft offen genannt | 🔴 | `[OFFEN: Lieferweg und Herstellungsland]` |
| Inhaltsstoffe der Kerne | 🔴 | `[OFFEN: vom Lieferanten]` |
| Material, Maße | 🟡 | „Holz und Metall" aus Bildern abgeleitet, nicht bestätigt |
| Lieferumfang „Im Karton" | 🟡 | aus einem Lieferantenbild, nicht am Muster geprüft |

## 3 · Recht (nur Struktur, Inhalte macht Benjamin)

| Punkt | | Befund |
|---|---|---|
| Impressum | ⚪ | nicht hinterlegt |
| AGB | ⚪ | nicht hinterlegt |
| Widerrufsbelehrung | ⚪ | nicht hinterlegt |
| Versandrichtlinie | ⚪ | nicht hinterlegt |
| Datenschutzerklärung | ⚪ | hinterlegt |
| Garantiebedingungen | ⚪ | Entwurf auf der Seite, wartet auf Freigabe |
| § 19 UStG an jeder Preiszeile | 🟢 | |

Details: `recht\01_STRUKTUR.md`.

## 4 · Technik

| Punkt | | Befund |
|---|---|---|
| Eigenes Theme, alle Seitentypen | 🟢 | |
| Handy 375 px ohne Querüberlauf | 🟢 | |
| Keine Konsolenfehler | 🟢 | |
| Links | 🟢 | 23 von 23 |
| Herbstgeschenk-Logik | 🟢 | hinzu, genau 1, wieder weg |
| SEO: Titel, Beschreibungen, Canonical, noindex, Strukturdaten, Alt-Texte | 🟢 | |
| Landingpages A bis D | 🟢 | E erst mit echten Bewertungen |
| Theme veröffentlicht | 🔴 | ⛔ Benjamins Knopf, Theme `196295917901` |
| Passwortschutz aus | 🔴 | Onlineshop → Einstellungen → Passwortschutz |
| Domain ordvik.de | 🔴 | `launch\02_DOMAIN-IONOS.md` |
| Zahlarten | 🔴 | keine aktiv: Einstellungen → Zahlungen |
| Testkauf mit echter Zahlung und Erstattung | 🔴 | danach möglich |
| Abo-Plan | 🟡 | Theme fertig, Plan fehlt in Shopify Subscriptions |
| Tracking | 🔴 | App „Facebook & Instagram" mit Pixel `2475060593004232` verbinden |
| Versandländer | 🟡 | Shop liefert in 40 Länder, Zielmarkt ist Deutschland `[USER: entscheiden]` |
| Postfach support@ordvik.de | 🟡 | `[OFFEN: angelegt und getestet?]` |

## 5 · Finanzen

| Punkt | | Befund |
|---|---|---|
| Einkaufspreise | 🔴 | `unitCost` überall leer, jede Marge ist eine Annahme |
| Versandkosten real gegen 5,99 € und frei ab 55 € | 🔴 | `[OFFEN: was kostet ein Paket wirklich?]` |
| Kleinunternehmergrenze über alle Marken | 🟡 | Umsatzprognose gemeinsam mit Fokuwa rechnen, Grenzen in `00_BASIS\05` |
| Werbebudget | 🟢 | rund 150 € im Monat, Plan in `technik\02_AB-TESTS.md` |
| Kosten des Herbstgeschenks | 🟡 | ein Beutel Zimt je Stick, Einkaufspreis unbekannt |

## 6 · Jede Produktseite

| Produkt | Preis | Text | Bild | Vorlage | Bestand | |
|---|---|---|---|---|---|---|
| Aroma-Stick | 59,90 € | 🟢 | 🟡 Platzhalter | stick | 100 je Holz, Arbeitswert | 🟡 |
| Aroma-Stick 2er-Set | 79,90 € | 🟢 | 🟡 Montage | stick-set | 100, Arbeitswert | 🟡 |
| Aromakerne | 8,90 € | 🟢 | 🔴 fremde Marke | Standard | 100 je Sorte, Arbeitswert | 🔴 |
| 3er-Set | 24,90 € | 🟢 | 🔴 fremde Marke | auswahl | 100, Arbeitswert | 🔴 |
| 5er-Set | 36,90 € | 🟢 | 🔴 fremde Marke | Standard | 100, Arbeitswert | 🔴 |
| Zimt-Geschenk | 0,00 € | 🟢 | 🔴 kein Bild | geschenk | 100, Arbeitswert | 🟡 |

## Reihenfolge bis zum Start

1. Lieferant: Inhaltsstoffe, Maße, Material, Laufzeit, Lieferweg, Einkaufspreise, eigene Beutel
2. Higgsfield: P1, P2, P3, P10 bis P13 (Stick), später die Beutel
3. Admin: Shopname, Zahlarten, Rechtstexte, Abo-Plan, Tracking-App
4. Ich: Bilder einsetzen, Texte mit den Lieferantendaten ergänzen, zweiter QA-Durchgang
5. Benjamin: Theme veröffentlichen, Passwort aus, Domain
6. Testkauf, dann erste Anzeigen

**Zum Bestand:** Alle verkaufbaren Varianten stehen auf 100, das ist ein Arbeitswert für den
Dropshipping-Betrieb, kein gezähltes Lager. Beim Geschenk heißt 100: Nach 100 Sticks kommt kein
Zimt mehr dazu, weil Shopify ohne Bestand nichts in den Warenkorb legt. Rechtzeitig nachsetzen
oder das Geschenk beenden.
