# SEO

Stand 24.09.2026. Suchmaschinen sind für Ordvik wichtiger als für eine gewöhnliche Marke, weil
bezahlte Werbung für die Gattung eingeschränkt ist (siehe `kreativ\01_CREATIVE-STRATEGIE.md`).

## Technik, eingebaut

| Punkt | wie gelöst | geprüft |
|---|---|---|
| Titel | Startseite „ORDVIK \| Der Aroma-Stick ohne Nikotin", sonst `<Seitentitel> \| ORDVIK`, Seitenzahl bei Blätterseiten | ✅ |
| Beschreibung | aus dem SEO-Feld, sonst ein Standardsatz | ✅ |
| Canonical | `canonical_url`, bei `?view=lp-…` ohne Parameter | ✅ 24.09. |
| `noindex` | alle Vorlagen mit `lp-` im Namen, das Zimt-Geschenk über `seo.hidden` | ✅ 24.09. |
| Strukturdaten | Organization und WebSite auf der Startseite, Product mit Angeboten und Brotkrumen auf Produktseiten, FAQPage auf der Fragen-Seite und der Startseite | ✅ |
| Keine Bewertungssterne in den Strukturdaten | es gibt noch keine Bewertungen | ✅ bewusst |
| Alt-Texte | jedes Produktbild beschreibt, was zu sehen ist | ✅ 24.09. |
| Sitemap, robots.txt | automatisch von Shopify unter `/sitemap.xml` und `/robots.txt` | ⬜ nach Livegang prüfen |
| Sprache | `<html lang="de">` | ✅ |
| Tempo | eigenes Theme, keine Apps, zwei selbst gehostete Schriften | ✅ |

## Seitentitel und Beschreibungen

| Seite | Titel | Beschreibung |
|---|---|---|
| Startseite | ORDVIK \| Der Aroma-Stick ohne Nikotin | Standardsatz aus `theme.liquid` `[OFFEN: im Admin unter Onlineshop → Einstellungen eintragen]` |
| Aroma-Stick | Aroma-Stick aus Holz, ohne Nikotin und ohne Akku | Der Aroma-Stick aus Holz und Metall: ohne Nikotin, ohne Dampf, ohne Akku. Aromakern rein, ziehen, fertig. Zwei Hölzer, fünf Geschmäcker. |
| Aromakerne | Aromakerne für den Aroma-Stick, fünf Geschmäcker | Drei Aromakerne je Beutel … Einzeln oder günstiger im 3er- und 5er-Set. |
| 3er-Set | Aromakerne 3er-Set, drei Geschmäcker frei wählbar | … |
| 5er-Set | Aromakerne 5er-Set, alle fünf Geschmäcker | … |
| 2er-Set | Aroma-Stick 2er-Set, zwei Stücke frei kombinierbar | … |
| Kollektion Sticks | Aroma-Sticks aus Holz und Metall, ohne Nikotin | ✅ 24.09. |
| Kollektion Kerne | Aromakerne in fünf Geschmäckern | ✅ 24.09. |
| So funktioniert's | So funktioniert der Aroma-Stick | ✅ |
| Fragen | Fragen und Antworten zum Aroma-Stick | ✅ |
| Garantie, Über Ordvik, Kontakt | Seitentitel | Beschreibung gesetzt ✅ |

⚪ Die Standardkollektion **„Startseite"** (`/collections/frontpage`) ist veröffentlicht und
enthält nur den Stick. Schadet nicht, ist aber eine dünne Doppelseite. Zurückziehen darf ich
sie nicht, das sperrt der Connector. `[USER, optional: im Admin unter Produkte → Kollektionen
→ Startseite den Onlineshop abwählen]`

## Suchbegriffe

Keine Suchvolumen geschätzt, weil keine Messung vorliegt. `[OFFEN: Volumen mit Google Keyword
Planner oder einem SEO-Werkzeug nachschlagen]` Die Liste folgt der Kundensprache aus
`strategie\04_KUNDE.md`.

| Gruppe | Begriffe | Zielseite |
|---|---|---|
| Gattung | Aroma-Stick, Aroma-Inhalator, Inhalator ohne Nikotin, nikotinfreier Inhalator | Stick |
| Geschmack | Aromakerne, Aroma Kerne Minze, Kaffee Aroma Stick | Kerne, Kollektion |
| Situation | Hand beschäftigen ohne Zigarette, Ritual ohne Rauchen, Zigarettenpause ohne Zigarette | Ratgeber, Seite B |
| Vergleich | Alternative zur E-Zigarette ohne Nikotin, FÜM Alternative Deutschland | Ratgeber |
| Geschenk | Geschenk für jemanden, der aufhört zu rauchen | Ratgeber, 2er-Set |

⛔ **Keine Seite auf „Rauchentwöhnung" oder „Rauchen aufhören Hilfe" optimieren.** Diese
Begriffe verlangen nach einem Heilversprechen, das wir nicht geben. Ratgeber sprechen über die
Hand und das Ritual, nicht über die Sucht.

⚠️ Fremde Marken wie FÜM gehören nicht in Titel oder Überschriften der eigenen Seiten.
Vergleichsartikel nennen sie sachlich im Text. `[OFFEN: Benjamin entscheidet, ob es einen
Vergleichsartikel gibt]`

## Ratgeber, erste Themen

Einen Blog gibt es noch nicht (`/blogs/news` liefert 404, die Vorlage ist fertig).
`[USER: Blog „Journal" im Admin anlegen, dann schreibe ich die Artikel]`

1. Warum die Hand die Zigarette vermisst, und was du ihr stattdessen gibst
2. Sieben Rauchmomente und was an ihre Stelle treten kann: Kaffee, nach dem Essen, Auto, Telefon,
   Pause, Stress, Abend
3. Aromakerne erklärt: was drin ist, wie lange sie halten, wie du sie wechselst
   `[OFFEN: Inhaltsstoffe und Laufzeit vom Lieferanten]`
4. Welcher Geschmack passt zu dir? Minze, Kaffee, Zitrone, Pfirsich, Blaubeere
5. Ein Geschenk für jemanden, der gerade aufhört, ohne zu predigen

## Nach dem Livegang

- [ ] Domain in der Google Search Console bestätigen, Sitemap einreichen
- [ ] Nach zwei Wochen: welche Seiten indexiert sind, keine `lp-`-Seite darunter
- [ ] Rich-Results-Test für Produkt und FAQ
