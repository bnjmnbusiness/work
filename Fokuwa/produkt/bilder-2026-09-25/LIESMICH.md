# Neue Produktbilder, 25.09.2026

Auftrag von Benjamin: *„bessere attraktivere produktbilder … funktion erklärt … aber nicht viel zu voll“*,
dann *„Tafeln sind nicht direkt die bessere lösung, inspiriere dich bei größeren marken“* und
*„mach die Bilder bitte mit GPT-2, so dass es zwei Credits kostet“*.

Stil nach Tuft+Paw und Hepper: Das Foto erklärt den Vorteil (Nahaufnahme, echte Nutzung, Ort in der
Wohnung), dazu höchstens eine Zeile in Assistant, leicht (300) plus fett (700), Textfarbe #1a1917.
Keine Kästen, keine Pillen, keine Aufzählungen. Jede Zeile steht wörtlich so auf der Produktseite.
Eine Zeile kommt nur aufs Bild, wenn sie einen Vorteil für den Käufer nennt; sonst bleibt das Bild ohne Text.

## Stand

- [USER] OK zu den drei Übersichten (`*_neue_Bilder.jpg`). Erst danach kommen die Bilder an die Produkte.
- [OFFEN: Höhe Fummelbrett] Die Seite sagt „35 × 25,8 cm, 4 cm hoch“. Auf allen Fotos wirkt das Brett
  eher 7 bis 9 cm hoch. Das Maßbild übernimmt 4 cm, bis Benjamin nachgemessen hat.

## Galerie-Reihenfolge (Bild 1 bleibt jeweils das bisherige Titelbild)

| Produkt | Datei | Zeile (Quelle: Produktseite) |
|---|---|---|
| Korb | korb-foto-1-schlafen | Kratzen und schlafen **an einem Platz** |
| Korb | korb-foto-2-krallen | Beim Kratzen feilt sie **die Krallen selbst** (mit Pfeil) |
| Korb | korb-foto-3-revier | Ein eigenes Revier **statt deiner Couch** |
| Korb | korb-foto-4-geruch | Das Baumwollseil **nimmt den Geruch auf** |
| Korb | korb-foto-9-groessen | Welche Größe passt **zu deiner Katze?** S/M/L wie in den Variantennamen |
| Matte | matte-foto-1-zusammenrollen | Sie kratzt daran **und rollt sich darauf zusammen** |
| Matte | matte-foto-2-kratzen | Tapete und Teppich **bleiben heil** |
| Matte | matte-foto-3-fenster | Vor dem Sofa, im Flur **oder am Fenster** |
| Matte | matte-foto-8-farben | **Acht Farben**, echte Freisteller aus dem Shop |
| Matte | matte-foto-9-groessen | Welche Größe passt **zu deiner Katze?** Ø 43/50/60 cm (seine Korrektur: „Zum Zusammenrollen oder Ausstrecken“ passt nicht zu einer Größenangabe) |
| Fummelbrett | fummelbrett-foto-1-krallen | Die Krallen werden kürzer, **ohne Schere** |
| Fummelbrett | fummelbrett-foto-2-abend | **Zehn bis dreißig** Minuten am Abend beschäftigt |
| Fummelbrett | fummelbrett-foto-3-gewicht | Hält ihr **ganzes Gewicht aus** |
| Fummelbrett | fummelbrett-foto-9-masse | kein Titel, nur Maße 35 cm, 25,8 cm, 4 cm (Benjamin: „Massives Holz, sonst nichts“ stimmt nicht, innen liegt die Kratzfläche; „Es liegt flach auf dem Boden“ juckt niemanden) |

## Hochladen (nach dem OK)

- Dateinamen **ohne** `fokuwa-`: Der Farbfilter in `sections/kk-produkt.liquid` greift nur bei Dateien mit
  `fokuwa-` im Namen. So erscheinen die Bilder bei jeder Korbfarbe, wie die bisherigen Vorteilsbilder.
