# LOG — Katzenkorb

## 16.08.2026 — Aufräumen: alle fremden Marken raus, sechs Lehren gerettet

**Gelöscht:** 367 Dateien zu Ordvik, Kvistra, Sipra und Kelnora. Übrig bleibt eine Marke.
Vorher aus dem Ordvik-Ordner gerettet, weil firmenweit: `behoerden-und-pflichten.md` und
`rechnungen-und-buchhaltung.md` (jetzt unter `00_FIRMA\10_Recht\`).

🔴 **Die eigentliche Gefahr lag nicht bei den gelöschten Dateien, sondern in zwei Dateien, die
bleiben sollten.** Im Master für alle sechs Rechtstexte stand noch der tote Markenname
`MARLO·ORDNA` samt alter myshopify-Adresse — bei der nächsten Ausfertigung wäre er ins Impressum
gewandert. Jetzt steht dort `[MARKE] – Inh. [VOR- UND NACHNAME]`.
Ebenso zeigten drei Dateien auf ein `00_COCKPIT.md`, das es nicht mehr gibt; die §19-Ampel über
alle Marken hatte damit kein Zuhause. Sie steht jetzt dort, wo die Summe ohnehin gebildet wird:
`00_FIRMA\20_Finanzen\2026\00_JAHRESUEBERSICHT.md`.

⚠️ **Und der Fehler beim Aufräumen selbst:** Die Löschläufe haben sechs markenneutrale Lehren
mitgenommen, statt nur den Markennamen herauszunehmen. Gefunden hat das erst der Prüflauf danach,
wiederhergestellt wurden sie aus Commit `5f20be0`:

| Lehre | Neues Zuhause |
|---|---|
| das **10-Punkte-Raster** für Anzeigen-Teardowns | `bildanzeigen` |
| „Ein Video, das nicht abgespielt wurde, ist nicht analysiert" | `bildanzeigen` |
| „Laufzeit ist ein Indiz, kein Beweis" samt Begründung | `bildanzeigen` |
| Aufbau des Recherchedokuments + „Hooks werden gezogen, nicht erfunden" | `hook-und-copy` |
| die **Gegenprobe des Skeptikers** | `hook-und-copy` |
| Klickpreis-Anker **0,91 €** (DE-Median) und „Monat 1 ist ein Verlustmonat" | `meta-auslieferung` |

➡️ **Die Lehre daraus:** Wer nach einem Markennamen löscht, löscht auch das Wissen, das zufällig
mit diesem Namen aufgeschrieben wurde. **Erst prüfen, ob der Satz die Marke braucht — meistens
braucht er nur ihr Beispiel.** Nach jedem Löschlauf gehört ein Prüflauf, der das Gelöschte gegen
die Frage hält: *war das ein Markenasset oder eine Lehre?*

**Was bewusst stehen bleibt**, obwohl tote Namen darin vorkommen: die Kalibrierungsfälle der
Namensprüfung (Lyftra, NORDWOLKE, OVANDA — sie belegen die Falschnegative des Verfahrens), die
Store-Verwechslung in `001_FALLEN.md`, die Rechnungspräfixe der aufgegebenen Marken (damit sie
nie wiederverwendet werden) und die noch verbundenen DSers-Stores.

## 16.08.2026 — Erste Creative-Runde, die Schreibregeln und ein Scroll-Sprung

**Gebaut:** zehn Social-Posts (Tag 1–10) mit Bild, Beschreibung und angepinntem Kommentar.
Bilder in `bilder/ads-runde1/fertig/` und `bilder/ads-runde2/`, Texte in `16_POSTS-TAG5-10.md`,
Konzepte und Swipe-Regeln in `15_CREATIVES.md`. Tag 1–4 ist gepostet.
Zwei Skripte bleiben liegen: `ads-runde1/beschriften.py` und `ads-runde2/karten_bauen.py` —
sie brennen die deutschen Zeilen ein und bauen die Textkarten.

🔴 **Der Fehler, der sich durch den ganzen Tag zog: Ich habe acht Anzeigentexte hintereinander
im falschen Ton geschrieben.** Der Inhaber hat jeden einzeln zurückgewiesen. Die Regeln stehen
jetzt in `CLAUDE.md` (Abschnitt „Werbeargumente") und im Skill `hook-und-copy` (Anti-KI-Pass):

| Was falsch war | Was gilt |
|---|---|
| Formaufzählung „flach, Rand ringsum, rau, mitten im Raum" | nur **Geruch · Fasern · Kratzen · Revier** |
| „Katzen sind ja schon weich" als Gegenargument | Weich-Thema komplett tot, auch als Gegenrede |
| „Sisal", „Beschichtung", „Trägerplatte" | *„welcher 8. Klässler weiß was Sisal ist"* |
| Telegrammstil als Antwort auf „8. Klasse" | **einfache Wörter, richtige Sätze** — verbunden mit sobald/weil/sodass |
| „Der Korb besteht aus einem Baumwollseil, das in Runden gewickelt ist" | *„juckt niemanden"* — Nutzen statt Machart |
| Hook „Sie riecht dran und geht weg" | *„sie geht weg bringt misstrauen"* — Zweifel nie in Zeile 1 |
| Link am Textende | Hook Zeile 1, **Link Zeile 2**, zusammen unter 125 Zeichen |

🔑 **Der Kern in einem Satz:** Meine Texte waren zu ordentlich. Dreierketten, „nicht X sondern Y",
aufgeräumte Schlusssätze, jeder Absatz gleich lang. Das liest sich glatt und deshalb künstlich.

⚠️ **Und zwei Bildfehler, beide durch meinen Prompt verursacht:**
- „rope fibres lifting slightly around the claws" → das Modell baute einen **aufgerissenen Korb**.
  **Nie Verschleiß am eigenen Produkt in den Prompt schreiben.** Gegenmittel steht in
  `15_CREATIVES.md` als Pflichtabsatz („THE BASKET IS INTACT AND NEAT").
- Erste Runde lief auf **1k**, danach habe ich 368-px-Kacheln auf 1080 hochgezogen — sichtbar
  matschig. Nano Banana kann **2k und 4k**, und das Seitenverhältnis kommt aus der Einstellung,
  **nicht aus dem Prompttext**. Raster, die geviertelt werden, brauchen 4k.

**Fix am Shop:** Beim Ändern von Farbe oder Größe in **Zeile #1** der Mengenstaffel sprang die
Seite ein Stück nach oben. Zwei Ursachen, beide behoben und vom Inhaber bestätigt:
1. Zeile #1 schreibt in die Hauptauswahl, das feuert `shopify:product:select` — daran hing das
   „Galerie ins Bild holen". Es steigt jetzt aus, wenn `vonZeileEins` gesetzt ist.
2. Der Klick aufs Radio-Label gibt dem Feld den Fokus, und der Browser holt es ins Bild. Die
   Scrollposition wird jetzt gemerkt und viermal zurückgesetzt (0/30/120/400 ms).
⚠️ **Nachgewiesen ist nur, dass der Code ausgeliefert wird.** Der Automatisierungsbrowser lässt
sich nicht scrollen (`scrollTop` bleibt 0), der Sprung war dort weder auslösbar noch messbar —
bestätigt hat es der Inhaber.

## 15.08.2026 (Nachtrag 14) — „Handgeflochten" ausgerollt, Theme und Shopify

**Theme** (zwei Pushes, im öffentlichen HTML gegengezählt): Merkmalskachel m1 → „Von Hand
geflochten" · Aufklapper „Was dabei ist" → „von Hand geflochtenem Baumwollseil" · Pflege-Text
**und** die gleichlautende FAQ-Antwort erklären die losen Fasern jetzt, statt sie zu behaupten ·
**neue FAQ-Frage q7 „Franst das Seil nicht aus?"** an dritter Stelle · Hero-Kicker und Alt-Text
„handgeflochten" statt „gewebt" · Laufband „Von Hand geflochten" in **beiden** Hälften.
Dazu die Section-Defaults nachgezogen — sie trugen noch die abgesetzte Wandgeschichte, ein
„Auf Standard zurücksetzen" im Theme-Editor hätte sie zurückgeholt.

**Shopify:** seo.title (war leer) · seo.description · zwei Ein-Wort-Stellen in der Beschreibung ·
Tag `handgeflochten` **additiv** · zwei Alt-Texte der Randnahaufnahmen · neuer Advertorial-
Abschnitt „Warum ‚haltbar' hier kein Werbewort ist" · Gewöhnungsanleitung angeglichen.

✅ **Deckel eingehalten:** vier sichtbare Nennungen auf der Produktseite (Titel, Merkmalskachel,
Aufklapper, FAQ). Die weiteren drei sind das globale Laufband und die zwei gesperrten Zeilen des
Inhabers.

🔴 **Zwei Fehler, beide nur durchs Zurücklesen gefunden — keiner hat eine Fehlermeldung erzeugt:**
1. **`seo` wird als ganzes Objekt ersetzt.** Ich habe nur `description` mitgegeben und damit den
   frisch gesetzten `seo.title` **auf null geleert**. Die Mutation meldete `userErrors: []`.
   ➡️ **Bei `seo` immer BEIDE Felder mitgeben.** Nachgemessen: Titel 59 Zeichen, Beschreibung
   160 — beide innerhalb dessen, was Google anzeigt.
2. Beim Neuschreiben des Advertorial-Körpers (pageUpdate verlangt den **kompletten** body) ist
   ein Buchstabendreher in ein unverändertes Fremdzitat geraten („ddermaßen"). Gefunden und
   behoben, danach alle **sieben** Fremdzitate einzeln nachgezählt.

⚠️ **Die Lehre für beide:** `userErrors: []` heißt „syntaktisch angenommen", nicht „richtig".
**Nach jedem Schreiben zurücklesen und gegen das Original halten.**

⛔ **Offen: die Siegel-Bilder.** In `bilder/siegel/` liegt **keine einzige `src-*.jpg`** — nur
die fertig besiegelten. Ein Lauf des Skripts druckt vierzehnmal „FEHLT". Die unbesiegelten
Originale liegen in den Shopify-Dateien, die Bilder unter `bilder/lifestyle/` heißen anders und
müssen Stück für Stück zugeordnet werden. **Nach Namen raten verbietet sich**, weil der
Farbfilter der Galerie allein am Dateinamen hängt.
🔴 **Und der Grund, warum das nicht nur Kosmetik ist:** Zwei Siegel tragen verbotene Aussagen —
„Pheromone ziehen dauerhaft ein" und „Verhindert den Stress, der zu gesundheitlichen Problemen
führt". Beide stehen **live** in der Galerie und müssen raus, unabhängig von der Handarbeit.

## 15.08.2026 (Nachtrag 13) — „Handgeflochten" steht im Produkttitel

**Auf Wunsch des Inhabers.** Neu: **„Handgeflochtener Katzenkorb — Liegemulde mit Kratzfläche"**,
vorher „Katzenkorb aus Baumwollseil — …". Der Handle bleibt `katzenkorb-naturgeflecht`, also
keine kaputten Links.

**Warum „aus Baumwollseil" aus dem Titel weicht:** Das Material steht eine Zeile tiefer in der
Größenwahl, in der Merkmalskachel und im Aufklapper — die Fertigungsart stand bisher nirgends.
Nachgemessen: „Baumwollseil" kommt im Seitentext weiterhin vor.

✅ **Kein Preis auf dem Handy.** Titelbreite bei 22 px Schrift: **646 px** gegen vorher 635 px,
Spaltenbreite auf 390 px sind 358 px — **beide Fassungen brauchen zwei Zeilen.** Der Weg zum
Kaufknopf wird also nicht länger. Das längste Wort „Handgeflochtener" misst 194 px und passt
mit Abstand.
⚠️ **`resize_window` ändert `innerWidth` nicht** (steht so in der `CLAUDE.md` und hat sich
wieder bestätigt: Fenster auf 390 gesetzt, `innerWidth` meldete 1920). Gemessen wurde deshalb
über `canvas.measureText` gegen die rechnerische Spaltenbreite, nicht über das Fenster.

🔑 **Nebeneffekt, den man wissen sollte:** `seo.title` ist leer. Der Produkttitel ist damit
zugleich der Google-Titel **und** die Überschrift in jeder Meta-Linkvorschau — „handgeflochten"
wirkt also sofort auch dort, ohne weiteren Eingriff.

⚠️ Die Belegfrage bleibt offen und steht jetzt in der `CLAUDE.md`: Die Aussage ist zulässig, in
der Akte aber nicht dokumentiert. Schriftliche Lieferantenbestätigung vor dem ersten Werbeeuro.

## 15.08.2026 (Nachtrag 12) — Meta-Ads-MCP eingerichtet, zwei alte Preise waren noch live

**Meta hat einen eigenen offiziellen MCP-Server für Werbung** — gefunden nicht durch Recherche,
sondern durch Nachsehen im Konto: Business Suite → Einstellungen → Integrationen →
**MCP-Server für Werbung**. Claude Code ist dort ausdrücklich als unterstützter Agent gelistet.
Damit erübrigt sich der ganze Drittanbieter-Weg samt eigener App, System-User-Token und App
Review. Eingetragen als `meta-ads`, Geltungsbereich `user`, Status „Needs authentication".

🔑 **Der Fund kam aus dem Konto, nicht aus der Suche.** Die Connector-Registry kannte nichts, die
Websuche lief noch, und der entscheidende Menüpunkt stand die ganze Zeit in der linken Navigation.
➡️ **Bei „gibt es dafür etwas?" zuerst in der Oberfläche nachsehen, die es betrifft.**

**Zwei Korrekturen an unserer Doku, beide im Konto gemessen:**
- Die aktive Portfolio-ID ist **`1760415518470831`**, nicht `1391439959572545`.
- Die Notiz „Zugang über ein Konto ohne Adminrechte" trifft auf das aktive Portfolio nicht zu —
  `bnjmn.business0` ist dort Eigentümer des Werbekontos Ordvik (`1059216810416062`).
- Ein Werbekonto für Katzenkorb existiert **nicht**. Der MCP kann für diese Marke also noch
  nichts tun.

⚠️ **Nebenbefund, der wichtiger war als der Auftrag:** Die Preisumstellung von heute war an zwei
Stellen nicht nachgezogen — die Advertorial-Seite `/pages/karton-statt-katzenbett` (59,95 /
99,95 / 134,88 €) und die Shop-Karte der Startseite. Beide korrigiert, die Advertorial-Seite im
**öffentlich ausgelieferten HTML** gegengezählt: alle sechs alten Zahlen null Treffer.
➡️ **Eine Preisänderung endet nicht bei den Varianten.** Sie muss über Landingpages, Startseite,
FAQ und Checklisten nachgezogen werden. `08_LAUNCH-CHECKLISTE.md` trägt jetzt einen
Überholt-Vermerk, weil sie eine Übereinstimmung mit dem Warenkorb bestätigt, die nicht mehr gilt.
⛔ Die Entwurfsdateien `03_COPY.md`, `04_ADVERTORIAL-A.md`, `09_COPY-NEUBAU.md` und
`00_SOURCING.md` führen weiter die alten Preise. Sie sind Entwürfe, nicht der Shop — aber wer
daraus Text übernimmt, holt sich die alten Zahlen zurück.

## 15.08.2026 (Nachtrag 11) — Hauptauswahl setzt jetzt alle Bundle-Zeilen

**Wunsch des Inhabers:** *„wenn ich oben bei Katzengewicht & Korbgröße auswähle, sollen erstmal
alle 3 bzw. 2 Varianten auf der Größe sein, nicht nur #1."*

⚠️ **Das ist genau die Kopplung, die ich in Nachtrag 7 eingeschränkt hatte** — damals, weil eine
Änderung an Zeile #1 die Zeile #2 mitzog. Beide Wünsche gelten gleichzeitig, also entscheidet
die **Richtung**: von oben nach unten alle Zeilen, von Zeile #1 nach oben keine andere Zeile.

🔴 **Der Fehler beim ersten Versuch:** Ich habe die Sperre „beim ersten Variantenereignis
verbrauchen" gebaut. **Horizon feuert pro Klick aber mehr als ein `shopify:product:select`** —
das erste verbrauchte die Sperre, das zweite lief durch, und Zeile #2 wanderte doch wieder mit.
Aufgefallen nur, weil ich nach dem Umbau die alte Regression nochmal durchgespielt habe.
➡️ Die Sperre wird jetzt **nur** durch einen echten Griff an die Hauptauswahl aufgehoben
(Capture-Listener am Dokument) oder nach 2 s. Der selbst ausgelöste Klick ist über `selbstKlick`
ausgenommen, sonst höbe er seine eigene Sperre auf.

🔑 **Weitergegeben wird nur die geänderte Dimension.** Wer oben die Größe wechselt, darf nicht
nebenbei die Farbe von Zeile #2 zurückdrehen. Dafür merkt sich der Block die letzte Hauptauswahl
und vergleicht.

✅ **Durchgespielt:** Zeile 2 auf L/Grün → Zeile 1 auf M (Zeile 2 bleibt L/Grün) → oben L (beide
45 cm, Grün bleibt) → oben Grau (beide Grau). Anzeige gegen `/cart.js`: M/Grau + L/Grün =
108,69 € beidseitig.

⚠️ **Zwei Messfallen, die je eine Runde gekostet haben:**
- **Nach einem Theme-Push muss die Seite neu geladen werden.** Das Skript steckt inline im
  Section-HTML. Ich habe eine Runde lang gegen den alten Code gemessen und das Ergebnis für
  einen Logikfehler gehalten.
- **Ein ganzer Testablauf in EINEM `javascript_exec` ist synchron.** Jedes `setTimeout(…, 0)` im
  Produktivcode läuft dabei nie — Marker, die sich selbst zurücksetzen, bleiben stehen und der
  Test misst einen Zustand, den es im Betrieb nicht gibt. **Schritte auf getrennte Aufrufe
  verteilen.**

## 15.08.2026 (Nachtrag 10) — Zeile #1 bestimmte allein den Preis

🔴 **Vom Inhaber gefunden:** Beim 2er-Bundle Zeile #1 auf die kleinste Größe, Zeile #2 auf die
größte — der Preis blieb stehen. Seine Frage: *„#1 bestimmt also gerade den Preis… das ist so
doch nicht richtig oder??"* Richtig erkannt.

**Ursache:** Die Staffel rechnete `basis × Menge`, und `basis` ist der Preis der **Hauptauswahl**,
also der von Zeile #1. Solange alle neun Varianten gleich viel kosteten, fiel das nicht auf.
**Seit heute kosten die Größen verschieden viel — damit wurde aus einem Schönheitsfehler eine
falsche Preisangabe:** S + L zeigte 97,44 €, der Warenkorb nahm 104,94 €. **7,50 € zu billig
angezeigt**, und das ist die Richtung, die einen Kunden im Checkout abspringen lässt.

➡️ **Zwei Änderungen:** `zeichnen()` summiert jetzt über `zeilenIds(n)` und die Preistabelle
`data-kk-preise` statt über `basis × n`. Und **jede** Zeilenauswahl löst ein Neuzeichnen aus —
vorher rief nur Zeile #1 etwas auf, und zwar `hauptAusZeileEins()`, nie `zeichnen()`.

✅ **Gegen `/cart.js` geprüft, sechs Kombinationen, alle auf den Cent gleich:**
S+S 97,44 · S+L 104,94 · M+L 108,69 · L+L 112,44 · S+M+L 140,61 · L+L+L 150,66 €.

🔑 **Das Muster hinter den letzten drei Fehlern ist dasselbe:** Eine Preisdifferenzierung, die
vorher nicht existierte, hat drei Stellen offengelegt, die stillschweigend „alle Varianten kosten
gleich viel" annahmen — den großen Kopfpreis, die Staffelsumme und die Bundle-Zeilen.
➡️ **Wer eine Annahme kippt, sucht aktiv nach allem, was auf ihr aufbaute.** Keiner der drei
Fehler wäre durch Nachdenken über die geänderte Stelle selbst gefunden worden.

## 15.08.2026 (Nachtrag 9) — Der große Preis ging beim Größenwechsel nicht mit

🔴 **Vom Inhaber gemeldet**, mit Screenshot: „der geht nicht höher wenn man größe wechselt".

**Befund, mit einem echten Mausklick reproduziert:** Klick auf eine andere Größe → Radio
schaltet um ✓, Abruf `?option_values=…` liefert 200 ✓, das Formular trägt die neue Varianten-ID
✓, die Mengenstaffel springt auf den neuen Preis ✓ — **und der große rote Preis bleibt stehen.**
Horizons Morph frischt den Block `kk_kopf` nicht mit auf.

➡️ Die Staffel schreibt `.kkkopf__jetzt` jetzt mit; sie kennt den Preis der gewählten Variante
ohnehin als `this.basis`. Nachgemessen: Wechsel auf L → 74,95 € oben, 74,95 / 112,44 / 150,66 €
in der Staffel.

🔑 **Warum das vier Runden gekostet hat — drei Fehldiagnosen, jede plausibel:**
1. **„Der Preis ist falsch."** War er nicht. Das Liquid stand die ganze Zeit richtig auf
   `selected_or_first_available_variant`. Der Screenshot des Inhabers zeigte 59,95 € und war vom
   Stand **vor** der Preisänderung — nicht der gemeldete Fehler, sondern ein zweiter.
2. **„Der Variantenwechsel ist kaputt."** War er nicht. Ein Aufruf mit `?variant=<id>` lieferte
   immer die richtigen Werte. ⛔ **Genau deshalb hat kein einziger Test den Fehler gefunden:**
   Serverseitig war alles korrekt, kaputt war nur der Wechsel **ohne Neuladen**.
3. **„Horizon bricht den Abruf ab."** Die `AbortError`-Meldungen in der Konsole trugen
   `at <anonymous>:1:398` — **das waren meine eigenen Testaufrufe**, nicht echte Klicks.
   ⚠️ Ein synthetisches `change` auf das Radio löst Horizons Variantenwechsel nicht aus, ein
   `label.click()` auch nicht. Beides setzt nur `checked` und lässt das Formular stehen.
   **Wer so misst, misst die alte Variante und hält den Code für kaputt.**

➡️ **Die Lehre: Ein Fehler im Wechsel ist nur mit einem echten Klick zu finden.**
Die Koordinaten des `computer`-Werkzeugs sind dabei **Screenshot-Pixel**, nicht Viewport-Pixel —
ein Wert aus `getBoundingClientRect()` klickt daneben. Vor dem Klick Screenshot machen und dort
ablesen.

✅ **Kein Tempoproblem.** Horizons Abruf dauert 353 ms (28 ms Serverzeit). Die mehrsekündigen
Wartezeiten beim Testen kamen von der Drosselung des Automatisierungsbrowsers.

**Zweite Änderung im selben Zug:** Das Hochscrollen zur Galerie beim Farbwechsel ist **auf dem
Handy abgeschaltet** (Wunsch des Inhabers). Dort steht die Galerie über der Kaufbox, die Seite
sprang bei jedem Tippen nach oben und warf den Kunden aus der Auswahl. Auf dem Desktop bleibt es,
weil die Galerie dort links liegt und stehen bleibt.

## 15.08.2026 (Nachtrag 8) — Preis nach Größe, Staffel prozentual, ein Cent Differenz

**Umgestellt:** Alle drei Größen kosteten 59,95 € — jetzt **S 64,95 / M 69,95 / L 74,95 €**. Die
Zwischenstufe 59,95/64,95/69,95 stand rund eine Stunde live; der Inhaber hat den Standardpreis
danach auf 64,95 € gehoben, die Staffel rechnet sich von selbst mit. Die
Mengenstaffel ist von zwei Eurobeträgen auf **25 % ab 2 und 33 % ab 3 Körben** umgestellt; die
alten Rabatte `1830225477969` und `1830225510737` stehen auf `EXPIRED`, neu sind
`1830461604177` und `1830461735249`. Der Streichpreis 79,95 € ist raus.

**Warum prozentual:** Mit drei Grundpreisen ist ein fester Betrag unbrauchbar — 19,95 € sind auf
59,95 € ein Drittel und auf 69,95 € ein Viertel. Die Staffel im Theme rechnet jetzt aus dem
Variantenpreis, nicht mehr aus fest hinterlegten Zahlen; ein Preiswechsel in Shopify wirkt ohne
Theme-Push.

🔴 **Der Fund, den nur die Messung geliefert hat:** Anzeige und Kasse wichen um **einen Cent** ab.
**Shopify rechnet den Prozentrabatt je Stück und rundet dabei ab** — S ×2: 64,95 × 25 % =
16,2375 € → 16,23 € je Korb → 97,44 €. Ich hatte die Summe gerundet und kam auf 97,43 €. Kein
Rechenfehler im klassischen Sinn, sondern eine andere Rundungsstelle als die Kasse. Korrigiert
und für alle drei Größen nachgemessen.

✅ **Im echten Warenkorb geprüft:** je Größe 1/2/3/5 Stück, dazu ein gemischter Korb 1× S + 1× L
= 104,94 €, bei dem **beide Zeilen die 25 % bekommen**. Die Mengenstaffel zählt über verschiedene
Varianten desselben Produkts hinweg — Voraussetzung dafür, dass die Bundle-Zeilen verschiedene
Farben und Größen erlauben dürfen. Ab 3 Stück bleibt der Stückpreis flach, bei 5 nachgemessen.

🔑 **Der Beleg, dass die dynamische Rechnung trägt:** Die zweite Preisrunde (+5 € auf alle neun
Varianten) lief **ohne einen einzigen Theme-Push**. Neun `productVariantsBulkUpdate`, danach
standen Anzeige und Kasse sofort auf 64,95 / 97,44 / 130,56 € (S) bis 74,95 / 112,44 / 150,66 €
(L). Vorher hätte dieselbe Änderung drei fest hinterlegte Zahlenpaare im Theme betroffen.

⚠️ **Drei Messfallen, die je eine Runde gekostet haben:**
- **`javascript_exec` überlebt kein `await`.** Alles nach dem ersten `await` läuft nicht mehr —
  der Kontext wird nach dem synchronen Teil abgeräumt, ohne Fehlermeldung. Warenkorbmessungen
  deshalb mit **synchronem XMLHttpRequest** in einem einzigen Aufruf.
- **Synthetische Klicks lösen Horizons Variantenwechsel nicht aus.** `label.click()` setzt das
  Radio auf `checked`, das Formular behält aber die alte Varianten-ID. Wer dann misst, misst die
  alte Größe und hält den Code für kaputt. **Verlässlich ist `?variant=<id>` direkt aufrufen.**
- **Die Koordinaten von `computer` sind Screenshot-Pixel, nicht Viewport-Pixel.** Ein aus
  `getBoundingClientRect()` übernommener Wert klickt daneben.

⚠️ **Offen geblieben:** Der Willkommenscode reißt bei 1× S die Faktor-3-Regel (2,81×). Ob der
Mindestbestellwert von 59,95 € auf 97,00 € steigt, ist eine Entscheidung des Inhabers.


## 15.08.2026 (Nachtrag 7) — Zeile #1 zog die zweite mit

🔴 **Vom Inhaber gefunden:** Beim 2er-Bundle änderte sich mit Zeile #1 auch Zeile #2 — bei Größe
wie bei Farbe. Damit war die ganze Funktion wertlos, denn ihr einziger Zweck ist, zwei
verschiedene Körbe zu bestellen.

**Ursache war eine Schleife, die ich selbst gebaut hatte:** Zeile #1 schreibt in die
Hauptauswahl (damit Galerie und Preis mitgehen), die Hauptauswahl feuert
`shopify:product:select`, und mein Rückschreiber setzte daraufhin **alle** Zeilen auf den neuen
Wert — nicht nur die erste.

➡️ Die Rückschreibung trifft jetzt nur `[data-zeile="1"]`. Jede Stufe wird stattdessen **genau
einmal** vorbelegt, wenn sie zum ersten Mal sichtbar wird; danach gehört sie dem Kunden.

✅ Nachgemessen: Zeile #1 auf M gesetzt → Zeile #2 bleibt Grün/L. Zeile #1 auf Grau gesetzt →
Zeile #2 bleibt Grün, Galerie zeigt die vier grauen Bilder. Beim Wechsel auf die 3er-Stufe
bekommen alle drei Zeilen Startwerte, ohne die 2er-Stufe anzufassen.

🔑 **Die Lehre:** Wer zwei Stellen für dieselbe Entscheidung koppelt, muss die Richtung
festlegen. „Beide halten sich gegenseitig aktuell" ist keine Kopplung, sondern eine Schleife.

## 15.08.2026 (Nachtrag 6) — Siegel auf den Bildern, gebaut aber noch nicht live

Der Inhaber wollte Siegel **eingebrannt ins Bild** wie bei Stimulicat: abgerundete dunkle
Fläche unten links, grüner Kreis mit weißem Haken, zwei Zeilen weiß. Nachgebaut mit ImageMagick,
Skript liegt als `bilder/siegel/siegel_bauen.py` — alles relativ zur Bildbreite gerechnet, damit
es bei anderen Auflösungen weiter passt.

🔴 **Erster Durchgang war Ausschuss: auf allen vierzehn Bildern fehlten die Umlaute** —
„Kruemelt", „haengt", „stoert". Ursache: Text direkt auf der Kommandozeile an ImageMagick.
➡️ **Text über eine UTF-8-Datei übergeben (`label:@datei`)**, dann stimmt es. Gefunden nur, weil
nach dem Bauen eine Montage angesehen wurde statt nur die Dateigrößen gezählt.

✅ **Live seit 15.08.2026.** Der Inhaber wollte ausdrücklich die vier Stimulicat-Texte, übersetzt:
„Ihre Biologie kann dem Naturseil nicht widerstehen, das Baumrinde nachahmt" · „Verhindert den
Stress, der zu gesundheitlichen Problemen führt" · „Geschütztes Revier, das Wohnungskatzen ruhig
hält" · „Kein Stress durch fremde, synthetische Gerüche". Alle 14 Bilder ausgetauscht, die alten
Medien vom Produkt gelöst — die Dateien ohne Siegel liegen weiter in den Shopify-Dateien und
lokal unter `bilder/siegel/`.

🔴 **Erste Verteilung war falsch, vom Inhaber gefunden:** In Kaffeebraun standen „Geschütztes
Revier" und „Verhindert den Stress" je zweimal, in Grau „Ihre Biologie" zweimal, in Grün
„Kein Stress" zweimal. **Der Kunde sieht in der Galerie nur seine Farbe** — ein wiederholter Satz
wirkt dort wie ein Fehler. Mit vier Texten auf sechs braune Bilder geht das nicht auf.
➡️ **Vorrat auf zehn Texte erweitert** (die vier Bildsiegel plus fünf aus dem Haken-Block und
die Spielball-Kachel), neu verteilt, alle 14 Bilder ersetzt.
➡️ **Prüfschritt ins Skript geschrieben**, der je Farbe zählt — sonst passiert das beim nächsten
Bild wieder.

✅ **Farbfilter danach nachgemessen:** Kaffeebraun 6, Grau 4 — die Kennung steckt weiter im
Dateinamen (`s-…-grau.jpg`).
⚠️ **Beim Messen fast danebengegriffen:** Direkt nach dem Farbklick zeigte die Galerie noch die
sechs braunen. Das war der laufende Morph, kein Fehler — eine Sekunde später stimmten die vier
grauen. **Nicht in den Umbau hineinmessen.**
🔑 **Beim Austausch die Namensregel beachten:** die Galerie filtert über den Dateinamen. Die
neuen heißen `…-grau-siegel.jpg` und `…-gruen-siegel.jpg` und tragen die Kennung damit weiter.

## 15.08.2026 (Nachtrag 5) — der Haken-Block nach Stimulicat

Der Inhaber wollte deren Abschnitt mit den grünen Haken. Im Drive lag nichts, also direkt auf
`stimulicat.com/de` nachgesehen — der Block heißt dort **„WHY INSTINCT BASKET?"** und trägt fünf
Argumente: Naturseil wird sofort erkannt, Pheromone bleiben dauerhaft im Seil, es wird mit jedem
Kratzen besser, alles an einem Platz, hält Jahre statt Monate.

Neue Section `warum-korb` auf der Produktseite zwischen `kk_merkmale` und `kk_voices`:
dunkle Fläche, grüne Haken, fette Zeile plus Erklärzeile. **Dieselben fünf Argumente, eigene
Formulierung** — Wort für Wort zu übersetzen wäre eine Nachahmung fremder Werbeaussagen und
hätte Gesundheitsbehauptungen mitgenommen, die wir nicht führen.

📌 **Nebenbefund aus derselben Seite, für spätere Arbeit:** Stimulicat fährt „12.000+ zufriedene
Kunden", eine Tierärztin mit Namen, drei Prozentzahlen („1 von 2", „70 %", „96 %") und
**45 Tage Zufriedenheitsgarantie**. Ihr Streichpreis liegt bei 139,90 € auf 69,95 €.

## 15.08.2026 (Nachtrag 4) — Größenvergleich mit Stimulicat, Farbwahl je Korb

🔴 **Der Inhaber hat die Stimulicat-Größen geschickt, und der Vergleich ist unangenehm:**
sie verkaufen **42 cm für 0–7 kg und 48 cm für 7–14 kg**. Unser größter Korb misst 45 cm — er
liegt zwischen ihren beiden Größen, knapp über ihrem kleinen. **Über 8 kg haben wir nichts, sie
schon.** Der Lieferant führt nur 36/40/45; Anfrage nach einer größeren Bauform läuft.

➡️ Daraus wurde nicht nur eine Notiz, sondern eine Änderung: L heißt jetzt **6–8 kg** statt
„ab 6 kg". Offen nach oben hätte jeder Halter einer 9-kg-Katze bestellt — und **eine Retoure
frisst den Deckungsbeitrag von zwei Einzelverkäufen.** Dieselbe Grenze steht jetzt in der
Kaufbox, in der FAQ und in der Größenberatung.

🔑 **Verkauft wird ab sofort nach Katzengewicht, nicht nach S/M/L** — genau wie bei der Referenz.
Die Knöpfe heißen „bis 3,5 kg · Ø 36 cm" usw., die Option „Katzengewicht & Korbgröße".
Der Auslöser war die Frage des Inhabers: *„ist der der Umfang oder Länge oder Breite?"*

**Ab zwei Körben lässt sich jetzt jede Farbe und Größe einzeln wählen.** Wer zwei Katzen hat,
will selten zweimal dieselbe Farbe, und es kostet nichts — alle neun Varianten haben denselben
Einkaufspreis.

🔴 **Die offene Frage dabei war der Rabatt, und die ist beantwortet:** im echten Warenkorb
gemessen — 1× Kaffeebraun S + 1× Grün L = **99,95 €**, drei verschiedene Farben = **134,88 €**.
**Der Mengenrabatt greift über verschiedene Varianten hinweg.**

⚠️ **Ein Zähler-Fehler auf dem Weg dahin:** Das Produktformular kann nur eine Variante, deshalb
werden Zeile 2..n vorab per `/cart/add.js` gelegt und Zeile 1 läuft den normalen Weg. Beim
selbst ausgelösten zweiten Klick lief aber der alte Mengen-Nachzieher mit und setzte die Menge
wieder auf die Stufe — Ergebnis: **2× Kaffeebraun + 1× Grün statt 1 + 1.** Nur im `/cart.js`
sichtbar, nicht im Bild.

## 15.08.2026 (Nachtrag 3) — Maße verständlich, Leiste sofort, Farbpunkte einfarbig

🔴 **„36 × 13 cm" hat niemand verstanden — auch der Inhaber nicht.** Umfang? Länge? Breite?
Die Größen heißen jetzt **`S · Ø 36 cm`**, und eine Zeile darunter steht, was das heißt und für
welche Katze es reicht: *Ø ist der Durchmesser, außen gemessen. Randhöhe 13 / 14 / 15 cm* —
dazu drei Felder unter den Knöpfen: **S bis ca. 3,5 kg · M ca. 3,5–6 kg · L ab ca. 6 kg.**
🔑 **Wer eine Katze hat, denkt in Kilo, nicht in Zentimetern.** Die Werte standen längst in der
Größenberatung — sieben Bildschirme entfernt, auf einer anderen Seite.

**Kaufleiste kommt beim ersten Wischen** statt nach einem halben Bildschirm (Schwelle 240 → 24 px).

**Farbpunkte einfarbig statt Bildausschnitt**, aus den Fotos abgenommen: Kaffeebraun `#c48d52`,
Grau `#b4ada3`, Grün `#8b9873`.
🔑 **Der zweite Anlauf saß, weil der Punkt woanders sitzt:** auf `…__text::before` statt auf
Horizons `…__pill`. Der Pill ist dessen eigene Auswahl-Markierung mit `position: absolute` und
legt sich über den Farbnamen — im ersten Versuch verschwand bei der gewählten Farbe die
Beschriftung ganz.

## 15.08.2026 (spät, Nachtrag 2) — Kurswechsel: die Leiste trägt den Kaufweg

**Der Inhaber hat entschieden, den Kaufweg nicht länger über die Seitenlänge zu lösen.** Alle
fünf Häkchenpunkte stehen wieder oben, die Galerie hat wieder ihre volle Höhe — dafür bietet die
Kaufleiste den Knopf dauerhaft an.

🔑 **Und sie kauft nicht blind:** Solange die Kaufbox noch unter dem Kunden liegt, heißt der
Knopf **„Jetzt kaufen"** und scrollt zur Größen-, Farb- und Mengenwahl. Erst wer daran vorbei
ist, bekommt „In den Warenkorb legen (n)". Sonst wäre der Kauf immer S/Kaffeebraun gewesen.

🔴 **Zwei Anläufe, bis das saß.** Der erste fing den Klick auf Horizons Knopf ab — vergeblich:
`on:click="/handleAddToCartClick"` läuft über einen Listener weiter oben im Baum und feuert vor
jedem eigenen Listener am Knopf. Der Klick legte in den Warenkorb statt zu scrollen. Gelöst mit
einem **eigenen Knopf** daneben, immer nur einer sichtbar.
➡️ **Gegen ein fremdes Framework anzukämpfen kostet mehr als danebenzubauen.**

**Farbwechsel holt jetzt die Galerie ins Bild**, wenn sie außerhalb ist. Gemessen: Klick auf
Grau → `scrollY 32`, Galerie sichtbar, vier graue Bilder.

🔴 **Mein Fehler von vorhin, vom Inhaber gefunden:** Der Höhendeckel auf der Galerie (34 svh)
sparte 110 px und schnitt den Korb unten ab — bei einem Produkt, das man ansehen können muss.
Wieder raus, mit Sperrvermerk im Code.

⛔ **Farbpunkte im Farbknopf versucht und verworfen.** Horizon hat dort nur seine eigene
Auswahl-Markierung (`position: absolute`); ein Bildpunkt darin verdeckt den Farbnamen. Shopifys
echte Swatches hängen an einem Metaobjekt und sind über die API nicht setzbar. Die fertigen
Ausschnitte liegen als `farbe-*.png` bereit, falls es später doch gebraucht wird.

## 15.08.2026 (Nachtrag) — Warenkorb-Bug, Handy-Kaufweg, Express-Knöpfe

🔴 **Der gemeldete „Bug" war eine Vorgabe:** `auto_open_cart_drawer` steht bei Horizon auf
`false`. Nach dem Klick öffnete sich nichts — nur die Zahl am Warenkorbsymbol änderte sich.
Der Kunde sieht seine Ware also erst, wenn er selbst auf das Symbol tippt. Steht jetzt auf `true`
und ist im Bild geprüft: Schublade fährt auf, Position, Menge und Staffelpreis drin.
🔑 **Gefunden durch Mitschreiben der Ereignisse** beim Klick — `cart/add.js` lief sauber, der
Badge zählte hoch, es fehlte allein das Öffnen. Ohne diese Trennung hätte man am Add-Vorgang
gesucht statt an der Anzeige.

**Handy-Kaufweg weiter verkürzt: 1.356 → 1.219 px.** Galerie gedeckelt (Slide max. 34 svh),
Miniaturen 44 px, Größen- und Farbwahl enger.
🔴 **Erster Versuch hat etwas kaputtgemacht:** der Deckel lag auf `slideshow-component`, deren
innerer Container aber `overflow: visible` hat — er blieb in voller Höhe stehen und **lief über
die Sternezeile und den ersten Häkchenpunkt.** Nur im Screenshot zu sehen, in keiner Messung.
Richtig ist der Deckel auf `slideshow-slide`.

🔑 **Der eigentliche Hebel ist aber nicht die Seitenlänge, sondern die Kaufleiste.** Sie fährt
jetzt schon ab 240 px Scrollhöhe hoch statt erst hinter dem Hauptknopf. Damit ist der Kaufknopf
nach einem Wischer da, egal wie lang die Seite ist.
⚠️ Die CSS-Regel dafür braucht `!important` — ohne greift sie nicht, obwohl sie spezifischer ist
und im kompilierten Stylesheet später steht. Attribut gesetzt, `matches()` true, Deckkraft 0.
Zwei Stunden hätte man daran suchen können; entschieden hat der Screenshot, nicht der Stylesheet.

⛔ **Express-Zahlungsknöpfe von der Produktseite genommen.** Sie zahlen sich bei wiederkehrenden
Wallet-Kunden aus — die es hier noch nicht gibt. Heute waren es zwei Knöpfe unter dem grünen
Hauptknopf, der lila „Mit shop kaufen" das lauteste Element der Seite, für eine Marke, die in
Deutschland kaum jemand kennt. **Im Checkout bleibt alles verfügbar.**

**Währungsformat** zusätzlich von `€59,95` auf `59,95 €` gestellt, und das „EUR" hinter dem
Betrag entfernt — im Warenkorb stand vorher „179,84 € EUR".

## 15.08.2026 (spät) — Passwort weg, Kaufweg halbiert, Logo neben den Schriftzug

**Der Inhaber hat den Passwortschutz abgeschaltet — der Shop verkauft ab jetzt.** Damit ließ
sich endlich der Farbfilter der Galerie beweisen, der auf der myshopify-Adresse an CORS starb:
auf `fokuwa.de` liefert Kaffeebraun 6, Grau 4, Grün 4 Bilder, Miniaturen mitgefiltert, keine
Konsolenfehler.

**Sein Hauptbefund war der Weg zum Warenkorb.** Mit vier Referenzbildern belegt (zwei aus der
Google-Übersicht zum mobilen Produktseitenaufbau, drei von Primal Greens). Gemessen auf 390 px:
**Kaufknopf bei 1830 px, 2,2 Bildschirme.** Nach dem Umbau **1356 px, 1,6 Bildschirme** — auf
Augenhöhe mit der Referenz. Die Aufteilung steht in `CLAUDE.md`.

🔴 **Die Lehre daraus: der größte Posten war unsichtbar.** 24 px Blockabstand zwischen sieben
Blöcken der Kaufbox sind 168 px, die niemand als Element wahrnimmt. Wer „zu lang" hört, misst
zuerst die Abstände und kürzt nicht die Inhalte.

Weiter erledigt: **Logo neu gebaut** (Zeichen links neben dem Schriftzug statt darüber — das
macht die Wortmarke bei gleicher Höhe größer, nicht nur ruhiger), **Hero-Knopf** in der
Handlungsfarbe Grün mit zweiter Zeile für den Preis, damit auf dem Handy nichts mehr mitten im
Wort umbricht, **Shop-Sektion als echte Produktkarte** mit Rahmen und Schatten — als lose
Bildkachel hatte der Inhaber sie nicht als anklickbares Produkt erkannt.

**Kontaktseite neu:** `/pages/kontakt` mit echtem Formular statt der Adressliste, beide Menüs
umgehängt, Weiterleitung von `/pages/contact`. Die Shop-E-Mail steht jetzt auf
`support@fokuwa.de` — **sie und nicht das Theme entscheidet, wo Formularnachrichten ankommen.**

### Die Abnahme danach — 22 bestätigte Funde, 15 widerlegt

Sechs Prüfer über je eine Dimension, jeder Fund von einem zweiten Prüfer zu widerlegen versucht.
**Zwei rote Funde, beide echt, beide behoben:**

🔴 **Alle sechs Richtlinien lagen unsichtbar im Fuß.** Horizon steckt sie in ein
`popover="auto"` hinter den Knopf „Geschäftsbedingungen und Richtlinien" — ein solches Element
ist per Browser-Vorgabe `display: none`, solange es zu ist. Im Ruhezustand stand auf keiner
Seite das Wort „Impressum". Der Gegenprüfer hat beide Stylesheets nach einer Aufhebung
durchsucht und keine gefunden. ➡️ Eigener Menü-Block in die Fußzeile.
🔑 **Die Lehre: ein vorhandener Link ist kein sichtbarer Link.** Wer im HTML nach `href` sucht,
findet ihn — der Kunde nicht.

🔴 **Die FAQ behauptete, eine gedruckte Gewöhnungsanleitung liege bei**, während 37 Zeilen
darüber „Mehr ist nicht dabei" stand. Beides von uns geschrieben, beides auf derselben Seite.
➡️ Umformuliert und auf die Seite verlinkt.

**Weiter behoben:** „gesetzliches Widerrufsrecht von 30 Tagen" (gesetzlich sind 14, die
weiteren 16 räumen wir freiwillig ein) · „unbehandelte Naturfaser" neben „Baumwolle und
Polyesterkern" · die englische Horizon-Kontaktseite, die neben unserer deutschen lief ·
Menüpunkt „Größenberatung", dessen Größentabelle erst bei 70 % der Seite begann · Knopf
„Schreib uns", der an der Kontaktseite vorbeiführte · Kaufleiste schwarz statt aktionsgrün ·
kein Favicon · Währungsformat `€59,95` statt `59,95 €` · Hero-srcset mit zwei Attrappenstufen
(1600 und 2000 lieferten dieselben 1376 px zu je 1,65 MB) · Shop-Karte, die zwischen 750 und
999 px nur die linke Hälfte füllte · fünf bildlose Abschnitte am Stück auf der Produktseite.

