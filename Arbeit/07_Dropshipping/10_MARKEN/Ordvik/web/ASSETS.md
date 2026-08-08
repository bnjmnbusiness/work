# ASSETS.md — Bildmaterial: Bestand, Bedarf, Prompts

> **Politik (freigegeben 06.08.2026):** Das Produkt ist auf der Website immer ECHT — KI nur für
> Umfeld/Szene, und dann ausschließlich **mit echtem Produktfoto als Referenzbild** und der
> Anweisung, es 1:1 zu erhalten. Keine erfundenen Produktdetails. Stock nur lizenzfrei
> (Unsplash/Pexels) oder korrekt lizenziert. Jedes neue Asset hier eintragen: Quelle/Prompt/Zweck.

## ✅ Geliefert und eingebaut am 06.08.2026 — die fünf Szenen

Alle fünf: **Higgsfield, Modell Nano Banana Pro, 4k, Referenzbild-Verfahren**, Auswahl aus
~40 Varianten durch Sichtprüfung **jeder Kandidatin gegen das echte Produktfoto** (Fächerzahl,
Farben, Reißverschlüsse, Beschriftungen gezählt/verglichen). Originale (20–30 MB PNG) liegen in
**`Ordvik\assets\ki-szenen\`** — NICHT in `public/img` (25-MB-Dateien gehören nicht ins Deploy);
der Dateiname trägt die Higgsfield-Asset-ID als Herkunftsnachweis. Umwandlung:
`web/skripte/szenen-import.mjs`.

| Datei (public/img) | Zweck / Einbau | verworfen wurden |
|---|---|---|
| `hero-ordnung.webp` (16:9, 1600+800) | Ordnungs-Band auf der Startseite NACH dem Register | 3 von 4: erfundener Netz-Deckel bzw. 5 statt 4 Teile |
| `packwuerfel-koffer.webp` (1:1-Zuschnitt daraus) | Packwürfel-Galerie Platz 1 | — |
| `kulturbeutel-bad.webp` | Kulturbeutel-Galerie Platz 1, **ersetzt** `kulturbeutel-3.webp` (gelöscht) | 4 Varianten mit offen erfundener Bodentaschen-Mechanik |
| `kabel-organizer-rucksack.webp` | Kabel-Galerie Platz 1 | **alle 6 aus Runde 1** (s. Falle unten) |
| `organizer-tasche-buero.webp` | Taschen-Galerie Platz 1 | 4 „Aktenkoffer"-Varianten (erfundenes Produkt) |
| `reise-spender-bad.webp` | Spender-Galerie Platz 1 | Solo-Zylinder-Varianten (USP unsichtbar) |

Nebeneffekt, gewollt: Die Register-Kacheln ziehen `galerie[0]` als Hover-Zweitbild — alle fünf
Kacheln zeigen beim Überfahren jetzt die Szene.

⚠️ **Die Falle, die Runde 1 des Kabel-Organizers gekostet hat:** Nur EIN Referenzbild (außen,
geschlossen) mitgegeben → die KI hat das verdeckte Innenleben **erfunden** (schwarz statt grau,
falsche Fächer) — in allen 6 Varianten, konsistent und deshalb glaubwürdig aussehend.
➡️ **Regel: Für jede Ansicht, die im Bild aufgeklappt/geöffnet zu sehen sein wird, MUSS eine
eigene Referenz mit (A = außen, B = innen).** Und jede gelieferte Variante gegen die Referenz
ZÄHLEN (Teile, Fächer, Farben), nicht nur anschauen — 3 von 4 Koffer-Varianten scheiterten an
der Teilezahl.

## 🎯 Modellwahl für Bilder — Stand 07.08.2026

**Nano Banana 2 ist das Arbeitspferd**, nicht Nano Banana Pro. Direkt gegeneinander getestet
(Inhaber, 07.08.2026, Spender-Motive): **Nano Banana 2 liefert deutlich bessere Ergebnisse.**
Die fünf Szenen vom 06.08. entstanden noch mit Pro — der Eintrag unten ist insoweit historisch.

**Reihenfolge bei Produktbildern:**
1. **Nano Banana 2** — Standard, Referenzbild-Verfahren
2. **FLUX.2 Pro** — zweite Meinung, wenn NB2 dreimal driftet
3. Seedream 4.5 / 5.0 Lite — für Szenen **ohne** Produkt
4. ⚠️ **GPT Image stilisiert stark** — für Produkttreue ungeeignet

🔑 **Und die Lehre aus der Spender-Serie (07.08.2026), die mehr bringt als jede Modellwahl:**
**Ein Bildmodell rechnet keine Größenverhältnisse aus.** Es zeichnete eine Einzelflasche fast so
hoch wie das ganze Gehäuse — sie hätte nie hineingepasst. Ebenso: gehaltene Objekte näher an der
Kamera werden aufgeblasen.
➡️ **Bei jedem Bild mit zwei Objekten die Relation ALS ERSTEN SATZ in den Prompt schreiben**
(„one bottle is only about HALF the height of the body“) und **„at the same distance from the
camera“** ergänzen. Ein Referenzscreen, der beide Objekte zusammen zeigt, schlägt jede
Beschreibung — dafür liegt
`_BILD-AUFTRAEGE\spender-referenzen/09-groessenverhaeltnis-flasche-zu-gehaeuse.jpg`.

## Stil-Referenz (für ALLE neuen Bilder — sonst wirkt nichts „aus einem Guss")

| | Vorgabe |
|---|---|
| Hintergrund/Fläche | warmes Creme **#f1ede7** (= `--paper-foto`, exakt der Website-Ton) |
| Licht | weiches Tageslicht von links, sanfte Schatten, KEIN Studio-Blitz |
| Farbwelt | Creme, warmes Grau, Camel-Akzente — keine gesättigten Knallfarben |
| Menschen | **keine fotorealistischen Personen erzeugen** (erspart die Art.-50-Kennzeichnungsfrage auf der Website); Hände sind ok, wenn nicht im Fokus |
| Format | Kacheln/Sektionen 1200×1200 · Aufmacher 1920×1080 · als JPG/PNG liefern, Umwandlung nach WebP mache ich |

**Prompt-Baustein, der in JEDEN Produkt-Prompt gehört** (erprobtes Muster aus den
Higgsfield-Versuchen): `Keep the product 100% identical to the reference image — same
compartments, same zippers, same proportions. Do not invent or alter any product details.`

## Bedarf — was noch offen ist

Die fünf Produkt-Szenen (vorher Punkt 1–5) sind geliefert und eingebaut — siehe oben. Die
zugehörigen Prompts + Referenzbilder liegen weiterverwendbar in `Ordvik\_BILD-AUFTRAEGE\`.

### 🟢 6. Stimmungs-/Trennerbild OHNE Produkt (Stock statt KI)
- **Zweck:** Ersatz für `story.webp`; darf generisch sein, weil kein Produkt gezeigt wird.
- **Quelle:** Unsplash oder Pexels (Lizenz erlaubt kommerzielle Nutzung ohne Namensnennung — Link hier eintragen!). Suchbegriffe: „packing suitcase flat lay", „travel essentials neutral".
- **Auswahlkriterium:** warme Creme-/Holztöne, aufgeräumt, keine fremden Markenlogos im Bild (Koffer-Logos beachten!).

## Ablage & Einbau (so lief es am 06.08., so läuft es wieder)
1. Original (PNG, mit Higgsfield-Asset-ID im Namen) nach `Ordvik\assets\ki-szenen\` — **nicht**
   nach `public/img`, dort landen nur die WebP-Ausgaben.
2. `web/skripte/szenen-import.mjs` wandelt nach WebP (Vollbild 1200² + `-400`-Thumb; Hero
   1600+800 breit), Einbau über `produkte.ts` (`galerie[0]`), messen, Eintrag hier.
3. KI-Herkunft bleibt hier dokumentiert — auf der Website selbst ist bei Produktszenen ohne Personen keine Kennzeichnung nötig; die Ehrlichkeits-Sektion bleibt davon unberührt.

## Bestand (unverändert gültig)
Lieferantenfotos aller 5 Produkte + Detailbilder (siehe `produkte.ts`) · `packwuerfel-vorher-nachher.webp` (Beweisgrafik) · `packwuerfel-video.mp4` + Poster (seit heute wieder eingebaut) · Schriften Newsreader/Figtree · Logo-SVGs in `assets/brand-kit/` (+ neues O-Würfel-Zeichen als `Zeichen.astro`, noch nicht verdrahtet).
