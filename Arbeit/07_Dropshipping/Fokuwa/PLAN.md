# PLAN — Fokuwa

*Stand: 19.07.2026 · Quelle: BRIEFING.md v15.*

⛔ **HISTORIE — beschreibt das eingestellte Fokus- und Elektro-Sortiment.** Maßgeblich
sind `CLAUDE.md` und `01_TODO.md`.

⛔ **Klaviyo und Netlify gibt es nicht mehr** (gekündigt, Konten gelöscht 07.08.2026).
Phase 7 „Automation" lässt sich mit Klaviyo nicht mehr umsetzen, und es gibt kein
Netlify-Deploy — **Shopify ist das Frontend.**
`[OFFEN: Ersatz für den Newsletter — Shopify-E-Mail ist möglich, aber nicht entschieden]`

## Kurzfassung (Phase-0-Verständnis in 5 Sätzen)
1. Fokuwa ist eine deutsche Fokus- & Produktivitäts-Brand (Claim: „Dein Kopf gehört dir.") und wird mit Apple-Level-Craft, ehrlicher Kommunikation und null Dark Patterns gebaut — echte Knappheit und echte Beweise ja, Fakes nie.
2. V1 sind vier Produkte (Fokus-Ohrstöpsel, zwei Timer-Lockboxen, Pomodoro-Würfel) im AliExpress+DSers-Modell; alle launchen zusammen am Tag der WEEE-Bestätigung durch Deutsche Recycling — bis dahin wird zu 100 % fertig gebaut, am Stichtag nur eingeschaltet.
3. Die Wartezeit ist Waffe: Samples bestellen, echte Fotos und eigene UGC-Videos drehen, organisch TikTok/IG posten, E-Mail-Warteliste sammeln, Wackelkandidaten jetzt tauschen.
4. Gearbeitet wird phasenweise (P0–P9) mit Definition of Done und User-OK je Phase; die Rechts-Gates (LUCID, duales System, WEEE, Rechtstexte, Consent v2) sind nicht verhandelbar, und Research kommt immer vor Copy.
5. Das Endprodukt ist ein fertiger Shop PLUS laufende Test-Maschine: Creative-Testing auf Meta ab Tag 1 (150 €/Monat, fokussiert statt parallel), Seiten-A/B-Tests erst ab Traffic-Schwelle, jedes Learning fließt in Dateien und Skills zurück.

## Launch-Modell
Alle 4 V1-Produkte starten zusammen. **Launch-Termin (= Ads an) ist der Tag der WEEE-Bestätigung** durch Deutsche Recycling (inkl. Batterie-Registrierung). Bis dahin wird zu 100 % fertig gebaut — am Stichtag wird nur eingeschaltet. Recht (P1) und Research (P2) laufen parallel zu allem. Jede Phase endet erst, wenn jede DoD-Box abgehakt ist und der Mensch OK gibt.

## Phasen-Übersicht

| Phase | Ziel | Status |
|---|---|---|
| P0 Kickoff & Stack | Fragen, Ordner, Skills, Verbindungen, Unit Economics | 🟡 in Arbeit (3 Blocker + 10 offene Fragen beim Menschen) |
| P1 Recht | Launch-Gates: LUCID/duales System/WEEE/Rechtstexte/NFC | 🟡 Rechtstexte live, Mail fertig — abschicken fehlt |
| P4 Produkte & Copy | 4 Produkte + PDPs | 🟢 alle 4 in Shopify + 4 Produktseiten live |
| P2 Research | Hooks, Einwände, Teardowns, Swipes | 🟢 fertig — `research/insights.md` (34 Hooks, 18 Einwände, 31 Preisanker) |
| P3 Shopify-Fundament | Markt, Payments, Consent, DSers, Testbestellung | 🟡 Grundgerüst steht (Sprache/Steuern/Versand/Markt/Consent), offen: Payments + Testbestellung |
| P4 Produkte & Copy | 4 PDPs nach 8er-Struktur, PDF-Zugabe, SEO | ⚪ offen |
| P5 Design/Theme | Theme nach Teil 7, Startseite, Performance-Budgets | ⚪ offen |
| P6 Tracking | Pixel+CAPI, GA4, UTM, Event-Nachweis | ⚪ offen |
| P7 Automation | Klaviyo, Reviews, Flow, Survey, KPI, Rechnungen | 🟡 Texte + Struktur fertig, Konten fehlen |
| P8 Meta Ads | Struktur, ≥15 Creatives, Kill/Scale, Budget-Staffel | 🟢 Plan fertig (`ads/meta/creative-matrix.md`), Konto + Gates fehlen |
| P8.5 Qualitäts-Review | Gesamt-Durchsicht `plan/qa-review.md`, alles grün | 🟡 läuft mit (`plan/qa-review.md`) |
| P9 CRO & Skalierung | Test-Backlog, A/B-Tool, Ryan-Migration, Google/KI | 🟡 Backlog steht (`cro/test-backlog.md`, 14 Hypothesen) |

## Definition of Done je Phase

### P0 Kickoff & Stack
- [x] Ordnerstruktur nach Teil 12 komplett (inkl. buchhaltung/, verwaltung/, support/)
- [x] PLAN.md + TODO.md aufgebaut
- [x] 3 Fokuwa-Skills angelegt (`.claude/skills/fokuwa-brand|copy|ads`)
- [x] Unit Economics je Produkt inkl. BE-ROAS in `plan/unit-economics.md` *(EK-Zellen [OFFEN: aus Listing] — Item-IDs aufgelöst, Abruf blockt auf Chrome)*
- [ ] **Alle offenen Fragen geklärt** — gesammelt & gestellt (TODO.md „❓", je Frage mit Kontext), 10 Antworten stehen aus
- [ ] **Shopify-API verbunden & getestet** — BLOCKER: Fokuwa-Store existiert noch nicht + Shopify-Konnektor braucht User-OAuth
- [ ] **Browser-Automation läuft** — BLOCKER: In-App-Browser-Freigabe verweigert; Chrome-Extension nicht verbunden
- [ ] **Referenz-Video analysiert** — BLOCKER: Video fehlt in `assets/referenz/`; ffmpeg nicht installiert

### P1 Recht (läuft parallel)
- [x] Status-Tabelle `legal/checkliste.md` gepflegt
- [x] **Rechtstexte eingebunden** — eigene Texte, als 5 echte Seiten auf der Website (`impressum/datenschutz/agb/widerruf/versand.html`), nicht mehr über Shopify
- [x] **Beauftragungs-Mail an Deutsche Recycling fertig:** `legal/mail-deutsche-recycling.md` — inkl. Pflicht-Set, Wunsch-Set als Preisfrage, BattG-Bewertung und **NFC-Einstufungsanfrage**. Muss nur noch abgeschickt werden
- [x] **Batterie-Pflicht je Produkt dokumentiert:** `legal/produkt-doku/lieferumfang-batterien.md` — LB01 ohne Batterie → **BattG entfällt**; EP01 ohne Elektronik → beides entfällt
- [ ] ⚠️ Mail abschicken → **User** · Antwort abwarten → **bestimmt den Launch-Termin**
- [ ] Lizenzvertrag duales System abschließen (Empfehlung Lizenzero, ~39–50 €/Jahr) → **User**
- [ ] Batterien bei FW-PT01 und FW-LB02 beim Verkäufer klären
- [ ] Datenschutzerklärung auf die Tracking-Fassung umstellen, sobald Pixel aktiv sind

### P2 Research
- [x] `research/insights.md`: 34 Hooks, 18 Einwände, Preisanker je Produkt, Wording-Guide ✅ 19.07.
- [x] Konkurrenz-Teardowns: 8 Wettbewerber in `insights.md` (Kap. 6) + 2 volle DTC-Teardowns in `research/teardowns-loop-alpine.md` (Loop, Alpine) ✅ 20.07.
- [ ] `research/swipes/` gefüllt (TikTok Creative Center DE, Meta Ads Library) — **noch leer**
- [x] Review-Mining mit wörtlichen Zitaten — Amazon-Top-Bewertungen ausgewertet. ⚠️ Kritische Bewertungen (1–2 Sterne) hinter Login, Trustpilot 403, Reddit blockiert → siehe `insights.md` Kap. 7.2

### P3 Shopify-Fundament *(Store `w1yc0q-6q`, Stand 19.07.)*
- [x] **Store-Name „Fokuwa"** (von „My Store 6" umbenannt)
- [x] **Shop-Adresse** Fokuwa, Hindenburgdamm 135, 12203 Berlin
- [x] **Standardsprache Deutsch** ⚠️ war auf **Englisch** — betraf Checkout, Cookie-Banner, Passwortseite, 404, Theme
- [x] **Steuern = Kleinunternehmer korrekt:** „Umsatzsteuer in Produktpreis einschließen" an, Shopify rechnet 0 % (keine Steuerregistrierung), keine USt. auf Versand. Preise sind Endpreise
- [x] **Markt: nur Deutschland** aktiv (EU/Schweiz nicht angelegt)
- [x] **Versand: nur Deutschland**, eine Option „Kostenloser Versand · 8–14 Werktage · kostenlos". Gelöscht: Express 9,99 €, Standard 5,99 €, EU-Zone, International-Zone
- [x] **Cookie-Banner nativ von Shopify aktiv** (sichtbar in DE, Accept/Decline gleichwertig) → keine kostenpflichtige Consent-App nötig
- [x] **Daten-Hosting: Europäische Union** (DSGVO-freundlich, war schon so)
- [ ] Consent-Wirkung testen: feuern Pixel wirklich erst nach Einwilligung? (Prüfen, sobald Pixel drin sind — die Datenschutzerklärung verspricht es)
- [ ] Payments live: Shopify Payments (Kreditkarte + Apple/Google Pay) + PayPal + Klarna → **User** (Identität + Bank)
- [ ] Geschäftsdaten-Eintrag (Unternehmensart/Steuerdaten) → **User**, sinnvoll erst mit Steuernummer
- [ ] Testbestellung im Testmodus erfolgreich (braucht Payments)
- [ ] ⏸️ **DSers bewusst zurückgestellt bis kurz vor Launch** (User-Entscheid 22.07.). Der DSers-Gratisplan erlaubt **maximal 3 verbundene Shops**; die Plätze sind derzeit von den Schwestermarken belegt. Fokuwa jetzt zu verbinden würde einen Platz dauerhaft blockieren, obwohl bis zur WEEE-Bestätigung ohnehin keine Bestellung läuft. **Erst am Launch-Tag verbinden.** Bis dahin würde ohnehin manuell gefulfillt
- [ ] Passwortschutz aus (erst zum Launch)
- [ ] Merker: PayPal Rolling Reserve bei neuen Shops einplanen (Cashflow)
- [ ] ⚠️ Wording-Abgleich: Checkout zeigt „8–14 Werktage", Richtlinientexte sagen „8–14 Tage" → in P8.5 vereinheitlichen (Werktage ist die konservativere Angabe, also unkritisch)

### P4 Produkte & Copy
- [ ] Je Produkt PDP-Copy nach 8er-Struktur aus Research-Insights
- [ ] FAQ mit echten Einwänden aus dem Research
- [ ] Digitale Gratis-Zugabe: PDF „7-Tage-Fokus-Challenge"
- [ ] Alle 4 Produkte via API angelegt (SKU = FW-Modellcodes)
- [ ] SEO-Basics gesetzt (Titel, Meta, Alt-Texte)

### ⭐ ARCHITEKTUR-ENTSCHEIDUNG 19.07.2026 (User-Direktion)
**Kein Shopify-Storefront.** Die Kundenseite ist eine **eigene, handgebaute Website** (Ordner `web/`), Shopify dient nur noch als **Checkout- und Bestell-Backend**.
- Kauf-Buttons verlinken direkt auf den Shopify-Cart-Permalink: `https://w1yc0q-6q.myshopify.com/cart/<VARIANTEN-ID>:1`
- **FW-PT01 Fokus-Würfel → Varianten-ID `54361754796369`** (verifiziert 19.07., `taxable:false`)
- Anspruch: Conversion-optimiert auf dem Niveau der besten DTC-/Apple-Seiten — ein Gedanke pro Screen, Weißraum als Feature, ruhige Typografie, das Produkt ist der Held.
- **Folge für die Phasen:** Das Shopify-**Theme** ist damit nebensächlich (nur noch Checkout-Optik + Rechtslinks). Die englischen Theme-Inhalte aus `plan/qa-review.md` (Befunde 2 + 3) verlieren an Bedeutung; **relevant bleibt aber die Checkout-Sprache und der Steuer-Hinweis** (Befund 1).
- Hosting später wie bei den Schwestermarken: eigener Ordner → Netlify → Domain fokuwa.de.

### P5 Design/Eigene Website (Ordner `web/`)
- [x] **Design-System `web/brand.css`** — Farben nach Teil 2, Manrope, Typo-Skala ~1,25, Gold nur als Punkt, großzügige Abstände, dezente Radien, sanfte Fades, `prefers-reduced-motion` respektiert
- [x] **Startseite `web/index.html`** — Hero mit Claim „Dein Kopf gehört dir.", Frage-Band, Produktraster (1 echtes + 2 „in Vorbereitung"), Haltungs-Abschnitt, „Ehrlich statt erfunden"-Block, Abschluss-CTA
- [x] **Produktseite `web/fokus-wuerfel.html`** — komplette 8er-Struktur: Above-fold (Bild+Nutzensatz+Preis+ATC) · Nutzen-Blöcke · 3 Schritte · Vergleich · ehrlicher Social-Proof-Ersatz · FAQ · Versand/Garantie · mobile Sticky-Kaufleiste
- [x] **Kauf-Links auf Shopify-Cart** `…/cart/54361754796369:1`, JSON-LD ohne erfundene Bewertung, OG-Tags, `theme-color`
- [x] **`web/app.js`** — Kopfzeile, Fade-ins, Sticky-Leiste, vorbereiteter Tracking-Hook (feuert nur nach Einwilligung)
- [ ] Weitere Produktseiten (Ohrstöpsel, Timer-Box, Display-Box), sobald die Shopify-Produkte stehen
- [ ] **Echte Produktfotos** — aktuell gestaltete Platzhalter. Größter Conversion-Hebel
- [ ] Copy nach dem Research überarbeiten (aktuell erste ehrliche Fassung, keine erfundenen Zahlen)
- [ ] Cookie-Banner + Pixel-Einbindung auf der eigenen Seite (`consent.js`) — P6
- [ ] Lighthouse Mobile ≥ 90 · LCP < 2,5 s · CLS < 0,1 messen
- [ ] QA-Screenshots aller Seiten in 390/768/1440 px