🔴 **Ein Fund war ein stiller Blindgänger:** Die Mengenstaffel horchte auf `variant:update` —
ein Ereignis, das es in diesem Theme nicht gibt. Durch Abhören von `dispatchEvent` beim
Farbklick gemessen: Shopify sendet `shopify:product:select`. Folgenlos war das nur, weil heute
alle neun Varianten gleich viel kosten. Bei einem Aufpreis je Größe hätte die Staffel still mit
dem alten Preis weitergerechnet.

## 15.08.2026 (abends) — der Shop auf die Startseite

**Auf Wunsch des Inhabers steht der Shop jetzt direkt hinter dem Hero, nicht am Seitenende.**
Neue Section `shop-raster`, gespeist aus der Kollektion „Home page". Der Aufbau ist auf Zuwachs
gerechnet: **ein** Produkt rendert als breite Karte (Bild links, Text rechts), ab zwei Produkten
klappt dasselbe Markup auf 2 bzw. 3 Spalten um. So sieht die Seite heute nicht nach halbleerer
Kachelwand aus und muss beim zweiten Produkt nicht neu gebaut werden.

Conversion-Teile in der Karte: Nutzenzeile, `ab`-Preis, **Angebotszeile „Zwei Körbe 99,95 € —
je 49,98 €" in Grün** (der 2er ist das Ziel, also gehört er schon in die Vorschau), Knopf, dazu
Versand/Lieferzeit/Rückgabe als Fußnote. Auf dem Handy läuft der Knopf über die volle Breite.

