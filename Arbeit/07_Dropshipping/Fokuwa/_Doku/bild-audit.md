# Bild-Audit Fokuwa — Stand 19.07.2026

Alle 24 Lieferantenbilder der vier Produkte einzeln gesichtet (ein Prüfagent je Bild, plus eigene Kontrolle).
Rohbilder liegen in `produktbilder/roh/<SKU>/`, aufbereitete in `web/img/`.

## Das Ergebnis in einem Satz

**20 von 24 Bildern tragen Text**, 14 sind unbrauchbar. Das ist deutlich schlechter als bei Ordvik — dort waren zwei von vier Produkten direkt verwendbar. Fokuwas Produkte sind Elektronik aus dem chinesischen Selbstdisziplin-Markt, und die Listings sind entsprechend mit Werbegrafik überladen.

## Ergebnis pro Produkt

| Produkt | Brauchbar? | Befund |
|---|---|---|
| **FW-LB01 Timer-Box groß** | ✅ **ja, nach Zuschnitt** | Bild 1 hat „Electronic Lockable Container" oben eingebrannt — der Text sitzt im oberen Drittel, das Produkt darunter. **Zuschnitt `-crop 800x560+0+240` entfernt ihn restlos**, das Produkt bleibt unberührt. Danach freigestellt auf Creme: sehr gutes Ergebnis. → `web/img/timer-box-gross.jpg` |
| **FW-PT01 Fokus-Würfel** | ✅ **ja** | Hero ist **Bild 6**, eng auf den weißen Würfel beschnitten (entfernt Laptop und zweite Farbvariante). Bild 3 (USB-C-Detail) trägt nur produkteigene Beschriftung. → `web/img/fokus-wuerfel.jpg`, `fokus-wuerfel-laden.jpg` |
| **FW-EP01 Ohrstöpsel** | ❌ **nein** — und ein Sachproblem, siehe unten | Kein Bild ohne Störung. Bild 3 trägt „Noise reduction to 30 dB" mitten im Bild — ein **dB-Wert, den wir nach PSA-Verordnung gar nicht angeben dürfen**. Bild 6 zeigt „NEW UPGRADE SLEEP EARPLUGS" auf der Verpackung. Bild 2 wäre sauber, ist aber ein blaustichiger Render ohne Etui. |
| **FW-LB02 Timer-Box klein** | ✅ **ja, als Detailaufnahme** | Alle sechs Bilder haben chinesischen Text — der Killer ist das **Smartphone in der Box mit chinesischem Anrufbildschirm** („来电显示", „自律是最好的天赋") mittig im Bild. **Lösung: Zuschnitt auf das obere Drittel** (`-crop 400x265+305+108`), der endet oberhalb des Texts und zeigt Deckel, LED-Display, Schloss-Symbol und Akkuanzeige — die kennzeichnenden Merkmale des Produkts. Danach freigestellt auf Creme mit **Toleranz 2** (cremefarbenes Produkt auf Weiß! Bei 4 fraß die Füllung schon die Deckelkante). Kein volles Produktbild, aber ehrlich und sauber. → `web/img/timer-box-klein.jpg` |

## 🔴 Sachproblem bei den Ohrstöpseln — vor jeder Bildverwendung klären

Auf drei Bildern (1, 2, 5) sieht der Artikel nach **In-Ear-Kopfhörern** aus: Lochgitter, Metallkappen, Ladecase-Optik. Passive Silikon-Ohrstöpsel haben so etwas nicht.

