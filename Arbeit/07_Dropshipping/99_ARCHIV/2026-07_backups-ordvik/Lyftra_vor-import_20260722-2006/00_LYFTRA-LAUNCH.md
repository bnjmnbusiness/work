# LYFTRA — neue Reise-/Platzspar-Marke (Launch-Fahrplan)

**Tagline:** *Pack leichter. Reise weiter.*
**Positionierung:** Smarte Reise-Tools, die im Koffer wirklich Platz schaffen (Vakuum/Kompression + clevere Helfer). Bewusst schlank, ehrlich, modern.
**Identität (bewusst anders als die 3 Serifen-Schwestern):** Sans-Serif — **Space Grotesk** (Display) + **Inter** (Text). Kühl-nordische Palette: Snow `#F4F6F7`, Ink-Navy `#1C2B36`, Ice-Blue `#7FA9BD`, Slate `#6B7A82`, Frost-Teal CTA `#2E8B9E`. Keine Erdtöne.
**Inhaber/Rechtliches:** Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin · bnjmn.business0@gmail.com · Kleinunternehmer §19 UStG (Preise = Endpreise).
**Herkunft des Produkt-Sortiments:** Research-Workflow „travel-winning-products" (42 Kandidaten, 7 Domänen) → Launch-Set. Voll-Ergebnis liegt in `00_FIRMA/40_Wissen/produkt-research.md`.

## Die 7 Launch-Produkte (Preisleiter 16,95 → 119,95 €)
| PDP-Datei | Produkt | VK | ~EK (Normalpreis) | AliExpress-Suchbegriffe |
|---|---|---|---|---|
| `vakuum-reisebeutel.html` | Vakuum-Reisebeutel-Set (8 Stk.) — **Hero/Entry** | 24,95 € | 5–8 € | „roll up compression bags no pump travel", „vakuumbeutel kleidung reise" |
| `vakuum-koffer.html` | Vakuum-Kompressions-Koffer (Kabine/M/L, 119–159 €) — **Hero** | ab 119,95 € | 30–55 € | „compression suitcase built in", „vacuum compression luggage", „hard shell trolley compression" |
| `vakuum-rucksack.html` | Vakuum-Rucksack (Schwarz/Grau/Navy) — **Hero** | 59,95 € | 14–24 € | „compression travel backpack", „expandable anti theft backpack usb" |
| `vakuumpumpe.html` | Mini Akku-Vakuumpumpe USB-C — **Keystone/Upsell** | 22,95 € | 6–9 € | „mini electric vacuum pump travel", „USB-C rechargeable air pump compression bag" |
| `bordtasche.html` | Untersitz-Bordtasche 40×20×25 — **Neu (Gebühren-Hook)** | 34,95 € | 6–11 € | „underseat bag 40x20x25", „ryanair cabin bag 40 20 25", „untersitztasche 40x20x25" |
| `faltbare-reisetasche.html` | Faltbare Reisetasche/Weekender | 27,95 € | 5–9 € | „foldable travel duffel bag packable", „reisetasche faltbar handgepäck trolley sleeve" |
| `kofferwaage.html` | Digitale Kofferwaage — **Order-Bump** | 16,95 € | 3–5 € | „digital luggage scale 50kg", „kofferwaage digital hängewaage" |

Startseite `index.html`: Marken-Hero + Statement + 7-Produkt-Raster + Zitat-Band + Prinzip-Spotlight + Werte + Story + CTA. Farb-/Größen-Picker (Koffer/Rucksack/Bordtasche/Weekender) laufen als **Warenkorb-Eigenschaft** (`properties[Farbe|Größe]`), wie bei den Schwestermarken.

## ⚠️ NOCH OFFEN vor Live (alles bewusst mit Platzhaltern gebaut — noch KEIN Shopify-Store für Lyftra!)
1. **Shopify-Store „lyftra" anlegen** (neuer Store, wie bei den anderen Marken). Danach:
2. **7 Produkte in Shopify anlegen** (Steuer aus §19, Inventar nicht verfolgen, deutsche Beschreibung + GPSR). AliExpress-Items sourcen (Suchbegriffe oben, **Normalpreis** rechnen, kein Sale) → Bilder in Shopify hochladen.
3. **`VARIANTE`-Platzhalter ersetzen:** In jeder PDP steht der Kauf-Link als `https://lyftra.myshopify.com/cart/VARIANTE:1` bzw. bei Farb-/Größen-Produkten `const VAR='VARIANTE'` im Inline-Script. Nach dem Anlegen die **echten Varianten-IDs** eintragen (Suchen/Ersetzen `VARIANTE`).
4. **Produktfotos:** aktuell überall `.ph`-Platzhalterkacheln („Produktfoto folgt"). Echte alicdn-Bilder einsetzen (Muster: `pcard-media`/`pdp-main`/`pdp-thumbs`/`fart` → `<img>` statt `.ph`).
5. **Meta-Pixel:** `consent.js` hat Platzhalter `META_PIXEL_ID`. Neuen Events-Manager-Datensatz „Lyftra" anlegen → ID eintragen (wie bei Kvistra/Mysvik/Ordvik).
6. **Richtlinien** (Impressum/Datenschutz/AGB/Widerruf/Versand) im neuen Store befüllen — Texte aus `00_FIRMA/10_Recht/10_master-rechtstexte.md` (nur Markenname „Lyftra" im Impressum). Footer-Policy-Links zeigen schon auf `lyftra.myshopify.com/policies/...`.
7. **Hosten:** ⚠️ **Nur den Unterordner `Lyftra/website/`** als Netlify-Site hochladen → Domain (z. B. lyftra.de). **Nicht** den ganzen `Lyftra/`-Ordner — diese Datei hier enthält Einkaufspreise und wäre sonst unter `lyftra.de/00_LYFTRA-LAUNCH.md` öffentlich lesbar. **Markenname vor Investment prüfen** (DPMA + EUIPO), wie bei den Schwestermarken empfohlen.

## Phase 2 / Sortiments-Erweiterung (aus Research, stark aber später)
Faltbarer Hänge-Kleiderschrank-Organizer · Weltadapter GaN 65 W · faltbare 3-in-1-Qi2-Ladestation · TRTL-Nackenschal · Flugzeug-Fußhängematte · Türalarm/Zusatz-Türschloss (Safety-Bundle) · Wallet-Tracker-Karte (Find My, MFi beachten). Details + Sättigung/Marge: `00_FIRMA/40_Wissen/produkt-research.md`.
