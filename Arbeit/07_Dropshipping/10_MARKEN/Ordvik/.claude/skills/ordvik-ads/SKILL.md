---
name: ordvik-ads
description: Ordvik Ads-System — Creative-Matrix, Namenskonvention, Kill-/Scale-Regeln, Budget 20 €/Tag, Ziel-CPA und Break-even-ROAS je Produkt. Bei allen Arbeiten an Meta-/TikTok-Anzeigen, Creatives oder Kampagnenstruktur laden.
---

# Ordvik Ads-Skill

**Zahlen kommen aus `_Doku/unit-economics.md`. Hooks aus `research/insights.md`. Nie aus dem Bauch.**
Recherche-Methode: Skill `ordvik-research`.

---

## ⛔ Vor dem ersten Werbeeuro — beide Punkte prüfen

**1. Purchase-Event.** Der Shopify↔Meta-Vertriebskanal ist für Ordvik **nicht verbunden**. Ohne Purchase-Event kann Meta nicht auf Käufe optimieren, und die Kill-/Scale-Regeln unten sind nicht auswertbar. Entweder verbinden oder bewusst auf `InitiateCheckout` optimieren und umrechnen (Faustwert: 15–25 % der IC werden Käufe).

**2. Facebook-Seite.** Ordvik hat keine eigene. Ohne Seite läuft keine Meta-Anzeige. Die einzige Seite im Konto heißt „Kvistra".

Solange eines von beidem offen ist, ist die Creative-Frage zweitrangig.

---

## 🔴 Die Rechnung, bevor irgendjemand eine Kampagne baut (Marktrecherche 20.07.2026)

| | |
|---|---|
| Klickpreis Deutschland, Median | **0,91 €** (Superads, >3 Mrd. $ Spend, Jul 2025–Jul 2026; Spanne 0,76–1,33 €) |
| 20 €/Tag ergibt | **~22 Klicks/Tag**, ~154/Woche |
| Nötige Kaufquote für CPA = 19,50 € (Tasche nach Zoll) | **4,7 %** |

*(Korrigiert 20.07.: Die ursprünglich genannten 4,0 % waren mit dem alten Deckungsbeitrag von 22,50 € gerechnet — vor der Zollpauschale. Mit 19,50 € sind es 4,7 %. Rechenweg: 19,50 € ÷ 0,91 € = 21,4 erlaubte Klicks je Kauf → 1 ÷ 21,4 = 4,7 %.)*
| Übliche Kaufquote bei kaltem Werbeverkehr | 0,5–2,1 % |

**Die 4 % liegen über dem Wert, den dieselbe Quelle für Newsletter-Empfänger ausweist** — also für Leute, die die Marke schon kennen. Selbst am optimistischsten Rand (2,1 %) kostet ein Verkauf ~43 €, mehr als das Doppelte des Ziels.

➡️ **Realistische Erwartung: 3–8 Verkäufe/Monat, 70–180 € Deckungsbeitrag gegen 600 € Ausgaben — also rund 420–530 € Verlust im Monat.** Gerechnet mit dem *besten* Produkt.

**Das ist kein Argument gegen den Test, sondern gegen falsche Erwartungen.** 600 €/Monat sind ein **Lernbudget, kein Umsatzkanal**. Wenn dieser Verlust nicht eingeplant ist, darf die Kampagne nicht starten.
⚠️ Und diese Zahlen sind das **optimistische** Szenario: Solange kein Purchase-Event feuert, kann Meta gar nicht auf Käufe optimieren — man zahlt für Klicks und rät.
📄 Herleitung und Quellenkritik: `research/marktrecherche-2026-07-20.md`, Abschnitt 3.

## Budget und Struktur

- **20 €/Tag ≈ 600 €/Monat** (Vorgabe des Inhabers). Erhöhen erst bei stabilem ROAS über ~1,8–2, dann in 20-%-Schritten.
- **EINE Kampagne, EINE Anzeigengruppe, 5–6 Creatives.** Eine zweite Anzeigengruppe lohnt erst ab ~50 €/Tag.
- **Breit targeten.** Bei diesem Budget ist Zielgruppen-Segmentierung strukturell falsch — das Budget zerfasert, bevor irgendeine Gruppe Signal liefert.
- **Die Lernphase wird nicht erreicht** (50 Conversions/Woche; wir liegen bei ~26 Käufen im *Monat*). Ergebnisse sind ein **Creative-Test**, kein Optimierungssignal. Wer das verwechselt, dreht an Stellschrauben, die keine sind.
- **Verlust in Monat 1 ist der Normalfall.**

---

## Welches Produkt beworben wird

**Stand nach der Zollreform vom 01.07.2026** (150-€-Freigrenze weg, 3 € Pauschale je Bestellung):

