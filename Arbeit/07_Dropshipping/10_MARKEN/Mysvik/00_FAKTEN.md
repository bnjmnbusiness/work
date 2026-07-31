# FAKTEN — Mysvik

*Stand: 2026-07-23 · Einzige Wahrheit für IDs, Preise und Handles · Bei Widerspruch gewinnt diese Datei*

> ⚠️ **Alle Angaben stammen aus der Projektdokumentation** (Root-`CLAUDE.md`, Stand 2026-07-22,
> sowie `00_FIRMA/`, Stand 2026-07-19) **und aus den Website-Dateien im Markenordner.**
> **Nicht am Live-System (Shopify-Admin, Events-Manager, Netlify) verifiziert.** Vor Livegang
> jede ID und jeden Preis einmal am Original prüfen (Quellenrangfolge nach
> `..\..\00_FIRMA\30_Vorlagen\00_ORDNER-STANDARD.md` Abschnitt 5).

> **Formatregeln:** Preise als `dd,dd €` · IDs nackt ohne Trennzeichen · Unbekanntes als
> `[OFFEN: was genau fehlt]` — nie leer lassen, nie schätzen. Diese Datei bleibt unter 200 Zeilen.

---

## 1. Store

| Feld | Wert |
|---|---|
| Shopify-Handle | **`pnucva-jn`** |
| Admin-URL | `admin.shopify.com/store/pnucva-jn` |
| Store-Domain | `https://pnucva-jn.myshopify.com` |
| Anzeigename im Shop | `[OFFEN: Doku widerspricht sich — Root-CLAUDE.md (15.07.) sagt „intern noch NORDWOLKE", das Kontenregister (19.07.) führt ihn als „Mysvik". Im Admin nachsehen]` |
| Frühere Handles | keine — **`pnucva-jn` wurde nie umbenannt** |
| Frühere Marke | NORDWOLKE `[OFFEN: Datum der Umbenennung nicht dokumentiert; ab 15.07. heißt sie Mysvik]` |
| Passwortschutz | **an** — Store steht auf „Opening soon", nicht live |
| Vertriebskanäle | `[OFFEN: nicht dokumentiert; Shopify↔Meta ist NICHT verbunden]` |
| Rechnungs-Präfix | `MYS` (z. B. `MYS-2026-0002`) |
| Ampel im Cockpit | 🟡 Zahlungsanbieter nicht aktiv · Passwortschutz noch an |

> ⚠️ **Der Handle bleibt `pnucva-jn`.** Kvistra und Ordvik wurden umbenannt, Mysvik bewusst
> nicht. Eine Umbenennung bräche jeden Kauf-Link in `website/` und in `consent.js`.

> Plan, Monatspreis und Kündigungsfrist → `..\..\00_FIRMA\03_KONTENREGISTER.md`
> (Basic · regulär ~36,00 €/Monat · Aktionspreis 1,00 €/Monat bis **2026-10-14**)

## 2. Produkte

Fünf echte Produkte. **Nur der Blanket Hoodie hat echte Shopify-Varianten** (fünf Farben) —
er stammt aus der NORDWOLKE-Zeit. Die vier später angelegten Produkte haben je **eine**
Variante; Farbe und Größe laufen als **Warenkorb-Eigenschaft**. Begründung: Beim Anlegen über
die Oberfläche erzwingen zwei AliExpress-Achsen (Farbe + Größe) ein Varianten-Mapping, das
weder per Automation noch in DSers sauber durchläuft. Die Eigenschaft überträgt die Auswahl
trotzdem in den Checkout und muss beim Fulfillment ohnehin von Hand gewählt werden.

| Produkt | Variante | Produkt-ID | Varianten-ID | VK | Lieferanten-Item |
|---|---|---|---|---|---|
| Blanket Hoodie | Braun | 15871933940056 | **57701949669720** | 44,95 € | 1005007938112431 |
| Blanket Hoodie | Schwarz | 15871933940056 | **57701949571416** | 44,95 € | 1005007938112431 |
| Blanket Hoodie | Navy | 15871933940056 | **57701949538648** | 44,95 € | 1005007938112431 |
| Blanket Hoodie | Grau | 15871933940056 | **57701949604184** | 44,95 € | 1005007938112431 |
| Blanket Hoodie | Weinrot | 15871933940056 | **57701949636952** | 44,95 € | 1005007938112431 |
| Cloud-Hausschuhe | Einzelvariante | 15873722483032 | **57708830032216** | 34,95 € | 1005009825188647 |
| Winterhaut (Thermo-Leggings) | Einzelvariante | 15873740013912 | **57708978536792** | 24,95 € | 1005010530039540 |
| Feierabend (Plüsch-Pyjama) | Einzelvariante | 15873745584472 | **57709022642520** | 49,95 € | 1005009806971074 |
| Streiflicht (Satin-Pyjama) | Einzelvariante | 15873747878232 | **57709026279768** | 39,95 € | 1005010305227705 |

