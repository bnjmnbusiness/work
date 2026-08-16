# sevDesk: Einrichtung der kompletten Buchhaltung

> Inhaber, 18.09.2026, 17:15 Uhr: *„richte mal alles mit sevdesk ein automatische rechnungen und alles was dort noch
> eingetragen werden muss eintragen also bankzahlungen tools shopify etc alles was ich halt brauche komplette buchhaltung"*
> Stand dieser Datei: 18.09.2026, 17:45 Uhr. Gemessen in seinem eingeloggten sevDesk (Chrome) und per Shopify-API.

## Was am 18.09. schon da war (gemessen, nicht vermutet)

| | Befund |
|---|---|
| sevDesk-Konto | vorhanden, Benutzer Benjamin Zänker (`bnjmn.business0@gmail.com`, Administrator), **Testphase Buchhaltung Pro, noch 26 Tage** (bis ca. 14.10.2026) |
| Firmendaten | fast leer: Firma „Benjamin", Hindenburgdamm 135, 12203 Berlin, E-Mail Gmail; **USt-IdNr. leer, Rechtsform leer, Steuernummer leer**, Kleinunternehmer-Schalter nicht geprüft |
| Bank | **kein Konto verbunden** („Verbinde sevdesk mit deiner Bank"); die 24.500 € auf der Übersicht sind ein Demo-Widget |
| Shopify-App **„sevdesk" von Eshop Guide** | im Shop installiert (Handle `sevdesk-integration`) und aktiv: hat **RE-1000 (#1014, 64,95), RE-1001 (#1013, 64,95), RE-1002 (#1015, 59,95)** angelegt, alle drei stehen auf **„Fällig"** (in sevDesk unbezahlt, obwohl in Shopify bezahlt), #1016 (59,93, CH) als Entwurf, dazu zwei **Angebote** AN-1015/AN-1016 als Entwürfe (unnötig) |
| Nummernkreise | Rechnung `RE-%NUMBER`, nächste 1003; Angebot AN-1000; Gutschrift GU-1000; Debitor ab 10003, Kreditor ab 70000 |
| Ausgaben | keine |
| Zweites Rechnungssystem | **Order Printer Pro** hängt weiter an der Bestellstatusseite und liefert dem Kunden eine „Rechnung" mit der Shopify-Nummer (#1013). Für #1013 bis #1015 gibt es damit **zwei Rechnungen je Bestellung** (OPP „#1013" und sevDesk „RE-1001") |
| Weitere Apps am Shop | MabangErp3 (Lieferant liest Bestellungen, setzt Sendungsnummern), Lucky Orange (neu, zweites Aufzeichnungswerkzeug neben Propel), Judge.me, Sternify, SimGym |

## Die Zielarchitektur

```
Shopify-Bestellung ──(Eshop-Guide-App)──► sevDesk-Rechnung RE-…, Status bezahlt über Zahlungskonto
                                              „Shopify Payments" / „PayPal" (Verrechnungskonten)
                                              + Rechnungs-PDF automatisch per Mail an den Kunden
Shopify-Auszahlung an N26 ──(Bankabgleich)──► Umbuchung Shopify Payments → N26, Differenz = Gebühr (Ausgabe)
Lieferant, Meta, Shopify, IONOS, Anthropic … ──(Belege hochladen / Beleg-Mailadresse)──► Ausgaben mit Buchungskonto,
                                              § 13b bei Auslandsanbietern, Abgleich mit N26-/Kartenbuchung
Quartal ──► UStVA (nur § 13b-Steuer, Kleinunternehmer) aus sevDesk per ELSTER; Jahr ──► EÜR
```

**Ein Rechnungssystem, nicht zwei:** sevDesk schreibt die Rechnungen, die App schickt sie per Mail, **Order Printer Pro wird
entfernt** (Knopf auf der Bestellstatusseite fällt weg). Für #1001 bis #1012 bleibt das OPP-PDF der Beleg (als Einnahme-Beleg in
sevDesk hochgeladen, keine neue Rechnungsnummer), ab #1013 gilt die sevDesk-Rechnung.
⚠️ Das ist eine Entscheidung des Inhabers, weil die OPP-Rechnung schon bei Kunden liegt. Alternative: OPP behalten und die
sevDesk-App nur buchen lassen, dann müsste die App die OPP-Nummer als Rechnungsnummer tragen, was sie nicht kann (die Nummer
vergibt sevDesks Nummernkreis).

## Was ich einrichte, sobald das Chrome-Fenster sichtbar ist (oder per API mit Token)

1. **Firmendaten:** Firma „Fokuwa", Zusatz „Inh. Benjamin Nino Zänker", Geschäftsführer Benjamin Nino Zänker, Rechtsform
   Einzelunternehmer, Branche E-Commerce, USt-IdNr. DE464579026, Finanzamt Berlin Steglitz, E-Mail `support@fokuwa.com`,
   Webseite fokuwa.de, Logo (Wortmarke), Bankverbindung N26 auf der Rechnung. **Steuernummer: nur er kennt sie.**
2. **Buchhaltung & Steuer:** Kleinunternehmer § 19 **an**, Gewinnermittlung EÜR, Ist-Versteuerung, Wirtschaftsjahr = Kalenderjahr,
   UStVA-Zeitraum Quartal (nur § 13b), Kontenrahmen SKR03.
3. **Nummernkreise:** Rechnung `RE-2026-%NUMBER` ab 1003 weiter (kein Rückwärtssprung), Gutschrift `GU-2026-%NUMBER`;
   Angebote werden nicht genutzt.
4. **Zahlungskonten (Verrechnungskonten):** „Shopify Payments" und „PayPal" als Offline-Konten; in der Eshop-Guide-App die
   Payment Gateways darauf mappen, damit Rechnungen bei Bezahlung „bezahlt" werden. Bankkonto N26 (verbindet er, finAPI).