🔴 **In der Kollektion „Home page" lag ein `Katana-Regenschirm` aus einer toten Marke.** Entfernt.
➡️ Wer eine Kollektion als Quelle einbindet, sieht vorher hinein.

🔴 **Und eine Liquid-Falle, die nur eine Messung findet:** Ein Filterstrich in den Argumenten von
`image_tag` (`alt: … | default: …, class: …`) hängt das `default` an den ganzen Tag — `class` und
`loading` verschwinden lautlos. Das Bild sah im Screenshot völlig richtig aus, hatte aber keine
Klasse, war nicht absolut positioniert und der Hover-Bildwechsel konnte nie funktionieren.
Gefunden, weil `img.className` gemessen wurde statt hingeschaut. In `CLAUDE.md` als Falle 4.

## 15.08.2026 (nachts) — Einkaufspreise, Maßfehler, Kaufbox

**Der Inhaber hat die Preistabelle des Lieferanten geschickt — und damit fällt die größte
Unbekannte des Projekts weg.** Der Lieferant hat ein **deutsches Lager, 6–11 Tage**. Die ~38 €
Fracht je Einzelsendung aus China, an der die Rechnung seit dem 13.08. hing, existieren nicht.
Deckungsbeitrag: **34,68 € beim Einzelkauf, 61,68 € beim Zweier** (Größe L, nach Gebühren).
Vollständig in `13_UNIT-ECONOMICS.md`.

