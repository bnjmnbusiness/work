# FAKTEN — <MARKE>

*Stand: JJJJ-MM-TT · Einzige Wahrheit für IDs, Preise und Handles · Bei Widerspruch gewinnt diese Datei*

> **Formatregeln:** Preise als `dd,dd €` · IDs nackt ohne Trennzeichen · Unbekanntes als
> `[OFFEN: was genau fehlt]` — **nie leer lassen, nie schätzen**. Diese Datei bleibt unter 200 Zeilen.
> Was hier nicht reinpasst, gehört in `20_produkte.md` oder `30_shop.md`.

---

## 1. Store

| Feld | Wert |
|---|---|
| Shopify-Handle | `<handle>` |
| Admin-URL | `admin.shopify.com/store/<handle>` |
| Anzeigename im Shop | <Name> |
| Frühere Handles (leiten weiter) | <alt> |
| Passwortschutz | an / aus |
| Verbundene Vertriebskanäle | Onlineshop · <weitere> |

> Plan, Monatspreis und Kündigungsfrist stehen **nicht hier** → `..\..\00_FIRMA\03_KONTENREGISTER.md`

## 2. Produkte

| Produkt | Shopify-Handle | Produkt-ID | Varianten-ID | VK | Lieferanten-Item | Auswahl |
|---|---|---|---|---|---|---|
| <Name> | `<slug>` | <id> | **<varid>** | <dd,dd> € | <item> | Farbe/Größe/keine |

> Einkaufspreis und Kalkulation stehen **nicht hier** → `20_produkte.md`

## 3. Produkt- und Varianten-IDs

Der Verkauf läuft über die Shopify-Storefront, es gibt keine eigene Website mehr — Kauf-Links
müssen also nirgends von Hand gepflegt werden. Die IDs bleiben trotzdem wichtig für
API-Abfragen, Rabatt-Prüfungen und Fulfillment-Listen.

| Produkt | Produkt-ID | Varianten-ID(s) |
|---|---|---|
| <name> | <prodid> | <varid> |

*Ein direkter Cart-Link wird nur noch für manuell verschickte Links gebraucht:*
`https://<handle>.myshopify.com/cart/<VARID>:1?discount=<CODE>`

## 4. Rabatte

| Code / Automatik | Wirkung | Bedingung | aktiv seit |
|---|---|---|---|
| <CODE> | <10 € Nachlass> | ab 2 Artikeln | JJJJ-MM-TT |

## 5. Tracking

| Feld | Wert |
|---|---|
| Meta-Pixel-ID | <id> |
| TikTok-Pixel-ID | `[OFFEN: noch nicht angelegt]` |
| CAPI aktiv | ja / nein |
| Consent-Lösung | Shopify-Cookie-Banner / Kundendatenschutz-Einstellung |
| Shopify↔Meta-Vertriebskanal | verbunden / nicht verbunden |

## 6. Web

| Feld | Wert |
|---|---|
| Frontend | **Shopify-Storefront** — keine eigene Website, kein Hoster, kein Deploy |
| Domain | <marke.de> oder `[OFFEN: noch nicht gekauft]`, verbunden in Shopify → Domains |
| Support-Mailadresse | <mail> |

## 7. Versand & Steuer

| Feld | Wert |
|---|---|
| Versandzonen | nur Deutschland |
| Versandkosten | kostenlos |
| Lieferzeit (ehrlich) | 10–15 Werktage |
| Steuerflag in Shopify | „Steuer erheben: **Nein**" (§19 UStG) |
| Inventar-Verfolgung | aus (immer kaufbar) |

## 8. Rechtstexte

Master-Stand JJJJ-MM-TT · ausgerollt in Shopify-Richtlinien am JJJJ-MM-TT · im Footer-Menü verlinkt am JJJJ-MM-TT · vom Nutzer freigegeben am `[OFFEN]`

> Master liegt in `..\..\00_FIRMA\10_Recht\`. Ist der Master jünger als das Ausrolldatum → Handlungsbedarf.
