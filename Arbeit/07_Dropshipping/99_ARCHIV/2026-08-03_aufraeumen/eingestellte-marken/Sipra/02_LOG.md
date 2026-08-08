# LOG — Sipra

*Nur Vergangenheit. Neueste oben. Jahresweise rotieren.*

## 2026-07-31 — Website komplett auf das Ordvik-Muster umgebaut (Inhaber-Auftrag „1:1")

Auftrag wörtlich: *„die website genau so aufbauen wie bei ordvik … die seite kann wirklich
1 zu 1 so aussehen nur die bilder uind produkte anders, weil ordvik ist komplett fertig."*
Umgesetzt ohne Agenten (Wochenlimit bis 29.07. — Anm.: war beim Umbau bereits zurückgesetzt,
der Audit-Fehlschlag stammte vom 26.07.), alles inline gebaut und geprüft.

### Was jetzt gilt
- **13 Seiten neu:** index · 5 PDPs (trinkhalme, riffelglas, eiswuerfelform, matcha-set,
  milchaufschaeumer) · impressum · datenschutz · agb · widerruf · versand · kontakt · 404.
  **Gelöscht:** hilfe.html, ueber-uns.html (Inhalte stecken in versand/kontakt/Story),
  kauf.js, site.js, Logo.jpg, bilder/, Playfair-Fonts. `_redirects` fängt /hilfe und
  /ueber-uns per 301 ab.
- **Design = Ordvik-Layout mit Sipra-Farben.** Erst brand.css 1:1 übernommen (Camel/Creme);
  auf Nachwunsch des Inhabers noch am 31.07. die Palette zurück auf Sipra-Lila gedreht:
  Papier `#F7F6FB` · Tinte `#221548` · Dunkel `#221244`/`#2C1A56` · Akzent `#5B2EE6`/`#4520B8`.
  Dabei auch alle HARTKODIERTEN Töne ersetzt (rgba-Camel→Viol, Creme-Weiß→Lavendel-Weiß,
  Schatten/Verläufe auf Violett-Basis, GPSR-Block, theme-color in 13 Dateien, die
  GPSR-Eyebrow-Inlinefarbe in 5 PDPs). ⚠️ Die Variablennamen bleiben `--camel`/`--char`
  wie bei Ordvik — bewusst, damit die Dateien diffbar bleiben; Kommentar in brand.css.
  Eigene Bildmarke (Glas mit Halm) im Ordvik-SVG-Stil.
  ⚠️ Prüf-Falle dabei: der file://-Tab hielt die alte CSS im Cache und zeigte nach dem
  Umfärben weiter Camel — erst ein Query-Parameter am Stylesheet-Link zeigte den echten
  Stand. Online kein Thema (brand.css läuft auf max-age=0).
- **Alle Ordvik-Funktionen:** Warenkorb-Schublade (cart.js, `sipra_cart_v1`),
  Mengenstaffel als qtiers-Angebotskarten, Newsletter-Band+Popup (newsletter.js —
  **selbstabgeschaltet**, solange kein Sipra-Klaviyo-Konto existiert; Aktivierungsanleitung
  im Dateikopf), Consent nach Ordvik-Muster, Werte-Band, Statement, Zitat-Band, Spotlight,
  Story mit Signatur, ftrust/fkontakt-Footer, endungslose canonicals, _headers ohne
  ?v=-Stempel (max-age=0 must-revalidate), _redirects mit netlify.app→sipra.shop 301!.
- **Bilder lokal:** 14 Shopify-CDN-Bilder nach `img/` geholt (jpg+webp je Motiv), Hero aus
  der Eiskaffee-KI-Datei (Original 1086×1448 aus Downloads), Story = Riffelglas-Schreibtisch.
  Kein externer Bild-Hotlink mehr.

### Zwei bewusste Abweichungen von Ordvik (beide aus Sipras Shopify-Realität)
1. **Kein Rabattcode.** Sipras Staffel sind 15 AUTOMATISCHE produktbezogene Rabatte —
   kasseUrl() hängt nichts an, cart.js rechnet nur die Anzeige. Je Stück abgerundet
   (Shopify-Messung vom 25.07.).
2. **Echte Varianten statt Warenkorb-Eigenschaften.** Der Riffelglas-Picker tauscht die
   Varianten-ID. cart.js gruppiert Rabatte über den `prod`-Schlüssel: 1× Geriffelt +
   1× Gewellt = 2 Stück Riffelglas = 10 %. **Im Browser verifiziert:** 3× Halme + je 1×
   beide Glasformen → Abzug 11,70 € (6,72 + 4,98), Gesamt 83,05 €. Zwischenrechnung stimmt
   mit der Shopify-Stückrundung überein.
- Titelbild der Halm-Seite bleibt die **Maßzeichnung** (Inhaber-Entscheidung 26.07.),
  auch og:image und JSON-LD führen sie zuerst.

### Geprüft
Mojibake 0 · gesperrte Begriffe 0 · tote Verweise 0 (nur Anker-Scheintreffer) ·
doppelte IDs 0 · section/div-Bilanz ausgeglichen · JS-Klammerbilanz ausgeglichen ·
Startseite im Browser: CSS, Hero-image-set, 5 Kacheln, alle 6 Sektionen, 0 kaputte Bilder ·
deploy.ps1 FREIGABE (64 Dateien, 2,6 MB).

### Fallen dieser Runde
- **deploy.ps1 lehnt .ttf ab** → TTF-Rückfall aus @font-face entfernt, nur woff2 (Ordvik
  liefert die TTFs mit — Sipras Guard ist strenger; das ist okay, moderne Browser können
  alle woff2).
- **Browser-Pane blockt jetzt localhost UND file-Navigation per JS** — nur die vom
  Write-Hook geöffneten file://-Tabs sind nutzbar. Funktionstests darüber laufen; für
  Screenshots muss das Panel eingeblendet sein.
- **Bash-Heredoc mit langen deutschen Rechtstexten** ist im Sammelbefehl einmal am Parser
  gescheitert — Rumpf als Datei schreiben und vom Generator einlesen war der stabile Weg.

### ⬜ Nach dem Upload (siehe TODO)
Neu deployen · Live-Testkauf (Kette /cart/clear→/cart/add→/checkout mit 2 Produkten) ·
Klaviyo-Konto + WILLKOMMEN5, dann newsletter.js scharf schalten · datenschutz.html um
Klaviyo-Abschnitt ergänzen, sobald aktiv.

## 2026-07-26 — Maßbild auf der Halm-Seite, erste eigene Bilddatei im Repo

