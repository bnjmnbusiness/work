# Mysvik — Router

## ⚠️ DEPLOY
Zu Netlify geht **ausschließlich** der Unterordner `website/` — niemals der Markenordner.
Freigabe prüfen mit: `.\00_FIRMA\50_Skripte\deploy.ps1 -Marke Mysvik`
Grund: Neben `website/` liegen Einkaufspreise und Lieferanten-Item-IDs. Die gehören nie ins Netz.

## ⚠️ Diese Marke hieß früher NORDWOLKE

Der Kunde sieht überall „Mysvik". Im Hintergrund leben drei Altlasten weiter, die eine neue
Sitzung kennen muss, bevor sie etwas für einen Fehler hält:

- **Der Shopify-Anzeigename lautet möglicherweise noch „NORDWOLKE".** Die Doku widerspricht
  sich hier — welcher Name im Admin steht, ist ungeprüft. Steht als offener Punkt im TODO.
- **Der Store-Handle wurde nie umbenannt** (anders als bei Kvistra und Ordvik). Das ist kein
  Versehen: Ein Handle-Wechsel bricht jeden Kauf-Link, und der alte Name taucht kundenseitig
  nirgends auf.
- **Der Bilderordner heißt `assets/lieferantenbilder/blanket-hoodie/` mit Dateien `nordwolke-*`.**
  Kosmetisch, aber nicht umbenennen, ohne die Fundstellen zu prüfen.

Der Rabattcode für das Hoodie-Bündel trägt ebenfalls einen Namen aus dieser Zeit. Er ist aktiv
und funktioniert — **nicht umbenennen**, sonst sterben die Bündel-Links.

## Was diese Marke ist

Mysvik verkauft **Homewear und Wärmetextilien für zuhause** — Blanket Hoodie, Plüsch-Hausschuhe,
Thermo-Leggings und zwei Pyjama-Sets — an Frauen zwischen 25 und 55, die abends auf dem Sofa
frieren und die Heizung nicht höher drehen wollen. Der Anlass ist die kalte Jahreshälfte.

**Ton:** warm, ruhig, konkret. Beschreibt ein Gefühl, ohne es zu beschwören.
**Ausdrücklich nicht:** Hygge-Kitsch, Weihnachtspathos, Energiespar-Rechnungen, Öko-Behauptungen.
Die Marke gewinnt über ein Alltagsgefühl, das jede Kundin kennt — nicht über ein Versprechen.

## Wo was steht

| Frage | Datei |
|---|---|
| IDs, Preise, Handles, Pixel | `00_FAKTEN.md` ← **die Wahrheit** |
| Was ist noch zu tun / Launch-Gates | `01_TODO.md` |
| Was ist passiert, was haben wir gelernt | `02_LOG.md` |
| Marken-Optik und Tonfall | `10_marke.md` |
| Produkte: Quelle, Kalkulation, Specs | `20_produkte.md` |
| Shopify-Einstellungen, Versand, Fulfillment | `30_shop.md` |
| GPSR, Textilkennzeichnung, Claim-Verbote | `50_recht.md` |
| Person, Steuer, Register, Fristen | `..\..\00_FIRMA\` |
| Handgriffe (Shopify, DSers, Bilder, Deploy) | `..\..\00_FIRMA\40_Wissen\` |

## Arbeitsregeln
Es gelten R1–R14 aus `..\..\00_FIRMA\04_ARBEITSREGELN.md`. Besonders:
**R5** nichts erfinden · **R6** `website/` ist öffentlich · **R7** Sicherheitsgrenze ·
**R8** keine erfundenen Bewertungen · **R13** kein DSers-Push.

## Verbote dieser Marke

1. **Keine Materialangabe ohne schriftliche Lieferantenbestätigung.** Die Produktseiten nennen
   heute Zusammensetzungen, die niemand bestätigt hat. Textilkennzeichnung ist EU-Pflicht und
   bei falscher Angabe abmahnbar — Details und die betroffenen Sätze in `50_recht.md` §1.
2. **Keine Wärme-, Gesundheits- oder Heizkostenversprechen.** Kein „hält dich den ganzen Winter
   warm", kein „spart Heizkosten", keine Grad- oder Euro-Angaben. Erlaubt ist, was das Produkt
   beschreibt (gefüttert, dick, weich), nicht was es bewirken soll. Siehe `50_recht.md` §2.
3. **Im GPSR-Block steht „Hersteller", nicht „Verantwortlicher in der EU".** Wer unter eigener
   Marke verkauft, ist Quasi-Hersteller (Art. 13 GPSR). ✅ Auf allen fünf Produktseiten am
   2026-07-23 korrigiert — **live wird es erst mit dem nächsten Netlify-Deploy.** Wortlaut in
   `50_recht.md` §3; nicht zurückbauen.
4. **Kein Streichpreis, kein „statt", kein „UVP".** Omnibus-Regel: durchgestrichen darf nur
   werden, was in den 30 Tagen davor tatsächlich verlangt wurde. Es gab nie einen Vorpreis.
5. **Keine erfundenen Bewertungen und kein „Bekannt aus".** Wurde 2026-07-14 bewusst entfernt
   und durch ein ehrliches Versprechen ersetzt. Nicht zurückbauen.
6. **Kein „Push to Shopify" in DSers.** Ein Push hat hier schon einmal alle Preise und
   Varianten-IDs überschrieben und jeden Kauf-Link getötet. Die Geschichte steht in `02_LOG.md`.

## Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Domain-/Plan-Käufe,
Werbung schalten und rechtliche Freigaben macht **nur der Nutzer**. Im TODO als `[USER]`.

## Sitzungs-Protokoll
**Start:** `01_TODO.md` lesen, dann `00_FAKTEN.md`.
**Ende (drei Handgriffe):** Fakten korrigieren · erledigte TODOs löschen · drei Zeilen ins LOG.
