# CONTEXT — ordvik.de (Stand 06.08.2026)

**Zweck dieser Datei:** Zukünftige Sitzungen lesen NUR sie, statt das Repo neu zu analysieren.
Bei jeder strukturellen Änderung aktualisieren.

## Stack

| | |
|---|---|
| Framework | **Astro 5.18.2** (statischer Output, kein Server, kein Hydration-JS) |
| Hosting | Netlify, Upload **manuell per Drag&Drop** aus `Ordvik\_NETLIFY-UPLOAD` — füllt und öffnet `deploy.ps1` bei jedem Lauf frisch |
| Kasse | **Shopify nur als Warenkorb + Checkout** (`ordvik-store.myshopify.com`), Cart-Permalinks |
| Analytics | **Umami Cloud** (cookielos, lädt VOR Consent — Begründung § 25 TDDDG in `datenschutz.astro`) |
| Node | v26.7.0 unter `C:\Program Files\nodejs` (ggf. nicht im PATH der Shell) |

## Ordnerstruktur

```
web/
├── src/data/produkte.ts     ← DIE EINZIGE WAHRHEIT: Preise, Varianten-IDs, Farben,
│                               Staffeln, Bilder, SALE_BIS, geprueft-Kennzeichnung
├── src/pages/[produkt].astro  eine Vorlage → alle Produktseiten
├── src/pages/index.astro      Startseite („Register"-Gestaltung)
├── src/pages/*.astro          6 Rechtstextseiten (wortgetreu portiert — NIE umformulieren)
├── src/pages/sitemap.xml.ts   Sitemap aus produkte.ts generiert
├── src/layouts/Basis.astro    Kopf+Band in EINEM sticky-Block `.oben`, Skript-Reihenfolge
├── src/components/            Preis, Mengenstaffel, Register, Kaufweg, Kaufleiste,
│                               Farbwahl, Galerie, GpsrBlock, Datenblatt, Countdown,
│                               Lieferdatum, Aktionsband, Kopf, Fuss, Zeichen, Zeichnung*
├── src/styles/               brand.css (Alt-CSS, purged 06.08.: 56 KB) + register.css —
│                               als Astro-Import gebündelt+minifiziert (Phase 1)
├── public/                    cart.js, mess.js, consent.js, newsletter.js,
│                               _redirects + _headers (Drag&Drop!), img/, fonts/
├── skripte/                   preise-pruefen.mjs (läuft als `npm run preise` in deploy.ps1,
│                               stoppt bei Preisabweichung) · szenen-import.mjs (KI-Szenen aus
│                               assets/ki-szenen → WebP) · css-tote-klassen.mjs (Purge-Checker)
└── netlify.toml               gilt NUR bei Git-Builds — _redirects ist die echte Quelle
```
\* `Zeichnung.astro` ist ausgehängt (unbelegte Fächer-Anordnung) — nicht ohne Messung einbauen.

## Konventionen & Verträge

- **Kaufweg-Vertrag:** `cart.js` delegiert auf `[data-cart-add]`, liest `data-cart-farbe`,
  `data-cart-menge`. Es gibt **ZWEI** Kaufknöpfe (Seite + `.buybar`) — `Kaufweg.astro`
  pflegt beide (`querySelectorAll`). Kasse-Kette: `/cart/clear` → `/cart/add` (mit
  `properties[Farbe]`) → `/checkout`. **Nie Sammel-Links `/cart/id:1,id:1`** (verlieren Farbe).
- **Auswahlzustände:** brand.css stylt `.on`-Klassen, NICHT `[aria-pressed]` — immer beides setzen.
- **Preise:** nur in `produkte.ts` ändern + Shopify per API (`compareAtPrice` für Streichpreise).
  Sale endet `SALE_BIS` (31.08.2026) — Website-Streichpreise verschwinden automatisch,
  **Shopify-compareAtPrice nicht** (manuell leeren!).
- **§ 19-Satz im Fuß ist wortgetreu Pflicht** („Gemäß § 19 UStG wird keine Umsatzsteuer erhoben
  und ausgewiesen. Preise sind Endpreise."). Rechtstexte nie umformulieren.
- **Telefonnummer: +49 1590 6809144** (…155 ist falsch, war 80× drin).
- **Bilder:** `img{height:auto}` global ist Pflicht (sonst schlägt das height-Attribut
  aspect-ratio). Produktflächen-Farbe `--paper-foto:#f1ede7` = exakter Bildhintergrund.
- **deploy.ps1** erkennt `web/package.json`, baut frisch, prüft `dist/`. ASCII-rein halten
  (PowerShell 5.1 + Umlaute = Parserfehler).

## Stolperfallen (Kurzform — Details in FEHLER.md)

1. Astro-Dev-Server cached Komponenten-Styles → `node_modules/.vite` + `.astro` löschen.
2. Vorschau-Pane: `window.scrollY` bleibt 0, Hintergrundfarben unzuverlässig — Geometrie stimmt.
   Scroll-Logik deshalb mit IntersectionObserver bauen.
3. Astro: keine zwei Geschwister in `{cond && (…)}`; Weißraum zwischen `{a} {b}` verschwindet.
4. `npm`/`node` ggf. nicht im PATH: `export PATH="/c/Program Files/nodejs:$PATH"`.

## Offene Integrations-Punkte

- ~~UTM/Herkunft geht beim Domainwechsel zu Shopify verloren~~ → **erledigt 06.08.2026:**
  `cart.js` merkt `utm_source` beim ersten Aufruf (bzw. leitet sie aus dem Verweis ab,
  gekennzeichnet als „(vermutet)") und schickt sie als **Warenkorb-Eigenschaft**
  `attributes[Herkunft]` mit an die Kasse. Live gegen Shopify geprüft: `cart.js` liefert
  `attributes: {Herkunft: pinterest}`, Farbe und Mengenrabatt bleiben intakt.
  ⚠️ `attributes[…]` (Warenkorb) nicht mit `properties[…]` (Position, dort steht die Farbe)
  verwechseln — und nur EINMAL anhängen, am letzten Kettenglied.
- ~~Kein automatischer Preis-Abgleich~~ → seit 06.08. `npm run preise` (läuft in deploy.ps1,
  stoppt den Deploy bei Abweichung).
- `TIKTOK_PIXEL_ID` in consent.js ist Platzhalter (lädt bewusst nie).
