# BILDSPRACHE & KI-PROMPTS — Sipra

*Stand: 2026-07-23 · Ein Regelsatz für alle Produktbilder + fertige Prompts*

---

## Das eigentliche Problem

Nicht „die Bilder sind schlecht", sondern: **sie stammen von drei Lieferanten mit drei
Lichtsetups.** Warm auf Holz, kalt auf Weiß, Text ins Bild gebrannt. Nebeneinander im
Produktraster wirkt das wie ein Marktplatz, nicht wie eine Marke.

Dazu ein technischer Fehler: Die Produktkarten stehen auf `image_ratio: "portrait"` (4:5),
die Lieferantenbilder sind aber **quadratisch (1:1)**. Shopify beschneidet links und rechts —
deshalb sitzen die Motive schief und wirken zu groß.
➡️ **Fix: `image_ratio` auf `square`** in `templates/index.json`, Block
`product_card_gallery_677WP3`. Steht als TODO.

---

## Der Regelsatz — gilt ab jetzt für jedes Bild

| Regel | Wert |
|---|---|
| **Format** | **1:1 quadratisch**, 2000 × 2000 px |
| **Hintergrund** | **Papier `#F6F3EE`** (die Markenfarbe) oder sehr helles Warmgrau. **Nie reines Weiß**, nie Holz, nie Marmor |
| **Licht** | weiches Tageslicht von links, weicher Schatten nach rechts unten. Kein Blitz, keine harten Kanten |
| **Bildausschnitt** | Produkt füllt **ca. 70 %** der Höhe, mittig, ringsum Luft |
| **Farben** | warm-neutral. Grün nur als Getränk (Matcha), kein bunter Deko-Kram |
| **Erstes Bild** | immer **freigestellt auf Papier**, nicht Lifestyle. Das Raster braucht Ruhe |
| **Bild 2–5** | Lifestyle, aber **im selben Licht** |
| **Verboten** | Text im Bild · Störer/Badges · fremde Marken · Hände mit Nagellack in Signalfarben |

### ⛔ Zusätzlich verboten, weil es Aussagen trifft (`50_recht.md` §4d)

- **kein fallender oder aufprallender Halm** → Bildaussage „bruchsicher"
- **keine Spülmaschine** → „spülmaschinenfest"
- **kein heißes Getränk, kein Dampf** → Hitzebeständigkeit
- **keine erfundenen Siegel** (Glas-Gabel-Symbol, BPA-frei-Icon) — **KI erfindet die von selbst**,
  jedes Bild darauf prüfen
- **kein Glasstrohhalm im Bild**, in keinem Produkt

---

## Die Prompts

Getestet gedacht für **Midjourney / DALL·E / Flux / Ideogram**. Bei Midjourney `--ar 1:1 --v 6`
anhängen. Wichtig: **Immer das eigene Produktfoto als Referenzbild mitgeben** (Bild-zu-Bild),
sonst erfindet die KI eine andere Form.

### 1 · Freisteller Trinkhalme (erstes Bild, Produktraster)

```
Product photography of a small bundle of clear transparent plastic drinking straws
lying diagonally on a plain warm off-white paper background (#F6F3EE), soft natural
daylight from the left, gentle soft shadow falling to the lower right, minimal
Scandinavian still life, matte finish, no reflections blown out, product fills about
70% of frame, centered, generous negative space, muted warm neutral color palette,
shot on 85mm lens, shallow depth of field, editorial catalogue style, no text,
no logos, no packaging, square 1:1
```

**Negativ-Prompt:** `text, watermark, logo, badge, sticker, packaging, hands, cluttered background, marble, wood grain, pure white background, harsh shadows, blue tint, glass straw`

### 2 · Freisteller Riffelglas (erstes Bild)

```
Product photography of two ribbed wavy drinking glasses standing side by side on a
plain warm off-white paper background (#F6F3EE), empty glasses, no lid, no straw,
soft natural daylight from the left, delicate refractions in the fluted glass wall,
soft shadow to the lower right, minimal editorial still life, product fills about
70% of frame, centered, generous negative space, warm neutral palette, 85mm lens,
catalogue photography, no text, no logos, square 1:1
```

**Negativ-Prompt:** `straw, lid, text, watermark, logo, hands, marble, wood, pure white, harsh flash, cold blue light`

### 3 · Lifestyle Eiskaffee (Bild 2)

```
Lifestyle product photo: a ribbed wavy glass filled with layered iced latte, ice
cubes visible, a clear transparent plastic drinking straw in the glass, standing on
a warm off-white linen surface, soft morning daylight from a window on the left,
soft natural shadows, a folded linen napkin blurred in the background, calm and
airy, warm neutral color palette, matte, 50mm lens, shallow depth of field,
scandinavian minimal interior, no text, no logos, square 1:1
```

⚠️ **„clear transparent plastic drinking straw" ist Absicht** — sag der KI nie „glass straw".

### 4 · Lifestyle Matcha (Bild 3)

```
Lifestyle product photo: a ribbed wavy glass with iced matcha latte, clear green and
white layers, a clear plastic drinking straw, on a warm off-white surface, soft
diffused daylight from the left, one small ceramic bowl blurred in the background,
minimal calm composition, warm neutral tones with a single muted green accent,
50mm lens, editorial, no text, no logos, square 1:1
```

### 5 · Detail Reinigungsbürste (Bild 4)

```
Macro product photo of a slim cleaning brush being inserted into a clear transparent
plastic drinking straw, on a plain warm off-white paper background (#F6F3EE), soft
daylight from the left, extreme detail on the bristles and the straw wall, calm
minimal still life, warm neutral palette, 100mm macro lens, shallow depth of field,
no text, no logos, square 1:1
```

### 6 · Hero für die Startseite (Querformat)

```
Wide editorial lifestyle photo: a woman's hand holding a ribbed wavy glass with
iced matcha latte and a clear plastic straw, soft window daylight from the left,
cream knitted sweater sleeve, blurred plant leaves at the edge of the frame, calm
warm minimal interior, generous empty space on the left third for text overlay,
warm neutral palette, 50mm lens, shallow depth of field, no text, no logos,
aspect ratio 16:9
```

> Die **linke Drittel-Freifläche** ist entscheidend — dort steht der Claim.
> Ohne diesen Zusatz füllt die KI das Bild und die Schrift wird unlesbar.

---

## ⚠️ Zwei Pflichten bei KI-Bildern

1. **Ab 02.08.2026 kennzeichnungspflichtig** (Art. 50 KI-VO), Details in `45_ki-videotools.md`.
   Bei **Produktbildern** kommt erschwerend dazu: Ein KI-Bild, das ein reales Produkt zeigt,
   das so nicht geliefert wird, ist **irreführend nach § 5 UWG** — unabhängig von der KI-VO.
2. ➡️ **Deshalb: KI nur für Stimmung, Hintergrund und Freisteller-Look — nie für
   Produkteigenschaften.** Die Form, Farbe und Riffelung des Glases müssen dem entsprechen,
   was der Kunde bekommt. Immer das echte Lieferantenfoto als Referenz mitgeben und das
   Ergebnis danebenhalten.

---

## Die ehrlichste Lösung bleibt

**Muster bestellen und selbst fotografieren.** Ein Fenster, ein Blatt Papier als Hintergrund,
ein Handy. Das schlägt jede KI, ist rechtlich unangreifbar und kostet 5 € Wareneinsatz.
Steht als Gate-2-Aufgabe im TODO.
