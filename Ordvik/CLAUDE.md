# ORDVIK, was gilt

Aroma-Sticks aus Holz mit austauschbaren Aromakernen. Zielmarkt Deutschland, alles auf Deutsch.
Stand 24.09.2026. Firmenrahmen und Arbeitsregeln stehen in `work\CLAUDE.md`. Was wann passiert
ist, steht in `LOG.md`. Der Fahrplan durch den Master-Prompt steht in `00_PLAN.md`.

⛔ **Das alte Ordvik ist nicht diese Marke.** Bis 16.08.2026 lief unter dem Namen eine Marke für
Reise-Organizer, gelöscht. Nichts davon wird aus der Git-Historie geholt, auch nicht als Vorlage.
Details in der Memory-Notiz `altes-ordvik-ist-tot`.

## Positionierung

Entschieden von Benjamin am 23.09.2026: **„Statt der Zigarette"**.

> **Der Griff bleibt. Das Nikotin nicht.**

Ordvik ersetzt die Zigarette in der Hand, nicht das Nikotin im Blut. Das Bild ist die Hand und
der Griff, nicht Gesundheit und nicht Entspannung. Regeln für jeden Text in
`strategie\05_POSITIONIERUNG.md`, das Wichtigste:

- ⛔ **Kein Heilversprechen, keine Wirkaussage.** Nicht „hilft beim Aufhören", nicht „beruhigt".
  Bei Aromaprodukten kann eine Wirkaussage das Produkt zum Präsentationsarzneimittel machen.
- ⛔ **Keine erfundenen Zahlen, Bewertungen, Siegel.** Wir haben keine Daten, also nennen wir keine.
- ⛔ **Jede Aussage höchstens einmal je Bildschirm und zweimal je Seite.**
- „Ohne Nikotin" ist ein Argument, kein Mangel.

## 🔴 Werbung: Meta und Google

Meta verbietet Anzeigen für „Produkte, die das Rauchen simulieren, auch wenn diese keinen Tabak
oder Nikotin enthalten". Google Ads sperrt „products designed to simulate tobacco smoking".
Gelesen am 24.09.2026. FÜM wirbt trotzdem auf Meta. Umgang: in Anzeigen keine Zigarette, kein
Rauch, kein Stick am Mund, das Wort Zigarette nur auf der Seite. Eigenes Werbekonto Ordvik.
Ausführlich in `kreativ\01_CREATIVE-STRATEGIE.md`.

## Das Produkt

Holzstick mit Metallmundstück, ohne Strom, ohne Nikotin. Der Aromakern sitzt innen und wird
gewechselt, der Stick bleibt. Gleiche Gattung wie **FÜM** (tryfum.com) und **HÜM**
(feelhum.com), die beiden Vorbilder.

| | |
|---|---|
| Hölzer | **Hell** (helles Holz, silbernes Mundstück) und **Dunkel** (dunkles Holz, schwarzes Mundstück), gleicher Preis |
| Aromakerne | **drei Kerne je Beutel** |
| Geschmäcker | **15 angelegt, 5 verkaufbar** |
| Modellcodes | `ORD-DV01-HE/-DU` Stick, `ORD-DV02-HH/-DD/-HD` 2er-Set, `ORD-AR01-<Sorte>` Kerne, `ORD-AR03-SET`, `ORD-AR05-SET` |

`[OFFEN: Maße, Material, Inhaltsstoffe der Kerne, Laufzeit je Kern, Herstellungsland,
Lieferweg und Lieferzeit, Einkaufspreise, alles beim Lieferanten]`

## Die fünf Geschmäcker

⛔ **Sortiert wird nach Geschmack, nie nach Anlass oder Stimmung.** Entscheidung Benjamin,
23.09.2026.