| Produkt | Ziel-CPA | BE-ROAS | Rolle |
|---|---|---|---|
| **Organizer-Tasche** | **19,50 €** *(war 22,50)* | 2,82 | 🟢 **Einziger Startkandidat** — größter CPA-Spielraum |
| Packwürfel-Set | 17,13 € *(war 20,13)* | 2,04 | 🟡 zweite Welle |
| Kulturbeutel | 14,83 € *(war 17,83)* | 2,02 | 🟡 zweite Welle |
| Kabel-Organizer | 7,87 € *(war 10,87)* | 3,81 | 🔴 **nicht bewerben** — siehe unten |

⚠️ Alle vier haben **3 € verloren**. Die Rangfolge bleibt, der Spielraum ist überall enger.

**Start immer mit der Organizer-Tasche.** Nicht weil sie Bestseller heißt, sondern weil 22,50 € Spielraum in einer deutschen Kaltauktion das Minimum sind, mit dem man überhaupt eine Chance hat.

⚠️ **Bild-Engpass:** Von der Organizer-Tasche gibt es faktisch **ein brauchbares Foto**. Vier Creatives aus einem Bild sind vier Varianten desselben Reizes — der Test misst dann Text, nicht Creative. Vor dem Start entweder eigene Fotos machen (Ware ist bestellt) oder bewusst textlastige Formate wählen und das so dokumentieren.

⚠️ **Der Bild-Engpass ist seit 20.07. auch eine Preisfrage.** Unsere Fotos sind Lieferantenbilder, die unter anderen Markennamen bei Amazon stehen — eine Rückwärts-Bildersuche führt vom 54,95-€-Angebot zum 29-€-Angebot desselben Artikels. Wer eine Anzeige mit diesem Bild sieht und misstrauisch wird, findet den Vergleich in zwei Klicks. **Eigene Fotos sind damit kein Optik-, sondern ein Margen-Thema.** Details: `_Doku/unit-economics.md`, Abschnitt „Marktpreise".

⛔ **Kabel-Organizer — Einstufung verschärft (20.07.).** Nicht nur der Deckungsbeitrag ist zu dünn: **29,95 € liegen über dem gesamten Amazon-Feld** (tomtoc 16,99 €, 4,8★ aus 3.221 Bewertungen). Der Artikel ist kein „Cross-Sell mit dünner Marge" mehr, sondern **preislich nicht durchsetzbar**. Bevor er in irgendeiner Anzeige auftaucht, muss der Einkauf günstiger oder der Preis niedriger werden.

---

## Creative-Matrix

Je Produkt **4 Angles × 3 Hooks**. Hooks werden aus `research/insights.md` gezogen, nicht erfunden.

| Angle | Kern | Passt zu Ordvik weil |
|---|---|---|
| **A — Das Wühlen** | Man sucht ständig etwas in der Tasche | Kernproblem, das das Produkt löst |
| **B — Ordnung als Ruhe** | Nicht Stauraum, sondern Kopf frei | Trägt die Marke, nicht das Produkt |
| **C — Der Koffer** | Packen ohne Chaos | Packwürfel/Kulturbeutel |
| **D — Ehrlich statt erfunden** | Neue Marke, keine gekauften Bewertungen | Position, die kein Marktführer besetzen kann |
| **E — Nische statt Frontalangriff** | Eine konkrete Zielgruppe statt „alle, die packen" | **Der einzige Weg, der bei 20 €/Tag rechnerisch aufgeht** |

⛔ **Nicht um „Packwürfel" allgemein konkurrieren.** ONYX schaltet unter drei Namen zweistellig viele Anzeigen inklusive Branded Content mit Creatorn; Packfreund testet fünf Creatives mit identischem Text. Beide haben Budget und messen sauber. Bei 20 €/Tag ist diese Auktion nicht zu gewinnen. Aurenis (ID 2225333014944402) zeigt den Gegenentwurf: **Camper/Van-Reisende** als eigene Zielgruppe, mit Umdeutung des Themas („nicht Stauraum, sondern System").

⚠️ **Bildsprache — vor dem ersten Creative lesen:** Alle relevanten Wettbewerber zeigen **Menschen oder Hände in echten Räumen** im ersten Bild. Ordvik hat freigestellte Produktfotos auf Creme. Ob das im Feed Nachteil oder Aufmerksamkeitsvorteil ist, ist **nicht belegt** — also als erster A/B-Test aufsetzen, nicht vorab entscheiden. Belege: `research/swipes/swipe-2026-07-20c-creatives.md`.

⛔ **Kein Anlass-Marketing** (Vatertag, Weihnachten, Muttertag). ONYX macht es, wir können es nicht: Ein Anlass hat ein Datum, unsere Lieferzeit sind 10–15 Werktage. Gleiche Sperre wie Zeitbezüge.

