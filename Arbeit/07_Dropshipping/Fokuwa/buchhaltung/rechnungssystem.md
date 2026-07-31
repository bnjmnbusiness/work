# Rechnungssystem Fokuwa

Stand: 20.07.2026 · Kleinunternehmer § 19 UStG · Shopify · B2C, nur Deutschland

## Die Entscheidung

**Erstmal kein Tool. 0 €/Monat.**

Konkret:
1. Shopify-Bestellbestätigung als Beleg für den Kunden (ist ohnehin da, kostet nichts).
2. Für den seltenen Fall, dass ein Kunde oder ein Geschäftskunde eine Rechnung verlangt: eine Word-/PDF-Vorlage von Hand ausfüllen. Zähler in `buchhaltung/rechnungen/rechnungsnummern.md`.
3. Belege monatlich in `buchhaltung/belege/` ablegen, EÜR einmal jährlich direkt in Mein ELSTER eintippen.

Begründung: Im B2C besteht keine Rechnungspflicht (§ 14 Abs. 2 UStG, siehe unten). Jede Rechnungs-App löst also ein Problem, das Fokuwa nicht hat. Bei null Umsatz und 20 €/Tag Ads-Budget sind 12–46 €/Monat Buchhaltungssoftware ein bis zwei Werbetage pro Monat für nichts.

