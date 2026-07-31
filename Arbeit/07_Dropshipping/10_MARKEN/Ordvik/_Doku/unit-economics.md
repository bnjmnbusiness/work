# Ordvik — Unit Economics

*Stand: 20.07.2026 · Diese Datei ist die einzige Quelle für Ziel-CPA und Break-even-ROAS. Nie aus dem Bauch schätzen.*

---

## Die Rechnung je Produkt

**Formel:** Deckungsbeitrag = VK − Einkauf − Versand vom Lieferanten − **Zollpauschale** − Zahlungsgebühr
**Zahlungsgebühr Shopify Payments:** 2,1 % + 0,30 € · **Versand AliExpress Standard DE:** ~6,79 $ ≈ **6,30 €** · **Zoll: 3,00 €** (neu, siehe unten)
Kleinunternehmer § 19: keine USt herauszurechnen, alle Beträge sind Endpreise.

## 🔴 KORREKTUR 20.07.2026 — die 150-€-Zollfreigrenze ist weg
**Seit 01.07.2026** gilt sie nicht mehr. Ersatz: **3 € Pauschale je Warenkategorie**, befristet bis 30.06.2028. Die Einfuhrumsatzsteuer bleibt daneben bestehen. Eine zusätzliche „Handling Fee" ist ab November 2026 angekündigt, Höhe noch unbekannt — **als Planungsgröße noch nicht verwendbar**.
Da jede Bestellung an genau einen AliExpress-Verkäufer geht, fällt die Pauschale **einmal je Bestellung** an.

| Produkt | VK | Einkauf | Versand | **Zoll** | Gebühr | **Deckungsbeitrag** | **BE-ROAS** | Ampel |
|---|---|---|---|---|---|---|---|---|
| **Organizer-Tasche** | 54,95 € | 24,70 € | 6,30 € | 3,00 € | 1,45 € | **19,50 €** *(war 22,50)* | **2,82** | 🟢 |
| **Packwürfel-Set** | 34,95 € | 7,49 € | 6,30 € | 3,00 € | 1,03 € | **17,13 €** *(war 20,13)* | **2,04** | 🟡 |
| **Kulturbeutel** | 29,95 € | 4,89 € | 6,30 € | 3,00 € | 0,93 € | **14,83 €** *(war 17,83)* | **2,02** | 🟡 |
| **Kabel-Organizer** | 29,95 € | 11,85 € | 6,30 € | 3,00 € | 0,93 € | **7,87 €** *(war 10,87)* | **3,81** | 🔴 |

**Ziel-CPA = Deckungsbeitrag.** Mehr pro Bestellung auszugeben heißt, Umsatz gegen Verlust zu tauschen.
Alle vier verlieren gleich viel; **die Rangfolge ändert sich nicht**, die Tasche bleibt der einzige Startkandidat. Aber der Spielraum ist überall enger geworden.

⚠️ **Die wichtigere offene Frage ist nicht die Marge, sondern WER die 3 € zahlt.** Die Ware geht direkt vom Lieferanten an den Kunden, Anmelder ist nicht Ordvik. Drei Möglichkeiten:
1. **Im AliExpress-Checkout eingepreist** → trifft unsere Marge wie oben gerechnet.
2. **Vom Zusteller beim Kunden nachgefordert** → kollidiert mit „kostenloser Versand" und dem Endpreis-Versprechen nach § 19. Das wäre ein **Preisangaben-Risiko**, kein Margenthema.
3. Mischform.
➡️ **Beim ersten echten Einkauf den AliExpress-Checkout-Beleg UND den Zustellbeleg aufheben** und gegen diese Tabelle halten. Trifft Fall 2 zu, braucht `website/versand.html` einen Hinweis.

