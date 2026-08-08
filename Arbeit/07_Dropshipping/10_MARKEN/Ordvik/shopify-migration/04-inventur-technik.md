# Inventur 04 — Technik: was Shopify ersetzt, was ersatzlos wegfällt

*Stand 07.08.2026 · Grundlage: `web/public/cart.js` (563 Z.), `web/public/consent.js` (64 Z.),
`web/public/mess.js` (159 Z.), `web/public/newsletter.js` (411 Z.), `web/src/**`, sowie der
LIVE-Stand des Shopify-Stores, per Admin-API abgefragt (nicht aus der Doku übernommen).*

⚠️ Diese Datei ist die letzte Gelegenheit, Technik zu erfassen, bevor `web/` und `website/`
gelöscht werden. Alles, was hier nicht steht, ist danach weg.

---

## 0 · Die vier Sätze, auf die es ankommt

1. 🔴 **Die Farben existieren in Shopify nicht.** Alle fünf aktiven Produkte haben in Shopify
   **genau eine Variante** mit der Option `Title = Default Title`. Die 18 Farbwerte, die die
   Website anbietet, sind reine Warenkorb-Eigenschaften. Beim Abschalten der Website sind sie
   ersatzlos weg, wenn sie nicht vorher zu echten Varianten werden. Das ist der teuerste Punkt
   der Migration.
2. 🔴 **Der Mengenrabatt bricht am Tag der Umstellung.** `BUNDLE20` ist in Shopify ein
   **Code**-Rabatt. Heute hängt `cart.js` den Code automatisch an die Kasse. In Shopifys eigenem
   Warenkorb sieht der Kunde ihn nicht und muss ihn eintippen — die „ab 2 Stück automatisch
   20 %"-Zusage jeder Produktseite wäre gebrochen. Er muss zu einem **automatischen** Rabatt
   werden.
3. 🔴 **Die Streichpreis-Automatik fällt ersatzlos weg.** Die Website blendet Streichpreise nach
   dem 31.08.2026 von selbst aus (`SALE_BIS`). Shopifys `compareAtPrice` tut das **nicht** — er
   steht dort bereits bei allen fünf Produkten und bleibt bis jemand ihn löscht. Ab 01.09.2026
   wäre das ein Fake-Rabatt nach § 11 PAngV.
4. ✅ **Der größte Gewinn: die Messlücke schließt sich.** Bisher sah Shopify den Besucher erst
   ab dem Warenkorbklick. Danach misst Shopify den ganzen Weg — und `utm_source` landet ohne
   eigenen Mechanismus in der Bestellung.

---

## 1 · Der IST-Stand in Shopify (abgefragt am 07.08.2026)

| Prüfpunkt | Befund |
|---|---|
| Store | `jn0udw-04.myshopify.com`, Anzeigename **Ordvik** |
| Theme | **Horizon**, Rolle `MAIN` — Shopifys aktuelles Block-Theme |
| Onlineshop-Kanal | vorhanden · **Passwortschutz: AUS** (`passwordProtection.enabled = false`) |
| Weitere Kanäle | Shop · Point of Sale · **Facebook & Instagram** |
| Aktive Produkte | 5 · Entwürfe: 3 alte Platzhalter |
| **Varianten je Produkt** | **1** — Option `Title`, Wert `Default Title`. **Keine Farboption.** |
| `taxable` | bei allen 5 aktiven Varianten **false** ✅ · bei den 3 Entwürfen **true** ⚠️ |
| `tracksInventory` | überall **false** ✅ (so gewollt) |
| `compareAtPrice` | bei allen 5 gesetzt (54,95 / 34,95 / 29,95 / 29,95 / 24,95) |
| Medien | **31 Bilder gesamt**, alle ohne Alt-Text, alle Lieferanten-Originale · **kein Video** |
| Metafeld-Definitionen (Produkt) | **0** — es gibt bisher keinen Ort für GPSR-Daten |
| URL-Weiterleitungen | **15** angelegt, davon 5 aktuell wirkungslos (s. § 6) |
| Rabattcodes | `WILLKOMMEN5` 5 % ACTIVE · `BUNDLE20` 20 % ab 2 Stk. ACTIVE · `DANKE15` 15 % ACTIVE · `REISESET-ARCHIV-2607` **EXPIRED** ✅ |

⚠️ **Nebenbefund:** Der Shopify-Produkttitel des Reise-Spenders lautet
„Ordvik Reise-Spender – 4-in-1, **auslaufsicher**, nachfüllbar". Das ist genau die Zusage, die
nicht behauptet werden darf. Sie steht auch im Handle. Auf der Website steht sie nirgends —
sie würde also **erst durch die Migration sichtbar**. Muss vor dem Umschalten raus.

---

## 2 · Bauteil für Bauteil

**Legende:** ✅ Shopify übernimmt von selbst · 🔧 Theme-Anpassung (Horizon-Block/Liquid) ·
🧩 App nötig · ⛔ fällt ersatzlos weg

### 2.1 Warenkorb-Kette `/cart/clear` → `/cart/add` → `/checkout`

**Quelle:** `cart.js` Z. 236–341, Funktion `kasseUrl()`.
Baut von hinten nach vorn eine Kette aus `/cart/add?…&return_to=…`, beginnt mit `/cart/clear`,
weil `/cart/add` **dazulegt statt zu ersetzen** und der Shopify-Warenkorb in einem Cookie
überlebt (sonst lagen Artikel doppelt in der Kasse).

**➡️ ✅ Shopify übernimmt vollständig.** Die ganze Kette existiert nur, weil der Warenkorb auf
einer fremden Domain lag. In Shopify ist der Warenkorb der Warenkorb. Es gibt nichts zu bauen
und nichts zu retten. Auch `/cart/clear` entfällt — das Doppel-Problem kann gar nicht mehr
entstehen.

**⛔ Was dabei mit wegfällt und niemandem fehlt:** der localStorage-Warenkorb (`ordvik_cart_v1`),
die `pageshow`/bfcache-Reparatur (Z. 346), der Ladezustand „Kasse wird geöffnet …" (Z. 319–322),
der Hinweis „du verlässt jetzt ordvik-store.myshopify.com" (Z. 507–512).

### 2.2 Farbübertragung über `properties[Farbe]` 🔴