**Wenn doch eine App, dann Order Printer Pro (Gratis-Tarif, 0 € bis 50 Bestellungen/Monat).** Nicht weil es nötig ist, sondern für Komfort: automatische PDF-Belege, saubere Ablage, weniger Support-Aufwand bei Retouren. Vor Einsatz eine Testbestellung durchlaufen lassen — ob der automatische **Mailversand an den Kunden** wirklich im Gratis-Tarif steckt, ist unbelegt (belegt ist nur „Automated PDF invoices"). Die App ist laut Listing englischsprachig; die deutsche Vorlage schreibt man selbst.

**Ab wann sich das ändert:**
- Regelmäßig Geschäftskunden (mehr als ~2/Monat) → Rechnungs-App oder Buchhaltungstool.
- Retouren/Gutschriften werden zur Routine → Korrekturbelege von Hand nerven.
- Umsatz nähert sich der 25.000-€-Grenze (§ 19 UStG) → Regelbesteuerung droht, dann echte Buchhaltungssoftware (Papierkram S: 9,90 € netto = **11,78 € brutto**/Monat im Jahresabo).
- Monatsroutine dauert länger als 30 Minuten.

## Muss ich überhaupt Rechnungen ausstellen?

**Nein.** § 14 Abs. 2 UStG begründet die Ausstellungspflicht nur bei:
- Leistung an einen anderen **Unternehmer** für dessen Unternehmen,
- Leistung an eine **juristische Person**, die nicht Unternehmer ist,
- Werklieferung/Leistung im Zusammenhang mit einem **Grundstück**.

Ohrstöpsel an eine Privatperson ist keiner dieser Fälle. Bestätigt vom Landesamt für Steuern Niedersachsen: bei Leistungen gegenüber Privatpersonen steht es dem Unternehmer frei, ob er eine Rechnung erteilt.
(Quelle: gesetze-im-internet.de/ustg_1980/__14.html · lstn.niedersachsen.de, beide abgerufen 19.07.2026)

**Was trotzdem gilt:**

| Pflicht | Norm | Erfüllt durch |
|---|---|---|
| Vertragsbestätigung auf dauerhaftem Datenträger (Fernabsatz) | § 312f Abs. 2 BGB | Shopify-Bestellbestätigungsmail (muss Produkt, Preis, Gesamtbetrag, Widerrufsbelehrung enthalten) |
| Aufzeichnung der Umsätze | § 22 UStG, § 4 Abs. 3 EStG | Shopify-Bestellexport + Payout-Reports, monatlich exportieren |
| Rechnung, wenn ein **Unternehmer** bestellt und als solcher auftritt | § 14 Abs. 2 UStG | Manuelle PDF-Vorlage, binnen 6 Monaten. Kein E-Rechnungsformat nötig. |
| Rechnung, wenn ein Privatkunde ausdrücklich eine verlangt | Kulanz/Zivilrecht | Gleiche Vorlage |
| **Empfang** von E-Rechnungen (XRechnung/ZUGFeRD) | seit 01.01.2025, alle Unternehmer | E-Mail-Postfach genügt (BMF-FAQ). Original-XML unverändert archivieren, ein PDF-Ausdruck reicht nicht. |

**Ausstellung** von E-Rechnungen: Kleinunternehmer sind dauerhaft befreit (§ 34a UStDV letzter Satz: Rechnungen können immer als sonstige Rechnung übermittelt werden). Die kursierende Behauptung „ab 2027 auch Kleinunternehmer" ist falsch — die Fristen 2027/2028 betreffen normalbesteuerte Unternehmen.

## Pflichtangaben

Gilt für jede Rechnung, die Fokuwa freiwillig oder pflichtgemäß ausstellt. Grundlage: **§ 34a UStDV** (Fassung seit 01.01.2025) — Mindestkatalog, nicht abschließend.

| Angabe | Wert für Fokuwa | Pflicht nach |
|---|---|---|
| Name + Anschrift Leistender | Fokuwa, Inh. Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin | § 34a Nr. 1 UStDV |
| Name + Anschrift Leistungsempfänger | Rechnungsadresse des Kunden (Shopify `billing_address`) | § 34a Nr. 1 UStDV |
| Steuernummer **oder** USt-IdNr. **oder** Kleinunternehmer-IdNr. | ⚠️ **FEHLT NOCH** — siehe unten | § 34a Nr. 2 UStDV |
| Ausstellungsdatum | Datum der Rechnungserstellung | § 34a Nr. 3 UStDV |
| Menge und Art der Ware | z. B. „1 × Fokuwa Ohrstöpsel FW-XX01" | § 34a Nr. 4 UStDV |
| Entgelt **in einer Summe** | z. B. „Gesamtbetrag: 34,95 €" | § 34a Nr. 5 UStDV |
| Hinweis auf die Steuerbefreiung | siehe § 19-Satz unten | § 34a Nr. 5 UStDV |
| Kontakt (freiwillig, sinnvoll) | support@fokuwa.de | — |

**Entfällt gegenüber § 14 Abs. 4 UStG:** fortlaufende Rechnungsnummer, Leistungs-/Lieferdatum, Steuersatz, Steuerbetrag, Entgeltaufschlüsselung, USt-IdNr. des Empfängers.

**Absolut verboten:** Ausweis von Umsatzsteuer oder eines Steuersatzes. Unberechtigt ausgewiesene USt schuldet man nach § 14c UStG dem Finanzamt, ohne sie je vereinnahmt zu haben. Auch keine „0 % USt"-Zeile und keine „0,00 € MwSt."-Zeile — das Entgelt steht in einer Summe da.

> ⚠️ **BLOCKER: Steuernummer fehlt.** Der Fragebogen zur steuerlichen Erfassung ist noch nicht eingereicht. Ohne Steuernummer (oder USt-IdNr.) ist **keine vollständige Rechnung nach § 34a UStDV möglich**. Solange das offen ist: keine Rechnungen ausstellen, keine Rechnungsvorlage live schalten. Falls vor Erteilung ein Geschäftskunde eine Rechnung verlangt — Nummer nachreichen, sobald sie da ist. Fragebogen über Mein ELSTER einreichen, das ist der erste Schritt vor Launch.

## Der § 19-Satz

Es gibt keine gesetzlich vorgeschriebene Formulierung; § 34a Nr. 5 UStDV verlangt nur „einen Hinweis darauf, dass für die Lieferung die Steuerbefreiung für Kleinunternehmer gilt".

**Auf jede Rechnung:**

> Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer).

Ausführlichere Variante, wenn Platz ist:

> Als Kleinunternehmer im Sinne des § 19 Abs. 1 UStG wird keine Umsatzsteuer ausgewiesen; der Umsatz ist steuerfrei.

Die alte Formel „Gemäß § 19 UStG wird keine Umsatzsteuer **erhoben/berechnet**" ist seit der Neufassung zum 01.01.2025 technisch überholt (§ 19 Abs. 1 UStG sagt jetzt: der Umsatz „ist steuerfrei"). Sie wird nicht beanstandet, aber die obere Formulierung ist sauberer.

**Im Shop:** keine „inkl. MwSt."-Angabe — das wäre falsch und abmahnfähig. Die PAngV verlangt seit 2022 ohnehin nur den Gesamtpreis, also ist gar kein Steuerhinweis die sauberste Lösung. In Shopify je Produkt „Steuer erheben: **Nein**" setzen und vor Launch prüfen.

## Rechnungsnummern