5. **Eshop-Guide-App:** Rechnung bei Bestellung erstellen, Status bezahlt aus Shopify übernehmen, **Angebote aus**, Shopify-
   Bestellnummer im Rechnungstext (`{{name}}`), Kleinunternehmer-Steuerregel (0 %, § 19-Satz), automatischer Mailversand
   mit PDF an, Gutschrift bei Erstattung an, Lieferdatum bei Fulfillment an. RE-1000 bis RE-1002 über das Zahlungskonto
   als bezahlt buchen; die Angebots-Entwürfe löschen; #1016 fertigstellen.
6. **Kontakte (Lieferanten):** Nanning Lancheng ECOMMERCE CO., LIMITED (China, UK-IBAN), Shopify International Ltd (Irland,
   § 13b), Meta Platforms Ireland (§ 13b), TikTok Information Technologies UK (§ 13b), IONOS SE (DE, 19 %), Anthropic (Irland/USA,
   § 13b strittig, siehe `03_REVERSE-CHARGE.md`), Higgsfield (USA, § 13b), Moonshot AI (Singapur, § 13b), Propel Commerce, Lucky
   Orange (Abrechnung über Shopify), Shenzhen Zhenqiang (alter Lieferant, #1003).
7. **Belege hochladen und buchen:** die sieben Lieferanten-PDFs aus `Fokuwa 2026/September/Ausgaben/` (Wareneinkauf, 0 %,
   Drittland), Meta-Aufladungen (140 + 230 + 300 + 80 €, Werbung, § 13b), die August-Belege (TikTok, Anthropic, IONOS, Kimi,
   Shopify), Shopify-Monatsrechnungen. Jeder Beleg mit Bestell- oder Rechnungsnummer im Text.
8. **Einnahmen #1001 bis #1012:** als Einnahme-Belege (OPP-PDF oder Shopify-Bestell-PDF), Zahlungskonto Shopify Payments bzw.
   PayPal (#1009), damit der Bankabgleich die Auszahlungen zuordnen kann. Gebühren je Auszahlung als Ausgabe „Gebühren
   Zahlungsanbieter" (Shopify-Payments-Abrechnung als Beleg).
9. **Buchungskonten prüfen** (SKR03): Wareneingang 3400, Werbekosten 4600, Software/Lizenzen 4964, Telefon/Internet 4920,
   Nebenkosten Geldverkehr 4970, Porto 4910; Erlöse 8195 (Kleinunternehmer).
10. **Beleg-Mailadresse** von sevDesk notieren und in `02_FIXKOSTEN.md` als Ablageweg eintragen (Rechnungen von IONOS, Meta,
    Anthropic dorthin weiterleiten).
11. **Tagestask** (`Fokuwa Tagescheck`) auf sevDesk umstellen: statt der Kasse prüfen, ob neue Shopify-Bestellungen als
    Rechnung in sevDesk stehen und ob Belege zu neuen Kontobewegungen fehlen. `kasse.py`/`BUCHUNGEN-2026.xlsx` bleiben bis zum
    Jahresende als Kontrolle liegen, werden aber nicht mehr fortgeschrieben, sobald sevDesk den Stand trägt.

## Was nur Benjamin kann

| # | Was | Warum nur er |
|---|---|---|
| 1 | **N26 in sevDesk verbinden** (Bank → Bankkonto → N26, Login bei N26) und **PayPal verbinden** | Bank-Login |
| 2 | **Steuernummer** nennen (steht auf dem Schreiben vom Finanzamt Berlin Steglitz), damit UStVA und Rechnungen vollständig sind | nur er kennt sie |
| 3 | **Entscheiden: Order Printer Pro deinstallieren**, sevDesk schreibt und mailt die Rechnungen | zwei Rechnungssysteme sind ein Prüferproblem |
| 4 | **sevDesk-Tarif nach der Testphase** (ca. 14.10.2026): Buchhaltung (Bank, EÜR, UStVA; die Shopify-App läuft darauf) oder Buchhaltung Pro (dazu REST-API für meine Automatik) | Geld ausgeben |
| 5 | Optional: **API-Token** (Einstellungen → Benutzer → Benjamin → API-Token) in die Datei `%USERPROFILE%\.sevdesk\token.txt` legen, nicht in den Chat. Dann lege ich Kontakte, Belege und Einnahmen per API an statt per Klick | Zugangsdaten tippe ich nicht, und die Chrome-Erweiterung blendet Schlüssel aus |
| 6 | Steuerberater: § 13b-Anmeldung Q3 (Frist 12.10.2026) und die Drittland-Einfuhr (DDP) einmal absegnen | verbindliche Steuerfragen |

## Fallen, die schon feststehen

- Die Eshop-Guide-App vergibt Rechnungsnummern **in sevDesks Nummernkreis in Reihenfolge der Erstellung**, nicht nach
  Shopify-Nummer. Die Shopify-Nummer kommt nur als Text (`{{name}}`) auf die Rechnung.
- „Fällig" in sevDesk heißt: Rechnung erstellt, keine Zahlung zugeordnet. Ohne gemapptes Zahlungskonto bleiben alle
  Shopify-Rechnungen ewig fällig und die Übersicht zeigt offene Forderungen, die es nicht gibt (heute 189,85 €).
- Der Import alter Bestellungen kostet in der App 99 € einmalig. Für 12 Bestellungen lohnt das nicht; Einnahme-Belege reichen.
- Die Chrome-Erweiterung zeigt sevDesk-Seiten auch im verdeckten Tab per JS, aber der API-Token wird als „Sensitive key"
  ausgeblendet, und Klicks in Dialoge brauchen ein sichtbares Fenster.
