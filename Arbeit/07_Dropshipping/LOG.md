# Dropshipping-Projekt — Arbeitskontext

> ## ⛔ 07.08.2026 — Klaviyo und Netlify gibt es nicht mehr
> **Beide Dienste sind gekündigt und die Konten gelöscht.** Gleichzeitig sind die selbstgebauten
> Websites aufgegeben — **Shopify ist ab sofort das Frontend**. Damit gibt es keinen Hoster,
> keinen Deploy, kein `deploy.ps1` und keinen Newsletter über Klaviyo mehr; die Klaviyo-Schlüssel
> und Listen-IDs sind ungültig und aus den aktiven Dateien entfernt.
> `[OFFEN: ob ein Newsletter über Shopify Email ersetzt wird — nicht entschieden]`
>
> **Alles unterhalb dieser Zeile ist Historie.** Es wird bewusst nicht umgeschrieben: Es erklärt,
> warum Dinge so geworden sind. Wo dort Netlify, `deploy.ps1` oder Klaviyo vorkommen, gilt der
> Absatz hier — nicht die alte Zeile.

**Zweck:** 3 Einzelprodukt-Marken per Dropshipping von AliExpress, Zielmarkt **Deutschland**, **alles auf Deutsch**. Inhaber: **Benjamin Nino Zänker**, Hindenburgdamm 135, 12203 Berlin · Business-Mail **bnjmn.business0@gmail.com** · Tel. +49 1590 6809155. Fährt **Kleinunternehmer §19 UStG** → keine MwSt., Preise sind Endpreise, in Shopify je Produkt „Steuer erheben: Nein", Landingpages ohne „inkl. MwSt.".
(Privat-Mail benjamin.zaenker07@gmail.com hat KEINEN Zugriff auf die Stores — immer bnjmn.business0 nutzen.)

> ## 📁 NEU 19.07.2026 — ORDNER-STANDARD
> Alles Firmenweite (Steuer, Buchhaltung, Fristen, Zugänge, Rechtstexte, Anleitungen, Skripte)
> liegt jetzt in **`00_FIRMA/`**. Einstieg: **`00_FIRMA/00_COCKPIT.md`**.
> - **Wie ein Markenordner aufgebaut sein muss:** `00_FIRMA/30_Vorlagen/00_ORDNER-STANDARD.md`
> - **Neue Marke anlegen:** `00_FIRMA/30_Vorlagen/NEUE-MARKE.md`
> - **Arbeitsregeln R1–R14:** `00_FIRMA/04_ARBEITSREGELN.md`
> - **Vor jedem Netlify-Upload:** `.\00_FIRMA\50_Skripte\deploy.ps1 -Marke <Marke>` — nur den
>   freigegebenen TEMP-Ordner hochladen, nie den Markenordner.
>
> **Die Marken sind noch NICHT auf den Standard umgebaut** (Mysvik/Kvistra/Lyftra/Ordvik liegen
> weiter im Wurzelverzeichnis). Umbaureihenfolge und Vorgehen stehen im Ordner-Standard.
> Dieses Dokument hier bleibt bis dahin die Quelle für Produkt-IDs — außer für Ordvik,
> das hat eine eigene `10_MARKEN/Ordvik/CLAUDE.md`.

