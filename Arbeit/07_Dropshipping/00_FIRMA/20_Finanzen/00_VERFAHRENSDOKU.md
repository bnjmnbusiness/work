# Verfahrensdokumentation (GoBD)

*Stand: 2026-08-16 · Benjamin Nino Zänker, Einzelunternehmen, Kleinunternehmer § 19 UStG*
*Gilt für das gesamte Unternehmen und jede Marke darin — derzeit läuft eine (Fokuwa).*

---

## Wozu dieses Dokument

Wer digital Belege ablegt, muss erklären können, **wie** das geschieht. Die GoBD verlangen keine bestimmte Software — sie verlangen, dass ein sachverständiger Dritter das Verfahren in angemessener Zeit nachvollziehen kann. Genau dafür ist diese Datei da.

**Praktischer Nutzen:** Bei einer Betriebsprüfung ist die erste Frage nicht „wo sind die Belege", sondern „wie arbeiten Sie". Wer das nicht beantworten kann, riskiert, dass die Buchführung verworfen und der Gewinn geschätzt wird. Vier Seiten Beschreibung verhindern das.

---

## 1. Das Unternehmen

| | |
|---|---|
| Unternehmer | Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin |
| Rechtsform | Einzelunternehmen |
| Steuer | Kleinunternehmer § 19 UStG — keine USt, kein Vorsteuerabzug, alles **brutto** |
| Gewinnermittlung | Einnahmenüberschussrechnung, § 4 Abs. 3 EStG |
| Geschäftsmodell | Onlinehandel, Streckengeschäft (Dropshipping). Keine eigene Lagerhaltung, keine Warenbestandsführung. |
| Marken | **keine eigenen Rechtsträger**, sondern Etiketten desselben Einzelunternehmens. Aufgegebene Marken ändern daran nichts: Belege und Buchungen aus ihrer Zeit gehören in dieselbe Buchführung und werden **nicht** entfernt |

> ⚠️ **Der wichtigste Satz dieses Dokuments:** Weil alle Marken zu **einer** Person gehören, gibt es **eine** Buchführung, **eine** EÜR und **eine** § 19-Grenze über alles. Die Marken sind Etiketten, keine Firmen. Wer je Marke rechnet, rechnet falsch.

---

## 2. Welche Systeme im Einsatz sind

| System | Wofür | Wo liegen die Daten |
|---|---|---|
| **Shopify** (ein Store je Marke) | Bestellungen, Zahlungen, Auszahlungsberichte | bei Shopify; monatlich als CSV exportiert |
| **Shopify Payments** | Kartenzahlungen, Auszahlung auf das Bankkonto | Payout-Reports in Shopify |
| **AliExpress / DSers** | Wareneinkauf | Bestellbestätigungen als PDF/Screenshot |
| **Meta Ads** | Werbekosten | monatliche Rechnung per Mail |
| **Domain-Anbieter (IONOS)** | laufende Kosten | Rechnungen per Mail |
| ~~Netlify~~ · ~~Klaviyo~~ | **beendet 07.08.2026** — gekündigt, Konten gelöscht. Keine laufenden Kosten mehr; bereits angefallene Belege bleiben im Archiv (10 Jahre) | — |
| **Bankkonto N26 ****6946** | Zahlungsein- und -ausgänge | Kontoauszüge als PDF |
| **Dateiablage** `00_FIRMA/20_Finanzen/` | das Belegarchiv | lokaler Rechner + Backups (siehe 6.) |
| **Mein ELSTER** | EÜR und Einkommensteuererklärung | einmal jährlich |

**Kein Buchhaltungsprogramm.** Bewusste Entscheidung: Bei diesem Volumen löst eine Software ein Problem, das nicht besteht. Die EÜR wird einmal im Jahr direkt in ELSTER eingetragen. Wird neu bewertet, sobald die Monatsroutine länger als 30 Minuten dauert oder regelmäßig Geschäftskunden bestellen.

**Das Grundbuch ist eine Tabelle: `JJJJ/BUCHUNGEN-JJJJ.xlsx`.** Aufbau:

| Blatt | Zweck |
|---|---|
| **START** | Die drei Regeln, ein Beispiel, Monatsroutine, was bei einer Prüfung gilt |
| **Buchungen** | Das Grundbuch. Eine Zeile je Geldfluss. Spalten: Datum · Art · Kategorie · Marke · Beschreibung · Betrag · Zahlungsweg · Beleg-Dateiname · Bestell-Nr. Die Spalte „Monat" füllt sich selbst. |
| **Auswertung** | Rechnet automatisch: Einnahmen/Ausgaben/Ergebnis je Monat, Ausgaben je Kategorie, Umsatz je Marke, **§19-Ampel** |
| **Listen** | Die erlaubten Kategorien, Marken und Zahlungswege (speisen die Dropdowns) |

