# TODO — Fokuwa

*Stand: 19.07.2026, Session 1 (Phase 0).*

⛔ **HISTORIE — nicht mehr die operative Wahrheit.** Diese Liste gehört zum eingestellten
Fokus- und Elektro-Sortiment. Die gültige Liste ist **`01_TODO.md`**.

⛔ **Klaviyo und Netlify sind gekündigt und beide Konten gelöscht (07.08.2026).** Punkte
unten, die einen Klaviyo-Flow, einen Newsletter über Klaviyo oder ein Netlify-Deploy
verlangen, sind gegenstandslos. **Shopify ist das Frontend.**

## 🎯 DEINE NÄCHSTEN 5 SCHRITTE (alles andere ist erledigt oder wartet darauf)

0. 🔴 **Reverse Charge auf Meta-Werbung klären — vor dem ersten Werbe-Euro.** Meta rechnet über Irland ab. Nach allem, was ich gefunden habe, schuldest du die deutsche Umsatzsteuer auf deine Werbekosten **selbst** (§ 13b UStG) — die Kleinunternehmerregelung schützt davor nicht. Bei 20 €/Tag wären das rund **114 € im Monat obendrauf**, ohne Vorsteuerabzug. Dafür brauchst du eine USt-IdNr. und vermutlich Voranmeldungen. Frage steht ausformuliert in `legal/steuerberater-fragen.md` — Finanzamt anrufen reicht als erster Schritt. **Solange das offen ist, stimmt die Ads-Kalkulation nicht.**
1. 🔴 **Deutsche Recycling hat geantwortet (20.07., 07:12) — Frau Curatolo wartet auf vier Angaben.** Antworttext liegt fertig in `legal/antwort-deutsche-recycling.md`. **Sie bietet auch die Verpackungs-EPR an** — deshalb Lizenzero erstmal aussetzen und ihr Angebot abwarten.
2. **Fristen-Kalender importieren** — `verwaltung/fokuwa-fristen.ics` an dich selbst mailen, aufs Handy, antippen.
3. **ELSTER-Fragebogen einreichen** — Anleitung in `verwaltung/anleitung-fragebogen-steuerliche-erfassung.md`. Muss vor dem ersten Umsatz raus.
4. **Lizenzvertrag duales System** abschließen (Lizenzero, ~39–50 €/Jahr, 15 Minuten online).
5. **Zwei Nachrichten an AliExpress-Verkäufer** — Batteriechemie und Gewichte, die Deutsche Recycling für die Registrierung braucht, plus die vierte Würfel-Zeit. Fertige Texte in `verwaltung/ANLEITUNGEN.md`, Abschnitt 2.

➡️ **Alle Schritt-für-Schritt-Anleitungen stehen in `verwaltung/ANLEITUNGEN.md`.**

## ✅ Entschieden und erledigt