⚠️ **Ungeprüfte Annahme:** Ob die notierten Einkaufspreise den AliExpress-Versand bereits enthalten, ist **nicht verifiziert**. Die 6,30 € stammen aus der DSers-Versandoption für Deutschland. Falls sie doppelt gerechnet sind, verbessern sich alle Deckungsbeiträge um diesen Betrag. **Beim ersten echten Einkauf gegenprüfen und diese Tabelle korrigieren.**

---

## Was daraus folgt — die drei nicht offensichtlichen Schlüsse

### 1. Die Organizer-Tasche ist der einzige sinnvolle Startkandidat
Nicht weil sie „Bestseller" heißt, sondern weil sie mit **22,50 € den größten CPA-Spielraum** hat. Bei kaltem Publikum und einem Neukonto ohne Pixel-Historie ist der erste Kauf teuer. Wer mit dem Kabel-Organizer startet, hat 10,87 € Spielraum — das reicht in einer deutschen Auktion praktisch nie.

### 2. Der Kabel-Organizer darf nicht beworben werden
BE-ROAS 2,76 bei 29,95 € Warenkorb. Selbst wenn Meta liefert, bleibt kaum etwas übrig. Er ist ein **Cross-Sell-Artikel**, kein Einstiegsprodukt. Die Preiserhöhung auf 29,95 € hat das gemildert, aber nicht gelöst — das Problem ist der Einkaufspreis von 11,85 €, nicht der Verkaufspreis.

