---
name: namenspruefung
description: Markenname auf Kollisionen prüfen — DPMA, TMview, EUIPO, Handelsregister, Unternehmenskennzeichen, Domain. Enthält die Methode und die stillen Falschnegativ-Fallen der Register. Laden bei jedem neuen Marken-, Produktlinien- oder Domainnamen, bei Umbenennungen und bevor irgendetwas gebaut wird, das einen Namen trägt.
---

# Namensprüfung

**Drei Namen sind an dieser Prüfung gescheitert. Alle drei waren als Wort frei.**

| Name | Identitätssuche | Gestorben an |
|---|---|---|
| Lyftra | 0 Treffer weltweit | `EUTM 019340040 „LIFTA"` — Register nennt „Bags; Backpacks" |
| NORDWOLKE | 0 Treffer weltweit | `DE 30 2016 018983 „Nordwolle"` — ein Buchstabe, Register nennt „Hoodies" |
| OVANDA | Treffer vorhanden, übersehen | identische Unionsmarke Kl. 28 + **laufende DE-Anmeldung** Kl. 24 |
| FOKUWA | 0 Treffer, alle `?`-Suchen sauber | `EM 018313728 „FUKUMARU"` — Kl. 20 nennt wörtlich „Kratzbäume für Katzen", **Kategorieführer auf amazon.de** |

➡️ **Die Lehre in einem Satz: Wer nur auf Identität prüft, gibt jeden dieser Namen frei.**
Kollisionen laufen über **Ähnlichkeit** — § 9 Abs. 1 Nr. 2 und § 14 Abs. 2 Nr. 2 MarkenG,
Art. 8 Abs. 1 lit. b UMV.

## 🔴 Die Falle, die FOKUWA fast durchgelassen hätte: Filter aus der Wortmitte

Die Ähnlichkeitssuche mit `?` **im** Wort war einwandfrei gelaufen — `Fok?wa`, `Fo?uwa`,
`F?kuwa`, `?okuwa`, alle null. Daraus wurde in den Zielklassen gefiltert: *„kein Zeichen, dessen
Wortlaut die Buchstabenfolge `kuw` enthält — der gefährliche Korridor ist leer."*

**FUKUMARU enthält kein `kuw`. Es enthält `FUKU`.**

⚠️ **Bei Wortmarken wird nach ständiger Rechtsprechung der Wortanfang stärker beachtet als das
Wortende.** Ein Filter, der auf einer Buchstabenfolge aus der **Mitte** aufsetzt, findet
grundsätzlich keine Marke, die sich am **Anfang** nähert.

➡️ **In den Zielklassen immer mit dem Anfangsstamm filtern, nie mit der Wortmitte:**
`marke=(F?ku? or Fok? or Fuk? or Foc? or Fuc?) and kl=(20 or 21 or 28)` — dann alle Namen der
Trefferliste durchsehen, nicht nur die, die das Suchmuster erwartet hätte.

⚠️ **Und die zweite Hälfte derselben Lehre:** Das Standard-Entwarnungsargument *„begriffliche
Unterschiede neutralisieren klangliche Annäherung"* funktioniert **nur, wenn eines der beiden
Zeichen eine Bedeutung hat.** FOKUS ist ein Alltagswort — damit ließ sich die FOKUS-Familie
entwarnen. FUKUMARU ist wie FOKUWA ein reines Phantasiewort: **da ist nichts zu neutralisieren.**
Zwei bedeutungslose Zeichen bleiben verwechselbar.

🔑 **Und der Befund, der schwerer wog als die Rechtsfrage:** Die Sperrmarke war der
**Kategorieführer im Zielregal** — 182 Amazon-Treffer, 16.587 Bewertungen auf einem Artikel,
Brand Registry, deutscher Patentanwalt. **Das findet kein Register.** Deshalb gehört zu jeder
Prüfung eine Marktsuche im eigenen Warensegment — nicht „gibt es den Namen schon", sondern
**„neben wem stehen wir".**

