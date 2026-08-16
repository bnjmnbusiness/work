---
name: bilder-freistellen
description: Produktbilder freistellen und auf den Marken-Hintergrund bringen — ImageMagick, Flood-Fill, Toleranzen, WebP. Enthält das Maskenverfahren für schwere Fälle (Hände, Schatten, helles Gewebe) und wann ein Bild besser getauscht wird. Laden bei jeder Arbeit an Produktbildern, Hintergrundfarben, Bildkonsistenz oder WebP-Erzeugung.
---

# Bilder freistellen

**ImageMagick:** `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe`
**Marken-Hintergrund Ordvik:** Creme `#f2ede4` (im Bild als `F1EDE4` messbar)

---

## 🔑 Schwere Fälle: Maske + Randzusammenhang, nicht Toleranz

**Wenn Hände, Schattenverlauf oder helles Gewebe im Bild sind, scheitert jede Toleranz.**
Am 02.08.2026 sind an einem Foto (Hände halten den Kulturbeutel, Tischschatten, helles Gewebe)
**drei toleranzbasierte Verfahren gescheitert** — jedes anders:

| Versuch | Ergebnis |
|---|---|
| Flood-Fill, Toleranz 12 % | **Hände zerfressen** — helle Haut liegt innerhalb der Toleranz |
| Sättigungs-/Helligkeitsmaske allein | **fleckig** — Schattenzonen unter dem Schwellwert |
| Flood-Fill, dichte Saat, 8 % | **Tasche zerstört** — Füllung lief durch helle Gewebefasern |

✅ **Am 03.08.2026 hat ein vierter Ansatz es gelöst.** Der Trick ist, **zwei Fragen zu trennen**,
die Flood-Fill vermischt: *„sieht der Pixel wie Hintergrund aus?"* und *„ist er vom Rand aus
erreichbar?"*

```bash
# 1) Maske: hell UND farbneutral. Haut und Marine haben grossen Kanalabstand -> fallen raus.
magick in.jpg \
  \( -clone 0 -colorspace HSL -channel L -separate +channel -threshold 72% \) \
  \( -clone 0 -colorspace HSL -channel S -separate +channel -threshold 20% -negate \) \
  -delete 0 -compose Multiply -composite -threshold 50% \
  -bordercolor white -border 10 \
  -morphology Open Disk:7 \
  -fill red -draw "color 0,0 floodfill" \
  -fill black +opaque red -fill white -opaque red \
  -shave 10x10 -blur 0x1.0 maske.png
# 2) Creme nur dort einsetzen, wo die Maske weiss ist
magick in.jpg \( -clone 0 -fill "#F1EDE4" -colorize 100 \) \
  maske.png -compose over -composite -quality 86 out.jpg
```

**Warum jeder Schritt nötig ist:**
- **`Open Disk:7`** entfernt die Flecken *innerhalb* des Produkts. Helles Gewebe ist genauso hell
  und farbneutral wie der Hintergrund — die Maske kann es nicht unterscheiden, das Öffnen schon,
  weil die Flecken dünn sind und die Fläche nicht.
- **Rahmen ZUERST, dann öffnen.** ⚠️ Umgekehrt schneidet die Erosion Randbereiche ab, und die
  Flutfüllung erreicht sie nie. Genau daran blieb die Ecke unten links grau.
- **Flutfüllung auf der *binären Maske*, nicht auf dem Foto.** Die Maske ist gleichmäßig weiß —
  die Füllung kann nicht durch einen Helligkeitsverlauf „auslaufen". Das war der Fehler von
  Versuch 3.
- **`-blur 0x1.0`** federt die Kante. Ohne das entsteht ein harter Absatz.

⚠️ **Der Schwellwert für `S` ist der empfindlichste Wert.** Bei 12 % blieb eine leicht blaustichige
Ecke (**S = 14 %**) stehen. Bei Verdacht die Stelle messen, nicht raten:
`magick in.jpg -colorspace HSL -format "S=%[fx:int(p{5,1194}.g*100)] L=%[fx:int(p{5,1194}.b*100)]\n" info:`
🔑 **In IMs HSL-Kanälen ist `.g` = Sättigung und `.b` = Helligkeit** — wer `.g` für L liest,
diagnostiziert Unsinn.