**Auswahlwerte** (aus den Pickern der Produktseiten, dort im Code geprüft):

| Produkt | Eigenschaft | Werte |
|---|---|---|
| Blanket Hoodie | echte Variante | Braun · Schwarz · Navy · Grau · Weinrot (One Size) |
| Cloud-Hausschuhe | `Größe` | 36/37 · 38/39 · 40/41 · 42/43 · 44/45 · 46/47 |
| Winterhaut | `Farbe` | Schwarz · Grau · Marineblau · Dunkelgrün · Weinrot · Kaffee · Beige · Lila |
| Feierabend | `Farbe` | Rosa · Lila · Grau · Creme · Camel · Blau (Einheitsgröße) |
| Streiflicht | `Größe` | S · M · L · XL |

**Produkteinstellungen laut Doku (nicht am Server nachgeprüft):** Steuer erheben **Nein**
(`taxable:false`) · **Inventar NICHT verfolgt** (immer kaufbar) · je 6 echte Lieferantenbilder
auf dem Shopify-CDN · aktiv/veröffentlicht · deutsche Beschreibung.
Gewicht Blanket Hoodie 0,7 kg · Gewichte der vier übrigen `[OFFEN]`.
Exakte aktuelle Shopify-Produkttitel `[OFFEN: nur die Kurzform aus der Doku bekannt]`.

**Drei Platzhalterseiten ohne Shopify-Produkt** („Bald verfügbar", Kaufbutton `btn soon`,
kein Cart-Link): Grobstrick-Kuscheldecke 42,95 € · Wärme-Nackenkissen 26,95 € ·
Kuschelsocken-Set 18,95 €. Produkt-ID, Lieferant und EK je `[OFFEN]`.

> Einkaufspreise, Kalkulation und Deckungsbeiträge → `20_produkte.md`

## 3. Cart-Links

Zwei Muster, weil zwei Varianten-Architekturen im Store liegen (siehe §2).

```
Echte Variante (nur Blanket Hoodie):
  https://pnucva-jn.myshopify.com/cart/<VARIANTEN-ID>:<MENGE>
  Braun einzeln   https://pnucva-jn.myshopify.com/cart/57701949669720:1
  Braun als Duo   https://pnucva-jn.myshopify.com/cart/57701949669720:2?discount=KUSCHELDUO

Warenkorb-Eigenschaft (die vier übrigen Produkte):
  https://pnucva-jn.myshopify.com/cart/add?id=<VARIANTEN-ID>&quantity=1&properties[<Feld>]=<Wert>
  Hausschuhe 42/43  …/cart/add?id=57708830032216&quantity=1&properties[Gr%C3%B6%C3%9Fe]=42/43
  Leggings Beige    …/cart/add?id=57708978536792&quantity=1&properties[Farbe]=Beige
```

> ⚠️ **Feldname und Wert müssen URL-kodiert werden.** „Größe" enthält einen Umlaut und ein ß —
> die Produktseiten erledigen das mit `encodeURIComponent`. Von Hand gebaute Links, die den
> Umlaut roh enthalten, kommen im Checkout falsch oder gar nicht an.

**Fundstellen von IDs** — bei jedem ID-Wechsel ist das die Abarbeitungsliste:

| ID | steht in |
|---|---|
| alle 5 Hoodie-Varianten | `website/blanket-hoodie.html` (Farb-Picker, `data-variant`) |
| 57701949669720 zusätzlich | `blanket-hoodie.html` JSON-LD `offers.url`, Kaufbutton, mobile Kaufleiste |
| 57708830032216 | `website/hausschuhe.html`, Konstante `VAR` |
| 57708978536792 | `website/thermo-leggings.html`, Konstante `VAR` |
| 57709022642520 | `website/pluesch-pyjama.html`, Konstante `VAR` |
| 57709026279768 | `website/satin-pyjama.html`, Konstante `VAR` |
| Store-Domain `pnucva-jn` | alle 9 HTML-Dateien (Footer-Policy-Links) + `consent.js` |

## 4. Rabatte

| Code / Automatik | Wirkung | Bedingung | aktiv seit |
|---|---|---|---|
| **`KUSCHELDUO`** | Bestellrabatt **10,00 €** — Hoodie-Duo kostet 79,90 € statt 89,90 € | Mindestartikelmenge 2 | 2026-07-13 |
| **„Winter-Duo"** (automatisch) | Kaufe 1, erhalte 1 zu **40 %** Rabatt auf die Thermo-Leggings = **9,98 €** Ersparnis | ab 2 Paar, **kein Code nötig** | `[OFFEN: Datum]` |

> Der Code heißt aus der NORDWOLKE-Zeit `KUSCHELDUO` und bleibt so. Umbenennen würde die
> Bündel-Links in `blanket-hoodie.html` töten, ohne dass ein Kunde den Unterschied bemerkt.
> `LUNADUO` gehört zu Kvistra und hat mit Mysvik nichts zu tun.