⛔ **Bis zur Freigabe wird nichts gebaut, was den Namen trägt:** keine Domain, kein Logo, kein
Shopify-Anzeigename, keine Produktseite, keine Social-Handles, keine LUCID-Meldung.

---

## 🔴 Die vier stillen Falschnegativ-Fallen im DPMAregister

Alle vier liefern eine Seite, die wie ein sauberes Ergebnis aussieht.

**1. Der Platzhalter ist `?`, nicht `*`.**
`marke="Nordwol*"` → **0 Treffer, keine Fehlermeldung.** `marke="Nordwol?"` → **7 Treffer**,
darunter die Sperrmarke.
⚠️ **Und die Falle in der Falle:** Ein Kontrolltest mit einem beliebigen Wort beweist nichts.
`Nordwind*` lieferte 46 Treffer und täuschte damit vor, das Sternchen funktioniere.
➡️ **Immer mit einem bekannten Positivtreffer gegentesten** — z. B. `fukumaru`, das garantiert
Treffer liefert (siehe die eingebaute Kalibrierung weiter unten).

**2. Der Trefferlisten-Deep-Link führt seine Suche nicht aus.**
`…/trefferliste?queryString=…` meldet ohne Sitzung „Session abgelaufen" — **mit** Sitzung liefert
er das Ergebnis der **vorherigen** Suche zurück.

**3. Die Seite hat ZWEI Textareas, und `querySelector('textarea')` trifft die falsche.**
Der erste Treffer ist das versteckte Recherchefavoriten-Feld `rechfavEingabe`, nicht das echte
`eingabefeld`. Wer per JavaScript setzt, schreibt ins Nirwana — **die alte Anfrage läuft weiter,
und die Ergebnisseite sieht völlig normal aus.**
➡️ `textarea[name=eingabefeld]` ansprechen, besser: das Formular normal bedienen. Den Knopf über
die Element-Referenz klicken, nicht über Pixelkoordinaten — die Seite scrollt zwischendurch.

**4. Ein asynchroner Nachlauf überschreibt das Feld nach dem Laden** mit der zuletzt
serverseitig gespeicherten Anfrage. Alles, was vorher eingetragen wurde, ist weg.
➡️ Erst ausrendern lassen, dann eintragen, dann klicken.
⚠️ **Und die Sitzung ist serverseitig:** Parallel laufende Recherchen im selben Browser
überschreiben sich gegenseitig. Bei mehreren Kandidaten gleichzeitig ist das der Normalfall,
nicht die Ausnahme.

**5. Bei Wort-/Bildmarken bleibt die Spalte Markendarstellung LEER.**
Von den sechs Treffern zu `Marke=(?fukumaru?)` zeigen **vier nichts an** — `IR 1481178`,
`IR 1794752`, `EM 019160318`, `DE 3020261001862`. Bei DE, EM und IR gleichermaßen.
⚠️ **Sie werden aber gefunden.** Genau diese vier stehen in der Trefferliste der Wortsuche.
**Das DPMA indexiert das Wortelement sehr wohl — es zeigt es nur nicht an.**
➡️ **Die Lücke liegt im Lesen, nicht im Suchen.** Ein DPMA-Nullbefund bleibt belastbar.
TMview braucht man, um leere Zeilen zu **benennen**, nicht um sie zu **finden**.

*(Diese Zeile stand hier zwei Stunden lang falsch herum — als „DPMA findet Bildmarken nicht".
Der Skeptiker der dritten Runde hat es am Kontrolltest selbst widerlegt.)*