**Quelle:** `cart.js` Z. 298 (`&properties%5BFarbe%5D=`), `Farbwahl.astro`, `Kaufweg.astro`,
`produkte.ts` (Feld `farben` + `eigenschaft`), Farbbild-Tabelle `cart.js` Z. 101–129.

**➡️ 🔧 Theme-Anpassung ODER Datenumbau — und ohne eines von beiden ist die Farbwahl weg.**
Siehe die ausführliche Behandlung in **§ 4**. Kurz: Der saubere Weg ist, aus den Farben echte
**Shopify-Varianten** zu machen. Dann übernimmt Horizon die Farbwahl inklusive Bildwechsel
nativ, und `properties` wird überflüssig.

### 2.3 Herkunftsübertragung `attributes[Herkunft]` mit `utm_source`

**Quelle:** `cart.js` Z. 246–309, `herkunftMerken()` + `kasseUrl()`.
Merkt `?utm_source=` beim **ersten** Aufruf in `localStorage['ordvik_herkunft']`, leitet sonst
grob aus `document.referrer` ab (gekennzeichnet als „(vermutet)"), und hängt den Wert **genau
einmal** als `attributes[Herkunft]` an das erste Glied der Kette.

**➡️ ✅ Shopify übernimmt — siehe § 3.** Der Mechanismus existiert nur wegen des Domainwechsels.

### 2.4 Mengenstaffel

**Quelle:** `Mengenstaffel.astro` (rechnet Gesamtpreis, Streichpreis, Stückpreis und Ersparnis
je Stufe aus `preis`, `BUNDLE_AB=2`, `BUNDLE_RABATT=0.2`), Stufen je Produkt in `produkte.ts`,
Verdrahtung mit beiden Kaufknöpfen in `Kaufweg.astro` Z. 74–103.
Der Reise-Spender hat 4 Stufen (1/2/3/5), Packwürfel/Kulturbeutel/Kabel-Organizer je 3,
die Organizer-Tasche 2.

**➡️ 🔧 Theme-Anpassung oder 🧩 App.** Horizon bringt einen Mengenwähler mit, aber **keine**
Stufenkarten mit „Du sparst 6,59 €" und Stückpreis. Zwei Wege:
- **🔧 Eigener Liquid-Block** auf der Produktseite, der die Stufen aus einem Metafeld liest.
  Voller Gestaltungsspielraum, aber die Rechenlogik muss stimmen (siehe Warnung unten).
- **🧩 App** („Volume discounts"/„Quantity breaks"). Schneller, aber laufende Kosten und die
  meisten dieser Apps setzen **eigene** Rabattlogik ein, die dann neben `BUNDLE20` steht.

🔴 **Die Falle, die schon einmal Geld gekostet hat, gilt unverändert:** Die angezeigte Rechnung
muss zur Kasse passen. Am 25.07.2026 versprach die Seite 20 % und die Kasse zog nichts ab —
13,98 € zu viel bei zwei Packwürfeln. In Shopify entsteht derselbe Fehler, wenn ein
Staffel-Block eine andere Formel benutzt als der Rabatt, der tatsächlich greift.

### 2.5 Rabatt-Anzeige im Warenkorb 🔴

**Quelle:** `cart.js` Z. 154–186 (`rabatt()`) und Z. 496–500.
Zählt **pro Produkt über alle Positionen** (nicht pro Position — sonst bekäme 1× Beige +
1× Rosé keinen Rabatt angezeigt, obwohl Shopify ihn gewährt), zeigt Zwischensumme, Abzug und
Gesamt in der Schublade, und hängt `?discount=BUNDLE20` an `/checkout` (Z. 292).

**➡️ ✅ Shopify übernimmt — ABER nur nach einer Umstellung, die zwingend ist:**

🔴 **`BUNDLE20` muss von einem CODE-Rabatt zu einem AUTOMATISCHEN Rabatt werden.**
Abgefragter Stand: `DiscountCodeBasic`, `ACTIVE`, 20 %, Mindestmenge 2, ohne Produktbindung.
Ein Code-Rabatt wird in Shopify **nur** wirksam, wenn der Kunde ihn eintippt. Heute erledigt
das `cart.js` unsichtbar. Nach der Migration gäbe es keinen Automatismus mehr — der Kunde
sähe im Warenkorb den vollen Preis, obwohl die Produktseite 20 % verspricht.
➡️ Ersatz: **Rabatte → Rabatt erstellen → Betrag/Prozent auf Produkte → Automatisch**,
Mindestmenge 2. Dann rechnet Shopify von selbst und zeigt den Abzug im Warenkorb an.

⚠️ **Und dabei die Kombinierbarkeit setzen.** `WILLKOMMEN5` (Code, Newsletter-Zusage) und der
neue automatische Mengenrabatt müssen sich **kombinieren** dürfen — sonst schließt der eine
den anderen aus, und die Newsletter-Zusage bricht. In Shopify: Rabatt → *Kombinationen* →
„Rabattcodes" anhaken.

⚠️ **Zählweise gegenprüfen.** Der heutige `BUNDLE20` zählt die Mindestmenge über **alle**
Produkte, die Website-Anzeige zählt **pro Produkt**. Das ist heute schon eine kleine
Unschärfe zu Gunsten des Kunden. Beim automatischen Rabatt bewusst entscheiden, welche
Zählweise gelten soll — und die Staffelanzeige danach ausrichten.

### 2.6 Streichpreis-Automatik mit `SALE_BIS` ⛔

**Quelle:** `produkte.ts` Z. 103–107 (`SALE_BIS = '2026-08-31'`, `saleLaeuft()`),
`Preis.astro` Z. 38 (drei Bedingungen: Bezugspreis vorhanden **und** höher **und** Sale läuft),
`cart.js` Z. 66/90–93 (zweite, unabhängige Fassung derselben Prüfung),
`Countdown.astro` (entfernt sich beim Ablauf selbst), `Aktionsband.astro` (rendert nur, solange
der Sale läuft), `[produkt].astro` Z. 96 (`priceValidUntil` im JSON-LD nur während des Sales).

**➡️ ⛔ Fällt ersatzlos weg. Shopify hat dafür nichts.**
`compareAtPrice` ist ein Feld ohne Verfallsdatum. Es steht heute bei allen fünf Varianten und
bleibt dort, bis jemand es löscht.

🔴 **Konsequenz, die in eine Frist gehört, nicht in eine Notiz:**
Am **31.08.2026** müssen von Hand raus: die 5 `compareAtPrice`-Werte, die Ankündigungsleiste
(Aktionsband-Ersatz), ein etwaiger Countdown-Block und alle Staffel-Streichpreise. Bisher hätte
das Vergessen nur die Shopify-Seite betroffen, die niemand sah — künftig ist Shopify **die**
Seite. Ein stehengebliebener Streichpreis ist dann der Fake-Rabatt nach § 11 PAngV.

⚠️ Der Countdown (`Countdown.astro`) ist rechtlich sauber gebaut: er läuft auf einen echten
Termin, startet nicht neu, entfernt sich selbst. Ein Countdown-**App**-Ersatz macht das oft
**nicht** (Endlos-Timer, Neustart je Besucher) — das wäre Anhang Nr. 7 UWG, automatisch
unlauter. Wenn Countdown, dann nur ein Block mit festem Datum.

### 2.7 Consent-Banner

**Quelle:** `consent.js` — 64 Zeilen. Lädt Meta-Pixel `2475060593004232` **erst nach**
„Alles akzeptieren", TikTok-Pixel steckt als Platzhalter `TIKTOK_PIXEL_ID` drin (lädt also
nie), verlinkt die **eigene** Datenschutzerklärung `/datenschutz` (absolut, seit dem
`/ratgeber/`-404 vom 06.08.2026), speichert die Entscheidung in `localStorage['cc_consent']`.

