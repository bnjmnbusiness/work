# MARKETING — <MARKE>

*Stand: JJJJ-MM-TT · Pixel-IDs stehen in `00_FAKTEN.md` §5, hier steht die Arbeit damit.*

## Tracking-Aufbau
- **Consent zuerst:** Marketing-Pixel dürfen **erst** nach „Akzeptieren" laden. Das ist keine
  Kür — ohne Einwilligung geladene Marketing-Pixel sind ein DSGVO-Verstoß. Seit dem
  07.08.2026 läuft das über Shopifys eigenes Cookie-Banner (Einstellungen → Kundendaten-
  schutz), nicht mehr über ein selbstgebautes `consent.js`. **Nach dem Einrichten einmal im
  privaten Fenster prüfen, dass vor der Zustimmung nichts an Meta geht.**
- **Events:** PageView · InitiateCheckout (beim Klick auf „In den Warenkorb")
- **Kauf-Tracking:** braucht die Verbindung Shopify↔Meta-Vertriebskanal → `[USER]`, OAuth

## UTM-Schema
`?utm_source=<meta|tiktok>&utm_medium=paid&utm_campaign=<kampagne>&utm_content=<creative>`
Einheitlich halten, sonst ist die Auswertung wertlos.

## Kampagnenstruktur
| Ebene | Aufbau |
|---|---|
| Kampagne | 1 Ziel (Conversions/Kauf), Advantage+ oder manuell |
| Anzeigengruppe | breite Zielgruppe DE, 18–65, kein Interessen-Micro-Targeting zum Start |
| Anzeigen | 3–5 Creatives gleichzeitig, gleicher Text, verschiedene Hooks |

## Anzeigentexte
*Getestete Varianten hier sammeln — mit Ergebnis, nicht nur Entwurf.*

| # | Hook (erste 3 Sek.) | Primärtext | Status | Ergebnis |
|---|---|---|---|---|
| 1 | | | Entwurf | |

## Kundensprache
*Formulierungen, die echte Kunden benutzen — aus Bewertungen, Kommentaren, Support-Mails.
Das ist das wertvollste Copy-Material, das es gibt. Wörtlich zitieren, nicht glätten.*

-

## Creatives
Ablage: `assets/creatives/` · Namensschema `JJJJ-MM-TT_<hook-kurz>_v<n>.<ext>`

## Was nicht gemacht wird
Keine Fake-Bewertungen · keine erfundenen Statistiken · keine „Bekannt aus"-Logos ·
keine künstlichen Countdowns · Streichpreise nur nach Omnibus-Regel (der durchgestrichene
Preis muss der niedrigste der letzten 30 Tage sein)
