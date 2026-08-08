# FAKTEN — Sipra

*Stand: 2026-07-22 · Einzige Wahrheit für IDs, Preise und Handles · Bei Widerspruch gewinnt diese Datei*

> **Formatregeln:** Preise als `dd,dd €` · IDs nackt ohne Trennzeichen · Unbekanntes als
> `[OFFEN: was genau fehlt]` — nie leer lassen, nie schätzen. Diese Datei bleibt unter 200 Zeilen.

---

## 1. Store

| Feld | Wert |
|---|---|
| Shopify-Handle | **`sipra-5870`** |
| Admin-URL | `admin.shopify.com/store/sipra-5870` |
| Anzeigename im Shop | Sipra |
| Frühere Handles | keine |
| Passwortschutz | `[OFFEN: bei Neuanlage immer AN]` |
| Verbundene Vertriebskanäle | `[OFFEN]` |
| Währung / Zeitzone / Einheiten | EUR · Berlin · metrisch, kg |
| Sprachen | **Deutsch = Domain-Standard beider Domains** (seit 23.07.) · Englisch weiter veröffentlicht |
| Zweite Domain | `syashr-qp.myshopify.com` — Artefakt der Store-Anlage, ohne Markt. **Ebenfalls auf Deutsch gestellt** |

> ✅ **Deutsch ist seit 2026-07-23 Domain-Standardsprache.** Verifiziert an der Storefront:
> `<html lang="de">`, Theme-Strings deutsch („Auswählen" statt „Choose"), URL bleibt
> `sipra-5870.myshopify.com` **ohne** `/de`-Suffix. Englisch liegt jetzt auf `/en`.
>
> **Der Weg, der funktioniert** (die früheren drei Fehlversuche waren am falschen Punkt):
> Einstellungen → Sprachen → Zeile **Deutsch** → **⋯** → **„Als Domain-Standard festlegen"**
> → Domain `sipra-5870.myshopify.com` wählen → Radio auf **Deutsch** → **Fertig**.
> ⚠️ Nicht über die Zeile „Englisch/Standard" gehen — dort gibt es die Option nicht.
> ⚠️ **Per API unmöglich.** `shopLocaleUpdate` antwortet wörtlich: *„Das primäre Gebietsschema
> deines Shops kann nicht über diesen Endpunkt geändert werden."* `ShopLocaleInput` hat nur
> `published` und `marketWebPresenceIds`, kein `primary`. Also **nur über die Oberfläche.**
> Der Markt „Germany" (`gid://shopify/Market/111380889984`) hat **keine Web-Präsenz** — der
> Weg über `marketWebPresenceUpdate` existiert hier gar nicht.
> ⚠️ **Die Tabelle zeigt danach weiter „Englisch · Standard"** — das ist veraltete Oberfläche,
> nicht ein fehlgeschlagener Speichervorgang. **Immer an der Storefront prüfen**
> (`document.documentElement.lang`), nicht im Admin.
>
> Über die **API nicht machbar**: `ShopLocaleInput` hat kein `primary`-Feld, und
> `shopLocaleUpdate` auf `en` antwortet ausdrücklich „Das primäre Gebietsschema deines Shops
> kann nicht über diesen Endpunkt geändert werden."
>
> `[OFFEN: primäres Gebietsschema des Shops ist weiterhin `en` — betrifft nur Admin-Ansicht
> und die Zweitdomain `syashr-qp`, nicht die Kundensicht]`

> Plan, Monatspreis und Kündigungsfrist → `..\..\00_FIRMA\03_KONTENREGISTER.md`

## 2. Produkte

Ein Produkt mit **zwei echten Shopify-Varianten** (Set-Größe). Begründung für echte Varianten
statt Warenkorb-Eigenschaft: Der Kunde kauft direkt auf der Shopify-Produktseite, es gibt keine
eigene Website, die eine Eigenschaft mitgeben könnte. Zusätzlich mappt DSers echte Varianten
sauber auf die beiden AliExpress-Varianten.

| Produkt | Variante | Produkt-ID | Varianten-ID | VK | Lieferanten-Item |
|---|---|---|---|---|---|
| Trinkhalme Glasoptik | 5er-Set | 15851199299968 | **58514654462336** | 19,95 € | 1005008557711376 (Var. 5PCS) |
| Trinkhalme Glasoptik | 20er-Set | 15851199299968 | **58514654495104** | 39,95 € | 1005008557711376 (Var. 20PCS) |
| Glasbecher Bambusdeckel | 2er-Set 350 ml | 15851457544576 | **58515226788224** | 34,95 € | 1005007472893913 (Var. 350ML, Menge 2) |
| Glasbecher Bambusdeckel | 2er-Set 550 ml | 15851457544576 | **58515226820992** | 34,95 € | 1005007472893913 (Var. 550ML, Menge 2) |

