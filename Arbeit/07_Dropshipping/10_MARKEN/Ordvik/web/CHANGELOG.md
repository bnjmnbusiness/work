# CHANGELOG

## 06.08.2026 (abends) — Reichweite, Messung, Pinterest
- **UTM-Herkunft überlebt den Sprung zur Kasse:** cart.js merkt `utm_source` beim ersten Aufruf (bzw. leitet den Verweis-Host als „(vermutet)" ab) und übergibt sie als Warenkorb-Eigenschaft `attributes[Herkunft]`. Live gegen Shopify verifiziert: Checkout 200, `attributes {Herkunft: pinterest}`, Farbe + BUNDLE20 intakt. ⚠️ `attributes`=Warenkorb, `properties`=Position
- **Pinterest Rich Pins:** `og:type=product` + `product:price:amount/currency` + `product:availability` auf bestellbaren PDPs → Preis steht direkt auf dem Pin. Startseite/Rechtstexte bewusst ohne
- **Popup zweispaltig** (Bild rechts) + **Geschenk-Knopf** unten links, der es nach dem Wegklicken wieder öffnet und bei Anmeldung verschwindet (`ordvik_nl_ok`). ⛔ kein Google-Login (keine Kundenkonten, § 25 TDDDG, ersetzt kein Double-Opt-In)
- **Neue Farben:** Kulturbeutel 7, Packwürfel 4, Organizer-Tasche erstmals 2 — aus Toms Katalog, freigestellt auf Creme
- **Pinterest:** Domain bestätigt, 4 suchoptimierte Pinnwände, 12 Pins als 1000×1500 (2:3) + CSV für den Massenupload; neues Skript `skripte/pinterest-bilder.mjs`
- **Live-Messung nach allen Änderungen:** Start 96/A11y 100 (LCP 2,7 s) · PDP 91/100 (LCP 3,4 s, davon 2,67 s Render-Delay bei TBT 0 ms). Daraus **400er ins Galerie-srcset** ergänzt — Lighthouse wies 43 KiB überflüssige Bildbytes aus, weil am Handy (~345 px Renderbreite) die 600er geliefert wurde

## 06.08.2026 — Phase 6 (Launch-Prüfung) + Text-/Design-Pass
- Launch-Prüfung: 16 Agenten, 61 Befunde, 2 rot → beide behoben (Kabel-Organizer farben[0]=Grau passend zum grauen Hauptbild; unit-economics.md neu gerechnet). Bericht: `plan\qa-review.md`
- Gelb-Fixes: Firmenzeile „Ordvik – Inh. …" in Impressum/Datenschutz, JSON-LD priceValidUntil, Register-`lcp`-Prop (PDP-Querverweise lazy), CONTEXT.md skripte/, CLAUDE.md Kauflink+EK
- Haarlinien-Rahmen um alle Bildflächen (Kacheln, Galerie+Thumbs, Band, Beweis, Hon) — Tonkante --paper vs. --paper-foto war als halbe „Umrandung" sichtbar
- Text-Audit (35 Befunde) umgesetzt: „vier Würfel"→3+Schuhbeutel (Faktenfehler!), Kammern→Sprühflaschen, GPSR-Hinweislogik, Cookie-Text ehrlich, Countdown-Beschriftung, 12 kleinere
- Neuausrichtung: Reise-Tools, die Packen leichter und Reisen ruhiger machen (Lede, Über-uns, Fuß-Claim, Meta-Description)
- BUNDLE20-Hinweis von Sale entkoppelt · Fuß listet alle 5 Produkte · Mobil-Fix: Name/Preis-Kollision in Kacheln bei 375 px (gestapelt)
- Neu: `assets\ads\video-auftraege-higgsfield.md` (5 Video-Prompts mit Referenzpaaren, Overlays, Captions, KI-Kennzeichnung)

## 06.08.2026 — KI-Szenenbilder (Assets)
- 5 Szenen aus ~40 Higgsfield-Varianten gegen die echten Produktfotos verifiziert (Teile gezählt, Farben/Fächer verglichen) und eingebaut: Ordnungs-Band auf der Startseite NACH dem Register + je Produkt `galerie[0]`
- Kabel-Organizer Runde 1 komplett verworfen (KI erfand bei nur einer Außen-Referenz das Innenleben) — Runde 2 mit Referenzpaar außen+innen saß; Falle in ASSETS.md
- Register-Kacheln zeigen die Szenen als Hover-Zweitbild (ziehen galerie[0]); kulturbeutel-3.webp ersetzt und entfernt
- Neu: `skripte/szenen-import.mjs` (PNG-Originale aus assets/ki-szenen → WebP 1200²+Thumb, Hero 1600+800)

## 06.08.2026 — Phase 5 (Wartbarkeit)
- brand.css: 130 tote Alt-Seiten-Regeln entfernt (68→56 KB Quelle, Bundle 56→52 KB) — Checker bleibt als `skripte/css-tote-klassen.mjs`
- Sicherung: src/styles/brand.css.vor-purge · Astro bleibt auf v5 (Entscheid dokumentiert)
- Doku vollständig: CONTEXT/FEHLER/ENTSCHEIDUNGEN/ASSETS/CHANGELOG aktuell

## 06.08.2026 — Phase 4 (Design & Erkennbarkeit)
- A11y beide Messseiten 100: Kontrast-Token --ink-3 3,85→4,73:1, vier dunkle Flächen gerechnet gefixt (opacity-Falle!), sr-only-h2 gegen h1→h3-Sprung, Warenkorb-Knopf Label+aria dynamisch
- Neues Markenzeichen (O/Würfel/Ring) in Kopf, Fuß und als Favicon (hell/dunkel-fähig); alter Koffer nur noch als bewusst anderes Warenkorb-Symbol
- Upload-Ordner nach Ordvik_NETLIFY-UPLOAD verlegt (TEMP war unauffindbar)

## 06.08.2026 — Phase 2 (Integrationen)
- Preis-Abgleich Website↔Shopify als `npm run preise` (öffentliches products.json, kein Token) — läuft in deploy.ps1 und STOPPT den Deploy bei Abweichung
- Kassen-Übergabe Ende-zu-Ende belegt: 4 Redirects → Checkout 200, Farbe als Eigenschaft im Korb, Kassenpreis = Websitepreis
- `_redirects` auf 301! (force) — ohne ! ignoriert Netlify Regeln für existierende Dateien
- Umami: neues Ereignis `produkt-klick` (Trichterlücke Startseite→PDP geschlossen)

## 06.08.2026 — Phase 1 (Performance)
- CSS gebündelt+minifiziert via Astro-Import (100 KB → 56 KB, Quellen in src/styles/)
- srcset: -400er (Raster/Thumbs) und -600er (Galerie) Varianten, fetchpriority auf LCP-Bild
- Kaufweg-Init ohne Bildtausch (Render-Delay 2,8 s beseitigt); hauptbildSetzen räumt srcset
- 34 tote .jpg entfernt (−4,3 MB), Warenkorb-Referenzen auf .webp
- 404.astro, sitemap.xml.ts (aus produkte.ts), preconnect Umami
- Lighthouse mobil: Start 83→97 (LCP 4,8→2,6 s) · Produkt 93→96 (LCP 3,2→2,8 s)

## 05.08.2026 — Umbau auf Astro
- web/ mit produkte.ts als einziger Wahrheit; 13 Seiten aus einer Vorlage
- Preise gesenkt (Marktrecherche), Sale bis 31.08. mit Omnibus-Automatik
- Umami-Ereignisse, feste Kaufleiste, deploy.ps1 Astro-fähig, _redirects