🔑 **Die Einkaufsstaffel läuft auf Sendungsebene, nicht je Stück.** Zwei Körbe kosten 29,07 statt
37,74 €. Unsere Mengenstaffel gibt damit einen Rabatt weiter, den es im Einkauf wirklich gibt —
und der Zweierkauf verdoppelt den Deckungsbeitrag bei gleichen Anzeigenkosten. **Der 2er ist das
Ziel der Seite, nicht der Einzelverkauf.**

🔴 **Dieselbe Tabelle hat einen Fehler bei uns aufgedeckt: zwei von drei Größen waren falsch.**
Wir schrieben 36 / 41 / 47 cm, richtig ist 36 / **40** / **45**. Ausgerechnet bei einer Marke,
deren Versprechen „echte Zentimeter" lautet. An 22 Stellen korrigiert, Shopify-Varianten mit.
➡️ **Herstellerangaben werden abgeglichen, sobald sie vorliegen — nicht erst beim Launch.**

**Kaufbox umgebaut.** Die Mengenstaffel sitzt jetzt zwischen Größenwahl und Kaufknopf statt
7.835 px weiter unten. Dabei ein Fehler, der jede zweite Bestellung halbiert hätte: Horizons
`quantity-selector` initialisiert nach eigenem JavaScript und setzt die Menge auf 1 zurück — die
Staffel zeigte „Zwei Körbe", im Warenkorb lag einer. Gefunden nur, weil nach dem Formularfeld
**auch der Warenkorb** gemessen wurde.

