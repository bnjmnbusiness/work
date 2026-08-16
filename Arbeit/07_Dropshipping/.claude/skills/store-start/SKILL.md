---
name: store-start
description: Einen neuen Store schnell starten — was wirklich entscheidet (Produktseite und Creatives), was Zeitverschwendung ist (Theme, Startseite, Funnel-Software), der kritische Pfad aus Arbeitszeit und Wartezeit, die echte Testbestellung vor dem Livegang und die Regeln fürs gnadenlose Aussortieren in der Testphase. Laden bei neuem Store, neuer Marke, Launch-Planung, „womit fange ich an" und Theme-Entscheidungen.
---

# Einen neuen Store starten

**Die Bau-Reihenfolge steht in `07_Dropshipping\CLAUDE.md` § 3.** Hier steht, **was zuerst kommt,
was warten kann und was man gar nicht macht.**

⚠️ **Registrierungen, Lizenzen und Rechtstexte macht der Inhaber selbst und parallel.** Sie
blockieren den Bau nicht und werden nicht ungefragt geprüft.

Weiteres: Produkt entscheiden → **`produktwahl`** · Kampagnen → **`meta-auslieferung`** ·
Motive → **`bildanzeigen`** · Seitenaufbau → **`verkaufsseite`** · Freigabe → **`launch-pruefung`**

---

## 🔑 Zwei Dinge entscheiden, alles andere ist Rauschen

> **Der Store und die Creatives.** Mit „Store" ist der **Trichter** gemeint: Produktseite bis
> Kasse. Nicht das Aussehen.

Selbst die Kampagnenstruktur ist dagegen ein Bruchteil wert. Wer noch nicht verkauft, arbeitet
fast sicher an den falschen Dingen.

### ⛔ Woran ausdrücklich nicht gearbeitet wird

| Nicht | Warum |
|---|---|
| **Theme aussuchen und umbauen** | Ein kostenloses Standard-Theme reicht. Nötig sind nur: gute Texte, gute Bilder, schnelle Ladezeit |
| **Startseite gestalten** | Fast niemand sieht sie. Der bezahlte Klick landet auf der **Produktseite** |
| **Vorschaltseiten, externe Funnel-Software** | Anzeige **direkt auf die Produktseite** funktioniert. Alles in Shopify lassen |
| **Logo-Feinschliff, Farbnuancen, Icon-Sets** | Kein Käufer hat je deswegen gekauft |

🔴 **Warum das hier besonders scharf steht:** Genau diese Arbeiten haben in diesem Ordner die
dokumentierten Fehler erzeugt — Selektoren, die zwei verschachtelte Elemente trafen, eine
übersehene `min-height` in der Elternkette, und zwei Theme-Dateien, die sich nicht mehr löschen
lassen, weil `themeFilesDelete` gesperrt ist. **Aufwand am Theme hat hier bisher nur Fehler
produziert, keinen Umsatz.**

➡️ **Gestaltungsenergie gehört in Produktseite und Bilder.** Dort wirkt sie.

---

## Der kritische Pfad — Arbeitszeit gegen Wartezeit

**„Store in vier Stunden" stimmt für die Arbeitszeit und ist für Deutschland trotzdem falsch** —
weil die teuren Blöcke Wartezeit sind, an denen keine Arbeitsgeschwindigkeit etwas ändert.

| Block | Dauer | Art |
|---|---|---|
| Shop bauen: Produkte, Varianten, Versand, Texte, Menüs | **6–10 h** | Arbeit |
| **Shopify Payments freischalten** | **1–5 Werktage** | ⏳ **der kritische Pfad** |
| Domain: DNS + SSL | Stunden bis 48 h | ⏳ Warten |
| Musterbestellung beim Lieferanten | 1–3 Wochen | ⏳ Warten |
| Anmeldungen und Lizenzen *(macht der Inhaber, parallel)* | eigene Spur | ⏳ läuft nebenher |

🔑 **Daraus folgt die einzig sinnvolle Reihenfolge: alles, was wartet, wird ZUERST angestoßen.**
Payments, Domain und Muster am Tag eins — dann läuft die Wartezeit, während gebaut wird. Wer erst
baut und dann beantragt, addiert beides.

⚠️ **Ohne freigeschaltete Zahlungen keine echte Testbestellung.** Das ist die Kette, die den
Termin bestimmt.

---

## ⛔ Eine echte Bestellung vor dem ersten Werbeeuro

**Nicht der Testmodus. Eine richtige Bestellung mit echter Karte, selbst ausgelöst.**

Sie ist der einzige Vorgang, der **alles gleichzeitig** beweist:

- Der Zahlungsanbieter ist richtig eingerichtet
- Die Bestätigungsmails kommen an — und mit welchem Absender
- Der Rechnungstext stimmt (Firmenbezeichnung, § 19-Hinweis)
- Der GPSR-Beileger liegt bei
- **Das `Purchase`-Event kommt im Datensatz an** — bis dahin ist das Tracking unbewiesen

