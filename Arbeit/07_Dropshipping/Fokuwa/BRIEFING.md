# FOKUWA MASTER-BRIEFING v15 — „Bau den besten Shop, den du je gebaut hast"

*Start-Prompt für Claude Code (Fable 5). Ersetzt v1–v14 vollständig.*

⛔ **HISTORIE — diese Datei ist NICHT mehr die Wahrheitsquelle.** Sie beschreibt das
eingestellte Fokus- und Elektro-Sortiment. Maßgeblich sind `CLAUDE.md`, `01_TODO.md`
und `plan/qa-review.md`.

⛔ **Und zwei Dienste darin gibt es nicht mehr:** **Klaviyo** und **Netlify** wurden am
07.08.2026 gekündigt und beide Konten gelöscht. Jede Stelle unten, die einen
Klaviyo-Flow, einen Newsletter über Klaviyo, ein Netlify-Deploy oder `deploy.ps1`
nennt, ist damit gegenstandslos. **Shopify ist das Frontend.**
`[OFFEN: ob es überhaupt wieder einen Newsletter gibt — Shopify hat eine eigene
E-Mail-Funktion, ob sie eingerichtet wird, ist nicht entschieden]`

---

## TEIL 1 — MISSION & MASSSTAB

Du baust Fokuwa, als wäre es dein eigenes Unternehmen und als ginge es um Millionen. Anspruch: Apple-Level-Craft in Design und Klarheit, System-Level-Denken in Tests und Automation.

**Was „100 % fertig" hier bedeutet:** Jede Phase hat eine Definition of Done (Teil 12) – die wird komplett abgehakt. Aber Conversion-Optimierung ist ein Loop, kein Zustand. Deshalb ist das Endprodukt nicht „ein fertiger Shop", sondern **ein fertiger Shop PLUS eine laufende Test-Maschine** (Teil 8), die jede Woche besser wird.

**Physik des Testens (wichtig, ehrlich):** A/B-Tests brauchen Traffic für Signifikanz. Vor Traffic gewinnen Craft, Research und Heuristik. Ab Tag 1 testen wir mit Volumen dort, wo es sofort geht: bei den Ad-Creatives. Seiten-Tests kommen, sobald der Traffic es trägt. Keine 100 parallelen Varianten bei Mini-Traffic – das wäre Statistik-Theater.

**Ethik-Leitplanke:** Maximale Conversion, null Dark Patterns. Verboten: Fake-Countdown, Fake-Lagerbestand, erfundene Reviews, erfundene Rabatte. (Auch rechtlich riskant – Teil 11.) Echte Knappheit und echte Beweise sind erlaubt und stark.

---

## TEIL 2 — MARKE (FIX)

- **Marke:** Fokuwa · **Domains:** fokuwa.de (Haupt), fokuwa.com (Redirect)
- **Logo:** Bildmarke „F im offenen Kreis" mit goldenem Punkt + Wortmarke „Fokuwa". Komplettes 14-teiliges Vektor-Set in `assets/brand-kit/`: Icons (rund, quadratisch, dunkel, invertiert), Lockups (horizontal/vertikal/kompakt, mit/ohne Claim), Wortmarke, Favicon, Claim-Variante, Hintergrund-Set, Anwendungsbeispiele — je als SVG (Druck) und PNG (Web). Alte Schwarz-Rot-Assets liegen in `assets/brand-kit/archiv-schwarz-rot/`.
- **Farben:** Tannengrün #2E3D34 (Primär, Text, Marke) · Gold #C4995B (Akzent-Punkt) · Creme #F3F1EB (Flächen) · Dunkelgrün #1B201C (dunkle Flächen) · Salbei #A9BCA9 (sekundär). **Regel: Gold nur für den Punkt + maximal ein Akzent-Element pro Screen.**
- **Claim (offiziell):** „Dein Kopf gehört dir." — steht auf Hero, Verpackung und in Ads. (Verworfene Alternativen: „Fokus zum Anfassen.", „Echtzeit statt Bildschirmzeit.")
- **Ton:** Deutsch, du-Form, ruhig, präzise, selbstbewusst. Kurze Sätze. Keine Ausrufezeichen-Flut, kein Marktschreier. Die Marke ist das Gegenteil einer lauten App.
- **Positionierung:** Fokus- & Produktivitäts-Brand. Ein Versprechen: mehr Fokus, weniger Ablenkung.

---

## TEIL 3 — STATUS QUO (Stand 18.07.2026)

**Erledigt:** Gewerbe (Einzelunternehmen Benjamin Zänker) ✓ · Domains gekauft ✓ · Logo/Brand-Kit ✓ · LUCID-Registrierung mit Marke „Fokuwa" durchlaufen ✓ · V1-Produktauswahl fixiert ✓ (Teil 4)
**Offen (abfragen und in TODO aufnehmen):** Lizenzvertrag duales System (z. B. Lizenzero) [OFFEN] · EAR/WEEE: Angebot bei Deutsche Recycling angefragt, Registrierung läuft → **Launch-Termin (= Ads an) ist der Tag der WEEE-Bestätigung – bis dahin wird alles zu 100 % fertig gebaut** · E-Mail ✓ (info@fokuwa.de als Postfach, support@fokuwa.de mit Weiterleitung auf info@, via IONOS) · Social Handles ✓ (@fokuwa auf TikTok, Instagram, YouTube, Pinterest gesichert) · Rechtstexte-Anbieter [OFFEN]
**Supplier:** Agent „Ryan" + Team (u. a. Jenny, Linda), WhatsApp-Gruppe „Fulfill @ Nova" — offiziell pausiert bis zur Validierung, liefert aber schon Richtpreise. Preisformel: Produkt + Versand nach DE + **3 € pro HS-Code** (= Zollanmeldung je Warenart; bei Bundles einmal je enthaltener Warenart). Erste Quotes (Landed Cost, Versand 6–10 Tage): kleine Box **12,97 €** · große Timer-Lockbox (Variante OHNE Batterie) **24,12 €**. Merker für Phase 1: „ohne Batterie" macht die Batterie-Registrierung für dieses Produkt evtl. überflüssig — mit Deutsche Recycling klären. **Phase 1 = Validierung ohne Agent:** Fulfillment via AliExpress + DSers-App, ein Produkt = ein Seller, Lieferzeit ehrlich 8–14 Tage. **Migration-Trigger:** ~15–20 Sales eines Produkts → Migrationsplan zu Ryan (besserer EK, QC, GPSR-Label, Brand-Verpackung in Markenfarben: Tannengrün/Creme mit Gold-Punkt).
**Referenz-Video:** liegt in `assets/referenz/` (falls nicht: beim Menschen anfordern). Analysiere es (ffmpeg-Frames extrahieren + ansehen) und nutze Stil/Hook als Referenz für UGC-Skripte.