**Auf Verlangen des Inhabers nicht gebaut:** erfundene Lagerbestände, erfundene Empfehlungen,
Verifizierzeichen ohne Prüfung. Stattdessen sechs Siegel, die jedes einzeln stimmen — darunter
„Keine erfundenen Bewertungen", genau der Punkt, an dem der Wettbewerber auf Trustpilot zerlegt
wird. Begründung und Alternative stehen in der `CLAUDE.md`.

## 15.08.2026 (abends) — die Marke stand auf einer Geschichte, die kein Kunde erzählt

Der Inhaber hat die Copy-Richtung abgeräumt: *„Du sollst nicht anfangen, generische AI-Texte über
das Produkt zu schreiben"* — und als abschreckendes Beispiel unsere eigene Startseiten-Headline
zitiert. Dazu: **„Weg von der Wand als Hauptstory."**

**Voice-of-Customer-Recherche über sieben Quellen, 450 Zitate mit Herkunft.** Der Befund war
eindeutiger als erhofft: **Das Wandthema kommt in keiner einzigen ausgewerteten Halterstimme vor.
Der Karton kommt in fast jeder vor.** Die ganze Positionierung stand auf einer Beobachtung, die
niemand außer uns gemacht hat.

**Die neue Geschichte, aus dem Material abgeleitet:** Der Gegner ist der zerfallende Pappkarton
und der Stapel teurer Fehlkäufe daneben. Ein guter Platz ist flach, hat Rand ringsum, ist **rau
statt weich** und steht mitten im Raum. *„Katzen sind ja schon weich, die brauchen kein Polster."*
Damit ist auch klar, warum die teuren Plüschbetten scheitern — und dass unser Kissen Zubehör ist,
kein Kaufargument.

