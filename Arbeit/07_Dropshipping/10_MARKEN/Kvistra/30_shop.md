# SHOP-SETUP — Kvistra

*Stand: 2026-07-23 · Was im Shopify-Backend eingestellt ist. Store-Handle und IDs stehen in `00_FAKTEN.md`.*

> ⚠️ **Nichts davon wurde am 23.07. im Admin nachgesehen.** Der Stand stammt aus der
> Root-`CLAUDE.md` (2026-07-22) und dem Kontenregister (2026-07-19). Gate 0 in `01_TODO.md`
> besteht genau darin, diese Seite gegen den Admin zu prüfen.

---

## Versand

| Zone | Methode | Preis | Laufzeit |
|---|---|---|---|
| Deutschland | Kostenloser Versand | 0,00 € | 10–15 Werktage |

Andere Zonen sind gelöscht. Kvistra war am 2026-07-14 kurzzeitig EU-weit eingestellt und
wurde noch am selben Tag zurückgenommen.

> Bewusst **nur Deutschland**. EU-weit zieht zusätzliche Pflichten nach sich: OSS-Meldung ab
> 10.000 € Umsatz sowie GPSR- und Verpackungspflichten je Land. Für eine Marke ohne ersten
> Verkauf ist das ein hoher Preis für Bestellungen, die es noch nicht gibt. Die
> Versandrichtlinie sagt ohnehin „Wir liefern derzeit nach Deutschland" — wer die Zone
> wieder öffnet, muss auch den Rechtstext nachziehen.

Die Laufzeit **10–15 Werktage** ist eine Pflichtangabe (Art. 246a EGBGB) und steht auf jeder
Produktseite in der Spec-Tabelle und in der Trust-Zeile. Sie darf nicht schöngerechnet
werden: Der Lieferant versendet aus China, die in DSers gewählte Versandart nennt ~14 Tage.
Frühere Angaben wie „3–5 Werktage" waren bei anderen Marken irreführende Werbung, nicht nur
unpraktisch.

## Steuern

Kleinunternehmer § 19 UStG → je Produkt **„Steuer erheben: Nein"** (`taxable:false`).
Preise sind Endpreise. **Nie „inkl. MwSt."** — weder auf der Website noch auf Rechnungen.
Der Hinweis steht derzeit nur im Footer der Website; er gehört zusätzlich an den Preis jeder
Produktseite (`50_recht.md` §4).

Steuerregionen sind `[OFFEN: nie dokumentiert]`. Bei der Schwestermarke Sipra ist dort nichts
konfiguriert — das ist für § 19 der richtige Zustand.

## Produktvoreinstellungen

- **Inventar-Verfolgung: aus.** Produkte bleiben immer kaufbar. Das ist kein Komfort, sondern
  eine Schutzmaßnahme: Der DSers-Push vom 2026-07-13 hat die Verfolgung wieder eingeschaltet
  und Varianten mit Restbeständen von 2 und 3 Stück hinterlassen — still unverkäuflich, ohne
  dass es jemand gemerkt hätte. Ohne Verfolgung kann ein Sync die Kaufbarkeit nicht kippen.
  Preis: kein Überverkaufsschutz. Tragbar, weil beim Lieferanten vierstellige Stückzahlen
  liegen und die Lieferzeit ohnehin zweistellig in Tagen zählt.
- **Vergleichspreis: leer.** Siehe `50_recht.md` §5.
- **Auswahl (Farbe) läuft als Warenkorb-Eigenschaft**, nicht als echte Shopify-Variante.
  Cart-Link-Muster in `00_FAKTEN.md` §3, Begründung und Rückfalloption in `01_TODO.md`
  unter „Entschieden".

## Rabatte

Der eine bestehende Code steht in `00_FAKTEN.md` §4. Hier nur die *Logik*:

Der Duo-Rabatt existiert, um **Stückzahl** zu kaufen, nicht um Preis zu senken. Er kostet
13,49 € Deckungsbeitrag je Duo-Bestellung (Rechnung in `20_produkte.md`) — das ist
ungefähr der halbe Beitrag eines Einzelsets. Er rechnet sich nur, wenn er ein **zusätzliches**
Stück verkauft. Deshalb gilt:

