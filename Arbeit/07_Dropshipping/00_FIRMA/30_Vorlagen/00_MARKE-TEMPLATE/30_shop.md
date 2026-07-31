# SHOP-SETUP — <MARKE>

*Stand: JJJJ-MM-TT · Was im Shopify-Backend eingestellt ist. Store-Handle und IDs stehen in `00_FAKTEN.md`.*

## Versand
| Zone | Methode | Preis | Laufzeit |
|---|---|---|---|
| Deutschland | Kostenloser Versand | 0,00 € | 10–15 Werktage |

> Bewusst **nur Deutschland**. EU-weit zieht zusätzliche Pflichten nach sich
> (OSS ab 10.000 €, GPSR- und Verpackungspflichten je Land). Andere Zonen sind gelöscht.

## Steuern
Kleinunternehmer §19 UStG → je Produkt **„Steuer erheben: Nein"**.
Preise sind Endpreise. Kein „inkl. MwSt." auf der Website, kein Umsatzsteuerausweis auf Rechnungen.

## Produktvoreinstellungen
- Inventar-Verfolgung: **aus** (Produkte bleiben immer kaufbar)
- Auswahl (Farbe/Größe): läuft als **Warenkorb-Eigenschaft**, nicht als echte Shopify-Variante
  → Cart-Link-Muster stehen in `00_FAKTEN.md` §3

## Rabatte
Siehe `00_FAKTEN.md` §4. Hier nur die *Logik*: <warum es diesen Rabatt gibt, was er kosten darf>

## Vertriebskanäle
Onlineshop ☐ · Facebook & Instagram ☐ · <weitere>

## Richtlinien-Seiten
Impressum ☐ · Kontakt ☐ · Versand ☐ · Widerruf (14 Tage) ☐ · AGB ☐ · Datenschutz ☐
Quelle: `..\..\00_FIRMA\10_Recht\` — **nicht** Shopifys AGB-Automatik verwenden (US-Recht, für Deutschland untauglich).

## Fulfillment
- **Weg:** DSers automatisch / **manuell**
- **Manueller Ablauf:** Bestellung kommt rein → AliExpress-Item aus `20_produkte.md` öffnen →
  mit Lieferadresse des Kunden bestellen → Tracking in Shopify eintragen → Kunde bekommt Mail
- **DSers-Status:** <verbunden / nicht verbunden — mit Grund>

> ⚠️ **Nie „Push to Shopify" in DSers klicken** (R13). Das überschreibt Preise und Varianten-IDs
> und macht alle Kauf-Links tot.

## Bekannte Eigenheiten dieses Stores
<z. B. „alter Handle leitet weiter", „App X noch installiert", „Plan läuft am … aus">
