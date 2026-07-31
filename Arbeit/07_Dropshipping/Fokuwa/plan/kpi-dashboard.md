# KPI-Dashboard & Routinen

*Zweck: In 20 Minuten am Tag wissen, ob es läuft — und in 30 Minuten in der Woche entscheiden, was sich ändert. Nicht mehr messen, als du auch benutzt.*

---

## Die Linien, gegen die alles gemessen wird

Break-even-ROAS heißt: Darunter verbrennt eine Kampagne Geld. Ziel-CPA ist der Deckungsbeitrag — mehr darf ein Kauf über Werbung nicht kosten. Herleitung in `plan/unit-economics.md`.

| Produkt | VK | Ziel-CPA (max.) | **Break-even-ROAS** | Bewerben? |
|---|---|---|---|---|
| Fokus-Würfel FW-PT01 | 26,95 € | 19,15 € | **1,41** | ✅ ja, Hauptkandidat |
| Fokus-Ohrstöpsel FW-EP01 | **23,95 €** | 14,42 € | **1,66** | ✅ ja |
| Timer-Box klein FW-LB02 | 39,95 € | 23,98 € | **1,67** | ✅ ja |
| Timer-Box groß FW-LB01 | 49,95 € | 6,01 € | **8,31** | ❌ nein, bis Lieferant steht |

**Werbebudget: 20 €/Tag Testphase** (User-Entscheid 19.07., statt der 150 €/Monat aus dem Briefing). Das sind rund **600 € im Monat**. Zum Break-even auf reinen Ad-Spend bräuchte es beim Würfel etwa **31 Verkäufe im Monat** — ein Kauf pro Tag.

**Merksatz:** ROAS unter der Linie heißt nicht „schlecht gelaufen", sondern „Geld verloren".

---

## Tagesroutine — 20 Minuten

**Was du anschaust (in dieser Reihenfolge):**

1. **Bestellungen seit gestern.** Shopify-Startseite. Zahl, nicht Details.
2. **Gestriger Ad-Spend und ROAS je Kampagne.** Meta Werbeanzeigenmanager.
3. **Neue Support-Mails.** Alles unter 24 Stunden beantworten, Vorlagen in `support/templates.md`.
4. **Offene Bestellungen in DSers**, die noch nicht beim Lieferanten sind.

**Was du entscheidest:**
- Creative ohne Kauf, Spend ≥ 1,5 × Ziel-CPA → **abschalten**. Heute, nicht morgen.
- ROAS über Ziel den dritten Tag in Folge → **Budget +20 %**.
- Sonst: **nichts tun.** Das ist die wichtigste Regel.

**Was du ignorierst:**
Impressionen, Reichweite, Klickzahlen ohne Kauf, einzelne schlechte Tage, Kommentare unter Anzeigen. Bei 5 € Tagesbudget schwanken alle Zahlen wild — Einzeltage sagen nichts.

---

## Wochenreview — 30 Minuten, freitags

| Kennzahl | Woche | Vorwoche | Linie |
|---|---|---|---|
| Ad-Spend | | | ≤ 35 € |
| Bestellungen | | | |
| Umsatz | | | |
| **ROAS gesamt** | | | **> 1,7** |
| AOV | | | |
| Conversion-Rate Website | | | 1–3 % normal |
| Kosten je Kauf (CPA) | | | < Ziel-CPA |
| Retouren | | | < 5 % |
| Support-Mails | | | |

**Drei Fragen, die du beantwortest:**
1. Welches Creative hat gewonnen — und **warum**? (Hook, Format, Angle notieren.)
2. Welches hat verloren, und war es das Creative oder das Produkt?
3. Was ändere ich nächste Woche? **Genau eine Sache.**

Ergebnis in `cro/ergebnisse/` festhalten, damit Learnings nicht verloren gehen.

---

## Monatsübersicht

| Monat | Umsatz | Wareneinsatz | Werbung | Gebühren | Fixkosten | **Gewinn** | Rücklage 30 % |
|---|---|---|---|---|---|---|---|
| Juli 2026 | | | | | | | |
| August 2026 | | | | | | | |

**Break-even zur Orientierung:** rund **11–15 Bestellungen im Monat** decken Fixkosten plus 150 € Werbebudget (bei Ø Deckungsbeitrag 17–20 €).

**§ 19-Ampel** (Umsatz seit Jahresbeginn gegen die Kleinunternehmer-Grenze):
🟢 unter 60 % · 🟡 60–85 %, Steuerberater informieren · 🔴 über 85 %, Wechsel vorbereiten

---

## Woher die Zahlen kommen

| Kennzahl | Quelle |
|---|---|
| Bestellungen, Umsatz, AOV, Conversion-Rate | Shopify → Statistiken |
| Spend, CPC, CTR, ROAS, CPA | Meta Werbeanzeigenmanager |
| Wareneinsatz | Shopify „Kosten pro Artikel" (bei allen vier hinterlegt) |
| Gebühren | Shopify-Auszahlungen + PayPal |
| Retouren | eigene Liste in `support/retouren-regeln.md` |

*Später möglich: Der Supermetrics-Konnektor kann Meta- und Shopify-Zahlen automatisch ziehen, sobald die Konten verbunden sind. Bis dahin reicht Abtippen — bei diesen Mengen dauert es zwei Minuten.*

---

## Was dieses Dashboard bewusst NICHT tut

Es prognostiziert nicht. Bei 150 € Monatsbudget und einer neuen Marke sind Hochrechnungen Fantasie. Es zeigt, was war, und erzwingt eine Entscheidung pro Woche. Mehr braucht es in den ersten Monaten nicht.
