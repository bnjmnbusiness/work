# Bild-Audit Ordvik — Stand 19.07.2026

Alle vorhandenen Lieferantenbilder gesichtet. Das Ergebnis bestimmt, womit wir werben können.

## Ergebnis pro Produkt

| Produkt | Sauberes Foto vorhanden? | Befund |
|---|---|---|
| **Organizer-Tasche** | ✅ **ja** | `cdn.shopify.com/…/ordna-1.jpg` — Produkt auf Weiß, kein Text, gute Qualität. Direkt verwendbar. |
| **Packwürfel-Set** | ✅ **ja** | `ae01.alicdn.com/kf/S97167b82fd204ba988efcb2c932c20feH.jpg` — alle 4 Würfel auf Weiß, kein Text. Direkt verwendbar. |
| **Kabel-Organizer** | ❌ **nein** | **Alle 6** Bilder haben englischen Text eingebrannt („Three layers of storage", „Multifunctional digital storage bag", „Cationic Oxford woven fabric"). AliExpress-Listing 1005006648158094 im Browser geprüft: es gibt **nur diese 6**, kein weiteres. |
| **Kulturbeutel** | ❌ **nein** | **Alle** Bilder mit Text bzw. Infografik-Layout: „01 STEP / 02 STEP"-Collage, gelbe Callout-Kästen, Maßdiagramm (23CM/41CM), „Waterproof Material". |

## Was Bilder billig aussehen lässt
Nicht die Fotoqualität — die ist bei Packwürfel und Tasche gut. Es sind zwei Dinge:
1. **Eingebrannter englischer Text.** Ein deutscher Kunde auf einer angeblich deutschen Marke liest „Cationic Oxford woven fabric" — das entlarvt die Herkunft sofort.
2. **Uneinheitlichkeit.** Vier Produkte, vier Hintergründe, vier Zuschnitte. Gleicher Hintergrund + gleicher Zuschnitt + Markentypografie wirkt sofort wie eine Marke, ohne dass ein Pixel am Produkt verändert wird.

## ⚠️ Rechtliche Leitplanken (gelten dauerhaft)
- **KI-Bearbeitung heilt das Urheberrecht NICHT.** Ein KI-überarbeitetes Lieferantenfoto ist eine Bearbeitung nach §23 UrhG und bleibt vom Original abhängig. Es wird nicht „unseres".
- **Das Produkt selbst darf nicht verändert werden.** Farben aufhübschen, Nähte glätten, Proportionen ändern = irreführende Werbung (UWG) + höhere Retourenquote. Bei 4,89 € EK und 29,95 € VK killen Retouren die Marge schneller als schlechte Anzeigen.
- **Erlaubt und empfohlen:** Freistellen, einheitlicher Hintergrund, Zuschnitt, Markenrahmen drumherum. Das verändert die Umgebung, nicht das Produkt.

## ⚠️ Canva-Design-Generator ist für Produktanzeigen UNBRAUCHBAR
Getestet am 19.07. mit der Organizer-Tasche: Produktfoto hochgeladen (Asset `MAHP11n23m4`), per `generate-design` vier Anzeigenmotive erzeugt, mit ausdrücklicher Anweisung, das Foto unverändert als Hauptmotiv zu verwenden.
**Ergebnis: Canva hat das Foto in ALLEN Entwürfen ignoriert** und stattdessen eine eigene, generische schwarze Ledertasche generiert — nicht unser Produkt (unseres: Canvas, geflochtene Henkel, goldene Reißverschlüsse, Fronttaschen, Schultergurt).
**Das Layout war gut** (Creme, Serifenschrift, ruhig — genau der Markenlook). **Das Bild war falsch.** Mit einer fremden Tasche zu werben wäre klar irreführend.
➡️ **Regel: Canvas KI-Generator nur für Layout-Ideen, niemals für das Produktbild.** Das echte Foto muss manuell im Canva-Editor platziert werden — oder das Motiv wird komplett selbst gebaut.

## ✅ ERLEDIGT 19.07.: Website komplett auf eigene, aufbereitete Bilder umgestellt
- **ImageMagick installiert** (`C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe`) — Bildbearbeitung ist ab jetzt lokal und wiederholbar möglich, auch für die Schwestermarken.
- **Neuer Ordner `website/img/`** mit 12 aufbereiteten Bildern. **Kein einziger externer Hotlink mehr** (vorher alicdn + Shopify-CDN) → schneller, unabhängig, kein Nachladen von fremden Servern.
- **Verfahren:**
  - *Freistellen:* Hintergrund per **Flood-Fill von den Bildecken** aus auf Creme `#f2ede4`. Bewusst kein globaler Weiß-Austausch — die Packwürfel sind selbst cremefarben und wären sonst verschwunden. Bei der Tasche wurden zusätzlich die eingeschlossenen Weißflächen (Henkelzwischenräume, Gurtschlaufe) über gezielte Saatpunkte gefüllt; weiße Produktteile (Handy, Sonnenbrille) blieben unangetastet.
  - *Text entfernen:* durch **Zuschnitt**, nicht durch Retusche. Aus den Infografik-Collagen wurden die sauberen Foto-Felder einzeln herausgeschnitten.
  - *Vereinheitlichen:* alle 1200 × 1200 px, gleiche Creme-Fläche, randfüllend (kein Letterboxing).
- **Am Produkt selbst wurde nichts verändert** — keine Farbkorrektur, keine Retusche, keine KI. Nur Hintergrund, Zuschnitt und Rahmen.
- **Bildzahl bewusst reduziert:** lieber wenige saubere als viele billige.

## ✅ NACHGEBESSERT 19.07. — Duplikate raus, Rahmen rein
**Fehler, den ich selbst verursacht hatte:** Beim Umstellen auf lokale Bilder hatte ich mehrere alte URLs auf *dieselbe* neue Datei zeigen lassen. Ergebnis: Galerien zeigten bis zu **dreimal dasselbe Bild**, und die Alt-Texte behaupteten Dinge, die gar nicht im Bild waren („Kulturbeutel Farbvarianten" stand unter einer Stoff-Nahaufnahme).

**Behoben:**
- **Jede Galerie hat jetzt 4 verschiedene Bilder** (geprüft, siehe unten). Dafür wurden aus dem Rohmaterial fünf zusätzliche saubere Motive geschnitten — u. a. das **Farbvarianten-Foto des Kabel-Organizers** (Schwarz/Blau/Grau), das der Galerie vorher komplett fehlte.
- **Alle Alt-Texte beschreiben jetzt, was wirklich zu sehen ist.** Wichtig für Barrierefreiheit und SEO — und ehrlich.
- **Weiße Bildflächen beseitigt.** `.pdp-main`, `.pdp-thumbs .t`, `.feature .fart` und `.pcard-media` hatten `background:#fff`, unsere Bilder sind aber Creme → es entstand ein sichtbarer weißer Ring um jedes Bild. Alle auf `var(--paper)` umgestellt.
- **Umrandungen ergänzt:** Hauptbild und Feature-Bilder haben jetzt eine feine Linie (`var(--line)`), Galerie-Miniaturen zusätzlich einen **Camel-Rahmen beim Hovern**. Produktkacheln auf der Startseite bekamen eine Trennlinie unter dem Bild statt eines zweiten Rahmens.

**Bildbestand je Seite (alle verschieden):**
| Seite | Galerie |
|---|---|
| Organizer-Tasche | Hauptfoto · mit Schulterriemen · Fronttaschen-Detail · Reißverschluss-Detail |
| Packwürfel | alle vier Würfel · Kompression in Aktion · Kleidung einlegen · neben dem Koffer |
| Kabel-Organizer | flach von oben · drei Farben · beide Ebenen offen · mit Kabeln bestückt |
| Kulturbeutel | aufgeklappt · zusammengefaltet · Gewebe-Detail · Wasserperlen |

## ✅ FREMDMARKEN AUS DEM KULTURBEUTEL-BILD ENTFERNT (19.07.)
Im Hauptbild waren gleich **vier** fremde Kennzeichen sichtbar. Alle entfernt:
1. **NIVEA-MEN-Logo** auf einer Tube im unteren Fach (x≈307–397, y≈603–690)
2. **Gold-Logo-Badge** auf der Zahnpastatube
3. **Chinesische Schriftzeichen** auf derselben Tube — verriet die Herkunft deutlicher als NIVEA
4. **Markenlabel** auf der elektrischen Zahnbürste

**Verfahren:** Umgebungsfarbe an drei Punkten je Stelle gemessen, Fläche mit passendem Verlauf + leichtem Korn erzeugt, mit weich auslaufender Maske darübergelegt. Kein Weichzeichnen — eine verwaschene Logoform bleibt als Logo lesbar. In Originalgröße unsichtbar, nur bei 3-facher Vergrößerung als weiche Stelle erkennbar.

**Wichtig:** Das ist eine Retusche an **Requisiten im Bild**, nicht am Produkt. Das Produkt selbst (der Kulturbeutel) wurde nicht angefasst — das bleibt die Grenze.

⚠️ Bei eigenen Fotos: fremde Markenartikel vorher wegräumen, dann entfällt die Retusche.

## Fehlende Werkzeuge auf dem Rechner
Geprüft: **kein Python, kein ImageMagick, kein ffmpeg.** Damit kann der Assistent lokal nicht zuschneiden, freistellen oder Motive rendern. Im Browser scheitert Canvas-Verarbeitung an CORS bei alicdn.
→ `winget install ImageMagick.ImageMagick` würde Zuschnitt, einheitliche Hintergründe und das Rendern fertiger Anzeigenmotive in 1080×1350 lokal und wiederholbar möglich machen — auch für die Schwestermarken.

---

# ⛔ FARBFEHLER GEFUNDEN UND KORRIGIERT (19.07.)
Beim Beschaffen der Farbvarianten-Bilder aus dem AliExpress-Listing (Packwürfel, Item 1005008530707168) kam heraus:

**Die Variante, die wir „Blau" nannten, ist in Wirklichkeit MINTGRÜN.** Der Verkäufer beschriftet sie zwar „Travel set-blue", das Produktfoto zeigt aber eindeutig ein helles Mintgrün (gemessen `#9CCBC1`). Ein Kunde, der „Blau" bestellt und Mint bekommt, hat einen berechtigten Reklamationsgrund — und es ist eine Falschangabe im Angebot.
➡️ **Korrigiert:** Farbe heißt jetzt überall **„Mint"** (Picker, Specs-Tabelle, FAQ).

**Rosé war ebenfalls falsch hinterlegt:** Ich hatte `#E0C3BC` geschätzt (blasses Altrosa), das Produkt ist aber ein kräftiges Lachsrosa (gemessen `#D78D88`). Korrigiert.

**Methode:** Die Farbfelder im AliExpress-Listing sind eigene Produktfotos je Variante. Sie liegen NICHT auf `alicdn.com`, sondern auf **`ae-pic-a1.aliexpress-media.com/kf/<ID>.jpg`** und tauchen erst im DOM auf, wenn man die Farbe anklickt. Vorgehen: Farbfeld klicken → `document.body.innerText` nach `Color:` lesen → neue Bild-IDs gegen die bekannten diffen.

⚠️ **Noch offen:** Die Variantenbilder tragen eingebrannten chinesischen Text und Maßangaben („Shoe bag: 41*28cm"). Ein Zuschnitt, der textfrei ist UND das Produkt vollständig zeigt, ist noch nicht gelungen. **Farben der anderen zwei Produkte (Kabel-Organizer, Kulturbeutel) sind noch nicht gegengeprüft** — dort kann derselbe Fehler stecken.

# ✅ GEKLÄRT: „15 Fächer" ist durch den Lieferanten gedeckt

**Erster Verdacht (19.07.):** Auf dem Lieferantenbild `ordna-produkt-2.jpg` steht „9 INTERIOR POCKETS", wir behaupten überall 15 → Widerspruch vermutet.

**Auflösung (19.07., Listing im Browser geprüft):** Der Titel des Lieferanten-Listings (Item 1005011812226310, Bagsac Store) lautet wörtlich **„Große Umhängetasche mit 15 Fächern und Laptopfach, Reißverschluss und 15-teiliger Organisation"**.
➡️ Die **9** bezieht sich ausdrücklich auf die **Innen**fächer („INTERIOR"). Zusammen mit den Außenfächern kommt der Lieferant auf **15 gesamt**. **Kein Widerspruch.** Unsere Angabe deckt sich mit der Lieferantenangabe.

Ebenfalls bestätigt: **Maße 35,8 × 25,9 × 14 cm, Gewicht 0,65 kg** — deckt sich mit unserer Specs-Tabelle (36 × 26 × 14 cm, 0,65 kg). ✅

**Restrisiko (klein, aber real):** In den Spezifikationen des Listings steht keine Aufschlüsselung der 15 Fächer, und die Beschreibung auf unserer PDP zählt nur 12–14 einzeln auf. Als Verkäufer haftest du für die Angabe — „der Lieferant hat das so geschrieben" ist in Deutschland keine starke Verteidigung.
➡️ **Beim Auspacken einmal nachzählen** und die Aufzählung auf der PDP so ergänzen, dass sie tatsächlich auf 15 kommt. Kein Blocker für den Start.

# Weitere Funde

- **Falsche Farbvariante in den Lieferantenbildern:** `ordna-produkt-3.jpg` und `ordna-produkt-5.jpg` zeigen eine **cremefarbene** Tasche. Wir verkaufen **nur Schwarz**. Diese Bilder wurden deshalb NICHT verwendet — sie wären irreführend.
- **Fremdmarke im Bild:** Im Kulturbeutel-Foto ist eine **NIVEA**-Dose zu sehen. Klein und unkritisch, aber dieselbe Kategorie Problem wie das seinerzeit verworfene Pexels-Bild mit sichtbarem „LONGCHAMP"-Schriftzug. Bei eigenen Fotos vermeiden.

## Empfehlung
1. **Sofort werbefähig: Organizer-Tasche + Packwürfel.** Genau die zwei, die ohnehin als Einstiegsprodukte empfohlen sind (höherer Preis, höherer Leidensdruck). Damit starten.
2. **Kabel-Organizer + Kulturbeutel** bekommen vorerst **keine** Anzeigen. Auf der Website bleiben sie, aber sie sind nicht bewerbbar, bis eigene Fotos da sind.
3. **Eigene Fotos sind der Ausweg**, nicht KI. Der User bestellt die Produkte ohnehin für TikTok/Instagram/YouTube — sobald sie da sind, ersetzen echte Fotos alles hier Beschriebene.
4. Alternative für die zwei Problemprodukte: **anderen Lieferanten** mit besseren Fotos suchen (gleiches Produkt, anderes Listing). Ändert EK und DSers-Mapping → User-Entscheidung.
