# BILDQUELLEN — <MARKE>

*Stand: JJJJ-MM-TT · Jedes Bild, das auf der Website landet, steht hier mit seiner Herkunft.*

> **Warum:** Bei einer Abmahnung wegen Bildrechten musst du binnen Tagen nachweisen, woher ein
> Bild kommt und dass du es kommerziell nutzen darfst. Wer das nicht dokumentiert, zahlt.

## Verwendete Bilder

| Datei | Quelle + ID | Lizenz | Kommerziell erlaubt? | Fremde Marken im Bild? |
|---|---|---|---|---|
| `website/img/<name>.jpg` | <Lieferant / Pexels-ID / eigen> | <Lieferantenbild / Pexels / eigen> | ja | nein |

**Lizenztypen und was sie bedeuten:**
- **Eigen** — selbst fotografiert. Unproblematisch, bester Fall.
- **Lieferantenbild** — vom AliExpress-Verkäufer. Graubereich: üblich, aber der Verkäufer
  besitzt die Rechte nicht immer selbst. Für den Start okay, langfristig ersetzen.
- **Pexels/Unsplash** — kostenlos auch kommerziell, **aber**: keine erkennbaren Personen ohne
  Model-Release für Werbung, und **keine fremden Markenlogos im Bild**.

## Verworfene Bilder

| Datei/ID | Warum verworfen |
|---|---|
| <Pexels 2433862> | sichtbares Fremdlogo („LONGCHAMP") |

## Ablage
- `lieferantenbilder/<produkt-slug>/` — Originale vom Lieferanten, unbearbeitet
- `produktfotos/<produkt-slug>/` — eigene Aufnahmen
- `creatives/` — Werbemotive

**Web-fertige Bilder gehören nach `website/img/`**, nicht hierher. Rohmaterial bleibt in `assets/`
und geht nie ins Netz.

## Aufbereitung fürs Web
Max. 1200 × 1200 px · als `.webp` oder komprimiertes `.jpg` · Dateiname klein mit Bindestrich
(`packwuerfel-01.jpg`). Keine Hotlinks auf `alicdn.com` — die Bilder verschwinden ohne Vorwarnung
und verraten den Lieferanten.
