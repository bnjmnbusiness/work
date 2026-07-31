# Bauplan — Website und Shop

**Marke:** Katana-Regenschirm (Arbeitstitel), Ordner `C:\Users\Burpe\Desktop\Arbeit\07_Dropshipping\10_MARKEN\_NEU_Katana\`
**Zielordner der Site:** `…\_NEU_Katana\website\` — heute leer, enthält nur ein leeres `img\`.
**Vorlage:** `C:\Users\Burpe\Desktop\Arbeit\07_Dropshipping\Fokuwa\web\` — **nur lesen**, nie bearbeiten (Anweisung in der Wurzel-`CLAUDE.md`).
**Stand der Prüfung:** Alle Zeilenangaben unten habe ich selbst am Code nachgesehen, sofern nicht ausdrücklich „ungeprüft" steht. Wo Kartierung und Gegenleser sich widersprachen, gilt der am Code belegte Wert.

---

## 1. Was übernommen wird

| Datei (Ziel: `…\_NEU_Katana\website\`) | Quelle | Nötige Änderung |
|---|---|---|
| `cart.js` | `Fokuwa\web\cart.js` (330 Z.) | Shop-Handle, Produktliste, Speicher-Key, 3 Bezeichner umbenennen. Vollständige Liste in Abschnitt 2. |
| `consent.js` | `Fokuwa\web\consent.js` (167 Z.) | **Pixel-ID zwingend austauschen oder leeren** — dort steht Fokuwas echte ID `1250952237031910` (Z. 26). Key, 3 Bezeichner, Bannertext, Doku-Pfade. |
| `app.js` | `Fokuwa\web\app.js` (65 Z.) | Enthält keine Marken- oder Shopwerte. Nur `document.getElementById('wuerfel')` (Z. 18–23) umbenennen oder streichen. Die Klasse `.gerastet` (Z. 21) ist toter Code — als Selektor kommt sie in `brand.css` nicht vor. |
| `brand.css` | `Fokuwa\web\brand.css` (657 Z.) | Als Struktur übernehmen, Farbwelt komplett neu. Details in Abschnitt 3. |
| `index.html` | `Fokuwa\web\index.html` | Sektionsplan in Abschnitt 4. Ein Produkt statt vier. |
| `katana-regenschirm.html` | `Fokuwa\web\fokus-wuerfel.html` | Die PDP. Sektionsplan in Abschnitt 4. |
| `impressum.html`, `datenschutz.html`, `agb.html`, `widerruf.html`, `versand.html`, `kontakt.html` | gleichnamige Fokuwa-Dateien | Gerüst übernehmen, Inhalte aus dem Rechtstext-Master (Abschnitt 5). Fokuwa legt die Rechtstexte **flach** ab, nicht in `recht/` wie `00_FIRMA\30_Vorlagen\00_ORDNER-STANDARD.md` Z. 102 es vorsieht. Entscheide dich einmal und zieh alle Links mit. |
| `fonts/*.woff2` + Lizenzdatei | Muster: `Fokuwa\web\fonts\manrope-latin.woff2` (24,8 KB) + `manrope-latin-ext.woff2` (15,1 KB) + `OFL.txt` | Drei eigene Familien, selbst subgesetzt. Siehe Abschnitt 3.4. |
| `favicon.svg`, `apple-touch-icon.png` | Fokuwa | Neu gestalten. |
| `img/` | — | Eigene Fotos. `og-katana.jpg` in 1200×630. |
| **Neu, hat Fokuwa nicht** | — | `robots.txt`, `sitemap.xml`, `404.html`. Beide Endungen (.txt/.xml) sind deploy-tauglich. |

**Nicht übernehmen:** `challenge.html` (Content-Köder ohne Entsprechung bei einem Regenschirm). Diese Datei ist außerdem die einzige der zwölf Fokuwa-Seiten ohne den `js`-Klassensetter — Beleg dafür, dass du jede Seite einzeln prüfen musst.

**Nicht in `website/` legen:** alles andere aus dem Markenordner. `00_FAKTEN.md`, `01_TODO.md`, `20_produkte.md`, `30_shop.md`, `50_recht.md`, `namensrecherche.md`, `_recherche-*.md`, `CLAUDE.md`, der ganze `assets\`-Ordner. Grund und Absicherung: Abschnitt 6.

---

## 2. Warenkorb und Kassenkette

### 2.1 Was der Warenkorb tut

Der Kunde sammelt auf der eigenen Domain (localStorage), sieht eine Schublade, und wird erst beim „Zur Kasse" zu Shopify geschickt — direkt in den Checkout, **nicht** auf Shopifys Warenkorbseite.

Einbindung am Seitenende **jeder** Seite, auch der Rechtstexte, in dieser Reihenfolge:

```html
<script src="consent.js" defer></script>
<script src="cart.js" defer></script>
<script src="app.js" defer></script>
```

`consent.js` definiert die Track-Funktion, `cart.js` ruft sie auf. Harte Abhängigkeit besteht nicht — `cart.js:166` prüft erst zum Klickzeitpunkt und kapselt in `try/catch`.

### 2.2 Die Kassenkette, wörtlich (`cart.js:170–188`)

```js
  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var ziel = '/checkout';
    for (var i = items.length - 1; i >= 0; i--) {
      ziel = '/cart/add?id=' + encodeURIComponent(items[i].v) +
             '&quantity=' + items[i].q +
             (items[i].f ? '&properties[Farbe]=' + encodeURIComponent(items[i].f) : '') +
             '&return_to=' + encodeURIComponent(ziel);
    }
    return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
  }

  function zurKasse() {
    var url = kasseUrl();
    if (!url) return;
    melden('InitiateCheckout', { value: summe(), currency: 'EUR', num_items: anzahl() });
    location.href = url;
  }
```

Die URL wird **von hinten** gebaut: Startwert `/checkout`, die Schleife läuft rückwärts und wickelt jede Position als äußere Schicht darum. Beim Aufruf läuft es vorwärts ab: `/cart/clear` → `/cart/add` Artikel 1 → `/cart/add` Artikel 2 → `/checkout`.

Warum nicht Shopifys Kurzlink `/cart/id:menge`: der landet **immer** auf Shopifys Warenkorbseite — fremdes Theme, teils englische Texte.
Warum `/cart/clear` zwingend zuerst: `/cart/add` legt dazu, es ersetzt nicht, und Shopifys Korb überlebt in einem Cookie. Ohne das Leeren liegt der Artikel doppelt im Checkout, wenn der Kunde zurückspringt und nochmal klickt.

`InitiateCheckout` wird **vor** `location.href` gemeldet, damit das Ereignis noch im laufenden Dokument abgeht.

### 2.3 Anpassungsliste `cart.js`

| Zeile | Aktuell | Für Katana |
|---|---|---|
| 30 | `var SHOP = 'https://w1yc0q-6q.myshopify.com';` | Katana-Store-Handle, kein Schrägstrich am Ende |
| 31 | `var KEY = 'fokuwa_cart_v1';` | `'katana_cart_v1'` |
| 35–40 | 4 Fokuwa-Produkte | Ein Eintrag. Schlüssel = **Shopify-Varianten-ID als String**, dazu `name`, `sku`, `preis` (Zahl, Punkt), `url` (Dateiname der PDP) |
| 33–34 (Kommentar) | „ALLE drei Stellen anfassen" | Regel wörtlich behalten: Preis ändern = Produktseiten **und** `cart.js` **und** Shopify |
| 49–55 | `var FARBEN = { … };` leer | Nur füllen, wenn es eine echte Auswahl gibt: `{'<VarID>': ['Schwarz','Rot']}` — **zusammen** mit dem `fieldset` im HTML |
| 163, 166 | `window.fokuwaTrack` | `window.katanaTrack` |
| 177 | `'&properties[Farbe]='` | Nur ändern, wenn die Achse anders heißt |
| 199–201, 222, 242, 271, 279 | Beschriftungen der Schublade | Ton der Marke. Z. 271 (`Endpreis, keine Umsatzsteuer (§ 19 UStG) · kostenloser Versand · 14 Tage Widerruf`) inhaltlich gegen die Rechtstexte prüfen — der Satz ist § 19-konform formuliert, „inkl. MwSt." steht nirgends |
| 328, 329 | `window.FokuwaCart` | `window.KatanaCart` |
| 1, 10, 25 (Kopfkommentare) | „Fokuwa", „fokuwa.de" | Namen anpassen, **Begründungen wörtlich stehen lassen** |

**Anpassungsliste `consent.js`**

| Zeile | Aktuell | Für Katana |
|---|---|---|
| 26 | `var META_PIXEL = '1250952237031910';` | Katana-ID **oder leerer String**. Fokuwas ID stehen zu lassen wäre ein echter Datenfehler |
| 27 | `var TIKTOK_PIXEL = '';` | leer lassen |
| 29 | `var SCHLUESSEL = 'fokuwa_consent';` | `'katana_consent'` |
| 42, 66 | `window.fokuwaConsent` | `window.katanaConsent` |
| **99 und 106** | `window.fokuwaTrack` | `window.katanaTrack` — **beide** Stellen. 99 definiert, **106 ruft auf** |
| 4, 13–19 (Kommentar) | Verweise auf Fokuwa-Doku | Auf Katana-Pfade. Die Reihenfolge-Anweisung Z. 11–19 wörtlich übernehmen |
| 132–141 | Bannertext, „Einverstanden" / „Nur das Nötige" | Ton anpassen. Beide Knöpfe gleichwertig gestalten, keine Dark Patterns |

**Die Umbenennung ist der wahrscheinlichste stille Fehler.** `fokuwaTrack` steht funktional an **drei** Stellen: `cart.js:166`, `consent.js:99`, `consent.js:106` (dazu Kommentare in `cart.js:163` und `consent.js:4`). Wer nur 99 umbenennt, definiert `katanaTrack` und ruft `fokuwaTrack` auf → TypeError in `laden()`, ViewContent fällt aus. Das fällt erst auf, wenn eine Pixel-ID eingetragen wird.

### 2.4 HTML-Hooks, die der Code voraussetzt

| Hook | Wo gelesen | Was passiert, wenn er fehlt |
|---|---|---|
| `<header class="kopf" id="kopf">` mit `<nav>` darin | `cart.js:217` (Klasse + nav), `app.js:10` (ID) | Der Warenkorb-Knopf wird **still** nicht eingehängt. Kein Fehler, keine Meldung — der Kunde kommt nach dem Schließen nie wieder an den Korb |
| Jeder Kauf-Button als `<a href="https://<shop>.myshopify.com/cart/<VAR>:1" data-cart-add="<VAR>" data-kauf>` | `cart.js:311–320` | Kein `<button>` verwenden. Das `href` ist der Fallback (siehe unten) |
| `id="kaufknopf"` **genau einmal** je Seite, am obersten Knopf | `app.js:47–58` | Ohne das erscheint die mobile Kaufleiste nie oder dauerhaft |
| `id="kaufleiste"` | `app.js:47` | dito |
| `.galerie` > `.haupt img` + `.thumbs button` mit `data-gross`/`data-alt` | `app.js:29–43` | Thumbs tot |
| `.art` (Kicker-Zeile im Kaufpanel) | `consent.js:107` | `document.title` wird als `content_name` gemeldet — funktioniert, ist unsauber. Achtung: `.art` ist in CSS als `.panel .art` definiert, wird aber **global** gesucht |
| `[data-kauf]` an mindestens einem Element der PDP | `consent.js:105` | Kein ViewContent |
| `.fuss .links` | `consent.js:58` | Der Link „Cookie-Einstellungen" fehlt |
| `datenschutz.html` im selben Verzeichnis | `consent.js:136` | Banner-Link zeigt ins Leere |

### 2.5 Die Stellen, die man nicht wegkürzen darf

**Stiller Ausfallpfad — die wichtigste Falle.** `cart.js:134`:
```js
  function hinzufuegen(variante, knopf) {
    if (!PRODUKTE[variante]) return;
```
Steht eine Varianten-ID im HTML, aber nicht in `PRODUKTE`, bricht das Ablegen kommentarlos ab. Dann greift der Fallback in Z. 311–320 und schickt den Kunden **stillschweigend auf die Shopify-Warenkorbseite**. Kein Fehler, keine Konsolenmeldung. Beim Abnehmen also prüfen, dass die Schublade wirklich aufgeht.

```js
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(b.getAttribute('data-cart-add'), b);
      /* Ging beim Ablegen etwas schief und der Korb ist trotzdem leer, darf der
         Kunde nicht vor einer leeren Schublade stehen: dann greift der normale
         Link des Knopfes auf den Shopify-Warenkorb. Kaufen geht immer. */
      if (!lesen().length && b.getAttribute('href')) location.href = b.getAttribute('href');
    });
