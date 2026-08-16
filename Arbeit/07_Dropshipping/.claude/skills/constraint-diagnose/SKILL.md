---
name: constraint-diagnose
description: Den Engpass finden, statt an Symptomen zu drehen — die drei Wirtschaftsebenen eines Shops, Kennzahlen je Trichterschritt, LTV zu CAC, warum Zahlen aus dem Werbekonto lügen, und was beim Skalieren zuerst bricht. Laden bei „warum verkauft es nicht", schlechter Conversion-Rate, Skalierungsfragen, Zahlenanalyse und vor jeder Budgeterhöhung.
---

# Engpass-Diagnose

Destilliert aus Mark Bells „8 Jahre Marketing in 70 Minuten" (2026), erweitert um Dan Kennedys
Akquisitionsregel und um die Fehler, die in diesem Projekt selbst gemessen wurden.

---

## Das Bild: ein Gartenschlauch mit Knicken

Ein Geschäft ist ein Schlauch. Vorne Aufmerksamkeit, hinten Umsatz. Dazwischen sitzen Knicke.
**Mehr Druck vorne bringt nichts, solange ein Knick hinten sitzt** — das ist der Grund, warum
höheres Budget bei kaputtem Trichter nur schneller Geld verbrennt.

➡️ Immer erst den Knick finden. Dann aufdrehen.

---

## Die drei Wirtschaftsebenen

| Ebene | Kennzahlen | Ziel in einem Satz |
|---|---|---|
| **1 — Traffic** | CPM, CPC, CTR, Reichweite, Klicks | Möglichst günstiger Verkehr, der **qualifiziert** ist |
| **2 — Trichter** | Conversion-Rate, AOV, Warenkorbabbruch | Möglichst viele Käufe zum möglichst hohen Bestellwert |
| **3 — Hinterher** | Wiederkaufrate, LTV, Abo-Quote | Möglichst hoher Wert je gewonnenem Kunden |

⚠️ **Ebene 1 allein ist eine Falle.** Der billigste Verkehr der Welt ist wertlos, wenn er nicht
kaufen kann oder will. Günstig **und** qualifiziert — beides, sonst optimierst du auf eine Zahl,
die dich ärmer macht.

🔑 **Und die Ebenen hängen enger zusammen, als die Tabelle aussehen lässt:** Bei Meta gehen
Klickrate (Ebene 1) **und** Conversion-Rate (Ebene 2) beide als Faktoren in die Auktion ein. Eine
schwache Seite verteuert also den Verkehr, nicht nur die Verkäufe. → `meta-auslieferung`

---

## Der wichtigste Denkfehler: Indikator ≠ Engpass

**Eine schlechte Conversion-Rate ist kein Engpass. Sie ist die Anzeige, dass irgendwo einer sitzt.**

Sie sagt: Leute kommen an und kaufen nicht. Sie sagt **nicht warum**. Wer daraufhin „die
Conversion-Rate optimiert", rät.

➡️ **Du brauchst eine Kennzahl je Trichterschritt**, sonst kannst du den Knick nicht orten:

```
Seitenaufruf → Produktseite → In den Warenkorb → Warenkorb geöffnet
   → Kasse begonnen → Adresse → Zahlung → Kauf
```

An jedem Pfeil steht ein Abfallwert. **Der Schritt mit dem untypisch größten Abfall ist der
Engpass.** Alles andere ist Meinung.

🔴 **Der Klassiker, der genau so vorkam:** riesiger Abbruch an der Kasse — Ursache war ein nicht
eingerichteter Zahlungsanbieter. Kein Text-, Preis- oder Creative-Problem. Ohne
Schritt-für-Schritt-Zahlen hätte man daran monatelang die Anzeigen optimiert.

---

## Wer am meisten für einen Kunden zahlen kann, gewinnt

Dan Kennedys Regel, und sie erklärt, warum Angebote gewinnen und nicht Anzeigen.

Zwei Anbieter, gleiches Produkt, beide zahlen 50 € für einen Kunden. A holt 80 € je Kunde
heraus, B holt 100 €. Der Unterschied sind lächerliche 20 € — aber B kann seinen Einkaufspreis
für Kunden auf 70 € heben und A damit **aus jeder Auktion drängen**. A kann nicht mitgehen, ohne
zu verlieren.

➡️ **Der Hebel liegt selten in der Anzeige, sondern im Bestellwert.** Mengenstaffel, Bundle,
Nachbestellung, Abo — alles, was aus einem gewonnenen Kunden mehr macht, erhöht deine
Schmerzgrenze im Einkauf von Aufmerksamkeit.

### LTV zu CAC — der Gesundheitswert

