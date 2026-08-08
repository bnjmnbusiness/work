# KONTENREGISTER — jeder Account genau einmal

*Stand: 2026-07-19 · Zweck: jede Zugangs-, Kosten- und Kündigungsfrage in unter 30 Sekunden.*

**⚠️ Keine Passwörter in dieser Datei.** Empfehlung: **Bitwarden** (kostenlos). Hier steht nur der Eintragsname.
**Regel:** Jedes Datum in diesem Register wird zusätzlich eine Zeile in `02_FRISTEN.md`.

---

## Shopify-Stores

| Store | Marke | Handle | Plan | Kosten regulär | Aktionspreis bis | Status |
|---|---|---|---|---|---|---|
| Mysvik | Mysvik | `pnucva-jn` | Basic | ~36 €/Mon. | 2026-10-14 | 🟢 aktiv, Passwortschutz an |
| Kvistra | Kvistra | `kvistra` | Basic | ~36 €/Mon. | 2026-10-14 | 🟢 aktiv, Passwortschutz an |
| Ordvik | Ordvik | `ordna-store` | **Basic** ✓ | 36 €/Mon. | 2026-10-14 | 🟢 aktiv, Passwortschutz an |
| Fokuwa | Fokuwa | `w1yc0q-6q` | `[OFFEN]` | `[OFFEN]` | `[OFFEN]` | 🟢 aktiv |
| ~~MARLO·ORDNA~~ | — | `marlo-ordna` / `idgfpn-54` | Advanced (gekündigt) | 384 €/Mon. | — | 🔴 **eingefroren** |

> ⚠️ **Plan-Prüfung ist dringend:** In der alten Doku steht, ein ORDNA-Store liefe auf
> **Advanced (384 €/Monat regulär)**. Unklar ist, ob das den eingefrorenen Alt-Store oder
> `ordna-store` betrifft. **Vor dem 14.10.2026 klären** — sonst werden aus 1 € plötzlich 384 €.
>
> ⚠️ **Der eingefrorene Store nicht reaktivieren.** Er blockiert außerdem einen DSers-Slot (siehe unten).

## Zahlungen

| Store | Shopify Payments | Auszahlungskonto |
|---|---|---|
| **Ordvik** | 🟢 **aktiv** — „Zahlungen werden akzeptiert" (im Admin geprüft 19.07.) | N26 ****6946 (EUR) |
| Mysvik | 🔴 „Setup abschließen" | — |
| Kvistra | 🔴 „Setup abschließen" | — |
| Fokuwa | `[OFFEN]` | — |

PayPal Business: 🔴 „Setup unvollständig" bei allen.

> ⚠️ **Ordvik hängt trotz aktiver Zahlung:** Shopify verlangt die **Geschäftsadresse**, bevor
> der Shop eröffnet werden kann („Um deinen Shop zu eröffnen, zu verkaufen und bezahlt zu werden…").
> Der Pflicht-Dialog versperrt auch die Onlineshop-Einstellungen — deshalb lässt sich der
> Passwortschutz vermutlich erst danach abschalten. **[USER]**, Formular im Abrechnungsablauf.

## Meta / Werbung

| Element | Wert | Status |
|---|---|---|
| Business-Portfolio | ID `1391439959572545` | 🟢 konsolidiert (vorher 3 Portfolios) |
| Portfolio-Name | ⚠️ `[OFFEN: „Zänker E-Commerce" oder „Zänker Brands"? Doku widerspricht sich — im Business Manager nachsehen]` | |
| Werbekonto | `act=1354361946786269` (privat) | ⚠️ Portfolio hat **0 eigene Werbekonten** → Kampagnen derzeit nicht anlegbar |
| Pixel Kvistra | `3605610142948985` | 🟢 |
| Pixel Mysvik | `1266409428757505` | 🟢 |
| Pixel Ordvik | `1695156551761856` | 🟢 |
| Pixel Lyftra | — | 🔴 existiert nicht |
| Facebook-Seiten | nur eine (Kvistra) | ⚠️ Name evtl. mit Tippfehler „Kvsitra" → prüfen. Ohne Seite je Marke keine Anzeigen |
| Shopify↔Meta-Vertriebskanal | nur Kvistra verbunden | 🟡 |

## Fulfillment

| Dienst | Status |
|---|---|
| DSers | Free-Plan, **3 Store-Slots** — belegt durch: `pnucva-jn`, `kvistra` und den **toten** `idgfpn-54` |
| → Folge | **`ordna-store` ist gar nicht verbunden.** Der eingefrorene Store lässt sich nicht entfernen (DSers kann die Token-Rücknahme auf dem eingefrorenen Shopify-Store nicht abschließen; zweimal sauber versucht) |
| → Lösung | DSers-Support bitten, `idgfpn-54` zwangsweise zu entfernen → **[USER]** |
| AliExpress-Konto in DSers | 🔴 nicht verbunden → keine Auto-Bestellung, bis dahin manuell fulfillen |
| Preis-Auto-Update | 🟢 „Nichts tun" — **muss so bleiben**, sonst überschreibt DSers die Verkaufspreise |

## Domains & Hosting

| Element | Status |
|---|---|
| ~~Netlify~~ | 🔴 **beendet 07.08.2026** — gekündigt, Konto gelöscht. Kein Hosting-Vertrag mehr, **Shopify ist das Frontend** |
| ordvik.de / mysvik.de / kvistra.de / lyftra.de | 🔴 nicht gekauft |
| fokuwa.de + .com | 🟢 bei IONOS (gehört zu Fokuwa) |

`[OFFEN: wohin ordvik.de jetzt zeigt — DNS auf den Shopify-Store umstellen]`

## Beendete Konten

| Dienst | Wofür | Beendet |
|---|---|---|
| **Netlify** | Hosting der selbstgebauten Websites | **07.08.2026** gekündigt, Konto gelöscht |
| **Klaviyo** | E-Mail-Marketing / Newsletter | **07.08.2026** gekündigt, Konto gelöscht |

⛔ Beide Dienste **existieren nicht mehr**. Nicht als „später vielleicht" führen, nicht in
Rechtstexten als Empfänger nennen, nicht neu anlegen.
`[OFFEN: ob und womit ein Newsletter ersetzt wird — Shopify Email wäre möglich, ist aber nicht entschieden]`

## Zugänge
**Passwort-Manager:** `[OFFEN: Bitwarden einrichten]` — danach hier je Zeile den Eintragsnamen ergänzen.
**Zwei-Faktor-Authentifizierung:** `[OFFEN: je Dienst dokumentieren, welche Methode]`

> Ohne Passwort-Manager und ohne dokumentierte 2FA-Methode ist der Verlust eines Handys
> gleichbedeutend mit dem Verlust der Shops. Das ist das größte unversicherte Risiko im Projekt.