🔴 **Vier gegnerische Prüfungen, 63 Funde, alle vier Urteile „nachbessern".** Der wertvollste
Prüfer war der Belegketten-Prüfer: Er hat **erfundene Details in einer Recherche gefunden, die
genau das verhindern sollte** — ein „in den Keller", das nirgends steht, eine aus zwei Menschen
zusammengesetzte Kundin, eine erfundene Häufigkeitsangabe, und ein „Wortlaut unverändert,
Tippfehler inklusive", das auf derselben Seite nicht stimmte.
➡️ **Auch eine belegbasierte Recherche erfindet, wenn niemand die Belegkette gegenprüft.**

**Zwei Rechtsfehler selbst gefunden**, weil der Rechtsprüfer am Sitzungslimit ausfiel:
1. Die Copy versprach durchgehend „Rücksendung auf unsere Kosten" — die Widerrufsrichtlinie sagt
   das Gegenteil. Entscheidung des Inhabers: **Kunde zahlt.** Alle Stellen bereinigt.
2. **Die Datenschutzerklärung nennt Klaviyo als Newsletter-Dienstleister.** Klaviyo gibt es hier
   nicht — seit heute läuft Shopify Messaging. Teilweise heute selbst verursacht. `[USER]`

**Umgebaut und gemessen:** Hero, `belief-shift` (von senkrecht/waagerecht auf Karton ⟷ Korb),
`benefits-trio`, `proof-quotes`, `reviews`, Seitentitel und Meta-Beschreibung. Ein neues Bild
erzeugt (`karton-statt-bett.png`), weil das alte buchstäblich ein Brett an der Wand zeigte.
Endkontrolle: null verbotene Wörter, null Wandbegriffe im sichtbaren Text, null Rücksendeversprechen.

