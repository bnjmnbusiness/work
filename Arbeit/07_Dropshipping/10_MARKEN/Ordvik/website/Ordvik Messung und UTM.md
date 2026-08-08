# ORDVIK — Messung und UTM (Schritt 1)
*Stand 04.08.2026 · Ziel: ab heute Baseline, ab Umbau UTM bis in die Bestellung, immer consent-sauber*

---

## Was dieser Schritt kann — und was nicht

**Heute (statische Seite):** UTM-Parameter und Click-IDs werden beim ersten Seitenaufruf gesichert (sessionStorage, First-Touch), Pixel-Events laufen consent-abhängig.
**Noch nicht:** UTM bis in die Shopify-Bestellung — die Permalink-Kette (`/cart/add?id=…`) strippt alle Query-Parameter. Das löst erst der Storefront-Cart im Umbau (Stub unten, Aufgabe für Claude).
**Niemals:** Messung vor Einwilligung. consent.js bleibt die einzige Consent-Schicht — sie darf weder verschwinden noch umgangen werden.

---

## 1 · Einbau: `ordvik-utm.js`

Den folgenden Code als Datei `ordvik-utm.js` ins Webroot legen und auf **allen 17 Seiten** direkt vor `</body>` einbinden — **nach** consent.js:

```html
<script src="/ordvik-utm.js" defer></script>
```

```js
/* ordvik-utm.js — UTM & Click-IDs sichern, consent-abhängig
   Regel 1: Ohne Marketing-Einwilligung passiert nichts.
   Regel 2: First-Touch gewinnt — einmal gesetzt, nie überschrieben. */
(function () {
  // ⚠️ DIESE EINE ZEILE an consent.js anpassen:
  // Trage hier den Key ein, in dem consent.js die Marketing-Einwilligung speichert.
  var CONSENT_KEY = 'HIER-KEY-AUS-CONSENT-JS-EINTRAGEN'; // [OFFEN]

  function hasMarketingConsent() {
    try {
      var v = localStorage.getItem(CONSENT_KEY);
      return v === 'ja' || v === 'true' || (v && v.indexOf('marketing') !== -1);
    } catch (e) { return false; }
  }
  if (!hasMarketingConsent()) return;

  // Schon gesichert (First-Touch)? Dann fertig.
  var STORE_KEY = 'ordvik_attr';
  try { if (sessionStorage.getItem(STORE_KEY)) return; } catch (e) { return; }

  var params = new URLSearchParams(location.search);
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
              'fbclid', 'ttclid', 'gclid'];
  var found = {};
  var any = false;
  KEYS.forEach(function (k) {
    var v = params.get(k);
    if (v) { found[k] = v; any = true; }
  });
  if (!any) return; // Nichts zu sichern — kein Kampagnen-Aufruf.

  var payload = {
    t: new Date().toISOString(),
    landing: location.pathname,
    referrer: document.referrer || ''
  };
  Object.keys(found).forEach(function (k) { payload[k] = found[k]; });

  try { sessionStorage.setItem(STORE_KEY, JSON.stringify(payload)); } catch (e) {}
})();
```

**Einwilligung nachträglich erteilt?** Wenn consent.js die Einwilligung erst nach dem Laden setzt (Klick im Banner), muss es danach einmal `location.reload()` auslösen oder das Skript erneut aufrufen — siehe Checkliste unten. Falls consent.js statt localStorage ein Event feuert, sag mir Bescheid, dann passe ich den Hook an. **[OFFEN: Key-Name aus consent.js eintragen]**

---

## 2 · Übergabe an die Bestellung (Umbau, Aufgabe für Claude)

Sobald der Storefront-Cart steht, wandern die gesicherten Werte als **Cart-Attribute** in die Bestellung (`cartCreate` / `attributes` → erscheinen als Order-Attribute in Shopify):

```js
// Beim Erstellen des Carts (Storefront API):
var raw = sessionStorage.getItem('ordvik_attr');
var attrs = [];
if (raw) {
  var data = JSON.parse(raw);
  Object.keys(data).forEach(function (k) {
    attrs.push({ key: 'ordvik_' + k, value: String(data[k]) });
  });
}
// attrs in cartCreate({ input: { attributes: attrs, lines: [...] } }) übergeben.
```

Damit wird das Ads-Signal („≥ 5 UTM-zugeordnete Käufe") überhaupt erst messbar.

---

## 3 · Messplan: Events und Werkzeuge

| Ebene | Was | Werkzeug | Status |
|---|---|---|---|
| Seite | PageView | Meta Pixel 2475060593004232 (nach Consent) | prüfen, s. Checkliste |
| Seite | ViewContent (Produktseiten) | Meta Pixel | prüfen |
| Seite | AddToCart (Klick auf Kauf-Button) | Meta Pixel: `fbq('track','AddToCart')` im Klick-Handler der Kaufkette | einbauen |
| Seite | UTM/Click-IDs | `ordvik-utm.js` (oben) | einbauen |
| Kasse | InitiateCheckout, Purchase | Shopify ↔ Meta (Conversions API über die Meta-App) | prüfen |
| Kasse | UTM → Order-Attribute | Storefront-Cart | kommt mit Umbau |
| E-Mail | Klaviyo (Yq2ub6) | läuft | nichts zu tun |
| TikTok | TikTok Pixel | — | SPÄTER (Phase D, vor erstem TikTok-Push) |
| Baseline | Bestellungen/Tag, Sessions | Shopify-Berichte + Netlify-Logs | ab heute notieren |

---

## 4 · Deine Checkliste (Reihenfolge, ~30 Minuten)

1. `ordvik-utm.js` hochladen, auf allen 17 Seiten eingebunden, **Consent-Key eingetragen** (aus consent.js abgelesen).
2. **Test:** Seite mit `?utm_source=check&utm_medium=test&utm_campaign=aufbau` aufrufen → ohne Einwilligung: nichts im Session Storage (F12 → Application → Session Storage). Mit Einwilligung: Eintrag `ordvik_attr` vorhanden, `utm_source: check` steht drin.
3. **First-Touch-Test:** danach Seite mit `?utm_source=zweiter` aufrufen → Wert bleibt `check`.
4. **Meta Pixel:** Browser-Extension „Meta Pixel Helper" → ordvik.de aufrufen → Pixel 2475060593004232 feuert **erst nach** Einwilligung.
5. **Meta Events Manager** (business.facebook.com → Datenquellen → Pixel → Test-Events): PageView sichtbar; auf Produktseite ViewContent; Klick auf Kauf-Button → AddToCart.
6. **Shopify:** Meta-App/Kanal öffnen → Datenweitergabe auf „Maximal" (CAPI) → Test-Event InitiateCheckout/Purchase erscheint, sobald ein echter Testkauf läuft (kommt in Phase B mit der Selbstbestellung).
7. **Baseline-Notiz:** Heute: 0 Bestellungen, ___ Sessions/Tag (Netlify Analytics oder Server-Logs). In den Vault, nicht in diese Datei.

---

## 5 · Rechtlicher Rahmen (kurz)

- Click-IDs (`fbclid`, `ttclid`, `gclid`) und UTM-Speicherung = Marketing → nur nach Einwilligung (TDDDG § 25, DSGVO).
- sessionStorage statt Cookies gewählt: keine Serverübertragung, löscht sich mit dem Tab.
- In der Datenschutzerklärung muss die Messung mit Meta Pixel + Kampagnen-Messung beschrieben sein — **[OFFEN: prüfen, ob der Meta-Pixel-Eintrag in der Datenschutzerklärung die CAPI-Übertragung nennt; sonst nachziehen]**.
