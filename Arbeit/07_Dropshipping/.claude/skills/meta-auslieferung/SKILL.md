---
name: meta-auslieferung
description: Wie Meta entscheidet, welche Anzeige ausgespielt wird, und wie man dagegen testet — die vier Filterstufen, die Wertgleichung der Auktion, warum das Creative die Zielgruppe ist, der CBO-Testaufbau mit Konzepten je Anzeigengruppe, Budgetuntergrenze je Creative, die Einstellungen die aus müssen, Lernphase und Signalqualität. Laden bei Kampagnenaufbau, Testaufbau, hohen CPMs, schlechter Auslieferung, Zielgruppen- und Gebotsfragen, Budgetaufteilung, Lernphase, EMQ/Conversions API, Andromeda und „warum wird meine Anzeige nicht ausgespielt".
---

# Meta-Auslieferung — die Maschine hinter der Anzeige

Das Creative ist die Kunst. **Die Auslieferung ist Rechnen** — und sie entscheidet, ob dein
Creative überhaupt jemanden erreicht.

**Was hier NICHT steht, damit es nicht doppelt gepflegt wird:**

- Wie der Text und der Hook entstehen → **`hook-und-copy`**
- Wie die Seite gebaut wird, auf der der Klick landet → **`verkaufsseite`**
- Warum es trotz Auslieferung nicht verkauft, LTV/CAC, Zahlen deuten → **`constraint-diagnose`**
- Konto, Portfolio, Pixel, Datensatz, Reverse Charge einrichten → **`meta-setup`**

⚠️ **Markenzahlen, Ziel-CPA und Kill-Regeln stehen in keinem Skill.** Sie gehören in die
`CLAUDE.md` der Marke und werden dort nachgeschlagen, nicht hier vermutet.

---

## Was in 200 Millisekunden passiert

Jedes Mal, wenn jemand den Daumen bewegt, entscheidet Meta in einem Fenster von rund **200
Millisekunden**, welche Anzeige diesen einen Platz bekommt. Darum bewerben sich **zig Millionen**
Anzeigen gleichzeitig. Vier Stufen sieben sie aus:

| # | Stufe | Von → Auf | Worum es geht |
|---|---|---|---|
| 1 | **Retrieval** | zig Mio. → Mio. | Ist die Anzeige für diesen Menschen **überhaupt im richtigen Feld**? |
| 2 | **Light Ranking** | Mio. → Tausende | Grobe Vorsortierung, rechnerisch billig |
| 3 | **Heavy Ranking** | Tausende → Hunderte | Hier wird **die Wertgleichung** gerechnet |
| 4 | **Auktion** | Hunderte → 1 | Der höchste Gesamtwert gewinnt den Platz |

🔑 **Der praktische Nutzen dieser Tabelle:** Deine echten Wettbewerber sind nicht zehn Millionen
Werbetreibende. Ab Stufe 3 sind es **ein paar Hundert**. Erst ab dort ist „die Konkurrenz" eine
sinnvolle Kategorie — davor verlierst du gegen Relevanz, nicht gegen Budget.

---

## Stufe 1 — dein Creative **ist** die Zielgruppe

Retrieval ist der datenintensivste Schritt, und genau hier liest Meta dein Creative aus, um zu
bestimmen, wem es gezeigt wird. Ausgewertet wird unter anderem:

| Signal | Was Meta daraus schließt |
|---|---|
| **Hook** und Skript | Thema, Problembewusstsein, Sprachniveau |
| **Wer im Bild ist** | Alter, Geschlecht, Lebenslage der Zielgruppe |
| **Format** | Feed, Reel, Story — und welches Publikum dort sitzt |
| **Copy** | Kaufabsicht, Nische, Preisklasse |
| **Vorschaubild** | derselbe Zweck wie der Hook, nur statisch |
| **Landingpage** | wonach die Seite aussieht, zählt mit |

**Das konkrete Beispiel, an dem man es begreift:** Zeigt dein Video eine 55-jährige Frau, spielt
Meta es **an ältere Frauen** aus. Ohne eine einzige Einstellung im Anzeigensatz.

