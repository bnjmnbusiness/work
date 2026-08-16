---
name: ugc-video
description: UGC- und Produktvideos mit KI erstellen (Higgsfield, Sora, Veo, Kling) — Format, Modellwahl, Kreditplanung und Produkttreue. Enthält die Grenze zwischen generierter Szene und echtem Produkt sowie die Rechnung, welches Modell bei welcher Stückzahl trägt. Laden bei allen Arbeiten an Videos, Reels, TikToks, Creatives, Werbespots oder UGC.
---

# UGC-Video mit KI

**Werkzeug: Higgsfield** (Stand 08/2026 — bündelt Sora 2, Veo 3.1, Kling 3.0, Seedance 2.0,
dazu eigene Ad-Werkzeuge). Die Regeln hier gelten aber für jedes KI-Videowerkzeug.

🔑 **Ein Werkzeug deckt alle Clip-Arten ab** — B-Roll · Scroll-Stopper · UGC · Podcast-Optik ·
Animation. **Für keinen Clip-Typ im Storyboard wird ein zweites Werkzeug oder zusätzliches Budget
gebraucht.** Wer das nicht weiß, plant Clips weg, die eigentlich möglich sind.

➡️ **Diese Datei: Format, Kredite, Produkttreue, Handwerk.** **Wie ein Video entsteht** (Skript,
Storyboard, Bild-zu-Video, Schnitt) steht in **`ki-animationsanzeigen`**. Nicht doppelt pflegen.

---

## Demonstration schlägt Testimonial

Der Hebel guter Produktvideos ist ohnehin nicht die Meinung, sondern **das Zeigen**.

| Statt | Besser |
|---|---|
| „Ich liebe diesen Korb" | Katze geht am zerfledderten Karton vorbei → legt sich in den Korb. Ohne ein Wort. |
| KI-Person hält das Produkt hoch | Hände (keine erkennbare Person) demonstrieren die Funktion |
| „Hat mein Leben verändert" | ein sachlicher Satz in **Markenstimme**, nicht in Kundenstimme |
| Auspack-Reaktion | Problem zeigen (der Karton, in dem sie seit Monaten schläft), dann Lösung zeigen |

**Die Tonspur ist Markenstimme, nicht Kundenstimme.** „Wir haben das ausgesucht, weil …" ist
zulässig. „Ich habe das gekauft und …" ist es nicht.

🔑 **Der stärkste Winkel für KI-Video ist „ehrlich statt erfunden"**, weil er die Einschränkung zur
Position macht: eine neue Marke ohne gekaufte Bewertungen, die genau deshalb nichts vortäuscht.
Die Winkel selbst stehen in der `CLAUDE.md` der Marke, nicht hier.

---

⚠️ **Ein handwerklicher Punkt, der leicht durchrutscht:** KI-Modelle setzen gern markenähnliche
Logos auf Koffer, Kleidung und Verpackungen. Jedes Frame daraufhin ansehen — das ist kein
Regelthema, sondern eines, das dir sonst die Anzeige zerschießt.

---

## 🔑 Produkttreue — der wichtigste handwerkliche Punkt

**Das Produkt im Video muss das Produkt sein, das ankommt.** Die Hausregel aus
`bilder-freistellen` gilt für Video genauso: *am Produkt selbst wird nie etwas verändert* — was im
Video anders aussieht als im Karton, kommt als Retoure zurück.

KI-Video neigt genau dazu: Fächer werden erfunden, Reißverschlüsse wandern, Farben kippen,
Proportionen ändern sich zwischen zwei Frames.