**➡️ ✅ Shopify übernimmt — mit Einrichtung.** Shopify bringt ein eigenes Cookie-Banner mit
(Einstellungen → **Kundendatenschutz** → Cookie-Banner), das an die Customer-Privacy-API
gekoppelt ist. Der Meta-Pixel kommt dann nicht mehr aus dem Quelltext, sondern über den
bereits installierten Kanal **Facebook & Instagram** — und der respektiert die
Einwilligung automatisch, client- **und** serverseitig.

✅ **Das löst nebenbei einen offenen Punkt aus der `CLAUDE.md`:** „Conversions API steht auf
*Connection pending*, kein `Purchase`, kein `InitiateCheckout`". Über den Shopify-Kanal feuern
diese Ereignisse nativ aus dem Checkout — der Handbau in `consent.js` Z. 58 und `cart.js`
Z. 324–325 entfällt.

⚠️ **Was dabei nicht mitkommt:** Das Shopify-Banner verlinkt die **Shopify-Richtlinie**, nicht
die eigene Datenschutzerklärung. Die eigene beschreibt Umami, Klaviyo und Cloudflare — genau
die Dienste, über die der Kunde entscheidet. Nach der Migration muss der Text der
Shopify-Richtlinie das leisten, sonst läuft die nach § 25 Abs. 1 TDDDG geschuldete Information
ins Leere. *(Inhalt: Sache der Rechtstext-Inventur, hier nur der technische Anschluss.)*

⛔ **TikTok-Pixel:** war nie aktiv (Platzhalter). Es geht nichts verloren.

### 2.8 Umami-Einbindung

**Quelle:** `mess.js` — Website-ID `a0e65629-2a16-4fd5-a790-0daeb9cd1c15`, Skript von
`cloud.umami.is`, bewusst **vor** dem Consent-Banner geladen (cookielos, § 25 TDDDG greift
nicht), Preconnect in `Basis.astro` Z. 134.

Eigene Ereignisse: `warenkorb-zugabe` · `warenkorb-entfernt` · `zur-kasse` (mit Positionen,
Stück, Summe, Rabattcode) · `produkt-gesehen` · `produkt-klick` · `scroll-25/50/75/90` ·
`verlassen` (Verweildauer in Stufen + tiefste Scrollmarke).

**➡️ Gemischt — und unterm Strich ein Gewinn:**

| Ereignis | Nach der Migration |
|---|---|
| Besuche, Seitenaufrufe, Quellen | ✅ Shopify-Analytics, **für den ganzen Trichter** statt erst ab Warenkorb |
| `produkt-gesehen`, `produkt-klick` | ✅ „Produktaufrufe", „Sitzungen nach Landingpage" |
| `warenkorb-zugabe` | ✅ „In den Warenkorb gelegt" |
| `zur-kasse` | ✅ „Checkout erreicht" + Abbruchquote |
| `warenkorb-entfernt` | ⛔ kein natives Gegenstück |
| `scroll-25/50/75/90` | ⛔ fällt weg |
| `verlassen` (Verweildauer) | ⛔ fällt weg |

🔧 **Wenn Umami bleiben soll:** Es lässt sich als **Custom Pixel** (Einstellungen →
Kundenereignisse) oder über `theme.liquid` einbinden. Die drei ⛔-Ereignisse müssten dann neu
geschrieben werden — sie hängen heute an DOM-Strukturen von `cart.js`, die es nicht mehr gibt.
**Empfehlung: nicht mitnehmen.** Der Grund für Umami war die Blindheit vor dem Warenkorb.
Genau die verschwindet.

⚠️ **Aber kein 1:1-Ersatz — der Unterschied ist die Einwilligung.** Umami misst **alle**
Besucher, weil es cookielos ist. Shopify-Analytics läuft über die Customer-Privacy-API: Wenn
das Banner Analytik vor der Zustimmung blockiert (und das ist die rechtlich saubere
Einstellung), misst Shopify nur die Zustimmenden. **Die Zahlen werden nach der Umstellung
niedriger — das ist kein Einbruch, sondern ein anderer Nenner.** Wer das nicht weiß, hält den
Launch für einen Fehlschlag.

### 2.9 Newsletter (Klaviyo)

⛔ **ÜBERHOLT AM SELBEN TAG (07.08.2026): Klaviyo ist gekündigt und das Konto gelöscht**
(Inhaber-Entscheidung, siehe `CLAUDE.md` der Marke). Der Absatz unten beschreibt, was die
Website *hatte* — als Inventur bleibt er stehen, als Empfehlung gilt er **nicht** mehr.
Konsequenz: `newsletter.js` fällt **ersatzlos** weg, `WILLKOMMEN5` hat keinen Ausgabeweg mehr.
`[OFFEN: ob Shopify E-Mail als Ersatz eingerichtet wird — nicht entschieden]`
`[OFFEN: WILLKOMMEN5 stilllegen oder neuen Ausgabeweg festlegen]`