**LTV** = was ein Kunde über seine Lebensdauer einbringt · **CAC** = was er in der Gewinnung kostet.

| Geschäftstyp | Zielverhältnis |
|---|---|
| E-Commerce, niedriger Bestellwert | mindestens **3 : 1** |
| Hochpreisig / Beratung | **7 : 1 bis 10 : 1** |

Unter 3 : 1 ist kein Wachstum finanzierbar — jede Skalierung vergrößert nur das Loch.

⚠️ **Solange LTV = AOV ist, ist deine Wiederkaufrate exakt null.** Das ist keine Randnotiz,
sondern der häufigste stille Engpass auf Ebene 3.

---

## Zahlen aus dem Werbekonto lügen

Seit iOS 14 stimmt die Zuordnung im Werbekonto nicht mehr — im Guten wie im Schlechten,
Abweichungen von wenigen bis zu mehreren Dutzend Prozent sind normal. Plattform-Updates
verschieben zusätzlich still, wie Seitenaufrufe und Inhaltsaufrufe gezählt werden.

🔴 **Die Folge ist nicht „ungenaue Berichte", sondern falsche Optimierung.** Du sagst dem
Algorithmus, er soll mehr von Anzeigen ausspielen, die in Wahrheit Geld verlieren.

➡️ **Entscheidungen nur auf einer Quelle treffen, die den Kauf tatsächlich sieht** — die
Shop-Zahlen, ein Attributionswerkzeug, im Zweifel der Kontostand. Das Werbekonto zeigt
Tendenzen, keine Wahrheit.

🔑 **Die Hausregel dazu:** gemessen wird am Ort der Wirkung. Im echten Warenkorb, im
ausgelieferten HTML, in der API-Antwort — nicht in der Oberfläche, die es behauptet.

➡️ **Signalqualität (EMQ, Conversions API) verbessert die Datenlage, ersetzt aber keine zweite
Quelle** — und ein hoher EMQ sagt nichts über Profitabilität. Einzelheiten: `meta-auslieferung`.

---

## Entropie: warum beim Skalieren alles gleichzeitig bricht

Alles bewegt sich Richtung Unordnung, solange keine Energie zugeführt wird. Ein Geschäft, das
wächst, wird nicht einfacher, sondern zerfällt schneller — mehr Bestellungen, mehr Support, mehr
Sonderfälle, mehr Stellen, an denen etwas veraltet.

**Es gibt genau drei Arten, Energie zuzuführen:**
1. Selbst mehr arbeiten — begrenzt und endlich.
2. Menschen einstellen — teuer, langsam, aber skaliert.
3. Systeme und Automatisierung — der einzige Hebel, der mitwächst.

➡️ **Wer nur Ebene 1 nutzt, hat eine eingebaute Wachstumsgrenze.** Und wer skaliert, ohne
Energie zuzuführen, erlebt, dass genau die Dinge brechen, die vorher jahrelang liefen.

⚠️ **Alles, was funktioniert, stirbt irgendwann.** Die beste Anzeige, das beste Angebot, der
beste Kanal. Wenn dein gesamter Umsatz an einem Gewinner hängt, ist der Zeitpunkt seines Todes
dein Problem, nicht seine Laufzeit.

---

## Intuition gibt es nicht — am Anfang

Was erfahrene Leute „Bauchgefühl" nennen, ist verdichtete Mustererkennung aus tausenden
beobachteten Tests. Ohne diese Datenmenge im Kopf ist das Gefühl, etwas werde funktionieren,
eine kognitive Verzerrung — und sie fühlt sich genauso an wie echtes Urteilsvermögen.

➡️ **Vor den Daten ist alles Annahme.** Auch deine. Besonders deine.

Und die ehrliche Ergänzung: Auch mit viel Erfahrung liegt man häufig daneben. Der Unterschied ist
nicht, seltener falschzuliegen, sondern es **schneller zu merken**.

---

## Der Diagnose-Ablauf

1. **Alle drei Ebenen nebeneinanderlegen.** Nicht nur die, an der du gerade arbeitest.
2. **Je Trichterschritt eine Zahl.** Fehlt eine, ist sie zuerst zu beschaffen.
3. **Den größten untypischen Abfall markieren.** Das ist der Kandidat.
4. **Am Ort der Wirkung prüfen, was dort real passiert.** Selbst durchklicken, HTML lesen,
   echten Warenkorb messen.
5. **Eine Sache ändern.** Zwei gleichzeitig, und du lernst nichts.
6. **Nachmessen, bevor du weitergehst.**

⛔ **Nie mehr Budget auf einen ungeprüften Trichter.** Das ist die teuerste Art, ein Problem
später zu entdecken.