Falls es Elektronik ist, hat das zwei Folgen: Unsere Produktseite („Elektronik: keine — kein Akku, keine Batterien") wäre **falsch**, und das Produkt wäre **WEEE-pflichtig** — ausgerechnet der Punkt, an dem der ganze Fokuwa-Launch hängt.
➡️ Am Musterartikel prüfen, bevor ein Bild eingesetzt wird.

## Zwei verworfene Bilder mit rechtlichem Risiko
- **FW-LB01-3** zeigt fremde Marken: iOS-Homescreen, Nintendo-Switch-Joy-Cons, MacBook/iPad.
- **FW-LB01-5** zeigt eine Zigarre und eine asiatisch beschriftete Tablettenflasche. Sucht- und Medikamentenmotive passen nicht zu Fokuwa — und widersprechen unserem eigenen GPSR-Warnhinweis, nichts einzuschließen, was im Notfall gebraucht wird.
- **FW-PT01-4** trägt das Verkäufer-Wasserzeichen „YIYUEQIANLI".

## Eine Fehleinschätzung meinerseits, dokumentiert
Ich hatte zunächst **FW-PT01-1** (Hand kippt den Würfel) als Hero gewählt, weil es die Marken-Geste zeigt. Der Prüfagent verwarf es wegen lesbarem englischem Arbeitsblatt im Hintergrund. Beim Nachsehen hielt ich das Bild zusätzlich für gespiegelt — ein **Gegentest mit `-flop` widerlegte das**: erst die geflopte Fassung war spiegelverkehrt. Lehre: bei Spiegelverdacht immer den Flop-Gegentest machen, statt nach Gefühl zu urteilen.

## ⚠️ Zwei Sachfunde aus den Bildern (wichtiger als die Bilder selbst)

### 1. ✅ Der Würfel lädt über USB-C — kein Batteriefach (bestätigt)
Bild `FW-PT01-3` zeigt die Unterseite: **USB-C-Buchse mit Ladegrafik**, dazu die Tasten S, M, ST/SP und ein OFF/1/2-Schalter. **User-Bestätigung 19.07.: „der ist mit USB-C".**

Eingetragen in Datenblatt, GPSR-Block, Meta-Beschreibung und JSON-LD. Der GPSR-Block sagt jetzt, dass das Gerät wegen des nicht wechselbaren Akkus **komplett** in die Elektro-Altgeräte-Sammlung gehört, nicht in die Batterietonne.
➡️ **Deutsche Recycling nachmelden** — die laufende Anfrage ging von Wechselbatterien aus, nicht von einem verbauten Akku.

### 2. 🔴 Das Würfel-Listing führt VIER verschiedene Modelle
Bild `FW-PT01-2` ist eine Vergleichsgrafik des Verkäufers:

| Variante | Maße | Voreingestellte Zeiten |
|---|---|---|
| **F4 TIMER (A)** | 44 × 44 × 64 mm | **5 – 10 – 30 – 60 min** |
| **CT01 TIMER (B)** | 6,5 cm Würfel | 15 – 20 – 30 – 60 min |
| **CT02 TIMER (C)** | 6 cm Würfel | 5 – 15 – 25 – 45 min |
| **F6 TIMER (D)** | 53 × 53 × 48 mm | 1 – 5 – 10 – 30 – 60 min (fünf!) |

✅ **Entschieden (User, 19.07.): Es wird nur „A-White" angeboten, also F4 TIMER.** Maße 44 × 44 × 64 mm, Farbe Weiß, Ladung über USB-C.

**Bei den Zeiten stehen zwei Quellen nebeneinander:** Der Hersteller gibt für F4 „5-10-30-60min" an. Der User hat **5, 30 und 60 bestätigt**, die vierte Seite aber nicht („ka ob der noch eine zeit hat"). Auf der Seite stehen deshalb **nur 5 · 30 · 60** als Zusage; die zehn Minuten sind als Herstellerangabe gekennzeichnet und ausdrücklich nicht versprochen. Sobald das Muster da ist, wird daraus entweder eine vierte Zeit oder ein Korrekturhinweis.

**Gegenprobe, dass das Hero-Foto diese Variante zeigt:** F4 hat ein **großes schwarzes Displayfeld** über die ganze Vorderseite und Ziffern auf den übrigen Flächen. CT01 und CT02 haben stattdessen ein **kleines LCD** in einer Ecke, F6 ein **rundes** Display. Das Hero-Bild zeigt ein großes, quadratisch gerundetes Displayfeld auf weißem Korpus mit „60" auf der Oberseite — das ist F4.

⚠️ **Beim Bestellen und im DSers-Mapping zwingend „A-White" wählen.** Eine andere Variante hätte andere Zeiten als die, die auf der Seite stehen.

## ⚠️ Rechtliche Leitplanken (gelten dauerhaft)
- **KI-Bearbeitung heilt das Urheberrecht NICHT.** Ein überarbeitetes Lieferantenfoto bleibt eine Bearbeitung nach § 23 UrhG und wird nicht „unseres". Lieferantenbilder sind eine Zwischenlösung bis zu eigenen Fotos, kein Dauerzustand.
- **Das Produkt selbst wird nicht verändert.** Farben aufhübschen, Kanten glätten, Proportionen ändern = irreführende Werbung (UWG) und höhere Retourenquote.
- **Erlaubt:** freistellen, Hintergrund tauschen, zuschneiden, Markenrahmen. Das verändert die Umgebung, nicht das Produkt.

## Die Aufbereitung
`assets/bildbearbeitung/freistellen.sh` (von Ordvik übernommen, Creme auf Fokuwas `#F3F1EB` geändert).

```
bash assets/bildbearbeitung/freistellen.sh <ein> <aus> 1200 <toleranz>
```

**Toleranz ist der entscheidende Regler:** dunkles Produkt auf Weiß → 12. Helles oder cremefarbenes Produkt → 3 bis 5, sonst läuft die Füllung ins Produkt und frisst die Kanten weg. Die kleine Box ist cremeweiß — dort wäre 12 fatal.

