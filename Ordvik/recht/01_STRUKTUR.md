# Rechtliche Struktur

Stand 24.09.2026. ⚖️ **Rechtstexte schreibt und prüft Benjamin selbst.** Diese Datei beschreibt
nur, **wo** im Shop welche Texte hingehören und was das Theme davon anzeigt. Sie bewertet keinen
Inhalt und erfindet keine Firmendaten.

## Wo die Texte im Shop liegen

| Text | Ort im Admin | wo er im Shop erscheint | hinterlegt am 24.09.2026 |
|---|---|---|---|
| Impressum | Einstellungen → Richtlinien → Impressum | Fußzeile, Spalte Rechtliches | ⬜ |
| AGB | Einstellungen → Richtlinien → Allgemeine Geschäftsbedingungen | Fußzeile, Kasse | ⬜ |
| Widerrufsbelehrung | Einstellungen → Richtlinien → Rückerstattungsrichtlinie | Fußzeile, Kasse | ⬜ |
| Datenschutzerklärung | Einstellungen → Richtlinien → Datenschutzerklärung | Fußzeile, Cookie-Banner | ✅ |
| Versand | Einstellungen → Richtlinien → Versandrichtlinie | Fußzeile, Link „Versand" an jeder Preiszeile | ⬜ |
| Kontaktinformationen | Einstellungen → Richtlinien → Kontaktinformationen | Fußzeile | ⬜ |
| Garantiebedingungen | Onlineshop → Seiten → „Garantie und Rückgabe" | Menü Hilfe, Garantie-Sektionen | ✅ Entwurf |

Die Fußzeile liest die Richtlinien automatisch aus Shopify. Sobald ein Text hinterlegt ist,
erscheint sein Link ohne Änderung am Theme. Der Link „Versand" an der Preiszeile erscheint,
sobald die Versandrichtlinie existiert, vorher steht dort nur das Wort.

## Was das Theme von sich aus anzeigt

| Stelle | Text | Grund |
|---|---|---|
| jede Preiszeile | „Endpreis, keine Umsatzsteuer nach § 19 UStG, zzgl. Versand" | Kleinunternehmerregelung, Firmenrahmen |
| Warenkorb | „Endpreis, keine Umsatzsteuer nach § 19 UStG. Versand wird an der Kasse berechnet." | dito |
| Kaufbox | kein kostenpflichtiger Zusatz vorausgewählt | Kerne und Abo werden nur auf Klick gewählt |
| Preise | kein Streichpreis | es gibt keinen früheren höheren Preis |
| Garantie | immer „zusätzlich zu deinem gesetzlichen Widerrufsrecht" | Garantie und Widerruf getrennt |
| Kontakt | Mailadresse support@ordvik.de | `[OFFEN: Postfach bei IONOS angelegt?]` |

## Firmendaten

Stehen in `work\CLAUDE.md` und in `00_BASIS\`. Im Shop selbst stehen sie bisher **nirgends**,
weil das Impressum fehlt. Steuernummer, Steuer-ID und Bankdaten gehören in keine Datei.

## Garantieseite

Die Seite „Garantie und Rückgabe" ist ein **Entwurf**: 30 Tage ab Erhalt, danach 7 Tage für den
Rückversand, einmal je Kunde, geöffnete Kernbeutel ausgenommen, Widerruf getrennt.
`[USER: Bedingungen lesen und freigeben]`
