# Bildkonzepte

Stand 24.09.2026. Die Bilder im Shop sind **Platzhalter** aus dem Lieferantenmaterial. Die echten
entstehen mit Higgsfield (Entscheidung Benjamin, 23.09.2026). Diese Datei ist der Auftrag dafür:
90 Konzepte, dazu je fünf Lifestyle-Konzepte mit Mann und Frau und die Regeln gegen den
KI-Look.

## Die Form des Produkts, für jeden Prompt

Ein Referenzbild allein reicht nicht: Was auf der Vorlage verdeckt ist, erfindet das Modell neu.
Deshalb steht die Form **ausgeschrieben** in jedem Prompt.

| Teil | Hell | Dunkel |
|---|---|---|
| Körper | gerader, schlanker Zylinder aus hellem Holz, Ahorn- oder Bambuston, feine Maserung, matt | derselbe Zylinder aus rötlich-braunem Holz, Palisanderton, sichtbare Maserung, seidenmatt |
| Mundstück | Metall, **glänzend silbern**, rund ein Drittel der Gesamtlänge | dieselbe Form, **mattschwarz** |
| Form des Mundstücks | vom Holz aus: schmaler Ring, dann **zwei Spulen hintereinander** (je eine eingezogene Taille zwischen zwei Wülsten), getrennt durch einen dünnen Ring, oben ein flacher runder Abschluss | gleich |
| Länge | `[OFFEN: Maße vom Lieferanten]`, wirkt wie ein kurzer Stift | gleich |

**Prompt-Baustein, englisch:**
> a slim straight cylindrical aroma stick, pen-sized, body made of light natural maple wood with
> fine grain, matte finish; metal mouthpiece in polished silver, about one third of the total
> length, shaped like two stacked spools with concave waists separated by a thin ring, flat
> round tip; no smoke, no vapor, no text, no logo

Für Dunkel: „rosewood with visible reddish-brown grain" und „matte black metal mouthpiece".

⛔ Modell immer `nano_banana_pro` schreiben und die Antwort gegenlesen. `nano_banana_2` fällt bei
1024 px still auf eine schwächere Stufe zurück.

## Regeln gegen den KI-Look

1. **Form prüfen, bevor irgendetwas anderes geprüft wird.** Zwei Spulen, nicht drei. Silber bei
   Hell, Schwarz bei Dunkel. Gerader Holzkörper, keine Verjüngung, keine Kerben. Abweichung heißt
   verwerfen, nicht retuschieren.
2. **Hände:** fünf Finger, natürliche Nägel, sichtbare Hautstruktur, keine wachsartige Haut.
3. **Realismus kommt aus der Fotografie, nicht aus Unordnung:** ein Hauptlicht mit
   nachvollziehbarem Schatten, geringe Schärfentiefe, 50 oder 85 mm, leichtes Filmkorn.
   Schön bleibt Pflicht.
4. **Kein Text im Bild.** Beschriftungen setzt Benjamin selbst. Keine Fantasie-Etiketten.
5. **Kein Rauch, kein Dampf, keine Zigarette, kein Feuerzeug.** Auch nicht als Andeutung.
6. **Farbwelt:** Sand, Creme, Walnuss, Espresso, ein Akzent Bronze. Warm, leicht entsättigt.
7. **Menschen:** nicht makellos. Echte Haut, leichte Falten, normale Kleidung. Keine
   Modelposen.
8. **Beutel nur mit eigener Verpackung.** Solange die Beutel „BREATHING&HABIT" tragen, kommen sie
   nicht auf neue Bilder. `[USER: eigene Verpackung]`
9. **Text gegen Bild prüfen:** Jeder Alt-Text beschreibt, was wirklich zu sehen ist.

## 30 Produktbilder