**Deshalb:**
1. **Immer vom echten Produktbild ausgehen** — Higgsfields *Product-to-Video* bzw.
   *Draw-to-Video* setzt ein reales Produkt in eine generierte Szene, statt es zu erfinden.
   **Text-to-Video ohne Produktbild ist für Produktaufnahmen unbrauchbar.**
   🔑 **Die Grenze verläuft am Produkt, nicht am Verfahren.** Startbilder per Text-zu-Bild zu
   erzeugen ist richtig und der Normalfall (`ki-animationsanzeigen`) — Szene, Raum, Licht, Hände,
   Personen dürfen alle generiert sein. **Sobald das Produkt im Bild ist, muss das echte Foto als
   Referenz mitlaufen.** Ohne diese Bedingung ist der Weg gesperrt: In einem Versuch wurden aus
   vier Drucklaschen eine glatte Schraubflasche — ein anderer Artikel als der gelieferte.
2. **Jeden Clip Frame für Frame gegen das Produktfoto halten.** Zählt die Fächer. Prüft die Farbe.
3. **Bei Abweichung: verwerfen, nicht ausbessern.** Ein Clip, in dem das Produkt „fast" stimmt,
   erzeugt genau die Retouren, die die Kundenrecherche als Hauptproblem ausweist — **sieben von
   acht Kundeneinwänden sind Waren- und Logistikprobleme, keine Textprobleme.**
   Belegbasis für Katzenkorb: `10_MARKEN\Katzenkorb\12_VOC-ROHMATERIAL.md` und
   `02_KUNDENSTIMMEN.md`.

⚠️ **Und die ehrliche Konsequenz:** Solange keine eigenen Fotos existieren, entsteht jedes Video
aus Lieferantenbildern. Das begrenzt, was seriös zeigbar ist. **Eigene Aufnahmen bleiben der
größte Hebel** — für Video noch mehr als für Fotos.

---

## 💳 Kredite planen, bevor generiert wird

