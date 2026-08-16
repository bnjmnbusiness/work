# 001 · FALLEN & LEHREN

*Angelegt 2026-08-02 · Zurück zu [[000_START]]*

> **Wozu diese Notiz:** Diese Fallen haben alle schon einmal Zeit oder Geld gekostet. Sie stehen
> verstreut in LOG-Dateien mit über 2.600 Zeilen — dort findet sie niemand, wenn er sie braucht.
> Hier sind sie einen Klick entfernt.
>
> **Das Muster, das fast alle teilen:** Sie melden keinen Fehler. Die Seite lädt, der Toast ist
> grün, die Trefferliste sieht sauber aus. Nur das Ergebnis ist falsch. Deshalb hilft hier kein
> Aufpassen, sondern nur Wissen.

## 🤖 Dieselben Fallen kennt der Assistent jetzt automatisch

Seit dem 02.08.2026 stehen sie zusätzlich in **Skills**, die sich beim passenden Thema von selbst
laden — diese Notiz ist die Fassung für dich, die Skills sind die für Claude:

| Thema | Skill |
|---|---|
| Website, Produktseite, Warenkorb, Deploy | `website-bauen` |
| Shopify-Admin, DSers, Produkte, Richtlinien | `shopify-handgriffe` |
| Markennamen prüfen | `namenspruefung` |
| Produktbilder, Freistellen, WebP | `bilder-freistellen` |

➡️ **Findest du eine neue Falle, sag es** — dann kommt sie hier **und** in den passenden Skill.
Nur so wirkt sie beim nächsten Mal, ohne dass jemand daran denken muss.

---

## 🏛 Register und Recht

### Der DPMA-Platzhalter ist `?`, nicht `*`
`marke="Nordwol*"` → **0 Treffer, keine Fehlermeldung.** `marke="Nordwol?"` → **7 Treffer**,
darunter die Sperrmarke, die den Namen NORDWOLKE getötet hat.

⚠️ **Und die Falle in der Falle:** Ein Kontrolltest mit einem beliebigen Wort beweist nichts.
`Nordwind*` lieferte 46 Treffer und täuschte damit vor, das Sternchen funktioniere.
➡️ **Immer mit einem Wort gegentesten, von dem die Treffer bekannt sind.** Ohne diese Kalibrierung
ist „0 Treffer" kein Befund, sondern nur ein leeres Feld.

### Der DPMA-Trefferlisten-Deep-Link führt seine Suche nicht aus
`…/trefferliste?queryString=…` meldet ohne Sitzung „Session abgelaufen" — **mit** Sitzung liefert
er das Ergebnis der **vorherigen** Suche. Das ist gefährlicher, weil es plausibel aussieht.
➡️ Nur über das Formular recherchieren und die Zeile „Suchanfrage:" gegenlesen.

### Identität prüfen reicht nie — Kollisionen laufen über Ähnlichkeit
Drei Namen sind daran gescheitert, **alle drei waren als Wort frei**:

| Name | 0 Treffer? | Gestorben an |
|---|---|---|
| Lyftra | ja, weltweit | `EUTM 019340040 „LIFTA"` — „Bags; Backpacks" im Wortlaut |
| NORDWOLKE | ja, weltweit | `DE 30 2016 018983 „Nordwolle"` — ein Buchstabe, „Hoodies" im Wortlaut |
| OVANDA | nein | identische Unionsmarke Kl. 28 + **laufende DE-Anmeldung** Kl. 24 |

➡️ Identität **ohne** Klassenfilter suchen, Ähnlichkeit **in** den Zielklassen mit Platzhaltern
**im** Wort. Und: „Anmeldung eingegangen" ist kein toter Treffer, sondern ein künftiges älteres Recht.

### Eine eigene Markenanmeldung schützt nicht vor älteren Rechten
Das DPMA prüft nur **absolute** Schutzhindernisse, keine fremden Rechte. Eine Eintragung ist kein
Freibrief. Dazu: **Unternehmenskennzeichen** (§ 5 MarkenG) entstehen durch bloße Benutzung, ohne
Register — kein Registerauszug findet sie.

### LUCID: das Suchfeld „Markenname" liefert falsche Negative
Suche über den **Markennamen** → **keine Daten**. Über den **Unternehmensnamen** gefunden:
Registrierung vorhanden, die Marke war die ganze Zeit eingetragen.
➡️ **Immer über den Unternehmensnamen suchen.**

📄 Quelle: [[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]] · Skill `namenspruefung`

---

## 🛒 Shopify