### P6 Tracking
- [ ] Meta Pixel + Conversions API verifiziert (App „Facebook & Instagram", Domain-Verifizierung)
- [ ] GA4 läuft („Google & YouTube"-App)
- [ ] UTM-Konvention dokumentiert
- [ ] Testkauf-Events nachgewiesen (PageView/ATC/Purchase)

### P7 Automation
- [x] **Klaviyo-Flow-Texte fertig geschrieben:** `automation/klaviyo/flow-texte.md` — Welcome (2 Mails), Abandoned Checkout (3), Post-Purchase (3), Bewertungs-Anfrage, Winback, plus Post-Purchase-Survey. Bewusst **ohne Rabattcodes**
- [x] **Digitale Zugabe gebaut:** 7-Tage-Fokus-Challenge als `web/challenge.html`, druckfertig (Strg+P → PDF), auf der Startseite verlinkt
- [x] **KPI-Dashboard + Tages-/Wochenroutine:** `plan/kpi-dashboard.md` mit Ziel-CPA und BE-ROAS je Produkt
- [x] **Kundenservice-Playbook:** `support/templates.md` (7 Fälle) + `support/retouren-regeln.md` (Wertgrenzen-Entscheidung)
- [x] **Verwaltungs-Cockpit + Fristen-Kalender:** `verwaltung/cockpit.md` + `verwaltung/fokuwa-fristen.ics` (6 wiederkehrende Termine)
- [x] **Steuerberater-Fragen gesammelt:** `legal/steuerberater-fragen.md`
- [ ] Klaviyo-Konto anlegen und Flows einspielen → **User**
- [ ] Review-App (Judge.me/Loox) aktiv — nur echte Reviews → **User**
- [ ] Shopify-Flow-Regeln aktiv (Tagging, Risiko-Alerts)
- [ ] Rechnungs-Automatik (Empfehlung Lexware Office, §19-Satz, Nummernkreis FW-RE-2026-XXXX) + GoBD-Belegablage → **User**

### P8 Meta Ads
- [ ] Struktur nach aktueller Best Practice (Websuche!) live
- [ ] ≥15 Creatives je Startprodukt aus der Matrix
- [ ] Kill-/Scale-Regeln dokumentiert und aktiv
- [ ] Budget-Staffel Woche 1–4 (150 €/Monat) aktiv
- [ ] **Gate 1 + Gate 2 bestätigt (Launch-Blocker!)**

### P8.5 Qualitäts-Review
- [ ] `plan/qa-review.md`: Konsistenz · Compliance · Recht/Gates · Technik · Finanzen/Verwaltung · Inhalt
- [ ] Ampel-Liste; erst wenn alles grün → Launch-Freigabe
- [ ] Wiederholung vor jedem Meilenstein (Ryan-Umzug, neue Welle)

### P9 CRO-Engine & Skalierung
- [ ] `cro/test-backlog.md` mit ≥10 priorisierten Hypothesen (ICE-Score)
- [ ] Survey-Erkenntnisse eingearbeitet
- [ ] Ab ~500–1.000 Sessions/Woche: A/B-Tool (ABConvert/Intelligems/Shoplift — Stand recherchieren)
- [ ] Ryan-Migrationsplan ausgelöst bei 15–20 Sales/Produkt (Label-Tabelle aus GPSR-Vorlage)
- [ ] Danach: Google/PMax + KI-Sichtbarkeit (Feed, schema.org, Merchants)

## Wartezeit-Pflichtprogramm bis zum WEEE-Stichtag (Teil 4)
- [ ] Je 1 Sample aller 4 Produkte bestellen → echte Fotos + eigene UGC-Videos
- [ ] Organischen TikTok/IG-Content vorab posten (Hooks kostenlos testen)
- [ ] E-Mail-Warteliste auf fokuwa.de („Launch-Vorteil sichern")
- [ ] Sample-Qualität prüfen — Wackelkandidaten JETZT tauschen

## Pipeline (nach V1)
- **FW-NC01 NFC-Fokus-Karten:** Sourcing läuft (Jenny/Ryan quotet ab Montag). Launch erst nach ElektroG-Einstufung. Preisleiter 14,90/29,90/44,90 €. Onboarding: fokuwa.de/start mit 4 Setup-Videos + Beileger-QR (ab Branding-Stufe); /start-Link schon in V1 in die Post-Purchase-Mail.
- **Ryan-Migration** bei 15–20 Sales/Produkt: besserer EK, QC, GPSR-Label (Charge = JJMM), Brand-Verpackung.
