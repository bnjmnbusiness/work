---
name: bildanzeigen
description: Bildanzeigen (Statics) als billiges Testfeld, um die gewinnende Verkaufsbotschaft zu finden, bevor Video Geld kostet — Verhältnis Bild zu Video, Swipe oder eigenes Konzept, Swipe-Suche in der angebundenen Anzeigen-Datenbank mit echten Filtern, Erzeugung mit Produktreferenz. Laden bei Bildanzeigen, Statics, Anzeigenmotiven, Creative-Test, „welche Botschaft funktioniert", Swipe-Suche und Anzeigen-Datenbank.
---

# Bildanzeigen — das billige Testfeld

**Was hier NICHT steht:**

- Wie der Text formuliert wird, Hook-Zutaten, Recherchedokument → **`hook-und-copy`**
- Der Video-Ablauf: Skript, Storyboard, Bild-zu-Video, Schnitt → **`ki-animationsanzeigen`**
- Modelle, Kredite, Produkttreue im Video → **`ugc-video`**
- Wie Meta ausliefert und was die Auktion kostet → **`meta-auslieferung`**
- Freistellen, Hintergrundfarben, Bildfehler beheben → **`bilder-freistellen`**

⚠️ **Die Klammer über allem:** Der Massentest von Bildanzeigen setzt **bezahlte Auslieferung**
voraus — viele Motive ausspielen, Gewinner messen, Botschaft ableiten.

**Ohne Werbebudget** bleibt die **Denkweise** nutzbar (Botschaft vor Anzeige, Bild vor Video),
nicht der Messapparat. Organisch lässt sich dieselbe Frage langsamer und mit schwächerem Signal
stellen: dasselbe Motiv als Post, gezählt werden Kommentare und Speicherungen.

⚠️ **Und die Zahl der Motive richtet sich immer nach dem Budget, nicht nach der Lust.** Wie viele
gleichzeitig laufen dürfen, steht in `meta-auslieferung` unter „Budgetuntergrenze" — bei 20 €/Tag
sind es **zwei**.

---

## Das eigentliche Ziel ist die Verkaufsbotschaft, nicht die Anzeige

🔑 **Der Denkfehler, der Geld kostet: nach „einer gewinnenden Anzeige" zu suchen.** Gesucht wird
die **gewinnende Verkaufsbotschaft** — der eine Satz über Problem, Mechanismus und Ergebnis, der
bei diesem Kunden zündet.

Der Unterschied ist praktisch, nicht philosophisch. Eine Anzeige ist ein Einzelstück. Eine
Botschaft ist ein Rohstoff:

| Botschaft gefunden → wird zu |
|---|
| Videoanzeige · UGC-Clip · Shortform · Bildanzeige in fünf Layouts · Produktseiten-Überschrift · Betreffzeile · Pinterest-Pin · Ankündigungsleiste |

➡️ **Deshalb wird zuerst die Botschaft gesucht und erst danach das Format gebaut.** Wer mit dem
Video anfängt, bezahlt die teuerste Produktionsform, um eine Frage zu beantworten, die ein Bild
für einen Bruchteil beantwortet hätte.

---

## Warum Bilder zuerst und Video danach

| | **Bildanzeige** | **Videoanzeige** |
|---|---|---|
| Produktionskosten | sehr niedrig | hoch |
| Tempo | Minuten | Stunden |
| Stückzahl je Testrunde | zweistellig | einstellig |
| **Sättigung** | 🔴 **schnell** | langsam |
| **Skalierbarkeit** | begrenzt | 🟢 hoch |
| Conversion-Rate | niedriger | meist höher |

**Warum Video meist besser konvertiert:** Die Aufmerksamkeit ist **isoliert**. Beim Bild wandert
das Auge über den Feed, beim Video liegt sie für die Dauer des Clips auf einer Sache — und
Bild *und* Ton arbeiten gleichzeitig. Dazu die Konsumregel: je länger jemand mit der Marke
beschäftigt ist, desto höher die Kaufwahrscheinlichkeit.

