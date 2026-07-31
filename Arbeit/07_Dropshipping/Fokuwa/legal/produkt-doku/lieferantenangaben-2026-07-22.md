# Lieferantenangaben Ryans Team — Stand 22.07.2026

*Quelle: WhatsApp-Gruppe „Fulfill @ Nova", Nachrichten von Jenny und dem Team vom 21./22.07.
Screenshots liegen unter `C:\Users\Burpe\Desktop\fafafa\`. **Herstellerangaben, nicht selbst
geprüft** — Muster steht weiterhin aus.*

---

## 🟢 FW-EP01 Ohrstöpsel — die Elektronik-Frage ist beantwortet

> „Made of only silicone and ABS materials, with CE certification and no instruction manual"

**Keine Elektronik. Nur Silikon und ABS-Kunststoff. CE-Zertifizierung vorhanden.**

Das war der größte offene Punkt des ganzen Projekts. Die Lieferantenbilder zeigten ein
Lochgitter und eine Metallplatte, weshalb `_Doku/bild-audit.md` das Produkt als möglicherweise
elektronisch führte — mit der Folge, dass es WEEE-pflichtig gewesen wäre.

**Konsequenzen:**
- **Kein ElektroG, kein BattG für die Ohrstöpsel.** Nur GPSR und Verpackungsregister.
- Der Satz „nach Herstellerangabe keine — ich lasse das gerade schriftlich bestätigen" auf
  `web/ohrstoepsel.html` kann jetzt zu einer klaren Aussage werden.
- Auf dem Verpackungsfoto steht als Material **„99.99% Silicone"**, Gewicht **21,8 g**,
  Größen **L/M/S/XS** und ein Hinweis zum Abspülen. Karton trägt CE-Zeichen.

**EK neu: 6,71 € + 3 € EU-Steuer pro HS-Code**, inkl. Produkt und Versand, 6–10 Tage.
(AliExpress lag bei 7,70 € — Ryan ist günstiger.)

---

## 🔴 FW-LB02 Timer-Box klein — WEISS GIBT ES NICHT

> „Polymer battery, supporting multiple languages, net weight 203g,
> **currently no white version available**"

**Die Website bietet aktuell Weiß und Blau zur Auswahl an. Weiß ist nicht lieferbar.**

Muss vor dem Launch raus, sonst bestellt jemand Weiß und bekommt Blau.
Betroffen: `web/timer-box-klein.html` (Farbwahl + Datenblatt), `web/cart.js` (FARBEN-Liste),
`web/index.html` (Text „In Weiß oder Blau").

**Weitere Daten:** Polymer-Akku fest verbaut → **BattG greift**. Nettogewicht 203 g.
Mehrsprachig. **Chemie und Akkugewicht fehlen noch** — für die Batterieregistrierung nachfragen.

---

## FW-LB01 Timer-Box groß — vollständige Daten

| Angabe | Wert |
|---|---|
| Produktname | TIMER LOCK BOX — Timed Lock Storage Case |
| Batterie | **2 × 1,5 V AA, NICHT im Lieferumfang** ✅ bestätigt |
| Maße | 23,9 × 13 × 19,6 cm |
| Nettogewicht | **440 g** |
| Bruttogewicht mit Verpackung | 530 g → **Verpackung = 90 g** |
| Verpackungsaufdruck | nur „MADE IN CHINA" |
| Karton | 30 Stück, 17 kg, 50 × 42,5 × 53 cm |
| Anleitung | vollständiges **englisches** Handbuch liegt bei |
| Timer | max. **30 Tage** Countdown, öffnet automatisch nach Ablauf |
| Zusatzmodus | Auto-Lock ohne festen Countdown |

### Aus der Bedienungsanleitung — beantwortet die offenen Fragen der Produktseite

- **Batterie leer während der Sperre:** „While the countdown is in progress, if the batteries
  are removed, **the timer will freeze at the current time** until new batteries are inserted
  to resume operation." → Die Box bleibt zu, der Timer friert ein und läuft nach dem
  Batteriewechsel weiter. **Sie öffnet sich nicht von selbst.**
- **Batteriewarnung:** Symbol blinkt bei niedrigem Stand.
- **Änderungssperre:** In den ersten zwei Minuten ist die Zeit noch änderbar, danach nicht mehr.
- **Herstellerwarnung wörtlich:** „incapable of entirely precluding forced access, primarily
  functioning as a deterrent. It is strongly advised **against storing items of significant
  value**." → Deckt sich mit unserer eigenen Aussage „Zeitschloss, kein Tresor".
- Batteriefach oben im Deckel unter einer Schiebeklappe.

---

## FW-PT01 Fokus-Würfel

- **CE, FCC und RoHS** vorhanden
- Anleitung: Chinesisch und Englisch ab Lager. **Deutsche Anleitung erst ab 1.000 Stück**
- **EK: 11,12 € + 3 € pro HS-Code**, inkl. Versand, 6–10 Tage
  ⚠️ **Fast doppelt so teuer wie AliExpress (5,79 €)** — hier ist Ryan schlechter

---

## Kaufmännische Rahmendaten

- **Alle Preise all-in**: Produktkosten, Versand, Handling. Einziger Zuschlag:
  **3 € EU-Steuer pro HS-Code**, wird separat ausgewiesen.
- **Lieferzeit Deutschland: 8–13 Tage** inkl. Fabrikbearbeitung. Express 6–9 Tage.
  → Deckt unsere Zusage von 8–14 Werktagen.
- **Einfuhr: „The registration of filed importers is on our side"** — sie sind Zollanmelder,
  nicht Benjamin. ⚠️ **Folge: keine Einfuhrumsatzsteuer auf seinen Namen, also auch bei
  Regelbesteuerung nicht abziehbar.** Das schwächt den Fall für den Verzicht auf § 19 —
  `legal/umsatzsteuer-entscheidung.md` entsprechend neu bewerten.
- **Tracking** für jede Bestellung, automatisch nach Shopify übertragbar.
- **Qualitätskontrolle:** „visual quality inspections, verify the correct product, variant,
  packaging, and obvious defects" — Sichtprüfung inklusive offensichtlicher Defekte,
  **aber weiterhin keine Funktionsprüfung** von Schloss oder Timer.
- **CE-Unterlagen:** Sie fragen bei den Fabriken nach Spezifikationen, CE-Konformitäts-
  erklärungen und technischer Dokumentation und reichen nach.
- Größenordnung: über 400 aktive Kunden, mehr als 5.000 Bestellungen täglich (Eigenangabe).
- Lagerhaltung bei ihnen möglich, sobald konstante Verkäufe da sind.

---

## Preisvergleich mit AliExpress

| SKU | AliExpress | Ryan | Ryan inkl. 3 € HS | Besser |
|---|---|---|---|---|
| FW-EP01 Ohrstöpsel | 7,70 € | 6,71 € | 9,71 € | AliExpress (knapp) |
| FW-PT01 Würfel | 5,79 € | 11,12 € | 14,12 € | **AliExpress deutlich** |
| FW-LB01 Box groß | 35,85 € | 24,12 € | 27,12 € | **Ryan deutlich** |
| FW-LB02 Box klein | 13,18 € | 12,97 € | 15,97 € | AliExpress (knapp) |

⚠️ **Die 3 € pro HS-Code sind der Knackpunkt.** Unklar ist, ob sie **pro Bestellung** oder
**pro Produktart** anfallen. Bei Einzelversand je Bestellung würden sie die Rechnung bei
Würfel und Ohrstöpseln kippen. **Vor der Entscheidung klären.**

---

## Was noch fehlt

| Offen | Für was |
|---|---|
| Akkuchemie und -gewicht FW-LB02 | Batterieregistrierung |
| Verpackungsart und -gewicht für PT01, EP01, LB02 | Verpackungsregister (nur LB01 hat 90 g) |
| CE-Konformitätserklärungen als Dokument | Verkaufsvoraussetzung |
| Fallen die 3 € je Bestellung oder je Produktart an? | Kalkulation |
| Funktionsprüfung möglich? | Retourenrisiko |

---

## ⚠️ Korrektur zum Preisvergleich (User-Hinweis 22.07.)

**Die Tabelle oben ist irreführend.** Die AliExpress-Preise stammen aus Listings mit
laufenden Rabattaktionen. Ein Vergleich gegen Ryans Festpreis benachteiligt Ryan
systematisch — der Rabatt läuft aus, der Vergleichswert nicht.

**Richtig verglichen wird gegen den AliExpress-Normalpreis ohne Aktion.** Solange der nicht
für jedes Produkt sauber erhoben ist, taugt die Tabelle nicht als Entscheidungsgrundlage.

Dazu kommen zwei Punkte, die Ryan zusätzlich besserstellen:

1. **Ryans Preis ist Landed Cost** — Versand nach Deutschland und Zollabwicklung sind drin.
   Bei AliExpress kommen Versand und mögliche Zollkosten obendrauf.
2. **Der Screenshot zum Würfel zeigt 6,09 €**, unsere Doku führte 5,79 € — auch dort steckt
   ein Aktionspreis („6,61 € off over 111,05 €").

**Zu tun, bevor über einen Wechsel entschieden wird:** AliExpress-Normalpreise ohne Aktion
für alle vier Produkte neu erheben, Versand einrechnen, und die Frage klären, ob die
3 € EU-Steuer je Bestellung oder je Produktart anfallen.