**6. 🔴 Das DPMA liefert unter Last SPORADISCHE FALSCHNULLEN — und der Kontrolltest schützt nicht davor.**
Die Meldung *„Die Datenbankabfrage lieferte keine Treffer"* erscheint bei einem echten Nullbefund
**und** bei Drosselung. Belegt:
- `Marke=(?fukumaru?)` lieferte im selben Zeitfenster einmal **6 Treffer** und einmal **null**.
- `Marke=(?sonnenwinkel?)` lieferte nachweislich 3 Treffer, kurz darauf null — **während der
  Kontrolltest in derselben Sitzung unmittelbar danach brav 6 meldete.**
- `Marke=(morgenlicht)` meldete null, obwohl `EM 019222127 „Morgenlicht"` in einer verifizierten
  Trefferliste stand.

⛔ **Ein vorgeschalteter Kontrolltest kann bestehen, während die Nachbaranfrage falsch null
meldet.** In diesem Zustand ist **nur eine positive Trefferliste beweiskräftig.**

**7. Der Aufruf `/marke/experte?queryString=…` ist nicht deterministisch.**
Mal liefert er das vorausgefüllte Formular (dann muss `rechercheStarten` geklickt werden), mal
führt er die Suche sofort aus. Wer nur einen Fall einplant, liest die **alte** Trefferliste —
und die sieht völlig normal aus.
➡️ Nach dem Laden **rund 2,5 Sekunden warten**, bevor `[name=rechercheStarten]` geklickt wird.
Ohne diese Pause verwirft die Seite den Textarea-Inhalt und der Server liefert stillschweigend
die vorherige Trefferliste.

**8. 🔴 Die geteilte Sitzung liefert dir die Trefferliste eines FREMDEN Laufs.**
Nicht „keine Treffer", sondern **eine vollständig plausible Trefferliste mit korrekter
Trefferzahl** — nur zu einer Suchanfrage, die jemand anderes abgeschickt hat. In einem Durchgang
mit parallelen Prüfern wären so **mindestens drei fremde Ergebnisse** als eigener Befund
übernommen worden. Dieselbe fremde Sitzung navigiert nebenbei die eigenen Browser-Tabs weg.
➡️ **Nur der wörtliche Abgleich der Zeile „Suchanfrage:" entlarvt das.** Bei parallelen Läufen
hilft zusätzlich nur Sitzungstrennung (eigener Cookie-Jar je Anfrage).

**9. „Suchanfrage ist zu komplex" erscheint auf der Eingabeseite, nicht als Nullbefund.**
Beidseitige Trunkierung (`?stamm?`) kombiniert mit mehreren Gliedern sprengt das Limit. Wer nur
auf „0 Treffer" prüft, übersieht diese Meldung.

**10. In TMview heißt das Statusfeld `tradeMarkStatus`, nicht `status`.**
Es ist durchgehend befüllt (`Registered` / `Filed` / `Expired` / `Ended`). Wer den falschen
Schlüssel liest, hält gelöschte Marken für lebend — oder baut daraus die falsche Regel.
⚠️ TMview löst den Aktenzustand trotzdem gröber auf als das DPMA: „Widerspruch eingelegt"
erscheint dort nur als `Filed`. **Jeden TMview-Treffer über die DPMA-Detailseite gegenlesen.**

### ✅ Die Gegenmaßnahme, die alle sieben abdeckt: den Kontrolltest IN die Anfrage hängen

Nicht vorher prüfen, sondern **mitmessen**. Statt zwei Läufen einer:

```
Marke=(?kandidat1? ODER ?kandidat2? ODER ?fukumaru?)
```

Kommen genau die FUKUMARU-Akten zurück und sonst nichts, beweist derselbe Lauf **beides**: die
Sitzung ist gesund (nicht null), und die Kandidaten existieren im gesamten Bestand DE+EM+IR nicht
— ohne Klassen-, ohne Statusfilter. **Ein Nullbefund ohne eingebaute Kalibrierung ist wertlos.**