## 5. Tracking

| Feld | Wert |
|---|---|
| Meta-Pixel-ID | **`1266409428757505`** — in `website/consent.js` eingetragen, im Code geprüft |
| TikTok-Pixel-ID | `[OFFEN: Platzhalter `TIKTOK_PIXEL_ID` steht noch in consent.js]` |
| Meta Business-Portfolio | `1391439959572545` · Name `[OFFEN: „Zänker E-Commerce" oder „Zänker Brands"?]` |
| Werbekonto | `act=1354361946786269` (privat) — Portfolio hat 0 eigene Werbekonten |
| Facebook-Seite Mysvik | `[OFFEN: existiert nicht — im Konto gibt es nur eine Seite, für Kvistra]` |
| Consent-Lösung | eigenes `consent.js`, Banner `.cookiebar`, Speicher-Key `cc_consent` |
| Shopify↔Meta-Vertriebskanal | **nicht verbunden** → kein Checkout-/Purchase-Tracking |

> Der Pixel lädt **erst nach „Alles akzeptieren"** und feuert `InitiateCheckout` auf jedem
> `a[href*="/cart/"]`. Solange `website/` nicht deployt ist, feuert er nirgends.

## 6. Web

| Feld | Wert |
|---|---|
| Domain | `[OFFEN: mysvik.de nicht gekauft]` |
| Netlify-Site | `[OFFEN: laut Kontenregister existiert nur die Site „ordvik"]` |
| Deploy-Ordner | **`10_MARKEN\Mysvik\website\`** — und nur dieser |
| Support-Mailadresse | bnjmn.business0@gmail.com |
| `canonical` / `og:url` | fehlen — erst nach Domainkauf setzbar |

## 7. Versand & Steuer

| Feld | Wert |
|---|---|
| Versandzonen | **nur Deutschland** — EU- und International-Zone am 2026-07-14 gelöscht |
| Versandtarif | **„Kostenloser Versand", 0,00 €, 10–15 Werktage**, ohne Mindestbestellwert |
| Steuerflag in Shopify | „Steuer erheben: **Nein**" (§ 19 UStG) |
| Inventar-Verfolgung | **AUS** — Produkte bleiben immer kaufbar |
| DSers-Versandoption DE | AliExpress Standard Shipping, ~14 Tage, ~6,79 $, getrackt |

> ⚠️ **Die Inventar-Regel weicht von Ordvik und Sipra ab**, wo sie inzwischen AN steht (Menge 20
> als Notbremse gegen Überverkauf). Bei Mysvik ist sie AUS — das war 2026-07-13 die Reparatur
> nach dem DSers-Vorfall und schützt gegen ungewollte Unverkäuflichkeit, **nicht** gegen
> Überverkauf. Vor Live entscheiden, welche der beiden Regeln gelten soll (`01_TODO.md`).

> Kleinunternehmer § 19 UStG: keine Umsatzsteuer, Preise sind Endpreise, **niemals „inkl. MwSt."**.
> Die 25.000-€-Grenze gilt für die **Summe aller Marken** → `..\..\00_FIRMA\00_COCKPIT.md`.

## 8. Rechtstexte

Master-Stand 2026-07-13 · **in den Shopify-Richtlinien eingefügt und veröffentlicht am
2026-07-13** · vom Inhaber freigegeben am `[OFFEN]`.
Master ist **nicht** jünger als das Ausrolldatum → kein Handlungsbedarf durch einen neueren Master.

| Richtlinie | Stand |
|---|---|
| Impressum | ✅ gesetzt (Marke „Mysvik" im Text `[OFFEN: nicht gegengeprüft]`) |
| Kontaktinformationen | ✅ gesetzt |
| Versandbedingungen | ✅ gesetzt |
| Widerrufsrecht | ✅ gesetzt — 14 Tage, gesetzlich; 30-Tage-Zusatz am 2026-07-13 entfernt |
| AGB | ✅ gesetzt — §1–10 inkl. § 19-Klausel bei §3; Shopify-AGB-Automatik bewusst nicht genutzt |
| Datenschutzerklärung | ⚠️ nur Shopify-**Automatik** — nennt den Meta-Pixel **nicht** |

**Eigene Rechtsseiten in der Site: es gibt keine.** In `website/` liegt kein `recht/`-Ordner;
der Footer verlinkt auf sechs Shopify-Policy-Seiten:
`/policies/legal-notice` · `/privacy-policy` · `/terms-of-service` · `/refund-policy` ·
`/shipping-policy` · `/contact-information`.

**GPSR-Block** steht auf allen fünf echten Produktseiten, seit 2026-07-23 mit der richtigen
Rolle **„Hersteller & Verantwortlicher (EU)"** samt Erklärsatz (Art. 13 GPSR). Begründung und
Wortlaut in `50_recht.md` §3. ⚠️ **Live erst nach dem nächsten Netlify-Deploy.**
