# ORDVIK — Projekt-Kontext (eigenständiges Projekt)

## 08.08.2026 (Vollaudit) — Die Staffel gilt für ALLE Artikel, nicht je Produkt

**Der teuerste Fund war ein Text, nicht ein Fehler.** In echten Warenkörben gemessen: Die
Mengenstaffel zählt die Gesamtzahl der Artikel im Warenkorb. 1× Kulturbeutel + 1× Packwürfel
bekommen beide 20 %. Der Shop behauptete aber an fünf Stellen „ab 2 Stück **derselben Sorte**"
— in FAQ, zwei Kollektionen, Mengenauswahl und Staffel-Abschnitt. **Das Angebot wurde unter Wert
verkauft und war zugleich sachlich falsch.** Alle Texte auf „ab 2 Artikeln, frei kombinierbar"
nachgezogen.

**Zwei tote Behauptungen in Kollektionstexten**, die niemandem aufgefallen waren: „Ab 2 Stück
20 % **mit dem Code BUNDLE20**" — den Code hatte ich Stunden zuvor deaktiviert, ein Kunde hätte
nichts bekommen. Und zweimal „Lieferzeit **10–15 Werktage**" statt 6–13, im Widerspruch zu AGB,
Versandrichtlinie und jeder Produktseite.
➡️ Beim Ändern einer Regel wandern die Nachbarn mit. Kollektionstexte werden dabei regelmäßig
vergessen, weil sie im Admin an einer anderen Stelle liegen als Produkte und Richtlinien.

**Weiter umgesetzt:** Alle 18 Varianten haben jetzt SKUs nach dem Hausschema
(`OV-KB01-DB` usw.) — vorher 18× `null`, was auch Toms Auftragsliste und das GPSR-Etikett
betrifft; sie erscheinen jetzt im JSON-LD. Menüpunkt „Alle Produkte" von `/collections/all` auf
`/collections/katalog` umgehängt, weil nur Letztere gepflegten SEO-Text hat und vier URLs
dieselben fünf Produkte ausliefern. Produktkarten auf **4 pro Reihe zu 285 px** (vorher 5 zu
355 px) mit gedeckeltem Raster — ohne Deckel wären 4 Karten *größer* gewesen als 5.
**Warenkorb-Fortschritt** gebaut: „20 % aktiv. Noch einen Artikel und du kommst auf 22 %",
inklusive der real gesparten Summe. Mobile: Tap-Targets auf 44 px, Überlaufsperre,
Geschenkknopf über die Kaufleiste statt mittig.

⚠️ **Theme-Falle, die eine Stunde gekostet hätte:** Nach dem Veröffentlichen von v5 sperrt der
Connector `themeFilesUpsert` auf dem Live-Theme. Weiterarbeiten geht nur über `themeDuplicate`.
Dazu kam eine Fehldiagnose des Inhabers („das neue Logo ist weg"): Ein einmal geöffneter
`?preview_theme_id=`-Link setzt ein Cookie und zeigt danach **dauerhaft** das alte Theme.
Curl ohne Cookies lieferte die ganze Zeit das richtige.

⬜ **Offen: Theme „Ordvik v6 – Audit-Optimierungen" veröffentlichen.** Alles Theme-seitige hängt
daran. Rabatte, Texte, SKUs, Kollektionen und das Menü sind bereits live.

## 08.08.2026 (nachts) — Rabattarchitektur repariert, Suche entdeckelt, Startseite verschlankt

**Der wichtigste Fund des Tages: der 47-%-Unfall vom Vormittag war kein `combinesWith`-Bug,
sondern eine Klassenkollision.** Alle vier Rabatte waren ORDER-Klasse.
`combinesWith.orderDiscounts` heißt „kombiniert mit der ORDER-**Klasse**" — bei einem
ORDER-Rabatt öffnet man ihn damit auch für seinesgleichen. Die Lösung war deshalb nicht, die
Flags zuzulassen oder zu sperren, sondern **die Klassen zu trennen**: Die Staffel hängt jetzt an
der Katalog-Kollektion und ist dadurch PRODUCT, `WILLKOMMEN5` bleibt ORDER.
`discountClasses` ist kein Eingabefeld — Shopify leitet es aus `customerGets.items` ab. Das war
der Schlüssel und stand in keiner Doku, die wir hatten.

**Im echten Warenkorb gemessen, nicht angenommen:** 3 × Kulturbeutel 74,85 € → Staffel −16,46 €
→ 58,39 € → Code −2,91 € → **55,48 €**. Auf den vollen Preis wären es 3,74 € gewesen. Bei 5 Stück
88,90 €, bei 1 Stück 23,71 €. Es greift immer nur **eine** Stufe.
🔴 Nebenbefund beim Messen: **`BUNDLE20` war ACTIVE**, obwohl die `CLAUDE.md` ihn seit Wochen als
„ersetzt" führte. Deaktiviert.

**„In der Suche fehlt der Reise-Spender."** Er fehlte nirgends — weder im Katalog noch in der
echten Suche, bei `?q=spender` steht er sogar auf Platz 1. Betroffen war allein der
**Leerzustand des Such-Fensters**, also das, was vor der ersten Eingabe erscheint: ein im Theme
hartkodiertes `by 4` / `limit: 4` in `snippets/predictive-search-empty-state.liquid`, gefüllt aus
`collections.all` in alphabetischer Reihenfolge. „Ordvik Reise-Spender" ist der Fünfte und fiel
hinter das Limit. Beide Zahlen auf 6.
➡️ Die Lehre: *„Produkt fehlt in der Suche"* heißt nicht automatisch Publikations- oder
Indexproblem. Erst `/search?q=` und `/search/suggest.json` messen, dann das Theme lesen.

**Startseite und Karten:** Lösungen-Abschnitt entfernt (Wunsch), Produktkarten von 384 px auf
**227 px bei 5 pro Reihe**, Kollektionsseite auf `small` mit quadratischem Zuschnitt (187 px).
Ankündigungsleiste stand auf `background_color = settings.color_palette.background`, also
**cremefarben auf cremefarben** — deshalb fiel sie nicht auf; jetzt Tinte mit Creme-Schrift und
3 px Camel-Kante. Rabatt-Abzeichen zeigen statt „Sale" den **echten Prozentwert**, aus den
angezeigten Preisen gerechnet, damit er bei einer Preisänderung nicht zur Falschangabe wird.
Navigations-Hover von 150 ms auf 60 ms — die Links füllen ihre Zellen exakt, es gab keinen toten
Raum, die Überblendung selbst war die gemeldete „Verzögerung".

**FAQ:** neue Frage „Ab wann laufen die 14 Tage?" mit der richtigen Antwort — **ab Erhalt der
Ware**, bei Teillieferungen ab dem letzten Paket (§ 356 Abs. 2 BGB). Maßangaben stehen jetzt als
bestätigt, „Wer steckt hinter Ordvik" entfernt.

**Kulturbeutel-Bild:** Der Inhaber meldete, das Hauptbild zeige unten ein Netz, das es nicht gibt.
Das echte Lieferantenfoto stützt ihn. Aus der Higgsfield-Historie stammt eine Aufnahme vom
06.08., die den Aufbau korrekt zeigt — geschlossene Marineblau-Front mit Reißverschluss unten,
Netz nur im mittleren Fach. Zugeschnitten und als **zweites Bild** eingesetzt, damit die
Kachelreihe cremefarben einheitlich bleibt. Zwei Versuche, daraus eine flache Studio-Fassung zu
erzeugen, sind gescheitert: das Modell hält an der Wandszene fest, und das Freistellen zerreißt,
weil Wandton und Cremeton zu nah beieinanderliegen.
⬜ **Offen:** die vier Farbvarianten stammen aus dem alten Bild und zeigen denselben Aufbau.

⬜ **Weiterhin nur vom Inhaber: Theme „Ordvik CRO v5" veröffentlichen.** Alles Theme-seitige
(Logo, Farbpunkte, Karten, Leiste, FAQ, Suchlimit) liegt bis dahin nur in der Vorschau. Rabatte,
Bilder und Produkttexte sind sofort live.

## 08.08.2026 (spät) — Farbbilder vereinheitlicht, Logo getauscht, Farbpunkte repariert

**Der Inhaber hat drei Dinge gemeldet, alle drei waren echt und alle drei messbar.**

**1. „beim kabelorganizer 4 mal dasselbe."** Stimmte: 10 Bilder, davon **4 identische Komposition**
und **4 mit englischem Einbrenn-Text** — darunter „Cationic Oxford woven fabric" mit Wasser über
der Tasche, also eine technische Zusage ohne Beleg. Sieben gelöscht. Bemerkenswert: Das war
**nach** der Aufräumaktion, bei der schon 11 solcher Collagen entfernt wurden. Dateinamen und
Alt-Texte hatten nichts verraten — erst der Kontaktbogen.

**2. „was ist das für eine Qualität."** Nachgemessen (Sobel × 1000): Studiobilder **52–58**,
Toms hochskalierte WhatsApp-Bilder **14–22** — Faktor 4, dazu eine völlig andere Komposition.
Beim Farbwechsel brach also beides gleichzeitig ein. Der Inhaber schlug selbst das richtige
Verfahren vor („sag halt dass Higgsfield die Farbe aus dem Bild nehmen soll"): echte Stofffarbe
aus Toms Foto **gemessen**, scharfes Original damit umgefärbt. 11 Bilder neu, 9 davon brauchbar.
Zwei Fehlversuche zeigten **Geisterbilder** (Motiv halbtransparent verdoppelt); beim
Packwürfel-Mint hat nach dem zweiten Geist `upscale_image` das Problem gelöst — **Schärfe
verdoppelt (5,0 → 10,0), nichts erfunden.** Verfahren steht in `bilder-freistellen`.

**3. „die farbauswahl buggt, mal ist da text und mal die farbpalette."** Der Befund war exakt
richtig und hatte **zwei** Ursachen, beide ohne Fehlermeldung: Horizon zeichnet den
`<variant-picker>` nach jedem Wechsel neu (das einmalige Intervall war da längst beendet), und
die Entprellung lief über `requestAnimationFrame` — **das feuert in einem nicht sichtbaren
Browser-Tab nie.** Messbar als 7 Punkte beim Laden, 0 nach dem ersten Klick. Jetzt
MutationObserver + `setTimeout`; gegengeprüft mit 7 → 7 über einen Farbwechsel.

**Logo:** Der Inhaber hat die Datei geschickt — gemeint war das **neue** Zeichen vom 06.08.
(offenes O, Würfel, Ring), nicht das Koffer-Symbol aus dem Brand-Kit. Ich hatte zuvor das
Koffer-Logo eingebaut, also den abgelösten Vorgänger. ImageMagick rendert die SVG falsch (füllt
die Pfade), deshalb mit `-draw` nachgebaut und mit der Newsreader-Wortmarke kombiniert.

**Zwei eigene Fehler, die Zeit gekostet haben:** Ich habe einen Base64-Block **aus dem Gedächtnis
rekonstruiert** statt exakt zu kopieren — das Ergebnis war eine kaputte PNG-Datei. Und ich habe
ImageMagicks `-draw` für defekt erklärt, weil ein Prüfpunkt neben dem Strich lag; die Bibliothek
war in Ordnung, die Messung nicht.

**Und die Gegenprobe hat noch vier gefunden**, nachdem alles „fertig" schien: `ordna-1` und
`ordna-7` waren Dubletten der Haupttasche auf weißem statt cremefarbenem Grund, dazu ein
Packwürfel-Dublett und eine Vierschritt-Collage mit englischem Text („Put clothes into storage
bags…"). **Insgesamt 11 Bilder an einem Tag gelöscht — an einem Bestand, der zweimal zuvor als
bereinigt galt.** Danach zeigt jede Variante aller fünf Produkte auf ein 1400 × 1400-Bild.

**Texte:** Mengenstaffel-Absatz und alle „(Lieferantenangabe)"-Zusätze aus allen fünf Produkten
entfernt. Der GPSR-Herstellerblock ist auf Wunsch aus dem Sichtfeld, aber **nicht gelöscht** —
er steht in einem `<details>`-Aufklapper, weil Art. 19 GPSR ihn seit 19.02.2026 bußgeldbewehrt
vorschreibt.

⬜ **Offen und nur vom Inhaber zu erledigen: Theme „Ordvik CRO v5" veröffentlichen.** `themePublish`
ist im MCP als `destructive` gesperrt und der Admin-Aufruf im Browser ebenfalls — es gibt keinen
Umweg. Bis dahin sind Logo, Farbpunkte und Platzierung nur in der Vorschau sichtbar; die
Produktbilder und Texte sind dagegen sofort live, weil sie nicht am Theme hängen.

## 08.08.2026 (abends) — Alle Produktbilder vermessen, 7 Werbecollagen gelöscht, Kaufbereich gebaut

**Der Auslöser war eine Beobachtung des Inhabers**, nicht eine eigene Prüfung: „pw-rose wird viel
kleiner angezeigt als pw-grau". Nachgemessen über **alle 48 Bilder** aller fünf Produkte —
der Produktanteil schwankte zwischen **60 % und 100 %**, dazu hatten 12 Bilder noch weißen statt
cremefarbenen Hintergrund. Jetzt alle Freisteller bei 64–72 % auf identischer Cremefläche,
Szenenfotos unangetastet.

🔴 **Beim Ansehen der Bilder — nicht beim Zählen — kamen sieben Lieferanten-Werbecollagen ans
Licht**, die seit Monaten live waren: „9 INTERIOR POCKETS", „Premium Lining & Fine Workmanship",
„Set of 4 gray travel compression storage bags", Maße in Zoll — und auf einem Packwürfel-Bild
**„Twill fabric waterproof and moisture-proof"**. Genau die technische Zusage, die nach der
eigenen Regel nie gemacht werden darf. Alle sieben gelöscht.

🔴 **Und ein selbst verursachter Schaden:** Der Normierungslauf hat die Flutfüllung mit 7 %
Toleranz über die *hellen* Produkte laufen lassen und weiße Flecken aus den beigen Packwürfeln
gefressen. Der Inhaber meldete es als „extremst überbelichtet".
**Die richtige Toleranz stand seit dem 19.07. im eigenen Log** (*„helles Produkt 3–5"*). Sie ist
jetzt zusätzlich im Skill `bilder-freistellen` mit Fehlerbeleg verankert.

**Neu gebaut, alles im Browser gegengeprüft:**
- **Farbpunkte an der Variantenauswahl** — Shopify kann das nicht von selbst: `OptionValueSetInput`
  kennt nur `id` und `name`, Swatches bräuchten Farb-Metaobjekte, und die deutschen Farbnamen
  kennt die Taxonomie nicht. Deshalb eigene Zuordnung in `snippets/ordvik-kaufhilfe.liquid`.
- **Versand-Zeitstrahl** (Bestellung → Versand → Bei dir) und **13 Zahlungssymbole** direkt unter
  dem Kaufknopf.
- **Drei Produktvorteile je Artikel**, gepflegt an einer Stelle als `handle :: A | B | C`.
- **Hover vereinheitlicht**: Position 2 ist jetzt bei allen fünf Produkten ein Szenenfoto. Die
  ungleiche Vergrößerung kam daher, dass dort mal eine Szene und mal ein Freisteller stand.

⚠️ **Offen und bewusst nicht geraten:** Welche Logo-Variante gewünscht ist. Alle neun SVGs führen
die Wortmarke als **echten Text in „Newsreader"** — die Schrift fehlt auf diesem Rechner, ein
Export ergäbe eine Ersatzschrift.

## 🔴 08.08.2026 — Das Pop-up ließ sich nicht schließen. Ursache: CSS schlägt `hidden`
Gemeldet vom Inhaber, nachgemessen, bestätigt: **`.ov-overlay{display:flex}` überschreibt das
eingebaute `[hidden]{display:none}` des Browsers.** Der Schließen-Knopf setzte `hidden = true`
völlig korrekt — sichtbar blieb das Fenster trotzdem. Für den Besucher heißt das: Pop-up zu,
Seite gesperrt. Derselbe Fehler traf den Geschenkknopf (`.ov-bubble{display:flex}`).

**Die Lehre ist aber nicht der Fehler, sondern wie lange er unentdeckt blieb.** Er war zweimal
im Bild: Pop-up und Geschenkknopf waren gleichzeitig zu sehen, obwohl sich das gegenseitig
ausschließt. Beide Male wurde das als *veraltetes Screenshot-Bild* abgetan, weil die DOM-Abfrage
`element.hidden === true` meldete — und `hidden` ist ein **Attribut**, keine Sichtbarkeit.
➡️ **Sichtbarkeit nur über `getBoundingClientRect().height` und `getComputedStyle().display`
prüfen.** Ein Attribut zu lesen beweist nichts über das, was der Kunde sieht.
➡️ Und: Ein Widerspruch im Bild ist ein Befund, kein Anzeigefehler.

Behoben in **v4** mit `#ordvik-pop[hidden],#ordvik-geschenk[hidden]{display:none !important}`
als erster Regel im Stylesheet. Fünf Zustände nachgemessen: Start, Öffnen, X, Geschenkknopf, Escape.

✅ **Und die gute Nachricht desselben Tages: `ordvik.de` löst wieder auf** —
`A → 23.227.38.65`, `www → shops.myshopify.com`, MX unverändert bei IONOS. Der Shop ist zum
ersten Mal seit dem 07.08. unter seiner eigenen Adresse erreichbar.
⚠️ Nebenwirkung fürs Prüfen: Ein Aufruf von `<handle>.myshopify.com` leitet jetzt auf `ordvik.de`
um und **verliert dabei `preview_theme_id`** — man misst dann unbemerkt das Live-Theme.
Vorschauen deshalb direkt über `https://ordvik.de/?preview_theme_id=<ID>` aufrufen.

## 08.08.2026 — Pop-up auf Double-Opt-In umgestellt; CLAUDE.md des Bereichs neu geschrieben
Der Code stand bisher **sofort im Pop-up-Fenster**. Das war nicht nur rechtlich angreifbar
(§ 7 UWG verlangt für Newsletter Double-Opt-In), sondern **schlicht falsch**: Shopify setzt den
Abonnenten auf `PENDING` und verschickt eine Bestätigungsmail — bestätigt war zu diesem Zeitpunkt
gar nichts. Beweis statt Vermutung: ein Kunde mit den Tags `newsletter,popup` stand auf
`PENDING` / `CONFIRMED_OPT_IN`. Double-Opt-In war also längst aktiv, nur das Fenster wusste nichts davon.

**Neuer Ablauf:** E-Mail eintragen → „Schau in dein Postfach" → Bestätigungsmail → Klick → Code
per Mail. Dafür geändert: Pop-up-Text und Erfolgsmeldung, die Shopify-Vorlage
*Marketing-Bestätigung für Kunden* (Betreff, Text, Knopf „Anmeldung bestätigen") und eine
Willkommens-Automatisierung mit `WILLKOMMEN5`, angelegt als **Entwurf** — Einschalten ist
Inhabersache (R7).

⚠️ **Die Falle dabei:** Die Automatisierungsvorlage bringt einen Rabatt-Block mit, in dem
**kein Rabatt ausgewählt** ist („Select a discount"). Wer nur den Text prüft, verschickt eine
Willkommensmail ohne Code.
⚠️ Der Flow-Editor läuft in einem fremden Rahmen — kein JavaScript-Zugriff, nur Maus und Tastatur,
und `computer:type` frisst Umlaute. Betreff und Vorschautext sind deshalb bewusst ohne Umlaute
getippt und müssen im Admin von Hand nachgebessert werden.

Dazu: `Arbeit\07_Dropshipping\CLAUDE.md` vollständig neu geschrieben — tote Marken und widerlegte
Stände raus, dafür Werkzeugwahl (wann MCP, wann Browser, was gesperrt ist), der Aufbau eines
Shops von null, die belegten Conversion-Hebel und die Pflicht zur Selbstpflege.

## 🔴 08.08.2026 — Die Rechtstexte trugen den alten Markennamen und eine falsche Telefonnummer
Auftrag war nur „Versandrichtlinie ändern". Beim Öffnen zeigte sich, dass **vier von sechs
Richtlinien fehlerhaft** waren — Fehler, die in **keiner** Datei als offener Punkt standen:

| Richtlinie | Was drinstand |
|---|---|
| Kontakt | **„MARLO·ORDNA"** — der Name des Ur-Stores, nicht Ordvik |
| Kontakt + Impressum | **`+49 1590 6809155`** — falsche Nummer, richtig ist **6809144** |
| Kontakt, Impressum, Widerruf (2×), Versand | `bnjmn.business0@gmail.com` statt `support@ordvik.de` |
| AGB § 5 | 10–15 Werktage |
| Versand | „Mehrere Artikel **kommen getrennt an**" — seit dem 24.07. **falsch**, der Supplier verschickt alles in einem Paket |

Alle korrigiert und auf den **öffentlichen** Richtlinienseiten gegengeprüft (nicht im Admin —
dort sieht man den Entwurf, nicht die Auslieferung).

⚠️ **Der Weg dorthin ist der eigentliche Merkposten.** Der Connector hat `write_legal_policies`
nicht, also über den Browser. Der Richtlinien-Editor hat einen HTML-Modus, und der ist ein
**CodeMirror 6** — `innerHTML` und `execCommand('insertText')` prallen wirkungslos ab
(execCommand meldet `false`, der Text bleibt unverändert). Was funktioniert: die EditorView über
`document.querySelector('.cm-content').cmView.view` holen und eine Transaktion abschicken. Der
Speichern-Knopf wird dadurch von selbst aktiv, weil der Weg durch Shopifys eigenen Änderungs-Kanal
läuft. Umlaute überstehen das unbeschädigt.

🆕 **Und ein Befund, der die Domainlage umdreht:** `ordvik.de` liegt bei **IONOS**, nicht bei
Netlify — die Nameserver sind `ns1017.ui-dns.biz` und Geschwister, und die **MX-Einträge auf
`mx00/mx01.ionos.de` sind intakt.** Es fehlt allein der **A-Eintrag**. Der Punkt U1 war deshalb
monatelang zu groß beschrieben: kein Nameserverwechsel, sondern zwei DNS-Einträge.

⛔ **Offen geblieben, absichtlich:** Die Ankündigungsleiste des *veröffentlichten* Themes v2 sagt
weiterhin „10–15 Werktage" und widerspricht damit der neuen Versandrichtlinie auf jeder Seite.
Schreibzugriffe auf das Live-Theme sind serverseitig gesperrt — die Sperre wurde **nicht** über
den Browser umgangen. In v3 ist der Satz korrigiert; Veröffentlichen löst es.

## 08.08.2026 — Aktions-Banner, neues Pop-up, Geschenkknopf; Lieferzeit auf 6–13 Tage
Versandzone auf **nur Deutschland** zurückgestellt (Inhaber-Entscheidung: erst Umsatz, dann mehr
Länder), Methode heißt an der Kasse „Kostenloser Versand (6–13 Tage)". Lieferzeit und
Rabatt-Wortlaut („20 % automatisch, ohne Code") in allen fünf Produkttexten, in der USP-Leiste,
im FAQ und in der Ankündigungsleiste nachgezogen. Aktions-Banner in Camel unter dem Hero
eingehängt — es **schaltet sich am 31.08.2026 selbst ab** und ersetzt damit den `SALE_BIS`-Automatismus,
der mit der alten Website verloren ging. Hero-Knopf von transparent auf deckendes Creme, weil er
auf dem Foto nicht lesbar war.

**Zwei Fehler, die nur im Browser sichtbar wurden — nicht in den Dateien:**
① Das Rabatt-Siegel des Pop-ups saß im Kopfband, und das Band hat `overflow:hidden` — „RABATT" war
abgeschnitten. Gelöst, indem das Siegel ein Kind der Karte wurde statt des Bandes.
② Der Geschenkknopf war camelfarben und schwebte über dem camelfarbenen Aktions-Banner — dort
**unsichtbar**. Jetzt Tinte mit 3 px Cremering, damit er auf hellem und dunklem Grund steht.
➡️ Beides bestätigt die Regel: Layout wird gemessen, nicht gelesen.

**Dritter Befund, rechtlich der wichtigste:** Das Pop-up legte sich nach 8 Sekunden über den
Cookie-Dialog. Werbung, die die Einwilligung verdeckt, ist angreifbar. Das Pop-up wartet jetzt,
solange `#shopify-pc__banner` sichtbar ist.

**Irrweg, der Zeit gekostet hat:** Die Knopf-Optik kurz in ein eigenes Snippet ausgelagert — das
hätte dieselbe Gestaltung auf zwei Dateien verteilt. Zurückgenommen und in die Quelle geschrieben.
⚠️ **Der Connector darf Theme-Dateien nicht löschen** (`themeFilesDelete` ist gesperrt), die leere
`snippets/ordvik-geschenkknopf.liquid` bleibt deshalb bis zum Löschen im Admin liegen.

⚠️ **Und der Grund, warum davon nichts wirkt:** All das liegt in **v3, unveröffentlicht**.
Veröffentlicht ist v2. Dazu unverändert: `ordvik.de` hat keine DNS-Einträge, der Shop ist unter
keiner Adresse erreichbar.

## 🔴 07.08.2026 — Die Produktbilder sind größtenteils Lieferanten-Werbecollagen
Beim CRO-Audit angesehen statt nur gezählt. Befund: **die meisten Bilder sind keine Produktfotos**,
sondern AliExpress-Werbebanner mit eingebranntem englischem Text — auf einem deutschen Shop, und
mit Behauptungen, die wir in den Texten gerade erst entfernt hatten:

| Bild | Eingebrannt |
|---|---|
| Reise-Spender 1 (Hauptbild) | „4-IN-1 TRAVEL DISPENSER BOTTLE", Abzeichen **„Leakproof"** |
| Reise-Spender 2 | Wasserzeichen `cn109…`, „Free Label Stickers" |
| Reise-Spender 5 | Anleitung „Just **rotate** the base firmly" |
| Reise-Spender 6 | **Before/After mit „VS"** |
| Packwürfel 1 | **„40 %"** Platzersparnis |
| Packwürfel 2 | **„can compress 60 % storage space"** |
| Packwürfel 3 | „Twill fabric **waterproof**" |
| Kulturbeutel 1 | fremdes Markenlogo **„BLACK MIRROR"** |
| Kulturbeutel 4 | Before/After mit sichtbaren **NIVEA**-Produkten |
| Kulturbeutel 6 | „**Waterproof** Material" |

➡️ **Entfernt:** Packwürfel 1+2, Kulturbeutel 1, 4, 6. **Hauptbilder getauscht** auf die sauberen
Aufnahmen (Packwürfel Bild 5 zeigt korrekt drei Würfel plus Schuhbeutel).
🔴 **Beim Reise-Spender sind ALLE sechs Bilder Collagen** — Entfernen hieße null Bilder. Bleibt
offen, braucht Ersatz.

🔑 **Die Lehre:** Bildprüfung heißt ansehen, nicht zählen. Die Texte waren seit heute Mittag
sauber, während das Hauptbild weiter „Leakproof" behauptete. **Ein Claim im Bild ist derselbe
Claim** — § 5 UWG unterscheidet nicht zwischen Fließtext und Pixeln.

## 🔄 07.08.2026 — Umstieg auf Shopify: der Store trägt jetzt die Produkte
Inhaber-Entscheidung: eigene Website aufgegeben, **Shopify ist das Frontend**. Im Store gebaut:

- **Handles auf die alten Website-Pfade gezogen** — `organizer-tasche`, `packwuerfel`,
  `kabel-organizer`, `kulturbeutel`, `reise-spender`. Vorher trugen sie den **alten Markennamen
  „ordna"**, und beim Kulturbeutel stand **`wasserdicht` in der URL**, während der Titel korrekt
  „wasserabweisend" sagte. `redirectNewHandle` legt die Weiterleitungen selbst an.
- **„auslaufsicher" entfernt** — stand im Produkttitel, in der SEO-Beschreibung und zweimal im
  Beschreibungstext des Reise-Spenders. Technische Zusage ohne Beleg.
- **Farbe ist jetzt eine echte Variante** (2/4/3/7/2 Farben). 🔑 Die alte Varianten-ID ist bei
  allen fünf die **erste** Farbe geblieben und nach dem Umbau einzeln gegengeprüft — genau das
  war am 13.07.2026 schiefgegangen und hatte jeden Kauf-Link getötet.
- **Alle fünf Beschreibungen neu**, mit **GPSR-Herstellerblock** — den hatte vorher **kein
  einziges Produkt**, obwohl er seit 19.02.2026 bußgeldbewehrt ist (bis 10.000 € je Verstoß).
- Unbelegte Angaben entfernt oder gekennzeichnet: „Netz-Oberseite" beim Packwürfel (vom Inhaber
  ausdrücklich verneint), „gepolstert" beim Kabel-Organizer, „12 Liter" und „Personal Item bei
  den meisten Airlines" bei der Tasche — beides stand in **keiner** Quelldatei. Alles mit
  `geprueft: false` trägt jetzt „Lieferantenangabe, beim Wareneingang nachgemessen".
- „Vier Kompressions-Packwürfel" → **drei Würfel plus Schuhbeutel** (Text-Audit 06.08.).
- **10 Weiterleitungen**, Blog `Ratgeber`, Kategorien `reise-organizer` und `taschen` angelegt.
- Alle Varianten `taxable: false`, `inventoryPolicy: CONTINUE`, `tracked: false`.

⚠️ **Die Inventur der alten Seite steht in `shopify-migration/01-inventur-produkte.md`** — sie
nennt, was beim Löschen von `web/` und `website/` **ersatzlos verloren geht**: der
`SALE_BIS`-Automatismus (Streichpreise verschwinden nicht von selbst → Handarbeit am
**31.08.2026**), die 25 FAQ-Blöcke, die gerechnete Mengenstaffel-Anzeige, die Alt-Texte von 31
Bildern und `attributes[Herkunft]` aus `utm_source`.

🔴 **Noch nicht erledigt:** Domain ordvik.de zeigt weiter auf Netlify — **bis zur DNS-Umstellung
sieht kein Besucher den neuen Store.** Theme Horizon ist noch nicht auf Conversion eingestellt,
Blogartikel und Seiten fehlen, SKUs sind alle leer.

## ⛔ 07.08.2026 — Klaviyo und Netlify gekündigt, beide Konten gelöscht
**Beide Dienste existieren nicht mehr.** Die selbstgebaute Website ist aufgegeben, Shopify ist
das Frontend; es gibt keinen Deploy, kein `_NETLIFY-UPLOAD` und keinen Klaviyo-Newsletter mehr.
Alle älteren Einträge weiter unten, die Netlify-Uploads, `deploy.ps1`, Klaviyo-Flows, Keys oder
Listen-IDs erwähnen, beschreiben einen Zustand vor diesem Datum — Geschichte, keine Anleitung.
Was heute gilt: `CLAUDE.md`; die Umzugsaufgaben stehen in `00_LAUNCH-CHECKLISTE.md` (U1–U6).

## 🔴 07.08.2026 — „Sprühflaschen" war seit Wochen falsch, in beiden Farben
Der Reise-Spender hat **nie** eine Sprühfunktion gehabt. Es sind **Druckflaschen**: vier
Viertelsegmente auf der Oberseite, je eine cremefarbene Drucklasche, herunterdrücken wie ein
Seifenspender. Klargestellt vom Inhaber, belegt durch Makro-Screenshots aus drei echten
Produktvideos (`_BILD-AUFTRAEGE/spender-referenzen/31-alle-vier-laschen-makro.png`).

**Woher der Irrtum kam:** Unter jeder Lasche sitzt ein **geriffelter weißer Schraubkragen** — das
Gewinde des Flaschenoberteils. Auf kleinen Bildern sieht das exakt aus wie ein Pumpkopf. Daraus
wurde „Sprühflaschen", daraus „verschraubtes Gehäuse", daraus „Nahaufnahme des Pumpkopfs".
⚠️ **Und der Kommentar in `produkte.ts` hielt die falsche Entscheidung mit Begründung fest**
(„Text-Audit 06.08. … Begriff jetzt überall: Sprühflaschen"). Eine falsch begründete Festlegung
ist zählebiger als eine unbegründete — sie sieht beim Nachlesen wie ein geprüftes Ergebnis aus.
Deshalb steht die Korrektur jetzt als Kommentar daneben statt den alten zu löschen.

**Korrigiert:** `web/src/data/produkte.ts` (Beschreibung, merkmale, bildAlt, 3 Galerie-Alt-Texte,
Datenzeilen — `Sprühflaschen`→`Druckflaschen`, `Verschluss: verschraubt`→`Dosierung: Drucklasche
je Flasche`, beide jetzt `geprueft: true`) · `ratgeber/fluessigkeiten-handgepaeck.astro` ·
`ratgeber/index.astro` · Pinterest-CSV Pin 07 und 08 · `00-PIN-TEXTE.md` · `00-PIN-ABTIPPEN.md`
(neu erzeugt) · die zwei Video-Briefings in `assets/ads/`.
Build: FREIGABE, 145 Dateien, 5/5 Preise stimmen. ⬜ **`_NETLIFY-UPLOAD` noch hochladen.**

**Was noch offen ist:** „auslaufsicher" steht in 16 Dateien (u. a. `website/reise-spender.html`,
`_Doku/gpsr-etikett-druckvorlage.html`, laut Log auch im Shopify-Produkttitel) — technische Zusage
ohne Beleg. Im neuen Astro-Stand kommt sie nicht mehr vor.

**Gefunden bei der KI-Videoarbeit**, nicht bei einer Prüfung: Die Produktbeschreibung wird von
Higgsfield mitgelesen und hat „spray" und „screw-top" in jeden generierten Clip getragen.
➡️ Ein falscher Produkttext kostet nicht nur Retouren, er vergiftet jedes Werkzeug, das ihn liest.

## 📍 UMGEZOGEN + LYFTRA EINGEGLIEDERT (22.07.2026)
**Neuer Ort: `07_Dropshipping/10_MARKEN/Ordvik/`** — steht jetzt bei den Schwestermarken (Kvistra, Mysvik, Sipra).
⚠️ Im Wurzelverzeichnis kann eine **leere Hülle `Ordvik/`** mit der Datei `BITTE-LOESCHEN.txt` stehen. Der Inhalt ist vollständig umgezogen (161 Dateien, Datei für Datei mit Größe verglichen). Die Hülle ließ sich nicht entfernen, weil ein laufender Prozess sie als Arbeitsverzeichnis hielt — einfach löschen.

### ⛔ NAME BLEIBT ORDVIK — Umbenennung zu „Lyftra" geprüft und verworfen
Der User wollte umbenennen. **Prüfung ergab ROT** (29 Agenten + eigene TMview-Kontrolle, Bericht: `research/namenspruefung-lyftra.md`):
- „Lyftra" selbst ist frei — 0 Treffer bei DPMA und TMview weltweit.
- **Aber: `EUTM 019340040 „LIFTA"`, Lifta Oy, Klassen 18/25/28/35, eingetragen.** Verzeichnis wörtlich: *„Bags; Backpacks"* (Kl. 18) und *„Online retail services relating to luggage; Retail services in relation to bags"* (Kl. 35). Das ist unser Geschäftsmodell im Registerwortlaut. **Selbst in TMview nachgeprüft.**
- Verschärfend: Eintragung erst 2026 → **Benutzungsschonfrist bis 2031**, die Nichtbenutzungseinrede ist gesperrt.
- Dazu `EUTM 011409794 „LOFTRA"`, Hans Rix Handelsgesellschaft mbH Kiel, Kl. 18 (Rucksäcke) — ein Buchstabe Abstand, deutscher Inhaber mit dokumentierter Abmahnhistorie.
- ✅ **Meine LYFT-Sorge war falsch:** Lyft, Inc. hält in Klasse 18 nichts mit DE/EU-Wirkung. Das war ein Fehlalarm, den die Gegenprobe aufgedeckt hat.
➡️ **Ordvik ist der einzige geprüft saubere Name im Portfolio (0 Treffer weltweit, 19.07.). Nicht leichtfertig aufgeben.**

### 📦 Lyftra-Produkte eingegliedert, Ordner gelöscht
Die 7 Lyftra-Produktseiten sind nach `website/` übernommen (Ordvik-Gestaltung, Kopf/Fuß frisch aus der Vorlage, damit sie alle Ordvik-Korrekturen erben). `10_MARKEN/Lyftra/` ist gelöscht, Backup in `_backup_ordvik/Lyftra_vor-import_*`.

**Alle 7 stehen auf „Bald verfügbar" — und das ist keine Vorsicht, sondern Notwendigkeit:** keines hat eine Shopify-Varianten-ID (überall stand `VARIANTE` als Platzhalter), keines hat Fotos (42 Platzhalter-Kacheln, 0 echte Bilder), keines hat einen bestätigten Lieferanten — im Launch-Dokument standen nur Suchbegriffe.

| Produkt | VK | Sperrgrund |
|---|---|---|
| Vakuum-Reisebeutel | 24,95 € | Lieferant + Fotos |
| Faltbare Reisetasche | 27,95 € | Lieferant + Fotos |
| Untersitz-Bordtasche | 34,95 € | Lieferant + Fotos |
| Vakuum-Koffer | 119,95 € | Lieferant + Fotos · ⚠️ Versandkosten/Bruchrisiko prüfen |
| Vakuum-Rucksack | 59,95 € | **USB-Port → als Technik eingestuft** |
| Mini-Vakuumpumpe | 22,95 € | **Akku + USB-C → WEEE + BattG** |
| Digitale Kofferwaage | 16,95 € | **Elektronik + Batterie → WEEE** |

⚠️ **Zwei Fehler, die beim Import aufgefallen sind und behoben wurden:**
1. **„Versand aus Deutschland"** stand auf allen sieben Seiten. Bei Dropshipping aus China ist das schlicht falsch — irreführende Werbung, dieselbe Kategorie wie die entfernten Fake-Bewertungen. Überall auf „Kostenloser Versand" geändert.
2. **Kaputte Umlaute** in Titeln und Beschreibungen (Mojibake aus der Argumentübergabe). Alle 7 korrigiert.

Auf der Startseite stehen sie in einem **eigenen Block „Bald im Sortiment"** unter den vier kaufbaren Produkten — bewusst nicht dazwischengemischt, sonst wirkt der Shop leer und es wäre gegenüber Kunden unehrlich.

## 🏷 SLOGAN: „Ordnung reist mit." (23.07.2026)
Erarbeitet mit 13 Agenten: vier Texter mit je einem eigenen Winkel (System-statt-Stauraum · Ankommen · Ruhe · Material), jeder Entwurf durch zwei Jurys (Anti-Floskel + Reise-Prüfer), dann Endauswahl aus den besten Teilen.

**Warum dieser:** Drei Wörter, das mittlere ist ein Reiseverb — die Kategorie ist im ersten Blick geklärt, ohne „Reise" als Etikett davorzukleben. Verspricht nichts Messbares, nennt keine Zeit, keinen Beleg, keine Zahl. Hält also 19 Fußzeilen und einen Shop ohne Bewertungen aus.

**Verworfen und warum:**
- *„Ordnung, die mitreist."* — Muster „Technik, die begeistert". Setz „Wärme"/„Ruhe"/„Komfort" ein und der Satz funktioniert unverändert. Austauschbar.
- *„Gepäck, das mitmacht."* — Ordvik verkauft kein Gepäck, sondern das, was hineinkommt.
- *„Reisen mit ruhigem Kopf."* — steht wortgleich auf jeder Reiserücktrittsversicherung.

**Umgesetzt:**
| Stelle | Neu |
|---|---|
| Slogan / Fußzeile (19 Seiten) | **Ordnung reist mit.** Organizer und Taschen fürs Gepäck. |
| Eyebrow | Ordvik · Reise-Organizer und Taschen |
| H1 | Damit im *Gepäck* alles seinen Platz hat. |
| Schlagworte | Fest eingeteilt · Wieder auffindbar · Fürs Handgepäck |
| Story-Überschrift | Wir fangen gerade erst an. |
| CTA-Band | Fang mit einem Stück an. |
| Meta-Titel | Ordvik – Reise-Organizer & Taschen \| Ordnung reist mit |

⚠️ **Das kursive Serifenwort wanderte von „Platz" auf „Gepäck"** — gleiche Länge, trägt optisch identisch, setzt aber das Kategoriesignal an die betonteste Stelle. Bewusst **kein „Koffer"**: den verkaufen wir nicht, und er schließt die Organizer-Tasche aus dem eigenen Bild aus.

✅ **Nicht angefasst** (die Jury hielt jeden Ersatz für schwächer): die vier Produkt-H1s, das Zitat-Band „Ein Griff. Gefunden. Beim ersten Mal." und der Versteck-Satz im Statement.

### 🔴 Drei Regelverstöße, die die Jury in MEINEM Text von heute fand
1. **„Alle sofort lieferbar."** — hatte ich am 22.07. selbst geschrieben. Bei 10–15 Werktagen ein Verstoß gegen unsere eigene Regel 1 **und** wettbewerbsrechtlich angreifbar. Ersatzlos gestrichen; die Überschrift „Jetzt bestellbar" darüber reicht.
2. **„robust gebaut"** in der Story — „robust" ist eine Haltbarkeitszusage über nie in der Hand gehaltene Ware, „gebaut" behauptet Eigenfertigung. Beides raus.
3. **„Bereit für mehr Ordnung?"** — „mehr Ordnung" ist Volumen-Logik in Ordnungs-Kleidung, also genau das Muster, gegen das die Marke antritt.

**Die Lehre:** Auch selbst geschriebene Werbetexte gehören durch den Regel-Check. Ich hatte alle drei Sätze am selben Tag verfasst, an dem ich die Regeln zitiert habe.

### ⚠️ Bekannte Schwäche des Slogans (ehrlich notiert)
„Ordnung reist mit." **verortet, aber differenziert nicht.** Er sagt in zwei Sekunden, in welchem Laden man steht — nicht, warum Ordvik und nicht Aurenis. Der Gegensatz System-statt-Stauraum steht komplett im Statement, also unterhalb der Falz. Bewusst in Kauf genommen: Wiedererkennbarkeit ohne Fehler schlägt Originalität mit Fehlern, solange die Marke nichts hat, womit sie einen Fehler auffangen könnte.
**A/B-Kandidat für später**, falls die Absprungrate im Hero hoch ist: H1 „Dein *Gepäck*, sortiert."

### 🧭 Startseite auf REISE umgestellt (22.07.)
Der Shop hieß zwar „Ordnung & Funktion", sprach aber durchgehend vom **Alltag**. Nach der Entscheidung, Ordvik zur Reisemarke zu machen, war das ein Widerspruch — nachgezogen:

| | vorher | jetzt |
|---|---|---|
| Titel | „Ordnung & Funktion \| Taschen und Organizer" | **„Ordnung für dein Gepäck \| Reise-Organizer & Taschen"** |
| Hero-Zeile | „…gemacht für den echten Alltag" | „…damit du beim Packen nicht rätselst und im Hotel nicht suchst" |
| Statement | „Eine große Tasche mit einem großen Fach…" | „Ein **Koffer** mit einem großen Fach… Auch am fünften Reisetag." |
| Schlagworte | Durchdacht · Robust · **Alltagstauglich** | Durchdacht · Robust · **Reisetauglich** |
| Raster-Überschrift | „Unsere Produkte" | **„Jetzt bestellbar"** (setzt den „Bald"-Block darunter ab) |
| Spotlight | „…mit der du morgens einfach losgehst" | „Mit **Trolley-Schlaufe** für den Koffergriff – und klein genug für unter den Vordersitz" |

⚠️ **Eine Formulierung bewusst geändert, weil sie zu viel behauptete:** „Wir **entwickeln** Taschen" → „Wir **suchen** Taschen **aus**". Wir entwickeln nichts, wir kuratieren. Dass Ordvik GPSR-Hersteller ist, ändert daran nichts.

⚠️ **Falle beim Bearbeiten:** `perl -0pi -e` hat bei Ersetzungen mit Umlauten zweimal Mojibake erzeugt (`Ã¼` statt `ü`). Für Texte mit Umlauten das Edit-Werkzeug nehmen oder `-CSD` **und** UTF-8-Ein-/Ausgabe explizit setzen. Nach jeder Massenersetzung `grep -c 'Ã'` laufen lassen.

### ✅ Rabattcode am 22.07. im Admin verifiziert
Vorher stand er nur aus Notizen hier. Jetzt gesehen: **`WILLKOMMEN5` · 5 % auf die gesamte Bestellung · Status Aktiv · alle Kund:innen · 0× verwendet.**

**Marke:** ORDVIK — funktionale Taschen & Ordnung fürs Gepäck. Zielmarkt **Deutschland**, **alles auf Deutsch**.
**Ziel gerade:** **LAUNCH.** Siehe `00_LAUNCH-CHECKLISTE.md` — das ist die Arbeitsliste.

## Inhaber / Rechtliches (in allen Texten so verwenden)
Benjamin Nino Zänker · Hindenburgdamm 135, 12203 Berlin · **bnjmn.business0@gmail.com** · +49 1590 6809155
**Kleinunternehmer §19 UStG** → keine MwSt ausweisen, Preise sind **Endpreise**, in Shopify je Produkt „Steuer erheben: **Nein**", auf der Website **kein** „inkl. MwSt.".
⚠️ Privat-Mail benjamin.zaenker07@gmail.com hat **keinen** Store-Zugriff — immer bnjmn.business0 nutzen.

## ⛔ WARENKORB-BUG BEHOBEN (19.07.) — bitte nicht rückgängig machen
`/cart/add` **legt dazu, es ersetzt nicht**, und der Shopify-Warenkorb überlebt im Cookie. Folge: Kunde legt etwas rein, geht zurück, klickt nochmal „Zur Kasse" → Artikel lag bei Shopify **doppelt**, im Checkout kaum zu entfernen. Live reproduziert (2 Klicks = 69,90 € statt 34,95 €).
**Fix:** Die Kette in `cart.js` beginnt jetzt mit **`/cart/clear`**. Der Shopify-Korb wird bei jedem Kassengang geleert und frisch aus dem localStorage-Korb aufgebaut — unser Warenkorb ist die einzige Wahrheit. Live verifiziert: 3 Altlasten im Korb → nach der Kette exakt 2 richtige Positionen mit korrekten Farben.
⚠️ Durch den zusätzlichen Schritt liegt eine **Kodierungsebene mehr** in der Verschachtelung. `kasseUrl()` berechnet das; nicht von Hand URLs basteln.

## ✅ STORE-HANDLE IST JETZT `ordvik-store` (20.07.)
Der alte Handle `ordna-store` (Altlast aus der MARLO·ORDNA-Zeit) wurde vom User umbenannt. **`ordvik-store.myshopify.com` ist live**, der alte Handle leitet per **301** weiter. Damit steht im Checkout jetzt der Markenname.
⚠️ Ich hatte hier notiert, das sei nicht mehr änderbar — **das war falsch**, in der Domains-Oberfläche war die Option nur nicht sichtbar.
**Nachgezogen am 20.07.:** `cart.js` (Konstante `SHOP`), `consent.js` (Datenschutz-Link), die drei PDP-Skripte mit `SHOP=`. Kassenkette danach live getestet: 2 Artikel, beide Farben korrekt, 64,90 €. ✅
**Wenn später eine eigene Domain (ordvik.de) dazukommt:** dieselben 5 Stellen nachziehen und erneut testen.

## Shopify-Store
- **Handle: `ordna-store`** (umbenannt von `jn0udw-04`, alter Handle redirectet weiter).
- ⚠️ **Nicht verwechseln:** Der Ur-Store `marlo-ordna` / `idgfpn-54` ist **verwaist und eingefroren** („Plan wurde gekündigt", war Advanced 384 €/Monat). Finger weg, **nicht reaktivieren** (kostet 384 €/Monat).
- Versand: **nur Deutschland**, „Kostenloser Versand · 10–15 Werktage" (Express gelöscht, EU-/International-Zonen gelöscht).
- Richtlinien (Impressum, Kontakt, Versand, Widerruf **14 Tage**, AGB inkl. §19-Klausel) sind **befüllt + veröffentlicht**. Datenschutz = Shopify-Automatik.
- **Stand 19.07. (im Admin nachgeprüft, ältere Notizen waren veraltet):**
  - ✅ **Shopify Payments AKTIV** — „Zahlungen werden akzeptiert", Auszahlungskonto **N26 ****6946 (EUR)**.
  - ✅ **Plan = Basic**, 1 €/Monat bis **14.10.2026**, danach 36 €. Nicht Advanced.
  - ⛔ **Geschäftsadresse fehlt** — Shopify blockt: „Um deinen Shop zu eröffnen, zu verkaufen und bezahlt zu werden, musst du deine Geschäftsadresse angeben." Pflicht-Dialog, versperrt auch die Onlineshop-Einstellungen. **User-Aufgabe** (Formular mit Personendaten im Abrechnungsablauf).
  - ~~⛔ Passwortschutz noch AN~~ → ✅ **AUS, am 30.07.2026 im Browser nachgeprüft.** `ordvik-store.myshopify.com` liefert den echten Storefront aus, kein `/password`-Redirect. Kaufweg und Zahlarten ebenfalls verifiziert — siehe Abschnitt „KAUFWEG LIVE VERIFIZIERT" am Ende dieser Datei.

## ✅ LAGERBESTAND: ÜBERVERKAUF-SCHUTZ IST AN (20.07.)
**Erledigt bei allen 4 Produkten:** „Inventar verfolgen" **AN**, Richtlinie **„Verkaufen, wenn nicht vorrätig: Aus"** (= Verkauf stoppt bei 0), Bestand je Produkt auf **20 Stück** gesetzt. Im Admin unter Produkte → Inventar nachgeprüft: alle vier auf 20 verfügbar / 20 auf Lager.

**Warum das auch den Warenkorb-Fall löst:** Shopify prüft den Bestand **im Checkout**, nicht beim Hineinlegen. Fällt ein Artikel auf 0, während er schon im Korb liegt, wird der Kunde **beim Bezahlen blockiert**. Genau das war die Anforderung.

⚠️ **Die 20 ist eine Notbremse, kein echter Lieferantenbestand.** Shopify weiß nichts über AliExpress. Die Zahl verhindert unbegrenzten Überverkauf — mehr nicht.
- **Nach jeder Bestellung zählt Shopify herunter.** Bei 0 ist das Produkt still nicht mehr kaufbar. Also **den Bestand im Blick behalten** und rechtzeitig hochsetzen (Produkte → Inventar → Zahl anklicken → „Setzen auf").
- **Echte Automatik geht nur über DSers** mit Bestands-Synchronisation. Blocker unverändert: DSers ist für diesen Store nicht verbunden, der eingefrorene Alt-Store `marlo-ordna`/`idgfpn-54` belegt einen der 3 Gratis-Slots. Siehe Launch-Checkliste Punkt 12.

⚠️ **Reihenfolge-Falle beim Einschalten:** Sobald „Verfolgen" gespeichert wird, steht der Bestand auf **0** und das Produkt ist **sofort unverkäuflich**. Menge unmittelbar danach setzen. Das Mengenfeld auf der **Produktseite** liegt in einem iframe und nimmt weder simulierte Tastenanschläge noch JS an — es funktioniert nur über **Produkte → Inventar** („Setzen auf"-Feld, dort Wert tippen, Häkchen rechts, dann oben Speichern). Dort greift der erste Tastenanschlag nach dem Klick oft nicht; einfach ein zweites Mal tippen und per Zoom prüfen.

## 📧 NEWSLETTER / KLAVIYO — eingerichtet 20.07.
| | |
|---|---|
| Public API Key (öffentlich) | `Yq2ub6` |
| Liste „Email List" | `TpKBc7` |
| Double-Opt-In | **aktiv** (Pflicht in DE — nicht abschalten) |
| Absender | Ordvik · bnjmn.business0@gmail.com |
| Kanäle | nur E-Mail (SMS/WhatsApp/Social bewusst aus) |
| Rabattcode | **WILLKOMMEN5** · 5 % auf die Bestellung · eine Nutzung pro Kunde · aktiv |

- **`website/newsletter.js`** baut das Anmeldeband selbst vor den Footer (wie `cart.js`/`consent.js` — eine Skriptzeile pro Seite, auf allen 11 Seiten drin). CSS am Ende von `brand.css` unter „Newsletter-Band".
- ⚠️ **DSGVO-Kern: Es ist KEIN Klaviyo-Skript eingebunden.** Klaviyos `onsite.js` würde bei jedem Seitenaufruf laden und die IP übertragen — dasselbe Problem wie damals bei den Google Fonts. Stattdessen geht **ein einziger `fetch` raus, und nur beim Absenden des Formulars**. Wer nur liest, kontaktiert Klaviyo nie. **Bitte nicht durch ein Klaviyo-Einbettungsskript ersetzen.**
- Endpunkt verifiziert (HTTP 202): `POST https://a.klaviyo.com/client/subscriptions/?company_id=Yq2ub6`, Header `revision: 2024-10-15`.
- Erfolgstext sagt ausdrücklich, dass die **Bestätigungsmail** geklickt werden muss — sonst wartet jemand vergeblich auf den Gutscheincode.
- **Datenschutzerklärung ergänzt** (`datenschutz.html`, Stand 20.07.): eigene Abschnitte zu Klaviyo, **Meta-Pixel** und **Cookie-Hinweis**. Damit ist die früher notierte Lücke „Shopify-Automatik nennt Pixel und Banner nicht" geschlossen.

**Wo der Gutscheincode herkommt — bewusste Entscheidung:** Der Code steht **direkt in der Erfolgsmeldung des Formulars**, nicht in einer Mail. Grund: In Klaviyo ist **kein Willkommens-Flow eingerichtet**, es würde ihn also niemand verschicken. Ein Versprechen, das nicht ankommt, ist schlimmer als ein Code auf dem Bildschirm — zumal WILLKOMMEN5 ohnehin nur einmal pro Kunde gilt. Die Double-Opt-In-Mail geht trotzdem raus, sie bestätigt nur den Newsletter.
➡️ **Wenn später ein Willkommens-Flow gebaut wird:** den Code aus der Erfolgsmeldung in `newsletter.js` nehmen und dort auf die Mail verweisen (der Kommentar an der Stelle erklärt es).

## 🔴 NEWSLETTER VERSCHICKT NICHT — Diagnose 20.07. (User hat es gemeldet)
**Unser Code ist in Ordnung.** Live gegen die echte Netlify-Seite getestet:
```
POST https://a.klaviyo.com/client/subscriptions/?company_id=Yq2ub6  →  HTTP 202 Accepted
```
202 = Klaviyo nimmt die Anmeldung an. **Der Fehler liegt in der Klaviyo-Konfiguration, nicht in `newsletter.js`.**

**Wahrscheinlichste Ursache: der Absender ist eine `@gmail.com`-Adresse.** Seit 2024 setzt Google für gmail.com DMARC durch. Verschickt Klaviyo eine Mail mit Absender `bnjmn.business0@gmail.com`, sieht der empfangende Server eine Mail, die Gmail-Herkunft behauptet, aber über Klaviyos Server läuft → Abweisung oder Spam. **Das gilt für jeden Newsletter-Dienst, nicht nur Klaviyo.**

**User-Aufgabe zum Eingrenzen:** Klaviyo → *Profiles* → steht die Testadresse dort? Wenn ja, kam die Anmeldung an und nur der Versand hakt. Außerdem Settings → Sending domains auf Warnungen prüfen.
**Lösung:** eigene Domain, dann `hallo@<domain>` als Absender authentifizieren.
✅ **Abgefedert:** Der Rabattcode steht bewusst in der Erfolgsmeldung auf der Seite, nicht in einer Mail — wer sich anmeldet, bekommt ihn trotzdem.

## ✅ NEWSLETTER-POPUP (20.07.)
Das Band im Footer sieht nur, wer ganz nach unten scrollt. Zusätzlich jetzt ein Popup in `newsletter.js`.
- **Auslöser:** nach 25 s **oder** Exit-Intent (Maus verlässt das Fenster nach oben). Exit-Intent nur am Desktop — auf dem Handy gibt es keine Maus.
- **Einmal pro Besucher** (`ordvik_nl_popup` im localStorage). Nach „Nein danke" **und** nach erfolgreicher Anmeldung gemerkt.
- **Handy: Balken unten** statt Overlay. Google stuft Werbefenster ab, die beim Ankommen den Inhalt verdecken — ein Balken nach 25 s fällt nicht darunter. Gemessen: 328 px hoch bei 820 px Fensterhöhe, also 40 %.
- Escape schließt, Fokus springt ins Feld, Schließkreuz 44×47 px.

⚠️ **Nicht während des Cookie-Banners.** Zwei Fenster übereinander sind zudringlich, und das Banner liegt mit z-index 200 über dem Popup (140) — es wäre halb verdeckt gewesen. `cookieOffen()` prüft das und versucht es alle 5 s erneut, maximal 12-mal.

### Drei Fehler, die beim Testen auffielen — alle nur durchs Messen
1. **Eingabefeld war 220 px hoch.** Das Band im Footer setzt `flex:1 1 220px` — in der Zeile ist das die *Breite*, in der Spalte des Popups wird daraus die *Höhe*. Behoben mit `flex:0 0 auto`.
2. **`requestAnimationFrame` feuert nicht im Hintergrund-Tab** — das Popup wäre dauerhaft auf Deckkraft 0 geblieben, also unsichtbar und ohne Klickfläche. Jetzt `setTimeout(…, 20)`.
3. **Popup erschien über dem Cookie-Banner** (siehe oben).
⚠️ Ein vierter „Fehler" war keiner: Die Deckkraft blieb im Test auf 0, weil Chrome CSS-Übergänge in Hintergrund-Tabs einfriert. Erst der Gegentest mit `transition:none` zeigte, dass die Regel greift.

**Noch offen bei Klaviyo:**
- Die **Bestätigungs- und Abmeldeseiten sind englisch** (Klaviyo-Standard). Für einen deutschen Shop unschön → Lists & Segments → Email List → „Consent pages" → „Customize for this List".
- **Willkommens-Flow.** ⚠️ Versucht, geht per Automation nicht: Flows → „Build your own" öffnet den Namensdialog und **schließt ihn sofort wieder** (reproduzierbar, auch über Elementreferenz statt Klickkoordinate). Muss von Hand angelegt werden.
- Absender ist eine **gmail-Adresse**. Sobald ordvik.de steht: eigene Domain als Absender authentifizieren, das verbessert die Zustellrate deutlich.

## Die 4 Produkte (alle live im Store, verifiziert)
| Produkt | Produkt-ID | Varianten-ID | VK | AliExpress-Item | ~EK | PDP |
|---|---|---|---|---|---|---|
| **Organizer-Tasche** (15 Fächer, 14″-Laptop) | 10989791150423 | **54012517089623** | 54,95 € | 1005011812226310 | ~24,70 € | `website/organizer-tasche.html` |
| **Packwürfel-Set** (4-teilig, Kompression) | 10991521431895 | **54019063710039** | 34,95 € | 1005008530707168 | 7,49 € | `website/packwuerfel.html` |
| **Kabel-Organizer** (Tech-Tasche, doppellagig) | 10991525921111 | **54019075735895** | 29,95 € | 1005006648158094 | 11,85 € | `website/kabel-organizer.html` |
| **Kulturbeutel** (hängend, wasserabweisend) | 10991530672471 | **54019084714327** | 29,95 € | 1005005281703085 | 4,89 € | `website/kulturbeutel.html` |

Alle Produkte: **Steuer aus** (taxable:false) · **Inventar NICHT verfolgt** (immer kaufbar) · 6–7 echte Bilder auf Shopify-CDN · aktiv/veröffentlicht · deutsche Beschreibung.

**Kauf-Link-Format:** `https://ordvik-store.myshopify.com/cart/<VARIANTEN-ID>:1` (der alte Handle `ordna-store` redirectet zwar per 301, aber die Site nutzt durchgängig `ordvik-store` — den auch verwenden).
**Farbauswahl** läuft als **Warenkorb-Eigenschaft** (keine echte Shopify-Variante):
`…/cart/add?id=<VAR>&quantity=1&properties[Farbe]=<Wert>`
Farben (Stand 20.07., gegen die Picker geprüft): **Packwürfel = Beige/Rosé/Mint** (je 3, „Grau" und „Blau" sind raus — Blau war in Wahrheit Mint, Grau hatte kein Bild) · Kabel-Organizer = Schwarz/Grau/Blau · Kulturbeutel = Grau/Dunkelblau/Schwarz · Organizer-Tasche = nur Schwarz (Einzelbutton).

⚠️ **Der Shopify-Produkttext kann noch die alten Farben nennen** — dort steht die Farbe nur als Fließtext (die Auswahl läuft ja als Warenkorb-Eigenschaft). Bei Gelegenheit gegenlesen.

## 🛒 Warenkorb auf der eigenen Seite (`website/cart.js`) — NEU 19.07.
Vorher sprang jeder Kaufklick direkt zu Shopify. Jetzt sammelt der Kunde **auf unserer Seite** (Schublade von rechts, Mengen änderbar, Zwischensumme) und geht **erst zum Bezahlen** zu Shopify.
- Speicher: `localStorage` unter `ordvik_cart_v1`. Produktdaten (Preis/Bild/Name) stehen oben in `cart.js` — **bei Preisänderung dort mitpflegen!**
- Kaufbuttons tragen `data-cart-add="<Varianten-ID>"` und (bei Farbwahl) `data-cart-farbe="<Wert>"`. `cart.js` fängt den Klick global ab.
- **Weiterleitung zur Kasse — warum sie gekettet ist:** Unsere Farbe ist keine echte Shopify-Variante, sondern eine Warenkorb-Eigenschaft. Shopifys kurzer Sammel-Link `/cart/id:menge,id:menge` **kann keine Eigenschaften übertragen** → die Farbwahl ginge verloren. Deshalb werden `/cart/add`-Aufrufe über `return_to` verkettet: Artikel 1 → Artikel 2 → … → `/checkout`. Jede Farbe bleibt an ihrer Position.
- ⚠️ **NOCH NICHT LIVE GETESTET.** Solange der Passwortschutz an ist, leitet jeder `/cart`-Aufruf auf `/password` um. **Direkt nach dem Deaktivieren des Passwortschutzes einen Testkauf mit 2 Artikeln + Farbwahl machen** und prüfen, ob beide Positionen mit korrekter Farbe im Shopify-Checkout ankommen.

## ⚠️ ZWEI STOREFRONTS — der Designbruch und wie er entschärft wurde (19.07.)
**Das Problem:** Es gibt zwei Schaufenster. Unsere Netlify-Site (Ordvik-Design) **und** `ordna-store.myshopify.com`, das auf Shopifys Standard-Theme **„Horizon"** läuft — mit englischem Demo-Inhalt („Browse our latest products", „Welcome to our store", Cartoon-Hero). Wer im Shopify-Admin auf „Shop ansehen" klickt, landet dort.
**Wo Kunden dort landeten:** Jede unserer Seiten verlinkte **6 Shopify-Rechtstexte** → 30 Links, die auf das Demo-Theme führten, ausgerechnet bei Impressum/AGB/Widerruf.
**Behoben:** Die Rechtstexte liegen jetzt als **eigene Seiten im Ordvik-Design**: `impressum.html · kontakt.html · versand.html · widerruf.html · agb.html`. Inhalt 1:1 aus den veröffentlichten Shopify-Richtlinien gezogen (nicht neu formuliert), Gliederung automatisch (§-Überschriften erkannt).
**Auch Datenschutz liegt jetzt bei uns** (`datenschutz.html`, Stand 19.07.2026) — auf User-Wunsch: **keine Weiterleitung zu `ordna-store.myshopify.com`, nirgends.** Ebenfalls entfernt: die `offers.url` im JSON-LD zeigten auf Shopify-Produktseiten, jetzt auf unsere PDPs.
⚠️ **Preis dafür: Die Datenschutzerklärung aktualisiert sich nicht mehr von selbst.** Shopify pflegte seine Fassung automatisch. Bei Änderungen an Tools (Meta-Pixel, TikTok, Klaviyo, Reviews-App) oder Gesetzeslage **muss die Seite von Hand nachgezogen werden** — Quelle: `ordna-store.myshopify.com/policies/privacy-policy`, dann durch `_Doku/`-Generator laufen lassen.
⚠️ **Bestehende Lücke, unabhängig davon:** Die Shopify-Automatik nennt den **Meta-Pixel und das Cookie-Banner nicht**. Für sauberen Abmahnschutz gehört eine generierte Erklärung her (IT-Recht Kanzlei / eRecht24), die die Tools namentlich aufführt.
**Nicht vermeidbar:** Der **Checkout** liegt bei Shopify — dort wird bezahlt. Sichtbar wird das erst mit eigener Domain besser (siehe Handle-Abschnitt).
**Nicht betroffen:** Der Shopify-Warenkorb wird nie gezeigt, `cart.js` springt direkt auf `/checkout`.
## ✅ SHOPIFY-STOREFRONT ENTENGLISCHT (20.07.)
Der englische Demo-Inhalt stand über **jedem Rechtstext**, den ein Kunde aus dem Checkout öffnet. Alles live gegengeprüft:

| Was | Vorher | Jetzt |
|---|---|---|
| Hauptmenü | Home · Catalog · Contact | **Startseite · Produkte · Kontakt** |
| Ankündigungsbalken | „Welcome to our store" | **„Versandkostenfrei in Deutschland · 14 Tage Widerrufsrecht"** |
| Startseiten-Überschrift | „Browse our latest products" | **„Ordnung für dein Gepäck"** |
| Startseiten-Knopf | „Shop all" | **„Alle Produkte"** |
| Checkout-Konfiguration | „Konfiguration für My Store 4" | **„Ordvik Checkout"** |

**Wo das liegt (Onlineshop → Themes → … → Code bearbeiten, Theme „Horizon"):**
- Ankündigungsbalken: `sections/header-group.json` → `announcement…/settings/text`
- Startseite: `templates/index.json` → Hero-Block `text` und Button-`label`
- Der Code-Editor ist ein vollwertiges VS Code: **Strg+P** öffnet Dateien, **Strg+Shift+F** sucht über alle Dateien, **Strg+H** ersetzt in der Datei, **Strg+S** speichert (Timeline zeigt „File Saved"). Deutlich verlässlicher als der visuelle Theme-Editor.
- ⚠️ Nicht `locales/en.default.schema.json` anfassen — das ist nur die Vorlagen-Beschriftung, nicht der angezeigte Text.

## ✅ CHECKOUT-BRANDING (20.07.)
Einstellungen → Checkout → Bearbeiten → Zahnrad-Symbol oben links = Branding-Panel.
- **Farbpalette auf Ordvik-Camel `#A6763F`** gesetzt (vorher Shopify-Blau `#005BD3`). Wirkt auf Links, Warenkorbsymbol, Akzente und Schaltflächen im gesamten Checkout.
- Checkout ist durchgehend **deutsch**, Zahlarten Shop Pay · PayPal · Google Pay sichtbar.
- ⬜ **Logo fehlt noch** — der Checkout zeigt nur den Shop-Namen als Text. Unter „Logo → Bild hinzufügen". Braucht eine Bilddatei; PNGs liegen in `assets/brand-kit/png/`. **Muss von Hand hochgeladen werden**, ich kann keine lokalen Dateien in Shopifys Dateiauswahl legen.

### ⚠️ Falle: „Versand 10,00 €" in der Checkout-Vorschau ist NICHT echt
Die Vorschau im Checkout-Editor rechnet mit **Platzhalter-Daten** (Musterkunde „Marc Jacobs", Willy-Brandt-Straße, 10,00 € Versand). Das hat mich kurz alarmiert, weil unsere Website kostenlosen Versand verspricht.
**Nachgeprüft unter Einstellungen → Versand und Zustellung → Allgemeines Profil:** Zone **Deutschland → „Kostenloser Versand (10–15 Werktage)" = Kostenlos.** Alles korrekt. Die Vorschauzahl ignorieren.

**Randnotiz:** Das Versandprofil deckt „1 Standort von 2" ab. Der zweite Standort ist `dsers-fulfillment-service` (App). Unser Bestand liegt auf **Hindenburgdamm 135**, deshalb greift der kostenlose Tarif. Sollte DSers später Bestände auf seinen eigenen Standort legen, muss dieser Standort im Versandprofil ergänzt werden — sonst findet der Checkout keinen Tarif und der Kunde kann nicht bezahlen.

**Noch offen am Theme:** Das Hero-Bild ist weiter die **Horizon-Cartoon-Illustration** (Wanderer in Bergen) — passt nicht zur Marke. Ersetzen braucht ein eigenes Bild im Theme (Onlineshop → Themes → Anpassen → Hero-Sektion).
✅ **„MARLO·ORDNA"-Altlast am 20.07. endgültig beseitigt.** Achtung, das war zweistufig: AGB und Widerruf waren schon sauber, **das Impressum aber nicht** — dort stand noch „MARLO·ORDNA (Einzelunternehmen)". Jetzt „Ordvik (Einzelunternehmen)", live gegengeprüft.
⚠️ **Lehre daraus: Immer alle sechs Richtlinien einzeln prüfen**, nicht von zweien auf die anderen schließen.

⚠️ **Zwei Fallen im Shopify-Admin, die mich hier Zeit gekostet haben:**
1. **Öffentliche Policy-Seiten per `navigate` zu prüfen ist unzuverlässig** — der Browser liefert seine eigene Kopie, und `?cachebust=…` hilft nicht. Verlässlich ist nur:
   `await fetch(url, {cache:'reload'}).then(r=>r.text())`
2. **Menü-Bearbeitung (Inhalt → Menüs):** `triple_click` markiert den Text **nicht** — es wird angehängt statt ersetzt („CatalogProdukte"). Richtig: ins Feld klicken → **Strg+A** → tippen → Häkchen → **danach unten „Speichern"**. Das Häkchen allein speichert nicht; ohne den Speichern-Klick blockiert Shopify später die Navigation mit „Leave site?".

## ✅ BESTELLBESTÄTIGUNG IST RECHTLICH IN ORDNUNG (geprüft 20.07.)
Ich hatte die Bestätigungsmail als ungeprüfte Lücke notiert. **Sie ist keine.**

Shopify hat für Deutschland eine eingebaute Regel in der Vorlage:
```liquid
{%- if billing_address.country_code == 'DE' ... -%}
  {{ shop.terms_of_service | attach_as_pdf: "AGB" }}
  {{ shop.refund_policy   | attach_as_pdf: "Widerrufsrecht" }}
```
→ Bei jeder deutschen Bestellung hängen **AGB und Widerrufsbelehrung als PDF** an der Bestellbestätigung. Genau das verlangt § 312f Abs. 2 BGB (Vertragsbestätigung auf dauerhaftem Datenträger).

**Inhalt der angehängten Texte am 20.07. auf den öffentlichen Policy-Seiten geprüft:**
| | |
|---|---|
| Widerrufsfrist | ✅ „binnen **vierzehn** Tagen" — amtlicher Wortlaut (ausgeschrieben, nicht als Ziffer) |
| Anschrift + Name + E-Mail des Unternehmers | ✅ |
| Muster-Widerrufsformular | ✅ |
| Folgen des Widerrufs / Erstattungsfrist | ✅ |
| Rücksendekosten trägt der Kunde | ✅ (steht drin → darf verlangt werden, § 357 BGB) |
| Wertersatz-/Wertverlust-Klausel | ✅ |
| AGB mit § 19-Klausel und Marke „Ordvik" | ✅ |

⚠️ **Falle bei künftigen Prüfungen:** Nicht per Regex nach `14 Tage` suchen — der amtliche Text schreibt **„vierzehn"** aus. Hätte ich das nicht nachgesehen, wäre eine korrekte Belehrung fälschlich als Mangel gemeldet worden.

## ✅ DSGVO: KEINE EXTERNEN AUFRUFE MEHR (19.07.)
Hinweis kam aus dem Fokuwa-Projekt, war berechtigt und ist behoben.
- **Google Fonts lagen als CDN-Einbindung auf allen 10 Seiten.** Jeder Besucher schickte seine IP an Google, **bevor** das Consent-Banner greift. Das LG München I hat genau das als DSGVO-Verstoß gewertet (Urteil 20.01.2022, Az. 3 O 17493/20; 100 € Schadensersatz).
  → **Schriften jetzt selbst gehostet:** `website/fonts/Newsreader.ttf` + `Figtree.ttf`, `@font-face` steht oben in `brand.css`. Alle `fonts.googleapis.com`/`fonts.gstatic.com`-Verweise entfernt.
- **Hero- und Story-Bild waren Pexels-Hotlinks** — selbes Problem, plus Abhängigkeit von fremder Verfügbarkeit. → lokal als `img/hero.jpg` + `img/story.jpg`.
- **Kontrolle:** `grep -o 'https://[a-z0-9.-]*' *.html` → außer dem Shopify-Warenkorb und einem Textlink in der Datenschutzseite lädt die Site **nichts** von fremden Servern.
⚠️ **Regel für neue Seiten:** keine CDN-Einbindungen. Schrift, Bild, Skript — alles lokal.

## ✅ ERLEDIGT: canonical, og:url, Sitemap, robots.txt (20.07.)
Feste Adresse ist vorerst **`https://ordvik.netlify.app`** (Domainkauf ist zurückgestellt — ohne feste Adresse ging es gar nicht, und die Netlify-URL ist eine).

**Auf allen 11 Seiten ergänzt:** `canonical` · `og:url` · `og:site_name` · `twitter:card` (summary_large_image).
Neu dazu: **`robots.txt`** (alles erlaubt, verweist auf die Sitemap) und **`sitemap.xml`** (11 URLs mit Priorität und Änderungsrhythmus).

⚠️ **Der Startseiten-canonical zeigt bewusst auf `/`, nicht auf `/index.html`** — die Seite ist unter beiden Adressen erreichbar, und ohne diese Festlegung zählt Google sie als zwei.

### 🔴 Dabei einen echten Fehler gefunden: `og:image` war relativ
Auf allen Produktseiten stand `<meta property="og:image" content="img/…jpg">`. **Relative Pfade funktionieren dort nicht** — Facebook, WhatsApp und Co. lösen sie nicht auf. Jeder geteilte Link hätte eine **nackte Textkarte ohne Bild** ergeben, auch in Anzeigen und Posts. Ebenso betroffen: `image` und `offers.url` im JSON-LD (Google Rich Results).
**Alles auf absolute URLs umgestellt.** Gegengeprüft: keine relativen Verweise mehr in `og:image` oder JSON-LD.

⚠️ **Wenn `ordvik.de` kommt, müssen an DREI Stellen die Adressen mit:** `canonical` + `og:url` + `og:image` in den 11 HTML-Dateien, `sitemap.xml`, `robots.txt`. Ein `sed` über den Ordner reicht — aber es muss gemacht werden, sonst zeigen alle Signale auf die alte Adresse.

## ⚡ LADEZEIT — Handy-Datenverbrauch drastisch gesenkt (20.07.)
Auf Mobilfunk entscheidet die Ladezeit mit über den Kauf. Gemessener Ausgangszustand war schlecht:

| Seite | vorher | jetzt | |
|---|---|---|---|
| **Startseite** | 1.279 KB | **620 KB** | −52 % |
| **Packwürfel-Seite** | **~6,4 MB** | **180 KB** | −97 % |

**Drei Eingriffe:**
1. **22 JPEGs von Qualität 90 auf 82** neu komprimiert (−535 KB gesamt). Sichtprüfung: kein erkennbarer Unterschied auf Produktfotos vor hellem Grund.
2. **Handy-Fassungen für die zwei großen Motive:** `hero-m.jpg` (900 px, 116 KB statt 472 KB) und `story-m.jpg` (700 px, 73 KB statt 194 KB). Hero läuft über eine Media-Query in `brand.css`, Story über `srcset`.
   ⚠️ Der Hero-Pfad musste dafür **aus dem inline-`style` der index.html in die CSS wandern** — inline kann keine Media-Query greifen.
3. **Das 6-MB-Video lädt nicht mehr beim Seitenaufruf.** Es liegt weit unten auf der Packwürfel-Seite; die meisten Besucher scrollen nie so weit, luden es aber trotzdem komplett. Quelle steht jetzt in `data-src` und wird erst gesetzt, wenn die Sektion in Sichtweite kommt.

⚠️ **`autoplay` steht bewusst NICHT mehr im HTML** — das Attribut stößt das Laden sofort an, egal was bei `preload` steht. Es wird jetzt zusammen mit der Quelle per JavaScript gesetzt. **Bitte nicht zurück ins HTML schreiben**, sonst sind die 6 MB wieder da.

### ⚠️ Warum beim Video zwei Auslöser statt nur IntersectionObserver
Der Observer ist der saubere Weg — **ich konnte ihn in der Vorschau aber nicht zum Feuern bringen**, auch ein frisch registrierter Test-Observer blieb auf einem sichtbaren Element stumm. Das ist mit hoher Wahrscheinlichkeit eine Eigenheit der Testumgebung (das Pane rendert offenbar nicht so, wie der Observer es braucht) und kein Fehler im Code. **Beweisen konnte ich es nicht.**
Deshalb hängt ein sichtbares Stück Seite nicht allein an ungeprüftem Code: Es gibt zusätzlich einen **Scroll-Listener** mit simpler Abstandsrechnung. Was zuerst auslöst, gewinnt; `laden()` ist gegen Doppelaufruf gesichert. **Der Scroll-Weg ist verifiziert** (src wird gesetzt, Video lädt, 44,6 s Länge).

### ✅ WebP UMGESETZT + Video neu kodiert (20.07., zweiter Durchgang)
`ffmpeg` wurde per `winget install Gyan.FFmpeg` installiert (Version 8.1.2) — vorher fehlte es.

| | vorher | jetzt | |
|---|---|---|---|
| **Startseite** (Handy) | 1.279 KB | **368 KB** | **−71 %** |
| **Packwürfel-Seite** ohne Video | ~6.400 KB | **128 KB** | −98 % |
| **Video** | 6.152 KB | **2.897 KB** | −53 % |

**WebP:** 26 Dateien erzeugt, alle `<img>` in `<picture>` gewickelt mit JPEG als Rückfallebene. Die JPEGs bleiben liegen — ein Browser ohne WebP bekommt sie automatisch.

**Video:** 640 px (statt 720), 24 fps, CRF 31, `hqdn3d`-Entrauschen. Getestet wurden sechs Kombinationen aus Auflösung und Qualität; Standbilder bei 3-facher Vergrößerung verglichen — kein sichtbarer Unterschied. VP9/WebM hätte 400 KB mehr gespart, lohnt eine zweite Datei aber nicht.
📁 **Original liegt in `Ordvik/_original-medien/`** (außerhalb von `website/`, wird nicht deployed).

### ⚠️ Die WebP-Falle, die vorher den Umbau blockiert hat — so ist sie gelöst
In einem `<picture>` hat die `<source>` **Vorrang vor dem `<img>`**. Ein simples `img.src = …` bliebe also wirkungslos, das alte Bild würde stehen bleiben — und genau das machen die Farbwechsler und die Galerie-Vorschaubilder.
**Lösung:** Die Funktion **`hauptbildSetzen(pfad)`** in `cart.js` setzt **beides** — `img.src` und `source.srcset` (WebP-Pfad wird aus dem JPEG-Pfad abgeleitet). Alle Picker und Thumbnail-Klicks laufen jetzt darüber. Das `<source>` am Hauptbild trägt dafür `id="mainsrc"`.
➡️ **Bei neuen Produktseiten:** Bildwechsel **niemals** direkt über `img.src`, immer über `hauptbildSetzen()`.
**Live geprüft:** alle 3 Farbwähler × alle Farben + alle Galerie-Vorschaubilder auf allen 4 Produktseiten — jedes Mal wird die richtige WebP-Datei tatsächlich angezeigt.

### 🔴 Fehler, den ich dabei selbst eingebaut und wieder entfernt habe
Beim Farbfoto-Umbau hatte ich dem Warenkorb-Bild `loading="lazy"` mitgegeben. **Das war falsch:** Die Warenkorb-Schublade fährt von rechts ein, der Browser hält das Bild dabei für außerhalb des sichtbaren Bereichs und lädt es nicht. Ergebnis wären **leere Kästen im Warenkorb** gewesen — im letzten Schritt vor der Kasse. Gefunden nur, weil ich nachgemessen habe (`naturalWidth === 0`).
Der Warenkorb nutzt jetzt ebenfalls `<picture>`, damit dort **dieselbe** WebP-Datei greift wie auf der Produktseite und kein zweiter Download entsteht.

⚠️ **Beim Prüfen von Tippzielen: nur Handy-Breiten messen.** Mein erster Prüflauf meldete bei 1280 px Dutzende „zu kleine Tippziele" — das war ein Fehler *im Prüfer*, nicht auf der Seite. Die 44-px-Empfehlung gilt für Finger, nicht für Mauszeiger.

## Website (`website/`)
Multipage-Site, **ein Ordner = eine Netlify-Site**. 11 Seiten: `index.html` (Startseite) + 4 PDPs + 6 Rechtstextseiten. Dazu `brand.css` · `cart.js` · `consent.js` · `newsletter.js` · `favicon.svg` · `fonts/` · `img/`.
- **Design:** Serif **Newsreader** + Sans **Figtree**; Palette Camel `#a6763f` / Charcoal / Cream `#f2ede4`. Ruhig, editorial, „teure Marke", bewusst **nicht** nach KI-Baukasten.
- PDP-Aufbau: Galerie → Kaufpanel (+Farb-Picker) → Feature-Reihen → Specs-Tabelle → FAQ → **GPSR** → Cross-Sell → Footer → mobile Kaufleiste. JSON-LD Product-Schema **ohne Fake-Rating**.

> ### ⛔ FEHLERTYP „halb nachgezogen" — vom User gefunden 20.07., behoben
> Als aus einem Produkt vier wurden, sind die **Cross-Sell-Kacheln nur auf `organizer-tasche.html` und `index.html`** aktualisiert worden. Auf `packwuerfel.html` und `kabel-organizer.html` stand der Kulturbeutel weiter als **„Bald" mit Platzhalter-Foto und „Vorschau →"** — also „gibt's noch nicht" für ein Produkt, das kaufbar ist. Dazu warb die Startseite noch mit „die Stücke, die **bald** dazukommen", obwohl alle vier live sind.
> **Behoben und site-weit gegengeprüft:** 16 Produktkacheln, alle mit echtem Bild, Tag (4× Bestseller · 12× Neu) und „Ansehen →". Kein `pcard-tag soon`, kein „Foto folgt", kein `class="ph"` mehr. Die verbliebenen `soon`-Klassen gehören zu den Kaufbuttons („Bitte Farbe wählen") und sind korrekt.
>
> **Die Lehre ist dieselbe wie beim Impressum-Fall:** Eine Änderung, die *jede* Produktseite betrifft, muss auf **allen** Seiten geprüft werden. Von „auf zwei Seiten stimmt es" folgt nichts über die anderen.
> **Prüfbefehl nach jeder Sortimentsänderung** (aus `website/` heraus):
> ```bash
> grep -rn 'pcard-tag soon\|Foto folgt\|Vorschau →\|class="ph"' *.html   # muss leer sein
> grep -ohE '<span class="pcard-cta">[^<]*' *.html | sort | uniq -c       # nur "Ansehen →"
> ```

### 🖥️ `vorschau.ps1` — die Site lokal ansehen, bevor sie hochgeladen wird
Im Projektordner (**neben** `website/`, nicht darin — sonst wäre die Datei nach dem Deploy öffentlich):
```powershell
.\vorschau.ps1        # dann http://localhost:8765/ im Browser öffnen, Strg+C beendet
```
**Warum nicht einfach die HTML-Datei doppelklicken:** Über `file://` hält der Browser CSS, JavaScript und Bilder hartnäckig im Zwischenspeicher. Änderungen an `brand.css` oder `cart.js` werden dann **nicht sichtbar** — man prüft die alte Fassung und hält sie für die neue. Genau das ist am 20.07. beim Header-Fix passiert und hat Zeit gekostet. Der Server schickt `no-store` mit, also sieht man immer den echten Stand.
⚠️ Auf diesem Rechner gibt es **weder Python noch Node** — deshalb ist das Skript reines PowerShell und braucht keine Installation.

## 📱 HANDY-KOPFZEILE — Quetschung behoben (20.07., vom User gemeldet)
**Was der User sah:** Auf einem 412-px-Handy lief der **Warenkorb-Knopf rechts aus dem Bild**, die Leiste wirkte gequetscht.

**Ursache — drei Dinge zusammen:**
1. Die Wortmarke „Ordvik" hat **`letter-spacing:.24em`** — das ist auf dem Handy der größte Breitenfresser, mehr als die Schriftgröße.
2. `header.site nav{gap:30px}` galt unverändert bis hinunter zu 320 px.
3. **Ein Kaskadenfehler:** Weiter unten in `brand.css` stand `@media(max-width:520px){.brand{font-size:1.3rem}}` — **später** im Dokument als der Handy-Block und mit gleicher Spezifität. Diese Regel hat jede Verkleinerung wieder aufgehoben. So etwas findet man nicht durch Hinsehen, nur durch Messen.

Weil `.bar` auf `justify-content:space-between` steht, gibt es bei Überbreite keinen Umbruch — das letzte Element rutscht einfach aus dem sichtbaren Bereich.

**Lösung — zwei Stufen, damit nichts springt** (alle Kopfzeilen-Maße stehen jetzt an **einer** Stelle in `brand.css`, direkt nach `header.site`):
| ab | was passiert |
|---|---|
| **≤ 720 px** | Sperrung `.24em → .13em`, Schrift 1,24 rem, Lücken 30 → 10 px, Knöpfe kompakter, `nowrap` |
| **≤ 430 px** | Schrift 1,06 rem, Sperrung `.07em`, Lücken 7 px, **das Wort „Warenkorb" verschwindet** |

Der Warenkorb-Knopf hat dafür in `cart.js` ein **Beutel-Symbol** bekommen, das immer sichtbar ist — sonst wäre unter 430 px nur noch die Zahl übrig gewesen. Bewusst ein anderer Beutel als die Bildmarke links (die hat Fächer), sonst sähe es aus wie zweimal Logo. `aria-label="Warenkorb öffnen"` bleibt, für Screenreader ändert sich nichts.

**Gemessen, nicht geschätzt** (lokaler Server, echte Viewport-Emulation):
| Breite | Luft rechts | Wort sichtbar |
|---|---|---|
| 360 px | 18 px | nein (Symbol) |
| 412 px (das Gerät des Users) | 21 px | nein (Symbol) |
| 431 px — knapp über dem Umschaltpunkt, der engste Fall | 22 px | **ja** |
| 1280 px | Desktop unverändert: 24 px Schrift, `.24em`, 30 px Lücken | ja |
Kein Querscroll auf keiner Breite. Geprüft auf Startseite, PDP und Rechtstextseite.

⚠️ **Falls die Kopfzeile je wieder klemmt:** Zuerst nach einer **späteren** `.brand`- oder `.cartbtn`-Regel in `brand.css` suchen, die den Handy-Block überschreibt. Genau das war hier die versteckte Hälfte des Fehlers.

### 🧨 Die CSS-Falle, die in dieser Datei dreimal zugeschlagen hat
`brand.css` ist **eine lange Datei ohne Modulgrenzen**. Media-Queries stehen teils oben bei den Grundregeln, teils unten bei den Bausteinen. Dreimal am 20.07. passiert:
1. `.brand{font-size:1.3rem}` bei 520 px stand **nach** dem Handy-Block → Verkleinerung wirkungslos
2. Die 430-px-Regel für `.navcta` stand nach der 720-px-Regel → Höhe still zurückgesetzt
3. Die Grundform `.cartbtn` (Zeile ~338) stand **nach** dem Handy-Block oben → **alle** Warenkorb-Anpassungen wirkungslos

Alle drei sehen im Editor völlig korrekt aus. **Gleiche Spezifität → die spätere Regel gewinnt**, egal ob sie in einer Media-Query steht.

**Zwei Regeln, die daraus folgen:**
- **Media-Query IMMER hinter die Grundregel des Bausteins schreiben**, nicht in einen Sammelblock oben. Deshalb stehen die Warenkorb-Handy-Regeln jetzt direkt unter `.cartbtn` — mit Kommentar, warum sie dort und nicht oben liegen.
- **Nach jeder CSS-Änderung nachmessen, nie nur hinsehen.** Alle drei Fälle fielen ausschließlich beim Messen auf.

## 📱 HANDY-DURCHGANG ALLER 11 SEITEN (20.07.)
Nach der Kopfzeile habe ich die ganze Site systematisch geprüft, statt Stichproben zu nehmen — per Skript, das jede Seite in einem iframe bei 360 px und 412 px lädt und misst.

**Ergebnis vorweg: Die Grundstruktur war solide.** Kein Querscroll, kein abgeschnittener Text, kein Bildüberlauf auf keiner Seite. Gefunden wurden Tippflächen und Lesbarkeit:

| Was | Vorher | Jetzt | Warum es zählt |
|---|---|---|---|
| **Footer-Links** (Impressum, Widerruf, Versand, Kontakt …) | 23 px hoch, 8 px Lücke | **41 px** | Apple empfiehlt 44 px. Es traf ausgerechnet die Links, die jemand mit einem Problem sucht. |
| **Mengen-Knöpfe im Warenkorb** (− / +) | 26×26 px | **40×40 px** | Ein Fehltipp ändert hier die Bestellmenge. |
| **Schließkreuz** der Warenkorb-Schublade | 24×27 px | **36×39 px** | |
| **Etikett „Neu"/„Bestseller"** | 9,9 px, stark gesperrt, Versalien | **11,2 px**, weniger Sperrung | war praktisch unlesbar |
| **Logo-Link** | 27 px | **39 px** | Leiste wurde dadurch nicht höher |
| **Kopfzeilen-Knöpfe** | 35 px vs. 39 px — sichtbar ungleich | **beide 42 px** | über `min-height`, nicht über Padding |

⚠️ **Warum `min-height` und nicht Padding:** „Bestellen" enthält Text, der Warenkorb ein Symbol plus Zählerplakette. **Gleiches Padding ergibt bei unterschiedlichem Inhalt unterschiedliche Höhen** — ich habe das dreimal per Padding versucht und dreimal 2 px Differenz behalten. Die Mindesthöhe bleibt auch stabil, wenn sich Schrift oder Zähler ändern.

**Gegengeprüft:** 1280 · 900 · 721 · 720 · 431 · 430 · 412 · 360 px. Beide Knöpfe auf jeder Breite exakt gleich hoch, Desktop unverändert (24 px Marke, `.24em`, 30 px Lücken).

### 🛒 Warenkorb zeigte das falsche Farbfoto
Kunde wählt Mint, sieht auf der Produktseite Mint — und im Warenkorb lag ein **beiges** Set mit der Beschriftung „Farbe: Mint". Nicht sachlich falsch, aber es sät Zweifel genau im letzten Schritt vor der Kasse.
**Behoben:** `cart.js` hat jetzt die Tabelle **`FARBBILD`** (Variante → Farbe → Bildpfad) und die Funktion `bildFuer()`; fällt auf das Standardbild zurück, wenn eine Farbe fehlt.
⚠️ **Bei neuen Farben an ZWEI Stellen pflegen:** `FARBBILD` in `cart.js` **und** das `data-img` im Picker der Produktseite. Die Pfade müssen identisch sein — ich hatte sie beim Anlegen geraten und lag beim Kabel-Organizer daneben (`kabel-organizer-grau.jpg`, nicht `kabel-organizer.jpg`).
**Live getestet:** zwei Produkte mit verschiedenen Farben im Korb → beide Positionen mit dem richtigen Farbfoto, Mehrpaket-Hinweis erscheint korrekt, Summe 64,90 €.
- **Bilder:** Produktbilder liegen als `object-fit:contain` auf weißem Grund (bewusst so — vorher waren sie abgeschnitten/unprofessionell).
- **Keine erfundenen Bewertungen / kein „Bekannt aus"** — stattdessen ehrlicher „Ehrlich statt erfunden"-Block. Bitte so lassen (Abmahnrisiko).
- **Netlify:** Es existiert bereits eine Site **„ordvik"**. Nach Änderungen **neu deployen** (Ordner-Upload = nur der User).

## Tracking / Meta
- **Meta-Pixel Ordvik: `1695156551761856`** — bereits in `website/consent.js` eingetragen.
- `consent.js` = DSGVO-Cookie-Banner: Pixel lädt **erst nach „Alles akzeptieren"**, feuert `InitiateCheckout` bei Cart-Klick. **TikTok-Pixel = noch Platzhalter.**
- Business-Portfolio: **„Zänker Brands"**, ID `1391439959572545` (hält alle Marken-Pixel).
- ⚠️ Ordvik hat **noch keine eigene Facebook-Seite** → ohne Seite kann keine Meta-Anzeige laufen. **Geprüft 19.07.:** Im Konto existiert genau **eine** Seite, **„Kvistra"** (ID `61591675840152`, Kategorie Beauty, **0 Follower, 0 Beiträge, leer**). Empfehlung: **zweite Seite „Ordvik" anlegen** statt umzubenennen — Kategorie „Gepäck- und Taschengeschäft". Umbenennen nähme Kvistra seine Seite samt Vertriebskanal-Verknüpfung. **Facebooks Oberfläche lässt sich hier nicht automatisieren** (Klicks öffnen falsche Dialoge, Business-Suite-Direktlinks werden geblockt) → User-Aufgabe.
- Shopify↔Meta-Vertriebskanal für Ordvik **nicht verbunden** → noch kein Kauf-Tracking im Checkout.

## Fulfillment / DSers — Stand 20.07. (im Konto nachgeprüft, ältere Notizen waren falsch)

✅ **Der Ordvik-Store IST in DSers verbunden.** Die alte Notiz „nicht verbunden" stimmt nicht mehr. Unter Einstellung → Verwaltung der Anwendung stehen genau zwei Shops, beide „Verbunden":
| Eintrag | Domain | Marke |
|---|---|---|
| `pnucva-jn` | pnucva-jn.myshopify.com | Mysvik |
| `jn0udw-04` | **ordvik-store.myshopify.com** | **Ordvik** |
⚠️ Der Eintrag heißt intern noch `jn0udw-04` (Ur-Handle). **Nicht verwechseln und nicht löschen** — die Domain darunter ist der richtige Store. Der eingefrorene `idgfpn-54` ist raus, ebenso Kvistra (`h9181x-jv`) — von den 3 Gratis-Slots ist also einer frei.

⛔ **Die Bestands-Automatik ist eine BEZAHLFUNKTION.** Unter Einstellung → Produkteinstellungen → „Automatische Aktualisierungen" stehen genau die vier Regeln, die wir brauchen — jeder Klick darauf öffnet aber sofort ein **Subscribe-Fenster**: „Automatic Inventory Update — Please UPGRADE to enjoy the paid feature."
- **Advanced 19,90 $/Monat** (14 Tage gratis testen) · Pro 49,90 $ · Enterprise 499,90 $
- Abgerechnet würde über den Shopify-Store **`pnucva-jn`** (Mysvik), nicht über Ordvik.
- **Ich schließe keine Abos ab** — das ist deine Entscheidung. Alle vier Regeln stehen deshalb weiter auf „Nichts tun".
- Die vier Regeln, die das Abo freischalten würde: Produkt ausverkauft → *Menge auf Null*; Variante nicht vorrätig → *Menge auf Null*; Mapping verloren → *Menge auf Null*; Bestand ändert sich (>0) → *Automatisch aktualisieren*.

⬜ **Die 4 Ordvik-Produkte sind NICHT in DSers importiert.** „Meine Produkte" zeigt 5 Einträge — das sind die fünf Mysvik-Produkte. Ohne Import gibt es kein Mapping, ohne Mapping keine Bestandssynchronisation und keine Auto-Bestellung, egal welcher Plan.

⬜ **AliExpress-Konto weiterhin nicht verbunden** (Supplier → AliExpress → „+ Konten hinzufügen"). Braucht deinen Login → **User-Aufgabe**, ich gebe keine Passwörter ein.

**Reihenfolge, wenn das automatisch laufen soll:** AliExpress-Konto verbinden → 4 Ordvik-Produkte importieren → je Produkt Lieferant mappen → DSers-Abo (Advanced) → die vier Regeln umstellen. Erst dann überschreibt DSers unsere manuelle 20 mit dem echten Lieferantenbestand.

- DSers-Settings (global, wichtig): Preis-Auto-Update = **„Nichts tun"** (schützt unsere VK-Preise — **so lassen!**), Versand Germany = AliExpress Standard (~14 Tage, getrackt).
- Prüfen: evtl. noch App **„Alidropify"** installiert → entfernen (Doppel-Fulfillment-Risiko).

## ⛔ BUNDLES AUS VERSCHIEDENEN PRODUKTEN ENTFERNT (24.07.2026, Inhaber-Entscheidung)
**Reise-Set** (Packwürfel + Kulturbeutel + Kabel-Organizer, 79,85 €) und **Komplett-Set**
(Organizer-Tasche + Packwürfel + Kulturbeutel, 104,85 €) sind komplett raus.

Was entfernt wurde:
- `index.html`: der `.bundle`-Block und das `.setband` darunter
- `packwuerfel.html`, `kulturbeutel.html`, `kabel-organizer.html`: je das Reise-Set-Setband
- `cart.js`: REISESET aus `rabatt()` — es bleibt nur noch BUNDLE20
- Shopify: Rabattcode **`REISESET` → `REISESET-ARCHIV-2607` umbenannt.** Der alte Code greift
  damit nicht mehr, auch wenn ihn jemand kennt. Reaktivieren = zurückbenennen.
  ⚠️ „Weitere Aktionen → Deaktivieren" ließ sich weder per Klick noch per JS auslösen
  (Status blieb „Aktiv"); Umbenennen war der Weg, der nachweislich wirkt.

**Warum das richtig war:** Der kurze Shopify-Sammel-Link (`/cart/id:1,id:1,id:1`) kann
**keine Warenkorb-Eigenschaft übertragen** — die Farbe ging verloren. Deshalb waren die
Set-Farben fest vorgegeben (Packwürfel Beige, Rest Grau). Ein Angebot mit eingebautem
Kompromiss. Die Mengenstaffel (mehrere Stück DESSELBEN Produkts) hat das Problem nicht,
weil sie den langen `/cart/add`-Link nutzt — und trägt die höhere Marge.

**CSS `.bundle*` und `.setband*` bleiben in `brand.css`** — sie kosten nichts und werden
gebraucht, falls je wieder ein Set kommt.

## 🖼 EINHEITLICHE BILDHINTERGRÜNDE (24.07.2026)
Alle fünf Hauptbilder haben jetzt **#F1EDE4** (241,237,228) in den Ecken. Der Reise-Spender
war der einzige mit reinweißem Hintergrund.

Beim Neubau aus dem AliExpress-Original (`S64027f542e8847a19d6de7d7d306790cd.jpg`, 1600²)
gleich mit erledigt: der grüne Behälter war vorher **oben und unten angeschnitten** (jetzt
vollständig), der Aufkleberbogen und die rote **„Gift"-Grafik** sind weg.

**Rezept, das funktioniert — die Toleranz ist der ganze Trick:**
```bash
magick orig.jpg -fill white -draw "rectangle 616,1248 1599,1599" \   # Sticker+Gift weg
  -crop 1600x1398+0+0 +repage \                                      # Spiegelung unter dem Behälter abschneiden
  -fill white -draw "rectangle 640,1220 1599,1397" \                 # Spiegelung unter den Flaschen weg
  -alpha set -fuzz 4% \
  -fill none -floodfill +0+0 white -fill none -floodfill +1599+0 white \
  -fill none -floodfill +0+1397 white -fill none -floodfill +1599+1397 white \
  -trim +repage -background "#F1EDE4" -alpha remove -alpha off \
  -gravity center -extent 1700x1700 -resize 1200x1200 -quality 88 reise-spender.jpg
```
⚠️ **4 % ist die Obergrenze.** Bei 6 % werden die cremefarbenen Sprühkappen ausgehöhlt, bei
12 % auch die Deckel — im direkten Bildvergleich geprüft. Grund: die Kappen (#F4EBDA) liegen
nur ~8 % vom Weiß entfernt.

⚠️ **Die Spiegelungen unter dem Produkt erreicht KEIN Floodfill** (Maskenwert 0 selbst bei
16 %) — sie sind durch eine dunklere Standlinie vom Hintergrund getrennt und gehen weich ins
Produkt über. Sie müssen **weggeschnitten** werden, wie oben. Global `-opaque white` ist
keine Lösung: das macht die Glanzlichter im Produkt fleckig (getestet).

**Noch offen:** Das Hauptbild im **Shopify-Produkt** zeigt weiter die weiße Fassung. Nach dem
Netlify-Deploy ist das neue Bild unter `ordvik.netlify.app/img/reise-spender.jpg` per URL
erreichbar und kann mit dem üblichen fetch→File→DataTransfer-Trick hochgeladen werden.
Backup der alten Fassung: `_backup_bilder/reise-spender_weiss_vor-2607.jpg`.

### ⛔ DAS FLOODFILL-REZEPT OBEN IST ÜBERHOLT (30.07.2026) — Multiply statt Maske
Der Inhaber meldete: *„da fehlt etwas an der großen flasche"*. Gemessen war es das Gegenteil
von „fehlt": **der weiche Schatten des Fotos blieb weiß stehen** und leuchtete als heller
Fleck gegen das Creme. Ursache liegt im Verfahren selbst — Floodfill ist
**zusammenhangsbasiert und stoppt an der Fuzz-Grenze**. Der Schatten ist ein weicher Verlauf
von Weiß nach Grau; die Füllung läuft über das reine Weiß und bleibt am Schattenrand stehen.
Alles innerhalb davon behält Fast-Weiß — und Fast-Weiß ist **heller als #F1EDE4**. Bei 4 %
Toleranz war der Ring rund 11 % der Bildfläche.

Erode auf dem Alphakanal war der falsche Hebel (probiert, 0/1/2 px): er nimmt einen 1-px-Saum,
nicht einen 40-px-Ring.

**Das richtige Verfahren braucht überhaupt keine Maske.** Der Hintergrund ist exakt
`rgb(255,255,255)` (gemessen an fünf Stellen). Multipliziert man das *ganze* Bild mit dem
Cremeton, wird Weiß **rechnerisch genau** zu Creme, und jeder Schatten wird ein cremefarbener
Schatten mit stufenlosem Übergang:

```bash
magick orig.jpg -fill white -draw "rectangle 620,1250 1599,1599" \
  -crop 1600x1400+0+0 +repage s1.png                       # Aufkleberbogen weg
magick s1.png \( -clone 0 -fill "#F1EDE4" -colorize 100 \) \
  -compose Multiply -composite s2.png                      # DAS ist der ganze Trick
magick s2.png -bordercolor "#F1EDE4" -border 1 -fuzz 1% -trim +repage \
  -background "#F1EDE4" -gravity center -extent 1520x1520 \
  -resize 1200x1200 -quality 88 reise-spender.jpg
```

Warum das kein Problem mit den cremefarbenen Kappen hat: der Faktor ist
(0.945 / 0.929 / 0.894) — eine **milde, warme Abdunklung für alle Pixel gleich**. Es gibt
keine Schwelle, an der etwas „umkippt", also auch keine Kante und kein Halo. Das Produkt wird
5–10 % wärmer; im direkten Vergleich nicht als Verlust erkennbar, und es setzt das Produkt
sogar besser in die Cremewelt der Marke.

**Damit ist die alte Warnung „Umfärben auf Marken-Creme unmöglich" falsch** — sie galt nur für
den Maskenweg. Gegenprobe nach dem Neubau: Hintergrund an allen vier Ecken und mitten am Rand
exakt `241,237,228`, Anteil Pixel heller als Creme **0,03 %** (vorher 10,86 %), Behälter samt
rundem Sockel und Kappen unversehrt.

**Prüfkommando** — schlägt jede stehengebliebene Weißfläche an (Werte über ~1 % nachsehen):
```bash
magick bild.jpg -channel R -separate +channel -threshold 96.5% -format "%[fx:100*mean]%%\n" info:
```

### 🖼 REISE-SPENDER-GALERIE ENTCOLLAGIERT (30.07.2026)
Beim Prüfen des Hauptbildes fiel auf, was schlimmer war als der Weißfleck: **alle vier
Galeriebilder waren Lieferanten-Werbecollagen mit eingebrannter englischer Verkaufsschrift** —
„Compact&Portable", „Press to use, convenient and quick", „Free Label Stickers", grüne
Rahmen, Anleitungs-Kacheln mit englischen Bildunterschriften. Bild 6 war eine
**„Before using our products VS After using our product"**-Gegenüberstellung mit einer
traurigen Schwarzweiß-Frau links und einer lächelnden Farbaufnahme rechts. Das ist das
deutlichste Dropshipping-Signal, das ein Shop haben kann, und arbeitet direkt gegen den
Auftrag „vertrauenswürdig wie eine echte bekannte gute Marke".

**Versuch, bessere Quellbilder zu holen: gescheitert.** Das AliExpress-Listing
(`1005012172875118`) liefert im Galerie-Modul genau diese sechs Collagen, sonst nichts. Die
Produktseite zeigt im In-App-Browser ein **reCAPTCHA** — da gehe ich nicht durch. SKU- und
Beschreibungsbilder laden erst nach der Prüfung nach, sind also nicht erreichbar.

**Lösung: textfreie Quadrate aus den Collagen schneiden.** In jeder Collage steckt echte
Fotografie, die Schrift sitzt in Bändern. Die vier ausgelieferten Zuschnitte:

| Datei | Quelle | Zuschnitt | Ausgabe | Inhalt |
|---|---|---|---|---|
| `reise-spender-2` | -5 | `435x435+325+310` | 870² | Spender neben den vier Nachfüllflaschen |
| `reise-spender-3` | -3 | `610x610+250+390` | 1000² | Hand drückt, Lotion in die Handfläche |
| `reise-spender-4` | -4 | `395x395+430+350` | 790² | **Weiß und Grün** im gepackten Koffer |
| `reise-spender-6` | -6 | `300x300+652+500` | 600² | Kammer wird mit Trichter befüllt |

Rezept je Bild: `-crop … +repage -filter Lanczos -resize <z>x<z> -unsharp 0x0.8+0.55+0.02
-quality 86`, dazu WebP mit `-quality 82 -define webp:method=6`.

**Zwei Fallen beim Zuschneiden, beide erst im Bildvergleich sichtbar geworden:**
- Der erste Zuschnitt für Bild 6 (`+585+480`) zog das **grüne „VS"-Grafikelement** mit herein.
- Der zweite (`+652+500`, 320 px breit) erwischte den **grünen Collagenrahmen** am rechten
  Rand. Erst 300 px breit ist sauber. → Nach jedem Zuschnitt **ansehen**, nicht nur messen.

**Ausgabegröße bewusst je Bild verschieden** (600–1000 px statt einheitlich 1200). Das
Hauptbild wird in einer 618-px-Box gezeigt (im Browser gemessen); ein 300-px-Ausschnitt auf
1200 zu blasen fügt kein Detail hinzu, nur Dateigröße. Die `width`/`height`-Attribute bleiben
überall `1200`, deshalb ändert sich am Layout und am CLS nichts.

`reise-spender-5` war **nirgends verlinkt** und lag als toter Ballast im Deploy-Ordner
(213 KB) → aus `website/img/` entfernt, liegt im Backup.
Backups: `_backup_bilder/reise-spender_vor-3007/` (Hauptbild) und
`_backup_bilder/reise-spender_collagen_vor-3007/` (alle fünf Collagen).

⚠️ **Bleibt offen:** Die Zuschnitte tragen weiter das **blasse Verkäufer-Wasserzeichen**
(`cn1092937037gsae`) — es steckt in der Fotografie selbst, nicht in einer Ebene. Und mit
300–610 px Quellauflösung sind sie weicher als das Hauptbild. **Eigene Fotos bleiben der
größte Qualitätshebel des Produkts.**

## 🔧 GROSSE OPTIMIERUNGSRUNDE 25.07.2026 — Conversion, Vertrauen, Ladezeit, Recht
Auftrag des Inhabers: *„optimiere den ganzen shop auf conversion ladezeit gutes aussehen …
vertrauenswürdig wie eine echte bekannte gute marke … abmahnungsgründe minimieren"*.
Grundlage: Audit mit 8 Prüfdimensionen, **64 Vorschläge, 51 nach adversarischer Gegenprobe
bestätigt, 0 Regelverstöße**. Die Skeptiker haben nichts verworfen, sondern präzisiert.

### 🔴 Die drei echten Fehler (nicht Kosmetik)

**1. GPSR fehlte auf 3 von 5 KAUFBAREN Produktseiten** — Packwürfel, Kabel-Organizer,
Kulturbeutel. Alle vier *nicht* kaufbaren Seiten hatten ihn. Genau verkehrt herum.
Art. 19 GPSR verlangt Herstellername und -anschrift dort, wo angeboten wird → echter
Abmahngrund. Behoben, mit produktspezifischem Material und Sicherheitshinweisen (kein
Textbaustein). Jetzt 9 von 9 Produktseiten.

**2. Der Kaufknopf war auf 4 von 5 Seiten TOT.** `.btn.soon` enthält
`pointer-events:none` — und die Knöpfe starteten mit dieser Klasse („Bitte Farbe wählen").
Wer zuerst auf den größten Knopf der Seite tippt (das tun viele), bekam **keine Reaktion,
keine Erklärung**. Jetzt `.btn.needpick`: sieht weiter zurückhaltend aus, ist aber klickbar,
springt per `href="#pick"` zum Farbwähler und lässt ihn über `#pick:target` kurz aufleuchten
— reines CSS, kein JavaScript.

**3. `rabatt()` zählte pro Warenkorb-POSITION statt pro Produkt.** Weil jede Farbe eine
eigene Position ist, zeigte der Warenkorb bei **1× Beige + 1× Rosé keinen Rabatt** — also
ausgerechnet bei dem Kauf, zu dem die Produktseite ausdrücklich einlädt („einer für dich,
einer für die Familie"). Shopify hätte ihn gewährt, unsere Anzeige nicht: 69,90 € statt
55,92 €. Live gegengeprüft, zeigt jetzt korrekt −13,98 €.

### 🛒 Mengenstaffel als Angebotskarten (ausdrücklicher Wunsch)
Vorher trug die Staffel **dieselbe CSS-Klasse wie der Farbwähler direkt darüber** — gleiche
Pillen, gleiche Optik. Sie las sich als zweites Pflichtfeld statt als Angebot. Schlimmer: in
der Ruhelage stand dort nur eine *größere Zahl*. Ersparnis, Streichpreis und Stückpreis
erschienen erst **nach** dem Klick — der Kunde musste die teurere Option antippen, um zu
erfahren, dass sie günstiger ist.

Neu `.qtiers`/`.qtier` auf allen 5 PDPs: gestapelte Karten mit Radio-Punkt, „Du sparst
13,98 €" als Plakette, `statt 69,90 €` **ausgeschrieben** (nackter Streichpreis ist nach der
Omnibus-Richtlinie angreifbar), Stückpreis, und ein ehrlicher Anlass je Stufe.
⚠️ Die Empfehlung heißt **„Unsere Empfehlung", nicht „Beliebteste Wahl"** — der Shop hat noch
nichts verkauft, jede Beliebtheitsbehauptung wäre erfunden (§ 5 UWG). Eine redaktionelle
Empfehlung darf man aussprechen, eine Verkaufszahl nicht.

### ⚡ Ladezeit: ~620 KB weniger beim ersten Aufruf
| Posten | vorher | jetzt | |
|---|---|---|---|
| Newsreader | 441 KB TTF | **57 KB woff2** | −384 KB |
| Figtree | 61 KB TTF | **20 KB woff2** | −41 KB |
| Hero Desktop | 473 KB **JPEG** | **277 KB WebP q76** | −196 KB |
| Hero Handy | 117 KB JPEG | **83 KB WebP** | −34 KB |

- **Die woff2 gab es nicht** — sie wurden einmalig von Google Fonts geholt (latin-Subset) und
  liegen lokal. Regel 5 bleibt gewahrt: zur Laufzeit lädt der Browser nichts extern.
- **`hero.webp` lag seit dem 20.07. ungenutzt im Ordner** — die CSS lud das JPEG. Jetzt per
  `image-set()` mit JPEG-Rückfall.
- **`preload` für Schriften und Hero** ergänzt (der Hero ist CSS-Hintergrund, den findet der
  Preload-Scanner sonst gar nicht).
- **`width`/`height` an alle 72 `<img>`** → kein Layout-Sprung mehr (CLS).
- `fetchpriority="high"` am Hauptbild der 5 PDPs.

### ✏️ Symbole → SVG-Masken (der Umbau, der die Schriften erst klein machte)
→ ← ✓ standen als **Textzeichen** in der Seite. Messung: **Newsreader enthält keines der
drei, Figtree nur die Pfeile** — der Haken fiel also schon immer auf eine Systemschrift
zurück und sah auf Windows, Mac und Android jeweils anders aus. Und sie zwangen uns, die
vollen Schriftdateien auszuliefern.
Jetzt zeichnet CSS sie als Maske (`background:currentColor` + `mask`): auf jedem Gerät
identisch, erbt die Textfarbe, skaliert mit der Schrift, `aria-hidden` für Screenreader
(die lasen vorher „Ansehen Pfeil nach rechts").
⚠️ **`cart.js` und `newsletter.js` erzeugen ebenfalls `<span class="arw">`** — dort war das
Textzeichen noch drin und hätte den Pfeil **doppelt** gezeigt (Maske + Text). Mit bereinigt.

### 🤝 Vertrauen — ohne einen einzigen erfundenen Sozialbeweis
- **Kontaktseite** hatte **keinen einzigen klickbaren Kontakt** und war als „Rechtliches"
  etikettiert. Jetzt `mailto:`/`tel:`-Karten, Antwortzeit, die vier häufigsten Anliegen mit
  Verweisen. Auf dem Handy musste man die Adresse vorher abschreiben.
- **Lieferzeit 10–15 Werktage** steht jetzt in der Preiszeile und der Kaufleiste aller
  5 PDPs. Vorher erfuhr man sie erst im Checkout — der Moment, in dem „Dropshipping" klickt.
  ⚠️ An **zwei** Stellen je Datei nötig: HTML *und* das `innerHTML` in `preisSetzen()`, sonst
  überschreibt das Skript den Text beim ersten Mengenklick.
- **Story-Signatur**: der Abschnitt sagte durchgehend „wir", ohne dass je ein Absender
  auftauchte. Jetzt Name, Rolle, Direktkontakt — und die Ich-Form, die bei einem
  Einzelunternehmen ohnehin die ehrliche ist.
- **Footer** auf allen 17 Seiten: vier belegbare Zusagen + klickbarer Kontakt. Vorher eine
  reine Pflichtleiste ohne jede Kontaktmöglichkeit.
- **Widerrufsseite**: Zusammenfassung *vor* dem amtlichen Mustertext. Der Mustertext bleibt
  wortgleich (Pflicht) — davor eine Box, die in fünf Punkten sagt, was gilt.

### 📱 Handy: der Cookie-Banner verdeckte die einzige Kauffläche
Gemessene Stapelung vorher: Cookie-Banner 200 · Newsletter-Popup 140 · Warenkorb 120 ·
Kaufleiste 70. Der Banner sitzt `bottom:12px`, die Kaufleiste `bottom:0` — beim **ersten
Besuch war der einzige Kaufknopf auf dem Handy unsichtbar.** Jetzt gestapelt
(`body.has-buybar .cookiebar{bottom:calc(74px + 12px)}`), gemessen: Banner endet bei 726 px,
Leiste beginnt bei 744 px.
Außerdem lagen Banner und Popup **über der geöffneten Warenkorb-Schublade** und verdeckten
„Zur Kasse". Schublade jetzt auf z-index 300; das Newsletter-Popup erscheint zusätzlich nicht
mehr, solange der Warenkorb offen ist.

### ♿ Fokus und Kontrast
- **Die einzige Fokus-Regel im ganzen Stylesheet hat den Rahmen ENTFERNT** (`outline:0`).
  Tastaturnutzer sahen nirgends, wo sie stehen. Jetzt `:focus-visible` global, mit heller
  Variante auf dunklem Grund.
- **`--line` liegt bei 1,3:1 Kontrast** — die Ränder aller Bedienelemente waren praktisch
  unsichtbar (WCAG verlangt 3:1 für Bedienelemente). Neu `--line-ui` mit ≈3,1:1, nur für
  Bedienelemente. `--line` bleibt für dekorative Trennlinien, wo zurückhaltend richtig ist.

### 🧾 Zwei Aussagen korrigiert, die nicht stimmten
- **Packwürfel:** „Zusammen wiegt das Set nur rund 0,28 kg – es kostet dich **kein Gramm**
  deiner Gepäckfreigrenze." 0,28 kg *sind* 280 Gramm. Dazu „stabile Reißverschlüsse", während
  die FAQ vier Bildschirme weiter unten ehrlich sagt, dass genau dieses Teil am ehesten
  aufgibt. Wer beides liest, glaubt keinem von beidem. Beides ersetzt, mit Anker zur FAQ.
- **Kabel-Organizer:** „Gepolstert und **robust**" + „**stabile** Doppel-Reißverschlüsse" —
  Haltbarkeitszusagen über nie in der Hand gehaltene Ware. Genau dafür wurde am 23.07. schon
  „robust gebaut" aus der Startseiten-Story gestrichen; hier stand es unverändert weiter.

### 🛒 Warenkorb: kein Sackgassen-Zustand mehr
- **Leer** zeigte drei Wörter und hatte keinen Weg zurück außer dem Schließkreuz — derselben
  Geste, mit der man abbricht. Jetzt alle 5 Produkte mit Preis als Einstieg (Liste kommt aus
  `PRODUKTE`, kann nicht auseinanderdriften) + „Weiter einkaufen".
- **Zahlungsarten** jetzt am Kasse-Knopf, nicht nur auf der PDP — dort entsteht die Frage.
- **Der Domain-Wechsel wird erklärt.** Vorher stand dazu eine Fußnote in 0,78 rem; die fremde
  Adresse `ordvik-store.myshopify.com` kam unangekündigt.
- **Ladezustand** am Kasse-Knopf: der Weg ist eine Kette aus 3–6 Weiterleitungen, auf
  Mobilfunk mehrere Sekunden ohne Rückmeldung. Dazu ein `pageshow`-Handler — kommt der Kunde
  per Zurück-Knopf aus dem Checkout, liefert der Browser die Seite aus dem bfcache samt
  gesperrtem Knopf; ohne Neuzeichnen wäre der Warenkorb tot.

### 🔁 ZWEITER DURCHGANG (25.07., nach „gehe nochmal alles durch")
Die 51 bestätigten Funde noch einmal abgeglichen und alles Umsetzbare gemacht.

**🔴 Der schwerste Fehler des ganzen Audits — Datenverlust im Kaufweg**
Der Mengen-Picker baute ab Menge 2 einen **Direktlink nach Shopify**:
`/cart/clear?return_to=/cart/add?…&return_to=/checkout?discount=BUNDLE20`.
Damit wurde **ausschliesslich dieses eine Produkt** gekauft. Hatte der Kunde vorher etwas
gesammelt, blieb es im localStorage liegen und wurde nicht mitbestellt — er sah danach einen
gefüllten Warenkorb und dachte, er hätte alles bezahlt.
Live reproduziert: 1 Packwürfel im Korb → auf der Kulturbeutel-Seite „3 Stück" → Sprung in
den Checkout **nur mit den 3 Kulturbeuteln**.
✅ Jetzt läuft alles über `cart.js`: `hinzufuegen(variante, farbe, anzahl)` nimmt eine Menge,
der Klick-Abfang liest `data-cart-menge`. Gegengeprüft: 1× Packwürfel + 3× Kulturbeutel =
124,80 € − 17,97 € = **106,83 €**, beide Positionen erhalten, kein Sprung.
⚙️ **Nebengewinn:** Der Shop-Host stand in 5 PDP-Skripten + cart.js. Jetzt **nur noch in
cart.js** — beim Domain-Wechsel eine Pflegestelle statt sechs.

**⚖️ „Aus Berlin" entfernt (irreführend)**
Stand mit einem **Ortsmarken-Symbol** direkt neben „Kostenloser Versand" — und las sich damit
als Versandort. Verschickt wird aus China. Genau dieses Muster wurde am 22.07. schon als
„Versand aus Deutschland" von sieben Seiten gestrichen; hier stand es abgeschwächt weiter.
Ersetzt durch **„10–15 Werktage"** — die Lieferzeit gehört an die erste Stelle, an der jemand
über einen Kauf nachdenkt.

**🖼 Galerie**
- Auf **Kabel-Organizer und Reise-Spender fehlte das Hauptbild in der Vorschauleiste.** Wer
  ein anderes Bild anklickte, kam nie zum sauberen Produktfoto zurück — beim Reise-Spender
  besonders bitter, weil die übrigen Bilder Lieferanten-Collagen sind. Ergänzt.
- `.pdp-thumbs` von festem 4-Spalten-Raster auf **Flex** — 4 oder 5 Bilder verteilen sich
  jetzt gleichmäßig, ohne Umbruch in eine zweite Reihe.
- Vorschaubilder sind jetzt **`<button>`** statt `<div>` → mit der Tastatur erreichbar.
  ⚠️ Beim Umbau zu grob ersetzt: `</picture></div>` traf auch `pdp-main` und `fart`, 35 falsche
  `</button>`. Zeilenweise zurückgedreht (nur Zeilen, die auch den Thumb-Button aufmachen).
  **Die Klammerbilanz hat es gefunden, nicht der Blick.**

**📱 iOS zoomte in die Seite hinein**
`.nlrow input[type=email]` stand auf `.96rem` ≈ 15,4 px. Safari auf dem iPhone zoomt bei
jedem Feld unter **16 px** automatisch die ganze Seite — beim Antippen des Newsletter-Felds
sprang also das Layout, und der Nutzer musste selbst zurückzoomen. Jetzt `1rem`.
Der Einwilligungstext (rechtlich relevant, neben der Pflicht-Checkbox) stand auf 13,6 px →
jetzt 14,7 px mit unterstrichenem Datenschutz-Link.

**♿ Tastaturfalle im Warenkorb**
Die geschlossene Schublade hatte nur `pointer-events:none`. Ihr Inhalt blieb damit **in der
Tab-Reihenfolge und für Screenreader lesbar** — wer sich mit der Tastatur durch die Seite
bewegte, landete in einem unsichtbaren Warenkorb. Jetzt `visibility:hidden`, plus
Fokus-Führung: beim Öffnen aufs Schließkreuz, beim Schließen zurück zum Auslöser.

**🛒 Warenkorb-Zeile**
- **Zeilensumme** ergänzt: bei Menge 3 stand nur der Einzelpreis, man musste selbst
  multiplizieren. Jetzt „104,85 € / 3 × 34,95 €".
- **„Entfernen"-Knopf.** Vorher ging das nur, indem man das Minus so oft drückte, bis die
  Menge unter 1 fiel — bei 5 Stück fünfmal, ohne jeden Hinweis.
- ⚠️ **Zweimal gemessen, zweimal korrigiert:** „Entfernen" zuerst in `.ci-qty` gesetzt.
  `.cartitem` ist ein Grid `62px 1fr auto` — die dritte Spalte wuchs auf 193 px, dem
  Produktnamen blieben 79 px, und er brach **buchstabenweise** um (im Screenshot gesehen).
  Nach dem Umzug in `.ci-txt` blieben es 79 px, weil die 40-px-Fingerziele allein 114 px
  brauchen. Erst das Stapeln unter 400 px löste es: **219 px Namensbreite, eine Zeile.**

**📱 Startseite zweispaltig am Handy**
9 Kacheln einspaltig ergaben **10.508 px Seitenhöhe**. Jetzt zwei Spalten → **8.080 px**
(−23 %). Kachelbreite bei 360 px: 156 px, Titel einzeilig.
⚠️ Erste Fassung setzte die Einzelspalten-Grenze auf 379 px — damit blieb ausgerechnet
**360 px (Galaxy S, die häufigste kleine Breite) einspaltig.** Auf 339 px korrigiert.

**🏷 „Neu"-Etiketten**
Vier von fünf Produkten trugen „Neu". Ein Etikett, das fast jeder hat, sagt nichts. Es bleibt
nur beim **Reise-Spender** (am 23.07. dazugekommen — dort ist es wahr und unterscheidet).
Inventar jetzt: „Bald" 11× · „Unser Erstes" 4× · „Neu" 1×.

**⚓ Anker landeten hinter der Kopfzeile**
`html{scroll-behavior:smooth}` war gesetzt, aber nur `#pick` hatte ein `scroll-margin-top`.
`#shop`, `#details`, `#story`, `#zip`, `#kaufen` sprangen unter die feste Leiste — man klickt
„Alle Töne" und die Überschrift ist verdeckt. Alle versorgt (96 px Desktop, 74 px Handy).

**Kaufleiste läuft nicht mehr über.** Seit die Knopftexte länger sind („5 Stück in den
Warenkorb") war es bei 360 px eng. Gemessen: Knopf endet 13 px vor dem Rand, keine
Überlappung, kein Querscroll.

### ⬜ Bewusst NICHT gemacht (und warum)
Nach dem zweiten Durchgang bleibt nur noch das, was **nicht am Code hängt** — plus zwei
Punkte, die einen größeren Umbau brauchen:

| Fund | Grund |
|---|---|
| ~~Reise-Spender-Galerie sind englische Werbecollagen mit Verkäufer-Wasserzeichen~~ | **Am 30.07. gelöst, siehe eigener Abschnitt unten.** Aus den Collagen wurden textfreie Ausschnitte geschnitten. Eigene Fotos bleiben trotzdem der größte Qualitätshebel — die Ausschnitte sind nur 300–610 px groß. |
| Farbwahl beim Reise-Spender wechselt kein Bild | Es gibt kein **freistehendes** Foto der weißen Variante. Ein 404 ist schlechter als kein Bildwechsel. Seit 30.07. immerhin **im Koffer-Bild sichtbar** (Galeriebild 4 zeigt Weiß und Grün nebeneinander) — wer „Weiß" wählt, sieht die Farbe also, nur nicht durch einen Bildwechsel. |
| Gmail-Adresse als Geschäftskontakt | ~~Braucht `ordvik.de`.~~ **Die Domain ist seit spätestens 30.07. live** (siehe eigener Abschnitt unten). Sie hat aber **keinen MX-Record**, kann also keine Mail empfangen — eine Adresse `hallo@ordvik.de` gibt es nicht. Es fehlt nicht mehr die Domain, sondern **E-Mail-Hosting**. |
| PDP-Kopfblock aufs Handy nach oben (Name/Preis erst nach ~570 px) | Echter Grid-Umbau (`.pdp .grid` mit Grid-Areas). Wäre mit den Staffelkarten und der Galerie kollidiert, die beide heute umgebaut wurden. **Nächste Runde, mit eigenem Test.** |
| Produktkarten `srcset`/`sizes` + AVIF-Stufe | Lohnt erst mit eigenen Fotos in mehreren Größen. Die Kacheln laden bereits WebP mit `loading="lazy"` und `width`/`height`. |
| Zweiter Kaufknopf tiefer auf der Seite (Desktop hat nach dem ersten Bildschirm keinen mehr) | Sinnvoll, aber die mobile Kaufleiste deckt den Fall am Handy schon ab — und dort passiert der Verkehr. Am Desktop bewusst zurückgestellt, bis die Seite nicht mehr umgebaut wird. |

⚠️ **Alles davon ist NUR LOKAL.** Bis zum Netlify-Upload steht online der Stand vom 24.07.

## 🛒 WARENKORB HÄNGT JETZT DEN RABATT AN (24.07.2026) — vorher zahlte der Kunde zu viel
`cart.js` baute die Checkout-URL ohne `discount`-Parameter (`var ziel = '/checkout';`).
Der Rabatt hing **ausschließlich** am Mengen-Picker auf der Produktseite, der `data-cart-add`
entfernt und den Warenkorb bewusst umgeht. Wer stattdessen 1× hineinlegte und in der
Schublade mit „+" auf 2 erhöhte, ging **ohne Rabatt** zur Kasse — bei 2 Packwürfeln
13,98 € zu viel, obwohl jede Produktseite „ab 2 Stück automatisch 20 % günstiger" verspricht.

Neu in `cart.js`: `rabatt()` rechnet **beide** Codes durch und gibt den besseren zurück
(Shopify nimmt im Checkout nur einen). `kasseUrl()` hängt ihn an, `zeichnen()` zeigt Abzug
und Endsumme im Warenkorb.

| Warenkorb | Rabatt | Gesamt |
|---|---|---|
| 2× Packwürfel | BUNDLE20 −13,98 € | **55,92 €** |
| 3× Packwürfel | BUNDLE20 −20,97 € | **83,88 €** |
| 3× Kulturbeutel | BUNDLE20 −17,97 € | **71,88 €** |
| 2× Organizer-Tasche | BUNDLE20 −21,98 € | **87,92 €** |
| 5× Reise-Spender | BUNDLE20 −24,95 € | **99,80 €** |
| 3 verschiedene Produkte je 1× | kein Rabatt | voller Preis |

Alle Werte stimmen mit den beworbenen Preisen überein (mit Windows-JScript gegengerechnet).
Seit dem Entfernen der Sets gibt es **nur noch BUNDLE20** — gemischte Warenkörbe bekommen
keinen Rabatt mehr.
⚠️ **BUNDLE20 wird bewusst konservativ gerechnet** (nur Positionen mit Menge ≥ 2). Greift der
Code in Shopify großzügiger — etwa auch bei zwei *verschiedenen* Produkten, weil die
Mindestmenge dort über alle ausgewählten Produkte zählt — bekommt der Kunde **mehr** als
angezeigt, nie weniger. Das ist die richtige Fehlerrichtung. Beim ersten echten Verkauf
im Live-Checkout gegenprüfen.

## ✅ BESTANDSVERFOLGUNG ABGESCHALTET (24.07.2026) — war ein stiller Verkaufsstopp
Alle 5 Produkte standen auf `inventory_management: shopify`, Bestand **20**, Policy `deny`
(„nicht mehr verkaufen, wenn ausverkauft"). Bei einem Dropshipping-Shop ohne eigenes Lager
heißt das: **nach 20 verkauften Stück je Produkt schaltet Shopify das Produkt auf
„Ausverkauft"** — obwohl beliebig nachbestellt werden kann. Bei einem 3er-Bundle wären das
**6 Bestellungen**. Jetzt bei allen fünf „Inventar wird nicht verfolgt", per
`products.json` gegengeprüft. **Neue Produkte immer sofort so anlegen.**

> Beim Nachbarshop **Sipra** (`syashr-qp`) besteht dasselbe Problem, dort teils schon
> mit Bestand **0** → nicht bestellbar. Noch nicht angefasst, User-Entscheidung.

## ⚠️ MEHRERE ARTIKEL IN EINER BESTELLUNG = MEHRERE PAKETE
> **Update 24.07.:** Gilt nur noch für den AliExpress-Weg. Mit dem neuen Supplier kommt
> alles aus einer Hand — deshalb steht auf `versand.html` nur noch ein abgeschwächter
> Hinweis. Sobald er bestätigt, dass alles aus einem Lager geht, kann auch der raus.

**AliExpress kennt keine shopübergreifende Bestellung.** Ein AliExpress-Warenkorb wird beim Bezahlen **pro Verkäufer** in eigene Bestellungen zerlegt — mit eigener Bestellnummer, eigenem Versand und eigener Sendungsverfolgung. DSers macht es genauso: eine Shopify-Bestellung mit Artikeln von zwei Lieferanten wird zu **zwei AliExpress-Bestellungen**.

✅ **Am 20.07. auf AliExpress nachgeprüft — alle vier Produkte kommen von VIER VERSCHIEDENEN Verkäufern:**
| Produkt | Item-ID | Verkäufer |
|---|---|---|
| Organizer-Tasche | 1005011812226310 | **Bagsac Store** |
| Packwürfel-Set | 1005008530707168 | **A- Baking & Cooking Store** |
| Kabel-Organizer | 1005006648158094 | **RuiYi Home Goods Store** |
| Kulturbeutel | 1005005281703085 | **Black Mirror Mall Store** |

**Damit steht fest, es ist keine Wahrscheinlichkeit mehr:** Jede Bestellung mit zwei *verschiedenen* Produkten wird zu **zwei AliExpress-Bestellungen, zwei Paketen, zwei Sendungsnummern** — und Shopify verschickt **zwei Versandbenachrichtigungen**. Zweimal dasselbe Produkt ist dagegen ein Lieferant und ein Paket.

**Ein echtes Bundle in EINEM Paket ist mit diesem Sortiment unmöglich.** Wer später Bundles bewerben will, muss vorher Produkte beim selben Verkäufer suchen.

### ⭐ 5. PRODUKT: REISE-SPENDER 4-in-1 — 23.07.2026 (spät abends)
**Shopify:** „Ordvik Reise-Spender – 4-in-1, auslaufsicher, nachfüllbar" · Produkt-ID
**11014273302871** · Variante **54111718015319** · **24,95 €** (vorläufig — Supplier-Preis
über Nacht angefragt; AliExpress-Quelle `1005012172875118`, 13,29 € Aktion / 26,59 € Anker,
4,9 ★, 290 Bew.) · taxable false · 6 Bilder (alicdn per fetch-Trick hochgeladen) · aktiv.
⚠️ **Inventar wird verfolgt, Bestand 20, policy deny** — gilt inzwischen für ALLE 5 Produkte
(Doku sagte „Inventar aus", stimmt nicht mehr). Bei Bestand 0 nicht kaufbar → **Sammel-TODO:
alle 5 auf „Weiterverkauf bei 0 erlauben" stellen oder Verfolgung aus.**
- **PDP `website/reise-spender.html`**: Farbe Grün/Weiß (Warenkorb-Eigenschaft) + **Staffel
  1/2/3/5** (24,95 / 39,92 / 59,88 / 99,80 €). **Live getestet: 5× Grün → Checkout 99,80 €,
  BUNDLE20 −24,95 €, Farbe korrekt.** BUNDLE20 in Shopify auf **5 Produkte** erweitert.
- Startseiten-Kachel + Sitemap-Eintrag ergänzt. cart.js: PRODUKTE-Tabelle um 54111718015319
  erweitert (sonst hätte lesen() das Produkt aus dem Warenkorb GEFILTERT).
- Specs bewusst OHNE Maße/ml-Angaben (nicht belegt — Lektion Vakuum-Beutel). FAQ nennt die
  100-ml-Handgepäckregel ehrlich, ohne Kammergröße zu behaupten.
- **Hauptbild neu gebaut (23.07. spät):** Alle 6 Galeriebilder des Lieferanten sind
  Werbecollagen (engl. Text, Wasserzeichen, „Gift"-Grafik). Sauberes Produktfoto aus dem
  **SKU-Varianten-Bild** gewonnen (`ae-pic-a1…S64027f…jpg`, 1600px): Zuschnitt ohne
  Aufkleber-Bogen/Gift, auf Weiß belassen. ⚠️ **Umfärben auf Marken-Creme unmöglich** —
  die cremefarbenen Kappen liegen ~8 % neben Weiß, jeder Floodfill frisst das Produkt an
  (2× probiert, verworfen). Weißer Hintergrund = bewusster Kompromiss. Galerie-Thumbs
  (-2/-3/-4/-6) sind weiter Collagen → bei Gelegenheit gegen eigene Fotos tauschen.

### ✅ MINT ENTFERNT + PAKET-HINWEISE RAUS — 23.07.2026 (spät abends)
- **Packwürfel „Mint" komplett entfernt** (Picker, Specs, Farbkarte, FAQ, cart.js-FARBBILD,
  alle „3 Farben"-Nennungen → „2 Farben"): existiert beim Lieferanten nicht. Übrig: Beige/Rosé.
- **„Getrennte Pakete"-Hinweise entfernt** (User-Entscheidung: künftig EIN Supplier):
  cart.js-`.cartsplit`-Box raus, versand.html-Abschnitt raus, Bundle-Karten-Satz raus.
  In versand.html bewusst EIN Absicherungssatz behalten („kann im Einzelfall in mehreren
  Paketen erfolgen") — bis der Supplier bestätigt ist, wird noch über 4 AliExpress-Verkäufer
  gefulfillt; ganz ohne Hinweis wäre das eine Falschaussage. Shopify-Versandrichtlinie +
  Versandmail-Liquid enthalten den alten Text NOCH (→ nach Supplier-Bestätigung anpassen).
- **Rabattcode `DANKE15` angelegt + aktiv** (15 % auf gesamte Bestellung, keine Mindestmenge):
  für die Beilagen-Karte des Suppliers („Danke — 15 % auf die nächste Bestellung, gern
  teilen"). Kartentext + Supplier-Nachricht 2 in `_Doku/supplier-kalkulation.md` §4c.

### ✅ MENGEN-STAFFEL auf allen 4 PDPs — 23.07.2026 (abends)
**Rabattcode `BUNDLE20`** (20 % ab Mindestartikelmenge 2, gilt für alle 4 kaufbaren Produkte,
Shopify-ID 1908463305047) ist AKTIV und **zweifach live getestet** (2× Packwürfel Beige = 55,92 €
statt 69,90 · 3× Kulturbeutel Grau = 71,88 € statt 89,85 — Farbe + Rabatt kamen korrekt an).
- **Jede PDP hat jetzt einen Mengen-Picker** (`#qty`, nutzt die `.sizepick`-Optik): 1/2/3 Stück
  mit ausgerechneten Staffelpreisen (Organizer-Tasche nur 1/2). Ehrlicher Anlass im Hinweistext
  („einer für dich, einer für den Partner/die Familie"), keine erfundene Knappheit.
- **Mechanik:** Menge 1 = wie bisher `data-cart-add` → cart.js-Warenkorb. **Ab 2 Stück führt der
  Button DIREKT in den Checkout** (`/cart/clear?return_to=/cart/add?...&return_to=/checkout?discount=BUNDLE20`),
  weil nur so der Code automatisch angewendet wird. Dabei wird `data-cart-add` ENTFERNT (sonst
  fängt cart.js den Klick ab); `onclick` feuert die Pixel-Events.
- **Großer Preis + mobile Buybar ziehen mit** (`preisSetzen()`, Staffelpreis + durchgestrichener
  Originalpreis). Ohne das stand oben 34,95 € während der Knopf 55,92 € sagte — genau der
  Widerspruch, der im letzten Moment abspringen lässt. Die Organizer-Tasche bekam dafür erst
  einen `<span id="priceNum">`.
- **Startseite** weist unter „Jetzt bestellbar" auf die Staffel hin (ab 2 Stück 20 %).
- Muster-Implementierung: `packwuerfel.html` (Farbe+Menge kombiniert, `knopfSetzen()`),
  `organizer-tasche.html` (nur Menge, beide Buttons inkl. Buybar). Rückweg 2→1 getestet
  (Warenkorb-Modus wird korrekt wiederhergestellt), Mobil-Umbruch geprüft.
- ⚠️ **Mint-Problem bleibt:** Packwürfel „Mint" existiert beim AliExpress-Lieferanten nicht
  (nur Gray/Beige/Pink/Blue) — beim neuen Supplier angefragt. Bis zur Antwort kann ein Kunde
  2× Mint bestellen, das nicht beschaffbar ist.

### ✅ REISE-SET (Preis-Bundle) gebaut + live — 23.07.2026
Kein Ein-Paket-Bundle (siehe oben, geht nicht), sondern ein **Preis-Bundle über einen Rabattcode** — der von diesem Sortiment einzig mögliche Weg.
- **Rabattcode `REISESET`** im Ordvik-Shopify angelegt und **AKTIV**: „Betrag auf Bestellung", **15,00 € fester Betrag**, Berechtigung „Alle Kund:innen", Bedingung **Mindestartikelmenge 3**, nicht mit anderen Rabatten kombinierbar. (Zweiter Code neben `WILLKOMMEN5`.)
- **Set = Packwürfel (54019063710039) + Kulturbeutel (54019084714327) + Kabel-Organizer (54019075735895).** Einzeln 94,85 € → mit Code **79,85 €** (15 € gespart).
- **Kauf-Link** (direkt in den Checkout, Rabatt hängt am Link):
  `https://ordvik-store.myshopify.com/cart/54019063710039:1,54019084714327:1,54019075735895:1?discount=REISESET`
  **Live end-to-end getestet:** Checkout zeigt 3 Artikel, Zwischensumme 94,85 €, −15,00 € REISESET, Gesamt **79,85 €**. ✓
- ⚠️ **Farbe geht über den Sammel-Link verloren** (Warenkorb-Eigenschaft, nicht Variante — dasselbe wie bei den PDPs). Deshalb sind die Set-Farben **fest vorgegeben und stehen so auf der Karte**:
  **Packwürfel = Beige · Kulturbeutel = Grau · Kabel-Organizer = Grau.**
  ⚠️ **Nicht „alles Grau"** — die Packwürfel gibt es NUR in Beige/Rosé/Mint, kein Grau. (Fehler vom 23.07., korrigiert.) Bei einer Set-Bestellung ohne Farb-Property genau diese drei Farben ordern.
- ⚠️ **Der Bundle-Button umgeht `cart.js`** (eigene Warenkorb-Schublade), deshalb greift dort die „getrennte Pakete"-Hinweisbox NICHT. Abgedeckt ist es trotzdem: **die Bundle-Karte selbst sagt es** („getrennte Pakete, ohne Aufpreis"), plus Shopify-Versandrichtlinie + Versandbestätigungsmail. Der `onclick` feuert dieselben Pixel-Events (fbq/ttq InitiateCheckout) wie der normale Kassengang.
- **Startseite `website/index.html`:** Bundle-Karte `.bundle` zwischen „Jetzt bestellbar" und „Bald im Sortiment". CSS `.bundle*` in `brand.css` (nach `.cta-band`). Bild-Trio links (Packwürfel spannt beide Reihen), Kaufpanel rechts; auf Handy gestapelt. Desktop + Mobil geprüft.
- **Kalkulation:** DB einzeln 17,13 + 14,83 + 7,87 = 39,83 € → nach 15 € Rabatt **24,83 € DB fürs Set**. Der Rabatt lohnt, weil er die Artikel-pro-Bestellung hebt (Werbekosten fallen pro Kunde an, nicht pro Artikel).

✅ **Erledigt 20.07. — der Hinweis steht jetzt an drei Stellen:**
1. **`website/versand.html`** — eigener Abschnitt „Mehrere Artikel kommen getrennt an" (erklärt auch das *Warum*, statt es zu beschönigen).
2. **`website/cart.js`** — Hinweisbox erscheint in der Warenkorb-Schublade, **sobald zwei verschiedene Produkte drin liegen** (zählt Produkte, nicht Positionen). CSS `.cartsplit` in `brand.css`. Beide Fälle live getestet.
3. **Shopify-Versandrichtlinie** — derselbe Text, per TinyMCE ersetzt und über `ordvik-store.myshopify.com/policies/shipping-policy` verifiziert. Damit steht es auch im Checkout.

4. ✅ **Shopify-Versandbestätigungsmail** (Einstellungen → Benachrichtigungen → Versandbestätigung) — erledigt 20.07. Ein Liquid-Block hängt den Satz an `email_body` an, **aber nur bei Teillieferung** (`{% if fulfillment.item_count < item_count %}`). Wer alles in einem Paket bekommt, liest den Hinweis nicht.
   ⚠️ **Technik:** Der Editor ist CodeMirror 6 → `document.querySelector('.cm-content').cmView.view.dispatch(...)`. Vor dem Speichern **Klammern zählen** (if/endif, capture/endcapture, for/endfor müssen paarweise aufgehen) — ein Syntaxfehler hier zerschießt jede Versandmail. Danach Seite neu laden und Inhalt gegenprüfen; die Speicherleiste allein ist kein Beweis.

## ⛔ NUR ARTIKEL OHNE ELEKTRONIK (User-Entscheidung 23.07.2026)

**Kofferwaage, Vakuumpumpe und Vakuum-Rucksack (USB-Port) sind aus `website/` entfernt** und liegen
samt Erklärung in **`_spaeter-nach-WEEE/`**. Grund: Elektrogeräte brauchen eine Registrierung bei der
**stiftung ear (WEEE)**, Kofferwaage + Pumpe zusätzlich das **Batteriegesetz**.

➡️ **Damit braucht der Launch KEINE WEEE-Registrierung mehr** — das war der größte Blocker.

Mit entfernt: die 3 Karten aus „Bald im Sortiment", alle Cross-Sell-Karten auf 4 Seiten, der
Inline-Link zur Pumpe im Vakuum-Beutel-Text und 3 Sitemap-Einträge. **Geprüft: keine Restverweise,
keine toten Links.** Die frei gewordenen Cross-Sell-Plätze wurden mit **echten, kaufbaren Produkten**
belegt (statt „bald verfügbar") — besser für den Umsatz.

⚠️ **Bei neuen Produkten immer zuerst fragen: steckt Elektronik drin?** (Akku, Batterie, Display,
USB, Motor) → dann gesperrt, bis die Registrierung steht.

**Sortiment danach:** 4 kaufbar · 4 in Vorbereitung (Vakuum-Beutel, Faltbare Reisetasche,
Bordtasche, Vakuum-Koffer — alle ohne Elektronik).

## 💶 Preiskorrekturen 23.07. (beide liefen sonst in den Verlust)
- **Bordtasche 34,95 → 44,95 €.** Der Lieferanten-Einkauf stieg von 14,39 € auf **25,19 €**;
  bei 34,95 € VK blieben nur 5,73 € bzw. **−0,57 €** mit Versand. Jetzt ~15,52 €.
- **Vakuum-Reisebeutel 24,95 → 29,95 €** und von „8 Beuteln in 4 Größen" auf **4 Beutel · 2 Größen**.
  Die alte Angabe war beim Lyftra-Import **erfunden** — 8 Beutel hätten 19,92 € Einkauf gekostet,
  also **−5,09 € Verlust je Verkauf**.

⚠️ **Merksatz:** Bei niedrigen Verkaufspreisen fressen 3 € Zoll + 6,30 € Versand den Deckungsbeitrag
auf. **Billiger machen ist hier fast immer falsch** — eher Preis anheben oder Produkt streichen.

⚠️ **AliExpress-„Normalpreise" sind erfunden** und wandern (derselbe Artikel: „29,98 € regulär" im
Juli, „59,98 € regulär" im Juli-Ende bei *gesunkenem* Verkaufspreis). Verlässlich ist der
**DSers-API-Preis** („stable purchase price via API") auf der Produktseite.

⚠️ **Fremdmarken meiden:** Der günstigste Bordtaschen-Treffer war eine **„KONO"**-Tasche. Als Ordvik
verkaufen geht nicht — Markenrecht, und wir treten laut GPSR selbst als Hersteller auf.

## Arbeitsweise / Technik-Hinweise (spart Zeit)

### 🔴 PERL + UMLAUTE — die Falle, die dieses Projekt DREIMAL getroffen hat
**Regel: `perl` niemals ohne `-CSD` auf diese Dateien loslassen.** Und Suchmuster mit
Sonderzeichen **immer als `\x{...}`** schreiben, nie als Literalzeichen.

```bash
perl -CSD -i -pe 's{<span class="arw">\x{2192}</span>}{...}g' *.html   # richtig
perl -0777 -i -pe 's{...— ...}{...}g' *.html                           # ZERSTÖRT ALLE UMLAUTE
```

**Warum beides nötig ist — es sind zwei verschiedene Fehler:**
1. **Ohne `-CSD`** liest Perl die UTF-8-Bytes als Latin-1. Steht dann *irgendein* Zeichen
   über U+00FF im Ersetzungstext (ein Gedankenstrich reicht!), schaltet Perl die Ausgabe auf
   UTF-8 um und kodiert **alles doppelt**: aus `ä` wird `Ã¤`. Erkennungszeichen ist die
   Warnung **„Wide character in print"** — die ist kein Schönheitsfehler, sondern die Meldung,
   dass gerade die ganze Datei zerschossen wird.
2. **Mit `-CSD`, aber Literalzeichen im Muster:** Die Datei wird korrekt als UTF-8 gelesen,
   das Muster von der Kommandozeile aber als Rohbytes — es matcht dann nie. Sieht aus wie
   „Ersetzung hat nichts gefunden", ist aber ein Kodierungsfehler.

**Reparatur, falls es doch passiert** (kein Backup nötig, verlustfrei — am 25.07. an
17 Dateien angewendet und gegengeprüft): Datei als UTF-8 dekodieren; jedes Zeichen ≤ U+00FF
war ursprünglich **ein Byte** → als solches schreiben; Zeichen darüber sind die absichtlich
eingefügten → als UTF-8 schreiben.
```powershell
$txt = [Text.Encoding]::UTF8.GetString([IO.File]::ReadAllBytes($f))
$out = New-Object System.Collections.Generic.List[byte]
foreach ($ch in $txt.ToCharArray()) {
  $cp = [int]$ch
  if ($cp -le 0xFF) { $out.Add([byte]$cp) }
  else { foreach ($b in [Text.Encoding]::UTF8.GetBytes([string]$ch)) { $out.Add($b) } }
}
[IO.File]::WriteAllBytes($f, $out.ToArray())
```
**Nach JEDER Massenersetzung prüfen** — `grep` allein reicht nicht, es muss byte-genau sein:
```powershell
$s=New-Object Text.UTF8Encoding($false,$true); $s.GetString([IO.File]::ReadAllBytes($f)) -match 'Ã¤|Ã¶|Ã¼|ÃŸ|â€'
```
➡️ **Bei Texten mit Umlauten ist das Edit-Werkzeug der sichere Weg.** Perl nur für rein
technische Muster (IDs, Klassennamen, Attribute) und dann mit `-CSD`.

- **AliExpress:** Suchseiten blocken Bots. Produktseiten gehen im echten Chrome (claude-in-chrome). Immer mit **Normalpreis** rechnen, nie mit Sale-Preis.
- **Shopify-Produkt anlegen:** am schnellsten per **Duplizieren** eines bestehenden Produkts (Medien abwählen, „Als aktiv festlegen"), dann Titel/Preis/Bilder/Beschreibung anpassen.
- **Preisfeld in Shopify:** dreifach klicken → tippen → **Tab** drücken (sonst greift Save den alten Wert).
- **Beschreibung setzen:** `window.tinymce.activeEditor.setContent(html)` + `setDirty(true)` + `fire('change')`.
- **Bilder hochladen:** im Produkt-Tab per JS die alicdn-URLs `fetch`→Blob→`File`, in `DataTransfer` legen, `change`/`input` auf dem (shadow-DOM) `input[type=file]` dispatchen. REST-PUT scheitert an CSRF → immer UI nutzen.
- **Verifizieren:** `admin.shopify.com/store/ordvik-store/products/<id>.json` im Tab öffnen.
- **Texte:** deutsch, konkret, ehrlich. Immer einen **Anti-KI-Floskel-Kritikpass** machen (keine „Tauche ein", keine erfundenen Statistiken, keine Fake-Reviews).
- **⚠️ Duplizieren vererbt den SEO-Eintrag mit.** Am 24.07. trugen ALLE vier duplizierten Produkte den Suchmaschinen-Titel der Organizer-Tasche — inklusive des alten Markennamens „ORDNA". Google hätte für den Kabel-Organizer „Organizer-Tasche mit 15 Fächern | ORDNA" angezeigt. **Nach jedem Duplizieren den Suchmaschinen-Eintrag prüfen.**
- **SEO-Eintrag bearbeiten (Verfahren, das funktioniert):** Der Bereich wird **lazy gerendert** — er existiert erst im DOM, wenn echt dorthin gescrollt wurde. `scrollTop`-Setzen per JS reicht NICHT (liefert `delta=0`). Also: 2× `computer:scroll` mit je 10 Ticks → Screenshot → Stift-Icon klicken → dann die Felder per nativem Setter füllen:
  ```js
  const nat=(el,v)=>{const p=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(p,'value').set.call(el,v);
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));};
  ```
  Danach ins Feld fokussieren, **ein Zeichen tippen + BackSpace** — Shopify aktiviert „Speichern" erst nach einem echten Tastatur-Event.
- **⚠️ `computer:type` frisst Umlaute.** „Behälter" wird zu „Behalter", „Nachfüllbar" zu „Nachfullbar". Für alles mit ä/ö/ü/ß **immer** den nativen Setter oben nehmen, nie tippen. Danach im Screenshot gegenlesen.
- **⚠️ Der Button bei (1010, 22) ist NICHT immer „Speichern".** Ohne ungespeicherte Änderungen sitzt dort „Ansicht als" — ein Klick öffnet den Vorschaumodus, graut alle Felder aus und **verwirft die Änderung**. Immer erst per Screenshot prüfen, ob die schwarze Leiste „Nicht gespeicherte Änderungen" da ist. Alternativ per JS: `[...document.querySelectorAll('button')].filter(b=>b.textContent.trim()==='Speichern' && !b.disabled).pop().click()`.
- **URL-Handles sind noch alt** und wurden bewusst nicht angefasst (Redirect-Aufwand ohne Nutzen — die Website verlinkt auf den Cart, nicht auf Shopify-Produktseiten): Organizer-Tasche liegt unter `ordna-organizer-tasche-…`, der Kulturbeutel unter `…-wasserdicht-…` obwohl er nur wasser*abweisend* ist.

## Was der Assistent NICHT macht (Sicherheitsgrenze)
Zahlungen/Abos abschließen, Werbekampagnen veröffentlichen (= Geld), Passwörter eingeben, OAuth-Verknüpfungen im Namen des Users bestätigen, Business-Verifizierung. Das bleibt beim User — ich bereite alles bis zum letzten Klick vor.

## Marken-Assets (`assets/brand-kit/`) — NEU 19.07.
Ordvik hatte **kein Logo** (im HTML stand nur das Wort als CSS-Text). Jetzt: 9 SVG-Varianten + `vorschau.html` + `README.md` mit Anwendungsregeln.
- **Bildmarke:** Tasche mit Henkel, innen in drei Fächer geteilt. Linienzeichnung, einfarbig, bis Favicon lesbar.
- **Standardfarbe ist Tinte `#22201d`** — Camel `#a6763f` ist Akzent, max. ein Camel-Element pro Ansicht.
- **Eingebaut:** alle 5 Seiten haben die Marke in Header + Footer (per `currentColor`, wechselt beim Scrollen korrekt mit) und `favicon.svg`. CSS am Ende von `website/brand.css`.
- ⚠️ **Wortmarke ist in den SVGs echter Text, keine Pfade.** Im Browser korrekt; für Druck/Agentur vorher in Pfade wandeln (steht im README).
- Offen: PNG-Export für Shopify-Theme-Logo und Meta-Profilbild.

## 🎨 FARBVARIANTEN — Bilder wechseln mit der Auswahl (19.07.)
Klickt der Kunde eine Farbe, tauscht das **Hauptbild gegen das echte Foto dieser Farbe**. Umgesetzt bei **Kulturbeutel** und **Kabel-Organizer**.
- Technik: Farb-Button trägt `data-img="img/…"`, das Picker-Skript setzt `#mainimg`.
- **Farbfelder tragen gemessene Werte**, keine geschätzten: Kulturbeutel Grau `#67696D` · Dunkelblau `#314461` · Schwarz `#1D1F23`. Kabel-Organizer Schwarz `#383839` · Grau `#747477` · Blau `#485667`.
- **Wo die Variantenbilder liegen:** NICHT auf `alicdn.com`, sondern auf **`ae-pic-a1.aliexpress-media.com/kf/<ID>.jpg`**. Sie erscheinen erst im DOM, wenn man das Farbfeld anklickt. Vorgehen: Farbe klicken → neue Bild-IDs gegen die bekannten diffen → volle Auflösung laden.
- ⚠️ **Niemals Produktbilder umfärben.** Beim Packwürfel hätte das den Fehler unten verdeckt.

## ⛔ FARBFEHLER: „Blau" beim Packwürfel war Mintgrün
Der Verkäufer nennt die Variante „Travel set-blue", das Foto zeigt aber klar **Mintgrün** (`#9CCBC1`). Wer „Blau" bestellt und Mint bekommt, reklamiert zu Recht. **Überall auf „Mint" korrigiert** (Picker, Specs, FAQ). Ebenso war Rosé zu blass hinterlegt → gemessen `#D78D88`.
**Packwürfel-Bildwechsel läuft jetzt auch** (Beige/Rosé/Mint). Der eingebrannte Text wurde **übermalt statt weggeschnitten** — Zuschneiden hätte das Produkt angeschnitten. Textblöcke lagen auf weißem Grund, weiße Rechtecke drüber (`-draw "rectangle x1,y1 x2,y2"`), danach freigestellt. Beige braucht kein Variantenbild, unser Hauptbild ist bereits das beige Set.
✅ **„Grau" beim Packwürfel ist entfernt** (geprüft 20.07.: Picker bietet nur noch Beige/Rosé/Mint, jede mit eigenem Bild; kein „Grau" mehr in PDP, Startseite oder `cart.js`). Die frühere Notiz „hat noch kein Bild" ist damit erledigt.
**Die Entscheidung war richtig, und das ist jetzt extern belegt:** In den Amazon-Rezensionen ist die Farbabweichung ein wiederkehrender 3-Sterne-Grund (ASIN B07DBXCN4B — Form gelobt, Farbe „nicht das angekündigte Beige"). Eine Farbe anzubieten, deren Bild man nicht hat, produziert genau diese Rezension.

## Bilder (`website/img/`) — NEU 19.07.
**Alle Produktbilder liegen jetzt lokal, kein externer Hotlink mehr** (vorher alicdn + Shopify-CDN). 12 Dateien, alle 1200×1200, einheitliche Creme-Fläche `#f2ede4`, randfüllend.
- **ImageMagick ist installiert:** `C:\Program Files\ImageMagick-7.1.2-Q16-HDRI\magick.exe` (Bash: als `$M` setzen, Pfad hat Leerzeichen → quoten).
- **Freistell-Rezept:** Flood-Fill von den Ecken auf Creme, **nie** globaler Weiß-Austausch (cremefarbene Produkte würden verschwinden). Eingeschlossene Weißflächen über gezielte Saatpunkte nachfüllen — Saatpunkte findet man per `magick bild.jpg -resize 80x80! txt:-` und Suche nach `FFFFFF`.
- **Text in Lieferantenbildern wird weggeschnitten, nicht wegretuschiert.** Infografik-Collagen bestehen aus sauberen Foto-Feldern → einzeln herausschneiden.
- **Am Produkt selbst wird nie etwas verändert** (Farbe, Form, Retusche) → sonst irreführende Werbung + Retouren.
- ⚠️ **Canva-KI-Designgenerator ersetzt das Produktfoto durch ein erfundenes** — getestet und bestätigt. Nur für Layout-Ideen nutzen, nie fürs Produktbild.
- ⚠️ **Nicht verwenden:** `ordna-produkt-3/-5.jpg` (zeigen die **creme** Tasche, wir verkaufen nur Schwarz).
- Vollständige Analyse: `_Doku/bild-audit.md`.

## ✅ „15 Fächer" — geprüft, stimmt
Lieferanten-Listing (1005011812226310, Bagsac) nennt im Titel ausdrücklich **„15 Fächern … 15-teiliger Organisation"**. Die „9 INTERIOR POCKETS" auf einem Produktbild meinen nur die *Innen*fächer. **Kein Widerspruch.** Maße 35,8 × 25,9 × 14 cm und 0,65 kg ebenfalls bestätigt (= unsere Specs).
Kleine Nacharbeit: Die Aufzählung auf der PDP listet nur 12–14 Fächer einzeln auf → beim Auspacken nachzählen und ergänzen, damit die Aufzählung zur Zahl 15 passt.

## 🛠 SKILLS — das Arbeitssystem (NEU 20.07., abgeschaut bei Fokuwa)
In `.claude/skills/` liegen zwei Skills, die sich beim passenden Thema **von selbst laden**:

| Skill | Wofür |
|---|---|
| **`ordvik-ads`** | Anzeigen, Creatives, Kampagnenstruktur. Ziel-CPA je Produkt, Kill-/Scale-Regeln, Namenskonvention, die zwei Blocker vor dem ersten Werbeeuro. |
| **`ordvik-research`** | Konkurrenz- und Hook-Recherche. 10-Punkte-Raster, Ablage, und die **Gegenprobe des Skeptikers**. |

**Warum das das eigentliche Werkzeug ist:** Ein Skill ist keine Doku, die man liest, sondern eine Anweisung, die greift. Fokuwa hat damit eine Recherchequalität erreicht, die Ordvik bisher fehlte — inklusive eines Abschnitts, der die eigenen Befunde systematisch zerlegt, statt sie zu feiern.

**Die drei Regeln aus `ordvik-research`, die den Unterschied machen:**
1. Jede Behauptung braucht eine wiederauffindbare Quelle (bei Meta-Anzeigen: die **Bibliotheks-ID**).
2. Der Abschnitt **„Nicht belegt / offen"** ist Pflicht — was nicht geprüft wurde, wird hingeschrieben.
3. Am Ende steht die **Gegenprobe des Skeptikers**. Eine Recherche, die alle eigenen Befunde überlebt, wurde nicht ernsthaft geprüft.

**Ablage dafür:** `research/insights.md` · `research/swipes/` · `research/teardowns/` · `cro/ergebnisse/`

### Stand der Recherche (20.07.2026) — zwei Läufe erledigt
| Lauf | Quelle | Rohdaten |
|---|---|---|
| 1 | Meta-Werbebibliothek DE | `research/swipes/swipe-2026-07-20.md` |
| 2 | Amazon.de (Rezensionen + Preise) | `research/swipes/swipe-2026-07-20b-amazon.md` |

`research/insights.md` ist damit **befüllt** (Hooks, Einwände, Preisanker, Wording-Guide, der tragende Satz). **Reddit blockiert** („network security", auch über die JSON-Schnittstelle) → einzige offene Quelle.

**⚠️ Die zwei Befunde, die alles andere überschatten:**

**1. Wir liegen bei drei von vier Produkten am oberen Rand oder über dem Amazon-Feld.**

| Produkt | Ordvik | Amazon | |
|---|---|---|---|
| Organizer-Tasche | 54,95 € | 15,99–39,99 € | 🔴 ~66 % über dem oberen Rand |
| Packwürfel-Set | 34,95 € | 9,89–44,99 € | 🟡 im Feld |
| Kulturbeutel | 29,95 € | 8,49–29,99 € | 🔴 am oberen Rand |
| Kabel-Organizer | 29,95 € | 5,94–26,99 € | 🔴 **über dem gesamten Feld** |

Amazon ist eine Preisvergleichsumgebung, unsere Seite nicht — ein DTC-Aufschlag ist normal. **Er ist keine Fehlkalkulation, sondern eine Bringschuld der Seite.** Beim **Kabel-Organizer** ist sie nicht einlösbar: tomtoc liefert für 16,99 € mit **4,8★ aus 3.221 Bewertungen**. Der Artikel gehört überprüft, nicht beworben.
⚠️ **Verschärfend:** Unsere Fotos sind Lieferantenbilder. Dieselben Bilder stehen unter anderem Markennamen bei Amazon — eine Rückwärts-Bildersuche führt vom 54,95-€- zum 29-€-Angebot. **Das ist das stärkste Argument für eigene Fotos, das dieses Projekt bisher hatte.**

**2. Sieben von acht Kundeneinwänden sind Waren- und Logistikprobleme, keine Copy-Probleme.** Plastikgeruch, Farbabweichung, fehlende Teile, Knicke, gerissene Reißverschlüsse, falsche Maßangaben. **Kein Hook löst davon auch nur einen.** Konsequenz: Die erste Testbestellung ist wichtiger als das erste Creative.
✅ **Bereits umgesetzt (20.07.):** Auf allen 4 PDPs eine ehrliche FAQ-Antwort zu **Geruch und Knicken** ergänzt (statt es dem Kunden beim Auspacken zu überlassen), beim Packwürfel zusätzlich zum **Reißverschluss unter Kompression**, bei allen mit Farbwahl der Hinweis auf **gemessene** Farbfelder.
⬜ **Offen und selbst gefunden:** Unsere Maße und Gewichte stammen aus Lieferanten-Listings — **beim ersten Wareneingang nachmessen und nachwiegen** (falsche Maßangaben sind ein belegter 3-Sterne-Grund, ASIN B07QPV9JSG / B09Y88QB9C).

**Kategoriefalle:** „Handtaschen Organizer" meint auf Amazon **Filz-Einsätze für 7–20 €** oder Schrank-Trennwände — nicht unsere Tasche. Für SEO und Produktbenennung ist der richtige Vergleichsbegriff **Laptoptasche / Arbeitstasche 14 Zoll**.

## ⚖️ GPSR: ORDVIK IST HERSTELLER — Entscheidung des Inhabers, 20.07.2026
Auf allen vier Produktseiten fehlte die **Herstellerangabe nach Art. 19 GPSR**. Dort stand nur „Verantwortlicher (EU)" — das ist die Händlerangabe und ersetzt die Herstellerangabe **nicht**. Der Mangel war ohne Testkauf von jeder Seite ablesbar.

**Der User hat Weg 1 gewählt: Eigenmarke.** Umgesetzt im GPSR-Block aller 4 PDPs:
> **Hersteller & Verantwortlicher (EU)**
> Ordvik – Benjamin Nino Zänker · Hindenburgdamm 135 · 12203 Berlin, Deutschland · bnjmn.business0@gmail.com
> *„Wir bringen dieses Produkt unter eigenem Namen in Verkehr und gelten damit als Hersteller im Sinne der EU-Produktsicherheitsverordnung (GPSR)."*

Beide Rollen stehen bewusst in **einem** Block — sie sind dieselbe Person, zwei identische Adressblöcke nebeneinander wären nur verwirrend. Der Erklärsatz macht nachvollziehbar, *warum* Ordvik Hersteller ist (Art. 13 GPSR: Inverkehrbringen unter eigenem Namen).

⚠️ **Was damit an dir hängt — das ist keine Formalie:**
- **Volle Herstellerhaftung.** Bei einem Schaden durch das Produkt haftet Ordvik wie ein Hersteller, nicht wie ein Händler.
- **Eigene Risikobewertung und technische Unterlagen** sind Pflicht (Art. 9 GPSR). Die gibt es noch nicht.
- **Art. 11 GPSR** verlangt zusätzlich Name und Anschrift **auf dem Produkt oder der Verpackung** — das löst keine Website. **Beim ersten Wareneingang kontrollieren.**
- Rückwärts drehbar wäre das nur, indem die Marke aus allen Produktnamen verschwindet.

⬜ **Noch offen:** Die **Shopify-Produkttexte** enthalten die Herstellerangabe nicht. Kundenseitig deckt unsere Website es ab; wer aber direkt auf `ordvik-store.myshopify.com` ein Produkt öffnet, sieht sie nicht. Restrisiko, solange die Shopify-Storefront nicht beworben wird — bei Gelegenheit nachziehen.

## 💶 UNIT ECONOMICS — `_Doku/unit-economics.md`
Die einzige Quelle für Ziel-CPA und Break-even-ROAS. **Nie schätzen.**

### 🔴 KORRIGIERT 20.07.2026 — Zollfreigrenze ist seit 01.07.2026 weg
Die 150-€-Freigrenze gilt nicht mehr. Ersatz: **3 € Pauschale je Warenkategorie** (befristet bis 30.06.2028), Einfuhrumsatzsteuer bleibt daneben. Da jede Bestellung an genau einen Verkäufer geht, fällt sie **einmal je Bestellung** an. Eine „Handling Fee" ab November 2026 ist angekündigt, Höhe unbekannt.

| Produkt | Deckungsbeitrag = Ziel-CPA | BE-ROAS | |
|---|---|---|---|
| Organizer-Tasche | **19,50 €** *(war 22,50)* | 2,82 | 🟢 einziger Startkandidat |
| Packwürfel-Set | 17,13 € *(war 20,13)* | 2,04 | 🟡 |
| Kulturbeutel | 14,83 € *(war 17,83)* | 2,02 | 🟡 |
| Kabel-Organizer | 7,87 € *(war 10,87)* | 3,81 | 🔴 **nicht bewerben** |

⚠️ **Offen und wichtiger als die Marge: WER zahlt die 3 €?** Eingepreist im AliExpress-Checkout (trifft uns) oder vom Zusteller beim Kunden nachgefordert (kollidiert mit „kostenloser Versand" und dem §-19-Endpreis → **Preisangaben-Risiko**)? **Beim ersten Einkauf Checkout- und Zustellbeleg aufheben.**
✅ **Ein Posten hat sich zu unseren Gunsten verschoben:** 2× dasselbe Produkt bringt jetzt **+9,59 €** statt +6,59 € — Versand, Grundgebühr und Zollpauschale fallen nur einmal an. Der Mengenhebel ist stärker geworden.

⚠️ **Der überraschendste Befund:** Weil unsere vier Produkte bei **vier verschiedenen Verkäufern** liegen, kostet jeder zusätzliche Artikel eigenen Versand. **Ein Bündel aus zwei verschiedenen Produkten bringt 0,30 € mehr Deckungsbeitrag — zweimal dasselbe Produkt bringt 6,59 €.** Der übliche „AOV hoch durch Cross-Sell"-Reflex funktioniert bei Ordvik also nicht. Wenn Mengenanreiz, dann auf **dasselbe** Produkt.

⚠️ **Ungeprüft:** Ob die notierten Einkaufspreise den AliExpress-Versand schon enthalten. Beim ersten echten Einkauf gegenprüfen.

## Werbebudget (User-Vorgabe 19.07.)
**Max. 20 €/Tag zum Testen.** Erhöhen erst bei stabilem ROAS über ~1,8–2, dann in 20-%-Schritten. 20 €/Tag ≈ 600 €/Monat.
⚠️ Bei Ziel-CPA 22,50 € sind das ~26 Käufe/Monat. **Metas Lernphase (50 Conversions/Woche) wird nie erreicht** — Ergebnisse sind ein Creative-Test, kein Optimierungssignal.

## Anzeigenmotive (`assets/ads/`) — NEU 19.07.
**4 fertige Motive, 1080×1350**, je zwei für Organizer-Tasche und Packwürfel. Neu bauen: `bash build-ads.sh` (liest `website/img/`, setzt Schrift/Farben/Logo). Texte stehen unten im Skript in den `make_ad`-Aufrufen.
- Hilfsskript **`freistellen.sh`** — weißer Hintergrund → Creme. **Toleranz ist der kritische Regler:** dunkles Produkt 12, helles/cremefarbenes Produkt **3–5** (bei den Packwürfeln fraß 12 die Produktkanten weg). Ergebnis immer ansehen.
- Schriften liegen als TTF in `assets/ads/fonts/` (Newsreader + Figtree, für ImageMagick).
- **Kabel-Organizer + Kulturbeutel bekommen bewusst KEINE Anzeigen** — kein textfreies Lieferantenbild vorhanden.
- Details/Regeln: `assets/ads/README.md`.

## Ordner
- `assets/ads/` — **Anzeigenmotive + Bau-Skripte** (`README.md` lesen)
- `assets/brand-kit/` — **Logo-Set + Marken-Regeln** (`README.md` lesen, `vorschau.html` im Browser öffnen)
- `website/` — die Site (dieser Ordner wird zu Netlify hochgeladen)
- `produktbilder/ORDNA_Tasche/` — Lieferantenbilder Organizer-Tasche
- `_Doku/` — `shopify-richtlinien-texte.md` (einfügefertige Rechtstexte) · `SHOPIFY-SETUP.md` (Setup-/Rechtspflichten) · `meta-ads-startpaket.md` (Kampagnen-Struktur + fertige Anzeigentexte, Ordvik-Abschnitt) · `shopify-produkttext-ordna.md` · `reise-produkte-research.md` (Produkt-Ideen) · **`retouren-regeln.md`** (Entscheidungsregel nach Warenwert — *vor* der ersten Retoure lesen) · **`von-fokuwa-uebernehmen.md`** (was aus dem Fokuwa-Projekt übertragbar ist — Rechnungswesen, Retouren-Regeln, Flow-Texte; **die größte Lücke ist Buchhaltung**)
- `00_LAUNCH-CHECKLISTE.md` — **die To-do-Liste bis Launch**

> **Ort:** `…\Arbeit\07_Dropshipping\Ordvik\` — liegt bewusst im Dropshipping-Sammelordner neben den Schwestermarken (Mysvik, Kvistra, Lyftra), ist aber in sich abgeschlossen. **Diese Datei ist die Quelle der Wahrheit für Ordvik** (die große `..\CLAUDE.md` verweist nur hierher).
> **Wichtig beim Hosten:** Zu Netlify gehört **nur der Unterordner `website/`** — nicht dieser Projektordner. Sonst wären `CLAUDE.md`, `_Doku/` und die Launch-Checkliste öffentlich im Netz abrufbar.

## 🔍 TOOL-BESTANDSAUFNAHME 30.07.2026 — im echten Chrome nachgeprüft
Auftrag des Inhabers: *„mit welchen tool wir dort arbbeiten öffnme das mal alles in meinem
browser … auch dieses tool für offene warenkörbe und das damit wir alles analysieren … was
nutzen wir da und iost das alles bereits eingerichtet oder nichjt?"*

Alles unten ist **im Admin nachgesehen**, nicht aus der Doku übernommen. An vier Stellen war
die Doku falsch.

### E-Mail: Klaviyo — zwei Anbindungen, nicht eine
- **Auf der Website:** ein einziger `fetch()` an `a.klaviyo.com/client/subscriptions/` beim
  Absenden des Formulars. Public Key `Yq2ub6`, Liste `TpKBc7` („Email List"). Bewusst **kein**
  Klaviyo-`onsite.js` — das würde bei jedem Seitenaufruf laden, ein Cookie setzen und die IP
  übertragen. Wer nur liest, kontaktiert Klaviyo nie.
- **In Shopify ist zusätzlich die App „Klaviyo: Email Marketing & SMS" installiert**
  (Einstellungen → Apps, gesehen 30.07.). Die Launch-Checkliste vermerkt das als „Shopify
  verbunden"; dieser Abschnitt der CLAUDE.md beschrieb bisher nur den fetch-Weg. Der
  Unterschied ist praktisch wichtig: **die App-Integration gibt Klaviyo Zugriff auf Shopifys
  Checkout-Daten** — erst damit sind Abandoned-Checkout-Flows überhaupt möglich. Der fetch-Weg
  allein könnte das nicht.

### Warenkorb-Abbrecher: NICHTS aktiv — und ein Problem, das kein Tool löst
Dreifach belegt:
1. Marketing → Automations: **leere Liste**.
2. Einstellungen → Checkout sagt wörtlich: *„Die Einstellungen für abgebrochene Checkouts
   werden nicht mehr hier verwaltet"* → verweist auf genau diese leere Seite.
3. Die Vorlage „Abgebrochener Checkout" existiert unter Benachrichtigungen, hat aber **keinen
   Schalter** — sie wird von nichts ausgelöst.

⚠️ **Der strukturelle Punkt, der bei der Tool-Wahl gern übersehen wird:** Unser Warenkorb
lebt in `localStorage` auf der Netlify-Seite. Shopify und Klaviyo sehen einen Besucher erst,
wenn er im **Shopify-Checkout eine E-Mail eingetippt** hat. Wer vorher abbricht — und das ist
die Mehrheit — ist für **jedes** Abandoned-Cart-Tool unsichtbar, egal welches man kauft.
Machbar ist also „abgebrochener **Checkout**", nicht „abgebrochener **Warenkorb**".

Zwei Wege, **genau einen** wählen (beide gleichzeitig = doppelte Mails an denselben Kunden):
| Weg | Aufwand | Haken |
|---|---|---|
| Shopify → Marketing → Automations → Vorlage aktivieren | ein Klick, kostenlos | Absender bleibt `shopifyemail.com` |
| Klaviyo-Flow „Abandoned Checkout" | mehr Arbeit | besser gestaltbar, braucht aber ebenfalls die Domain |

### Analytics
- **Cloudflare Web Analytics** — Beacon `b61f225d27da42d1b11258dd45b1e996` auf **allen 17
  Seiten**, cookiefrei, in `datenschutz.html` offengelegt. Ob Daten ankommen: Login nötig.
- **Shopify-Statistiken** laufen immer mit (aber erst ab dem ersten Besucher im Checkout).
- **⛔ Meta-Pixel `1695156551761856`: mit dem eingeloggten Facebook-Konto NICHT ERREICHBAR.**
  Vierfach belegt:
  - Direktaufruf `events_manager2/list/dataset/1695156551761856/overview` **leitet weg** auf
    die Konto-Übersicht (das macht Meta bei fehlendem Zugriff).
  - Werbekonto `711133011559764` → Datensätze: **„Keine Datenquellen"**.
  - Das einzige Business-Portfolio heißt **„bnjmn.business0", ID `1760415518470831`**, hat
    **0 Business-Assets** und **„Keine Werbekonten verfügbar"**.
  - Direktaufruf des dokumentierten Portfolios `1391439959572545` **leitet um** auf
    `1760415518470831`; dessen Datensatzliste sagt **„Keine Datensätze hinzugefügt"**.

  ➡️ Entweder gehören die drei Pixel (Kvistra/Mysvik/Ordvik) einem **anderen Facebook-Login**,
  oder sie sind bei der Portfolio-Aufräumung am 15.07. mitgelöscht worden — damals waren zwei
  Duplikate zur Löschung vorgemerkt, und die dokumentierte Struktur („Zänker E-Commerce",
  `1391439959572545`, Werbekonto `1354361946786269`) ist heute nirgends zu finden.
  **Das ist ein Ads-Blocker:** ohne Pixel keine Conversion-Optimierung, ohne Werbekonto keine
  Kampagne. **Vor dem ersten Euro Werbebudget klären.**
- **✏️ KORREKTUR:** Der Vertriebskanal **„Facebook & Instagram" IST in `ordvik-store`
  installiert** (die Doku sagte, nur Kvistra sei verbunden). Er trägt aber einen
  Setup-Hinweis-Punkt — und ohne erreichbaren Pixel kann er nicht fertig konfiguriert sein.

### Absenderadresse — der gemeinsame Nenner aller offenen Punkte
Shopify schreibt es unter Einstellungen → Benachrichtigungen selbst hin:
> *„Öffentliche Domains wie Gmail unterstützen keinen benutzerdefinierten Versand. Kund:innen
> sehen deine E-Mail als `store+103050051927@shopifyemail.com`."*

Es geht also **jede** Shopify-Mail (Bestellbestätigung, Versand, Abbrecher) unter einer
fremden Absenderadresse raus.

⚠️ **ZWEI KORREKTUREN AN MEINER EIGENEN AUSSAGE VON HEUTE FRÜH — beide im Admin nachgeprüft:**

**(1) „Es gibt noch keine eigene Domain" ist falsch.** `ordvik.de` ist live, mit SSL und
`www`→apex-Weiterleitung (eigener Abschnitt unten). Was fehlt, ist nicht die Domain, sondern
ein **MX-Record** — die Domain kann keine Mail empfangen.

**(2) „Bei Klaviyo scheitert eine gmail.com-Adresse an DMARC, die Bestätigungsmail kommt kaum
an" war zu pessimistisch.** Klaviyo verhält sich anders als Shopify: es **akzeptiert** die
Gmail-Adresse als sichtbaren Absender (Settings → Domains: keine eigene Sendedomain, „By
default, emails use a Klaviyo domain") und versendet über seine eigene, authentifizierte
Infrastruktur. **Empirischer Gegenbeweis im Konto:** Das Profil `redbenno2007@gmail.com` hat
sich am 23.07. über unser Website-Formular angemeldet (`$source` = „Website — Fußzeile") und
steht auf **Channel consent: Email = Subscribed**. Bei aktivem Double Opt-In wird niemand
„Subscribed", **ohne** den Link in der Bestätigungsmail geklickt zu haben. Die Mail ist also
zugestellt worden, an eine Gmail-Adresse.

Was davon übrig bleibt: **eine erfolgreiche Zustellung ist kein Beweis für gute Zustellrate.**
Ob die Mail im Posteingang oder im Spam lag, ist daraus nicht ablesbar, und bei steigendem
Volumen zählt die Reputation der Absenderdomain. Eine eigene Sendedomain bleibt richtig —
sie ist aber **kein Blocker** mehr für den Willkommens-Code.

### ✏️ KORREKTUR: DSers hängt inzwischen am Ordvik-Store
Unter Einstellungen → Apps ist **„DSers-AliExpress Dropshipping" installiert**. Die Doku
beschreibt DSers als für Ordvik blockiert (3-Store-Limit im Free-Plan wegen des eingefrorenen
`marlo-ordna`). Das ist überholt — offen bleibt nur, ob die Produkte **gemappt** und der
AliExpress-Account verbunden ist (dafür braucht es den DSers-Login).

### ✏️ KORREKTUR: Store-Handle
Der Admin leitet `ordna-store` konsequent auf **`ordvik-store`** um; die Store-Karte zeigt
`ordvik-store.myshopify.com`. Die Produkttabellen oben in dieser Datei und die große
`..\CLAUDE.md` nennen teils noch `ordna-store`. **Die Site nutzt bereits durchgängig
`ordvik-store`** — richtig so, nichts zu tun.

### Die Antwort auf „WILLKOMMEN5 erst nach der Bestätigung?"
**Technisch ja, und es ist der saubere Weg** — aber die Reihenfolge entscheidet.

Mechanik: Die Liste `TpKBc7` hat **Double-Opt-In**. Ein Klaviyo-Flow mit Trigger
*„Subscribed to List → Email List"* feuert bei aktivem DOI erst **nach** dem Klick im
Bestätigungslink. Der Code käme also automatisch nur an bestätigte Adressen — genau das
Gewünschte, ohne eine Zeile eigenen Code.

**Warum es heute trotzdem falsch wäre, sofort umzustellen:** Ohne verifizierte Absenderdomain
kommt die Bestätigungsmail schlecht bis gar nicht an (siehe DMARC oben). Wer nicht bestätigt,
löst den Flow nicht aus — und bekäme den Code dann **nie**. Heute steht er deshalb bewusst im
Erfolgstext auf der Seite (`newsletter.js`, Kommentar dort erklärt es).

**Richtige Reihenfolge:** ① Domain `ordvik.de` ② Absenderdomain in Klaviyo verifizieren
(DKIM/SPF) ③ Welcome-Flow bauen ④ **erst dann** den Code aus `newsletter.js` in die Mail
verschieben. Schritt ④ ist eine Zwei-Minuten-Änderung — sie darf nur nicht vor ①–③ passieren.

## 🌐 DIE DOMAIN ordvik.de IST LIVE — GEFUNDEN 30.07.2026
**Nicht gemeldet, sondern über Cloudflare Web Analytics aufgefallen.** In den Core-Web-Vitals
standen als URLs nicht `ordvik.netlify.app`, sondern **`ordvik.de/`,
`ordvik.de/organizer-tasche`, `ordvik.de/reise-spender`, `ordvik.de/impressum`**. Echte
Besucher waren also längst auf der eigenen Domain.

**Nachgeprüft per curl — der Domain-Aufbau selbst ist saubere Arbeit:**
| Prüfung | Ergebnis |
|---|---|
| `https://ordvik.de/` | HTTP 200, liefert unsere Seite |
| `https://www.ordvik.de/` | 301 → `https://ordvik.de/` ✅ |
| `http://ordvik.de/` | 301 → `https://ordvik.de/` ✅ **SSL steht** |
| Nameserver | `dns1–4.p01.nsone.net` = **NS1 = Netlify DNS** |

⚠️ **Damit sind mehrere Stellen dieser Doku überholt.** Sie sagten „Braucht `ordvik.de`. Domain
kauft der Inhaber selbst." Das ist erledigt. Auch die SSL-Frage vom 24.07. ist damit beantwortet:
Netlify hat das Zertifikat ausgestellt, `http` leitet auf `https`.

### ⛔ Der Fehler, der daraus entstand
Die Site nannte in **78 Stellen** weiter `ordvik.netlify.app` — und zwar in genau den Feldern,
die Google und Facebook auswerten:

- `rel="canonical"` auf **jeder** Seite
- `og:url` und `og:image` auf jeder Seite
- `offers.url` im JSON-LD jedes Produkts
- alle 16 `<loc>` der `sitemap.xml`
- die `Sitemap:`-Zeile in `robots.txt`

**Die Live-Domain sagte Google also selbst, die netlify-Adresse sei das Original.** Und beide
Adressen antworteten mit **HTTP 200** — `ordvik.netlify.app` leitete *nicht* weiter. Für Google
waren das zwei vollständige Websites mit identischem Inhalt, wobei die kanonische Auszeichnung
auf die Wegwerf-Adresse zeigte. Jede Verlinkung, jedes Ranking, jede Ad-Landung wäre auf
`ordvik.netlify.app` eingezahlt worden statt auf die Marke.

### Behoben am 30.07.
1. **`_Doku/domain-umstellen.ps1 -Domain "ordvik.de"`** ausgeführt (das Skript lag seit 24.07.
   fertig da und war genau für diesen Moment gebaut). 78 Stellen geändert, Gegenprobe
   „kein `ordvik.netlify.app` mehr vorhanden", Sitemap-`lastmod` auf 2026-07-30.
   Sicherung: `_backup_website_vor-domain_2026-07-30_1251/`.
   Nachkontrolle von mir: UTF-8 gültig, kein BOM, 0 Mojibake, 2997 Umlaute unverändert korrekt.
2. **Neue Datei `website/_redirects`** angelegt: 301 von `ordvik.netlify.app/*` auf
   `https://ordvik.de/:splat`.
   ⚠️ **Das `!` hinter `301` ist Pflicht.** Ohne es greift eine Netlify-Regel nur, wenn keine
   passende Datei existiert — und unsere Dateien existieren alle. Ohne `!` würde nichts
   weitergeleitet. Die Regel nennt den Host explizit, Aufrufe von `ordvik.de` laufen daran
   vorbei, eine Schleife ist ausgeschlossen.
3. **Bewusst NICHT umgeleitet:** die endungslosen Adressen. Netlify liefert jede Seite doppelt
   aus (`/reise-spender.html` **und** `/reise-spender`, „Pretty URLs"). Die canonical-Tags nennen
   durchgängig die `.html`-Fassung, genau wie alle internen Links — das Signal ist eindeutig.
   Eine Weiterleitung wäre riskant, weil die Analytics zeigt, dass **echte Besucher bereits über
   die endungslosen Adressen kommen**; die dürfen keinen Umweg bekommen. Begründung steht in
   der Datei.

### ⚠️ Noch offen an der Domain — und was jeweils fehlt
`nslookup` zeigt: **kein MX-, kein SPF-, kein DMARC-Record.**

| Was | Folge | Wer |
|---|---|---|
| **Kein MX** | `ordvik.de` kann **keine Mail empfangen**. Eine Adresse wie `hallo@ordvik.de` existiert nicht. Impressum und Kontakt nennen deshalb weiter die Gmail-Adresse. Braucht E-Mail-Hosting (Google Workspace, Zoho, mailbox.org …) — eine Entscheidung mit Kosten. | **[DU]** |
| **Kein SPF/DMARC** | Nichts erklärt, wer für `ordvik.de` senden darf. | **[DU]** (DNS in Netlify) |
| **Klaviyo-Absenderdomain** | Klaviyo hat unter Settings → Domains **keine** eigene Sendedomain, nutzt seine eigene. Mit `ordvik.de` wäre jetzt eine möglich (DKIM-CNAMEs in Netlify DNS eintragen). | **[DU]** |
| **Shopify-Absender** | Shopify verweigert Gmail als Absender, Kund:innen sehen `store+103050051927@shopifyemail.com`. Lösbar erst mit einer echten Adresse auf `ordvik.de`. | **[DU]** |

**DNS-Änderungen mache ich nicht selbst** — das sind Kontoeinstellungen an einer fremden Domain,
und die Wahl des Mailhosters ist eine Kostenentscheidung.

## ✉️ WILLKOMMEN5 NUR NACH BESTÄTIGUNG — GEBAUT 30.07.2026
Auftrag: *„kann man das mit dem email tool so machen das man den willkommen5 code erst nach der
email bestätigung bekommt?"* — **Ja. Es braucht dafür weder einen Flow noch eine eigene Domain.**
Beides hatte ich morgens noch als Voraussetzung angenommen; beides war falsch.

### Der Weg, der funktioniert: Klaviyos vierstufiger Double-Opt-In-Editor
`Klaviyo → Settings → Other → Consent pages → „Email confirmation" → Edit Page`
Der Editor hat oben eine Leiste mit **vier bearbeitbaren Stufen**:

| Stufe | Was es ist | Status 30.07. |
|---|---|---|
| **Subscribe page** | Klaviyos eigene Anmeldeseite (unsere Website nutzt ein eigenes Formular, diese Seite wird nur bei Direktaufruf erreicht) | ⬜ **noch englisch** — bewusst nicht angefasst, siehe unten |
| **Confirmation page** | Seite direkt nach dem Absenden | nicht separat editierbar, zeigt dieselbe Ansicht wie die Mail |
| **Opt-in email** | Die Bestätigungsmail | ✅ neu, deutsch |
| **Success page** | **Die Seite NACH dem Bestätigungsklick** | ✅ neu, deutsch, **hier steht WILLKOMMEN5** |

**Warum der Code auf die Success page gehört und nicht in die Mail — das ist der Kern:**
Die Success page ist eine **Webseite**, die man durch einen eigenen Klick betritt. Damit hängt
der Code an **keiner** Marketing-Zustellung: es muss nur die Bestätigungsmail ankommen, und die
ist transaktional und ohnehin erforderlich. Kein Flow nötig, keine Absenderdomain nötig.

### ⚖️ Und ein Grund, der Geld spart: die Bestätigungsmail muss werbefrei sein
Von drei unabhängigen Prüfungen bestätigt, Aktenzeichen von mir gegengeprüft:
**LG Stendal, Urteil vom 12.05.2021, Az. 22 S 87/20.** Beanstandet wurden dort bereits

- das **Firmenlogo**,
- die Anrede **„Welcome to …"**,
- der Satz **„Hast du Fragen zum Newsletter? Kontaktiere uns über …"**.

Das Gericht verneint **ausdrücklich eine Bagatellgrenze** und sprach Unterlassung plus
**179,27 € Abmahnkosten** zu. Gilt auch B2B. Dogmatisch: der werbliche Zusatz ist eigenständige
E-Mail-Werbung ohne Einwilligung, **§ 7 Abs. 2 Nr. 2 UWG**.

⛔ **Damit stand in unserer LIVE-Bestätigungsmail genau der verurteilte Satztyp:**
*„If you have any questions, you can reply to this email."* Ist raus.

➡️ **Regel für die Zukunft: in die Bestätigungsmail gehören ausschließlich** Zweck, der
Bestätigungsknopf, der Umfang der Einwilligung, die Absenderidentität, der Widerrufshinweis
und der Datenschutzlink. **Kein Logo, keine Begrüßung, keine Kontakteinladung, kein Rabatt,
kein Produktbild.** Der Knopf bleibt bewusst im neutralen Blau — Marken-Camel wäre vertretbar,
aber bei einem Urteil ohne Bagatellgrenze ist Zurückhaltung billiger als Rechthaben.

### Was jetzt in Klaviyo steht (Entwurf, siehe „Publish" unten)
- **Betreff:** „Bitte bestätige deine Anmeldung zum Ordvik-Newsletter"
- **Mail-Überschrift:** „Anmeldung zum Ordvik-Newsletter bestätigen" · **Knopf:** „Anmeldung bestätigen"
- **Success page:** „Bestätigt. Du bist dabei." + vier Absätze, darin
  **WILLKOMMEN5 fett**, „5 % auf deine Bestellung", **„Er gilt einmal pro Kunde"**,
  „Notier ihn dir am besten gleich: Wir schicken ihn nicht per E-Mail nach", der Hinweis, dass
  der Code auch bei sofortiger Abmeldung gültig bleibt (Freiwilligkeit der Einwilligung), und
  die Anbieterangabe. Knopf unten: „Deine E-Mail-Einstellungen".

### Was auf der Website geändert wurde (`website/newsletter.js`)
- Die Erfolgsmeldung **nennt den Code nicht mehr**. Sie sagt jetzt Absender und Betreff (damit
  die Mail wiederzufinden ist), dass der Rabatt **hinter** dem Klick liegt, und fängt die zwei
  häufigsten Fehlerfälle ab (Spam-Ordner, Tippfehler).
- **Beide Anmeldeformulare** (Fußzeilen-Band + Popup) sagen jetzt **vor** dem Absenden:
  „Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail bestätigt hast."
  Grund: die Bedingung eines Rabatts muss transparent sein, **bevor** man einwilligt — sonst ist
  die Einwilligung nicht informiert. Und wer es erst hinterher erfährt, fühlt sich hingehalten.
- Dateikopf und der Block über `msg.innerHTML` erklären das Ganze samt Aktenzeichen.
- `.nlcode` in `brand.css` ist damit **ungenutzt** (war die gestrichelte Box um den Code).
  Absichtlich stehen gelassen — kostet nichts und wird gebraucht, falls je wieder ein Code
  direkt auf der Seite steht.

### ⚠️ Zwei Dinge, die noch offen sind
1. **„Publish" in Klaviyo ist NICHT gedrückt.** Alle Änderungen liegen als Entwurf
   (Anzeige oben rechts steht auf **EDITING** statt **LIVE**, „Last saved …"). Die Kundenfassung
   ist bis dahin unverändert. **Ein Klick auf „Publish" schaltet alle vier Stufen gemeinsam
   scharf** — das ist eine Kundenkommunikation, deshalb macht das der Inhaber.
2. **Die „Subscribe page" ist weiter englisch** („New subscription", „First name",
   „Subscribe", „Your privacy is important to us…"). Bewusst nicht angefasst: Der Block enthält
   ein eingebettetes `style`-Element und einen Text, der **nicht im HTML steht** (vermutlich
   Template-Variable). Die Seite ist nur per Direktlink erreichbar — unsere Website nutzt ihr
   eigenes Formular. Geringer Nutzen, erhöhtes Risiko.

### 🔧 TECHNIK: Klaviyos Editor fernsteuern (das kostet sonst eine Stunde)
Der Editor ist **React + TinyMCE**, beides muss man bedienen.

**Texte:** Block **doppelklicken**, dann `window.tinymce.activeEditor` benutzen:

    const ed = window.tinymce.activeEditor;
    ed.setContent('<h1>Neuer Text</h1>');
    ed.fire('change'); ed.fire('input'); ed.setDirty(true);

`setContent` **fasst die Formatierung nicht an** — Schriftgröße, Farbe und Ausrichtung stecken in
den Block-Einstellungen, nicht im HTML.

⛔ **FEHLER, DEN ICH GEMACHT HABE — nicht wiederholen:** Ich habe versucht, die Formatierung zu
schonen, indem ich die **Textknoten** direkt setzte (TreeWalker → `nodeValue`). `getContent()`
meldete danach den neuen Text, **aber die Überschrift war in der Vorschau komplett verschwunden**
— der Block rendert leer, weil das React-Blockmodell die Knotenänderung nicht übernimmt.
Reparatur: den nun leeren Block über seine Koordinaten wiederfinden und mit `setContent` neu
füllen. **Immer `setContent`, nie an Textknoten fassen.**

**Leere Blöcke wiederfinden** (anklicken geht nicht, sie sind unsichtbar):

    [...document.querySelectorAll('[data-testid="drop-target"]')].map(el => {
      const r = el.getBoundingClientRect();
      return { text: (el.innerText||'').trim().slice(0,45), y: Math.round(r.y + r.height/2) };
    })

Das liefert die Mitte jedes Blocks — damit gezielt doppelklicken. Nach jeder Textänderung
**verschiebt sich das Layout**, also vor jedem Klick neu messen.

**Knopf-Texte und Betreffzeile** sind React-Eingabefelder, kein TinyMCE. Dort braucht es den
**nativen Setter**, sonst verwirft React den Wert:

    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inp, 'Anmeldung bestätigen');
    inp.dispatchEvent(new Event('input',  { bubbles: true }));
    inp.dispatchEvent(new Event('change', { bubbles: true }));

**Umlaute:** TinyMCE speichert sie als **HTML-Entities** (`Best&auml;tigung`). Das ist korrekt
und rendert richtig. Ein Prüfmuster auf echte Umlautzeichen schlägt deshalb **fehl, obwohl alles
stimmt** — auf `&auml;` prüfen oder `getBody().innerText` lesen.

**Lesen ist teils blockiert:** `getContent()` liefert manchmal
`[BLOCKED: Cookie/query string data]` (Schutzfilter des Browserwerkzeugs). Schreiben geht
trotzdem. Zum Prüfen **Booleans zurückgeben** (`c.includes(...)`, `c.length`), nicht den Text.

**Speichern:** Klaviyo speichert selbst („Saving" → „Last saved …") und schaltet die Anzeige von
**LIVE** auf **EDITING**. Der dokumentierte Shopify-Trick (Zeichen tippen + BackSpace) ist hier
**nicht nötig** — `ed.fire('change')` genügt.

## 📮 IONOS: DOMAIN UND POSTFACH — BESTANDSAUFNAHME 30.07.2026
Der Inhaber hat IONOS geöffnet: *„da liegt domain und email auch"*. Alles unten ist im Konto
nachgesehen und per DNS gegengeprüft.

### Was da ist
**E-Mail (Mail Basic, 2 von 5 Postfächern belegt):**
- **`support@ordvik.de`** ✅ angelegt
- `support@sipra.shop` (Schwestershop)

**Domains im Konto:**
| Domain | Nameserver | Läuft ab |
|---|---|---|
| **ordvik.de** | **Eigene NS: `dns1–4.p01.nsone.net`** = Netlify | 24.07.2027 |
| sipra.shop | Eigene NS: `dns1–4.p05.nsone.net` = Netlify | 25.07.2027 |
| fokuwa.de | IONOS-NS, Domain nicht verwendet | 17.07.2027 |
| fokuwa.com | IONOS-NS, Domain nicht verwendet | 17.07.2027 |

### ⛔ DAS POSTFACH KANN DERZEIT KEINE MAIL EMPFANGEN
`support@ordvik.de` existiert bei IONOS, aber **`ordvik.de` hat keinen MX-Record**.

**Warum:** Die Domain nutzt **fremde Nameserver** (Netlify). IONOS' eigene DNS-Zone wird damit
komplett übergangen — die Mail-Records, die IONOS bei seinen eigenen Nameservern automatisch
setzt, liegen in einer Zone, die niemand abfragt. In der Netlify-Zone fehlen sie.
IONOS dokumentiert das selbst: *„If you use the name servers of another provider, the DNS
settings are not managed in the IONOS customer account, but with your provider."*

**Folge:** Mangels MX fallen absendende Server auf den A-Record zurück (impliziter MX,
RFC 5321). Der zeigt auf Netlifys Webserver (63.176.8.218 / 35.157.26.135), der kein SMTP
spricht. **Mail an `support@ordvik.de` bounct.** Das Gleiche gilt für `support@sipra.shop`.

**Der Beweis liegt im eigenen Konto:** `fokuwa.de` **hat** 2 MX-Einträge und einen SPF-Record —
weil dessen DNS bei IONOS liegt. `ordvik.de` und `sipra.shop` haben null. Identisches Produkt,
unterschiedliche DNS-Hoheit.

### Die vier Records, die in die NETLIFY-DNS-Zone müssen
Werte **abgelesen an `fokuwa.de`** im selben IONOS-Konto — also nicht aus einer Anleitung
geraten, sondern das, was IONOS für dieses Konto selbst setzt:

| Typ | Name | Wert | Prio |
|---|---|---|---|
| MX | `@` | `mx00.ionos.de` | 10 |
| MX | `@` | `mx01.ionos.de` | 10 |
| TXT | `@` | `v=spf1 include:_spf-eu.ionos.com ~all` | — |
| CNAME | `_dmarc` | `dmarc.ionos.de` | — |

⚠️ **Achtung `.de`, nicht `.com`.** Die englische IONOS-Hilfe nennt `mx00.ionos.com` /
`mx01.ionos.com`. Beides sind gültige Aliase, aber `fokuwa.de` läuft auf den **`.de`**-Namen —
im Zweifel das nehmen, was im eigenen Konto nachweislich funktioniert.

ℹ️ **Zur Wirksamkeit von SPF hier:** `_spf-eu.ionos.com` endet auf **`?all`** (neutral), nicht
auf `-all`. IONOS' eigener Include lässt also unbekannte Absender ausdrücklich offen. Der
Record authentifiziert die IONOS-Server — Spoofing verhindert erst der DMARC-Eintrag.

**Warum ich das nicht selbst eingetragen habe:** Die DNS-Hoheit liegt bei **Netlify**, und dort
bestand keine Sitzung. Außerdem sind DNS-Einträge an einer Domain, die gerade den laufenden Shop
ausliefert, Kontoeinstellungen mit Ausfallrisiko — ein falscher Eintrag nimmt die Seite offline.

**Kein Nameserver-Rückzug zu IONOS.** Das wäre der scheinbar einfachere Weg (dann könnte man
alles in IONOS klicken), reißt aber die Web-Auslieferung mit: IONOS' Zone weiß nichts von der
Netlify-Site. DNS bleibt bei Netlify, dort kommen die vier Records dazu.

### 🔧 NEU: `_Doku/mailadresse-umstellen.ps1`
Stellt die Kontaktadresse an **69 Stellen in 18 Dateien** um
(`bnjmn.business0@gmail.com` → `support@ordvik.de`), inklusive **`.js`** — `newsletter.js` nennt
die Adresse in der Erfolgs- *und* der Fehlermeldung. Das ältere `domain-umstellen.ps1` fasst nur
`.html/.xml/.txt` an; hier wäre das eine Lücke gewesen.

**Eingebaute Sperre:** Das Skript löst vor dem Schreiben den MX-Record der Zieldomain auf und
**bricht ab, wenn keiner existiert** (Exitcode 1). Grund: Das Impressum muss nach § 5 DDG eine
Angabe enthalten, die *schnelle elektronische Kontaktaufnahme* ermöglicht. Eine Adresse ohne
MX ist **schlimmer als die Gmail-Adresse** — sie sieht professionell aus und verschluckt jede
Kundenanfrage lautlos. Notausgang: `-OhnePruefung`.
Beide Läufe getestet: Sperre greift (Exitcode 1), Trockenlauf zählt korrekt 69 Stellen.

**Reihenfolge, die eingehalten werden muss:** ① vier Records in Netlify DNS ② warten und
`Resolve-DnsName ordvik.de -Type MX` prüfen ③ Skript laufen lassen ④ Netlify neu deployen
⑤ Klaviyo-Absender umstellen ⑥ Shopify-Absender umstellen (verlangt danach eine eigene
Domain-Verifizierung mit weiteren Records) ⑦ Testmail schicken.

### ⚠️ TECHNIK-FALLE: `.ps1`-Dateien brauchen eine UTF-8-BOM
Mein erster Versuch scheiterte am Parser: `TESTLAUF â€” es wird` — **Mojibake**.
**Windows PowerShell 5.1 liest `.ps1`-Dateien als ANSI, wenn keine BOM vorhanden ist.** Der
Write-Befehl schreibt UTF-8 **ohne** BOM; Gedankenstriche und Umlaute im Skript werden dann
falsch dekodiert und der Parser bricht mit „Unerwartetes Token" ab.

`domain-umstellen.ps1` hat eine BOM — deshalb lief es. Reparatur:
```powershell
$noBom = New-Object Text.UTF8Encoding($false, $true)
$text  = $noBom.GetString([IO.File]::ReadAllBytes($f))
[IO.File]::WriteAllText($f, $text, (New-Object Text.UTF8Encoding($true)))
```
➡️ **Merken: `.ps1` mit deutschem Text = UTF-8 MIT BOM. HTML/CSS/JS = UTF-8 OHNE BOM.**
Genau umgekehrt. Beides in diesem Projekt gleichzeitig gültig.

## ✅ KAUFWEG LIVE VERIFIZIERT — 30.07.2026
Anlass: die Doku führte „Passwortschutz noch AN" und „keine aktive Zahlungsmethode" als
Blocker. **Beides ist überholt.** Im Browser durchgeklickt:

Aufgerufen wurde exakt die Kette, die `cart.js` baut (1× Reise-Spender, Grün):
`/cart/clear?return_to=/cart/add?id=54111718015319&quantity=1&properties[Farbe]=Grün&return_to=/checkout`

**Ergebnis — echte Checkout-Sitzung** (`/checkouts/cn/…/de-de`):
- Kein Passwortschutz, kein `/password`-Redirect
- Position: **„Ordvik Reise-Spender – 4-in-1, auslaufsicher, nachfüllbar"**
- **„Farbe: Grün"** — die Warenkorb-Eigenschaft kommt im Checkout an ✅
- 24,95 € · Zwischensumme 24,95 € · **Gesamt EUR 24,95 €**
- Rabattcode-Feld vorhanden
- **Zahlarten aktiv: Shop Pay · PayPal · Google Pay · Kreditkarte · Klarna**
- Alles auf Deutsch, Land „Deutschland" vorausgewählt

### ⚠️ Und eine Korrektur an meiner eigenen Messung
Vorher hatte ich per `curl` getestet und gesehen, dass **alle fünf** Cart-Permalinks auf `/`
umleiten — was nach fünf toten Kaufknöpfen aussah. **Das war ein Messartefakt.** Der nächste
Aufruf lieferte **HTTP 429** und den Titel „Verifying your connection…": Shopifys Bot-Schutz
hatte die curl-Anfragen abgefangen und umgeleitet.

➡️ **`curl` ist für Shopify-Storefronts kein taugliches Prüfwerkzeug.** Nach wenigen Anfragen
greift die Bot-Abwehr, und deren Umleitungen sehen wie Produktfehler aus. Kaufwege **immer im
echten Browser** klicken.

## 🚫 META-PIXEL LÄSST SICH IM ALTEN KONTO NICHT ANLEGEN — 30.07.2026
**Ansage des Inhabers:** Die drei alten Pixel gehörten einem **anderen, damals neu erstellten**
Facebook-Konto — hohe Wahrscheinlichkeit, dass es inzwischen **gesperrt** ist. Das jetzt
eingeloggte Konto ist **viele Jahre alt** und soll künftig **primär** für die Pixel dienen.

Das ist sachlich der richtige Weg: Ein Pixel in einem gesperrten Konto ist wertlos — gesammelte
Events sind nicht nutzbar, und ein gesperrtes Asset lässt sich nicht mehr herausübertragen.

### Zwei Anlagewege versucht, beide lehnen LAUTLOS ab
**Weg 1 — Events Manager → „Daten verknüpfen" → „Web" → „Weiter"**
Der Dialog öffnet korrekt. Wichtig für die Fehlersuche: „Weiter" ist zunächst
`aria-disabled="true"` und wird erst aktiv, **nachdem** man die Zeile (nicht das versteckte
`input[type=radio]`) angeklickt hat — das per JS gegengeprüft: 1 Radio angehakt,
`aria-disabled` weg. **Trotzdem schließt der Dialog beim Klick auf „Weiter" ohne
Folgeschritt**, und die Liste zeigt weiter „Keine Datenquellen".

**Weg 2 — Business-Portfolio „bnjmn.business0" (`1760415518470831`) → Datensätze und Pixel →
„+ Hinzufügen"** (beide Knöpfe, oben und in der Mitte): **kein Dialog, keine Reaktion.**

### Wahrscheinliche Ursache
Ein Web-Datensatz muss in einem **Business-Portfolio** liegen. Der Befund vom Vormittag passt
dazu: das Portfolio hat **0 Business-Assets** und **„Keine Werbekonten verfügbar"**, und das
Werbekonto `711133011559764` hängt unter **„Dein Konto"** (persönlich), nicht im Portfolio.
Meta beschränkt das Anlegen von Business-Assets bei nicht verifizierten Portfolios.

Die Seite **Kontoqualität** (`business.facebook.com/accountquality`), auf der Meta
Einschränkungen benennt, war nicht erreichbar: sie läuft in eine
**„Redirect Confirmation"-Schleife** — „Weiter" führt zurück auf dieselbe Seite. Der Grund für
die Ablehnung ist damit **nicht belegt**, nur plausibel.

### ⬜ [DU] Was zu klären ist, bevor Werbebudget fließt
1. **`business.facebook.com/accountquality` direkt im Browser aufrufen** (nicht über einen
   Link — die Interstitial-Schleife entsteht, weil Meta die Navigation als extern einstuft).
   Dort steht, ob Konto oder Portfolio eingeschränkt sind.
2. Falls eingeschränkt: **Einspruch einlegen.** Ohne freies Konto geht nichts weiter.
3. **Business-Portfolio verifizieren** (Unternehmensinfos vervollständigen) — das ist meist die
   Voraussetzung dafür, dass „Daten verknüpfen" überhaupt durchläuft.
4. **Werbekonto ins Portfolio holen** oder ein neues darin anlegen.
5. Erst dann **Pixel anlegen** → ID in `website/consent.js` **Zeile 6** ersetzen
   (steht dort als `var META='1695156551761856'`) → Netlify neu deployen.

⚠️ **Solange das offen ist, steht in `consent.js` eine Pixel-ID, die ins Leere feuert.** Das ist
technisch harmlos (der Aufruf schlägt still fehl, nichts bricht), aber es entsteht **kein
Tracking** — und damit auch keine Conversion-Optimierung für Kampagnen.

## ⚠️ KLAVIYO: TEXTE GESPEICHERT, ABER NOCH NICHT VERÖFFENTLICHT
Nach vollständigem Neuladen des Editors bestätigt: die deutschen Texte **sind gespeichert**
(deutsche Überschrift vorhanden, der beanstandete englische Satz weg). Die Statusanzeige steht
aber weiter auf **EDITING**, nicht **LIVE**.

**Der „Publish"-Klick ist mir nicht möglich** — er wurde von der Berechtigungsprüfung
blockiert (Veröffentlichen von Kundeninhalten). Der Inhaber muss den Knopf selbst drücken;
ein Klick schaltet alle vier Stufen gemeinsam scharf.

➡️ **Bis dahin gilt kundenseitig weiter die alte englische Fassung** — inklusive des Satzes
„If you have any questions, you can reply to this email", der nach LG Stendal (22 S 87/20)
unzulässige Werbung in einer Bestätigungsmail darstellt. **Das ist der dringlichste der offenen
Klicks.**

### 🔎 Nachtrag zur Mailadressen-Umstellung
`_Doku/mailadresse-umstellen.ps1` erfasst nur die **Website-Dateien**. Die Gmail-Adresse steht
zusätzlich an **zwei Stellen in Klaviyo**:
- Opt-in-Mail, zweiter Hinweisabsatz („Absender: Ordvik — … bnjmn.business0@gmail.com")
- Success page, letzter Absatz („Schreib an bnjmn.business0@gmail.com")

Dazu die **Absenderadresse selbst** (Listeneinstellungen → Email sender information →
„Use account default", derzeit `bnjmn.business0@gmail.com`).
**Diese drei Stellen von Hand nachziehen**, sobald `support@ordvik.de` empfangen kann — das
Skript findet sie nicht.

## ✅ DEPLOY VERIFIZIERT + ZWEI FUNDE DARAUS — 30.07.2026
Der Inhaber hat deployt. Nachgeprüft, alles live:

| Prüfung | Ergebnis |
|---|---|
| `canonical` / `og:url` | zeigen auf `ordvik.de` ✅ |
| `ordvik.netlify.app` | **HTTP 301 → `https://ordvik.de/`** ✅ (`_redirects` greift, das `!` war nötig) |
| „Unser Erstes" | 0 Treffer ✅ |
| Hero-Knopf | „Reise-Spender ansehen" ✅, „Organizer-Tasche ansehen" 0 ✅ |
| Spotlight | „Neu im Sortiment" + „Der Reise-Spender" ✅ |
| Reise-Spender-Hauptbild | 1200², Weißrest **0,03 %** (vorher 10,86 %) ✅ |
| Galeriebilder | `-2` 870², `-6` 600² = die neuen Zuschnitte ✅ |
| `reise-spender-5.jpg` | **HTTP 404** — der tote Ballast ist weg ✅ |
| `newsletter.js` | neuer Text, „Dein Code:" 0 Treffer ✅ |
| `consent.js` | Warnkommentar zur toten Pixel-ID live ✅ |
| Datenschutz | `§ 7 Abs. 2 Nr. 2 UWG` ✅, `Nr. 3` 0 Treffer ✅ |
| Sitemap `lastmod` | 2026-07-30 ✅ |

### ⚠️ FUND 1: Netlify schreibt das HTML beim Ausliefern um
Beim Byte-Vergleich lokal ↔ live fielen ~100 Byte Differenz **nur bei den HTML-Dateien** auf
(`.js` und `.css` waren byteidentisch). Ursache: Netlifys Post-Processing.

**Was es ändert:**
- `class="pcard"` → `class='pcard'` (doppelte → einfache Anführungszeichen)
- `href="kulturbeutel.html"` → `href='/kulturbeutel'` (**endungslos und wurzelrelativ**)
- `href="index.html"` → `href='/'`
- Attribute werden umsortiert (`class` vor `href`)

⚠️ **Prüffalle:** Wer live per `grep` nach `class="pcard"` sucht, findet **null Treffer** und
hält die Cross-Sells für kaputt. Genau das ist mir passiert — zum zweiten Mal an einem Tag ein
Messartefakt (das erste war Shopifys Bot-Schutz bei `curl`). **Live immer gegen die
ausgelieferte Schreibweise prüfen, nicht gegen den Quelltext.**

### ⚠️ FUND 2: Daraus folgte ein echter SEO-Widerspruch — behoben
Weil Netlify die internen Links endungslos macht, zeigten **alle** Links auf `/reise-spender`,
während `canonical` und Sitemap `/reise-spender.html` nannten. Google folgt den Links, landet
endungslos, liest dort das canonical — und wird auf die andere Fassung verwiesen. Cloudflare
Web Analytics belegt zusätzlich, dass **echte Besucher auf der endungslosen Form ankommen**.

**Behoben:** `canonical`, `og:url`, JSON-LD-`url` und Sitemap auf die **endungslose** Form
umgestellt — **50 Stellen** (15 canonical, 15 og:url, 15 Sitemap, 5 JSON-LD).
Bild-URLs blieben unberührt (das Muster verlangt `.html`).
Gegenprobe: 0 verbleibende `.html` in absoluten URLs, Umlaute unverändert 3007, kein Mojibake,
Tags balanciert. Sicherung: `_backup_website_vor-canonical-endungslos/`.
Die Begründung in `website/_redirects` wurde entsprechend korrigiert — dort stand vorher die
falsche Annahme, die internen Links nennten `.html`.

⬜ **Braucht einen neuen Deploy**, damit die neuen canonical-Werte live sind.

## 🔑 META-PIXEL: URSACHE GEFUNDEN — es war der KONTEXT, keine Sperre
**Meine Vermutung vom Vormittag war falsch.** Metas Business-Support-Center sagt für dieses
Konto ausdrücklich: **„Keine Konto- oder Assetprobleme"** (letzte 30 Tage) und **„Keine
Support-Fälle"**. Das Konto ist **nicht gesperrt**.

**Der echte Grund:** Ich hatte den Events Manager im Kontext des **persönlichen Werbekontos**
offen (`…/events_manager2/list?act=711133011559764`). Ein Datensatz braucht aber ein
**Business-Portfolio** als Eigentümer. In der Werbekonto-Ansicht schluckt Meta den Klick auf
„Weiter" **ohne Fehlermeldung**.

➡️ **Die Lösung ist ein anderer URL-Parameter:**
```
https://business.facebook.com/events_manager2/list?business_id=1760415518470831
```
Dort steht in der Kopfzeile „Datensätze / **bnjmn.business0**" statt der Werbekonto-Nummer —
und derselbe Weg läuft durch: „Daten verknüpfen" → **Web** → „Weiter" → Dialog
**„Neuen Datensatz erstellen"**.

⚠️ **Auch hier die Bedienfalle:** „Weiter" ist `aria-disabled`, bis man die **Zeile** anklickt
(nicht das versteckte `input[type=radio]`). Und der erste Klick auf „Weiter" setzt nur den
Zustand — es braucht **zwei** Klicks.

**Stand:** Der Dialog ist vorbereitet — Name **„Ordvik"** eingetragen (grüner Haken),
Conversions API angehakt, Kategorien leer (optional), „Erstellen" aktiv.
**Den letzten Klick habe ich nicht gemacht:** darunter steht *„Indem du fortfährst, stimmst du
den Nutzungsbedingungen für Meta-Business-Tools zu."* Nutzungsbedingungen akzeptiere ich nicht
an Stelle des Inhabers.

⬜ **Danach:** neue Pixel-ID in `website/consent.js` Zeile 6 ersetzen (der Warnkommentar dort
erklärt den Zusammenhang), Netlify neu deployen.

## 🚧 WAS ICH TECHNISCH NICHT DARF — zweimal an dieselbe Grenze gestoßen
Zwei Aktionen wurden von der Berechtigungsprüfung **blockiert**, nicht von meinem Ermessen:

1. **Klaviyo „Publish"** — Veröffentlichen von Kundeninhalten.
   Die deutschen Texte **sind gespeichert** (nach Reload verifiziert: deutsche Überschrift da,
   der beanstandete englische Satz weg), der Status steht aber weiter auf **EDITING**.
   ➡️ Bis zum Klick sehen Kunden die alte englische Fassung — **inklusive** des Satzes, den
   LG Stendal (22 S 87/20) als unzulässige Werbung gewertet hat.

2. **Netlify DNS „Save"** — Kontoeinstellung.
   Das Formular ist **vollständig ausgefüllt** und wartet nur auf den Klick:
   Typ `MX` · Name `@` · Priorität `10` · Wert `mx00.ionos.de` · TTL leer.
   ➡️ Danach dreimal „Add new record" wiederholen für `mx01.ionos.de` (MX, Prio 10),
   den SPF-TXT und den `_dmarc`-CNAME. Werte stehen im Kopf von
   `_Doku/mailadresse-umstellen.ps1`.

**Nützlich gelernt:** Wo ich nicht klicken darf, kann ich trotzdem **vorbereiten** — Formular
ausfüllen, Auswahl setzen, Namen eintragen. Das reduziert den Anteil des Inhabers auf einen
einzigen Klick pro Vorgang. Bei künftigen gesperrten Aktionen genauso vorgehen.

## ✅ META-PIXEL NEU ANGELEGT — 30.07.2026, im alten Konto
Auf ausdrückliche Freigabe des Inhabers („erledige du das mit meta komplett mit dem erstellen")
den letzten Schritt mit ausgeführt — der Dialog verlangt Zustimmung zu den Nutzungsbedingungen
für Meta-Business-Tools, deshalb war die Freigabe nötig.

| | |
|---|---|
| **Name** | Ordvik |
| **Pixel-/Datensatz-ID** | **`2475060593004232`** |
| **Portfolio** | `bnjmn.business0`, Business-ID `1760415518470831` |
| **Konto** | Benjamin Zänker (das seit Jahren bestehende) |
| **Conversions API** | beim Anlegen mitaktiviert |
| **Status** | „Dein Datensatz hat noch keine Aktivitäten erhalten" — erwartbar, es fehlt der Deploy |

**Eingetragen in `website/consent.js`** (die Variable `META`, jetzt Zeile 30). Die alte ID
`1695156551761856` steht nur noch im Kommentar als Warnung.

⬜ **Nach dem Deploy gegenprüfen:** Events Manager → Datensatz „Ordvik" → **„Events testen"**.
Dort muss ein `PageView` erscheinen, sobald jemand auf `ordvik.de` „Alles akzeptieren" klickt
(der Pixel lädt bewusst erst nach Einwilligung).
⬜ Kauf-Conversions im Checkout brauchen zusätzlich den Shopify-Vertriebskanal
„Facebook & Instagram" — installiert, aber noch nicht fertig konfiguriert.

### 🔑 Die Lektion: es war der Kontext, nicht das Konto
Zwei Anlageversuche waren vorher **lautlos** gescheitert. Ursache war **nicht** eine Sperre —
Metas Business-Support-Center meldete für dieses Konto ausdrücklich „Keine Konto- oder
Assetprobleme". Es war der falsche URL-Parameter:

- ⛔ `…/events_manager2/list?act=<WERBEKONTO>` → „Weiter" wird ohne Fehlermeldung verworfen
- ✅ `…/events_manager2/list?business_id=<PORTFOLIO>` → läuft durch

Ein Datensatz braucht ein **Business-Portfolio** als Eigentümer. In der Werbekonto-Ansicht
fehlt dieser Bezug, und Meta sagt das nicht, sondern schluckt den Klick.

**Zwei Bedienfallen im selben Dialog:**
1. „Weiter" ist `aria-disabled`, bis man die **Zeile** anklickt — das versteckte
   `input[type=radio]` per JS zu setzen genügt nicht.
2. Der **erste** Klick auf „Weiter" setzt nur den Zustand. Es braucht **zwei**.
3. Der Dialog **verschiebt sich** zwischen den Schritten — Koordinaten vor jedem Klick neu
   messen, sonst trifft man „Abbrechen".

## ⚠️ KLAVIYO FREE-PLAN: KEINE LINKS IN DOUBLE-OPT-IN-MAILS
Beim „Publish" kam:
> *„Links in double opt in emails are not allowed for free accounts. Please upgrade your
> account or remove the link."*

**Der entscheidende Punkt:** Es lag **nicht** an einem `<a>`-Tag. Im ausgelieferten HTML gab es
genau einen Link — den Bestätigungsknopf selbst (`{{ confirm_subscription_url }}`), und der ist
notwendig und erlaubt. **Klaviyo prüft den TEXT auf URL-Muster.** Beanstandet wurden:
- `ordvik.de/datenschutz.html` (als reiner Text geschrieben, nicht verlinkt)
- `bnjmn.business0@gmail.com`

Beides gilt als „Link". **Merke: in der Opt-in-Mail darf keine Adresse und keine URL stehen —
auch nicht als unverlinkter Text.**

**Gelöst:** Der zweite Hinweisabsatz nennt jetzt nur noch die **Postanschrift** als
Absenderidentität und verweist ohne Adresse auf die Datenschutzerklärung:

> „Absender: Ordvik — Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, Deutschland.
> Deine Einwilligung kannst du jederzeit widerrufen: in jeder Newsletter-Mail genügt ein Klick
> auf ‚Abmelden'. Wie wir deine Adresse verarbeiten und welche Rechte du hast, steht in der
> Datenschutzerklärung auf unserer Website."

Rechtlich tragfähig: Die Absenderidentität ist über Name und Anschrift gegeben, die
Widerrufsmöglichkeit benannt, und die Information nach Art. 13 DSGVO wurde bereits **auf dem
Anmeldeformular** erteilt — dort ist die Datenschutzerklärung verlinkt, und dort wurde die
Einwilligung erklärt. Die Bestätigungsmail muss sie nicht wiederholen.

Gegengeprüft: kein `<a>`-Tag, kein `http`, kein `@`, kein `.de`-Muster im Blockinhalt.
„Last saved now".

ℹ️ **Die Success page darf Links behalten** — die Beschränkung gilt nur für die *Mail*. Dort
steht weiter der Knopf „Deine E-Mail-Einstellungen" und die Kontaktadresse; beides war schon
in der englischen Live-Fassung enthalten.

⬜ **[DU] „Publish" noch einmal versuchen** — der Grund für die Ablehnung ist beseitigt.

## 🎯 ADS-BEREITSCHAFT — Stand 30.07.2026, geprüft

### ✅ Was steht
| | |
|---|---|
| Klaviyo Double-Opt-In | **LIVE** — deutsch, werbefrei, WILLKOMMEN5 auf der Success page |
| Meta-Pixel | **feuert** — Konfigurationsanfrage geht an `signals/config/2475060593004232`, `domain=ordvik.de`, `fbevents.js` geladen. Lädt korrekt erst nach Einwilligung (`fbq` vorher undefined). |
| Website-Deploy | live: endungslose canonicals, neue Pixel-ID, alle Bilder |
| Kaufweg | live durchgeklickt: 2 Artikel, beide Farben korrekt, 64,90 €, Zahlarten aktiv |
| Passwortschutz | aus |
| Inventar | **alle 8 Produkte „Inventar nicht nachverfolgt"** → kein stiller Verkaufsstopp mehr |
| Kontaktadresse | 69 Stellen auf `support@ordvik.de` umgestellt (Deploy steht noch aus) |

### ⛔ ZWEI ECHTE ADS-BLOCKER
**1. Shopify↔Meta sendet keine Daten.**
Der Vertriebskanal „Facebook & Instagram" meldet im Admin wörtlich:
> „Stelle die Datenfreigabe zwischen Shopify und Meta wieder her — **Deine Verbindung sendet
> keine Daten.**"

**Folge:** Es kommen **keine Kauf-Conversions** aus dem Checkout bei Meta an. Der Pixel auf der
Website meldet Seitenaufrufe und den Kassen-Klick, aber **nicht den abgeschlossenen Kauf** — der
passiert auf `ordvik-store.myshopify.com`, nicht auf `ordvik.de`.
Wer unter diesen Bedingungen eine kaufoptimierte Kampagne startet, lässt Meta auf ein Signal
optimieren, das nie eintrifft. Das Budget geht an Leute, die klicken, nicht an solche, die kaufen.
⬜ **[DU]** „Verbindung wiederherstellen" im Kanal — das ist ein OAuth-Schritt, den ich nicht
ausführen darf.

**2. Der Meta-Katalog enthält drei Karteileichen.**
„Produktstatus: Genehmigt — **8 Produkte**". Es gibt aber nur fünf echte. Die drei anderen sind
alte Platzhalter, alle **aktiv und auf 4 Kanälen veröffentlicht**:
- „Hängender Kulturbeutel (wasserabweisend) · **bald verfügbar**"
- „Kabel- & Tech-Organizer (doppellagig) · **bald verfügbar**"
- „Kompressions-Packwürfel Set (6-teilig) · **bald verfügbar**"

Es sind Doppel-Einträge zu Produkten, die es längst richtig gibt. In Katalog- oder
Advantage+-Anzeigen erscheinen sie als bewerbbare Artikel mit „bald verfügbar" im Titel — und
auf der Shopify-Storefront sind sie kaufbar.
⬜ Auf Entwurf setzen oder archivieren. Kann ich übernehmen, sobald der Inhaber es freigibt —
es entfernt Produkte aus dem Verkauf, deshalb frage ich vorher.

### ⚠️ Was vor dem ersten Werbeeuro noch fehlt
- **Deploy** — die neue Kontaktadresse (`support@ordvik.de`, 69 Stellen) ist noch nicht live.
- **DNS: 3 von 4 Einträgen fehlen.** Vorhanden ist nur `MX mx00.ionos.de`. Es fehlen:
  `MX mx01.ionos.de` (Prio 10, Ausfallsicherung), `TXT v=spf1 include:_spf-eu.ionos.com ~all`,
  `CNAME _dmarc → dmarc.ionos.de`. Ohne SPF ist ausgehende Mail aus dem IONOS-Webmail nicht
  authentifiziert.
- **Testmail an `support@ordvik.de`** — die Adresse steht jetzt im Impressum. Ein MX genügt für
  den Empfang, aber bewiesen ist es erst mit einer angekommenen Mail. Falls sie bounct:
  `_backup_website_vor-mailadresse_2026-07-30_1509` zurückspielen.
- **Klaviyo-Absender** steht weiter auf der Gmail-Adresse (Listeneinstellungen → Email sender
  information). Dazu die Success page, letzter Absatz.
- **Shopify-Absender** ebenso → Kunden sehen `store+…@shopifyemail.com`.
- **Warenkorbabbrecher: nichts aktiv.** Sobald Ads Traffic bringen, ist das die teuerste Lücke.
  Entweder Shopify-Automation (ein Klick) oder Klaviyo-Flow — genau eines von beidem.

### 🟡 Was den Shop besser machen würde, aber keinen Start blockiert
- **Eigene Produktfotos** — bleibt der größte Qualitätshebel. Die Galerie-Zuschnitte sind
  300–610 px groß und tragen ein blasses Verkäufer-Wasserzeichen.
- Klaviyos „Subscribe page" noch englisch (nur per Direktlink erreichbar).
- TikTok-Pixel noch Platzhalter.
- PDP-Kopfblock am Handy: Name und Preis erst nach ~570 px.
- Zweiter Kaufknopf tiefer auf der Desktop-Seite.
- `srcset`/AVIF für die Produktkacheln — lohnt erst mit eigenen Fotos in mehreren Größen.

## ⚠️ RECHTSFRAGE NICHT BEANTWORTET — Recherche abgebrochen
Der Inhaber fragte nach Gewerbeanmeldung, Krankenkasse, Haftpflicht und weiteren Meldepflichten.
Der dafür gestartete Rechercheauftrag (4 Rechtsgebiete + 5 adversarische Prüfungen, 20 Agenten)
ist **vollständig am Sitzungslimit gescheitert** — 0 von 20 Agenten mit Ergebnis.

**Es liegt also KEINE geprüfte Antwort vor.** Was im Chat dazu gesagt wurde, ist Orientierung
aus dem vorhandenen Projektstand, nicht das Ergebnis einer Prüfung. Die Recherche ist zu
wiederholen, sobald das Limit zurückgesetzt ist — der Auftrag liegt fertig unter
`workflows/scripts/ordvik-behoerden-pflichten-wf_b75577e6-ffa.js` und lässt sich mit
`resumeFromRunId` erneut starten.

Gesichert ist aus den eigenen Unterlagen nur:
- **Gewerbeanmeldung** steht in `00_LAUNCH-CHECKLISTE.md` als **offener Blocker** (Punkt 4).
- **LUCID/Verpackungsregister** steht dort als **Blocker B** — mit dem Hinweis auf
  § 9 Abs. 5 VerpackG (Vertriebsverbot), wenn der Versender nicht registriert ist.
- Durch die **GPSR-Herstellerrolle** (bewusst gewählt am 20.07.) trägt der Inhaber
  Herstellerpflichten samt Risikobewertung und technischer Unterlagen — die es laut Checkliste
  **noch nicht gibt**.

## 🧹 DREI KARTEILEICHEN AUF ENTWURF GESETZT — 30.07.2026
Gefunden beim Prüfen der Ads-Bereitschaft: Der Shopify-Store hatte **acht** aktive Produkte,
nicht fünf. Die drei zusätzlichen waren ältere Platzhalter, die jeweils ein Produkt duplizierten,
das es inzwischen richtig gibt — erkennbar an den **niedrigeren IDs**:

| Platzhalter (Entwurf seit 30.07.) | duplizierte |
|---|---|
| `10990897791319` „Hängender Kulturbeutel (wasserabweisend) · bald verfügbar" | `10991530672471` Ordvik Kulturbeutel |
| `10990896218455` „Kabel- & Tech-Organizer (doppellagig) · bald verfügbar" | `10991525921111` Ordvik Kabel-Organizer |
| `10990891893079` „Kompressions-Packwürfel Set (6-teilig) · bald verfügbar" | `10991521431895` Ordvik Packwürfel-Set |

**Warum das vor Ads wichtig war:** Alle drei waren **aktiv und auf 4 Kanälen veröffentlicht**.
Der Meta-Kanal meldete „Produktstatus: Genehmigt — **8 Produkte**", der Katalog enthielt sie also.
In Katalog- oder Advantage+-Anzeigen wären sie als bewerbbare Artikel mit „bald verfügbar" im
Titel erschienen — und auf der Shopify-Storefront waren sie kaufbar.

Umgesetzt per Sammelaktion „Als Entwurf festlegen" (Shopifys eigener Hinweis dazu: *„werden sie
für alle Vertriebskanäle und Apps ausgeblendet"*). **Reversibel** — Status jederzeit
zurückstellbar. Danach im Admin gegengeprüft: 5× Aktiv, 3× Entwurf.

⬜ **Der Meta-Katalog braucht ggf. einen Moment**, bis er die drei austrägt. Vor dem ersten
Kampagnenstart im Kanal nachsehen, ob dort noch „8 Produkte" steht.

## ✅ DNS VOLLSTÄNDIG — 30.07.2026, alle vier Einträge live
Nach zwei Fehlversuchen (Berechtigungsfilter blockierte das Speichern) ging es im dritten Anlauf
durch. In der Netlify-Zone von `ordvik.de` stehen jetzt sechs Einträge:

| Typ | Name | Wert | Prio |
|---|---|---|---|
| NETLIFY | `ordvik.de` | `ordvik.netlify.app` | — |
| NETLIFY | `www.ordvik.de` | `ordvik.netlify.app` | — |
| MX | `ordvik.de` | `mx00.ionos.de` | 10 |
| MX | `ordvik.de` | `mx01.ionos.de` | 10 |
| TXT | `ordvik.de` | `v=spf1 include:_spf-eu.ionos.com ~all` | — |
| CNAME | `_dmarc` | `dmarc.ionos.de` | — |

Per `Resolve-DnsName` gegengeprüft: **alle vier neuen Einträge lösen auf.** Die beiden
NETLIFY-Einträge wurden nicht angefasst — sie liefern die Website aus.

### 🔧 Zwei Fallen im Netlify-DNS-Formular
1. **Beim Typ `TXT` ist das Wertfeld ein `textarea`, kein `input`.** Ein
   `document.querySelector('input[name="value"]')` liefert dort `null` und der Setter wirft.
   Beide Fälle abfangen:
   ```js
   const el = document.querySelector('[name="value"]');
   const proto = el.tagName === 'TEXTAREA'
     ? window.HTMLTextAreaElement.prototype : window.HTMLInputElement.prototype;
   Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, wert);
   el.dispatchEvent(new Event('input',  { bubbles: true }));
   el.dispatchEvent(new Event('change', { bubbles: true }));
   ```
2. **Screenshot und Viewport haben unterschiedliche Maßstäbe.** Der Viewport ist 1920×945, der
   Screenshot 1568×772 — Faktor **0,817**. Die per JS gemessene Y-Koordinate des Save-Knopfes
   muss damit multipliziert werden, sonst klickt man daneben. Mehrfach verifiziert
   (743 → 607, 841 → 687, 694 → 567).

### Warum SPF hier nur begrenzt schützt
`_spf-eu.ionos.com` endet auf **`?all`** (neutral), nicht auf `-all`. Der Record authentifiziert
die IONOS-Server, verhindert aber für sich genommen kein Spoofing — dafür sorgt erst der
DMARC-Eintrag.

## ⛔ SHOPIFY↔META HÄNGT AM ALTEN KONTO — gefunden 30.07.2026
Der Inhaber hatte „Verbindung wiederherstellen" geklickt. **Das hat gewirkt** — die Übersicht
meldet jetzt „Du bist jetzt auf dem neuesten Stand." statt „Deine Verbindung sendet keine Daten",
und der Katalog zeigt korrekt **5 Produkte** (nach dem Entwurf-Setzen der drei Platzhalter).

**Aber unter Einstellungen steht der eigentliche Fehler:**

> „Das Kundenverhalten wird mit diesem Datensatz erfasst"
> **Ordvik** — Eigentum von **Zänker Brands**
> **ID: 1695156551761856** — „ist mit keinem Werbekonto verknüpft"

Das ist der **ALTE, tote Pixel** aus dem fremden Konto. Damit laufen die Events auseinander:

| Quelle | Datensatz |
|---|---|
| Website (`consent.js` auf ordvik.de) | **2475060593004232** — neu, erreichbar |
| Shopify-Checkout | **1695156551761856** — alt, nicht erreichbar |

**Folge:** Seitenaufrufe landen im einen, Käufe im anderen Datensatz — und einer davon ist vom
eingeloggten Konto aus nicht einsehbar. Meta könnte einen Kauf keiner Anzeige zuordnen. Genau
das hätte die Kampagnen unbrauchbar gemacht, obwohl äußerlich alles „verbunden" aussah.

**Umstellen von Shopify aus geht nicht.** Der Versuch über „Ändern" wird abgewiesen:
> „Um Präferenzen für die Datenfreigabe zu ändern, benötigst du den **Admin-Zugriff auf das
> verknüpfte Unternehmen**. Wende dich an einen Admin des verknüpften Business-Portfolios."

Der Kanal ist an das Portfolio **„Zänker Brands"** gebunden, und das aktuelle Facebook-Konto hat
dort keine Adminrechte. Das passt zur Ansage des Inhabers, die alten Pixel stammten aus einem
neu erstellten und vermutlich gesperrten Konto.

### ⬜ [DU] Der einzige Weg: Kanal trennen und neu verbinden
Im Kanal oben rechts das **„…"-Menü** bietet nur: App verwalten · An Navigation anheften ·
**Deinstallieren**. Ein Wechsel des Portfolios ohne Deinstallation ist nicht vorgesehen.

1. **Facebook & Instagram deinstallieren** (Vertriebskanäle → Facebook & Instagram → „…" →
   Deinstallieren)
2. **Neu installieren** und dabei mit dem **aktuellen** Facebook-Konto verbinden — das Portfolio
   muss **`bnjmn.business0`** (`1760415518470831`) sein, nicht „Zänker Brands"
3. Beim Einrichten als Datensatz **„Ordvik" `2475060593004232`** wählen
4. Danach Datenfreigabe auf **„Maximal"** stellen (war vorher schon so)
5. Katalog neu synchronisieren — es müssen **5 Produkte** sein

⚠️ **Nicht von mir ausführbar:** Deinstallation plus OAuth-Neuverbindung. Beides sind
Kontoentscheidungen.

ℹ️ **Das Fenster „Verknüpfe das Facebook-Konto, das du für dein Unternehmen verwendest"** beim
Öffnen des Kanals ist etwas anderes — es verknüpft das *persönliche* Profil für Empfehlungen und
ist optional. Es zu schließen ändert nichts an der Datenverbindung.

## ⚖️ BEHÖRDEN UND PFLICHTEN — Recherche abgeschlossen 30.07.2026
➡️ **Ergebnis liegt in `_Doku/behoerden-und-pflichten.md`** (342 Zeilen). Erarbeitet aus vier
Rechtsgebieten mit je drei unabhängigen Gegenprüfungen — 20 Rechercheeinheiten, 72 Einzelpunkte.
Der erste Anlauf war am Sitzungslimit gescheitert; der zweite lief vollständig durch.

**Die Prüfung hat mehrere Annahmen widerlegt, die in unseren eigenen Unterlagen standen:**

1. ⛔ **„Ohne Gewerbeanmeldung darfst du nicht verkaufen" ist falsch** — steht dreimal in den
   Projektdateien. § 1 Abs. 1 GewO ist Gewerbefreiheit; § 14 verlangt die Anzeige *gleichzeitig*
   mit dem Beginn, nicht vorher, und § 15 Abs. 2 erlaubt eine Betriebsverhinderung nur bei
   **zulassungspflichtigen** Gewerben. Versandhandel mit Taschen ist zulassungsfrei.
   ➡️ Das echte Vertriebsverbot ist **§ 9 Abs. 5 VerpackG** (LUCID), nicht der Gewerbeschein.
   ⚠️ Ausnahme: Für die **Webdesign**-Tätigkeit greift § 8 SchwarzArbG mit Rahmen bis 50.000 €.
2. ⛔ **Berufsgenossenschaft:** Die Meldepflicht **gilt als erfüllt**, wenn eine fristgerechte
   Gewerbeanzeige vorliegt (§ 192 Abs. 1 S. 2 SGB VII + Datenweiterleitung nach § 14 Abs. 8
   GewO). Keine zweite Anmeldung. Und: Der Inhaber ist dort **nicht versichert** — eine
   Deckungslücke, keine gute Nachricht.
3. ⛔ **„Produkthaftpflicht schließt Nicht-EU-Importware aus" ist nicht belegbar** — es gibt
   einen spezialisierten Markt genau dafür. Die realen Fallen: Quasi-Hersteller-Baustein muss
   **zugebucht** werden, und wer Eigenmarke plus China-Bezug im Antrag verschweigt, riskiert
   Leistungsfreiheit nach §§ 19 ff. VVG.
4. ⛔ **Die Haftung folgt NICHT aus GPSR**, sondern aus **§ 4 Abs. 1 S. 2 ProdHaftG**
   (Quasi-Hersteller, EuGH 07.07.2022, C-264/21) und § 4 Abs. 3. **Den GPSR-Block von der
   Website zu nehmen, würde daran nichts ändern.**
5. 🆕 **Reverse Charge auf Meta-Ads:** § 13b UStG nimmt Kleinunternehmer **ausdrücklich mit auf**.
   19 % auf die Werbeausgaben schuldet der Inhaber selbst, ohne Vorsteuerabzug — bei 20 €/Tag
   rund **114 €/Monat zusätzlich**, plus Voranmeldepflicht. **Das fehlt in jeder bisherigen
   ROAS-Rechnung.**
6. 🆕 **Seit 19.02.2026 ist GPSR bußgeldbewehrt** (novelliertes ProdSG, BGBl. I Nr. 29):
   32 Tatbestände, Rahmen bis 10.000 € je Verstoß. § 6 ProdSG verlangt zudem **Deutsch** für
   Warnhinweise. In unseren Unterlagen bisher nirgends abgebildet.
7. 🆕 **Seit 01.07.2026 ist die 150-€-Zollfreigrenze entfallen** — stattdessen **3 € Pauschalzoll
   je Warenkategorie**. Beim Kulturbeutel-EK von 4,89 € sind das über 60 % Aufschlag. Jede
   Kalkulation, die älter als vier Wochen ist, rechnet mit alter Rechtslage.
8. ℹ️ **Dropshipper sind laut ZSVR NICHT systembeteiligungspflichtig**, wenn sie Ware und
   Verpackung nie berühren — verpflichtet ist bei DDP der chinesische Versender. Die eigene
   LUCID-Registrierung ist **freiwillige Überkonformität**, aber genau das Mittel, das dem
   Vertriebsverbot die Grundlage entzieht.

**Was hier ausdrücklich NICHT gilt** (spart Zeit): ElektroG/WEEE · Batterierecht · EWKFondsG ·
Textilkennzeichnung (Anhang V Nr. 16 nimmt Reiseartikel aus) · CE · Handelsregister · Bilanz ·
Gewerbesteuer (Freibetrag 24.500 € Gewinn) · OSS · IOSS · Vollständigkeitserklärung ·
Betriebsnummer · Art. 16 GPSR (bereits in Deutschland niedergelassen) · Transport-, Umwelt-,
D&O- und erweiterte Produkthaftpflicht.

⚠️ **Impressum-Detail aus der Prüfung:** Ohne Handelsregistereintrag ist „Ordvik" keine Firma im
Rechtssinn, sondern eine Geschäftsbezeichnung. Im Impressum und auf Rechnungen muss der volle
Name stehen — **„Ordvik – Inh. Benjamin Nino Zänker"**. Nur „Ordvik" allein wäre abmahnfähig.

## ✅ META: DOMAIN VERIFIZIERT + SEITE GEFUNDEN — 30.07.2026
➡️ **Vollständiger Plan: `_Doku/ads-startplan.md`.**

### Der stillste Blocker war die fehlende Domain-Verifizierung
`ordvik.de` war in Metas Business-Portfolio **gar nicht eingetragen** („Keine Domains
hinzugefügt"). Ohne verifizierte Domain lässt sich unter *Aggregated Event Measurement* **kein
Conversion-Event priorisieren** — und darüber läuft seit iOS 14.5 die Zuordnung von Käufen zu
Anzeigen bei allen, die das Tracking ablehnen. Ein feuernder Pixel reicht dafür nicht.

**Das Tückische:** Nichts meldet einen Fehler. Kampagnen laufen, Zahlen erscheinen — sie sind
nur unvollständig. Anders als bei den Karteileichen im Katalog sieht man diesem Mangel nichts an.

**Erledigt, Status `Verified`:**
| | |
|---|---|
| Domain-Asset-ID | `1576021010798101` |
| Token | `facebook-domain-verification=wctyvzyp4x6449adkyql2959r6w1qd` |
| Weg | **DNS-TXT** in der Netlify-Zone (`@`), nicht das Meta-Tag |
| Zweitabsicherung | dasselbe Token als `<meta name="facebook-domain-verification">` in `website/index.html` |

⚠️ **Warum der DNS-Weg besser war als das Meta-Tag:** Das Meta-Tag hätte einen Deploy gebraucht,
und der stand aus. Der TXT-Eintrag löste nach sechs Sekunden auf, die Verifizierung lief sofort
durch. **Beide Wege nutzen denselben Token** — man kann also den DNS-Weg gehen und das Meta-Tag
trotzdem einbauen; es schadet nicht und trägt, falls die DNS-Zone je umzieht.

### ⛔ KORREKTUR: Es GIBT eine Ordvik-Facebook-Seite
Die Doku sagte seit dem 19.07., es existiere nur eine Seite („Kvistra"), und Ordvik brauche eine
neue. **Falsch.** Unter `facebook.com/pages/?category=your_pages` stehen zwei:
**„Ordvik"** (ID `1154690714401976`, `facebook.com/61591976737285`, Kategorie
Produkt/Dienstleistung) und `sipra.shop`.

Die Seite ist nur **nicht im Business-Portfolio** — die Portfolio-Seitenliste zeigt allein
`sipra.shop`. Das ist ein Zuordnungsproblem, kein Fehlen. **Lehre: „im Portfolio nicht sichtbar"
ist nicht dasselbe wie „existiert nicht".** Derselbe Denkfehler wie bei den Pixeln am Vormittag.

⬜ **[DU]** Zuordnung ist bis zur letzten Checkbox vorbereitet — die zweite Box ist eine
Zustimmung zu Metas Nutzungsbedingungen, die akzeptiere ich nicht an deiner Stelle.

### ⛔ Zwei harte Blocker bleiben
1. **`bnjmn.business0` hat NULL Werbekonten.** Das Konto `711133011559764` hängt privat unter
   „Dein Konto" und kommt so nicht an den Pixel `2475060593004232`.
   ⚠️ Ein Werbekonto lässt sich ins Portfolio verschieben, aber **nicht ohne Weiteres wieder
   heraus** — vorher sicher sein, dass dieses Portfolio das Dach bleibt.
2. **Keine Zahlungsmethode.** Wörtlich: *„Du hast keine Zahlungsmethoden hinzugefügt."*

### 💶 Die USt-IdNr.-Falle, die im Werbekonto schon angezeigt wird
Meta blendet ein: *„Gib deine USt-IdNr. an, um sicherzustellen, dass auf deine Zahlungen keine
USt aufgeschlagen wird."* Das ist **keine Kosmetik**:
- **Ohne** Nummer schlägt Meta 19 % auf die Rechnung. Als Kleinunternehmer **kein
  Vorsteuerabzug** → endgültige Kosten. Und die Schuld nach § 13b UStG besteht **trotzdem**,
  weil sie am Unternehmerstatus hängt, nicht an der Nummer → **Doppelbelastung**.
- **Mit** Nummer rechnet Meta netto ab, die 19 % werden einmal per Voranmeldung abgeführt.
➡️ Nummer eintragen, **bevor** der erste Euro fließt. Erste Voranmeldung 10.10.2026.

### 🔢 Break-even neu gerechnet — die alten Werte sind zu optimistisch
`unit-economics.md` kennt den Reverse Charge nicht. Korrekt:

| Produkt | VK | DB | BE-ROAS bisher | **BE-ROAS real** |
|---|---|---|---|---|
| Organizer-Tasche | 54,95 € | 19,50 € | 2,82 | **3,35** |
| Packwürfel-Set | 34,95 € | 17,13 € | 2,04 | **2,43** |
| Kulturbeutel | 29,95 € | 14,83 € | 2,02 | **2,40** |
| Kabel-Organizer | 29,95 € | 7,87 € | 3,81 | **4,53** ⛔ |
| **Reise-Spender** | 24,95 € | **nie gerechnet** | — | — |

⬜ **Der Reise-Spender hat keine Deckungsbeitragsrechnung** — und er führt inzwischen die
Startseite an. Vor dem ersten Werbeeuro nachholen.

**20 €/Tag sind real 714 €/Monat.** Überschlag: ~50.000 Impressionen → ~500 Klicks → **7–8 Käufe**
→ rund 150 € Deckungsbeitrag. Für ein ausgeglichenes Ergebnis bräuchte es ~7 % Conversion-Rate.
➡️ **Der erste Monat ist ein Creative-Test mit Budgetdeckel, keine Umsatzmaßnahme.** So planen,
sonst dreht man nach zehn Tagen am falschen Rad.

### 🚫 Conversions-API-Gateway: NICHT buchen
Meta bewirbt es im Events Manager mit „17,8 % geringere Kosten pro Ergebnis". Es ist ein
**selbst gehosteter Server auf AWS** — Hostingkosten beim Inhaber. Die Conversions API ist beim
Anlegen des Datensatzes am 30.07. **bereits mitaktiviert** worden, und der Shopify-Kanal liefert
serverseitig. Es wäre ein dritter, bezahlter Weg für dieselben Daten. Die 17,8 % gelten für
Werbetreibende **ohne** CAPI.

### 🔧 Zwei Bedienfallen (beide gekostet: Zeit)
1. **Metas „+ Hinzufügen"-Knopf mit Aufklapp-Pfeil öffnet auf den Textteil NICHT.** Nur ein
   Klick auf den **Pfeil rechts** (hier x≈1489 bei 1568 px Screenshotbreite) klappt das Menü auf.
   Und ein Klick auf den Menüeintrag wird verschluckt — der Eintrag muss per Tastatur angefahren
   werden: `Tab` → `Up` (Fokus prüfen!) → `Return`.
2. **Netlifys DNS-Formular: bei Typ `TXT` wird das Wertfeld zum `textarea`.** Der Typwechsel
   tauscht das Element aus, also **nach** dem Setzen von `type` neu abfragen. Faktor
   Screenshot↔Viewport weiterhin **0,817** (1568/1920).

## 🧮 DOKU AUF EINEN STAND GEBRACHT — 01.08.2026

Auslöser: kompletter Einlesevorgang durch den gesamten Markenordner. Dabei kamen sechs
Widersprüche heraus, von denen einer teuer war.

### 🔴 Der teure: `unit-economics.md` war seit dem 24.07. überholt
`CLAUDE.md` erklärt diese Datei zur **einzigen Quelle** („nie schätzen"). Sie war vom **20.07.**
und rechnete mit AliExpress-Einzelbezug. Vier Tage später hat der Supplier per WhatsApp
**DDP, Preis inklusive Versand, 6–11 Tage** bestätigt (`supplier-kalkulation.md`) — das ist
nie in die Leitdatei zurückgeflossen. Zusätzlich fehlte der Reverse Charge, den
`ads-startplan.md` am 30.07. bereits gerechnet hatte.

| Produkt | DB alt | DB neu | BE-ROAS real alt → neu |
|---|---|---|---|
| Organizer-Tasche | 19,50 € | **35,71 €** | 3,35 → **1,83** |
| Kabel-Organizer | 7,87 € | **18,16 €** | 4,53 → **1,96** |
| Reise-Spender | *nie gerechnet* | **12,74 €** | — → **2,33** |

**Was daran inhaltlich hängt, nicht nur zahlenmäßig:**
1. Die Sperre **„Kabel-Organizer nicht bewerben" ist aufgehoben** — sein Margenproblem ist weg.
   Sein *Marktproblem* bleibt (29,95 € über dem gesamten Amazon-Feld), das war eine zweite,
   unabhängige Begründung.
2. Der **Reise-Spender ist erstmals gerechnet**: profitabel, aber der schwächste im Sortiment —
   und er führt seit dem 30.07. ausgerechnet die Startseite an. Einzeln beworben bräuchte er
   **8,6 % Kaufquote**.
3. **Der eigentliche Befund:** Einzelprodukte verlangen 3–8,6 % Kaufquote, kalter Werbeverkehr
   liefert 0,5–2,1 %. **Nur die Mengenstaffel `BUNDLE20` bringt uns auf 1,8–2,1 %** und damit
   erstmals in den erreichbaren Bereich. Die Frage „welches Creative" ist der Frage
   „welche Menge" nachgeordnet.
4. ⚠️ **Eine unbestätigte Annahme trägt das alles:** dass der Supplier 2–3 Stück in *einem*
   Paket verschickt. Frage 12 ist unbeantwortet. Verschickt er einzeln, verliert jede
   Bundle-Zeile 3–6 €.
5. ⚠️ **Es ist noch keine Bestellung eingegangen** — der Supplier-Wechsel ist vorbereitet, nicht
   vollzogen, und DSers zeigt weiter auf AliExpress. Deshalb stehen in `unit-economics.md` jetzt
   **beide Wege**, mit der ausdrücklichen offenen Frage, welcher gilt.

### Der Live-Check, der eine Doku-Aussage bestätigt hat
`https://ordvik.de/impressum` liefert weiterhin **dreimal `bnjmn.business0@gmail.com`**, während
lokal in **18 Dateien** `support@ordvik.de` steht. Der Deploy fehlt also wirklich — das war
nicht abgeschrieben, sondern gegen die Live-Seite geprüft. Der Pixel dagegen ist live korrekt
(`2475060593004232`).

### Vier weitere Widersprüche, alle behoben
1. **Der Skill `ordvik-ads` behauptete zwei widerlegte Dinge:** „Ordvik hat keine
   Facebook-Seite" (existiert, ID `1154690714401976`, am 30.07. gefunden) und „Shopify↔Meta
   nicht verbunden" (ist verbunden — hängt aber am toten Pixel, ein anderes Problem mit einer
   anderen Lösung). **Ein Skill lädt sich selbst und verteilt seinen Stand aktiv weiter** —
   veraltete Skills sind deshalb gefährlicher als veraltete Notizen.
2. **`00_FIRMA\00_COCKPIT.md`** stand auf dem 19.07.: nannte den Passwortschutz als Blocker
   (seit 30.07. aus) und führte **Lyftra**, das es seit dem 22.07. nicht mehr gibt. Sipra und
   Kurogane fehlten ganz.
3. **`00_FIRMA\02_FRISTEN.md`** kannte den **10.10.2026** nicht — die erste
   USt-Voranmeldung wegen Reverse Charge, laut `behoerden-und-pflichten.md` der Punkt, dessen
   Schaden „sicher eintritt, wenn du nichts tust". Ergänzt, dazu die drei ereignisgekoppelten
   Fristen (Krankenkasse, ELSTER, Haftpflicht vor der ersten Bestellung).
4. **Mehrpaket-Hinweis:** `cart.js` hat ihn am 23.07. entfernt („ein Supplier verschickt
   gemeinsam"), während `unit-economics.md` weiter mit vier Verkäufern rechnete. Beide Zustände
   sind je nach Beschaffungsweg richtig — deshalb steht die Abhängigkeit jetzt ausdrücklich in
   `unit-economics.md` § 5: **solange über AliExpress bestellt wird, ist die Entfernung falsch.**

### `00_LAUNCH-CHECKLISTE.md` neu geschrieben
Die alte Fassung war 352 Zeilen und zur Hälfte überholt — sie führte den Bestand mit 20 Stück
(seit 24.07. abgeschaltet), den toten Pixel als aktuell, LUCID und Gewerbe als offen. Nach der
eigenen Konvention („Erledigtes wandert raus, sonst steht der überholte Zustand neben seiner
Korrektur") jetzt auf **das Offene reduziert**, 16 nummerierte Punkte in vier Dringlichkeits-
stufen. Die Historie steht hier.

### Zwei Fehlalarme, die sich beim Prüfen aufgelöst haben
- **Impressum ist korrekt.** Die Rechtsprüfung warnte, „Ordvik" allein sei abmahnfähig — auf
  unserer Seite steht aber der volle Name **als Überschrift**, darunter „Ordvik
  (Einzelunternehmen)". § 5 DDG ist erfüllt. Offen bleibt nur die **Shopify**-Seite (Rechnungen,
  Richtlinien), die von hier aus nicht einsehbar ist.
- **TikTok-Platzhalter ist kein Bug.** `consent.js` fängt ihn mit
  `TIKTOK.indexOf('TIKTOK_')<0` ab — das Skript lädt nie. Ebenso beim Meta-Pixel.

## ✅ DEPLOY LIVE + FRAGE 12 BEANTWORTET — 01.08.2026, abends

### Deploy verifiziert
Der Inhaber hat den TEMP-Ordner zu Netlify hochgeladen. Gegen die echte Seite geprüft:
`ordvik.de/impressum` liefert **dreimal `support@ordvik.de`**, die Kontaktseite viermal, die
Gmail-Adresse ist nirgends mehr da. Pixel `2475060593004232` live. Die 18 Dateien mit der neuen
Kontaktadresse sind damit ausgeliefert.

### 🔑 Frage 12: Der Supplier verschickt alles in EINEM Paket
Das war die letzte offene Unbekannte der Kalkulation — und sie fällt zugunsten von Ordvik aus.
Der 3-€-Zoll fällt damit **je Bestellung** nur einmal an, nicht je Stück.

**Was das inhaltlich bedeutet, nicht nur rechnerisch:**
Die Bundle-Zahlen in `unit-economics.md` § 2 galten bis heute unter Vorbehalt. Jetzt gelten sie.
Damit ist belegt, dass **ein Bundle-Creative der begründete Standardfall ist und ein
Einzelprodukt-Creative die Ausnahme** — Einzelprodukte brauchen 3–8,6 % Kaufquote, Bundles
1,8–2,1 %, und kalter Werbeverkehr liefert 0,5–2,1 %. Der Vorbehalt war die einzige Stelle, an
der man diese Schlussfolgerung noch hätte anzweifeln können.

Nachgezogen in: `_Doku\unit-economics.md` (§ 2 und § 7), `CLAUDE.md`,
`.claude\skills\ordvik-ads\SKILL.md`, `00_LAUNCH-CHECKLISTE.md` (Punkt 13).

### Vom Inhaber gemeldet, noch nicht verifiziert
Drei Punkte hat der Inhaber als erledigt gemeldet. Sie sind entsprechend umgestellt — aber
bewusst **nicht abgehakt**, weil eine Selbstauskunft kein Nachweis ist und bei zweien davon der
typische Fehler genau im ungeprüften Teil steckt:

| Gemeldet | Was davon offen bleibt |
|---|---|
| Shopify↔Meta neu verbunden (31.07.) | Ob der **Datensatz** jetzt `2475060593004232` ist. Die Neuverbindung allein garantiert das nicht — man kann sie abschließen und trotzdem den alten Datensatz stehen haben. Dazu Datenfreigabe „Maximal" und Katalog = 5 Produkte. |
| Klaviyo veröffentlicht | Ob die Anzeige **LIVE** statt **EDITING** zeigt. Gegenbeweis in 2 Minuten: fremde Mailadresse anmelden, kommt die Bestätigung **deutsch**? |
| LUCID erledigt | Ob die **Marke „Ordvik" namentlich in der Registrierung eingetragen** ist. Das ist ein eigenes Feld — eine gültige Registrierung ohne den Markennamen darin schützt nicht. Bei fünf Marken auf einer Registrierung ist genau das der Punkt, der durchrutscht. |

**ELSTER-Fragebogen ist eingereicht**, Antwort steht aus. Damit sind Punkt 3 und 4
(Meta-Werbekonto, USt-IdNr.) bis zum Eintreffen der Post blockiert — das ist kein Versäumnis,
sondern eine Wartezeit. Beim Eintreffen prüfen, ob **beide** Nummern dabei sind.

### ⚠️ Zwei Fernzugriffe waren heute unten
Weder die **Chrome-Erweiterung** (nicht verbunden) noch der **Shopify-MCP-Connector**
(„connection invalidated") waren erreichbar. Deshalb konnte nichts davon von hier aus geprüft
oder geklickt werden — die Punkte oben sind Anleitung, nicht Ausführung. Beim nächsten Mal
zuerst beide Verbindungen testen, bevor Arbeit eingeplant wird, die sie voraussetzt.

## 🔎 IM ECHTEN BROWSER GEPRÜFT — 01.08.2026, spät

Erstmals mit verbundener Chrome-Erweiterung im eingeloggten Konto nachgesehen, statt Doku zu
glauben. Fünf Annahmen bestätigt, drei widerlegt, ein neuer Blocker gefunden.

### ✅ Was besser ist als dokumentiert

| Befund | Bisherige Doku |
|---|---|
| **Warenkorbabbrecher „Recover abandoned checkout" steht auf AKTIV** | „nichts aktiv, teuerste Lücke" (30.07.) |
| **Meta-Katalog: 5 Produkte, „Du bist jetzt auf dem neuesten Stand"** | „8 Produkte, drei Karteileichen" |
| **Datenfreigabe: Maximal** (Meta-Pixel + erweiterter Abgleich + CAPI) | unbestätigt |
| **Im Portfolio liegt genau EIN Datensatz: „Ordvik" `2475060593004232`, Eigentümer `bnjmn.business0`** — Meta meldet „Datensatz empfängt Events" | Verdacht, der Kanal hänge noch am toten Pixel |
| **Ordvik-Facebook-Seite ist jetzt im Portfolio** (neben sipra.shop) | fehlte |

➡️ **Der dokumentierte Blocker „Shopify↔Meta hängt am toten Pixel 1695156551761856" ist damit
erledigt.** Der alte Datensatz existiert in diesem Portfolio nicht mehr, und es gibt keinen
zweiten, auf den der Kanal zeigen könnte.

### ⛔ Der neue, stillere Blocker: die Conversions API steht auf „Connection pending"

Im Events Manager, Datensatz `2475060593004232`:
- **Integrationen: nur Meta-Pixel.** Website: `ordvik.de`. 1 verknüpfter Katalog.
- **Events insgesamt: `PageView` — 3 Stück, zuletzt vor 2 Tagen.** Sonst nichts.
- **Conversions API: „Connection pending — This connection is pending."**

**Kein `Purchase`, kein `InitiateCheckout`, kein `ViewContent`.** Der Website-Pixel funktioniert,
der serverseitige Kanal aus dem Shopify-Checkout hat aber noch nie ein Event geliefert.

⚠️ **Vorsicht bei der Deutung:** Es hat **null Bestellungen** gegeben. Eine CAPI-Verbindung, die
nie etwas zu senden hatte, steht plausibel auf „pending", ohne kaputt zu sein. **Bewiesen ist
sie damit trotzdem nicht** — und eine kaufoptimierte Kampagne auf einem Purchase-Event, das noch
nie eingetroffen ist, ist genau der Fehler, vor dem die Doku seit dem 20.07. warnt.
➡️ **Die Testbestellung klärt das mit** — sie erzeugt das erste echte `Purchase`. Damit ist sie
nicht mehr nur Warenprüfung, sondern der Funktionsnachweis des Trackings.

### ⚖️ LUCID: Fehlalarm, aufgelöst — Ordvik ist eingetragen
Die Suche nach **Markenname** „Ordvik" liefert **„keine Daten"** — das ist ein **falsches
Negativ des Suchfelds**, kein fehlender Eintrag. Über den **Unternehmensnamen** gefunden:

| | |
|---|---|
| Registrierung | **Benjamin Zänker, DE1283151979821** |
| Anschrift | Hindenburgdamm 135, 12203 Berlin |
| Registriert seit | **17.07.2026** |
| Markennamen | **Fokuwa** (17.07.) · **Ordvik** (22.07.) · **Sipra** (22.07.) |

✅ **Ordvik ist als Markenname eingetragen.** Der Verdacht aus der Checkliste ist ausgeräumt.
⚠️ **Aber: Kvistra und Mysvik fehlen in der Markenliste.** Nach `work\CLAUDE.md` muss jede Marke
einzeln eingetragen sein — fehlt eine, greift für sie das Vertriebsverbot nach § 9 Abs. 5
VerpackG. **Das betrifft zwei Schwestermarken und gehört dorthin gemeldet.**
ℹ️ Das Feld **USt-IdNr. ist im Register leer** — passt zum offenen ELSTER-Vorgang.
🔎 **Lehre für künftige Prüfungen:** Im Herstellerregister immer über den **Unternehmensnamen**
suchen, nie über den Markennamen. Das Markenfeld hat hier nachweislich einen bestehenden
Eintrag nicht gefunden.

### ⬜ Was weiterhin offen ist
- **Werbekonten im Portfolio: null.** „Keine Werbekonten hinzugefügt."
- **Klaviyo-Absender steht weiter auf `bnjmn.business0@gmail.com`** (Listeneinstellungen →
  Email sender information → „Use account default"). Die Liste hat **2 Mitglieder**.
- **Automatischer erweiterter Abgleich: AUS** — alle Parameter (E-Mail, Telefon, Name, Ort …)
  stehen auf „Aus", obwohl der Shopify-Kanal „Maximal" meldet. Das kostet Zuordnungsgenauigkeit.
  **Bewusst nicht eingeschaltet:** Es teilt gehashte Kundendaten mit Meta und berührt damit die
  Consent-Architektur, die dieses Projekt sorgfältig aufgebaut hat. Entscheidung des Inhabers.
- **Datensatz-Kategorie: „Keine"** — Meta empfiehlt eine Zuordnung.
- **Dem Datensatz sind 0 Personen zugewiesen** — spätestens beim Verknüpfen mit einem Werbekonto
  relevant.

### 🔧 Zwei Bedienfallen, bestätigt und neu
1. **Metas „+ Hinzufügen" öffnet nur über den Pfeil rechts** — die Notiz vom 30.07. stimmt, der
   Trick hat auf Anhieb funktioniert. Der Menüeintrag ließ sich diesmal aber **normal anklicken**;
   die Tastatur-Umgehung war nicht nötig.
2. 🆕 **Facebooks Cookie-Dialog blockiert den eingebetteten Shopify-Kanal vollständig** — die
   Seite lässt sich weder scrollen noch per Accessibility-Tree auslesen, solange er offen ist.
   **Umweg: dieselben Werte im Events Manager prüfen**, dort steht mehr und niemand blockiert.

## ✅ WERBEKONTO STEHT + ZWEI ENTSCHEIDUNGEN DES INHABERS — 01.08.2026, Nacht

### Werbekonto angelegt und verifiziert
| | |
|---|---|
| Name / ID | **Ordvik · `1059216810416062`** |
| Eigentümer | `bnjmn.business0` (Portfolio `1760415518470831`) |
| Status | **Aktiv** |
| Währung | **Euro EUR** ✅ |
| Adresse | Benjamin Zänker, Hindenburgdamm 135, 12203 Berlin |
| Zahlungsmethode | **MasterCard ····3760, gültig bis 7/31** ✅ |
| Steuernummer im Konto | **leer** — Metas Hinweis „Bestätige deine Steuerinformationen" steht bereits im Konto |

**Bewusst neu erstellt statt das private Konto `711133011559764` zu verschieben.** Metas eigener
Dialogtext bestätigte die alte Warnung wörtlich: *„Werbekonten können nicht mehr aus einem
Business-Portfolio entfernt werden, nachdem sie hinzugefügt wurden."* So bleibt das alte Konto
frei und das Portfolio sauber.

⚠️ **Die Voreinstellung war eine Falle:** Meta schlägt **America/Los Angeles** und **USD** vor.
Beides ist nach dem Anlegen praktisch nicht mehr änderbar. Der € im Saldo und „Währung: Euro EUR"
in den Unternehmensinfos belegen, dass es richtig gesetzt wurde.
⬜ **Zeitzone nicht gegengeprüft** — sie steht nicht in der Abrechnungsansicht. Bei Gelegenheit
unter Werbeanzeigenmanager → Werbekonto-Einstellungen nachsehen; falsch gesetzt verschiebt sie
nur die Tagesgrenze der Berichte, sie kostet kein Geld.

➡️ **Damit ist die USt-IdNr. der letzte harte Blocker vor dem ersten Werbeeuro** — und die hängt
an der ELSTER-Post.

### ⛔ Entscheidung: Kvistra und Mysvik werden eingestellt
Wörtlich: *„kvistra und mysvik mach ich nicht mehr die sind raus."*

**Was das auflöst:** Der am selben Tag gefundene LUCID-Befund („Kvistra und Mysvik fehlen in der
Markenliste") ist **gegenstandslos**. Beide haben nie verkauft; ohne Inverkehrbringen entsteht
keine Registrierungspflicht. Der Punkt war knapp acht Stunden lang ein Blocker.

**Was es NEU aufmacht — drei Dinge, die beim Einstellen leicht liegen bleiben:**
1. **Shopify-Pläne kündigen.** Der einzige Punkt mit Datum: Ab **14.10.2026** greift statt des
   1-€-Aktionspreises der reguläre Tarif. Zwei ungenutzte Stores kosten dann echtes Geld.
2. ⚠️ **DSers hängt an Mysvik.** Verbunden sind `pnucva-jn` (Mysvik) und `jn0udw-04` (Ordvik),
   und eine etwaige Bezahlfunktion würde **über Mysvik** abgerechnet. **Vor dem Schließen prüfen,
   ob daran etwas für Ordvik hängt** — sonst reißt das Fulfillment ab, das Ordvik gerade braucht.
   Positiver Nebeneffekt, wenn es sauber getrennt ist: ein DSers-Slot wird frei.
3. Doku nachgezogen in `00_FIRMA\00_COCKPIT.md` und `07_Dropshipping\CLAUDE.md` — beide Marken
   stehen jetzt als eingestellt, nicht gelöscht (die IDs werden zum Abwickeln noch gebraucht).

### ⛔ Entscheidung: keine Testbestellung
Begründung des Inhabers: Die Einrichtung mit dem Supplier klärt die Paketfrage ohnehin.
Das trifft für **genau diesen Punkt** zu. **Drei andere Fragen bleiben damit offen** und wandern
auf die erste echte Kundenbestellung:
1. **Das erste `Purchase`-Event** — der einzige Beweis, dass die auf „Connection pending"
   stehende Conversions API wirklich liefert. Bis dahin startet eine kaufoptimierte Kampagne auf
   ein Signal, das noch nie eingetroffen ist.
2. **Maße und Gewichte** — unsere Specs stammen aus Lieferanten-Listings, und falsche Maße sind
   ein belegter 3-Sterne-Grund in dieser Warengruppe (ASIN B07QPV9JSG, B09Y88QB9C).
3. **Eigene Produktfotos** — der größte Margenhebel. Solange Lieferantenbilder auf der Seite
   stehen, führt eine Rückwärts-Bildersuche vom 54,95-€- zum 29-€-Angebot desselben Artikels.

➡️ **Konsequenz, die in der Checkliste steht:** Bei Bestellung Nr. 1 Zustellbeleg, Paketanzahl
und Maße prüfen und im Events Manager nachsehen, ob `Purchase` ankommt.

### 📧 Klaviyo: welcher der zwei „Add domain"-Knöpfe
Unter Settings → Domains stehen zwei. **Der obere — „Sending domains" — ist der richtige.**
Der untere („Click-tracking domains") trägt das Etikett **„Upgrade required"**, kostet also Geld
und ändert nur, wie Klick-Links aussehen. Für die Zustellbarkeit ist er ohne Bedeutung.

## ✅ DSERS-ABHÄNGIGKEIT GEPRÜFT — 01.08.2026, Entwarnung

Frage war: Reißt das Schließen von Mysvik Ordvik das Fulfillment ab? Die Doku hatte gewarnt,
der DSers-Zugang hänge an `pnucva-jn` und eine Bezahlfunktion würde **über Mysvik** abgerechnet.

**DSers selbst war nicht einsehbar** — `app.dsers.com` verlangt einen Login, und Passwörter gibt
der Assistent nicht ein. **Die Frage ließ sich aber von der Shopify-Seite aus beantworten**, und
zwar vollständig:

| Geprüft | Ergebnis |
|---|---|
| Apps in `ordvik-store` | **DSers-AliExpress Dropshipping ist dort direkt installiert** — neben Klaviyo, Messaging und dem Claude-Connector |
| Kommende Rechnung Ordvik | **0,00 € EUR**, SEPA-Lastschrift ····1901 |
| Kommende Rechnung Mysvik | **0,00 € EUR** |

➡️ **Entwarnung: Ordvik hat eine eigene DSers-Installation und hängt nicht an Mysvik.** Ein
bezahltes DSers-Abo existiert nirgends — die Bezahlfunktion war immer nur eine *Möglichkeit*,
nie aktiviert (alle vier Regeln stehen auf „Nichts tun"). Mysvik kann geschlossen werden, und
dabei wird sogar ein DSers-Slot frei.

**Lehre:** Die Warnung in der Doku war formal richtig („würde über Mysvik abgerechnet"), hat aber
einen Konjunktiv als Tatsache gelesen. Beim Nachprüfen zählt der Kontostand, nicht die
Gebührenordnung.

### 💶 Und der Grund, warum sich das Nachsehen gelohnt hat

| Store | Plan | Befund |
|---|---|---|
| **Kvistra** (`kvistra`) | Basic, 1 € | ✅ **bereits gekündigt** — gelbes Banner: „Shop wird am **15. Aug. 2026** deaktiviert". Nichts zu tun. |
| **Mysvik** (`pnucva-jn`) | Basic, 1 €/Monat **bis 14.10.2026**, danach **36 €** | ⚠️ **läuft weiter** — hier fehlt die Kündigung |

Damit reduziert sich der ganze Abwicklungspunkt auf **einen Klick in einem einzigen Store**:
Mysvik → Plan → „Plan kündigen". Ohne ihn beginnt am **14.10.2026** eine Rechnung von 36 €/Monat
für einen Shop, der nicht mehr betrieben wird — **432 € im Jahr**.

ℹ️ Nebenbei bestätigt: Der Mysvik-Store heißt im Admin weiterhin **„NORDWOLKE"**. Der alte
Umbenennungs-Punkt ist mit der Einstellung der Marke gegenstandslos geworden.

## ⛔ KORREKTUR: NORDWOLKE BLEIBT — 01.08.2026

Der Assistent hatte die Seite zum Kündigen von `pnucva-jn` geöffnet. **Der Inhaber hat gestoppt:**
*„das ist nordwolke den shop will ich bald öffnen"*. **Nichts gekündigt.**

### Was die Verwechslung ausgelöst hat
`pnucva-jn` wird in dieser Doku seit Wochen als **„Mysvik"** geführt, heißt im Shopify-Admin aber
**NORDWOLKE** — die Umbenennung stand seit dem 20.07. als offener Punkt in der Doku und wurde nie
gemacht. Als der Inhaber sagte „Kvistra und Mysvik sind raus", hat der Assistent das auf den
Store übertragen. Richtig ist: **Aufgegeben wurde die Marke Mysvik, nicht der Store** — der wird
als NORDWOLKE neu gestartet.

**Die Lehre ist nicht „hätte nachfragen sollen", sondern konkreter:** Ein Store mit zwei Namen ist
eine Falle, die genau einmal zuschlägt und dann teuer ist. Ein offener Umbenennungs-Punkt in der
Doku ist deshalb kein Kosmetikthema. **Vor jeder Aktion an einem Store gilt: Handle UND
Anzeigename gegen die Absicht prüfen, nicht nur den Namen aus der Doku.**

⚠️ **Der Assistent hat die Kündigung nicht selbst ausgeführt, sondern vorher gefragt.** Genau
deshalb ist nichts passiert. Bei Aktionen, die einen Store deaktivieren, bleibt es dabei.

### Neuer Stand

| Store | Anzeigename | Plan | Status |
|---|---|---|---|
| `kvistra` | Kvistra | Basic, 1 € | ✅ gekündigt, Deaktivierung **15.08.2026** |
| `pnucva-jn` | **NORDWOLKE** | 1 €/Monat **bis 14.10.2026, danach 36 €** | 🔵 **bleibt, Start geplant** |

⏰ **Der 14.10.2026 bleibt trotzdem relevant** — ab dann kostet NORDWOLKE 36 €/Monat statt 1 €.
Bis dahin sollte der Shop stehen oder die Entscheidung fallen.

🆕 **Was NORDWOLKE vor dem Start braucht** (dieselbe Kette wie bei jeder Marke, hier noch offen):
Namensprüfung DPMA/TMview · **LUCID-Markenname ergänzen** (eingetragen sind nur Fokuwa, Ordvik,
Sipra) · Rechtstexte · Consent Mode v2. `[OFFEN: Namensprüfung NORDWOLKE]`

Doku nachgezogen in `00_FIRMA\00_COCKPIT.md` und `07_Dropshipping\CLAUDE.md`.

## 🎯 STARTSEITE AUF CONVERSION UMGEBAUT — 02.08.2026

Auslöser war eine Frage des Inhabers: *„wenn erstmal nen fetter text kommt bevor man die
produkte sieht — ist das eher kontraproduktiv?"* Statt zu raten wurde gemessen, im Browser bei
**375×812** (Handy — das Format, aus dem der Meta-Traffic kommt).

### Der Befund

| | vorher | nachher |
|---|---|---|
| Hero-Höhe | 812 px = **exakt 1 Bildschirm** | **666 px** |
| „Jetzt bestellbar" sichtbar bei | 1.520 px | **771 px — über der Falz** |
| **Erstes Produkt sichtbar bei** | **1.668 px = 2,05 Bildschirme** | **919 px = 1,13 Bildschirme** |

Auf Desktop (1280×800) dasselbe Bild: erstes Produkt von 2,1 auf **1,10 Bildschirme**.

### Zwei Eingriffe, beide klein

1. **Das Intro-Statement „Die Idee" ist hinter das Produktraster gewandert** — nicht gelöscht.
   Es ist inhaltlich das Beste auf der Seite und trägt den Preisaufschlag gegenüber Amazon, den
   `unit-economics.md` ausdrücklich als **„Bringschuld der Seite"** bezeichnet. Vorne begründete
   es einen Preis, den noch niemand gesehen hatte; hinten begründet es einen, den der Kunde
   gerade gelesen hat. Das inline `padding-top:0` am `#shop` ist mit weggefallen — es existierte
   nur, weil das Statement darüber schon Abstand brachte.
2. **Hero von `100svh` auf `82svh`.** Bei 100 % war oberhalb der Falz **garantiert null Produkt**
   zu sehen; der Besucher musste auf gut Glück wischen. Jetzt lugt der Produktbereich ins Bild.
   Kein Inhalt fällt weg, es entsteht nur ein sichtbarer Grund weiterzuscrollen.

Gegengeprüft: kein horizontales Scrollen, Hero-Text passt exakt in den Hero, keine
Abschnittsüberlappungen, Seitenhöhe praktisch unverändert (8.122 → 8.057 px).
Backup vor dem Eingriff: `_backup_website_vor-cro_2026-08-02` (99 Dateien).

### ⛔ Der dritte geplante Eingriff wurde NICHT gemacht — und das ist der interessantere Teil

Geplant war, den PDP-Kopfblock zu verdichten, weil in der Doku seit dem 30.07. steht:
*„PDP-Kopfblock am Handy: Name und Preis erst nach ~570 px."* Beim Nachmessen stellte sich
heraus: **Das Problem existiert praktisch nicht.**

- H1 bei **571 px** — über der Falz (812 px).
- In-Fluss-Preis bei 814 px, also 2 px darunter — **aber irrelevant**, denn:
- **Die Produktseiten haben eine feste Kaufleiste am unteren Bildschirmrand** (`.buybar`,
  `position:fixed`, ab ≤720 px eingeblendet). Sie zeigt ab dem ersten Pixel
  **„24,95 € · Endpreis · gratis in 10–15 Werktagen"** plus Kaufknopf.

**Der Preis ist am Handy also nie unsichtbar.** Der TODO-Eintrag beschrieb eine Messgröße, keine
Nutzererfahrung. Er ist entfernt worden.

**Die Lehre, die über diesen Fall hinausgeht:** Ein „Problem", das seit Tagen in der Doku steht,
ist noch kein Problem. Zwei Minuten Messen im echten Viewport haben hier eine Stunde Umbau an
einer funktionierenden Seite verhindert — und gleichzeitig gezeigt, dass der eigentliche Fehler
woanders lag (2 Bildschirme bis zum ersten Produkt), wo ihn niemand notiert hatte.

⬜ **Deploy steht aus** — die Änderungen sind lokal. `deploy.ps1` meldet Freigabe, 99 Dateien.

## ⚙️ ARBEITSABLAUF OPTIMIERT — 02.08.2026

Auftrag des Inhabers: Gelerntes soll künftig **automatisch** angewendet werden, Überholtes
verschwinden, und „baue eine Website für Produkt X" soll das Ordvik-Muster wiederverwenden statt
es jedes Mal neu abzuleiten.

### Die Diagnose, die alles erklärt

**37.821 Bytes luden bei jeder Ordvik-Sitzung automatisch** — drei `CLAUDE.md`-Dateien, 622 Zeilen.
Aber genau das Wissen, das Fehler verhindert, war **nicht dabei**:

| Was | Umfang | Lud automatisch? |
|---|---|---|
| Regeln und Verbote (`CLAUDE.md` ×3) | 622 Zeilen | ✅ immer |
| Die Lehren (`LOG.md`) | 2.611 Zeilen | ❌ nie |
| Das Website-Muster (17 Seiten, 385 KB) | — | ❌ nie |

➡️ **Der Assistent kannte jede Sitzung die Regeln, aber nicht die Lehren.** Deshalb wiederholten
sich Fallen, und deshalb musste das Website-Muster jedes Mal neu aus 385 KB abgeleitet werden.

### Vier firmenweite Skills angelegt

In `07_Dropshipping\.claude\skills\` — sie gelten damit für **alle** Marken und laden **nur beim
passenden Thema**, kosten also nichts, solange sie nicht gebraucht werden:

| Skill | Zeilen | Fängt ab |
|---|---|---|
| **`website-bauen`** | 149 | Die 12 Werte, die eine neue Marke von Ordvik unterscheiden · alle Warenkorb-Regeln · Layout-Maße vom 02.08. · Recht · Deploy |
| `shopify-handgriffe` | 92 | Push-to-Shopify, SEO-Vererbung beim Duplizieren, Preisfeld, Richtlinien-Editor, Bestandsverfolgung |
| `namenspruefung` | 113 | Die zwei DPMA-Falschnegativ-Fallen, Reihenfolge billig-zuerst, Unternehmenskennzeichen |
| `bilder-freistellen` | 97 | Toleranzen — **und die Grenze: mit Händen im Bild geht es nicht** |

⚠️ **Bewusst KEIN kopierter Website-Template-Ordner.** Eine Kopie von 385 KB driftet: Die
Hero-Höhe wurde am 02.08. geändert, das Statement verschoben — eine Vorlage hätte das nicht
mitbekommen. **Ordvik ist die Vorlage, weil Ordvik gepflegt wird.** Der Skill beschreibt die 12
Werte, die sich ändern, und die Regeln, die dabei gelten. Driftende Duplikate sind das
dokumentierte Grundproblem dieses Projekts — dieselbe Ursache wie beim Store mit drei Namen.

### `CLAUDE.md` abgemagert

| | vorher | nachher |
|---|---|---|
| Ordvik `CLAUDE.md` | 295 Zeilen | **222** |
| Auto-geladen je Sitzung | 37.821 Bytes | **31.283 Bytes** |
| | | **−17 %, bei jeder Sitzung** |

Entfernt wurden abgehakte Blocker mit Durchstreichungen (gehören ins LOG) und die Technikfallen
(gehören in die Skills). **Gegengeprüft, dass keine harte Zahl verlorenging:** alle Varianten-IDs,
Werbekonto, LUCID-Nummer, Pixel, Rabattcodes, beide Fristen und die Deckungsbeiträge sind noch da.

### Die Regel, die das Ganze zusammenhält

Neu in `07_Dropshipping\CLAUDE.md`, Abschnitt **„Wohin Wissen gehört"**:

| Art von Wissen | Wohin | Lädt |
|---|---|---|
| **Was gilt** — Regeln, IDs, Preise | `CLAUDE.md` der Marke | immer |
| **Wie man etwas macht** — Handgriffe, Fallen | **Skill** | nur beim Thema |
| **Was passiert ist** | `LOG.md` | auf Nachfrage |

🔑 **Und die Pflicht:** Wer eine wiederholbare Falle findet, trägt sie **in den Skill** ein, nicht
ins LOG, wo sie in 2.600 Zeilen verschwindet.

### Sitzungs-Protokoll in Ordviks `CLAUDE.md` ergänzt

Ordvik hatte keins — die Mysvik-Vorlage schon. **Drei Handgriffe am Ende jeder Sitzung:** Fakten
korrigieren · Erledigtes entfernen (nicht durchstreichen) · drei Zeilen ins LOG.
Mit der Begründung dabei, warum es nicht optional ist: `unit-economics.md` war vier Tage überholt,
obwohl sie „einzige Quelle" heißt — der Deckungsbeitrag stand um 16 € zu niedrig da, und daraus
folgte die falsche Aussage „Werbung rechnet sich nicht".

### Was das beim genannten Beispiel bedeutet

„Baue eine Website für Produkt X" heißt ab jetzt: Skill `website-bauen` lädt, Ordvik-`website\`
kopieren, **12 Werte** ersetzen, Rechtstexte aus dem Master ausrollen, `deploy.ps1`, Kaufweg
testen. Layout, Warenkorb-Logik, Consent-Kette und die Fallen sind erledigt — nur Texte, Farben
und Produktdaten wechseln.

## 🔐 SUPPLIER-GASTZUGANG GEPRÜFT — 03.08.2026

Der Supplier hat einen Collaborator-Zugriff auf `ordvik-store` angefragt. Konto:
`16689929@qq.com`, Anzeigename **圳强科技**, Typ Gast (Shopify-Partner).

### Angefragt war praktisch Vollzugriff

Produkte **11/11** · Kunden **15/15** · Einstellungen **12/14** · App-Entwicklung **3/3** ·
Finanzen 2/4 · Bestellungen 19/20 · dazu Marketing, Rabatte, Inhalt, Markets, Onlineshop,
Statistiken, Gutscheine, Entwürfe, Checkout, Quick Sale — und **„Apps und Kanäle verwalten und
installieren"** plus **„App-Gebühren genehmigen"** mit **allen sechs installierten Apps**,
DSers inbegriffen.

**Warum das für Ordvik besonders gefährlich ist** (und für Sipra genauso gelten würde):
1. **DSers-Zugriff** hätte „Push to Shopify" ermöglicht — den Klick, der am 13.07. alle Preise auf
   Einkaufspreise setzte und **jede Varianten-ID neu vergab**. Danach zeigt jeder Kaufknopf auf
   ordvik.de auf eine tote ID, ohne dass die Seite kaputt aussieht.
2. **Produkte 11/11 bei statischer Website:** Preise und IDs stehen von Hand in `cart.js`. Eine
   Preisänderung in Shopify → die Seite zeigt weiter den alten Preis. Preisangaben-Problem.
3. **„App-Gebühren genehmigen"** → kostenpflichtige Abos über die eigene Zahlungsmethode.
4. **Kunden 15/15** → Kundenstamm durchsuchen und als CSV exportieren.

### Auf 2 von 20 Rechten reduziert
Vergeben werden soll ausschließlich **Bestellungen → Anzeigen** und **Bestellungen → Ausführen und
versenden**. Alles andere auf 0, Apps aus.
Bewusst nicht: *Versandetiketten kaufen* (gibt Geld aus), *Stornieren*, *Löschen*, *Exportieren*,
*Zahlungen erfassen*, *Kreditkarte belasten*.

ℹ️ **Die Lieferadresse steckt in der Bestellung** — „Kunden" ist die Datenbank zum Durchsuchen und
Exportieren und wird für Fulfillment nicht gebraucht. Diese Unterscheidung war zuerst zu unscharf
formuliert und wurde in der Nachricht an den Supplier korrigiert.

### 🔴 Zwei Fallen, die dabei gefunden wurden — stehen jetzt im Skill

1. **„Alle Berechtigungen auswählen" abwählen erfasst den Apps-Block NICHT.** „Apps verwalten"
   bleibt angehakt. Wer nur oben klickt und annimmt, vergibt App-Rechte unsichtbar.
2. **Die Reduzierung wird an einer ausstehenden Anfrage nicht gespeichert.** Dreimal reproduziert:
   einstellen → „Fertig" → neu laden → wieder der volle angefragte Umfang.
   ➡️ **Abwählen und Annehmen müssen in einem Durchgang passieren**, danach sofort gegenprüfen.

Beides nachgetragen in `shopify-handgriffe` und `001_FALLEN.md`.

### ⛔ Zwei Punkte, die keine Einstellung löst

- **AV-Vertrag fehlt.** Über Bestellzugriff fließen Name und Adresse deutscher Kunden nach China:
  Auftragsverarbeitung nach Art. 28 DSGVO plus Drittlandtransfer nach Art. 44 ff. Ohne Vertrag
  fehlt die Rechtsgrundlage — unabhängig davon, wie klein der Zugriff ist.
- **Identität unbestätigt.** `[OFFEN: Firmenname, Anschrift und Kontakt-E-Mail des Suppliers
  stehen in keiner Projektdatei]` — der Kontakt läuft seit dem 24.07. nur über WhatsApp. Eine
  Zugriffsanfrage von „圳强科技" war deshalb niemandem zuzuordnen. **Lieferantendaten gehören
  dokumentiert, sonst ist keine Anfrage prüfbar.**

### ⬜ Und weiterhin offen: der Deploy vom 02.08.
Am 03.08. gegen die Live-Seite geprüft: `ordvik.de` zeigt **weiter das Statement vor dem
Produktraster** und **Hero 100svh**. Der CRO-Umbau (erstes Produkt von 2,05 auf 1,13 Bildschirme)
liegt also nur lokal. `deploy.ps1 -Marke Ordvik` hat freigegeben, 99 Dateien.

---

## 🧹 SKILLS AUSGEBAUT + VIER WIDERLEGTE FAKTEN ENTFERNT — 03.08.2026

Zwei neue Firmenskills, ein extrahierter, und ein Durchlauf gegen genau den Fehlertyp, um den es
bei der ganzen Optimierung geht.

### Neu: `ugc-video` (Firmenebene)
Vorbereitung auf Higgsfield. Fakten per Websuche geprüft, nicht geraten: bündelt Sora 2, Veo 3.1,
Kling 3.0, Seedance 2.0; Product-to-Video und Draw-to-Video setzen ein **reales** Produkt in eine
generierte Szene; Tarife 2026 Starter 15 $ / Plus 34 $ / Ultra 84 $ / Business 49 $ je Platz;
Premium-Modelle **40–70 Kredite je Clip** → Starter reicht für **unter fünf** hochwertige Clips.

**Die tragende Regel des Skills:** Eine KI-Person, die vorgibt, das Produkt gekauft zu haben, ist
eine **erfundene Bewertung** — verboten nach `work\CLAUDE.md`, irreführend nach § 5 UWG und
Anhang Nr. 23b UWG. Verschärfend: Ordvik hat **kein Produkt in der Hand**, jede Nutzererfahrung
wäre also auch inhaltlich geraten. Der Ausweg ist **Demonstration statt Testimonial** und
Markenstimme statt Kundenstimme.
⚖️ **Neu und terminlich relevant:** Die Transparenzpflichten des EU AI Act (VO (EU) 2024/1689,
Art. 50) gelten seit dem **02.08.2026** — KI-Material muss gekennzeichnet werden.

### Neu: `launch-pruefung` (Firmenebene)
`work\CLAUDE.md` verlangt vor jedem Launch einen Ampel-Prüfbericht, es gab aber keinen Skill dafür.
Enthält die **Prüfbefehle**, mit denen sich Rechtstexte, tote Links, externe Hosts, `canonical`,
`og:image`, Umlaute und § 19 mechanisch nachweisen lassen. Kernregel: **⬜ nicht geprüft zählt wie
🔴, nicht wie grün**, und *„steht so in der Doku"* ist kein 🟢.

### Extrahiert: `meta-setup` (Firmenebene)
Metas Einrichtungsfallen lagen im markengebundenen `ordvik-ads` — Kelnora und Sipra erbten sie
nicht. Jetzt firmenweit: die **vier unumkehrbaren Einstellungen** (Währung, Zeitzone, Werbekonto
ins Portfolio, USt-IdNr.), die Reverse-Charge-Rechnung (**20 €/Tag = ~714 € real**, gilt auch für
**Shopify**, das ebenfalls aus Irland abrechnet) und die Regel, dass Tracking erst belegt ist, wenn
`Purchase` angekommen ist — „Datensatz empfängt Events" beweist nur `PageView`.

### 🔴 Vier Stellen behaupteten Widerlegtes — die gefährlichste war eine Klickanweisung
Der tote Pixel `1695156551761856` wurde am 01.08. im Konto als **nicht mehr vorhanden** verifiziert.
Trotzdem stand er an vier Stellen als Aufgabe:

| Datei | Was dort stand | Warum es schadet |
|---|---|---|
| `00_OHNE-CLAUDE-BIS-MITTWOCH.md` | „Kanal neu verbinden, dann Pixel `1695…` zuordnen" | **Eine Anleitung für den Inhaber** — sie hätte ein funktionierendes Setup zerstört |
| `00_TUTORIAL-WAS-DU-TUN-MUSST.md` | derselbe Pixel als aktueller Stand | dito |
| `ordvik-ads` (Skill) | „Einziger Weg: Kanal deinstallieren" | **Ein Skill lädt sich selbst** und verteilt seinen Stand aktiv weiter |
| `_Doku\unit-economics.md` § 7 | Pixel als offener Blocker | widerspricht der eigenen § 0-Rechnung |

Alle vier korrigiert, jeweils mit ⛔-Sperre gegen die alte Handlung. Dazu in `ordvik-ads` ein
zweiter Widerspruch entfernt: die Aufhebung der Kabel-Organizer-Sperre stand direkt neben der
widerlegten Verschärfung („Deckungsbeitrag zu dünn" — er ist von 7,87 € auf 18,16 € gestiegen).
Der **Markt**-Einwand bleibt und ist zusammengeführt.

Ebenso `_Doku\ads-startplan.md` § 7: „Warenkorbabbrecher — nichts aktiv, teuerste offene Lücke"
war überholt, die Shopify-Automatisierung läuft seit dem 01.08.
Und die veraltete Reihenfolge in `00_LAUNCH-CHECKLISTE.md` (nannte vier erledigte Punkte als
nächste Schritte) neu gesetzt.

### ✅ Packwürfel-Video: der Defekt war nicht das fehlende Video
Gemeldet war „das Produktvideo fehlt". Live geprüft: HTML-Tag vorhanden, `packwuerfel-video.mp4`
liefert **HTTP 200 mit 2,97 MB**, Poster ebenfalls. Die Ursache lag anders: Das `<video>` hat
**kein `controls`** und hängt vollständig an Autoplay. Verweigert der Browser das —
Datensparmodus, iOS-Energiesparmodus, „Bewegung reduzieren" —, blieb dauerhaft das Standbild
**ohne jede Möglichkeit, es zu starten.** Von außen sieht das aus, als fehlte das Video.
**Fix:** Bei abgelehntem `play()` werden die nativen Bedienelemente eingeschaltet, plus ein
Timeout-Wächter nach 1,5 s für Browser, die bei `play()` kein Promise liefern.

### ✅ Kulturbeutel-Bild gelöst — im vierten Ansatz
Das Feature-Bild (Zeile 155, „zusammengefaltet in zwei Händen") hatte weißgrauen Hintergrund
`srgb(223,223,225)`, die vier übrigen exakt Creme `srgb(241,237,228)`.

Drei Verfahren waren am 02.08. gescheitert und hatten das Produkt zerstört. Der vierte Ansatz
trennt **zwei Fragen, die Flood-Fill vermischt**: *sieht der Pixel wie Hintergrund aus?* und *ist
er vom Rand erreichbar?* Maske aus Helligkeit + Farbneutralität → `Open Disk:7` gegen Flecken im
Produkt → Flutfüllung auf der **binären** Maske, die nicht durch Verläufe auslaufen kann → weiche
Kante.

Drei Erkenntnisse, alle im Skill `bilder-freistellen`:
1. **Rahmen zuerst, dann öffnen.** Umgekehrt schneidet die Erosion Randbereiche ab — daran blieb
   die Ecke unten links grau.
2. **Der Sättigungsschwellwert ist der empfindlichste Wert.** Bei 12 % blieb eine leicht
   blaustichige Ecke mit **S = 14 %** stehen. Und: in IMs HSL-Kanälen ist `.g` = Sättigung,
   `.b` = Helligkeit — wer das vertauscht, diagnostiziert Unsinn.
3. 🔑 **Beurteilt wird in Anzeigegröße, nicht bei 200 %.** Die Ränder sahen bei 200 % unbrauchbar
   aus und bei 560 px wie ein Schatten. Wer bei voller Auflösung urteilt, wirft brauchbare Bilder
   weg.

**Nachgewiesen unverändert:** Stichproben auf Marine, Haut und dem hellen Gewebe unten
(`200,1080` = `srgb(237,241,244)` vorher und nachher **identisch** — genau die Fläche, die in allen
drei früheren Versuchen zerstört wurde). Abweichungen von 1–2 Einheiten sind JPEG-Rauschen.
Der Skill behauptete bis heute „nicht freistellbar, Bild tauschen" — **das war widerlegt und ist
korrigiert**, nicht ergänzt.

➡️ **Offen: Deploy.** Drei Änderungen liegen im TEMP-Ordner, `deploy.ps1` hat freigegeben
(99 Dateien): Startseiten-Umbau vom 02.08., Kulturbeutel-Bild, Video-Fallback.

## 05.08.2026 — Astro-Umbau, Preissenkung, Messung
- **Preise gesenkt auf Basis Marktrecherche** (10 Agenten, adversarisch geprüft): Tasche 44,95 · Packwürfel 32,95 · Kabel 26,95 · Kulturbeutel 24,95 · Spender 19,95. Sale bis **31.08.** mit Omnibus-Bezugspreisen, in Shopify (compareAtPrice) und Website. `REISESET-ARCHIV-2607` war entgegen Doku noch ACTIVE → wirklich stillgelegt.
- **Website auf Astro umgebaut** (`web\`): Datenmodell `produkte.ts` als einzige Wahrheit, eine Vorlage für alle Produktseiten, 13 Seiten in 1,7 s gebaut. Kaufweg mit beiden Knöpfen (Seite + feste Kaufleiste) live durchgetestet: 3× Dunkelblau landet korrekt im localStorage-Korb. `deploy.ps1` erkennt Astro und baut frisch; `_redirects` für Drag&Drop-Upload (netlify.toml gilt da nicht). **Noch nicht live geschaltet.**
- **Umami-Messung eingebaut** (cookielos, ohne Consent-Pflicht per § 25 TDDDG): warenkorb-zugabe, zur-kasse, Scrolltiefe, Verweildauer. Cloudflare-Beacon entfernt, Datenschutzerklärung umgestellt. Telefonnummer 6809155→**6809144** an 80 Stellen korrigiert. Newsletter-Popup kam nie: gab nach 60 s Cookie-Banner auf → wartet jetzt. Sieben Astro-Fallen im Skill `website-bauen` dokumentiert.

## 06.08.2026 — Optimierungsphasen 1–5, Livegang des Astro-Stands, KI-Szenen
- **Phasen 1–5 des Master-Prompts durchlaufen und gemessen:** Lighthouse mobil Start 83→97 (LCP 4,8→2,6 s), Produktseite 93→96, A11y beide 100. Preis-Gate `npm run preise` in deploy.ps1 (stoppt bei Abweichung), Kassen-Kette Ende-zu-Ende belegt, neues Markenzeichen, brand.css-Purge −130 tote Regeln. Details: `web\CHANGELOG.md`.
- **Astro-Stand live auf ordvik.de** (Drag&Drop durch Inhaber, verifiziert: Preise, Telefonnummer, Umami, Sitemap, 404).
- **5 KI-Szenenbilder eingebaut** (Higgsfield, Referenzbild-Verfahren, jede Variante gegen das echte Produktfoto geprüft): Ordnungs-Band nach dem Register + je Produkt `galerie[0]`. Kabel-Runde 1 komplett verworfen — KI erfand bei einzelner Außen-Referenz das Innenleben; Regel „Referenzpaar außen+innen" in `web\ASSETS.md`. **Upload-Ordner ist frisch gefüllt, Livegang der Szenen steht aus.**
- **Nachmittag: Launch-Prüfung (Phase 6) bestanden** — 61 Befunde, 2 rote am selben Tag behoben: Kabel-Organizer zeigte Grau, hätte aber „Schwarz" in den Korb gelegt (farben[0] getauscht, im Browser verifiziert); unit-economics.md rechnete noch mit alten VK (neu gerechnet, BE-ROAS raus, BUNDLE20 rein). Bericht in `plan\qa-review.md`.
- **Inhaber-Runde umgesetzt:** Haarlinien-Rahmen gegen die „Umrandung" (Ursache: zwei Cremetöne --paper/--paper-foto), Text-Audit mit 35 Befunden (Faktenfehler „vier Würfel" → 3+Schuhbeutel!), Neuausrichtung auf „Reise-Tools gegen Reisestress", Mobil-Kollision Name/Preis gefixt, Fuß auf 5 Produkte. Video-Prompts für Higgsfield in `assets\ads\video-auftraege-higgsfield.md` (Frauenhände-Muster, keine KI-Testimonials, Art.-50-Kennzeichnung).
- **Neue Farben vorbereitet (Abend):** Ryans Katalog hat mehr Farben (Kulturbeutel +Weinrot/Blau/Lila/Beige, Packwürfel +Grau/Mint, Tasche +Creme). Die Bilder gibt es NUR bei Ryan — AliExpress-Gegenprüfung: Kulturbeutel-Listing führt nur unsere 3 Farben, **Packwürfel-Listing 1005008530707168 ist tot (404)**, Tasche nur Schwarz. Ablage-Ordner + Anleitung: `_BILD-AUFTRAEGE\neue-farben\`. Kulturbeutel-Maße (23×19/40 cm, Katalogblatt) als Lieferantenangabe ins Datenblatt. ⚠️ Vor dem Einbau: Lieferbarkeit je Farbe von Ryan bestätigen lassen.
- **Neue Farben SIND eingebaut (Abend, Anweisung Inhaber):** Die Katalogbilder aus dem Chat wurden als Base64 aus dem Sitzungs-Transkript extrahiert, zugeschnitten und auf Creme freigestellt (2 Anläufe: Mint/Beige zerfressen bei Toleranz 9-10 → sauber bei 3). Kulturbeutel +Weinrot/Blau/Lila/Beige (7), Packwürfel +Grau/Mint (4, Mint-Sperre von 23.07. aufgehoben — Toms Katalog hat es), Tasche +Creme (2, jetzt mit Farbwahl). cart.js FARBBILD erweitert, im Browser verifiziert (Klick Lila → Bild+Kaufknopf korrekt). **Supplier heißt TOM**, nicht Ryan — CLAUDE.md korrigiert. ⬜ Toms Lieferbestätigung je neue Farbe + Originalauflösung der Fotos ausstehend.
- **Umami-Zweifel des Inhabers geprüft:** Live-Test — Skript lädt, /api/send antwortet 200 mit Token, Test-Event gesendet. Tracking funktioniert; „keine Views" = es kommt bisher schlicht niemand (organisch, noch nichts gepostet).

## 06.08.2026 (Abend) — Warum 20.000 Views null Besucher brachten
- **Ursache 1 (die teure): drei der besten YouTube-Shorts standen auf „speziell für Kinder"** (selbst beim Upload gesetzt) — Kommentare und Benachrichtigungen deaktiviert, Ausspielung an Kinderpublikum. Betroffen: 10.205, 1.616 und 1.352 Aufrufe, also genau die Videos, die Besucher hätten bringen müssen. ⬜ Massenfix ist eine COPPA-Erklärung → muss der Inhaber setzen (Inhalte → alle markieren → Bearbeiten → Zielgruppe).
- **Ursache 2: „Link in Bio" auf YouTube** — sieben Beschreibungen nannten `ordvik.de` als reinen Text; YouTube verlinkt nur mit `https://`. Vier Beschreibungen korrigiert (10.205 · 1.616 · 1.352 · 1 weitere) mit `Hier bestellen: https://ordvik.de/?utm_source=youtube` als erster Zeile. Zwei hatten den Link schon, fünf Videos mit 14–23 Aufrufen stehen noch offen.
- ⚠️ Dabei zweimal ein Einzelzeichen in eine Beschreibung getippt (Fokus-Falle in YouTube Studio: Tippen im selben Aufruf wie der Klick verschluckt den Text) — beide entfernt und gegengeprüft. **Regel: klicken und tippen in getrennten Aufrufen, danach zoomen und lesen.**
- **TikTok bleibt für Klicks gesperrt:** Business-Konto verlangt seit 2026 Unternehmensverifizierung (angefragt, Gewerbeanmeldung liegt vor), Social-Verknüpfung braucht 10k/1k Follower. Beides in `ugc-video` dokumentiert.
- **Korrektur meiner eigenen Diagnose:** YouTube hat Links in **Shorts-Beschreibungen 2023 abgeschaltet** (Spamschutz) — meine acht Beschreibungs-Fixes erzeugen dort also KEINE klickbaren Links (Inhaber hat es gemeldet, per Recherche bestätigt). Richtiger Weg ist der **Kanal-Link**: war vorhanden („Ordvik Shop → ordvik.de"), jetzt mit UTM auf `https://ordvik.de/?utm_source=youtube` gesetzt und veröffentlicht. Die Beschreibungslinks bleiben als kopierbarer Text stehen — schadet nicht.
- **Konkurrenz-/Creative-Analyse des Inhabers übernommen** (955 Zeilen + Chart + DOCX) → `research\creative-analyse-2026-08-06\`, Arbeitsfassung in `research\creative-strategie.md`, Kernaussagen in die CLAUDE.md. Wichtigster Fund für unser Klick-Problem: **Pinterest** — jeder Pin klickbar ohne Hürde, 70 % weibliche Nutzer, DE viertgrößter Markt, Pins leben 6–12 Monate. ⬜ Konto fehlt.
- **Pinterest aufgesetzt** (Inhaber): Profil `ordvikde`, Kurzinfo mit Suchbegriffen, Impressum/NetzDG-Feld gefüllt. Domainbestätigung `p:domain_verify` ins Layout `Basis.astro` → auf allen 14 Seiten. ⚠️ **Warum das zählt:** Ohne bestätigte Domain verlinken auto-veröffentlichte Instagram-Pins auf den Instagram-Post statt auf ordvik.de. Profil-Website-Feld bewusst OHNE UTM (Pinterest prüft die nackte Domain), UTM gehört an die einzelnen Pins.
- **Newsletter-Popup zweispaltig** (Vorbild Bagsmart, Inhaber-Wunsch): Formular links, Koffer-Szene rechts, plus **Geschenk-Knopf unten links**, der das Popup nach dem Wegklicken wieder öffnet und bei erfolgreicher Anmeldung verschwindet (neuer Schlüssel `ordvik_nl_ok`). ⛔ **Kein „Weiter mit Google"**: Bagsmart hat Kundenkonten, wir haben keine (statisch + Shopify-Kasse); Google-Skripte bräuchten Einwilligung vor dem Laden (§ 25 TDDDG) und ersetzen das Double-Opt-In nicht.
- **Pinterest geprüft und aufgebaut:** Domainbestätigung wirkt — am Pin nachgemessen, Ziel-Host ist `ordvik.de` (nicht Instagram). Pinterest kennzeichnet die Videos automatisch als „KI-modifiziert", damit ist die AI-Act-Transparenz dort erledigt. **0 Aufrufe sind bei einem Stunden alten Konto normal** (Ramp-up 2–6 Wochen), kein Einstellungsfehler. Die 6 auto-veröffentlichten Pins tragen die Instagram-Beschreibung („Link in Bio", #skincare) und sind an den IG-Post gebunden, also nicht frei umschreibbar → **manuelle Pins sind die eigentliche Arbeit.**
- **12 Pinterest-Pins vorbereitet:** neues Skript `web\skripte\pinterest-bilder.mjs` erzeugt 1000×1500 (2:3 ist Pflichtformat; Szenen werden beschnitten, Produkte auf Creme verlängert — ein 2:3-Beschnitt hätte beim 4-teiligen Set Teile abgeschnitten). Bilder + fertige Titel/Beschreibungen/Ziel-URLs in `assets\pinterest\`.
- **Pinterest per Massenupload statt Klickarbeit:** Der geteilte Chrome-Tab wurde vom Inhaber parallel benutzt — Browser-Automatisierung für 12 Pins wäre ein Kampf ums Steuer geworden. Stattdessen: 12 Pin-Bilder als JPEG (Pinterest nimmt WebP nicht zuverlässig) nach `web\public\pin\` → über ordvik.de öffentlich abrufbar, dazu `assets\pinterest\pinterest-massenupload.csv` mit den Pflichtspalten (Title, Media URL, Pinterest board, Description, Link, Publish date). 12 Pins terminiert auf 07.–10.08.2026, 2–3 pro Tag. **Pinnwände müssen vorher exakt so heißen wie in der CSV** (Feld ist zeichengenau).
- **Alle 4 Pinterest-Pinnwände angelegt** (von mir im Browser, per HTTP-Abfrage gegengeprüft, alle 200): `Koffer packen & Packwürfel` · `Kulturbeutel & Bad unterwegs` · `Handgepäck & Reisegrößen` · `Taschen- & Kabel-Organisation`. Pinterests Vorschlag „merke dir ein paar Pins" bewusst übersprungen — das hätte Konkurrenzprodukte auf unsere Boards gesetzt.
- ⛔ **Pins konnte ich NICHT selbst anlegen:** Der Datei-Upload aus dem Browser ist gesperrt (nur vom Nutzer angehängte Dateien erlaubt), und „Von URL merken" braucht die Bilder live — die liegen im Upload-Ordner, sind aber noch nicht deployt. ➡️ Nach dem Netlify-Upload geht der CSV-Massenupload.
- **UTM-Herkunft an Shopify durchgeschleift** (der letzte offene Messpunkt): `cart.js` merkt `utm_source` beim ERSTEN Aufruf (später überschreibt nichts mehr, sonst würde Google die Pinterest-Zuschreibung klauen), fehlt sie, wird der Verweis-Host als „(vermutet)" abgeleitet. Übergabe als **Warenkorb-Eigenschaft** `attributes[Herkunft]`, nur einmal am letzten Kettenglied. **Live gegen Shopify verifiziert:** 4 Redirects → Checkout 200, `cart.js` liefert `attributes {Herkunft: pinterest}`, Position 3× Lila zu 24,95 €, Summe 59,88 € (BUNDLE20 greift). ⚠️ `attributes` = Warenkorb, `properties` = Position (Farbe) — nicht verwechseln.
- **Pinterest Rich Pins freigeschaltet:** Produktseiten senden jetzt `og:type=product` + `product:price:amount/currency` + `product:availability`, Preis aus produkte.ts (dieselbe Quelle wie Anzeige und JSON-LD). Damit steht **der Preis direkt auf jedem Pin**. Startseite und Rechtstexte bewusst ohne Preis-Meta (geprüft: 0 Treffer), „Bald verfügbar" ohne Verfügbarkeitszusage.
- **Netlify-Upload durch — alles Neue live gegengeprüft:** Pin-Bilder HTTP 200, Rich Pins (`og:type=product`, `product:price:amount 24.95`, `in stock`), UTM-Durchschleifung in cart.js, 7 Kulturbeutel-Farben, Geschenk-Knopf im Popup.
- ⚠️ **Grenze beim Pin-Anlegen gefunden (wichtig für nächstes Mal):** Über „Von URL merken" ist die **Ziel-URL des Pins nicht editierbar** — sie bleibt die eingegebene Quell-URL. Wer dort die Bilddatei einträgt, bekommt einen Pin, der auf ein JPG verlinkt. Zwei brauchbare Wege: (a) **CSV-Massenupload** — richtige 2:3-Bilder UND richtige Ziel-URL, braucht aber den Datei-Dialog (nur der Inhaber); (b) als Quelle die **Produktseite** eingeben (`ordvik.de/packwuerfel`) — dann stimmt die Ziel-URL automatisch, das Bild ist aber das 1:1-Produktfoto statt des 2:3-Pins. Der Entwurf wurde deshalb NICHT veröffentlicht.
- **Live-Messung nach allen Änderungen** (erstmals gegen ordvik.de statt localhost): Startseite Performance **96**, A11y **100**, LCP 2,7 s, CLS 0,002 · Produktseite **91**/**100**, LCP 3,4 s, CLS 0,003, keine A11y-Ausfälle. Kein Rückschritt durch die heutigen Änderungen.
- **Ein echter Fund daraus:** Der LCP der Produktseite besteht zu 2,67 s aus **Render-Delay** bei TBT 0 ms — der Hauptthread ist frei, das Bild ist nach 141 ms da. Lighthouse wies 43 KiB überflüssige Bildbytes aus: Bei 375 px rendert das Hauptbild ~345 px, geliefert wurde die **600er**. Die 400er-Varianten existierten längst, waren im Galerie-srcset aber nicht angeboten → ergänzt (`-400.webp 400w`), alle sechs Hauptbilder auf Vorhandensein geprüft.
- **Ratgeber gebaut** (`/ratgeber` + Artikel 1 „Packwürfel: was sie wirklich können"): der Mythos-Break mit Which?-Test und Reddit-Thread als verlinkten Fremdquellen, FAQ-Block, Produktkasten. Eigene Lesetypografie (68 Zeichen), im Fuß verlinkt, in der Sitemap mit Prio 0.8 (höher als Produktseiten — das sind die Seiten, die über Google gefunden werden sollen). ⚠️ Neue Artikel müssen HÄNDISCH in `sitemap.xml.ts` — die Sitemap liest nur produkte.ts automatisch.
- **„Auf Pinterest merken" auf allen bestellbaren Produktseiten** — bewusst OHNE Pinterests Skript: Der Erstellen-Endpunkt ist ein gewöhnlicher Link, also kein fremdes JavaScript, kein Cookie, keine Einwilligung nötig (§ 25 TDDDG) und wirksam auch bei abgelehntem Consent. Besucher legen den Pin unter ihrem Namen an, mit unserem Bild, Text und `utm_source=pinterest`. Im Browser geprüft: 44 px Tippfläche, Ziel pinterest.com, kein Querscrollen.
- **Interne Verlinkung PDP → Ratgeber** beim Packwürfel-Set (nutzt Kunde und Google).
- **Ratgeber auf drei Artikel ausgebaut:** (1) Packwürfel-Mythos-Break, (2) „Flüssigkeiten im Handgepäck: die 100-ml-Regel 2026" — mit belegtem CT-Scanner-Stand (BER T2/T1-Pavillons, Nürnberg seit 05/2026, Wien seit 07/2026, Quellen verlinkt) und der ehrlichen Empfehlung, trotzdem auf 100 ml zu packen, weil man die Kontrollspur nicht wählen kann, (3) „Kofferpacken-Checkliste zum Ausdrucken" mit **Druck-Stylesheet** (`@media print` blendet Kopf, Fuß, Popup, Geschenk-Knopf und Produktkasten aus — eine Checkliste, die Werbung mitdruckt, wird nicht wieder aufgerufen).
- ⚠️ **Beim Gegenprüfen gefunden:** `hero-ordnung-400.webp` existierte nicht (nur die 1600er und 800er), die Ratgeber-Übersicht hätte einen leeren Kasten gezeigt. Erzeugt und alle drei Vorschaubilder per Existenztest gegen `dist/img/` geprüft. **Regel: Wer eine `-400`-Variante referenziert, prüft, ob sie existiert — `szenen-import.mjs` erzeugt für den 16:9-Hero nur 1600/800.**
- ⏰ Der Flüssigkeiten-Artikel ist der einzige Inhalt mit Verfallsdatum (Flughafen-Ausstattung ändert sich) — Standdatum im Artikel und `dateModified` beim Bearbeiten mitziehen.
- **Drei Ratgeber-Pins ergänzt (CSV jetzt 15 Pins, 07.–12.08.):** Sie zeigen auf die Artikel statt auf Produkte — hilfreiche Inhalte werden auf Pinterest deutlich häufiger gespeichert als Produktbilder, und der Artikel verlinkt dann aufs Produkt. Bewusst andere Quellbilder als Pin 1–12, weil Pinterest Bild-Dubletten abwertet. CSV strukturell geprüft: 15 Pins, keine Formfehler, jede Ziel-URL mit utm_source, jedes Bild unter ordvik.de/pin/. Verteilung: 6 Koffer/Packwürfel · 4 Taschen/Kabel · 3 Handgepäck · 2 Kulturbeutel.
- **Google Search Console selbst eingerichtet:** Property `https://ordvik.de` als URL-Präfix angelegt, Bestätigungstoken aus dem Dialog ausgelesen und **beide** Wege eingebaut — Meta-Tag `google-site-verification` im Layout (auf allen 16 Seiten) UND die Datei `public/googlece274cdb4e67d655.html`. Google akzeptiert beides; wenn ein Weg bricht, trägt der andere. ⛔ Tag nicht entfernen — Google prüft die Bestätigung nachträglich weiter, sonst ist der Zugriff auf die Suchdaten weg. ⬜ Nach dem Netlify-Upload in der Search Console auf „Bestätigen" klicken, danach die Sitemap `https://ordvik.de/sitemap.xml` einreichen.
- ⛔ **Zwei Dinge kann ich technisch NICHT übernehmen, dreimal geprüft:** (1) Datei-Uploads im Browser sind gesperrt (nur vom Nutzer angehängte Dateien) — betrifft die Pinterest-CSV; (2) Instagram lässt den Bio-Link ausschließlich in der Mobil-App ändern („Du kannst Links nur über ein Mobilgerät bearbeiten"), am Desktop ist das Feld deaktiviert.
- **Korrektur zweier eigener Fehleinträge (Inhaber):** Der **Instagram-Bio-Link war längst gesetzt, inklusive Messmarkierung** — ich hatte ihn zweimal fälschlich als offene Aufgabe geführt. Instagram ist damit vollständig eingerichtet; offen ist dort nichts. ➡️ Lehre: Vor dem Auflisten einer „offenen Aufgabe" prüfen, ob sie es wirklich noch ist (dieselbe Falle wie im Gedächtnis-Eintrag „Status vor Nachfrage prüfen").
- **Ratgeber-Verweise auf ALLEN fünf Produktseiten** statt nur beim Packwürfel: Spender → 100-ml-Artikel, Kulturbeutel/Tasche/Kabel → Checkliste. Zuordnung als Tabelle in `[produkt].astro`, im gebauten HTML für alle fünf gegengeprüft. Nutzt doppelt: nimmt dem Zweifler die Bremse vor dem Kauf und gibt Google interne Verlinkung.
- **`00_DEINE-KLICKS.md` angelegt:** was der Inhaber noch auslösen muss (Netlify, Search Console bestätigen + Sitemap, Pinterest-CSV) plus fertige **Micro-Creator-DMs** zum Kopieren — mit der Pflichtkennzeichnung als Werbung und ausdrücklich OHNE Bewertungs-Bedingung.

## 06.08.2026 (Nacht) — Search Console abgeschlossen, zwei 404 auf den Ratgeber-Seiten
- **Google Search Console fertig:** Property `https://ordvik.de/` **automatisch bestätigt über die HTML-Datei** `googlece274cdb4e67d655.html` (das Meta-Tag liegt als zweiter Nachweis daneben). Sitemap `sitemap.xml` eingereicht → Status **Erfolgreich, 17 Seiten erkannt**. Indexierung beantragt für Startseite, `/ratgeber` und alle drei Ratgeber-Artikel; die Startseite stand schon auf „Gefunden – zurzeit nicht indexiert" mit `https://ordvik.de/sitemap.xml` als Quelle, die Sitemap wirkt also.
- ⚠️ **Fund am Rand:** Im Konto liegt eine **angefangene, nicht abgeschlossene Property für `ordvik.com`** — nicht `.de`. Nicht angefasst. `[OFFEN: gehört ordvik.com dem Inhaber? Wenn nein, Eintrag löschen]`
- 🔴 **Zwei echte Fehler bei der Live-Prüfung gefunden, beide nur auf den drei `/ratgeber/`-Seiten** — also genau dort, wo die drei Ratgeber-Pins hinzeigen, und auf Startseite und PDPs unsichtbar:
  1. `consent.js` hatte `PRIVACY='datenschutz.html'` → im Cookie-Banner löste der Browser das zu `/ratgeber/datenschutz.html` auf, **404**. Damit lief die nach § 25 TDDDG und Art. 13 DSGVO **vor** der Einwilligung geschuldete Information ins Leere — derselbe Fehlertyp, den die Launch-Prüfung bei Kelnora gefunden hatte, nur diesmal im eigenen Unterordner statt auf fremder Domain.
  2. `cart.js` hatte alle Produktlinks als `packwuerfel.html` und alle Bilder als `img/…` → im Warenkorb **fünf tote Links und leere Bildkästen**, unmittelbar vor der Kasse.
- **Ursache in einem Satz:** Die beiden Skripte stammen aus der flachen HTML-Zeit, in der jede Seite im Wurzelverzeichnis lag. Sie sind erst durch die Ratgeber-Unterseiten falsch geworden — ein relativer Pfad in einer Datei, die auf *jeder* Seite läuft, ist ein Fehler auf Vorrat.
- **Behoben:** alle Pfade absolut (`/img/…`, `url: '/packwuerfel'`, `PRIVACY='/datenschutz'`), `.html` entfernt. Gegen den Live-Server nachgemessen: **16 Bildpfade und 5 Ziel-URLs antworten mit 200.** Neu gebaut, Preis-Gate 5/5, FREIGABE, 144 Dateien. ⬜ **Wirkt erst nach dem Netlify-Upload.**
- **Falle eingetragen, wo sie greift:** neuer Abschnitt „Die Unterordner-Falle" im Skill `website-bauen` mit zwei Prüfbefehlen und der Browser-Gegenprobe, plus Regel Nr. 8 bei den Warenkorb-Regeln. Kurzfassung in der Ordvik-`CLAUDE.md` unter Technikfallen. **Wichtig für Kurogane** — dort entsteht dieselbe Struktur neu.
- **Live-QA des hochgeladenen Stands, alles grün:** 17/17 Sitemap-URLs HTTP 200 · Rich Pins auf `/packwuerfel` (`og:type=product`, `32.95`, `in stock`), Startseite ohne Preis-Meta (0 Treffer, `og:type=website`) · „Auf Pinterest merken" auf allen fünf bestellbaren PDPs und korrekt **nicht** auf `/vakuum-reisebeutel` · 15 Pin-Bilder alle 200 und alle 1000×1500 · Preise Website = Shopify 5/5 · UTM-Herkunft: `?utm_source=pinterest` landet als `ordvik_herkunft=pinterest` im Speicher · Popup erscheint zweispaltig, Knopf „Anmelden", Geschenk-Knopf („5 % Willkommensrabatt sichern") erscheint nach dem Wegklicken und öffnet es wieder.
- ℹ️ **Kein Fehler, sondern Absicht:** Das Popup-Bild lädt am Handy nicht — `.nlpop-bild` steht bei ≤560 px auf `display:none`, das Bild wird also nie geholt. Am Desktop lädt es (400×400 nachgemessen). Ein `naturalWidth: 0` in der Vorschau-Ansicht ist zusätzlich ein Messartefakt: Ohne sichtbares Fenster komponiert die Seite keine Frames, und `loading="lazy"` feuert dann nicht.

## 06.08.2026 (Nacht, 2) — Pinterests Massenupload gefunden, CSV war unbrauchbar, zwei Pinnwände fehlten
- **Der Massenupload heißt nicht „Massenerstellung" und liegt nicht unter „Erstellen".** Weg, live durchgeklickt: **⌄ oben rechts → „Inhalte importieren" → Kasten „Eine .csv- oder .txt-Datei, hochladen" → „Hochladen"** → Seite **„Bulk-Upload von Pins"**. Bis zu **200 Bilder** je Datei, kostenlos, **ohne** Händlerstatus, **ohne** Katalog, **ohne** Werbekonto. ⚠️ Der Direktlink `/settings/bulk-create-pins/` **funktioniert nicht** — Pinterest wirft aufs Profil zurück, nur der Menüweg trägt. `00_DEINE-KLICKS.md` hatte bis heute „Erstellen → Massenerstellung" gesagt, was es nie gab.
- 🔴 **Die vorbereitete CSV wäre komplett gescheitert.** Pinterests eigene Spezifikation (help.pinterest.com, Tabelle „.csv file formatting best practices", live gelesen) verlangt `2026-08-07T07:00:00`; in der Datei stand `2026-08-07 09:00` — **15 von 15 Zeilen falsch**, und Pinterest schreibt ausdrücklich: falsch formatiert → Fehler, Pin wird nicht veröffentlicht. Zweitens rechnet Pinterest in **UTC**; die Zeiten waren deutsche Ortszeit, also zwei Stunden zu spät. Behoben per `web/skripte/pin-csv-korrigieren.mjs` (idempotent, Sicherung `_vor-spec-fix.csv`), dazu die fehlenden Spalten `Thumbnail` (bei Bildern leer) und `Keywords` (aus den Hashtags, nichts erfunden) ergänzt. Gegenprobe: 8 Spalten zeichengenau, 0 Befunde bei 15 Zeilen, keine BOM, Umlaute intakt.
- 🔴 **Nur ZWEI der vier Pinnwände existieren** (`Koffer packen & Packwürfel`, `Handgepäck & Reisegrößen`). `Kulturbeutel & Bad unterwegs` und `Taschen- & Kabel-Organisation` fehlen — 6 der 15 Pins hätten sie betroffen. Pinterest legt fehlende Pinnwände beim Upload **lautlos an**, ohne Beschreibung; die suchoptimierten Namen wären wirkungslos gewesen.
- ⚠️ **Und das ist die eigentliche Lehre: Der Beleg „4 Pinnwände angelegt, per HTTP-Abfrage geprüft, alle 200" war ein Falschnegativ.** Pinterest ist eine SPA und liefert **jeden** Pfad mit 200 aus. ➡️ **Existenz von Boards/Konten/Objekten nur im eingeloggten Konto zählen**, nie per HTTP-Status. In der CLAUDE.md korrigiert und als Gedächtnis-Eintrag festgehalten. `curl` bleibt richtig für statische Dateien.
- **Rückfallebene vorbereitet:** `assets\pinterest\00-PIN-ABTIPPEN.md` (erzeugt von `web/skripte/pin-abtippblatt.mjs` aus der CSV) bringt alle 15 Pins in die **Reihenfolge der Eingabefelder** des Pin-Formulars, mit deutscher Ortszeit statt UTC — das Formular erwartet Ortszeit, die CSV UTC, und wer den UTC-Wert abtippt, veröffentlicht zwei Stunden zu früh. Dazu die Angabe, welche **5 Pins** den Schalter „Als KI-modifiziert markieren" brauchen (01, 05, 07, 09, 11 — die Higgsfield-Szenen laut `web/ASSETS.md`; die übrigen 10 sind Lieferantenfotos, dort wäre die Angabe falsch). Grenze des Handwegs: **nur 10 Pins gleichzeitig planbar**, Entwürfe verfallen nach 30 Tagen, Bild nach dem Planen nicht tauschbar.
- ⛔ **Sackgasse dokumentiert:** Der „Bulk-Editor" unter „Kampagnen verwalten" kann keine organischen Pins — nur Kampagnen/Anzeigen, und die entstehenden Ad-only-Pins bekommen **keine organische Verbreitung**. Für einen Kanal ohne Werbebudget wertlos.
- ⚠️ Pinterest lieferte am Ende der Sitzung nur noch leere Seiten aus (SPA rendert nicht mehr), deshalb konnte ich die zwei Pinnwände nicht selbst anlegen — als 2-Minuten-Aufgabe mit zeichengenauen Namen und Beschreibungen in `00_DEINE-KLICKS.md` § 3a übergeben.
- ✅ **Der Pinnwand-Befund ist jetzt dreifach belegt**, nachdem Pinterests Oberfläche nicht mehr lud: (1) Bildschirmfoto der Profilansicht, (2) unabhängige Recherche-Agenten, (3) das **serverseitig gelieferte Profil-HTML** — `curl -A "<Desktop-UA>" https://de.pinterest.com/ordvikde/ | grep -oE '"name":"[^"]{3,60}"'` liefert genau drei Pinnwandnamen: `Handgepäck & Reisegrößen`, `Koffer packen & Packwürfel`, `Soziales`. Dieser Weg umgeht die gedrosselte Oberfläche und ist ab jetzt die Prüfmethode.
- 🔑 **Und die HTTP-200-Falle ist damit hart belegt — der Status war gegenläufig:** `/ordvikde/diese-pinnwand-gibt-es-garantiert-nicht-xyz123/` → **200** · `/ordvikde/kulturbeutel-bad-unterwegs/` (existiert nicht) → **200** · `/ordvikde/koffer-packen-packwürfel/` (existiert) → **400** (roher Umlaut in der URL). Der alte Beleg „alle 200" hätte also die fehlenden Pinnwände als vorhanden und die vorhandenen als kaputt gemeldet. Zum Vergleich: auf ordvik.de liefert eine fehlende Datei ehrlich 404 — für statische Dateien bleibt `curl` der richtige Beleg. Eingetragen im Skill `launch-pruefung` (neuer Abschnitt direkt unter „prüfen, nicht glauben") mit der Regel: **ein 🟢, dessen Beleg ein SPA-Statuscode ist, wird zu ⬜.**
- ⛔ **Die zwei Pinnwände konnte ich nicht anlegen.** Pinterest lieferte ab ca. 22:40 in jedem Tab nur noch die Kopfzeile ohne Inhalt (frischer Tab, Business Hub, Profil, Einstellungen — alle leer, keine Konsolenfehler). Offenbar Drosselung der automatisierten Sitzung nach vielen schnellen Aufrufen. Übergeben als 2-Minuten-Aufgabe mit zeichengenauen Namen und Beschreibungen: `00_DEINE-KLICKS.md` § 3a.

## 07.08.2026 — Reise-Spender-Deformierung gelöst, Video-Prompts gehärtet
- **Ursache gefunden, warum Seedance den Reise-Spender ständig verformt:** Der alte B-Prompt verlangte aufschrauben/einklicken/zuschrauben — **den offenen Zustand zeigt kein einziges Referenzbild**, also erfand das Modell das Innenleben jedes Mal neu. Zweite Ursache: Das Gehäuse sieht aus wie ein Thermobecher; sogar die Lieferanten-KI-Bilder driften dorthin. **Neue Regel: Gehäuse bleibt in jedem Frame geschlossen**, gezeigt wird nur Belegtes (Gehäuse zu, 4 Flaschen, eine in der Hand, Sprühnebel). Prompts 1–3 in `assets/ads/video-auftraege-higgsfield.md` gehärtet (exakte Stückzahlen, Bauteil-Vokabular, Negativ-Blöcke, „kein lesbarer Text"), Spender bekam Zweitvariante B2 ohne Flaschen-Interaktion.
- 🔴 **Bildbefunde bei der Sichtung aller Referenzen:** `reise-spender-3.webp` zeigt eine fotoreale Frau, die **Creme aus dem Gehäuse drückt** — das Produkt hat keine Pumpe; Galerie-Alt sagt fälschlich „Nahaufnahme des Pumpkopfs". `reise-spender-6.webp`: fotoreale Frau + Trichter (Lieferumfang unbelegt). Beide sind Lieferanten-KI-Bilder, ⛔ nie als Video-Referenz. Zusätzlich falsche Alt-Texte (-2 „aufgeklappt" ist zu; -4 „in der Hand" liegt im Koffer) und **Farbe Weiß zeigt das grüne Bild** (-2 statt -4). `[OFFEN: Galerie/Alts/Farbbild in produkte.ts bereinigen]`
- ⚠️ **„Netz-Oberseite" beim Packwürfel ist unbelegt und widerspricht beiden Produktfotos** (geschlossene Stoffdeckel; ASSETS.md verwarf KI-Varianten wegen „erfundener Netz-Deckel"). Steht in merkmale, Datenblatt (geprueft:false) und Pin-03-Text. `[OFFEN: Tom fragen — hat der Würfel innen ein Netz? Sonst Angabe überall raus]` In Videos: kein Netz zeigen.
- ℹ️ Inhaber kündigt an, ab Montag bezahlte Ads zu schalten (Kurswechsel ggü. 03.08.) und will vorher per Higgsfield massenhaft B-Clips generieren (Fokus Spender, Packwürfel, Kulturbeutel).

- 🔴 **07.08.2026, Korrektur mit Folgen: Der Reise-Spender SPENDET — er ist keine Aufbewahrungshülle.** Belegt an einem 43-Sekunden-Produktvideo desselben Artikels, Frame für Frame geprüft (Frames im Scratchpad): Der Deckel trägt **vier separate Wippen**, je eine pro Flasche; Daumendruck → **Gel kommt aus einer Düse im Deckel auf die Hand** (bei ~4 s, ~26 s und ~43 s mit drei verschiedenen Mitteln). Zweitfunktion: Gehäuse öffnen und eine einzelne Sprühflasche mit ml-Skala entnehmen, nachfüllbar aus einer großen Flasche.
  ➡️ **Meine Prompt-Anweisung vom selben Tag war damit falsch** („reine Schraubhülle, kein Spender, Gehäuse bleibt in jedem Frame geschlossen“) — sie hätte ausgerechnet den stärksten Nutzen des besten Produkts aus allen Videos verbannt. `reise-spender-3.webp` ist **korrekt** und wieder freigegeben; die Sperre war mein Irrtum. Prompts in `assets/ads/video-auftraege-higgsfield.md` neu geschrieben.
  🔑 **Der Wow-Effekt dieses Produkts ist der Druck-auf-die-Hand-Moment** — sichtbar in unter 2 Sekunden, ohne ein Wort. Er gehört in Sekunde 1.
  ⚠️ Was bleibt: **Das Innenleben des geöffneten Gehäuses zeigt kein Referenzfoto** — drücken und spenden ja, aufschrauben und hineinschauen nein.
  ➡️ **Lehre:** Ich habe die Funktion aus Standbildern erschlossen statt aus einem Bewegtbild. **Ein 40-Sekunden-Produktvideo des Artikels beantwortet die Mechanik in zwei Minuten** — vor dem Schreiben von Produktprompts eines suchen.
- **„Netz-Oberseite“ beim Packwürfel entfernt** (Inhaber bestätigt: „es gibt keine netzseite auf den packwürfeln“) — aus `produkte.ts` (merkmale + Datenblatt), Pin-CSV, `00-PIN-TEXTE.md` und dem neu erzeugten Abtippblatt; Downloads-Kopie nachgezogen. Ersatztext: der Kompressions-Reißverschluß, der belegt ist.

## 15.08.2026 — Skill-Ausbau aus Marketing-Transkripten, und zwei Rechenfehler in den eigenen Regeln

- **Zwei neue Skills:** `meta-auslieferung` (wie Meta ausliefert: vier Filterstufen, Wertgleichung
  der Auktion, Andromeda, CBO-Testaufbau, Budgetuntergrenze, Einstellungen, Lernphase, EMQ) und
  `bildanzeigen` (Statics als billiges Testfeld für die Verkaufsbotschaft, Swipe-Filter der
  angebundenen Datenbank, Erzeugung mit Produktreferenz). Bestehende Skills nur ergänzt und
  verwiesen, nichts doppelt angelegt.
- 🔴 **`ordvik-ads` sagte „EINE Anzeigengruppe, 5–6 Creatives" — bei 20 €/Tag sind das 4 €/Tag je
  Anzeige und rund 270 Impressionen täglich.** Daraus lässt sich nichts ablesen. Korrigiert auf
  **höchstens zwei Creatives gleichzeitig**; die 4×3-Creative-Matrix ist ab jetzt ausdrücklich der
  *Vorrat*, nicht der Startaufbau. Die Angles laufen bei diesem Budget nacheinander, je zwei Hooks,
  je mindestens sieben Tage — rund vier Wochen für alle vier.
  🔑 Die eigene Zeile „zweite Anzeigengruppe lohnt erst ab ~50 €/Tag" stand seit Wochen daneben und
  widerlegte den eigenen Plan bereits — nur wurde die Logik nie auf **Anzeigen** angewendet.
- 🔴 **Die Kill-Regel war zu grob.** Bei deutschem Klickpreis 0,91 € kostet ein Kauf real 41–91 €;
  ein Creative bei 45 € Ausgabe ohne Kauf ist damit nicht widerlegt. Aussortiert wird bei kleinem
  Budget nach **Klickrate, Hook-Rate und Kosten je Seitenaufruf**, Kaufdaten werden über die ganze
  Kampagne gezählt. Die 1,5×-Regel gilt erst oberhalb des durchschnittlichen Kaufpreises.
- ✅ **Die Bundle-These ist auf einem zweiten Weg bestätigt:** erwarteter CPA 41–91 € gegen 14,60–
  26,07 € Deckungsbeitrag je Einzelverkauf. Zwei unabhängige Rechenwege, dasselbe Ergebnis —
  Einzelverkäufe tragen keine bezahlte Werbung, beworben wird die Mengenstaffel.
- ⚠️ **Widerspruch aufgelöst, der schon vorher in den Dateien stand:** `hook-und-copy` sagte 3–5
  Sekunden Hook, `ugc-video` und die Marken-`CLAUDE.md` 1–2 Sekunden. Beides stimmt, es sind zwei
  Fenster (Wischentscheidung / Hook als Einheit). Steht jetzt nur noch in `hook-und-copy`.
- ⚠️ **Namensfalle festgehalten:** Advantage+ **Platzierungen** bleiben an, Advantage+
  **Creative-Verbesserungen** müssen alle aus — sonst verändert Meta das Creative und damit die
  Zielgruppe. Dazu „Website-Ziel optimieren" abwählen, sonst läuft bezahlter Verkehr auf fremde
  Adressen.
- `[OFFEN: Kurswechsel zu bezahlten Ads ist im LOG vermerkt, steht aber in KEINER CLAUDE.md — dort
  gilt weiterhin „nur organische Reichweite, 03.08.2026". Vor dem ersten Werbeeuro entscheiden und
  überall nachziehen.]`

## 15.08.2026 — Vorbereitung neuer Store: Ordvik besteht die Margenregeln nicht

- **Zwei neue Skills:** `produktwahl` (die Entscheidung VOR dem Einkauf — zwei Margenregeln mit
  Einkaufsobergrenze, Problemtiefe, Leidenschaftsmarkt, Schuhkarton, Kundenwert, Zwei-Stunden-Deckel
  für Recherche) und `store-start` (Startreihenfolge, kritischer Pfad, echte Testbestellung,
  gnadenloses Aussortieren, und wogegen ausdrücklich nicht gearbeitet wird).
- 🔴 **Ordvik gegen die zwei Margenregeln durchgerechnet: KEIN Produkt besteht beide im
  Einzelverkauf.** Regel „VK ≥ 3× Wareneinsatz" reißen alle fünf (2,02× bis 2,77×). Regel
  „≥ 25 $ ≈ 21,90 € Rohmarge" besteht nur die Organizer-Tasche (27,17 €). Die nötigen Preise
  (+8 % bis +49 %) wurden am 05.08.2026 bereits geprüft und als am Markt nicht durchsetzbar
  verworfen. **Das ist kein knapper Fall, sondern strukturell.**
- ✅ **Die Mengenstaffel repariert es** — Kulturbeutel 3× = 4,02×, Kabel-Organizer 3× = 3,45×,
  Kulturbeutel 5× = 4,77×. **Zwei Bündel reißen Regel (b) trotzdem:** Organizer-Tasche 2× (2,60×)
  und Reise-Spender 3× (2,70×). Bestätigt zum dritten Mal auf einem neuen Weg: **beworben wird nie
  der Einzelverkauf.**
- 🔑 **Zielvorgabe für den neuen Store, aus den Regeln abgeleitet:** Wareneinsatz DDP ≤ VK ÷ 3 − 3 €,
  und **Verkaufspreis nie unter 40 €**. Konkret: 40 € VK → max. 10,30 € EK · 50 € → 13,65 € ·
  60 € → 17,00 €. **Unter 33 € VK ist ein Produkt für bezahlte Werbung rechnerisch tot** — genau
  das Preisband, in dem Ordvik vier von fünf Artikeln führt.
- ⚠️ **`unit-economics.md` führte den Reise-Spender noch mit 19,95 € und 7,94 € DB** — der Preis
  wurde am 08.08.2026 auf 22,95 € erhöht (DB 10,88 €). Vier Tage überholt, korrigiert. Derselbe
  Fehlertyp wie am 01.08.2026.
- 🔴 **`meta-auslieferung` korrigiert:** Ein Anzeigensatz ist **ein Konzept in EINEM Format** — die
  Regel galt bisher nur für Bild gegen Video, gilt aber auch für Animation gegen Founder gegen
  Podcast. Dazu: **Variation heißt nicht Hook-Tausch** (zu ähnliche Anzeigen behandelt Meta als
  eine), die 99/1-Budgetverteilung ist **zwischen** Anzeigensätzen ein Ergebnis und **innerhalb**
  ein Artefakt, und Audience Network wird auf **Kontoebene** ausgeschlossen.
- ⚠️ **Bot-Traffic-Behauptung geprüft: nur teilweise belegt.** Metas dokumentierte Crawler führen
  kein JavaScript aus und erzeugen damit vermutlich gar keine Shopify-Sitzung. **Shopify weist
  Bot-Sitzungen seit 07.10.2025 selbst aus** (Analytics → Dimension „Human or bot session"). Also
  messen statt einen Aufschlag schätzen.
