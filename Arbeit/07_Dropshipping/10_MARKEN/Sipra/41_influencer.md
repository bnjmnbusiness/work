# INFLUENCER-PROGRAMM — Sipra

*Stand: 2026-07-23 · Kalkulation, Staffel, Codes · EK-Preise: diese Datei geht NIE ins Netz*

---

## 1. Das Modell

| Baustein | Regel |
|---|---|
| Produkt für den Creator | **kostenlos**, vorab, ohne Gegenleistungspflicht |
| Kunde bekommt | **10 % Rabatt** über den persönlichen Code |
| Creator bekommt | **10 % Provision**, steigend bis max. 15 % |
| Provisionsbasis | der **tatsächlich gezahlte Betrag** (nach Rabatt, ohne Versand) |
| Zählweise | **kumulierte Bestellungen** über den Code, lebenslang |

---

## 2. Die Staffel — und warum genau diese Schwellen

| Stufe | Ab … Bestellungen | Provision |
|---|---|---|
| Start | 1 | **10 %** |
| Bronze | **10** | **11 %** |
| Silber | **25** | **13 %** |
| Gold | **50** | **15 %** ← absolutes Maximum |

**Die höhere Stufe gilt ab der nächsten Bestellung, nicht rückwirkend.** Das ist üblich,
einfach abzurechnen und vermeidet Nachzahlungen.

**Warum nach Bestellungen und nicht nach Umsatz:** Bestellungen sind für den Creator sofort
nachvollziehbar („noch 3 bis Bronze"). Umsatzstaffeln sind fairer, aber niemand rechnet sie
im Kopf mit. Der Unterschied zwischen einem 5er-Set und einem 20er-Set ist verkraftbar —
siehe die Deckungsbeiträge unten, sie tragen in jeder Kombination.

---

## 3. Was jede Stufe wirklich kostet

Grundlage: Wareneinsatz und Zahlungsgebühr aus `20_produkte.md`.
Zahlungsgebühr Shopify Payments DE = **1,9 % + 0,25 €** auf den gezahlten Betrag.

### Trinkhalme 5er-Set — Liste 19,95 €, Kunde zahlt **17,96 €**
Wareneinsatz 6,79 € · Gebühr 0,59 €

| Provision | Auszahlung | **Dein DB** |
|---|---|---|
| 10 % | 1,80 € | **8,78 €** |
| 11 % | 1,98 € | 8,60 € |
| 13 % | 2,33 € | 8,25 € |
| 15 % | 2,69 € | **7,89 €** |

### Trinkhalme 20er-Set — Liste 39,95 €, Kunde zahlt **35,96 €**
Wareneinsatz 13,18 € · Gebühr 0,93 €

| Provision | Auszahlung | **Dein DB** |
|---|---|---|
| 10 % | 3,60 € | **18,25 €** |
| 11 % | 3,96 € | 17,89 € |
| 13 % | 4,67 € | 17,18 € |
| 15 % | 5,39 € | **16,46 €** |

### Glasbecher 2er-Set — Liste 34,95 €, Kunde zahlt **31,46 €**
Wareneinsatz 10,99 € · Gebühr 0,85 €

| Provision | Auszahlung | **Dein DB** |
|---|---|---|
| 10 % | 3,15 € | **16,47 €** |
| 11 % | 3,46 € | 16,16 € |
| 13 % | 4,09 € | 15,53 € |
| 15 % | 4,72 € | **14,90 €** |

> **Selbst auf der Maximalstufe bleibt jedes Produkt deutlich profitabel.** Der Sprung von
> 10 % auf 15 % kostet dich je nach Produkt nur **0,89 € bis 1,79 €** pro Bestellung. Das ist
> der Preis dafür, dass jemand weiterverkauft, statt einmal zu posten und zu verschwinden.

---

## 4. Was das Gratis-Produkt kostet — und wann es sich bezahlt hat

| Sample | Dein Wareneinsatz | Amortisiert nach |
|---|---|---|
| 5er-Set Halme | 6,79 € | **1 Bestellung** |
| Glasbecher 2er | 10,99 € | **1 Bestellung** |
| Beides zusammen | 17,78 € | **2 Bestellungen** |

**Empfehlung: schick das 5er-Set, nicht den Becher.** Günstiger, leichter zu verschicken,
und es ist das Produkt mit der Geschichte. Den Becher legst du erst dazu, wenn jemand
tatsächlich verkauft (ab Bronze) — das ist gleichzeitig eine Belohnung.

---

## 5. ⭐ Der eigentliche Grund, warum dieses Programm richtig ist

| Kanal | Kosten pro Verkauf (5er-Set) |
|---|---|
| Meta-Ads Kaltstart | **15–35 €** (Lernphase, DE) |
| Break-even-CPA, den das 5er-Set trägt | **12,53 €** |
| **Influencer bei 10 %** | **1,80 €** |
| **Influencer bei 15 % (Max)** | **2,69 €** |

**Das Influencer-Programm ist rund fünf- bis zehnmal günstiger als bezahlte Werbung** — und
zwar genau bei dem Produkt, dessen Deckungsbeitrag für Meta-Ads eigentlich zu klein ist.
Deshalb ist das hier nicht „auch noch ein Kanal", sondern der Hauptkanal.

⚠️ Der Vergleich stimmt nur, solange die Creator wirklich verkaufen. Ein Sample an jemanden,
der nie postet, kostet 6,79 € und bringt null. Deshalb: **viele kleine Creator, kein einziger
großer.** Und die Staffel belohnt genau die, die dranbleiben.

---

## 6. Codes im Shop

**Namenskonvention:** Vorname bzw. Handle in Großbuchstaben, z. B. `LENA10`, `MARIE10`.
Die `10` steht für die 10 % Kundenrabatt — sie bleibt gleich, auch wenn die Provision
des Creators steigt. **Der Kundenrabatt ändert sich nie**, nur deine Auszahlung an den Creator.

| Einstellung in Shopify | Wert |
|---|---|
| Typ | Rabattcode, Prozentsatz |
| Wert | 10 % |
| Gilt für | gesamte Bestellung |
| Mindestbestellwert | keiner |
| Nutzungsgrenze | unbegrenzt, **eine Nutzung pro Kunde** |
| Kombinierbar | nein |

⚠️ **Kein Streichpreis, keine „statt"-Angabe.** Der Code ist ein Rabatt an der Kasse, kein
reduzierter Listenpreis — damit bleibt die Omnibus-Regel unberührt (`50_recht.md` §5).

**Provisions-Verfolgung ohne App:** Shopify zeigt je Rabattcode die Anzahl der Nutzungen
(Rabatte → Code öffnen). Für den Start reicht das: einmal im Monat ablesen, Provision
berechnen, auszahlen. Eine Affiliate-App lohnt erst ab ~10 aktiven Creators.

---

## 7. Abrechnung

| Punkt | Regel |
|---|---|
| Zeitraum | Kalendermonat |
| Auszahlung | bis zum 10. des Folgemonats |
| Weg | PayPal oder Überweisung |
| Voraussetzung | Widerrufsfrist abgelaufen (14 Tage), Bestellung nicht storniert |
| Mindestauszahlung | 10 € — darunter wird in den Folgemonat übertragen |

⚠️ **Storno- und Widerrufsregel ist wichtig:** Erst zahlen, wenn die 14 Tage durch sind.
Sonst zahlst du Provision auf Bestellungen, die zurückkommen.

`[OFFEN: steuerliche Behandlung der Provision und des Sachwerts — Ergebnis der
Rechts-Recherche einarbeiten, bevor der erste Creator zusagt]`
