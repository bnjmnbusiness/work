# FAKTEN — Kvistra

*Stand: 2026-07-23 · Einzige Wahrheit für IDs, Preise und Handles · Bei Widerspruch gewinnt diese Datei*

> ⚠️ **NICHT AM LIVE-SYSTEM GEPRÜFT.** Alle Angaben stammen aus der Root-`CLAUDE.md`
> (Dokumentationsstand 2026-07-22), aus `00_FIRMA\`-Dateien (Stand 2026-07-19) und aus den
> Dateien in `website\`. **Keine ID, kein Preis und keine Einstellung wurde in Shopify, im
> Events-Manager, bei Netlify oder in DSers nachgesehen.** Vor dem Livegang jede Angabe am
> Original verifizieren — Quellenrangfolge in
> `..\..\00_FIRMA\30_Vorlagen\00_ORDNER-STANDARD.md` §5. Bis dahin ist diese Datei die beste
> verfügbare, aber keine bestätigte Wahrheit.

> **Formatregeln:** Preise als `dd,dd €` · IDs nackt ohne Trennzeichen · Unbekanntes als
> `[OFFEN: was genau fehlt]` — nie leer lassen, nie schätzen. Diese Datei bleibt unter 200 Zeilen.

---

## 1. Store

| Feld | Wert |
|---|---|
| Shopify-Handle | **`kvistra`** |
| Admin-URL | `admin.shopify.com/store/kvistra` |
| Produkt-JSON | `kvistra.myshopify.com/admin/products/<id>.json` |
| Anzeigename im Shop | Kvistra |
| Frühere Handles | `h9181x-jv` (bis 2026-07-14) · `lunalocks-store` — beide leiten weiter |
| Früherer Markenname | LunaLocks / LUNALOCKS, umbenannt am 2026-07-13 wegen Markenkonflikt |
| Passwortschutz | **an** („Opening soon") — Shop ist nicht verkaufsfähig |
| Verbundene Vertriebskanäle | Onlineshop · **Facebook & Instagram (verbunden)** · `[OFFEN: die Doku spricht von „4 Kanälen", benennt aber nur diese]` |
| Währung / Zeitzone / Einheiten | `[OFFEN: nie dokumentiert]` |
| Sprachen | `[OFFEN: nie dokumentiert — bei den Schwestermarken war Englisch die technische Standardsprache]` |
| Rechnungsnummern-Präfix | `KVI` |

> ⚠️ **Widerspruch in der Doku:** Der DSers-Abschnitt der Root-`CLAUDE.md` (Stand 2026-07-15)
> führt den Store dort weiter unter dem alten Handle `h9181x-jv`. Die Umbenennung betraf nur
> die Shopify-Seite. Wie DSers ihn heute führt, ist `[OFFEN: in DSers nachsehen]`.

> Plan, Monatspreis und Aktionsfrist → `..\..\00_FIRMA\03_KONTENREGISTER.md`
> (dort: Basic, regulär ~36,00 € im Monat, Aktionspreis bis 2026-10-14).

## 2. Produkte

Drei echte Produkte, jedes mit **genau einer Shopify-Variante**. Farbe läuft beim Kissenbezug
als **Warenkorb-Eigenschaft**, nicht als echte Variante — Begründung in `30_shop.md`. Kurz:
Die Kaufbuttons stehen auf einer eigenen Website, die die Eigenschaft im Cart-Link mitgeben
kann; echte Varianten hätten pro Farbe eine ID und damit sechs Bruchstellen statt einer.

| Produkt | Auswahl | Produkt-ID | Varianten-ID | VK | Lieferanten-Item |
|---|---|---|---|---|---|
| Heatless Curls Set | keine (Einzelvariante „Default Title") | 15605446607188 | **56438491218260** | 34,95 € | 1005010653434379 (Var. „Brown with cap") |
| Satin-Kissenbezug 2er-Set | Farbe (6) als Warenkorb-Eigenschaft | 15612605825364 | **56460949160276** | 19,95 € | 1005011874091578 |
| Satin-Scrunchie-Set (5 Stück) | keine (Set, Direktkauf) | 15612686926164 | **56461465649492** | 12,95 € | 1005006826658183 (DSers-Variante **B-5PCS**) |

**Farbwerte Kissenbezug:** Rosé · Weinrot · Champagner · Weiß · Dunkelgrau · Schwarz.

**Handles:** Kissenbezug `kvistra-satin-kissenbezug-2er-set-glatt-kuhlend-furs-haar`
(aus dem JSON-LD der PDP) · Curls-Set und Scrunchie-Set `[OFFEN: nie dokumentiert]`.

**Shopify-Titel:** in der Doku nur gekürzt überliefert („Kvistra Heatless Curls Set …",
„Kvistra Satin-Kissenbezug – 2er-Set …", „Kvistra Satin-Scrunchie-Set – 5 Stück …").
`[OFFEN: Volltitel am Produkt-JSON ablesen]`

Dokumentierte Produkteinstellungen aller drei (Stand 2026-07-15, **nicht nachgeprüft**):
`taxable:false` · Inventar **nicht** verfolgt (immer kaufbar) · je 6 Bilder auf dem
Shopify-CDN · aktiv und veröffentlicht · deutsche Beschreibung · kein Vergleichspreis.
Beim Curls-Set zusätzlich Gewicht 0,3 kg (gesetzt bei der Reparatur am 2026-07-13).

> ⚠️ **Diese IDs sind schon einmal gestorben.** Am 2026-07-13 hat ein DSers-Push das Curls-Set
> überschrieben: acht neue Varianten, neue IDs, Preise auf Einkaufsniveau. Jeder Kauf-Button
> zeigte danach ins Leere. Deshalb §3 mit der vollständigen Fundstellenliste — wer IDs
> tauscht, arbeitet sie ab, statt zu suchen.

> Einkaufspreise, Kalkulation und Specs → `20_produkte.md`

## 3. Cart-Links

```
Curls-Set, 1 Set    https://kvistra.myshopify.com/cart/56438491218260:1
Curls-Set, Duo      https://kvistra.myshopify.com/cart/56438491218260:2?discount=LUNADUO
Scrunchie-Set       https://kvistra.myshopify.com/cart/56461465649492:1
Kissenbezug         https://kvistra.myshopify.com/cart/add?id=56460949160276&quantity=1&properties[Farbe]=<Wert>
```

Der Farbwert wird im Seiten-JS mit `encodeURIComponent` kodiert; ohne Farbwahl bleibt der
Kaufbutton bewusst inaktiv (`.btn.soon`, Text „Bitte Farbe wählen").

**Fundstellen von IDs** — Abarbeitungsliste, wenn sich eine ID ändert:

| ID | steht in |
|---|---|
| 56438491218260 | `website\heatless-curls.html` Z. 26 (JSON-LD), Z. 75 (Kaufbutton), Z. 202 (Buybar), Z. 215 (`const VAR`) |
| 56460949160276 | `website\satin-kissenbezug.html` Z. 214 (`const VAR`) — der Link entsteht erst beim Klick, Z. 221 |
| 56461465649492 | `website\scrunchie-set.html` Z. 26 (JSON-LD), Z. 63 (Kaufbutton), Z. 191 (Buybar) |
| 3605610142948985 | `website\consent.js` Z. 6 |

> ⚠️ Das JSON-LD des Kissenbezugs zeigt als `offers.url` auf die **Produktseite**, die beiden
> anderen PDPs zeigen auf den **Cart-Link**. Uneinheitlich, aber beides zulässig — vereinheitlichen,
> wenn ohnehin an den Dateien gearbeitet wird.

## 4. Rabatte

| Code | Wirkung | Bedingung | aktiv seit |
|---|---|---|---|
| `LUNADUO` | 14,00 € Bestellrabatt | Mindestartikelmenge 2 | 2026-07-13 |

Beworben wird der Code **nur** auf `heatless-curls.html` (Duo-Umschalter, „2 für 55,90 € –
spar 14 €"). Kissenbezug und Scrunchie-Set haben keinen Rabatt.

> Der Code trägt noch den alten Markennamen. Das ist Absicht, nicht Schlamperei — Begründung
> in `CLAUDE.md`. `KUSCHELDUO` gehört zu **Mysvik** und hat hier nichts zu suchen.

## 5. Tracking

| Feld | Wert |
|---|---|
| Meta-Pixel-ID | **3605610142948985** (Datensatz „Kvistra", angelegt 2026-07-14) |
| CAPI | laut Doku aktiviert |
| TikTok-Pixel-ID | `[OFFEN: Platzhalter TIKTOK_PIXEL_ID in consent.js Z. 6]` |
| Meta-Business-Portfolio | 1391439959572545 — Name `[OFFEN: „Zänker E-Commerce" oder „Zänker Brands"? Doku widerspricht sich]` |
| Werbekonto | `act=1354361946786269` (privat) — Portfolio hat 0 eigene Werbekonten |
| Facebook-Seite | Asset 1165105800025918 ⚠️ Seitenname evtl. als „Kvsitra" vertippt |
| Shopify↔Meta-Vertriebskanal | **verbunden** — als einzige Marke des Hauses |
| Consent-Lösung | eigenes Banner aus `website\consent.js` (`.cookiebar`), Pixel laden erst nach „Alles akzeptieren", Entscheidung in `localStorage['cc_consent']` |
| Event bei Kauf-Klick | `InitiateCheckout` auf jedem `a[href*="/cart/"]` |

> ⚠️ **Der Pixel feuert derzeit nirgends.** `website\` war nie bei Netlify — ohne Deploy gibt
> es keine Seite, auf der `consent.js` läuft. Die Meta-Verbindung im Store trackt nur, was im
> Shopify-Checkout passiert, und der ist passwortgeschützt.

## 6. Web

| Feld | Wert |
|---|---|
| Domain | `[OFFEN: kvistra.de nicht gekauft]` |
| Netlify-Site | `[OFFEN: existiert nicht — Netlify listet nur „ordvik"]` |
| Deploy-Ordner | **`10_MARKEN\Kvistra\website\`** — nur dieser, nie der Markenordner |
| Support-Mailadresse | bnjmn.business0@gmail.com |
| Fehlende Meta-Tags | `og:url` und `canonical` fehlen in allen vier HTML-Dateien (sinnvoll erst nach Domainkauf) |

## 7. Versand & Steuer

| Feld | Wert |
|---|---|
| Versandzonen | **nur Deutschland** — die EU-Zone wurde am 2026-07-14 gelöscht |
| Versandtarif | **„Kostenloser Versand", 0,00 €, 10–15 Werktage** (einziger Tarif) |
| Steuerflag je Produkt | „Steuer erheben: **Nein**" (§ 19 UStG) |
| Preisauszeichnung | Endpreise, **nie** „inkl. MwSt." |
| Inventar-Verfolgung | **aus** — Produkte bleiben immer kaufbar |
| Versandart beim Lieferanten | AliExpress Standard Shipping, ~14 Tage, getrackt, ~6,79 USD (DSers, Stand 2026-07-15) |

> Die Inventar-Verfolgung ist bewusst aus. Sie war der Hebel, über den der DSers-Push am
> 13.07. Varianten unverkäuflich gemacht hat (Restbestände von 2 und 3 Stück). Ohne
> Verfolgung kann ein Sync die Kaufbarkeit nicht mehr kippen. Preis: kein Überverkaufsschutz —
> tragbar, weil der Lieferant vierstellige Stückzahlen führt.

> ⚠️ Die EU-Zone war kurzzeitig aktiv. Sie zieht OSS-Pflichten ab 10.000 € Umsatz sowie
> GPSR- und Verpackungspflichten je Land nach sich. Nicht wieder anlegen.

## 8. Rechtstexte

Master-Stand 2026-07-13 · **in die Shopify-Richtlinien eingefügt und veröffentlicht am
2026-07-13** · vom Inhaber freigegeben am `[OFFEN]`

| Richtlinie | Stand |
|---|---|
| Impressum | ✅ gesetzt |
| Kontaktinformationen | ✅ gesetzt |
| Versandbedingungen | ✅ gesetzt |
| Widerrufsrecht | ✅ gesetzt — 14 Tage, Musterformular, Wertverlust-Klausel; das freiwillige 30-Tage-Recht wurde am 2026-07-13 entfernt und per Server-Reload geprüft |
| AGB | ✅ gesetzt — §§ 1–10 mit Kleinunternehmer-Klausel bei § 3; Shopifys AGB-Automatik bewusst **nicht** verwendet (US-Recht) |
| Datenschutzerklärung | ⚠️ nur Shopifys **Automatik** — nennt die eingesetzten Pixel nicht |
| `website\recht\` | ⬜ existiert nicht; die Website verlinkt auf die Shopify-Richtlinien |

Da der Master seit dem Ausrollen nicht geändert wurde, besteht aus Versionssicht kein
Handlungsbedarf. Inhaltlich schon — siehe `50_recht.md`.

Policy-Links, in allen vier HTML-Dateien identisch, jeweils unter `kvistra.myshopify.com`:
`/policies/legal-notice` · `/privacy-policy` · `/terms-of-service` · `/refund-policy` ·
`/shipping-policy` · `/contact-information`.

## 9. Offene Nachweise ⚠️

Diese Angaben fehlen. Sie blockieren **Werbeaussagen und die Kalkulation**, nicht den Shopaufbau:

| Was | Status | Blockiert |
|---|---|---|
| Exakter EK des Curls-Sets | `[OFFEN: Doku nennt nur ~4,00–6,00 €]` | belastbaren Deckungsbeitrag |
| Lieferanten-Versandkosten in Euro | `[OFFEN: nur ~6,79 USD aus DSers, unklar ob je Bestellung oder je Artikel]` | jede CPA-Grenze |
| Materialangaben (Satinart, Faserzusammensetzung) | `[OFFEN: nur Lieferantenangabe, nicht schriftlich bestätigt]` | Materialaussagen auf der PDP |
| Maße Kissenbezug am Muster geprüft | `[OFFEN: ca. 50 × 75 cm ist Lieferantenangabe]` | Passform-Aussage, Retourenquote |
| Formale Markenprüfung „Kvistra" | `[OFFEN: nie durchgeführt]` | Domain- und Logo-Investitionen |