- Der Code wird **nur auf der Curls-Produktseite** angezeigt, nie in Anzeigen, nie im Newsletter.
- Auf Kissenbezug und Scrunchie-Set gibt es **keinen** Rabatt. Beim Kissenbezug würde ein
  vergleichbarer Nachlass mehr als die Hälfte des Beitrags kosten.
- Kein Willkommensrabatt, keine automatische Staffel. Wer den Einstiegspreis senkt, bevor er
  weiß, was ein Kunde kostet, senkt ihn ins Blaue.

## Vertriebskanäle

Onlineshop ☑ · Facebook & Instagram ☑ (als einzige Marke des Hauses verbunden) ·
weitere `[OFFEN: die Doku spricht von „4 Kanälen", benennt aber nur diese]`

Die Meta-Verbindung ist der Grund, warum diese Marke im firmenweiten Ads-Playbook als erste
Testkandidatin geführt wird: Pixel und Vertriebskanal sind fertig, es fehlt nur alles andere.

## Richtlinien-Seiten

Impressum ☑ · Kontakt ☑ · Versand ☑ · Widerruf (14 Tage) ☑ · AGB ☑ · Datenschutz ⚠️ Automatik

Ausgerollt am 2026-07-13 aus `..\..\00_FIRMA\10_Recht\10_master-rechtstexte.md`.
**Shopifys AGB-Automatik ist bewusst nicht verwendet** — sie erzeugt US-Recht und ist für
Deutschland untauglich. Die Datenschutzerklärung ist die letzte Lücke und bei dieser Marke
die dringendste, weil sie als einzige einen aktiven Pixel hat.

## Fulfillment

- **Weg: manuell.** Auto-Bestellung ist nicht möglich, solange kein AliExpress-Konto in DSers
  verbunden ist.
- **Manueller Ablauf:** Bestellung kommt rein → Item aus `20_produkte.md` öffnen → **richtige
  Variante wählen** (Kissenbezug: Farbe aus der Bestell-Eigenschaft; Scrunchies: `B-5PCS`;
  Curls-Set: „Brown with cap") → mit der Lieferadresse des Kunden bestellen → Tracking in
  Shopify eintragen → Kunde bekommt die Mail automatisch.
- **DSers-Status:** Store **verbunden**. ⚠️ Die Doku führt ihn dort möglicherweise noch unter
  dem alten Handle. Gemappt ist nur das Curls-Set; **Kissenbezug und Scrunchie-Set sind in
  DSers gar nicht angelegt.**
- **Versandoption in DSers:** Germany = AliExpress Standard Shipping, ~14 Tage, getrackt,
  ~6,79 USD.
- **Preis-Auto-Update in DSers steht auf „Nichts tun"** und **muss so bleiben** — sonst
  überschreibt DSers die Verkaufspreise mit Lieferantenpreisen.

> ⚠️ **Nie „Push to Shopify" in DSers klicken** (R13). Das überschreibt Preise und
> Varianten-IDs und macht alle Kauf-Links tot. Bei dieser Marke ist genau das am
> 2026-07-13 passiert — es war kein theoretisches Risiko, sondern ein Vormittag Reparatur.

## Bekannte Eigenheiten dieses Stores

- **Zwei alte Handles leiten weiter** (`h9181x-jv`, `lunalocks-store`). In Dateien wird
  ausschließlich der aktuelle Handle verwendet; zwei Adressen für einen Shop sind eine
  Fehlerquelle, kein Komfort.
- **Passwortschutz ist an.** Alle Produkt- und Policy-Adressen antworten mit `/password`.
  Das heißt auch: Die Links im Website-Footer führen für Besucher derzeit ins Leere — ein
  Deploy vor dem Abschalten des Passwortschutzes liefert eine Seite mit toten Rechtstexten aus.
- **Zahlungen sind nicht aktiv** (Shopify Payments „Setup abschließen", PayPal „Setup
  unvollständig"). Solange das so ist, ist jeder andere Fortschritt kosmetisch.
- **Der Aktionspreis des Plans endet am 2026-10-14.** Danach kostet Basic regulär ~36,00 € im
  Monat. Entscheidung gehört ins Kalender-Gate, nicht ins Vergessen.
- **Ein DSers-Free-Slot ist von einem eingefrorenen Fremdstore belegt** — betrifft Kvistra
  nicht direkt, blockiert aber die Marke Ordvik und damit jede Umstellung im Konto.
