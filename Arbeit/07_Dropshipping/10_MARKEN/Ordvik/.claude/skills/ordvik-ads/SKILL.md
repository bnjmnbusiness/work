---
name: ordvik-ads
description: Ordvik Ads-System — Creative-Matrix, Namenskonvention, Kill-/Scale-Regeln, Budget 20 €/Tag, Ziel-CPA und Break-even-ROAS je Produkt. Bei allen Arbeiten an Meta-/TikTok-Anzeigen, Creatives oder Kampagnenstruktur laden.
---

# Ordvik Ads-Skill

**Zahlen kommen aus `_Doku/unit-economics.md`. Hooks aus `research/insights.md`. Nie aus dem Bauch.**
Recherche-Methode: Skill `ordvik-research`.

**Wie Meta überhaupt entscheidet, wer die Anzeige sieht** — Auktion, Wertgleichung, Andromeda,
Lernphase, Gebotsstrategien — steht in **`meta-auslieferung`**. Hier stehen nur die Ordvik-Zahlen.

---

## ⛔ Vor dem ersten Werbeeuro — vier Punkte prüfen

**1. Beschaffungsweg.** Es gibt zwei, und sie ergeben verschiedene Zahlen: **Weg A** (Supplier, DDP, Preis inkl. Versand, am 24.07. schriftlich bestätigt) und **Weg B** (AliExpress einzeln, DSers zeigt weiter dorthin). **Alle Zahlen unten sind Weg A.** Auf Weg B ist Werbung nicht finanzierbar — der Reise-Spender trägt dort 1,54 € Deckungsbeitrag, weniger als zwei Klicks kosten. `[OFFEN: welcher Weg gilt?]`

**2. Purchase-Event.** ✅ **Der tote Pixel ist Geschichte** — am 01.08.2026 im eingeloggten Konto verifiziert: Im Portfolio `bnjmn.business0` liegt **genau ein** Datensatz, „Ordvik" `2475060593004232`, Meta meldet „Datensatz empfängt Events". Der alte `1695156551761856` ist nicht mehr vorhanden.
⛔ **Kanal NICHT deinstallieren.** Eine ältere Fassung dieses Skills verlangte das — die Grundlage ist entfallen, und eine Deinstallation würde jetzt Schaden anrichten.
⚠️ **Was hier offen bleibt:** Die **Conversions API steht auf „Connection pending"**, und im Datensatz sind bisher nur **3 `PageView`** angekommen — kein `Purchase`, kein `InitiateCheckout`. Bei null Bestellungen ist das plausibel, aber **unbewiesen**.
➡️ **Die Testbestellung ist der Funktionsnachweis des Trackings.** Ohne sie startet keine Kampagne — sonst zahlt man für Klicks, deren Käufe niemand zuordnen kann.

**3. Werbekonto und Zahlungsmethode.** `bnjmn.business0` hat **null Werbekonten** und keine hinterlegte Zahlungsmethode.

**4. USt-IdNr.** Ohne sie schlägt Meta 19 % auf und § 13b UStG schuldet man trotzdem → Doppelbelastung.

✅ **Nicht mehr offen:** Die Facebook-Seite **existiert** (ID `1154690714401976`, gefunden 30.07.) — sie ist nur nicht im Portfolio. Die alte Notiz „Ordvik hat keine eigene Seite" war falsch. Ebenso ist die **Domain verifiziert** (Asset `1576021010798101`).

---

## 🔴 Die Rechnung, bevor irgendjemand eine Kampagne baut

*Zahlen aus `_Doku/unit-economics.md` (Stand 01.08.2026). Klickpreis aus `research/marktrecherche-2026-07-20.md` § 3.*

| | |
|---|---|
| Klickpreis Deutschland, Median | **0,91 €** (Superads, >3 Mrd. $ Spend, Jul 2025–Jul 2026; Spanne 0,76–1,33 €) |
| 20 €/Tag ergibt | **~22 Klicks/Tag**, ~154/Woche |
| Übliche Kaufquote bei kaltem Werbeverkehr | **0,5–2,1 %** |

