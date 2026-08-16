# Ordvik — Unit Economics

*Stand: 06.08.2026 · Einzige Quelle für Deckungsbeiträge. Nie aus dem Bauch schätzen.*

> 🔴 **Diese Datei wurde am 06.08.2026 neu gerechnet** — die Fassung vom 01.08. rechnete noch mit
> den VK-Preisen VOR der Senkung vom 05.08. und stand damit fünf Tage im Widerspruch zur Website
> (Launch-Prüfung 06.08., roter Befund — dieselbe Falle wie am 01.08., dokumentiert in
> `Ordvik\CLAUDE.md`). Wer noch „DB 35,71 €" oder „BE-ROAS 1,83" im Kopf hat: alte Rechnung.
>
> ℹ️ **BE-ROAS und Ziel-CPA sind komplett entfernt.** Seit dem 03.08.2026 gilt: **nur organische
> Reichweite, keine bezahlten Anzeigen** (Inhaber-Entscheidung). Ohne Klickkosten gibt es keine
> Mindest-Kaufquote — auch wenige Verkäufe sind profitabel, es dauert nur länger.

---

## 0. Beschaffung: entschieden

✅ **Weg A — der Supplier macht das Fulfillment** (Inhaber-Entscheidung 03.08.2026).
Konditionen am 24.07.2026 per WhatsApp bestätigt: DDP, Preis inkl. Versand, 6–11 Tage,
neutrales Paket, GPSR-Etikett, **2–3 Stück in einem Paket** (bestätigt 01.08.).
Alle Zahlen hier sind Weg A. Der alte AliExpress-Vergleich (Weg B) steht in § 5.

**Zahlenbasis:** Preisliste des Suppliers vom 05.08.2026, Umrechnung **USD × 0,876** — identisch
mit `web\src\data\produkte.ts` (`ekNetto`, `ekStaffel`), die die Website und diese Datei
speisen. ⚠️ Die ältere `supplier-kalkulation.md` (24.07., Kurs 0,8765) weicht um 1 Cent ab —
**produkte.ts ist die maßgebliche Quelle.**

---

## 1. Die Rechnung je Produkt — Einzelkauf

**Formel:** DB = VK − Einkauf (inkl. Versand) − 3,00 € Zoll − (0,25 € + 1,9 % vom Umsatz)
Kleinunternehmer § 19: keine USt herauszurechnen, alle Beträge sind Endpreise.
Die 150-€-Zollfreigrenze ist seit 01.07.2026 weg; Ersatz sind 3 € je Warenkategorie,
**einmal je Sendung.**

| Produkt | VK | Einkauf | Zoll | Gebühr | **DB** | Marge |
|---|---|---|---|---|---|---|
| **Organizer-Tasche** | 44,95 € | 14,78 € | 3,00 € | 1,10 € | **26,07 €** | 58 % |
| **Packwürfel-Set** | 32,95 € | 8,91 € | 3,00 € | 0,88 € | **20,16 €** | 61 % |
| **Kabel-Organizer** | 26,95 € | 7,86 € | 3,00 € | 0,76 € | **15,33 €** | 57 % |
| **Kulturbeutel** | 24,95 € | 6,63 € | 3,00 € | 0,72 € | **14,60 €** | 59 % |
| **Reise-Spender** | **22,95 €** | 8,38 € | 3,00 € | 0,69 € | **10,88 €** | 47 % |

⚠️ **Der Fixkostenboden (3,00 € + 0,25 € + 1,9 %) schrumpft nicht mit dem Preis.** Deshalb wirkt
jede Preissenkung überproportional — und deshalb liegt die Untergrenze für Einzelpreise bei
**rund 15 €**: Bei 19,95 € sind die Fixkosten schon 18 % vom Umsatz.

⚠️ **Der Reise-Spender bleibt strukturell die schwächste Position** — schlechtestes EK-Verhältnis,
**Multiplikator nur 2,02×** (VK ÷ EK inkl. Zoll), der niedrigste Wert im Sortiment. Preis am
08.08.2026 von 19,95 € auf 22,95 € angehoben, der DB stieg damit von 7,94 € auf **10,88 €**
(+37 %). Im Bündel führen, nie einzeln weiter verbilligen.
⚠️ **Diese Zeile stand vier Tage mit dem alten Preis hier** (korrigiert 15.08.2026) — genau der
Fehler, vor dem diese Datei selbst warnt.

---

## 2. 🔑 Der Hebel: Mengenstaffel auf dasselbe Produkt

`BUNDLE20` (−20 % ab 2 Stück desselben Produkts) ist **live** und in `cart.js` verdrahtet.
Er wirkt doppelt: der Supplier staffelt den Stückpreis, **und** Zoll wie Grundgebühr fallen
nur einmal an. **Alle Zeilen inkl. der −20 %, die der Kunde wirklich bekommt:**