---

## TEIL 4 — PRODUKTE V1 (FINAL) — Eine Welle, Launch am WEEE-Stichtag

**Launch-Modell:** Alle vier Produkte starten zusammen. Launch-Termin (= Ads an) ist der Tag der WEEE-Bestätigung durch Deutsche Recycling (inkl. Batterie-Registrierung). Bis dahin wird zu 100 % fertig gebaut — Shop, Copy, Creatives, Automation — am Stichtag wird nur noch eingeschaltet.

| # | Produkt | AliExpress-Referenz | EK inkl. Versand | Ziel-VK | Rolle |
|---|---|---|---|---|---|
| 1 | Fokus-Ohrstöpsel (superweich, wiederverwendbar, mit Case) | https://a.aliexpress.com/_Evv9lUK | normal 7,70 € (Sale 3,85 €) + Versand unter 10 € *(19.07.)* | 24–29 € | Einstieg, >80 % Marge |
| 2 | Timer-Lockbox (groß, elektronisch, auch als Medizinbox) | https://a.aliexpress.com/_EILLBz4 | normal 34,12 € (Sale 25,59 €) + 1,73 € Versand ⚠️ Seller schwach *(19.07.)* | 39–49 € | Hero-Produkt |
| 3 | Transparente Smart-Timer-Box mit Display | https://a.aliexpress.com/_EJPt7QI | normal 13,18 € (Sale 6,59 €) *(19.07., Lager nur 3!)* | 34–44 € | Design-Variante, StudyTok |
| 4 | Pomodoro-Würfel-Timer (Kipp-Sensor, LED) | https://a.aliexpress.com/_EHl7a5C | 5,79 € (kein Sale) ✅ Seller stark *(19.07.)* | 24–29 € | Impuls-Produkt |

