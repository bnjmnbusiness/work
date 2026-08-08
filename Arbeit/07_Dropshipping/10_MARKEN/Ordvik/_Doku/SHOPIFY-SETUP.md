# Shopify-Setup & Launch-Fahrplan

Stand: 12.07.2026 · Gilt für alle 3 Landingpages (NORDWOLKE, MARLO·ORDNA, LUNALOCKS)

> ⛔ **Überholt — historisches Dokument aus der Startphase (12.07.2026).** Es beschreibt den
> alten Aufbau mit extern gehosteten Landingpages und Cart-Permalinks. **Seit dem 07.08.2026
> ist Shopify das Frontend; es gibt kein externes Hosting mehr** (Netlify gekündigt, Konto
> gelöscht) **und keinen Klaviyo-Newsletter mehr** (ebenfalls gekündigt und gelöscht).
> Was heute gilt, steht in `..\CLAUDE.md`. Nicht nach diesem Fahrplan arbeiten.

## Wie alles zusammenhängt

```
Landingpage (HTML, extern gehostet)
      │  Klick auf „Jetzt bestellen" (Cart-Permalink)
      ▼
Shopify-Checkout  ──►  Bestellung geht in Shopify ein
      ▼
DSers (App) ──►  bestellt halbautomatisch beim AliExpress-Lieferanten
      ▼
Lieferant versendet direkt an den Kunden (10–15 Werktage)
      ▼
Tracking-Nummer läuft über DSers zurück nach Shopify → Kunde bekommt Mail
```

## Die 3 recherchierten Produkte (12.07.2026)