**Die entscheidende Zahl ist, wie viel Prozent wir brauchen — und die hängt an der beworbenen Menge, nicht am Creative:**

| Beworbenes Angebot | DB | Nötige Kaufquote | |
|---|---|---|---|
| Reise-Spender einzeln | 12,74 € | **8,6 %** | ⛔ unerreichbar |
| Kabel-Organizer einzeln | 18,16 € | 6,0 % | 🔴 |
| Kulturbeutel einzeln | 19,39 € | 5,6 % | 🔴 |
| Packwürfel einzeln | 22,01 € | 4,9 % | 🔴 |
| Organizer-Tasche einzeln | 35,71 € | 3,0 % | 🟡 |
| **Packwürfel 3×** | 60,00 € | **1,8 %** | 🟢 |
| **Kulturbeutel 3×** | 55,53 € | **1,9 %** | 🟢 |
| **Organizer-Tasche 2×** | 58,08 € | **1,9 %** | 🟢 |
| **Kabel-Organizer 3×** | 51,76 € | **2,1 %** | 🟢 |

➡️ **Das ist die wichtigste Erkenntnis dieses Skills.** Einzelprodukte verlangen 3–8,6 % — mehr, als kalter Werbeverkehr je liefert. **Bundles landen bei 1,8–2,1 % und damit erstmals *innerhalb* des üblichen Bereichs.** Wer ein Einzelprodukt bewirbt, hat verloren, bevor das erste Creative geschrieben ist.

✅ **Am 15.08.2026 auf einem zweiten, unabhängigen Weg bestätigt** — über den CPA statt über die Kaufquote: Bei deutschem Klickpreis von **0,91 €** (Median Aug 2025–Aug 2026) und 1,0–2,2 % Kaufquote kostet ein Kauf **41–91 €**. Der Deckungsbeitrag eines Einzelverkaufs liegt bei **14,60–26,07 €**. Die Lücke ist nicht knapp, sondern Faktor 2–6.
🔑 **Zwei Rechenwege, dasselbe Ergebnis: Einzelverkäufe tragen keine bezahlte Werbung.** Beworben wird die Mengenstaffel — 3× Kulturbeutel ≈ 45 € DB, 3× Packwürfel ≈ 55 € DB. **Jede Anzeige muss auf Mehrstückkauf zielen, nicht auf den Einzelkauf.**
⚠️ Die 1,0–2,2 % sind eine begründete Annahme für einen neuen Shop ohne Bewertungen, keine gemessene Zahl. Der Klickpreis dagegen ist belegt (superads.ai, Panel >3 Mrd. $ Spend).

⚠️ **Trotzdem: Monat 1 bleibt ein Verlustmonat.** 714 € brutto (inkl. Reverse Charge) gegen realistisch 250–300 € Deckungsbeitrag. **600 €/Monat sind ein Lernbudget, kein Umsatzkanal.** Wenn dieser Verlust nicht eingeplant ist, darf die Kampagne nicht starten.

✅ **Die Voraussetzung dafür ist bestätigt (01.08.2026):** Der Supplier verschickt **2–3 Stück in einem Paket**, der 3-€-Zoll fällt also je Bestellung nur einmal an. Frage 12 ist damit beantwortet, die Bundle-Zahlen gelten ohne Vorbehalt. **Ein Bundle-Creative ist jetzt der begründete Standardfall, nicht der Sonderfall.**

## Budget und Struktur