➡️ **Daraus folgt die Rollenverteilung, nicht ein Entweder-oder:**
**Bilder finden die Botschaft. Video skaliert sie.**

⚠️ **Und der Grund, warum man nicht bei Bildern bleibt:** Sie sättigen. Dasselbe Motiv trägt nur
begrenzt Reichweite, bevor die Kosten steigen. Wer die Botschaft gefunden hat und nicht ins Video
wechselt, deckelt sich selbst.

---

## Zwei Wege zum Motiv — beide gleich stark

| Weg | Was er ist | Stärke |
|---|---|---|
| **Swipe** | fremde, nachweislich laufende Anzeige als Vorlage | weniger Unbekannte — die Struktur hat sich schon bewiesen |
| **Eigenes Konzept** | Motiv aus der eigenen Recherche heraus gebaut | unbesetzt, kein Vergleich, kein Nachahmerverdacht |

🔑 **Der zweite Weg ist unterschätzt**, weil die meisten in diesem Feld ausschließlich kopieren
können. Genau deshalb ist dort Platz. Und die alte Ausrede „mir fällt nichts ein" trägt nicht
mehr — Ideen zu erzeugen ist der Teil, den die KI kann. **Immer beide Wege in einer Testrunde**,
sonst misst man nur, wie gut man abschreibt.

