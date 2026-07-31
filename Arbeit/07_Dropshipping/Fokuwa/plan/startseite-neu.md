# Umsetzungsvorlage — Neue Startseite Fokuwa (`web/index.html`)

Stand 20.07.2026. Alle Angaben gegen die tatsächlichen Dateien geprüft (Auflösungen, CSS-Klassen, `app.js`).

---

## 0. Entscheidung: welcher Entwurf gewinnt

**Gewinner: ENTWURF 2 „haltung" (7/10).**

Grund: Er ist der einzige, der die `.plist`-Textliste wirklich ersatzlos streicht. Jedes der vier Geräte bekommt gleich viel Fläche, ein großes Bild und einen Absatz — das ist die direkte Antwort auf den Befund des Inhabers („drei von vier Produkten als Textliste"). Die Zickzack-Reihe funktioniert außerdem ohne jedes neue Dekorationselement und ohne Karten-Raster, sie kann also nicht nach Baukasten aussehen. Und die **Sachkarte** an der Stelle des fehlenden Ohrstöpsel-Fotos ist die stärkste Einzelidee aller drei Entwürfe: sie macht die Lücke zur Haltung statt zum Loch.

**Übernommen aus Entwurf 1 („produktfokus"):**
- Die reparierte Fußzeile (alle vier Produktseiten verlinkt — aktuell fehlen drei, verifiziert in `index.html`).
- Die Diagnose „die alte Seite kippt zweimal" (hell → `.voll.auf-gruen` → wieder `.wrap` auf Papier). Wird behoben: **eine** Kippung, danach bleibt es grün.
- Der Versatz der Bildblöcke statt gleicher Größe.

**Übernommen aus Entwurf 3 („nutzen"):**
- Die Entscheidungshilfe („Falls zwei Sätze auf dich zutreffen") als Abschnitt 9 — sie ersetzt die klassische Vergleichstabelle und beantwortet die einzige echte Kaufhürde des Sortiments (klein oder groß?).
- Die ehrliche Zeile „Beide sind Zeitschlösser, keine Tresore."
- Die freigestellten Produkte in Creme-Feldern auf der Grünstrecke.

**Verworfen aus allen drei Entwürfen:**
- Alle Hero-Größen über 800 px. `FW-PT01-1.jpg` ist **800×800**, nicht 1600 breit. Kein Entwurf durfte das verlangen.
- Die „FW-PT01"-Kennungen über den H3 (Entwurf 2) — das sind Eyebrow-Labels, verboten. Modellcode gehört in die Spec-Tabelle der PDP.
- Hover-`scale` auf Kacheln (Entwurf 1) — zweite Bewegung.
- Die Formulierung „60-Minuten-Seite nach oben" (Entwurf 2) — im Bild stimmt das nicht.

---

## 1. Abschnittsfolge

| # | Abschnitt | Grund | Bild |
|---|---|---|---|
| 1 | Kopfzeile | unverändert, Nav ergänzt | – |
| 2 | Hero: Bild + ein Satz | Papier | `hero-wuerfel.webp` |
| 3 | Einordnungszeile | Papier, Atempause | – |
| 4 | Gerät 1 — Fokus-Würfel | Papier, Bild links | `wuerfel-1.webp` |
| 5 | Gerät 2 — Timer-Box groß | Papier, Bild rechts | `lb01-frei.webp` |
| 6 | Gerät 3 — Timer-Box klein | Papier, Bild links | `lb02-display-weiss.webp` |
| 7 | Gerät 4 — Ohrstöpsel + Sachkarte | Papier, Zeichnung rechts | SVG (vorhanden) |
| 8 | **DIE KIPPUNG** — Merksatz auf Tannengrün | ab hier grün bis zum Fuß | `wuerfel-still.webp` |
| 9 | Entscheidungshilfe | grün | – |
| 10 | Challenge-Band | grün, das eine Goldelement | – |
| 11 | Notiz von Benjamin | grün | – |
| 12 | Fußzeile | dunkel, wie bisher | – |

Die Kippung liegt bewusst **nach** den Produkten, nicht davor: oben ist Laden, unten ist Marke.

---

## 2. Abschnitte im Detail

### 1 · Kopfzeile
Struktur aus `index.html` unverändert (`header.kopf > .wrap > .marke + nav`). Nav neu:

```html
<nav>
  <a href="#geraete" class="textlink">Geräte</a>
  <a href="challenge.html" class="textlink">7 Tage</a>
  <!-- Warenkorb-Button aus cart.js bleibt -->
</nav>
```

Drei Ziele, kein Hamburger — passt auf 360 px.

---

### 2 · Hero
**Bild:** `img/hero-wuerfel.webp` (800×800, aus `FW-PT01-1.jpg`, unbeschnitten)
**Layout:** `.kaufkopf`-Raster wiederverwenden (`grid-template-columns: 7fr 5fr`) — links Text, rechts Bild. **Die Bildspalte bekommt `max-width:440px`.** Bei 440 CSS-px Anzeige deckt eine 800-px-Datei 1,8× ab; nichts wird hochgerechnet. Unter 900 px stapelt `.kaufkopf` bereits von selbst, dann Bild zuerst.
**Bewegung:** Dieses Bild ist die eine Bewegung der Seite. `id="wuerfel"` setzen — `app.js:21` fügt bereits `.gerastet` per doppeltem `requestAnimationFrame` hinzu, `prefers-reduced-motion` ist dort schon abgesichert. Kein neues JS nötig. CSS: Start `transform:rotate(-4deg)`, `.gerastet` → `rotate(0)`, `transition .9s var(--ease)`. Bild in einen `overflow:hidden`-Rahmen legen, sonst zeigen sich beim Drehen Ecklücken.

**H1:** Dein Kopf gehört dir.

**Fließtext (max 44ch):**
> Ein Timer, den du umdrehst. Eine Box, die dein Handy erst wieder rausrückt, wenn die Zeit um ist. Vier Geräte aus Berlin — keins davon will deine Aufmerksamkeit, sie sollen sie dir zurückgeben.

**Darunter Textlink (kein Button):** `Die vier Geräte ansehen →` (Ziel `#geraete`)

**Bildunterschrift (`.bildnote`):**
> Fokus-Würfel, im Moment des Umdrehens.

*(Nicht „60-Minuten-Seite nach oben" — im Foto liegt die 60er-Fläche gekippt und das Display zeigt eine laufende Zeit. Die Zeile würde nachprüfbar falsch sein.)*

**alt:** `Eine Hand kippt den weißen Fokus-Würfel auf dem Schreibtisch um.`

---

### 3 · Einordnung
Kein Bild. `.wrap.takt-eng`, ein Satz, linksbündig, `--t-md`, `max-width:46ch`:

> Ich verkaufe keine Methode und keine App. Ich verkaufe vier Gegenstände, die je eine Sache tun und danach still sind.

---

### 4–7 · Die Geräte-Reihe (`id="geraete"`)

Neue Klasse `.geraet` — ein zweispaltiges Raster, das pro Eintrag die Seite wechselt:

```css
.geraet { display:grid; grid-template-columns:6fr 5fr; gap:var(--s-7); align-items:center;
          padding-block:clamp(3.5rem,8vw,6rem); border-top:1px solid var(--linie); }
.geraet:nth-child(even) > .bild { order:2; }
.geraet .bild { border-radius:var(--radius); overflow:hidden; background:var(--creme); }
.geraet .preis-zahl { font-size:var(--t-md); }
@media (max-width:900px){ .geraet{ grid-template-columns:1fr; gap:var(--s-5); }
                          .geraet:nth-child(even) > .bild { order:0; } }
```

Kein Hover-Scale. Kein Schatten. Der Versatz entsteht allein durch den Seitenwechsel und die unterschiedlichen Bildformate (1:1, 10:7, 19:9, Zeichnung) — deshalb wirkt die Reihe nicht wie ein Raster.

**Vor der Reihe steht kein H2-Katalogsatz.** Abschnitt 3 hat das erledigt.

---

**4 · Fokus-Würfel** — Bild links
Bild: `img/wuerfel-1.webp` (800×800)
alt: `Der weiße Fokus-Würfel auf einem Holztisch, Display an.`

> ### Fokus-Würfel
> Du drehst ihn um, er läuft. 5, 30 oder 60 Minuten stehen auf den Seiten — du musst nichts entsperren, nichts eintippen und nichts wieder weglegen. Das Signal am Ende kannst du auf Vibration stellen.
>
> **26,95 €**  ·  [Ansehen →](fokus-wuerfel.html)

---

**5 · Timer-Box groß** — Bild rechts
Bild: `img/lb01-frei.webp` (800×560, Freisteller auf Weiß → Bildfeld-Hintergrund `--creme`, Übergang ist unauffällig)
alt: `Die große Timer-Box, geschlossen, mit Display und vier Tasten im Deckel.`

> ### Timer-Box groß
> Handy rein, Zeit stellen, Deckel zu. Vor Ablauf geht sie nicht auf — es gibt keinen Notknopf, das ist der ganze Punkt. Rund 2,8 Liter, blickdicht, passt auch für Zigaretten oder Süßigkeiten.
>
> **49,95 €**  ·  [Ansehen →](timer-box-gross.html)

---

**6 · Timer-Box klein** — Bild links
Bild: `img/lb02-display-weiss.webp` (380×180, breiter Deckelausschnitt mit LED-Display)
alt: `Der Deckel der kleinen Timer-Box in Weiß, das Display zeigt die Restzeit.`
Das schmale Format ist Absicht: nach zwei quadratischen Bildern ein Streifen — der Bruch, der die Reihe modern macht.

> ### Timer-Box klein
> Durchsichtig, mit Display, für den Schreibtisch. Du siehst dein Handy die ganze Zeit liegen und kommst trotzdem nicht ran. In Weiß oder Blau.
>
> **39,95 €**  ·  [Ansehen →](timer-box-klein.html)

---

**7 · Fokus-Ohrstöpsel** — siehe Abschnitt 4 dieser Vorlage (die Ohrstöpsel-Lösung).

---

### 8 · DIE KIPPUNG

`<section class="voll auf-gruen">` mit `.wrap.takt-bruch` — genau die Struktur, die heute schon in `index.html` steht, nur einmal statt zweimal, und **alles darunter bleibt grün**.

Bild: `img/wuerfel-still.webp` (385×385, aus `FW-PT01-5`), rechts, Anzeige-Breite **max 340 px**. Dasselbe Objekt wie im Hero, nur still, ohne Hand — das ist die Aussage.
alt: `Der Fokus-Würfel steht ruhig auf dem Tisch.`

> ## Ein Würfel kann dir nichts anbieten.
>
> Er hat keinen Store, keine Vorschläge, keinen Feed und keine Zahl, die hochgeht, wenn du hinschaust. Er misst Zeit. Das ist alles, was er kann, und genau deshalb funktioniert er.

`.merksatz` (max 18ch) existiert bereits, `--t-display` ist gesetzt.

---

### 9 · Entscheidungshilfe (grün) — aus Entwurf 3

> ## Falls zwei Sätze auf dich zutreffen.

Als `.einsatz`-Liste (Klasse existiert, Haarlinien, kein Raster):

- Handy **und** Lärm zugleich → Timer-Box klein und Ohrstöpsel. Die beiden stören sich nicht.
- Du willst erst herausfinden, was dich überhaupt aufhält → nimm die 7-Tage-Challenge, sie kostet nichts.
- Du sitzt nicht am eigenen Schreibtisch → Würfel und Ohrstöpsel passen in die Jackentasche, die große Box nicht.
- Du willst das Handy nur nachts weg → dafür reicht die große Box, ein Timer ist da eher im Weg.

Darunter, klein, `--salbei`:
> Beide Boxen sind Zeitschlösser, keine Tresore. Wer eine aufbrechen will, schafft das. Sie sollen dich einen Moment kosten, nicht dich aussperren.

---

### 10 · Challenge-Band (grün) — hier sitzt das eine Goldelement

`.block-b` mit `.versetzt` (existiert). Der `.btn` auf Grün wird beim Hover gold (`brand.css:182`) — **das ist Goldakzent 2 von 2 auf dieser Seite.** Deshalb: kein Goldstrich in Abschnitt 8, kein weiteres Gold irgendwo. Entscheidung ist hiermit gefallen, nicht offengelassen.

> ## Sieben Tage, ohne dass du etwas kaufst.
> Sieben kleine Änderungen, eine pro Tag. Keine App, keine Anmeldung, keine E-Mail-Adresse. Sie funktioniert mit dem, was du schon zu Hause hast — und wenn dir das reicht, brauchst du von mir nichts weiter. Das ist ein ernst gemeinter Satz, kein Verkaufstrick.
>
> [Challenge lesen →](challenge.html)

Versetzt daneben: *Steht einfach da. Kein Download.*

---

### 11 · Notiz (grün)
`.notiz` unverändert übernehmen, `.auf-gruen`-Farben greifen automatisch. Text wie bisher, ein Satz ergänzt:

> Kurz zur Einordnung: Fokuwa gibt es seit ein paar Wochen. Deshalb stehen hier keine Bewertungen, keine Sternchen und keine Uhr, die runterzählt. Sobald jemand etwas geschrieben hat, kommt es rein, auch wenn es schlecht ist.
>
> Das gilt auch für die Geräte. Ein paar Angaben habe ich noch nicht am eigenen Exemplar nachgemessen — welche das sind, steht auf der jeweiligen Produktseite. Als offene Frage, nicht als Behauptung. Und die Fotos oben stammen noch vom Hersteller. Eigene kommen, sobald die erste Charge hier ist.
>
> — Benjamin, Berlin

---

### 12 · Fußzeile — **muss repariert werden**
Aktuell verlinkt `.fuss .links` nur `fokus-wuerfel.html`. Neu, in dieser Reihenfolge:

`Fokus-Würfel · Timer-Box klein · Timer-Box groß · Fokus-Ohrstöpsel · 7-Tage-Challenge · Impressum · Datenschutz · AGB · Widerruf · Versand · Kontakt`

`.recht`-Zeile mit § 19 UStG bleibt wortgleich.

---

## 3. Bild-Pipeline

**Zwei Fallen vorab:**
1. Alle Dateien in `produktbilder/roh/` sind **WebP mit falscher Endung** (`.jpg` / `.png`). ImageMagick liest sie am Header korrekt, jede Pipeline, die nach Endung arbeitet, nicht. Immer Ausgabeformat explizit angeben.
2. Die vier Dateien in `web/img/` sind bereits **von 800/1000 auf 1200 hochgerechnet** und sichtbar weich. Sie werden **ersetzt**, nicht wiederverwendet.

Arbeitsverzeichnis: `C:/Users/Burpe/Desktop/Arbeit/07_Dropshipping/Fokuwa`
Quelle: `produktbilder/roh/` · Ziel: `web/img/`

```bash
R=produktbilder/roh
W=web/img

# 1 · HERO — kein Crop, native 800x800
magick "$R/FW-PT01/FW-PT01-1.jpg" -strip -quality 82 WEBP:"$W/hero-wuerfel.webp"

# 2 · Würfel in der Geräte-Reihe (gleiche Serie, andere Aufnahme)
magick "$R/FW-PT01/FW-PT01-6.jpg" -crop 320x330+390+290 +repage \
       -background "#F3F1EB" -gravity center -extent 360x360 \
       -strip -quality 82 WEBP:"$W/wuerfel-1.webp"

# 3 · Würfel still, für die Kippung
magick "$R/FW-PT01/FW-PT01-5.jpg" -crop 385x385+180+415 +repage \
       -strip -quality 82 WEBP:"$W/wuerfel-still.webp"

# 4 · Timer-Box groß, Freisteller — Werbetext oben abschneiden
magick "$R/FW-LB01/FW-LB01-1.jpg" -crop 800x560+0+240 +repage \
       -strip -quality 82 WEBP:"$W/lb01-frei.webp"

# 5 · Timer-Box klein, Display Weiß (Quelle ist 1000x1000)
magick "$R/FW-LB02/FW-LB02-1.jpg" -crop 380x180+320+115 +repage \
       -strip -quality 84 WEBP:"$W/lb02-display-weiss.webp"

# 6 · Gegenstück Blau — nur für die PDP timer-box-klein.html
magick "$R/FW-LB02/FW-LB02-2.jpg" -crop 380x180+320+115 +repage \
       -strip -quality 84 WEBP:"$W/lb02-display-blau.webp"

# 7 · Kontextbild große Box — nur für die PDP timer-box-gross.html
magick "$R/FW-LB01/FW-LB01-5.jpg" -crop 560x330+110+85 +repage \
       -strip -quality 82 WEBP:"$W/lb01-kontext.webp"

# 8 · Bedien-Detail kleine Box — nur für die PDP (Quelle 790x1324)
magick "$R/FW-LB02/FW-LB02-6.jpg" -crop 505x335+70+565 +repage \
       -strip -quality 84 WEBP:"$W/lb02-tasten.webp"
```

**Kontrollschritt nach jedem Crop, nicht optional:**
```bash
magick identify -format "%f %wx%h\n" web/img/*.webp
```
Die Crops 4, 5, 6, 8 sind darauf ausgelegt, Werbetext und Callout-Linien zu entfernen. Jede Datei einmal öffnen und ansehen — bleibt irgendwo ein Buchstabenrest, Offset um 10–20 px erhöhen und neu schneiden.

**Regel für alle Bilder:** Anzeigebreite im CSS nie über der nativen Pixelbreite. `width`/`height` im `<img>` immer setzen (CLS). `loading="lazy"` überall außer beim Hero, dort `fetchpriority="high"` und **kein** lazy.

**Nicht verwenden:**
- `web/img/fokus-wuerfel-laden.jpg` — zeigt das **schwarze** Gerät, das Sortiment nennt Weiß; dazu ein aufgemalter blauer Blitz-Effekt (Verlauf/Effektgrafik, verstoßt gegen die Regeln).
- Alle `FW-EP01-*` — Begründung unten.
- `FW-LB01-1` ungeschnitten (Werbetext im Bild).

---

## 4. Die Ohrstöpsel-Lösung

**Kein Foto. Kein Platzhalterkasten. Keine graue Fläche mit „Bild folgt".**

Der entscheidende Fund: In `web/ohrstoepsel.html`, Zeile 49–66, liegt **bereits eine fertige technische Zeichnung als Inline-SVG** (Stöpsel mit Lamellen plus Etui, `stroke-width:1.25`, `currentColor`, dazu `.bildnote`-Bildunterschrift). Die Zeichnung muss nicht gebaut werden — sie wird 1:1 in `index.html` übernommen, in dieselbe `.bild`-Zelle wie die Fotos der anderen drei Geräte, mit `.zeichnung` als Klasse (existiert, `brand.css:250`).

Rechts daneben, an der Stelle, wo bei den anderen der Textblock steht:

> ### Fokus-Ohrstöpsel
> Für die Tage, an denen nicht das Handy das Problem ist, sondern der Raum. Tastaturen, Gespräche zwei Tische weiter, die Straße durchs Kippfenster. Sie nehmen die Lautstärke herunter, ohne dass Sprache zu Brei wird — du hörst noch, wenn dich jemand anspricht. Wiederverwendbar, mehrere Aufsätze, Etui dabei. Keine Elektronik, kein Akku, nichts zu laden.
>
> **23,95 €**  ·  [Ansehen →](ohrstoepsel.html)

Direkt unter der Zeichnung, als `.bildnote` — das ist die ehrliche Antwort, sichtbar und ohne Entschuldigung:

> **Zeichnung statt Foto.** Vom Hersteller gäbe es Renderbilder — Computerbilder, die aussehen wie Fotos. So etwas stelle ich hier nicht als Produktfoto hin. Was du siehst, ist die Maßzeichnung. Sobald das erste Set auf meinem Tisch liegt, kommt ein richtiges Foto hierher, auch wenn es weniger schön ist als das Render.

**Warum kein einziges der sechs `FW-EP01`-Bilder verwendet wird:**

| Datei | Grund |
|---|---|
| `-1.png` | CGI, **marineblau** — das Produkt ist schwarz. Das sichtbare Mesh liest sich als Bauteil, direkt neben dem Satz „keine Elektronik". |
| `-2.jpg` | CGI-Ohrskulptur, kalte Blauwelt, nicht Fokuwa. |
| `-3.jpg` | Explosionszeichnung. Verstärkt den Elektronik-Eindruck genau dort, wo wir ihn ausräumen wollen. |
| `-4.jpg` | CGI-Collage mit Flugzeug- und Baby-Stockmotiv und englischen Balkendiagrammen. Unbrauchbar. |
| `-5.png` | Unscharfes Handyfoto mit türkiser Fremdverpackung im Bild. |
| `-6.png` | wie `-5`. |

Das ist die einzige Stelle der Seite ohne Foto — und sie erklärt sich selbst. Genau deshalb wirkt sie stärker als ein schlechtes Bild.

---

## 5. Was auf den Produktseiten mitgeändert werden muss

Alle vier PDPs haben heute **ein einziges Bild** in `.kaufkopf > .bild` (verifiziert: `fokus-wuerfel.html:44`). Das wird eine kleine Galerie.

**Neues Bauteil `.galerie`** (in `brand.css` ergänzen, ca. 25 Zeilen):

```css
.galerie { display:grid; gap:var(--s-2); }
.galerie .haupt { border-radius:var(--radius); overflow:hidden; background:var(--creme); }
.galerie .thumbs { display:flex; gap:var(--s-2); }
.galerie .thumbs button {
  flex:none; width:64px; padding:0; border:0; background:none; cursor:pointer;
  border-radius:var(--radius); overflow:hidden;
  box-shadow: inset 0 0 0 1px var(--linie);
}
.galerie .thumbs button[aria-current="true"] { box-shadow: inset 0 0 0 2px var(--tanne); }
.galerie .thumbs button:focus-visible { outline:2px solid var(--gold-tief); outline-offset:2px; }
```

Umschaltung: kleiner Handler in `app.js`, der beim Klick `src`/`alt` des Hauptbilds tauscht und `aria-current` setzt. **Kein Fade, kein Slide** — harter Wechsel, sonst ist es die zweite Bewegung. Ohne JS: alle Bilder untereinander sichtbar (`html:not(.js) .galerie .thumbs { display:none }` entfällt dann; stattdessen `.galerie img { display:block }` als Fallback).

**Je Seite:**

| Datei | Hauptbild | Weitere Bilder | Sonstiges |
|---|---|---|---|
| `fokus-wuerfel.html` | `hero-wuerfel.webp` | `wuerfel-1.webp`, `wuerfel-still.webp` | vorhandenes `img/fokus-wuerfel.jpg` (Upscale) ersetzen; Modellcode **FW-PT01** in die `.daten`-Tabelle |
| `timer-box-gross.html` | `lb01-frei.webp` | `lb01-kontext.webp` | Modellcode FW-LB01 in `.daten` |
| `timer-box-klein.html` | `lb02-display-weiss.webp` | `lb02-display-blau.webp`, `lb02-tasten.webp` | Die beiden Display-Bilder belegen die Farbwahl — an die vorhandene `.farbwahl` koppeln: Auswahl Weiß/Blau schaltet das Hauptbild mit |
| `ohrstoepsel.html` | SVG-Zeichnung (bleibt) | keine | keine Galerie. Der Text der `.bildnote` (Zeile 66) wird auf die längere Fassung aus Abschnitt 4 gehoben, damit Startseite und PDP dieselbe Begründung geben |

**Zusätzlich auf allen vier PDPs:** `og:image` auf die neuen `.webp`-Dateien umstellen, und das `"image"`-Feld im JSON-LD (`fokus-wuerfel.html:336`) mit. **`og:image` braucht ein JPEG oder PNG** — WhatsApp und einige Crawler zeigen WebP nicht zuverlässig. Deshalb je PDP zusätzlich:

```bash
magick web/img/hero-wuerfel.webp -resize 1200x630^ -gravity center -extent 1200x630 \
       -background "#F3F1EB" -quality 86 web/img/fokuwa-og.jpg
```

---

## 6. Was mit dem vorhandenen Material **nicht** geht

Diese Punkte sind hart. Sie sind keine Frage von Aufwand.

**1. Kein breites Hero-Panorama.** Maximale Quellbreite bei FW-PT01 ist **800 px**. Ein 3:2- oder 16:9-Schnitt liefert höchstens 800×533. Ein Hero über die volle Viewportbreite wäre eine 2×-Hochskalierung als LCP-Element — genau der Eindruck, den dieser Rebuild beseitigen soll. Deshalb: quadratisch, max 440 CSS-px.

**2. Kein einziges eigenes Foto.** Alles, was auf der Seite steht, ist Lieferantenmaterial: Handmodell, Holztisch, gespiegeltes Papier im Hintergrund. Das ist erkennbar, wenn man darauf achtet. Die Notiz in Abschnitt 11 benennt es — das ist die Zwischenlösung, nicht die Lösung.

**3. Kein Ohrstöpsel-Foto.** Siehe Tabelle oben, alle sechs Quellen fallen aus.

**4. Kein einheitlicher Bildstil.** Würfel = Foto auf Holz. Boxen = Studio-Freisteller auf Weiß. Nebeneinander ist das der Bruch, an dem man einen Katalog erkennt. Abgefedert durch das Creme-Bildfeld hinter allen Bildern, aber nicht behoben.

**5. Der Freisteller von FW-LB01 trägt einen eingebackenen Schlagschatten** im Bild. Auf Creme-Fläche liest sich das als das, was die Marke verbietet. Nur mit Freistellung/Retusche wegzubekommen — nicht mit `-crop`.

### Was der Inhaber liefern müsste

Priorität von oben nach unten:

1. **Ein Musterexemplar je Produkt**, dann eigene Fotos: Tageslicht am Fenster, heller Holz- oder Papieruntergrund, Handy im Pro-Modus reicht. Pro Produkt vier Aufnahmen: (a) frontal auf dem Tisch, (b) in der Hand / bei der Benutzung, (c) Detail Display oder Verschluss, (d) im Kontext des Schreibtischs. Mindestens **1600 px** Kantenlänge. Das ersetzt Punkt 1–4 auf einen Schlag.
2. **Zuerst die Ohrstöpsel** — das ist die einzige Lücke, die man auf der Seite sieht.
3. **Freistellung der beiden Boxen** ohne Fremdschatten, falls vor der Warenlieferung noch etwas gebraucht wird (30 Minuten Arbeit, oder mit dem Muster gleich neu fotografiert).
4. **Bestätigung der offenen Produktangaben** (Maße, Materialien, Laufzeiten), damit die „offene Frage"-Vermerke auf den PDPs nach und nach verschwinden.

---

## 7. Prüfliste vor dem Livegang

**Markenregeln**
- [ ] Genau **eine** Farbkippung: Papier bis Abschnitt 7, ab Abschnitt 8 Tannengrün bis zur Fußzeile. Kein Rücksprung auf hell.
- [ ] Genau **eine** Bewegung: der Hero-Würfel rastet ein. Kein Hover-Scale, kein Fade-in, keine Galerie-Animation, kein Scroll-Effekt.
- [ ] Gold höchstens zweimal: Logo-Punkt plus Challenge-Button-Hover. `grep -n "gold" index.html` muss leer sein (Gold kommt nur aus `brand.css`).
- [ ] Kein Eyebrow-Label über einer Überschrift. Modellcodes nur in `.daten` auf den PDPs.
- [ ] Kein `box-shadow` außer den bestehenden `inset`-Haarlinien. Kein `gradient`. `grep -nE "box-shadow: [^i]|gradient" brand.css` prüfen.
- [ ] Kein symmetrisches Dreier-Raster.
- [ ] `border-radius` überall 3px (`var(--radius)`).
- [ ] Keine Emoji, keine Sterne, keine Bewertungen, kein Countdown.
- [ ] H1 ist ein kurzer Satz und kommt genau einmal vor.

**Bilder**
- [ ] Alle acht `.webp` erzeugt, per `magick identify` in der Sollgröße, jede einmal mit dem Auge kontrolliert.
- [ ] In keinem Bild ein Textrest, eine Callout-Linie oder eine Fremdmarke.
- [ ] Keine CSS-Anzeigebreite über der nativen Pixelbreite.
- [ ] Jedes `<img>` hat `width`, `height` und ein `alt`, das den Bildinhalt beschreibt (nicht den Produktnamen wiederholt).
- [ ] Hero: `fetchpriority="high"`, kein `loading="lazy"`. Alle anderen: `loading="lazy"`.
- [ ] Die alten Upscales in `web/img/` (`fokus-wuerfel.jpg`, `timer-box-*.jpg`, `fokus-wuerfel-laden.jpg`) sind ersetzt oder gelöscht und werden von keiner Seite mehr referenziert: `grep -rn "fokus-wuerfel.jpg\|timer-box-gross.jpg\|timer-box-klein.jpg\|-laden.jpg" web/`

**Links und Struktur**
- [ ] Fußzeile verlinkt alle vier Produktseiten plus Challenge plus sechs Rechtsseiten.
- [ ] `#geraete` existiert und der Nav-Anker springt korrekt (`scroll-margin-top: 5.5rem` ist gesetzt).
- [ ] Kein `.plist` mehr im Dokument.
- [ ] `og:image`, `canonical` und JSON-LD auf allen fünf Seiten aktuell; `og:image` ist JPEG, 1200×630.
- [ ] `consent.js`, `cart.js`, `app.js` weiterhin eingebunden, Warenkorb-Zähler in der Kopfzeile funktioniert.

**Technik**
- [ ] Lighthouse Mobile ≥ 90, LCP < 2,5 s, CLS < 0,1.
- [ ] `prefers-reduced-motion: reduce` → Würfel steht sofort gerade, keine Rotation.
- [ ] Ohne JavaScript: alle Inhalte lesbar, alle Links erreichbar, Galerie zeigt alle Bilder untereinander.
- [ ] Tastaturbedienung: Galerie-Thumbs fokussierbar, sichtbarer Fokusrahmen, auf Grün in Creme (`brand.css:113`).
- [ ] 360 px Breite: Kopfzeile bricht nicht, Hero-Bild steht über dem Text, kein horizontales Scrollen.
- [ ] Rechtszeile mit § 19 UStG unverändert vorhanden.

**Inhalt**
- [ ] Alle Preise stimmen: 26,95 / 23,95 / 39,95 / 49,95 €.
- [ ] Keine Aussage im Text, die das Bild daneben nicht hergibt (Fall „60-Minuten-Seite nach oben").
- [ ] Die Ohrstöpsel-Begründung steht wortgleich auf Startseite und PDP.
- [ ] Keine Gehörschutz- oder dB-Angabe ohne Beleg (Compliance).