➡️ **Daraus folgt ein Hebel, den fast niemand bewusst benutzt: Du castest deine Zielgruppe über
das Bild.** Wenn du Katzenhalter erreichen willst, muss eine Katze im Bild sein und benutzen, was
du verkaufst — nicht das Produkt auf weißem Grund liegen.

### Andromeda — warum das jetzt so stark gilt

Andromeda war ein Umbau **genau dieser Sortierstufe**. Auslöser war die Flut an KI-Creatives:
Metas altes Verfahren kam mit der Menge nicht mehr mit. Seitdem zieht Meta die Zielgruppe
**überwiegend aus dem Creative**, nicht mehr aus dem, was du im Anzeigensatz einstellst.

**Was das für die Struktur heißt:**

| Alt | Neu |
|---|---|
| Interessen, Lookalikes, Custom Audiences stapeln | **breit laufen lassen** |
| Zielgruppen fein schneiden | **Advantage+ Platzierungen** an, dem Algorithmus Raum geben ⚠️ die Advantage+ **Creative**-Verbesserungen dagegen alle AUS — siehe „Einstellungen" |
| Retargeting mit gepflegten Listen | oft **ohne jede Zielgruppe**, höchstens Käufer ausschließen |

⚠️ **„Breit" heißt nicht „alles Meta überlassen".** Metas Vorschläge im Werbeanzeigenmanager sind
kein neutraler Rat — siehe unten. Raum geben ja, blind folgen nein.

⚠️ **Und die ehrliche Einschränkung:** Enge Zielgruppen sind nicht verboten, sie tragen nur kaum
noch hohe Budgets. Als kleines Testfeld sind sie in Ordnung; als Fundament einer Skalierung nicht.

---

## Stufe 3 — die Gleichung, an der alles hängt

Meta hat diese Formel selbst veröffentlicht und später wieder zurückgezogen. Sie ist der Grund,
warum gute Anzeigen **billiger** werden statt nur besser zu laufen:

```
Gesamtwert = Gebot × geschätzte Handlungsrate      ← was DU der Plattform wert bist
           + Anzeigenqualität und Nutzererlebnis   ← was der NUTZER davon hat
```

Und die Handlungsrate zerfällt bei Kaufkampagnen weiter in:

```
geschätzte Handlungsrate = geschätzte Klickrate × geschätzte Klick-zu-Kauf-Rate
```

**Damit hat die Gleichung drei Stellschrauben — und zwei davon kosten kein Geld:**

| Faktor | Was ihn treibt | Wo es steht |
|---|---|---|
| **Gebot** | Budget und Gebotsstrategie | unten, „Auktion" |
| **Geschätzte Klickrate** | Hook, Bild, erste Sekunde | **`hook-und-copy`** |
| **Klick-zu-Kauf-Rate** | Angebot, Seite, Preis, Vertrauen | **`verkaufsseite`** |
| **Nutzererlebnis** | keine Täuschung, keine Ködertaktik | siehe unten |

🔑 **Das ist die Kernaussage des ganzen Skills.** Wer keine hohen Gebote fahren kann, gewinnt die
Auktion über die anderen beiden Faktoren. Ein Creative mit hoher Klickrate und eine Seite, die
verkauft, senken den Preis, den du für dieselbe Aufmerksamkeit zahlst. **Deshalb ist ein gutes
Creative kein Optikthema, sondern ein Einkaufspreis.**

⚠️ **„Geschätzte Klickrate" ist in der Praxis mehr als die CTR.** Sie ist die Summe der weichen
Kennzahlen: Hook-Rate, Hold-Rate, CPC, CPM, Kosten je 3-Sekunden-Aufruf. Alles, was misst, ob
Leute hängenbleiben und klicken.

### Der Widerspruch, der keiner ist

`constraint-diagnose` sagt: **die Conversion-Rate ist ein Indikator, kein Engpass.** Hier steht
sie als Faktor in der Auktion. Beides stimmt, weil es zwei verschiedene Fragen sind:

