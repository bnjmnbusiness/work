# KONTENREGISTER — jeder Account genau einmal

*Stand: 2026-08-16 · Zweck: jede Zugangs-, Kosten- und Kündigungsfrage in unter 30 Sekunden.*

**⚠️ Keine Passwörter in dieser Datei.** Empfehlung: **Bitwarden** (kostenlos). Hier steht nur der Eintragsname.
**Regel:** Jedes Datum in diesem Register wird zusätzlich eine Zeile in `02_FRISTEN.md`.

🔴 **Eine aufgegebene Marke kündigt keinen Store und kein Konto.** Die Zeilen unten bleiben
deshalb stehen, auch wenn die Marke nicht mehr existiert — sie kosten Geld, bis sie beendet sind.

---

## Shopify-Stores

| Store | Handle | Plan | Kosten regulär | Aktionspreis bis | Status |
|---|---|---|---|---|---|
| **Fokuwa** — die laufende Marke | `w1yc0q-6q` | Basic | ~36 €/Mon. | 2026-10-14 | 🟢 **live**, Passwortschutz aus, Domain `fokuwa.de` |
| Store einer aufgegebenen Marke | `pnucva-jn` | Basic | ~36 €/Mon. | 2026-10-14 | ⚠️ **Marke aufgegeben** — läuft der Store noch? `[USER]` |
| Store einer aufgegebenen Marke | `kvistra` | Basic | ~36 €/Mon. | 2026-10-14 | ⚠️ **Marke aufgegeben** — läuft der Store noch? `[USER]` |
| Store einer aufgegebenen Marke | `ordna-store` | Basic | ~36 €/Mon. | 2026-10-14 | ⚠️ **Marke aufgegeben** — läuft der Store noch? `[USER]` |
| ~~Ur-Store~~ | `marlo-ordna` / `idgfpn-54` | Advanced (gekündigt) | 384 €/Mon. | — | 🔴 **eingefroren** |

> 🔴 **Vor dem 14.10.2026 klären, welche dieser Stores noch abgerechnet werden.** Ab dann kostet
> jeder aktive Store rund **36 €/Monat** statt 1 €. Eine ältere Notiz nennt für einen der Stores
> **Advanced (384 €/Monat)** — unklar, ob damit der eingefrorene Ur-Store oder `ordna-store`
> gemeint war. **Im Shopify-Konto nachsehen, nicht in der Doku.**
>
> ⚠️ **Der eingefrorene Store wird nicht reaktiviert.** Er blockiert außerdem einen DSers-Slot (siehe unten).

## Zahlungen

| Store | Shopify Payments | Auszahlungskonto |
|---|---|---|
| **`w1yc0q-6q`** (laufend) | 🟢 aktiv — Shop verkauft | N26 ****6946 (EUR) |
| `ordna-store` | 🟢 war aktiv — „Zahlungen werden akzeptiert" (im Admin geprüft 19.07.) | N26 ****6946 (EUR) |
| `pnucva-jn` · `kvistra` | 🔴 „Setup abschließen" | — |

PayPal Business: 🔴 „Setup unvollständig".

## Meta / Werbung

| Element | Wert | Status |
|---|---|---|
| Business-Portfolio | **`1760415518470831`**, Konto `bnjmn.business0` | 🟢 aktiv, am 15.08.2026 im Konto gemessen |
| ⛔ alte Portfolio-ID | `1391439959572545` | leitet auf das aktive Portfolio um — **nicht mehr verwenden** |
| Werbekonto | **`1059216810416062`** — trägt weiterhin den Namen „Ordvik" | 🟢 **das einzige Werbekonto im Portfolio.** Es existiert und funktioniert; der Name stammt aus einer aufgegebenen Marke. Umbenennen oder neu anlegen ist eine offene Entscheidung `[USER]` |
| Datensatz / Pixel | **`2475060593004232`** | 🟢 **der einzige im Portfolio**, am 16.08.2026 unter Datenquellen → Datensätze nachgezählt. Meta Pixel + Conversions API, empfängt Events. Unter dem Namen Ordvik angelegt — die Marke ist aufgegeben, der Datensatz besteht. ⚠️ Für die laufende Marke ist **keiner** angelegt |
| ⛔ toter Pixel | `1695156551761856` | 🔴 **nicht wiederbeleben** |
| Facebook-Seite im Portfolio | **Fokuwa** `61593237397220` | 🟢 am 16.08.2026 ins Portfolio geholt. Die Seiten der aufgegebenen Marken wurden am selben Tag entfernt — im Portfolio liegt jetzt **nur noch diese eine** |
| Shopify↔Meta-Vertriebskanal | `[OFFEN: für den laufenden Store prüfen]` | 🟡 |

## Fulfillment

| Dienst | Status |
|---|---|
| DSers | Free-Plan, **3 Store-Slots** — belegt durch `pnucva-jn`, `kvistra` und den **toten** `idgfpn-54` |
| → Folge | Der eingefrorene Store lässt sich nicht entfernen: DSers meldet den Disconnect als erfolgreich, kann die Token-Rücknahme auf dem eingefrorenen Shopify-Store aber nicht abschließen. Zweimal sauber versucht |
| → Lösung | DSers-Support bitten, `idgfpn-54` zwangsweise zu entfernen → **[USER]** |
| ⚠️ Beide belegten Slots gehören aufgegebenen Marken | Verbindungen prüfen und lösen, damit der Slot für den laufenden Store frei wird → **[USER]** |
| AliExpress-Konto in DSers | 🔴 nicht verbunden → keine Auto-Bestellung, bis dahin manuell fulfillen |
| Preis-Auto-Update | 🟢 „Nichts tun" — **muss so bleiben**, sonst überschreibt DSers die Verkaufspreise |

## Domains & Hosting

| Element | Status |
|---|---|
| ~~Netlify~~ | 🔴 **beendet 07.08.2026** — gekündigt, Konto gelöscht. Kein Hosting-Vertrag mehr, **Shopify ist das Frontend** |
| **fokuwa.de + .com** | 🟢 bei IONOS — trägt den laufenden Shop |

⛔ Für die aufgegebenen Marken wurde **keine** Domain gekauft. Es gibt dort nichts zu kündigen
und nichts umzustellen.

## Beendete Konten

| Dienst | Wofür | Beendet |
|---|---|---|
| **Netlify** | Hosting der selbstgebauten Websites | **07.08.2026** gekündigt, Konto gelöscht |
| **Klaviyo** | E-Mail-Marketing / Newsletter | **07.08.2026** gekündigt, Konto gelöscht |

⛔ Beide Dienste **existieren nicht mehr**. Nicht als „später vielleicht" führen, nicht in
Rechtstexten als Empfänger nennen, nicht neu anlegen.
✅ **Ersatz für Klaviyo steht:** E-Mail läuft über **Shopify Messaging** (im laufenden Store
installiert, Automatisierungen aktiv). Kein zweites Werkzeug nötig, keine zusätzlichen Kosten.

## Zugänge
**Passwort-Manager:** `[OFFEN: Bitwarden einrichten]` — danach hier je Zeile den Eintragsnamen ergänzen.
**Zwei-Faktor-Authentifizierung:** `[OFFEN: je Dienst dokumentieren, welche Methode]`

> Ohne Passwort-Manager und ohne dokumentierte 2FA-Methode ist der Verlust eines Handys
> gleichbedeutend mit dem Verlust der Shops. Das ist das größte unversicherte Risiko im Projekt.