⚠️ **Die Schreibweise in „Listen" darf sich nicht ändern** — die Auswertung sucht per SUMIFS nach exakt diesen Wörtern. Wer „Werbung" in „Marketing" umbenennt, bekommt eine 0 in der Auswertung, ohne dass eine Fehlermeldung erscheint.

**Der Denkfehler, der hier am meisten kostet:** Eine Shopify-Bestellung ist **drei** Zeilen, nicht eine — der Verkauf (brutto), der Wareneinkauf und die Zahlungsgebühr. Shopify überweist nur den Rest. Wer bloß die Auszahlung einträgt, hat zu wenig Umsatz **und** zu wenig Ausgaben in den Büchern — und rechnet sich bei der §19-Grenze systematisch zu klein.

---

## 3. Wie ein Beleg entsteht und abgelegt wird

### Einnahmen
1. Kunde bestellt im Shop → Shopify erzeugt Bestellung und Bestellbestätigung.
2. **Diese Bestellbestätigung ist der Beleg** gegenüber dem Kunden (§ 312f Abs. 2 BGB). Eine Rechnung wird im B2C **nicht** ausgestellt — siehe `01_RECHNUNGSNUMMERN.md`.
3. Monatlich: Shopify → Analysen → Bestellungen und Auszahlungen als **CSV exportieren**, ablegen unter `JJJJ/MM/exporte/`.
4. Maßgeblich für die EÜR ist das **Zuflussprinzip**: gebucht wird, wann das Geld auf dem Konto ist, nicht wann bestellt wurde.

### Ausgaben
1. Beleg kommt per Mail (AliExpress, Meta, Shopify, IONOS) oder als Download.
2. **Am Tag des Eingangs** als PDF in den Monatsordner legen. Screenshots nur, wenn es kein PDF gibt.
3. Dateiname nach dem Schema unten. Der Beleg wird **nie umbenannt oder überschrieben**, nachdem er abgelegt ist.

### Dateinamen
```
JJJJ-MM-TT_quelle_marke_betrag.pdf

2026-07-14_shopify_fokuwa_1-00EUR.pdf
2026-07-19_supplier_fokuwa_ORDER-8821_12-34EUR.pdf
2026-08-01_meta-ads_fokuwa_312-40EUR.pdf
```
Der Punkt im Betrag wird zum Bindestrich. Die **Marke steht im Dateinamen, nicht im Ordnerpfad** — so bleibt die Ablage chronologisch (wie die Steuer sie braucht) und trotzdem nach Marke auswertbar (`dir *_fokuwa_*`).
⚠️ Ein einmal abgelegter Beleg wird **nicht umbenannt**, auch nicht, wenn die Marke später aufgegeben oder umbenannt wird. Der Dateiname ist Teil des Belegs.

### Ordner
```
20_Finanzen/JJJJ/MM/
├── wareneinkauf/   AliExpress-Bestellungen + Zahlungsbelege
├── kosten/         Shopify, Domains, Werbung
└── exporte/        Shopify-Bestell- und Auszahlungs-CSV je Store
```
Monatsordner wird angelegt, wenn der erste Beleg kommt.

---

## 4. Der Fall, den man leicht falsch macht: eine Bestellung, mehrere Lieferanten

Sobald die Produkte eines Shops bei **verschiedenen Lieferanten** liegen, erzeugt eine Kundenbestellung mit zwei Artikeln **zwei Einkaufsbelege** mit zwei Bestellnummern. Das ist schon einmal passiert: vier Produkte, vier verschiedene Verkäufer.

**Buchhalterisch:** Beide Einkäufe sind eigenständige Betriebsausgaben und werden **einzeln** abgelegt. Sie werden **nicht** zu einem Beleg zusammengefasst, nur weil der Kunde eine Bestellung aufgegeben hat. Zusammenhang herstellen über die Shopify-Bestellnummer im Dateinamen.

---

## 5. Unveränderbarkeit

Die GoBD verlangen, dass ein gebuchter Beleg nicht spurlos geändert werden kann.

| Regel | Umsetzung |
|---|---|
| Belege werden nicht überschrieben | Korrektur = **neue** Datei mit Suffix `_korr`, das Original bleibt liegen |
| Rechnungsnummern werden nicht wiederverwendet | Zähler in `01_RECHNUNGSNUMMERN.md`, Storno bekommt neue Nummer |
| Keine nachträglichen Umbenennungen | Der Dateiname wird beim Ablegen gesetzt und bleibt |
| Nachvollziehbarkeit | Änderungen an dieser Doku und an der Jahresübersicht mit Datum im Kopf vermerken |