**Handles:** `sipra-trinkhalme-glasoptik` · `sipra-glasbecher-bambusdeckel`

| Produktseite | Adresse |
|---|---|
| Trinkhalme | `https://sipra-5870.myshopify.com/products/sipra-trinkhalme-glasoptik` |
| Glasbecher | `https://sipra-5870.myshopify.com/products/sipra-glasbecher-bambusdeckel` |

> ⚠️ Beide Adressen antworten derzeit mit `/password` — der Shop steht auf „Opening soon".
> Shopify liefert deshalb auch `onlineStoreUrl: null`. Das löst sich, sobald Geschäftsadresse
> und Passwortschutz erledigt sind.

**Cart-Links (für die eigene Website):**
```
5er-Set Halme      https://sipra-5870.myshopify.com/cart/58514654462336:1
20er-Set Halme     https://sipra-5870.myshopify.com/cart/58514654495104:1
Becher 2er 350 ml  https://sipra-5870.myshopify.com/cart/58515226788224:1
Becher 2er 550 ml  https://sipra-5870.myshopify.com/cart/58515226820992:1
```

> ⚠️ **Beim Anlegen per API entdeckt:** `create-product` erzeugt das Produkt mit
> `status: ACTIVE`, veröffentlicht es aber in **null Vertriebskanälen**
> (`resourcePublicationsCount: 0`). Das Produkt ist dann unsichtbar und unverkäuflich,
> obwohl der Admin „Aktiv" anzeigt. **Nach jeder API-Produktanlage `publishablePublish`
> aufrufen** — und **`inventoryItemUpdate` mit `tracked:false`**, sonst legt Shopify das
> Produkt mit Bestand 0 und Verkaufssperre an (am 24.07. bei vier Produkten passiert).
> Kanäle: Onlineshop `343151935872`, Shop `343151968640`,
> Point of Sale `343152001408`. Bei beiden Produkten jetzt auf 3 geprüft.

⚠️ **Inventar wird bei Sipra NICHT verfolgt** (seit 24.07.: alle 9 Inventory-Items auf
`tracked:false`). Grund: Bei Dropshipping gibt es keinen eigenen Bestand. Vier Produkte
standen vorher auf Bestand 0 mit Verkaufssperre und waren dadurch nicht kaufbar.

Am Server geprüft (`/admin/products/15851199299968.json`), Stand 2026-07-22:
status `active` · published_scope `global` · Anbieter Sipra · Option „Set-Größe" ·
je Variante: `taxable:false` · `inventory_management:shopify` · `inventory_policy:deny` ·
`inventory_quantity:20` · Gewicht 0,08 kg · `compare_at_price:null`
**4 Bilder auf Shopify-CDN**, Hero ist die im Browser zugeschnittene Fassung (460×800).

> Einkaufspreis und Kalkulation → `20_produkte.md`
>
> ⚠️ **Alle EK-Zahlen unten sind reine WARENPREISE.** AliExpress schlägt **1,99 € Versand je
> Bestellung** obendrauf (24.07. an zwei Artikeln geprüft). Für Deckungsbeiträge immer
> mitrechnen — der Versand fällt je Bestellung an, nicht je Artikel.

## 2b. Alle Produkte (Stand 23.07. Abend)

Seit dem Kurswechsel gibt es eine eigene Website (`website/`), Shopify ist nur noch Kasse.
Cart-Link-Format: `sipra-5870.myshopify.com/cart/<VARIANTEN-ID>:<MENGE>`.