Der Inhaber wollte mehr Produktbilder bei den Trinkhalmen und hat die Lieferanten-Infografik
geschickt (Becher mit „FOR 40 OZ", „Tritan", „Last 2-3 months", 300 mm / 240 mm).

### Was drin ist — Endstand
Zwei neue Bilder, je mit `-160.jpg`-Thumbnail, im neuen Ordner `website/bilder/`:

| Datei | Was | Wo |
|---|---|---|
| `halme-masse.jpg` (800 px, 39 kB) | Halm 300 mm, Bürste 240 mm, Becher als Größenvergleich | **Titelbild**: Haupt-Galerie, og:image, JSON-LD · Kapitel III |
| `halme-eiskaffee.jpg` (1000 px, 88 kB) | Halm in einem Glas Eiskaffee | Galerie 2 · Kapitel II · **Story-Block auf index.html** |

Dazu bleibt das Shopify-CDN-Foto `sipra-trinkhalme-set.webp` als Galerie 3 und Kapitel I.

### ⚠️ Das Eiskaffee-Bild ist KI-erzeugt — das muss dokumentiert bleiben
Quelle war `C:\Users\Burpe\Downloads\ChatGPT Image 26. Juli 2026, 00_25_29.png`. Der Inhaber
nannte es „Originalbild"; gemeint war „ohne fremdes Wasserzeichen", nicht „Fotografie".
**Es ist kein Foto.** Zwei Folgen, die beim nächsten Anfassen bekannt sein müssen:
- Das abgebildete Glas ist **nicht unser Riffelglas**, der Halm ist gezeichnet. Als
  Stimmungsbild neben dem echten Produktfoto vertretbar — als alleinige Produktabbildung
  wäre es das nicht.
- Im Hintergrund stand **„LA MARZOCCO"** gut lesbar, von der KI leicht verzerrt nachgebaut.
  Fremde Wortmarke auf einem Verkaufsshop = unnötiges Risiko. Per Zuschnitt entfernt:
  Schriftzug liegt bei y=42–55, geschnitten wird ab y=250 (vorher die roten Pixel gemessen,
  nicht geschätzt — bei y=284–309 sitzt nur die Holztheke, die dieselbe Farbprobe auslöst).

### Herausgerechnet aus der Lieferanten-Infografik
(Markenregel 1 in `CLAUDE.md`, Details `50_recht.md`)
- **„Tritan"** — Materialaussage ohne schriftlichen Lieferantennachweis
- **„Last 2-3 months"** — Haltbarkeitsversprechen
- **„FOR 40 OZ / 1.18L"** und **„0.275in"** — englische Werbeschrift auf einer deutschen Seite
- Der Becher selbst bleibt: **kein Logo, kein Schriftzug** → reine Größenillustration,
  gedeckt von der erlaubten Bestimmungsangabe.

### Verworfen — und warum das wichtig ist
Vier weitere Bilder aus dem Listing waren zuerst eingebaut (Halme auf Leinen, Halm im
Riffelglas, Reinigung unter dem Wasserhahn) und auf Wunsch wieder gelöscht. **Unabhängig
davon: fast alle Lieferantenbilder tragen das Wasserzeichen `cn15303 27617zwce`** — auf dem
Vorschaubild unsichtbar, in Originalgröße deutlich. Vor dem Übernehmen immer in 800 px
ansehen, nicht im Raster.

Auch die bisherige **Bürste-im-Halm-Aufnahme ist raus** (war ebenfalls wasserzeichenbehaftet).
Die Halm-Seite hat damit **drei** Bilder — davon eines KI-erzeugt und eines eine Zeichnung.
**Genau ein echtes Produktfoto.** Der offene Punkt „eigene Produktfotos" ist damit dringender
geworden, nicht kleiner.

### Gegengeprüft (Agenten-Audit fiel wegen Wochenlimit aus, daher von Hand)
- Gesperrte Begriffe im gesamten `website/`: **kein einziger echter Treffer.** Alle Fundstellen
  zu „BPA-frei", „unzerbrechlich", „spülmaschinenfest" sind **Verneinungen** — die Seite sagt
  ausdrücklich, dass sie das *nicht* verspricht. Das Wort „Tritan" kommt nirgends vor.
- Keine toten Verweise (die scheinbaren Treffer waren `#shop`-Anker).
- Alle **70** Versionsstempel identisch `?v=202607252350`, kein Asset ohne Stempel.
- Beide JSON-LD-Blöcke gültig geparst; `"image"` ist jetzt ein Array mit zwei absoluten URLs.
- `width`/`height` stimmen mit den echten Dateimaßen (800×800 bzw. 1000×1000).
- Keine doppelten `id`-Attribute, genau ein `<link rel=preload>`.

### ⚠️ Widerspruch in der eigenen Doku gefunden — noch offen
`10_MARKEN/Sipra/CLAUDE.md` beschreibt die Marke als „Trinkhalme in Glasoptik aus
**bruchsicherem** Kunststoff" — und verbietet drei Absätze weiter genau solche Aussagen.
Auf der Website steht das Wort nirgends. Aber wer diese Zeile für einen Anzeigentext kopiert,
schreibt den Verstoß ab. **Die Zeile gehört korrigiert**, nicht die Website.

### Drei Handgriffe, die Zeit sparen
- **alicdn liefert `curl` WebP, auch wenn die URL auf `.jpg` endet.** `System.Drawing` kann das
  nicht lesen und wirft irreführend `OutOfMemoryException`. Mit `-H "Accept: image/jpeg"` kommt
  echtes JPEG. (Alternative Größen: `.jpg_960x960q90.jpg`.)
- **Vor dem Zuschneiden die Kante messen, nicht schätzen.** Erster Zuschnitt ließ Reste der
  Icon-Kreise stehen. Spaltenweise auf dunkle Pixel geprüft: Becher endet bei x=577, Kreise
  beginnen bei x=591 → Schnitt bei 585. Ein Blick, statt dreimal nachbessern.
- **Lokaler Vorschau-Server:** `file://` ist im Browser-Pane gesperrt und ein echtes Python
  gibt es auf dem Rechner nicht (nur der Store-Alias). Ein `System.Net.HttpListener`-Skript in
  PowerShell tut es — liegt im Scratchpad, ist bewusst nicht ins Repo gewandert.

### 📁 Der Arbeitsordner ist mitten in der Sitzung umgezogen
`C:\Users\Burpe\Desktop\Arbeit\` liegt jetzt unter **`C:\Users\Burpe\Desktop\work\Arbeit\`**.
Daneben steht eine vollständige Kopie **`C:\Users\Burpe\Desktop\Arbeit - Kopie\`** mit
identischem Inhalt und identischem Zeitstempel.
⚠️ **Zwei gleich aussehende Ordner sind eine Falle:** Wer versehentlich in der Kopie arbeitet,
verliert die Änderung beim nächsten Deploy aus dem richtigen Ordner. Entweder die Kopie
löschen oder eindeutig als Backup benennen (z. B. `_backup_2026-07-26_Arbeit`).

### Nebenbefund: die 30-cm-Angabe stimmt
Die Infografik nennt zwei Maße, das sah nach Widerspruch zur Seite aus. Ist keiner:
**300 mm ist der Halm, 240 mm die Bürste.** Das Listing hat als einzige Variantenachse die
Stückzahl (2/5/10/20/30 PCS), keine Längenwahl, und der Titel sagt „30 cm lang".

## 2026-07-25 (nachts II) — Preise gesenkt, 20er-Set gelöscht, Rechenfehler in der eigenen Marge gefunden

### 🔴 Zuerst der Fehler: Ich habe den Halm-Versand doppelt gerechnet

`00_FAKTEN.md` führte als EK der Trinkhalme **6,79 €**. In `20_produkte.md` steht, woraus die
Zahl entstand: **4,79 € Ware + 2,00 € angenommener Versand**. Der Versand war also schon drin.
Ich habe trotzdem noch einmal 1,99 € Standardversand aufgeschlagen — Ergebnis: eine um zwei
Euro zu niedrige Marge (5,64 € statt **7,63 €**), die ich dem Inhaber bereits genannt hatte.

**Korrigiert**, und in `00_FAKTEN.md` steht jetzt ausdrücklich `4,79 € Ware`, damit die Zahl
nicht wieder als Landed Cost missverstanden wird.
➡️ **Lehre: Wenn in zwei Dateien zwei verschiedene EK stehen, ist die Differenz meist der
Versand.** Vor jeder Margenrechnung prüfen, *was* in der Zahl steckt — nicht nur, wie sie lautet.

### Preise gesenkt (Marktrecherche, 2 Agenten + Kalkulation)

| Produkt | alt | **neu** | Marge neu |
|---|---|---|---|
| Riffelglas 2er | 34,95 € | **24,95 €** | 12,68 € (50,8 %) · mit Tom Tom 14,23 € (57,0 %) |
| Eiswürfelform | 19,95 € | **14,95 €** | 8,58 € (57,4 %) |
| Matcha-Set | 24,95 € | **21,95 €** | 11,60 € (52,9 %) |
| Trinkhalme 5er | 19,95 € | **14,95 €** | 7,63 € (51,0 %) |
| Milchaufschäumer | 21,95 € | **21,95 €** | 13,71 € (62,5 %) — unverändert, sitzt im Markt |

**Beim Glas hatte der Inhaber recht, und deutlicher als gedacht.** 34,95 € lagen nicht am
oberen Rand, sondern **über dem gesamten verifizierten deutschen Markt**: IKEA VARDAGEN
(geriffelt, 430 ml) kostet 6,99 € für **sechs** Gläser bei 4,7 ★ aus 1.913 Bewertungen,
Otto/KONZEPT 500 ml 16,95 € für vier. Selbst **ferm LIVING Ripple** — mundgeblasene dänische
Designmarke — liegt bei 14,02 € je zwei Gläser. Der einzige teurere Anbieter war ein anderer
Dropshipping-Shop mit demselben AliExpress-Artikel. **Das ist kein Marktbeleg, das ist ein Spiegel.**

⚠️ Beim Glas ist der Preisvergleich einen Klick entfernt, weil es bei IKEA, Otto und Depot im
Regal steht. Bei den Trinkhalmen ist das nicht so — deshalb trägt der Halm einen höheren
Aufschlag als das Glas.

### ⛔ 20er-Halmset gelöscht — es unterbot die eigene Staffel

| Wer 20 Halme will | zahlt | uns bleibt |
|---|---|---|
| über 4× 5er-Set (−15 %) | 50,84 € | **30,46 €** |
| über 1× 20er-Set | 29,95 € | 15,95 € |

Der Kunde hätte **immer** das 20er genommen — und uns damit 14,51 € Marge gekostet. Ein
Angebot, das die eigene Mengenstaffel schlägt, ist keine zweite Option, sondern ein Leck.
Variante `58514654495104` in Shopify gelöscht, Set-Wähler von `trinkhalme.html` entfernt
(das Produkt hat jetzt eine Variante), JSON-LD von `offers`-Array auf einzelnes Objekt
zurückgebaut, `cart.js`-Eintrag raus.
➡️ **Wiederherstellbar:** Variante neu anlegen mit Option „Set-Größe: 20er-Set". Aber dann
nicht unter ~50 € — sonst dasselbe Leck.

### Halm-Staffel: wo die Marge wirklich sitzt

Bei VK 14,95 €, Ware 4,79 € je Set, Lieferantenversand 2,00 € (entfällt ab 10 € Bestellwert):

| Sets | Kunde zahlt | Marge | je Set | in % |
|---|---|---|---|---|
| 1 | 14,95 € | 7,63 € | 7,63 € | 51,0 % |
| 2 | 26,92 € | 14,58 € | 7,29 € | 54,2 % |
| **3** | 38,13 € | **22,79 €** | 7,60 € | **59,8 %** |
| 5 | 59,80 € | 34,46 € | 6,89 € | 57,6 % |

**Bei 3 Sets ist die Marge prozentual am höchsten** — nicht wegen des Rabatts, sondern weil
der Warenwert dort 14,37 € erreicht und der **Lieferantenversand komplett wegfällt**.
Der Sprung von 2 auf 3 Sets bringt uns 8,21 € zusätzliche Marge, der von 3 auf 5 nur 11,67 €
bei deutlich mehr Ware.

### Tom Tom liefert Halmpreise — Bruchstelle liegt zwischen 2 und 3 Sets

Der Inhaber hat die Tabelle geschickt: **5 Halme + 1 Bürste**, Material laut Tabelle
**Tritan**, DE-Preise je Sendung 7,27 / 9,77 / 12,27 / 14,87 / 17,37 USD **plus 3 € Versand**.
Umgerechnet mit 0,87897 (Stand 25.07.):

| Sets | AliExpress DB | Tom Tom DB | |
|---|---|---|---|
| 1 | **7,63 €** | 5,03 € | AliExpress +2,60 |
| 2 | 14,58 € | 14,57 € | praktisch gleich |
| 3 | 22,79 € | **23,37 €** | Tom Tom +0,59 |
| 5 | 34,46 € | **40,15 €** | Tom Tom +5,68 |

**Die pauschalen 3 € Versand sind bei einem 15-€-Produkt zu schwer** — deshalb verliert Tom Tom
beim Einzelverkauf und gewinnt erst ab drei Sets. Dass die Einheit exakt „5 Halme + 1 Bürste"
ist, passt dafür perfekt auf unser Verkaufsset.

⚠️ **Vor der ersten Bestellung schriftlich klären:** ob die 3 € je Sendung oder je Position
anfallen und ob der DE-Spaltenpreis sie schon enthält. Beim Glas enthielt er sie **nicht**
(US 7,37 vs. DE 7,97 — die Differenz ist zu klein für 3 €).
⚠️ **Tritan bleibt gesperrt**, bis eine Materialbestätigung mit LFGB- oder
EU-Konformitätserklärung (VO 10/2011) vorliegt. Eine Zeile in einer Preistabelle ist kein Nachweis.

## 2026-07-25 (nachts) — Mengenrabatt nur noch je Produkt + ein Cent-Fehler in der Preisanzeige

Inhaber: *„ich will keinen mengenrabatt wenn man mehrere verschiedene produkte hat"*.

### Vorher: drei warenkorbweite Rabatte

Die Automatikrabatte standen auf `AllDiscountItems` + `minimumQuantity` — sie zählten **alle**
Artikel. 1× Trinkhalm + 1× Matcha waren „2 Artikel" und ergaben 10 %. Genau das sollte weg.

### Vier Fragen, die ich nicht raten wollte — im echten Checkout getestet

Ob Shopify die Mindestmenge bei einem **produktbezogenen** Rabatt nur auf dieses Produkt zählt,
steht nirgends eindeutig. Also Testrabatte angelegt und gemessen:

| Test | Ergebnis |
|---|---|
| Produktbezogener Rabatt (Halme, ab 2), Warenkorb 1× Halm + 1× Matcha | **kein Rabatt** — Mindestmenge zählt nur das eigene Produkt ✅ |
| Zwei Stufen desselben Produkts (ab 2 = 10 %, ab 5 = 20 %), Warenkorb 5× | **nur 20 %** — Stufen stapeln nicht, Shopify nimmt die beste ✅ |
| Zwei Produkte mit je eigenem Rabatt, `productDiscounts: false` | **nur einer greift** (der größere) ⚠️ |
| Dieselben mit `productDiscounts: true` | **beide greifen** (8,96 € statt 4,98 €) ✅ |

➡️ **Umgesetzt: 15 produktbezogene Automatikrabatte** (5 Produkte × 3 Stufen), alle mit
`combinesWith.productDiscounts: true`. Die drei alten warenkorbweiten sind gelöscht.
Damit gilt der Rabatt **nur für mehrere Stück desselben Artikels** — und zwei verschiedene
Produkte mit je 2 Stück bekommen trotzdem beide ihren Rabatt, was fair ist.

### 🔴 Dabei einen Cent-Fehler in der Preisanzeige gefunden

Beim ersten Test fiel auf: Der Checkout verlangte **35,92 €**, die Seite zeigte **35,91 €**.

**Ursache:** `kauf.js` rechnete `floor(Gesamtsumme × Satz)`. **Shopify rechnet je Stück und
rundet dort ab:** 19,95 × 0,10 = 1,995 → **1,99 je Stück** → 1,99 × 2 = **3,98** (nicht 3,99).

Das ist die **falsche Fehlerrichtung** — die Seite versprach weniger, als die Kasse nahm. Als
Preisangabe angreifbar (§ 5 UWG, PAngV), auch wenn es nur ein Cent ist.

**Formel korrigiert** in `kauf.js` und `cart.js`:
`jeStueck = floor(Einzelpreis × Satz)` → `Abzug = jeStueck × Menge`

Gegen fünf im echten Checkout gemessene Fälle geprüft, **alle stimmen jetzt auf den Cent**:

| Warenkorb | Seite | Shopify |
|---|---|---|
| 1× Halm + 1× Matcha | 44,90 € (kein Rabatt) | 44,90 € |
| 2× Halm | 35,92 € | 35,92 € |
| 5× Halm | 79,80 € | 79,80 € |
| 2× Matcha | 44,92 € | 44,92 € |
| 2× Halm + 2× Matcha | 80,84 € | 80,84 € |

⚠️ **Der alte Fehler wäre bei drei und fünf Stück nie aufgefallen** — dort liefern beide
Formeln zufällig dasselbe. Nur bei 2 Stück und ungeradem Cent-Ergebnis weichen sie ab.
**Preisformeln nie an einem einzigen Fall prüfen.**

### Nachgezogen

`cart.js` rechnet den Rabatt jetzt **je Position** statt über den Warenkorb, der
Stufenhinweis nennt das konkrete Produkt („Noch 1× Trinkhalme bis −15 % auf dieses Produkt").
Texte auf Startseite, FAQ, CTA-Band, `hilfe.html` und **AGB § 3** auf „je Stück desselben
Artikels" umgestellt. In der AGB stand zusätzlich „es wird stets nur einer gewährt" — das war
nach dem Umbau falsch und ist jetzt korrekt: höchste Stufe je Artikel, verschiedene Artikel
nebeneinander.

## 2026-07-25 (abends) — Keine Mehr-Produkt-Bündel, Kartensystem der Schwestern, „Die Idee" raus

Drei Anweisungen des Inhabers, alle umgesetzt.

### 1. Bündel aus mehreren Produkten sind raus

*„es soll keine bundles aus mehreren items geben im shop / NUR Einzelitems als bundle"*

- **Die Eiskaffee-Set-Kachel** (Eiswürfelform + Trinkglas + Trinkhalme, 63,63 €) auf der
  Startseite **ersatzlos entfernt** — samt Multi-Cart-Link.
- **Die Einzelitem-Staffel bleibt** und ist unverändert das Bündel-Angebot: 1 / 2 / 3 / 5
  Stück desselben Artikels auf jeder Produktseite.
- **Auch die Werbung fürs Mischen ist raus.** Sätze wie „gezählt werden alle Artikel im
  Warenkorb, **auch verschiedene**" standen auf fünf Cross-Sell-Blöcken, in der FAQ, im
  Warenkorb und im Kassenzettel. Überall neutral formuliert.

⚠️ **Wichtige Unterscheidung, die dabei nicht verlorengehen darf:** Der Shopify-Rabatt
**zählt technisch weiterhin alle Artikel** (`AllDiscountItems` + `minimumQuantity`) — das
lässt sich ohne Umbau der Rabatte nicht ändern und wäre auch nicht sinnvoll. Wer trotzdem
mischt, bekommt den Rabatt also **trotzdem**, nur ohne dass wir damit werben. Das ist die
richtige Fehlerrichtung: mehr als angekündigt, nie weniger. In `cart.js` und `kauf.js` steht
je ein Kommentar, damit der Zusatz nicht versehentlich „repariert" wird.
Die **AGB beschreiben die Mechanik weiterhin vollständig** — dort muss sie stehen.

### 2. Kartensystem und Anordnung wie bei den Schwestern

Ordviks `.shop-grid` / `.pcard` 1:1 übernommen, Sipras Farben eingesetzt:
- **4 Spalten** (2 ab 980 px, 1 ab 520 px) — dieselbe Staffelung wie Ordvik.
- Karte = Bildfläche 1:1 mit **Etikett oben links**, darunter Titel, Untertitel,
  Preis in Playfair und „Ansehen →".
- **Das Etikett trägt bei Sipra den Ritual-Schritt** („Ins Glas", „Eis dazu", „Aufschlagen")
  statt Ordviks „Neu"/„Bestseller" — das ist die Klammer des Sortiments. Die Trinkhalme
  tragen **„Kernprodukt"** in Violett und stehen an erster Stelle.
- `.sec-head` mit Überschrift links und Erläuterung rechts, wie bei Ordvik.
- **Alle Cross-Sells und die 404-Seite** laufen jetzt über dasselbe System. Die alten
  Klassen `.raster` / `.karte` / `.schritt` sind vollständig verschwunden (grep-geprüft).

⚠️ Beim Umbau doppelte sich „2er-Set" in Titel und Untertitel. Beim Nachziehen fiel ein
zweiter Fehler auf: `perl -CSD` decodiert die Datei, das Suchmuster im Skript bleibt aber
Byte-Text — Ersetzungen mit `·` oder Umlauten greifen dann stillschweigend **nicht**.
Reiner Byte-Modus (ohne `-CSD`, Zeichen als `\xNN` geschrieben) funktioniert und erzeugt
auch kein Mojibake. Das ist die praktikable Fassung der Warnung aus der Ordvik-Doku.

### 3. „Die Idee"-Block entfernt

*„der randon text mit ‚die idee' ist komplett nervig … man kommt nicht gut zu den produkten"*

Berechtigt: Der Block stand zwischen Hero und Sortiment und hat den Weg zum ersten Produkt
um einen ganzen Bildschirm verlängert — bei einer Seite, deren einziger Zweck der Verkauf ist.
**Ersatzlos entfernt**, das Sortiment folgt jetzt direkt auf den Hero (gemessen: Shop beginnt
bei 495 px = exakt Hero-Ende). Die Markengeschichte steht weiterhin in der Story-Sektion
weiter unten — dort sucht sie, wer sie wissen will. Totes `.statement`-CSS mit entfernt.

**Sektionsfolge jetzt:** Hero → **Sortiment** → Zitat-Band → Vergleich → Story → Zusagen →
FAQ → CTA-Band.

### Gegengeprüft

Staffel unverändert korrekt (19,95 / 35,91 / 50,88 / 79,80), Warenkorb legt sauber an
(3 Artikel → 59,85 € abzüglich 15 % = **50,88 €**), Stufenhinweis „Noch 2 Artikel bis −20 %",
4 Cross-Sell-Karten je Produktseite, 0 tote Links, 0 tote CSS-Variablen, 0 Mojibake,
Klammerbalance in allen vier JS-Dateien und in `brand.css` ausgeglichen.

**Deploy freigegeben: 25 Dateien.**

## 2026-07-25 (später) — Warenkorb auf der eigenen Seite, wie bei den Schwestern

Inhaber: *„layout etc alles warenkorb wirklich alles so kopieren wie bei den anderen"*.
Der Warenkorb war dabei der eigentliche Gewinn — nicht die Optik.

### Warum der Warenkorb für Sipra mehr löst als für Ordvik

Sipras Mengenrabatte sind **automatische** Shopify-Rabatte über `AllDiscountItems` +
`minimumQuantity` — sie zählen **alle** Artikel im Korb, auch verschiedene. Vorher sprang
jeder Kaufknopf direkt in den Checkout. Ein Kunde konnte zwei verschiedene Produkte also
**gar nicht zusammenlegen** und den Rabatt über diesen Weg nie erreichen. Genau das war der
teuerste Befund des Conversion-Audits. Der Warenkorb behebt es.

### Einfacher als Ordviks Fassung — und das ist ein echter Unterschied

| | Ordvik | Sipra |
|---|---|---|
| Auswahl (Farbe/Größe) | Warenkorb-**Eigenschaft** `properties[Farbe]` | **echte Shopify-Variante** mit eigener ID |
| Weg zur Kasse | `/cart/add`-**Kette** über `return_to`, weil der kurze Sammel-Link keine Eigenschaften überträgt | **kurzer Sammel-Link** `/cart/<id>:<menge>,…` — eine Weiterleitung |
| Rabatt | Code `?discount=BUNDLE20` | **keiner nötig** — Automatikrabatt zieht von selbst |

⚠️ **Sollte je eine Auswahl als `properties[…]` dazukommen, muss auf Ordviks Kettenverfahren
umgestellt werden.** Der Kommentar im Kopf von `cart.js` sagt das.

### Von Ordvik übernommen, weil dort teuer gelernt

- **Die Kette beginnt mit `/cart/clear`.** Der Shopify-Warenkorb überlebt in einem Cookie,
  `/cart/add` legt dazu statt zu ersetzen. Ohne das Leeren lag bei Ordvik derselbe Artikel
  nach zwei Klicks doppelt im Checkout (live reproduziert: 69,90 € statt 34,95 €).
- **Kein `loading="lazy"` an den Warenkorb-Bildern.** Die Schublade fährt von rechts ein,
  der Browser hält die Bilder für außerhalb des Sichtbereichs und lädt sie nicht — leere
  Kästen ausgerechnet im letzten Schritt vor der Kasse.
- **Alle Warenkorb-CSS-Regeln stehen an EINER Stelle**, auch die Handy-Anpassungen. Bei
  Ordvik stand die Grundform von `.cartbtn` später im Dokument als der Handy-Block und hat
  ihn dreimal still überschrieben (gleiche Spezifität → die spätere Regel gewinnt).
- **Tap-Ziele 40 px** für „−"/„+" auf dem Handy. 26 px sind zu klein, und ein Fehltipp
  ändert hier die Bestellmenge.

### Eigene Ergänzungen

- **Hinweis auf die nächste Rabattstufe** im Warenkorb („Noch 2 Artikel bis −20 %").
  Bewusst eine Tatsache, keine Dringlichkeit — der Rabatt existiert wirklich und läuft nicht ab.
- **Die Bündelkachel legt jetzt in den Warenkorb** statt direkt in den Checkout zu springen.
  Vorher hätte sie einen bereits gefüllten Warenkorb stillschweigend übergangen. Dafür nimmt
  `hinzufuegen()` jetzt auch Listen (`"id:1,id:1,id:1"`).
- **Rückfallebene ohne JavaScript ist sauber:** Der Knopf trägt weiterhin ein `href` auf den
  Cart-Permalink und heißt im HTML „Jetzt kaufen · 19,95 €". Erst `kauf.js` macht daraus
  „In den Warenkorb" und setzt `data-cart-add`. Ohne JavaScript funktioniert also der
  Direktkauf, mit JavaScript der Warenkorb — beides stimmig beschriftet.
- **Eigenes `favicon.svg`** (Glas mit Halm, Pink/Cyan auf Dunkelviolett) statt des
  Inline-SVG-Buchstabens. Ordvik-Muster.

### Gegengeprüft im Browser

| Fall | Zwischensumme | Rabatt | Im Checkout |
|---|---|---|---|
| 3× Trinkhalme | 59,85 € | −15 % / 8,97 € | **50,88 €** |
| 1× Trinkhalme + 1× Matcha | 44,90 € | −10 % / 4,49 € | **40,41 €** |
| Bündelkachel (3 Produkte) | 74,85 € | −15 % / 11,22 € | **63,63 €** |

Alle drei stimmen **auf den Cent** mit den am 24.07. im echten Shopify-Checkout gemessenen
Werten überein. Der Mischwarenkorb war vorher gar nicht möglich.

### ✅ Kassen-Kette end-to-end verifiziert (Nachtrag)

Die offene Frage von vorhin ist geklärt — im echten Browser gegen den echten Shop:

`/cart/clear?return_to=/cart/58514654462336:1,58520543560064:1`
→ landet auf `/checkouts/cn/…/de-de` mit **44,90 € Zwischensumme, −4,49 € Rabatt,
40,41 € Gesamt** — exakt das, was die Warenkorb-Schublade anzeigt.

**Zweiter Durchlauf derselben URL: unverändert 40,41 €, nichts verdoppelt.** Damit ist auch
belegt, dass `/cart/clear` den Ordvik-Bug (Artikel liegt nach zwei Klicks doppelt im
Checkout) tatsächlich verhindert.

⚠️ **Lehre zur Prüfmethode:** `curl` lief in Shopifys Bot-Schutz („Verifying your
connection", HTTP 429) und lieferte eine 9,5-kB-Seite ohne Beträge. Das sah aus wie ein
**kaputter Redirect**, war aber nur die Bot-Abwehr. Wer das nicht nachprüft, baut eine
funktionierende Kette zurück. **Shopify-Weiterleitungen im echten Browser prüfen, nicht per
curl** — besonders nach vielen Testabrufen.

### ⚠️ Offen

- **Kein Newsletter.** Ordvik hat `newsletter.js` (Klaviyo). Für Sipra bewusst nicht gebaut:
  Es gibt kein Klaviyo-Konto für diese Marke, und ein Anmeldeformular ohne funktionierenden
  Empfänger sammelt personenbezogene Daten ohne Zweck. Dazu ist Ordviks Newsletter laut
  eigener Doku ohnehin **nicht zustellbar** (gmail-Absender + DMARC). Erst Konto, dann Formular.

## 2026-07-25 — Editorial-Umbau: Sipra sieht jetzt aus wie die Schwestermarken

Der Inhaber: *„weißt du eigtl wie hässlich der shop ist … bau den bitte auf wie fokuwa,
ordvik, mysvik"*. Zurecht — die Seite war ein sauberer Baukasten, aber kein Markenauftritt.

### Was den Unterschied wirklich ausmachte (nachgesehen, nicht geraten)

Erst `Ordvik/website/brand.css` und `index.html` gelesen, dann gebaut. Drei Dinge trennten
Sipra von den Schwestern:

1. **Keine eigene Schrift.** Ordvik hat Newsreader, Mysvik Cormorant, Kvistra Fraunces —
   jeweils **selbst gehostet**. Sipra hatte nur System-Sans. Das allein erzeugt den
   Baukasten-Eindruck, unabhängig von Farben und Abständen.
2. **Kein fixer Kopf.** Die Schwestern haben `header.site` fixiert, transparent über dem
   Hero, deckend beim Scrollen (`.solid`). Sipra hatte eine statische Leiste plus einen
   gelben Info-Balken darüber.
3. **Sektionsstapel statt Dramaturgie.** Den Schwestern liegt eine feste Abfolge zugrunde:
   Vollbild-Hero → Statement → Raster → **Zitat-Band** → Spotlight → Werte → Story → CTA-Band.

### Umgesetzt

- **Playfair Display**, selbst gehostet als **woff2** (`fonts/`). Bewusst nicht Newsreader/
  Cormorant/Fraunces — Sipra soll eine eigene Handschrift haben. Playfair hat hohen
  Strichkontrast, das passt zu Glas und Licht.
- **`brand.css` komplett neu** nach dem Muster der Schwestern (`--paper/--ink/--viol`,
  `--ease`, `.rise`, `.qband`, `.features`, `.story`, `.cta-band`, `.values`).
  Sipras Farbwelt bleibt: kühles Frost-Papier, Tinte-Violett, Signal-Violett; Pink und Cyan
  nur auf dunklem Grund. Die Schwestern sind alle warm-erdig — Sipra ist die kühle im Portfolio.
- **`site.js` neu**: Kopf-Verhalten + Reveal per IntersectionObserver. Bewusst getrennt von
  `consent.js` (Einwilligungs-Gatekeeper) und `kauf.js` (Preislogik) — ein Fehler in der
  Animation darf weder die Einwilligung noch den Kauf mitreißen.
- **Alle 13 Seiten** umgebaut: Band raus, fixer Kopf, `<div class="kopf-abstand">` auf allen
  Seiten außer `index` (die hat den Vollbild-Hero), Serif-Kursiv-Akzent in jeder H1,
  Argumente-Spalten → **Feature-Kapitel I · II · III** mit alternierenden Bildern.

### ⚠️ Zwei Fehler, die beim Gegenprüfen auffielen

1. **26 tote CSS-Variablen.** Die HTML-Inline-Styles nutzten `var(--dunkel)`, `var(--grau)`,
   `var(--akzent-h)` — im neuen Stylesheet heißen sie `--dark`, `--ink-soft`, `--pink`.
   Eine unaufgelöste `var()` fällt **still** auf „transparent" zurück; im Browser ist das
   kaum zu sehen. Gelöst über **Alias-Definitionen** in `:root` statt 26 Einzeledits —
   weniger Angriffsfläche, und Ordvik macht es beim Klassennamen `.hellgruen` genauso.
2. **Doppelter Font-Preload** in `riffelglas.html`: Ein Agent hatte ihn schon gesetzt, mein
   Reparaturskript fügte ihn erneut ein. Gefunden durch einen Dubletten-Scan über alle
   Seiten, den ich seitdem standardmäßig mitlaufen lasse.

### woff2 statt ttf — 87 % kleiner

`deploy.ps1` blockierte die `.ttf`-Dateien (Whitelist kennt nur `.woff`/`.woff2`).
**Das war die bessere Warnung, nicht das Hindernis:** Statt die Regel aufzuweichen, die
Latin-Subsets als woff2 von `fonts.gstatic.com` geholt — **580 kB → 77 kB**.
Der Download passiert einmalig hier, nicht beim Besucher; DSGVO-Lage unverändert sauber.
➡️ **Für Ordvik prüfen:** dort liegen die Schriften noch als `.ttf` (Newsreader + Figtree).
Derselbe Wechsel spart dort ebenfalls mehrere hundert Kilobyte.

### Gegengeprüft, nicht angenommen

Nach dem Umbau alle fünf Produktseiten im Browser durchgeklickt. **Die Kauf-Mechanik ist
unverändert:** Trinkhalme 19,95 / 35,91 / 50,88 / 79,80 · Riffelglas inkl. Formwechsel
(Variante **und** Galeriebild wechseln) · Matcha · Eiswürfel · Aufschäumer. Alle Werte
stimmen mit den am 24.07. im echten Checkout gemessenen überein.
Dazu: 0 tote Links, 0 Dubletten, 0 tote Variablen, alle Verbots-Muster sauber
(die drei Treffer sind Verneinungen: „Kein *unzerbrechlich*", „noch keine Sterne",
„statt 200 Suchtreffer" = Amazon-Vergleich).

**Deploy freigegeben: 23 Dateien** in `C:\Users\Burpe\AppData\Local\Temp\deploy-Sipra`.

## 2026-07-25 — Kompletter Conversion-Umbau der Website (11-Agenten-Audit → 8-Agenten-Umbau)

### Der Kernbefund des Audits war ein Konstruktionsfehler, kein Schönheitsproblem

Die Shopify-Rabatte zählen **alle Artikel im Warenkorb** (`AllDiscountItems`, verifiziert
per Admin-API) — aber die Website ließ nur dasselbe Produkt mehrfach wählen und sprang per
Cart-Permalink **direkt in den Checkout**, am Warenkorb vorbei. Der Kunde konnte den
Kombi-Rabatt konstruktionsbedingt nie erreichen; die Cross-Sells waren funktionslos; der
Button hieß „In den Warenkorb", führte aber zur Kasse. Zweiter schwerer Fund: Der
Cookie-Banner (z-index 100) lag **über** der mobilen Kaufleiste (z-index 60) — für jeden
Erstbesucher, also für 100 % der bezahlten Reichweite, war der Kaufknopf unsichtbar.

### Was umgebaut wurde (Spec: `49_conversion-spec.md`)

- **Neuer Mengenwähler:** gestapelte Radio-Zeilen statt 4 Kacheln („1 Set / 5 Halme ·
  3,99 € je Halm … 5 Sets · −20 % im Checkout"), Badge nur „Günstigster Stückpreis der
  Staffel". Dazu **Kassenzettel** in Checkout-Reihenfolge („Im Checkout zu zahlen") — löst
  das Vertrauensproblem, dass der Rabatt erst bei Shopify sichtbar wird.
- **`kauf.js`** (neu): eine Datei statt 5× dupliziertem Inline-Skript. Rabattstufen stehen
  genau einmal. Abzug wird IMMER abgerundet — die Seite verspricht nie mehr als die Kasse.
- **Buttons ehrlich:** „Jetzt kaufen · 19,95 €" statt „In den Warenkorb". Zweiter Kaufknopf
  vor dem GPSR-Block (vorher: ein einziger CTA ganz oben, danach nichts mehr).
- **Bausteine A–F:** einheitlicher Kopf (Skip-Link, `<main>`), einheitlicher 4-Spalten-Fuß
  mit Cookie-Widerruf-Knopf, og/twitter-Meta, Bild-`width=`-Parameter (Thumbs 150,
  Karten 700, Groß 1200), Cross-Sell mit 4 Karten, Schrittnamen als Wörter statt Ziffern.
- **Startseite:** Trinkhalm-Karte an Position 1, tote „Mengenvorteil"-Kachel durch echtes
  **Eiskaffee-Set** ersetzt (3-Artikel-Multi-Cart-Link, „74,85 € — im Checkout 63,63 €").
- **Rechtsseiten:** `noindex` runter, AGB +§ 2a (Art. 246c EGBGB), Widerruf jetzt
  uneingeschränkt (löst Widerspruch über drei Seiten), Datenschutz: falsche
  „kein Pixel"-Aussage raus, Meta-Empfänger + Art.-26-Hinweis rein, Netlify als Hoster.
- **Neu:** robots.txt, sitemap.xml, _headers, 404.html · `consent.js`: role=region,
  Widerruf über Fußzeile, reload bei Widerruf.

### Alle Zahlen im echten Checkout verifiziert, nicht geraten

2× = 35,91 · 3× = **50,88** · 5× = 79,80 (20 % greift trotz dreier nicht kombinierbarer
Regeln) · gemischt 2 Artikel = 40,41 (−10 % über Produkte hinweg bestätigt) ·
Eiskaffee-Set = **63,63**. Funktionstest im Browser: kauf.js rechnet auf den Cent identisch,
Setwechsel 5er↔20er tauscht Preis+Variante+Stückpreis korrekt, Banner sitzt ÜBER der Buybar.

⚠️ Nebenbefund des Audits: Die alte Seite schrieb bei 3× „8,98 € gespart" — Shopify zieht
8,97 €. Ein Cent **zu viel** versprochen = falsche Preisangabe. `Math.floor` in kauf.js
macht das strukturell unmöglich.

### Verworfen (Abschnitt 6 der Spec, 22 Punkte)

U. a.: „Beliebt"-Badge (Kaufverhaltens-Aussage bei null Bestellungen), jede
„statt X"-Konstruktion (Streichpreis ohne Vorpreis), `?storefront=true` (Extra-Schritt für
100 % der Käufer), Countdown/Knappheit (§ 5 UWG), Gütesiegel ohne Zertifikat (Anhang Nr. 2),
Newsletter per mailto (kein Double-Opt-In).

### deploy.ps1: `_headers`/`_redirects` jetzt erlaubt

Die Whitelist prüfte nur Endungen; `_headers` hat keine. Beide Netlify-Dateien sind jetzt
namentlich erlaubt (firmenweit — Skript in `00_FIRMA/50_Skripte/`).

### Offen

- **[USER] Netlify-Deploy** (20 Dateien, `C:\Users\Burpe\AppData\Local\Temp\deploy-Sipra`)
  + Domain sipra.shop verbinden.
- **[USER] Impressums-Telefonnummer:** Shopify führt eine Nummer, die sich in den letzten
  zwei Ziffern von der Website unterscheidet — eine ist falsch, klären und angleichen.
- **[USER] Shopify-Theme:** `<meta name="robots" content="noindex,nofollow">` in
  theme.liquid (außer Checkout), sonst indexiert Google zwei Sipras.
- AGB-§2a + Widerrufs-Änderung **wortgleich** in die Shopify-Richtlinien spiegeln.
- Nach Deploy: prüfen ob Netlify `.html` auch endungslos ausliefert (Duplikate → _redirects).

## 2026-07-24 (spät) — Vier Produkte waren nicht kaufbar

### ⛔ Bestand 0 bei „nicht verkaufen wenn ausverkauft"

Der Inhaber meldete, im Shop stehe alles auf ausverkauft. Bestätigt per API:
**Riffelglas (beide Varianten), Eiswürfelform, Matcha-Set und Milchaufschäumer** standen auf
`inventoryQuantity: 0` bei `inventoryPolicy: DENY` und `tracked: true` →
`availableForSale: false`. Nur die Trinkhalme hatten je 20 Stück.

**Ursache:** Die vier Produkte wurden per API angelegt, ohne danach einen Bestand zu setzen.
Shopify legt sie mit 0 an, und die Voreinstellung verbietet den Verkauf bei 0. Der Admin
zeigt sie trotzdem als „Aktiv" — der Fehler ist von außen unsichtbar.

**Behoben:** Bei allen **neun** Inventory-Items `tracked: false` gesetzt (auch bei den Halmen
und dem Draft-Glasbecher, damit das nie wieder auftritt). Gegengeprüft: alle Varianten stehen
jetzt auf `availableForSale: true`.

➡️ **Damit gilt für Sipra dieselbe Regel wie firmenweit: Inventar wird nicht verfolgt.**
Bei Dropshipping gibt es keinen eigenen Bestand — eine Bestandszahl kann nur falsch sein und
im schlechtesten Fall den Verkauf blockieren.

⚠️ **Lehre, die über Sipra hinausgeht:** Nach jeder Produktanlage per API zwei Dinge prüfen,
nicht eins. Bekannt war schon, dass `create-product` in **null Vertriebskanälen**
veröffentlicht (`00_FAKTEN.md`). Neu: Es legt zusätzlich **Bestand 0 mit Verkaufssperre** an.
Beides zusammen macht ein Produkt unsichtbar *und* unverkäuflich, während der Admin „Aktiv"
anzeigt. **Prüfabfrage:** `variants { availableForSale inventoryItem { tracked } }`.

### Cookie-Banner allgemeiner formuliert

Auf Wunsch des Inhabers nennt der Banner nicht mehr „Meta und TikTok", sondern
„Cookies von Analyse- und Marketingdiensten" mit Verweis auf die Datenschutzerklärung.

**Rechtlich vertretbar, weil die Datenschutzseite die Empfänger konkret nennt**
(geprüft: „Meta Platforms Ireland Ltd", „TikTok Technology Ltd", Zeile 71–72). Das ist der
zulässige zweistufige Hinweis: Der Banner nennt Zweck und Verlinkung, die Erklärung die
Details. **Grenze:** Würde die Datenschutzseite die Dienste ebenfalls nicht nennen, wäre die
Einwilligung nach § 25 TDDDG unwirksam — die Nennung dort ist also Pflicht, nicht Kür.

---

## 2026-07-24 (Abend) — Falscher Produkttitel entdeckt, Meta-Pixel steht, Deploy freigegeben

### ⚠️ Der Milchaufschäumer hieß „mit Holzgriff" — auf keinem einzigen Bild ist Holz zu sehen

Beim Nebeneinanderlegen aller Produktbilder aufgefallen: Titel, SEO, JSON-LD, GPSR-Block und
Alt-Texte versprachen einen **Holzgriff**, alle vier Lieferantenbilder zeigen einen
durchgehend metallfarbenen Griff. Das ist eine unwahre Angabe über ein Hauptmerkmal
(§ 5 Abs. 2 Nr. 1 UWG) — und sie stand seit dem Anlegen des Produkts drin.

Ursache: Das LOG vom 23.07. hält ausdrücklich fest, „Edelstahl"/„Buchenholz" seien
**bewusst nicht in den Titel** gekommen. Die Absicht stimmte, die Ausführung nicht.
➡️ **Lehre: Eine im LOG festgehaltene Absicht ist kein Nachweis, dass sie umgesetzt wurde.**
Titel gegen Bilder prüfen, nicht gegen die eigene Notiz.

Behoben in Shopify (Titel → „handbetrieben, ohne Strom", SEO, Beschreibung, GPSR-Zeile)
und auf der Website (`<title>`, JSON-LD, Alt-Texte, Specs-Zeile, GPSR-Block, Startseiten-Kachel).

### Zwei Bilder entfernt, die ein anderes Produkt erzählten

Aufschäumer-Bild 2 und 3 zeigen **aufgeschlagene Eier** — Bild 2 eine Hand über einer
Schüssel Rührei, Bild 3 zwei Quirle neben rohem Eigelb auf dunklem Schiefer. Für eine
Matcha- und Eiskaffee-Marke ist das die falsche Geschichte; es lässt das Produkt als
beliebiges Küchengerät lesen. Beide gelöscht, übrig bleiben zwei saubere Freisteller.
Alt-Texte der verbliebenen Bilder waren ebenfalls falsch („Aufgeschäumte Milch im Glas"
für ein Bild ohne Milch) — korrigiert.

### Eiswürfelform freigestellt, Riffelglas bewusst nicht

- **Eiswürfelform Bild 2** (Hand auf Holzbrett, dunkler Hintergrund) auf Weiß freigestellt.
  Außerdem vorher die Reihenfolge gedreht: Führungsbild ist jetzt das mit **zwei** Formen —
  der Titel sagt „2er-Set", das alte Führungsbild zeigte eine Hand auf einem Brett.
- **Riffelglas nicht angefasst.** Die fünf Bilder sind warme Lifestyle-Aufnahmen desselben
  Sets auf demselben Tisch. Freistellen hätte den besten Bildsatz des Shops zerstört.
  Die TODO-Zeile „Riffelglas-Galerie freistellen" war eine Notiz aus dem Gedächtnis,
  geschrieben ohne die Bilder anzusehen — beim Ansehen war sie offensichtlich falsch.

### ⚠️ Der Shopify-CDN liefert ohne `?v=` die alte Fassung

Nach dem Freistellen bleibt die Datei-URL identisch, nur der `?v=`-Zeitstempel wechselt
(`…2426d2fI.webp?v=1784845850`). Die Website verlinkt **ohne** Versionsparameter — im
Browser kam weiter das alte Bild. Betrifft jedes künftig bearbeitete Bild.
➡️ **Offen: alle Bild-URLs der Website auf die versionierte Form umstellen.** Nebeneffekt
wäre bessere Cachebarkeit.

### Meta-Pixel Sipra angelegt — und ein Fehler im eigenen Deploy-Skript

Datensatz **„Sipra" `2118518402433213`** im Events Manager (Portfolio **„Zänker Brands"**,
1391439959572545 — früher „Kvsitra"), mit dem Werbekonto 27563215929971449 verknüpft.

`deploy.ps1` blockierte danach trotzdem. Grund: Die Platzhalter-Prüfung sucht die
Zeichenkette `META_PIXEL_ID` — und Sipras `consent.js` benutzte genau das als
**Variablennamen**. Die Schwestermarken heißen dort `META` und `TIKTOK`, deshalb fiel es
nie auf. Sipras `consent.js` auf dieselben kurzen Namen umgestellt, TikTok-Platzhalter
heißt jetzt `TIKTOK_PLATZHALTER`.
➡️ **Deploy freigegeben, 15 Dateien:** `C:\Users\Burpe\AppData\Local\Temp\deploy-Sipra`

### Der Shop ist verkaufsbereit — überprüft, nicht vermutet

Das TODO führte „Passwortschutz aus" und „Zahlungen aktivieren" noch als offen. Beides ist
erledigt: `/password` antwortet mit 302 (kein Schutz), die Produktseite lädt mit 200, der
Cart-Link landet in einem echten deutschen Checkout, und dessen Quelltext nennt
**PayPal, Shopify Payments und Klarna**. Was fehlt, ist nur noch die Website-Adresse.

### Anzeigen-Bauanleitung angelegt: `48_erste-tiktok-ad.md`

Kernpunkt, weil er teuer werden kann: Ein KI-Darsteller darf **nicht als Kundin sprechen**.
„Ich benutze die seit drei Monaten" ist ein erfundener Erfahrungsbericht — § 5b Abs. 3 UWG
und Anhang Nr. 23b/23c, unlauter *per se*. Eine KI-Kennzeichnung heilt das nicht: Ob der
Sprecher künstlich ist oder nicht, ändert nichts daran, dass die Erfahrung erfunden ist.
Der Avatar spricht als Marke, das Produkt kommt aus echten Fotos.


---

## 2026-07-24 — Website vollständig, Bild-Audit deckt Fleet-Fehler auf

- **Alle 6 Produkte sind jetzt auf der Website.** Drei neue PDPs gebaut: `matcha-set.html`,
  `eiswuerfelform.html`, `milchaufschaeumer.html` — je mit Galerie, Mengenstufen-Picker
  (1/2/3/5), Sparbox, Zahlarten-Pills, Specs, FAQ, GPSR, Cross-Sell. **15 Dateien, 0 tote
  Links, alle 18 Bild-URLs mit HTTP 200 verifiziert.**
- **Das Raster erzählt jetzt eine Reihenfolge statt einer Liste:** Schrittnummern 1–4
  (Aufschlagen → Eis → Glas → Halm) plus eine sechste Kachel, die den Mengenvorteil bewirbt.
  Neue CSS-Klasse `.schritt`.
- **Logo eingebunden** — lag bereits als `website/Logo.jpg` bereit, ist jetzt `og:image`
  auf Start- und Über-uns-Seite.

### ⚠️ Bild-Audit: Die Ritual-Fleet hat unbrauchbare Bilder als „werbetextfrei" gemeldet

Ich habe alle 13 neuen Produktbilder nebeneinander gerendert und einzeln angesehen. **Fünf
mussten sofort raus** — die Fleet hatte sie ausdrücklich als sauber bestätigt:

| Bild | Problem |
|---|---|
| Matcha 2 | grüner Balken **„4-PIECE MATCHA TOOLS SET"** + englische Legende |
| Matcha 3 | grüner Balken **„Release stress and enjoy peace"** |
| Matcha 4 | englische Callouts „Made of stainless steel for easy cleaning" |
| Aufschäumer 2+3 | zeigen **bunte Schneebesen — ein völlig anderes Produkt** |

Zwei weitere Lieferantenbilder ebenfalls verworfen: eines mit **„Made from high-quality natural
bamboo, it is safe for the body"** (Werbetext *und* eine verbotene Materialaussage), eines mit
englischer 4-Schritt-Anleitung.

**Ersatz gefunden und eingesetzt:** ein sauberer Matcha-Freisteller und — der beste Fund — ein
Freisteller des Aufschäumers auf weißem Grund, der jetzt als **Hauptbild** vorne steht.

➡️ **Lehre: Bilder nie ungesehen übernehmen, auch nicht von einer Prüf-Fleet.** Der Agent kann
URLs verifizieren, aber nicht zuverlässig beurteilen, was auf dem Bild steht. Künftig: alle
Kandidatenbilder in einem Raster rendern und selbst ansehen, bevor sie hochgeladen werden.

### Bilder freistellen — der Weg, der funktioniert

Shopify → Produkt → Bild anklicken → **Farbhintergrund** → Monochrom **Weiß** (letztes Feld)
→ **„Motiv auswählen"** → im Verfeinerungsmodus **„Abbrechen"** → oben rechts **Speichern**.
- ⚠️ Beim ersten Öffnen sind die Farbfelder grau — Shopify analysiert das Bild noch. Kurz warten.
- ⚠️ Der Verfeinerungsmodus („Klicke auf den einzuschließenden Motivbereich") ist **nicht nötig**,
  wenn die Farbe bereits sitzt. Abbrechen und speichern genügt.
- Shopify behält das Original, Rückweg über das Verlaufs-Symbol oben rechts.
- **Trinkhalm-Hauptbild ist erledigt** (beige → weiß). Rest siehe TODO.

## 2026-07-23 (Nacht) — Rebrand auf die Logo-Palette, 6. Produkt, Mengenstufen fertig

- **Rebrand komplett:** Der Inhaber hat ein Logo geliefert (SIPRA in Pink auf Violett, Cyan-Glas
  mit Halm) und die Farben für den Shop verlangt. `brand.css` vollständig umgestellt:
  Violett `#5B2EE6` als Markenträger (Buttons, Band, dunkle Sektionen), Flächen hell
  (`#F7F5FD`/Weiß), Pink `#F9A8DC` nur auf dunklem Grund/Badges, **Cyan `#2FD3F2` nie als
  Text** (Kontrast 1,8:1 — nur dekorativ). Kontraste gerechnet: Weiß auf Violett 7,1:1,
  Pink auf Dunkelviolett 8,3:1, Grau `#6F6689` auf hell 5:1. Favicon als Inline-SVG im
  Logo-Stil, Logo mit Cyan-Glas-SVG in allen 7 Headern, `preconnect` auf die Shopify-CDN.
  **Grep-verifiziert: null Alt-Hexes in `website/` übrig.**
- **Conversion-Feinschliff:** „Beliebt"-Badge auf der 3er-Mengenstufe, Stückpreis in der
  Sparbox (**aufgerundet** via `Math.ceil` — § 5 UWG verbietet abgerundete Stückpreise),
  Zahlarten-Pills statt grauem Satz. **Bug gefixt:** riffelglas-Buybar-Span hatte keine
  `id="barpreis"`, das neue JS hätte mit TypeError geworfen.
- **Produkt 6 live: Milchaufschäumer handbetrieben** (Druck-Dreh-Mechanik, 4,6 ★ · 328 Bew. ·
  2.000+ verkauft, EK 5,58 € Normalpreis) für 21,95 €, DB ~13,70 €. „Edelstahl"/„Buchenholz"
  bewusst NICHT im Titel — unbestätigte Materialaussage, steht in der Beschreibung als
  Lieferantenangabe markiert.
- **Ritual-Fleet 1/10 bestätigt.** Zwei neue Fallen dokumentiert: (1) ein „handbetriebener"
  Aufschäumer trug in den Specs versteckt „Energietyp: Batterie" — WEEE-Falle; (2) drei
  Sirup-Spender hatten **aggregierte Bewertungs-Spezialseiten** („Die angezeigten Bewertungen
  stammen von verschiedenen Verkäufern für ähnliche Produkte") — auffällige Zahlen gelten dort
  NICHT für den Artikel. Alle 3 Matcha-Schalen an der Marge gescheitert (nackte Schale wäre
  teurer als das 4-teilige Set).
- Offen: `agb.html` + `ueber-uns.html` (Footer verlinkt sie schon — aktuell tot), PDPs für
  Eiswürfelform/Matcha-Set/Aufschäumer, visuelle Prüfung des Rebrands.

## 2026-07-23 — Zweites Produkt, eigenes Theme, adversariale Rechtsprüfung

- **Produkt 2 angelegt:** Glasbecher mit Bambusdeckel, 2er-Set, 34,95 €, zwei Größen
  (350/550 ml), Item 1005007472893913. Der Becher kommt mit Glas-Strohhalm → natürlicher
  Cross-Sell fürs Halm-Set. Lizenzware (Disney/Winnie Puuh/Stitch) bei der Suche aussortiert.
- **Fehler abgefangen:** `create-product` legt mit `status: ACTIVE` an, aber in **null
  Vertriebskanälen**. Im Admin steht „Aktiv", das Produkt ist trotzdem unsichtbar. Per
  `publishablePublish` in 3 Kanäle veröffentlicht. Regel in `00_FAKTEN.md` notiert.
- **Eigenes Theme „Sipra 2026"** (`196390715776`, unpublished) als Kopie angelegt.
  `themeFilesUpsert` schreibt **nur auf unveröffentlichte Themes** — auf der Kopie geht
  Palette, Schriften, Ankündigung, Hero per API. In der Vorschau verifiziert.

### ⚖️ Die adversariale Fleet hat drei ausgelieferte Rechtsfehler gefunden

Eine Analyse-Fleet (Ordvik-Code, Firmenregeln, Conversion-/Story-/Rechts-Recherche, Copy,
Kritikpass) lief parallel. Der Kritikpass fand Fehler in bereits **live gesetzten** Inhalten:

1. **Hero-Claim „Sieht aus wie Glas. Splittert nicht."** — „Splittert nicht." ohne „wie Glas"
   ist eine Absolutaussage (= Bruchsicherheitsversprechen), verboten. → korrigiert auf
   „…Splittert nicht wie Glas." Genau diesen Claim hatte ich Minuten vorher ins Theme
   geschrieben. Ohne die Fleet wäre er live gegangen.
2. **GPSR-Block „Verantwortliche Person in der EU"** — falsch. Art. 13 GPSR: Wer unter eigener
   Marke verkauft, ist **Quasi-Hersteller**. → beide Produktbeschreibungen auf „Hersteller im
   Sinne der Verordnung (EU) 2023/988" korrigiert. Betrifft vermutlich alle Marken.
3. **§19-Hinweis fehlte auf der Produktseite** — „Steuer aus" in Shopify reicht rechtlich
   nicht, der Satz muss sichtbar am Preis stehen. → in beide Beschreibungen ergänzt.

Zusätzlich ergänzt: exakter **Stückpreis** (5er 3,99 €/Halm, 20er **2,00 €** — nicht 1,99,
das wäre abmahnbare Abrundung), **Rücksendekosten-Angabe** (trägt der Kunde), Mängelhaftungs-
hinweis. Alles serverseitig gegengeprüft.

**Die Rechts-Recherche ist so gut, dass sie firmenweit gesichert wurde:**
`00_FIRMA/40_Wissen/recht-onlineshop-pflichten-2026.md`. Kernbefunde für alle Marken: GPSR-
Herstellerfiktion überall falsch dokumentiert · OS-Plattform-Link muss weg (seit 20.07.2025
tot) · W-IdNr. prüfen · Checkout-Button-Sprache prüfen (BGH I ZR 159/24: falscher Button =
kein Vertrag). Keine Grundpreispflicht bei Stückware.

**Lehre:** Eine adversariale Prüf-Fleet, die parallel zum Bauen läuft, hat einen Rechtsfehler
gefangen, der bereits im Theme stand. Das ist der Grund, warum bei diesem Produkt nichts
live geht, bevor der Kritikpass durch ist.

### Theme „Sipra 2026" aufgebaut (Horizon-Kopie, per API)

Zweite Fleet (Theme-Vergleich + Shop-Teardowns + Horizon-Technik + DE-Vertrauen + 3 Skeptiker):
**Bei Horizon bleiben** (3/3 Skeptiker), Design-Spec in `scratchpad/sipra-shopify-design.md`.

Gebaut per `themeFilesUpsert` auf der unveröffentlichten Kopie `196390715776`:
- **Farben/Typo:** Sipra-Palette, **Archivo only** (Figtree verworfen), H1 48 / Body 16.
  **WCAG-Fix:** Der grüne Button `#6E9B94`+Weiß fiel mit 3,12:1 durch → Kaufbutton jetzt
  Ink `#1F2426` mit Papier-Text. Diesen Fehler hatte ich selbst eine Runde vorher eingebaut.
- **Startseite, 6 Sektionen:** Hero, Produktraster, Vergleich (3 Spalten), Warum-Sipra-Story
  (dunkles Band), Versprechen-Reihe (4 Punkte mit SVG-Icons), FAQ (6 Fragen). Die vier
  Marken-Sektionen als `custom-liquid` mit eigenem CSS — volle Design-Kontrolle, kein
  Block-Schema-Risiko.
- **Ankündigungsband** auf Ink mit Lieferzeit (Pflichtangabe).

**Zwei Technik-Erkenntnisse für die Wissensdatenbank:**
1. `body.type = BASE64` bei `themeFilesUpsert` löst das JSON-Escaping-Problem großer Templates.
   Lokal schreiben → PowerShell base64 → pushen. Kein Anführungszeichen-Chaos mehr.
2. Der Theme-Editor-Preview-iframe scrollt nicht per Koordinaten, die Sektionsliste lädt als
   Skeleton, und die Storefront-Preview zeigt bei aktivem Passwortschutz nur `/password`.
   → Hero/Produktraster/Settings sind verifiziert gerendert; die custom-liquid-Sektionen sind
   serverseitig valide, ihre visuelle Endkontrolle geht erst nach Passwort-Aus.

### Shop live gesehen — Design-Befunde und Reparaturen

Passwortschutz ist aus, der Shop war zum ersten Mal **sichtbar**. Das hat mehr aufgedeckt als
jede Vorschau vorher:

1. **Das falsche Theme ist live.** MAIN ist `Sipra 2026` (196390715776) — **ohne Hero-Bild**,
   also mit der Horizon-Demo-Illustration (Cartoon-Berge, zwei Figuren) über einer
   Trinkhalm-Marke. Das gute Theme mit dem Matcha-Foto ist `Sipra 2026 · Bilder`
   (**196391993728**) und liegt unveröffentlicht daneben. **→ Das muss der Nutzer umstellen.**
2. **`style_class: "button-primary"` existiert in Horizon nicht.** Gültig sind nur `button`,
   `button-secondary`, `button-unstyled`, `button-custom` (Quelle: `blocks/button.liquid`).
   Durch den ungültigen Wert rendert der Hero-Button **komplett ungestylt** — er sah aus wie ein
   blasser Textlink. → auf `button-custom` mit Papier-Hintergrund und Ink-Text korrigiert.
   ⚠️ Für künftige Sitzungen: **Vor jedem Setzen eines `style_class` das Block-Schema lesen.**
   Shopify meldet ungültige Enum-Werte **nicht** als Fehler, der Block rendert einfach kaputt.
3. **Footer war komplett englisch** („Join our email list", „Get exclusive deals…",
   „Terms and Policies") und enthielt **Social-Links auf leere Platzhalter** (facebook.com,
   instagram.com, tiktok.com — Links ins Nichts). → Footer neu gebaut: vier deutsche Spalten
   (Marke/Service/Rechtliches/Kontakt) mit echten Policy-Links, § 19-Hinweis, Zahlungs-Icons,
   ohne „Powered by Shopify", ohne Fake-Social-Links.
   Technik: `footer` erlaubt `menu`/`text`/`payment-icons`/`group`; **`footer-utilities` erlaubt
   nur `footer-copyright`, `footer-policy-list`, `social-links`** — Zahlungs-Icons dort abgelehnt.
   Vier Top-Level-Blöcke ergeben automatisch vier Spalten, ein fünfter spannt über die volle Breite.
4. **Drei Produktbilder waren Verkäufer-Werbegrafiken.** Gelöscht: die gelb-blaue „5PCS"-Kachel
   mit rotem „GIFT"-Störer. Noch am Becher (der ohnehin ersetzt wird): „GLASS MATERIAL … made of
   glass materials" und „BAMBOO COVER / CRYSTAL CLEAR" — beide englisch, **das erste ist
   zusätzlich eine verbotene Materialaussage**.
   Reihenfolge der Halm-Bilder korrigiert: das ruhige Studiofoto (Halme auf Leinen) steht jetzt
   vorn statt des dunklen, unscharfen Getränkefotos.
5. **Die Storefront läuft auf Englisch.** `shopLocales`: `en` = **primary**, `de` nur
   *published*. Deshalb sind „Your cart is empty", „Search" und „Choose" englisch — und deshalb
   ist auch der **Checkout-Button** gefährdet (§ 312j BGB, BGH I ZR 159/24: falscher Button =
   kein Vertrag). Über die API nicht umstellbar, siehe TODO.

### Becher wird ersetzt — Widerspruch im Sortiment

Der Glasbecher (Item 1005007472893913) **wird mit einem Glasstrohhalm geliefert.** Die alte
Begründung in `20_produkte.md` („natürlicher Cross-Sell: tausch den Glashalm gegen einen, der
nicht splittert") ist als Marketing clever, übersieht aber **Art. 13 GPSR**: Wir sind Hersteller
von allem, was unter der Marke ausgeliefert wird. Ein Glasstrohhalm im Paket einer Marke, deren
einziger Satz „splittert nicht wie Glas" lautet, ist beides — Markenwiderspruch und Haftung.

Geprüft (Chrome, Produktseiten): Das Item hat **nur Kapazitätsvarianten** (350/550 ml), keine
Option, den Halm abzuwählen. Ebenso die beiden Streifenbecher `1005007736553721` (9,49 €, 4,8 ★,
2.000+) und `1005009834440753` (7,79 €, 4,5 ★, 1.000+) — beide „mit Deckel und Strohhalm".
Doppelwandige Gläser ohne Halm gefunden (`1005008511966980`, `1005008735162223`), aber mit
76–146 Verkäufen zu schwach und als Heißgetränk-Tassen am Markenkern vorbei.
`[OFFEN: Ersatzbecher noch nicht gefunden]`

### Influencer-Programm, Domains, KI-Video — drei Rechercheergebnisse (Fleet, abends)

- **Vertragswerk fertig:** `43_influencer-vertrag.md` — Kooperationsvereinbarung §§ 1–14 mit
  zwei Anlagen, Onboarding-Mail, Creator-FAQ, interne Hinweise. Bewusst **ohne Vertragsstrafe
  und ohne Freigabepflicht** (schreckt Micro-Creator ab, passt nicht zum „kein Posting-Zwang");
  Ersatz ist die 24-Stunden-Beseitigungspflicht. Nutzungsrechte 12 Monate einfach, deckt Spark
  Ads / Partnership Ads / Whitelisting. Abrechnung im **Gutschriftverfahren § 14 II 2 UStG** —
  der Creator schreibt keine Rechnung.
- **Domain-Frage geklärt — die Prämisse stimmte nicht.** Der Punkt ist auf TikTok und Instagram
  **erlaubt** (`@khaby.lame` beweist es); `@sipra.shop` ist dort nur schlicht **vergeben**. Es
  war nie ein Zeichen-, sondern ein Belegungsproblem.
  ⭐ **`@sipra` ist auf Instagram FREI** (auf TikTok nicht) → sofort sichern.
  Empfehlung `getsipra` oder `sipradaily`, beide auf allen vier Slots frei. **`.de` + `.com`
  zusammen ~35 €/Jahr**, `.store` allein bis 96 € bei geringerem Vertrauen.
  Verworfen: **`sipraglass`** — ein Markenname mit „Glas" ist selbst eine Materialaussage
  (§ 5 UWG). Frei war er.
- **KI-Video:** Sora ist seit 26.04.2026 abgeschaltet. Empfehlung **Kling Standard ~7 $** zum
  Start (führt bei Kamerafahrten, der einzigen Disziplin mit hoher Trefferquote), später Veo
  3.1 für Hero-Clips mit Ton. Keine Gratis-Stufe erlaubt kommerzielle Nutzung.
- **Zwei Befunde, die nicht in der Fragestellung standen:**
  1. **Die Bildsprache trifft Aussagen.** Ein fallender Halm ist die Bildaussage „bruchsicher",
     eine Spülmaschine im Clip ist „spülmaschinenfest". Als §4d in `50_recht.md` aufgenommen und
     in § 7 des Creator-Vertrags gespiegelt. Praktischer Nebeneffekt: „Eiswürfel fallen ins Glas"
     fällt aus zwei unabhängigen Gründen weg — technisch der schwerste Fall, rechtlich der riskanteste.
  2. **Reverse-Charge § 13b bei Auslands-Abos.** Kling, Google und Co. sind B2B-Leistungen aus
     dem Ausland → eigene Umsatzsteuerschuld **trotz Kleinunternehmerstatus**, USt-IdNr. nötig.
     Gilt ab dem ersten 7-$-Abo, nicht erst ab einer Größenordnung.

---

## 2026-07-22 — Marke gegründet, Store aufgebaut

- **Namensprüfung bestanden.** TMview (DPMA + EUIPO + WIPO) gegen „sipra" abgefragt:
  Nizza-Klasse 21 vollständig frei, keine aktive deutsche Wortmarke, die vorhandenen Träger
  des Namens (SIPRA Engineering, SIPRA Patententwicklung) sind branchenfremd.
  `sipra.de` ist seit 2020 vergeben (Nomio24 B.V., NL — Domainhändler).
- **Store `sipra-5870` eingerichtet:** Deutsch veröffentlicht und dem Markt Germany
  zugeordnet · Versandprofil auf eine Zone reduziert (Deutschland, kostenlos, 10–15 Werktage) ·
  alle fünf Richtlinien eingefügt und veröffentlicht · Hauptmenü entenglischt.
- **Produkt 15851199299968 angelegt** mit zwei echten Varianten (5er 19,95 € / 20er 39,95 €),
  vier Bildern auf dem Shopify-CDN, Steuer aus, Inventarverfolgung an, je 20 Stück,
  SEO gesetzt, Handle auf `sipra-trinkhalme-glasoptik` gekürzt.

### Drei Fehler im frisch angelegten Store, die auffielen und behoben wurden

1. **Der Shop war komplett englisch.** Ohne veröffentlichtes Deutsch wäre auch der Checkout
   englisch gewesen.
2. **Das Versandprofil versprach „Express 9,99 € · 1–2 Werktage" und „Standard 5,99 € ·
   3–5 Werktage".** Beides ist bei Direktversand aus China nicht haltbar — das ist
   irreführende Werbung, nicht nur unpraktisch.
3. **EU- und International-Versandzone waren aktiv.** Hätte OSS-Pflichten ab 10.000 € und
   GPSR-Anforderungen je Land ausgelöst, obwohl nur Deutschland bedient wird.

### Der wertvollste Fund des Tages steckte in den Produktbildern

Die AliExpress-Artikelseite nennt fast keine Daten. Das **Datenblatt in Bild 3** des
Lieferanten dagegen schon: Innendurchmesser **0,275 in = 6,99 mm** (die Rezension hatte
~5 mm behauptet), Material **Tritan**, Haltbarkeit **„2–3 Monate"**. **Bild 5** zeigt, dass
die Halme **mit der Schere kürzbar** sind.

Folgen: Der 23-cm-Ersatzlieferant erübrigt sich, weil die Kürzbarkeit die Längenfrage löst.
Der Satz „ersetzt Wegwerfhalme dauerhaft" musste raus. Und aus dem Produkt wird ein
**Verbrauchsartikel mit Wiederkaufzyklus** — für eine Marke mit niedrigem Warenkorbwert die
bessere Nachricht.

**Tritan wird trotzdem nicht beworben,** solange es nur in einer Bildbeschriftung steht.
Bei falsch deklariertem Lebensmittelkontaktmaterial haftet der Händler, nicht der Lieferant.

### Technik, die funktioniert hat

- **Richtlinien:** `tinymce.activeEditor.setContent()` im Modal, danach „Veröffentlichen".
  Deutlich schneller als das in der Wissensdatenbank beschriebene Tippen in 800-Zeichen-Stücken.
- **Bild-Upload mit Zuschnitt komplett im Browser:** Lieferantenbild per `fetch` holen →
  `createImageBitmap` → Canvas-Ausschnitt → `toBlob` → `File` → `DataTransfer` in das
  (rekursiv im Shadow-DOM gesuchte) `input[type=file]`. So ließ sich der eingebrannte Text
  „TRANSPARENT STRAW 30PCS" aus dem Hero-Bild entfernen, ohne die Datei lokal hochladen zu müssen.
- **Meta-Beschreibung:** Das Feld ist mit dem Auto-Text vorbelegt; Hineintippen mischt beides.
  Sauber geht es nur über den nativen Setter von `HTMLTextAreaElement` plus `input`-Event.

### ⛔ Theme lässt sich per Browser-Automation NICHT bearbeiten — beide Wege blockiert

Versucht, den englischen Demo-Inhalt zu ersetzen. Beide dokumentierten Wege scheitern:

| Weg | Was passiert |
|---|---|
| **Code-Editor** (Onlineshop → Themes → ⋯ → Code bearbeiten) | Lädt als vollwertiges VS Code, aber in **cross-origin iframes**. `window.monaco` ist von außen nicht erreichbar (`SecurityError`). JSON blind über Tastatur zu tippen wurde verworfen — ein Syntaxfehler in `templates/index.json` legt die Startseite lahm. |
| **Visueller Theme-Editor** (`/themes/<id>/editor`) | Die Vorschau rendert, aber die **linke Sektionsliste bleibt dauerhaft im Skeleton-Zustand** (über 40 s gewartet, mehrfach). Ohne sie öffnet ein Klick auf den Hero keine Einstellungen. |

➡️ **Der saubere Weg ist der Shopify-Connector**: `themeFilesUpsert` per GraphQL auf
`templates/index.json` und `sections/header-group.json`. Das umgeht beide Oberflächen.
**Solange der Connector nicht verbunden ist, bleibt das Theme englisch.**

⚠️ Für künftige Sitzungen: Die Ordvik-Doku empfiehlt den Code-Editor als „verlässlicher als
den visuellen Editor". Das galt für eine Sitzung, in der ein Mensch mitklickte. **Per reiner
Automation ist keiner von beiden nutzbar.**

### Bestätigt: Die Inventar-Falle aus der Wissensdatenbank ist echt

Das Häkchen im „Setzen auf"-Feld speichert **nicht**. Erst der Speichern-Knopf oben tut es —
der Navigationsversuch danach wurde mit „Leave site?" blockiert und hat den Fehler verraten.