### ⛔ „Push to Shopify" in DSers — der teuerste Klick im ganzen System
Am 13.07.2026 hat ein manueller Push **die Preise auf Einkaufspreise gesetzt und alle
Varianten-IDs neu vergeben**. Neue IDs heißt: Jeder Kaufknopf auf der eigenen Website zeigt auf
eine tote ID. **Niemand kann mehr kaufen, und die Seite sieht dabei normal aus.**

### Eine zweite Preisquelle neben Shopify ist ein Preisangaben-Problem
Bis zum 07.08.2026 lief das Frontend als eigengebaute statische Seite auf Netlify: Preise, Namen,
Bilder und Varianten-IDs standen **von Hand** in der Seite, Shopify machte nur Warenkorb und
Kasse. Eine Preisänderung in Shopify hieß, die Website zeigte weiter den alten Preis — nicht nur
Vertrauensverlust, sondern ein Verstoß gegen die Preisangabenpflicht.
➡️ **Die Lehre bleibt, auch wenn der Aufbau weg ist: nie zwei Stellen, an denen ein Preis steht.**
Seit dem 07.08.2026 ist das gelöst, weil die eigene Seite aufgegeben wurde — **Shopify ist das
Frontend**, und dort steht der Preis nur einmal. Netlify ist gekündigt, das Konto gelöscht.

### Ein Store mit zwei Namen kostet fast den Store
`pnucva-jn` heißt im Admin **NORDWOLKE**, lief in der Doku aber als **Mysvik**. Als die Marke
Mysvik eingestellt wurde, stand die **Kündigung des Shopify-Plans** schon offen — gestoppt im
letzten Moment.
➡️ **Vor jeder Aktion an einem Store: Handle UND Anzeigename gegen die Absicht prüfen.** Nie den
Namen aus der Doku genügen lassen.

### Bestandsverfolgung ist ein stiller Verkaufsstopp
Mit Verfolgung schaltet Shopify nach dem gesetzten Bestand still auf „ausverkauft" — obwohl
beliebig nachbestellt werden kann. **Neue Produkte sofort ohne Verfolgung anlegen.**

### 🔴 Gastzugang: „alles abwählen" wählt die Apps NICHT ab
Ein Supplier fragte Zugriff auf einen Store an — angefragt war **praktisch Vollzugriff**:
Produkte 11/11, Kunden 15/15, Einstellungen 12/14, Finanzen, App-Entwicklung, dazu **„Apps
verwalten und installieren"** und **„App-Gebühren genehmigen"** mit allen sechs Apps, DSers dabei.

Zwei Fallen dabei, beide belegt:
1. **Der Haken „Alle Berechtigungen auswählen" abzuwählen lässt den Apps-Block angehakt.** Wer nur
   oben klickt und annimmt, vergibt App-Installation und App-Gebühren — unsichtbar, weil man dafür
   ganz nach unten scrollen muss.
2. **Die Reduzierung wird an einer offenen Anfrage nicht gespeichert.** Dreimal probiert: einstellen,
   „Fertig", neu laden → wieder der volle angefragte Umfang. **Abwählen und Annehmen müssen in
   einem Durchgang passieren**, danach sofort gegenprüfen.

➡️ Nötig ist: **Bestellungen anzeigen + ausführen. 2 von 20 Rechten.** Die Lieferadresse steckt in
der Bestellung; „Kunden" ist die **Datenbank** zum Durchsuchen und Exportieren und wird nicht
gebraucht. **Produkte** wären zu Zeiten der eigengebauten Website fatal gewesen — dort standen
Preise und Varianten-IDs von Hand in `cart.js`. Auch ohne sie gilt: Wer Produktrechte hat, kann
Preise und Varianten ändern.

⚠️ Und zwei Dinge, die keine Einstellung löst: **AV-Vertrag** (Bestelldaten ins Ausland = Art. 28
DSGVO + Drittlandtransfer) und **Identität** — der Firmenname des Suppliers stand in keiner Datei,
die Anfrage war deshalb niemandem zuzuordnen.

### Weitere Bedienfallen
- **Duplizieren erbt den SEO-Eintrag.** Am 24.07. trugen vier duplizierte Produkte den
  Suchmaschinentitel des Ausgangsprodukts — samt eines Markennamens, der längst abgelöst war.
- **Preisfeld:** dreifach klicken → tippen → **Tab**. Sonst greift Save den alten Wert.
- **Richtlinien-Editor** speichert den Stand des letzten **Tastatur**-Events, nicht das DOM.
  Reihenfolge: DOM ändern → in den Editor klicken → ein Zeichen tippen → BackSpace → speichern.
  Der grüne Toast beweist nur *dass* gespeichert wurde, nicht *was*.
