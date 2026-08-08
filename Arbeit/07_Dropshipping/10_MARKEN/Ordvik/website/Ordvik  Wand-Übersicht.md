# ORDVIK — Wand-Übersicht
*Stand 04.08.2026 · gilt bis auf Widerruf · Zahlen mit Quelle im Chat-Verlauf*

---

## 1 · Die drei Dinge, die ich HEUTE tue

1. **Messung aktivieren** — Consent-konformes Tracking + UTM per sessionStorage in Cart-Attribute durchschleifen. Ohne Baseline ist alles andere blind.
2. **Muster-Ankunfts-Protokoll anlegen** — Nachmess-Liste (Maße/Material), Foto-Shotlist, Unboxing-Dreh, Lieferzeit-Stoppuhr. Paket kommt → ein Tag Arbeit → Fotos + erstes Video + verifizierte Produktdaten.
3. **Flanken schließen** — DSers deinstallieren, 2FA prüfen, „My Store 4 - entity" umbenennen, support@ordvik.de, Retoureweg + Rechnungsweg festlegen, AV + SCC mit dem jetzt bekannten Lieferanten starten.

---

## 2 · Vor dem 11.08. mit Claude Max erledigen

1. **Umbau-Grundgerüst**: Astro-Projekt, Komponenten (Header/Footer/Consent/Cart), alle 17 Seiten migriert, Kaufweg 1:1, Playwright-Test der Kaufkette.
2. **Messungs-Layer mitverbaut** (nicht 17-mal nachträglich).
3. **cart.js konsolidieren + BUNDLE20-Fix** (Clear-Logik: nur beim ersten Add leeren).
4. **Skill-Migration**: `/init` → AGENTS.md; `/import-from-cc-codex`; danach liest Kimi Code die `.claude/skills` mit.
5. **Design-System als Code-Tokens** (Farben, Typo, Motion — Werte unten).

---

## 3 · Werkzeug-Entscheidungstabelle (Kurzform)

| Aufgabe | Werkzeug | Modell | Kosten/Monat |
|---|---|---|---|
| Website-Umbau, Frontend | Claude Code → danach Kimi Code CLI | Kimi K3 | im Abo |
| Gemeine Bugs, Logik | Claude Code | Opus 5 | im Abo |
| Recherche mit Quellen | Kimi Chat | K3 / Deep Research | im Abo |
| Texte, Skripte, Hooks | Kimi Chat | K3 | im Abo |
| Bulk/Automatisierung per API | n8n (selbst gehostet) + kimi-k2.7-code | K2.7 | ~6 € Server + Token-Cent |
| Higgsfield bedienen | Claude im eigenen Browser | — | (Higgsfield: SPÄTER) |
| Shopify-Admin | du klickst, Anleitung von Kimi | — | — |
| Kundendaten-Analysen | keine Cloud-KI — erst anonymisieren | — | — |

**Vollbewertung (20 Werkzeuge):** SOFORT = GitHub (0 €) · VS Code (0 €) · Kimi Allegretto · Claude Pro. SPÄTER = TrackiPal (erst bei PayPal-Hold) · ElevenLabs (erst bei Stimm-Formaten) · n8n (ab ~10–20 Best./Monat) · Higgsfield (erst nach Format-Beweis) · Resend (erst bei eigenen Transaktionsmails) · Notion (nur bei Teamwachstum). UNNÖTIG = Wispr Flow · Antigravity · Apollo.io · Beehiiv · Linear · Gemini-Abo · checkvibe.dev/outdo.one/Funnel Spot AI/„AI Marketing Manager" (nicht identifizierbar → nicht kaufen). FALSCH = Lemon Squeezy (MoR für Digitales) · Webflow (Entweder-oder, entschieden) · slidey.app.

---

## 4 · Monatliche Fixkosten (brutto, inkl. 19 % wo Auslands-Abo)

| Posten | jetzt | ab Datum | dann |
|---|---|---|---|
| Shopify ×2 | 2 € | **14.10.2026** | **72 €** |
| Kimi Allegretto | 46,41 $ | — | — |
| Claude Pro (nach Max) | 23,80 $ | 11.08.2026 | — |
| Klaviyo | 0 € | ab 251 Kontakten | ~24 $ |
| **Summe** | **~70 $ + 2 €** | ab 14.10. | **~70 $ + 72 €** |

Weitere Daten: **10.10.2026** erste Umsatzsteuer-Voranmeldung · **vor erstem Verkauf**: Produkthaftpflicht · **25.000 € Umsatz (2026, Gründungsjahr)**: Ende Kleinunternehmer — bei Ø 40 € AOV ≈ **52 Best./Monat**.

---

## 5 · Fahrplan

**Phase A — jetzt bis Muster-Ankunft:** Messung · Flanken · Umbau-Start (Claude Max) · AV/SCC + Versicherung.
**Phase B — Muster da:** Nachmessen · Fotos · Unboxing-Video · Lieferzeit-Messwert · Selbstbestellung durchs eigene System (Kettentest).
**Phase C — Umbau fertig + Livegang:** 17 → Komponenten · Kaufweg-Test · Launch-Prüfung (Ampel-Skill) · 1. Verkauf.
**Phase D — Traktion:** 1–2 Videos/Tag · jede Woche Format-Auswertung · Gewinner-Formate skalieren.
**Phase E — 1.000 €/Monat:** ≈ **44–60 Bestellungen/Monat** (Ø DB nach Gebühr 18,86–26,05 €). ⛔ Grenze im Blick: das liegt knapp ÜBER der 25k-KU-Marke im Jahreslauf → Regelbesteuerung rechtzeitig vorbereiten (Preise, UVA), nicht überraschen lassen.

---

## 6 · Design-System (Zahlen)

**Farben:** Papier `#f2ede4` · Tinte `#22201d` (Kontrast 13,9:1 = AAA) · Camel `#a6763f` **3,4:1 → NUR große Texte/Icons/Linien, nie Fließtext oder kleine Links.**
**Typo:** Newsreader · Basis 18 px · Skala 1,333 → 13,5 / 18 / 24 / 32 / 43 / 57.
**Abstand:** 4er-Basis → 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.
**Motion:** Dauern 120 / 200 / 320 / 480 ms · Easing `cubic-bezier(0.22, 1, 0.36, 1)` · Blur-Reveal: `blur(12px)→0` + Opazität, 480 ms, 60 ms Stagger, NIE am LCP-Element · Karten-Hover: `translateY(-4px)` + Schatten + Bild `scale(1.04)`, 320 ms · `prefers-reduced-motion`: alles aus (BFSG-Pflicht).
**CWV-Budget:** LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 · kein JS-Animations-Framework (0 KB statt 60 KB).

---

## 7 · Zahlen-Merkblatt

- 1.000 € Gewinn ≈ 44–60 Best./Monat · 3.000 € ≈ 120–166 (unter KU unmöglich → Regelbesteuerung).
- TikTok: neu = 1–2 Videos/Tag; jedes Video startet im 200–300er-Testpool; Baseline nach ~100 Videos.
- Ads-Signal: 1 Video ≥ 50.000 Views **und** ≥ 5 UTM-zugeordnete Käufe → dieses Creative bezahlen.
- Higgsfield (nur wenn bewiesen): 20 Videos/Monat in Kling 720p = 420 cr (mit Iteration ~1.050) → mittlere Stufe; 1080p-Seedance = 2.700 cr → Ultra. **Maßgeblich: dein Checkout.**