```

**Tote Varianten und Farben aus altem Speicher werfen** — `saeubern()`, `cart.js:71–84`, läuft beim Lesen (89) und beim Schreiben (97). Verhindert, dass ein Korb aus der Zeit vor einer Sortimentsänderung eine tote ID an Shopify schickt.

**Gesperrter localStorage macht den Shop nicht kaputt** — `cart.js:96–106`: `speicher` (Arbeitsspeicher) wird **vor** dem `localStorage.setItem` gesetzt, `speicherGeht` merkt sich das Scheitern, und die Schublade sagt es dem Kunden (`cart.js:274–277`, `.cartnote.warn`).

**AddToCart erst melden, wenn wirklich etwas drin liegt** — `cart.js:147`. Sonst optimiert Meta auf Ereignisse, die es nie gab.

**Zweiter Tab zieht mit** — `cart.js:304–309`, `storage`-Listener.

**Bedienbarkeit der Schublade** — Escape schließt (212–214), Fokus wandert beim Öffnen auf den Schließen-Knopf (290) und kommt zurück (286/297), `body.style.overflow` sperrt Hintergrund-Scrollen (288/295), `role="dialog" aria-modal="true"` (199).

**Farbwahl aus dem umgebenden Abschnitt** — `cart.js:116–131`. Eine Seite hat drei Kauf-Knöpfe, aber nur eine Farbwahl. Rückfall auf `FARBEN[variante][0]`, damit keine Bestellung ohne Farbe durchgeht — das heißt aber auch: ist das `fieldset` vergessen oder ohne JS ausgeblendet, wandert **kommentarlos die erste Farbe** in die Bestellung.

### 2.6 Was für eine Ein-Produkt-Marke fehlt (Entscheidung nötig)

Die Datei ist für einen Katalog gebaut. Bei einem Produkt kostet die Schublade einen Klick und bringt wenig. Konkret fehlt:

1. **Direktkauf.** Es gibt kein `data-cart-buy`. Jeder `[data-cart-add]`-Klick öffnet die Schublade. Ergänzung: zweites Attribut, das ablegt und sofort `zurKasse()` ruft.
2. **Mengenwahl vor dem Ablegen.** `cart.js:141` legt fest `q: 1` ab, es gibt kein `data-menge`. Bei einem Produkt ist die Menge der einzige Upsell.
3. **Rabattcode in der Kette.** `kasseUrl()` kennt keinen `discount`-Parameter (kein Treffer für „discount"/„rabatt" in der Datei). Empfehlung: **automatischer Shopify-Rabatt** (Mengenstaffel ohne Code) — dann bleibt der Code unverändert.
4. **Staffelpreis-Anzeige.** `summe()` (112–114) rechnet stur Einzelpreis × Menge. Greift im Checkout ein Mengenrabatt, zeigt die Schublade **mehr** als der Kunde zahlt. Entweder Staffel nachbauen oder einen Hinweis unter die Summe setzen.
5. **Leer-Zustand ist eine Sackgasse.** `cart.js:242`: „Noch nichts drin." ohne Link. Bei einem Produkt gehört dort ein Weg zur PDP hin.
6. **Kein Entfernen-Knopf.** `menge()` löscht erst bei `q < 1` — bei Menge 4 viermal Minus.
7. **Keine Mengenobergrenze.** `q` wächst unbegrenzt. Ohne Lagerverfolgung in Shopify kann jemand 99 Schirme bestellen.
8. **`properties[Farbe]` ist fest verdrahtet** (Z. 177). Zwei Achsen oder ein anderer Name verlangen einen Umbau von `FARBEN`, `gewaehlteFarbe()`, `kasseUrl()`, der Anzeige (252) und `saeubern()` (81).
9. **Kein `Purchase`.** Gemeldet werden `AddToCart` (149), `InitiateCheckout` (186), `ViewContent` (`consent.js:106`), dazu `PageView` (`consent.js:82`) und bei TikTok `ttq.page()` (94). Der Kauf passiert auf Shopify — dafür braucht es den Meta-Vertriebskanal im Store (User-Schritt).
10. **Währung hart.** `'EUR'` in `cart.js:149/186` und `consent.js:108`, `' €'` in `cart.js:42`.

**Alternative, die im Haus bereits läuft:** `10_MARKEN\Ordvik\website\cart.js` liest die Farbe nicht über `input[name="farbe"]:checked`, sondern über ein Attribut `data-cart-farbe`, das das Picker-Skript auf den Kauf-Knopf schreibt. Fokuwas Radio-Weg ist im Repo nicht in Benutzung — er war in `timer-box-klein.html` eingebaut und wurde entfernt, weil Weiß nicht lieferbar war (Kommentar `cart.js:50–54`). Wenn Katana eine Auswahlachse braucht, ist Ordviks Weg der erprobte. Ordvik zeigt zusätzlich ein Produktbild in der Schublade; Fokuwa nicht. *(Ordvik-Details aus der Gegenlesung übernommen, von mir nicht selbst nachgelesen — ungeprüft.)*

---

## 3. CSS-Architektur

### 3.1 Custom Properties für Katana

Rollen von Fokuwa behalten, Namen und Werte tauschen. Kontrastwerte sind nachgerechnet (WCAG 2.1, sRGB).

| Token | Wert | Rolle | ersetzt bei Fokuwa |
|---|---|---|---|
| `--tinte` | `#0A0A0A` | Haupttext, dunkle Vollfläche, Button-Fläche, Fokusrahmen | `--tanne` (27 CSS-Treffer) |
| `--sumi` | `#141414` | zweite dunkle Ebene: Fußzeile, Cookiebar, `:active` | `--dunkel` |
| `--papier` | `#F7F5F2` | Seitenhintergrund, Kaufleiste, Warenkorb-Panel, **Textfarbe auf Dunkel** | `--papier` (#FBFAF7) |
| `--papier-2` | **Vorschlag `#EFEBE6`** | zweite helle Stufe: Bildfeld, Galerie-Hintergrund, heller Button auf Dunkel | `--creme` — **siehe Warnung unten** |
| `--siegel` | `#C8102E` | Rot **als Fläche**: Markenpunkt, Button-Hover, Balken, Badge. Auch als Schrift/Fokusrahmen auf Papier zulässig (5,41:1) | `--gold` + `--gold-tief` |
| `--siegel-hell` | `#FF4438` | **ausschließlich Text auf Dunkel** (5,78:1 auf Tinte, 5,38:1 auf Sumi). Nie als `background` | — (neu) |
| `--tinte-weich` | **Vorschlag `#616161`** | Sekundärtext auf hellem Grund (5,69:1 auf Papier). Meistgenutzte Farbe der Vorlage: 29 CSS + 16 HTML-Inline-Treffer | `--tanne-weich` |
| `--papier-weich` | **Vorschlag `#9A9A9A`** | gedämpfter Text **auf Dunkel** (7,04:1 auf Tinte) | `--salbei` |
| `--linie` | `rgba(10,10,10,.14)` | Haarlinie auf hell | `--linie` |
| `--linie-hell` | `rgba(247,245,242,.20)` | Haarlinie auf dunkel | `--linie-hell` |
| `--t-xs … --t-display` | `.8125 / .9375 / 1.0625 / 1.375 / 2.75 / 5 rem` | sechs Typo-Stufen, an einer Stelle geregelt | unverändert |
| `--s-2 … --s-7` | `.75 / 1 / 1.5 / 2 / 3 / 4.5 rem` | Abstände | unverändert |
| ~~`--s-8`, `--s-9`~~ | — | **streichen**, 0 Treffer in CSS und HTML | — |
| `--breite` | `1180px` | Inhaltsbreite | unverändert |
| `--radius` | Entscheidung (siehe unten) | einziger Radius-Token | `3px` |
| `--ease` | `cubic-bezier(.2,.7,.3,1)` | | unverändert |
| `--f-display` | `"Zen Old Mincho", Georgia, "Times New Roman", serif` | h1/h2/h3, `.merksatz`, `.preis-zahl` | neu |
| `--f-text` | `"Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` | `body` | neu |
| `--f-mono` | `"IBM Plex Mono", ui-monospace, SFMono-Regular, Consolas, monospace` | `.art`, Specs-`<dt>`, `.ci-pr`, `.cartsum`, Labels | neu |

Der einzige `:root`-Override steht in `@media (max-width:860px)` und ändert nur `--t-display`, `--t-hl`, `--t-md`. Diese Konvention beibehalten.

**Warnung `--creme`:** Fokuwa benutzt `#F3F1EB` in **zwei** Rollen — Textfarbe auf Dunkel *und* helle Fläche. Bei Katana trennst du das: Text auf Dunkel wird `--papier`, Flächen werden `--papier-2`. Jede der ~20 `--creme`-Fundstellen einzeln entscheiden. Ohne die zweite helle Stufe verschwinden `.bildfeld` und `.galerie .haupt` im Seitengrund.

**Warnung Inline-Styles:** 16 Fokuwa-HTML-Stellen benutzen `var(--tanne-weich)`, 16 `var(--t-sm)` direkt im `style`-Attribut. Wenn du Token umbenennst, musst du das HTML mitziehen — sonst fällt der Inline-Style still auf „ungültig" zurück.

### 3.2 Harte Werte, die kein Token sind

`--radius: 0` allein macht die Marke **nicht** eckig. Diese drei Stellen sind hart kodiert:

- `brand.css:111` — `:focus-visible { border-radius: 2px }`
- `brand.css:234` — `.farbwahl span { border-radius: 3px }`
- `brand.css:549` — `.cartcount { border-radius: 999px }` (die runde Zählerplakette; hier ist rund vermutlich gewollt)

Ebenfalls hart: **`brand.css:559` — `.cartveil { background: rgba(27, 32, 28, .38); }`**. Das ist Fokuwas Grünton. Wer nur die Variablen umschreibt, behält ein grünstichiges Overlay über der Katana-Schublade. Ersetzen durch `rgba(10, 10, 10, .38)`.

### 3.3 Zu kopierende CSS-Blöcke (exakte Grenzen)

| Block | Zeilen in `Fokuwa\web\brand.css` | Anmerkung |
|---|---|---|
| Warenkorb (`.cartbtn` … reduced-motion) | **533–638** | Bei 637 abzuschneiden lässt die Media-Query unbalanciert. Der Block benutzt `--tanne`, `--tanne-weich`, `--creme`, `--linie`, `--papier`, `--gold-tief` — **nicht** `--gold`, **nicht** `--dunkel` |
| Cookie-Banner | **456–479** | benutzt `--dunkel`, `--creme`, `--tanne`, `--gold`, `--linie-hell`, `--breite` |
| Schaltflächen `.btn` | **167–182** | **Ohne diesen Block ist der Kasse-Knopf unstilisiert** — `cart.js:278` erzeugt ihn als `class="btn cartgo"`, und `.cartgo` (634) setzt nur Breite und Rand |
| `.kopf nav` | **160–162** | die Flex-Reihe, in die `cart.js` den Warenkorb-Knopf einsortiert |
| Farbwahl `.farbwahl` | 228–240 | nur nötig, wenn es eine Auswahl gibt |

### 3.4 Schriften

Muster von Fokuwa (`brand.css:8–26`): eine Familie, zwei `@font-face`-Blöcke, aufgeteilt nach `unicode-range` in latin und latin-ext, Pfad relativ, `font-display: swap`, kein Google-Fonts-Aufruf.

```css
@font-face{
  font-family:"Zen Old Mincho"; font-style:normal; font-weight:400; font-display:swap;
  src:url("fonts/zenoldmincho-400-latin.woff2") format("woff2");
  unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,
                U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD;
}
```

Vier Punkte:

1. **`unicode-range` spart keine Bytes**, es verhindert nur den Download. Zen Old Mincho ist eine japanische Familie mit tausenden CJK-Glyphen. Die Datei muss **echt subgesetzt** werden (pyftsubset/glyphhanger, latin + latin-ext). Messlatte: Fokuwas beide Dateien zusammen 40 KB.
2. **Schnitte begrenzen.** Realistisch: Zen Old Mincho 400 + 600, Inter 400 + 600, IBM Plex Mono 400. Deutsche Texte brauchen latin-ext praktisch nicht — ä/ö/ü/ß liegen in latin.
3. **Ob Zen Old Mincho und IBM Plex Mono als Variable Fonts vorliegen: ungeprüft.** Vor dem Bauen die Dateien ansehen, sonst stimmt die `font-weight`-Angabe nicht.
4. **Nur zwei `<link rel="preload">`** (Display + Text). Mono lädt per `swap` nach — drei Preloads nehmen dem Hero-Bild die Bandbreite.
5. **Kein CDN.** Alles unter `website/fonts/`, Lizenzdatei danebenlegen. `.ttf`/`.otf` sind nicht deploybar (Abschnitt 6).

### 3.5 Komponentenliste

**Layout:** `.wrap` (`min(100% - 2.5rem, var(--breite))`, unter 560 px `calc(100% - 1.75rem)`) · `.takt-eng` / `.takt-normal` / `.takt-bruch` (drei Abstandsgrößen, mehr nicht) · `.voll` (randabfallend, **`width:100%` statt `100vw`** — `100vw` zählt die Scrollleiste mit) · `.auf-tinte` (bei Fokuwa `.auf-gruen`, 8× in CSS und 5 HTML-Dateien — umbenennen, „grün" wäre irreführend) · `.block-a` (7fr/4fr) · `.block-b` (5fr/5fr) · `.schmal-rechts` (max 34ch) · `.schritte` > `.schritt`.
`.eins` ist **tot** (0 HTML-Treffer) — nicht mitschleppen.

**Kopf/Fuß:** `.kopf` (+ `.fest`) · `.marke` (Markenpunkt als `::after`-Kreis, 6 px, `--siegel`) · `.nur-desktop` · `.fuss` > `.zeile` / `.links` / `.recht`.

**Kaufkopf:** `.kaufkopf` (Grid 7fr/5fr) · `.panel` · `.art` · `.nutzen` · `.preis` > `.preis-zahl` + `.preis-neben` · `.lieferzeile` · `.zusage` · `.zahlarten`.

**Galerie:** `.galerie` > `.haupt img` + `.thumbs button[aria-current]` + `figcaption.bildnote`. Ohne JS: `html:not(.js) .galerie .thumbs button { pointer-events: none }` + Thumbs auf 140 px, Bilder liegen sichtbar untereinander.

**Inhalt:** `.regal` > `.ware` · `.plist` (bei Fokuwa der **Cross-Sell auf den PDPs**, nicht die Startseite) · `.daten` (`<dl>`, Grid `12rem 1fr`) · `.sicherheit` (GPSR, gleiche `<dl>`-Idiomatik auf Papier) · `.einsatz` · `.gegen` · `.faq` (`<details>`) · `.klaerung` · `.abschluss` (`.preis-zahl`, `.strich`, `.wann`) · `.zeichnung` (Inline-SVG, erbt `currentColor`) · `.notiz` / `.sig` · `.absender` · `.recht-seite` / `.recht-nav` / `.anschrift` / `.stand`.

**Von JS erzeugt, im HTML nicht vorhanden:** `.cookiebar*` (aus `consent.js`), `.cartbtn`/`.cartcount`/`.cartwrap`/`.cartveil`/`.cartpanel`/`.cartx`/`.cartlist`/`.cartleer`/`.cartitem`/`.ci-txt`/`.ci-var`/`.ci-pr`/`.ci-qty`/`.cartsum`/`.cartnote`/`.cartgo` (aus `cart.js`). Wer diese Klassennamen umbenennt, muss das JS mitziehen.

**Fehlt komplett:** Formularbausteine. `brand.css` enthält kein `input[type=text|email]`, `textarea`, `select` oder `form`. Wenn Katana Newsletter oder Kontaktformular braucht: Vorlage in `10_MARKEN\Ordvik\website\brand.css` (`.nlband`, `.nlrow input[type=email]`, `.nlcheck`, `.nlmsg`) — dort ist auch dokumentiert, dass `flex:1 1 220px` in der Spalte zur *Höhe* wird. *(Ordvik-Klassen aus der Kartierung übernommen — ungeprüft.)*

### 3.6 Globale Grundregeln, die man beim Kopieren verliert

- `[id] { scroll-margin-top: 5.5rem }` (Z. 69) — ohne das verschwindet jeder Ankerpunkt unter dem Sticky-Kopf.
- `body { overflow-x: hidden; overflow-x: clip }` mit Begründung Z. 87–89: `hidden` macht den Body zum Scroll-Container und hebelt `position:sticky` aus. Achtung: `cart.js:288` setzt bei offener Schublade `body.style.overflow='hidden'` und hebt genau das auf.
- `p { max-width: 62ch }` plus Gegenregel `.fuss .recht { max-width: none }` (Z. 437).
- `font-variant-numeric: tabular-nums` auf `.zahl, .preis-zahl, .daten dd, .zeit` (Z. 116).
- `text-wrap: balance/pretty`, `hanging-punctuation`.

### 3.7 Breakpoints

Desktop-first, 15 `max-width`-Abfragen auf 7 Breiten (1000/900/860/720/700/620/560), dazu genau eine `min-width` (Z. 94). **Konvention: die Media-Query steht direkt hinter der Grundregel des Bausteins**, nicht gesammelt am Ende. Ordvik hat das anders gemacht und drei dokumentierte Kaskadenfehler.

| Breite | was passiert |
|---|---|
| 1000 | `.regal` 4 → 2 Spalten |
| 900 | `.kaufkopf`, `.block-a/-b` einspaltig; `.kaufleiste { display: flex }` |
| min 901 | hebt `body:has(.kaufleiste){padding-bottom}` wieder auf |
| 860 | `:root`-Override der drei großen Typo-Stufen; `.schritte` einspaltig |
| 720 | `.nur-desktop { display: none }` |
| 700 | `.gegen` einspaltig; Cookiebar-Knöpfe volle Breite |
| 620 | `.daten`, `.sicherheit` einspaltig |
| 560 | `.wrap` schmaler; `.regal` und `.plist` einspaltig |

### 3.8 Bewegung

**CSS-Animation mit `both`, niemals Klassenwechsel per JS.** Der Kommentar in `brand.css:256–274` begründet es: die frühere Fassung setzte die Schräglage per CSS fest und ließ `app.js` die Klasse nachreichen — blieb das aus, stand die Zeichnung **dauerhaft** schief. Mit `animation … both` ist die Ruhelage der Endzustand: Fehlerfall = Normalfall.

```css
@media (prefers-reduced-motion: no-preference) {
  .js .kippt { animation: einrasten .48s var(--ease) both; }
  @keyframes einrasten { from { transform: rotate(-11deg); } to { transform: none; } }
}
```

Dazu global `@media (prefers-reduced-motion: reduce) { *{animation:none!important;transition:none!important} }` (Z. 71–74) und ein eigener Reduced-Motion-Block für die Cart-Übergänge (636–638).

**Nicht übernehmen:** Ordviks/Kvistras `.rise`-Muster (`opacity:0` als Startzustand, `.in` per JS nachgereicht). Fällt das JS aus, sind ganze Abschnitte dauerhaft unsichtbar.

### 3.9 Kontrast — wo die Markenfarben brechen

| Kombination | Verhältnis | Normaltext 4,5:1 | Großtext/UI 3:1 |
|---|---|---|---|
| Papier auf Tinte | 18,2:1 | ja | ja |
| Papier auf Sumi | 16,9:1 | ja | ja |
| Siegelrot auf Papier | 5,41:1 | ja | ja |
| Papier auf Siegelrot | 5,41:1 | ja | ja |
| **Tinte auf Siegelrot** | **3,37:1** | **nein** | knapp |
| **Siegelrot auf Tinte** | **3,37:1** | **nein** | knapp |
| Rot-Hell auf Tinte | 5,78:1 | ja | ja |
| Rot-Hell auf Sumi | 5,38:1 | ja | ja |
| **Rot-Hell auf Papier** | **3,15:1** | **nein** | grenzwertig |
| `#616161` auf Papier | 5,69:1 | ja | ja |
| `#9A9A9A` auf Tinte | 7,04:1 | ja | ja |

**Die drei Stellen, an denen Fokuwa dunkle Schrift auf den Akzent setzt** — Gold trägt das, Siegelrot nicht. Überall `color: var(--papier)` verwenden:
- `brand.css:176` `.btn:hover { background: var(--gold); color: var(--dunkel) }`
- `brand.css:182` `.auf-gruen .btn:hover { … }`
- `brand.css:476` `.cookiebar button:hover { … }`

**Kleingedrucktes auf Dunkel bleibt Grau, nie Rot.** Betrifft `.fuss` (428), `.fuss .recht` in 13 px (437 — dort steht der § 19-Satz), `.fuss .links a` (432), `.schritt p` (350), `.daten dt` (360), `.bildnote` in `.auf-gruen` (254). Wenn dort unbedingt Rot stehen soll: `--siegel-hell`, dafür ist der Ton reserviert.

**Fokusrahmen und rote Schrift auf Papier** — hier ist Katana besser dran als Fokuwa (5,41 statt 2,50), **aber nur mit Siegelrot**. Betroffen: `.klaerung .offen` (454), `.ci-txt a:hover` (599), `.cartnote.warn` border-left (631), `.farbwahl input:focus-visible + span` (240), `.galerie .thumbs button:focus-visible` (293).

**Rot als Fläche = immer `--siegel`.** `--siegel-hell` als `background` ist per Markenregel verboten, unabhängig vom Messwert. Und: eine großflächige rote Sektion widerspricht der Idee „Rot ist das Siegel" — der randabfallende Bruch gehört auf Tinte/Sumi, das Rot bleibt der eine Punkt darin.

**Text nie über Foto.** Fokuwa umgeht das komplett. Übernehmen. Verlaufsschleier über Bildern sind sonst nur so gut wie ihre hellste Stelle, und das misst niemand nach.

### 3.10 Zwei Leisten am unteren Rand

`.cookiebar` (`z-index:90`), `.kaufleiste` (`z-index:60`), `.cartwrap` (`z-index:90`). Auf dem Handy verdeckt das Cookie-Banner den einzigen sichtbaren CTA, und `body:has(.kaufleiste){padding-bottom:4.75rem}` reserviert nur für die Kaufleiste Platz. Zwischen Cookiebar und Warenkorb-Schublade entscheidet allein die DOM-Reihenfolge, wer oben liegt. **Das ist eine Entwurfsentscheidung, keine Kosmetik** — Vorschlag: Cookiebar auf `z-index: 95`, Schublade auf `100`, Kaufleiste unterhalb, und `body:has(.cookiebar)` zusätzlichen Abstand geben.

**Mobile Kaufleiste, empfohlene Mischform** (Fokuwas UX + Fehlertoleranz):
```css
.kaufleiste { position: fixed; inset: auto 0 0 0; z-index: 60; display: none;
  transform: translateY(110%); visibility: hidden;
  transition: transform .3s var(--ease), visibility .3s;
  padding: .7rem 1rem calc(.7rem + env(safe-area-inset-bottom)); }
.kaufleiste.sichtbar { transform: none; visibility: visible; }
@media (max-width: 900px) { .kaufleiste { display: flex; } }
/* Ohne JS bliebe die Leiste sonst für immer weg */
html:not(.js) .kaufleiste { transform: none; visibility: visible; }
```

---

## 4. Seiten und Sektionen

### 4.1 Dateiliste

`index.html` · `katana-regenschirm.html` (Dateiname = Produktname, kein `produkt.html`) · `impressum.html` · `datenschutz.html` · `agb.html` · `widerruf.html` · `versand.html` · `kontakt.html` · `brand.css` · `app.js` · `cart.js` · `consent.js` · `favicon.svg` · `apple-touch-icon.png` · `fonts/` · `img/` · `robots.txt` · `sitemap.xml` · `404.html`.

### 4.2 PDP-Sektionsplan

| # | Sektion | Zweck | Markup |
|---|---|---|---|
| — | Header | Marke links, Preis-Anker rechts (springt auf `#kaufen`) | `<header class="kopf" id="kopf"><div class="wrap"><a class="marke">…</a><nav>…</nav></div></header>` |
| A | Kaufkopf | Bild + Kaufpanel | `.kaufkopf` > `figure.galerie` + `div.panel` |
| A2 | **Klärung** | „Darf ich den so durch die Stadt tragen? Ist das eine Waffe?" — direkt hinter den Kaufkopf, vor die Story | `<section class="wrap takt-eng">` mit `.klaerung`. Drei der vier Fokuwa-PDPs haben an dieser Stelle so einen Block |
| B | Das Problem | ein Absatz, daneben ein Randsatz | `.block-a` |
| C–E | Der Farbumschlag | die **eine** dunkle Fläche der Seite, randabfallend | `<section class="voll auf-tinte">` umschließt C, D und E |
| C | Zeichnung | Inline-SVG, erbt `currentColor` | `<div class="zeichnung"><svg>…</svg></div>` + `p.bildnote` |
| D | Bedienung | enge Textspalte + 3 Schritte | `.schmal-rechts` + `.schritte` |
| E | Datenblatt | dichte Fakten, danach Ehrlichkeits-Fußnote | `dl.daten` > `div` > `dt` + `dd` |
| F | Situationen | konkrete Einsatzfälle. **Überschrift und Anzahl abgleichen** — bei Fokuwa steht „Drei Situationen" über vier `li` | `ul.einsatz` |
| G | Zwischen-CTA | zweiter Kaufknopf | `section.wrap.takt-eng` > `p` + `a.btn` |
| H | Gegenüberstellung | ehrlicher Vergleich, inklusive Nachteil beim eigenen Produkt | `.gegen` |
| I | Absender | wer verkauft, mit Anschrift | `.absender` |
| J | FAQ | stärkster Einwand zuerst, erstes Element `open` | `.faq` > `<details>` |
| K | Abschluss | ruhigster Screen: Preis groß, Strich, Konditionen, Knopf | `section#kaufen` > `.abschluss` |
| L | **Was im Paket ist** | ersetzt den Cross-Sell, den es bei einem Produkt nicht gibt | freie Sektion |
| M | GPSR | Produktsicherheit, siehe Abschnitt 5 | `.sicherheit` > `h2` + `dl` |
| — | Footer | | `footer.fuss` |
| — | Mobile Buybar | | `div.kaufleiste#kaufleiste` |
| — | JSON-LD | Product-Schema, **ohne Rating** | `<script type="application/ld+json">` vor den Skript-Tags |
| — | Skripte | consent → cart → app, alle `defer` | am Ende |

**Fehler der Vorlage, den du nicht übernimmst:** Bei Fokuwa schließt `</main>` in Z. 268, danach folgen Cross-Sell, GPSR und Footer **außerhalb**. GPSR ist Seiteninhalt und gehört in `main`; nur `footer` gehört raus.

**Zweiter Fehler:** `brand.css:195–199` enthält
```css
@media (max-width: 900px) {
  .kaufkopf { display: flex; flex-direction: column; gap: var(--s-5); }
  .kaufkopf .panel { order: 1; }
  .kaufkopf .bild  { order: 2; }   /* trifft nichts */
}
```
`class="bild"` kommt in keiner PDP vor (nur einmal in `index.html:101`, außerhalb des Kaufkopfs). Alle vier PDPs benutzen `<figure class="galerie">`. Die Regel greift nie, mobil steht das Bild oben. Entscheide bewusst: Bild zuerst (dann die tote Regel löschen) oder Panel zuerst (dann `.kaufkopf .galerie { order: 2 }` schreiben).

**Kaufpanel:**
```html
<div class="panel">
  <span class="art">Katana-Regenschirm · SKU</span>
  <h1>Ein Satz, der das Produkt erklärt.</h1>
  <p class="nutzen">Zwei Sätze, was passiert, wenn man es benutzt.</p>
  <div class="preis">
    <span class="preis-zahl">44,95&nbsp;€</span>
    <span class="preis-neben">Endpreis. Kleinunternehmer nach § 19 UStG, keine Umsatzsteuer.</span>
  </div>
  <a class="btn breit" id="kaufknopf"
     href="https://<store>.myshopify.com/cart/<VARIANTE>:1"
     data-cart-add="<VARIANTE>" data-kauf>In den Warenkorb
     <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.5" fill="none" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>
  </a>
  <p class="lieferzeile"><strong>Kostenloser Versand</strong> innerhalb Deutschlands · Lieferung in X–Y Werktagen</p>
  <p class="zusage">14 Tage Widerrufsrecht …</p>
  <p class="zahlarten">PayPal · Klarna · Kreditkarte · Apple Pay · Google Pay</p>
</div>
```
`id="kaufknopf"` nur hier. Die weiteren Knöpfe (G, K, Buybar) tragen nur `data-cart-add` + `data-kauf`.

**Galerie:** Hauptbild ist das **einzige** Bild der Seite mit `fetchpriority="high"`, alle anderen `loading="lazy"`. Wenn Katana WebP mit `<picture>` ausliefert, funktioniert `app.js:36` (`haupt.src = gross`) **nicht** — `<source>` hat Vorrang, das alte Bild bleibt stehen. Ordvik hat dafür eine eigene Funktion gebaut. Entweder kein `<picture>` verwenden oder die Galerie-Funktion anpassen. *(Ordviks Lösung selbst nicht nachgelesen — ungeprüft.)*

### 4.3 Startseiten-Sektionsplan

| # | Sektion | Zweck |
|---|---|---|
| 1 | Aufschlag | `h1` (max 16ch) + ein Absatz. **Bewusst kein großes Hero-Bild.** Der Kommentar in der Vorlage: „Das hier ist ein Laden, kein Marken-Manifest." |
| 2 | Der Laden (`#produkt`) | Bei einem Produkt kein `.regal`, sondern **ein** großer Block: Bild + Name + Nutzensatz + Preis + Knopf auf die PDP. Darunter eine Zeile Preis-/Versand-/Widerrufshinweis |
| 3 | Die Kippung | ab hier dunkel bis zum Fuß, genau einmal auf der Seite: `<section class="voll auf-tinte">` |
| 3a | Merksatz | großer Satz + Bild daneben (`.block-b` + `h2.merksatz`) |
| 3b | Für wen der Schirm nichts ist | Abgrenzung statt Sortimentsberatung (`ul.einsatz`) |
| 3c | Notiz | handschriftlich wirkende Einordnung: warum keine Bewertungen, warum Herstellerfotos. Signiert (`.notiz` > 2× `p` + `span.sig`) |
| — | Footer | |

Die Startseite bekommt **kein** JSON-LD.

`.notiz` auf der Startseite und die Zeile „Noch keine Bewertungen" auf der PDP sind das, was die Seite von einer Dropshipping-Landingpage unterscheidet. Übernehmen, nicht wegoptimieren. Dasselbe gilt für offen deklarierte ungeprüfte Angaben im Datenblatt („noch nicht bestätigt") — das ist Markenhaltung, kein Platzhalter.

### 4.4 head-Vorlage

```html
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Katana-Regenschirm — MARKE</title>
<meta name="description" content="… ein Satz Nutzen … 44,95 €, kostenloser Versand.">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="theme-color" content="#0A0A0A">
<meta property="og:type" content="product">
<meta property="og:title" content="Katana-Regenschirm — MARKE">
<meta property="og:description" content="…">
<meta property="og:locale" content="de_DE">
<meta property="og:url" content="https://MARKE.de/katana-regenschirm.html">
<meta property="og:site_name" content="MARKE">
<link rel="canonical" href="https://MARKE.de/katana-regenschirm.html">
<meta property="og:image" content="https://MARKE.de/img/og-katana.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<link rel="preload" as="font" type="font/woff2" href="fonts/zenoldmincho-400-latin.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="fonts/inter-400-latin.woff2" crossorigin>
<link rel="stylesheet" href="brand.css">
<script>document.documentElement.classList.add('js')</script>
</head>
```

Regeln dazu:
- Der `js`-Setter gehört auf **jede** Seite. Ohne ihn sind Galerie und Farbwahl tot.
- `og:locale` bei Fokuwa nur auf 6 von 12 Seiten. Bei Katana überall setzen.
- `canonical` auf jeder Seite.
- `<meta name="robots">` nur dort, wo du bewusst steuerst (Fokuwa: `index,follow` im Impressum, `noindex` auf der Challenge-Seite).
- Kein `preconnect` (Fonts sind lokal), keine Twitter-Cards.
- JSON-LD nicht in den Head, sondern ans Body-Ende.
- **OG-Bild-Konvention festlegen** und einhalten. Fokuwa hat `fokuwa-og.jpg` auf der Startseite und `og-wuerfel.jpg` auf der PDP — erb das nicht.

### 4.5 Rechtsseiten-Gerüst

```html
<header class="kopf" id="kopf">
  <div class="wrap">
    <a class="marke" href="index.html">Marke</a>
    <nav><a href="katana-regenschirm.html" class="textlink">Katana-Regenschirm</a></nav>
  </div>
</header>

<main class="wrap" style="padding-block:clamp(3rem,7vw,5rem) clamp(4rem,9vw,7rem)">
  <nav class="recht-nav" aria-label="Rechtliches">
    <a href="kontakt.html">Kontakt</a>
    <a href="impressum.html" aria-current="page">Impressum</a>
    <a href="datenschutz.html">Datenschutz</a>
    <a href="agb.html">AGB</a>
    <a href="widerruf.html">Widerruf</a>
    <a href="versand.html">Versand</a>
  </nav>
  <div class="recht-seite">
    <h1>…</h1><h2>…</h2><p>…</p>
    <address class="anschrift">…</address>
    <p class="stand">Stand: Monat Jahr</p>
  </div>
</main>
```

Sechs Links, immer dieselbe Reihenfolge, aktuelle Seite mit `aria-current="page"` und trotzdem verlinkt. `<address class="anschrift">` überall dort, wo eine Anschrift steht — bei Fokuwa ist das inkonsistent (`kontakt.html` benutzt ein `<p>`), mach es einheitlich. Alle drei Skripte laufen auch hier.

**Footer, auf jeder Seite gleich:**
```html
<footer class="fuss">
  <div class="wrap">
    <div class="zeile">
      <a class="marke" href="index.html">Marke</a>
      <div class="links">…</div>
    </div>
    <p class="recht">© 2026 Marke · Inh. Benjamin Nino Zänker, ANSCHRIFT · Gemäß § 19 UStG wird keine Umsatzsteuer erhoben und ausgewiesen. Preise sind Endpreise.</p>
  </div>
</footer>
```
Linkliste bei Katana: „Katana-Regenschirm" (bzw. „Startseite") + die sechs Rechtslinks = sieben. `consent.js` hängt automatisch „Cookie-Einstellungen" an — **aber nur, wenn eine Pixel-ID eingetragen ist** (siehe 4.6). Die `p.recht`-Zeile ist die Stelle, an der die Kleinunternehmer-Angabe seitenweit abgedeckt ist. Wortgleich auf allen Seiten.

