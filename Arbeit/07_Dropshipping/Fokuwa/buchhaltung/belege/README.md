# Belegablage — so läuft das

**Die eine Regel: Kein Beleg, keine Betriebsausgabe.** Was hier nicht liegt, senkt deinen
Gewinn nicht und kostet dich am Jahresende bares Geld.

## Dateiname

```
JJJJ-MM-TT_anbieter_was_betrag.pdf
```

Beispiele:
```
2026-08-03_shopify_monatsgebuehr_36-00.pdf
2026-08-05_aliexpress_FW-PT01-3stk_17-37.pdf
2026-08-12_meta_werbung-juli_600-00.pdf
2026-07-20_ionos_domain-fokuwa-de_12-00.pdf
```

Punkt im Betrag durch Bindestrich ersetzen (`17-37` statt `17,37`), sonst zerlegen manche
Programme den Dateinamen an der falschen Stelle.

## Welcher Ordner

| Ordner | Was da rein gehört |
|---|---|
| `wareneinkauf/` | AliExpress- und DSers-Belege. **Nach jeder einzelnen Bestellung.** Später Rechnungen von Ryans Team |
| `gebuehren/` | Shopify-Monatsgebühr, Transaktionsgebühren, PayPal, Klarna, Domain bei IONOS, kostenpflichtige Apps |
| `werbung/` | Meta-Rechnungen, später Google |
| `sonstiges/` | Duales System, Deutsche Recycling, LUCID, Beratung, Porto, Verpackungsmaterial |

## Die Routine, die wirklich funktioniert

**Nach jeder Lieferantenbestellung, sofort:** AliExpress-Beleg als PDF speichern und in
`wareneinkauf/` legen. Nicht sammeln — bei 30 Bestellungen im Monat findest du hinterher
nichts mehr wieder, und AliExpress hält Belege nicht ewig vor.

**Einmal im Monat, etwa 30 Minuten:**

1. Shopify → Einstellungen → Abrechnung → Rechnung des Vormonats herunterladen → `gebuehren/`
2. Meta Werbeanzeigenmanager → Abrechnung → Rechnung herunterladen → `werbung/`
3. PayPal und Klarna: Gebührenabrechnungen ziehen → `gebuehren/`
4. Kontoauszug des Geschäftskontos durchgehen: Gibt es eine Abbuchung ohne Beleg hier im
   Ordner? Dann Beleg besorgen, solange du noch weißt, worum es ging.
5. Umsatz des Monats notieren (Shopify → Analysen → Bericht exportieren)
6. `verwaltung/cockpit.md` durchsehen: Ampeln noch aktuell? Fristen in Sicht?

**Einmal im Jahr:** EÜR über Mein ELSTER. Grundlage sind genau diese Ordner plus der
Shopify-Umsatzexport.

## Aufbewahrung

**10 Jahre** für Rechnungen und Buchungsbelege (§ 147 AO). Digital ist erlaubt und
ausreichend — aber die Datei muss **unveränderbar** aufbewahrt werden. Praktisch heißt das:
nicht nachträglich überschreiben, und ein Backup an einem zweiten Ort.

⚠️ **Ein Backup fehlt noch.** Aktuell liegt alles nur auf diesem Rechner. Ein Festplattenschaden
kostet dich zehn Jahre Belege. Siehe `buchhaltung/verfahrensdokumentation.md`.

## Was oft vergessen wird

- **Der eigene Wareneinsatz für Muster.** Wenn du Muster bestellst, ist das eine Betriebsausgabe
  wie jede andere — Beleg aufheben.
- **Gebühren, die im Auszahlungsbetrag versteckt sind.** Shopify Payments zieht die Gebühr
  direkt ab, du siehst nur die Nettoauszahlung. Der Beleg dazu liegt in Shopify, nicht auf dem
  Kontoauszug.
- **Belege in Fremdwährung.** AliExpress rechnet teils in USD ab. Den Euro-Betrag deiner
  Abbuchung dazuschreiben, sonst musst du später umrechnen.