Dazu weiterhin: **die Zeile „Suchanfrage:" wörtlich gegen die eigene Eingabe halten**, jedes Mal
und im Bericht mitzitieren. So wurden mehrfach Ergebnisse aufgedeckt, die mit HTTP 200 und
plausibler Trefferliste eine **fremde** Anfrage trugen.
✅ Bei parallelen Läufen hilft nur **Sitzungstrennung** — eigener Cookie-Jar je Anfrage
(`t:formdata` frisch holen, POST auf `experte.kopf.form`, dann GET `trefferliste`).

⚠️ **TMview:** sperrt zeitweise mit Bot-Erkennung — in einem Durchgang über neun Agenten kam
**kein einziges** Ergebnis zustande. Dann die Lücke benennen, nicht überspielen.
Über den **API-POST** auf `tmdn.org/tmview/api/search/results` mit `fOffices ["DE","EM","WO"]`
wirkt `criteria:"F"` (Ähnlichkeit) dagegen sehr wohl — nur über die **URL** der Oberfläche wird es
nicht übernommen, dort zeigt die Maske weiter „Enthält".
⚠️ **Die Fuzzy-Reichweite beträgt rund EIN Zeichen.** Gemessen: ein Tippfehler wird gefunden,
zwei Abweichungen nicht mehr. Das ist kein Ersatz für eine anwaltliche Ähnlichkeitsrecherche.
➡️ **Jeden TMview-Nullbefund gegen einen kürzeren Stamm kalibrieren**, der Treffer liefern muss.

---

## 🔴 Reihenfolge — und sie ist umgekehrt, als man denkt

In einem Durchgang mit acht Kandidaten haben **sechs von acht** mit der Identitätssuche
angefangen, dort null gefunden und dann irgendwo anders getötet. **Die Identitätssuche ist fast
wertlos.**

Bei „Rondala" lieferte sie sauber null — und im Anfangsstamm-Korridor der Klasse 20 standen
**drei lebende Marken im Abstand von einem Buchstaben** (Rondana, Rondale, rondal), zwei davon
mit Konzern-Rechtsabteilung.

➡️ **Der Anfangsstamm-Filter in der Kernklasse kommt ZUERST. Alles andere danach.**

1. **Kontrolltest** (siehe oben). Ohne ihn ist der Rest wertlos.
2. 🔑 **Anfangsstamm in den Zielklassen.** Erste 3–4 Buchstaben plus `?`, Vokale variiert
   (a/e/i/o/u sind klanglich nah), ähnliche Konsonanten mit (k/c/g, d/t, f/v/ph, s/z, b/p).
   Mehrere Kandidaten lassen sich bündeln:
   `Marke=(stamm1? ODER stamm2?) UND KL=(20 ODER 21 ODER 28 ODER 35)`
   ⚠️ Bei zu vielen Treffern **einen Buchstaben präzisieren statt zu blättern** — die
   Blätterfunktion ist unzuverlässig.
   ➡️ **Dann jeden Markennamen der Trefferliste mit den Augen durchgehen.** Nicht dem Suchmuster
   vertrauen: FUKUMARU wurde von keinem Muster gefunden, nur vom Draufschauen.
3. **Das Regal** — amazon.de, zooplus, fressnapf, Etsy, Otto. Der gefährlichste Gegner steht
   dort, nicht im Register.
4. **§ 8 Abs. 2 Nr. 2 MarkenG:** Beschreibt der Name Ware, Material oder Funktion? Dann schwach
   eintragbar und schwach durchsetzbar. Daran ist „Halmen" gefallen.
5. **Google und TikTok eintippen** — zwei Minuten.
6. **Identität im DPMA, OHNE Klassenfilter**, über alle Datenbestände (DE + Union + IR).
   ⚠️ Ein Klassenfilter versteckt identische Zeichen in anderen Klassen — daran ist OVANDA
   durchgerutscht.
7. **Ähnlichkeit an jeder Buchstabenposition**, Expertenrecherche mit `?` **im** Wort, nicht nur am Ende.
   `Ovand?` findet `Ovanti` **nicht**. Trefferliste zusätzlich über den Buchstabenabstand filtern.
