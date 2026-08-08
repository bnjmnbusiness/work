# FRISTEN — die eine Terminliste der Firma

*Stand: 2026-08-01 · Alle Termine der Firma stehen hier. Nirgends sonst.*

**Regel:** Eine Frist ohne Kalendereintrag gilt als **ungesichert**. Trag sie ins Handy ein
(mit Erinnerung 4 Wochen und 1 Woche vorher) und hak die Spalte ab.

---

## Feste Termine

| Datum | Was | Betrifft | Wenn versäumt | Im Kalender |
|---|---|---|---|---|
| 🔴 **2026-10-10** | **1. Umsatzsteuer-Voranmeldung** (Reverse Charge auf Meta-Ads, § 13b UStG) | Firma | Nachforderung + Verspätungszuschlag + Zinsen | ☐ |
| **2026-10-14** | Shopify-Aktionspreis (1 €/Monat) endet | alle Stores | regulärer Preis greift — bei Advanced **384 €/Monat** | ☐ |
| 2027-01-10 | USt-Voranmeldung Q4 2026 | Firma | wie oben | ☐ |
| 2027-05-15 | LUCID-Jahresmengenmeldung | Firma | Bußgeld, Vertriebsverbot | ☐ |
| 2027-07-31 | Einkommensteuererklärung + EÜR für 2026 | Firma | Verspätungszuschlag | ☐ |
| 2027-07-31 | **Umsatzsteuer-Jahreserklärung 2026** — lebt wieder auf, sobald Werbekosten anfallen | Firma | Verspätungszuschlag | ☐ |
| `[OFFEN]` | Meldung ans duale System | Firma | Bußgeld | ☐ |
| `[OFFEN]` | Domain-Verlängerungen (IONOS) | je Marke | Domain weg, Shop nicht mehr erreichbar | ☐ |

> ⛔ **Netlify-Verlängerungen entfallen ersatzlos.** Netlify ist am **07.08.2026 gekündigt und das
> Konto gelöscht**, die selbstgebauten Websites sind aufgegeben — **Shopify ist das Frontend**.
> Es gibt keinen Hosting-Vertrag und keine Hosting-Frist mehr.
> Ebenso **entfällt Klaviyo** (am selben Tag gekündigt, Konto gelöscht) als Kostenposition.

### 🔴 Zum 10.10.2026 — warum das der teuerste Termin auf dieser Liste ist

Meta Platforms Ireland rechnet aus dem EU-Ausland ab. **§ 13b UStG nimmt Kleinunternehmer
ausdrücklich mit auf** („auch wenn die Umsätze nach § 19 Abs. 1 oder 4 steuerfrei sind"). Die
19 % auf die Werbeausgaben schuldest **du** dem Finanzamt selbst — ohne Vorsteuerabzug, also
echte Zusatzkosten (Größenordnung 114 €/Monat bei 20 €/Tag).

Die Frist läuft ab dem Quartal, **in dem der erste Werbeeuro fließt**. Start in Q3 2026 →
Voranmeldung bis 10.10.2026. Start erst in Q4 → bis 10.01.2027. **Termin nachziehen, sobald
das Startdatum feststeht.**

⚠️ **Vorher die USt-IdNr. im Meta-Werbekonto eintragen.** Ohne Nummer schlägt Meta zusätzlich
19 % auf die Rechnung, und die Schuld nach § 13b besteht trotzdem → **Doppelbelastung**.
Quelle: `10_MARKEN\Ordvik\_Doku\behoerden-und-pflichten.md`, Sofort-Liste Punkt 3.

### Fristen ohne festes Datum — an ein Ereignis gekoppelt

| Auslöser | Was dann fällig ist | Frist |
|---|---|---|
| Aufnahme der selbständigen Tätigkeit | **Krankenkasse** über Status informieren (§ 206 SGB V) | unverzüglich — **überfällig** |
| dito | **Fragebogen zur steuerlichen Erfassung** über ELSTER (§ 138 AO) | 1 Monat — **prüfen, ob raus** |
| erste Bestellung aus Werbung | **Produkthaftpflicht** muss vorher laufen — es gibt keinen rückwirkenden Schutz | vorher |

## Wiederkehrend

| Rhythmus | Was |
|---|---|
| **Erster Arbeitstag im Monat** | Umsatz zusammenrechnen → Ampel im Cockpit · Belege ablegen · diese Liste durchsehen |
| Quartalsweise | §19-Grenze prüfen (Summe **aller** Marken, siehe Cockpit) |
| Jährlich | Markenrecherche je Marke nachprüfen (DPMA/EUIPO) |
| Wöchentlich | Backup: ZIP des Ordners auf externen Datenträger (R14) |

## Noch zu klären

- `[OFFEN]` Einkommensteuer-Vorauszahlungen — werden die festgesetzt? Termine dann hier eintragen.
- `[OFFEN]` Fokuwa hat eigene Fristen (WEEE-Stichtag). Die stehen in `..\Fokuwa\verwaltung\` und
  in einer fertigen `.ics`-Datei. **Beide Quellen zusammenführen**, sobald Fokuwa nicht mehr
  separat läuft — sonst gibt es zwei Terminlisten und eine wird vergessen.

---

## So importierst du die Termine ins Handy
Fokuwa hat bereits eine fertige Kalenderdatei: `..\Fokuwa\verwaltung\fokuwa-fristen.ics`.
Datei per Mail an dich selbst schicken und antippen — iOS und Android fragen dann, in welchen
Kalender sie soll. Am Rechner: Google Kalender → Einstellungen → Importieren.

Für die firmenweiten Termine oben kann bei Bedarf eine eigene `.ics` erzeugt werden.
