# Finanzen — zentral für alle Marken

*Stand: 2026-07-19*

> **Warum zentral und nicht je Marke:** Du machst **eine** Einnahmenüberschussrechnung über
> alle Marken. Belege nach Marken getrennt abzulegen wäre bei der Steuer sogar hinderlich —
> du brauchst die Summe. **Die Marke steht im Dateinamen**, nicht im Ordnerpfad.

---

## Ordnung

> ## ▶ HIER WIRD GEARBEITET: `2026/BUCHUNGEN-2026.xlsx`
> Die Tabelle ist das Herzstück. **Jeder Geldfluss kommt dort ins Blatt „Buchungen" — eine Zeile pro Vorgang.**
> Das Blatt „Auswertung" rechnet Monate, Kategorien, Marken und die §19-Ampel selbst aus. Die Markdown-Dateien
> hier drumherum erklären nur das Warum; eintragen tust du ausschließlich in der Tabelle.

```
20_Finanzen/
├── 00_VERFAHRENSDOKU.md        ✅ angelegt 20.07. — GoBD-Verfahrensdoku, Monatsroutine, §19-Ampel
├── 01_RECHNUNGSNUMMERN.md      ✅ angelegt 20.07. — EIN Zähler firmenweit, Marke nur als Präfix
├── 2026/BUCHUNGEN-2026.xlsx    ✅ angelegt 20.07. — DIE ARBEITSDATEI (Buchungen · Auswertung · Listen)
└── 2026/
    ├── 00_JAHRESUEBERSICHT.md  Monat × Marke: Umsatz, Wareneinsatz, Werbung, Ergebnis
    └── 07/
        ├── wareneinkauf/       AliExpress-Bestellungen + Zahlungsbelege
        ├── kosten/             Shopify, Netlify, Domains, Werbung
        └── exporte/            Shopify-Bestell- und Auszahlungs-CSV je Store
```

Monatsordner erst anlegen, wenn der erste Beleg da ist.

## Dateinamen

```
JJJJ-MM-TT_quelle_marke_betrag.pdf
2026-07-14_shopify_kvistra_1-00EUR.pdf
2026-07-19_aliexpress_ordvik_ORDER-ID_12-34EUR.pdf
```

Punkt im Betrag wird zum Bindestrich (Dateisysteme mögen keine zusätzlichen Punkte).

## Die Regel, an der alles hängt
**Jeder Beleg wird am Tag des Eingangs abgelegt.** „Mache ich später" heißt nie. Wer das drei
Monate schleifen lässt, sitzt vor 200 unsortierten PDFs und rät.

## Was §19 für die Buchhaltung bedeutet
- **Keine Umsatzsteuer** auf Rechnungen ausweisen — sonst schuldest du sie trotzdem (§14c UStG)
- **Kein Vorsteuerabzug** → alles wird **brutto** gebucht
- **Einfuhrumsatzsteuer ist echter Aufwand**, nicht rückholbar → gehört in die Produktkalkulation
- Pflichthinweis auf jeder Rechnung: *„Kleinunternehmer gemäß §19 UStG – keine ausgewiesene Umsatzsteuer."*

## Aufbewahrung
Rechnungen und Belege: **10 Jahre**. Digital ist zulässig, wenn unveränderbar abgelegt und
gesichert. Ein Beleg wird nie überschrieben — Korrekturen kommen als neue Datei mit `_korr`.

## Backup
Dieser Ordner enthält Belege und Bankdaten. Zwei Orte, einer davon extern. **Niemals** in ein
Code-Repository mit Remote legen.
