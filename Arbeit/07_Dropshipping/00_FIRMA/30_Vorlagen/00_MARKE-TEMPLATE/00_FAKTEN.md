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

| Produkt | PDP-Datei | Produkt-ID | Varianten-ID | VK | Lieferanten-Item | Auswahl |
|---|---|---|---|---|---|---|
| <Name> | `website/<slug>.html` | <id> | **<varid>** | <dd,dd> € | <item> | Farbe/Größe/keine |

> Einkaufspreis und Kalkulation stehen **nicht hier** → `20_produkte.md`

## 3. Cart-Links + wo die IDs im Code stehen

Die drei Muster, jeweils mit echtem Beispiel dieser Marke:

```
Einzelvariante:   https://<handle>.myshopify.com/cart/<VARID>:1
Mit Auswahl:      https://<handle>.myshopify.com/cart/add?id=<VARID>&quantity=1&properties[Farbe]=Rosé
Mit Bundle-Code:  https://<handle>.myshopify.com/cart/<VARID>:1?discount=<CODE>
```

**Fundstellen** — bei jeder ID-Änderung ist das die Abarbeitungsliste:

| ID | steht in |
|---|---|
| <varid> | `website/<slug>.html` (Kaufbutton + mobile Kaufleiste) |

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
| Consent-Lösung | `website/consent.js` — Pixel lädt erst nach Zustimmung |
| Shopify↔Meta-Vertriebskanal | verbunden / nicht verbunden |

## 6. Web

| Feld | Wert |
|---|---|
| Domain | <marke.de> oder `[OFFEN: noch nicht gekauft]` |
| Netlify-Site | <name> |
| **Deploy-Ordner** | `website/` — **nur dieser** |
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

Master-Stand JJJJ-MM-TT · ausgerollt in Shopify-Richtlinien am JJJJ-MM-TT · ausgerollt in `website/recht/` am JJJJ-MM-TT · vom Nutzer freigegeben am `[OFFEN]`

> Master liegt in `..\..\00_FIRMA\10_Recht\`. Ist der Master jünger als das Ausrolldatum → Handlungsbedarf.