- **Der Knopf oben rechts ist nicht immer „Speichern"** — ohne Änderungen sitzt dort „Ansicht als",
  und ein Klick verwirft.

📄 Quelle: Skill `shopify-handgriffe`

---

### Ohne `<shopify-account>` rutscht die Suche am Handy auf das Konto-Symbol
Horizon stellt die Suche am Handy nach rechts, sobald im Kopf kein `<shopify-account>`-Element steht. Wer das
Element aus Tempogründen durch einen schlichten Konto-Link ersetzt, bekommt Suche und Profil übereinander. Die
Falle fällt nicht auf, weil am Desktop alles stimmt und der Link selbst funktioniert (am 25.09.2026 live behoben).
➡️ Fix in `assets/kk-hell.css`: mit Konto-Link die Suche wieder in `leftB`.

### Ein einzelner Artikel läuft nicht über die Staffel-Box
Die Staffel-Box (`assets/kk-staffel.js`) übernimmt den Kauf erst ab zwei Stück. Ein Stück geht über Horizons
`assets/product-form.js`, und das öffnet die Schublade bei leerem Warenkorb erst nach zwei Anfragen. Die Falle fällt
nicht auf, weil beide Wege denselben Knopf benutzen; wer nur kk-staffel.js beschleunigt, misst beim Einzelkauf keinen
Unterschied (am 25.09.2026 genau so passiert).
➡️ Kaufweg-Änderungen immer mit 1 und mit 2 Stück messen.

### Horizon misst die klebende Summe zu früh
`cart-drawer.js` entscheidet nach dem Hinzufügen, ob die Summe unten klebt, misst aber, bevor die neue Schublade steht,
und setzt `cart-summary-sticky="false"`. Die Falle fällt nicht auf, weil die Schwelle (0,62) stimmt und am großen
Bildschirm alles passt; auf 360 × 740 lag der Kassenknopf unter dem Rand (live bis v36).
➡️ `kk-warenkorb.js` rechnet nach jedem Neuaufbau selbst nach (`summeAnheften`).

### Checkout-Texte hängen am veröffentlichten Theme, das Checkout-Design nicht
Farben, Logo und Schrift des Checkouts gehören zur Checkout-Konfiguration (Einstellungen → Checkout), die Texte
aber zu `locales/de.json` des veröffentlichten Themes (`shopify.checkout.*`, z. B. „Cookie-Einstellungen“ statt
„Plätzchen“). Die Falle fällt nicht auf, weil beides im selben Checkout erscheint: Wer ein Theme ohne diese
Schlüssel veröffentlicht, holt „Plätzchen“ zurück, ohne den Checkout angefasst zu haben.
➡️ Vor jedem Theme-Wechsel die `shopify.checkout`-Schlüssel des Live-Themes mitnehmen.

### Warenkorbzeilen haben in Liquid kein `handle`
`{{ cart.items | map: 'handle' }}` liefert leere Einträge, weil `handle` am Produkt hängt, nicht an der Zeile; richtig ist
`cart.items | map: 'product' | map: 'handle'`. Die Falle fällt nicht auf, weil nichts abstürzt: Das Attribut stand als „,“
im HTML, die Wache hielt den Warenkorb für angebotsfrei und lief seit v37 nie (am 26.09.2026 gefunden, als ein zweiter
Korb ohne Hauptkorb im Warenkorb liegen blieb).
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt zweiter und dritter Korb
➡️ Jede Wache mit einem Test prüfen, der sie auslösen MUSS (Hauptprodukt entfernen, Angebot muss verschwinden).

### `all_products` meldet auch ein fehlendes Produkt als vorhanden
`all_products['gibt-es-nicht']` lieferte an der Matte ein Objekt, dessen `.id` und `.available` wahr waren, aber null
Varianten hatte. Die Falle fällt nicht auf, weil die Anzeige weiterrechnet; erst der Kauf ab zwei Stück fand keine
Variante mehr.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt zweiter und dritter Korb
➡️ Existenz nur über `produkt.variants.size > 0` prüfen.

### Versteckte Produkte haben trotzdem eine öffentliche Seite
Angebots- und Geschenkprodukte für den Warenkorb müssen im Onlineshop veröffentlicht sein, sonst lassen sie sich
nicht in den Warenkorb legen. Damit hat jedes auch eine Produktseite, und ohne eigene Vorlage rendert Shopify
`templates/product.json`, bei uns bis 25.09.2026 die alte Korbseite mit „1 Korb + 1 Gratis“. Die Falle fällt nicht
auf, weil niemand diese Seiten öffnet, außer dem Kunden, der im Warenkorb auf die Upsell-Zeile tippt.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt Aufräumen
➡️ `product.json` und alte Alternativvorlagen leiten weiter (Section `kk-angebot-weiter`); jedes neue echte Produkt
bekommt eine eigene Vorlage. Vor jedem Launch alle veröffentlichten Produkte einmal aufrufen.