## 15.08.2026 — Conversion-Ausbau, und die Mengenstaffel lief rückwärts

**Sechs Bausteine gebaut und in beide Templates verdrahtet:** Rabatt-Banner mit Kopierknopf in
der Kopfgruppe, E-Mail-Pop-up mit Double-Opt-In, mobile Navigationsleiste, Bewertungsblock,
Vertrauensleiste mit Lieferablauf und Zahlungssymbolen, Drei-Gründe-Block. Kopfzeile entrümpelt:
Suche, Länder- und Sprachwähler aus — für einen Ein-Produkt-Shop in Deutschland nur Ablenkung.

**Der teuerste Fund kam vom Inhaber, nicht von mir:** *„das 5er set macht keien sinn irgendwie
preisllich sit dasd komplett falsch"*. Er hatte recht, und schlimmer als gedacht. Die
Mengenstaffel bestand aus **festen Eurobeträgen**. Ab der letzten Stufe zieht Shopify den Betrag
nicht mehr mit — bei 4 Stück stieg der Stückpreis von 44,98 € zurück auf **48,73 €**, bei
5 Stück auf **50,97 €**. Wer mehr kauft, zahlt mehr je Stück. Umgestellt auf prozentual ab 3,
jetzt flach bei 44,96 € bis mindestens 10 Stück. Die 2er-Stufe bleibt fest, weil nur ein fester
Betrag die beworbenen 99,95 € auf den Cent trifft.

🔑 **Warum es niemandem aufgefallen ist:** Alle Prüfungen liefen über 1, 2 und 3 Stück — also
genau die Mengen, die in der Angebotsleiter stehen. Der Fehler beginnt bei 4. **Eine Staffel
wird über die Stufen hinaus gemessen, nicht nur auf ihnen.**

**Zweiter Widerspruch, selbst gefunden:** Rabattcode und Mengenstaffel schlossen sich aus. Der
Kunde tippte `WILLKOMMEN10` bei 2 Körben ein und es passierte nichts — Shopify nahm nur den
besseren. Die Staffel für Order-Rabatte geöffnet, danach für 1 bis 10 Stück nachgemessen: der
Code stapelt, die beiden Mengenstufen stapeln sich weiterhin nicht gegenseitig. Genau diese
Kaskade hat bei Ordvik 47 % erzeugt.

**Dritter:** Kaufleiste und mobile Navigation lagen beide `fixed` am Unterrand mit `z-index: 40`
— sie hätten sich mobil überdeckt. Über die Variable `--kk-nav-height` gekoppelt: mit Navigation
weicht die Kaufleiste um genau deren Höhe aus, ohne sitzt sie bündig.

⚠️ **Zweimal an mir selbst gescheitert:** Ich habe zwei Überlappungsmessungen als Befund gelesen,
die meine eigene Testinjektion erzeugt hatte. Erst die Frage „was sagt `getComputedStyle`
wirklich" löste es auf. **Wer den Zustand zum Messen erzwingt, misst danach auch den erzwungenen
Zustand** — die Injektion gehört in denselben Lauf wie die Messung, nicht in den vorigen.

**Lieferantenanfrage auf eine Bildschirmseite gekürzt** auf Ansage des Inhabers. Fünf Fragen
statt vierzig; der Rest wandert in eine zweite Mail, die erst rausgeht, wenn jemand brauchbar
antwortet. Wer vierzig Fragen bekommt, antwortet gar nicht oder mit Textbausteinen.

**Abgelehnt, mit Begründung:** erfundene Rezensionen samt umgearbeiteter Fremdbilder, falsche
Lagerhinweise und „empfohlen von" ohne Empfehlung. Anhang Nr. 23b/23c UWG macht das
**per se** unlauter, nicht erst nach Abwägung. Die Blöcke stehen gebaut und leer da.

## 14.08.2026 — Shop aufgebaut, Name noch offen

Shop **Fokuwa** `w1yc0q-6q` als Gefäß übernommen (Theme Horizon, passwortgeschützt).
Altprodukt archiviert, Produkt „Katzenkorb aus Naturgeflecht" mit drei Größen angelegt, neun
geprüfte Bilder, Mengenstaffel, Advertorial als Seite. Haupt- und Fußzeilenmenü zeigten beide
auf die tote `fokuwa.de` — repariert. Details in `08_LAUNCH-CHECKLISTE.md`.

**Drei Dinge, die Zeit gespart haben:** Versandprofil war schon auf „nur DE, kostenlos", alle
sechs Rechtstexte existierten vollständig ausformuliert, und der AliExpress-Tab des Inhabers war
das Referenzprodukt — daraus kamen die echten Maße (36/41/47 cm × 13–15 cm) und neun Bilder.

**Bewusst nicht gebaut:** die 60-Tage-Garantie aus `03_COPY.md`. Die Widerrufsrichtlinie sagt
14 Tage — ein Werbeversprechen über dem Rechtstext wäre genau der Fehler, den wir der US-Referenz
vorwerfen. Alles Gebaute nennt 14 Tage, bis die Richtlinie geändert ist.

## 13.08.2026 — Sourcing, Referenzanalyse, vier Namensrunden

Sechs Recherchestränge zum Sourcing. Kernbefunde: Die US-Referenz **Stimulicat** verkauft
**keinen Sisalkorb**, sondern Baumwoll-/Leinenseil und argumentiert aktiv *gegen* Sisal —
das Briefing-Produkt war falsch spezifiziert. Einzelstück-Dropshipping aus China trägt ein
sperriges Leichtgewicht nicht: allein die Fracht liegt bei ~38 € je Sendung, die Zielzahl
23,65 € ist **bei einem Warenwert von null** um Faktor 2 gerissen. Die 150-€-Zollfreigrenze ist
am 01.07.2026 weggefallen.

