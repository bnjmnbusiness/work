# Verfahrensdokumentation Fokuwa

*Nach GoBD · Stand: 20.07.2026 · Erstellt vor Aufnahme des Geschäftsbetriebs*

Diese Dokumentation beschreibt, wie in diesem Unternehmen Belege entstehen, abgelegt und
aufbewahrt werden. Sie ist bei einer Betriebsprüfung vorzulegen. Bei Änderungen am Ablauf wird
sie **fortgeschrieben, nicht überschrieben** — alte Fassungen bleiben mit Datum erhalten.

## 1. Das Unternehmen

| | |
|---|---|
| Firma | Fokuwa, Einzelunternehmen |
| Inhaber | Benjamin Nino Zänker |
| Anschrift | Hindenburgdamm 135, 12203 Berlin |
| Tätigkeit | Onlinehandel mit Fokus- und Produktivitätsprodukten, Versandhandel B2C |
| Absatzgebiet | ausschließlich Deutschland |
| Steuerlicher Status | Kleinunternehmer nach § 19 UStG, keine Umsatzsteuer |
| Gewinnermittlung | Einnahmen-Überschuss-Rechnung nach § 4 Abs. 3 EStG |
| Steuernummer | ⚠️ noch nicht erteilt — Fragebogen zur steuerlichen Erfassung ist eingereicht bzw. steht aus |
| Mitarbeiter | keine |

## 2. Eingesetzte Systeme

| System | Zweck | Wo liegen die Daten |
|---|---|---|
| Shopify | Warenkorb, Kasse, Bestellverwaltung, Zahlungsabwicklung | Server des Anbieters, Irland |
| fokuwa.de | eigene Website, reine Darstellung — keine Bestelldaten | Hosting |
| DSers | Weitergabe der Bestellungen an den Lieferanten | Server des Anbieters |
| Shopify Payments, PayPal, Klarna | Zahlungseingang | beim jeweiligen Dienstleister |
| Dieser Projektordner | Belegablage, Aufzeichnungen | lokaler Rechner des Inhabers |
| Mein ELSTER | jährliche EÜR und Steuererklärung | Finanzverwaltung |

**Eine Buchhaltungssoftware wird bewusst nicht eingesetzt.** Begründung und Prüfung der
Alternativen: `buchhaltung/rechnungssystem.md`. Bei steigendem Volumen wird das neu bewertet.

## 3. Wie ein Geschäftsvorfall entsteht

**Verkauf:**
1. Kunde bestellt über fokuwa.de, der Kauf wird in Shopify abgeschlossen.
2. Shopify erzeugt eine Bestellung mit fortlaufender Bestellnummer und speichert sie dauerhaft.
3. Der Kunde erhält automatisch eine Bestellbestätigung per E-Mail. Diese enthält Anbieter,
   Anschrift, Positionen, Gesamtbetrag und den Hinweis nach § 19 UStG. Sie ist die
   Vertragsbestätigung nach § 312f Abs. 2 BGB.
4. Eine Rechnung wird **nur auf Anforderung** ausgestellt — im B2C besteht keine
   Rechnungspflicht (§ 14 Abs. 2 UStG). Wird eine ausgestellt, erhält sie eine fortlaufende
   Nummer aus `buchhaltung/rechnungen/rechnungsnummern.md` und wird dort eingetragen.
5. Der Zahlungseingang erfolgt über den jeweiligen Zahlungsdienstleister.

**Einkauf:**
1. Die Bestellung wird über DSers an den Lieferanten weitergegeben.
2. Der Beleg des Lieferanten wird **noch am selben Tag** als PDF in
   `buchhaltung/belege/wareneinkauf/` abgelegt.

**Laufende Kosten:** Rechnungen von Shopify, Meta, IONOS und weiteren Dienstleistern werden
monatlich heruntergeladen und im passenden Unterordner abgelegt.

## 4. Ablage und Benennung

Ablagestruktur und Dateinamensschema: `buchhaltung/belege/README.md`.

Kurz: `JJJJ-MM-TT_anbieter_was_betrag.pdf`, sortiert in `wareneinkauf`, `gebuehren`,
`werbung`, `sonstiges`.

## 5. Unveränderbarkeit

Belege werden als PDF abgelegt und nach der Ablage **nicht mehr bearbeitet**. Muss ein Beleg
korrigiert werden, wird die neue Fassung zusätzlich abgelegt und im Dateinamen als Korrektur
gekennzeichnet; die ursprüngliche Datei bleibt bestehen.

Die Aufzeichnungen in diesem Ordner werden nicht rückwirkend geändert. Korrekturen erfolgen
durch einen neuen, datierten Eintrag.

## 6. Aufbewahrung und Sicherung

**Aufbewahrungsfrist: 10 Jahre** für Rechnungen und Buchungsbelege (§ 147 AO), gerechnet ab
Ende des Kalenderjahres, in dem der Beleg entstanden ist.

⚠️ **Offen: Es gibt bisher kein Backup.** Alle Belege liegen ausschließlich auf dem Rechner des
Inhabers. Das ist für eine zehnjährige Aufbewahrung nicht ausreichend.

**Zu klären vor dem ersten Verkauf:** ein zweiter Speicherort. Möglich sind eine externe
Festplatte, die regelmäßig aktualisiert wird, oder ein Cloud-Speicher mit Serverstandort in
der EU. Sobald entschieden, wird dieser Abschnitt ersetzt und der Rhythmus der Sicherung
festgehalten.

## 7. Zugriff

Alleiniger Zugriff hat der Inhaber. Es gibt keine weiteren Nutzer und keine Vertretung.
Zugangsdaten liegen nicht in diesem Ordner, sondern in einem Passwort-Manager
(siehe `verwaltung/cockpit.md`).

## 8. Änderungshistorie

| Datum | Änderung |
|---|---|
| 20.07.2026 | Erstfassung, vor Aufnahme des Geschäftsbetriebs |

---

*Diese Dokumentation ist selbst erstellt und keine Rechts- oder Steuerberatung. Für ein
Kleinstunternehmen ohne Buchhaltungssoftware ist dieser Umfang nach gängiger Auslegung
angemessen; verbindlich beurteilen kann das nur ein Steuerberater.*