### 4.6 Konsequenz leerer Pixel-IDs

`consent.js:30–31`:
```js
  var aktiv = META_PIXEL || TIKTOK_PIXEL;
  if (!aktiv) return;
```
Der Rücksprung passiert **vor** `window.fokuwaConsent` (Z. 42) und **vor** `fussLink()` (Z. 70–71). Ohne Pixel-ID gibt es also weder Banner noch den Fußzeilen-Link. Rechtlich unkritisch — ohne Tracking braucht es keinen Widerruf —, aber bei der Abnahme suchst du den Link sonst vergeblich. Trag ihn in die Startbilanz ein: „kein Cookie-Link = korrekt, solange kein Pixel läuft."

---

## 5. Rechtstexte

Quelle: `C:\Users\Burpe\Desktop\Arbeit\07_Dropshipping\00_FIRMA\10_Recht\10_master-rechtstexte.md` (267 Zeilen, Stand 13.07.2026).
Der Master enthält sieben Abschnitte: Impressum (Z. 12–38), Kontaktinformationen (42–59), Widerrufsrecht (63–139), AGB §§ 1–10 (143–212), Versandbedingungen (216–241), einen Datenschutz-**Hinweis** ohne Text (245–256) und einen 5-Minuten-Check (260–267).

### 5.1 Platzhalterliste