- **Produktfotos:** Lieferantenbilder aufbereiten (User-Entscheid 20.07., Muster erst nach den ersten Verkäufen wegen Budget). Umgesetzt für Würfel, Timer-Box groß und Timer-Box klein. **Ohrstöpsel bewusst ohne Foto** — das einzige textfreie Bild zeigt Lochgitter und Metallplatte und sieht aus wie ein In-Ear-Kopfhörer, was dem Datenblatt widerspricht. Details: `_Doku/bild-audit.md`
- **Würfel-Variante:** A-White (F4 TIMER), 44 × 44 × 64 mm, Ladung über USB-C
- **Ohrstöpsel-Farbe:** Schwarz (Listing hat nur schwarz und blau; ohne Auswahl im Warenkorb wäre „Schwarz oder Blau" ein leeres Versprechen)
- **Meta-Pixel:** angelegt, ID `1250952237031910`, Consent-Banner live und geprüft
- **Rechnungssystem:** kein Tool nötig — im B2C besteht keine Rechnungspflicht. Begründung: `buchhaltung/rechnungssystem.md`

## 🔴 BLOCKER — nur du kannst das (in dieser Reihenfolge)

1. [x] ~~Shopify~~ ✅ **GELÖST 19.07.** — Claude steuert den Admin direkt über dein Chrome (kein Konnektor nötig). Store auf „Fokuwa" umbenannt. *(Optional-Upgrade für später: MCP-Konnektor in der Claude-App verbinden = etwas schneller bei Massen-Uploads; NICHT nötig.)*
2. [x] ~~Chrome öffnen~~ ✅ 19.07. — **alle 4 EKs + Seller-Checks gezogen** (siehe `plan/unit-economics.md`)
3. [ ] **Referenz-Video in `assets/referenz/` legen.** Was das ist: EIN Werbevideo (UGC-/TikTok-Stil), das dir richtig gut gefällt — es dient als Stil- und Hook-Vorlage für unsere eigenen Ad-Skripte (BRIEFING Teil 3+9). Einfach die Videodatei (.mp4) in den Ordner legen. **Falls du keins hast: kein Problem** — ich ziehe in Phase 2 Top-Ads aus dem TikTok Creative Center als Referenz, dann entfällt dieser Punkt.
4. [ ] **ffmpeg-Installation freigeben** (`winget install ffmpeg`) — für die Frame-Extraktion der Video-Analyse (nur nötig, wenn Punkt 3 kommt).
5. [ ] **In-App-Browser-Freigabe:** Wenn ich eine Seite öffne (z. B. fokuwa.de), erscheint eine Freigabekarte pro Domain — bitte bestätigen (für QA-Screenshots/Lighthouse). Solange nutze ich dein Chrome.

## VOR LAUNCH (Mensch) — aus Session 0 übernommen, aktualisiert

*Quelle der [x]-Haken: Session-0-TODO (vom Menschen gepflegt) + BRIEFING Teil 3 — nicht von Claude neu verifiziert. Stimmt etwas nicht mehr, bitte korrigieren.*

- [x] V1 final: Ohrstöpsel + 2 Timer-Boxen + Würfel-Timer — Launch am WEEE-Stichtag
- [ ] 🔴 **PRIO 1: Deutsche Recycling — Antwort da (20.07., 07:12).** Ansprechpartnerin **Ariadni Curatolo**, ariadni.curatolo@deutsche-recycling.de, +49 221 800 332-289. Sie braucht vier Angaben (Kantenlänge über 50 cm, Jahresmenge in Tonnen, Batterien mit Chemie/Stückzahl/Gewicht, Verpackungsmengen in kg). **Antworttext fertig: `legal/antwort-deutsche-recycling.md`.** Sie bietet zusätzlich die **Verpackungs-EPR** an → Preis abfragen und mit Lizenzero vergleichen. **Bestimmt den Launch-Termin!**
- [x] EK je Produkt gezogen (19.07.) — ⚠️ **nur Zwischenstand.** **User-Entscheid 20.07.: Alle vier Produkte wechseln vor dem Launch zum eigenen Lieferanten (Ryans Team). AliExpress ist Übergang.** Damit entfallen: Alternativ-Seller-Suche, Lagerbestands-Risiken, Seller-Bewertungen. Belastbare EKs kommen mit Ryans Angebot (`legal/nachricht-ryan.md`). Bekannt: LB01 24,12 €, LB02 12,97 €. **Folge: LB01 wird bewerbbar** (BE-ROAS 2,53 statt 8,31).
- [ ] Je 1 Sample aller 4 Produkte bestellen — **User-Entscheid 19.07.: nach den ersten paar Verkäufen.** Bis dahin bauen wir mit AliExpress-/eigenen Studio-Bildern; echte Fotos+UGC kommen dann als Conversion-Upgrade nach.
- [ ] Produktfotos nach `assets/produktfotos/` legen (sobald Samples da)
- [ ] Referenz-Video nach `assets/referenz/` legen → *Blocker 3 (optional, Ersatz via Creative Center möglich)*
- [x] Shopify-Trial angelegt („My Store 6", `w1yc0q-6q`, 19.07.) → **Konnektor verbinden = Blocker 1** · [ ] PayPal Business + Meta BM anlegen (Google Ads erst P9)
- [ ] Lizenzvertrag duales System abschließen (LUCID ✓) — **Empfehlung: Lizenzero, ~39–50 €/Jahr bei Kleinstmengen** (online, ~15 Min; Reclay bei <50 kg evtl. günstiger)
- [x] ~~Rechtstexte-Anbieter beauftragen~~ ✅ **entfällt** — eigene Texte wiederverwendet und am 19.07. in Shopify eingefügt (`legal/rechtstexte-fokuwa.md`)
- [x] ✅ Namensform bestätigt: **„Benjamin Nino Zänker"** (User 19.07.) — steht so in allen Richtlinien, keine Änderung nötig
- [ ] ⚠️ **Telefonnummer — die Entscheidung vom 19.07. stand auf halber Grundlage.** Im *Impressum* ist sie wirklich optional (§ 5 DDG, EuGH C-298/07 — E-Mail plus zweiter zügiger Weg genügt). Übersehen wurde die zweite Pflicht: Bei *Fernabsatzverträgen* mit Verbrauchern verlangt Art. 246a § 1 EGBGB Anschrift, **Telefonnummer** und E-Mail. Der frühere Zusatz „soweit verfügbar" wurde durch die Omnibus-Richtlinie zum 28.05.2022 gestrichen — seitdem gilt sie im Verbraucher-Onlinehandel als Pflichtangabe. **Wartet auf Freigabe des Users** (+49 1590 6809155 existiert bereits geschäftlich). Betrifft `web/impressum.html` und `web/kontakt.html`.
- [x] ✅ **Datenschutzerklärung mit Meta-/TikTok-Pixel, GA4, Klaviyo** erstellt + in Shopify eingesetzt (19.07.)
- [ ] 🔴 **DRINGEND: „Fragebogen zur steuerlichen Erfassung" über ELSTER einreichen — muss vor dem ersten Umsatz erledigt sein!** Schritt-für-Schritt: **`verwaltung/anleitung-fragebogen-steuerliche-erfassung.md`** (§ 19 ankreuzen, konservativ schätzen)
- [ ] Separates Geschäfts-/Bankkonto für Fokuwa nutzen
- [ ] fokuwa.com → fokuwa.de-Weiterleitung prüfen (IONOS)
- [x] Werbebudget: **20 €/Tag in der Testphase** (User 19.07., ersetzt die 150 €/Monat aus dem Briefing) — ⚠️ zzgl. voraussichtlich rund 114 €/Monat Reverse-Charge-USt, siehe Punkt 0
- [x] info@fokuwa.de + support@ eingerichtet (IONOS)
- [x] @fokuwa-Handles gesichert (TikTok, IG, YouTube, Pinterest)
- [x] ELSTER-Konto angelegt und aktiviert
- [x] Gewerbe angemeldet · Domains gekauft · Logo/Brand-Kit · LUCID-Registrierung

## PHASE 0 (Claude) — Stand

- [x] BRIEFING.md v15 komplett gelesen; 5-Satz-Zusammenfassung persistiert in `PLAN.md` (Kurzfassung), Fragen mit Kontext unten in dieser Datei
- [x] Ordnerstruktur nach Teil 12 vervollständigt (buchhaltung/, verwaltung/, support/, cro/ergebnisse/, .claude/skills/)
- [x] PLAN.md aufgebaut (alle Phasen + DoD), TODO.md restrukturiert
- [x] 3 Skills angelegt: `fokuwa-brand` · `fokuwa-copy` · `fokuwa-ads`
- [x] Unit Economics v1 in `plan/unit-economics.md` — Formeln, Gebühren (recherchiert), BE-ROAS-Sensitivitäten, Ryan-Quotes; **EK-Zellen [OFFEN: aus Listing]**
- [x] AliExpress-Kurzlinks aufgelöst → 4 Item-IDs dokumentiert
- [x] Verwaltungs-Cockpit-Gerüst `verwaltung/cockpit.md` + Rechts-Checkliste `legal/checkliste.md`
- [x] Konnektoren-Check: Shopify ❌ (Konnektor nicht verbunden; Store existiert) · Supermetrics ✅ (Meta-Login erst P8) · Higgsfield ✂️ gestrichen (0-€-Route) · In-App-Browser ⚠️ (Freigabe nötig) · Chrome-Extension ✅ läuft · ffmpeg ❌
- [x] **Browser-Automation bewiesen** (19.07.: 4 AliExpress-Produktseiten über Chrome ausgelesen)
- [x] **EKs + Seller-Checks gezogen** und in BRIEFING Teil 4 + `plan/unit-economics.md` eingetragen (19.07.)
- [ ] Shopify-Verbindung mit Testabruf bewiesen → **Blocker 1 (Konnektor)**
- [ ] Referenz-Video analysiert (10-Punkte-Raster) → **Blocker 3/4 — optional, Ersatz via Creative Center in P2**

## ✅ FRAGEN BEANTWORTET (User, 19.07.2026)

1. **Shopify-Store:** ✅ erstellt („My Store 6", `w1yc0q-6q`); Einrichtung übernimmt Claude. → Offen nur noch Konnektor (Blocker 1).
2. **Ryan „kleine Box 12,97 €" = FW-LB02** (transparente Display-Box) — bestätigt, in unit-economics eingetragen.
3. **Deutsche Recycling:** noch keine E-Mail erhalten → warten/nachhaken (P1).
4. **Duales System:** User hat keine Präferenz → Claude-Empfehlung nach Recherche: **Lizenzero** (~39–50 €/Jahr Kleinstmengen; Reclay evtl. günstiger bei <50 kg). Abschluss = Mensch.
5. **Rechtstexte:** ✅ **ERLEDIGT 19.07.** — User hat eigene fertige Texte (Ordvik-Master). Auf Fokuwa angepasst und in Shopify eingefügt: Impressum, Kontakt, Widerruf, AGB, Versand. **Kein IT-Recht-Kanzlei-Abo nötig** (Empfehlung zurückgezogen). Offen bleibt nur die Datenschutzerklärung mit Tracking-Tools (vor Ads).
6. **Creatives:** **0-€-Route fixiert** (CapCut + Canva + Gemini + Free-Credits). Higgsfield gestrichen — kein Setup nötig.
7. **Steuerberater:** erstmal ohne — Fragen sammle ich trotzdem in `legal/steuerberater-fragen.md` (Flag bleibt: §19/IOSS vor nennenswertem Umsatz klären).
8. **Samples:** ✅ nach den ersten paar Verkäufen (User 19.07.). Bauen läuft solange mit AliExpress-/Studio-Bildern.
9. **Rechnungstool:** Claude-Empfehlung nach Recherche: **Lexware Office** (ab ~7,90 €/Monat, beste Shopify-Anbindung für kleine Shops; sevDesk teurer im Buchhaltungstarif). Einrichtung in P7.
10. **fokuwa.com→fokuwa.de:** ✅ steht.

## ⚙️ P3 SHOPIFY-FUNDAMENT — Stand 19.07. (Claude, über Chrome-Admin)
- [x] Store-Name → **Fokuwa** · Shop-Adresse Hindenburgdamm 135, 12203 Berlin
- [x] **Standardsprache Englisch → Deutsch** (betraf Checkout, Cookie-Banner, Passwortseite, 404, Theme!)
- [x] Steuern geprüft: **Kleinunternehmer-konform** (0 %, Preise = Endpreise, keine USt. auf Versand) — nichts zu ändern
- [x] Markt: nur Deutschland · Versand: nur DE, **„Kostenloser Versand · 8–14 Werktage"** (Express + 5,99 € + EU + International gelöscht)
- [x] **Cookie-Banner**: Shopify-eigenes Banner ist aktiv und sichtbar in DE → **keine kostenpflichtige Consent-App nötig**
- [x] Daten-Hosting liegt in der EU ✓
- [x] ✅ **Zahlungen live** (User, 19.07.): Shopify Payments akzeptiert + Auszahlungen aufs N26-Konto · Karten, **Apple Pay, Google Pay, Klarna**, Shop Pay · **PayPal aktiv**
- [x] ✅ **Erstes Produkt angelegt:** „Fokuwa Fokus-Würfel – Pomodoro-Timer zum Umdrehen", 26,95 €, SKU **FW-PT01**, **Steuer aus**, Inventar aus, Kosten 5,79 €, Anbieter Fokuwa (ID 10956239602001)
- [x] ✅ **Shop-Durchlauf bis Warenkorb geprüft** — Ergebnisse in `plan/qa-review.md`
- [ ] **DU: Geschäftsdaten** (Unternehmensart/Steuernummer) — sinnvoll erst nach dem ELSTER-Fragebogen
- [ ] Testbestellung im Testmodus (geht erst mit Zahlungen)

## ⭐ ARCHITEKTUR GEÄNDERT 19.07. — eigene Website statt Shopify-Storefront
**User-Direktion:** Kein fertiger Shopify-Store. Die Kundenseite wird selbst gebaut, Shopify ist nur Checkout-Backend. Conversion-Anspruch: Niveau der besten DTC-Seiten (Apple).
- Gebaut: `web/brand.css` · `web/index.html` · `web/fokus-wuerfel.html` · `web/app.js`
- Kauf-Link: `https://w1yc0q-6q.myshopify.com/cart/54361754796369:1`
- Folge: Das Shopify-**Theme** ist jetzt fast egal (die englischen Theme-Texte aus `plan/qa-review.md` verlieren an Gewicht) — **wichtig bleibt der Checkout selbst** (Sprache + „Inkl. … Steuern"-Hinweis).
- Offen: echte Produktfotos · Copy nach Research · weitere Produktseiten · Consent/Pixel · Lighthouse · Hosting (Netlify) + Domain fokuwa.de

## ❓ ENTSCHEIDUNG NÖTIG — Checkout-Test
Der Checkout selbst ließ sich nicht prüfen: Die Admin-Vorschau reicht nur bis zum Warenkorb, danach greift der Passwortschutz. Damit ich Checkout-Sprache, Steuerzeile, Versandanzeige und die Rechtslinks in der Checkout-Fußzeile prüfen kann, brauche ich eins von beiden:
- **(a)** Du schaltest den **Passwortschutz kurz aus** (Onlineshop → Konfigurationen → Passwortschutz), ich prüfe den Checkout, du schaltest ihn wieder an. *(Empfohlen — schnell, kein Geld im Spiel.)*
- **(b)** Du machst **eine echte Bestellung** an deine eigene Adresse und erstattest sie danach. Testet zusätzlich Bestellmail + DSers-Weg — und du bekommst gleich dein Sample-Produkt.

*(Das Shop-Passwort lautet `skeast` — Bestellungen mit echtem Geld oder Passworteingaben mache ich nicht selbst.)*

## ✅ AUTONOM ERLEDIGT (19.07., Auftrag „arbeite weiter bis alles done ist")
- [x] **Alle 4 Produkte in Shopify** (Steuer aus, Inventar aus, aktiv, EK hinterlegt) + **4 Produktseiten** auf der eigenen Website
- [x] **Rechtsseiten direkt auf der Website** (Impressum, Datenschutz, AGB, Widerruf, Versand) — keine Shopify-Weiterleitung mehr
- [x] **Spec-Recherche** auf allen Original-Listings, Ergebnisse eingetragen (`plan/sourcing-produkte.md`)
- [x] **Batterie-Dokumentation** `legal/produkt-doku/lieferumfang-batterien.md` — LB01 ohne Batterie → **BattG entfällt**
- [x] **Mail an Deutsche Recycling** fertig formuliert: `legal/mail-deutsche-recycling.md` → **nur noch abschicken**
- [x] **Support-Vorlagen** `support/templates.md` (7 Fälle) + **Retouren-Regeln** `support/retouren-regeln.md` (Wertgrenzen-Entscheidung)
- [x] **Steuerberater-Fragen** gesammelt: `legal/steuerberater-fragen.md`
- [x] **Fristen-Kalender** `verwaltung/fokuwa-fristen.ics` → aufs Handy schicken und antippen
- [x] **KPI-Dashboard + Tages-/Wochenroutine** `plan/kpi-dashboard.md`
- [x] **Cookie-Banner `web/consent.js`** gebaut, aber **bewusst inaktiv** — startet erst, wenn Pixel-IDs eingetragen sind

## ✅ RESEARCH FERTIG (19.07.) — `research/insights.md`
34 Hooks in 6 Angles · 18 Einwände mit Beleg und FAQ-Antwort · 31 Wettbewerbspreise · Wording-Guide · Teardown mit 6 Marktlücken. **12 Belege wurden im Fabrikations-Check aussortiert** und sind mit Begründung dokumentiert.

**Sofort umgesetzt:**
- [x] **Notfall-Block oben auf beiden Box-Seiten** („Du sperrst dein Handy weg, nicht dich selbst") — laut Research das Kategorie-Entscheidungskriterium, das **kein einziger geprüfter Shop sichtbar beantwortet**
- [x] **Größen-Entscheidungshilfe bei den Ohrstöpseln** — Amazon warnt bei **beiden** Marktführern (Loop, Alpine) vor Retouren wegen Passform, nicht wegen Dämpfung

**✅ ENTSCHIEDEN 19.07. — Ohrstöpsel-Preis 26,95 € → 23,95 €**
Liegt jetzt knapp unter Loop Quiet 2 (24,95 €) und Alpine Silence (regulär 24,95 €), deutlich über No-Name (9,99 €). Kostet 2,82 € Deckungsbeitrag je Stück, BE-ROAS steigt 1,56 → 1,66. In Shopify **und** auf allen Seiten geändert, serverseitig geprüft.

**✅ ENTSCHIEDEN 19.07. — Werbebudget Testphase 20 €/Tag** (statt 150 €/Monat aus dem Briefing)
`ads/meta/creative-matrix.md` neu gerechnet: Creative-Tests werden viermal schneller lesbar, die Meta-Lernphase wird aber weiterhin nicht erreicht (~14 %). Neu darin: **Stop-Loss nach 4 Wochen / ~560 €**, falls kein Creative eine Hook-Rate über 25 % schafft. Erwartung Monat 1: 10–20 Verkäufe, Verlust ist normal.

**Noch offen aus dem Research:**
- [ ] Reddit war komplett blockiert, kritische Amazon-Bewertungen (1–2 Sterne) hinter Login → schärfere Einwände existieren wahrscheinlich, wurden aber nicht gesehen (~1 h im eingeloggten Browser)
- [ ] 11 Produktfakten fehlen für die Copy (`insights.md` Abschnitt 7.3) — u. a. Notentriegelung, Akkulaufzeit, Maße

## NÄCHSTE SCHRITTE (nach User-OK)
- P0-Rest: Shopify-Testabruf, sobald Konnektor verbunden (Blocker 1) · Video-Analyse, falls Referenz-Video kommt (sonst Ersatz in P2)
- P1: Beauftragungs-/Nachhak-Mail an Deutsche Recycling formulieren (Pflicht-Set fix, Wunsch-Set als Preisfrage, NFC-Einstufung) + `legal/steuerberater-fragen.md` anlegen
- P2: Research (Hook-Bibliothek ≥20, Teardowns, Swipes) — läuft über dein Chrome
- P3/P4: LB01-Alternativ-Seller finden + Entscheidung (nicht bewerben vs. VK 48,95 € vs. Ryan früh) — siehe `plan/unit-economics.md` „Ehrliche Lesart"