| Produkt | Produkt-ID | Varianten-ID | VK | EK-Normal |
|---|---|---|---|---|
| Trinkhalme 5er | 15851199299968 | **58514654462336** | **14,95 €** | **4,79 € Ware** + ~2,00 € Versand *(Versand entfällt ab 10 € Bestellwert, also ab 3 Sets)* |
| ~~Trinkhalme 20er~~ | — | — | — | **Variante am 25.07. GELÖSCHT** — sie unterbot die eigene Staffel: 20 Halme kosteten als 20er-Set 29,95 €, über 4× 5er-Set aber 50,84 €. Kunde hätte immer das Set genommen, uns 14,51 € Marge gekostet |
| Riffelglas 2er · Geriffelt | 15852156518784 | **58516720189824** | **24,95 €** | 9,56 € + Versand *(Alternative Tom Tom: 7,97 $ ≈ 7,00 € + 3 € = 10,00 € all-in)* |
| Riffelglas 2er · Gewellt | 15852156518784 | **58519280058752** | **24,95 €** | 9,56 € |
| Eiswürfelform 2er | 15852812829056 | **58519376920960** | **14,95 €** | 3,85 € **+ 1,99 € Versand = 5,84 €** *(Item **1005008709003499**, House Full Of Romance, 4,6 ★ · 4.000+)* |
| Matcha-Set 4-teilig | 15853150241152 | **58520543560064** | **21,95 €** | **7,69 € + 1,99 € Versand = 9,68 €** *(Item **1005008551440173**, Huo Sini Store, 4,8 ★ · 500+ — Doku sagte 7,29 €, Seite zeigt 7,69 €)* |
| Milchaufschäumer handbetrieben | 15853226656128 | **58520808948096** | 21,95 € | 5,58 € *(Item 1005006945603347, „Nur 7 übrig" — Ersatzquelle 1005006751069578)* |
| ~~Glasbecher Bambusdeckel~~ | 15851457544576 | — | — | **auf DRAFT** (Glashalm dabei) |

⚠️ **Fundstellen der Varianten-IDs** (bei Änderung nachziehen): jede in ihrer Produktseite
unter `website/` als `/cart/<ID>:`. Halme in `trinkhalme.html`, Glas in `riffelglas.html`.
Eiswürfelform und Matcha-Set haben **noch keine eigene Produktseite** (nur Shopify).

## 4. Rabatte

| Code / Automatik | Wirkung | Bedingung | kombinierbar |
|---|---|---|---|
| `WILLKOMMEN5` | 5 % | Newsletter, 1×/Kunde | **nein** |
| **15 Automatikrabatte** (5 Produkte × 3 Stufen) | 10 / 15 / 20 % | **ab 2 / 3 / 5 Stück DESSELBEN Artikels** | untereinander **ja** (`productDiscounts:true`), mit Codes **nein** |

> ⚠️ **Umgestellt am 25.07.** Vorher galten drei warenkorbweite Rabatte (`AllDiscountItems`),
> bei denen 1× Halm + 1× Matcha schon 10 % ergaben. Auf Wunsch des Inhabers gibt es Rabatt
> **nur noch auf mehrere Stück desselben Produkts**. Im echten Checkout verifiziert:
> gemischter Warenkorb = kein Rabatt · Stufen desselben Produkts stapeln nicht (beste gewinnt) ·
> verschiedene Produkte mit je eigener Stufe bekommen beide ihren Rabatt.
>
> ⚠️ **Shopify rundet JE STÜCK ab, nicht auf die Gesamtsumme.**
> `jeStueck = floor(Einzelpreis × Satz)`, dann `× Menge`. Die frühere Formel über die
> Gesamtsumme zeigte bei 2 Stück einen Cent zu wenig an — die Seite versprach weniger als die
> Kasse nahm. Steht so in `cart.js` (seit 31.07. die einzige Rechenstelle — kauf.js ist weg),
> **nicht zurückbauen**.

> **Alle vier stehen auf `combinesWith: false`.** Es greift pro Bestellung nur EIN Rabatt.
> Shopify wählt bei den Mengenstufen die für den Kunden günstigste — bei 5 Artikeln also 20 %.
> **Kein Streichpreis** (Omnibus-Regel, `50_recht.md`).
>
> ⚠️ **Website und Shopify müssen dieselben Prozente rechnen.** Die Stufen 10/15/20 stehen in
> der `rabatt()`-Funktion in `trinkhalme.html` UND `riffelglas.html`. Wer die Shopify-Rabatte
> ändert, muss beide JS-Stellen nachziehen, sonst zeigt die Seite eine andere Ersparnis als der
> Warenkorb.
>
> ⚠️ **Noch nicht per Testbestellung verifiziert**, dass Shopify bei mehreren nicht-kombinierbaren
> Automatik-Rabatten wirklich den höchsten wählt. Dokumentiertes Verhalten, aber vor Live einmal
> mit 2/3/5 Artikeln im Warenkorb gegenprüfen.

## 5. Tracking

| Feld | Wert |
|---|---|
| Meta-Pixel-ID | **2118518402433213** — Datensatz „Sipra", Portfolio „Zänker Brands" (1391439959572545), angelegt 24.07.2026, mit dem Werbekonto 27563215929971449 verknüpft. Eingetragen in `website/consent.js` (`var META`) |
| TikTok-Pixel-ID | `[OFFEN: noch nicht angelegt — für diese Marke der wichtigere]` · Platzhalter in `consent.js` heißt `TIKTOK_PLATZHALTER` und lädt nichts |
| CAPI aktiv | `[OFFEN]` |
| Consent-Lösung | **Shopify-Cookie-Banner: aktiv**, „Automatisiert · Sichtbar in Deutschland" |
| Datenhosting | Europäische Union |
| Shopify↔Meta-Vertriebskanal | `[OFFEN: nicht verbunden]` |
| Shopify↔TikTok-Vertriebskanal | `[OFFEN: nicht verbunden]` |

## 5a. Eigene Website (`website/`) — das echte Schaufenster

> **⭐ UMBAU 31.07.2026: Die Website ist jetzt ein 1:1-Klon des Ordvik-Musters**
> (Inhaber-Auftrag). Die Zeilen unten sind der NEUE Stand; die violette
> Editorial-Fassung vom 25.07. existiert nicht mehr.

| Feld | Wert |
|---|---|
| Domain | **sipra.shop** — GEKAUFT und live (26.07. verifiziert, HTTP 200). canonical/og:url/Sitemap **endungslos** (`/trinkhalme`), Ordvik-Lektion vom 30.07. |
| Hosting | Netlify — es geht **nur** der Ordner `website/` hoch (R6). `_redirects`: `sipra.netlify.app` → 301! → `sipra.shop`; `/hilfe` → `/versand`, `/ueber-uns` → `/#story` |
| Deploy-Ordner | `deploy.ps1 -Marke Sipra` → `%TEMP%\deploy-Sipra` · zuletzt **64 Dateien, 2,6 MB** |
| Seiten (13) | index · 5 PDPs · impressum · datenschutz · agb · widerruf · versand · kontakt · 404. **hilfe.html + ueber-uns.html gelöscht** (Redirects fangen sie ab) |
| Optik | **Ordvik-Layout, Sipra-Farben** (31.07., Inhaberwunsch): Newsreader + Figtree (woff2, selbst gehostet). Palette: Papier `#F7F6FB` · Tinte `#221548` · Dunkel `#221244`/`#2C1A56` · **Akzent-Lila `#5B2EE6`**, tief `#4520B8`. ⚠️ Die CSS-Variablen heißen weiter `--camel`/`--char` wie bei Ordvik (bewusst, für Diffbarkeit) — Kommentar in brand.css Zeile 15. Eigene Bildmarke: Glas mit Halm |
| Skripte | `cart.js` (Warenkorb + hauptbildSetzen) · `consent.js` (Cookiebar + Pixel) · `newsletter.js` (**selbstabgeschaltet** bis Klaviyo-Konto existiert) — kauf.js/site.js sind WEG |
| Warenkorb | Ordvik-Schublade (`sipra_cart_v1`): Mengen, Zeilensummen, Entfernen, leerer Zustand mit Produktliste, Rabattanzeige. Kasse über **Kette** `/cart/clear → /cart/add?id&quantity&return_to… → /checkout` |
| Rabatt | Automatikrabatt, **kein Code**. `STUFEN` nur noch in `cart.js` + die qtiers-Karten der PDPs. **Je Stück abgerundet** (Shopify-Messung 25.07.). Gruppierung je **Produkt** über den `prod`-Schlüssel — Geriffelt+Gewellt zählen zusammen |
| Bilder | alle lokal in `img/` (jpg + webp je Motiv), kein Shopify-CDN-Hotlink mehr. Hero = KI-Eiskaffee-Bild (Kennzeichnung: Impressum → Bildnachweise) |
| Cache | `_headers` nach Ordvik-Muster: CSS/JS `max-age=0, must-revalidate`, img/fonts 1 Jahr immutable. **Die ?v=-Stempel sind abgeschafft** |
| Titelbild Halme | **Maßzeichnung** (`img/halme-masse.jpg`) — Inhaber-Entscheidung 26.07., gilt weiter |

## 5b. Shopify-Theme — nur noch Kasse, wird nicht mehr gebaut

| Feld | Wert |
|---|---|
| Theme LIVE | **Horizon 4.1.3** `196380000640` — Rolle MAIN, noch englischer Demo-Inhalt |
| Theme in Arbeit | **„Sipra 2026"** `196390715776` — Rolle UNPUBLISHED |

> ⚠️ **Seit dem Kurswechsel irrelevant für Kunden.** Die Storefront wird nirgends verlinkt,
> Shopify ist nur noch Checkout. **Vor dem ersten Werbe-Euro** muss das Theme aber auf
> `noindex` — sonst indexiert Google zwei Sipras und die eigene Domain verliert.
> `[USER]` in `layout/theme.liquid`:
> `{%- unless request.path contains '/checkouts' -%}<meta name="robots" content="noindex,nofollow">{%- endunless -%}`

> **Theme-Entscheidung (Design-Fleet, 3/3 Skeptiker):** Bei **Horizon bleiben**, nicht
> wechseln. Wechselkosten 0 €, aber Neuaufbau aller Sektionen ohne sichtbaren Kundennutzen.
>
> **Warum eine Kopie:** `themeFilesUpsert` schreibt **nur auf unveröffentlichte Themes** —
> das MAIN-Theme ist schreibgeschützt. **Veröffentlichen ist ebenfalls API-gesperrt und
> bleibt Nutzer-Aufgabe** (Onlineshop → Themes → „Sipra 2026" → Veröffentlichen).

**Geschrieben und im Theme-Editor gerendert gesehen (23.07.):**

| Datei | Stand |
|---|---|
| `config/settings_data.json` | Palette Papier `#F6F3EE` / Tinte `#1F2426` / Akzent `#4F7A73` / Rahmen `#DDD6C9`; **Primärbutton Ink `#1F2426` mit Papier-Text** (WCAG-Fix: `#6E9B94`+Weiß = 3,12:1 durchgefallen); Schrift **nur Archivo** (n4/n5/n6); Fließtext 16 px; H1 48; Eckenradius 8 |
| `sections/header-group.json` | Ankündigung **„Kostenloser Versand · Lieferung 10–15 Werktage · 14 Tage Widerrufsrecht"** auf Ink-Band; Sprach-/Länderumschalter aus; Header sticky „scroll-up" |
| `templates/index.json` | **6 Sektionen:** Hero (Claim „…splittert nicht wie Glas.") → Produktraster „Zwei Dinge, gut gemacht." → **Vergleich Glas/Edelstahl/Sipra** (custom-liquid) → **Warum es Sipra gibt** (custom-liquid, dunkles Band) → **Versprechen-Reihe 4 Punkte** (custom-liquid) → **FAQ** (custom-liquid) |

**Verifiziert gerendert:** Archivo · Ink-Button · Papier-Palette · korrigierter Claim ·
deutsches Menü · Ankündigungsband · Produktraster-Überschrift.
**Serverseitig valide akzeptiert, visuelle Endkontrolle nach Passwort-Aus offen:** die vier
`custom-liquid`-Sektionen (einfaches HTML, `themeFilesUpsert` ohne Fehler).

> ⚠️ **Horizon-Technik-Notizen für die nächste Sitzung:**
> - Fast alle Farben referenzieren `{{ settings.color_palette.X }}` → vier Werte ändern färbt
>   den halben Shop. Akzent (Button/Band) als fester Hex, weil die Palette keinen Akzent-Slot hat.
> - `themeFilesUpsert` mit **`body.type = BASE64`** umgeht das JSON-Escaping-Chaos bei großen
>   Templates. Datei lokal schreiben → PowerShell `[Convert]::ToBase64String` → pushen.
> - Verfügbare Section-Types: `hero`, `product-list`, `section`, `media-with-content`,
>   `custom-liquid`, `product-information`, `product-recommendations`, `divider`, u.a.
> - **Der Theme-Editor-Preview-iframe scrollt NICHT per Koordinaten-Scroll**, und die linke
>   Sektionsliste lädt in der Automation oft als Skeleton. Storefront-Preview (`?preview_theme_id`)
>   zeigt bei Passwortschutz nur `/password`. → Volle visuelle Kontrolle erst nach Passwort-Aus.

⬜ Offen am Theme: **Hero-Bild** (noch Horizon-Cartoon-Berge → echtes Produkt-/Lifestyle-Foto) ·
Produktseiten-Feintuning (Trust-Zeile, Zahllogos, Sticky-ATC) · Footer entenglischen +
4-Spalten · Passwortseite noch englisch
| Hauptmenü | **Startseite · Trinkhalme · Kontakt** (war Home · Catalog · Contact) |
| Ankündigungsbalken | `[OFFEN: steht noch auf „Welcome to our store"]` |
| Startseiten-Überschrift | `[OFFEN: steht noch auf „Browse our latest products", Knopf „Shop all"]` |
| Hero-Bild | `[OFFEN: Horizon-Cartoon-Illustration, passt nicht zur Marke]` |
| Checkout-Farbe | `[OFFEN: noch Shopify-Blau, soll #6E9B94 werden]` |

> Der englische Demo-Inhalt steht über **jedem Rechtstext**, den ein Kunde aus dem Checkout
> öffnet. Fundstellen (Onlineshop → Themes → Code bearbeiten):
> `sections/header-group.json` → Ankündigungstext · `templates/index.json` → Hero-Text und
> Button-Label. Erfahrung aus dem Ordvik-Projekt: Der Code-Editor ist verlässlicher als der
> visuelle Theme-Editor (Strg+P öffnet Dateien, Strg+S speichert).

## 6. Web

| Feld | Wert |
|---|---|
| Domain | `[OFFEN: sipra.de ist vergeben — Nomio24 B.V., NL, seit 2020]` |
| Netlify-Site | entfällt (kein `website/`) |
| Deploy-Ordner | **entfällt** — reiner Shopify-Shop |
| Support-Mailadresse | bnjmn.business0@gmail.com |

## 7. Versand & Steuer

| Feld | Wert |
|---|---|
| Versandzonen | **nur Deutschland** — EU- und International-Zone gelöscht |
| Versandtarif | **„Kostenloser Versand", 0,00 €, 10–15 Werktage** (einziger Tarif) |
| Steuerregionen | nichts konfiguriert (Erhebung überall „—") — richtig für §19 |
| Steuerflag in Shopify | „Steuer erheben: **Nein**" (§19 UStG) |
| Inventar-Verfolgung | **AN**, „Verkaufen wenn nicht vorrätig: Aus", Menge 20 je Variante |

> Die Inventar-Regel folgt `NEUE-MARKE.md` Schritt 4 (Korrektur vom 20.07.2026). Die 20 ist
> eine Notbremse gegen Überverkauf, **kein echter Lieferantenbestand**.

## 8. Rechtstexte

Master-Stand 2026-07-19 · ausgefertigt für Sipra am 2026-07-22 in `51_shopify-texte.md` ·
**in Shopify-Richtlinien eingefügt und veröffentlicht am 2026-07-22** ·
vom Inhaber freigegeben am `[OFFEN]`

| Richtlinie | Stand |
|---|---|
| Impressum | ✅ gesetzt |
| Kontaktinformationen | ✅ gesetzt |
| Widerrufsrecht | ✅ gesetzt — **serverseitig geprüft**: „vierzehn" ausgeschrieben, Anschrift, Muster-Widerrufsformular, Wertverlust-Klausel, kein 30-Tage-Rest |
| AGB | ✅ gesetzt — **serverseitig geprüft**: § 19-Klausel, „keine Umsatzsteuer erhoben", 10–15 Werktage, richtiger Vertragspartner |
| Versandbedingungen | ✅ gesetzt |
| Datenschutzerklärung | „Automatisiert" (Shopify) — ⚠️ reicht **nicht mehr**, sobald ein Pixel eingebaut wird |

Rückgabe-/Stornierungsregeln (strukturiert): Rückgabe innerhalb von 14 Tagen · Stornierung bis
zur Ausführung. Passt zur Widerrufsbelehrung.

> Geprüft wurde nicht über die Oberfläche, sondern durch erneutes Laden der Richtlinie vom
> Server und Auslesen des Editor-Inhalts. Die Shopify-Oberfläche zeigt teils veralteten Stand.

## 9. Offene Produktnachweise ⚠️

Diese vier Angaben fehlen und **blockieren Werbeaussagen**, nicht den Shopaufbau:

| Was | Status | Blockiert |
|---|---|---|
| Material (Tritan / PCTG / PP / AS-SAN) | `[OFFEN: Lieferant angefragt 2026-07-22]` | „BPA-frei", Materialangabe |
| Lebensmittelkontakt-Nachweis (EU 10/2011 oder LFGB) | `[OFFEN: Lieferant angefragt]` | „lebensmittelecht" |
| Innen-/Außendurchmesser in mm | `[OFFEN: Rezension nennt ~7,8 außen / ~5 innen — nicht bestätigt]` | „für Smoothies/Bubble Tea" |
| Spülmaschineneignung | `[OFFEN: Lieferant angefragt]` | „spülmaschinenfest" |