| Geschmack | Profil (Metafeld `ordvik.profil`) |
|---|---|
| **Minze** | Frisch und kühl |
| **Kaffee** | Röstig und kräftig. FÜM führt ihn nicht, HÜM schon („Rich Coffee") |
| **Zitrone** | Spritzig und sauber |
| **Pfirsich** | Weich und süß |
| **Blaubeere** | Dunkel und beerig |

**Herbstgeschenk: Zimt**, eigenes Produkt zu 0,00 €, kommt automatisch zu jedem Produkt vom Typ
`Aroma-Stick` in den Warenkorb, genau einmal. `[OFFEN: Enddatum]`

Die übrigen zehn Geschmäcker stehen auf Bestand 0. **Anschalten heißt Bestand setzen, nicht neu
anlegen.** ⛔ Grapefruit ist raus (zwei Beutel mit Aufdruck GRAPE FRUIT, am 23.09.2026 entfernt),
nicht wieder anlegen. Rote Pomeloschale ist angelegt und ausverkauft.

## Preise

| Posten | Preis |
|---|---|
| Aroma-Stick | 59,90 € |
| Aroma-Stick 2er-Set | 79,90 € |
| Aromakerne, ein Beutel | 8,90 € |
| 3er-Set | 24,90 € |
| 5er-Set | 36,90 € |
| Abo | 10 % monatlich auf Kerne und Sets, **Plan fehlt noch** |
| Versand DE | 5,99 €, ab 55 € frei |

⛔ **Kein Streichpreis**, es gibt keine Preishistorie. Details und Vergleich in
`produkt\01_ANGEBOT-UND-PREISE.md`.

## Theme: eigener Code in Shopify

Entscheidung Benjamin, 23.09.2026. Arbeitstheme **„Ordvik Arbeitstheme v1"**
`gid://shopify/OnlineStoreTheme/196295917901`, unveröffentlicht. Live ist noch Horizon
`196291330381`. ⛔ Nie im Live-Theme arbeiten, veröffentlichen ist Benjamins Knopf.

Alles Sichtbare kommt aus eigenen Dateien mit der Vorsilbe `ordvik`: 24 Sektionen, eine Kaufbox
mit drei Arten, eigene Warenkorb-Schublade, eigenes CSS und JS. Quelle unter `Ordvik\theme\`.
Aufbau, Vorlagen und Fallen in `technik\01_THEME.md`.

**Landingpages für A/B-Tests:** `?view=lp-problem`, `?view=lp-mechanismus`, `?view=lp-angebot`
am Aroma-Stick, alle `noindex`. Testplan in `technik\02_AB-TESTS.md`.

🔴 **Fallen, die schon Zeit gekostet haben:**
- Ein leeres Bildfeld heißt bei Shopify „Platzhalter", nicht „nichts".
- `product_list` im JSON-Template will Handles, keine GIDs.
- „Aktiv" heißt nicht „sichtbar": Produkte brauchen die Veröffentlichung im Onlineshop.
- Schema-`name` höchstens 25 Zeichen, `label` höchstens 70, `range` auf dem `step`, sonst verwirft
  Shopify still.
- Nach jedem Hochladen im Browser prüfen und Größe oder MD5 gegen die lokale Datei halten.

## Shopify

| | |
|---|---|
| Store | `cusmrj-mz.myshopify.com`, Plan Basic, EUR |
| Shopname | ⬜ heißt noch „Mein Shop" |
| Onlineshop-Publikation | `gid://shopify/Publication/342201008461` |
| Lagerort | `Hindenburgdamm 135`, `gid://shopify/Location/113364631885` |
| Aroma-Stick | `gid://shopify/Product/10911684624717`, Vorlage `stick` |
| Aroma-Stick 2er-Set | `gid://shopify/Product/10911738855757`, Vorlage `stick-set` |
| Aromakerne | `gid://shopify/Product/10911685640525`, Standardvorlage |
| 3er-Set | `gid://shopify/Product/10911729615181`, Vorlage `auswahl` |
| 5er-Set | `gid://shopify/Product/10911729910093`, Standardvorlage |
| Zimt-Geschenk | `gid://shopify/Product/10911698387277`, Typ `Zugabe`, `seo.hidden` |
| Kollektionen | `sticks` (Typ Aroma-Stick), `kerne` (Typ Aromakerne) |
| Werbekonto, Pixel | `1059216810416062`, `2475060593004232` |

Alle verkaufbaren Produkte sind aktiv und im Onlineshop veröffentlicht. Erreichbar ist der Shop
trotzdem nicht, solange Passwortschutz und fehlende Domain ihn abschirmen.

## Wo was liegt

| Ordner | Inhalt |
|---|---|
| `strategie\` | FÜM, HÜM, Wettbewerb, Kunde, Positionierung, Cashvertising, Website, Qualitätslücke |
| `kreativ\` | Creative-Strategie, Bildkonzepte, Video |
| `technik\` | Theme, A/B-Tests, Tracking, SEO |
| `recht\` | Struktur der Rechtstexte |
| `launch\` | QA-Bericht, Domain, Launch-Checkliste |
| `produkt\` | Geschmacksinventur, Angebot und Preise, Bilder |
| `theme\` | Quellcode des Arbeitsthemes |