### Horizon verwendet Karten-Elemente beim Neuaufbau weiter
Die Schublade wird per Morph umgebaut: Verschwindet die erste Upsell-Karte, rückt die zweite in ihr Element. Wer
Daten beim Verdrahten in Closures an das Element hängt (Varianten, Felder, Knopf), klickt danach mit den Daten der
alten Karte. Die Falle fällt nicht auf, weil es in der einen Reihenfolge klappt und nur in der anderen scheitert
(25.09.2026: zweites Upsell kam nie an, die Wache nahm die doppelte Zeile still wieder heraus).
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt Aufräumen
➡️ In der Schublade nur Ereignisse am document abfangen und bei jedem Ereignis die aktuelle Karte lesen; beim Test
beide Reihenfolgen klicken.

### Ein Prozent-Schild im Theme-Text läuft dem Preis davon
Die Warenkorb-Angebote sind versteckte Produkte mit festem Preis; das Schild „30 % Rabatt“ und der Zeilenhinweis
„30 % im Warenkorb“ standen bis v36 aber als Text in `snippets/kk-warenkorb-zugaben.liquid`. Die Falle fällt nicht auf,
weil beides stimmt, solange niemand den Preis anfasst: Wer am Produkt auf 20 % senkt, lässt die Karte weiter 30 %
versprechen. Seit v37 rechnet die Karte den Wert aus Preis und Vergleichspreis.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt v37
➡️ Rabattwerte nie als Text ins Theme schreiben, sondern aus `price` und `compare_at_price` rechnen; bei einem Theme
ohne diese Rechnung erst das Theme, dann den Preis ändern.

### Tippen ohne Fokus löst im Shopify-Admin Tastenkürzel aus
Die Theme-Inhalte liegen in einem eingebetteten Rahmen. Ist das Chrome-Fenster verdeckt, nimmt das Feld den Klick
manchmal nicht an, und die getippten Buchstaben laufen als Admin-Kürzel: Am 25.09.2026 sprang die Seite so auf
„Blog erstellen“. Die Falle fällt nicht auf, weil das Bildschirmfoto im verdeckten Fenster noch das alte Bild zeigt.
➡️ Vor dem Tippen den Fokusrahmen im Zoom sehen; Checkout-Texte lieber per `locales/de.json` und CLI setzen.

### Ein Stil hinter dem Markup lässt die Seite springen
Sieben eigene Sections gaben ihr CSS als `<style>` am Dateiende aus, also hinter dem Markup. Der Browser zeichnete
den Abschnitt erst ungestylt und schob ihn beim Eintreffen des Stils zurecht: Mattenseite am Handy Layout-Verschiebung
0,855 (26.09.2026). Die Falle fällt nicht auf, weil es vom Timing der HTML-Pakete abhängt; Korb und Fummelbrett
maßen am selben Tag 0, und auf schnellen Rechnern sieht man nichts.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt Tempo Handy v39
➡️ `<style>` immer an den Anfang der Section (oder `{% stylesheet %}`); vermuten reicht nicht, erst ein Protokoll alle
30 ms zeigt, welches Stylesheet im Moment des Sprungs dazukommt.

### PageSpeed am Handy bestraft alles, was vor dem großen Bild startet
Lighthouse misst am Handy nicht wirklich gedrosselt, sondern rechnet einen schnellen Lauf hoch. Jede Anfrage, die vor
dem größten Bild beginnt, zählt mit, auch ein Bild weit unten mit `loading="lazy"` (Chrome lädt die schon 1.250 bis
2.500 px vorher). Live starteten auf der Korbseite 1,6 MB davor. Die Falle fällt nicht auf, weil die Seite am eigenen
Handy flott wirkt und jedes Einzelbild „lazy“ heißt.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt Tempo Handy v39
➡️ Bilder unter dem ersten Bildschirm erst nach dem load-Ereignis laden (`data-kk-spaet`), Skripte nur dort, wo ihre
Elemente vorkommen, das Titelbild mit `&quality=75`.