➡️ **Wann trotzdem Bild tauschen:** Wenn nach diesem Verfahren noch **muschelförmige Ränder**
bleiben. Sie entstehen, wo der Hintergrund einen weichen Schattenverlauf hat — ein Schwellwert
schneidet dort immer eine Wellenlinie. **Und beurteilt wird das in Anzeigegröße, nicht bei 200 %:**
```bash
magick out.jpg -resize 560x560 pruefen.jpg   # so gross sieht es der Kunde
```
Am 03.08. sahen die Ränder bei 200 % unbrauchbar aus und bei 560 px wie ein Schatten. **Wer bei
voller Auflösung urteilt, wirft brauchbare Bilder weg.**

**Immer nachweisen, dass das Produkt unberührt ist** — Stichproben vorher/nachher vergleichen:
```bash
for pt in "600,600" "200,1080" "250,180"; do
  magick in.jpg -format "$pt vorher %[pixel:p{$pt}]  " info:; magick out.jpg -format "nachher %[pixel:p{$pt}]\n" info:
done
```
Abweichungen von **1–2 Einheiten sind JPEG-Rauschen**, alles darüber ist ein Eingriff am Produkt.

---

## Das einfache Verfahren — bei Produkt und Hintergrund allein

**Flood-Fill von den Ecken**, niemals globaler Weiß-Austausch.

```bash
magick in.jpg -fuzz <TOL>% -fill "#F1EDE4" \
  -draw "color 3,3 floodfill" \
  -draw "color <W-4>,3 floodfill" \
  -draw "color 3,<H-4> floodfill" \
  -draw "color <W-4>,<H-4> floodfill" \
  -quality 88 out.jpg
```

**Toleranz:** dunkles Produkt **12**, helles Produkt **3–5**.

🔴 **Diese Zahl ist am 08.08.2026 ignoriert worden — mit sichtbarem Schaden.** Beim Normieren
aller Produktbilder lief die Flutfüllung mit **7 %** über die *beigen* Packwürfel und den hellen
Reise-Spender und **fraß weiße Flecken aus dem Produkt**. Der Inhaber meldete es als
„extremst überbelichtet". Die richtige Zahl stand seit dem 19.07. im `LOG.md`, wörtlich:
*„bei den Packwürfeln fraß 12 die Produktkanten weg"*.