**Quelle:** `newsletter.js` — 411 Zeilen. Direkter `fetch` an
`a.klaviyo.com/client/subscriptions/` (Company `Yq2ub6`, Liste `TpKBc7`), **ohne** Klaviyos
`onsite.js` — bewusst, damit nicht bei jedem Seitenaufruf ein Cookie gesetzt und die IP
übertragen wird. Dazu: Band über der Fußzeile, Popup nach 25 s oder bei Exit-Intent (nicht am
Handy), Wartelogik bis Cookie-Banner und Warenkorb zu sind, Geschenk-Knopf als zweite Chance,
`localStorage`-Merker `ordvik_nl_popup` und `ordvik_nl_ok`.

**➡️ 🧩 App (Klaviyo) + 🔧 kleine Theme-Anpassung.**
- Anmeldeformular: 🔧 Horizon hat einen Newsletter-Block, der aber in **Shopify**-Kunden
  schreibt, nicht in die Klaviyo-Liste `TpKBc7`. Route über die **Klaviyo-Shopify-App**.
- Popup, Exit-Intent, Geschenk-Knopf: 🧩 Klaviyos eigene Sign-up-Forms können das.
- Double-Opt-In und die Success-Page mit `WILLKOMMEN5`: ✅ liegen in Klaviyo, bleiben unberührt.

🔴 **Der Preis dafür ist der Datenschutzvorteil.** Die Klaviyo-App lädt `onsite.js` auf jeder
Seite — genau das, was `newsletter.js` vermieden hat. Dann gehört Klaviyo hinter das
Consent-Banner und in die Datenschutzerklärung. **Das ist eine bewusste Entscheidung, keine
Kleinigkeit** — sie kehrt eine dokumentierte Designentscheidung um.

⛔ **Ersatzlos weg:** die Wartelogik gegen Fenster-Überlagerung (Cookie-Banner z-index 200 vs.
Popup 140, Warenkorb offen), der `setTimeout`-statt-`rAF`-Trick gegen unsichtbare Popups im
Hintergrund-Tab, und die abgestimmte Reihenfolge der vier Skripte.

### 2.10 Kleinteile — Kurzurteil

