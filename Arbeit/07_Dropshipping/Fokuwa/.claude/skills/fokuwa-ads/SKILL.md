---
name: fokuwa-ads
description: Fokuwa Ads-System — Creative-Matrix (5 Angles × 3 Hooks), Naming-Konvention, Kill-/Scale-Regeln, Budget-Realität 150 €/Monat und das 10-Punkte-Analyse-Raster. Bei allen Ads-/Creative-Arbeiten (Meta, TikTok, organisch) laden.
---

# Fokuwa Ads-Skill

Quelle der Wahrheit: `BRIEFING.md` Teil 9. Zahlen (Ziel-CPA, BE-ROAS): `plan/unit-economics.md`. Hooks/Einwände: `research/insights.md`.

## ⚠️ Faktenlage Bildschirmzeit (Research 19.07.2026 — nicht vergessen)
**Die Handynutzung in Deutschland ist 2026 erstmals GESUNKEN** (Postbank-Digitalstudie 2026: 67 statt 72 Std. online/Woche, Smartphone 23,9 statt 26 Std.). Hooks im Stil „immer schlimmer, immer mehr Bildschirmzeit" sind damit **faktisch falsch und angreifbar**.
**Der belegte, stärkere Winkel:** „31 % der 18–39-Jährigen wollen ihre Handynutzung in den nächsten 12 Monaten reduzieren" — das ist Kaufabsicht statt Elend.
Alle belegten Hooks: `research/insights.md`. **Nur Zahlen mit ✅ verwenden**, ⚠️-Belege vorher nachprüfen.

## Fertige Arbeitsmittel
- **`ads/meta/creative-matrix.md`** — Kampagnenstruktur, 5 Angles × 3 Hooks, 5 Video-Skripte Szene für Szene, Namenskonvention, Budget-Staffel Woche 1–4
- **`research/insights.md`** — 34 belegte Hooks, 18 Einwände, 31 Preisanker, Wording-Guide
- **`plan/kpi-dashboard.md`** — Ziel-CPA und Break-even-ROAS je Produkt

## Budget-Realität (aktualisiert 19.07.2026)
- **Testphase: 20 €/Tag ≈ 600 €/Monat** (User-Entscheid, ersetzt die 150 €/Monat aus BRIEFING Teil 9).
- Trotzdem: **EINE Kampagne, EINE Anzeigengruppe, 5–6 Creatives.** Eine zweite Anzeigengruppe lohnt erst ab ~50 €/Tag.
- Lernphase (50 Conversions/Woche) wird auch bei 20 €/Tag **nicht** erreicht (~14 %). Creative-Tests werden aber viermal schneller lesbar.
- **Stop-Loss:** Wenn nach 4 Wochen (~560 €) kein Creative eine Hook-Rate > 25 % und einen CPA unter dem Doppelten des Ziels schafft → Kampagne aus, nicht nachlegen.
- Erwartung Monat 1: 10–20 Verkäufe, **Verlust ist normal**. Organischer TikTok/IG-Content trägt weiter mit.
- Meta zuerst. Vor jedem Setup: Websuche nach aktuellen Kampagnenstruktur-Best-Practices (Stand heute).

## Creative-Matrix
- Je Produkt: **5 Angles × 3 Hooks = 15 Basis-Creatives** (Video-Skripte Szene für Szene + statische Konzepte).
- **Pflicht-Hook:** eigener Bildschirmzeit-Screenshot („6 h 47 min/Tag = 103 Tage im Jahr").
- Stil-Referenz: Video in `assets/referenz/` (per Frame-Extraktion analysiert).
- Hooks aus `research/insights.md` (Hook-Bibliothek ≥ 20) ziehen, nicht neu erfinden.

## Naming-Konvention (überall identisch)
- **Creative:** `[SKU]_[Angle]_[HookNr]_[Format]_[Version]` → z. B. `FW-LB01_ScreenTime_H02_9x16_v1` (SKU = voller Modellcode, wie überall)
- **Kampagne:** `FW_[Ziel]_[JJMM]` → z. B. `FW_Test_2609` · **Ad-Set:** `[SKU]_[Zielgruppe]` · **Ad:** = Creative-Name.
- UTM-Konvention aus `tracking/` verwenden (wird in Phase 6 fixiert).

## Kill-/Scale-Regeln (hart)
- **Kill:** Creative ohne Kauf, sobald Spend = 1,5× Ziel-CPA → aus.
- **Scale:** ROAS > Ziel über 3 Tage in Folge → Budget +20 %/Tag.
- Ziel-CPA (= Break-even-Deckungsbeitrag) und BE-ROAS je Produkt aus `plan/unit-economics.md` — nie aus dem Bauch.

## 10-Punkte-Analyse-Raster (JEDE Video-Ad — eigene wie Konkurrenz)
1 Hook (erste 3 s) · 2 Skript · 3 Szene für Szene · 4 Editing · 5 Audio · 6 verwendetes Framework · 7 psychologische Trigger · 8 Zielgruppe · 9 Stärken · 10 konkrete Verbesserungen.

## Workflow & Tools
- **Vor Launch (Phase 2):** Top-Ads der Konkurrenz (TikTok Creative Center Region DE, Meta Ads Library) durchs Raster ziehen → `research/insights.md` + Screenshots in `research/swipes/`.
- **Nach Launch (wöchentlich):** Winner- UND Loser-Ads analysieren, mit Meta-Daten der letzten 30/7/3 Tage gegenprüfen (Supermetrics) — Drop-off-Punkt finden, Winner-Struktur klonen → neue Varianten in Matrix + Testing-Plan.
- **Creative-Erzeugung:** echte Sample-Videos sind die Hauptquelle (Schnitt: CapCut). Higgsfield MCP (falls verbunden) generiert Zusatz-Varianten aus Produktfotos (UGC-Stil, 9:16) — als Ergänzung, NIE als Ersatz. 0-€-Route: Gemini-Bildmodell + Canva-Konnektor + Free-Credits Kling/Hailuo.
- Jedes Test-Ergebnis (Winner/Loser/Learnings) in `cro/ergebnisse/` dokumentieren und in diesen Skill zurückspielen.

## Ethik & Compliance (gilt auch für Ads — Details im Skill fokuwa-copy)
- Null Dark Patterns: kein Fake-Countdown, keine Fake-Verknappung, keine erfundenen Reviews/Rabatte.
- Keine Heilversprechen/ADHS-Claims; Ohrstöpsel nie als Gehörschutz.
- Ads erst an, wenn Gate 1 + Gate 2 (BRIEFING Teil 11) bestätigt sind. Ads schalten/Geld ausgeben macht der Mensch.