Im Master stehen **27 echte Ausfüll-Platzhalter** in eckigen Klammern, verteilt auf 23 Zeilen — 26 einzeilige plus der mehrzeilige `[FALLS KLEINUNTERNEHMER STATTDESSEN: …]` (Z. 168–169). Dazu zwei Meta-Vorkommen, die **nicht** ersetzt werden: `[ECKIGEN KLAMMERN]` (Z. 5) und `[PLATZHALTER]` (Z. 262).

| Abschnitt | Zeilen | Was |
|---|---|---|
| Impressum | 19, 21, 22, 26, 27, 30, 33 | Name, Straße, PLZ/Ort, E-Mail, Telefon (optional), USt-IdNr., § 18 MStV-Verantwortlicher |
| Kontakt | 48, 49, 50, 53, 54 | Name, Anschrift, E-Mail, Telefon |
| Widerruf | 80, 81, 82, 83 | Empfängeranschrift der Widerrufserklärung |
| Musterformular | 126 (3 Platzhalter in einer Zeile), 127 | Name, Straße, PLZ/Ort, E-Mail |
| AGB § 2 (1) | 157 (3 in einer Zeile) | Vertragspartner |
| AGB § 3 (1) | 166–169 | **Entscheidungsplatzhalter** MwSt. vs. § 19 |
| AGB § 5 (1) | 180 | Lieferzeit |
| AGB Ende | 211 | `Stand: [MONAT JAHR]` |
| Versand | 225, 236, 240 | Lieferzeit, optionale Länderergänzung, E-Mail |