### Eine Animation, die niemand sieht, rechnet trotzdem die ganze Seite neu
Nach dem Kaufklick ließ Horizon die Zählblase am Warenkorb-Symbol hüpfen, obwohl die offene Schublade darüber lag.
Um das Ende der Animation abzuwarten, erzwang es eine Stilberechnung der ganzen Seite (1.540 Elemente, 0,18 s bei
vierfach gedrosseltem Handy), und zwar zwischen Shopifys Antwort und dem Umbau der Schublade. Dazu kam eine View
Transition, die unter dem Ladehinweis lief. Die Falle fällt nicht auf, weil man nichts davon sieht; nur ein
Performance-Trace mit Invalidierungs-Aufzeichnung zeigt, wer die Berechnung auslöst (26.09.2026).
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt v40
➡️ Was unter einer offenen Schublade liegt, nicht animieren. Werkzeug: `Fokuwa/theme/v40_kaufleiste/werkzeuge/kaufklick_trace.mjs`.

### Ohne View Transition sieht ein später Beobachter den Umbau nicht
Solange Horizon die Schublade in einer View Transition umbaute, kam der Umbau spät, und ein Beobachter, der erst
nach Shopifys Antwort angehängt wurde, sah ihn noch. Ohne Transition passiert der Umbau schon in einem früheren
Rückruf derselben Antwort. Der späte Beobachter sieht nichts, und der Ladehinweis bleibt bis zur Notbremse nach
1,5 s stehen. Kein Fehler, es wirkt nur langsam. Verwandt: `requestAnimationFrame(f)` ruft `f` mit einem Zeitstempel
auf; hat `f` einen Schalter wie „sofort“, ist der damit immer an.
Quelle: [[Fokuwa/_TODO-24-09-2026|Fokuwa TODO]], Abschnitt v40
➡️ Beobachter anhängen, bevor die Anfrage losgeht; Rückrufe für rAF immer einpacken: `() => f()`.

## 📣 Meta

### Ein Pixel im fremden Konto ist wertlos
Eine ältere Pixel-ID entstand unter einem anderen Facebook-Konto. Vom heutigen Konto aus war
der Datensatz **nicht erreichbar** — Events unbrauchbar, Asset nicht herausübertragbar.
⚠️ Ein Datensatz braucht ein **Business-Portfolio** als Eigentümer. Im Events Manager mit
`?act=<Werbekonto>` schluckt Meta den „Weiter"-Klick **ohne Fehlermeldung**.

### Die fehlende Domain-Verifizierung war der stillste Blocker
Ohne verifizierte Domain lässt sich unter *Aggregated Event Measurement* **kein einziges
Conversion-Event priorisieren** — und darüber läuft seit iOS 14.5 die Zuordnung bei allen, die
Tracking ablehnen. **Nichts meldet einen Fehler.** Kampagnen laufen, Zahlen erscheinen, sie sind
nur unvollständig.

### Werbekonto: Voreinstellung ist Los Angeles und USD
Beim Anlegen schlägt Meta **America/Los Angeles** und **USD** vor. Beides ist danach praktisch
nicht mehr änderbar. Und: *„Werbekonten können nicht mehr aus einem Business-Portfolio entfernt
werden, nachdem sie hinzugefügt wurden."*
➡️ Lieber ein **neues** Konto im richtigen Portfolio anlegen als ein bestehendes hineinschieben.

### „+ Hinzufügen" öffnet nur über den Pfeil
Ein Klick auf den Textteil tut nichts. Nur der **Pfeil rechts** klappt das Menü auf.

### Facebooks Cookie-Dialog blockiert den eingebetteten Shopify-Kanal
Solange er offen ist, lässt sich die Seite weder scrollen noch auslesen.
➡️ **Umweg:** dieselben Werte im **Events Manager** prüfen — dort steht mehr und niemand blockiert.

📄 Quelle: Skill `meta-setup` · [[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]] § 8

---

## 🖼 Bilder

### Freistellen scheitert, sobald Hände im Bild sind
Bei einem Produktfoto mit Händen im Bild (Schattenverlauf im Hintergrund, Gewebe mit hellen
Fäden) sind **drei Verfahren gescheitert**, jedes anders:

| Versuch | Ergebnis |
|---|---|
| Flood-Fill, Toleranz 12 % | **Hände zerfressen** — helle Haut liegt zu nah am Hintergrund |
| Sättigungs-/Helligkeitsmaske | **fleckig** — Schattenzonen unter dem Schwellwert blieben grau |
| Flood-Fill, dichte Saat, 8 % | **Produkt zerstört** — die Füllung lief durch helle Gewebefasern |