- **20 €/Tag ≈ 600 €/Monat** (Vorgabe des Inhabers). Erhöhen erst bei stabilem ROAS über ~1,8–2, dann in 20-%-Schritten.
- 🔴 **EINE Kampagne, EINE Anzeigengruppe, HÖCHSTENS ZWEI Creatives gleichzeitig.** ⚠️ Hier stand bis zum 15.08.2026 „5–6 Creatives" — das war zu viel und ist korrigiert. **Rechnung:** 20 €/Tag auf 5 Creatives sind 4 €/Tag je Anzeige, bei deutschem CPM von 14,80 € rund **270 Impressionen am Tag**. Daraus lässt sich nichts ablesen; man sortiert Gewinner per Münzwurf aus. Zwei Creatives bekommen je 10 €/Tag und damit ein belastbares Signal. Herleitung: `meta-auslieferung`, Abschnitt Budgetuntergrenze.
- ✅ **Die eigene Schwelle bestätigt das unabhängig:** „Eine zweite Anzeigengruppe lohnt erst ab ~50 €/Tag" steht seit Wochen in dieser Datei — dieselbe Größenordnung, die auch als absolute Kampagnen-Untergrenze gilt, und aus demselben Grund: **jede Ausspielungseinheit braucht ein Mindestbudget, sonst entsteht kein Signal.** Was bisher fehlte: Diese Logik gilt für **Anzeigen** genauso wie für Anzeigengruppen.
- ⚠️ **Bilder und Videos nie in derselben Anzeigengruppe** — ein Format frisst das Budget des anderen, meist gewinnen die Videos.
- **Breit targeten.** Zwei voneinander unabhängige Gründe: Bei diesem Budget zerfasert jede Segmentierung, bevor eine Gruppe Signal liefert — **und** Meta zieht die Zielgruppe seit Andromeda ohnehin aus dem Creative (`meta-auslieferung`). Zielgruppenarbeit wäre hier doppelt vergeblich.
- **Die Lernphase wird nicht erreicht** (50 Conversions/Woche; wir liegen bei ~26 Käufen im *Monat*). Ergebnisse sind ein **Creative-Test**, kein Optimierungssignal. Wer das verwechselt, dreht an Stellschrauben, die keine sind. ➡️ Bei diesem Ausgabenniveau sind Schwankungen von Tag zu Tag der Normalfall — **nie unter sieben Tagen beurteilen.**
- **Verlust in Monat 1 ist der Normalfall.**

---

## Welches Produkt beworben wird

**Stand 01.08.2026 — Weg A (Supplier), inkl. Reverse Charge.** Ziel-CPA netto = der Betrag, der bei Meta auf der Rechnung stehen darf.

| Produkt | Ziel-CPA netto | BE-ROAS real | Rolle |
|---|---|---|---|
| **Organizer-Tasche** | **30,01 €** | **1,83** | 🟢 einziges Produkt, das auch **einzeln** tragfähig ist |
| Packwürfel-Set | 18,50 € | 1,89 | 🟡 nur als 2er/3er |
| Kulturbeutel | 16,29 € | 1,84 | 🟡 nur als 2er/3er |
| Kabel-Organizer | 15,26 € | 1,96 | 🟡 nur als 3er — **Marge gelöst, Markt nicht** |
| Reise-Spender | 10,71 € | 2,33 | 🔴 schwächster im Sortiment, **nie einzeln bewerben** |

⚠️ **Kabel-Organizer — der Marge-Einwand ist erledigt, der Markt-Einwand nicht.** Sein DB stieg von 7,87 € auf **18,16 €**, die alte Sperre „nicht bewerbbar" ist damit **aufgehoben**. Aber `research/insights.md` § 4 bleibt gültig: **29,95 € liegen über dem gesamten Amazon-Feld** (tomtoc 16,99 € bei 4,8 ★ aus 3.221 Bewertungen). **Rechnerisch bewerbbar heißt nicht durchsetzbar.** Als 3er-Bundle führen, nie frontal gegen tomtoc. Wer ihn einzeln zu 29,95 € bewirbt, bezahlt Klicks von Leuten, die anschließend den Preisvergleich machen.

⚠️ **Der Reise-Spender führt seit dem 30.07. die Startseite an** — und braucht einzeln 8,6 % Kaufquote. Das ist die schlechteste Kombination im Sortiment. Entweder als 3er bewerben oder die Startseite überdenken.