⛔ **Nachtrag 20.07. — die Marktprüfung macht es schlimmer, nicht besser.** Der Amazon-Vergleich (siehe Abschnitt „Marktpreise" unten) zeigt: **29,95 € liegen über dem gesamten dortigen Feld.** UGREEN 17,91 € (8.250 Bewertungen), tomtoc 16,99 € (3.221 Bewertungen, **4,8 Sterne**). Die Preiserhöhung hat den Deckungsbeitrag gerettet und dafür den Artikel aus dem Markt gepreist.
➡️ Damit ist er **nicht nur „nicht bewerbbar", sondern fraglich als Sortimentsteil.** Drei Wege: günstigeren Lieferanten suchen (der eigentliche Hebel), auf ~19–22 € senken und als reinen Warenkorb-Aufstocker führen, oder auslisten. **Entscheidung liegt beim Inhaber** — sie betrifft Shopify-Preis, `cart.js`, PDP und diese Tabelle gleichzeitig.

### 3. ⚠️ Warenkorb vergrößern bringt bei Ordvik fast nichts — das ist die wichtigste Zahl hier
Weil unsere vier Produkte bei **vier verschiedenen AliExpress-Verkäufern** liegen, kostet **jeder zusätzliche Artikel eigenen Versand**. Der übliche Dropshipping-Reflex „AOV hoch durch Cross-Sell" funktioniert hier nicht:

| Szenario | Umsatz | Gewinn ggü. Einzelverkauf |
|---|---|---|
| Tasche + Kulturbeutel (2 Lieferanten) | 84,90 € | **+0,30 €** |
| 2× Tasche (1 Lieferant, 1 Paket) | 109,90 € | **+9,59 €** *(vor der Zollreform: +6,59 €)* |

**Zwei verschiedene Artikel zu bündeln bringt 30 Cent.** Zweimal dasselbe bringt jetzt **9,59 €**, weil Versand, Grundgebühr **und die neue Zollpauschale** nur einmal anfallen.

✅ **Die Zollreform hat diesen Hebel stärker gemacht, nicht schwächer.** Er ist damit der einzige Posten, der sich am 01.07. zugunsten von Ordvik verschoben hat — und der einzige echte Weg, den Warenkorbwert zu erhöhen.

➡️ **Konsequenz für Anzeigen und Website:** Keine „Passt dazu"-Bündel bewerben. Wenn Mengenanreiz, dann **Mengenrabatt auf dasselbe Produkt** (2er-Set Packwürfel, 2× Kulturbeutel). Das ist der einzige Hebel, der den Deckungsbeitrag wirklich hebt — und es löst zugleich das Mehrpaket-Problem, weil ein Lieferant nur ein Paket schickt.

---

## Marktpreise — wo wir gegenüber Amazon stehen (erhoben 20.07.2026)

Bisher rechnete diese Datei nur nach innen: Was bleibt uns pro Verkauf? Sie sagte nichts darüber, **ob der Preis am Markt durchsetzbar ist**. Das ist jetzt geprüft. Belege und ASINs: `../research/swipes/swipe-2026-07-20b-amazon.md`.

| Produkt | **Ordvik** | Amazon-Spanne | Typischer Wettbewerber |
|---|---|---|---|
| Organizer-Tasche | 54,95 € | 15,99 – 39,99 € | GOLF SUPAGS 32,99 € (1.010 Rez.) |
| Packwürfel-Set | 34,95 € | 9,89 – 44,99 € | Travel Dude 34,99 € (3.940 Rez.) |
| Kulturbeutel | 29,95 € | 8,49 – 29,99 € | D&D Wanderlust 24,95 € (13.142 Rez.) |
| Kabel-Organizer | 29,95 € | 5,94 – 26,99 € | tomtoc 16,99 € (3.221 Rez., 4,8★) |

**Wie das zu lesen ist — nicht als „wir sind zu teuer".** Amazon ist eine Preisvergleichsumgebung mit Lieferung am nächsten Tag; unsere Seite ist es nicht. DTC-Marken verkaufen regelmäßig zum Zwei- bis Dreifachen des Amazon-Preises, und ONYX ruft für Packwürfel ebenfalls deutlich mehr auf. **Ein Aufschlag ist keine Fehlkalkulation, sondern eine Bringschuld: Die Seite muss ihn sichtbar rechtfertigen** — durch Fotos, Text, Ehrlichkeit und Service.

⚠️ **Wo diese Rechtfertigung ein Loch hat:** Unsere Produktfotos sind **Lieferantenbilder**, die unter anderen Markennamen bei Amazon stehen. Eine Rückwärts-Bildersuche führt vom 54,95-€-Angebot zum 29-€-Angebot desselben Artikels. Solange das so ist, ist jeder Aufschlag nur einen Bildklick weit tragfähig. **Eigene Fotos sind damit keine Optik-, sondern eine Margenfrage.**

---

## Budget-Realität

- **Testphase 20 €/Tag ≈ 600 €/Monat** (Vorgabe des Inhabers).
- Bei Ziel-CPA 22,50 € (Tasche) sind das rechnerisch **~26 Käufe im Monat**, also nicht einmal einer pro Tag.
- **Metas Lernphase (50 Conversions/Woche) wird damit nie erreicht** — nicht annähernd. Das ist kein Fehler, sondern die Konsequenz des Budgets. Folge: Kampagne breit aufsetzen, nicht segmentieren, und Ergebnisse als Creative-Test lesen, nicht als Optimierungssignal.
- **Stop-Loss:** Nach 4 Wochen (~560 €) ohne ein Creative mit Hook-Rate > 25 % und CPA unter dem Doppelten des Ziels → aus. Nicht nachlegen.
- **Verlust in Monat 1 ist der Normalfall.**

---

## ⛔ Blocker vor dem ersten Werbeeuro

**Der Shopify↔Meta-Vertriebskanal ist für Ordvik nicht verbunden. Damit feuert kein Purchase-Event.**
Ohne Purchase kann Meta nicht auf Käufe optimieren, und die Kill-/Scale-Regeln sind nicht auswertbar — man zahlt für Klicks und rät.

Entweder den Kanal verbinden, **oder** bewusst auf `InitiateCheckout` optimieren und den CPA hochrechnen (Erfahrungswert: 15–25 % der InitiateCheckouts werden Käufe → zulässiger CPA je IC = Ziel-CPA × 0,20). Diese Entscheidung fällt **vor** dem Start, nicht danach.