➡️ **Lehre:** Die Hausmethode (Flood-Fill von den Ecken, Toleranz 12 bei dunklem Produkt) setzt
voraus, dass **nur** Produkt und Hintergrund im Bild sind. Mit Haut im Bild gibt es keine
Toleranz, die beides trennt. Dann: Bild tauschen, nicht Bild retten.

### Der Farbname der Matte beschreibt oft nur die Kontur
„Olivgrün“, „Limette“ und „Schleierkraut“ sind naturfarbene Matten mit farbiger Kontur und Schnur,
„Anthrazit“ ist weiß mit schwarzer Kontur. Die Falle fällt nicht auf, weil Karamell, Himmelblau, Flieder
und Silbergrau wirklich durchgefärbt sind und der Name bei den übrigen genauso plausibel klingt: Am
25.09.2026 entstand aus „olive-green mat“ eine komplett grüne Matte, die es nicht gibt.
Quelle: [[Fokuwa/produkt/bilder-2026-09-25/LIESMICH|Produktbilder 25.09.2026]]
➡️ Farben im Prompt immer aus dem Freisteller `matte-farbe-*-v2` beschreiben, nie aus dem Variantennamen.

### Zeigen die Matten-Ohren zur Kamera, füllt das Modell sie aus
Echte Ohren sind offene Schlaufen, durch die man den Boden sieht. Dreht man die Matte so, dass die Ohren
vorn liegen, zeichnet GPT Image 2 zwei ausgefüllte Dreiecke. Die Falle fällt nicht auf, weil beide Ohren
da sind und die Zählung stimmt; erst die Vergrößerung zeigt die Füllung.
Quelle: [[Fokuwa/produkt/bilder-2026-09-25/LIESMICH|Produktbilder 25.09.2026]]
➡️ Matte von schräg oben oder direkt von oben, Ohren oben im Bild, Katze auf der unteren Hälfte, und die
Ohren immer vergrößert ansehen.

### Eine Ecke in Schrägansicht liegt nicht am Maskenrand
Für das Maßbild des Fummelbretts habe ich die untere rechte Ecke als tiefsten Punkt nahe der äußersten Spalte gelesen.
Weil die senkrechte Kante perspektivisch nach innen läuft, lag die echte Ecke 47 px weiter links und 176 px tiefer; die
35-cm-Linie wurde zu steil und schnitt ins Brett. Die Falle fällt nicht auf, weil jede Linie für sich gerade und sauber
aussieht; erst neben der Kante sieht man, dass sie nicht parallel läuft (Benjamin, 25.09.2026).
Quelle: [[Fokuwa/produkt/bilder-2026-09-25/LIESMICH|Produktbilder 25.09.2026]]
➡️ Unterkanten als Geraden durch viele Punkte der Maske legen, Ecken als Ende bzw. Schnitt dieser Geraden nehmen, und
jede Maßlinie vergrößert an beiden Enden gegen die Kante prüfen.

### Die Regeln, die bleiben
- Flood-Fill **von den Ecken** auf Creme `#f2ede4`, **nie** globaler Weiß-Austausch — cremefarbene
  Produkte verschwinden sonst.
- Toleranz: dunkles Produkt 12, **helles 3–5**.
- ⛔ **Am Produkt selbst wird nie etwas verändert** (Farbe, Form, Retusche) → sonst irreführende
  Werbung und Retouren.
- Canvas' KI-Designgenerator **ersetzt das Produktfoto durch ein erfundenes**. Nur für Layout-Ideen.

---

## 💻 Dateien und Werkzeuge

### `perl` ohne `-CSD` zerstört Umlaute
Ohne `-CSD` liest Perl UTF-8 als Latin-1 und kodiert bei **einem** Zeichen über U+00FF **alles
doppelt**. Die Warnung „Wide character in print" meldet, dass gerade die Datei zerschossen wird.
Mit `-CSD`, aber Literalzeichen im Muster, matcht es nie — und sieht aus wie „nichts gefunden".
➡️ **Bei Texten mit Umlauten das Edit-Werkzeug nehmen.** Sonderzeichen im Muster als `\x{...}`.
Nach jeder Massenersetzung `grep -c 'Ã'` laufen lassen.

### `computer:type` frisst Umlaute
„Behälter" wird „Behalter". Für alles mit ä/ö/ü/ß den nativen Value-Setter nehmen und im
Screenshot gegenlesen.

### Ein Formularfeld kann beim Typwechsel das Element tauschen
Aufgefallen an der DNS-Verwaltung: bei Typ `TXT` wurde aus dem Wertfeld ein `textarea`.
➡️ **Nach dem Setzen von `type` das Feld neu abfragen**, nicht die alte Referenz weiterbenutzen.
Und: Screenshot und Viewport haben Faktor **0,817** (1568/1920), Y-Koordinaten umrechnen.
*(Der konkrete Fall war Netlify — der Dienst ist seit 07.08.2026 gekündigt und das Konto gelöscht.
Das Verhalten kennen andere DNS-Oberflächen genauso.)*