**Start mit der Organizer-Tasche als 2er-Bundle.** Höchster DB (58,08 €), niedrigste nötige Kaufquote (1,9 %), und das Mengenargument ist bei ihr ehrlich (eine für dich, eine für die Reise deines Partners).

⚠️ **Bild-Engpass:** Von der Organizer-Tasche gibt es faktisch **ein brauchbares Foto**. Vier Creatives aus einem Bild sind vier Varianten desselben Reizes — der Test misst dann Text, nicht Creative. Vor dem Start entweder eigene Fotos machen (Ware ist bestellt) oder bewusst textlastige Formate wählen und das so dokumentieren.

⚠️ **Der Bild-Engpass ist seit 20.07. auch eine Preisfrage.** Unsere Fotos sind Lieferantenbilder, die unter anderen Markennamen bei Amazon stehen — eine Rückwärts-Bildersuche führt vom 54,95-€-Angebot zum 29-€-Angebot desselben Artikels. Wer eine Anzeige mit diesem Bild sieht und misstrauisch wird, findet den Vergleich in zwei Klicks. **Eigene Fotos sind damit kein Optik-, sondern ein Margen-Thema.** Details: `_Doku/unit-economics.md`, Abschnitt „Marktpreise".

---

## Creative-Matrix

Je Produkt **4 Angles × 3 Hooks**. Hooks werden aus `research/insights.md` gezogen, nicht erfunden.

🔑 **Die Matrix ist der Vorrat, nicht der Startaufbau.** 4 Angles × 3 Hooks = 12 Creatives, die gebaut werden — **nicht zwölf, die gleichzeitig laufen.** Was gleichzeitig läuft, bestimmt das Budget (siehe oben: bei 20 €/Tag **zwei**).

➡️ **Daraus folgt der Ablauf bei diesem Budget: ein Angle nach dem anderen, je zwei Hooks, je mindestens sieben Tage.** Vier Angles brauchen so rund vier Wochen — das ist der ehrliche Preis des Deckels, keine Schwäche des Plans.
⛔ **Ein Angle gilt nie nach einer einzigen Ausführung als tot** — meist trug der Hook nicht, nicht der Angle. Deshalb immer zwei Hooks je Angle, nie einer.
⚠️ **Sobald mehr Budget fließt, kippt die Struktur:** Dann laufen die Angles **parallel als eigene Anzeigengruppen** in einer CBO-Kampagne, statt nacheinander. Aufbau und Grenzen: `meta-auslieferung`.

| Angle | Kern | Passt zu Ordvik weil |
|---|---|---|
| **A — Das Wühlen** | Man sucht ständig etwas in der Tasche | Kernproblem, das das Produkt löst |
| **B — Ordnung als Ruhe** | Nicht Stauraum, sondern Kopf frei | Trägt die Marke, nicht das Produkt |
| **C — Der Koffer** | Packen ohne Chaos | Packwürfel/Kulturbeutel |
| **D — Ehrlich statt erfunden** | Neue Marke, keine gekauften Bewertungen | Position, die kein Marktführer besetzen kann |
| **E — Nische statt Frontalangriff** | Eine konkrete Zielgruppe statt „alle, die packen" | **Der einzige Weg, der bei 20 €/Tag rechnerisch aufgeht** |

⛔ **Nicht um „Packwürfel" allgemein konkurrieren.** ONYX schaltet unter drei Namen zweistellig viele Anzeigen inklusive Branded Content mit Creatorn; Packfreund testet fünf Creatives mit identischem Text. Beide haben Budget und messen sauber. Bei 20 €/Tag ist diese Auktion nicht zu gewinnen. Aurenis (ID 2225333014944402) zeigt den Gegenentwurf: **Camper/Van-Reisende** als eigene Zielgruppe, mit Umdeutung des Themas („nicht Stauraum, sondern System").