⛔ **Keine Higgsfield-Preise aus diesem Skill übernehmen — und aus keinem Blog.** Geprüft am
03.08.2026: Die Preisseite zeigt **verschiedenen Besuchern verschiedene Tarife und Beträge**
(„Personal discount offer expires in …", laufende Countdowns, wechselnde Stufennamen). Zwei
unabhängige Prüfungen am selben Tag sahen einmal *Starter/Plus/Ultra 19/59/250 €* und einmal
*Basic/Plus/Max 9/49/79 €*. **Maßgeblich ist allein, was im eigenen eingeloggten Konto an der
Kasse steht.** Preise stehen als Zahl in **keiner** Datei — sie veralten binnen Tagen.

🔑 **Stabil und rechenbar sind dagegen die Kreditkosten je Generierung** (mehrfach bestätigt):

| Modell | Kredite je **5 Sekunden** |
|---|---|
| **Kling 3.0**, 720p | **7** |
| Seedance 2.0 Fast, 720p | 17 |
| Seedance 2.0, 720p | 22 |
| Seedance 2.0, **1080p** | **45** |
| Seedance 2.0, 4K | 110 |
| Nano Banana Pro (Bild) | 2 je Bild |
| **Marketing Studio**, Knopf GENERATE | **150 für 15 s** (nicht je 5 s) |

🔴 **Marketing Studio ist die mit Abstand teuerste Tür ins selbe Haus.** Ein 15-Sekünder kostet
dort **150** Kredite, derselbe Clip über **Kling 3.0 720p rund 21** — Faktor 7. Am 07.08.2026
standen 489 Kredite im Konto: **3 Marketing-Studio-Videos gegen etwa 23 Kling-Videos.**
➡️ **Regel: Feintuning läuft in Kling. Nur der Take, der sitzt, darf durch Marketing Studio.**
Wer die Prompt-Iteration dort fährt, ist nach drei Fehlversuchen blank.

➡️ **Daraus folgt die wichtigste Entscheidung, und sie betrifft nicht den Tarif, sondern das
Modell.** Ein 15-Sekünder kostet bei Seedance 1080p **135 Kredite**, bei Kling 3.0 720p **21**.
Das ist Faktor 6. Bei 1.000–1.200 Kreditien im Monat heißt das rund **8–9 Videos** gegen **etwa
57**.

## 🔑 Die Rechnung oben gilt nur, solange man das Unlimited-Modell übersieht

**Im Plus-Plan trägt Kling 3.0 ein `UNLIMITED`-Badge** (im Konto gesehen am 06.08.2026). Dann
kostet ein Clip **0 Kredite** — aber **nur in der Standard-Qualität**. Im Generieren-Panel steht
dazu klein `Change to std for Unlimited`.

⚠️ **Und genau da liegt die teure Falle:** Die Voreinstellung ist **4K**, und dort kostet
derselbe Clip **30 Kredite**. Wer sie stehen lässt, verbraucht ein 840-Kredit-Konto nach **28
Clips** — für Material, das ohnehin als Short ausgespielt wird und die 4K nie zeigt.

➡️ **Vor jeder Video-Generierung diese eine Zeile prüfen.** Sie ist unscheinbar, sitzt unter dem
Modellnamen und entscheidet über den gesamten Monatsverbrauch.

**Was daraus folgt:** Für Kanäle, die von **Menge** leben, ist die Kreditfrage bei Kling gar
keine mehr — Kredite werden dann nur noch für **Bilder** gebraucht (Nano Banana Pro, 2 je Bild;
das Panel zeigt „Generate ✦ 8" für 4 Bilder). Unlimited läuft dafür in der **normalen**
Warteschlange, also langsamer als die Kredit-Generierung.

📋 **Kling 3.0 kann außerdem mehr, als die Tabelle oben vermuten lässt:** **3–15 Sekunden** frei
wählbar (nicht nur 5er-Schritte), Audio, **Start- *und* End-Frame direkt im Panel**, dazu ein
`Multi-shot`-Schalter. Für Frame-Ketten braucht es also kein Spezialmodell — `Wan 2.7`
(„first and end frame control") und `Kling Motion Control` (Bewegung von einem Video auf ein
Bild übertragen, 3–30 s) sind trotzdem einen Blick wert.

⚠️ **„~53 Videos im Monat" auf der Preisseite gilt für 720p bei 5 Sekunden** — nicht für die
Länge und Qualität, die man tatsächlich postet. Immer selbst nachrechnen:
`Kredite ÷ (Satz je 5 s × Länge/5)`.

**Und deshalb hängt die Modellwahl am Kanal:**
- **Organisch** lebt von **Menge**. Dort ist das günstige Modell fast immer richtig — 720p reicht
  für den Feed, und fünfzig mittelmäßige Versuche schlagen fünf perfekte.
- **Bezahlt** lebt von **wenigen guten** Motiven. Dort lohnt das teure Modell.

🔑 **Und innerhalb eines Videos noch einmal — die Regel, die am meisten Kredite spart: das teure
Modell nur für den HOOK-Clip.** Alles nach den ersten Sekunden läuft auf dem günstigen. Begründung
steht in `hook-und-copy`: Der Hook entscheidet praktisch allein darüber, ob der Rest überhaupt
gesehen wird — dort ist Bildqualität ein Hebel, danach kaum noch.

➡️ **Was das rechnerisch ausmacht:** Ein 30-Sekünder aus sechs Clips kostet komplett im teuren
Modell ein Vielfaches von derselben Anzeige mit **einem** teuren Clip und fünf günstigen. Bei
gleicher Wirkung.

⚠️ **Das teuerste Modell ist nicht automatisch das mit den meisten Krediten je Generierung.**
Wenn ein besseres Modell im ersten Versuch trifft und das billigere vier Anläufe braucht, ist das
teure unterm Strich günstiger. **Gerechnet wird je brauchbarem Clip, nicht je Generierung.**

**Arbeitsweise, unabhängig vom Tarif:**
1. **Erst schreiben, dann generieren.** Hook, Bildfolge und Text stehen vorher fest.
2. **Bildidee mit dem günstigen Modell testen**, nur der finale Take läuft teuer.
3. **Nie „mal schauen was rauskommt".** So verschwindet ein Monatskontingent ohne ein Video.

⚠️ **Kredite verfallen am Ende jeder Abrechnungsperiode**, es gibt keinen Übertrag. Wer im
Monat nichts produziert, verliert sie. Das Abo verlängert sich automatisch; Kündigung wirkt zum
Periodenende.

## ✅ Was für den kommerziellen Einsatz geklärt ist

Aus den Higgsfield-Nutzungsbedingungen (Stand 26.07.2026) und dem Help Center, jeweils im
Volltext gegengeprüft:

- **Kommerzielle Nutzung ist ab jedem bezahlten Tarif erlaubt.** Im Gratis-Tarif nicht praktikabel.
- **Kein Wasserzeichen auf bezahlten Tarifen** — „On any paid plan, generations come without a
  watermark".
  ⚠️ `[OFFEN: ob eine über Seedance erzeugte Datei ein ByteDance-eigenes Zeichen trägt, ist nur
  durch eine Testgenerierung zu klären — vor dem Kauf einmal prüfen.]`
- **UGC-Builder, „Speak" und Start-/End-Frame gibt es erst ab der mittleren Stufe.** Die
  Einstiegsstufe kann kein UGC — wer sie für UGC kauft, kauft am Zweck vorbei.
- **Unlimited-Aktionen laufen nur über die Website**, nicht über MCP/CLI/Canvas, und werden bei
  Last gedrosselt (normale Warteschlange; Kredite laufen in der Prioritätsschlange).
- ⛔ **Die Bedingungen verbieten Darstellungen Minderjähriger ausdrücklich auch dann, wenn sie
  „synthetic" sind.** Keine Kinder im Bild, auch keine erfundenen.
- **Betreiber ist Higgsfield, Inc. (USA).** Preise sind **netto**: „Prices exclude VAT and local
  taxes, calculated at checkout". → Für einen Kleinunternehmer ohne Vorsteuerabzug sind **19 %
  aufzuschlagen**, egal ob der Anbieter sie berechnet oder § 13b greift.

## 🔴 Die zwei Einstellungen, die 20.000 Views wertlos gemacht haben (Befund 06.08.2026)

Ein Kanalsatz hatte auf TikTok/YouTube/Instagram/Facebook rund **20.000 Views und NULL
Website-Besucher**. Es lag nicht an den Videos. Zwei Ursachen, beide unsichtbar, beide beim
Hochladen entstanden:

**1. „Speziell für Kinder" auf YouTube (`made for kids`).** Bei mindestens drei der
bestperformenden Shorts stand die Zielgruppe auf „Ja, speziell für Kinder" — **selbst
gesetzt beim Upload**. Folgen, die YouTube dann still abschaltet:
- **Kommentare deaktiviert** (und Kommentare sind das stärkste Ausspielsignal)
- **Benachrichtigungen an Abonnenten deaktiviert**
- keine Karten/Endcards, keine personalisierte Ausspielung
- ➡️ und das Schlimmste: **YouTube spielt den Clip an ein KINDER-Publikum aus.** Kinder kaufen
  nichts. Die Views sind echt und trotzdem wertlos.
- **Prüfen:** Studio → Video → Zielgruppe. **Massenfix:** Inhalte → alle markieren →
  *Bearbeiten* → *Zielgruppe* → „Nein, nicht speziell für Kinder".
- ⚠️ Das ist eine **rechtliche Erklärung** (COPPA) — sie muss der Inhaber selbst setzen. Bei
  Produkten, die Erwachsene für ihren Haushalt kaufen, ist „Nein" die wahrheitsgemäße Angabe.
- 🔑 **Bei JEDEM Upload prüfen.** Die Frage kommt im Upload-Dialog und ist mit einem
  Fehlklick falsch gesetzt.

**2. „Link in Bio" auf einer Plattform, die keine Bio hat.** Sieben von elf
YouTube-Beschreibungen sagten „Link in Bio" bzw. „Link im Profil" und nannten die Domain als
**reinen Text** (`marke.de`). YouTube verlinkt nur, was mit **`https://`** beginnt.
- ➡️ **Regel: In JEDE YouTube-Beschreibung als ERSTE Zeile
  `Hier bestellen: https://<domain>/?utm_source=youtube`.** Nur dann ist er klickbar und
  steht in der eingeklappten Vorschau.
- ⚠️ Und **TikTok ist für Klicks derzeit eine Sackgasse:** Der Website-Link braucht 1.000
  Follower **oder** ein Business-Konto — und Business-Konten verlangen seit 2026 die
  **Unternehmensverifizierung** (Gewerbeanmeldung hochladen). Instagram/YouTube auf TikTok zu
  verknüpfen hat eigene Hürden (10k YouTube- bzw. 1k TikTok-Follower).
  ➡️ **Solange: TikTok = Reichweite, YouTube + Instagram = die Klicks.**

## Format und Handwerk

| | |
|---|---|
| Format | **9:16 vertikal**, 1080×1920 |
| Länge | 8–15 Sekunden. Länger nur, wenn die Zuschauerbindung es trägt |
| **Hook** | Problem zeigen, nicht Produkt. **Zeitfenster und Zutaten: `hook-und-copy`** — dort steht die eine gültige Fassung |
| Untertitel | **immer** — der Großteil sieht ohne Ton |
| Optik | bewusst **nicht** hochglänzend. Zu saubere KI-Optik liest sich als Werbung und wird weggewischt |
| Erstes Bild | kein Logo, kein Markenname. Das kommt am Ende |

⚠️ **Bildsprache — offene Frage, nicht entschieden:** Alle relevanten Wettbewerber zeigen
**Menschen, Tiere oder Hände in echten Räumen**. Wir haben freigestellte Produkte auf Creme. Ob
das im Feed Nachteil oder Aufmerksamkeitsvorteil ist, ist **nicht belegt** — als ersten A/B-Test
aufsetzen, nicht vorab entscheiden.

## 🔑 Was beworben wird — nicht das Einzelprodukt

Aus der Unit-Economics-Rechnung der Marke: Einzelprodukte brauchen **3–8,6 % Kaufquote**, kalter
Verkehr liefert 0,5–2,1 %. **Nur die Mengenstaffel kommt in den erreichbaren Bereich**
(1,8–2,1 %). Welche Stufen und Prozentsätze gerade gelten, steht in der `CLAUDE.md` der Marke.

➡️ **Das Video zeigt die Mehrfachnutzung**, nicht das Einzelstück: zwei Körbe für zwei Katzen.
Der Anlass ist ehrlich — zwei Katzen teilen keinen guten Platz, die eine besetzt ihn und die
andere weicht aus.
⛔ **Nie Bündel aus verschiedenen Produkten** — der Sammel-Link verliert die Farbwahl.

## Namen und Ablage

**Creative:** `[Produkt]_[Angle]_[HookNr]_[Format]_[Version]` → `Katzenkorb_Karton_H03_9x16_v2`
Ohne saubere Namen ist die Auswertung nach zwei Wochen nicht mehr lesbar.

**Ablage:** `assets\ads\` im Markenordner. ⛔ **Nicht ins `theme\`** — dort landet nur, was
wirklich im Shop eingebunden ist, und Videodateien sind groß.

## Nach dem Schalten

1. **Winner UND Loser** einzeln auswerten — Hook, Bildaufbau, erste Sekunde, Abbruchpunkt.
   Aus Losern lernt man mehr.
2. **Wo bricht die Zuschauerbindung ein?** Der Abbruchpunkt sagt, welche Sekunde nicht trägt.
3. Winner klonen, **eine** Variable ändern. Zwei Änderungen gleichzeitig = kein Erkenntnisgewinn.
4. Ergebnis im Markenordner festhalten und in diesen Skill zurückspielen.

⛔ **Anzeigen schalten und Geld ausgeben macht der Inhaber.** Der Assistent bereitet bis zum
letzten Klick vor.
