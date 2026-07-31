# Shop — Katana-Marke

*Shopify-Setup, Versand, Fulfillment. Stand: 23.07.2026 · noch nichts angelegt.*

---

## Shopify

⬜ **Store noch nicht angelegt.** Erst nach Gate 0 und Gate 1 — es hat keinen Sinn, einen
Shop für eine Marke zu bauen, deren Name noch nicht geprüft und deren Produkt rechtlich
nicht geklärt ist.

**Wenn es soweit ist, aus den Vorprojekten übernehmen:**

| Einstellung | Wert | Warum |
|---|---|---|
| Sprache | Deutsch | |
| Steuern berechnen | **Nein** | § 19 UStG — nirgends „inkl. MwSt." |
| Inventar verfolgen | **Nein** | sonst wird das Produkt bei Lieferantenschwankungen unkaufbar |
| Versandzone | nur Deutschland | EU-weit zieht OSS-Pflichten und länderweise EPR nach sich |
| Versandart | kostenlos, Lieferzeit ehrlich angeben | |

⚠️ **Die Lieferzeit muss überall dieselbe sein** — Produktseite, AGB, Versandseite und
Shopify-Versandprofil. Bei Fokuwa stand sie an vier Stellen und musste jedes Mal
nachgezogen werden.

---

## Website — die Architektur

**Eigene Website, Shopify nur als Kasse.** Entscheidung des Inhabers, 23.07. — dieselbe
Architektur wie bei Fokuwa und Ordvik.

```
Kunde → eigene Website (HTML, Netlify)
      → eigener Warenkorb (JavaScript, localStorage)
      → „Zur Kasse" →
        shop.myshopify.com/cart/clear?return_to=
          /cart/add?id=<VARIANTE>&quantity=<N>&return_to=
            /checkout
```

**Warum:** Der Kunde bleibt bis zur Kasse auf der eigenen Marke — kein fremdes Theme, keine
englischen Reste. Shopify liefert Bezahlung, Bestellverwaltung und Checkout-Rechtssicherheit.

⚠️ **Die Kette beginnt mit `/cart/clear`.** `/cart/add` LEGT DAZU, es ersetzt nicht — und
der Shopify-Korb überlebt in einem Cookie. Ohne das Leeren liegt derselbe Artikel doppelt
in der Kasse, sobald jemand zurückgeht und erneut klickt.

**Nur dieser Ordner geht ins Netz.** Alles andere hier enthält Einkaufspreise und interne
Vermerke — beim Netlify-Deploy wäre das öffentlich abrufbar.

Deploy über `00_FIRMA/50_Skripte/deploy.ps1`, nie per Drag-and-Drop des Markenordners.

**Bausteine, die übernommen werden können:**

| Was | Quelle |
|---|---|
| Eigener Warenkorb mit Kassenkette | `Fokuwa/web/cart.js` |
| Consent-Banner | `Fokuwa/web/consent.js` |
| Galerie-Umschaltung | `Fokuwa/web/app.js` |

Der Warenkorb ist erprobt und enthält mehrere teuer gelernte Details: Bereinigung toter
Varianten, Verhalten bei gesperrtem Browser-Speicher, Kassenkette über `return_to`.
**Nicht neu bauen.**

---

## Fulfillment

⬜ Offen.

**DSers:** Der Gratisplan erlaubt **drei verbundene Stores**. Aktuell belegt von
Mysvik (`pnucva-jn`), Ordvik (`jn0udw-04`) und Sipra (`syashr-qp`).

**Also: Erst kurz vor dem Launch verbinden**, und vorher entscheiden, welcher Store
weichen soll. Vorsicht dabei — wird ein Shopify-Store eingefroren oder gekündigt, bevor
er in DSers entfernt wurde, hängt er dort fest und lässt sich nicht mehr rauswerfen.
Genau das ist mit `marlo-ordna` passiert.

**Reihenfolge: erst in DSers entfernen, dann den Store schließen.**

---

## Zahlungen

⬜ Offen. Shopify Payments und PayPal brauchen Identitätsprüfung und Bankverbindung —
das macht der Inhaber selbst.

⚠️ **Auszahlungsverzögerung einplanen.** Bei neuen Konten zahlt Shopify verzögert aus,
die Ware muss aber sofort bezahlt werden. Es muss immer Geld für die Vorfinanzierung
liegen bleiben.
