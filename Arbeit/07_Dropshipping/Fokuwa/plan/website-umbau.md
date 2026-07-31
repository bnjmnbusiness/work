# Fokuwa — Website-Umbau

> ## ✅ UMBAU DURCHGEFÜHRT — 19.07.2026
> Alle P1-Punkte (#1–#14) sind umgesetzt, dazu die meisten P2. Neu gebaut: `web/brand.css`, `web/fokus-wuerfel.html`, `web/index.html`, `web/app.js`.
> **Umgesetzt:** Leitmotiv „Kippung" (ein Farbumschlag, randabfallend) · alle 10 Eyebrows bis auf eine raus · alle Dreier-Raster bis auf eins (asymmetrisch `1.25fr 1fr 1fr`) raus · 01/02/03-Nummern raus · Glasmorphismus raus · alle 17 Fade-ins raus, eine Kipp-Bewegung übrig · Gold auf genau zwei Stellen (Markenpunkt, Button-Hover) · Platzhalter-Kacheln → Inline-SVG-Würfelzeichnung · Datenblatt neu · Sektion „Drei Situationen" neu · zwei Zwischen-CTAs · Vergleich 3:2 statt 4:4 mit selbstkritischem Punkt · Absender offen statt im Accordion · FAQ nach Einwandstärke sortiert, erste offen, mit Preis- und Rücksende-Einwand · Footer einzeilig · Radius 3 px, keine Schatten · mobil Kaufpanel vor Bild · Takt-Klassen statt Einheitsabstand · `tabular-nums` · Buttons mit Inline-SVG-Pfeil.
> **Zusätzlich entschieden:** Google Fonts **entfernt** (Datenschutz, LG München I) — Manrope muss selbst gehostet werden, bis dahin System-Schriftstapel.
> **Bewusst NICHT umgesetzt, weil die Daten fehlen:** konkrete Zeiten des Würfels, Maße, Gewicht, Material, Stromversorgung, Batterien-FAQ, eigener Bildschirmzeit-Screenshot, Preisanker Fokus-Apps. Diese Zeilen stehen nirgends auf der Seite — statt Schätzwerten gibt es einen sichtbaren Satz, dass sie nach dem ersten Muster nachgetragen werden.
> **Offen:** `consent.js` + Pixel (#35), og:image (#28), Lighthouse-Messung, QA-Screenshots 390/768/1440.

**Betrifft:** `web/index.html`, `web/fokus-wuerfel.html`, `web/brand.css`, `web/app.js`
**Auslöser:** Urteil des Inhabers — „Sieht viel zu stark nach KI aus."
**Grundlage:** 5 Kritiken (Layout-Rhythmus, Copy-Deutsch, Conversion, Design-Detail) + Referenz-Recherche (Teenage Engineering, Apple AirTag, Studio Neat, Nothing, Wildling) + BRIEFING Teil 2 / 7 / 11.
**Status:** Anweisung, nicht Diskussion. Wer das abarbeitet, braucht diese Datei und die vier Quelldateien — sonst nichts.

---

## 1. Diagnose in 5 Sätzen

1. Die Seite ist nicht schlecht gebaut, sie ist **zu gleichmäßig** gebaut: jede Sektion folgt derselben Formel (Uppercase-Label mit Goldpunkt → H2 → Lead-Absatz → symmetrisches Raster), jeder Abstand ist 7 rem, jedes Bild sitzt bei 50 % oder 33 % im selben 1180-px-Container — ein Scroll ohne Betonung.
2. Sie löst mindestens fünf der empirisch belegten KI-Erkennungsmuster gleichzeitig aus: Badge über jeder H1 (10×), identische Dreier-Karten (4×), nummerierte 01/02/03-Schrittfolge, Glasmorphismus-Header, Fade-in auf jedem Block (17×).
3. Sprachlich ist sie zu ausbalanciert für einen Menschen: die Formel „[Zahl + Substantiv]. [Zahl + Substantiv]." trägt sieben Überschriften, die „kein/keine"-Dreierreihe kommt sechsmal, der Gedankenstrich neunmal in derselben Pointen-Rolle — und der Kernaphorismus steht **wortgleich auf beiden Seiten**, was kein Mensch tut.
4. Das eigentliche Verräter-Profil ist die Substanzlücke: maximale Eleganz auf der abstrakten Ebene, **null überprüfbare Fakten** auf der konkreten — es steht nirgends, welche vier Zeiten der Würfel hat, wie groß er ist, was er wiegt, welche Batterien er braucht; stattdessen erklären zwei ganze Sektionen, wie ehrlich die Marke ist.
5. Und sie bricht ihre eigenen Regeln: Gold liegt auf ~22 Elementen statt auf „Punkt + max. 1 Akzent pro Screen", Creme und Papier unterscheiden sich um 2 % Helligkeit (der ganze Flächenrhythmus ist unsichtbar), und an der teuersten Stelle der Seite steht eine graue Kachel mit der Aufschrift „Produktfoto folgt".

---

## 2. Das gestalterische Leitmotiv: **DIE KIPPUNG**

Das Produkt hat genau eine Geste: **man dreht es um, und der Zustand wechselt.** Aus nichts wird Laufzeit. Diese eine Geste — und nicht „Ruhe", nicht „Fokus", das sind Stimmungen, keine Gestaltung — ist ab sofort das Bauprinzip der ganzen Seite. Sie äußert sich in fünf verbindlichen Regeln:

### 2.1 Die Seite kippt genau einmal (Fläche)
Statt Zebra-Streifen hell/creme/hell/creme hat jede Seite **einen einzigen Farbumschlag**, und der sitzt inhaltlich dort, wo der Würfel gedreht wird. Vor der Kippung: Papier, das Problem, das Handy, der Alltag. Nach der Kippung: **Tannengrün über die volle Viewport-Breite**, das Gerät, die Bedienung, die Zeiten. Der Umschlag ist hart (keine Verlaufskante), randabfallend (`width:100vw`) und er ist der einzige Moment der Seite, der den 1180-px-Container verlässt. Danach kippt es einmal zurück auf Papier für FAQ + Kauf. Ergebnis: **drei Zonen statt sechs Streifen** — hell / grün / hell, mit einem dunklen Fußpunkt.

### 2.2 Das Gewicht kippt bei jedem Wechsel (Layout)
Kein einziges `1fr 1fr` und kein `repeat(3,1fr)` bleibt auf der Seite. Jede zweispaltige Sektion ist asymmetrisch, und die Asymmetrie **wechselt die Seite, ohne sich zu spiegeln**: erst `7fr 4fr` mit `align-items:end`, dann `4fr 6fr` mit `align-items:start` und einem `margin-top` auf der kleineren Spalte. Der Blick fällt bei jedem Block auf eine andere Kante — genau das, was Zickzack-Templates nie tun.

### 2.3 Die Zeit ist immer eine Würfelseite (Typografie-Signatur)
**Eine Regel, ausnahmslos:** Jede Zeitangabe auf der gesamten Domain steht im Uhrenformat mit Doppelpunkt und Tabellenziffern — `25:00`, nicht „25 Minuten". Auch im Fließtext, auch in der FAQ, auch in Ads. Das ist die einzige typografische Eigenheit der Marke, sie kostet nichts, sie ist sofort wiedererkennbar, und sie kommt direkt aus dem Produkt (die Zahl steht auf der Würfelseite genau so). Umsetzung: `font-variant-numeric: tabular-nums lining-nums;` auf `.zeit`, `.preis .zahl`, allen Datenblatt-Zahlen.
*Ausnahme, die die Regel bestätigt:* Lieferzeit und Widerrufsfrist bleiben in Werktagen/Tagen — das sind Fristen, keine Würfelseiten. Wer das vermischt, macht die Regel kaputt.

### 2.4 Es bewegt sich genau eine Sache (Motion)
Die 17 Fade-ins fallen weg. Übrig bleibt **eine einzige Bewegung auf der ganzen Domain**: die Hero-Grafik kippt beim ersten Erscheinen einmal um 10–12° und rastet ein — 480 ms, `var(--ease)`, einmalig, nie wiederholt, bei `prefers-reduced-motion` gar nicht. Nichts sonst animiert. Eine Bewegung, die etwas bedeutet, schlägt siebzehn, die nichts bedeuten.

### 2.5 Der fehlende Fotoplatz wird zur Marke (Bildwelt)
Solange es keine Sample-Fotos gibt, ist die Bildwelt **eine technische Zeichnung**, kein Loch. Konkret: ein **Würfelnetz / isometrischer Würfel als Inline-SVG**, Strichstärke 1,25 px in `currentColor`, im Stil einer Patentschrift oder Bedienungsanleitung — mit Bemaßungslinie und den Zeiten auf den sichtbaren Seiten. Das ist gleichzeitig Produkterklärung, Größenreferenz und Markenasset, es funktioniert ohne ein einziges Foto, und es bleibt **auch nach** den Fotos als Erklärgrafik nützlich. Die Radialverlauf-Kachel mit „FOTO FOLGT" verschwindet ersatzlos.
*Regel für später:* Wenn die Fotos da sind, werden sie in **drei stark unterschiedlichen Größen** gesetzt (randabfallend 21:9 / groß 4:5 / bewusst winzig 1:1 mit max-width 230 px) — nie wieder sieben gleich große Kacheln.

> **Merksatz für jede künftige Entscheidung:** Wenn zwei Dinge nebeneinander gleich groß, gleich laut und gleich weit voneinander entfernt sind, ist die Entscheidung noch nicht getroffen.

---

## 3. Umbau-Liste, priorisiert

Sortiert nach Wirkung. P1 = ohne das bleibt der KI-Eindruck. P2 = macht den Unterschied zwischen „ok" und „teuer". P3 = Sorgfalt, sichtbar in der Summe.

| # | Prio | Datei / Stelle | Was raus | Was rein | Warum |
|---|---|---|---|---|---|
| 1 | P1 | `fokus-wuerfel.html` Z.42, 72, 84, 97, 124, 172 · `index.html` Z.37, 59, 96, 109 · `brand.css` Z.115–125 | Alle 10 `.eyebrow`-Labels („Der Unterschied", „Bedienung", „Fragen", „Haltung", „Ehrlicher Vergleich" …) samt Goldpunkt | Ersatzlos streichen. Genau **eine** Eyebrow überlebt: im Kaufpanel, inhaltlich aufgeladen — `<span class="eyebrow">Pomodoro-Timer · [OFFEN: Zeiten]</span>`. Optionale Gliederung: laufende Kapitelziffer im linken Rand, `position:absolute; left:-4.5rem`, unter 1240 px `display:none` | Das Badge-über-jeder-H2 ist DAS Signaturmerkmal generierter Landingpages. „Fragen" über „Was Leute wissen wollen" ist doppelt gemoppelt und existiert nur, weil das Template einen Slot anbietet |
| 2 | P1 | `fokus-wuerfel.html` Z.100–116, 207–223 · `index.html` Z.64–87, 112–128 · `brand.css` Z.249 | Alle vier `.trio { repeat(3,1fr) }`-Raster | Nur **eins** überlebt (die drei Schritte auf der PDP), und asymmetrisch: `grid-template-columns: 1.25fr 1fr 1fr`, mittleres Kind `margin-top: var(--s-5)`. Versand/Rückgabe/Preis → Datenblatt (`<dl class="daten">`, `grid-template-columns:12rem 1fr`, Haarlinien statt Karten). „Was wir nicht machen" → siehe #6. Produktraster → siehe #5 | Vier gleichgewichtete Dreier-Grids in einem 2-Seiten-Shop heißen: der Inhalt wurde in die Form gepresst. „Versand/Rückgabe/Preis" sieht sonst exakt aus wie „01/02/03" — Datenblatt-Inhalt in Ablauf-Optik |
| 3 | P1 | `fokus-wuerfel.html` Z.37–39 · `brand.css` Z.181–194 | `.platzhalter` komplett: Radialverlauf, 42-px-Goldkreis, „PRODUKTFOTO FOLGT" — alle 7 Vorkommen | **Inline-SVG-Würfelzeichnung** (Leitmotiv 2.5): isometrischer Würfel, 1,25-px-Striche in `currentColor`, Bemaßungslinie, Zeiten auf den sichtbaren Seiten. Darunter EIN kleiner Satz: „Zeichnung maßstabsgetreu. Echte Produktfotos folgen mit der ersten Charge." Für Nebenplätze: Fläche in `var(--tanne)`, Beschriftung unten links absolut positioniert, inhaltlich variiert | Die wertvollste Fläche der Verkaufsseite sagt aktuell „diese Seite ist unfertig". ~56 % der Nutzer schauen zuerst aufs Bild. Ein Mensch ohne Fotos baut dort Inhalt, kein Loch |
| 4 | P1 | `fokus-wuerfel.html` — **fehlt komplett**, einzusetzen nach „So funktioniert's" | (nichts) | **Spec-Insel**, dicht und klein gesetzt (`--t-sm`, `line-height:1.5`), zweispaltige `<dl>` mit Haarlinien, KEINE Karten: Modell FW-PT01 · Zeiten [OFFEN] · Zusatzmodus freie Zeit + Stoppuhr · Signal Ton/Vibration umschaltbar · Maße [OFFEN] · Gewicht [OFFEN] · Material [OFFEN] · Stromversorgung [OFFEN] · Lieferumfang [OFFEN]. **Nur gesicherte Zeilen veröffentlichen, nichts schätzen** | Der stärkste Einzelhebel. Generierte Seiten bestehen aus Adjektiven, weil das Modell die Zahlen nicht hat. Der Wechsel von „viel Luft" zu „viel Substanz" ist der Beleg, dass ein Mensch das Produkt in der Hand hatte — und ersetzt teilweise die fehlenden Fotos |
| 5 | P1 | `index.html` Z.60–87 | H2 „Vier Werkzeuge. Ein Versprechen." über einem Raster mit drei Kacheln, davon zwei nicht kaufbar | H2 → **„Bisher gibt es eins davon zu kaufen."** Lead: „Der Fokus-Würfel ist da. Ohrstöpsel und Timer-Box kommen, sobald ich die Muster in der Hand hatte und sie taugen." Darunter **eine große** Produktkachel statt drei gleich großer; die zwei „In Vorbereitung"-Kacheln ganz raus | Die Überschrift zählt vier, das Raster zeigt drei — faktische Diskrepanz auf demselben Screen, auf einer Seite, die sich über Ehrlichkeit definiert. Zwei Drittel des Rasters sind Leerlauf (Studio-Neat-Logik: nur zeigen, was es gibt) |
| 6 | P1 | `index.html` Z.106–130 | Kompletter „Was wir nicht machen."-Block: 3 `.schritt`-Karten mit `<span class="nr">Keine</span>` und H3s, die mitten im Satz beginnen | Ein **einzelner unbebilderter Absatz**, gesetzt wie eine Notiz des Inhabers, kein Grid, keine Karten: „Kurz zur Einordnung: Fokuwa gibt es seit ein paar Wochen. Deshalb stehen hier keine Bewertungen, keine Sternchen und keine Countdown-Uhr. Sobald jemand etwas geschrieben hat, kommt es rein, auch wenn es schlecht ist. — Benjamin" | Ein Mensch schreibt keine H3, die ohne den Span darüber grammatisch unvollständig ist. Ehrlichkeit als symmetrisches Drei-Karten-Format ist genau das, was ein Modell produziert, wenn „sei ehrlich" im Briefing steht |
| 7 | P1 | `brand.css` Z.106–108, 229 | `section { padding-block: var(--s-8) }` als Einheitswert für 11 von 16 Sektionen | Drei bewusste Takte: `.takt-eng{padding-block:2.5rem}` · `.takt-normal{padding-block:clamp(4.5rem,10vw,9rem)}` · `.takt-bruch{padding-block:clamp(8rem,18vw,15rem)}`. PDP-Folge: Hero → Nutzen (eng) → Bedienung (eng) → **BRUCH** → Schritte (normal) → Specs (eng) → Vergleich (eng) → **BRUCH** → FAQ → Kauf. **Regel: derselbe Abstandswert nie mehr als zweimal hintereinander** | Konstanter Abstand ist das visuelle Äquivalent zu einer Stimme ohne Betonung. Handgemachte Seiten gruppieren: Zusammengehöriges fast aneinander, danach ein bewusster Bruch |
| 8 | P1 | `brand.css` Z.370–372 · `app.js` Z.19–35 · beide HTML (17× `class="auf"`) | Scroll-Reveal auf jedem Block, 0,7 s, translateY(14px) | **Alle `auf`-Klassen aus dem HTML entfernen** (nicht nur CSS abschalten — sonst bleibt die Klasse als Altlast). Übrig: die eine Kipp-Bewegung der Hero-Grafik aus Leitmotiv 2.4, 480 ms, einmalig. IntersectionObserver-Block in `app.js` Z.19–35 ersatzlos löschen | „Alles blendet beim Scrollen ein" ist eines der zuverlässigsten Erkennungsmerkmale generierter Seiten und widerspricht dem Briefing („Motion sparsam"). Wenn alles animiert ist, ist Animation kein Akzent mehr, sondern ein Ladebalken |
| 9 | P1 | `brand.css` Z.121–125, 190–193, 265–268, 284, 94 | Gold auf ~22 Elementen pro PDP: 6 Eyebrow-Punkte, 4 Platzhalter-Ringe, 6 Schritt-Nummern, 4 Vergleichs-Bullets, Fokusring | Gold **genau zweimal pro Screen**: (a) der Punkt in der Wortmarke, (b) EIN bewusster Akzent — Empfehlung: `.btn:hover { background: var(--gold); color: var(--dunkel); }`. Sonst: `.schritt .nr → var(--tanne-weich)`, `.spalte.mit li::before → var(--salbei)`, Fokusring → `outline:2px solid var(--tanne); box-shadow:0 0 0 5px var(--papier)`, auf dunklen Flächen invertiert | Briefing Teil 2 sagt es wörtlich, die Umsetzung tut das Gegenteil. Zusätzlich Barrierefreiheit: Gold auf Papier ≈ 2,5:1 — Fokusring reißt WCAG 1.4.11 (3:1), Goldtext reißt 4,5:1 |
| 10 | P1 | `brand.css` Z.234–238, 307–308 · `app.js` Z.38–46 | Mobil rutscht das 4:5-Bild (~440 px) komplett VOR H1, Preis und Button; `position:sticky` am Kaufpanel wirkt nicht (Container endet mit der Hero-Section) | `@media (max-width:900px){ .hero-split{display:flex;flex-direction:column} .kaufpanel{order:1} .foto{order:2;aspect-ratio:16/10} }`. Ziel: auf 390×844 px sind H1 + Preis + Button ohne Scrollen sichtbar. Sticky ersatzlos streichen (siehe #11). Kaufleisten-Observer auf den Hero-Button koppeln statt aufs Panel | Über 70 % des Traffics ist mobil. Der Erstbesucher sieht oberhalb der Falz aktuell ausschließlich eine graue Kachel — die erste Sekunde ist vollständig verschenkt |
| 11 | P1 | `fokus-wuerfel.html` zwischen Z.64 und Z.228 | ~4.000–5.000 px Desktop-Strecke über sieben Sektionen ohne einen einzigen Kauf-Button (mobile Leiste ist ab 900 px `display:none`) | Zwei Zwischen-CTAs: (a) nach „So funktioniert's" ein schmales Band — „Mehr Bedienung gibt es nicht." + Button; (b) nach der FAQ — „Noch unsicher? 14 Tage Rückgabe." + Button. Zusätzlich die Kaufleiste auf Desktop als schlanke Variante ab 60 % Scrolltiefe einblenden statt sie abzuschalten | Teuerster einzelner CRO-Fehler der Seite. Wer nach Vergleich oder FAQ überzeugt ist, muss suchen |
| 12 | P1 | Beide HTML, alle Überschriften + Meta | Die Formel „[Zahl + Subst.]. [Zahl + Subst.]." (7×): „Vier Werkzeuge. Ein Versprechen." · „Ein Gerät. Eine Aufgabe." · „Drei Sekunden Einrichtung." · „Fang mit einem Werkzeug an." | **Höchstens eine** überlebt (Empfehlung „Vier Zeiten. Ein Handgriff." auf der PDP, dort stimmt sie inhaltlich). Rest bewusst anders gebaut — mal Frage, mal Halbsatz, mal zu lang: „Bisher gibt es eins davon zu kaufen." · „26,95 €. Kommt in 8–14 Werktagen." · „Auspacken, hinstellen, fertig — eine Anleitung braucht man nicht." | Ein rhythmisches Muster über die ganze Seite durchgehalten heißt: die Seite hat keine Stimme, sie hat eine Formel. Menschen variieren unbewusst, Modelle fallen in ihren Lieblingsrhythmus zurück |
| 13 | P1 | `index.html` Z.97 · `fokus-wuerfel.html` Z.74 | Der wortgleich doppelte Aphorismus „Ein Gerät, das nur eine Sache kann, kann dich auch nur zu einer Sache verführen." | Startseite: H2 „Ein Würfel kann dir nichts anbieten." + „Er hat keinen Store, keine Vorschläge, keinen Feed. Er kann vier Zeiten und sonst nichts." PDP: Satz **ersatzlos streichen**, stattdessen die Szene: „Handy entsperren, Uhr-App suchen, [OFFEN: Zeit] stellen. Drei Schritte, bei denen zwei Bildschirme dazwischenkommen." | Perfekt gespiegelter Chiasmus = Signatur-Bewegung generierten Textes. Dass derselbe Satz auf zwei Seiten steht, entlarvt ihn als Baustein. Niemand wiederholt seinen besten Satz wörtlich auf zwei Seiten seiner eigenen Website |
| 14 | P1 | `index.html` Z.48–53 | `blockquote` „Wie lange war dein Bildschirm gestern an?" + `cite` „Die Zahl steht in deinen Einstellungen. Wir haben sie auch nachgesehen." | Echte Zahl, Ich-Form, unrund: „[OFFEN: eigene Bildschirmzeit, z. B. 6:47] Gestern." + „Mein eigener Screenshot. Hochgerechnet sind das [OFFEN] Tage im Jahr — dafür habe ich Fokuwa angefangen. — Benjamin". Screenshot als Bild dazu, sobald vorhanden. **Nur die echte Zahl verwenden** | Maximale emotionale Aufladung bei null Selbstauskunft ist die klassische KI-Bewegung. Wer zugibt hingeschaut zu haben, sagt was da stand. Briefing Teil 9 sieht den eigenen Screenshot ohnehin als Pflicht-Hook |
| 15 | P2 | `fokus-wuerfel.html` Z.161–166 | Zitat-Band „Dein Kopf gehört dir." mit `<cite>Fokuwa</cite>` | Auf der PDP **ersatzlos streichen**. Auf der Startseite bleibt das Band, aber ohne `cite`, linksbündig statt zentriert, `max-width:18ch`, viel Weißraum rechts | Ein `<cite>` unter dem eigenen Slogan ist leere Zeremonie — es imitiert die Form eines Kundenzitats, ohne eins zu sein. Der Claim steht dreimal auf der Domain und nutzt sich ab |
| 16 | P2 | `fokus-wuerfel.html` Z.121–148 · `brand.css` Z.274–284 | Zwei gleich breite Karten, exakt 4 gegen 4 Bullets, rechte Karte dunkel hervorgehoben | Karten abschaffen, Zeilentabelle mit Haarlinien: `.gegen{display:grid;grid-template-columns:1fr 1fr}` · `.gegen > *{padding:1.15rem 0;border-top:1px solid var(--linie)}`. Links **drei** Punkte, rechts **zwei**, unterschiedlich lang. Und ein Punkt, der gegen das eigene Produkt spricht: links „Hast du sowieso schon." Kein Rahmen, keine Fläche, keine Häkchen | 4:4-Symmetrie ist eine Rechenoperation, keine Argumentation — echte Argumente sind nie gleich zahlreich. „Gut rechts, schlecht links" ist zusätzlich Verkaufs-Klischee und widerspricht dem ruhigen Ton |
| 17 | P2 | `fokus-wuerfel.html` — **fehlt komplett**, einzusetzen vor dem Vergleich | (nichts) | Sektion **„Wofür Leute ihn benutzen"**, 5–6 knappe Zeilen, jeweils Situation + Zeit im Uhrenformat: „[25:00] schreiben, ohne das Handy anzufassen." · „[45:00] lernen, Pause per Umdrehen." · „[15:00] Küche, bevor der Abend anfängt." · „Großraumbüro, Signal auf Vibration." **Keine Namen, keine Zitate, keine Personas** — Anwendungsfälle, keine Kundenstimmen | Die Seite beschreibt Produkt und Haltung, aber kein einziges Mal eine Situation. Bei 26,95 € ist Selbstidentifikation der stärkste Kaufauslöser — und der einzige, der ohne Fotos und ohne Bewertungen voll funktioniert |
| 18 | P2 | `fokus-wuerfel.html` Z.173 | H2 „Was Leute vor dem Kauf wissen wollen." | „Was ich selbst wissen wollte, bevor ich das Ding bestellt habe." Plus mindestens eine FAQ, die dem Verkauf wehtut: „Ist das nicht einfach ein billiger Timer aus China?" — ehrlich beantwortet | Erfundene soziale Referenz: Der Shop ist nicht live, es hat nie jemand gefragt. Genau der Fehler, den die Seite drei Sektionen weiter oben laut vermeidet — das macht die ganze Ehrlichkeits-Erzählung angreifbar |
| 19 | P2 | `fokus-wuerfel.html` Z.176–199 | Sechs FAQ-Antworten à 30–45 Wörter, alle nach demselben Dreisatz (Antwort → Erläuterung → Beruhigung) | Bewusste Unwucht. „Braucht der Würfel eine App oder ein Abo?" → **„Nein. Weder noch."** Lieferzeit dagegen ausführlich und unbeschönigt: „Die Ware kommt aus Asien und wird von dort direkt verschickt. Deshalb 8–14 Werktage statt zwei Tage. Ich schreibe hier bewusst keine Wunschzahl hin, damit du nicht am fünften Tag genervt nachfragst." | Gleichförmige Antwortlänge ist der messbarste Fingerabdruck maschineller Texterzeugung. Echte FAQs sind unwuchtig: mal ein Wort, mal ein Ausholen |
| 20 | P2 | `fokus-wuerfel.html` Z.176–199 (Reihenfolge + Lücken) | Reihenfolge nach Erzähllogik; die stärkste Vertrauensinfo („Wer steckt hinter Fokuwa?") steht ganz unten und zugeklappt; harte Kaufhürden fehlen ganz | Neu sortieren nach **Einwandstärke**: 1 Lieferzeit · 2 „Warum 26,95 €, wenn es ähnliche Würfel billiger gibt?" (neu) · 3 „Was kostet mich die Rücksendung?" (neu) · 4 Batterien/Lieferumfang [OFFEN] · 5 „Wie groß ist er wirklich?" · 6 Lautstärke · 7 eigene Zeiten · 8 App/Abo. „Wer steckt hinter Fokuwa?" **aus dem Accordion heraus**, als offener Kurzblock darüber. Erste FAQ `<details open>` | Sortiert wurde nach Erzähllogik statt nach Einwandstärke. Der reale Einwand 2026 — „den sehe ich bei Amazon für 9 €" — kommt auf der gesamten Seite kein einziges Mal vor |
| 21 | P2 | `fokus-wuerfel.html` Z.59, 155, 193–195, 214–216 | „14 Tage Widerrufsrecht" viermal als gesetzliche Pflicht wiederholt; die eigentliche Frage („Wer zahlt die Rücksendung? Muss das nach China?") wird nirgends beantwortet | **Einmal prominent** unter dem Kauf-Button, als echte Zusage: „Wenn er dir nicht passt: Rücksendung innerhalb von 14 Tagen, Rückgabeadresse ist Berlin — nichts geht nach China zurück. Eine Mail an support@fokuwa.de genügt." [OFFEN: ob Rücksendekosten übernommen werden — wirtschaftlich prüfen, dann exakt so formulieren]. Die anderen drei Nennungen auf je einen Kurzverweis eindampfen | Vier Nennungen einer Pflicht ergeben kein Versprechen. Die Seite wiederholt, was sie ohnehin muss, und schweigt zu dem, was sie freiwillig geben könnte |
| 22 | P2 | `brand.css` Z.12/17, 166–168 | Flächenrhythmus auf 2 % Helligkeitsunterschied (Papier #FBFAF7 vs. Creme #F3F1EB) gebaut, 4 Wechsel pro PDP | Leitmotiv 2.1: **eine Kippung.** Vor dem Umschlag Papier, danach `var(--tanne)` **randabfallend** (`.voll{width:100vw;margin-inline:calc(50% - 50vw)}`), danach zurück auf Papier, dunkler Fußpunkt. Creme nur noch, wenn ≥ 6 % Helligkeitsabstand zur Nachbarfläche besteht — sonst `color-mix(in oklab, var(--salbei) 20%, var(--creme))` | Der Farbwechsel folgt aktuell der Sektionsnummer, nicht dem Inhalt, und ist auf vielen Displays gar nicht wahrnehmbar. Sechs unsichtbare Streifen statt drei klarer Zonen |
| 23 | P2 | `brand.css` Z.242–247 · `fokus-wuerfel.html` Z.69, 82 | `.duo{1fr 1fr; align-items:center}` + `.duo.gedreht` = exakt gespiegeltes Zickzack, beide Bilder 3:2 | Leitmotiv 2.2: erstes Duo `7fr 4fr; align-items:end` (Bild dominant, Text schmal und unten bündig), zweites **nicht spiegeln**, sondern `5fr 5fr; align-items:start` + `.foto{max-width:76%;margin-top:5rem}`. Erstes Bild ab 900 px links aus dem Container ausbrechen | Das alternierende 50/50-Zickzack ist das meistgenerierte Sektionsmuster überhaupt. Zwei exakt gespiegelte Blöcke hintereinander lesen sich wie ein Loop über ein Array |
| 24 | P2 | `brand.css` Z.24–32, 78–87 | 9-Stufen-Skala im 1,25er-Gleichschritt, davon 3 Stufen tot; alle Überschriften `font-weight:600`; jede H2 exakt `--t-2xl`; jeder Fließtext außer `.lead` auf `--t-sm` + `--tanne-weich` | Mitte ausdünnen, Extreme schärfen: 6 echte Stufen mit **bewusster Lücke** (`--t-xs .8125` · `--t-sm .9375` · `--t-base 1.0625` · `--t-md 1.375` · `--t-hl 2.75` · `--t-display 5rem`). H2 auf `--t-md`/`weight:400` herunterziehen (Fließsektionen sollen nicht plakatieren), **zwei** Momente pro Seite auf Display-Größe. Fließtext zurückholen: `.schritt p, .faq p, .spalte li → var(--t-base) / var(--tanne)`. Tote Tokens `--t-lg`, `--radius-s`, `--s-1` löschen | Wenn jede Ebene sauber 25 % größer ist als die nächste, sieht die Seite berechnet aus — weil sie es ist. Faktisch existieren nur zwei Größen: „groß und dunkel" und „klein und grau" → wirkt grau, nicht ruhig |
| 25 | P2 | `brand.css` Z.134–161 · alle `<span class="pfeil">→</span>` | Pill-Button (`border-radius:100px`), `translateY(-1px)` beim Hover, Unicode-Pfeil im Span, Hover-Farbwechsel Tanne→Dunkel (ΔL < 4 %, praktisch unsichtbar) | `border-radius:3px; padding:1.15rem 2.2rem`. Hover ohne Lift, dafür sichtbar: `background: var(--gold); color: var(--dunkel)` — das ist der EINE Goldakzent aus #9. `:active{background:var(--dunkel);color:var(--creme)}`. Pfeil als Inline-SVG (`stroke="currentColor" stroke-width="1.5" fill="none"`, 16×16), Bewegung 3 px | Pill + Lift + Unicode-Pfeil ist der meistgenerierte Button des Webs seit 2022. Der Unicode-Pfeil rendert in Manrope oft aus dem Systemfallback — das Strichbild bricht an der wichtigsten Stelle der Seite |
| 26 | P2 | `brand.css` Z.40–41, 96, 135, 260, 276 | Vier parallele Radius-Sprachen (100 px / 14 px / 8 px / 4 px) + `box-shadow: 0 14px 40px -18px` auf Karten-Hover | **Eine** Entscheidung: `--radius: 3px` für alles Rechteckige, `50%` ausschließlich für den goldenen Markenpunkt. `--radius-s` löschen. Schatten ersatzlos streichen, Tiefe über eine Linie: `.foto-karte:hover .foto{outline:1px solid var(--tanne)}` | 14 px ist nicht „dezent" (Briefing Teil 7), sondern Bootstrap-Card-Optik; der weiche Streuschatten ist genau die ausgeschlossene „Schatten-Orgie". Uneinheitliche Radien entstehen, wenn Bausteine einzeln generiert und zusammengeklebt werden |
| 27 | P2 | `brand.css` Z.198–206, 333–342 | `backdrop-filter: saturate(180%) blur(14px)` auf Header **und** Kaufleiste | `.kopf{background:var(--papier)}`, Trennlinie als Detail: `box-shadow: inset 0 -1px 0 var(--linie)` erst bei `.fest`. Gleiches für die Kaufleiste. Hover mit Handschrift statt Farbsprung: wachsender Unterstrich via `background-size: 0 1px → 100% 1px` | Glasmorphismus ist das visuelle Erkennungszeichen generierter Seiten — und hier zusätzlich sinnlos, weil unter dem Header nur eine einfarbige Fläche liegt. Bezahlt wird es mit permanentem GPU-Repaint beim Scrollen |
| 28 | P2 | Beide HTML Z.9–12 | Vollständiger og-Satz **ohne** `og:image`; kein `canonical`, kein Favicon (obwohl 14-teiliges Brand-Kit existiert) | 1200×630-Sharecard aus dem Brand-Kit (`assets/og-fokus-wuerfel.png`): Tannengrün, Wortmarke mit Goldpunkt, „Ein Timer, den du umdrehst statt entsperrst. 26,95 €". Dazu `og:image:width/height`, `og:url`, `<link rel="canonical">`, `twitter:card=summary_large_image`, Favicons | Der gesamte Traffic läuft über Meta und geteilte Links. Ohne `og:image` rendert jede Weiterleitung eine leere graue Karte — messbarer CTR-Verlust vor dem ersten Seitenaufruf |
| 29 | P2 | Beide HTML Z.13–15 · `brand.css` Z.23 | Manrope als render-blockender `<link>` vom Google-CDN, zwei `preconnect`, kein `preload`, kein metrischer Fallback | Manrope **selbst hosten** (`/web/fonts/`, latin-Subset, 400/500/600 als woff2), `preload` für den H1-Schnitt, `font-display:swap`, metrisch angeglichener Fallback (`size-adjust`, `ascent-override`) gegen CLS. Beide `preconnect` zu Google entfernen | Doppelt: LCP wartet auf zwei Fremdverbindungen (Budget: < 2,5 s) — und eine Marke, deren Argument „kein Abo, keine Daten" lautet, schickt die IP jedes Besuchers ohne Einwilligung an Google (LG München I, 20.01.2022, abmahnfähig) |
| 30 | P3 | `index.html` Z.61, 66–70, 74, 81, 98, 100, 136–137, 150 · `fokus-wuerfel.html` Z.51, 153, 231–232, 247 | ~18 Inline-`style="…"`-Attribute (`margin-top:1rem`, `max-width:36ch`, `text-decoration:none;color:inherit`, …) | In benannte Klassen überführen: `.lead--nah`, `.lead--schmal`, `.karte-link`, `.karte-meta`, `.karte-preis`. **Systemregel:** innerhalb eines Blocks nur `--s-2` bis `--s-4`, zwischen Blöcken nur `--s-6` bis `--s-9` — Innen- und Außenrhythmus klar getrennt | Inline-Styles genau dort, wo das System keine Antwort hatte, sind der Fingerabdruck von blockweisem Generieren. Sichtbar als uneinheitliche Innen- bei monotonen Außenabständen — die falsche Verteilung |
| 31 | P3 | `brand.css` Z.355 · beide HTML Footer | Vierspaltiger Footer mit drei Uppercase-Rubriken für sieben Links — bei einem Shop mit einem kaufbaren Produkt | Einzeilig: links die Wortmarke, rechts alle Links mit `·` getrennt (Fokus-Würfel · Impressum · Datenschutz · AGB · Widerruf · Versand · support@fokuwa.de), darunter die §19-Zeile in `--t-xs`. `.fuss .oben{display:flex;flex-wrap:wrap;justify-content:space-between}`, die drei `<h4>` entfallen | Ein Konzern-Footer unter einem Ein-Produkt-Shop ist eine Größenbehauptung, die der Rest der Seite sofort widerlegt. Die Rubrik „Produkt" mit zwei Links, von denen einer auf die aktuelle Seite zeigt, entsteht nur, weil das Raster vier Spalten hat |
| 32 | P3 | `brand.css` Z.115–125, 281–284 | Goldpunkt und Listen-Gedankenstriche hängen im Textfluss (`inline-flex; gap:.55rem`) → Eyebrow-Text beginnt ~15 px rechts der H1-Kante | Marker in den Rand hängen: `.eyebrow{position:relative;display:block}` + `::before{position:absolute;left:-1.1rem;top:.58em}`. Listen: `padding-inline-start:1.4rem; text-indent:-1.4rem`. Unter 560 px zurück in den Fluss | Ausgefranste linke Kanten sind die Arbeit, die generierte Layouts nie machen — der Betrachter benennt es nicht, empfindet es aber als „unsauber" |
| 33 | P3 | `brand.css` Z.64–97, 309–311 · `fokus-wuerfel.html` Z.97 | Pauschales negatives `letter-spacing` über alle Größen; keine `tabular-nums`; gerader Apostroph in „So funktioniert's" | Tracking staffeln: `h1 -.038em` · `h2 -.026em` · `h3 0` · `.eyebrow .14em`. `font-variant-numeric: tabular-nums lining-nums` auf allen Zahlen (Leitmotiv 2.3). `hanging-punctuation: first last`. Apostroph → `’` (U+2019). `text-rendering:optimizeLegibility` streichen, dafür `font-kerning:normal` + Ligaturen | Pauschales `tracking-tight` über alle Größen ist der Utility-Framework-Reflex. Preisblöcke ohne Tabellenziffern verraten, dass niemand den Preis in zwei Zuständen nebeneinander gesehen hat. Der gerade Apostroph ist die klassische Generator-Spur, die deutsche Leser sofort sehen |
| 34 | P3 | `brand.css` Z.348 · `app.js` Z.38–46 · `index.html` Z.56, 92 | Ankersprünge landen unter dem 68-px-Header; `body{padding-bottom:4.5rem}` gilt global (auch auf `index.html`, wo es keine Kaufleiste gibt); ausgeblendete Kaufleiste ist per `translateY(110%)` verschoben, bleibt also tabbar | `[id]{scroll-margin-top:5.5rem}` · `body:has(.kaufleiste){padding-bottom:4.75rem}` · Leiste zusätzlich `visibility:hidden` und in `app.js` `leiste.toggleAttribute('inert', !sichtbar)` · `aria-label` vom generischen `<div>` auf `role="img"` bzw. echtes `<figure>` · `<cite>` auf `index.html` → `<p class="zitat-nachsatz">` (der Satz nennt keinen Urheber) | Die Stellen, die beim Generieren nie geprüft werden, weil sie erst beim Benutzen auffallen: einmal auf „Produkte" klicken, einmal Tab drücken, einmal mobil ans Ende scrollen |
| 35 | P3 | `app.js` Z.48–61 · beide HTML | `value: 26.95` hart kodiert; nur `InitiateCheckout`; kein `consent.js` eingebunden → es feuert heute **kein einziges** Event | `consent.js` nach Muster der Schwestermarken anlegen (Banner, Pixel erst nach Einwilligung, Google Consent Mode v2) und in beide Seiten einbinden. `ViewContent` beim PDP-Load. Preis aus dem DOM lesen statt Literal. Scrolltiefe 50/90 % als Custom-Events. Im JSON-LD `shippingDetails` + `hasMerchantReturnPolicy` ergänzen | Bei 150 €/Monat lernt der Meta-Algorithmus nur über Signale. Ohne Events optimiert die Kampagne blind, jede CRO-Verbesserung bleibt unmessbar. Vollständige Kommentare bei gleichzeitiger Funktionslosigkeit ist zusätzlich selbst ein KI-Tell |
| 36 | P3 | Beide HTML, Wortwiederholungen | „Werkzeuge für Konzentration" 4× · „das dich woanders hinzieht" 2× · „Einmal zahlen, kein Abo" 2× · „Kundinnen und Kunden" neben „Leute" in einer Marke, die durchgehend duzt | Pro Ort neu formulieren: Meta „Fokuwa baut Geräte, die dir beim Konzentrieren nicht dazwischenfunken." · Hero-Lead „Ich baue Sachen, die auf dem Schreibtisch liegen, eine Aufgabe erledigen und danach still sind." · Footer „Fokuwa. Schreibtisch-Geräte aus Berlin." Register vereinheitlichen: durchgehend direkte Anrede statt „Kundinnen und Kunden" | Wortgleiche Wiederholung über mehrere Seiten entsteht, wenn Text aus fixen Phrasen zusammengesetzt wird — ein Mensch formuliert dieselbe Idee beim zweiten Mal automatisch anders. Der Registerbruch zeigt, dass die Sätze nicht in einem Zug von einer Stimme geschrieben wurden |

---

## 4. Neue Seitenarchitektur der Produktseite

Reihenfolge, Layout, Textmenge. Die Pflicht-Anatomie aus BRIEFING Teil 7 bleibt vollständig erfüllt — sie wird nur entzerrt und um zwei Sektionen ergänzt.

**A — Kaufkopf** *(Papier · Takt: Hero, oben `clamp(4.5rem,10vw,7rem)`)*
Asymmetrisch `7fr 5fr`, `align-items:start` (Kaufpanel oben bündig zur Bildoberkante, nicht schwebend). Links die Würfel-Zeichnung (Leitmotiv 2.5) im Format 4:5, rechts das Kaufpanel: eine aufgeladene Eyebrow (Produktart + Zeiten) → H1 → **ein** Nutzensatz → Preis mit Kategorie-Anker („Kein Abo. Fokus-Apps kosten [OFFEN] im Monat.") → Button → Rücksende-Zusage (#21) → Zahlungsarten als monochrome SVG-Zeile, 20 px, `opacity:.75`. **Mobil kippt die Reihenfolge:** Panel zuerst, Bild danach im Format 16:10.
*Zweck:* In der ersten Sekunde ist geklärt, was das Ding ist, was es kostet, wann es da ist und wie man es zurückgibt. Textmenge: unter 70 Wörter.

**B — Das Handy war nie ein guter Timer** *(Papier · takt-eng, direkt an A anschließend)*
`7fr 4fr`, `align-items:end`. Bild dominant und links aus dem Container ausbrechend, Text schmal und unten bündig. Ein Absatz, max. 45 Wörter, mit der konkreten Szene statt dem Aphorismus.
*Zweck:* Das Problem benennen, ohne zu belehren. Dies ist die letzte Sektion **vor** der Kippung.

**C — DIE KIPPUNG** *(randabfallend Tannengrün, `100vw`, Höhe `min(76vh, 700px)`)*
Kein Raster. Die Würfel-Zeichnung groß auf grüner Fläche, eine einzige Zeile Text unten links in `--t-xs`. Hier findet der einzige Farbumschlag und die einzige Bewegung der Seite statt (Kippung um 10–12°, 480 ms, einmalig).
*Zweck:* Der eine Moment, in dem die Seite den Rahmen sprengt — der „teure" Eindruck entsteht aus dem Wechsel „ganz weit" → „ganz eng" direkt danach.

**D — Vier Zeiten. Ein Handgriff.** *(Tannengrün, Fortsetzung der Fläche · takt-normal)*
Direkt unter dem Full-Bleed als bewusster Gegensatz: Text in **nur 34 ch**, rechtsbündig gesetzt (`margin-left:auto`). Danach die drei Schritte, asymmetrisch `1.25fr 1fr 1fr`, mittleres Element `margin-top:2rem` versetzt, ohne Goldnummern.
*Zweck:* Bedienung. Nach dem breiten Bild die engste Textspalte der Seite — der Kontrast trägt die Sektion, nicht die Copy.

**E — Datenblatt** *(Tannengrün, `takt-eng`, kleingesetzt)*
`<dl>`, zweispaltig `12rem 1fr`, Haarlinien, `--t-sm`, `line-height:1.5`, Tabellenziffern. Nur gesicherte Zeilen; alles Unbekannte bleibt draußen, nicht geschätzt.
*Zweck:* **Die Substanz-Insel.** Der dichteste Block der Seite zwischen zwei luftigen — der stärkste verfügbare Beleg, dass ein Mensch das Produkt kennt, und der teilweise Ersatz für die fehlenden Fotos.

**F — Wofür Leute ihn benutzen** *(zurück auf Papier — die Rückkippung · takt-normal)*
Durchlaufende Liste, kein Raster, kein Karten. 5–6 Zeilen unterschiedlicher Länge, jede beginnt mit einer Zeit im Uhrenformat. Links ausgerichtet, rechts bewusst 40 % leer.
*Zweck:* Selbstidentifikation — der einzige Kaufauslöser, der ohne Fotos und ohne Bewertungen voll funktioniert.

**G — Zwischen-CTA** *(Papier, `takt-eng`, schmal)*
Eine Zeile („Mehr Bedienung gibt es nicht.") + Button. Kein Vollflächen-Band, kein Zentrieren.
*Zweck:* Die 4.000-px-Kaufsperre auf Desktop brechen.

**H — Handy oder Würfel** *(Papier · takt-eng)*
Zeilentabelle mit Haarlinien, links 3 Punkte, rechts 2, unterschiedliche Länge, ein selbstkritischer Punkt links. Keine Flächen, keine Farbcodierung, keine Häkchen.
*Zweck:* Einwandbehandlung, die nicht nach Dropshipping-Template aussieht.

**I — Wer das hier macht** *(Papier, **offen**, nicht im Accordion · takt-eng)*
Drei bis vier Zeilen: Name, Berliner Adresse, Antwortzeit, ein Satz zur Rechnung mit Steuernummer. Darunter **ein** Satz zu Bewertungen — nicht mehr: „Noch keine Bewertungen. Fokuwa startet gerade."
*Zweck:* Der Slot, an dem sonst Sterne stünden, wird mit dem gefüllt, was **heute schon überprüfbar** ist. Nothing-Logik: Zustand zeigen, weitergehen, nicht erklären.

**J — FAQ** *(Papier · BRUCH davor, `takt-bruch`)*
`<details>` bleibt semantisch wie es ist. Neu sortiert nach Einwandstärke (#20), erste offen, Antwortlängen bewusst unwuchtig (#19), zwei neue Fragen (Preisvergleich, Rücksendekosten).

**K — Kauf** *(Papier, **nicht** dunkel, **nicht** zentriert · takt-normal)*
Linksbündig in einer 30-ch-Spalte: Preis in Display-Größe mit Goldlinie darunter → eine Zeile „kostenloser Versand · 8–14 Werktage" → Button. Rechts daneben bleiben bewusst ~60 % leer.
*Zweck:* Der Abschluss ist der ruhigste Screen der Seite, nicht der lauteste. Weißraum als Schlusspunkt — das ist der Unterschied zwischen einer Marke und einer Landingpage.

**L — Footer** einzeilig (#31). **Mobile Kaufleiste** bleibt funktional wie sie ist, nur der Auslöser ändert sich (#10).

**Gestrichen gegenüber heute:** Zitat-Band mit Selbstzitat · „Versand/Rückgabe/Preis"-Trio (geht ins Datenblatt) · `.ehrlich`-Kasten (Text wandert nach I) · dunkler zentrierter Abschluss-CTA · alle Eyebrows außer einer · alle Fade-ins.

---

## 5. Copy-Regeln für Fokuwa

Der Ton ist richtig und bleibt: du-Form, kurze Sätze, keine Ausrufezeichen, keine Superlative. Falsch ist nicht der Ton, sondern die **Gleichmäßigkeit**. Sieben Regeln:

**R1 — Ein Muster darf nicht zweimal hintereinander auftreten.**
Nicht: „Vier Werkzeuge. Ein Versprechen." → „Vier Zeiten. Ein Handgriff." → „Ein Gerät. Eine Aufgabe."
Sondern: eine Überschrift ist ein Nominalsatz, die nächste eine Frage, die übernächste ein zu langer, leicht ungelenker Satz. Ungelenk ist erlaubt. Ungelenk ist der Beweis.

**R2 — Keine Chiasmen, keine Spiegelsätze, keine Pointen-Umkehrungen.**
❌ „Ein Gerät, das nur eine Sache kann, kann dich auch nur zu einer Sache verführen."
✅ „Er hat keinen Store, keine Vorschläge, keinen Feed. Er kann vier Zeiten und sonst nichts."
❌ „Kostenlos, aber du bezahlst mit Aufmerksamkeit."
✅ „Hast du sowieso schon."
Klang durch Umkehrung ist die auffälligste Sprachmodell-Figur im Deutschen. Ein solcher Satz pro Domain ist das Maximum — und keiner davon darf zweimal stehen.

**R3 — Höchstens eine „kein/keine"-Dreierreihe im ganzen Shop.**
Behalten: „Kein Konto, keine App, kein Abo." (FAQ — trägt sachlich am meisten).
❌ „Einmal zahlen, kein Abo, keine Datenfreigabe."
✅ „Er kostet einmal 26,95 € und danach nie wieder etwas. Batterien nicht mitgerechnet."
Das dritte Glied trägt in diesen Reihen jedes Mal am wenigsten Inhalt — „keine Daten", welche Daten hätte ein Würfel?

**R4 — Höchstens zwei Gedankenstriche auf der ganzen Domain, nie in der Rolle „— und".**
❌ „Jedes hat genau eine Aufgabe — und keinen Bildschirm, der dich woanders hinzieht."
✅ „Wir bauen Werkzeuge für Konzentration. Jedes kann genau eine Sache. Keins hat einen Bildschirm."
❌ „Keine Agentur, kein Callcenter — Fragen beantwortet dieselbe Person, die den Shop betreibt."
✅ „Wenn du an support@fokuwa.de schreibst, antworte ich, nicht ein Team."
Der Em-Dash als Pointen-Scharnier ist das bekannteste Einzelmerkmal von KI-Text und im Deutschen ohnehin seltener als im Englischen. Neunmal in derselben Rolle liest sich wie ein Tic.

**R5 — Ehrlichkeit wird gezeigt, nicht besprochen.**
Zwei Sektionen, die erklären, wie ehrlich die Marke ist, sind eine Sektion zu viel und ein Meta-Tell: So klingt ein Modell, das seine Compliance-Vorgaben in Marketingtext übersetzt hat.
❌ Kapitel „Was wir nicht machen." mit drei Karten + Kapitel „Hier stehen noch keine Bewertungen." mit Erklärabsatz.
✅ Ein Satz an der Stelle, wo sonst Sterne stünden: „Noch keine Bewertungen. Fokuwa startet gerade." Plus **überprüfbare** Fakten statt Beteuerungen: Name, Adresse, Antwortzeit, Rechnung mit Steuernummer.

**R6 — Jede Behauptung bekommt eine Zahl, oder sie fällt weg.**
❌ „vier voreingestellte Zeiten" · „ein kurzer Ton oder ein Vibrieren" · „solange Batterien reinpassen"
✅ „[OFFEN: Zeiten] auf den vier Seiten." · „2× AAA, nicht dabei — Batterien machen beim Versand aus dem Ausland Ärger." *(nur wenn beim Seller bestätigt)*
Wo die Zahl fehlt, steht `[OFFEN: …]` im Quelltext und die Zeile wird **nicht veröffentlicht**. Nichts erfinden — BRIEFING Teil 13.7. Adjektive ohne Zahlen sind das Profil generierten Textes.

**R7 — Ein Ich, keine Firma.**
Hinter Fokuwa steht eine Person; die FAQ sagt das selbst. Also: „Ich baue …", „ich antworte", „— Benjamin". Und einheitlich duzen — nicht „Kundinnen und Kunden" (Behördenregister) neben „Leute" (locker) in derselben Domain.
❌ „Wir haben sie auch nachgesehen."
✅ „Mein eigener Screenshot. [OFFEN: Zahl] Gestern."

**Selbsttest vor jedem Veröffentlichen:** Den Satz laut vorlesen. Wenn er zu gut klingt, um beim ersten Mal so aus einem Menschen gefallen zu sein, ist er von einem Modell. Umschreiben, bis er ein bisschen ungerade ist.

---

## 6. Was bleibt — nicht anfassen

**Rechtlich (inhaltlich unverändert, keine Ausnahme):**
- §19-UStG-Satz in beiden Footern, 26,95 € als Endpreis **ohne** MwSt.-Ausweis.
- 8–14 Werktage, konsistent an jeder Stelle. Keine Wunschzahl, keine Rundung nach unten.
- 14 Tage Widerrufsrecht ab Erhalt, ohne Begründung.
- Vollständige Anbieterkennzeichnung mit Berliner Adresse, alle Shopify-Policy-Links.
- Keine Heilversprechen, keine ADHS-Claims.
- Kein Countdown, keine Lagerbestands-Behauptung, keine Sterne-Widgets, **kein `aggregateRating`** im JSON-LD. Das JSON-LD in `fokus-wuerfel.html` Z.280–296 ist korrekt schlank und bleibt es.

**Inhaltlich:**
- Die H1 **„Ein Timer, den du umdrehst statt entsperrst."** — erklärt Mechanik und Nutzen in einem Satz. Sie braucht keine Verbesserung, nur eine Umgebung, die ihr zuarbeitet.
- Der Satz „Du entsperrst es, um 25 Minuten zu stellen — und legst es 40 Minuten später wieder hin." (Umbau nur wegen R4: Gedankenstrich raus, Inhalt bleibt wörtlich).
- Die gesamte FAQ-**Substanz**: ehrliche Lieferzeit-Antwort, „Wer steckt hinter Fokuwa?", App/Abo-Antwort. Echte Einwände, echte Antworten.
- Der Text aus dem `.ehrlich`-Block — nur die Kasten-Optik fällt weg, der Wortlaut wandert (gekürzt nach R5) nach Sektion I.
- Die Sektionslogik Problem → Mechanik → Bedienung als roter Faden.

**Technisch:**
- Farbpalette und `:root`-Tokens: Tannengrün / Gold / Creme / Dunkelgrün / Salbei bleiben exakt wie sie sind. Geändert wird nur die **Verteilung**, nie ein Hex-Wert.
- `prefers-reduced-motion`-Behandlung in CSS und `app.js`.
- Das `.js`-Klassenmuster (nichts ist ohne JS unsichtbar).
- Der consent-gebundene Tracking-Hook: `window.fokuwaTrack` wird nur nach Einwilligung gesetzt. Diese Reihenfolge bleibt, auch beim Ausbau in #35.
- Die mobile Kaufleiste als **Bauteil** inkl. `env(safe-area-inset-bottom)` — nur ihr Auslöser ändert sich.
- Semantik: echtes `<details>`/`<summary>`, korrekte Heading-Hierarchie, `:focus-visible` mit Offset (nur die Farbe wird kontraststark, #9).
- Shop-Handle und Varianten-ID (`w1yc0q-6q.myshopify.com/cart/54361754796369:1`) an allen vier Stellen unverändert.

---

## 7. Offene Punkte

- **[OFFEN: Produktdaten am Sample messen]** — Kantenlänge, Gewicht, Material, Display-/Ziffernhöhe. Erst danach werden diese Zeilen im Datenblatt (#4) veröffentlicht. **Die in den Kritiken kursierenden Werte („6,5 cm", „90 g", „ABS matt") sind Vorschläge, keine Daten — nicht übernehmen.**
- **[OFFEN: Welche vier Zeiten stehen auf den Würfelseiten?]** — Beim Seller abfragen oder am Sample ablesen. Bis dahin darf nirgends eine konkrete Zahlenreihe stehen; auch nicht in Eyebrow, Meta-Description oder JSON-LD. Ohne diese Angabe ist die Kernfunktion des Produkts auf der Seite ungeklärt — **höchste Priorität nach dem Layout-Umbau.**
- **[OFFEN: Stromversorgung und Lieferumfang]** — Batterietyp, ob beigelegt, ob Akku via USB. Wird ohnehin für die BattG-/WEEE-Registrierung bei Deutsche Recycling gebraucht (BRIEFING Teil 11) → in `legal/produkt-doku/` dokumentieren und von dort ins Datenblatt übernehmen.
- **[OFFEN: Lautstärke des Signals]** — Nach dem Sample ehrlich beschreiben („ein Piepen, kein angenehmer Gong"), nicht in dB. Keine dB-Angaben, das ist die Ohrstöpsel-Regel und gilt hier aus Vorsicht mit.
- **[OFFEN: eigene Bildschirmzeit]** — Echter Screenshot des Inhabers für Sektion #14 und für den Pflicht-Ad-Hook. Die echte Zahl nehmen, auch wenn sie unspektakulär ist; gerade eine unrunde niedrige Zahl wirkt menschlich. Screenshot in `assets/` ablegen.
- **[OFFEN: Rücksendekosten]** — Wirtschaftlich entscheiden, ob Fokuwa das Porto übernimmt (bei ~5 € tragbar und ohnehin die Rechtsfolge nach § 357 BGB, wenn nicht ausdrücklich anders informiert wurde). Erst nach der Entscheidung wird #21 final formuliert — die Zusage muss stimmen.
- **[OFFEN: Preisanker Fokus-Apps]** — Monatspreise gängiger Fokus-Apps recherchieren und **mit Quelle** belegen, bevor der Vergleich im Kaufpanel steht. Keine geschätzte Spanne.
- **[OFFEN: 7-Tage-Fokus-Challenge PDF]** — Laut BRIEFING Teil 4 die einzige V1-Zugabe, kommt auf der Seite bisher gar nicht vor. Sobald das PDF existiert, an drei Stellen sichtbar machen (Kaufpanel, FAQ-Lieferzeit als Wartezeit-Überbrückung, kleiner Block vor dem Kauf-Abschluss).
- **[OFFEN: echte Produktfotos]** — Alles unter Leitmotiv 2.5 ist die Lösung **bis** zur ersten Charge. Danach: drei stark unterschiedliche Bildgrößen (randabfallend / groß / bewusst winzig), die Zeichnung bleibt als Erklärgrafik. Keine Stockfotos, nie.
- **[OFFEN: echte Bewertungen]** — Kommen über die Review-App nach der ersten Zustellung (BRIEFING Teil 5.5). Bis dahin bleibt es bei dem **einen** Satz aus R5. Kein Import, keine Muster-Reviews, auch nicht „exemplarisch".
- **[OFFEN: `og:url` und `canonical`]** — Erst final, wenn fokuwa.de auf die Seite zeigt. Bis dahin die absoluten URLs eintragen und beim Deploy verifizieren.
- **[OFFEN: Reihenfolge des Umbaus]** — Empfehlung: erst #1–#9 (Layout/Fläche/Gold/Motion, das ist der KI-Eindruck), dann #10–#14 (mobil, CTAs, Copy-Kern), dann Substanz #4/#17 sobald die Sample-Daten da sind, dann P3. Nach jedem Block QA-Screenshots bei 390/768/1440 px gemäß BRIEFING Teil 7.