**Zwei Fallen, die Strg+F nach `[` nicht findet:**
- **Z. 20** und **Z. 47** enthalten hart eingetragen `MARLO·ORDNA (Einzelunternehmen)` bzw. `MARLO·ORDNA`. Muss getauscht werden.
- **Z. 56** ist eine inhaltliche Zusage, kein Platzhalter: „Wir antworten in der Regel innerhalb von 24–48 Stunden (Mo–Fr)." Nur stehen lassen, wenn du sie hältst.

Der Master-Kopf (Z. 3) nennt noch `marlo-ordna.myshopify.com` — ebenfalls anpassen.

**Anschrift-Platzhalter:** 10 reine Anschriftfelder (Z. 21/22, 49/50, 81/82, 126 ×2, 157 ×2) plus Z. 33 als kombiniertes Feld = 11 Stellen in 4 Texten. Alle hängen an Entscheidung 1 in Abschnitt 7.

### 5.2 Teillieferungs-Absatz — fehlt im Master, muss ergänzt werden

Der Master enthält in der Widerrufsbelehrung (Z. 63–139) **nur** die Fristbeginn-Variante für eine einzelne Ware (Z. 73–76, „… die Waren in Besitz genommen hast"). Die Wörter „Teilsendung", „Teillieferung", „letzte Ware" und „letztes Stück" kommen darin **nicht** vor — selbst per Volltextsuche geprüft.

Das ist besonders angreifbar, weil der Master an zwei anderen Stellen Teillieferungen ausdrücklich ankündigt:
- **AGB § 5 (2), Z. 182–183:** „Bei Bestellung mehrerer Artikel kann die Lieferung in Teilsendungen erfolgen; zusätzliche Versandkosten entstehen dir dadurch nicht."
- **Versandbedingungen, Z. 229–232:** eigener Block „Teillieferungen".

Die Belehrung widerspricht also dem eigenen Vertragstext.

> ✅ **ERLEDIGT 23.07.2026.** Der Master enthält jetzt alle drei Fristbeginn-Varianten, und
> Mysvik, Kvistra, Ordvik **und Sipra** wurden live nachgezogen. Der Formulierungsvorschlag
> unten wurde dabei **gegen den amtlichen Mustertext geprüft und angepasst**: übernommen ist
> nicht die nachgestellte Gedankenstrich-Fassung, sondern die amtliche Satzstellung
> („Im Falle eines Vertrags über …, beträgt die Widerrufsfrist …"), Wortlaut aus Anlage 1
> zu Art. 246a § 1 Abs. 2 Satz 2 EGBGB, Gestaltungshinweis 1 Buchstaben c) und d).
> Der aktuelle Stand steht in `00_FIRMA/10_Recht/00_AUSROLLSTAND.md`.

**Zu ergänzen** (ursprünglicher Vorschlag, historisch — die tatsächlich verwendete Fassung folgt dem amtlichen Muster, siehe Kasten oben):

> Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem du oder ein von dir benannter Dritter, der nicht der Beförderer ist, **die letzte Ware** in Besitz genommen hast bzw. hat — im Fall einer einheitlichen Bestellung mehrerer Waren, die getrennt geliefert werden.
> Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem du oder ein von dir benannter Dritter, der nicht der Beförderer ist, **die letzte Teilsendung oder das letzte Stück** in Besitz genommen hast bzw. hat — im Fall der Lieferung einer Ware in mehreren Teilsendungen.