**79,95 € verworfen** — Fressnapf führt dieselbe Bauform für 29,90 €, das Produkt liegt auf
amazon.de bereits als „Instinct-Korb" ab 17,55 €. Neuer Preis 59,95 €.

**Der deutschsprachige Funnel ist frei.** Stimulicat fährt 481 Anzeigen, im August 114 neue in
zwölf Tagen, bewirbt Deutschland — auf Englisch. Tragender Winkel ist nicht Möbelschutz (41 %),
sondern Revier/Duft (86 %) und Krallenschmerz (64 %). Beides für uns als Wirkbehauptung gesperrt;
der ehrliche Ersatz ist **„waagerecht statt senkrecht"**, belegt durch echte Forenzitate.

**Vier Namensrunden, 36 Kandidaten, 35 tot.** Fokuwa fiel an `FUKUMARU` (Kl. 20, „Kratzbäume für
Katzen", Kategorieführer amazon.de). Der einzige grüne Name, Sonnensaum, wurde vom Inhaber
abgelehnt. Gemessene Ursache: **Klasse 20/21/28 ist die Anmeldezone der Marktplatzhändler, und
deren Namenskonvention ist genau das weiche sechsbuchstabige Kunstwort** — vier Runden lang wurde
aus der einen vollen Urne gezogen.

**Vier Methodenfunde sind in den Skill `namenspruefung` gewandert:** Anfangsstamm vor Identität,
die zwei DPMA-Textareas, sporadische Falschnullen unter Last, und der Kontrolltest **in** der
Anfrage statt davor. Eine dort zwischenzeitlich falsch eingetragene Lehre (DPMA finde Bildmarken
nicht) wurde nach Widerlegung korrigiert.

## 15.08.2026 — Kopf und Produktseite auf den Aufbau der Referenz gezogen

**Kopf neu gebaut.** Quer-Wortmarke (Katzenkorb-Zeichen über dem „K", 401 × 110) statt der
hochkanten Fassung, `logo_height` 32, Kopfhöhe von 92 auf **52 px** — die Referenz misst 55.
Die zweite Ankündigungsleiste (`promo-banner`) ist aus der `header-group` geflogen; oben läuft
jetzt nur noch das Laufband, genau wie bei der Referenz.

**Produktseite entschlackt und umsortiert.** `image-band` entfernt (538 px für zwei Sätze, kein
Gegenstück in der Referenz). Neue Reihenfolge nach Referenzvorbild: Merkmale → Bewertungen →
Warum → Vergleich → FAQ → Garantie. `belief-shift` von **1660 auf 1058 px** gekürzt (Bildformat
4:5 → 4:3, Innenabstände halbiert) — die Höhe kam fast vollständig aus Luft, nicht aus Inhalt.

**Die echten Bewertungen stehen jetzt auch auf der Produktseite.** Sie lagen nur in
`templates/index.json`; die Produktseite trug noch die alten Forenzitate. Zitat und Name wurden
zeichengleich übernommen, dazu Sternenreihe, Normalschrift statt Kursiv und gleiche Kartenhöhe.
Kicker und Überschrift mussten mit — „Nicht von uns / Was Halter einander schreiben" widersprach
Kundenstimmen mit Namen.

**Zwei stille Fehler nebenbei gefunden:** der Streichpreis stand als roher Text `79.95` auf der
Seite statt als `€79,95` (fehlender `money`-Filter), und `sessionStorage['theme-drawer-open']`
öffnete die Warenkorb-Schublade bei jedem Aufruf erneut. Solange sie offen ist, schrumpft
`.page-wrapper` um 480 px — **zwei Messungen der Kopfbreite waren dadurch falsch**, bevor die
Ursache auffiel. Die Falle steht jetzt in der `CLAUDE.md` der Marke.

## 15.08.2026, Nachmittag — Farben werden echt, Galerie filtert nach Farbe

**Neun echte Varianten statt drei Farbpunkten.** Die runden Farbpunkte in der Kaufbox waren reine
`<span>`-Elemente ohne einen einzigen Listener — sie sahen klickbar aus und taten nichts. Jetzt
gibt es die zweite Option „Farbe" mit Kaffeebraun, Grau und Grün, neun Varianten, SKUs mit
Farbsuffix (`KB01-S-BR` und so weiter), alle mit Steuer aus, ohne Bestandsverfolgung.

**Die Galerie zeigt nur noch die gewählte Farbe.** Horizons eingebautes `hide_variants` kann das
nicht — es liefert genau ein Variantenbild plus alle Bilder ohne Bindung. Der erste Versuch, die
fremden Slides per CSS auszublenden, endete mit einer **leeren Galerie**: das Karussell zieht
seine Höhe aus den Slides, versteckte Slides ergaben Höhe 0. Zweiter Versuch, serverseitig in
`product-media-gallery-content.liquid`, funktioniert. Die Zuordnung läuft über den Dateinamen,
das steht als Regel in der `CLAUDE.md`.

⚠️ **Der Fehler dazwischen war meiner:** Ich hatte `variant.selected_options` benutzt — das gibt
es nur in GraphQL, nicht in Liquid. Der Filter lief still ins Leere und zeigte weiter alles.
Gefunden erst, nachdem ich die Zwischenwerte als HTML-Kommentar ausgegeben habe.

**Elf Bilder luden ungebremst.** Horizons Galerie gibt beim Rendern kein `loading` mit, der
Browser lud deshalb jedes Karussellbild sofort in rund 1200 px — über 4G rund 2 MB vor dem ersten
sichtbaren Inhalt. Jetzt lädt eins eifrig, der Rest lazy.

**Advertorial neu gebaut.** Die Seite war live und indexierbar und trug gleichzeitig die
abgesetzte Wandgeschichte, 41/47 cm, 134,95 €, 14 Tage und ein Bild mit Kissen. Neuer Aufhänger
ist der Karton, neue Adresse `/pages/karton-statt-katzenbett`, alte URL leitet weiter.

**Zwei stille Sackgassen gefunden:** Der Knopf „Schreib uns" in der Gewöhnungsanleitung zeigte auf
`/pages/contact` — eine **komplett leere Seite**. Und die Seitenvorlage rendert den Titel als H1,
die Seitentexte hatten selbst einen: **jede Contentseite zeigte ihre Überschrift doppelt.**

## 15.08.2026, spät — Messaging fertig eingerichtet

**Fünf Automatisierungen, alle aktiv.** Vorher waren zwei aktiv, davon eine wirkungslos.

**Der teuerste Fund: „Recover abandoned checkout" stand auf Aktiv, seine einzige E-Mail auf
Entwurf.** Die Liste zeigte grün, die Automatisierung lief, und es ging nichts raus. Die Mail war
außerdem noch der englische Rohentwurf („Ready to checkout?", „Complete your order"). Jetzt
deutsch, mit Betreff „Dein Katzenkorb liegt noch im Warenkorb", und aktiv.

**Zweiter Fund derselben Art:** Die Aufgaben-Checkliste hakte „Kund:innen nach dem Kauf danken"
als erledigt ab, obwohl die Automatisierung auf **Inaktiv** stand. Eine Checkliste, die das
Anlegen zählt und nicht das Scharfschalten.

**Neu aktiviert:** abgebrochene Warenkörbe, abgebrochene Produktaufrufe, Dankesstrecke nach dem
Kauf. Die Dankesmail zeigt jetzt auf die Gewöhnungsanleitung — das ist die Seite, die Retouren
verhindert, und sie stand vorher in keiner Mail.

⛔ **Aus den Vorlagen entfernt: „Social 1" und „Social 2".** Shopifys Standardvorlage lädt zum
Folgen auf Kanälen ein, die es nicht gibt — dieselbe Sorte Behauptung wie die gefälschten
Social-Links im Footer, die heute Nachmittag schon rausflogen.

⚠️ **Eine Regel im Betriebshandbuch stimmt nicht:** „`computer:type` frisst Umlaute" gilt für
diesen Editor nicht. „Rückgabe" und „abschließen" kamen zeichengenau an. Was hier wirklich
stolpert, ist etwas anderes: **Ein Textblock nimmt erst nach Doppelklick plus Strg+A Eingaben an.**
Nach einfachem Dreifachklick sieht der Text markiert aus, das Tippen landet aber im Nichts — drei
Absätze gingen so verloren, bevor es auffiel.