⛔ **Kopiert wird nie der Text.** Was übernommen wird, ist das Gerüst. Das Verfahren steht in
`hook-und-copy` („Swipen: die Philosophie, nicht die Wörter").

---

## Swipes finden — die angebundene Datenbank

**gethookd hängt per MCP am Konto.** Die Filter sind am 15.08.2026 aus der Schnittstelle
ausgelesen, nicht aus einem Video übernommen:

| Filter | Werte | Wofür |
|---|---|---|
| `performance_scores` | `testing` 1–40 · `scaling` 41–60 · `growing` 61–80 · `optimized` 81–90 · `winning` 91+ | Vorsortierung auf Gewinner |
| `run_time` / `run_time_max` | Tage aktiv | **der beste Näherungswert** — was 60+ Tage läuft, zahlt sich aus |
| `active_ads_count` | Anzahl laufender Anzeigen der Marke | mechanisiert die Swipe-Prüfung aus `hook-und-copy` |
| `ad_format` | `image`, `video`, `carousels`, … | Statics getrennt suchen |
| `language` / `geo` | `de` / `DE` | deutscher Markt statt US-Feed |
| `creative_categories` | Zahlen-IDs | siehe unten |
| `technologies` | `shopify` | vergleichbare Betriebsgröße |
| `status` | `active` / `inactive` | läuft die Anzeige noch |

**Die Kategorien, ausgelesen (11 Stück).** Für Heimtierzubehör die vier relevanten:

| ID | Kategorie | Warum |
|---|---|---|
| **1** | Before and After | **das Format schlechthin** — Zustand vorher, Zustand nachher |
| **20** | Us vs Them | Abgrenzung gegen das Amazon-Feld |
| **18** | Features and Benefits | Merkmalsanzeigen der Wettbewerber |
| **16** | Reasons why | Listenformat, trägt lange |

*Vollständig: 2 Testimonial-Reviews · 8 Promotion and Discount · 11 FAQ Explainers ·
12 Holiday-Seasonal · 14 Humor/Fun · 17 Facts and Stats · 19 Media and Press.
`list_creative_categories` ist kostenlos und liefert die aktuelle Liste.*

⛔ **`search_ads` kostet Kredite je gelieferter Zeile.** Kontostand am 15.08.2026: **58,32**. Also
**nie breit suchen**: erst Filter setzen, `limit` klein halten, `ads_per_brand_limit` beachten
(Standard 4, damit eine Marke nicht die Seite füllt). Eine Suche mit `limit: 100` verbrennt einen
zweistelligen Anteil des Guthabens für Material, das niemand durchsieht.

⚠️ **Der Punktwert ist eine Vorsortierung, kein Qualitätsurteil.** Er ist ein abgeleiteter Wert
eines Drittanbieters, kein Umsatzbeleg — dieselbe Einschränkung gilt für die Laufzeit.
**Status ist kein Beweis.** Die Pflicht-Gegenprobe des Skeptikers bleibt.

---

## Das 10-Punkte-Raster für Anzeigen-Teardowns

**Jede Anzeige wird nach denselben zehn Punkten zerlegt — die eigenen genauso wie die fremden.**
Ohne festes Raster liest man aus jeder Anzeige das heraus, was man ohnehin glaubt.

1. **Hook** — die ersten drei Sekunden bzw. die erste Textzeile
2. **Skript** — der Argumentationsgang in einem Satz
3. **Szene für Szene** — was ist wann zu sehen
4. **Schnitt** — Tempo, Übergänge, Länge
5. **Ton** — Musik, Sprache, Stille
6. **Framework** — PAS · AIDA · Reframe · Szenario · Selbstselektion · reine Produktbeschreibung
7. **Psychologischer Auslöser** — was genau soll der Leser fühlen
8. **Zielgruppe** — für wen ist das erkennbar gemacht
9. **Stärken** — was funktioniert
10. **Übertragbar auf uns?** — ja / nein / nur teilweise, **mit Begründung**

⛔ **Ein Video, das nicht abgespielt wurde, ist nicht analysiert.** Die Punkte 1, 3, 4 und 5 stehen
bei Videoanzeigen **im Video**, nicht im Anzeigentext. Wer sie aus dem Vorschaubild ableitet,
erfindet sie. Dann lieber ehrlich hinschreiben: *„Video ungesehen, Punkte 1/3/4/5 offen."*
🔑 Dieselbe Familie wie „Status ist kein Beweis" — nur eine Ebene tiefer.

⚠️ **Und jede Behauptung braucht eine wiederfindbare Quelle.** Bei Meta-Anzeigen ist das die
**Bibliotheks-ID** plus Auslieferungsdatum. Ohne ID ist ein Fund keine Quelle, sondern eine
Erinnerung.

## ⚠️ Laufzeit ist ein Indiz, kein Beweis

„Seit dem TT.MM.JJJJ ausgeliefert" ist das **Startdatum**, nicht der Nachweis durchgehender
Schaltung mit relevantem Budget. **Mehrere Bibliotheks-IDs mit demselben Text sind mehrere
Anzeigen, nicht eine lang laufende.** Wer daraus „läuft seit neun Monaten, also profitabel"
macht, hat sich verrechnet.

⚠️ **Und der zweite Trugschluss im selben Filter:** Im DE-Filter erscheinen auch **paneuropäische
Kampagnen**. Eine englischsprachige Anzeige im deutschen Filter belegt keinen deutschen
Markterfolg — sie belegt nur, dass Deutschland im Zielgebiet lag.

## Vom Swipe zum eigenen Motiv — in dieser Reihenfolge

**Nicht in einer Anweisung, sondern in drei Schritten.** Wer alles auf einmal verlangt, bekommt
eine Mischung aus Analyse und Umsetzung, in der beides halb ist.

| # | Schritt | Ergebnis |
|---|---|---|
| **1** | **Warum hat diese Anzeige funktioniert?** Analysieren lassen, bevor irgendetwas gebaut wird | Wirkmechanismus benannt |
| **2** | **Jedes Element einzeln übersetzen** — Botschaft, Copy, Layout, Farben, Bildaufbau — auf die eigene Marke und die eigene Recherche | kein Abklatsch, sondern dasselbe Gerüst mit eigenem Inhalt |
| **3** | **Fertigen Bild-Prompt ausgeben lassen**, dazu zwei bis drei abgewandelte Fassungen | direkt erzeugbar, ohne selbst zu prompten |

🔑 **Schritt 2 ist der, den alle überspringen.** „Mach das für meine Marke" liefert eine Kopie mit
ausgetauschtem Logo. Elementweise durchgehen liefert ein eigenes Motiv.

➡️ **Die Recherche muss dabeiliegen** — sonst erfindet die Maschine den Kunden. Was in dieses
Dokument gehört, steht in `hook-und-copy`; für Katzenkorb sind es
`10_MARKEN\Katzenkorb\12_VOC-ROHMATERIAL.md` und `02_KUNDENSTIMMEN.md`.

---

## Erzeugen — und die eine Bedingung

**Bildmodell, Format und Kreditkosten stehen in `ugc-video`.** Hier nur, was für Bildanzeigen
anders ist:

1. **Prompt einfügen, mehrere Varianten auf einmal** (9:16). Aus vier Vorschlägen wählen kostet
   fast nichts.
2. ⛔ **Immer ein echtes Produktfoto als Referenz mit hochladen**, sobald das Produkt im Bild ist.
   Ohne Referenz erfindet das Modell das Produkt — in einem Versuch wurden aus vier Drucklaschen
   eine glatte Schraubflasche, also ein anderer Artikel als der gelieferte.
3. **Szene, Umfeld und Personen dürfen aus reinem Text entstehen.** Das Verbot gilt dem *Produkt*,
   nicht dem Hintergrund.

⚠️ **Weißer Hintergrund an der Referenz ist kein Widerspruch zur Markenregel.** Die Vorlage geht
**hinein**, sie kommt nicht heraus:

| | Hintergrund |
|---|---|
| **Referenzbild, das du hochlädst** | weiß oder freigestellt — das Modell soll das Produkt sehen, nicht die Fläche |
| **Bild, das im Shop landet** | **Marken-Creme `#f2ede4`** — Prüfbefehl in `bilder-freistellen` |

➡️ Ein gemessenes `FFFFFF` ist nur **in der Ausgabe** ein Fehler. In der Eingabe ist es richtig.

---

## Wenn der Text im Bild falsch geschrieben ist

**Das ist kein Modellfehler, sondern ein zu dünner Prompt.**

Ein Sprachmodell liest nicht alles aus einem Referenzbild aus. Es kommt nah heran, aber die
Feinheiten — welcher Text genau, in welcher Zeile, in welcher Größe, in welcher Farbe — muss man
**ausschreiben**. Wo die Angabe fehlt, rät das Modell, und Raten sieht aus wie ein verdrehter
Buchstabe.

➡️ **Bei falschem Text nicht das Modell wechseln, sondern die fehlende Stelle im Prompt
nachtragen.** Jedes Textelement wörtlich in Anführungszeichen, mit Position und Größe.

---

## Prüfliste vor der Testrunde

1. Steht die **Botschaft** fest, die getestet werden soll — oder wird nur ein Bild gebaut?
2. Sind **beide Wege** vertreten, Swipe **und** eigenes Konzept?
3. Ist die Recherche im Kontext, oder erfindet die Maschine den Kunden?
4. Wurde die Vorlage **analysiert**, bevor sie übersetzt wurde?
5. Liegt bei jedem Motiv mit Produkt ein **echtes Produktfoto** als Referenz bei?
6. Steht in der Ausgabe **Creme** statt Weiß?
7. Ist jedes Textelement im Prompt **wörtlich** ausgeschrieben?
8. Wenn ein Motiv gewinnt: Wandert die Botschaft ins Video, oder bleibt sie im Bild stecken?
   ⛔ **Und wenn ja, dann in einen EIGENEN Anzeigensatz.** Das Video zum Gewinnermotiv in dieselbe
   Gruppe zu legen, frisst dem Bild das Budget weg und zerstört genau den Vergleich, den du
   gerade gewonnen hast. → `meta-auslieferung`