**Zwei Nacharbeiten außerhalb des Rechtstexts:**
1. Der Master ist die Ursache, nicht Fokuwa. Solange er nicht ergänzt wird, erbt jede neue Marke den Fehler. Laut `00_FIRMA\10_Recht\00_AUSROLLSTAND.md` Z. 18–24 betrifft das auch Mysvik, Kvistra und Ordvik (Stand 13.07.2026) — **ob es in deren Shopify-Feldern live fehlt: ungeprüft**.
2. `10_MARKEN\_NEU_Katana\00_START-HIER.md` Z. 112 enthält genau die Anweisung, die den Fehler reproduziert: *„Widerrufsbelehrung ohne Teillieferungs-Absatz | abmahnfähig | Master aus `00_FIRMA/10_Recht/` nehmen, nicht neu schreiben"*. Diese Zeile korrigieren, sonst greift der Nächste wieder zum unveränderten Master.

### 5.3 § 19-Fallen

Die Zeichenfolge „inkl. MwSt." kommt im Master **nicht** vor. Drei Stellen sind trotzdem gefährlich:

**A) AGB § 3 (1), Z. 166–167 — der harte Widerspruch.** Der Standardtext lautet: „Alle angegebenen Preise verstehen sich in Euro inklusive der gesetzlichen Umsatzsteuer." Die § 19-Fassung steht nur als eingeklammerte Alternative darunter (Z. 168–169). Ein unaufmerksames Copy-Paste übernimmt den falschen Satz. **Für Katana zwingend die § 19-Variante:** „Alle angegebenen Preise verstehen sich in Euro. Gemäß § 19 UStG wird keine Umsatzsteuer erhoben und ausgewiesen." Empfehlung an den Hauptprozess: im Master die Reihenfolge umdrehen, § 19 als Normalfall.

**B) Impressum, Z. 29–30 — USt-IdNr.** Als Kleinunternehmer gibt es regelmäßig keine. **Beide** Zeilen löschen — Überschrift („Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG:") **und** Platzhalter. Eine Überschrift ohne Wert ist genauso fehlerhaft.

**C) Positive Angabe an der Preisangabe.** `_recherche-recht.md` nennt den Kleinunternehmerhinweis nach § 19 UStG als eigene Pflicht neben der PAngV. Nicht nur „kein inkl. MwSt.", sondern eine Angabe **an** der Preisangabe der Produktseite. Im Bauplan ist das die Zeile `.preis-neben` im Kaufpanel plus die Fußzeile `.recht`. Und in `cart.js:271` steht der Satz bereits richtig.

**D) Shopify:** Einstellungen → Steuern, und je Produkt „Steuer erheben: Nein". Ob der Checkout selbst eine MwSt.-Zeile ausgibt und was in den Bestätigungs-E-Mail-Templates steht: **ungeprüft**, es gibt noch keinen Store.

**E) Import-Falle, wenn Vorratsware kommt:** Einfuhrumsatzsteuer 19 % **ohne** Vorsteuerabzug — § 19 schützt davor nicht. Dazu EORI-Nummer, Zollposition 6601 (4,7 %), empfohlene vZTA, Art. 4 Marktüberwachungs-VO (EU) 2019/1020. Belege in `10_MARKEN\_NEU_Katana\_recherche-recht.md`.

### 5.4 Lieferzeit — alle Stellen, die identisch sein müssen

Im Master steht der Wert zweimal, beide Male `10–15 Werktage`:

| Ort | Zeile | Besonderheit |
|---|---|---|
| AGB § 5 (1) | 179–180 | enthält eine Öffnungsklausel: „sofern am Produkt nicht anders angegeben" |
| Versandbedingungen | 224–225 | **ohne** Öffnungsklausel |

Wer die Produktseite abweichend beschriftet, erzeugt damit einen Widerspruch zur Versandseite. Entweder die Klausel auf beiden Seiten führen oder überall denselben Wert ohne Öffnungsklausel.