⚠️ **Offener Punkt:** Eine Ablage in einem normalen Ordner ist technisch veränderbar. Für die Größenordnung hier vertretbar, solange die Backups (6.) versioniert sind und die Regeln eingehalten werden. Sobald nennenswerte Umsätze laufen, mit dem Steuerberater besprechen, ob ein revisionssicheres Ablagesystem nötig wird.

---

## 6. Aufbewahrung und Backup

| | |
|---|---|
| Frist | **10 Jahre** für Rechnungen, Belege, Kontoauszüge, Jahresabschlüsse |
| Beginn | Ende des Kalenderjahres, in dem der Beleg entstanden ist |
| Form | digital zulässig, wenn lesbar, vollständig und unveränderbar |
| **E-Rechnungen** | Original-XML **unverändert** aufbewahren. Ein PDF-Ausdruck erfüllt die Pflicht **nicht**. |
| Backup | wöchentlich, **zwei Orte, einer davon extern** |
| ⛔ Nie | Belegordner in ein Code-Repository mit Remote legen — enthält Bankdaten |

---

## 7. Monatsroutine (etwa 20 Minuten)

Erster Arbeitstag des Monats:

1. **Belege des Vormonats** vollständig abgelegt? Postfach durchsehen: Shopify, Meta, Domains (IONOS), AliExpress.
   *(Netlify und Klaviyo sind am 07.08.2026 gekündigt und die Konten gelöscht — von dort kommt nichts mehr. Für Zeiträume davor können noch Schlussrechnungen eintreffen; die gehören normal ins Archiv.)*
2. **Shopify je Store**: Umsatz des Monats ablesen → in `JJJJ/00_JAHRESUEBERSICHT.md` eintragen, Spalte je Marke.
3. **CSV-Exporte** ziehen (Bestellungen + Auszahlungen) → `exporte/`.
4. **Summe über alle Marken** bilden → **§ 19-Ampel** in `JJJJ/00_JAHRESUEBERSICHT.md` aktualisieren
   (Abschnitt „§19-Grenzen im Blick" — dort steht sie, ein Cockpit gibt es nicht mehr).
5. `02_FRISTEN.md` überfliegen.
6. Backup ziehen.

---

## 8. Die § 19-Grenze — der teuerste Fehler, den man machen kann

**Die Umsätze aller Marken zählen zusammen** — dazu die Webdesign-Einnahmen derselben Person. Alles zusammen ist **ein** Unternehmen. Wer denkt „jede Marke hat ihre eigene Grenze", verliert die Kleinunternehmerregelung, ohne es zu merken. Umsätze aufgegebener Marken zählen für ihr Jahr weiterhin mit.

| Grenze | Wert | Was passiert beim Überschreiten |
|---|---|---|
| Vorjahresumsatz | **25.000 €** | Ab dem Folgejahr Regelbesteuerung |
| Laufendes Jahr | **100.000 €** | ⚠️ **Sofortiger Wegfall, mitten im Jahr.** Schon der Umsatz, mit dem die Grenze überschritten wird, ist umsatzsteuerpflichtig. Seit der Reform zum 01.01.2025 gibt es keine Prognose mehr, die einen rettet. |

**Vorwarnstufe: ab 80.000 € im Jahr** die Preise und den Steuerberatertermin vorbereiten. Der Wechsel ist keine Katastrophe — unvorbereitet hineinzulaufen schon, weil dann rückwirkend USt auf bereits verkaufte Ware fällig wird, die man nicht eingepreist hat.

⚠️ **Zwei offene Fragen für den Steuerberater:**
1. **Gründungsjahr anteilig?** Es wird vertreten, dass die 25.000-€-Grenze im Jahr der Gründung nur zeitanteilig gilt (Start im Juli → 12.500 €). Das ist in der Literatur **umstritten**. Bei einem Start Mitte 2026 kann das relevant werden — klären lassen.
2. **Zählt die Webdesign-Tätigkeit (Dogmenti) mit?** Wenn es dasselbe Einzelunternehmen ist: ja, in dieselbe Grenze. Siehe `01_STAMMDATEN.md`.

---

## 9. Was dieses Dokument nicht ist

Keine Steuerberatung. Es beschreibt das tatsächlich gelebte Verfahren und den Stand der eigenen Recherche. Vor der ersten EÜR einmal von einem Steuerberater gegenlesen lassen — das kostet wenig und ist billiger als eine verworfene Buchführung.

**Änderungen an diesem Dokument** immer mit neuem Datum im Kopf und kurzer Notiz, was sich geändert hat.