| Frage | Rolle der Conversion-Rate |
|---|---|
| „Woran liegt es?" | **Anzeige**, die sagt, dass irgendwo ein Knick sitzt — nicht wo |
| „Was zahle ich für Reichweite?" | **direkter Eingabewert** in Metas Bewertung deiner Anzeige |

➡️ **Eine schwache Seite kostet dich also zweimal:** einmal die Käufe, die nicht zustande kommen,
und einmal den höheren Preis für jeden weiteren Besucher.

---

## Stufe 4 — die Auktion und die Gebotsstrategie

| Strategie | Was sie tut | Wann sinnvoll |
|---|---|---|
| **Niedrigste Kosten** (Auto) | Meta holt so viele Conversions wie möglich fürs Budget | Standard. Auch Konten mit fünf- bis sechsstelligem Tagesbudget laufen so und sind profitabel |
| **Kostenobergrenze** | Deckel auf den **Durchschnitts**-CPA | wenn eine harte Marge je Kunde eingehalten werden muss |
| **Gebotsobergrenze** | Deckel auf das **Gebot** je Auktion | maximale Kontrolle, geringere Auslieferung, Handarbeit |

🔴 **Der teuerste Denkfehler in diesem Abschnitt:** zu glauben, man käme über die Gebotsstrategie
von 1.000 € auf 10.000 € Tagesumsatz. **Man kauft sich nicht per Media-Buying aus einem
Geschäftsproblem heraus.** Gebotsstrategien lösen genau ein Problem: Kontrolle über den
Einkaufspreis je Kunde.

➡️ **Auswahlregel: nimm die Strategie, die deinen aktuellen Engpass angeht** — und den bestimmst
du mit `constraint-diagnose`, nicht mit der gerade beliebtesten Methode.

---

## Die Lernphase — was daran stimmt und was nicht

**Die Theorie:** Ein Anzeigensatz sammelt Conversions, lernt deinen Kunden kennen und wird danach
stabil.

**Die Praxis:** Anzeigen lernen **nie auf**. Es gibt keinen Zustand „fertig gelernt und ab jetzt
zuverlässig". Alles, was läuft, stirbt irgendwann — das ist der Kreislauf, nicht die Ausnahme.

⚠️ **Bei kleinem Budget sehen Ergebnisse aus wie eine Sinuskurve.** Ein guter Tag, ein
katastrophaler Tag, wieder ein guter. Bis in den Bereich von rund 1.000 € Tagesausgabe ist das
**normal**, nicht kaputt. Meta ist eine Plattform voller Menschen mit Stimmungen; Konstanz gibt es
dort nicht zu kaufen.

➡️ **Im Zweifel herauszoomen.** Nie einen Tag gegen den nächsten stellen. Sieben Tage, besser die
größte Datenmenge, die verfügbar ist. Wer täglich entscheidet, entscheidet emotional.

⛔ **Nicht an der Lernphase herumoptimieren.** In sehr vielen Fällen lautet die richtige Antwort
schlicht: **bessere Anzeigen machen.**