**Sechs Zielstellen insgesamt:**
1. Produktseite (`.lieferzeile` im Kaufpanel, Buybar, ggf. FAQ)
2. AGB § 5 (1)
3. Versandbedingungen
4. Shopify-Versandprofil
5. Name der Versandmethode im Checkout („Kostenloser Versand (X–Y Werktage)")
6. Bestellbestätigungs-E-Mail

*(5 und 6 sind im Projekt nicht dokumentiert — ungeprüft, aber bei den Schwestermarken so benannt.)*
`30_shop.md` Z. 23–25 warnt genau davor: „Bei Fokuwa stand sie an vier Stellen und musste jedes Mal nachgezogen werden."

**Die Zahl selbst nicht aus dem Master übernehmen.** `_recherche-markt.md` Z. 324 dokumentiert bei einem geprüften Alternativlisting „Lieferung 16.–30. August, also gut vier Wochen" und schließt: „bei 4 Wochen Laufzeit wird die 14-Tage-Widerrufsfrist zum echten Problem." Einschränkung: dieser Satz steht im Abschnitt „Nicht belegt" und gilt für ein einzelnes Item, nicht für die favorisierte Quelle. Der Wert ist erst nach dem Lieferantenwechsel und der Vorratsware-Entscheidung bestimmbar.

### 5.5 Was der Master nicht enthält und du selbst schreiben musst

**GPSR-Block auf der Produktseite** (Art. 19 EU 2023/988, sichtbar, nicht nur verlinkt). Struktur von Fokuwa:
```html
<section class="wrap takt-eng">
  <div class="sicherheit">
    <h2>Produktsicherheit</h2>
    <dl>
      <div><dt>Hersteller und Verantwortlicher in der EU</dt><dd>…</dd></div>
      <div><dt>Produkt</dt><dd>…</dd></div>
      <div><dt>Warnhinweise</dt><dd>…</dd></div>
      <div><dt>Pflege und Transport</dt><dd>…</dd></div>
    </dl>
  </div>
</section>
```
- Feld 1: vollständiger Name, Straße, PLZ/Ort, Land, Mail als `mailto:`-`textlink`. **Ein separater EU-Verantwortlicher ist nicht nötig** — der Inhaber sitzt in Berlin und ist Hersteller im Rechtssinn (`50_recht.md` Z. 99–100). Derselbe Name, kein zusätzlicher Eintrag.
- Feld 2: Marke + Produktname, Modellnummer, Farbe, Material, Maße in mm — so konkret, dass das Produkt eindeutig identifizierbar ist.
- Feld 3 beginnt fett: **„Kein Spielzeug — von Kindern unter drei Jahren fernhalten."** Dann Gebrauchsverbote, dann Abgrenzung („kein Schutz bei Sturm, keine Waffe, kein Gehstock"). Beim Schirm stärker begründen als bei einem Timer: Spitze, Klemmgefahr am Gestänge, Länge. Der Entwurf mit fünf Hinweisen liegt in `_recherche-recht.md` Z. 275–279 (u. a. „Gebrauchsgegenstand in Schwertoptik — keine Waffe, keine Klinge enthalten").
- Feld „Akku und Entsorgung" **entfällt** — kein Elektro, kein WEEE.
- Feld 4 neu: **Pflege und Transport** — Schirm nur in der Hülle transportieren.

**Der Hüllen-Hinweis gehört an drei Stellen**, jeweils in anderer Länge: als Zeile im Datenblatt (`<dt>Lieferumfang</dt>` / `<dt>Transport</dt>`), ausführlich im GPSR-Feld, und als eigene FAQ-Frage („Darf ich den so durch die Stadt tragen?"). Zusätzlich fordert `20_produkte.md` Z. 162–163: **keine Werbebilder**, die jemanden mit dem Schirm auf dem Rücken in der Innenstadt zeigen. Und `50_recht.md` Z. 134: keine Kinder in Werbebildern (Spielzeugrichtlinien-Falle).

**Waffenrecht:** Laut `01_TODO.md` Z. 12–13 am 23.07. geklärt — der Schirm ist weder Waffe noch Anscheinswaffe, Verkauf und Führen zulässig, kein Blocker. Die Regel aus `50_recht.md` bleibt trotzdem: sobald eine Klinge oder angeschliffene Spitze verbaut wäre, greift Anlage 2 Abschn. 1 Nr. 1.3.1 WaffG und § 52 Abs. 3 WaffG — **jede Charge physisch prüfen**.

**Datenschutzerklärung.** Der Master hat keine, er verweist nur auf Shopifys Automatik und sagt selbst (Z. 253–256): sobald Pixel dazukommen, reicht das nicht. Für eine eigene HTML-Site auf Netlify reicht es ohnehin nicht — der Hoster gehört hinein. Und: die Erklärung gegen den **echten Code** prüfen. `00_START-HIER.md` Z. 113 dokumentiert den Fall, dass eine Erklärung „IP wird an niemanden übermittelt" behauptete, während der Hoster fehlte.

**Textilkennzeichnung.** `50_recht.md` Z. 132 verlangt die Faserzusammensetzung der Bespannung auf Verpackung **und** Produktseite. Material ist noch ungeprüft. Einschränkung: `_recherche-recht.md` sagt, der Textilanteil sei unbekannt und die Pflicht werde nur unterstellt (Etikettenkosten ~30–80 €) — also erst am Muster klären.

**BFSG (Barrierefreiheitsstärkungsgesetz),** seit 28.06.2025 für Online-Shops. Steht in `_recherche-recht.md` Z. 245 als separat zu prüfen. Für eine eigene HTML-Website ist das die relevanteste unbeachtete Pflicht. Die Fokuwa-Vorlage arbeitet dir zu: Fokusrahmen, `inert`, `aria-current`, `role="dialog"`, Kontrastrechnungen, `prefers-reduced-motion`. **Ob das ausreicht: ungeprüft.**

**LUCID.** Die Registrierung ist unternehmensbezogen (§ 9 Abs. 1 VerpackG), aber **Markennamen sind einzeln zu melden** (§ 9 Abs. 2 Nr. 2). Vier Schritte in `50_recht.md` Z. 104–118, inklusive „Systembeteiligungsmenge beim dualen System erweitern". Markennamen sind nach Eingabe **nicht editierbar** — Korrektur nur durch Löschen und Neuanlegen. Preisvergleich in `01_TODO.md` Z. 48–50 (VerpackGO 42,84 € brutto/Jahr).

**Meta und TikTok:** `50_recht.md` Z. 50–70 markiert einen Werbeausschluss als Showstopper, mit Bann-Risiko für das gemeinsame Business-Portfolio. Gleichzeitig sagt `40_marketing.md` Z. 3: Kanal ist TikTok **organisch**, keine bezahlten Ads. Das passt zusammen — heißt aber, dass die Pixel-IDs in `consent.js` vorerst leer bleiben können.

**Rechtstexte-Dienst.** `00_AUSROLLSTAND.md` Z. 34–38 empfiehlt einen vor dem Livegang, ~10 €/Monat, mit Haftungsübernahme.

---

## 6. Deploy

### 6.1 Aufruf

Aus dem Ordner `07_Dropshipping` heraus, PowerShell:

```powershell
.\00_FIRMA\50_Skripte\deploy.ps1 -Marke _NEU_Katana
```
Nach der Ordner-Umbenennung: `-Marke Katana`. Das Skript ist standortfest (`$repo` löst zwei Ebenen über `50_Skripte` auf), `-Marke` ist Pflicht. `_NEU_Katana` parst sauber, der Zielordner heißt dann `%TEMP%\deploy-_NEU_Katana` — kosmetisch, funktional egal. **Am Skript ist für Katana nichts anzupassen.**

Es prüft `10_MARKEN\<Marke>\website` und kopiert bei Freigabe nach `%TEMP%\deploy-<Marke>`. **Hochgeladen wird ausschließlich dieser TEMP-Ordner**, nie der Markenordner.

### 6.2 Die vier Prüfungen

| # | Zeilen | Was | Wirkung |
|---|---|---|---|
| 1 | 39–40 | Dateitypen außerhalb der Whitelist | **blockiert** |
| 2 | 43–52 | Leak-Muster in `*.html,*.css,*.js,*.json,*.txt` | **blockiert** |
| 3 | 57–58 | `\bVARIANTE\b`, `META_PIXEL_ID`, `\{\{` (case-sensitive) | **blockiert** |
| 4 | 63 | `alicdn`, `TIKTOK_PIXEL_ID` (case-sensitive) | nur Warnung |

**Whitelist (Z. 36, abschließend):** `.html .css .js .svg .jpg .jpeg .png .webp .ico .woff2 .woff .xml .json .txt`
**Leak-Muster (Z. 45–50):** `1005\d{9}` · `Einkaufspreis` · `myshopify\.com/admin` · `DE\d{20}` · `benjamin\.zaenker07` · `act=\d{10,}`

### 6.3 Ausschlüsse — was nie ins Netz darf

`00_FAKTEN.md`, `01_TODO.md`, `02_LOG.md`, `10_marke.md`, `20_produkte.md` (EK-Kalkulation), `30_shop.md`, `40_marketing.md`, `50_recht.md`, `namensrecherche.md`, `_recherche-*.md`, `00_START-HIER.md`, `CLAUDE.md`, der ganze `assets\`-Ordner (Lieferantenbilder, `00_BILDQUELLEN.md`), Belege, IBAN, Privat-Mail, AliExpress-Item-IDs, Admin-Links, Marge und Gewinn. Fundstelle der Regel: `00_FIRMA\30_Vorlagen\00_ORDNER-STANDARD.md` Z. 80–91.

**Der eigentliche Schutz ist die Whitelist**, nicht der Leak-Scan: jede `.md` scheitert schon an Prüfung 1. Das deckt den wahrscheinlichen Fehler ab („Doku aus Versehen mitkopiert"). Gegen Leaks **innerhalb** einer erlaubten Datei ist es eine Stichprobe, keine Garantie.

**Whitelist-Stolpersteine, die Katana treffen:**
- `.ttf`/`.otf` sind **nicht** erlaubt. Schriften müssen als `.woff2` vorliegen.
- `_redirects` und `_headers` (Netlify-Konfig) haben keine Endung → **Deploy blockiert**. Falls du sie brauchst, muss die Whitelist erweitert werden.
- `site.webmanifest`, `.avif`, `.mp4`, `.pdf` gehen ebenfalls nicht.
- `robots.txt` und `sitemap.xml` gehen durch.

**Sechs bekannte Lücken des Skripts:**
1. `.svg` und `.xml` stehen in der Whitelist, aber **nicht in der Scanliste** (Z. 43). Ein SVG-Kommentar mit „Einkaufspreis" kommt durch.
2. Prüfung 1 nutzt `-Force`, Prüfung 2/3 nicht. Eine versteckte Datei wird vom Leak-Scan übersprungen, von `Copy-Item -Recurse` (Z. 95) aber **mitkopiert**. Die Dateizahl in Z. 97 zählt sie nicht mit.
3. „Einkaufspreis" ist der einzige Preis-Begriff. `EK`, `Marge`, `Gewinn`, `Kalkulation`, `DSers`, `AliExpress` lösen nichts aus.
4. `1005\d{9}` deckt nur das aktuelle AliExpress-Format. Ältere `4001…`- und kurze `32…`-IDs nicht.
5. IBAN nur ohne Leerzeichen. Die übliche Vierergruppen-Schreibweise wird nicht erkannt.
6. EXIF/XMP in Bildern wird nie angefasst — bei Lieferantenbildern relevant (Originaldateiname, Pfad, Kamera).

**Zwei Punkte, die der Bauplan besonders ernst nimmt:**
- **`META_PIXEL_ID` greift bei der Fokuwa-Vorlage nicht.** Fokuwa schreibt `var META_PIXEL = '…'` und `var TIKTOK_PIXEL = ''` — **ohne** `_ID`-Suffix. Prüfung 3 und Warnung 4 zielen auf die ältere Ordvik-Schreibweise (`var META='…', TIKTOK='TIKTOK_PIXEL_ID'`). Eine Katana-Seite mit vergessenem oder totem Pixel bekommt also **grünes Licht**. Du musst das von Hand prüfen.
- **Nach einem STOPP bleibt der TEMP-Ordner liegen.** `Remove-Item $ziel` steht in Z. 94, also **hinter** dem `exit 1` in Z. 83. Nach einem roten Lauf liegt ein Ordner aus einem früheren, erfolgreichen Lauf unverändert da — und ist im Explorer womöglich noch offen. Damit kann das Skript indirekt genau den Fehler ermöglichen, den es verhindern soll. **Nach jedem roten Lauf den TEMP-Ordner selbst löschen.**

### 6.4 Schritt für Schritt

**Stufe 0 — Voraussetzungen**
- [ ] Markenname entschieden und selbst bei DPMA **und** TMview gegengeprüft, Klasse 18. `01_TODO.md` Z. 23–26. (KUROGANE ist empfohlen, nicht entschieden.)
- [ ] Lieferantenwechsel erledigt (`01_TODO.md` Z. 16–22, roter Blocker: Original-Listing für DE gesperrt, Marge trägt nicht).
- [ ] Geschäftsadresse entschieden — **vor** den Rechtstexten.
- [ ] Echte Shopify-Varianten-ID steht in `00_FAKTEN.md`. Harte Sperre laut `00_ORDNER-STANDARD.md` Z. 179: keine Produktseite bauen, bevor sie dort steht.
- [ ] `website/` befüllt: `index.html`, PDP, Rechtsseiten, `brand.css`, `app.js`, `cart.js`, `consent.js`, Schriften als `.woff2`, Bilder unter `website/img/`.
- [ ] Ordner umbenannt `_NEU_Katana` → finaler Name, alle Verweise mitgezogen.

Erledigt und **kein** Blocker: Waffenrecht (`01_TODO.md` Z. 12–13, geklärt 23.07.), TikTok organisch (Z. 14–15), Margenrechnung (Z. 27–29).

**Stufe 1 — Freigabe prüfen**
`deploy.ps1` laufen lassen. Rot = nicht hochladen und TEMP-Ordner löschen. Gelb = erlaubt, aber als TODO notieren. Grün = Explorer öffnet den Ordner.

**Stufe 2 — die Lücken von Hand schließen**, gegen den TEMP-Ordner, nicht gegen die Quelle:
```powershell
$z = "$env:TEMP\deploy-Katana"
Test-Path "$z\index.html"; (Get-ChildItem $z -Recurse -File -Force).Count
Get-ChildItem $z -Recurse -File -Force | Where-Object { $_.Attributes -match 'Hidden' }
Get-ChildItem $z -Recurse -File -Force -Include *.svg,*.xml,*.html,*.css,*.js,*.json,*.txt |
  Select-String -Pattern 'EK[ -]','Marge','Gewinn','Kalkulation','DSers','aliexpress','lieferant','Einkauf','IBAN','DE\d{2}[ ]?\d{4}'
Select-String -Path "$z\consent.js" -Pattern "META_PIXEL|TIKTOK_PIXEL"
Select-String -Path "$z\*.html" -Pattern "fokuwa|Fokuwa" 
```
Dazu: EXIF der Bilder prüfen oder beim Export strippen. Linkcheck über alle HTML — `00_ORDNER-STANDARD.md` Z. 166 verlangt 0 tote Links, das Skript prüft das nicht.

**Stufe 3 — Netlify** (User-Schritt, Login): Netlify → die Site → „Deploys" → den **geöffneten TEMP-Ordner** ins Drag-and-Drop-Feld ziehen. Nie den Markenordner, nie `10_MARKEN/`. *(Menü-Wortlaut aus `00_FIRMA\40_Wissen\netlify-deploy.md` Z. 19–20; die aktuelle Netlify-Oberfläche habe ich nicht gesehen — ungeprüft.)*

**Stufe 4 — Nachkontrolle**
- Seite im privaten Fenster öffnen.
- Cookie-Banner → „Akzeptieren" → PageView muss im Events-Manager ankommen (entfällt, solange kein Pixel läuft).
- Vor dem „Akzeptieren" im Netzwerk-Tab prüfen: **0 Requests** an `facebook.net` / `tiktok.com`.
- Kauf-Button klicken: richtiger Artikel, richtiger Preis in der Schublade.
- `KatanaCart.kasseUrl()` in der Konsole aufrufen. Die Kette muss mit `/cart/clear?return_to=` beginnen. **Sie endet nicht auf `%2Fcheckout`** — bei einem Artikel auf `%252Fcheckout`, bei zwei auf `%25252Fcheckout`, weil jede Stufe erneut kodiert.
- localStorage im Browser sperren: Warnung in der Schublade muss erscheinen, Kaufen muss trotzdem gehen.
- `deine-domain.de/00_FAKTEN.md` und `/assets/` aufrufen — muss 404 liefern.

**Stufe 5 — dokumentieren:** Deploy-Datum und gelbe Warnungen in `01_TODO.md` nachtragen. Ein `02_LOG.md` existiert im Katana-Ordner noch nicht und muss angelegt werden.

### 6.5 Empfehlung an den Hauptprozess (nicht Teil dieses Bauplans)

Vier rein additive Änderungen an `deploy.ps1` würden die gefährlichsten Lücken schließen: `-Force` in Z. 43 ergänzen · `*.svg,*.xml` in dieselbe `-Include`-Liste · `if (-not (Test-Path "$src\index.html")) { exit 1 }` vor Z. 93 (heute erteilt ein leerer Ordner „FREIGABE erteilt - 0 Dateien") · `Remove-Item $ziel` vor dem `exit 1` in Z. 83. Zusätzlich `META_PIXEL` (ohne `_ID`) als Platzhaltermuster aufnehmen, sonst greift Prüfung 3 bei der neuen Vorlage nie.

---

## 7. Offene Entscheidungen des Inhabers

1. **Welche Postanschrift** kommt in Impressum, Kontakt, Widerrufsbelehrung, Musterformular, AGB § 2, auf die Verpackung und in den GPSR-Block? Hindenburgdamm 135, 12203 Berlin — oder eine Alternative? Recherche liegt in `Fokuwa\legal\geschaeftsadresse.md` (von mir nicht gelesen). **Blockiert 11 Platzhalter in 4 Texten.**
2. **Ist dieselbe Adresse als physische Rücksendeadresse tragbar?** Die Widerrufsbelehrung nennt sie als Empfänger für Rücksendungen — eine reine Zustelladresse ohne Warenannahme funktioniert dort nicht.
3. **Soll die Telefonnummer +49 1590 6809155 ins Impressum?** Der Master nennt sie „optional, aber empfohlen".
4. **Ist KUROGANE der endgültige Name?** Und wurde DPMA **und** TMview selbst gegengeprüft, Klasse 18?
5. **Exakte Schreibweise für LUCID?** Nach Eingabe nicht mehr editierbar.
6. **Welcher Lieferant?** Roter Blocker — davon hängen EK, VK, Lieferzeit, Farben, Material und Fotos ab.
7. **Lager, Direktversand oder beides?** 25–40 Stück in Berlin für 500–800 € steht als Option in `20_produkte.md` Z. 148. Bei beidem braucht die Produktseite zwei Lieferzeiten oder die längere.
8. **Welche Lieferzeit wird zugesagt?** Eine Zahl, sechs Stellen (Abschnitt 5.4).
9. **Verkaufspreis?** Korridor 39,95–44,95 € laut `01_TODO.md`.
10. **Gibt es eine Farb- oder Variantenwahl?** Wenn ja: Radio-Weg (Fokuwa) oder Attribut-Weg (Ordvik)? Wenn nein, bleibt `FARBEN` leer und das `fieldset` weg — beides zusammen.
11. **Mengenrabatt: automatischer Shopify-Rabatt oder Code?** Automatisch ist deutlich weniger fehleranfällig, weil `cart.js` keinen `discount`-Parameter kennt.
12. **Direktkauf-Knopf zusätzlich zur Schublade?** Bei einem Produkt ist die Schublade ein Zwischenschritt.
13. **`--radius`: 0 oder 3px?** Bei 0 zusätzlich die drei harten Radien in `brand.css` (111, 234, 549) mitziehen.
14. **Bild oder Kaufpanel zuerst auf dem Handy?** Die Vorlage hat dazu einen toten Selektor.
15. **Meta-/TikTok-Pixel jetzt oder später?** Solange beide leer sind, gibt es kein Banner und keinen Cookie-Link — das ist konsistent, muss aber gewollt sein.
16. **USt-IdNr. beantragt?** Wenn nein: beide Impressumzeilen löschen.
17. **Antwortzeit 24–48 h (Mo–Fr) zusagen?**
18. **Zahlungsarten** im Checkout — AGB § 4 zählt Kreditkarte, PayPal, Klarna, Apple Pay auf. Muss stimmen.
19. **Versand innerhalb Deutschlands wirklich kostenlos, Liefergebiet nur DE?** Dann Master-Zeile 236 („und Österreich") nicht ergänzen.
20. **Datenschutzerklärung: eigener Text oder gebuchter Dienst?** Shopifys Automatik reicht für eine eigene Website nicht.
21. **Rechtstexte-Dienst buchen** (~10 €/Monat mit Haftungsübernahme)?
22. **Domain** und damit `og:url` und `canonical`.

---

## 8. Was beim Bau schiefgehen kann

| Fehler | Wo er herkommt | Gegenmaßnahme |
|---|---|---|
| **Fokuwas Pixel-ID bleibt in `consent.js`** | Z. 26 enthält die echte ID `1250952237031910` | Vor dem ersten Deploy von Hand prüfen. Das Deploy-Skript findet es **nicht** — sein Platzhaltermuster heißt `META_PIXEL_ID`, die Vorlage schreibt `META_PIXEL` |
| **`fokuwaTrack` nur an zwei von drei Stellen umbenannt** | `cart.js:166`, `consent.js:99`, **`consent.js:106`** | Alle drei plus die Kommentare in `cart.js:163` und `consent.js:4`. Fällt sonst erst auf, wenn ein Pixel eingetragen wird |
| **Varianten-ID im HTML, aber nicht in `PRODUKTE`** | `cart.js:134` bricht kommentarlos ab | Der Kunde landet still auf Shopifys Warenkorbseite. Nach jeder ID-Änderung: Klick testen, Schublade muss aufgehen |
| **Warenkorb-CSS vergessen** | `.cartbtn`…`.cartgo` stehen in `brand.css:533–638`, `.btn` separat in 167–182 | Beide Blöcke kopieren. Ohne `.btn` ist der Kasse-Knopf unstilisiert |
| **CSS-Block bei 637 abgeschnitten** | die schließende Klammer der Reduced-Motion-Query steht in 638 | Immer 533–638 |
| **Grünstichiger Schleier über der Schublade** | `brand.css:559` ist hart `rgba(27, 32, 28, .38)` | Auf `rgba(10, 10, 10, .38)` ändern. Variablen umschreiben reicht nicht |
| **`--radius: 0` macht die Marke nicht eckig** | drei harte Radien in 111, 234, 549 | Mitziehen |
| **Schwarze Schrift auf Siegelrot** | Fokuwa setzt `color: var(--dunkel)` auf Gold in 176, 182, 476 | Auf Rot immer `color: var(--papier)`. Tinte auf Siegelrot ist 3,37:1 und fällt durch |
| **Rotes Kleingedrucktes auf Schwarz** | Fußzeile, `.recht`, `.daten dt`, `.schritt p` | Grau (`--papier-weich`), notfalls `--siegel-hell`, nie `--siegel` |
| **`header.kopf nav` fehlt auf einer Seite** | `cart.js:217` hängt den Warenkorb-Knopf dort ein | Ohne `nav` fehlt der Warenkorb-Zugang — **still, ohne Fehlermeldung**. Auf allen Seiten prüfen, auch den Rechtstexten |
| **`js`-Setter auf einer Seite vergessen** | bei Fokuwa fehlt er in `challenge.html` | Galerie und Farbwahl sind dann tot. Jede Seite einzeln prüfen |
| **Animation per JS-Klasse statt CSS `both`** | dokumentierter Fokuwa-Fehler: Zeichnung stand dauerhaft schief | `animation … both`, Ruhelage = Endzustand. Ordviks `.rise`-Muster nicht übernehmen |
| **`<picture>` + Galerie** | `app.js:36` setzt nur `img.src`, `<source>` gewinnt | Entweder kein `<picture>` oder die Galerie-Funktion umbauen |
| **Farbwahl ohne Eintrag in `FARBEN`** | `gewaehlteFarbe()` steigt in Z. 121 mit `return null` aus | Radio-Buttons im HTML allein bewirken nichts. Immer beides ändern |
| **Farbe aus der Auswahl entfernt, Array vergessen** | realer Fokuwa-Fall: der Korb meldete weiter „Weiß" an die Kasse | `saeubern()` fängt es ab — trotzdem beides zusammen ändern |
| **Ohne JS trägt der Kauf-Link die Farbe nicht mit** | `.farbwahl { display: none }` + `html.js .farbwahl { … }` | Die Regel mit übernehmen. Lieber keine Wahl als eine, die still verloren geht |
| **Preis nur an einer Stelle geändert** | er steht in der Vorlage achtmal je Produktseite plus `cart.js` plus Shopify | Bei jeder Preisänderung alle drei Ebenen abarbeiten. Es gibt keine Prüfung, die eine Abweichung meldet |
| **Lieferzeit an nur einer Stelle geändert** | sechs Stellen (Abschnitt 5.4) | Checkliste abarbeiten. Bei Fokuwa waren es vier, und jede musste nachgezogen werden |
| **Widerrufsbelehrung ohne Teillieferungs-Absatz** | der **Master** hat ihn nicht, und `00_START-HIER.md` Z. 112 sagt „Master nehmen, nicht neu schreiben" | Absatz ergänzen, Master reparieren, die Zeile in `00_START-HIER.md` korrigieren |
| **AGB § 3 mit „inklusive der gesetzlichen Umsatzsteuer"** | Standardtext steht vor der § 19-Variante | § 19-Fassung nehmen. Master-Reihenfolge umdrehen |
| **USt-IdNr.-Überschrift ohne Wert** | Master Z. 29–30 | Beide Zeilen löschen |
| **Cookie-Banner verdeckt die mobile Kaufleiste** | `z-index` 90 vs. 60, beide `inset: auto 0 0 0` | Stapelreihenfolge bewusst setzen, `body`-Abstand auch fürs Banner reservieren |
| **Cookie-Link fehlt bei der Abnahme** | `consent.js:31` kehrt vor `fussLink()` zurück, wenn keine Pixel-ID gesetzt ist | Kein Fehler. In die Abnahmeliste als erwartetes Verhalten eintragen |
| **Leerer Deploy** | das Skript erteilt für einen leeren Ordner „FREIGABE erteilt - 0 Dateien" | `Test-Path "$z\index.html"` in Stufe 2 |
| **Alter TEMP-Ordner nach rotem Lauf hochgeladen** | `Remove-Item` steht hinter `exit 1` | Nach jedem STOPP den TEMP-Ordner selbst löschen |
| **Schriften als `.ttf`/`.otf`** | nicht in der Whitelist | Nur `.woff2`. Und Zen Old Mincho echt subsetten, sonst lädt die Seite Megabyte an CJK-Glyphen |
| **Doku im `website/`-Ordner** | Netlify macht alles darin öffentlich | Nur `website/` geht ins Netz, und nur über `deploy.ps1` |
| **Erfundene Bewertungen, „Bekannt aus"-Logos** | wiederkehrender Fehler in den Schwestermarken | `.notiz`-Block übernehmen: ehrlich erklären, warum es noch keine gibt |
| **Ungeprüfte Produktangaben als Tatsache** | Maße, Material, Gewicht sind alle noch ⬜ | Im Datenblatt offen als „noch nicht bestätigt" ausweisen, so wie die Vorlage es tut |
| **Bauen, bevor der Name geprüft ist** | Lyftra wurde komplett gebaut und dann wegen EUTM „LIFTA" aufgelöst | Kein Logo, keine Domain, kein Shop vor DPMA- und EUIPO-Prüfung, Klasse 18 |