| Produkt | Lieferant (AliExpress) | EK gesamt | VK | Rohmarge |
|---|---|---|---|---|
| NORDWOLKE Blanket Hoodie | [1005007938112431](https://de.aliexpress.com/item/1005007938112431.html) – 4,9★, 500+ Verkäufe, 5 Farben, One Size | ~16,89 € | 44,95 € | ~28 € |
| ORDNA 15-Fächer-Tasche | [1005011812226310](https://de.aliexpress.com/item/1005011812226310.html) – Bagsac Store, 4,7★, 1.000+ verkauft | ~24,70 € (12,59 + 12,09 Versand) | 54,95 € | ~30 € |
| LUNALOCKS Heatless-Set | [1005010653434379](https://de.aliexpress.com/item/1005010653434379.html) – 4,9★, 289 Bewertungen · Variante **„Brown with cap"** nehmen (= mit Schlafhaube) | ~4–6 € | 34,95 € | ~29 € |

Details (Maße, Varianten, Lieferzeiten) stehen als Kommentar im `<head>` jeder Landingpage.

---

## Schritt 1: Shopify-Store anlegen (ca. 30 Min)

1. Auf [shopify.com/de](https://www.shopify.com/de) registrieren (Testphase, danach reicht der **Basic-Plan**).
2. **Einstellungen → Allgemein**: Firmenname, Adresse, Währung **EUR**, Standard-Land Deutschland.
3. **Einstellungen → Sprachen**: Deutsch als Store-Sprache (damit der Checkout deutsch ist).
4. **Einstellungen → Märkte**: Deutschland (ggf. Österreich dazu).

Du brauchst für Shopify Payments später ein **Gewerbe** (siehe Schritt 6) – anlegen und einrichten kannst du den Store aber sofort.

## Schritt 2: Produkte per DSers importieren (ca. 1 Std)

1. Im Shopify App Store die App **„DSers‑AliExpress Dropshipping"** installieren (Free-Plan reicht für 3 Produkte).
2. In DSers: **Setting → Account → Link AliExpress** → mit deinem AliExpress-Konto verbinden.
3. Die 3 Produkt-URLs aus der Tabelle oben in die DSers **Import List** einfügen.
4. Vor dem Push zu Shopify jedes Produkt bearbeiten:
   - **Titel & Beschreibung auf Deutsch** und im Marken-Wording der Landingpage (NORDWOLKE, ORDNA, LUNALOCKS).
   - Nur die Varianten behalten, die du verkaufst (LUNALOCKS: **„Brown with cap"**; Hoodie: die 5 Farben; Tasche: Schwarz).
   - Preise setzen: 44,95 € / 54,95 € / 34,95 €.
   - Die besten Lieferantenbilder übernehmen (werden dabei auf die Shopify-CDN kopiert).
5. **Push to Shopify** → Produkte erscheinen im Shopify-Admin.
6. **Einstellungen → Versand**: Ein Versandprofil „Kostenloser Versand" (0 €) für alle 3 Produkte.
7. In DSers unter **Setting → Shipping** eine Standard-Versandmethode wählen (AliExpress Standard Shipping – mit Tracking).

Wenn später eine Bestellung eingeht: In DSers auf **Order → Place Order** – DSers füllt die AliExpress-Bestellung mit der Kundenadresse aus, du bestätigst nur die Zahlung.

## Schritt 3: Buy-Buttons der Landingpages verbinden (ca. 15 Min)

Die Kauf-Buttons in den 3 HTML-Dateien enthalten Platzhalter-Links:

```
https://DEIN-SHOP.myshopify.com/cart/VARIANTEN-ID:1
```

So füllst du sie:

1. `DEIN-SHOP` = deine echte myshopify-Subdomain (steht im Admin oben links, z. B. `nordwolke-store.myshopify.com`). Sie steht in den HTML-Dateien an mehreren Stellen (Buttons, Sticky-Leiste **und** in der `SHOP`-Konstante im `<script>` am Seitenende) – am besten dateiweit Suchen & Ersetzen.
2. Varianten-ID finden: **Shopify Admin → Produkte → Produkt öffnen → Variante anklicken** – die lange Zahl am Ende der Browser-URL ist die Varianten-ID. (Alternative: `https://DEIN-SHOP.myshopify.com/products/PRODUKT-HANDLE.json` aufrufen und die `variants[].id` ablesen.)
3. Pro Seite:
   - **NORDWOLKE (Hoodie):** Es gibt eine Farbauswahl mit 5 Platzhaltern (`VARIANTEN-ID-COFFEE`, `-SCHWARZ`, `-NAVY`, `-GRAU`, `-WEINROT`) im Kauf-Block – jede durch die Shopify-Varianten-ID der jeweiligen Farbe ersetzen.
   - **ORDNA (Tasche):** `VARIANTEN-ID` an 2 Stellen ersetzen (Kauf-Button + Sticky-Leiste).
   - **LUNALOCKS (Set):** `VARIANTEN-ID` im Kauf-Button **und** in der `VARIANTE`-Konstante im Script ersetzen (Variante „Brown with cap").
4. **Rabattcodes für die 2er-Bundles anlegen** (Shopify Admin → Rabatte → Rabatt erstellen → „Betrag von Produkten"):
   - `KUSCHELDUO`: 10 € Rabatt, gilt nur für den Blanket Hoodie, Mindestanzahl an Artikeln: 2.
   - `LUNADUO`: 14 € Rabatt, gilt nur für das LUNALOCKS-Set, Mindestanzahl an Artikeln: 2.
   Die 2er-Buttons auf den Seiten hängen `?discount=CODE` an den Checkout-Link – der Code wird dann automatisch angewendet. Wichtig: Die angezeigten Bundle-Preise (79,90 € / 55,90 €) müssen mit dem Rabatt exakt zusammenpassen.
5. Test: Jede Option durchklicken (beim Hoodie auch Farben wechseln) → du musst im Shopify-Checkout mit richtiger Variante, Menge und Rabatt landen.

## Schritt 4: Landingpages live stellen (ca. 30 Min)

**Empfehlung: extern hosten** (die Seiten sind bewusst als eigenständige HTML-Dateien gebaut – maximale Ladegeschwindigkeit und Gestaltungsfreiheit für Ads):

1. ~~Kostenloses Hosting: Cloudflare Pages oder Netlify~~ *(⛔ überholt — externes Hosting gibt es seit dem 07.08.2026 nicht mehr, Shopify liefert die Seiten aus)*
2. Eigene Domain (z. B. `nordwolke.de`) beim Registrar deiner Wahl kaufen und mit dem Hosting verbinden. Pro Marke eine Domain oder eine gemeinsame Domain mit Unterseiten – für Ads wirkt eine eigene Domain pro Marke vertrauenswürdiger.
3. Jede Datei am besten als `index.html` in einen eigenen Ordner/Subdomain legen.
4. **Wichtig:** Die Footer-Links (Impressum, Datenschutz, AGB, Widerruf) auf die entsprechenden Shopify-Seiten verlinken (siehe Schritt 6) – Pflicht auch auf der Landingpage!

Alternative: Die Seiten in Shopify selbst als Theme-Template einbauen ist möglich, aber deutlich fummeliger – erst sinnvoll, wenn alles läuft.

## Schritt 5: Zahlungen aktivieren (ca. 30 Min + Wartezeit)

1. **Einstellungen → Zahlungen → Shopify Payments** aktivieren: Identitätsnachweis + Gewerbedaten + Bankkonto. Damit hast du Kreditkarte, Apple Pay, Google Pay, Klarna.
2. **PayPal** zusätzlich verbinden (PayPal-Business-Konto) – in Deutschland kaufen viele nur mit PayPal.
3. Checkout-Test: **Einstellungen → Zahlungen → Testmodus (Bogus Gateway)** oder ein 100 %-Rabattcode für eine echte Testbestellung.

## Schritt 6: Rechtliches für Deutschland (nicht überspringen!)

Ohne diese Punkte riskierst du Abmahnungen – das ist der Teil, den die meisten Anfänger unterschätzen:

1. **Gewerbe anmelden** (Gewerbeamt deiner Stadt, 20–60 €). Danach kommt automatisch der Fragebogen vom Finanzamt → Steuernummer. **Kleinunternehmerregelung (§ 19 UStG)** prüfen: weniger Bürokratie am Anfang, aber keine Vorsteuer-Erstattung.
2. **Rechtstexte erstellen**: Impressum, Datenschutzerklärung, AGB, Widerrufsbelehrung. Am sichersten über einen Generator mit Haftungsübernahme (z. B. IT-Recht Kanzlei ~10–15 €/Monat oder eRecht24). In Shopify unter **Einstellungen → Richtlinien** hinterlegen und als Seiten ins Footer-Menü. Landingpage-Footer darauf verlinken.
3. **Lieferzeit angeben**: „10–15 Werktage" steht bereits auf den Landingpages – muss auch auf der Shopify-Produktseite stehen. „Sofort lieferbar"-Aussagen vermeiden.
4. **Verpackungsgesetz / LUCID**: Registrierung bei der [Zentralen Stelle Verpackungsregister](https://www.verpackungsregister.org) + Lizenzierung der Verpackungsmengen (z. B. über Lizenzero). Gilt praktisch immer auch für Dropshipper, weil die Ware aus China ohne deutsche Lizenzierung kommt.
5. **GPSR (EU-Produktsicherheitsverordnung)**: Für Produkte aus Nicht-EU-Ländern brauchst du eine **verantwortliche Person in der EU** und deren Anschrift in der Produktinfo. Bei AliExpress-Listings auf den Abschnitt „Produktkonformität" achten; sonst einen EU-Responsible-Person-Service buchen.
6. **Platzhalter entfernen/ersetzen – Pflicht vor Livegang:**
   - Erfundene Bewertungen („4,8/5 aus 2.400+", „1.800+ Kundinnen", Kundenzitate mit Namen) sind **irreführende Werbung** → entweder rausnehmen oder durch echte, verifizierte Bewertungen ersetzen (nach den ersten Verkäufen z. B. mit Judge.me sammeln). Die Seiten markieren sie aktuell als Platzhalter (*-Fußnote) – das reicht für den Livegang NICHT.
   - „Bekannt aus: [Logos]" auf der ORDNA-Seite entfernen, solange es keine echte Presse gibt.
   - „30 Tage Rückgabe" nur versprechen, wenn du es wirklich anbietest (gesetzlich sind 14 Tage Widerruf Pflicht; 30 Tage sind Marketing-Kür und du trägst die Rücksendekosten-Regelung, die du in den AGB festlegst).
7. **Produktbilder**: Aktuell sind Lieferantenfotos von AliExpress eingebunden (im Dropshipping üblich, rechtlich aber Grauzone). Bestes Vorgehen: je 1 Muster bestellen (sowieso nötig, siehe Schritt 7) und **eigene Fotos/Videos** machen – die brauchst du für Ads ohnehin. Mindestens: nach dem DSers-Import die Bild-URLs in den Landingpages durch die Shopify-CDN-URLs ersetzen (Produkt → Bild → URL kopieren), damit du nicht von alicdn.com abhängst.

## Schritt 7: Muster bestellen & Testlauf (1–2 Wochen parallel)

1. Von jedem Produkt **1 Stück selbst bestellen**: Qualität prüfen, echte Lieferzeit messen, Verpackung sehen.
2. Damit: eigene Fotos + kurze Videos drehen (Content für TikTok/Meta).
3. Kompletten Bestellfluss einmal durchspielen: Landingpage → Checkout → Bestellung in DSers → Tracking-Mail.

## Schritt 8: Marketing starten

- **Reihenfolge-Empfehlung**: Mit **LUNALOCKS** starten – beste Marge (~29 € bei nur ~5 € EK), niedrigster Testpreis, und Vorher/Nachher-Locken sind perfekter TikTok-Content. Hoodie ist saisonal (ab September pushen), die Tasche läuft ganzjährig.
- **TikTok**: 3–5 organische Videos pro Woche (UGC-Stil, Vorher/Nachher, „POV"-Format), die besten als Spark Ads boosten.
- **Meta Ads**: 1 Kampagne, 3 Ad-Sets à 10–20 €/Tag, breites Targeting, Creative entscheidet.
- **E-Mail**: ~~Shopify Email oder Klaviyo~~ *(⛔ Klaviyo ist seit dem 07.08.2026 gekündigt und gelöscht; der Shopify-Warenkorbabbrecher-Flow läuft bereits — `[OFFEN: ob Shopify E-Mail als Newsletter-Ersatz eingerichtet wird — nicht entschieden]`)*
- Preistest: 34,95 € vs. 39,95 € beim Curler-Set – bei der Marge lohnt jeder Euro.

## Checkliste vor Livegang

- [ ] 3 Produkte via DSers importiert, Preise & Varianten korrekt (LUNALOCKS: „Brown with cap")
- [ ] Versand „kostenlos" im Versandprofil, Lieferzeit 10–15 Werktage überall angegeben
- [ ] Varianten-IDs in allen 3 HTML-Dateien eingesetzt und Checkout-Link getestet (Hoodie: alle 5 Farben)
- [ ] Rabattcodes `KUSCHELDUO` (10 € ab 2) und `LUNADUO` (14 € ab 2) angelegt und mit den 2er-Buttons getestet
- [ ] Seiten am Handy geprüft: Sticky-Kaufleiste unten sichtbar, Farbauswahl bedienbar
- [ ] Landingpages gehostet, Domain + SSL aktiv
- [ ] Shopify Payments + PayPal aktiv, Testbestellung erfolgreich
- [ ] Impressum / Datenschutz / AGB / Widerruf in Shopify UND im Landingpage-Footer verlinkt
- [ ] Gewerbe angemeldet, LUCID-Registrierung erledigt, GPSR-Verantwortlicher geklärt
- [ ] Erfundene Bewertungen & „Bekannt aus" entfernt oder durch echte ersetzt
- [ ] Muster bestellt, eigene Fotos/Videos gemacht
- [ ] Bild-URLs von alicdn auf Shopify-CDN (oder eigene Fotos) umgestellt
