# AV-Vertrag für den China-Supplier — Vorlage und Einordnung

*Stand: 2026-08-03 · Gilt markenübergreifend (Ordvik **und** Sipra beziehen vom selben Supplier),
deshalb liegt die Datei auf Firmenebene und nicht im Markenordner.*

> ⚠️ **Das ist eine sorgfältige Vorlage, keine Rechtsberatung.** Für einen Drittlandtransfer nach
> China reicht ein einseitiger Vertrag **nicht vollständig aus** — warum, steht in § 2. Vor dem
> ersten echten Datenversand von einem Anwalt oder einer Fachquelle gegenlesen lassen.

---

## 1. Warum das überhaupt nötig ist

Sobald du Namen und Lieferadressen deiner Kunden an den Supplier gibst — **egal ob per
Shopify-Zugang, per CSV oder per WhatsApp** — verarbeitet er personenbezogene Daten in deinem
Auftrag. Das ist **Auftragsverarbeitung nach Art. 28 DSGVO**, und der Übertragungsweg ändert
daran nichts.

🔑 **Die Pflicht liegt bei dir, nicht bei ihm.** Art. 28 Abs. 3 verpflichtet den *Verantwortlichen*
— also dich — dafür zu sorgen, dass die Verarbeitung auf einem Vertrag beruht. Fehlt er, ist es
**dein** Verstoß. Deshalb gibst du ihm den Vertrag; er muss keinen haben.

Der Supplier hat am 03.08.2026 geschrieben, er habe *„mit Hunderten Kunden noch keinen solchen
Vertrag"*. Das beschreibt eine verbreitete Lücke im Dropshipping — es schließt sie nicht.

## 2. ⚠️ Was ein einseitiger Vertrag NICHT löst: der Drittlandtransfer

Art. 28 regelt das *Verhältnis* zum Auftragsverarbeiter. Die **Übermittlung in ein Drittland**
ist eine zweite, eigene Hürde (Art. 44 ff. DSGVO):

- Für **China gibt es keinen Angemessenheitsbeschluss** der EU-Kommission.
- Die übliche Grundlage sind deshalb die **EU-Standardvertragsklauseln (SCC)**,
  Durchführungsbeschluss (EU) 2021/914, **Modul 2** (Verantwortlicher → Auftragsverarbeiter).
- Dazu gehört formal eine kurze **Transfer Impact Assessment** — eine Einschätzung, ob die
  Klauseln im Zielland praktisch durchsetzbar sind.

➡️ **Der Text unten deckt Art. 28 ab und verweist auf die SCC.** Die SCC selbst sind ein
veröffentlichtes EU-Formular und werden als Anlage beigefügt.
`[OFFEN: SCC Modul 2 ausfüllen und beilegen · Transfer Impact Assessment · anwaltlich prüfen lassen]`

⚖️ **Ehrliche Einordnung des Risikos:** Bei einem Kleinunternehmen mit wenigen Bestellungen ist
eine Prüfung durch die Aufsichtsbehörde unwahrscheinlich. Der realistischere Auslöser ist eine
**Kundenbeschwerde** oder ein Auskunftsersuchen nach Art. 15. Der Vertrag ist die Antwort darauf
— ohne ihn steht man ohne jede Grundlage da.

## 3. Datenminimierung — der billigste Schutz

Schick nur, was der Versand braucht:

| Feld | Senden? |
|---|---|
| Bestellnummer | ✅ |
| Empfängername | ✅ |
| Straße, PLZ, Ort, Land | ✅ |
| SKU und Menge | ✅ |
| Telefonnummer | ⚠️ nur wenn der Zusteller sie verlangt |
| **E-Mail-Adresse** | ⛔ nicht nötig zum Versenden |
| **Zahlungsdaten, Bestellwert** | ⛔ niemals |

Art. 5 Abs. 1 lit. c. Was nicht übermittelt wird, muss auch nicht abgesichert werden.

---

## 4. Der Vertragstext zum Versenden

*Englisch, weil die Kommunikation auf Englisch läuft. Vor dem Senden die vier Felder in
`[ECKIGEN KLAMMERN]` ausfüllen.*

```
DATA PROCESSING AGREEMENT
pursuant to Article 28 GDPR

Between
  Controller:  Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin, Germany
               (trading as Ordvik and Sipra)
  Processor:   [COMPANY NAME], [FULL ADDRESS], [COUNTRY]
               Contact: [EMAIL]

1. SUBJECT AND DURATION
The Processor fulfils and ships customer orders on behalf of the Controller.
This agreement applies for as long as the Processor handles personal data
of the Controller's customers.

2. NATURE AND PURPOSE
Sole purpose: packing, shipping and delivery of ordered goods, and providing
tracking information back to the Controller.

3. TYPES OF DATA AND DATA SUBJECTS
Data subjects: the Controller's customers (natural persons in Germany).
Data: order number, recipient name, postal address, ordered items (SKU) and
quantity, and where required by the carrier, a telephone number.
No email addresses, no payment data, no special categories of data.

4. OBLIGATIONS OF THE PROCESSOR
The Processor shall:
 a) process personal data only on documented instructions from the Controller;
 b) not use the data for its own purposes, and not sell, share or otherwise
    disclose it to third parties, except carriers strictly necessary for delivery;
 c) ensure that persons authorised to process the data are bound to confidentiality;
 d) implement appropriate technical and organisational security measures
    (Art. 32 GDPR), including access control and secure transmission;
 e) assist the Controller in responding to data subject requests
    (Art. 12–23 GDPR) without undue delay;
 f) notify the Controller without undue delay of any personal data breach;
 g) engage sub-processors (e.g. carriers) only as necessary for delivery and
    impose equivalent obligations on them;
 h) on termination, delete or return all personal data, unless storage is
    required by law.

5. INTERNATIONAL TRANSFER
The Processor is established outside the EU/EEA. The transfer is based on the
Standard Contractual Clauses, Implementing Decision (EU) 2021/914, Module Two
(Controller to Processor), which are attached and form an integral part of
this agreement.

6. AUDIT
The Processor shall, on request, provide the Controller with the information
necessary to demonstrate compliance with this agreement.

7. GOVERNING LAW
German law applies. Place of jurisdiction is Berlin, Germany, to the extent
legally permissible.


Controller                              Processor

_______________________                 _______________________
Benjamin Nino Zänker                    [NAME, POSITION]
Date:                                   Date:
```

---

## 5. Und wenn er nicht unterschreibt?

Dann ist die ehrliche Konsequenz: **Du hast keine Rechtsgrundlage für die Übermittlung.** Zwei
Wege bleiben:

1. **Anderen Fulfillment-Weg wählen**, bei dem keine Kundendaten das Haus verlassen — also selbst
   importieren und aus Deutschland versenden. Für Dropshipping heißt das: Geschäftsmodell ändern.
2. **Risiko bewusst tragen und dokumentieren.** Das ist eine Entscheidung des Inhabers, keine
   technische — und sie gehört mit Datum ins `LOG.md`, damit sie später nachvollziehbar ist.

⚠️ Was **nicht** geht: den Punkt offen lassen und trotzdem Kundendaten schicken. Genau das ist
der Zustand, in dem die meisten Dropshipping-Shops laufen — und der Grund, warum eine einzige
Beschwerde dort teuer wird.