### Ein Prüfskript, das gültige Vorgänge blockiert, wird umgangen
`deploy.ps1` hat einen gültigen Upload gestoppt, weil `.ttf` und `.mp4` nicht auf der
Erlaubt-Liste standen — obwohl beide auf der Seite eingebunden waren.
➡️ **Die Liste korrigieren, nicht die Warnung wegklicken.** Ein Skript, das jeden gültigen Vorgang
blockiert, fängt irgendwann auch die echten Funde nicht mehr ab.
*(`deploy.ps1` selbst hat keinen Zweck mehr: Es gibt keinen Deploy, seit die eigene Website
aufgegeben wurde und Shopify das Frontend ist.)*

### Ein Liquid-Kommentar in `{% raw %}` landet als Text in der CSS (27.09.2026)
Fokuwas große Stilblöcke stehen als `<style>{% raw %} … {% endraw %}</style>`. Wer dort CSS-Kommentare in
`{% comment %}` verwandelt, damit sie nicht mehr im HTML landen, bekommt den Kommentar-Tag wörtlich in die CSS:
raw schaltet Liquid ab. Es fällt nicht auf, weil der Browser die kaputte Regel still verwirft.
➡️ Im raw-Bereich `{% endraw %}{% comment %}…{% endcomment %}{% raw %}` schreiben, ohne Bindestriche (sonst verschwindet
der Leerraum zwischen zwei Selektoren). Quelle: `Fokuwa/theme/v45_matte_fummel_tempo/werkzeuge/patch_v45_tempo.py`.

### Die Shopify-CLI meldet 401, obwohl die Anmeldung noch gilt (26.09.2026)
*„Service is not valid for authentication“*, danach will die CLI eine Geräteanmeldung im Browser, und die bestätigt nur
der Inhaber. Der Code verfällt nach rund 11 Minuten, der wartende Prozess hängt ohne Ende. Es fällt nicht auf, weil die
Sitzungsdatei ein gültiges Ablaufdatum zeigt.
➡️ Nicht herumprobieren: Anmeldung einmal starten, Code an Benjamin, und bis dahin per ZIP und `themeCreate` weiterbauen.
Veröffentlichen geht ohne CLI nicht. Der Laden heißt für die CLI `w1yc0q-6q.myshopify.com`, nicht `fokuwa.myshopify.com`.
Quelle: `Fokuwa/theme/v45_matte_fummel_tempo/werkzeuge/zip_bauen.py` und `hochladen.py`.

---

## 📣 Werbung, Tests, Domain (Ordvik, 24.09.2026)

### „Kein Tabak drin" heißt nicht „werbefähig"
Meta und Google sperren Anzeigen für Produkte, die das Rauchen **simulieren**, ausdrücklich auch
ohne Nikotin. Die Falle fällt nicht auf, weil der Wettbewerber FÜM trotzdem Dutzende Anzeigen
laufen hat und die Frage „ist Tabak drin?" so naheliegend klingt.
➡️ [[Ordvik/kreativ/01_CREATIVE-STRATEGIE|Creative-Strategie Ordvik]]

### „Shopify kann jetzt A/B-Tests" gilt nicht für Basic
Rollouts teilt Verkehr erst ab einem höheren Tarif. Die Falle fällt nicht auf, weil die Funktion
im Admin auch auf Basic sichtbar ist, nur ohne Aufteilung.
➡️ [[Ordvik/technik/02_AB-TESTS|A/B-Tests Ordvik]]

### Eine Domain braucht bei Shopify inzwischen auch einen AAAA-Eintrag
Ältere Anleitungen nennen nur A und CNAME. Die Verbindung klappt oft trotzdem halb, deshalb fällt
das Fehlen nicht sofort auf.
➡️ [[Ordvik/launch/02_DOMAIN-IONOS|Domain-Anleitung Ordvik]]

### Im verdeckten Fenster läuft keine Beobachtung
Ist Benjamins Bildschirm aus, steht `document.hidden` auf true und IntersectionObserver feuert
nicht. Eine mitlaufende Kaufleiste sieht dann kaputt aus, obwohl der Code stimmt.
➡️ [[Ordvik/launch/01_QA-BERICHT|QA-Bericht Ordvik]]

## 📒 Buchhaltung (sevDesk, 25.09.2026)

