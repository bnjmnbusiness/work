# Ordvik — Anzeigenmotive

Stand 19.07.2026. Vier fertige Motive, 1080 × 1350 px (4:5 — das von Meta empfohlene Feed-Format für Instagram und Facebook).

## Die Motive

| Datei | Produkt | Angle |
|---|---|---|
| `ad-organizer-tasche-1.jpg` | Organizer-Tasche 54,95 € | „Schluss mit dem Kramen." — Produkt freigestellt |
| `ad-organizer-tasche-2.jpg` | Organizer-Tasche 54,95 € | „Vom Büro bis zum Gate." — Schulterriemen im Fokus |
| `ad-packwuerfel-1.jpg` | Packwürfel-Set 34,95 € | „Dein Koffer, endlich sortiert." — alle vier Würfel |
| `ad-packwuerfel-2.jpg` | Packwürfel-Set 34,95 € | „Luft raus. Platz da." — Kompression in Aktion |

Passende Primärtexte, Überschriften und Beschreibungen stehen in `../../_Doku/meta-ads-startpaket.md`.

**Warum nur diese zwei Produkte:** Kabel-Organizer und Kulturbeutel haben **kein einziges** Lieferantenbild ohne eingebrannten englischen Text (siehe `_Doku/bild-audit.md`). Sie bleiben im Shop, bekommen aber erst Anzeigen, wenn eigene Fotos da sind.

## Neu bauen

```bash
bash build-ads.sh
```
Liest die aufbereiteten Bilder aus `website/img/`, setzt Schrift, Farben und Logo, schreibt die vier JPGs hierher. Texte ändern: direkt in `build-ads.sh` unten in den `make_ad`-Aufrufen.

`make_ad <bild> <zeile1> <zeile2> <subline> <preiszeile> <ausgabe>`

## Gestaltungsregeln (bewusst so)
- **Creme `#f2ede4`** als Fläche, **Tinte `#22201d`** für Text, **Camel `#a6763f`** nur für den kurzen Trennstrich. Ein Akzent pro Motiv, mehr nicht.
- Überschrift **Newsreader**, Rest **Figtree** — dieselben Schriften wie die Website.
- **Kein Rabatt-Störer, keine Sterne, keine erfundenen Bewertungen, keine Prozentzahlen.** Preis, Versand und Widerrufsfrist stehen ruhig in einer Zeile.
- Produktfoto groß und mittig, viel Weißraum.

## ⚠️ Was hier NICHT passiert
**Am Produkt wird nichts verändert.** Keine Farbkorrektur, keine Retusche, keine KI-Generierung. Nur Hintergrund, Zuschnitt und Rahmen. Ein „aufgehübschtes" Produkt wäre irreführende Werbung (UWG) und würde die Retourenquote hochtreiben.

**Der Canva-KI-Designgenerator ist für Produktanzeigen unbrauchbar** — getestet am 19.07.: Er ignoriert das hochgeladene Produktfoto und erfindet ein eigenes Produkt. Nur für Layout-Ideen verwenden.

## Hilfsskript `freistellen.sh`
Ersetzt einen weißen Studiohintergrund durch Creme, ohne das Produkt anzufassen.

```bash
bash freistellen.sh <eingabe> <ausgabe> [kantenlaenge=1200] [toleranz=12]
```

**Die Toleranz ist der entscheidende Regler:**
- **dunkles Produkt auf Weiß → 12** (großzügig, wenig Nacharbeit)
- **helles/cremefarbenes Produkt auf Weiß → 3–5**

Bei den Packwürfeln mit Toleranz 12 lief die Füllung **ins Produkt hinein** und fraß ihm die Kanten weg. Mit 4 war es sauber. **Ergebnis immer ansehen** — das Skript kann nicht wissen, wo das Produkt aufhört.

Für Lifestyle-Fotos (Tisch, Teppich, Bad) ist das Verfahren ungeeignet, die bleiben wie sie sind.

## Werbebudget
**Max. 20 €/Tag** (User-Vorgabe). Alle vier Motive in EIN Ad-Set — Meta rotiert und findet das beste. Nicht vier Ad-Sets à 20 €.

## Was noch fehlt
- **Story-/Reels-Format 1080 × 1920 (9:16)** — sinnvoll, sobald die Feed-Motive laufen.
- **Video/UGC** — schlägt statische Motive bei Dropshipping deutlich. Braucht die bestellten Produkte.
- Die Motive sind noch **nicht** hochgeladen — dafür braucht es Werbekonto und Facebook-Seite (Punkte 8 und 9 der Launch-Checkliste).
