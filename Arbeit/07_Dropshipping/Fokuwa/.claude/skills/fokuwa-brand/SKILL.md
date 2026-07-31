---
name: fokuwa-brand
description: Fokuwa Design-DNA — Farben, Typografie, Ton, Layout-Prinzipien, Logo-Regeln und verbotene Muster. Bei JEDER gestalterischen oder textlichen Arbeit an Shop, Theme, Ads, E-Mails, Social oder Assets für Fokuwa laden.
---

# Fokuwa Brand-Skill

Quelle der Wahrheit: `BRIEFING.md` Teil 2 + Teil 7. Bei Widerspruch gewinnt das BRIEFING.

## Marke (fix)
- **Name:** Fokuwa (Schreibweise exakt so — nie „Fokuva"; P8.5-Konsistenz-Check).
- **Claim (offiziell):** „Dein Kopf gehört dir." — auf Hero, Verpackung, in Ads. Keine anderen Claims verwenden.
- **Positionierung:** Fokus- & Produktivitäts-Brand. Ein Versprechen: mehr Fokus, weniger Ablenkung.
- **Domains:** fokuwa.de (Haupt), fokuwa.com (Redirect). E-Mail: info@fokuwa.de, support@fokuwa.de.
- **Modellcodes:** FW-EP01 Ohrstöpsel · FW-LB01 Timer-Lockbox groß · FW-LB02 transparente Display-Box · FW-PT01 Pomodoro-Würfel · FW-NC01 NFC-Karten (Pipeline). Überall identisch (Shopify-SKU, GPSR-Label, Ryan-Liste).

## Farben (fix)
| Rolle | Name | Hex |
|---|---|---|
| Primär, Text, Marke | Tannengrün | `#2E3D34` |
| Akzent (NUR der Punkt) | Gold | `#C4995B` |
| Helle Flächen | Creme | `#F3F1EB` |
| Dunkle Flächen | Dunkelgrün | `#1B201C` |
| Sekundär | Salbei | `#A9BCA9` |

**GOLD-REGEL (hart):** Gold nur für den Logo-Punkt + maximal EIN Akzent-Element pro Screen. Nie goldene Textwände, nie goldene Buttons UND goldene Badges gleichzeitig.

## Typografie & Layout
- Klare Sans, Theme-nah (Manrope-artig). Wortmarken-Schrift: Jost *(Quelle: `assets/brand-kit/README.md`, nicht BRIEFING)*.
- Basis 16–17 px, Skala ~1,25. H1 = EIN kurzer Satz, nie Textwände. Zeilenlänge 60–75 Zeichen.
- **Ein Gedanke pro Screen. Weißraum ist ein Feature.** Konsistentes Grid, großzügige Abstände, dezente Radien, keine Schatten-Orgien, Motion sparsam (max. sanfte Fades).
- Das Design selbst beweist das Markenversprechen (Fokus = Ruhe).

## Ton
- Deutsch, du-Form, ruhig, präzise, selbstbewusst. Kurze Sätze.
- Verboten (BRIEFING Teil 2): Ausrufezeichen-Flut, Marktschreier.
- Verboten (Skill-Konvention, Ergänzung im Geist von Teil 2): Emoji-Spam, KI-Floskeln („Entdecke die Welt von…", „Tauche ein…", „revolutionär", „game-changer").
- Die Marke ist das Gegenteil einer lauten App.

## Logo & Assets
- Komplettes 14-teiliges Vektor-Set: `assets/brand-kit/` (Icons rund/quadratisch/dunkel/invertiert, Lockups horizontal/vertikal/kompakt ± Claim, Wortmarke, Favicon, Claim-Variante, Hintergründe, Anwendungen — je SVG + PNG).
- GPSR-Label-Vorlage: `assets/brand-kit/fokuwa-gpsr-label-FINAL.pdf/.svg` (60×40 mm).
- `assets/brand-kit/archiv-schwarz-rot/` ist ARCHIV — nie verwenden.

## Verbotene Muster (hart, aus Teil 1 + 11)
- Kein Fake-Countdown, kein Fake-Lagerbestand, keine erfundenen Reviews, keine erfundenen Rabatte, keine Dark Patterns.
- Echte Knappheit und echte Beweise sind erlaubt und stark.
- Keine Alt-Reste: Schwarz-Rot-Assets, verworfene Claims („Fokus zum Anfassen.", „Echtzeit statt Bildschirmzeit.").

## Performance-Budgets (hart, Teil 7)
- Lighthouse Mobile ≥ 90 · LCP < 2,5 s · CLS < 0,1 · Bilder WebP, korrekt dimensioniert, lazy.
- App-Minimalismus: jede Shopify-App muss ihren Speed-Preis wert sein.
- QA-Ritual je Seite: Screenshots bei 390/768/1440 px + Checkliste (Umbrüche, Kontraste, ATC sichtbar, Ladezeit).