| # | Motiv | Hintergrund, Licht | Format | Einsatz | Vorrang |
|---|---|---|---|---|---|
| P1 | Hell, freigestellt, 30° schräg liegend | Sand #EBDFCC, weiches Fensterlicht von links | 4:5 | Galerie 1 Hell, Karte | 🔴 |
| P2 | Dunkel, freigestellt, gleiche Lage | Sand, gleiches Licht | 4:5 | Galerie 1 Dunkel | 🔴 |
| P3 | beide gekreuzt | Sand | 4:5 | Karte 2er-Set | 🔴 |
| P4 | Hell auf Leinen, Draufsicht | Leinen natur, diffus | 1:1 | Galerie | 🟡 |
| P5 | Dunkel auf Walnussbrett | Brett, Streiflicht | 1:1 | Galerie | 🟡 |
| P6 | Makro Mundstück silbern, Spulen im Streiflicht | dunkler Grund | 4:5 | Detail, Bild und Text | 🟡 |
| P7 | Makro Mundstück schwarz | Sand | 4:5 | Detail | 🟡 |
| P8 | Makro Maserung hell | Holz füllt das Bild | 16:10 | Material | ⚪ |
| P9 | Makro Maserung dunkel | Holz füllt das Bild | 16:10 | Material | ⚪ |
| P10 | zerlegt: Mundstück, Kern, Körper nebeneinander | Creme | 16:10 | So funktioniert's | 🔴 |
| P11 | Schritt 1: Kern zwischen zwei Fingern über dem offenen Körper | Creme | 1:1 | Schritte | 🔴 |
| P12 | Schritt 2: Mundstück wird aufgesetzt | Creme | 1:1 | Schritte | 🔴 |
| P13 | Schritt 3: zusammengesetzt in der offenen Hand | Creme | 1:1 | Schritte | 🔴 |
| P14 | Beutel Minze, eigene Verpackung, mit Minzblatt | Sand | 1:1 | Variante Minze | 🔴 |
| P15 | Beutel Kaffee, mit Bohnen | Sand | 1:1 | Variante Kaffee | 🔴 |
| P16 | Beutel Zitrone, mit Zitronenschale | Sand | 1:1 | Variante Zitrone | 🔴 |
| P17 | Beutel Pfirsich, halbierter Pfirsich | Sand | 1:1 | Variante Pfirsich | 🔴 |
| P18 | Beutel Blaubeere, ein paar Beeren | Sand | 1:1 | Variante Blaubeere | 🔴 |
| P19 | Beutel Zimt, Zimtstangen | Sand | 1:1 | Herbstgeschenk, Warenkorb | 🔴 |
| P20 | drei Beutel gestaffelt | Sand | 4:5 | Karte 3er-Set | 🔴 |
| P21 | fünf Beutel im Fächer | Sand | 4:5 | Karte 5er-Set | 🔴 |
| P22 | Lieferumfang flach gelegt: Stick, Beutel, Tuch, Box | Creme, Draufsicht | 4:5 | Galerie „Im Karton" | 🔴 `[OFFEN: echten Inhalt prüfen]` |
| P23 | Geschenkbox geschlossen | Sand | 1:1 | Galerie, Geschenk-Winkel | 🟡 |
| P24 | Geschenkbox offen, Stick in der Einlage | Sand | 1:1 | Galerie | 🟡 |
| P25 | Stick neben Kaffeetasse, Draufsicht | Holztisch | 1:1 | Karte, Anzeige | 🟡 |
| P26 | Größenvergleich: Stick neben Kugelschreiber und Schlüssel | Creme | 16:10 | Fragen, Galerie | 🟡 |
| P27 | Stick in der offenen Hand, nur Hand | Sand | 4:5 | Maßstab | 🟡 |
| P28 | Kern im Gegenlicht, Faserstruktur | dunkel | 1:1 | Was ist ein Aromakern | ⚪ |
| P29 | Hell mit Minzblättern | Sand | 4:5 | Geschmäcker-Sektion | ⚪ |
| P30 | Dunkel mit Kaffeebohnen | Espresso-Grund | 4:5 | Geschmäcker-Sektion | ⚪ |

## Lifestyle: fünf Konzepte mit Mann

| | Szene | Person | Licht, Kamera | Stick | Gefühl |
|---|---|---|---|---|---|
| M1 **Der erste Kaffee** | Balkon eines Berliner Altbaus, Geländer, Tasse | Mann Mitte 30, T-Shirt, ungekämmt | Morgenlicht von der Seite, 50 mm, f/2 | Hell, locker zwischen den Fingern, Hand auf dem Geländer | Ruhe vor dem Tag |
| M2 **Werkstatt** | Tischlerei, Späne, Hobelbank | Mann Mitte 40, Arbeitsschürze | Oberlicht, Staub im Licht, 35 mm | Dunkel liegt auf der Hobelbank neben dem Bleistift | Hände, die arbeiten |
| M3 **Die Pause draußen** | vor einem Bürogebäude, Kaffeebecher | Mann 30, Hemd, zwei Kollegen unscharf im Hintergrund | Mittagslicht bedeckt, 85 mm | Hell in der Hand, er lacht über etwas | dabei sein |
| M4 **Unterwegs im Auto** | Fahrerseite, Hände am Lenkrad | Mann 40, Uhr am Handgelenk | Abendsonne durch die Frontscheibe, 35 mm | Dunkel liegt in der Mittelkonsole, **wird nicht benutzt** | Freiheit, Weg |
| M5 **Abends lesen** | Sessel, Leselampe, Buch | Mann Mitte 50, Lesebrille auf der Stirn | warmes Lampenlicht, 50 mm | Dunkel zwischen den Fingern der Hand, die das Buch hält | Ankommen |

## Lifestyle: fünf Konzepte mit Frau