- In einer Theme-Kopie (nie im Live-Theme) `galerie_muster` der drei Vorlagen um `korb-foto`, `matte-foto`,
  `fummelbrett-foto` ergänzen. Die alten Infografik-Muster (`korb-vorteile` usw.) entscheidet Benjamin.
- Solange das Live-Theme die neuen Muster nicht kennt, blendet es die neuen Medien aus. Das Hochladen an
  sich ändert die Live-Galerie also nicht; das erste Medium (Titelbild) bleibt unangetastet.

## Bildmodell

Higgsfield `gpt_image_2`, `quality: medium`, `resolution: 2k` = **2 Credits** je Bild (am Kontostand
gemessen: 238,38 → 236,38). Vorlagen als `medias` mit `role: image`: Korb-Freisteller
`383a7844-c342-423e-99a9-d603b359d5b6` plus Draufsicht `6ee2ed07-f838-4454-973a-a45b9e39d494`,
Matte karamell `f0f4187b-6408-4c71-9575-344446d79153`, himmelblau `ecb5aee3-1686-4744-805e-cf8577f13785`,
olivgrün `8b5784be-9638-4e6e-a7e7-b79a50c995f7`, Brett `a9582014-3f25-463b-8172-6c4b3d7e65c5`.

Was im Prompt stehen muss, damit das Produkt stimmt:

- **Korb:** rund, flach (Durchmesser etwa dreimal die Höhe), obere Hälfte der Außenwand kaffeebraun,
  untere cremeweiß, **der obere Kranz rundum braun, nirgends ein weißes Stück**; genau ZWEI Ohren als offene
  Schlaufen hinten links und rechts; dunkelrote Lederlasche vorn rechts, EINE Schnur, der Ball hängt daran.
- **Matte:** Katzenkopf-Umriss, genau zwei Ohren als **offene** Schlaufen, eine Kontur rundum, Lasche unten,
  eine Schnur ohne Schlaufe, Ball an ihrem Ende. **Von schräg oben oder direkt von oben fotografieren**, die
  Katze auf der unteren Hälfte. Zeigen die Ohren zur Kamera, füllt das Modell sie aus.
- **Matte Farben:** Der Name beschreibt nicht immer die Fläche. Olivgrün, Limette und Schleierkraut sind
  naturfarbene Matten mit farbiger Kontur und Schnur, Anthrazit ist weiß mit schwarzer Kontur. Immer aus
  dem Freisteller beschreiben, nie aus dem Namen.
- **Katzen:** „exactly one cat, anatomically correct“; bei Nahaufnahmen Schulter und Wange der Katze mit ins
  Bild, sonst entstehen Pfoten aus zwei Richtungen.

Verworfen (nicht verwenden): Nano-Banana-Bilder vom Vormittag, `m_strecken_1` (Ball ohne Schnur),
`m_fenster_1` (grüne Fläche statt Natur), `m_kratzen_1/2/3` (Ohr verdeckt, Schlaufe, gefüllte Ohren),
`f_obendrauf_1` (Katze nur halb auf dem Brett), `f_krallen_1` (Kratzboden direkt unter der Platte, keine Luft;
Benjamin: „keine Luft zwischen Boden und Decke“), `f_krallen_2` (Zehen im zweiten Loch wirken wie eine zweite Pfote).
Für das Fummelbrett in den Prompt: Platte etwa 1 cm, darunter etwa 3 cm Luft, erst dann der Kratzboden; genau ein Loch mit Pfote.

## Werkzeuge (`werkzeuge/`)

- `beschriften.mjs` + `auftrag.json`: Zeile und Pfeil aufs Foto, Puppeteer, 2048 px, JPEG q90.
- `groessen_bauen.py` + `html_rendern.mjs`: Maßbilder und Farbraster aus den echten Shopfotos; die Maßlinien
  sitzen auf gemessenen Pixelkanten (im Skriptkopf notiert).
- Die Skripte erwarten daneben die Ordner `basis/` (Shopfotos) und `gpt/` (Rohbilder).