⚠️ **Und die Lage in diesem Betrieb:** Bei einem Werbebudget von rund 150 €/Monat je Marke wird
die Lernphase **strukturell nicht erreicht**. Das ist kein Defekt, den man wegoptimiert — es
heißt nur, dass die Lernphase als Steuerungsgröße ausfällt und nach Klickrate, Hook-Rate und
Kosten je Seitenaufruf entschieden wird (siehe „Budgetuntergrenze" unten).

---

## Signalqualität — EMQ und Conversions API

Meta optimiert auf die Daten, die es zurückbekommt. Je besser die Daten, desto eher lernt es,
wer kauft.

- **EMQ** (Event Match Quality) steht im Events Manager am **Purchase-Event**, Skala 1–10.
- **Conversions API** schickt dieselben Ereignisse **serverseitig** statt nur über den Browser.
  Seit iOS 14 können Nutzer die Browserverfolgung abschalten — serverseitig kommt trotzdem an.

✅ **Was zu tun ist:** gute Daten schicken. CAPI läuft bei Shopify über den Vertriebskanal,
Einrichtung steht in **`meta-setup`**.

⚠️ **Und die Ernüchterung, die selten jemand ausspricht:** Ein direkter Zusammenhang zwischen
hohem EMQ und profitablen Anzeigen ist **nicht belegt**. Es gibt Konten mit EMQ 9,8 und schlechten
Zahlen — und hochprofitable Konten mit einem **Chancenwert von null**. Der Wert ist ein Hinweis,
keine Zielgröße.

➡️ **Signalqualität verbessern: ja. Strategie darauf bauen: nein.** Wie unzuverlässig die
Zuordnung im Werbekonto insgesamt ist und woran man stattdessen misst, steht in
`constraint-diagnose`.

---

## Der Testaufbau nach Andromeda

Variationen sind **nicht** tot — aber ihr Platz hat sich verschoben. Das ist der Kern, und er
lässt sich nicht als Verhältnis merken, sondern nur als **Reihenfolge**:

| | Vorher | **Nach Andromeda** |
|---|---|---|
| Aufbau | **ein** Konzept, danach viele Variationen davon | **viele Konzepte parallel**, je Konzept nur wenige Variationen |
| grobe Gewichtung | 80 % Variationen / 20 % neue Konzepte | **umgekehrt: 20 / 80** |

⛔ **„Variation-Spamming" auf einen Gewinner trägt nicht mehr wie früher.** Wer einen Treffer
findet und daraus fünfzehn Abwandlungen baut, arbeitet nach dem alten Muster.

**Die Struktur, die daraus folgt:**

```
CBO-Kampagne  —  Budget liegt auf KAMPAGNENebene
   ├── Anzeigensatz 1  =  Konzept A im Format 1  →  2–5 Anzeigen
   ├── Anzeigensatz 2  =  Konzept B im Format 2  →  2–5 Anzeigen
   ├── Anzeigensatz 3  =  Konzept C im Format 3  →  2–5 Anzeigen
   └── … 3–5 Konzepte im Normalfall, bei großen Produkttests bis zu 10
```

🔑 **Format und Konzept sind zwei verschiedene Dinge, und beide müssen je Anzeigensatz eindeutig
sein:**

| | |
|---|---|
| **Format** | wie die Anzeige **aussieht** — KI-Animation · native Statics · Founder-Anzeige · Mini-Podcast/VSL |
| **Konzept** | wie die **Idee** in dieses Format eingepasst ist |

⛔ **Zwei Formate nie im selben Anzeigensatz.** Das gilt nicht nur für Bild gegen Video — auch eine
KI-Animation, ein Founder-Video und ein Podcast-Ausschnitt sind **drei Formate**, obwohl alle drei
Videos sind. **Das stärkere Format frisst das Budget des schwächeren, und das schwächere wird nie
getestet.**

**CBO** heißt nur: das Budget steht auf der Kampagne, nicht auf den Anzeigensätzen. Meta verteilt
es selbst.

🔑 **Ungleiche Verteilung ist gewollt, kein Defekt.** Es kann sein, dass ein Anzeigensatz 99 % des
Budgets bekommt und die anderen fast nichts. **Bekommt ein Creative kaum Budget, ist das selbst ein
Ergebnis** — Meta hat es vorab als schwächer eingeschätzt.
⚠️ **Aber nicht blind glauben:** Es kommt vor, dass Meta ausgerechnet die Anzeige mit den
niedrigsten Kosten je Kauf nicht ausspielt. Kein Budget ist ein Indiz, kein Urteil.

⚠️ **Und die dritte Deutung, die am häufigsten zutrifft: deine Variationen waren sich zu ähnlich.**
Hier hängt alles an der Ebene:

| Wo die 99/1-Verteilung auftritt | Was sie bedeutet |
|---|---|
| **zwischen** Anzeigensätzen (Konzept gegen Konzept) | ein **Ergebnis** — ein Konzept trägt, das andere nicht |
| **innerhalb** eines Anzeigensatzes, zwischen fast gleichen Anzeigen | ein **Artefakt deines Aufbaus** — sagt nichts über das Creative, nur über den Test |

**Beim Anlegen:** eine Anzeige fertig bauen → **zweimal duplizieren, nur das Creative tauschen** →
dann den ganzen **Anzeigensatz** duplizieren. So bleiben alle Einstellungen identisch.

### Die Budgetuntergrenze — sie begrenzt die Konzeptzahl, nicht der Ehrgeiz

**Faustregel des Praktikers: mindestens 10 $ Tagesbudget je Anzeige in der Kampagne, und nie
weniger als 50 $/Tag je Kampagne.** 9 Anzeigen = 90 $/Tag.

⚠️ **Diese Zahlen sind eine US-Praktikerregel, keine Meta-Vorgabe** — nirgends hergeleitet, und
die Ebene „je Anzeige" gibt es bei Meta gar nicht: Budget liegt auf Anzeigensatz oder Kampagne,
und Meta verteilt innerhalb eines Anzeigensatzes **absichtlich ungleich**. Auch die Lernphase
zählt je **Anzeigensatz**, nicht je Anzeige.

✅ **Der sachliche Kern trägt trotzdem, und er ist statistisch, nicht amerikanisch:** Jedes
Creative braucht genug Ausspielung, damit sein Ergebnis überhaupt Information enthält. Wer fünf
Anzeigen auf ein Budget setzt, das für zwei reicht, bekommt fünfmal Rauschen.

➡️ **Für Deutschland umgerechnet — hergeleitet aus dem Ziel-CPA, nicht aus dem Dollarkurs:
10–12 € je Creative und Tag, mindestens 3–4 Tage.** Bei CPM 14,80 € (Median Deutschland,
Aug 2025–Aug 2026) sind das 2.000–4.000 Impressionen — genug für ein belastbares Hook-Signal.

🔴 **Und die Konsequenz, die wirklich bindet: Die Zahl der Creatives richtet sich nach dem Budget,
nicht umgekehrt.** 20 €/Tag tragen **zwei** Anzeigen, nicht fünf. Fünf Anzeigen auf 20 €/Tag sind
je rund 270 Impressionen am Tag — daraus lässt sich nichts ablesen, und man tötet Gewinner per
Münzwurf.

⚠️ **Bei kleinem Budget darf der Kauf nicht das Kill-Kriterium sein.** Wenn ein Creative über
seine ganze Laufzeit weniger ausgibt, als ein Kauf im Schnitt kostet, zeigt auch ein gutes
Creative meistens null Käufe. **Dann wird nach Klickrate, Hook-Rate und Kosten je Seitenaufruf
aussortiert** — Kaufdaten sammelt man über die ganze Kampagne, nie je Anzeige.

### 🔴 Die Rechnung, bevor irgendjemand eine Kampagne baut

**Der Klickpreis ist der Anker, an dem sich entscheidet, ob 20 €/Tag überhaupt eine Frage
beantworten können.** Er ist belegt, nicht geschätzt:

| | |
|---|---|
| **Klickpreis Deutschland, Median** | **0,91 €** (superads.ai, Panel > 3 Mrd. $ Spend, Jul 2025–Jul 2026; Spanne 0,76–1,33 €) |
| 20 €/Tag ergibt daraus | **~22 Klicks/Tag**, ~154/Woche |
| Übliche Kaufquote bei kaltem Verkehr | **0,5–2,1 %** |

➡️ **Daraus folgt die einzige Zahl, die zählt: die nötige Kaufquote — und die hängt an der
beworbenen Menge, nicht am Creative.** Je höher der Deckungsbeitrag der beworbenen Stufe, desto
niedriger die Quote, die reichen muss. **Deshalb zielt jede Anzeige auf den Mehrstückkauf, nie auf
den Einzelverkauf.** Die Deckungsbeiträge stehen in der `CLAUDE.md` der Marke.

⚠️ **Die Kaufquote ist eine begründete Annahme für einen Shop ohne Bewertungen, keine gemessene
Zahl.** Der Klickpreis dagegen ist belegt. Die beiden nicht gleich behandeln.

🔴 **Monat 1 ist ein Verlustmonat, und das ist eingeplant, nicht schiefgelaufen.** 20 €/Tag sind
**714 € brutto** inklusive Reverse Charge (→ `meta-setup`) gegen realistisch 250–300 €
Deckungsbeitrag. **600 €/Monat sind ein Lernbudget, kein Umsatzkanal.**
⛔ **Wenn dieser Verlust nicht eingeplant ist, darf die Kampagne nicht starten.** Wer sie
stattdessen nach zwei Wochen im Minus abschaltet, hat den Preis der Daten bezahlt und die Daten
weggeworfen.

🔴 **Der Fehler, den die Konzept-Struktur verhindert:** Du testest ein Konzept in **einer**
Ausführung, sie floppt, du erklärst das Konzept für tot. In Wahrheit hat der Hook nicht getragen.
**Ein Konzept ist erst widerlegt, wenn mehrere Ausführungen gescheitert sind** — deshalb 2–5
Variationen je Anzeigensatz, und deshalb nie nur eine.

⛔ **Variation heißt NICHT Hook-Tausch.** Wer nur die ersten drei Sekunden austauscht, baut zwei
Anzeigen, die Meta praktisch als eine behandelt: eine bekommt alles Budget, die andere nichts, und
der Test ist wertlos.
➡️ **Innerhalb von Konzept UND Format bleiben, die Anzeige aber insgesamt anders aussehen lassen** —
andere Eröffnungsszene, anderer Bildaufbau, andere Reihenfolge der Beweise. **Große Schwünge,
nicht Feinschliff.** Der Sinn ist, Meta überhaupt etwas zum Vergleichen zu geben.

*Produktion der Varianten: `ki-animationsanzeigen`. Bildanzeigen als billigstes Testfeld:
`bildanzeigen`.*

---

## Meta hält sich nicht an die eigenen Regeln

Meta ist ein **börsennotiertes Unternehmen**, und du bist der Kunde, von dem es Geld will. Daraus
folgen drei Dinge, die sonst unerklärlich wirken:

1. **Sperrwellen kommen und gehen.** Je nach Quartalszahlen zieht Meta die Richtlinien an oder
   lässt locker. Deshalb wird dasselbe Creative bei einem freigegeben und beim nächsten abgelehnt.
   Das ist keine Logik, die du aufschlüsseln kannst — plane damit, statt sie zu verstehen.
2. **Große Werbetreibende werden anders behandelt** als kleine. Die Dokumentation gilt für alle,
   die Praxis nicht.
3. ⛔ **Metas eigene Vorschläge sind Verkaufsempfehlungen.** „Senkt deine Kosten je Ergebnis um
   11 %" ist eine Schätzung des Anbieters über sein eigenes Produkt. Der **Chancenwert** ist keine
   Leistungskennzahl — hochprofitable Konten stehen dort bei null.

🔑 **Die Haltung, die daraus folgt: alles hinterfragen.** Auch was in Metas Dokumentation steht,
auch was hier steht. **Gemessen wird am Ort der Wirkung** — im Shop, im echten Warenkorb, auf dem
Kontostand.

---

## Die Einstellungen — was an bleibt und was aus muss

⚠️ **Erst die Namensfalle, sonst wird gleich das Falsche geklickt. „Advantage+" heißt bei Meta
zweierlei, und die Empfehlung ist gegensätzlich:**

| Heißt | Ebene | |
|---|---|---|
| **Advantage+ Platzierungen** | Anzeigengruppe | ✅ **an** — Meta darf entscheiden, wo ausgespielt wird |
| **Advantage+ Creative-Verbesserungen** | Anzeige | ⛔ **alle aus** |

🔑 **Und der Grund dafür steht schon weiter oben in dieser Datei: Das Creative ist die Zielgruppe.**
Jede automatische Verbesserung verändert das Creative — Musik, Overlay, Bildausschnitt, umgeschriebener
Text. Wer Meta das Creative verändern lässt, lässt Meta **die Zielgruppe verändern**, unkontrolliert
und ohne Protokoll. Danach misst man ein Creative, das man nie gebaut hat.

**Anzeigengruppe:**

| Feld | Wert |
|---|---|
| Conversion-Ort | Website |
| Leistungsziel | maximale Anzahl Conversions |
| Conversion-Ereignis | **nur Kauf** — alles andere optimiert auf ein Ereignis, das kein Geld bringt |
| Attributionsfenster | **7 Tage Klick + 1 Tag Aufruf**, View-Through aus |
| Platzierungen | Advantage+, in der Anzeigengruppe **nichts** anfassen. ⚠️ Die einzige Ausnahme liegt eine Ebene höher: **Audience Network einmalig auf Kontoebene ausschließen** (Werbekonto → Einstellungen). Dort gilt sie für alle Kampagnen und verwässert keinen einzelnen Test |
| Alter / Geschlecht | 18–65+, beide — außer das Produkt hat nachweislich nur eine Seite |
| Start | am Folgetag früh, nicht mitten am Tag |

**Anzeigenebene — diese Schalter alle aus:**

Overlays · optische Aufhübschung · Musik · Textverbesserung · Animation · Bilderzeugung ·
Rabattcodes · Branding · Sitelinks · Produkte

⛔ **Und der eine Schalter, der wirklich Geld kostet: „Website-Ziel optimieren" abwählen.** Bleibt er
an, schickt Meta Verkehr auf Adressen **außerhalb der eigenen Domain**. Man bezahlt dann Klicks, die
gar nicht im eigenen Shop ankommen.

*Kleinigkeiten: Anzeigelink leer, Browser-Add-ons keine. Handlungsaufforderung **„Mehr dazu"** —
schnitt in fremden Tests leicht besser ab als „Jetzt einkaufen", der Unterschied ist gering.
„Jetzt einkaufen" nur, wenn der Klick direkt in den Warenkorb führt.*

**Beim Anlegen:** eine Anzeige vollständig fertig bauen, dann **duplizieren und nur das Creative
tauschen** — danach die ganze Anzeigengruppe duplizieren. Wer jede Anzeige neu anlegt, hat nach der
dritten eine abweichende Einstellung drin und misst Unterschiede, die keine sind.

## Die drei Sätze, die von 21 Minuten übrig bleiben

1. **Das Creative ist die Zielgruppe.** Hör auf, an **Zielgruppen** zu schrauben, lauf breit — die
   Grundeinstellungen des Anzeigensatzes müssen trotzdem sitzen.
2. **Mach Anzeigen, die den Daumen anhalten.** Das ist die halbe Gleichung, buchstäblich.
3. **Ruinier das Nutzererlebnis nicht.** Das ist die andere Hälfte, und sie ist der Grund, warum
   Ködertaktiken kurzfristig wirken und mittelfristig den Preis hochtreiben.

## Prüfliste vor jedem Start

1. Läuft der Anzeigensatz **breit**, oder steckt Zielgruppenarbeit drin, die das Creative
   ohnehin überschreibt?
2. **Wer ist im ersten Bild** — und ist das die Zielgruppe, die ich will?
3. Laufen **mehrere Konzepte parallel**, jedes in einem eigenen Anzeigensatz — oder ist es in
   Wahrheit ein Konzept mit vielen Abwandlungen?
4. Ist jeder Anzeigensatz genau **EIN Konzept in genau EINEM Format**, in 2–5 Ausführungen — und
   unterscheiden die sich um **mehr als den Hook**?
5. **Trägt das Budget die Zahl der Anzeigen?** 10–12 € je Creative und Tag. Wenn nicht: Anzahl
   senken, nicht Budget strecken.
6. Liegt **jedes Format in einem eigenen** Anzeigensatz — nicht nur Bild gegen Video, sondern auch
   Animation gegen Founder gegen Podcast?
7. Sind **alle Advantage+ Creative-Verbesserungen** aus und „Website-Ziel optimieren" abgewählt?
8. Ist die Seite hinter dem Klick so gut wie die Anzeige davor? *(Sie ist ein Faktor im Preis,
   nicht nur im Umsatz.)*
9. Steht die Gebotsstrategie zum **Engpass**, oder zur Mode?
10. Ist der Beurteilungszeitraum **mindestens sieben Tage**?
11. Kommt `Purchase` serverseitig an?
12. Welche Zahl in diesem Konto habe ich geglaubt, ohne sie im Shop gegengeprüft zu haben?
