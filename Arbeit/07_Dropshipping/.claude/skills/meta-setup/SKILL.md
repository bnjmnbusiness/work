---
name: meta-setup
description: Meta Business einrichten — Portfolio, Werbekonto, Datensatz/Pixel, USt-IdNr., Reverse Charge und die vier Einstellungen, die sich nicht mehr rückgängig machen lassen. Gilt für jede Marke. Laden bei Business Manager, Portfolio, Werbekonto, Pixel, Datensatz, Conversions API, Domain-Verifizierung oder Ads-Abrechnung.
---

# Meta einrichten — firmenweit

**Kampagnenzahlen, Ziel-CPA und Kill-Regeln stehen im Ads-Skill der Marke** (z. B. `ordvik-ads`).
Hier steht nur, was bei **jeder** Marke gleich ist — und was man **einmal falsch macht und dann
behält**.

---

## ⛔ Die vier Einstellungen, die man nicht zurücknehmen kann

Diese vier stehen vor allem anderen, weil ein Fehler hier ein **neues Werbekonto** bedeutet:

| Einstellung | Warum unumkehrbar | Richtig |
|---|---|---|
| **Währung** | nach der ersten Abrechnung fest | **EUR** |
| **Zeitzone** | fest; verzerrt danach jeden Tagesbericht | **Europe/Berlin** |
| **Werbekonto → Portfolio verschieben** | rein geht leicht, **raus praktisch nicht** | vorher sicher sein, dass dieses Portfolio das Dach bleibt |
| **USt-IdNr.** | nachträglich korrigiert Meta **alte Rechnungen nicht** | **vor dem ersten Euro** eintragen |

⚠️ Portfolio-Stand 08/2026: **„Zänker Brands"**, ID `1391439959572545`. Der Zugang läuft über ein
Konto **ohne Adminrechte** in diesem Portfolio — das betrifft alle Marken, sobald ein
Vertriebskanal oder ein Asset umgehängt werden muss. `[OFFEN: Adminrechte klären]`

---

## 🔴 Steuer — der Punkt, der echtes Geld kostet

**Meta rechnet aus Irland ab.** Damit greift **§ 13b UStG (Reverse Charge)**, und der nimmt
Kleinunternehmer nach § 19 UStG **ausdrücklich mit auf**.

➡️ **Zwei Pflichten, die zusammen gehören:**
1. **USt-IdNr. beim Bundeszentralamt für Steuern beantragen** und **im Werbekonto eintragen**.
   Ohne Nummer schlägt Meta zusätzlich **19 % Umsatzsteuer** auf die Rechnung.
2. **Die § 13b-Schuld besteht trotzdem** — sie hängt am Leistungsort, nicht an der Nummer. Und
   als Kleinunternehmer gibt es **keinen Vorsteuerabzug**.

⛔ **Ohne Nummer zahlt man deshalb doppelt:** 19 % an Meta *und* 19 % ans Finanzamt.

🔑 **Und die Zahl, die in jede Budgetplanung gehört:** 20 €/Tag sind nicht 600 €/Monat, sondern
**~714 € real**. Jede ROAS-Rechnung, die den Reverse Charge weglässt, ist um 19 % zu optimistisch.
Deshalb wird immer gegen **„BE-ROAS real"** gemessen (= BE-ROAS × 1,19), nie gegen den Rohwert.

⚠️ **Das gilt nicht nur für Meta.** **Shopify rechnet ebenfalls aus Irland ab** — dieselbe
Mechanik, dieselbe Anmeldepflicht.

---

## Reihenfolge der Einrichtung

1. **Portfolio** — Marke als Asset, Facebook-Seite hineinholen.
2. **Domain verifizieren** (Portfolio → Markensicherheit). Voraussetzung für Aggregated Event
   Measurement; ohne sie ist die Zuordnung nach iOS-Zustimmungsabfrage löchrig.
3. **Datensatz/Pixel je Marke anlegen** — ⛔ **nie den Pixel einer anderen Marke mitbenutzen.**
   Vermischte Datensätze sind später nicht trennbar.
4. **Werbekonto** anlegen: EUR, Europe/Berlin, USt-IdNr. → dann Zahlungsmethode.
5. **Shopify-Vertriebskanal** verbinden, damit serverseitige Events laufen.
6. **Website-Pixel** eintragen — in `consent.js`, lädt erst nach Einwilligung.

**Pixel-IDs je Marke** stehen in `07_Dropshipping\CLAUDE.md`. Stand 08/2026:
Ordvik `2475060593004232` · Sipra/Mysvik-Store `1266409428757505`.
⚠️ Die alte Ordvik-ID `1695156551761856` ist **tot und im Konto nicht mehr vorhanden** — sie
taucht in älteren Notizen noch auf. **Nicht wiederbeleben, keinen Kanal deswegen deinstallieren.**

---

## ⛔ Tracking gilt erst als belegt, wenn ein Kauf angekommen ist

Der häufigste Selbstbetrug: „Datensatz empfängt Events" wird für funktionierendes Tracking
gelesen. Es beweist nur, dass **`PageView`** ankommt.

**Belegt ist das Tracking erst, wenn im Events Manager `Purchase` steht.** Bis dahin:
- Die **Testbestellung ist der Funktionsnachweis** — nicht nur die Warenprüfung.
- „Connection pending" bei der **Conversions API** heißt: serverseitig läuft noch nichts.
- Ohne `Purchase` optimiert Meta auf ein Ereignis, das es nie sieht. Man zahlt für Klicks und
  kauft sich blinde Daten.

⛔ **Conversions-API-Gateway nicht buchen.** Das ist ein selbst gehosteter AWS-Server auf eigene
Kosten. Die CAPI ist beim Datensatz ohnehin aktiv, der Shopify-Kanal liefert serverseitig.

---

## Vor dem ersten Werbeeuro — was Ads sichtbar machen

🔑 **Werbung ist kein neutraler Kanal, sie erzeugt Prüfbarkeit.** Solange niemand die Seite
besucht, findet auch niemand einen Verstoß. Ads erzeugen genau die Aufmerksamkeit, aus der
Abmahnungen entstehen.

**Deshalb erst schalten, wenn `launch-pruefung` grün ist** — insbesondere:
- **LUCID:** die **Marke namentlich** eingetragen (§ 9 Abs. 5 VerpackG). Das Register ist
  öffentlich, ein Mitbewerber sieht die Lücke ohne Testkauf.
- **Rechtstexte lokal erreichbar** — nicht hinter einem Passwortschutz.
- **Consent Mode v2**, Pixel lädt erst nach Einwilligung.

## KI-Inhalte kennzeichnen

Seit **02.08.2026** gelten die Transparenzpflichten des EU AI Act (VO (EU) 2024/1689, Art. 50).
KI-generiertes Bild-, Ton- oder Videomaterial muss als solches offengelegt werden; Metas
Anzeigenformulare haben dafür ein Feld. Details und die Grenze zur erfundenen Bewertung: Skill
`ugc-video`.

---

## ⛔ Was der Assistent nicht tut

- **keine Kampagne anlegen**
- **nichts bezahlen**, keine Zahlungsmethode hinterlegen
- **kein OAuth bestätigen**, keine Nutzungsbedingungen akzeptieren

**Vorbereiten bis zum letzten Klick, dann übergeben.** Für alles, was nur der Inhaber klicken
kann: nummerierte Anleitung mit **exakten Menünamen**, keine Prosa.
