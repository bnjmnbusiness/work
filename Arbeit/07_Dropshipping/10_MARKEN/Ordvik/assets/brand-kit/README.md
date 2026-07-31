# Ordvik — Brand-Kit

Angelegt 19.07.2026. Vorbild für den Aufbau: das Brand-Kit von Fokuwa.

## Die Bildmarke
Eine **Tasche mit Henkel, innen in drei Fächer geteilt**. Sie sagt in einem Bild, was die Marke tut — Behälter plus Ordnung — und bleibt bis auf Favicon-Größe lesbar. Bewusst als Linienzeichnung (kein Flächen-Logo): passt zur zurückhaltenden, editorialen Anmutung der Website und funktioniert in einer Farbe auf Papier, Stempel und Verpackung.

## Dateien

| Datei | Wofür |
|---|---|
| `ordvik-01-icon.svg` | Bildmarke in Camel — Akzent-Verwendung |
| `ordvik-02-icon-dunkel.svg` | Bildmarke in Tinte — **Standard auf hellen Flächen** |
| `ordvik-03-icon-invertiert.svg` | Bildmarke in Creme — auf dunklen Flächen und Fotos |
| `ordvik-04-favicon.svg` | Favicon: Vollfläche, **nur eine** Trennlinie, kräftigere Striche |
| `ordvik-05-logo-horizontal.svg` | **Hauptlogo** — Marke + Wortmarke nebeneinander |
| `ordvik-06-logo-horizontal-claim.svg` | Hauptlogo mit Claim |
| `ordvik-07-logo-vertikal.svg` | Gestapelt — Verpackung, Instagram-Profilbild, Beileger |
| `ordvik-08-wortmarke.svg` | Wortmarke allein — wenn die Bildmarke schon woanders steht |
| `ordvik-09-logo-horizontal-invertiert.svg` | Hauptlogo auf Dunkel/Foto |
| `vorschau.html` | Alle Varianten, Skalierungstest bis 16 px, Farben, Schriften. **Im Browser öffnen.** |

## Regeln

- **Standardfarbe ist Tinte `#22201d`**, nicht Camel. Camel ist Akzentfarbe — maximal ein Camel-Element pro Ansicht, sonst wirkt es billig.
- **Schutzraum:** rundum mindestens die Höhe des Henkels freilassen.
- **Mindestgröße:** Bildmarke 24 px, Hauptlogo 120 px Breite. Darunter nur das Favicon verwenden.
- **Das Favicon ist eine eigene Zeichnung**, keine verkleinerte Bildmarke — bei 16 px liefen die zwei Trennlinien ineinander, deshalb dort nur eine und dickere Striche.
- **Nicht verzerren, nicht drehen, keine Schatten, keinen Verlauf.**
- Auf Fotos immer die invertierte Variante, und nur auf ruhigen, dunklen Bildbereichen.

## Farben

| Name | Hex | Rolle |
|---|---|---|
| Creme | `#f2ede4` | Flächen, Hintergrund |
| Tinte | `#22201d` | Text, **Logo-Standard** |
| Anthrazit | `#1c1a17` | dunkle Flächen, Footer |
| Camel | `#a6763f` | Akzent, Links, Hover |
| Camel tief | `#875a2b` | Akzent gedrückt/aktiv |
| Grau | `#57534c` | Sekundärtext, Claim |

## Schrift
**Newsreader** (Serif) für Überschriften und Wortmarke · **Figtree** (Sans) für Fließtext, Navigation und Beschriftungen. Beide über Google Fonts, bereits in der Website eingebunden.
Wortmarke: Newsreader 600, Laufweite `.22em`.

## ⚠️ Offener Punkt: Schrift in den SVGs
Die Wortmarke steckt in den SVG-Dateien als **echter Text** mit `font-family="Newsreader…"`. Im Browser (Website, `vorschau.html`) ist das korrekt, weil die Schrift dort geladen wird. Öffnet man die SVG dagegen **isoliert in einem Programm ohne Newsreader** (Illustrator, Druckerei, manche Canva-Importe), fällt sie auf Georgia zurück und sieht anders aus.

**Wenn es in den Druck oder zu einer Agentur geht:** Wortmarke vorher in Pfade umwandeln (Illustrator/Inkscape: „Text in Pfade konvertieren"). Für Website, Shopify und Social ist der jetzige Stand einsatzbereit.

## Wo das Logo schon eingebaut ist
- `website/` — alle 5 Seiten: Bildmarke im Header und im Footer (erbt die Farbe per `currentColor`, wechselt also beim Scrollen korrekt mit), `favicon.svg` verlinkt.
- CSS dafür steht am Ende von `website/brand.css` unter „Bildmarke im Logo".

## Noch offen
- PNG-Export der Varianten (für Shopify-Store-Logo, Meta-Seitenprofil, Marktplätze). Geht am schnellsten aus `vorschau.html` heraus oder über Canva.
- Shopify: Logo im Theme hinterlegen (Einstellungen → Marke).
- Facebook-/Instagram-Profilbild: `ordvik-07-logo-vertikal.svg` als quadratisches PNG exportieren.
