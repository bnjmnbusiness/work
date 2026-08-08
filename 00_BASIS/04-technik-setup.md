# 04 — Technik-Setup (Standard-Reihenfolge für jede Marke)

*Grundsatz: Alles, was per API/Automation geht, macht Claude direkt. Klick-Anleitungen nur, wo es keine API gibt — dann nummeriert mit exakten Menünamen, ich liefere Screenshots.*

## 1. Shopify
- Trial-Account, Markt Deutschland, Währung EUR.
- Anbindung an Claude: Shopify-Konnektor (MCP) ODER Custom App im Admin (Berechtigungen: Produkte, Seiten, Themes, Navigation — lesen+schreiben). Verbindung mit Testabruf beweisen (z. B. Shop-Name auslesen).
- Domain verbinden (.de als Haupt, .com als Redirect).

## 2. Zahlungen
- Shopify Payments (Kreditkarte + Apple/Google Pay) — braucht Gewerbenachweis, Bankkonto, Identitätsprüfung.
- PayPal Business verbinden.
- Klarna über Shopify Payments aktivieren.
- Kleinunternehmer-Einstellung: keine USt. ausweisen.
- Merker: PayPal legt bei neuen Shops oft eine Rolling Reserve an (verzögerte Auszahlungen) — im Cashflow einplanen.
- Danach: Testbestellung im Testmodus.

## 3. Fulfillment: DSers
- DSers-App installieren, mit AliExpress-Konto verknüpfen.
- Produkte mappen. Testablauf Bestellung → DSers → Seller dokumentieren.
- Beim Umzug auf den Agenten: DSers für die migrierten Produkte ablösen.

## 4. Tracking (VOR den Ads)
- Meta-Pixel + Conversions API über Shopify-App „Facebook & Instagram", Domain-Verifizierung.
- GA4 über „Google & YouTube"-App, Consent Mode v2 prüfen.
- UTM-Namenskonvention festlegen.
- Testkauf: Events prüfen (PageView, AddToCart, Purchase).

## 5. E-Mail-Marketing
⛔ **Klaviyo ist am 07.08.2026 gekündigt und das Konto gelöscht.** Der Dienst wird nicht mehr
eingesetzt — nicht neu anlegen, nicht als Standardweg planen.

Shopify bringt eine eigene E-Mail-Funktion mit (Shopify Email) und schickt die
Warenkorbabbrecher-Mail über eine Shopify-Automatisierung.
`[OFFEN: ob Shopify Email eingerichtet wird und welche Flows darüber laufen sollen — nicht entschieden]`

Inhaltlich sinnvolle Flows bleiben dieselben, unabhängig vom Werkzeug: Willkommen,
Warenkorbabbruch, Nach dem Kauf (Erwartungsmanagement Lieferzeit — senkt Support und Storno),
Bewertungsanfrage nach Zustellung, Rückgewinnung.

## 6. Reviews
- Judge.me oder Loox — automatische Review-Anfrage nach Lieferung. Nur echte Reviews, niemals Fakes importieren.

## 7. Cookie-Consent
- Consent-App mit Google Consent Mode v2, vor jedem Pixel.

## 8. Creative-Tools (kostenlos, falls kein Budget für Bezahl-Tools)
- Bild-Creatives: Gemini (Nano-Banana-Bildmodell) aus Produktfotos.
- Statische Ad-Layouts: Canva-Konnektor (Free-Tier, direkt mit Claude verbindbar).
- Video-Schnitt: CapCut (kostenlos, Hauptquelle für Video-Ads aus echten Sample-Clips).
- KI-Video in kleinen Dosen: Free-Credits von Kling/Hailuo.
- Performance-Daten: Supermetrics-Konnektor (Meta/TikTok/Shopify). Optional Higgsfield als KI-Video-Generator (kostenpflichtig).

## 9. Browser-Automation (für Research & QA)
- Browser-MCP (z. B. Playwright) oder Browser-Tool: Konkurrenz-Seiten & Top-Ads screenshotten, eigenen Shop in 390/768/1440 px prüfen, Lighthouse-Audits.

## 10. Eigene Skills anlegen (pro Marke)
- `[marke]-brand` (Design-DNA, Farben, Ton, verbotene Muster)
- `[marke]-copy` (PDP-Struktur, Wording, Compliance-Verbote)
- `[marke]-ads` (Angle-/Hook-Matrix, Naming, Kill-/Scale-Regeln)
