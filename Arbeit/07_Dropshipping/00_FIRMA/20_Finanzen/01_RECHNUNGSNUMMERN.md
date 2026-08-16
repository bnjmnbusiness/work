# Rechnungsnummern — eine Firma, mehrere Marken

*Stand: 2026-08-16 · Gilt für das gesamte Unternehmen — jede Marke, auch jede, die noch dazukommt.*

---

## Die Grundentscheidung: EIN Nummernkreis, Marke als Präfix

**Warum nicht je Marke ein eigener Zähler:** Rechnungsnummern müssen **einmalig und fortlaufend** sein — und zwar über das gesamte Unternehmen, nicht je Marke. Du bist **eine** Person, **ein** Einzelunternehmen, **eine** Steuernummer. Mehrere getrennte Zähler, die alle bei 001 anfangen, erzeugen mehrfach die Nummer „001" im selben Unternehmen. Das ist angreifbar.

**Gleichzeitig willst du sehen, zu welcher Marke eine Rechnung gehört.** Beides geht, wenn die Marke als **Präfix** vor einer durchgehenden Nummer steht:

```
FOK-2026-0001     Fokuwa,   erste Rechnung 2026
SON-2026-0002     Webdesign, zweite Rechnung 2026
FOK-2026-0003     Fokuwa,   dritte Rechnung 2026
```

**Der Zähler läuft durch, egal welche Marke.** Das Präfix ist nur ein Etikett. Es gibt keine Lücken und keine Dopplungen, und man sieht trotzdem sofort, worum es geht.

| Marke | Präfix | |
|---|---|---|
| Fokuwa | `FOK` | laufend |
| Sonstiges (z. B. Webdesign) | `SON` | laufend |
| Ordvik | `ORD` | *(Marke aufgegeben)* |
| Mysvik | `MYS` | *(Marke aufgegeben)* |
| Kvistra | `KVI` | *(Marke aufgegeben)* |
| Lyftra | `LYF` | *(Marke aufgegeben)* |

⛔ **Vergebene Präfixe werden nicht recycelt.** Auch wenn eine Marke aufgegeben ist, bleibt ihr Präfix reserviert — eine neue Marke bekommt ein neues. Sonst stehen zwei verschiedene Empfänger unter derselben Kennung.

**Jahreswechsel:** Der Zähler beginnt am 1. Januar wieder bei `0001`, das Jahr steht in der Nummer. Zulässig und üblich.

---

## Der Zähler

**Zuletzt vergeben: `— noch keine Rechnung ausgestellt —`**

> **So wird gepflegt:** Wer eine Rechnung schreibt, trägt sie **sofort** hier unten ein und aktualisiert die Zeile oben. Nicht „später". Eine vergebene Nummer wird **nie** wiederverwendet, auch wenn die Rechnung storniert wird.

| Nummer | Datum | Marke | Empfänger | Betrag | Anlass |
|---|---|---|---|---|---|
| | | | | | |

**Storno/Korrektur:** Die falsche Rechnung bleibt bestehen. Es kommt eine **neue** Nummer mit dem Vermerk „Korrektur zu FOK-2026-0007". Nie überschreiben, nie löschen.

---

## Wann überhaupt eine Rechnung nötig ist

**In den allermeisten Fällen: gar nicht.** § 14 Abs. 2 UStG verlangt eine Rechnung nur bei Leistungen an **Unternehmer**, an **juristische Personen** und bei **Grundstücksleistungen**. Eine Tasche an eine Privatperson ist keiner dieser Fälle.

| Fall | Rechnung nötig? |
|---|---|
| Privatperson kauft im Shop | **Nein.** Die Shopify-Bestellbestätigung genügt als Beleg. |
| Privatperson bittet ausdrücklich um eine Rechnung | Nein, aber aus Kulanz ausstellen. Kostet zwei Minuten. |
| Ein **Unternehmen** bestellt und tritt als solches auf (Firmenname im Bestellfeld, Firmenadresse, USt-IdNr.) | **Ja**, binnen 6 Monaten. |
| Verein, Behörde, juristische Person | **Ja.** |

➡️ Praktisch heißt das: Der Nummernkreis wird **selten** benutzt. Das ist kein Fehler, sondern der Normalfall im B2C.

---

## Pflichtangaben (§ 34a UStDV, Fassung ab 01.01.2025)

Kleinunternehmer haben einen verkürzten Katalog. Diese Angaben müssen drauf:

| Angabe | Wert |
|---|---|
| Name + Anschrift Leistender | Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin |
| Name + Anschrift Empfänger | Rechnungsadresse aus Shopify |
| **Steuernummer** | ⚠️ `[OFFEN — siehe 01_STAMMDATEN.md]` **Ohne diese Nummer ist keine formell korrekte Rechnung möglich.** |
| Ausstellungsdatum | Tag der Erstellung |
| Menge und Art der Ware | z. B. „1 × Katzenkorb Ø 40 cm, Kaffeebraun" |
| Entgelt **in einer Summe** | z. B. „Gesamtbetrag: 54,95 €" |
| Rechnungsnummer | nach obigem Schema |
| Hinweis auf die Steuerbefreiung | siehe Satz unten |

**Der Pflichtsatz, wörtlich:**
> Kleinunternehmer gemäß § 19 UStG – keine ausgewiesene Umsatzsteuer.

⚠️ **Niemals Umsatzsteuer ausweisen.** Wer als Kleinunternehmer USt auf eine Rechnung schreibt, **schuldet sie dem Finanzamt** (§ 14c UStG) — auch wenn er sie gar nicht einbehalten hat.

**Auf welchem Briefkopf?** Der Briefkopf der Marke, unter der verkauft wurde (deren Logo), aber immer mit dem **Namen der natürlichen Person** darunter: „<Marke> – Inh. Benjamin Nino Zänker". Ein Markenname allein ist kein Rechtssubjekt.

---

## E-Rechnung — was für dich gilt

| | |
|---|---|
| **Ausstellen** von E-Rechnungen (XRechnung/ZUGFeRD) | **Dauerhaft befreit.** § 34a UStDV letzter Satz: Kleinunternehmer-Rechnungen dürfen immer als sonstige Rechnung übermittelt werden. Die kursierende Behauptung „ab 2027 auch für Kleinunternehmer" ist **falsch** — die Fristen 2027/2028 betreffen normalbesteuerte Unternehmen. |
| **Empfangen** von E-Rechnungen | **Pflicht seit 01.01.2025**, für alle Unternehmer. Ein E-Mail-Postfach genügt. ⚠️ Das **Original-XML muss unverändert 10 Jahre archiviert** werden — ein PDF-Ausdruck reicht nicht. Ablage: `20_Finanzen/JJJJ/MM/kosten/`. |
