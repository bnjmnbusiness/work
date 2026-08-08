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
➡️ **Immer mit einem bekannten Positivtreffer gegentesten**, z. B. `ordvik` (25 Treffer in TMview).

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
Suche nach Markenname „Ordvik" → **keine Daten**. Über den **Unternehmensnamen** gefunden:
Registrierung vorhanden, Marke Ordvik seit 22.07.2026 eingetragen.
➡️ **Immer über den Unternehmensnamen suchen.**

📄 Quelle: [[Arbeit/07_Dropshipping/10_MARKEN/Kelnora/namensrecherche|namensrecherche.md]] §8, §11 · [[Arbeit/07_Dropshipping/CLAUDE|Dropshipping-CLAUDE.md]]

---

## 🛒 Shopify

### ⛔ „Push to Shopify" in DSers — der teuerste Klick im ganzen System
Am 13.07.2026 hat ein manueller Push **die Preise auf Einkaufspreise gesetzt und alle
Varianten-IDs neu vergeben**. Neue IDs heißt: Jeder Kaufknopf auf der eigenen Website zeigt auf
eine tote ID. **Niemand kann mehr kaufen, und die Seite sieht dabei normal aus.**

### Eine zweite Preisquelle neben Shopify ist ein Preisangaben-Problem
Bis zum 07.08.2026 war `ordvik.de` eine eigengebaute statische Seite auf Netlify: Preise, Namen,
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
Ein Supplier fragte Zugriff auf `ordvik-store` an — angefragt war **praktisch Vollzugriff**:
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
gebraucht. **Produkte** wären bei einer statischen Website fatal — Preise und Varianten-IDs stehen
dort von Hand in `cart.js`.

⚠️ Und zwei Dinge, die keine Einstellung löst: **AV-Vertrag** (Bestelldaten ins Ausland = Art. 28
DSGVO + Drittlandtransfer) und **Identität** — der Firmenname des Suppliers stand in keiner Datei,
die Anfrage war deshalb niemandem zuzuordnen.

### Weitere Bedienfallen
- **Duplizieren erbt den SEO-Eintrag.** Am 24.07. trugen vier duplizierte Produkte den
  Suchmaschinentitel der Organizer-Tasche samt altem Markennamen „ORDNA".
- **Preisfeld:** dreifach klicken → tippen → **Tab**. Sonst greift Save den alten Wert.
- **Richtlinien-Editor** speichert den Stand des letzten **Tastatur**-Events, nicht das DOM.
  Reihenfolge: DOM ändern → in den Editor klicken → ein Zeichen tippen → BackSpace → speichern.
  Der grüne Toast beweist nur *dass* gespeichert wurde, nicht *was*.
- **Der Knopf oben rechts ist nicht immer „Speichern"** — ohne Änderungen sitzt dort „Ansicht als",
  und ein Klick verwirft.

📄 Quelle: [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/CLAUDE|Ordvik CLAUDE.md]] · [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/LOG|Ordvik LOG.md]]

---

## 📣 Meta

### Ein Pixel im fremden Konto ist wertlos
Die alte Ordvik-Pixel-ID entstand unter einem anderen Facebook-Konto. Vom heutigen Konto aus war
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

📄 Quelle: [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/_Doku/ads-startplan|ads-startplan.md]] · [[Arbeit/07_Dropshipping/10_MARKEN/Ordvik/LOG|Ordvik LOG.md]]

---

## 🖼 Bilder

### Freistellen scheitert, sobald Hände im Bild sind
Beim Kulturbeutel-Foto (Hände halten die Tasche, Schattenverlauf im Hintergrund, Gewebe mit
hellen Fäden) sind **drei Verfahren gescheitert**, jedes anders:

| Versuch | Ergebnis |
|---|---|
| Flood-Fill, Toleranz 12 % | **Hände zerfressen** — helle Haut liegt zu nah am Hintergrund |
| Sättigungs-/Helligkeitsmaske | **fleckig** — Schattenzonen unter dem Schwellwert blieben grau |
| Flood-Fill, dichte Saat, 8 % | **Tasche zerstört** — die Füllung lief durch helle Gewebefasern |

➡️ **Lehre:** Die Hausmethode (Flood-Fill von den Ecken, Toleranz 12 bei dunklem Produkt) setzt
voraus, dass **nur** Produkt und Hintergrund im Bild sind. Mit Haut im Bild gibt es keine
Toleranz, die beides trennt. Dann: Bild tauschen, nicht Bild retten.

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
`deploy.ps1` hat einen gültigen Ordvik-Upload gestoppt, weil `.ttf` und `.mp4` nicht auf der
Erlaubt-Liste standen — obwohl beide auf der Seite eingebunden waren.
➡️ **Die Liste korrigieren, nicht die Warnung wegklicken.** Ein Skript, das jeden gültigen Vorgang
blockiert, fängt irgendwann auch die echten Funde nicht mehr ab.
*(`deploy.ps1` selbst hat keinen Zweck mehr: Es gibt keinen Deploy, seit die eigene Website
aufgegeben wurde und Shopify das Frontend ist.)*

---

## 📄 Und die drei Fallen in der Doku selbst

Diese sind die unangenehmsten, weil sie aussehen wie Wissen.

### Eine Leitdatei kann veralten, ohne dass es auffällt
`unit-economics.md` war als **„einzige Quelle, nie schätzen"** deklariert — und vier Tage lang
überholt. Der Supplier hatte am 24.07. bessere Preise bestätigt, die nie zurückgeflossen sind.
Folge: Der Deckungsbeitrag der Tasche stand mit 19,50 € statt 35,71 € da, und daraus folgte die
falsche Aussage „Werbung rechnet sich nicht".
➡️ **Wer eine Zahl woanders bestätigt, zieht sie am selben Tag in die Leitdatei nach.**

### Ein veralteter Skill ist gefährlicher als eine veraltete Notiz
Der Skill `ordvik-ads` behauptete, es gäbe keine Facebook-Seite und der Meta-Kanal sei nicht
verbunden — beides war widerlegt. **Ein Skill lädt sich selbst und verteilt seinen Stand aktiv weiter.**

### „Steht seit Tagen in der Doku" ist noch kein Problem
Der Eintrag „PDP-Kopfblock am Handy: Name und Preis erst nach ~570 px" stand seit dem 30.07. als
offener Punkt. Zwei Minuten Messen im echten Viewport zeigten: Die H1 liegt **über** der Falz, und
die Produktseiten haben eine **feste Kaufleiste** mit Preis und Kaufknopf ab dem ersten Pixel.
Der Eintrag beschrieb eine Messgröße, keine Nutzererfahrung.
➡️ **Vor dem Umbau messen.** Dabei kam der echte Fehler heraus, den niemand notiert hatte:
zwei volle Bildschirme bis zum ersten Produkt.