➡️ **Regel, die daraus folgt:** Vor jeder Flutfüllung die Eckfarbe **und** die Produktfarbe messen.
Liegen sie näher als ~8 % beieinander, wird **gar nicht gefüllt** — dann nur zuschneiden und auf
eine Cremefläche setzen:
```bash
magick in.jpg -bordercolor "#F2EDE4" -border 1 -fuzz 4% -trim +repage \
  -resize 1008x1008 -background "#F2EDE4" -gravity center -extent 1400x1400 out.jpg
```
Nur bei **echtem Weiß** (Ecke > #F6F6F6) *und* dunklem Produkt darf gefüllt werden — dann mit
**3 %**, von allen vier Ecken plus Kantenmitten.

⚠️ **Und immer das Ergebnis neben das Original legen**, nicht nur die Ecken messen:
```bash
magick montage original.jpg neu.jpg -tile 2x -geometry 420x420+8+8 vergleich.jpg
```
Beide Fehlversuche hatten einwandfreie Eckwerte.

⚠️ **Warum nie global:** `-opaque white` lässt **cremefarbene Produkte verschwinden**. Flood-Fill
arbeitet über Nachbarschaft — Weiß **innerhalb** des Produkts (Logo, Aufdruck) bleibt erhalten,
weil es den Rand nicht berührt. Das ist der ganze Grund für dieses Verfahren.

## Immer gegenprüfen — zwei Schritte, nicht einer

**1. Ecken messen:**
```bash
magick out.jpg -format "%[hex:p{3,3}] %[hex:p{1196,3}] %[hex:p{3,1196}] %[hex:p{1196,1196}]\n" info:
```

**2. Das Bild ansehen.** Messwerte sagen nichts über zerfressene Hände. **Beide Fehlversuche von
heute hatten saubere Ecken.**

## Konsistenz über eine Galerie prüfen
Ein Bild mit anderem Hintergrund fällt sofort auf. Ecken aller Bilder eines Produkts vergleichen:
```bash
for f in produkt*.jpg; do echo -n "$f "; magick "$f" -format "%[hex:p{3,3}]\n" info:; done
```
⚠️ **Abweichung heißt nicht automatisch Fehler.** Lifestyle-Aufnahmen (Produkt im Koffer, in der
Hand, im Bad) **sollen** einen echten Hintergrund haben. Nur freigestellte Produktbilder müssen
einheitlich sein.

## 🔴 Bilder von alicdn holen — die Endung lügt

**Belegt am 03.08.2026 an 25 Dateien:** alicdn liefert **WebP-Daten unter `.jpg`-Endung**. `file`
meldet „RIFF … WebP image", der Dateiname sagt `.jpg`. Ungeprüft ausgeliefert ist das ein Dateityp,
der nicht zum Content-Type des Servers passt.

```bash
curl -sL -o img/name.jpg "https://ae01.alicdn.com/kf/…jpg"
file -b img/name.jpg          # <-- IMMER prüfen, nicht der Endung glauben
magick img/name.jpg -quality 82 -strip img/name.jpg    # in echtes JPEG wandeln
magick img/name.jpg -quality 80 -define webp:method=6 -strip img/name.webp
```

**Benennung:** nach der Seite, auf der das Bild zuerst vorkommt (`index-1`, `blanket-hoodie-2` …).
Mehrfach genutzte Bilder behalten **einen** Namen — 25 Dateien reichten für 75 Verweise.

⚠️ **Hintergrundbilder nie inline im HTML** (`style="background-image:url(...)"`). Dann ist keine
Handy-Fassung möglich. In `brand.css` verschieben und eine Variante ergänzen:
```css
.hero-img .bg{background-image:image-set(url('img/hero.webp') type('image/webp'),url('img/hero.jpg') type('image/jpeg'))}
@media(max-width:900px){.hero-img .bg{background-image:image-set(url('img/hero-m.webp') type('image/webp'),url('img/hero-m.jpg') type('image/jpeg'))}}
```
Bei Kelnora hat das das Handy-Hero von **416 KB auf 150 KB** gebracht.

## WebP nachziehen — sonst wirkt die Korrektur nicht
Die Seiten benutzen `<picture>` mit WebP zuerst. **Wer nur das JPEG repariert, ändert nichts** —
moderne Browser laden die alte WebP-Datei.
```bash
magick out.jpg -quality 82 -define webp:method=6 out.webp
```

---

## ⛔ Nicht verhandelbar

- **Am Produkt selbst wird nie etwas verändert** — Farbe, Form, Retusche. Was im Bild anders
  aussieht als im Karton, kommt als Retoure zurück. Das gilt auch für globale Farbkorrekturen,
  die das Produkt mitverschieben.
- **Canvas' KI-Designgenerator ersetzt das Produktfoto durch ein erfundenes.** Getestet. Nur für
  Layout-Ideen, nie für ein Produktbild.
- **Backup vor jedem Eingriff** nach `_backup_bilder\<name>_vor-<was>_<datum>\` — Original-JPEG
  **und** WebP.
- **Keine alicdn-Hotlinks in `website\`.** Bilder herunterladen und lokal ablegen.

## Und der Grund, warum das alles nur Notlösung ist

Die Lieferantenbilder stehen unter **anderen Markennamen bei Amazon**. Eine Rückwärts-Bildersuche
führt vom 54,95-€- zum 29-€-Angebot desselben Artikels. **Eigene Fotos sind deshalb keine
Optikfrage, sondern eine Margenfrage** — der größte Qualitätshebel im ganzen Shop.

---

## AliExpress-Produktbilder holen (Stand 06.08.2026)

**Die Galerie steckt in einem fremden Iframe.** Ein Scan über `document.querySelectorAll('img')`
findet deshalb nur Icons — auch nach vollständigem Scrollen, auch mit Shadow-DOM-Traversal.
Das Netzwerk-Log der Registerkarte hilft ebenfalls nicht, weil die Bilder im Iframe geladen
werden.

**Was funktioniert:** Die URLs stehen im HTML der Seite, nur auf einem anderen Host als dem
erwarteten `alicdn.com`. Den Host aus `og:image` ablesen und dann über `innerHTML` suchen:

```js
// 1. Host herausfinden
document.querySelector('meta[property="og:image"]').content
// -> https://ae-pic-a1.aliexpress-media.com/kf/S2871….jpg

// 2. alle Bilder aus dem Quelltext ziehen
const m = document.documentElement.innerHTML
  .match(/ae-pic-a\d\.aliexpress-media\.com\/kf\/[A-Za-z0-9]+\.jpg/gi) || [];
[...new Set(m)].slice(0, 14).join('
')
```

Die ersten Treffer sind die Galeriebilder in Reihenfolge, danach folgen die Bilder der
Beschreibung. Herunterladen mit `curl -L`, sie kommen als 750–800 px JPEG.

⚠️ **`document.documentElement.innerHTML` auf einer frisch gescrollten AliExpress-Seite
kann den Renderer blockieren** (CDP-Timeout nach 45 s). Erst scrollen, dann in einem
**getrennten** Aufruf auslesen.

## Hintergründe angleichen — sonst kleben die Bilder als Kacheln

Verschiedene Aufnahmen desselben Artikels haben oft verschiedene Grautöne (bei Fokuwa:
229, 203 und 255). Auf der Seite fällt das sofort auf.

```bash
# Eckton messen
magick bild.jpg -format '%[pixel:p{4,4}]' info:

# von allen vier Ecken auf einen Ton fluten
magick bild.jpg -fuzz 6%   -fill "#E5E5E5" -floodfill +1+1     "$(magick bild.jpg -format '%[pixel:p{1,1}]' info:)"   -fill "#E5E5E5" -floodfill +798+1   "$(magick bild.jpg -format '%[pixel:p{798,1}]' info:)"   -fill "#E5E5E5" -floodfill +1+798   "$(magick bild.jpg -format '%[pixel:p{1,798}]' info:)"   -fill "#E5E5E5" -floodfill +798+798 "$(magick bild.jpg -format '%[pixel:p{798,798}]' info:)"   frei.png
```

💡 **Den gewählten Ton als CSS-Variable in die Marke übernehmen** und die Bildflächen der
Seite damit hinterlegen. Dann stehen die Produkte in der Fläche, statt als helle Kacheln
darauf zu kleben.

⚠️ **Vor dem Übernehmen den Kontaktbogen ansehen**, nicht nur die Dateinamen:

```bash
magick montage roh-*.jpg -tile 5x2 -geometry 260x260+6+6 -label '%f' kontaktbogen.png
```

Bei Fokuwa hat das zwei Bilder aussortiert, die per Dateiname unauffällig waren: eines
zeigte drei Griffvarianten, von denen nur zwei verkauft werden, und eines eine Person, die
den Schirm wie ein Schwert auf dem Rücken trägt — das widersprach dem eigenen Warnhinweis
„nicht demonstrativ führen" auf derselben Seite.

---

## 🎨 Farbvarianten: das scharfe Bild einfärben, statt das unscharfe zeigen

**Das Problem, das jeder Lieferant erzeugt:** Von zwei, drei Farben gibt es gute Studiobilder,
von den übrigen nur WhatsApp-Katalogbilder (~500 px, hochskaliert) — und oft in **anderer
Komposition**. Beim Farbwechsel bricht dann Qualität *und* Bildaufbau zusammen.

**Am 08.08.2026 am Ordvik-Kulturbeutel gemessen** (Sobel × 1000, höher = detailreicher):

| Farbe | Quelle | Schärfe | Komposition |
|---|---|---|---|
| Dunkelblau, Grau, Schwarz | Studio | **52–58** | offen + geschlossen |
| Weinrot, Blau, Lila, Beige | WhatsApp, hochskaliert | **14–22** | nur geschlossen |

Faktor 4 Unterschied — sichtbar ohne Messgerät.

### Das Verfahren: gute Komposition + echte Farbe aus dem schlechten Bild

1. **Die echte Stofffarbe aus dem Lieferantenbild messen**, nicht schätzen:
```bash
magick k5.jpg -resize 200x200 -gravity center -crop 90x60%+0+0 +repage \
  -colors 4 -format "%c" histogram:info: | sort -rn | head -2
```
2. **Higgsfield** (`nano_banana_pro`, `resolution: 2k`) das scharfe Bild als `medias[role=image]`
   geben und **nur die Farbe** ändern lassen — mit exaktem Hex und einer vollständigen Liste
   dessen, was gleich bleiben muss.
3. **Hintergründe danach angleichen.** Die KI verschiebt sie um 2–4 Einheiten
   (`F2EAE3`, `F3EDE5`, `EFECE3` …). Flutfüllung von allen vier Ecken auf `#F2EDE4`, dann auf
   1400 × 1400 normieren.

⚠️ **Der Bildfehler, auf den zu achten ist: Geisterbilder.** Das Modell verdoppelt das Motiv
halbtransparent übereinander — zweimal aufgetreten (Packwürfel, Kabel-Organizer). Hilft im
Prompt: *„EXACTLY FOUR items … Do not duplicate, mirror, ghost or repeat."*
🔑 **Und wenn dieselbe Vorlage mehrfach geistert: nicht ein drittes Mal versuchen, sondern
`upscale_image` auf das Originalbild.** Beim Packwürfel-Mint hat das die Schärfe **verdoppelt
(5,0 → 10,0)**, den weißen Fleck entfernt — und **nichts erfunden**, weil kein Modell etwas
dazudichtet.

⚠️ **Der zweite typische Bildfehler: verdrehter oder falsch geschriebener Text im Bild.** Das ist
**kein Modellfehler, sondern ein zu dünner Prompt.** Ein Sprachmodell liest nicht alles aus einer
Vorlage aus — es kommt nah heran, aber welcher Text genau, in welcher Zeile, Größe und Farbe, muss
**ausgeschrieben** werden. Wo die Angabe fehlt, rät das Modell, und Raten sieht aus wie ein
verdrehter Buchstabe.
➡️ **Nicht das Modell wechseln, sondern die fehlende Stelle nachtragen** — jedes Textelement
wörtlich in Anführungszeichen, mit Position und Größe.

🔑 **Für echte Deckungsgleichheit die FERTIGE erste Farbe als Vorlage der übrigen nehmen**, nicht
jede Farbe einzeln aus dem Original ableiten. Der Kabel-Organizer wurde erst so pixelgleich:
Grau erzeugt → Grau als Vorlage importiert → daraus Schwarz und Blau. Aus dem Original abgeleitet
kamen abweichende Ausschnitte und Nebentaschen zurück.

✅ **Warum das keine Produktfälschung ist** — die Grenze verläuft hier: Die Farbe *existiert beim
Lieferanten* und wird aus **seinem eigenen Foto** übernommen. Verändert wird nur die Auflösung,
nicht die Ware. **Eine Farbe erfinden, die es nicht gibt, bleibt verboten** (siehe „Nicht
verhandelbar" oben) — genauso wie eine geglättete Form oder ein zusätzliches Fach.

### Und noch einmal Lieferantenbilder prüfen, auch nach einer Aufräumaktion

Am 08.08.2026 lagen beim Kabel-Organizer **10 Bilder**, davon **4 dieselbe Komposition** und
**4 mit englischem Einbrenn-Text** — darunter „Cationic Oxford woven fabric" mit Wasser über der
Tasche, also eine **technische Zusage ohne Beleg**. Und das nach einer Aufräumaktion, bei der
schon 11 solcher Collagen gelöscht worden waren.
➡️ **Nach jeder Bildänderung eine Kontaktbogen-Prüfung über ALLE Bilder eines Produkts**, nicht
über die neuen:
```bash
magick montage p1.jpg p2.jpg … -tile 5x2 -geometry 260x260+6+6 -background "#ddd" bogen.jpg
```
Dateinamen und Alt-Texte verraten weder Dubletten noch eingebrannten Text. **Nur das Bild.**