Bei Bildern mit Text zuerst zuschneiden, dann freistellen:
```
magick roh.jpg -crop 800x560+0+240 +repage zwischen.jpg
```

## Stand nach der Einbindung (19.07.)

| Seite | Hero | Kippung | og:image | JSON-LD `image` |
|---|---|---|---|---|
| fokus-wuerfel | Foto | ✓ verschoben | ✓ | ✓ |
| timer-box-gross | Foto | ✓ verschoben | ✓ | ✓ |
| timer-box-klein | Foto (Detail) | ✓ verschoben | ✓ | ✓ |
| ohrstoepsel | **Zeichnung** | ✓ am Hero | — | — |

**Wichtig zur Kippung:** Die eine Bewegung der Domain (`class="kippt" id="wuerfel"`) saß bisher an der Hero-Zeichnung. Da der Hero jetzt ein Foto ist, wurde sie auf die **zweite Zeichnung im grünen Band** übertragen. Jede Seite hat weiterhin genau eine Bewegung — das Leitmotiv aus `plan/website-umbau.md` bleibt intakt. Wer den Hero künftig anfasst, muss das mitprüfen.

## Warum die Ohrstöpsel keine Fotos bekommen haben

Bewusste Entscheidung, nicht Faulheit. Das einzige textfreie Bild (`FW-EP01-1`) zeigt bei voller Größe ein **feines Lochgitter und eine glänzende Ovalplatte** — dazu Wassertropfen. Das ist ein CGI-Render und sieht aus wie ein In-Ear-Kopfhörer. Ein Bild, das dem Kunden Elektronik zeigt, während das Datenblatt „Elektronik: keine" sagt, wäre schlechter als gar kein Bild. Bis das am Muster geklärt ist, bleibt die Zeichnung.

## Was noch offen ist
- **Ohrstöpsel:** Produktidentität am Muster klären (siehe oben), dann Bild UND Datenblatt gemeinsam korrigieren.
- ~~Würfel-Variante festlegen~~ ✅ **A-White (F4 TIMER)**, Zeiten 5-10-30-60 min, 44 × 44 × 64 mm. Hero-Foto zeigt diese Variante. ⚠️ `web/img/fokus-wuerfel-laden.jpg` (USB-C-Detail) zeigt die **schwarze** Ausführung — nicht einbinden, solange nur Weiß verkauft wird.
- **USB-C-Ladung** beim Verkäufer bestätigen lassen, dann Datenblatt + GPSR nachziehen.
- Eigene Fotos bleiben der Plan. Diese Bilder sind die Überbrückung bis zur ersten Charge — der Nutzer bestellt Muster nach den ersten Verkäufen (Budget).

---

## Nachtrag 20.07.2026 — Vorschaubilder (og:image)

**Ausgangslage:** Nur 4 der 12 Seiten hatten ein `og:image`. Geteilte Links — WhatsApp,
Facebook, Signal — zeigten sonst eine leere graue Kachel. Für die Ohrstöpsel-Seite gab es
kein verwendbares Foto, und daran ändert sich vorerst nichts (siehe oben).

**Lösung: gezeichnete statt fotografierte Vorschaubilder.** Eine Zeichnung behauptet nichts
über das Innenleben des Produkts und kann deshalb auch nicht falsch sein.

| Datei | Für | Inhalt |
|---|---|---|
| `web/img/ohrstoepsel-og.jpg` | Ohrstöpsel-Seite | die **Zeichnung von der Produktseite selbst**, unverändert übernommen, auf Tannengrün |
| `web/img/challenge-og.jpg` | 7-Tage-Challenge | Titel plus „Sieben Tage, ohne dass du etwas kaufst." |
| `web/img/fokuwa-og.jpg` | Impressum, AGB, Widerruf, Versand, Datenschutz, Kontakt | Wortmarke plus Claim |

**Technik:** mit ImageMagick gesetzt, Schrift über die echte `Manrope.ttf` (`-font`), nicht
über SVG-Text — die SVG-Variante fiel auf eine Systemschrift zurück und zerlegte die Umlaute.
SemiBold wird wie gehabt über `-stroke <gleiche Farbe> -strokewidth` angenähert, weil sich
die Achse einer variablen Schrift in ImageMagick nicht setzen lässt.

**Markenregel eingehalten:** Gold erscheint auf jedem Bild genau zweimal — Markenpunkt und
ein zweites Element (Trennstrich oder Preiszeile). Keine Schatten, keine Verläufe.

**Wird ersetzt**, sobald es eigene Fotos vom Muster gibt.
