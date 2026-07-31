# Rechnungsnummern-Register Fokuwa

**Nächste freie Nummer: FW-RE-2026-0001**

*(Noch keine Rechnung ausgestellt. Der Shop hat noch keinen Umsatz.)*

## ⚠️ Vor der ersten Rechnung

**Die Steuernummer fehlt.** Der Fragebogen zur steuerlichen Erfassung ist nicht eingereicht.
Ohne Steuernummer (oder USt-IdNr.) ist keine vollständige Rechnung nach § 34a UStDV möglich.
Anleitung: `verwaltung/anleitung-fragebogen-steuerliche-erfassung.md`

## Wann überhaupt eine Rechnung?

Im B2C **nie verpflichtend** — § 14 Abs. 2 UStG greift nur bei Unternehmern, juristischen
Personen und Grundstücksleistungen. Begründung und Quellen: `buchhaltung/rechnungssystem.md`.

Eine Nummer wird also nur vergeben, wenn
- ein **Geschäftskunde** bestellt und als solcher auftritt, oder
- ein Privatkunde ausdrücklich eine Rechnung verlangt.

Die Shopify-Bestellbestätigung ist **keine** Rechnung und verbraucht **keine** Nummer.

## Schema

```
FW-RE-JJJJ-NNNN
        │    └── vierstellig, fortlaufend, beginnt jedes Jahr bei 0001
        └─────── Kalenderjahr der Ausstellung
```

## Regeln

1. **Lückenlos.** Jede vergebene Nummer wird unten eingetragen — auch wenn die Rechnung
   später storniert wird. Eine Lücke sieht aus wie eine verschwundene Rechnung.
2. **Nummer erst vergeben, wenn die Rechnung wirklich rausgeht.** Nicht auf Vorrat.
3. **Storno oder Gutschrift** bekommt eine **eigene neue Nummer** und verweist im Text auf
   die ursprüngliche („Storno zu FW-RE-2026-0007"). Die Originalrechnung wird nicht
   gelöscht und nicht überschrieben.
4. **Nie zweimal dieselbe Nummer**, auch nicht nach einem Fehler. Lieber eine Nummer
   verbrennen und unten als „storniert, nicht verwendet" vermerken.
5. **PDF ablegen** unter `buchhaltung/rechnungen/` als `FW-RE-2026-0001.pdf`.
6. Aufbewahrung: 10 Jahre (§ 147 AO).

## Register

| Nummer | Datum | Empfänger | Betrag | Bezug | Ablage |
|---|---|---|---|---|---|
| *— noch keine —* | | | | | |

<!-- Vorlage für neue Zeilen:
| FW-RE-2026-0001 | 2026-08-05 | Mustermann GmbH, Berlin | 49,95 € | Shopify-Bestellung #1003 | FW-RE-2026-0001.pdf |
-->
