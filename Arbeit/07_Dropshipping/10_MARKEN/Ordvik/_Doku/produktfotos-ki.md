# Produktfotos mit KI verbessern — welches Tool, welcher Prompt

*Stand 23.07.2026. Geprüft an den echten Dateien in `website/img/`.*

---

## ⚠️ Die eine Regel, die du nicht brechen darfst

**Die KI darf Hintergrund, Licht, Szene und Schatten ändern — NIEMALS das Produkt selbst.**

Nicht die Farbe, nicht die Form, nicht die Anzahl der Teile, nicht die aufgedruckten Symbole,
nicht die Reißverschlüsse. Wenn das Foto etwas zeigt, das der Kunde nicht bekommt, ist das
**irreführende Werbung** — abmahnbar, und es produziert Retouren.

Deshalb: **kein Midjourney, kein DALL·E, kein „generiere mir eine Reisetasche".** Die erfinden
ein Produkt, das du nicht verkaufst. Du brauchst Tools, die **dein Produkt freistellen und nur die
Umgebung neu bauen.**

---

## Der ehrliche Befund: so schlimm ist es gar nicht

Ich habe alle 29 Fotos durchgemessen (Hintergrundfarbe, Größe):

### ✅ Gut — nichts zu tun
`organizer-tasche.jpg` · `packwuerfel.jpg` · `kulturbeutel.jpg` · `kabel-organizer.jpg`
und die meisten Farbvarianten.

Sauber freigestellt, **1200 × 1200**, alle auf demselben Cremeton **#F1EDE4** — das ist praktisch
exakt unser Marken-Creme `#F2EDE4`. Die sehen schon wie ein Shop aus einer Hand aus.

### 🔴 Das eigentliche Problem: die Kabel-Organizer-Bilder
| Datei | Hintergrund | Problem |
|---|---|---|
| `kabel-organizer-grau.jpg` | **#FFFFFF** reinweiß | springt beim Farbwechsel |
| `kabel-organizer-blau.jpg` | #C1C2BC grau | **fremde Szene**: Laptop, Tastatur, Maus |
| `kabel-organizer-schwarz.jpg` | #C2C3BB grau | dieselbe fremde Szene |
| `kabel-organizer-2/3/4/lifestyle.jpg` | grau | Schreibtisch-Szenen, passen nicht zur Marke |
| `kulturbeutel-3.jpg` | #E1E1E3 | leichtes Grau statt Creme |
| `packwuerfel-4.jpg` | #F5E8D8 | anderer Cremeton |

**Wenn ein Kunde beim Kabel-Organizer die Farbe wechselt, springt der Hintergrund von Creme auf
Weiß auf Grau.** Das ist der sichtbarste Qualitätsbruch im ganzen Shop.

⚠️ Auf dem Kabel-Organizer ist außerdem ein **aufgedrucktes Symbol-Emblem** (Stecker/USB/Akku).
Das gehört dem Lieferanten, nicht uns. Die KI darf es **nicht wegretuschieren** — der Kunde
bekommt es ja mitgeliefert.

---

## Welches Tool

| Tool | Wofür | Kosten |
|---|---|---|
| **Photoroom** (photoroom.com) | **Empfehlung zum Start.** Bester Freisteller, „AI Backgrounds", läuft auch am Handy | Gratis-Stufe, Pro ~10 €/Monat |
| **Pebblely** (pebblely.com) | Speziell für E-Commerce-Szenen, sehr gute Ergebnisse ohne Einarbeitung | 40 Bilder gratis |
| **Flair.ai** | Mehr Kontrolle über Komposition, wenn du markenkonsistent arbeiten willst | Gratis-Stufe |
| **Adobe Firefly / Photoshop „Generative Fill"** | Falls du eh Adobe hast | im Abo |

**Ablauf überall gleich:** Bild hochladen → Produkt wird freigestellt → Prompt für die neue Szene
eingeben → Ergebnis herunterladen → als **1200 × 1200 JPG** speichern.

---

## Die Prompts (englisch eingeben, funktioniert besser)

**Unsere Markenwelt:** warmes Creme `#F2EDE4`, Camel `#A6763F`, Anthrazit `#1C1A17`.
Ruhig, editorial, viel Licht, keine Deko-Schlacht.

### Basis-Prompt für ALLE Freisteller (Farbvarianten, Katalogbilder)
```
product on a seamless warm cream background, color #F2EDE4, soft diffused studio
light from upper left, gentle natural shadow beneath the product, no props,
centered, minimal editorial e-commerce product photography, high detail
```
➡️ Damit machst du `kabel-organizer-grau/blau/schwarz.jpg` und `kulturbeutel-3.jpg`
**einheitlich** — das ist der größte sichtbare Gewinn.

### Szenenbilder je Produkt

**Organizer-Tasche**
```
black canvas tote bag on a warm beige linen surface, soft natural window light
from the left, long soft shadow, minimal Scandinavian interior, muted cream and
camel tones, shallow depth of field, editorial product photography
```

**Kompressions-Packwürfel**
```
cream packing cubes arranged neatly inside an open suitcase, light oak wood floor,
soft morning window light, warm neutral palette, calm minimal styling,
top-down editorial photograph
```

**Hängender Kulturbeutel**
```
hanging toiletry bag on a matte black hook against a warm beige tiled bathroom
wall, soft diffused daylight, minimal spa aesthetic, cream and camel tones,
clean and calm, editorial product photography
```

**Kabel- & Tech-Organizer**
```
grey tech organizer open on a walnut wood desk, cables neatly arranged inside,
soft directional daylight, minimal warm workspace, cream and camel tones,
no laptop, no clutter, editorial product photography
```
*(„no laptop, no clutter" ist wichtig — die aktuellen Lieferantenbilder sind voll davon.)*

### Wenn das Ergebnis nicht passt — diese Zusätze helfen
- Produkt wird verändert → `keep the product exactly as in the original, do not alter it`
- Zu bunt/kitschig → `muted colors, no saturation, calm, understated`
- Zu dunkel → `bright airy lighting, soft shadows`
- Zu voll → `no props, no decoration, empty background`

---

## Was ich selbst machen kann (ohne KI)

Ich habe **ImageMagick** hier. Damit geht ohne KI:
- **Reinweiße Hintergründe auf Marken-Creme umfärben** (z. B. `kabel-organizer-grau.jpg`) —
  funktioniert sauber, solange das Produkt freigestellt vor einer einfarbigen Fläche steht
- Alle Bilder auf **einheitlich 1200 × 1200** und gleichen Rand bringen
- Komprimieren + WebP erzeugen

**Nicht** möglich ohne KI: aus einer Schreibtisch-Szene (Laptop, Tastatur) einen Freisteller
machen. Dafür brauchst du Photoroom & Co.

➡️ **Sag Bescheid, dann mache ich den ImageMagick-Teil sofort.**

---

## Und die unbequeme Wahrheit

KI-Szenen lösen das Aussehen — **nicht das Grundproblem**. Dieselben Produktfotos stehen unter
anderem Markennamen bei Amazon. Eine Rückwärts-Bildersuche führt vom 54,95-€-Angebot zum
billigeren Original. Ein neuer Hintergrund erschwert das deutlich, beseitigt es aber nicht.

**Ein Nachmittag mit dem Handy am Fenster schlägt jede KI** — sobald die Testbestellung da ist.
Bis dahin sind KI-Szenen die richtige Zwischenlösung.