Rechtlich ist für Kleinunternehmer **keine** Rechnungsnummer nötig (§ 34a UStDV nennt sie nicht). Trotzdem wird eine geführt — für die eigene Ordnung und weil Geschäftskunden sie erwarten.

**Schema:** `FW-RE-2026-0001`
- `FW` = Fokuwa
- `RE` = Rechnung (Gutschriften: `GS`)
- `2026` = Kalenderjahr, Zähler startet jedes Jahr neu bei 0001
- `0001` = vierstellig, fortlaufend

**Regeln:**
- **Lückenlos vergeben.** Nummer erst zuweisen, wenn die Rechnung tatsächlich erstellt wird — nicht vorab reservieren.
- **Nie löschen, nie neu vergeben.** Eine gezogene Nummer bleibt vergeben, auch wenn die Rechnung falsch war.
- **Storno / Retoure:** keine Nummer streichen. Stattdessen eine **Gutschrift** mit eigener Nummer `FW-GS-2026-0001` erstellen, die auf die Ursprungsrechnung verweist („Gutschrift zu FW-RE-2026-0007 vom 12.03.2026"). Achtung: das Wort „Gutschrift" ist umsatzsteuerlich auch der Begriff für die Abrechnung durch den Leistungsempfänger — im Text klarstellen: „Rechnungskorrektur / Stornorechnung".
- **Fehler in einer verschickten Rechnung:** korrigierte Rechnung mit neuer Nummer + Verweis, alte Rechnung als storniert markieren. Nicht überschreiben.
- Eine unerklärte Lücke ist keine Straftat, aber in einer Prüfung ein Indiz für nicht erfasste Umsätze und kann eine Hinzuschätzung auslösen. Deshalb: jede gezogene Nummer taucht in der Liste auf, auch stornierte, mit Vermerk.

**Zähler geführt in:** `buchhaltung/rechnungen/rechnungsnummern.md` — eine Tabelle: Nummer | Datum | Kunde | Betrag | Status (offen/bezahlt/storniert) | Datei. Die PDF-Datei selbst liegt daneben als `FW-RE-2026-0001.pdf`.

Shopify-Bestellnummern (#1001 …) laufen davon getrennt und dienen als Beleg-/Zuordnungsnummer für die Umsatzaufzeichnung — nicht mit dem Rechnungskreis vermischen.

## Toolvergleich

Alle Preise abgerufen 19./20.07.2026. **Alle Anbieterpreise sind netto** — als Kleinunternehmer gibt es keinen Vorsteuerabzug, die 19 % sind echte Kosten. In der Tabelle steht deshalb der Bruttopreis. Shopify-App-Preise werden in **USD** abgerechnet (Wechselkursrisiko).

| Tool | Preis/Monat | Gratis? | Shopify-Automatik | § 19 | Haken |
|---|---|---|---|---|---|
| **Gar kein Tool** (Empfehlung) | 0 € | — | Bestellbestätigung läuft nativ | Manuell in der PDF-Vorlage | Rechnung bei Bedarf von Hand; EÜR abtippen |
| **Order Printer Pro** | 0 $ bis 50 Bestellungen/Mon.; danach 10 $ (51–500), 20 $, 40 $ | Ja, dauerhaft | PDF-Erstellung automatisch. Automatischer Kunden-Mailversand im Free-Tarif **unbelegt** | Vorlage selbst anpassen (kein Schalter) | App nur auf Englisch; Vorlage komplett selbst schreiben. Kein GoBD-Testat, kein revisionssicheres Archiv. Über 50 Bestellungen automatisches Upgrade auf 10 $ ohne Rückfrage |
| **Simple Invoice** | Free (50 Rechnungen/Mon.), Pro 9,99 $, Premium 19,99 $ | Ja | Auto-Versand wird als Pro-Merkmal beworben — im Free-Tarif unbelegt | Vorlage anpassen | Deutsch als Sprache belegt; sonst wie oben |
| **Shopify Bordmittel** (Benachrichtigungs-Liquid) | 0 € (im Shopify-Abo enthalten) | — | Maximal nativ, kein Connector | Liquid-Vorlage einmalig anpassen | Kein PDF-Anhang, nur E-Mail-Text. Archivierung komplett selbst. Der oft genannte „BCC-Trick" ist **unbelegt** — stattdessen monatlicher CSV-Export |
| **sevDesk Buchhaltung** | 30,82 € brutto monatlich; 27,25 € brutto im Jahresabo (**326,95 € Vorkasse**) | Nur 3 Rechnungen/Mon. im Free — unbrauchbar | Ja, aber Connector kostet **extra** (Appify Free/10 $/22 $, Eshop Guide 13,45 $/27 $) | Nativ, eigener Schalter | Connector von Drittanbietern → geteilter Support. EÜR erst ab „Buchhaltung". Jahres-/2-Jahresabo Vorkasse, 14 Tage Kündigungsfrist. GoBD-Testat von 2018 |
| **Lexware Office** | M 15,35 € brutto, L 26,06 € brutto | Nein, nur 30 Tage Test | Nur über Drittanbieter-Apps (Eshop Guide ab 11,49 €, Appify ab 8,99 €) | Nativ, Kleinunternehmer-Haken | **EÜR erst ab L.** Und selbst L überträgt die EÜR **nicht** an ELSTER — laut Lexware-Hilfe nur über smartsteuer. Die ELSTER-Übertragung ab L ist die UStVA, die Fokuwa nicht braucht. Gründer-Deal „6 Monate gratis" wandelt sich automatisch in ein kostenpflichtiges Abo |
| **Papierkram** | Free 0 €; S 11,78 € brutto im Jahresabo (141,37 € Vorkasse), 15,35 € brutto monatlich | Free ja, aber **ohne EÜR und ohne GoBD-Zertifizierung** | Keine native Shopify-Schnittstelle belegbar | Ja | Bester Fallback, wenn irgendwann ein echtes Buchhaltungstool nötig wird |
| **easybill** | Free 0 €; Starter 10,71 €; **Professional 29,75 € brutto jährlich / 46,41 € monatlich** | Free: 50 Dokumente, aber nur 3 Kontakte, keine Shop-Anbindung | Erst ab Professional | Ja, explizit | Teuerster Weg zum selben Ergebnis. Die kursierende Aussage „dauerhaft kostenloser Basic-Tarif" gilt nicht für die Shopify-Anbindung |
| **Sufio** | Starter 7 $ (nur 15 Rechnungen), Growth 19 $ (50) | Nein | Ja | Deutsch belegt, § 19-Schalter unbelegt | Preis-Leistung für dieses Volumen schlecht |
| **Rechnungsprinter Pro (DATEV)** | Starter 10,99 $ (50 Rechnungen) | Nein | Ja, mit eigenem Nummernkreis | Ja, DE-Anbieter | Hauptargument des Anbieters (lückenlose Rechnungsnummer) trifft auf Kleinunternehmer nicht zu — § 34a UStDV verlangt keine. GoBD-Konformität ist Anbieteraussage ohne Testat |
| **Belegio** | unbelegt | unbelegt | unbelegt | wirbt mit § 19-Schalter | Unter apps.shopify.com/belegio **404**, nur Anbieterblog als Quelle → nicht als Option führen |
| **Billbee / Kontist / FastBill / SumUp** | 9 €+ / 12 €+ / 9 €+ / 0 € + 2,5 % | teils | teils/nein | teils | Falsche Kategorie für vier Produkte und ein paar Dutzend Bestellungen |

## Belegablage (GoBD)

Die GoBD gelten auch bei EÜR und auch für Kleinstbetriebe — aber ausdrücklich verhältnismäßig zur Unternehmensgröße. Für Fokuwa heißt das: sauber und diszipliniert, aber ohne Apparat.

**Ordner:**

```
buchhaltung/
├─ rechnungen/                 Ausgangsrechnungen (PDF) + rechnungsnummern.md
└─ belege/
   ├─ wareneinkauf/            AliExpress-Bestellungen, Lieferantenrechnungen
   ├─ gebuehren/               Shopify-Abo, Zahlungsanbieter-Gebühren, Payout-Reports, Domain, Apps
   ├─ werbung/                 Meta-/TikTok-Rechnungen
   └─ sonstiges/               Versandmaterial, Gewerbeanmeldung, LUCID, Literatur
```

**Dateinamensschema:**

```
JJJJ-MM-TT_Lieferant_Betrag_Kurzbeschreibung.pdf
```

Beispiele:
- `2026-08-03_AliExpress_47-20EUR_Ohrstoepsel-50Stk.pdf`
- `2026-08-01_Shopify_42-84EUR_Abo-August.pdf`
- `2026-08-31_Meta_612-00EUR_Ads-August.pdf`
- `2026-08-31_Shopify_Payout-Report-August.csv`

Datum = **Belegdatum**, nicht Downloaddatum. Betrag mit Bindestrich statt Komma (Dateinamen).

**Regeln:**
- **Originalformat erhalten.** Eine als PDF eingegangene Rechnung wird als PDF archiviert, eine E-Rechnung (XRechnung/ZUGFeRD) als **XML im Original** — ein Ausdruck oder Screenshot genügt nicht.
- **Brutto buchen, Gebühr getrennt.** Zahlungsanbieter zahlen netto nach Gebührenabzug aus. Für die EÜR gilt: Brutto-Umsatz als Einnahme, Transaktionsgebühr getrennt als Betriebsausgabe. Nur die Netto-Auszahlung zu buchen verkürzt den Umsatz — auch relevant für die 25.000-€-Grenze des § 19 UStG.
- **Backup.** Der Ordner muss gesichert sein (zweite Festplatte oder Cloud). Ein einziger Speicherort ist kein Archiv.
- **Aufbewahrungsfristen** (§ 147 Abs. 3 AO, seit 01.01.2025):
  - **10 Jahre**: Aufzeichnungen, EÜR, Jahresabschlüsse, Erlösjournal
  - **8 Jahre**: Buchungsbelege (Eingangsrechnungen, Payout-Reports, Quittungen)
  - **6 Jahre**: Geschäftsbriefe
  Achtung: die viel zitierte „Verkürzung auf 8 Jahre" betrifft **nur die Belege**, nicht die Aufzeichnungen.
- **Verfahrensdokumentation:** bei diesem Prozess nicht zwingend (GoBD Rn. 155: fehlende Dokumentation ist kein Mangel mit sachlichem Gewicht, solange die Nachvollziehbarkeit nicht leidet — Wortlaut nur über Sekundärquellen verifiziert, **teilweise unbelegt**). Trotzdem 2–3 Seiten schreiben: welche Systeme, wie ein Beleg von der Bestellung in die EÜR läuft, wo er liegt, wie lange. Billige Versicherung.

## Monatsroutine (30 Minuten)

Fester Termin, z. B. jeder 3. des Monats für den Vormonat.

1. **Shopify-Bestellexport** ziehen (Bestellungen → Exportieren, Vormonat) → `belege/gebuehren/JJJJ-MM_Shopify_Bestellexport.csv`
2. **Payout-Report** des Zahlungsanbieters herunterladen (Bruttoumsatz + Gebühren getrennt sichtbar) → gleicher Ordner
3. **Shopify-Rechnung** (Abo, Apps) herunterladen → `belege/gebuehren/`
4. **Meta-/TikTok-Rechnung** herunterladen → `belege/werbung/`
5. **AliExpress-Bestellungen** des Monats als PDF sichern → `belege/wareneinkauf/`
6. Alles nach Schema umbenennen (`JJJJ-MM-TT_Lieferant_Betrag_Beschreibung`)
7. Zeile in die **Jahresübersicht** eintragen: Monat | Bruttoumsatz | Wareneinkauf | Gebühren | Werbung | Sonstiges | Ergebnis
8. Übersicht als **PDF** finalisieren und ablegen (Tabelle allein ist änderbar und damit GoBD-kritisch — die PDF-Version friert den Stand ein)
9. `rechnungen/rechnungsnummern.md` prüfen: alle ausgestellten Rechnungen erfasst? Lücken erklärt?
10. **Backup** des `buchhaltung/`-Ordners
11. Einmal im Jahr (Frühjahr): Zahlen aus der Jahresübersicht in **Anlage EÜR in Mein ELSTER** eintragen und absenden

## Was noch fehlt

**Blocker vor Launch:**
1. **Fragebogen zur steuerlichen Erfassung** einreichen (Mein ELSTER) → Steuernummer. Ohne sie keine gültige Rechnung.
2. **Reverse Charge auf Meta-Ads klären.** Meta rechnet über Meta Platforms Ireland ab → sonstige Leistung aus dem EU-Ausland an einen inländischen Unternehmer. Die § 19-Steuerbefreiung gilt dafür **nicht**: Fokuwa schuldet die deutsche USt auf die Werbekosten selbst (§ 13b UStG), muss sie anmelden und braucht dafür eine **USt-IdNr.**, die Meta mitzuteilen ist. Bei 20 €/Tag ≈ 600 €/Monat sind das ≈ 114 €/Monat echte Zusatzkosten ohne Vorsteuerabzug. Betrifft ebenso kostenpflichtige Shopify-Apps von Auslandsanbietern. **Vor dem ersten Werbe-Euro mit dem Finanzamt oder einem Steuerberater klären.** Die genaue Norm-Fundstelle im § 19 UStG n. F. ist hier nicht im Volltext verifiziert — unbelegt, Rechtsfolge aber Standard.
3. **USt-IdNr. beantragen** (Folge aus Punkt 2, über Mein ELSTER / BZSt).

**Vor dem ersten Verkauf:**
4. Rechnungsvorlage (PDF/Word) mit allen § 34a-Angaben bauen — leer lassen, bis die Steuernummer da ist.
5. `buchhaltung/rechnungen/rechnungsnummern.md` anlegen.
6. Shopify prüfen: je Produkt „Steuer erheben: **Nein**"; Preisangaben ohne „inkl. MwSt.".
7. Shopify-Bestellbestätigung prüfen: enthält sie Produkt, Preis, Gesamtbetrag und Widerrufsbelehrung (§ 312f BGB)?
8. Verfahrensdokumentation (2–3 Seiten) schreiben.
9. Backup-Ziel für `buchhaltung/` festlegen.

**Ungeklärt / unbelegt:**
- Ob Order Printer Pro im Gratis-Tarif tatsächlich automatisch an den Kunden mailt → per Testbestellung selbst prüfen.
- Ob Shopify-Tarifpreise netto oder brutto ausgewiesen sind (auf shopify.com/de/preise nicht ausgewiesen) → an der ersten Shopify-Rechnung prüfen. Bei netto sind es real ~42,84 € statt 36 €.
- Exakter GoBD-Wortlaut Rn. 155 (Original-PDF beim BMF nicht erreichbar, nur Sekundärquellen).
- Ob ein Auftragsverarbeitungsvertrag (AVV) mit dem App-Anbieter nötig ist, falls doch eine App eingesetzt wird.

**Kein Ersatz für Steuerberatung.** Rechtsstand § 19 / § 34a UStDV ist seit 01.01.2025 neu, viele Online-Ratgeber sind veraltet. Hier wurden bewusst Primärquellen verwendet (Stand 19./20.07.2026).

---

## ⚠️ Korrektur 20.07.2026 zum Reverse-Charge-Absatz oben

Der Absatz beziffert die Belastung mit „≈ 114 €/Monat echte Zusatzkosten". **Das stimmt — aber
nur unter § 19.** So wie es dasteht, liest es sich wie ein Argument gegen Werbung. Es ist in
Wahrheit ein Argument für eine bewusste Wahl der Besteuerungsform.

**Der Betrag ist bei Regelbesteuerung null**, weil die nach § 13b geschuldete Steuer dann nach
§ 15 Abs. 1 Satz 1 Nr. 4 UStG als Vorsteuer abziehbar ist. Vollständige Rechnung mit Kipppunkt:
`legal/umsatzsteuer-entscheidung.md`.

**Zwei Fundstellen-Korrekturen** (wichtig, weil in Blogs falsch verbreitet):

- Die tragende Norm ist **§ 13b Abs. 5 Satz 1 UStG** — dort steht „Unternehmer", nicht
  „Regelbesteuerer". Bestätigt im BMF-Schreiben vom 18.03.2025 (Neufassung UStAE Abschn. 19.1).
- **„§ 19 Abs. 1 Satz 3/Satz 4 UStG" gibt es seit dem 01.01.2025 nicht mehr** — § 19 wurde
  komplett neu gefasst. Fast alle Blogtexte zu diesem Thema zitieren noch die alten Sätze.
  Inhaltlich kommen sie aufs Gleiche, aber die Fundstellen sind tot. Nicht übernehmen.

**Auch betroffen, nicht nur Meta:** Shopify (Irland, rund 6,84 € Steuer bei 36 € netto),
Google Ads, Pinterest, Apps ausländischer Anbieter. Beim Wareneinkauf aus China ist es keine
§ 13b-Sache, sondern Einfuhrumsatzsteuer — unter § 19 ebenfalls nicht abziehbar.

**Was tatsächlich ohne die 19 % läuft:** organische Reichweite, sowie Dienstleister und
Influencer, die **selbst Kleinunternehmer** sind — die stellen ohne Umsatzsteuer aus, das sind
echte 19 % Ersparnis.
