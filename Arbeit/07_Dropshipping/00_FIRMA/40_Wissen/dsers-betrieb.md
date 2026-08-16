# DSers — Betrieb und Fallstricke

*Stand: 2026-08-16*

---

## 🚨 Das Wichtigste: kein „Push to Shopify"

Ein Push behandelt das Produkt als **vollständigen Ersatz**, nicht als Aktualisierung. Was dabei passiert:

- Preise werden auf den **Einkaufspreis** zurückgesetzt
- **Varianten-IDs werden neu vergeben** → alle Kauf-Links auf der Website sind tot
- Titel und Optionen werden wieder englisch/roh
- Inventar-Verfolgung wird wieder eingeschaltet → Produkte werden „ausverkauft"

Das ist am 13.07.2026 passiert und hat zwei komplette Shops lahmgelegt. Erhalten blieben nur
die deutsche Beschreibung, das Steuer-Flag und die Bilder.

**Regel R13: kein Push, kein Import ohne Rücksprache.**

## Einstellungen, die so bleiben müssen

| Einstellung | Wert | Warum |
|---|---|---|
| Produkteinstellungen → Automatische Preisaktualisierung | **„Nichts tun"** | Sonst überschreibt DSers laufend die Verkaufspreise mit Lieferantenpreisen |
| Versandoptionen → Germany | AliExpress Standard Shipping | ~14 Tage, getrackt, ~6,79 $ |

## Store-Slots (Free-Plan)
Der Gratis-Plan erlaubt **3 verbundene Stores**. Belegt sind alle drei:
`pnucva-jn` · `kvistra` · **`idgfpn-54` (tot, blockiert)**

⚠️ **Die ersten beiden gehören aufgegebenen Marken.** Ein gelöschter Markenordner löst keine
DSers-Verbindung — die Slots bleiben belegt, bis jemand sie trennt. **Verbindungen prüfen und
lösen** → **[USER]**.

**Warum sich der tote Store nicht entfernen lässt:** Der zugehörige Shopify-Store `marlo-ordna`
ist eingefroren („Plan wurde gekündigt"). DSers' Disconnect läuft durch und meldet Erfolg, kann
aber die Token-Rücknahme auf dem eingefrorenen Store nicht abschließen — der Eintrag bleibt.
Zweimal sauber versucht.

**Folge:** Für den laufenden Store ist kein Slot frei.
**Lösung:** DSers-Support bitten, den Eintrag zwangsweise zu entfernen → **[USER]**.
**Nicht tun:** DSers-Plan kaufen. Den eingefrorenen 384-€-Store reaktivieren.

## AliExpress-Konto
In DSers **nicht verbunden** (Setting → Account → Link AliExpress). Bis dahin gibt es keine
automatische Bestellung. Erfordert Login → **[USER]**.

## Lieferanten-Mapping — warum es hakt
- „Lieferant per AliExpress-Link importieren" erzwingt die **DSers-Chrome-Extension**
- Über die Empfehlungsliste ist das exakte Item wählbar, aber das **Speichern blockiert** bei
  Produkten mit zwei Achsen (Farbe + Größe) an einer Varianten-Pflichtauswahl
- Das Advanced-Mapping-Panel öffnet die Lieferantenauswahl nicht zuverlässig

**Praktische Konsequenz:** Mapping bringt ohnehin erst etwas, wenn das AliExpress-Konto
verbunden ist. Bis dahin ist manuelles Fulfillment der schnellere Weg.

## Manuell fulfillen — der Ablauf
1. Bestellung kommt in Shopify rein
2. AliExpress-Item aus `20_produkte.md` der Marke öffnen
3. Mit der Lieferadresse des Kunden bestellen — **Farbe/Größe aus den Bestelleigenschaften übernehmen**
4. Tracking-Nummer in Shopify eintragen → Kunde bekommt automatisch die Versandmail
5. Beleg als PDF nach `00_FIRMA/20_Finanzen/<jahr>/<monat>/wareneinkauf/`

Bei ein bis fünf Bestellungen am Tag dauert das zwei Minuten pro Bestellung. Es ist **kein**
Grund, den Launch zu verschieben.