➡️ **Und der zweite Zweck: Du siehst den Laden zum ersten Mal so, wie der Kunde ihn sieht.**
Wer immer nur im Admin sitzt, sieht seinen eigenen Shop nie.

🔑 Das ist dieselbe Hausregel wie überall: **Status ist kein Beweis, Doku ist kein Beweis —
gemessen wird am Ort der Wirkung.**

---

## Den Bestellwert VOR dem Start einrichten

**Der teuerste Fehler beim schnellen Launch: Upsells vergessen.** Wer schnell startet, spart sie
sich — und läuft dann monatelang mit einem Bestellwert, der knapp über dem Einzelpreis liegt.

**Vor dem ersten Klick eingerichtet:**
- **Mengenstaffel** — der stärkste Hebel hier, weil der Lieferant staffelt und der Zoll nur einmal
  je Sendung anfällt
- **Zusatzartikel im Warenkorb** (Cross-Sell)
- **Nachkauf-Angebot** nach der Zahlung

⚠️ **Warum das nicht warten kann:** Der Bestellwert bestimmt, wie viel du für einen Kunden
ausgeben darfst — und damit, ob die Anzeigen überhaupt rechnen. Ein Shop ohne Bestellwertarbeit
verliert die Auktion gegen einen, der dasselbe Produkt verkauft. → `constraint-diagnose`

---

## Testen: zwei Seiten, und gnadenlos schneiden

**Am ersten Tag zwei Fassungen der Produktseite gegeneinander**, Budget 50/50. Nicht zwei
Kleinigkeiten — **zwei erkennbar verschiedene Fassungen**: anderer Aufbau, andere Beweisführung,
andere Autoritätsfigur.

⚠️ **Nicht die klassische A/B-Testerei.** Getestet wird über **zwei getrennte Kampagnen auf zwei
Adressen**, nicht über ein Testwerkzeug im Theme. Warum sich das Splittesten der **ersten**
Landingpage sonst selbst ruiniert, steht in `verkaufsseite`.

🔑 **In der Testphase gnadenlos, danach nachsichtig.** Eine Seite, ein Trichter, ein Creative muss
sich **beweisen**, bevor es Geduld bekommt:

| Zustand | Haltung |
|---|---|
| Noch nichts bewiesen | **hart aussortieren.** Verlierer bekommen keine zweite Chance aus Höflichkeit |
| Hat sich bewiesen (profitabel über echte Ausgabe) | nachsichtig — schwache Tage aushalten |

⛔ **Und die Gegenregel, damit daraus kein Münzwurf wird:** Aussortiert wird nur, was genug
Ausgabe hatte, um ein Ergebnis zu haben. Wie viel das ist und warum bei kleinem Budget **nicht**
nach Käufen aussortiert wird, steht in `meta-auslieferung`.

---

## Zur Beurteilung der Zahlen am Starttag

⚠️ **Der erste Kampagnentag ist die schlechteste Datenbasis, die es gibt.** Kleine Fallzahl, frische
Auslieferung, alles schwankt. **Nicht am Starttag beurteilen.**

**Und ein Messfehler, der genau dort auftritt:** In den Shopify-Sitzungen stecken Bot-Zugriffe.
Shopify weist sie seit dem 07.10.2025 selbst aus:

> Admin → Analytics → Berichte → Konfiguration → Dimension **„Human or bot session"** hinzufügen,
> dann auf **human** filtern.

➡️ **Die Conversion-Rate immer mit gesetztem Filter beurteilen — und nur gefilterte Werte mit
Benchmarks vergleichen.** Ungefiltert gegen gefiltert zu vergleichen ist der eigentliche Fehler.

⛔ **Nicht die Zahl schönrechnen.** Es kursiert die Behauptung, Meta schicke beim Kampagnenstart
massenhaft Bots und die echte Conversion-Rate liege deshalb deutlich höher. **Belegbar ist davon
nur, dass es Bot-Sitzungen gibt** — Metas dokumentierte Crawler führen kein JavaScript aus und
erzeugen damit vermutlich gar keine Shopify-Sitzung. **Wer einen Aufschlag schätzt, redet sich die
Zahl schön. Wer den Filter setzt, misst sie.**

---

## Prüfliste vor dem ersten Werbeeuro

1. Sind alle **Wartesachen** am Tag eins angestoßen worden — Payments, LUCID, Versicherung, Domain?
2. Steht das Produkt nach **`produktwahl`** — beide Margenregeln, Schuhkarton, Kundenwert?
3. Ist die **Produktseite** fertig, und die Startseite bewusst schlicht geblieben?
4. **Mengenstaffel und Zusatzverkauf** eingerichtet?
5. **Echte Bestellung** durchgeführt — Mail, Rechnung, Beileger, `Purchase`-Event geprüft?
6. Sind **zwei erkennbar verschiedene Fassungen** der Produktseite bereit?
7. Ist die Ampel aus **`launch-pruefung`** grün — besonders Rechtstexte erreichbar und LUCID
   namentlich eingetragen?
8. Wie viele Stunden sind in Theme und Startseite geflossen? **Wenn mehr als in die Creatives:
   falsch herum gearbeitet.**