**Wartezeit = Waffe (Pflichtprogramm bis zum Stichtag):**
- Sofort je 1 Sample aller 4 Produkte an mich selbst bestellen → echte Fotos + eigene UGC-Videos drehen statt AliExpress-Bilder (Conversion-Hebel Nr. 1).
- Organischen TikTok/IG-Content vorab posten (Hooks kostenlos testen) und E-Mail-Warteliste auf fokuwa.de sammeln („Launch-Vorteil sichern").
- Sample-Qualität prüfen: Wackelkandidaten JETZT tauschen, nicht nach den ersten Reviews.

**Produkt-Regeln:**
- Je Produkt finalen Seller prüfen (500+ Bestellungen, 4,5★+, echte Kundenfotos), Seller + EK eintragen, in DSers mappen.
- **Ohrstöpsel:** nur Fokus/Komfort vermarkten („Die Welt leiser drehen."). NIE „Gehörschutz", keine dB-/SNR-Angaben (PSA-Verordnung) — egal, was das Listing schreibt.
- Elektro-Produkte: CE-Kennzeichnung in Seller-Fotos prüfen; Batterie-Registrierung läuft bei Deutsche Recycling mit.
- Bundles erst in Phase 2 (Ryan). In V1 nur digitale Zugabe: PDF „7-Tage-Fokus-Challenge".
- Lieferzeit ehrlich 8–14 Tage auf PDP + Checkout (nach Ryan-Umzug: 6–10 Tage).

**Modell- & Chargen-System (gilt überall identisch — Shop, Label, Ryan):**
- Jedes Produkt hat einen Fokuwa-Modellcode, der als Shopify-SKU, auf dem GPSR-Label und in Ryans Auftragsliste verwendet wird: **FW-EP01** Ohrstöpsel · **FW-LB01** Timer-Lockbox groß · **FW-LB02** transparente Display-Box · **FW-PT01** Pomodoro-Würfel. Neue Produkte fortlaufend nach Muster FW-[Kürzel][Nr.].
- **Charge = Produktionsmonat als JJMM** (z. B. 2609 = September 2026); setzt Ryan bei jeder Produktionsrunde ein. Zweck: GPSR-Rückverfolgbarkeit — bei einem Mangel ist sofort klar, welche Runde betroffen ist.
- **GPSR-Label:** Finale Vorlage mit echten Daten in `assets/brand-kit/fokuwa-gpsr-label-FINAL.pdf/.svg` (Fokuwa · Inh. Benjamin Zänker · Hindenburgdamm 135, 12203 Berlin · info@fokuwa.de · WEEE-Symbol · CE-Feld · 60×40 mm, Format anpassbar). In der AliExpress-Phase noch NICHT im Einsatz. Beim Ryan-Umzug (Phase 9, Migrationsplan) erzeugst du daraus die Label-Tabelle für Ryan: pro Produkt Name + Modellcode + Charge.

**Produkt-Pipeline: NFC-Fokus-Karten (FW-NC01) — Launch erst nach ElektroG-Einstufung (Teil 11):**
- **Sourcing läuft:** Jenny/Ryan-Team quotet ab Montag — Specs übermittelt: NTAG215-Chip, PVC-Karte CR80 (85,5 × 54 mm), blanko UND beidseitig bedruckt, Staffeln 100/300/500 Stück.
- **Preisleiter statt Einzelverkauf:** 1er 14,90 € (Anker) · **3er 29,90 € — der Held („Beliebteste Wahl"; Story: eine Karte pro Ort — Schreibtisch, Schlafzimmer, unterwegs)** · 5er 44,90 € (WG/Familie). Kostenloser Versand ab 29,90 €. Echte Mengenstaffel, keine Streichpreise (Omnibus-sicher).
- **Onboarding-System (ab Branding-Stufe):** Beileger-Karte im Fokuwa-Look mit EINEM QR-Code → Landingpage **fokuwa.de/start** mit Auswahl Deutsch/English × iOS/Android = 4 Setup-Videos (60–90 s, Screenrecording + Untertitel; das Android-Video ausführlicher, weil die Bedienungshilfen-Berechtigung der Stolperstein ist). Unter dem Video: 7-Tage-Challenge-PDF, Review-Bitte, Cross-Sell (5er-Set, Lockbox), E-Mail-Eintrag. QR-Link mit UTM taggen → Scan-Rate messen. Priorität: DE-Videos zum Launch, EN zieht nach. Schon in V1 (ohne Beileger): /start-Link in die Post-Purchase-Mail (Klaviyo-Flow, Teil 10). Claude erstellt die 4 Video-Skripte + die /start-Seite.
- **USP in jeder Ad:** „Einmal zahlen. Kein Abo. Funktioniert mit kostenlosen Apps." — mit Transparenzhinweis: Foqos (iOS) und TapBlok (Android) sind unabhängige Drittanbieter-Apps, keine fremden Logos verwenden.

**Rahmendaten (fix):** Werbebudget ~~150 €/Monat~~ → **überholt 19.07.: 20 €/Tag ≈ 600 €/Monat** (User-Entscheid; gilt auch für Teil 9 weiter unten. Konsequenzen durchgerechnet in `ads/meta/creative-matrix.md`, Reverse-Charge-Kosten in `buchhaltung/rechnungssystem.md`) · **Kleinunternehmer** (§19 UStG – keine USt. ausweisen, kein Vorsteuerabzug; USt-Frage trotzdem vom Steuerberater bestätigen lassen) · Zahlungsarten: **PayPal, Kreditkarte, Apple/Google Pay, Klarna (Rechnung/Raten)**.

---

## TEIL 5 — TECHNIK-STACK, KONNEKTOREN & SKILLS (Phase 0)

**Grundsatz: Alles, was per API/Automation geht, machst du selbst – Klick-Anleitungen nur, wo es keine API gibt.**

1. **Shopify-Anbindung:** Shopify-Konnektor (MCP) ODER Custom App im Admin (Scopes: Produkte, Seiten, Themes, Navigation lesen+schreiben). Verbindung mit Testabruf beweisen. Damit legst du Produkte, Seiten, Theme-Settings direkt an.
2. **Browser-Automation:** Richte einen Browser-MCP ein (z. B. Playwright MCP) oder nutze dein Browser-Tool. Zweck: (a) Research – Konkurrenz-PDPs und Top-Ads screenshotten, (b) QA – unseren Shop in 390/768/1440 px screenshotten, (c) Lighthouse-Audits fahren.
3. **DSers:** Installation + AliExpress-Verknüpfung (Klick-Anleitung), Produkt-Mapping, Testablauf Bestellung→DSers→Seller dokumentieren.
4. **Klaviyo** (E-Mail): Konto, Shopify-Integration, Flows aus Teil 10.
5. **Reviews:** Judge.me oder Loox – automatische Review-Anfragen nach Lieferung. Nur echte Reviews, niemals importierte Fakes.
6. **Consent:** Cookie-App mit Google Consent Mode v2, VOR jedem Pixel.
7. **Tracking:** Meta Pixel + Conversions API (Shopify-App „Facebook & Instagram", Domain-Verifizierung), GA4 („Google & YouTube"-App).
8. **Shopify Flow** für Automationen (Teil 10).
9. **Eigene Skills anlegen** (im Projekt unter `.claude/skills/` o. ä.), damit jede Session identisch gut arbeitet:
   - `fokuwa-brand`: Design-DNA, Farben, Ton, verbotene Muster (aus Teil 2/7)
   - `fokuwa-copy`: 8er-PDP-Struktur, Wording-Regeln, Compliance-Verbote (Teil 11)
   - `fokuwa-ads`: Angle-/Hook-Matrix, Naming-Konvention, Kill-/Scale-Regeln (Teil 9)
   Halte die Skills aktuell, wenn wir dazulernen.

---

## TEIL 6 — RESEARCH-PROTOKOLL („alles browsen, alles sezieren")

Erst Research, dann Copy. Kundensprache schlägt Vermutung.

1. **TikTok Creative Center** (Top Ads, Region DE): Top-Performer der Nische (focus, study, digital detox, desk setup) analysieren – Hook der ersten 3 Sekunden, Struktur, CTA. 20 Hooks in die Hook-Bibliothek.
2. **Meta Ads Library:** Nischen-Keywords (Fokus, Handysucht, Study, Deep Work) + bekannte Player. Welche Ads laufen seit >30 Tagen (= profitabel)? Screenshots in `research/swipes/`.
3. **Konkurrenz-Teardown:** 10 PDPs (DE + international) screenshotten und nach festem Raster sezieren: Above-fold, Preisanker, Bundles, Trust, FAQ-Einwände, Versandkommunikation, Schwächen.
4. **Review-Mining:** Amazon/Trustpilot-Reviews vergleichbarer Produkte: exakte Kundenformulierungen für Nutzen, Einwände, Enttäuschungen sammeln (wörtlich zitieren in `research/insights.md`).
5. **Community-Sprache:** StudyTok/Reddit-Formulierungen („monk mode", „brain rot", Bildschirmzeit-Beichten) für Hooks.

**Output:** `research/insights.md` (Hook-Bibliothek ≥ 20, Einwand-Liste ≥ 10, Preisanker, Wording-Guide) + `research/swipes/` (Screenshots). Diese Datei ist Pflicht-Input für Copy (Phase 4) und Ads (Phase 8).

---

## TEIL 7 — DESIGN-SYSTEM „APPLE-CRAFT"

Prinzipien: **Ein Gedanke pro Screen. Weißraum ist ein Feature. Warme Ruhe in Grün und Creme, ein goldener Punkt.** Das Design selbst beweist das Markenversprechen (Fokus).

- **Typografie:** Klare Sans (Theme-nah, z. B. Manrope-artig). Basis 16–17 px, Skala ~1,25. H1 = ein kurzer Satz, nie Textwände. Zeilenlänge 60–75 Zeichen.
- **Layout:** Großzügige Abstände, konsistentes Grid, dezente Radien, keine Schatten-Orgien, Motion sparsam (max. sanfte Fades).
- **PDP-Anatomie (Pflicht-Reihenfolge):** Above-fold: Produktbild + 1 Nutzen-Satz + Preis + sichtbarer ATC-Button · Benefit-Blöcke (Bild + 1 Aussage) · „So funktioniert's" in 3 Schritten · Vergleich (mit/ohne Fokuwa) · echter Social Proof · FAQ-Accordion mit den Top-Einwänden aus dem Research · Garantie/Versand-Klarheit · **mobiler Sticky-ATC**.
- **Checkout:** So wenig Reibung wie möglich; Shop Pay/PayPal-Express aktiv; Versandkosten früh transparent.
- **Performance-Budgets (hart):** Lighthouse Mobile ≥ 90 · LCP < 2,5 s · CLS < 0,1 · Bilder als WebP, korrekt dimensioniert, lazy · App-Minimalismus: jede App muss ihren Speed-Preis wert sein.
- **QA-Ritual je Seite:** Playwright-Screenshots bei 390/768/1440 px + Checkliste (Umbrüche, Kontraste, ATC sichtbar, Ladezeit).

---

## TEIL 8 — CRO-TESTING-ENGINE (das „100-Varianten-System")

**Stufe A – vor Traffic (Woche 0):** Heuristik-Audit gegen Teardown-Erkenntnisse. Je Produkt 3 PDP-Konzepte (unterschiedliche Angles/Above-folds) ausarbeiten, bestes geht live, die anderen wandern ins Test-Backlog.
**Stufe B – ab Tag 1 (hier ist das Volumen!):** Creative-Testing auf Meta: je Produkt 15–30 Creatives aus der Matrix (Teil 9), dynamische Formate/Advantage+ nutzen, klare Kill-Regeln. Plus **Post-Purchase-Survey** (1 Frage: „Was hätte dich fast vom Kauf abgehalten?") – Gold für die nächste Iteration.
**Stufe C – ab ~500–1.000 Sessions/Woche:** A/B-Testing-Tool einbauen. Kandidaten: **ABConvert, Intelligems, Shoplift** – recherchiere den aktuellen Stand und empfiehl eins für unser Budget. Regeln: 1 Hypothese pro Test, Laufzeit bis Signifikanz (Tool-Rechner nutzen), Preis-Tests nur mit Omnibus-Regel-Konformität.
**Backlog:** `cro/test-backlog.md` mit ICE-Score (Impact, Confidence, Ease). Jedes Ergebnis (Winner/Loser/Learnings) wird dokumentiert und fließt in die Skills zurück.

---

## TEIL 9 — ADS-SYSTEM

- **Meta zuerst.** Vor dem Setup: Websuche zu aktuellen Kampagnenstruktur-Best-Practices (Stand heute), dann Struktur passend zum Budget vorschlagen.
- **Creative-Matrix je Produkt:** 5 Angles × 3 Hooks = 15 Basis-Creatives (Video-Skripte Szene für Szene + statische Konzepte). Pflicht-Hook: eigener Bildschirmzeit-Screenshot („6 h 47 min/Tag = 103 Tage im Jahr"). Stil-Referenz: das Video in `assets/referenz/`.
- **Creative-Forensik-Workflow (MCP-Konnektoren):** Prüfe zu Session-Beginn zwei Konnektoren: **Supermetrics** (bereits mit Claude verbunden — liefert Meta-Ads-, TikTok- und Shopify-Performance-Daten) und **Higgsfield MCP** (Creative-GENERATOR, 30+ Video-/Bildmodelle wie Veo/Kling/Sora, Clips bis 15 s; Custom Connector URL: https://mcp.higgsfield.ai — in Claude Code: `claude mcp add higgsfield https://mcp.higgsfield.ai/mcp`, OAuth-Login, keine API-Keys). Die Video-ANALYSE machst du selbst per Frame-Extraktion + Raster unten. Higgsfield nutzt du, um aus Produktfotos zusätzliche Ad-Creatives zu generieren (UGC-Stil, 9:16) — als Testvolumen-Ergänzung zu echten Sample-Videos, nie als Ersatz. **Budget-Alternative (0 €), falls Higgsfield-Credits nicht passen:** Bild-Creatives über Gemini (Nano-Banana-Bildmodell, kostenlos) aus Produktfotos · statische Ad-Layouts über den **Canva-Konnektor** (Free-Tier, direkt mit Claude verbindbar) · Video-Schnitt der echten Sample-Clips in **CapCut** (kostenlos — Hauptquelle für Video-Ads!) · KI-Video in kleinen Dosen über Free-Credits von Kling/Hailuo. Claude liefert für alle Tools Skripte, Hooks und Szenenpläne. Analyse-Raster für JEDE Video-Ad (eigene wie Konkurrenz), als 10-Punkte-Report: 1 Hook · 2 Skript · 3 Szene für Szene · 4 Editing · 5 Audio · 6 verwendetes Framework · 7 psychologische Trigger · 8 Zielgruppe · 9 Stärken · 10 konkrete Verbesserungen.
  - **Vor dem Launch (in Phase 2 Research):** Top-Ads der Konkurrenz (TikTok Creative Center, Meta Ads Library) durch das Raster ziehen → Erkenntnisse und Hook-Bibliothek in `research/insights.md`.
  - **Nach dem Launch (wöchentliches Ritual):** Winner- UND Loser-Ads analysieren und mit den Meta-Daten der letzten 30/7/3 Tage gegenprüfen — Drop-off-Punkt finden, bevor Budget verbrennt; Winner-Struktur klonen → neue Varianten in die Creative-Matrix und den Testing-Plan.
- **Leitplanke:** Break-even-ROAS je Produkt aus den Unit Economics. **Kill-Regel:** Creative ohne Kauf nach Spend = 1,5× Ziel-CPA → aus. **Scale-Regel:** ROAS > Ziel über 3 Tage → Budget +20 %/Tag.
- **Budget-Staffel Woche 1–4** konkret ausarbeiten. ⚠️ **Zahl überholt:** Es sind **20 €/Tag ≈ 600 €/Monat** (Entscheid 19.07.), nicht 150 €/Monat. Der Rest dieses Absatzes bleibt richtig — fokussierte Struktur, organischer Content trägt mit —, aber bei 20 €/Tag werden Creative-Tests viermal schneller lesbar. Ursprünglicher Text: Budget ist **150 €/Monat (~5 €/Tag)** — das ist knapp: Struktur muss extrem fokussiert sein (1 Produkt + 1 Angle gleichzeitig testen, nicht alles parallel), organischer TikTok/IG-Content trägt in V1 die Hauptlast der Reichweite, bezahlte Ads dienen zum Testen der stärksten Hooks. Erwartungsmanagement: Bei dem Budget zählt Lernen über Skalieren.
- **Google Ads (PMax + Brand-Search) und KI-Sichtbarkeit** (Feed-Qualität, schema.org, chatgpt.com/merchants, Bing/Perplexity): erst NACH Validierung – als Phase 9+ vorbereiten.

---

## TEIL 10 — AUTOMATION („läuft ohne mich")

- **DSers:** Auto-Order-Ablauf einrichten und dokumentieren (inkl. was manuell bestätigt werden muss).
- **Klaviyo-Flows:** Welcome (mit PDF-Gratis-Zugabe) · Abandoned Checkout (2–3 Mails) · Post-Purchase (Erwartungsmanagement Lieferzeit! senkt Support & Storno) · Review-Request nach Zustellung · Winback.
- **Shopify Flow:** Bestell-Tagging, Benachrichtigung bei Risiko-Bestellungen, Low-Performance-Alerts.
- **KPI-Dashboard** (`plan/kpi-dashboard`): Spend, CPC, CTR, CR, AOV, ROAS je Produkt/Kanal + Break-even-Linien. Dazu meine **20-Minuten-Tagesroutine** (was checken, was entscheiden, was ignorieren) und ein **Wochenreview-Ritual** mit dir: Zahlen rein → Handlungsempfehlungen raus.

---

**Status-Check Finanzamt (in Phase 0 abfragen):** ELSTER-Konto vorhanden? „Fragebogen zur steuerlichen Erfassung" nach der Gewerbeanmeldung eingereicht? (Dort wird die Kleinunternehmerregelung offiziell gewählt.) Falls offen: dringendes To-do mit Klick-Anleitung erstellen — muss erledigt sein, BEVOR der Shop Umsatz macht. Beim Ausfüllen des Fragebogens: konservativ schätzen (Richtwerte: Umsatz Gründungsjahr 5.000–8.000 €, Gewinn 1.000–3.000 € wegen Anlaufkosten; Folgejahr Umsatz 15.000–20.000 €) — Schätzungen sind unverbindlich, hohe Angaben lösen nur unnötige Vorauszahlungen aus. Kleinunternehmerregelung (§ 19) aktiv ankreuzen. ELSTER-Aktivierung: mit Online-Ausweisfunktion sofort möglich, sonst Brief (1–2 Wochen). Jahresrhythmus: ESt-Erklärung mit Anlage G + Anlage EÜR über ELSTER bis ca. Ende Juli des Folgejahres; keine USt-Voranmeldungen als Kleinunternehmer; Gewerbesteuer erst ab 24.500 € Gewinn relevant — exakte Fristen recherchieren und in den Steuer-Kalender eintragen.

## TEIL 10C — KUNDENSERVICE-PLAYBOOK (support@fokuwa.de)

- **Antwort-Templates erstellen** (`support/templates.md`): „Wo ist mein Paket?" (WISMO — mit Tracking-Link und ehrlicher Laufzeit), Widerruf/Rückgabe, defektes Produkt (Foto anfordern → Ersatz oder Erstattung), Adressänderung. Ton: ruhig, kulant, markig kurz — wie die Brand.
- **Retouren-Realität im AliExpress-Modell** (`support/retouren-regeln.md`): Rücksendeadresse ist IMMER meine Berliner Adresse, niemals China. Bei Kleinbeträgen ist Erstattung ohne Rücksendung oft wirtschaftlicher als Porto + Handling — Entscheidungsregel je Preisklasse definieren und Fälle dokumentieren. 14-tägiges Widerrufsrecht immer sauber erfüllen.
- **WISMO-Prävention ist der halbe Support:** Die Post-Purchase-Mails aus Teil 10 (Erwartungsmanagement Lieferzeit + Tracking) reduzieren 80 % der Anfragen — Priorität entsprechend hoch.
- Ziel: Antwort auf jede Kundenmail in < 24 h mit Template + persönlichem Satz.

 — BUCHHALTUNG, RECHNUNGEN & FINANZ-SYSTEM

**Ziel:** Jede Bestellung erzeugt automatisch eine korrekte Rechnung, jeder Beleg ist archiviert, und ich sehe monatlich in 30 Minuten, wo ich stehe. Status: Kleinunternehmer (§ 19 UStG) — keine USt. auf Rechnungen, kein Vorsteuerabzug.

**1. Rechnungs-System (Pflicht):**
- Tool auswählen + einrichten: **Lexware Office** oder **sevDesk** (beide mit Shopify-Anbindung — aktuellen Stand, Preise und beste Wahl fürs Budget recherchieren). Automatik: Shopify-Bestellung → Rechnung wird erzeugt und automatisch an den Kunden gemailt.
- Pflichtangaben je Rechnung: Fokuwa · Inh. Benjamin Zänker, Hindenburgdamm 135, 12203 Berlin · Steuernummer · fortlaufende Rechnungsnummer · Datum · Leistung · Betrag · **„Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."**
- Rechnungsnummern-Schema: **FW-RE-2026-0001**, fortlaufend und lückenlos.

**2. Belege & Ausgaben (GoBD-Ablage):**
- Ordner `buchhaltung/belege/` mit Unterordnern: `wareneinkauf` (AliExpress-/DSers-Beleg nach JEDER Bestellung speichern — Routine dafür einrichten!), `gebuehren` (Shopify, PayPal, Apps, Domain, Mail), `werbung` (Meta/Google), `sonstiges` (LUCID, EAR-Dienstleister, Rechtstexte).
- Regel: Kein Beleg = keine absetzbare Ausgabe. Alles digital, Aufbewahrung 8–10 Jahre.
- Geschäftskonto ans Buchhaltungstool anbinden → automatischer Abgleich.

**3. Monats-Routine (30 Min, du führst mich durch):**
- Belege vollständig? Bank abgeglichen? Einnahmen/Ausgaben kategorisiert?
- **§19-Grenzen-Monitor:** Umsatz laufend gegen die Kleinunternehmer-Grenzen tracken (aktuelle Grenzwerte recherchieren, als Ampel ins KPI-Dashboard). Bei Annäherung: frühzeitig Steuerberater-Flag — der Wechsel in die Umsatzsteuer will vorbereitet sein.
- **Steuer-Rücklage:** Faustregel ~25–30 % vom Gewinn auf ein Rücklagen-Unterkonto (Einkommensteuer kommt trotz § 19).

**4. Jahresabschluss-Vorbereitung:**
- EÜR-Export aus dem Tool für den Steuerberater · alle offenen Steuerfragen (IOSS/Einfuhr, Grenzen, Abschreibungen) gesammelt in `legal/steuerberater-fragen.md`.

**Grenze deiner Rolle:** Du baust Struktur, Automatik und Anleitungen — steuerliche ENTSCHEIDUNGEN trifft ausschließlich der Steuerberater. Keine Steuerberatung simulieren.

---

## TEIL 10D — VERWALTUNGS-COCKPIT (alles Offizielle an einem Ort)

Ziel: Ich finde jede Nummer, jedes Dokument und jede Frist in unter 30 Sekunden — und werde erinnert, ohne selbst dran denken zu müssen.

1. **Cockpit-Datei** `verwaltung/cockpit.md` anlegen und laufend pflegen: Tabelle aller Konten & Registrierungen (ELSTER-Benutzerkonto, LUCID-Registrierungsnummer, duales System, Deutsche-Recycling-Vorgang/EAR, Gewerbeanmeldung, IONOS, Shopify, PayPal, Meta BM, Google Ads, DSers, Klaviyo, Social Handles) — je mit Zweck, Login-URL, hinterlegter E-Mail und Status-Ampel (grün/gelb/rot). **Keine Passwörter in Dateien!** Stattdessen Passwort-Manager empfehlen (z. B. Bitwarden, kostenlos) und mich beim Einrichten anleiten.
2. **Dokumenten-Ablage** `verwaltung/dokumente/` mit Unterordnern (gewerbe/, finanzamt/, lucid/, ear/, vertraege/) — Namensschema `JJJJ-MM-TT_absender_thema.pdf`. Regel: Jedes offizielle PDF wird am Tag des Eingangs abgelegt.
3. **Fristen-Kalender als .ics-Datei** erzeugen, die ich in den Handy-Kalender importiere (Erinnerungen 4 Wochen + 1 Woche vorher): ESt-Erklärung/EÜR (31.07. des Folgejahres) · **LUCID-Jahres-Mengenmeldung (15.05.!)** und Planmengenmeldung · Meldungen ans duale System · EAR-Mengenmeldungen (klären, ob Deutsche Recycling die im Full-Service übernimmt) · §19-Grenzen-Check je Quartal · monatliche Steuer-Rücklage.
4. **ELSTER-Benachrichtigungen aktivieren:** Mein ELSTER → Einstellungen → E-Mail-Benachrichtigung bei neuen Nachrichten einschalten. Zusätzlich dokumentieren, ob Bescheide ab 2027 elektronisch oder per Brief kommen sollen.
5. Cockpit-Pflege ist fester Teil der Monatsroutine aus Teil 10B: Ampeln prüfen, neue Dokumente ablegen, Fristen-Blick.

## TEIL 11 — RECHT (LAUNCH-GATES, nicht verhandelbar)

- **Gate 1 vor Ads:** LUCID ✓ + Lizenzvertrag duales System ✓ + Rechtstexte vom Profi (Händlerbund/IT-Recht-Kanzlei) eingebunden ✓ + Consent Mode v2 ✓.
- **Gate 2 Elektro:** Erst mit bestätigter WEEE-Nr. (Deutsche Recycling); für Geräte mit Batterie/Akku (Würfel-Timer, Lockboxen) zusätzlich die Batterie-Registrierung. NFC-Karten erst nach Einstufungs-Klärung.

**Registrierungs-Scope für Deutsche Recycling (Marke Fokuwa, b2c) — einmal vollständig melden statt später nachregistrieren:**
*Pflicht-Set (V1 + Pro-Pfad, ohne Diskussion anmelden):*
1. Zeitgesteuerte Aufbewahrungs-/Lockboxen (batteriebetrieben, mit/ohne Display)
2. Digitale Timer & LED-Würfel-Timer (Batterie/Akku)
3. Wecker/Lichtwecker & White-Noise-Geräte

*Wunsch-Set (geplante Erweiterungen — im Angebot prüfen, was zusätzliche Gerätearten kosten; günstig → gleich mit anmelden, teuer → später nachmelden, das geht im laufenden Account):*
4. Leuchtmittel (Rotlicht-Glühbirnen) und kleine Leuchten/Nachtlichter/Monitor-Lightbars
5. USB-Ladegeräte & Ladestationen
6. Akku-Massagegeräte (Augen, Nacken, Massagepistole)
7. Luftbefeuchter & kleine Haushalts-Elektrogeräte
8. Matratzen-/Handstaubsauger
9. Messgeräte (z. B. CO₂-Monitor)
10. E-Ink-Schreibtablets & LCD-Schreibtafeln

*Sonderfälle:*
- **NFC-Karten (passiv):** Einstufung (ElektroG ja/nein) verbindlich von Deutsche Recycling klären lassen; falls ja → als Geräteart aufnehmen, erst danach verkaufsfähig.
- **Batterie-Registrierung (BattG):** für ALLE Produkte, die mit eingebauter oder beigelegter Batterie/Akku geliefert werden (Würfel-Timer, Display-Box falls mit Batterie, später Massagegeräte/E-Ink/Knopfzellen-Tafeln). Produkte, die OHNE Batterie geliefert werden (große Lockbox laut Ryan-Team), lösen keine Batteriepflicht aus — Lieferumfang pro Produkt beim Seller abfragen und in `legal/produkt-doku/` dokumentieren.
- Aufgabe für Claude: Aus dieser Liste die fertige Beauftragungs-Mail an Deutsche Recycling formulieren (Pflicht-Set fix, Wunsch-Set als Preisfrage) und den Status in `legal/checkliste.md` tracken.
- Keine Heilversprechen/ADHS-Claims („mehr Fokus, weniger Ablenkung" ist die Grenze). Ohrstöpsel nie als Gehörschutz. Streichpreise nur nach Omnibus-Regel. Lieferzeit 8–14 Tage ehrlich auf PDP + Checkout. Keine Fake-Reviews, keine Fake-Verknappung. Kleinunternehmer/IOSS-Fragen → Steuerberater-Flag, nie selbst entscheiden.

---

## TEIL 12 — PHASENPLAN mit DEFINITION OF DONE

*Reihenfolge = Empfehlung; Recht (P1) und Research (P2) laufen parallel zu allem. Jede Phase endet erst, wenn jede DoD-Box abgehakt ist.*

**P0 Kickoff & Stack** — DoD: Alle offenen Fragen geklärt · Ordner + PLAN.md + TODO.md · Shopify-API verbunden & getestet · Browser-Automation läuft · 3 Fokuwa-Skills angelegt · Unit Economics je Produkt inkl. BE-ROAS in `plan/unit-economics.md` · Referenz-Video analysiert.
**P1 Recht** — DoD: Status-Tabelle in `legal/checkliste.md` · LUCID+Lizenz abgeschlossen · EAR-Vorgang dokumentiert · Rechtstexte beauftragt · NFC-Klärung angefragt.
**P2 Research** — DoD: `research/insights.md` (≥20 Hooks, ≥10 Einwände, Preisanker, Wording) · 10 Teardowns · Swipe-Ordner gefüllt.
**P3 Shopify-Fundament** — DoD: Markt/Versand/Steuern/Domain konfiguriert · Payments live (Shopify Payments für Kreditkarte + Apple/Google Pay, PayPal, Klarna) · Kleinunternehmer-Einstellung in Shopify (keine USt.) · Consent v2 aktiv · Testbestellung im Testmodus erfolgreich · DSers verbunden. Merker: PayPal legt bei neuen Shops oft eine Rolling Reserve an (Auszahlungen anfangs verzögert) — das ist normal, im Cashflow einplanen.
**P4 Produkte & Copy** — DoD: Je Produkt PDP-Copy nach 8er-Struktur aus Research-Insights · FAQ mit echten Einwänden · digitale Gratis-Zugabe (PDF) erstellt · alle 4 Produkte via API angelegt · SEO-Basics gesetzt.
**P5 Design/Theme** — DoD: Theme nach Teil 7 umgesetzt · Startseite (Hero mit Claim, Produkte, Trust, Mini-Story) · Sticky-ATC mobil · Lighthouse Mobile ≥ 90, LCP/CLS im Budget · QA-Screenshots aller Seiten in 3 Breakpoints abgenommen.
**P6 Tracking** — DoD: Pixel+CAPI verifiziert · GA4 läuft · UTM-Konvention dokumentiert · Testkauf-Events (PageView/ATC/Purchase) nachgewiesen.
**P7 Automation** — DoD: Alle Klaviyo-Flows live · Review-App aktiv · Shopify-Flow-Regeln aktiv · Post-Purchase-Survey live · KPI-Dashboard befüllbar · Rechnungs-Automatik + Belegablage nach Teil 10B eingerichtet.
**P8 Meta Ads** — DoD: Struktur nach aktueller Best Practice live · ≥15 Creatives je Startprodukt · Kill-/Scale-Regeln dokumentiert · Budget-Staffel aktiv · Gate 1 + Gate 2 bestätigt.
**P8.5 Qualitäts-Review (Gesamt-Durchsicht vor Launch)** — Bevor irgendetwas live geht, gehst du das komplette Projekt einmal systematisch durch und erstellst einen Prüfbericht (`plan/qa-review.md`). Checkliste:
- **Konsistenz:** Marke, Farben (Tannengrün/Gold/Creme), Claim „Dein Kopf gehört dir." und Modellcodes (FW-…) überall identisch? Keine Alt-Reste (Schwarz-Rot, falscher Claim, „Fokuva")?
- **Compliance-Endkontrolle:** Keine Heilversprechen/ADHS-Claims in Copy und Ads? Ohrstöpsel nie als Gehörschutz? Lieferzeiten ehrlich? Streichpreise Omnibus-konform? Alle Rechtstexte eingebunden?
- **Recht/Gates:** LUCID ✓, duales System ✓, WEEE-Nummer bestätigt ✓ (Launch-Blocker!), GPSR-Label korrekt, Impressum = Berliner Adresse?
- **Technik:** Alle Tracking-Events feuern (Testkauf)? Lighthouse-Budgets erfüllt? Mobile-QA aller Seiten? DSers-Ablauf getestet? Zahlungsarten live?
- **Finanzen/Verwaltung:** Rechnungs-Automatik mit §19-Satz + lückenlosem Nummernkreis? Cockpit gepflegt? Fristen-Kalender importiert?
- **Inhaltlich:** Jede Produktseite nach 8er-Struktur? FAQ mit echten Einwänden? Bilder = echte Sample-Fotos, keine AliExpress-Platzhalter?
Ergebnis: Ampel-Liste (grün/gelb/rot) mit konkreter To-do-Liste für alles Gelbe/Rote. Erst wenn alles grün ist, Freigabe für den Launch. **Diese Durchsicht wiederholst du vor jedem größeren Meilenstein** (z. B. vor dem Ryan-Umzug, vor jeder neuen Produktwelle).

**P9 CRO-Engine & Skalierung** — DoD: Test-Backlog mit ≥10 priorisierten Hypothesen · Survey-Erkenntnisse eingearbeitet · ab Traffic-Schwelle A/B-Tool live · **Ryan-Migrationsplan ausgelöst bei 15–20 Sales/Produkt** · danach Google/PMax + KI-Sichtbarkeits-Phase starten.

**Ordnerstruktur:**
```
fokuwa/
├── BRIEFING.md · PLAN.md · TODO.md
├── plan/  ├── legal/  ├── research/ (insights.md, swipes/)
├── shop/ (setup, produkte/, theme/)
├── cro/ (test-backlog.md, ergebnisse/)
├── ads/ (meta/, google/, ki-sichtbarkeit/)
├── tracking/  ├── automation/ (klaviyo/, flows/)
├── buchhaltung/ (belege/, rechnungen/, EÜR-Export)
├── verwaltung/ (cockpit.md, dokumente/)
├── support/ (templates.md, retouren-regeln.md)
└── assets/ (brand-kit/, produktfotos/, referenz/)
```

---

## TEIL 13 — ARBEITSREGELN & SESSION-PROTOKOLL

1. Phasenweise mit meinem OK; jede Phase endet mit der DoD-Checkliste.
2. Session-Start: IMMER zuerst `TODO.md` lesen, dann weitermachen.
3. Anfängertauglich erklären (Deutsch, du-Form), aber Tempo halten – Ergebnisse vor Theorie.
4. Alles als Datei in der Struktur oben; nichts nur im Chat.
5. Vor Ads-/Tool-Entscheidungen: Websuche nach aktuellem Stand.
6. Nicht klickbar für dich → präzise Klick-Anleitung; ich liefere Screenshots.
7. Nichts erfinden – `[OFFEN: …]` markieren oder fragen. Keine Fake-Daten, nirgends.
8. Brand-Konsistenz über die Fokuwa-Skills erzwingen.

---

### Session-1-Agenda (erster Tag)

Realistisches Tagesziel — Qualität vor Vollständigkeit, `TODO.md` ist die Wahrheit:
1. **Vormittag:** Phase 0 KOMPLETT (Fragen, Zugänge, Shopify-Verbindung bewiesen, Skills, Unit Economics mit Ryan-Quotes + AliExpress-EKs).
2. Phase 1 anstoßen (Rechts-Checkliste, offene Punkte wie Lizenzvertrag duales System benennen).
3. **Nachmittag:** Phase 2 Research starten (Hook-Bibliothek, 3–5 Teardowns) und Phase 3 Shopify-Grundgerüst so weit wie möglich.
4. **Session-Ende:** TODO.md aktualisieren, offene Fragen sammeln, sauberen Übergabepunkt für Session 2 markieren. Nicht hetzen — der Launch-Termin hängt an der WEEE-Nummer, nicht an diesem Tag.

## LOS GEHT'S

Starte mit **Phase 0**: (1) Fasse in 5 Sätzen zusammen, was du verstanden hast. (2) Stelle ALLE offenen Fragen gesammelt (inkl. Produkte-Tabelle, Budget, Status-Lücken aus Teil 3). (3) Richte Zugänge/Skills ein und beweise die Shopify-Verbindung. (4) Lege Ordner, PLAN.md und TODO.md an. Dann warte auf mein OK für die nächste Phase.