| | Szene | Person | Licht, Kamera | Stick | Gefühl |
|---|---|---|---|---|---|
| F1 **Fensterplatz** | Fensterbank, Regen draußen, Teetasse | Frau Anfang 30, Strickpullover | Regenlicht, weich, 85 mm | Hell in der Hand auf dem Knie | Zeit für sich |
| F2 **Nach dem Essen** | Küchentisch nach einem Abend mit Freunden, Kerzen, Gläser | Frau 40, Leinenbluse | Kerzenlicht plus Pendelleuchte, 35 mm | Hell liegt auf der Serviette neben ihrer Hand | der Moment danach |
| F3 **Bahnsteig** | Fernbahnhof, Mantel, Rucksack | Frau Ende 20 | kühles Tageslicht, 50 mm | Dunkel kommt aus der Manteltasche | unterwegs, unabhängig |
| F4 **Homeoffice, Telefonat** | Schreibtisch, Laptop, Pflanze | Frau Mitte 30, Kopfhörer | Fensterlicht, 35 mm | Hell in der freien Hand | Hände beschäftigt |
| F5 **Herbstspaziergang** | Park, Laub, Schal | Frau Mitte 40, Hund an der Leine | tiefe Herbstsonne, 85 mm | Dunkel in der behandschuhten Hand | draußen, frei |

⚠️ Keine dieser Szenen zeigt den Stick am Mund. Für Anzeigen ist das Pflicht (siehe
`01_CREATIVE-STRATEGIE.md`). Für die Seite gibt es eigene Nutzungsbilder in der Liste unten.

## 30 Lifestyle-Bilder

M1 bis M5 und F1 bis F5 oben, dazu:

| # | Motiv | Person | Einsatz |
|---|---|---|---|
| L11 | Stick am Mund, seitlich, ruhiger Blick, **nur für die Seite** | Mann 35 | Galerie 2 |
| L12 | dasselbe mit Frau, **nur für die Seite** | Frau 30 | Galerie 3 |
| L13 | Paar auf einem Sofa, beide mit Stick, hell und dunkel | Paar 40 | 2er-Set |
| L14 | Hände übergeben einen Stick | zwei Hände | Geschenk |
| L15 | Geschenk unter dem Tannenbaum `[für Winter]` | | Saison |
| L16 | Stick auf dem Nachttisch neben Brille | | Alltag |
| L17 | Stick in der Hemdtasche | Mann | Unterwegs |
| L18 | Stick in der Handtasche zwischen Schlüssel und Kopfhörern | Frau | Unterwegs |
| L19 | Grillabend, Stick liegt auf dem Tisch | Gruppe unscharf | Sommer |
| L20 | Konzertpause vor der Tür, Abendlicht | Frau 30 | Anlass |
| L21 | Fahrradpause am Kanal | Mann 30 | draußen |
| L22 | Morgenroutine: Kaffeemaschine, Stick auf der Arbeitsplatte | | Alltag |
| L23 | Schreibtisch von oben: Notizbuch, Stift, Stick | | Büro |
| L24 | Wandern, Stick in der Jackentasche | Frau 40 | draußen |
| L25 | Stick in der Hand beim Warten auf die Bahn | Mann 50 | Alltag |
| L26 | Balkon am Abend, Lichterkette | Paar | Abend |
| L27 | Stick neben einem Schachbrett | Mann 60 | Ruhe |
| L28 | Handwerkerin in der Werkstatt | Frau 35 | Hände |
| L29 | Kaffeetisch mit Kuchen, Sonntag | Frau 55 | Genuss |
| L30 | Hand dreht den Stick zwischen den Fingern, Bewegungsunschärfe | Hand | Video-Standbild |

## 30 Bildanzeigen

A1 bis A20 stehen mit Text in `01_CREATIVE-STRATEGIE.md`. Dazu zehn weitere:

| # | Winkel | Bild | Text auf dem Bild |
|---|---|---|---|
| A21 | Fünf Geschmäcker | fünf Zutaten in einer Reihe: Minze, Bohne, Zitrone, Pfirsich, Beere | Welcher ist deiner? |
| A22 | Holz statt Plastik | Stick neben einem Kunststoffgegenstand, unscharf | Holz fühlt sich anders an. |
| A23 | Die Pause bleibt | Uhr auf 10:15, Kaffeebecher, Stick | Die Pause gehört dir. |
| A24 | Kein Akku | Stick auf einem Stapel Ladekabel, die er nicht braucht | Nichts laden. |
| A25 | Zu zweit | zwei Kaffeetassen, zwei Sticks | Zu zweit ist leichter. |
| A26 | Geschenk | Box mit Schleife, Herbstlaub | Ein Geschenk ohne Predigt. |
| A27 | Erst testen | Hand hält Stick, Kalender unscharf | 30 Tage. Dann entscheidest du. |
| A28 | Kaffee | Bohnen fallen auf den Beutel, Makro | Kaffee. Röstig und kräftig. |
| A29 | Ehrlich | Preisschild 8,90 € am Beutel | Ein Beutel. Drei Kerne. 8,90 €. |
| A30 | Nach dem Essen | Teller, Besteck gekreuzt, Stick | Und jetzt? |

## Reihenfolge der Produktion

1. **P1, P2, P3, P10 bis P13, P20, P21:** ersetzen die Platzhalter im Shop.
2. **P14 bis P19:** erst, wenn die eigene Verpackung da ist. Bis dahin bleiben die Kerne ohne neue
   Bilder.
3. **M1, F1, L11, L12:** Galerie und Startseite.
4. **Anzeigen A1 bis A10:** Start der Werbung.