### Eine Sammelauszahlung mit Gebühr gleicht in sevDesk zu viel aus
Enthält eine Shopify-Auszahlung mehrere Bestellungen und wird jede Rechnung mit „Zahlungsverkehrskosten"
(Differenz als Gebühr) gebucht, stehen alle Rechnungen als bezahlt da, aber im Hauptbuch sind zu viel
Forderungen ausgeglichen (am 25.09. waren es 447,89 €, die EÜR zeigte 1.721,66 € statt 1.273,77 € Erlös).
Die Falle fällt nicht auf, weil Rechnungsstatus und Umsatz „vollständig zugeordnet" korrekt aussehen;
nur das Forderungskonto 1200 zeigt einen unmöglichen Haben-Saldo.
➡️ Alle Belege bis auf den letzten mit voller Summe, der letzte mit dem Rest der Auszahlung und der
Gebühr der ganzen Auszahlung. Danach Konto 1200 prüfen: dort darf nur stehen, was wirklich offen ist.
➡️ [[E Commerce 2026/Steuern_wiederhergestellt_2026-09-24/ABGLEICH-SEVDESK-2026-09-25|Abgleich sevDesk]]

### PayPal an N26 ist keine Einnahme
Das Geld einer PayPal-Bestellung erscheint mit verbundenem PayPal und N26 zweimal als Gutschrift: beim
Kunden auf PayPal und nach der Überweisung auf N26. Die Falle fällt nicht auf, weil beide Gutschriften
echte Bankumsätze sind. Die N26-Gutschrift ist eine Umbuchung zwischen eigenen Konten (Geldtransit),
genauso wie ein „Kreditkarteneinzug" auf PayPal, der von N26 abgebucht wird.
➡️ [[E Commerce 2026/Steuern_wiederhergestellt_2026-09-24/ABGLEICH-SEVDESK-2026-09-25|Abgleich sevDesk]]

### „PAYPAL *TIKTOK" ist kein Werbekonto
Die TikTok-Abbuchungen im August waren Münzkäufe auf tiktok.com, keine Rechnungen aus TikTok Ads. Sie standen als
Werbung mit § 13b im Buch, also mit 42,06 € Steuer zu viel. Die Falle fällt nicht auf, weil der Bankname bei beiden
gleich aussieht; erst der Transaktionsverlauf unter tiktok.com/coin zeigt, dass es ein Privatkunden-Kauf mit Steuer
im Preis ist (Verkäufer TikTok UK mit deutscher USt-IdNr.).
➡️ Vor § 13b bei jedem Anbieter nachsehen, WO gekauft wurde: Werbekonto mit USt-IdNr. oder Kasse für Privatkunden.
➡️ [[E Commerce 2026/Steuern_wiederhergestellt_2026-09-24/ABGLEICH-SEVDESK-2026-09-25|Abgleich sevDesk]]

## 📄 Und die drei Fallen in der Doku selbst

Diese sind die unangenehmsten, weil sie aussehen wie Wissen.

### Eine Leitdatei kann veralten, ohne dass es auffällt
Die Unit-Economics-Datei war als **„einzige Quelle, nie schätzen"** deklariert — und vier Tage lang
überholt. Der Supplier hatte am 24.07. bessere Preise bestätigt, die nie zurückgeflossen sind.
Folge: Der Deckungsbeitrag stand mit 19,50 € statt 35,71 € da, und daraus folgte die
falsche Aussage „Werbung rechnet sich nicht".
➡️ **Wer eine Zahl woanders bestätigt, zieht sie am selben Tag in die Leitdatei nach.**

### Ein veralteter Skill ist gefährlicher als eine veraltete Notiz
Ein Markenskill behauptete, es gäbe keine Facebook-Seite und der Meta-Kanal sei nicht
verbunden — beides war widerlegt. **Ein Skill lädt sich selbst und verteilt seinen Stand aktiv weiter.**

### „Steht seit Tagen in der Doku" ist noch kein Problem
Der Eintrag „PDP-Kopfblock am Handy: Name und Preis erst nach ~570 px" stand seit dem 30.07. als
offener Punkt. Zwei Minuten Messen im echten Viewport zeigten: Die H1 liegt **über** der Falz, und
die Produktseiten haben eine **feste Kaufleiste** mit Preis und Kaufknopf ab dem ersten Pixel.
Der Eintrag beschrieb eine Messgröße, keine Nutzererfahrung.
➡️ **Vor dem Umbau messen.** Dabei kam der echte Fehler heraus, den niemand notiert hatte:
zwei volle Bildschirme bis zum ersten Produkt.
