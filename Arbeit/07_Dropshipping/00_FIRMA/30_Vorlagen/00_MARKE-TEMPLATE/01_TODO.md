# TODO — <MARKE>          Ampel gesamt: 🔴

*Nur Zukunft. Erledigtes wird **gelöscht** und wandert als Zeile ins `02_LOG.md`.*
*Notation: `[ ]` offen · `→ [USER]` nur der Nutzer kann das · `⏸` von außen blockiert · `✂️` entfällt (mit Begründung)*

---

## LAUNCH-GATES — darf diese Marke verkaufen?

Solange in Gate 1–3 ein Haken fehlt, wird **nicht** live geschaltet und **keine** bezahlte Werbung gebucht.

### GATE 1 — Recht
- [ ] G1.1 Gewerbe angemeldet · steuerliche Erfassung eingereicht · Steuernummer da → **[USER]**
- [ ] G1.2 Rechtstexte aus Master ausgerollt (Shopify-Richtlinien **und** `website/recht/`)
- [ ] G1.3 Rechtstexte vom Nutzer gelesen und freigegeben → **[USER]**
- [ ] G1.4 LUCID: Markenname eingetragen · duales System: Mengen gemeldet → **[USER]**
- [ ] G1.5 GPSR-Block auf jeder Produktseite · Unterlagen beim Lieferanten angefragt
- [ ] G1.6 WEEE/Batteriegesetz je Produkt geprüft — oder „entfällt, Begründung: …"
- [ ] G1.7 Namensrecherche DPMA + EUIPO dokumentiert, Konflikt bewertet → **[USER]**

### GATE 2 — Shop
- [ ] G2.1 Zahlungsmethode aktiv (Shopify Payments und/oder PayPal) → **[USER]**
- [ ] G2.2 Plan gewählt · Kosten + Kündigungsfrist im Kontenregister eingetragen
- [ ] G2.3 Passwortschutz aus · Versandzone Deutschland · Steuerflag „Nein"
- [ ] G2.4 Rechnungsvorlage mit §19-Hinweis, **ohne** Umsatzsteuerausweis
- [ ] G2.5 Jeder Cart-Link einmal angeklickt: richtiger Artikel, richtiger Preis, richtige Variante

### GATE 3 — Web
- [ ] G3.1 `deploy.ps1` gibt Freigabe (Exit 0)
- [ ] G3.2 Null Platzhalter im Deploy-Ordner (`VARIANTE`, `META_PIXEL_ID`, `{{ }}`)
- [ ] G3.3 Alle Bilder lokal — keine alicdn-Hotlinks
- [ ] G3.4 Domain verbunden, HTTPS aktiv → **[USER]**

### GATE 4 — Messbar
- [ ] G4.1 Pixel feuert live (im Events-Manager sichtbar)
- [ ] G4.2 Consent-Banner blockiert das Laden **vor** der Zustimmung
- [ ] G4.3 Checkout-Conversion wird getrackt (Shopify↔Meta verbunden) → **[USER]** (OAuth)

### GATE 5 — Betriebsbereit
- [ ] G5.1 Fulfillment-Weg festgelegt (DSers gemappt **oder** manueller Ablauf dokumentiert)
- [ ] G5.2 Support-Mail erreichbar, Zustellung einmal getestet
- [ ] G5.3 Support- und Retourenvorlagen ausgefertigt

---

## Nächste 5 Schritte
*Priorisiert. Das Wichtigste zuerst, Gate-Nummer als Referenz.*

1.
2.
3.
4.
5.

## Blocker
*Was gerade nichts weitergehen lässt — mit Grund und wer es lösen kann.*

## [CLAUDE] — kann die KI allein

## [USER] — nur der Nutzer

## Später / Nice-to-have
