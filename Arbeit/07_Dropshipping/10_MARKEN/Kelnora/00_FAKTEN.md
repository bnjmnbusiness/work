# FAKTEN — KELNORA

*Stand: 2026-08-03 · Einzige Wahrheit für IDs, Preise und Handles · Bei Widerspruch gewinnt diese Datei*

> **Drei Vertrauensstufen, bitte auseinanderhalten:**
> - ✅ **Am 01.08.2026 im Shopify-Admin verifiziert:** alles in § 1 (Store, Plan, Abrechnung).
> - ✅ **Am 03.08.2026 am AliExpress-Listing verifiziert:** die Einkaufspreise — sie stehen
>   in `20_produkte.md`, nicht hier.
> - ⚠️ **Aus der Doku übernommen, NICHT am Live-System geprüft:** § 2 und alles darunter —
>   Produkt-IDs, Varianten-IDs, Verkaufspreise, Rabatte. Sie stammen aus der Mysvik-Zeit.
>   **Vor dem Livegang jede ID einmal am Original prüfen**
>   (`admin.shopify.com/store/pnucva-jn/products/<id>.json`), Quellenrangfolge nach
>   `..\..\00_FIRMA\30_Vorlagen\00_ORDNER-STANDARD.md` § 5.
>   ➡️ Dafür muss der **Shopify-Connector neu verbunden** werden — `01_TODO.md`.
>
> ✅ **Gate 1 ist am 02.08.2026 entschieden:** KELNORA verkauft Homewear und Wärmetextilien, das
> geerbte Sortiment wird übernommen. Die Liste ab § 2 ist damit die Produktliste der Marke.
>
> 🔴 **Aber die Verkaufspreise stehen unter Vorbehalt.** Die am 03.08.2026 geprüften
> Einkaufspreise ergeben beim **Blanket Hoodie** zum regulären Lieferantenpreis einen
> Deckungsbeitrag von **−0,03 €**. Bevor Werbung läuft, muss über Preis oder Lieferanten
> entschieden werden — Rechnung und Optionen in **`20_produkte.md`**.

> **Formatregeln:** Preise als `dd,dd €` · IDs nackt ohne Trennzeichen · Unbekanntes als
> `[OFFEN: was genau fehlt]` — nie leer lassen, nie schätzen.

---

## 1. Store — ✅ am 2026-08-01 im Shopify-Admin verifiziert

