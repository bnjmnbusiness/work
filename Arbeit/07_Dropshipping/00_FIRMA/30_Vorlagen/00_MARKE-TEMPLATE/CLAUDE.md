# <MARKE> — Router

> **Vorlage.** `<MARKE>`, `<kategorie>` usw. ersetzen und diese Zeile löschen.
> Diese Datei ist **zeitlos**: keine IDs, keine Preise, keine Daten. Die stehen in `00_FAKTEN.md`.
> Zielgröße: unter 80 Zeilen.

## ⚠️ FRONTEND
**Shopify ist das Frontend.** Diese Marke hat keine eigene Website und bekommt keine — es
gibt seit dem 07.08.2026 keinen Hoster und keinen Deploy mehr. Alles, was Kunden sehen,
wird im Shopify-Admin gepflegt.

⛔ **Nichts aus diesem Ordner wird jemals hochgeladen.** Hier liegen EK-Preise,
Lieferantenquellen und interne Notizen. Öffentlich wird nur, was von Hand in Shopify
eingetragen wird — beim Einfügen von Texten und Bildern selbst darauf achten.

## Was diese Marke ist
<Zwei Sätze: Sortiment, Zielgruppe, Tonfall. Beispiel: „Ordvik verkauft funktionale Taschen
und Ordnung fürs Gepäck an Menschen, die viel unterwegs sind. Ton: ruhig, sachlich,
erwachsen — nie verspielt.">

## Wo was steht

| Frage | Datei |
|---|---|
| IDs, Preise, Handles, Pixel | `00_FAKTEN.md` ← **die Wahrheit** |
| Was ist noch zu tun / Launch-Gates | `01_TODO.md` |
| Was ist passiert, was haben wir gelernt | `02_LOG.md` |
| Marken-Optik und Tonfall | `10_marke.md` |
| Produkte: Quelle, Kalkulation, Specs | `20_produkte.md` |
| Shopify-Einstellungen, Fulfillment | `30_shop.md` |
| Pixel, Kampagnen, Anzeigentexte | `40_marketing.md` |
| GPSR, Claim-Verbote | `50_recht.md` |
| Person, Steuer, Register, Fristen | `..\..\00_FIRMA\` |
| Handgriffe (Shopify, DSers, Bilder) | `..\..\00_FIRMA\40_Wissen\` |

## Arbeitsregeln
Es gelten die Regeln aus `..\..\00_FIRMA\04_ARBEITSREGELN.md` (R1–R14). Besonders:
**R5** nichts erfinden · **R7** Sicherheitsgrenze · **R10** keine Passwörter in Dateien ·
**R13** kein DSers-Push.

## Verbote dieser Marke
<Kategoriespezifisch. Beispiele:
- Kosmetik/Beauty: keine Wirkversprechen, keine Vorher-Nachher-Bilder ohne Beleg
- Elektro: kein Verkauf vor bestätigter WEEE-Nummer
- Textil: Materialangaben nur, wenn vom Lieferanten schriftlich bestätigt
Wenn nichts Besonderes gilt: „Keine über die firmenweiten Regeln hinausgehenden Verbote.">

## Sicherheitsgrenze
Login, Passworteingabe, Zahlung, Identitätsnachweis, OAuth-Freigaben, Domain-/Plan-Käufe,
Werbung schalten und rechtliche Freigaben macht **nur der Nutzer**. Diese Punkte werden
im TODO mit `[USER]` markiert, nicht versucht.

## Sitzungs-Protokoll
**Start:** `01_TODO.md` lesen, dann `00_FAKTEN.md`.
**Ende (drei Handgriffe):** Fakten korrigieren · erledigte TODOs löschen · drei Zeilen ins LOG.