| Angebot | Kunde zahlt | Einkauf inkl. Zoll | **DB** | vs. Einzelkauf |
|---|---|---|---|---|
| Organizer-Tasche 2× | 71,92 € | 27,68 € | **42,62 €** | +63 % |
| Packwürfel 2× | 52,72 € | 16,81 € | **34,66 €** | +72 % |
| **Packwürfel 3×** | **79,08 €** | 21,81 € | **55,52 €** | **+175 %** |
| Kulturbeutel 3× | 59,88 € | 14,54 € | **43,95 €** | +201 % |
| Kabel-Organizer 3× | 64,68 € | 18,30 € | **44,90 €** | +193 % |
| Reise-Spender 3× | 47,88 € | 19,88 € | **26,84 €** | +238 % |
| Reise-Spender 5× | 79,80 € | 28,64 € ⚠️ | **~49,39 €** | +522 % |

*⚠️ Die 5er-Staffel des Suppliers ist fortgeschrieben (seine Liste endet bei 3) — vor dem
ersten 5er-Verkauf den echten Preis erfragen.*

➡️ **Das ist der Befund dieser Datei:** Ein 3er-Verkauf bringt das Doppelte bis Dreifache
eines Einzelverkaufs — bei einem Versand, einem Zoll, einer Gebühr. Der Kunde zahlt pro Stück
deutlich weniger und der DB steigt trotzdem. **Das ist der Weg, günstig zu sein.**

---

## 3. Was sich am 05.08. geändert hat (Preissenkung)

Belegt durch Marktrecherche (10 Agenten, adversarisch gegengeprüft — `research\insights.md`):

- **Organizer-Tasche 54,95 → 44,95 €.** Der alte Preis lag exakt auf Samsonite-Niveau
  (54,96 €, bestätigt) — für eine Marke ohne eine einzige Bewertung nicht verteidigbar.
- **Packwürfel 34,95 → 32,95 €.** War schon konkurrenzfähig: geprüfte deutsche 4er-Sets
  kosten regulär 34,99 € plus Versand.
- **Kulturbeutel 29,95 → 24,95 €** · **Kabel-Organizer 29,95 → 26,95 €** ·
  **Reise-Spender 24,95 → 19,95 €.**
- Der Sale (Streichpreise) endet **31.08.2026** — danach sind das die Normalpreise.
  `SALE_BIS` regelt die Website automatisch, **`compareAtPrice` in Shopify muss von Hand
  geleert werden.**
- ⚠️ Der Kabel-Organizer bleibt ein Marktproblem: tomtoc liefert für 16,99 € mit 4,8 ★ aus
  3.221 Bewertungen. Rechnerisch trägt er — durchsetzbar macht ihn nur die Seite.

---

## 4. Budget-Realität (organisch)

- **Es fließt kein Werbegeld.** Meta-Lernphase, CPA-Ziele, Kill-Regeln — alles derzeit ohne
  Gegenstand. Der Skill `ordvik-ads` bleibt als Rechengrundlage, seine Kampagnenregeln ruhen.
- Kosten, die trotzdem laufen: Shopify 1 €/Monat (**ab 14.10.2026: 36 €**), Domain, IONOS.
  Ein einziger 3er-Verkauf im Monat deckt das ab Oktober.
- Was Verkäufe bringt, ist Reichweite × Vertrauen: eigene Fotos/Videos (größter Hebel),
  ehrliche Seiten, organische Posts (KI-Kennzeichnung nach AI Act Art. 50 beachten).

---

## 5. Weg B zum Vergleich — AliExpress einzeln (Archiv)

Nur noch Geschichte, seit Weg A entschieden ist. Kernzahl als Warnung: Auf Weg B trug der
Reise-Spender **1,54 € DB** — ein einziger bezahlter Klick hätte mehr gekostet. Der
Supplier-Wechsel war die Voraussetzung des Geschäftsmodells, kein Feinschliff.
(Vollständige Weg-B-Tabelle: Fassung vom 01.08. im Git-Verlauf.)

---

## Änderungsverlauf

| Datum | Was |
|---|---|
| 20.07.2026 | Erstfassung. AliExpress-Einzelbezug, Zollreform vom 01.07. eingearbeitet. |
| 30.07.2026 | Reverse Charge erstmals gerechnet — aber nur in `ads-startplan.md`, nicht hier. |
| 01.08.2026 | Neu gerechnet auf Supplier-Preise (24.07.) + Reverse Charge. |
| **06.08.2026** | **Neu gerechnet auf die gesenkten VK vom 05.08. (produkte.ts als Basis, Kurs 0,876). BE-ROAS/Ziel-CPA entfernt (nur organisch seit 03.08.). Bündel-Tabelle jetzt inkl. BUNDLE20. Weg B zu Archiv verkürzt.** |