**Für jede Anzeige gilt das 10-Punkte-Raster** (siehe `ordvik-research`) — auch für die eigene, vor dem Schalten.

**Der tragende Satz, aus dem alle Angles abgeleitet werden** (hergeleitet in `research/insights.md` § 1):
> **„Eine Tasche, in der jedes Ding seinen Platz hat — und die nach zwei Jahren noch zumacht."**

⛔ **Einwände gehören NICHT ins Creative.** Sieben von acht belegten Kundeneinwänden (Geruch, Farbabweichung, Knicke, fehlende Teile, gerissene Reißverschlüsse) sind Waren- und Logistikprobleme. Sie gehören in **FAQ, Fotos und Erwartungssteuerung** — dort stehen sie inzwischen. Eine Anzeige, die Einwände vorwegnimmt, wird defensiv und verkauft weniger.

⛔ **Kompression nicht mit Prozentzahlen bewerben.** „Bis zu X % mehr Platz" ist doppelt riskant: unbelegt (Omnibus/UWG), und es bewirbt ausgerechnet die Belastung, an der der Reißverschluss als Erstes reißt (belegt, ASIN B0B9BLG683).

---

## Namenskonvention

- **Creative:** `[Produkt]_[Angle]_[HookNr]_[Format]_[Version]` → `Tasche_Wuehlen_H02_9x16_v1`
- **Kampagne:** `ORD_[Ziel]_[JJMM]` → `ORD_Test_2607`
- **Anzeigengruppe:** `[Produkt]_[Zielgruppe]` → `Tasche_Breit`
- **Anzeige:** = Creative-Name

Überall identisch. Ohne saubere Namen ist die Auswertung nach zwei Wochen nicht mehr lesbar.

---

## Kill-/Scale-Regeln (hart, nicht verhandelbar)

- **Kill:** Creative ohne Kauf, sobald Ausgabe = **1,5 × Ziel-CPA** → aus. Bei der Tasche also bei 33,75 €.
- **Scale:** ROAS über Ziel an **3 Tagen in Folge** → Budget +20 %/Tag. Nicht mehr, sonst startet die Lernphase neu.
- **Stop-Loss gesamt:** Nach 4 Wochen (~560 €) ohne ein Creative mit Hook-Rate > 25 % und CPA unter dem Doppelten des Ziels → **Kampagne aus. Nicht nachlegen.**

Die Regeln stehen vorher fest, damit sie nicht mitten im Verlust neu verhandelt werden.

---

## ⚠️ Der Ordvik-Sonderfall: Bündel bringen nichts

Unsere vier Produkte liegen bei **vier verschiedenen AliExpress-Verkäufern**. Jeder zusätzliche Artikel kostet **eigenen Versand** (~6,30 €).

| Szenario | Zusätzlicher Deckungsbeitrag |
|---|---|
| Tasche + Kulturbeutel bewerben | **+0,30 €** |
| 2× dasselbe Produkt | **+9,59 €** *(war 6,59 € — die Zollreform hat diesen Hebel verstärkt)* |

➡️ **Keine „Passt dazu"-Bündel bewerben.** Wenn Mengenanreiz, dann **auf dasselbe Produkt** — das hebt den Deckungsbeitrag wirklich und der Kunde bekommt ein Paket statt zwei. Rechnung in `_Doku/unit-economics.md`.

---

## Nach dem Start — wöchentlich

1. **Winner UND Loser** durchs 10-Punkte-Raster ziehen. Aus Losern lernt man mehr.
2. Wo bricht die Zuschauerbindung ein? Der Abbruchpunkt sagt, welche Sekunde nicht trägt.
3. Winner-Struktur klonen, **eine** Variable ändern. Zwei Änderungen gleichzeitig = kein Erkenntnisgewinn.
4. Ergebnis in `cro/ergebnisse/` dokumentieren und in diesen Skill zurückspielen.

---

## Ethik — gilt für Anzeigen wie für die Website

- **Keine erfundenen Bewertungen, keine Verkaufszähler, kein „Bekannt aus".** Ordvik hat null Bewertungen und sagt das offen.
- **Keine Fake-Verknappung, kein Fake-Countdown.** Streichpreise nur mit echtem 30-Tage-Bestpreis (Omnibus).
- **Keine Versprechen, die die Lieferzeit bricht** — bei 10–15 Werktagen kein „rechtzeitig zum Urlaub".
- **Keine technischen Zusagen ohne Beleg** — „wasserabweisend", nicht „wasserdicht".
- **Anzeigen schalten und Geld ausgeben macht der Mensch.** Ich bereite bis zum letzten Klick vor.