| Feld | Wert |
|---|---|
| Shopify-Handle | **`pnucva-jn`** |
| **Anzeigename im Shop** | **NORDWOLKE** ✅ *(die Umbenennung zu „Mysvik" fand nur in der Doku statt — im Admin stand durchgehend NORDWOLKE)* |
| Admin-URL | `admin.shopify.com/store/pnucva-jn` |
| Store-Domain | `https://pnucva-jn.myshopify.com` |
| Eigene Domain | `[OFFEN: keine — erst nach Gate 0 kaufen]` |
| **Plan** | **Basic** · **1,00 €/Monat bis 2026-10-14**, danach **36,00 €/Monat** ✅ |
| Kommende Rechnung | **0,00 €** ✅ · Zahlung per SEPA-Lastschrift ····1901 |
| Kartengebühren | 2,1 % + 0,30 € online · 1,5 % vor Ort |
| Passwortschutz | **an** — Store steht auf „Opening soon", nicht live |
| Zahlungsanbieter | **nicht aktiv** — Shopify Payments muss noch eingeschaltet werden `[USER]` |
| Meta-Pixel | `[OFFEN: eigener Datensatz für KELNORA noch nicht angelegt — NIE den einer anderen Marke nutzen]` |
| Rechnungs-Präfix | `[OFFEN: `MYS` stammt aus der Mysvik-Zeit — auf `KEL` o. Ä. entscheiden]` |
| **Markenname** | **KELNORA** ✅ — Gate 0 bestanden am 02.08.2026 (`namensrecherche.md` § 11a). Vorgänger „NORDWOLKE" und „OVANDA" sind beide an der Markenprüfung gescheitert. |
| Ampel im Cockpit | 🔵 **Aufbau** — Gate 0 erledigt, offen ist Gate 1 (Sortiment) |
| Domain | `[OFFEN: kelnora.de ist frei und noch nicht gekauft — vom Inhaber zu sichern]` |

> ⛔ **Der Handle bleibt `pnucva-jn`.** Kvistra und Ordvik wurden umbenannt, dieser Store
> bewusst nicht. Eine Umbenennung bräche jeden Kauf-Link in `website/` und in `consent.js`.

> ⏰ **Der 14.10.2026 ist der einzige Termin mit Datum.** Ab dann 36 €/Monat statt 1 €.
> Steht auch in `..\..\00_FIRMA\02_FRISTEN.md`.

> ✅ **DSers:** Der Store ist mit DSers verbunden. **Ordvik hängt NICHT daran** — Ordvik hat
> eine eigene DSers-Installation in `ordvik-store` (am 01.08.2026 geprüft). Kein bezahltes
> DSers-Abo, kommende Rechnung 0,00 €.

---

*Ab hier: aus der Mysvik-Zeit übernommen, nicht am Live-System geprüft. Siehe Hinweis oben.*
*Einkaufspreise, Deckungsbeiträge und Break-even-ROAS stehen in `20_produkte.md` — dort geprüft.*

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

## 3. Warenkorb — ✅ seit 03.08.2026 über `cart.js`

⛔ **Die alten Direktlinks auf `/cart/add?…` sind abgeschafft.** Sie waren fehlerhaft: `/cart/add`
**legt dazu, es ersetzt nicht**, und der Shopify-Korb überlebt in einem Cookie. Wer zweimal auf
„In den Warenkorb" tippte, hatte den Artikel doppelt im Checkout. Bei Ordvik live reproduziert:
69,90 € statt 34,95 €.

**Jetzt gilt:** Der Warenkorb liegt in `localStorage` (`kelnora_cart_v1`) und ist die **einzige
Wahrheit**. Der Shopify-Korb wird bei jedem Kassengang frisch daraus aufgebaut:

```
/cart/clear?return_to=  →  je Position ein /cart/add?…&return_to=  →  /checkout?discount=…
```

⚠️ **Keine Kassen-URL von Hand bauen.** Durch das vorgeschaltete `/cart/clear` liegt eine
Kodierungsebene mehr in der Verschachtelung; `kasseUrl()` in `cart.js` rechnet sie aus.
Zum Prüfen in der Konsole: `KelnoraCart.kasseUrl()`.

**Die zwei Architekturen bleiben** (siehe §2) und werden in `cart.js` über `PRODUKTE` getrennt:
`farbe` = feste Farbe einer echten Variante (Hoodie) · `feld` = Name der Bestell-Eigenschaft
(`Größe` oder `Farbe`, je Produkt verschieden).

**Fundstellen von IDs** — bei jedem ID- oder Preiswechsel ist das die Abarbeitungsliste:

| ID | steht in |
|---|---|
| **alle 9 Varianten-IDs** | **`website/cart.js`, Objekt `PRODUKTE`** ← die zentrale Stelle |
| alle 5 Hoodie-Varianten zusätzlich | `blanket-hoodie.html` (Farb-Picker, `data-variant`) |
| 57708830032216 | `hausschuhe.html`, Konstante `VAR` + `data-cart-add` an beiden Kaufknöpfen |
| 57708978536792 | `thermo-leggings.html`, dito |
| 57709022642520 | `pluesch-pyjama.html`, dito |
| 57709026279768 | `satin-pyjama.html`, dito |
| Store-Domain `pnucva-jn` | `cart.js` (`SHOP`) und `consent.js` — **nicht mehr im HTML** |

> ⚠️ **Preisänderung immer AUCH in `PRODUKTE` in `cart.js`.** Sonst filtert `lesen()` das
> Produkt still aus dem Warenkorb und der Kunde verliert seine Auswahl, ohne eine Meldung zu
> sehen.

## 4. Rabatte

| Code / Automatik | Wirkung | Bedingung | aktiv seit |
|---|---|---|---|
| **`KUSCHELDUO`** | Bestellrabatt **10,00 €** — Hoodie-Duo kostet 79,90 € statt 89,90 € | Mindestartikelmenge 2 | 2026-07-13 |
| **„Winter-Duo"** (automatisch) | Kaufe 1, erhalte 1 zu **40 %** Rabatt auf die Thermo-Leggings = **9,98 €** Ersparnis | ab 2 Paar, **kein Code nötig** | `[OFFEN: Datum]` |

> Der Code heißt aus der NORDWOLKE-Zeit `KUSCHELDUO` und bleibt so. Umbenennen würde ihn aus
> `cart.js` und dem Bündel-Knopf in `blanket-hoodie.html` reißen, ohne dass ein Kunde den
> Unterschied bemerkt. `LUNADUO` gehört zu Kvistra und hat mit dieser Marke nichts zu tun.

🔴 **Beide Rabatte sind bis heute nie am Live-System nachgesehen worden** (Store
passwortgeschützt, kein Shopify-Connector). Seit 03.08.2026 rechnet `cart.js` mit
**`KUSCHELDUO`: 10,00 € ab 2 Artikeln** und zeigt den Abzug im Warenkorb an. Existiert der Code
nicht mehr, zahlt der Kunde an der Kasse 10 € mehr als angezeigt.
➡️ **Vor dem Livegang im Admin prüfen.** Falls tot: `rabatt()` in `cart.js` auf `null` setzen
**und** den „Kuschel-Duo"-Knopf in `blanket-hoodie.html` entfernen — beide Stellen, sonst bleibt
das Versprechen auf der Seite stehen.

⚠️ **Und die Rabatte vertragen sich möglicherweise nicht.** Shopify kombiniert automatische
Rabatte und Rabattcodes standardmäßig **nicht**. Bei zwei Thermo-Leggings konkurrieren
„Winter-Duo" (automatisch, 9,98 €) und `KUSCHELDUO` (Code, 10,00 €) um dieselbe Bestellung.
Die Beträge liegen praktisch gleichauf — der Kunde sieht also in beiden Fällen das Erwartete —
aber **welcher greift, ist ungeprüft.**

## 5. Tracking

| Feld | Wert |
|---|---|
| Meta-Pixel-ID | ⬜ **Platzhalter `META_PIXEL_ID`** in `consent.js` — bewusst so. *(Die frühere STOPP-Meldung von `deploy.ps1` ist gegenstandslos: es gibt seit 07.08.2026 keinen Deploy mehr.)* |
| ⛔ **nicht** verwenden | `1266409428757505` — das ist Mysviks Pixel aus einem **fremden** Portfolio. Dieselbe Falle hat Ordvik Wochen gekostet. |
| TikTok-Pixel-ID | `[OFFEN: Platzhalter `TIKTOK_PIXEL_ID` steht noch in consent.js]` |
| Meta Business-Portfolio | `1391439959572545` · Name `[OFFEN: „Zänker E-Commerce" oder „Zänker Brands"?]` |
| Werbekonto | `act=1354361946786269` (privat) — Portfolio hat 0 eigene Werbekonten |
| Facebook-Seite Kelnora | `[OFFEN: existiert nicht — im Konto gibt es nur eine Seite, für Kvistra]` |
| Consent-Lösung | eigenes `consent.js`, Banner `.cookiebar`, Speicher-Key `cc_consent` |
| Shopify↔Meta-Vertriebskanal | **nicht verbunden** → kein Checkout-/Purchase-Tracking |

> Der Pixel lädt **erst nach „Alles akzeptieren"**. `consent.js` prüft mit `indexOf('META_')<0`,
> ob eine echte ID hinterlegt ist — ein Platzhalter lädt also nie versehentlich. Muster
> beibehalten. `InitiateCheckout` feuert jetzt aus `cart.js` beim Klick auf „Zur Kasse", nicht
> mehr über `a[href*="/cart/"]` (die Kaufknöpfe sind seit 03.08. `<button>`, keine Links).

## 6. Web

| Feld | Wert |
|---|---|
| Domain | `[OFFEN: kelnora.de ist frei und noch nicht gekauft]` |
| Hosting | ⛔ **keines.** Netlify ist am 07.08.2026 gekündigt und das Konto gelöscht — eine Kelnora-Site hat es dort nie gegeben. **Shopify ist das Frontend.** |
| Deploy | ⛔ **entfällt.** `deploy.ps1 -Marke Kelnora` hat kein Ziel mehr. `[OFFEN: ob `website/` als Shopify-Theme neu aufgesetzt wird oder ersatzlos entfällt]` |
| Seitenzahl | 16 HTML (5 Produktseiten · 3 Platzhalter · Start · 6 Rechtstexte · 404) |
| Support-Mailadresse | bnjmn.business0@gmail.com `[OFFEN: `support@kelnora.de` bei IONOS einrichten]` |
| `canonical` / `og:url` | ✅ auf allen 15 Inhaltsseiten gesetzt — **auf `https://kelnora.de/`, das es noch nicht gibt** |
| Externe Verbindungen | ✅ **keine** — Schriften lokal in `fonts/`, Bilder lokal in `img/`, kein Google Fonts, kein alicdn, kein Cloudflare-Beacon |
| Warenkorb | `cart.js`, Speicher `kelnora_cart_v1` — siehe §3 |
| Newsletter | ⛔ **keiner.** Kelnora hatte nie ein `newsletter.js`; Klaviyo ist seit 07.08.2026 gekündigt und gelöscht und kommt auch nicht mehr. `[OFFEN: Shopify bringt eine eigene E-Mail-Funktion mit — ob sie eingerichtet wird, ist nicht entschieden]` |

> 🔴 **`datenschutz.html` (in `website/`) ist aus Ordvik übernommen und nennt Cloudflare
> Analytics, **Klaviyo** und den Meta-Pixel namentlich.** Kelnora setzt davon **keinen** ein,
> und **Klaviyo existiert seit dem 07.08.2026 überhaupt nicht mehr** — eine
> Datenschutzerklärung, die einen Empfänger nennt, an den keine Daten gehen, ist unrichtig.
> Die Datei ist nie veröffentlicht worden, deshalb ist es kein laufender Verstoß.
> ➡️ **Der Text darf so nirgends live gehen.** Wenn Kelnora in Shopify aufgesetzt wird, kommt
> die Datenschutzerklärung ohnehin neu — gegen den dann tatsächlichen Stack. `[USER]`

## 7. Versand & Steuer

| Feld | Wert |
|---|---|
| Versandzonen | **nur Deutschland** — EU- und International-Zone am 2026-07-14 gelöscht |
| Versandtarif | **„Kostenloser Versand", 0,00 €, 10–15 Werktage**, ohne Mindestbestellwert |
| Steuerflag in Shopify | „Steuer erheben: **Nein**" (§ 19 UStG) |
| Inventar-Verfolgung | **AUS** — Produkte bleiben immer kaufbar |
| DSers-Versandoption DE | AliExpress Standard Shipping, ~14 Tage, ~6,79 $, getrackt |

> ⚠️ **Die Inventar-Regel weicht von Ordvik und Sipra ab**, wo sie inzwischen AN steht (Menge 20
> als Notbremse gegen Überverkauf). Bei Kelnora ist sie AUS — das war 2026-07-13 die Reparatur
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
| Impressum | ⚠️ in Shopify gesetzt, Markenname im Text `[OFFEN: nennt vermutlich noch „Mysvik" — nicht gegengeprüft]`. **In `website/` liegt seit 03.08. eine eigene, korrekte Fassung.** |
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
Wortlaut in `50_recht.md` §3. ⚠️ **Steht nur lokal in `website/` — dieser Ordner geht nirgends
mehr live** (Netlify gelöscht 07.08.2026). Beim Aufsetzen in Shopify muss der Block dort neu
angelegt werden.