8. **TMview** weltweit, mit Kontrolltest — **wenn er durchkommt.**
9. **Handelsregister** — Unternehmenskennzeichen.
10. **Domain und Social-Handles.**
11. **Skeptiker-Gegenprobe.**

⛔ **Töte nur mit Beleg.** In einem Durchgang wurden zwei Kandidaten auf einer Vermutung statt
einem Registerauszug erschlagen — einer davon wäre bei einer Wiederaufnahme fälschlich
durchgelassen worden, weil im Bericht stand, er sei „sauber und marktseitig frei". **Ein Kill aus
dem falschen Grund ist genauso teuer wie eine Freigabe aus dem falschen Grund.**

## Nizza-Klassen — ohne Sortimentsentscheidung ist die Prüfung wertlos

| Sortiment | Klassen |
|---|---|
| Bekleidung, Homewear, Pyjamas, Hausschuhe | **25** |
| Heimtextilien, Decken, Kissenbezüge | **24** |
| Taschen, Rucksäcke, Gepäck | **18** |
| **Möbel, Kratzbäume für Katzen, Betten/Nester/Körbe für Haustiere** | **20** |
| Näpfe, Bürsten, Käfige für Haustiere | **21** |
| Spielzeug für Haustiere | **28** |
| Onlinehandel damit — **immer mitprüfen** | **35** |

## 🔑 Welche Namensstruktur überhaupt überlebt — aus 20 geprüften Kandidaten

**19 von 20 sind gestorben.** Das Muster ist eindeutig:

| Struktur | Ergebnis | Warum |
|---|---|---|
| **Kurzes Phantasiewort, 5–7 Buchstaben** | ⛔ **ausnahmslos tot** — Rispe, Wispel, Zimbel, Kiesel, Rondala, Ovanda, Lyftra, Lorbek, Kordan, Muldana, Tavelo, Selvan, Nurela | Der Anfangsstamm-Korridor der Klassen 20/21/28 ist von chinesischen Amazon-Verkäufern und südeuropäischen Massenanmeldern so dicht besetzt, dass **fast jede Vierbuchstabenfolge Wortanfang einer lebenden Marke ist**. Bei kurzen Zeichen wiegt der geteilte Anfang schwer, weil kaum Restwort zum Unterscheiden bleibt |
| **Einzelnes deutsches Sachwort** | ⛔ tot — Halmen, Kiesel, Rankwerk, Quendel, Zwirbel, Dachkammer, Rispe | Benennt es Faser, Form, Machart oder Ort, ist es freihaltebedürftig (§ 8 Abs. 2 Nr. 2) oder im eigenen Vertriebskanal als **Warenbezeichnung** besetzt — und dann als Marke wertlos, weil sich die beschreibende Verwendung Dritten nicht verbieten lässt |
| **Zweigliedriges deutsches Kompositum, ≥ 9 Buchstaben** | 🟡 **das einzige, was durchkommt** | Je länger das Wort, desto unwahrscheinlicher hält ein Massenanmelder denselben Anfangsstamm |

⚠️ **Klasse 20 ist eine der am dichtesten belegten Klassen überhaupt** — jeder Möbelhersteller
Europas sitzt dort.

### Die Bauanleitung

1. **Zwei alltägliche deutsche Wörter, zusammengesetzt, mindestens neun Buchstaben.**
2. Beide Bestandteile gemeinfrei — aber die **Kombination** im Register unbesetzt.
3. **Erster Prüfschritt, vor allem anderen:** die ersten fünf bis sechs Buchstaben plus `?` in
   Kl. 20/21/28/35 müssen **null lebende Treffer** liefern. Wer das nicht schafft, ist raus, ohne
   zweiten Blick.
4. **Der zweite Bestandteil darf keine Produkteigenschaft benennen** — kein Material, kein
   Geräusch, keine Machart. Sonst § 8 Abs. 2 Nr. 2 und § 5 UWG.