> **⚠️ MARKE UMBENANNT 13.07.: „LunaLocks/LUNALOCKS" → „Kvistra"** (Grund: Markenkonflikt mit bestehender Marke „LunaLocks"). Kundenseitig überall umgestellt: Landingpage-Dateien (`landingpage-heatless-curls.html` + `netlify-deploy/03_kvistra/index.html`), Bilderordner `Kvistra/assets/lieferantenbilder/heatless-curls`, Shopify Shop-Name + Produkttitel + Anbieter + Impressum + Kontakt. **Store-Handle/Domain ist jetzt `kvistra.myshopify.com`** (User hat am 14.07. umbenannt; alte Handles `h9181x-jv` + `lunalocks-store` redirecten beide weiter). **Intern noch „luna": Rabattcode `LUNADUO`, DSers-Produktname** (kosmetisch, egal). In diesem Dokument steht „Kvistra" = die Curls-Marke.

## Die 3 Produkte / Stores / IDs

| Marke | Landingpage-Datei | Shopify-Store (Admin-Handle) | Produkt-ID | Varianten-ID(s) | VK | AliExpress-Lieferant | EK |
|---|---|---|---|---|---|---|---|
| **NORDWOLKE** (Blanket Hoodie, Fleece, One Size, 5 Farben) | `landingpage-blanket-hoodie.html` | `pnucva-jn` | 15871933940056 | **NEU 13.07. (nach Reparatur):** Navy 57701949538648 · Schwarz/Black 57701949571416 · Grau/Grey 57701949604184 · Weinrot/Wine red 57701949636952 · Braun/Coffee 57701949669720 *(Shopify-Optionswerte noch englisch)* | 44,95 € | item **1005007938112431** | ~16,89 € |
| **MARLO·ORDNA** (Organizer-Tasche, 15 Fächer, 14″-Laptop, schwarz) | `landingpage-organizer-tasche.html` | **`ordna-store`** *(umbenannt von `jn0udw-04`; alter Handle redirectet. Ur-Store `marlo-ordna`/`idgfpn-54` war teurer Advanced-Plan → verwaist)* | **10989791150423** | **54012517089623** (Default Title) | 54,95 € | item **1005011812226310** (Bagsac Store) | ~24,70 € |
| **Kvistra** (Heatless Curls Set, Satin-Curler + Schlafhaube) | `landingpage-heatless-curls.html` | **`kvistra`** *(umbenannt von `h9181x-jv`; alter Handle redirectet)* | 15605446607188 | **NEU 13.07. (nach Reparatur, wieder 1 Variante): 56438491218260** | 34,95 € | item **1005010653434379** (Variante „Brown with cap") | ~4–6 € |

Cart-Link-Format der Kaufbuttons: `https://<store>.myshopify.com/cart/<VARIANTEN-ID>:1`. Bei NORDWOLKE tauscht der Farb-Picker die Varianten-ID; 2er-Bundles hängen `?discount=KUSCHELDUO` (NORDWOLKE, 10 € ab 2) bzw. `?discount=LUNADUO` (Kvistra, 14 € ab 2) an (Codes existieren bereits).

> **Store-Handles umbenannt (Update 13.07. Abend, verifiziert):** Kvistra `h9181x-jv`→**`kvistra`**, ORDNA `jn0udw-04`→**`ordna-store`** (alte Handles/Domains redirecten weiter, aber Landingpages+Netlify-Kopien wurden auf die neuen Domains umgestellt). **NORDWOLKE bleibt `pnucva-jn`** (nicht umbenannt). Produkt-/Varianten-IDs durch die Umbenennung unverändert (verifiziert: Kvistra-Produkt 15605446607188 in `kvistra`, ORDNA-Produkt 10989791150423 in `ordna-store`).

## ⚠️ AUDIT 13.07.2026 — WICHTIGE ABWEICHUNGEN GEFUNDEN
- **DSers-Push hat NORDWOLKE + Kvistra-Produkte überschrieben** (updated_at ~00:01–00:02 Uhr 13.07.). Aktueller Ist-Zustand dieser 2 Produkte:
  - **Preise = Einkaufspreise** statt VK: NORDWOLKE-Varianten 12,29–15,94 € (statt 44,95 €); Kvistra 3,69–4,56 € (statt 34,95 €). Streichpreis (compare_at) = 2× EK, ebenfalls falsch.
  - **Varianten-IDs komplett NEU** → alte IDs in den Landingpages sind TOT. NORDWOLKE neu: Navy 57701949538648, Black 57701949571416, Grey 57701949604184, Wine red 57701949636952, Coffee 57701949669720. Kvistra: jetzt **8 Varianten** (statt 1 „Default Title"), Optionen „Color" + „Ships From: China Mainland".
  - **Optionen/Titel wieder Englisch/Roh** (NORDWOLKE Option „Color"/„Size"; Titel „2024 Winter Women Double-faced Fleece…"; Kvistra Titel „No Heat Hair Rollers…").
  - **Inventar wird wieder verfolgt** (inventory_management: shopify) → einige Varianten 0/knapp = NICHT kaufbar (NORDWOLKE Grey=0, Coffee=3; Kvistra Black-with-cap=2, Black=3).
  - Erhalten blieben nur: deutsche body_html-Beschreibung, Steuer=aus (taxable:false), Bilder auf Shopify-CDN, published.
  - **ORDNA ist NICHT betroffen** (sauber: 54,95 €, 1 Variante „black" 56435483738452, deutscher Titel, inventory_policy continue).
- **Pläne sind inzwischen gewählt** (Aktionspreis 1 €/Monat bis 14.10.2026): NORDWOLKE + Kvistra = **Basic** (regulär 36 €). ORDNA = **Advanced** (regulär **384 €**/Monat!) → nach 14.10.2026 sehr teuer, ORDNA auf Basic runterstufen empfohlen.
- **Zahlungen: bei allen 3 Stores KEINE aktive Methode** — Shopify Payments „Setup abschließen", PayPal „Setup unvollständig".
- **Richtlinien: NORDWOLKE + Kvistra komplett LEER** (Widerruf/AGB/Versand/Kontakt/Impressum = „Keine Richtlinie festgelegt"); nur Datenschutz = Shopify-Auto. ORDNA befüllt. **Datenschutz bei allen 3 nur „Automatisiert"** (Shopify) → eigene DSGVO-Erklärung fehlt noch.
- **Passwortschutz: alle 3 noch „Opening soon"** (nicht live).
- **Rabattcodes KUSCHELDUO + LUNADUO existieren nicht** (Rabatte-Seite je Store leer) → 2er-Bundle-Buttons funktionieren noch nicht.
- ORDNA hat zusätzlich zur DSers-Mapping noch **App „Alidropify"** installiert → aufräumen (Doppel-Fulfillment-Risiko).

## ✅ REPARIERT 13.07.2026 (diese Session)
- **NORDWOLKE-Produkt gefixt** (pnucva-jn): Titel wieder deutsch, alle 5 Varianten 44,95 €, Streichpreis raus (0,00), Inventar-Verfolgung AUS (immer kaufbar). Optionswerte noch englisch (Navy/Black/Grey/Wine red/Coffee) – kosmetisch, egal fürs Funktionieren.
- **Kvistra-Produkt gefixt** (h9181x-jv): auf **1 saubere Variante** reduziert (Default Title, **56438491218260**), 34,95 €, Titel deutsch, Streichpreis raus, Inventar-Verfolgung AUS, Gewicht 0,3 kg.
- **NEUER ORDNA-Store `jn0udw-04`**: ORDNA-Produkt komplett neu angelegt (ID 10989791150423, Variante **54012517089623**, 54,95 €, Steuer aus, Inventar nicht verfolgt, 7 Bilder, deutsche Beschreibung+Tabelle, SEO gesetzt, veröffentlicht). User bestätigt: jn0udw-04 (jetzt `ordna-store`) ist DER ORDNA-Store. Der leere Duplikat-Store `tn7a3s-sa` („My Store 4") wurde am 13.07. **geschlossen** (Testphase gekündigt, kein Passwort nötig; Daten 2 Jahre bei Shopify, rückholbar) — existiert also nicht mehr.
- **Landingpages neu verdrahtet**: Kvistra→56438491218260; ORDNA→jn0udw-04 + 54012517089623 (auch Policy-Links); NORDWOLKE-Farbpicker auf neue 5 IDs. Keine toten IDs mehr.
- **Rabattcodes ERSTELLT**: KUSCHELDUO (10 €/2 Stück, NORDWOLKE) + LUNADUO (14 €/2 Stück, Kvistra) – beide aktiv, Bestellrabatt mit Mindestartikelmenge 2.
- **DSers-Überschreiben**: Ursache war manueller „Replace Product"-Push. Da Inventar-Verfolgung jetzt überall AUS ist, kann DSers-Auto-Sync die Kaufbarkeit nicht mehr kaputtmachen. **User darf in DSers NICHT erneut „Push to Shopify" klicken**, sonst Prei­se/Varianten wieder weg.
- **Richtlinien in ALLEN 3 Stores KOMPLETT** eingefügt + veröffentlicht (Impressum, Kontakt, Versand, Widerruf [14 Tage + 30-Tage-freiwillig], AGB [§1–10, Kleinunternehmer-§19-Klausel bei §3]). Personendaten: Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, bnjmn.business0@gmail.com, +49 1590 6809155. Marke im Impressum/Kontakt je Store: NORDWOLKE / Kvistra / MARLO·ORDNA. (Datenschutz überall weiter „Automatisiert" = Shopify-Auto.)
- **ORDNA-Store `jn0udw-04` fertig eingerichtet:** Store-Name → **ORDNA** (+ Telefon), Versandprofil Deutschland = nur **Kostenloser Versand (10-15 Werktage)** (Express 9,99 € gelöscht; EU-Zone-Auslandstarif inaktiv/egal, da nur DE-Markt).
- **Landingpage-Optimierung erledigt (alle 3):** JSON-LD Product-Schema (Rich Results, ohne Fake-Rating), `theme-color`, Hero-Bild `fetchpriority="high"`/`decoding="async"`. ORDNA zusätzlich: alle Bilder von alicdn-Hotlink auf **Shopify-CDN** umgestellt (nordwolke/lunalocks behalten alicdn, da alicdn→CDN-Zuordnung der umbenannten Dateien nicht sicher ist) + kaputten „Bekannt aus"-Platzhalter durch „Sicher bezahlen: PayPal · Klarna · Kreditkarte" ersetzt.
- **ALLE 3 LANDINGPAGES EDITORIAL NEU GEBAUT (13.07., User-Direktion „weg vom KI-Baukasten", freigegeben an NORDWOLKE):** immersiver Vollbild-Hero, Magazin-Kapitel (I·II·III alternierend Bild/Text), Vollbild-Zitat-Band, editorialer Detail-Trio, ruhige Kauf-Sektion. Raus: Marquee, Emoji, ✕/✓-Karten, animierte Fake-Statistiken. Je Marke EIGENE Schrift+Farbwelt (kein Template-Look): **NORDWOLKE** = Cormorant + Clay/Cocoa/Cream; **ORDNA** = Newsreader + Camel/Charcoal/Cream (nüchtern); **Kvistra** = Fraunces + Blush/Plum/Cream (soft-feminin). Gefixt: §19 statt „inkl. MwSt.", tote Footer-`#`-Links → echte Shopify-Policy-Links je Store, SEO-Titel + JSON-LD (ohne Fake-Rating). Funktionen erhalten (NORDWOLKE Farb-Picker, Kvistra LUNADUO-Bundle, Cart-Links).
- **13.07. Abend zusätzlich erledigt:** 30-Tage-Rückgabe → **14-Tage-Widerrufsrecht** in ALLEN 3 Landingpages + `shopify-richtlinien-texte.md` (Grund: User will kein freiwilliges 30-Tage-Recht; gesetzliche 14 Tage bleiben, inkl. Wertverlust-Klausel). **Pixel (Meta+TikTok) + DSGVO-Consent-Banner** in alle 3 Seiten eingebaut (Platzhalter META_PIXEL_ID/TIKTOK_PIXEL_ID; laden erst nach „Akzeptieren"; feuern InitiateCheckout beim Kauf-Klick). **Netlify-Deploy-Ordner** `netlify-deploy/01_nordwolke|02_ordna|03_kvistra/index.html`. **Alle 29 Produktbilder** heruntergeladen → `produktbilder/{NORDWOLKE_Hoodie,ORDNA_Tasche,Kvistra_Curls}`. Übersicht `00_START-HIER.md` angelegt.
- **Markennamen-Warnung (Websuche):** NORDWOLKE ↔ bestehende Marke **„Nordwolle"** (DE Kleidung, gleiche Klasse) = größtes Risiko; Kvistra ↔ „Kvistra" (Haar/Perücken); MARLO ↔ „The Row Marlo"-Tote. Vor Investment DPMA + EUIPO prüfen.
- **ERLEDIGT 13.07. (Chrome-Session): 30-Tage-Klausel komplett aus Shopify entfernt** in ALLEN 3 Stores — je **Widerruf** (Block „Freiwilliges verlängertes Rückgaberecht (30 Tage)" gelöscht, „Muster-Widerrufsformular" bleibt), **AGB §7** (Zusatzsatz „Darüber hinaus … 30 Tagen" gelöscht) und **Produktbeschreibung** („30 Tage Rückgaberecht" → „14 Tage Widerrufsrecht"). Alle 9 Bearbeitungen per Server-Reload/JSON verifiziert. Methode: Richtlinien-Modal = TinyMCE (`tinymce.activeEditor.getContent/setContent`); Produkt-Beschreibung = `</>`-Quellansicht (CodeMirror6, `document.querySelector('.cm-content').cmView.view.dispatch`). Strukturierte „Rückgabe-Regeln" zeigten schon 14 Tage.
- OPTIMIERUNG NOCH OFFEN (user-/inhaltsabhängig): **größter Hebel = eigene/kuratierte Produktfotos**; erfundene Bewertungen durch ECHTE ersetzen; nach Domainkauf `og:url` + `canonical`.
- **VERSAND = NUR DEUTSCHLAND (Update 14.07.):** Kvistra war kurz EU-weit (kostenlos) eingestellt, auf User-Wunsch wieder auf **DE-only** zurückgestellt — EU-Versandzone in Shopify **gelöscht**, nur noch Zone „Deutschland" (Kostenloser Versand, 10–15 Werktage). Grund: EU-weit zieht Extra-Pflichten (OSS ab 10.000 €, GPSR/EPR je Land). Versand-Richtlinie sagt eh „Wir liefern derzeit nach Deutschland". Gilt für alle 3 Stores (DE-Markt).
- **NORDWOLKE + ORDNA auf Kvistra-Standard gebracht (14.07.):** Landingpages beider Marken + Kvistra: Cookie-Banner freundlich umgeschrieben („Kurz zu Cookies", prominenter, Marken-Akzentfarbe), **Fake-Bewertungen entfernt** → ehrliches „Ehrlich statt erfunden"-Versprechen, Nav-Link „Stimmen"→„Versprechen", **GPSR-Block „Produktsicherheit"** eingefügt (alle 3: Verantwortlicher EU = Benjamin Nino Zänker + Produkt/Material + Sicherheitshinweise). Netlify-Kopien synchronisiert → **alle 3 Ordner neu deployen**. Shopify: **NORDWOLKE + ORDNA auf DE-only** gestellt (EU- + International-Zonen gelöscht; ORDNA-DE-Transportzeit 3–5→10–15 korrigiert). NOCH OFFEN für „startbereit wie Kvistra": eigenes Meta-Pixel je Marke (Events-Manager anlegen braucht User-ToS-Klick + Shopify-Custom-Pixel wie bei Kvistra) und Pixel-ID in die jeweilige LP. GPSR in Shopify-Produktbeschreibungen optional (LP deckt kundenseitig ab).
- **META-PIXEL (Kvistra) ERSTELLT + EINGETRAGEN (14.07.):** Datensatz „Kvistra" **ID `3605610142948985`** (CAPI an) im Events-Manager der Meta-Business-Suite (Business-ID 1391439959572545, Ad-Konto act=1354361946786269, FB-Seite asset 1165105800025918 — **Seite/Business als „Kvsitra" vertippt, sollte korrigiert werden**). Pixel-ID ersetzt Platzhalter `META='…'` in `landingpage-heatless-curls.html` + `netlify-deploy/03_kvistra/index.html`. **TikTok-Pixel weiter Platzhalter.** NORDWOLKE + ORDNA haben noch KEIN eigenes Pixel. ⚠️ Kvistra-Netlify-Seite muss **neu deployed** werden, damit der Pixel live ist. Kauf-Tracking im Checkout fehlt noch (Meta-Vertriebskanal in Shopify verbinden + Pixel „Kvistra" wählen).
- **Weiteres Projekt des Users (separat, bereits sauber):** `C:\Users\Burpe\Desktop\Arbeit\01_Firma\Webdesign` = Hundeschule **Dogmenti** (Berlin), 11 HTML-Seiten + css/js/img + `_build/`-Doku. Braucht kein Aufräumen.
- **Technik-Hinweis Richtlinien einfügen:** Zwischenablage-API blockiert (Doc not focused, weil User parallel im Chrome aktiv). Methode die funktioniert: Policy-Modal öffnen → in den Editor-Body klicken (Fokus prüfen!) → Text TIPPEN, lange Texte (Widerruf/AGB) in ~800-Zeichen-Stücken (sonst friert der Tab ein bzw. Tastatur triggert Admin-Shortcuts). Nach jedem Stück Fokus verifizieren.

## Stand: ERLEDIGT (13.07.2026)
- Alle 3 Produkte in Shopify angelegt/geprüft: Preise, **Steuer aus**, **Inventar nicht verfolgt** (immer kaufbar), Gewichte (0,7 / — / 0,3 kg), Bilder auf Shopify-CDN, in allen Kanälen **veröffentlicht**. Verifiziert via `admin.shopify.com/store/<handle>/products/<id>.json`.
- **Versand** je Store: nur „Kostenloser Versand · 10–15 Werktage" (Express & €5,99-Optionen gelöscht).
- **Landingpages** verdrahtet mit echten Varianten-IDs + Store-URLs; CRO-Ausbau (Sticky-Kaufleiste mobil, Mid-CTAs, Galerie, Zahlarten-Pills, OG-Meta-Tags, Farb-Picker, Bundles). Reveal-Animation über `.js`-Klasse abgesichert.
- **SEO** aller 3 Produkte: Seitentitel ≤60 + Meta-Beschreibung ≤160 gesetzt.
- **ORDNA-Store (marlo-ordna):** Richtlinien komplett befüllt, DSers-gemappt.
- **DSers:** mit allen 3 Stores verbunden; **alle 3 Produkte gemappt** (ORDNA, NORDWOLKE, Kvistra – Lieferant zugeordnet). Offen nur noch: AliExpress-Account in DSers verbinden für Auto-Bestellung (User-Login).

## Stand: OFFEN — nur der User kann das (Login/Zahlung/Recht)
1. **Plan wählen + Passwortschutz aus** (je Store; Store steht auf „Opening soon").
2. **Zahlungen:** Shopify Payments (Ausweis+Bank) + PayPal (je Store).
3. **Richtlinien in NORDWOLKE + Kvistra einfügen** — Texte in `shopify-richtlinien-texte.md` (personengebunden, für alle Stores gleich; nur Markenname im Impressum tauschen). NUR AGB-Automatik von Shopify NICHT nutzen (US-Terms, DE-untauglich).
4. **Rabattcodes** KUSCHELDUO / LUNADUO anlegen.
5. **DSers-Mapping: ERLEDIGT** (alle 3 Produkte gemappt).
6. **Auto-Bestellen** braucht noch AliExpress-Account in DSers verbunden (Setting→Account→Link AliExpress) — User-Login. Bis dahin manuell fulfillen.
7. **Landingpages hosten** (Cloudflare Pages/Netlify) + Domains kaufen/verbinden.
8. **Erfundene Bewertungen/„Bekannt aus" ersetzen** (Abmahnrisiko) — aktuell noch Platzhalter.
9. **Gewerbe anmelden · LUCID/Verpackungsregister · GPSR (EU-Verantwortlicher) · USt-IdNr. beantragen.** Gewerbe-Text-Vorschlag steht in der Historie; Details in `SHOPIFY-SETUP.md`.
10. Noch offen aus CRO-Audit: Meta-/TikTok-Pixel + Consent-Banner (braucht Pixel-IDs vom User).

## ⭐ NEU 15.07.: MULTIPAGE-MARKEN-WEBSITES (ersetzen die alten Einzel-Landingpages)
User-Direktion: „echte Marken-Website wie bekannte DTC-Marken, jedes Produkt eigene Seite (= Ad-Landingpage), neutrale Startseite, Platzhalter-Fotos bis echte da sind, WOW/teure-Marke-Optik, nicht nach KI aussehen." Umgesetzt als **3 eigenständige Multipage-Sites in Ordnern**:
- **`Ordvik/`** — brand.css (Newsreader + Camel/Charcoal/Cream) · index.html (neutrale Startseite: Bild-Hero, Statement, Produkt-Raster, Zitat-Band, Spotlight, Werte, Story, CTA-Band) · **organizer-tasche.html** (echt, Buy→ordna-store cart 54012517089623) · packwuerfel/kabel-organizer/kulturbeutel.html (Platzhalter, „bald verfügbar").
- **`Mysvik/`** — brand.css (Cormorant + Cocoa/Clay) · index.html · **blanket-hoodie.html** (echt, Farb-Picker 5 Varianten pnucva-jn + KUSCHELDUO-Bundle) · kuscheldecke/nackenkissen/kuschelsocken.html (Platzhalter).
- **`Kvistra/`** — brand.css (Fraunces + Plum/Rose) · index.html · **heatless-curls.html** (echt, LUNADUO-Bundle, kvistra cart 56438491218260) · satin-kissenbezug/scrunchie-set.html (Platzhalter).
- Muster: geteiltes `brand.css` je Marke (gleiche Struktur, andere Palette/Serif). PDP-Template: Galerie(Thumbs klickbar)+Kaufpanel → Feature-Reihen → Specs-Tabelle → FAQ → GPSR (nur echte Produkte) → Cross-Sell → Footer → mobile Buybar. Platzhalter-Fotos = `.ph` CSS-Kacheln (kein externes Bild).
- **Freie Bilder (Pexels-Lizenz, geprüft kein Fremd-Branding):** Ordvik Hero `images.pexels.com/photos/8933565` (Koffer), Story `/30047570` (Schreibtisch); Mysvik Hero `/5427050` (Frau+Kerze), Story `/37023129` (Weinrot-Kissen). VERWORFEN: `/2433862` (sichtbar „LONGCHAMP"). Kvistra nutzt echte alicdn-Produktfotos.
- **Alle internen Links verifiziert** (17 Dateien, keine toten Links). Buy-Links→Shopify-Cart mit korrekten Varianten-IDs + Bundle-Discounts.
- **Cookie-Consent + Pixel: ERLEDIGT 15.07.** — je Marke ein `consent.js` (injiziert das DSGVO-Banner `.cookiebar`, lädt Meta/TikTok-Pixel ERST nach „Akzeptieren", feuert InitiateCheckout bei Cart-Klick), auf allen 14 Seiten via `<script src="consent.js" defer>` verlinkt; `.cookiebar`-CSS in jeder brand.css. **ALLE 3 haben jetzt echte Meta-Pixel in consent.js (15.07. angelegt):** Kvistra `3605610142948985`, Mysvik `1266409428757505`, Ordvik `1695156551761856` (alle im Events-Manager, Business 1391439959572545). TikTok überall noch Platzhalter. ⚠️ Alle 3 Netlify-Ordner müssen neu deployed werden, damit die Pixel live sind (nur User – Datei-Upload). Kauf-Tracking im Checkout braucht noch Shopify↔Meta-Vertriebskanal je Store (nur Kvistra verbunden).
- **NOCH OFFEN vor Live:** (1) Platzhalter-Produktseiten durch echte Produkte/Fotos ersetzen; (2) ✅ Meta-Pixel für Ordvik + Mysvik ERLEDIGT 15.07. (in consent.js eingetragen, siehe oben); (3) je Marke den **`website/`-Unterordner** als eine Netlify-Site hosten → Domain (ordvik.de/mysvik.de/kvistra.de); (4) alte `landingpage-Ordvik/Mysvik/Kvistra.html` (Flat, im Hauptordner) sind überholt → löschbar.

## ⭐ NEU: MYSVIK-SORTIMENT ERWEITERT — 4 neue Produkte (Cozy-Homewear-Linie)
Store bleibt **Mysvik = `pnucva-jn`** (Shopify-Anzeigename intern noch „NORDWOLKE" — kosmetisch, später umbenennen). Alle neuen Produkte: **Einzelvariante, Steuer aus (taxable:false), Inventar NICHT verfolgt (immer kaufbar), 6 echte AliExpress-Bilder auf Shopify hochgeladen, aktiv/veröffentlicht.** Varianten-Achse (Farbe/Größe) läuft als **Warenkorb-Eigenschaft** (nicht als echte Shopify-Variante) → Cart-Link-Format `pnucva-jn.myshopify.com/cart/add?id=<VAR>&quantity=1&properties[Farbe|Größe]=<Wert>`. DSers NICHT erneut pushen.

| Produkt (Marken-/PDP-Name) | Shopify-Titel | Produkt-ID | Varianten-ID | VK | AliExpress-Item | Normal-EK (kein Sale) | PDP-Datei | Auswahl |
|---|---|---|---|---|---|---|---|---|
| **Cloud-Hausschuhe** | Cloud-Hausschuhe – warme Plüsch-Hausschuhe … | 15873722483032 | **57708830032216** | 34,95 € | 1005009825188647 | ~10 € | `Mysvik/website/hausschuhe.html` | Größe 36/37–46/47 |
| **Winterhaut** (Thermo-Leggings) | Thermo-Fleece-Leggings – innen weich gefüttert, blickdicht | 15873740013912 | **57708978536792** | 24,95 € | 1005010530039540 | 6,18 € | `Mysvik/website/thermo-leggings.html` | Farbe (8: Schwarz/Grau/Marineblau/Dunkelgrün/Weinrot/Kaffee/Beige/Lila) |
| **Feierabend** (Plüsch-Pyjama-Set) | Feierabend Plüsch-Pyjama-Set – Korallfleece … | 15873745584472 | **57709022642520** | 49,95 € | 1005009806971074 | 21,18 € | `Mysvik/website/pluesch-pyjama.html` | Farbe (6: Rosa/Lila/Grau/Creme/Camel/Blau), Einheitsgröße |
| **Streiflicht** (Satin-Pyjama-Set) | Streiflicht Satin-Pyjama-Set gestreift … | 15873747878232 | **57709026279768** | 39,95 € | 1005010305227705 | 16,79 € | `Mysvik/website/satin-pyjama.html` | Größe S/M/L/XL |

- **Startseite `Mysvik/website/index.html`**: 5 echte Produkte im Raster (Hoodie, Hausschuhe, Leggings, Feierabend, Streiflicht) + 3 Platzhalter (Kuscheldecke/Nackenkissen/Kuschelsocken „bald").
- **Auto-Rabatt „Winter-Duo"** (Shopify Rabatte, `pnucva-jn`): automatischer „Kaufe 1, erhalte 1 zu 40 % Rabatt" auf die Thermo-Leggings = ~10 € ab 2 Paar. Kein Code nötig. Leggings-PDP bewirbt das („ab 2 Paar automatisch 10 € ab").
- **Alle Texte** (Namen Winterhaut/Feierabend/Streiflicht, Hero/Features/FAQ/Specs) stammen aus einem Copy-Workflow mit Anti-KI-Floskel-Kritikpass → bewusst menschlich/ehrlich, kein Fake-Proof.
- **Technik-Trick Bild-Upload (funktioniert):** im Shopify-Produkt-Tab per JS die alicdn-Bilder `fetch`→`File` (alicdn liefert webp, wird akzeptiert), shadow-DOM-durchsuchend das `input[type=file]` finden, `DataTransfer` setzen, `change`+`input` dispatchen → Bilder erscheinen, dann speichern. REST-PUT auf `/…/variants/<id>.json` scheitert an CSRF → UI nutzen. Preis-Feld: triple-click → tippen → **Tab** (sonst greift Save den alten Wert).
- **OFFEN vor Live (wie bei den anderen):** Netlify-Redeploy des Ordners `Mysvik/website/` (nur User – Datei-Upload); eigenes Meta-Pixel für Mysvik in `Mysvik/website/consent.js` (Platzhalter `META_PIXEL_ID`); Passwortschutz/Zahlungen/Plan store-weit.
- **Sourcing-Status:** AliExpress-**Suchseiten laden im echten Chrome** (kein CAPTCHA bei `www.aliexpress.com/w/wholesale-…`) → autonomes Weitersuchen für Mysvik möglich. Angebotspreise (Urlaubs-Sale) enden 19.7. → immer mit **Normalpreis** rechnen.

## 📦 ORDVIK — eigener Unterordner mit eigener Doku (19.07.2026)
`Ordvik/` ist jetzt **in sich abgeschlossen** und hat eine **eigene `CLAUDE.md` + `00_LAUNCH-CHECKLISTE.md`**. Neue Struktur (anders als die Schwestermarken):
`10_MARKEN/Ordvik/website/` (die HTML-Site → **nur dieser Unterordner** geht zu Netlify) · `10_MARKEN/Ordvik/_Doku/` · `Ordvik/produktbilder/` · `10_MARKEN/Ordvik/CLAUDE.md` · `Ordvik/00_LAUNCH-CHECKLISTE.md`.
➡️ **Für Ordvik-Arbeit ist `10_MARKEN/Ordvik/CLAUDE.md` die Quelle der Wahrheit** (dort stehen alle IDs, Blocker, Launch-Liste). Der Abschnitt unten bleibt als Kurzüberblick; Dateipfade `Ordvik/x.html` liegen jetzt unter `10_MARKEN/Ordvik/website/x.html`.

## ⭐ ORDVIK-SORTIMENT (Details siehe `10_MARKEN/Ordvik/CLAUDE.md`)
Store **Ordvik = `ordna-store`** (Shopify-Anzeigename schon „Ordvik"). Alle neuen: Einzelvariante, Steuer aus, Inventar NICHT verfolgt, 6 echte Bilder hochgeladen, aktiv. Farbe als **Warenkorb-Eigenschaft** (Cart-Link `ordna-store.myshopify.com/cart/add?id=<VAR>&quantity=1&properties[Farbe]=<Wert>`). Dupliziert vom Organizer-Tasche-Produkt (10989791150423). **Picker-CSS (`.sizepick/.sizelabel/.sizehint`) wurde zu `Ordvik/brand.css` hinzugefügt** (hatte es vorher nicht).

| Produkt | Shopify-Titel | Produkt-ID | Varianten-ID | VK | AliExpress-Item | Normal-EK | PDP-Datei | Farben |
|---|---|---|---|---|---|---|---|---|
| **Organizer-Tasche** (Bestand) | Ordvik Organizer-Tasche – 15 Fächer … | 10989791150423 | **54012517089623** | 54,95 € | 1005011812226310 | ~24,70 € | `Ordvik/organizer-tasche.html` | Schwarz (Einzelbutton) |
| **Packwürfel-Set** | Ordvik Packwürfel-Set – 4-teilig, Kompression … | 10991521431895 | **54019063710039** | 34,95 € | 1005008530707168 | 7,49 € | `Ordvik/packwuerfel.html` | Grau/Beige/Rosé/Blau |
| **Kabel-Organizer** | Ordvik Kabel-Organizer – Tech-Tasche, doppellagig | 10991525921111 | **54019075735895** | 22,95 € | 1005006648158094 | 11,85 € | `Ordvik/kabel-organizer.html` | Schwarz/Grau/Blau |
| **Kulturbeutel** | Ordvik Kulturbeutel – hängend, wasserdicht, mit Haken | 10991530672471 | **54019084714327** | 29,95 € | 1005005281703085 | 4,89 € | `Ordvik/kulturbeutel.html` | Grau/Dunkelblau/Schwarz |

- **Startseite `Ordvik/index.html`**: alle 4 Produkte als echte Kacheln (Organizer-Tasche Bestseller + 3 „Neu"). Cross-Sells auf organizer-tasche.html auf real umgestellt.
- **Alle Normalpreise stabil (KEIN Sale-Abhängigkeit)** — geprüft. Packwürfel/Kulturbeutel „Bester Preis in ähnlichen Angeboten" (kein Streichpreis), Kabel-Organizer Normal 11,85 €. Verworfen: Plüsch-Wärmflasche (Normal 30 € oder Cartoon/IP), Cartoon-Socken.

## ⚠️ META-ADS / PIXEL — Grenze
Meta-Ads *schalten* (Geld) und die OAuth-Verbindung Shopify↔Meta-Vertriebskanal macht der Assistent NICHT (Sicherheitsgrenze). **ERLEDIGT 15.07.: alle 3 Datensätze/Pixel im Events-Manager angelegt** (Web-Datenquelle, unter den bereits akzeptierten Meta-Business-Tools-ToS): Kvistra `3605610142948985`, Mysvik `1266409428757505`, Ordvik `1695156551761856` — alle in der jeweiligen `consent.js` eingetragen. Offen (User-Sache): Shopify↔Meta-Vertriebskanal je Store verbinden (OAuth) für Checkout-Conversions, Zahlung im Werbekonto, Kampagnen schalten/veröffentlichen. Ad-Konto act=1354361946786269, Business 1391439959572545. Startpaket + Anzeigentexte: `00_FIRMA/40_Wissen/meta-ads-playbook.md`.

## ⭐ NEU 15.07. Abend: META BUSINESS-PORTFOLIO konsolidiert
- **Problem gefunden:** User hatte **3 getrennte Business-Portfolios** angelegt (eins pro Marke, falsch): „Kvsitra" (mit den 3 Pixeln + FB-Seite + 2 Personen), „Misvik" (leer, ID 1560162722179663), „Ordvik" (leer, ID 2036028893673298). Richtig ist **EIN** Portfolio-Dach mit den Marken als Assets darin.
- **Erledigt:** Das Keeper-Portfolio (ID `1391439959572545`, hält alle 3 Pixel) von „Kvsitra" → **„Zänker E-Commerce"** umbenannt (User-Wahl: neutraler Dach-Name). Die 2 leeren Duplikate (Misvik + Ordvik) nach Prüfung (keine Pixel/Seiten/Konten) **zur Löschung vorgemerkt** (Meta: endgültig nach 24 h, im Fenster rückgängig).
- **Struktur jetzt korrekt:** 1 Portfolio „Zänker E-Commerce" mit 3 Pixeln (Kvistra/Mysvik/Ordvik). **Noch offen (User-Sache, Identität/Zahlung/Login = Grenze):** je Marke eigene FB-Seite (aktuell nur Kvistra-Seite; die öffentliche Seite ggf. noch „Kvsitra"-Tippfehler → prüfen), Instagram verknüpfen, 1 Werbekonto + Zahlung, Katalog je Marke (Shopify-Feed), Business-Verifizierung, Lyftra-Pixel (erst wenn Lyftra-Store existiert).

## ⭐ NEU: KVISTRA-SORTIMENT ERWEITERT — 2 neue Produkte (jetzt 3 echte Produkte)
Store **Kvistra = `kvistra`** (Anzeigename „Kvistra", Meta-Vertriebskanal „Facebook & Instagram" verbunden → veröffentlicht auf 4 Kanälen, Pixel `3605610142948985` bereits in `Kvistra/website/consent.js`). Dupliziert vom Heatless-Curls-Produkt (15605446607188). Alle: Steuer aus, Inventar aus, 6 Bilder, aktiv. Picker-CSS zu `Kvistra/website/brand.css` hinzugefügt.

| Produkt | Shopify-Titel | Produkt-ID | Varianten-ID | VK | AliExpress-Item | Normal-EK | PDP-Datei | Auswahl |
|---|---|---|---|---|---|---|---|---|
| **Heatless Curls Set** (Bestand) | Kvistra Heatless Curls Set … | 15605446607188 | **56438491218260** | 34,95 € | 1005010653434379 | ~4–6 € | `Kvistra/website/heatless-curls.html` | Einzelvariante |
| **Satin-Kissenbezug** (2er) | Kvistra Satin-Kissenbezug – 2er-Set … | 15612605825364 | **56460949160276** | 19,95 € | 1005011874091578 | ~7,73 €/2er | `Kvistra/website/satin-kissenbezug.html` | Farbe (6: Rosé/Weinrot/Champagner/Weiß/Dunkelgrau/Schwarz) |
| **Satin-Scrunchie-Set** (5er) | Kvistra Satin-Scrunchie-Set – 5 Stück … | 15612686926164 | **56461465649492** | 12,95 € | 1005006826658183 | ~1,60 € | `Kvistra/website/scrunchie-set.html` | Einzelvariante (Set, direkter Kauf) |

- **Startseite `Kvistra/website/index.html`**: 3 echte Kacheln (Curls Bestseller + 2 „Neu"). Cross-Sells auf real umgestellt. Scrunchie-Set = koordiniertes Set → **kein Picker**, direkter Cart-Link `kvistra.myshopify.com/cart/56461465649492:1` (im DSers B-5PCS fulfillen). Kissenbezug-Größe ehrlich als ca. 50×75 cm (passt 40×80) angegeben — Retour-Hinweis wegen deutscher Kissengrößen.

## GESAMT-STAND nach dieser Session (alle IDs verifiziert)
**Mysvik `pnucva-jn`:** 5 echte Produkte (Hoodie, Cloud-Hausschuhe, Winterhaut-Leggings, Feierabend-Pyjama, Streiflicht-Pyjama). **Ordvik `ordna-store`:** 4 (Organizer-Tasche, Packwürfel, Kabel-Organizer, Kulturbeutel) — *eigene Doku in `10_MARKEN/Ordvik/CLAUDE.md`*. **Kvistra `kvistra`:** 3 (Heatless Curls, Satin-Kissenbezug, Scrunchie-Set). Alle neuen Produkte: Steuer aus · Inventar aus · echte alicdn-Bilder in Shopify · deutsche Editorial-Copy (Anti-KI-Kritikpass) · Farb-/Größen-Picker als Warenkorb-Eigenschaft (außer Scrunchie = Direktkauf) · GPSR · consent.js. **Offen vor Live (User):** Netlify-Redeploy aller 3 Ordner · AliExpress-in-DSers verbinden (Auto-Fulfillment) · Passwortschutz/Zahlung/Plan store-weit.

## ⚠️ DSers KAPUTTER STORE — DIAGNOSE (15.07. Abend, User bat um Fix)
- **Der „kaputte Store" = `idgfpn-54` (Shopify-Handle `marlo-ordna`)** — das **ur-alte/verwaiste ORDNA-Store**. In DSers unter Verwaltung der Anwendungen → Shopify gelistet als **„Nicht Verbunden"** (rot). Die 2 aktiven Stores dort: **`pnucva-jn`** (Mysvik, Verbunden) + **`h9181x-jv`** (Domain `kvistra.myshopify.com` = Kvistra, Verbunden). **Der aktive Ordvik-Store `ordna-store` ist in DSers GAR NICHT verbunden** → deshalb wirkt Ordvik „kaputt".
- **ROOT CAUSE warum sich `idgfpn-54` nicht entfernen lässt:** Der zugrunde liegende Shopify-Store `marlo-ordna` ist **eingefroren — „Dein Plan wurde gekündigt"** (war der teure **Advanced-Plan, 384 €/Monat**, gekündigt; Shopify hält Daten 2 Jahre). DSers' „Diesen Shop löschen → DISCONNECT" läuft durch (zeigt „Thank you for feedback") aber der Store **bleibt in der Liste** — DSers kann die App-Token-Rücknahme auf dem eingefrorenen Shopify-Store nicht abschließen. **2× sauber versucht, beide Male nicht entfernt.**
- **Folge:** DSers-Free-Plan erlaubt **max. 3 Stores**; die 3 Slots sind belegt (idgfpn-54 [tot] + pnucva-jn + kvistra). „+ Stores hinzufügen" für `ordna-store` löst die **Bezahlschranke** aus (Advanced 19,90 $/Mo). **Ich zahle/upgrade NICHT** und reaktiviere den 384-€-Store NICHT.
- **User-Optionen zum Fix (eine davon nötig):** (a) **DSers-Support** kontaktieren → den eingefrorenen `marlo-ordna`/`idgfpn-54`-Store aus dem DSers-Konto zwangsentfernen lassen → danach `ordna-store` hinzufügen; ODER (b) DSers-Plan upgraden (kostet); ODER (c) den frozen Shopify-Store `marlo-ordna` gar nicht mehr anfassen und Ordvik-Bestellungen bis dahin **manuell** fulfillen.
- **DSers-Settings geprüft/OK:** Produkteinstellungen → Automatische Preisaktualisierung = **„Nichts tun"** (schützt unsere VK-Preise, WICHTIG dass das so bleibt). Versandoptionen → **Germany = AliExpress Standard Shipping (~14 Tage, ~6,79 $, getrackt)** ✓. AliExpress-Konto in DSers weiterhin **NICHT verbunden** („+ Konten hinzufügen") → Auto-Fulfillment erst nach User-Login möglich.

## ⭐ NEU 15.07. Abend: META-PIXEL alle 3 fertig + DSers-Status
- **META-PIXEL für ALLE 3 Marken erstellt + eingetragen (15.07.):** Kvistra `3605610142948985` (Bestand), **Mysvik `1266409428757505`** (neu), **Ordvik `1695156551761856`** (neu) — je im Events-Manager (Business 1391439959572545) als Web-Datenquelle angelegt (unter bereits akzeptierten Meta-Business-Tools-ToS), Pixel-ID in die jeweilige `consent.js` eingetragen (Platzhalter ersetzt). **TikTok überall noch Platzhalter.** ⚠️ Damit die neuen Pixel live feuern: **alle 3 Netlify-Ordner neu deployen**. Checkout-Kauf-Tracking braucht zusätzlich Shopify↔Meta-Vertriebskanal je Store (nur Kvistra verbunden) — OAuth = User-Schritt. Ads schalten/Zahlung = User (Sicherheitsgrenze).
- **DSers-Status neue Produkte (15.07.):** Die **4 neuen Mysvik-Produkte in DSers importiert** (Hausschuhe, Leggings, Feierabend, Streiflicht — via „Import Products from Shopify", per-Zeilen-Icon; stehen jetzt in „Meine Produkte", Tab „Unmapped"). **Lieferanten-Mapping der neuen Produkte NICHT abgeschlossen** (bewusst gestoppt): (1) DSers „Lieferant per AliExpress-Link importieren" erzwingt die **DSers-Chrome-Extension** (Install = User-Entscheidung, mache ich nicht autonom); (2) über DSers-Empfehlungsliste ist das exakte Item zwar wählbar (Cloud-Hausschuhe-Supplier `1005009825188647` gefunden+gewählt), aber der **Basic-Mapping-Speichern** blockt bei Produkten mit 2 AliExpress-Achsen (Farbe+Größe) auf einer nicht per Automation lösbaren Varianten-Pflichtauswahl; Advanced-Mapping-Panel öffnet die Supplier-Auswahl nicht sauber. **Wichtig:** Mapping ist ohnehin erst nutzbar, wenn der User **AliExpress-Account in DSers verbindet** (Setting→Account→Link AliExpress, User-Login) — bis dahin wird eh manuell gefulfillt, und Farbe/Größe (Warenkorb-Eigenschaft) muss pro Bestellung sowieso manuell in DSers gewählt werden. **Ordvik (3) + Kvistra (2) neue Produkte noch nicht in DSers importiert** (gleiche Mapping-Hürde). Empfehlung: User installiert DSers-Extension → dann Lieferanten per Link mappen, ODER manuell pro Bestellung fulfillen.

## ⛔ LYFTRA AUFGELÖST (22.07.2026) — Produkte zu Ordvik, Ordner gelöscht
**Die Marke Lyftra gibt es nicht mehr.** Zwei Gründe:

**1. Der Name ist markenrechtlich belastet.** Prüfung am 22.07. (Bericht: `10_MARKEN/Ordvik/research/namenspruefung-lyftra.md`): „Lyftra" selbst ist frei, aber **`EUTM 019340040 „LIFTA"` (Lifta Oy) deckt Klasse 18 „Bags; Backpacks" und Klasse 35 „Online retail services relating to luggage"** ab — wortwörtlich das Geschäftsmodell. Eintragung 2026 → Benutzungsschonfrist bis 2031, Nichtbenutzungseinrede gesperrt. Dazu `EUTM 011409794 „LOFTRA"` (Hans Rix, Kiel, Kl. 18 Rucksäcke), ein Buchstabe Abstand, deutscher Inhaber mit Abmahnhistorie.

**2. Zusammenlegen war ohnehin richtig.** Drei von vier Ordvik-Produkten sind Reiseprodukte. Fünf Marken mit null Verkäufen sind vier zu viel.

➡️ **Die 7 Lyftra-Produktseiten sind jetzt in `10_MARKEN/Ordvik/website/`** — alle als **„Bald verfügbar"**, weil keines eine Shopify-Varianten-ID, Fotos oder einen bestätigten Lieferanten hatte. Kofferwaage, Vakuumpumpe und Vakuum-Rucksack zusätzlich wegen Elektro/WEEE gesperrt.
Backup des alten Ordners: `_backup_ordvik/Lyftra_vor-import_*`.
⚠️ **Ordvik bleibt der Markenname** — er ist der einzige weltweit geprüft saubere im Portfolio (0 Treffer, TMview 19.07.).

<details><summary>Historisch: wie Lyftra ursprünglich gebaut war (aufklappen)</summary>

## ⭐ NEU 15.07.: 4. MARKE „LYFTRA" — Reise-/Platzspar-Shop komplett gebaut
Auf User-Wunsch („neue Website für praktische Reiseprodukte, Vakuum-Beutel/Koffer/Rucksack + mehr, modern"). Produktauswahl aus Research-Workflow (42 Kandidaten). **Ordner `Lyftra/`** (Site in `Lyftra/website/`) = eigenständige Multipage-Site im Stil der Schwestern, aber **bewusst andere Identität: Sans-Serif (Space Grotesk + Inter), kühl-nordische Palette (Ink-Navy/Ice-Blue/Frost-Teal, KEINE Erdtöne)**, Tagline „Pack leichter. Reise weiter."
- **8 Seiten gebaut, alle internen Links geprüft (keine toten):** `index.html` (Marken-Startseite) + 7 PDPs: `vakuum-reisebeutel.html` (24,95 €, Hero), `vakuum-koffer.html` (ab 119,95 €, Größen-Picker Kabine/M/L), `vakuum-rucksack.html` (59,95 €, Farb-Picker), `vakuumpumpe.html` (22,95 €, Keystone-Upsell), `bordtasche.html` (34,95 €, Untersitz 40×20×25 Ryanair-Hook), `faltbare-reisetasche.html` (27,95 €), `kofferwaage.html` (16,95 €, Order-Bump). Plus `brand.css`, `app.js`, `consent.js`.
- **Alle PDPs komplett:** Galerie (Platzhalter `.ph`), Kaufpanel, Feature-Reihen, Specs-Tabelle, FAQ, GPSR (EU-Verantwortlicher B. N. Zänker), Cross-Sell, Footer (Policy-Links → `lyftra.myshopify.com/...`), mobile Buybar, JSON-LD Product-Schema (ohne Fake-Rating), Cookie-Consent. Farb-/Größen-Picker = Warenkorb-Eigenschaft.
- **⚠️ Bewusst mit Platzhaltern (es gibt noch KEINEN Lyftra-Shopify-Store!):** Kauf-Links = `lyftra.myshopify.com/cart/VARIANTE:1` (Platzhalter `VARIANTE`), Produktfotos = `.ph`-Kacheln („Produktfoto folgt"), Meta-Pixel = `META_PIXEL_ID`. **Go-Live-Fahrplan + AliExpress-Suchbegriffe je Produkt + EK: `Lyftra/00_LYFTRA-LAUNCH.md`.** Offen (User): Store „lyftra" anlegen → 7 Produkte + Bilder → `VARIANTE` ersetzen → Pixel → Richtlinien → Netlify+Domain (lyftra.de) → DPMA/EUIPO prüfen.
- **Research-Ergebnis** (auch für bestehende Marken nutzbar, z. B. Schmuck-Reiseorganizer → Kvistra/Ordvik; RFID-Doku-Organizer → Ordvik): `00_FIRMA/40_Wissen/produkt-research.md`.

</details>

## 🔒 FOKUWA — 5. Marke, eigenes Projekt, NICHT bearbeiten
`Fokuwa/` = Fokus-/Produktivitätsprodukte (Ohrstöpsel, Timer-Lockboxen, Pomodoro-Würfel). Claim „Dein Kopf gehört dir.", Palette Tannengrün `#2E3D34` / Gold `#C4995B` / Creme `#F3F1EB`, eigenes 14-teiliges Brand-Kit, Domain fokuwa.de, Gewerbe + LUCID bereits erledigt.
➡️ **Quelle der Wahrheit: `Fokuwa/BRIEFING.md` + `Fokuwa/TODO.md`** — dort läuft eine eigene Session mit eigenem Phasen-Prozess.
⚠️ **User-Anweisung (19.07.): Fokuwa NICHT bearbeiten.** Lesen zum Abschauen ist ausdrücklich erwünscht (Brand-Kit-Aufbau, Modellcode-System FW-XX01, Charge-als-JJMM, Phasen-/DoD-Doku) — schreiben nicht.
**Reihenfolge:** Fokuwa hängt am WEEE-Stichtag (Elektro). **Ordvik hat diese Abhängigkeit nicht** (Taschen) → **Ordvik geht zuerst live, bewusst als Lernprojekt**, damit die Fehler nicht bei Fokuwa passieren.

## Projekt-Dateien

### ⚠️ EINHEITLICHE ORDNER-STRUKTUR (19.07.2026) — HTML liegt jetzt in `website/`
Jede Marke hat denselben Aufbau: **`<Marke>/website/`** = die HTML-Site, alles andere (Doku, Bilder, Checklisten) liegt **daneben**, nicht darin.
```
10_MARKEN/Mysvik/website/   10_MARKEN/Kvistra/website/   10_MARKEN/Ordvik/website/
```
**Grund:** Beim Netlify-Deploy wird ein Ordner hochgeladen und **alles darin ist danach öffentlich abrufbar**. Lägen Doku/Notizen neben der `index.html`, wären Einkaufspreise, Lieferanten-IDs und interne Vermerke unter `marke.de/CLAUDE.md` für jeden lesbar. **→ Zu Netlify gehört immer NUR der `website/`-Unterordner.**
Beim Anlegen neuer Marken/Seiten diese Struktur beibehalten. Interne Links der Seiten sind flache Geschwister-Links (`brand.css`, `index.html#shop`) und funktionieren unverändert, solange die Web-Dateien zusammen bleiben.

- `Mysvik/` · `Kvistra/` · **`Lyftra/`** (Reise-Shop) — die Multipage-Websites (Site jeweils in `website/`). ⭐
- **`Ordvik/`** — eigener, sortierter Projektordner mit **eigener `CLAUDE.md` + Launch-Checkliste**; Site in `10_MARKEN/Ordvik/website/`, dazu `10_MARKEN/Ordvik/_Doku/` + `Ordvik/produktbilder/`. **Für Ordvik-Arbeit gilt `10_MARKEN/Ordvik/CLAUDE.md`.** ⭐
- `Lyftra/00_LYFTRA-LAUNCH.md` — Go-Live-Fahrplan (liegt bewusst außerhalb von `website/`, enthält EK-Preise).
- **`00_FIRMA/`** — alles Firmenweite: Cockpit, Stammdaten, Fristen, Konten, Arbeitsregeln, Rechtstext-Master, Finanzen, Anleitungen (`40_Wissen/`), Vorlagen, `deploy.ps1`. **Einstieg: `00_FIRMA/00_COCKPIT.md`.**
- **`Fokuwa/`** — 5. Marke, eigenständiges Projekt mit eigener Doku. **Nicht bearbeiten** (siehe Abschnitt oben). 🔒
- `99_ARCHIV/` — Überholtes, nichts Aktives.
- **Aufgeräumt 19.07.:** Wurzelverzeichnis enthält nur noch Ordner + `CLAUDE.md`. Entfernt wurden: `_Archiv/` (alte Flat-Landingpages, durch die Multipage-Sites ersetzt), `_Doku/` (Inhalte nach `00_FIRMA/` verschoben) und `produktbilder/` (Lieferantenbilder liegen jetzt bei den Marken unter `<Marke>/assets/lieferantenbilder/`, die ORDNA-Kopie war eine exakte Dublette). Backup vor dem Aufräumen: `..\2026-07-19_vor-aufraeumen_07-Dropshipping.zip`. Master-Übersicht des Arbeitsordners: `..\00_UEBERSICHT.md`.

## Technik-Hinweise (Zeit sparen)
- **AliExpress:** Suchseiten blocken Bots (CAPTCHA). Produktseiten gehen im echten Chrome (claude-in-chrome). WebFetch nur auf `www.aliexpress.com/w/wholesale-…`.
- **Shopify-Login:** Nur Store bereits im Chrome eingeloggt (Konto bnjmn.business0). Passwörter darf ich nicht eingeben.
- **Bilder in Shopify hochladen** (file_upload akzeptiert nur Session-Dateien): im Seiten-JS alicdn-Bilder per `fetch`→Blob→File holen, in `DataTransfer` (`dt.items.add`) legen, `drop`-Event auf `.Polaris-DropZone` dispatchen.
- **Varianten-ID Single-Variant-Produkt:** `<store>.myshopify.com/admin/products/<id>.json` im Tab öffnen (liefert JSON mit `variants[].id`).
- **⚠️ Richtlinien-Editor (Einstellungen → Richtlinien): Shopify speichert den Stand des letzten TASTATUR-Events, nicht das Live-DOM.** Der TinyMCE liegt im Iframe `#rte-uplift-<TYP>_ifr` (`f.contentDocument.querySelector('[contenteditable=true]')`). Absätze per DOM einzufügen geht, aber „Speichern" bleibt grau und der Text ginge verloren. **Reihenfolge, die funktioniert:** DOM-Änderung → in den Editor klicken → ein Zeichen tippen → **BackSpace** → erst dann speichern. Der letzte Tastendruck muss den *fertigen* Text sehen. Wer stattdessen das Hilfszeichen per DOM entfernt, speichert es mit (am 23.07. bei Ordvik + Sipra passiert, beides nachkorrigiert).
- **Richtlinien lesen ohne Klickerei:** Shopify-MCP `graphql_query` → `shop { shopPolicies { type body } }`. **Schreiben geht darüber nicht** — dem Connector fehlt `write_legal_policies`, `shopPolicyUpdate` läuft auf „Access denied". Zum Ändern also der Admin-Weg oben.
- **Nach jedem Richtlinien-Edit: Seite neu laden und gegenprüfen.** Der grüne Toast „Shop-Richtlinie gespeichert" beweist nur, dass gespeichert wurde — nicht *was*.
- **NORDWOLKE-Farben:** eigene Option „Farbe" (KEINE Shopify-Farbtaxonomie — sonst nervt der Swatch-Metaobjekt-Zwang).
- Persistenter Detail-Stand liegt auch im Memory: `dropshipping-produkte-und-stand.md` (seit dem PC-Umzug als Original unter `..\_UMZUG\memory-alt\`, siehe unten).

## Aus dem Auto-Memory übernommen (PC-Umzug 31.07.2026)

*Das Auto-Memory hängt am Projektpfad. Der alte Schlüssel war `C--Users-Burpe-Desktop-Arbeit-07-Dropshipping`, gearbeitet wird jetzt unter `Desktop\work\Arbeit\07_Dropshipping` — es würde also nicht mehr geladen. Die Inhalte stehen deshalb hier. Originaldateien: `..\_UMZUG\memory-alt\`.*

### Arbeitsweise: selbst entscheiden statt fragen
Keine Fragen der Form „Weg A, B oder C — was willst du?". Benjamin will, dass ich **selbst entscheide und ausführe** — den Weg, der optisch am besten wirkt und am meisten Aufmerksamkeit und Kunden bringt.

**Warum:** Gesagt am 23.07.2026 nach mehreren Antworten, die mit einer Auswahlfrage endeten. Wörtlich: „nicht so viel fragen einfach immer die wege die am besten sind gehen ok? das was am schönsten ist. aufmerksamkeit und kunden bringt etc". Vorher schon: „arbeite weiter", „erledige du alles was du erledigen kannst".

**Anwendung:**
- Entscheidung treffen, Begründung in **einem Satz**, dann bauen.
- Nur fragen, wenn es ohne Antwort unsicher oder unsinnig wäre — nicht bei Geschmacksfragen.
- Blocker nicht als Frage formulieren, sondern als Aufgabe benennen (Login, Zahlung, OAuth, rechtliche Freigaben).
- Am Ende zählt Sichtbares im Shop, nicht Dokumentation. Erst bauen, dann dokumentieren.
- Gilt **nicht** für die Grenzen aus `00_FIRMA/04_ARBEITSREGELN.md` R7 und nicht für Rechtsverstöße — erfundene Bewertungen bleiben abgelehnt, auch auf Wunsch.

### Hinweis zum Produktstand
Der frühere Memory-Eintrag `dropshipping-produkte-und-stand.md` war ausdrücklich nur der Kurzüberblick; autoritativ ist dieses Dokument. Er liegt als Original unter `..\_UMZUG\memory-alt\Arbeit-07-Dropshipping\`, falls ein Detail fehlt.