⚠️ **Bildsprache — vor dem ersten Creative lesen:** Alle relevanten Wettbewerber zeigen **Menschen oder Hände in echten Räumen** im ersten Bild. Ordvik hat freigestellte Produktfotos auf Creme. Ob das im Feed Nachteil oder Aufmerksamkeitsvorteil ist, ist **nicht belegt** — also als erster A/B-Test aufsetzen, nicht vorab entscheiden. Belege: `research/swipes/swipe-2026-07-20c-creatives.md`.

🔴 **Und ein zweiter Grund, der beim Aufschreiben dieses Skills dazugekommen ist:** Meta liest die Zielgruppe aus dem Creative — **wer im Bild ist, bestimmt, wem ausgespielt wird** (`meta-auslieferung`). Ein freigestelltes Produkt auf Creme liefert dafür **kein Signal**: kein Alter, kein Geschlecht, keine Lebenslage. Das ist keine Geschmacksfrage mehr, sondern ein Auslieferungsproblem. **Mindestens ein Creative je Test muss einen Menschen oder Hände in einer erkennbaren Situation zeigen** — Koffer auf dem Bett, Hotelbad, Handgepäckfach.

⛔ **Kein Anlass-Marketing** (Vatertag, Weihnachten, Muttertag). ONYX macht es, wir können es nicht: Ein Anlass hat ein Datum, unsere Lieferzeit sind 10–15 Werktage. Gleiche Sperre wie Zeitbezüge.

**Für jede Anzeige gilt das 10-Punkte-Raster** (siehe `ordvik-research`) — auch für die eigene, vor dem Schalten.

**Der tragende Satz, aus dem alle Angles abgeleitet werden** (hergeleitet in `research/insights.md` § 1):
> **„Eine Tasche, in der jedes Ding seinen Platz hat — und die nach zwei Jahren noch zumacht."**

🔑 **Und das ist auch das eigentliche Testobjekt.** Getestet wird nicht „welche Anzeige gewinnt", sondern **welche Verkaufsbotschaft zündet**. Eine Anzeige ist ein Einzelstück; eine bestätigte Botschaft wird zu Video, UGC, Shortform, Produktseiten-Überschrift, Betreffzeile und Pin. **Der billigste Weg, sie zu finden, sind Bildanzeigen** — Verfahren und Suchfilter: `bildanzeigen`. Erst wenn die Botschaft steht, lohnt Videoproduktion.

⛔ **Einwände gehören NICHT ins Creative.** Sieben von acht belegten Kundeneinwänden (Geruch, Farbabweichung, Knicke, fehlende Teile, gerissene Reißverschlüsse) sind Waren- und Logistikprobleme. Sie gehören in **FAQ, Fotos und Erwartungssteuerung** — dort stehen sie inzwischen. Eine Anzeige, die Einwände vorwegnimmt, wird defensiv und verkauft weniger.

⛔ **Kompression nicht mit Prozentzahlen bewerben.** „Bis zu X % mehr Platz" ist im Which?-Test widerlegt worden — und es bewirbt ausgerechnet die Belastung, an der der Reißverschluss als Erstes reißt (belegt, ASIN B0B9BLG683). Man wirbt damit für den eigenen häufigsten Reklamationsgrund.

---

## Namenskonvention

- **Creative:** `[Produkt]_[Angle]_[HookNr]_[Format]_[Version]` → `Tasche_Wuehlen_H02_9x16_v1`
- **Kampagne:** `ORD_[Ziel]_[JJMM]` → `ORD_Test_2607`
- **Anzeigengruppe:** `[Produkt]_[Zielgruppe]` → `Tasche_Breit`
- **Anzeige:** = Creative-Name

Überall identisch. Ohne saubere Namen ist die Auswertung nach zwei Wochen nicht mehr lesbar.

---

## Kill-/Scale-Regeln (hart, nicht verhandelbar)