5. **Und er darf keine unangenehme Alltagsbedeutung tragen.** „Sonnenfleck" fiel genau hier von
   grün auf gelb: **„Fleck" ist auf einem waschbaren Katzenbett die falsche Assoziation** — ein
   Problem, das kein Anwalt löst und kein Register zeigt.
6. **TMview über DE/EM/WO** — sonst ist der gesamte Bildmarkenbestand ungeprüft (siehe Falle 5).

⚠️ **Zwei Kandidaten starben nicht an ihrer Bauform, sondern nur daran, dass ihr erster
Bestandteil zufällig als Marke existiert** (Talgrund an `TALGØ`, Federgrund an `Federg`). Die
Struktur war richtig — das ist der Beleg, dass sie trägt.

## Je Treffer festhalten

| Feld | Warum |
|---|---|
| Registernummer, Inhaber, Klassen | Identifikation |
| **Verzeichniswortlaut** | Entscheidet, ob unser Geschäft getroffen ist — **nicht die Klassennummer** |
| Eintragungsdatum | **Benutzungsschonfrist = Eintragung + 5 Jahre.** Innerhalb der Frist ist der Treffer voll wirksam, auch bei Nichtbenutzung |
| Aktenzustand | „Anmeldung eingegangen" ist **kein toter Treffer**, sondern ein künftiges älteres Recht |
| Inhaber aktiv? Kanzlei? | Entdeckungswahrscheinlichkeit und Durchsetzungswille |

---

## Drei Dinge, die kein Registerauszug zeigt

**1. Unternehmenskennzeichen (§ 5 Abs. 2 MarkenG).** Entstehen durch **bloße Benutzung** im
geschäftlichen Verkehr, ohne jeden Registereintrag, und sind nach § 15 MarkenG durchsetzbar.
➡️ Immer zusätzlich Handelsregister und Google prüfen.

**2. Eine eigene Anmeldung schützt nicht.** Das DPMA prüft nur **absolute** Schutzhindernisse,
keine älteren Rechte Dritter. Eine Eintragung ist kein Freibrief, sondern nur die Erlaubnis, sich
im Streitfall zu wehren.

**3. Schutzende ist nicht Ende.** Nach § 47 Abs. 3 MarkenG kann die Verlängerungsgebühr noch
**sechs Monate nach Ablauf** mit Zuschlag nachgezahlt werden. Solange der Aktenzustand „Marke
eingetragen" lautet, ist sie in Kraft.

## Zusätzlich prüfen, unabhängig vom Markenrecht

**Irreführung nach § 5 UWG.** Klingt der Name nach einer Eigenschaft, die das Produkt nicht hat?
„Wolke" liegt an der Faserbezeichnung „Wolle" (Anhang I VO (EU) 1007/2011) — bei einem Sortiment
ohne Wolle ein eigenes Risiko, ganz ohne fremde Marke.

## Ergebnis

Bericht nach `namensrecherche.md` mit **Ampel**, Registerauszügen im Wortlaut, dem Abschnitt
**„Nicht belegt / offen"** und der **Skeptiker-Gegenprobe**.

⚠️ *Eine Prüfung, die alle eigenen Befunde überlebt, wurde nicht ernsthaft geprüft.* Auch
Fehlalarme dokumentieren — bei Lyftra war die „LYFT"-Sorge einer, und das aufzudecken war Teil
des Ergebnisses.

⚠️ **Das ersetzt keine anwaltliche Kollisionsprüfung.** Es zeigt, ob ein ernsthaftes Risiko
besteht — nicht, wie ein Gericht entscheiden würde. **Bei ROT: stoppen, nicht „trotzdem anfangen".**

⏰ **Das Register bewegt sich schnell.** Die kollidierende Ovanda-Anmeldung war bei ihrer
Entdeckung **17 Tage alt**. Vor dem Launch noch einmal nachprüfen.
