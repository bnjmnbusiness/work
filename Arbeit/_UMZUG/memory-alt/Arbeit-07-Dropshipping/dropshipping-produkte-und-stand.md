---
name: dropshipping-produkte-und-stand
description: "Die 3 gewählten AliExpress-Produkte (mit Item-IDs, EK/VK) und der Projektstand der Landingpages + Shopify-Stores"
metadata: 
  node_type: memory
  type: project
  originSessionId: 1c792239-f6a3-46d6-89a9-218a89c50f2c
---

Dropshipping-Projekt: 3 Einzelprodukt-Marken, Zielmarkt DE, alles Deutsch, Inhaber Benjamin Nino Zänker (Kleinunternehmer §19 UStG). **Autoritativer Detail-Stand steht in `CLAUDE.md` im Projektordner** — dort immer zuerst schauen. Diese Notiz ist nur der Kurz-Überblick.

**Die 3 Marken / Stores / Produkte (Stand 13.07.2026, verifiziert):**
- **NORDWOLKE** (Blanket Hoodie, doppelseitiges Fleece, One Size, 5 Farben, VK 44,95 €). Store-Handle **`pnucva-jn`** (NICHT umbenannt). Produkt-ID 15871933940056, 5 Varianten (Navy 57701949538648 · Schwarz 57701949571416 · Grau 57701949604184 · Weinrot 57701949636952 · Braun 57701949669720). AliExpress-Item 1005007938112431, EK ~16,89 €.
- **MARLO·ORDNA** (Organizer-Tasche, 15 Fächer, 14″-Laptop, VK 54,95 €). Store-Handle **`ordna-store`** (umbenannt von `jn0udw-04`; alter Handle redirectet). Produkt-ID 10989791150423, Variante 54012517089623. AliExpress-Item 1005011812226310 (Bagsac), EK ~24,70 €. *(Ur-Store `marlo-ordna`/`idgfpn-54` war teurer Advanced-Plan → verwaist/gekündigt.)*
- **Kvistra** (Heatless-Curls-Set, Satin-Curler + Schlafhaube, VK 34,95 €). Store-Handle **`kvistra`** (umbenannt von `h9181x-jv`; alter Handle redirectet). Produkt-ID 15605446607188, **1 Variante 56438491218260** (Default Title). AliExpress-Item 1005010653434379 (Variante „Brown with cap"), EK ~4–6 €.

⚠️ **ALTE Varianten-IDs aus der 12.07.-Notiz sind TOT** — die o.g. Werte gelten (nach DSers-Überschreiben + Reparatur am 13.07.). Store-Handles wurden am 13.07. umbenannt (siehe oben); Produkt-/Varianten-IDs blieben durch die Umbenennung gleich.

**Erledigt (13.07.2026):** Alle 3 Produkte gefixt (Preise=VK, Steuer §19 aus, Inventar nicht verfolgt = immer kaufbar, Bilder auf Shopify-CDN, publiziert). Richtlinien in allen 3 Stores komplett (Impressum/Kontakt/Versand/Widerruf/AGB). Versand je Store = nur „Kostenlos 10–15 Werktage". Rabattcodes KUSCHELDUO (NORDWOLKE) + LUNADUO (Kvistra) angelegt. Landingpages editorial neu gebaut (eigene Schrift/Farbwelt je Marke), auf neue Varianten-IDs + neue Store-Domains verdrahtet, 14-Tage-Widerruf statt 30-Tage, Meta+TikTok-Pixel + DSGVO-Consent-Gerüst (Platzhalter-IDs). **30-Tage-Klausel komplett aus Shopify entfernt** (Widerruf + AGB §7 + Produktbeschreibung, alle 3 Stores, verifiziert). Netlify-Deploy-Ordner + alle 29 Produktbilder lokal gespeichert.

**Noch offen — nur User (Login/Bezahlung/Recht):** Gewerbe/LUCID/GPSR; Zahlungen (Shopify Payments + PayPal) je Store; Passwortschutz aus; Plan für `ordna-store`; Domain kaufen + Netlify-Ordner hochladen; Meta/TikTok-Konten + Pixel-IDs eintragen + Ad-Video; erfundene Bewertungen durch echte ersetzen; eigene Produktfotos.

**⭐ NEU 15.07. — Websites komplett neu als Multipage-Marken gebaut:** Umbenennung NORDWOLKE→**Mysvik**, ORDNA→**Ordvik** (Markencheck: beide niedriges Risiko, Domains frei; Kvistra bleibt). Statt der alten Einzel-Landingpages jetzt **3 Ordner `Ordvik/` `Mysvik/` `Kvistra/`** = je eine echte Multipage-Website (neutrale Startseite + je Produkt eine eigene Seite = Ad-Landingpage + Platzhalter-Produktseiten „bald verfügbar"), geteiltes `brand.css` je Marke, freie Pexels-Bilder (geprüft), WOW/Premium-Optik. Details in CLAUDE.md. Offen vor Live: Platzhalter durch echte Produkte/Fotos ersetzen, Cookie-Banner+Pixel in die neuen Seiten, je Ordner auf Netlify+Domain hosten. Shopify-Seite: Ordvik-Store hat 3 Platzhalter-Produkte + Auto-Kollektion „Katalog" (aus Multi-Produkt-Missverständnis; kann bleiben/aufgeräumt werden). Store-Displaynamen in Shopify auf „Ordvik" umbenannt.

⚠️ **DSers:** NICHT erneut „Push to Shopify"/„Replace Product" klicken — das hatte am 13.07. NORDWOLKE + Kvistra überschrieben (Preise→EK, neue Varianten-IDs, Inventar an). Da Inventar jetzt überall AUS ist, kann Auto-Sync die Kaufbarkeit nicht kaputtmachen; nur ein manueller Push tut es. Auto-Bestellung braucht noch AliExpress-Account in DSers verbunden (User-Login).

**Markennamen-Risiko (vor Investment DPMA + EUIPO prüfen):** NORDWOLKE ↔ bestehende Marke „Nordwolle" (DE Kleidung) = größtes Risiko; Kvistra ↔ „Kvistra"; MARLO ↔ „The Row Marlo".

**Technik-Hinweise:** Shopify-Richtlinien-Editor = TinyMCE (`tinymce.activeEditor.getContent/setContent`, dann `setDirty(true)`+Speichern). Shopify-Produkt-Beschreibung im neuen Editor = `</>`-Quellansicht öffnet CodeMirror6 (`document.querySelector('.cm-content').cmView.view.dispatch({changes})`); Rich-View-TinyMCE liegt NICHT auf `window.tinymce`. Varianten-ID prüfen: `https://<handle>.myshopify.com/admin/products/<id>.json` im Tab. Bilder-Upload: alicdn per fetch→Blob→File→DataTransfer→drop auf `.Polaris-DropZone`. AliExpress-Suchseiten blocken Bots. Separates User-Projekt (sauber, kein Handlungsbedarf): `01_Firma\Webdesign` = Hundeschule Dogmenti Berlin.