- **Kill:** Creative ohne Kauf, sobald Ausgabe = **1,5 × Ziel-CPA netto** → aus. Bei der Tasche einzeln also bei **45,02 €**, beim 2er-Bundle bei **73,21 €**.
  🔴 **Diese Regel ist bei 20 €/Tag zu grob — nachgerechnet am 15.08.2026.** Bei deutschem Klickpreis von 0,91 € und 1,0–2,2 % Kaufquote kostet ein Kauf real **41–91 €**. Ein Creative, das bei 45 € Ausgabe null Käufe zeigt, ist damit **nicht widerlegt** — es hatte statistisch kaum eine Chance. Wer so killt, wirft Gewinner weg.
  ➡️ **Deshalb bei kleinem Budget zweistufig:** aussortiert wird nach **Klickrate, Hook-Rate und Kosten je Seitenaufruf**. **Kaufdaten werden über die ganze Kampagne gezählt, nie je Creative.** Die 1,5×-Regel gilt erst, wenn ein Creative allein mehr ausgibt, als ein Kauf im Schnitt kostet.
- **Scale:** ROAS über **BE-ROAS real** an **3 Tagen in Folge** → Budget +20 %/Tag. Nicht mehr, sonst startet die Lernphase neu.
- **Stop-Loss gesamt:** Nach 4 Wochen (~670 € brutto inkl. Reverse Charge) ohne ein Creative mit Hook-Rate > 25 % und CPA unter dem Doppelten des Ziels → **Kampagne aus. Nicht nachlegen.**

⚠️ **Immer gegen „BE-ROAS real" messen, nie gegen die alte Spalte.** Die alten Werte (2,82 / 3,81 …) stammen aus der AliExpress-Rechnung vor dem Supplier-Wechsel und stehen möglicherweise noch in älteren Notizen. Der Unterschied entscheidet zwischen „läuft" und „verliert Geld".

Die Regeln stehen vorher fest, damit sie nicht mitten im Verlust neu verhandelt werden.

---

## ⚠️ Der Ordvik-Sonderfall: nur Mengenstaffel, nie „Passt dazu"

**Beworben wird immer dieselbe Sorte mehrfach, nie eine Kombination aus verschiedenen Produkten.** Zwei Gründe, beide unabhängig voneinander gültig:

1. **Technisch:** Shopifys kurzer Sammel-Link kann die Warenkorb-Eigenschaft `properties[Farbe]` nicht übertragen — bei gemischten Bündeln ging die Farbwahl verloren. Deshalb am 24.07. entfernt (Inhaber-Entscheidung).
2. **Rechnerisch:** Zoll (3 €) und Grundgebühr (0,30 €) fallen je **Sendung** an, und der Supplier staffelt den Stückpreis. Beides wirkt nur bei derselben Sorte.

`BUNDLE20` (−20 % ab 2 Stück desselben Produkts) ist live und in `cart.js` verdrahtet. **Das ist der einzige Mengenhebel — und er ist der Grund, warum Werbung überhaupt rechenbar wird** (siehe Tabelle oben). Rechnung: `_Doku/unit-economics.md` § 2.

⚠️ **Auf Weg B (AliExpress) gilt zusätzlich:** vier Produkte, vier Verkäufer, jeder Zusatzartikel eigener Versand → zwei verschiedene Artikel bringen dort nur **+0,30 €**. Auf Weg A entfällt das.

---

## Nach dem Start — wöchentlich

1. **Winner UND Loser** durchs 10-Punkte-Raster ziehen. Aus Losern lernt man mehr.
2. Wo bricht die Zuschauerbindung ein? Der Abbruchpunkt sagt, welche Sekunde nicht trägt.
3. Winner-Struktur klonen, **eine** Variable ändern. Zwei Änderungen gleichzeitig = kein Erkenntnisgewinn.
4. Ergebnis in `cro/ergebnisse/` dokumentieren und in diesen Skill zurückspielen.

---

## Wer was macht

**Anzeigen schalten und Geld ausgeben macht der Inhaber.** Ich bereite bis zum letzten Klick vor.