| Bauteil | Quelle | Urteil |
|---|---|---|
| `hauptbildSetzen()` — `<picture>`-Falle: `srcset` gewinnt über `src`, deshalb **beides** setzen | `cart.js` Z. 30–46 | ✅ entfällt, Horizon wechselt Variantenbilder nativ |
| Warenkorb-Schublade (Fokusführung, Escape, `aria-label` mit Artikelzahl) | `cart.js` Z. 348–541 | ✅ Horizon hat eine Cart-Drawer |
| Leerer Warenkorb mit Produktliste als Einstieg | `cart.js` Z. 418–436 | 🔧 kleine Theme-Anpassung, sonst „Dein Warenkorb ist leer" |
| Zahlungsart-Zeile im Warenkorb (PayPal, Klarna, Visa …) | `cart.js` Z. 505 | ✅ Shopify zeigt echte Zahlarten statt Text |
| Feste Kaufleiste unten am Handy | `Kaufleiste.astro` | 🔧 Horizon-Block „Sticky Add to Cart" bzw. Theme-Code |
| Zwei Kaufknöpfe synchron halten (`querySelectorAll`, nicht Einzahl) | `Kaufweg.astro` Z. 33 | ✅ Problemklasse entfällt |
| Lieferdatum aus 10–15 Werktagen, im Browser nachgerechnet | `Lieferdatum.astro` | ⛔/🧩 kein natives Gegenstück. 🔧 als Liquid-Block nachbaubar |
| Aktionsband (sticky, „Bis zu 20 %", Ersparnis in Euro) | `Aktionsband.astro` | 🔧 Horizon-**Ankündigungsleiste**, Text von Hand |
| Countdown auf echtes Datum, entfernt sich selbst | `Countdown.astro` | 🔧 nur mit festem Datum nachbauen — **keine** Endlos-Timer-App |
| Preis-Hinweis „Endpreis · Versand kostenlos" **am** Preis (§ 6 PAngV) | `Preis.astro` | 🔧 **Pflicht-Anpassung.** Horizon zeigt in DE standardmäßig „inkl. MwSt." — **das ist bei § 19 UStG falsch und muss weg** |
| GPSR-Herstellerblock auf **jeder** PDP | `GpsrBlock.astro` | 🔧 als **fester Theme-Block** nachbauen (Text ist bis auf die Modellbezeichnung identisch) — dann kann er wieder auf keiner Seite fehlen. Alternativ Metafelder. **Es gibt heute 0 Metafeld-Definitionen im Store.** [OFFEN: prüfen, ob Shopify inzwischen native GPSR-/Produktsicherheitsfelder für die EU mitbringt] |
| Datenblatt mit `geprueft`-Kennzeichnung („Lieferantenangabe") | `Datenblatt.astro`, `produkte.ts` | 🔧 Metafelder + Block. **Sonst geht die Unterscheidung geprüft/ungeprüft verloren** — und damit die Absicherung des GPSR-Herstellers |
| JSON-LD Product | `[produkt].astro` Z. 81–108 | ✅ Horizon erzeugt Produkt-JSON-LD. 🔧 `shippingDetails` (0 €, DE) und `priceValidUntil` sind nicht nativ |
| `og:type=product` + `product:price:*` → Pinterest Rich Pins | `Basis.astro` Z. 79–101 | ✅ Shopify setzt das auf Produktseiten nativ |
| `p:domain_verify` (Pinterest) + `google-site-verification` | `Basis.astro` Z. 112/120 | 🔴 🔧 **müssen in `theme.liquid`.** Fallen sie weg: Search Console verliert den Zugriff, und auto-veröffentlichte Pins verlinken wieder auf Instagram statt ordvik.de |
| `googlece274cdb4e67d655.html` (zweiter Google-Nachweis) | `web/public/` | ⛔ Dateien im Wurzelverzeichnis gehen bei Shopify nicht. Nachweis über Meta-Tag oder DNS |
| `robots.txt`, `sitemap.xml` (aus `produkte.ts` erzeugt) | `web/public/robots.txt`, `sitemap.xml.ts` | ✅ Shopify erzeugt beide selbst |
| `_headers` (nosniff, Referrer-Policy, Permissions-Policy, Cache) | `web/public/_headers` | ⛔ kein Zugriff auf Shopify-Header — kein Verlust, Shopify setzt eigene |
| `_redirects` (13 `.html`→Pfad-Regeln) | `web/public/_redirects` | 🔧 als URL-Weiterleitungen nachtragen, **sind noch nicht da** (§ 6) |
| Eigene Schriften Figtree + Newsreader (woff2, selbst gehostet — kein Google Fonts) | `web/public/fonts/` | 🔧 Shopify liefert Schriften first-party aus, die DSGVO-Sorge entfällt. Figtree/Newsreader ggf. als Theme-Assets hochladen |
| `favicon.svg` | `web/public/favicon.svg` | 🔧 Horizon-Einstellung. [OFFEN: Shopify akzeptiert SVG-Favicons u. U. nicht → PNG erzeugen] |
| Weiches Einblenden (`.rv` + IntersectionObserver mit Notbremse) | `Basis.astro` Z. 181–209 | ⛔ fällt weg, rein optisch |
| Produktvideo, lädt erst beim Klick aufs Standbild | `ProduktVideo.astro`, `packwuerfel-video.mp4` | ✅ Shopify kann Video als Produktmedium — **die Datei muss aber hochgeladen werden, sie ist nicht in Shopify** (§ 5) |
| „Auf Pinterest merken"-Link ohne Pinterest-Skript (kein Cookie, keine Einwilligung) | `[produkt].astro` Z. 205–219 | 🔧 als Theme-Block nachbaubar — **lohnt sich**, das ist kostenlose Reichweite ohne Consent-Kosten |

---

## 3 · 🔑 Sonderprüfung (a): Wie kommt `utm_source` künftig in die Bestellung?

**Heute:** `cart.js` merkt sich `?utm_source=` beim ersten Aufruf und schickt sie als
`attributes[Herkunft]` mit. Das war nötig, weil beim Sprung von `ordvik.de` auf
`ordvik-store.myshopify.com` die URL-Parameter verloren gehen. Live verifiziert am 06.08.2026
(`attributes {Herkunft: pinterest}`).

**Künftig: ✅ Shopify macht das von selbst — die Zwischenstation ist ja weg.**
Wenn `ordvik.de` **auf den Shopify-Store zeigt**, findet kein Domainwechsel mehr statt. Shopify
schreibt die UTM-Parameter der Sitzung in seine eigene Analytik und hängt an jede Bestellung
die **Customer Journey** (erster Besuch, letzter Besuch, Quelle). Auswertbar unter
*Analysen → Berichte → Sitzungen nach UTM-Parametern* und direkt in der Bestellung.

🔴 **Aber es hängt an vier Bedingungen — und keine davon ist automatisch erfüllt:**

1. **Die Domain muss wirklich umziehen.** Solange `ordvik.de` bei Netlify liegt und die Kasse
   auf `myshopify.com`, ändert sich gar nichts — dann ginge sogar die heutige Lösung verloren,
   ohne dass Ersatz da wäre. **Die Domain-Umstellung ist Teil der Migration, kein Nachklapp.**
2. **Die Zielpfade müssen existieren.** Alle veröffentlichten Links tragen die Astro-Pfade:
   `https://ordvik.de/?utm_source=youtube` (der YouTube-Kanal-Link ✅ Startseite, unkritisch),
   aber auch `https://ordvik.de/kulturbeutel?utm_source=pinterest` aus den 15 Pins. Läuft so ein
   Link ins 404, ist die Herkunft egal — der Besucher ist weg. Siehe § 6.
3. **Die Einwilligung entscheidet mit.** Blockiert das Consent-Banner Analytik vor der
   Zustimmung, ist auch die Journey-Zuordnung nur für Zustimmende da. Die heutige
   `attributes[Herkunft]`-Lösung hing an `localStorage` und lief **unabhängig** vom Banner.
   *Rechtlich ist die Shopify-Lösung sauberer, praktisch misst sie weniger.*
   [OFFEN: nach der Umstellung an einer echten Bestellung gegenprüfen, ob die Quelle drinsteht]
4. **Auf allen Plänen verfügbar?** Die Bestell-Journey wird in der Bestellung angezeigt; die
   volle Mehrkontakt-Attribution ist planabhängig. [OFFEN: auf **Basic** an der ersten echten
   Bestellung prüfen — nicht aus Anleitungen schließen]

🔧 **Rückfallebene, falls (3) oder (4) enttäuscht:** Das heutige Muster lässt sich in Shopify
nachbauen — ein **Custom Pixel** oder ein Theme-Schnipsel liest `utm_source` und schreibt sie
über die Cart-AJAX-API in `attributes`. Dieselbe Mechanik, dasselbe Feld, gleicher Ort in der
Bestellung. **Nicht als Erstes bauen, aber im Hinterkopf behalten** — es ist ~15 Zeilen.

**➡️ Praktische Regel, die bleibt:** Die UTM-Konvention `?utm_source=<kanal>` ändert sich
**nicht**. Alle bestehenden Links bleiben gültig, solange die Pfade weiterleiten.

---

## 4 · 🔑 Sonderprüfung (b): Die Farben — der heikelste Punkt

### Der Befund, schwarz auf weiß

| Produkt | Farben auf der Website | Varianten in Shopify |
|---|---|---|
| Organizer-Tasche | 2 (Schwarz, Creme) | **1** (`Default Title`) |
| Packwürfel-Set | 4 (Beige, Rosé, Grau, Mint) | **1** |
| Kulturbeutel | 7 (Dunkelblau, Grau, Schwarz, Weinrot, Blau, Lila, Beige) | **1** |
| Kabel-Organizer | 3 (Grau, Schwarz, Blau) | **1** |
| Reise-Spender | 2 (Grün, Weiß) | **1** |
| **Summe** | **18 Farbwerte** | **5 Varianten, keine einzige Farboption** |

Die Farbe wird heute als **Warenkorb-Eigenschaft** transportiert
(`&properties[Farbe]=Weinrot`) und erscheint in der Bestellung als Positionsnotiz. Für
Shopify ist das ein Textfeld — kein Bestandteil des Produkts. **Schaltet man die Website ab,
ohne vorher etwas zu tun, verkauft der Shop fünf Produkte in je einer namenlosen Ausführung.**

### Der empfohlene Weg: echte Varianten

**➡️ Aus `Farbe` eine echte Produktoption machen.** Dann übernimmt Horizon alles nativ:
Farbwähler, Bildwechsel beim Klick, korrekte Bezeichnung in Bestellung, Rechnung und
Versandpapieren.

✅ **Was dadurch besser wird als heute:**
- `hauptbildSetzen()` samt `<picture>/srcset`-Falle entfällt — Shopify verknüpft Bild und
  Variante von Haus aus.
- Die Kopplung „Hauptbild und erste Farbe müssen zusammenpassen" (zweimal als roter Befund
  aufgetaucht: Packwürfel, Kabel-Organizer am 06.08.) ist **strukturell nicht mehr möglich**.
- Die Farbbild-Tabelle in `cart.js` Z. 101–129, die bei jeder neuen Farbe an **zwei** Stellen
  gepflegt werden musste, entfällt.

🔴 **Was dabei schiefgehen kann — die Liste, die vorher gelesen gehört:**

1. **Neue Varianten-IDs.** Beim Anlegen von Optionswerten vergibt Shopify neue IDs. Betroffen
   sind der **Meta-Katalog** (5 Produkte), der **Facebook-&-Instagram-Kanal** und jeder von Hand
   verschickte Cart-Permalink. [OFFEN: nach dem Umbau Katalog-Abgleich in Meta prüfen]
2. **`taxable` steht bei neuen Varianten auf `true`.** Belegt: die drei Entwurfsprodukte im
   Store haben `taxable: true`, die fünf gepflegten `false`. **Jede** neue Variante muss auf
   `taxable: false` — sonst weist der Shop bei § 19 UStG Steuer aus. Bei 18 Varianten sind das
   18 Felder.
3. **Bestandsverfolgung.** Jede neue Variante braucht „Bestand nicht verfolgen". Sonst schaltet
   Shopify sie nach dem gesetzten Bestand still auf „ausverkauft" — die Falle, die firmenweit
   in der `CLAUDE.md` steht.
4. **Preis und `compareAtPrice` je Variante.** Aus 5 Preisen werden 18, aus 5 Streichpreisen
   werden 18. Am 31.08.2026 sind entsprechend **18** Streichpreise zu löschen, nicht 5.
   ➡️ **Nur per API setzen, nicht von Hand** — und das Preisfeld-Verhalten beachten
   (dreifach klicken → tippen → Tab, sonst greift Save den alten Wert).
5. **Ohne Farbfotos ist die Variantenumstellung halb wertlos.** 16 der 17 farbtragenden Bilder
   liegen **nicht** in Shopify (§ 5). Ein Farbwähler, der bei jedem Klick dasselbe Bild zeigt,
   ist schlechter als der heutige Zustand.
6. **Toms schriftliche Bestätigung fehlt noch**, dass er *jede* gelistete Farbe liefert. Das
   steht so schon in der `CLAUDE.md`. Als echte Variante ist jede Farbe ein bestellbarer
   Artikel mit eigener Zeile auf der Rechnung — der Unterschied zu einer Notiz ist praktisch
   klein, aber die Zusage wird verbindlicher.

### Die Alternative (und warum sie schlechter ist)

🔧 **Line-Item-Properties im Theme behalten:** In Horizon ein eigener Block mit
`<select name="properties[Farbe]">`. Bleibt näher am heutigen Zustand, aber: kein
Bildwechsel, keine Variante in Bestellung und Versandpapieren, keine Auswertung „welche Farbe
verkauft sich", und die Eigenschaft kann bei Theme-Updates still verschwinden.

**➡️ Empfehlung: echte Varianten.** Der Aufwand ist einmalig, der Nutzen dauerhaft — aber
**erst die Farbfotos hochladen, dann die Varianten anlegen**, sonst entsteht ein Zwischenstand,
in dem der Shop schlechter aussieht als die Website, die gerade abgeschaltet wurde.

---

## 5 · 🔑 Sonderprüfung (c): Welche Bilder fehlen in Shopify?

### Bestand

| | |
|---|---|
| `web/public/img/` | **96 Dateien, 6,7 MB** — davon **49 Basisbilder** (48 Bilder + 1 MP4) und **47 Responsive-Varianten** (`-400`, `-600`) |
| `web/public/pin/` | **15 Pinterest-Pins** (JPG, 1000×1500) |
| **In Shopify** | **31 Bilder** über 5 Produkte, **alle ohne Alt-Text**, **kein Video** |

### 🔴 Die Shopify-Bilder sind die unbearbeiteten Lieferanten-Originale

Belegt, nicht vermutet:
- Vier der fünf Produkte tragen in Shopify **alicdn-Hashnamen**
  (`S016f2f16a1c545f38ca7aaede03f18eeA.webp` usw.), die Organizer-Tasche trägt `ordna-1.jpg`
  bis `ordna-7.jpg` — Dateinamen aus der Ordna-Zeit.
- Beim Reise-Spender heißen die Shopify-Dateien zwar ähnlich (`reise-spender-1.webp` …
  `-6.webp`), sind aber **andere Dateien**: Shopify 109.931 und 121.080 Bytes gegen lokal
  44.962 und 38.734 Bytes bei gleicher Kantenlänge. Das sind die Rohfassungen, nicht die
  freigestellten Marken-Fassungen.
- **Kein einziges Bild in Shopify hat einen Alt-Text.** Auf der Website hat jedes einen
  ausformulierten deutschen (`produkte.ts`, Felder `bildAlt` und `galerie[].alt`).

**➡️ Praktisches Fazit: keines der 49 kuratierten Basisbilder ist in Shopify vorhanden.**
[OFFEN: einzelne Rohfassungen könnten motivgleich sein — für die Migration irrelevant, weil
die bearbeiteten Fassungen die besseren sind]

### Was konkret hochgeladen werden muss

**A · Farbfotos (17) — ohne sie ist die Variantenumstellung sinnlos**

| Produkt | Dateien |
|---|---|
| Packwürfel | `packwuerfel.webp` (Beige) · `packwuerfel-rose.webp` · `packwuerfel-grau.webp` · `packwuerfel-mint.webp` |
| Kulturbeutel | `kulturbeutel-dunkelblau-offen.webp` (**Hauptbild**) · `kulturbeutel-grau.webp` · `-schwarz` · `-weinrot` · `-blau` · `-lila` · `-beige` |
| Kabel-Organizer | `kabel-organizer.webp` (Grau) · `kabel-organizer-schwarz.webp` · `kabel-organizer-blau.webp` |
| Organizer-Tasche | `organizer-tasche.webp` (Schwarz) · `organizer-tasche-creme.webp` |
| Reise-Spender | `reise-spender.webp` (Grün) · `reise-spender-2.webp` (Weiß) |

⚠️ Die Katalogfotos von Tom (Grau/Mint/Rosé, Weinrot/Blau/Lila/Beige, Creme) stammen aus
WhatsApp und waren nur ~500 px breit, auf Creme freigestellt. In Shopify fallen sie neben den
1000-px-Originalen auf. **Originalauflösung anfordern.**

**B · Szenen- und Beweisbilder (6) — der eigentliche Mehrwert gegenüber dem Lieferanten**

`organizer-tasche-buero.webp` · `packwuerfel-koffer.webp` · `kulturbeutel-bad.webp` ·
`kabel-organizer-rucksack.webp` · `reise-spender-bad.webp` · `packwuerfel-vorher-nachher.webp`

*(KI-Szenen nach dem Referenzbild-Verfahren, Herkunft in `web/ASSETS.md`.
⚠️ Bei Verwendung als Werbemittel gilt die KI-Kennzeichnungspflicht nach AI Act Art. 50.)*

**C · Detailaufnahmen (10)** — `organizer-tasche-faecher(-gefuellt)`, `-bepackt`,
`packwuerfel-4/-5`, `kabel-organizer-2/-3/-4/-5`, `kabel-organizer-lifestyle`,
`kulturbeutel.webp`, `reise-spender-3/-4/-6`

**D · Video (1) 🔴** — `packwuerfel-video.mp4` (2,9 MB) + Standbild
`packwuerfel-video-poster.webp`. **Shopify hat aktuell kein einziges Video.** Der
Kompressions-Nachweis ist laut Recherche der stärkste Beleg im Sortiment und laut
`research/creative-strategie.md` genau das Format, das um Faktor 7.500 besser läuft.
Shopify kann Video als Produktmedium — **nur hochladen.**

**E · Marken- und Startseitenbilder (5)** — `hero.webp`, `hero-m.webp`,
`hero-ordnung.webp`, `story.webp`, `story-m.webp`. Werden für die Shopify-Startseite gebraucht.

**F · Nicht nach Shopify, aber nicht verlieren (16)** — die 15 Pins in `web/public/pin/` und
`11-flaschenkopf-nahaufnahme.jpg` (Referenz für die Druckflaschen-Korrektur vom 07.08.).

⚠️ **Die 47 Responsive-Varianten (`-400`, `-600`) müssen NICHT mit.** Shopify erzeugt
Größenvarianten selbst. Nur die Basisbilder hochladen.

⚠️ **Alt-Texte mit übertragen.** Sie stehen fertig in `produkte.ts` (`bildAlt`,
`galerie[].alt`). Wer sie beim Upload wegwirft, wirft Barrierefreiheit und Bild-SEO weg — und
in Shopify stehen sie heute bei **allen 31** Bildern leer.

---

## 6 · Weiterleitungen — der Stand ist besser als erwartet, aber unfertig

**In Shopify liegen bereits 15 URL-Weiterleitungen.** Offenbar in Vorbereitung dieser
Migration angelegt.

✅ **Fertig und korrekt:** `/packwuerfel`, `/kulturbeutel`, `/reise-spender`,
`/organizer-tasche`, `/kabel-organizer` → `/products/<slug>` · die vier `/ratgeber/…` →
`/blogs/ratgeber/…` · `/vakuum-reisebeutel` → `/collections/all`

🔴 **Aber: die Ziele existieren größtenteils noch nicht.**
- Die Produkt-Handles heißen weiterhin `ordna-organizer-tasche-15-facher-…`,
  `ordvik-packwurfel-set-4-teilig-…` usw. **`/products/organizer-tasche` gibt es nicht.**
  ➡️ Erst die Handles ändern, sonst laufen alle Pinterest-Links ins Leere.
- Damit sind auch die fünf `/products/<alter-handle>` → `/products/<neuer-handle>`-Regeln
  derzeit **wirkungslos**: Shopify liefert die echte Seite aus und ignoriert eine Weiterleitung,
  die auf einen existierenden Pfad zeigt.
- Der Blog `ratgeber` existiert noch nicht — die vier Ratgeber-Weiterleitungen zeigen ins 404.

🔴 **Was ganz fehlt:**

| Fehlender Pfad | Ziel in Shopify |
|---|---|
| `/impressum` | `/policies/legal-notice` bzw. eine Seite |
| `/agb` | `/policies/terms-of-service` |
| `/datenschutz` | `/policies/privacy-policy` |
| `/widerruf` | `/policies/refund-policy` bzw. Seite |
| `/versand` | `/policies/shipping-policy` |
| `/kontakt` | `/pages/kontakt` |
| die **13 `.html`-Regeln** aus `_redirects` (`/packwuerfel.html` usw.) | dieselben Ziele |
| `/faltbare-reisetasche.html`, `/bordtasche.html`, `/vakuum-koffer.html` | `/` |

⚠️ **`/datenschutz` ist nicht irgendein Link.** `consent.js` verlinkt ihn im Cookie-Banner,
`newsletter.js` in beiden Anmeldeformularen. Genau dieser Pfad lief am 06.08.2026 schon einmal
ins 404 — die vor der Einwilligung geschuldete Information lief ins Leere. **Denselben Fehler
nicht durch die Migration wiederholen.**

---

## 7 · ⛔ Was ersatzlos wegfällt — die vollständige Liste

1. **Streichpreis-Automatik (`SALE_BIS`)** — Shopify kennt kein Ablaufdatum für
   `compareAtPrice`. Wird zur **manuellen Frist 31.08.2026**.
2. **Countdown, der sich selbst entfernt** — nachbaubar, aber nicht nativ. Apps machen es
   typischerweise *falsch* (Endlos-Timer = Anhang Nr. 7 UWG).
3. **Scrolltiefe und Verweildauer** (`scroll-25/50/75/90`, `verlassen`) — kein natives
   Gegenstück in Shopify-Analytics.
4. **`warenkorb-entfernt` als Ablehnungssignal** — Shopify misst Hinzufügen, nicht Entfernen.
5. **Cookielose Messung aller Besucher.** Umami maß jeden, Shopify-Analytics (hinter dem
   Banner) misst die Zustimmenden. **Anderer Nenner, nicht schlechtere Zahlen.**
6. **Klaviyo ohne `onsite.js`.** Die Shopify-Klaviyo-App lädt es auf jeder Seite — der
   bewusste Datenschutzvorteil ist damit weg.
7. **Newsletter-Popup-Choreografie** — Wartelogik gegen Fenster-Überlagerung, Exit-Intent nur
   am Desktop, Geschenk-Knopf als zweite Chance.
8. **Lieferdatum aus 10–15 Werktagen**, im Browser tagesaktuell nachgerechnet.
9. **Sicherheits-Kopfzeilen** aus `_headers` — kein Zugriff auf Shopify-Header. Kein Verlust.
10. **`googlece274cdb4e67d655.html`** als zweiter Google-Nachweisweg.
11. **Die Kommentare selbst.** In `cart.js`, `mess.js`, `newsletter.js` und den 18 Astro-Dateien
    stecken rund **1.000 Zeilen dokumentierte Fallen** mit Datum und Begründung — der
    `<picture>`/`srcset`-Vorrang, der `rAF`-im-Hintergrundtab-Fehler, die relativen Pfade im
    Unterordner, der falsch gemessene `--bandH`. **Das ist der eigentliche Wert dieser Ordner,
    und er ist mit dem Löschen weg.**
    ➡️ Vor dem Löschen die noch gültigen Punkte in den Skill `website-bauen` bzw.
    `shopify-handgriffe` überführen.

---

## 8 · 🔴 Vor dem Löschen retten — außerhalb von `web/`

Diese Dateien liegen im **Ordner `website/`** und sind **keine Website-Dateien**. Sie werden
von `deploy.ps1` nicht hochgeladen (das kopiert nur `web/dist`), stehen aber mit im
Löschbereich:

| Datei | Warum sie nicht verloren gehen darf |
|---|---|
| `website/Ordvik AV und SCC Lieferant (Vorlagen).md` (120 Z.) | **AV-Vertrag + Standardvertragsklauseln** für Tom. Voraussetzung dafür, überhaupt Kundendaten an den Lieferanten zu geben. Es gibt keine zweite Fassung |
| `website/Ordvik  Muster-Ankunfts-Protokoll.md` (101 Z.) | Das Protokoll, mit dem beim ersten Wareneingang gemessen wird — Grundlage für jedes `geprueft: true` und für die GPSR-Unterlagen |
| `website/Ordvik Messung und UTM.md` (122 Z.) | Die Herleitung der UTM-Konvention — genau das Thema dieser Inventur |
| `website/Ordvik  Flanken schließen (Anleitung).md` (95 Z.) | Klick-Anleitung, u. a. DSers-Deinstallation |
| `website/Ordvik  Wand-Übersicht.md` (80 Z.) | Übersicht mit Quellenangaben |
| `website/Ordvik  Kimi Code auf deinem PC.md` (116 Z.) | Arbeitsweise-Dokument |
| `website/REGELN.md` (23 Z.) | Die Regeln, die jede KI-Instanz im Projekt zuerst liest |
| **`website/app/`** | Eine **komplette dritte Website-Generation** (React + Vite + Tailwind, mit `node_modules` und gebautem `dist`). Laut Git-Historie der Commit „Redesign: komplette Website als React-App". [OFFEN: wird die noch gebraucht, oder ist sie mit dem Astro-Umbau überholt?] |

➡️ **Vorschlag:** Die sieben `.md` nach `_Doku/` verschieben, **bevor** irgendetwas gelöscht
wird. `website/app/` gesondert entscheiden.

Zusätzlich außerhalb der Bild-Liste sichern:
- **`web/src/data/produkte.ts`** — die 480-Zeilen-Wahrheit über Produkte inkl. `ekStaffel`,
  `geprueft`-Kennzeichnung, Alt-Texte und der Deckungsbeitrags-Formel. *(Wird von den anderen
  Inventuren abgedeckt, hier nur als Erinnerung: **die Datei nicht mit dem Ordner löschen.**)*
- **`web/public/pin/`** — die 15 fertigen Pinterest-Pins.
- **`web/ASSETS.md`, `CONTEXT.md`, `ENTSCHEIDUNGEN.md`, `CHANGELOG.md`** — Herkunftsnachweise
  der KI-Bilder und die Entscheidungshistorie.

---

## 9 · Reihenfolge, damit nichts dazwischen bricht

1. `.md`-Dateien und `produkte.ts` aus dem Löschbereich sichern.
2. **`BUNDLE20` als automatischen Rabatt** anlegen, Kombination mit `WILLKOMMEN5` erlauben.
   *(Vor dem Umschalten, nicht danach — sonst ist die Staffelzusage einen Tag lang gebrochen.)*
3. Die **49 Basisbilder + Video** nach Shopify hochladen, **mit Alt-Texten aus `produkte.ts`**.
4. **Farboptionen anlegen**, Bild je Variante zuordnen, dann je Variante: `taxable = false`,
   Bestand nicht verfolgen, Preis, `compareAtPrice`. **Per API.**
5. **Produkt-Handles** auf `organizer-tasche`, `packwuerfel`, `kulturbeutel`,
   `kabel-organizer`, `reise-spender` ändern — dann greifen die 15 vorhandenen Weiterleitungen.
6. Blog `ratgeber` anlegen, Artikel übernehmen, fehlende Weiterleitungen nachtragen (§ 6).
7. Theme: GPSR-Block, Preis-Hinweis (**„inkl. MwSt." raus**), Mengenstaffel, Ankündigungsleiste,
   sticky Kaufleiste, `p:domain_verify` + `google-site-verification` in `theme.liquid`.
8. Consent-Banner in Shopify einrichten, Facebook-&-Instagram-Kanal fertig konfigurieren.
9. **Reise-Spender-Titel und -Handle: „auslaufsicher" entfernen.**
10. **Domain `ordvik.de` auf Shopify umstellen.**
11. Kaufweg live testen: Farbe → Menge → Warenkorb → Rabatt sichtbar → Kasse → Bestellung
    trägt Farbe **und** Herkunft.
12. Erst danach `web/` und `website/` löschen.

⏰ **Und in `00_FIRMA/02_FRISTEN.md` eintragen: 31.08.2026 — alle Streichpreise
(`compareAtPrice`, bei Varianten bis zu 18 Stück), Ankündigungsleiste und Countdown entfernen.**
Die Automatik, die das bisher erledigt hat, wird mit `web/` gelöscht.
