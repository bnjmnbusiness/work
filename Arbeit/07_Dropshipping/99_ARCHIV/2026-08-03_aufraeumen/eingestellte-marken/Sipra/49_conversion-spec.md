# BAUANLEITUNG SIPRA — Umsetzung der sieben Audits

Grundlage: alle 12 HTML-Dateien, `brand.css`, `consent.js` und `00_FAKTEN.md` gelesen (24.07.2026).
Verworfen wurde alles, was gegen die harten Verbote verstößt — Begründung in Abschnitt 6.

**Nicht selbst geprüft (R5):** ob der Shopify-Store noch passwortgeschützt ist, welchen Prozentsatz der Checkout bei 5 Artikeln tatsächlich zieht, ob die Ware versiegelt geliefert wird, wer Einfuhranmelder ist. Alles vier ist als Gate in Abschnitt 5 Schritt 1 aufgeführt und **blockiert den Live-Gang**, nicht den Bau.

---

## 1. Der neue Mengenwähler

**Warum diese Lösung und keine andere:** Die vier 76-px-Kacheln haben auf dem Handy keinen Platz für Inhalt, Gesamtpreis und Ersparnis nebeneinander — gestapelte Zeilen haben 327 px statt 76 px und tragen alles in einer Zeile. Und nur ausgeschriebene Bezeichnungen (`3 Sets · 15 Halme`) lösen die Verwechslung mit der Ziffer 5 im Set-Wähler zehn Pixel darüber auf, die bei Trinkhalmen 5 Halme und im Mengenwähler 25 Halme bedeutet.

### 1.1 HTML — Kaufpanel-Mitte, identisch aufgebaut auf allen fünf Produktseiten

Das hier ersetzt auf jeder PDP den Block von `<div class="preis-gross" …>` bis einschließlich `</div>` der Sparbox. Die vier `data-`Attribute am `<fieldset>` sind das Einzige, was sich je Seite unterscheidet (Werte in Abschnitt 3).

```html
      <p class="krume"><a href="index.html#shop">← Alle Produkte</a></p>

      <div class="preis-gross"><span id="preis">19,95 €</span> <span class="preis-label" id="preislabel"></span></div>
      <p class="steuer">Kleinunternehmer gemäß §&nbsp;19 UStG – keine ausgewiesene Umsatzsteuer.<br>
         Versandkostenfrei innerhalb Deutschlands. <span id="stueck"></span></p>

      <fieldset class="mengen" id="menge"
                data-variante="58514654462336"
                data-preis="19.95"
                data-pro-set="5"
                data-einheit="Halm"
                data-einheit-mz="Halme"
                data-wort="Set"
                data-wort-mz="Sets">
        <legend>Wie viele Sets?</legend>

        <label class="mz">
          <input type="radio" name="menge" value="1" checked>
          <span class="mz-box">
            <span class="mz-l"><b class="mz-t js-titel">1 Set</b><span class="mz-s js-inhalt"></span></span>
            <span class="mz-r"><b class="mz-p js-preis"></b><span class="mz-spar js-spar"></span></span>
          </span>
        </label>

        <label class="mz">
          <input type="radio" name="menge" value="2">
          <span class="mz-box">
            <span class="mz-l"><b class="mz-t js-titel">2 Sets</b><span class="mz-s js-inhalt"></span></span>
            <span class="mz-r"><b class="mz-p js-preis"></b><span class="mz-spar js-spar"></span></span>
          </span>
        </label>

        <label class="mz">
          <input type="radio" name="menge" value="3">
          <span class="mz-box">
            <span class="mz-l"><b class="mz-t js-titel">3 Sets</b><span class="mz-s js-inhalt"></span></span>
            <span class="mz-r"><b class="mz-p js-preis"></b><span class="mz-spar js-spar"></span></span>
          </span>
        </label>

        <label class="mz">
          <span class="mz-marke">Günstigster Stückpreis der Staffel</span>
          <input type="radio" name="menge" value="5">
          <span class="mz-box">
            <span class="mz-l"><b class="mz-t js-titel">5 Sets</b><span class="mz-s js-inhalt"></span></span>
            <span class="mz-r"><b class="mz-p js-preis"></b><span class="mz-spar js-spar"></span></span>
          </span>
        </label>
      </fieldset>

      <div class="kassenzettel">
        <div class="kz-z"><span id="kz-links">1 Set × 19,95 €</span><span id="kz-roh">19,95 €</span></div>
        <div class="kz-z ab" id="kz-ab" hidden><span id="kz-satz"></span><span id="kz-abzug"></span></div>
        <div class="kz-z end"><span id="kz-endlabel">Gesamt</span><span id="kz-end">19,95 €</span></div>
        <p class="kz-f" id="kz-hinweis"></p>
      </div>
      <p class="vh" id="kaufstatus" role="status" aria-live="polite"></p>

      <noscript>
        <p class="kassenzettel">Die Mengenauswahl braucht JavaScript. Ohne JavaScript legt der
        Kaufknopf genau ein Set in den Warenkorb – die Menge lässt sich im Checkout ändern.</p>
      </noscript>
```

### 1.2 HTML — Kaufknopf, Vertrauenszeile, Zahlarten (ersetzt den bisherigen CTA-Block)

```html
      <p><a class="btn btn--voll" id="kaufen" rel="nofollow"
            href="https://sipra-5870.myshopify.com/cart/58514654462336:1">Jetzt kaufen · 19,95 €</a></p>

      <p class="vertrauen">Lieferung <strong>10–15 Werktage</strong> · Versand kostenlos ·
         <a href="widerruf.html">14 Tage Widerrufsrecht</a> ·
         <a href="hilfe.html#versand">warum es länger dauert</a></p>

      <div class="payrow" aria-label="Zahlungsarten"><span>PayPal</span><span>Klarna</span><span>Shop&nbsp;Pay</span><span>Visa</span><span>Mastercard</span><span>Apple&nbsp;Pay / Google&nbsp;Pay je nach Gerät</span></div>
      <p style="font-size:.82rem;color:var(--grau);margin-top:8px">Bezahlt wird im gesicherten
         Shopify-Checkout – mit dem Klick wechselst du auf unsere Checkout-Adresse.
         Deine Kartendaten sehen wir nie.</p>
```

### 1.3 HTML — Varianten-Wähler (nur `trinkhalme.html` und `riffelglas.html`)

Aus Links werden Schalter. Grund: Mittelklick oder „Link in neuem Tab öffnen" auf `20er-Set` bzw. `Gewellt` öffnet heute die Kasse, statt die Option zu wählen.

```html
      <p style="margin:22px 0 0;font-weight:500" id="setlabel">Setgröße wählen</p>
      <div class="wahl" id="wahl" role="group" aria-labelledby="setlabel">
        <button type="button" aria-pressed="true"
                data-variante="58514654462336" data-preis="19.95" data-pro-set="5">5er-Set<small>19,95 €</small></button>
        <button type="button" aria-pressed="false"
                data-variante="58514654495104" data-preis="39.95" data-pro-set="20">20er-Set<small>39,95 €</small></button>
      </div>
```

### 1.4 `kauf.js` — neue Datei, vollständig

Wird nur auf den fünf Produktseiten geladen (`<script src="kauf.js" defer></script>`, ganz unten statt des bisherigen Inline-Blocks). Ersetzt 11.032 Bytes fünffach duplizierten Code. Die Rabattstufen stehen genau einmal.

```js
/* ==========================================================================
   SIPRA — kauf.js
   Mengenstaffel, Kassenzettel und Kauf-Link der fünf Produktseiten.
   Nur auf Produktseiten laden (defer, ganz unten).

   Die Rabattstufen stehen genau EINMAL: in der Zeile STUFEN. Wer die
   Shopify-Automatikrabatte ändert, ändert ausschließlich diese Zeile.

   Der Abzug wird IMMER abgerundet (Math.floor auf Cent). Die Seite darf nie
   mehr versprechen, als die Kasse abzieht — eine Abweichung nach unten ist
   eine falsche Preisangabe, eine nach oben ist eine gute Überraschung.

   Kein Tracking, keine Cookies. Das macht ausschliesslich consent.js.
   ========================================================================== */

(function () {
  'use strict';

  var STUFEN = { 1: 0, 2: 0.10, 3: 0.15, 5: 0.20 };
  var KASSE  = 'https://sipra-5870.myshopify.com/cart/';

  var g = document.getElementById('menge');
  if (!g) return;

  var d        = g.dataset;
  var vid      = d.variante;
  var basis    = parseFloat(d.preis);
  var proSet   = parseInt(d.proSet || '1', 10);
  var einheit  = d.einheit   || '';
  var einheitM = d.einheitMz || '';
  var wort     = d.wort      || 'Stück';
  var wortM    = d.wortMz    || 'Stück';
  var menge    = 1;

  var thumbs = document.getElementById('thumbs');
  var gross  = document.getElementById('gross');
  var wahl   = document.getElementById('wahl');

  function $(id)   { return document.getElementById(id); }
  function eur(n)  { return n.toFixed(2).replace('.', ',') + ' €'; }
  function cent(n) { return Math.round(n * 100) / 100; }

  function rechne(m) {
    var roh   = cent(basis * m);
    var satz  = STUFEN[m] || 0;
    var abzug = Math.floor(roh * satz * 100) / 100;
    return { roh: roh, satz: satz, abzug: abzug, zahlung: cent(roh - abzug) };
  }

  /* Inhaltszeile: "15 Halme · 3,39 € je Halm" bzw. "je Stück 18,66 €" */
  function inhalt(m) {
    var r = rechne(m);
    if (proSet > 1 && einheitM) {
      var je = Math.ceil(r.zahlung / (m * proSet) * 100) / 100;
      return (m * proSet) + ' ' + einheitM + ' · ' + eur(je) + ' je ' + einheit;
    }
    if (m === 1) return '';
    return 'je ' + wort + ' ' + eur(Math.ceil(r.zahlung / m * 100) / 100);
  }

  function zeilenFuellen() {
    Array.prototype.forEach.call(g.querySelectorAll('input[name="menge"]'), function (i) {
      var m   = parseInt(i.value, 10);
      var r   = rechne(m);
      var box = i.nextElementSibling;
      if (!box) return;
      var t = box.querySelector('.js-titel');
      var s = box.querySelector('.js-inhalt');
      var p = box.querySelector('.js-preis');
      var a = box.querySelector('.js-spar');
      if (t) t.textContent = m + ' ' + (m === 1 ? wort : wortM);
      if (s) s.textContent = inhalt(m);
      if (p) p.textContent = eur(r.zahlung);
      if (a) a.textContent = r.abzug > 0 ? '−' + Math.round(r.satz * 100) + ' % im Checkout' : '';
    });
  }

  function markiereThumb(src) {
    if (!thumbs) return;
    Array.prototype.forEach.call(thumbs.querySelectorAll('button'), function (x) {
      x.setAttribute('aria-pressed', String(x.getAttribute('data-src') === src));
    });
  }

  function zeichnen() {
    var r = rechne(menge);

    if ($('kz-links')) $('kz-links').textContent =
      menge + ' ' + (menge === 1 ? wort : wortM) + ' × ' + eur(basis);
    if ($('kz-roh')) $('kz-roh').textContent = eur(r.roh);

    var ab = $('kz-ab');
    if (ab) {
      if (r.abzug > 0) {
        ab.hidden = false;
        $('kz-satz').textContent     = 'Mengenrabatt ' + Math.round(r.satz * 100) + ' %';
        $('kz-abzug').textContent    = '− ' + eur(r.abzug);
        $('kz-endlabel').textContent = 'Im Checkout zu zahlen';
      } else {
        ab.hidden = true;
        $('kz-endlabel').textContent = 'Gesamt';
      }
    }
    if ($('kz-end')) $('kz-end').textContent = eur(r.zahlung);

    var naechste = menge === 1 ? 'Ab 2 Artikeln zieht der Checkout 10 % ab. '
                 : menge === 2 ? 'Ab 3 Artikeln sind es 15 %. '
                 : menge === 3 ? 'Ab 5 Artikeln sind es 20 %. ' : '';
    if ($('kz-hinweis')) $('kz-hinweis').textContent = naechste +
      'Gezählt werden alle Artikel im Warenkorb, auch verschiedene. Der Abzug passiert ' +
      'automatisch, ohne Code.';

    if ($('preis'))      $('preis').textContent      = eur(r.zahlung);
    if ($('preislabel')) $('preislabel').textContent = menge > 1 ? 'für ' + menge + ' ' + wortM : '';
    if ($('stueck'))     $('stueck').textContent     = inhalt(menge);
    if ($('barpreis'))   $('barpreis').textContent   = eur(r.zahlung);

    var url = KASSE + vid + ':' + menge;
    ['kaufen', 'kaufen2', 'barlink'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.href = url;
      if (id !== 'barlink') el.textContent = 'Jetzt kaufen · ' + eur(r.zahlung);
    });

    if ($('kaufstatus')) $('kaufstatus').textContent =
      menge + ' ' + (menge === 1 ? wort : wortM) + ', ' + eur(r.zahlung) + ' im Checkout zu zahlen.';
  }

  g.addEventListener('change', function (e) {
    if (!e.target || e.target.name !== 'menge') return;
    menge = parseInt(e.target.value, 10);
    zeichnen();
  });

  if (wahl) {
    wahl.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-variante]'); if (!b) return;
      Array.prototype.forEach.call(wahl.querySelectorAll('button'), function (x) {
        x.setAttribute('aria-pressed', 'false');
      });
      b.setAttribute('aria-pressed', 'true');
      vid = b.dataset.variante;
      if (b.dataset.preis)  basis  = parseFloat(b.dataset.preis);
      if (b.dataset.proSet) proSet = parseInt(b.dataset.proSet, 10);
      if (b.dataset.bild && gross) {
        gross.src = b.dataset.bild;
        if (b.dataset.bildAlt) gross.alt = b.dataset.bildAlt;
        markiereThumb(b.dataset.bild);
      }
      zeilenFuellen();
      zeichnen();
    });
  }

  if (thumbs && gross) {
    thumbs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-src]'); if (!b) return;
      gross.src = b.getAttribute('data-src');
      if (b.dataset.alt) gross.alt = b.dataset.alt;
      markiereThumb(b.getAttribute('data-src'));
    });
  }

  zeilenFuellen();
  zeichnen();
})();
```

---

## 2. Änderungen an `brand.css`

### 2.1 ERSETZEN: Zeilen 209–216 (`.thumbs`-Block)

```css
.pdp > *, .galerie { min-width: 0; }
.thumbs {
  display: flex; gap: 10px; margin-top: 12px;
  overflow-x: auto; -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory; scrollbar-width: none; padding-bottom: 4px;
}
.thumbs::-webkit-scrollbar { display: none; }
.thumbs button {
  flex: 0 0 74px; width: 74px; aspect-ratio: 1; padding: 0; cursor: pointer;
  background: var(--papier-2); border: 1px solid var(--rahmen);
  border-radius: 9px; overflow: hidden; scroll-snap-align: start;
}
.thumbs button[aria-pressed="true"] { border-color: var(--akzent); border-width: 2px; }
.thumbs img { width: 100%; height: 100%; object-fit: cover; }
```

### 2.2 ERSETZEN: Zeilen 218–263 komplett (`.preis-gross` bis Ende `.sparbox`)

Damit verschwinden `.wahl.mengen`, `.wahl a.deal` und `.pop` ersatzlos.

```css
.preis-gross { font-size: 1.7rem; font-weight: 700; }
.preis-label { font-size: .95rem; font-weight: 500; color: var(--grau); }
.steuer      { font-size: .88rem; color: var(--grau); margin-top: -.2em; }
.krume       { font-size: .85rem; margin: 0 0 10px; }
.krume a     { color: var(--akzent); text-decoration: none; }
.krume a:hover { text-decoration: underline; }
.vertrauen   { font-size: .86rem; color: var(--tinte-2); margin-top: 10px; }
.vertrauen a { color: var(--akzent); }

/* ---------- Varianten-Wähler (Setgröße, Form) --------------------------- */

.wahl { display: flex; gap: 10px; flex-wrap: wrap; margin: 10px 0 0; }
.wahl button {
  font: inherit; color: inherit; text-align: left; cursor: pointer;
  border: 1px solid var(--rahmen); background: var(--papier-2);
  border-radius: 10px; padding: 13px 18px; min-height: 44px;
  font-size: .93rem; line-height: 1.3;
  transition: border-color .15s ease, background .15s ease;
}
.wahl button:hover { border-color: #C9BDF0; }
.wahl small { display: block; color: var(--grau); font-size: .78rem; }
.wahl button[aria-pressed="true"] { border-color: var(--akzent); background: var(--akzent); color: #fff; }
.wahl button[aria-pressed="true"] small { color: rgba(255,255,255,.85); }

/* ---------- Mengenstaffel: gestapelte Zeilen ---------------------------- */

.mengen { border: 0; padding: 0; margin: 26px 0 0; }
.mengen legend { padding: 0; margin-bottom: 10px; font-weight: 600; font-size: .97rem; }

.mz { position: relative; display: block; margin-bottom: 8px; cursor: pointer; }
.mz input { position: absolute; opacity: 0; width: 0; height: 0; }

.mz-box {
  display: flex; align-items: center; gap: 14px; min-height: 60px;
  border: 1px solid var(--rahmen); background: var(--papier-2);
  border-radius: 12px; padding: 12px 16px 12px 46px;
  transition: border-color .15s ease, box-shadow .15s ease, background .15s ease;
}
.mz-box::before {
  content: ""; position: absolute; left: 16px; top: 50%; transform: translateY(-50%);
  width: 18px; height: 18px; border-radius: 50%;
  border: 1.5px solid #C9BDF0; background: #fff;
}
.mz:hover .mz-box { border-color: #C9BDF0; }
.mz input:checked + .mz-box {
  border-color: var(--akzent); box-shadow: inset 0 0 0 1px var(--akzent); background: #FBFAFF;
}
.mz input:checked + .mz-box::before { border-color: var(--akzent); box-shadow: inset 0 0 0 4px var(--akzent); }
.mz input:focus-visible + .mz-box { outline: 3px solid var(--akzent); outline-offset: 2px; }

.mz-l { flex: 1; min-width: 0; }
.mz-t { display: block; font-size: 1rem; font-weight: 700; line-height: 1.25; }
.mz-s { display: block; font-size: .82rem; color: var(--grau); }
.mz-r { text-align: right; white-space: nowrap; }
.mz-p { display: block; font-size: 1rem; font-weight: 700; }
.mz-spar {
  display: inline-block; margin-top: 3px; padding: 1px 9px;
  background: #EFEAFB; color: var(--akzent);
  border-radius: 999px; font-size: .72rem; font-weight: 700;
}
.mz input:checked + .mz-box .mz-spar { background: var(--akzent); color: #fff; }

.mz-marke {
  position: absolute; top: -8px; right: 14px; z-index: 1;
  background: var(--papier-2); color: var(--akzent);
  box-shadow: inset 0 0 0 1px var(--cyan);
  font-size: .64rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase;
  padding: 2px 10px; border-radius: 999px; white-space: nowrap;
}

/* ---------- Kassenzettel: dieselbe Reihenfolge wie im Checkout ---------- */

.kassenzettel {
  margin: 16px 0 20px; padding: 14px 16px;
  border: 1px solid var(--rahmen); border-radius: 12px;
  background: var(--papier-2); font-size: .91rem; overflow-wrap: anywhere;
}
.kz-z { display: flex; justify-content: space-between; gap: 14px; padding: 3px 0; color: var(--tinte-2); }
.kz-z[hidden] { display: none; }
.kz-z.ab  { color: var(--akzent); font-weight: 600; }
.kz-z.end { border-top: 1px solid var(--rahmen); margin-top: 8px; padding-top: 10px;
            color: var(--tinte); font-weight: 700; font-size: 1rem; }
.kz-f { margin: 10px 0 0; font-size: .8rem; line-height: 1.5; color: var(--grau); }
```

### 2.3 ERSETZEN: Zeilen 156–162 (`.schritt`)

```css
/* Schrittname im Produktraster — ein Wort erklärt sich, eine Ziffer nicht.
   Zwei Kacheln mit „Aufschlagen" sind sichtbar Absicht, zwei mit „1" sehen
   aus wie ein Fehler. */
.schritt {
  display: inline-block; margin-right: 8px; padding: 2px 9px;
  border-radius: 999px; background: var(--akzent); color: #fff;
  font-size: .66rem; font-weight: 700; letter-spacing: .05em;
  text-transform: uppercase; vertical-align: 2px; white-space: nowrap;
}
```

### 2.4 ERSETZEN: Zeilen 293–303 (Cookie-Banner)

```css
.cookiebar {
  position: fixed; left: 16px; right: 16px; bottom: 16px; z-index: 100;
  background: var(--papier-2); border: 1px solid var(--rahmen);
  border-radius: var(--radius); padding: 18px 20px;
  box-shadow: 0 10px 34px rgba(34,21,72,.18);
  display: flex; gap: 16px; align-items: center; flex-wrap: wrap;
  max-width: 720px; margin: 0 auto;
}
.cookiebar p { margin: 0; font-size: .88rem; flex: 1 1 280px; }
/* Beide Schaltflächen bewusst GLEICH gewichtet. Ein hervorgehobenes
   „Akzeptieren" neben einem blassen „Nur Notwendige" ist der Standard-
   Angriffspunkt gegen die Wirksamkeit der Einwilligung. */
.cookiebar .knoepfe { display: flex; gap: 10px; flex-wrap: wrap; }
.cookiebar .knoepfe .btn {
  flex: 1 1 150px; padding: 12px 18px; font-size: .9rem; text-align: center;
  background: var(--papier-2); color: var(--akzent);
  border: 2px solid var(--akzent); box-shadow: none;
}
.cookiebar .knoepfe .btn:hover { background: #F1ECFF; box-shadow: none; }
```

### 2.5 ERSETZEN: Zeilen 318–333 (beide Media-Queries)

```css
@media (max-width: 900px) {
  .pdp { grid-template-columns: 1fr; gap: 32px; }
  .fuss .cols { grid-template-columns: 1fr 1fr; gap: 26px; }
  .gpsr .cols { grid-template-columns: 1fr; }
  /* Kaufleiste ab hier, weil ab hier auch das Kaufpanel wegscrollt */
  .buybar { display: flex; }
  body.hat-buybar { padding-bottom: calc(88px + env(safe-area-inset-bottom)); }
  /* Banner ÜBER die Kaufleiste setzen, nicht darüberlegen */
  body.hat-buybar .cookiebar { bottom: calc(96px + env(safe-area-inset-bottom)); }
}
@media (max-width: 749px) {
  section { padding: 52px 0; }
  .raster { grid-template-columns: 1fr 1fr; gap: 18px 14px; }
  .raster--vier { grid-template-columns: 1fr 1fr; }
  .spalten, .reihe { grid-template-columns: 1fr; }
  .reihe { gap: 30px; }
  .hero { min-height: 68vh; }
  .kopf .wrap { gap: 12px; }
  .nav { min-width: 0; overflow-x: auto; gap: 4px; scrollbar-width: none; }
  .nav::-webkit-scrollbar { display: none; }
  .nav a { white-space: nowrap; display: flex; align-items: center; min-height: 44px; padding: 0 8px; font-size: .87rem; }
  .logo { min-height: 44px; }
  /* Zwei gleichzeitig sichtbare Weichzeichner kosten jeden Scroll-Frame.
     Beide Flächen sind zu 96 % deckend – der Effekt war ohnehin unsichtbar. */
  .kopf, .buybar { backdrop-filter: none; background: #F7F5FD; }
  .steuer { font-size: .9rem; }
  .band { font-size: .84rem; padding: 10px 14px; }
  .eyebrow { font-size: .76rem; letter-spacing: .12em; }
}
```

### 2.6 EINFÜGEN am Dateiende (nach der `prefers-reduced-motion`-Regel)

```css
/* ---------- Zugänglichkeit + Kleinkram ---------------------------------- */

.vh {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}
.skip { position: absolute; left: -9999px; }
.skip:focus {
  position: fixed; left: 16px; top: 16px; z-index: 200;
  background: var(--papier-2); color: var(--tinte); text-decoration: none;
  padding: 12px 18px; border-radius: 10px; box-shadow: 0 6px 20px rgba(34,21,72,.2);
}
main:focus { outline: none; }
[id] { scroll-margin-top: 76px; }   /* sticky Kopf ist 63 px hoch */

.raster--vier { grid-template-columns: repeat(4, 1fr); }

/* Tap-Ziele auf 44 px. Das Padding sass bisher am <details>, nicht am
   <summary> — ein Tipp daneben hat gar nichts geöffnet. */
.fuss a { padding: 11px 0; }
.faq details { padding: 0; }
.faq summary { padding: 15px 0; min-height: 44px; }

.fussknopf {
  font: inherit; font-size: .89rem; color: var(--tinte-2);
  background: none; border: 0; padding: 11px 0; cursor: pointer;
  text-align: left; display: block;
}
.fussknopf:hover { color: var(--akzent); text-decoration: underline; }

/* 25 Zeichen ohne Trennstelle: die Mailadresse sprengt sonst das Fussraster */
.fuss a, .fuss p, .specs td, .specs th, .gpsr { overflow-wrap: anywhere; }

.formularlinie {
  display: block; height: 1.5em; max-width: 420px;
  border-bottom: 1px solid var(--tinte-2); margin: .2em 0 1.1em;
}

@media (forced-colors: active) {
  .mz input:checked + .mz-box,
  .wahl button[aria-pressed="true"],
  .thumbs button[aria-pressed="true"] { outline: 3px solid Highlight; outline-offset: -3px; }
  .mz-spar, .mz-marke, .schritt { border: 1px solid currentColor; }
}
```

---

## 3. Änderungen je Datei

### 3.0 Bausteine — einmal ausgeschrieben, mehrfach eingesetzt

**BAUSTEIN A — Kopf.** Ersetzt in **allen 12 Dateien** alles von `<div class="band">` bis einschließlich `</header>`.

```html
<div class="band">Kostenloser Versand · Lieferung 10–15 Werktage · 14 Tage Widerrufsrecht</div>

<a class="skip" href="#inhalt">Zum Inhalt springen</a>

<header class="kopf">
  <div class="wrap">
    <a class="logo" href="index.html"><svg viewBox="0 0 22 26" aria-hidden="true"><path d="M4 9h14l-1.6 14H5.6Z"/><path d="M13 9l5.5-6.5"/></svg>Sipra</a>
    <nav class="nav" aria-label="Hauptmenü">
      <a href="index.html#shop">Produkte</a>
      <a href="ueber-uns.html">Warum Sipra</a>
      <a href="hilfe.html">Hilfe</a>
    </nav>
  </div>
</header>

<main id="inhalt" tabindex="-1">
```

*(In `index.html` das erste Nav-Ziel auf `#shop` kürzen.)*

**BAUSTEIN B — Fuß.** Ersetzt in **allen 12 Dateien** alles von `<footer class="fuss">` bis einschließlich `</footer>`.

```html
</main>

<footer class="fuss">
  <div class="wrap">
    <div class="cols">
      <div><h4>Sipra</h4>
        <p>Wiederverwendbare Trinkhalme in Glasoptik. Sieht aus wie Glas, splittert nicht wie Glas.</p>
        <p>Benjamin Nino Zänker<br>Hindenburgdamm 135<br>12203 Berlin</p>
        <a href="mailto:bnjmn.business0@gmail.com">bnjmn.business0@gmail.com</a>
        <a href="tel:+4915906809155">+49 1590 6809155</a>
        <p style="margin-top:12px">Kleinunternehmer gemäß §&nbsp;19 UStG – keine ausgewiesene Umsatzsteuer.</p>
      </div>
      <div><h4>Shop</h4>
        <a href="trinkhalme.html">Trinkhalme</a>
        <a href="riffelglas.html">Trinkglas</a>
        <a href="matcha-set.html">Matcha-Set</a>
        <a href="eiswuerfelform.html">Eiswürfelform</a>
        <a href="milchaufschaeumer.html">Milchaufschäumer</a>
      </div>
      <div><h4>Service</h4>
        <a href="hilfe.html">Versand &amp; Lieferzeit</a>
        <a href="ueber-uns.html">Über uns</a>
        <a href="mailto:bnjmn.business0@gmail.com">Kontakt</a>
        <button type="button" class="fussknopf" data-cookie-einstellungen>Cookie-Einstellungen</button>
      </div>
      <div><h4>Rechtliches</h4>
        <a href="impressum.html">Impressum</a>
        <a href="agb.html">AGB</a>
        <a href="datenschutz.html">Datenschutz</a>
        <a href="widerruf.html">Widerrufsbelehrung</a>
      </div>
    </div>
    <div class="unten">© 2026 Sipra · Benjamin Nino Zänker</div>
  </div>
</footer>
```

**BAUSTEIN C — Kopfdaten.** In allen 12 Dateien:

- **suche:** `<link rel="preconnect" href="https://cdn.shopify.com" crossorigin>`
- **ersetze durch** (nur `index`, `trinkhalme`, `riffelglas`, `matcha-set`, `eiswuerfelform`, `milchaufschaeumer`): `<link rel="preconnect" href="https://cdn.shopify.com">`
- **ersetze durch** (in `ueber-uns`, `hilfe`, `impressum`, `agb`, `datenschutz`, `widerruf`): *ersatzlos löschen* — diese sechs Seiten laden kein einziges Bild von der CDN.
- In allen 12 Dateien direkt nach `<meta property="og:url" …>` einfügen:
```html
<meta property="og:site_name" content="Sipra">
<meta property="og:locale" content="de_DE">
<meta name="twitter:card" content="summary_large_image">
```
- In `agb.html`, `datenschutz.html`, `impressum.html`, `widerruf.html` **löschen**: `<meta name="robots" content="noindex">` — begründet in Abschnitt 5, Schritt 8.

**BAUSTEIN D — Bildparameter.** In den sechs bildtragenden Dateien an jede `cdn.shopify.com`-URL anhängen:

| wo | Anhang | Achtung |
|---|---|---|
| `<img>` in `.thumbs` | `&width=150` | Vorschau ist 74 px breit, geladen wurden bis 100 kB |
| `data-src` am Thumb-`<button>` | `&width=1200` | muss identisch mit dem Hauptbild sein, sonst zweiter Download |
| `<img id="gross">` | `&width=1200` | |
| `<img>` in `.karte .bild` | `&width=700` | |

**⚠️ Nicht mechanisch ersetzen:** URLs mit `?v=…` brauchen `&width=`, das Hero-Bild ohne Query braucht `?width=`. `…hero-glasoptik.jpg&width=600` liefert eine HTML-Fehlerseite statt eines Bildes.

Zusätzlich an **jedes** `<img>` `decoding="async"` anhängen (steht bisher genau einmal im ganzen Projekt).

**BAUSTEIN E — Cross-Sell.** Ersetzt auf allen fünf PDPs den `<div class="raster">`-Block im Abschnitt „Der Rest vom Ritual". Vier Karten statt drei, die eigene fällt raus, `class="raster raster--vier"`.

```html
    <h2 style="margin-bottom:10px">Der Rest vom Ritual</h2>
    <p class="sub" style="margin-bottom:24px">Ab 3 Artikeln zieht der Checkout 15 % ab –
       gezählt werden alle Artikel im Warenkorb, auch verschiedene.</p>
    <div class="raster raster--vier">
      <!-- KARTE TRINKHALME -->
      <a class="karte" href="trinkhalme.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-trinkhalme-set.webp?v=1784844895&width=700" alt="Trinkhalme in Glasoptik" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Halm rein</span> Trinkhalme</h3><div class="preis">ab 19,95 €</div>
      </a>
      <!-- KARTE RIFFELGLAS -->
      <a class="karte" href="riffelglas.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/Scb2b68dd7e1643f5868a38f16ae3c2f4J.webp?v=1784794229&width=700" alt="Trinkglas Riffeloptik" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Ins Glas</span> Trinkglas · 2er-Set</h3><div class="preis">34,95 €</div>
      </a>
      <!-- KARTE EISWÜRFELFORM -->
      <a class="karte" href="eiswuerfelform.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/S2488d92876014107a55a88921501e286b.webp?v=1784811250&width=700" alt="Eiswürfelform 2er-Set" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Eis dazu</span> Eiswürfelform · 2er-Set</h3><div class="preis">19,95 €</div>
      </a>
      <!-- KARTE MATCHA-SET -->
      <a class="karte" href="matcha-set.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/Sbbe15311c3fa434b8b05cf5d5ba4e332z.webp?v=1784825935&width=700" alt="Matcha-Set 4-teilig" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Aufschlagen</span> Matcha-Set · 4-teilig</h3><div class="preis">24,95 €</div>
      </a>
      <!-- KARTE MILCHAUFSCHÄUMER -->
      <a class="karte" href="milchaufschaeumer.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/S6de53df5a5c940d393c000670e0a0a55b.webp?v=1784844676&width=700" alt="Milchaufschäumer handbetrieben" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Aufschlagen</span> Milchaufschäumer</h3><div class="preis">21,95 €</div>
      </a>
    </div>
```
*(Je Seite die Karte des eigenen Produkts entfernen — es bleiben genau vier.)*

**BAUSTEIN F — zweiter Kaufknopf.** Auf allen fünf PDPs direkt vor dem GPSR-Abschnitt einsetzen:

```html
<section style="padding-top:0">
  <div class="wrap mittig" style="max-width:520px">
    <a class="btn btn--voll" id="kaufen2" rel="nofollow"
       href="https://sipra-5870.myshopify.com/cart/58514654462336:1">Jetzt kaufen · 19,95 €</a>
    <p class="vertrauen" style="margin-top:10px">Versandkostenfrei · 10–15 Werktage ·
       <a href="widerruf.html">14 Tage Widerrufsrecht</a></p>
  </div>
</section>
```
*(Varianten-ID je Seite austauschen; `kauf.js` überschreibt Link und Beschriftung ohnehin.)*

---

### 3.1 `index.html`

1. Baustein A, B, C, D.
2. **Hero-Bild.** suche Zeile 37–38, ersetze durch:
```html
  <img class="bg"
       src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-hero-glasoptik.jpg?width=1600"
       srcset="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-hero-glasoptik.jpg?width=800 800w,
               https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-hero-glasoptik.jpg?width=1200 1200w,
               https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-hero-glasoptik.jpg?width=1600 1600w"
       sizes="100vw"
       alt="Hand hält ein Glas mit Eis-Matcha und einem klaren Trinkhalm"
       fetchpriority="high" decoding="async">
```
3. **Shop-Überschrift.** suche Zeile 49–50, ersetze durch:
```html
    <h2>Der Halm – und was drumherum gebraucht wird.</h2>
    <p class="sub" style="margin-bottom:38px">Fünf Dinge, in der Reihenfolge, in der man sie
    benutzt: aufschlagen, Eis dazu, ins Glas, Halm rein. „Aufschlagen“ gibt es zweimal – der
    Bambusbesen löst Pulver, der Quirl schäumt Milch. Was in diese Kette nicht passt, nehmen
    wir nicht auf.</p>
```
4. **Schrittnummern → Wörter**, in den fünf Karten:
   - `<span class="schritt">1</span> Matcha-Set` → `<span class="schritt">Aufschlagen</span> Matcha-Set`
   - `<span class="schritt">1</span> Milchaufschäumer` → `<span class="schritt">Aufschlagen</span> Milchaufschäumer`
   - `<span class="schritt">2</span> Eiswürfelform` → `<span class="schritt">Eis dazu</span> Eiswürfelform`
   - `<span class="schritt">3</span> Trinkglas` → `<span class="schritt">Ins Glas</span> Trinkglas`
   - `<span class="schritt">4</span> Trinkhalme` → `<span class="schritt">Halm rein</span> Trinkhalme`
5. **Kartenreihenfolge.** Die Trinkhalm-Karte (Zeilen 89–96) an die **erste** Stelle vor die Matcha-Karte verschieben. Der Hero verkauft sie, der Seitentitel nennt sie – sie darf nicht Kachel fünf von sechs sein.
6. **Tote Mengenvorteil-Kachel → echtes Bündel.** suche Zeilen 98–107, ersetze durch:
```html
      <a class="karte" rel="nofollow"
         href="https://sipra-5870.myshopify.com/cart/58519376920960:1,58516720189824:1,58514654462336:1">
        <div class="bild" style="display:grid;place-items:center;text-align:center;padding:24px;background:var(--dunkel)">
          <div>
            <div style="color:var(--akzent-h);font-weight:700;margin-bottom:8px">Eiskaffee-Set</div>
            <div style="color:#CFC5EE;font-size:.86rem;line-height:1.5">Eiswürfelform + Trinkglas +
            Trinkhalme.<br>Drei Artikel – der Checkout zieht 15 % ab.</div>
          </div>
        </div>
        <h3>Eiskaffee-Set · 3 Artikel</h3>
        <div class="preis">74,85 € – im Checkout 63,63 €</div>
      </a>
```
   ⚠️ Erst nach dem Testkauf aus Schritt 1 freigeben. Weicht der Checkout ab, Zahl korrigieren.
7. **Absolute Aussage über Edelstahl.** suche `Geht nicht kaputt, aber du schmeckst Metall` → ersetze durch `Hält praktisch ewig, aber du schmeckst Metall`.
8. **Ungenannte Quelle.** suche `genau darum geht die Diskussion auf TikTok.` → ersetze durch `Genau daran entzündet sich die Diskussion, wegen der es Sipra gibt.`
9. **PayPal-Käuferschutz als eigenes Versprechen.** suche Zeilen 164–167, ersetze durch:
```html
      <div>
        <svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        <h4>Wenn etwas schiefgeht</h4><p>Du schreibst uns, wir klären es. Bei Zahlung mit PayPal
        greift zusätzlich deren Käuferschutz nach den Bedingungen von PayPal.</p>
      </div>
```
10. **Geschichte entdoppeln** (steht heute wortgleich auch auf `ueber-uns.html`). suche Zeilen 142–143, ersetze durch:
```html
    <p>Dann Edelstahl, dann Silikon. Beides hatte seinen eigenen Haken.</p>
    <p class="em">Übrig blieb dieser Halm: durchsichtig wie Glas, aus Kunststoff, mit
    Reinigungsbürste. <a href="ueber-uns.html" style="color:#fff">Die ganze Geschichte →</a></p>
```
11. **FAQ Zahlarten.** suche `<p>PayPal, Klarna, Apple&nbsp;Pay, Google&nbsp;Pay sowie Kredit- und Debitkarte. Die Zahlung läuft über den gesicherten Shopify-Checkout.</p>` → ersetze durch:
```html
        <p>PayPal, Klarna, Shop&nbsp;Pay, Visa und Mastercard. Apple&nbsp;Pay und Google&nbsp;Pay
        erscheinen je nach Gerät und Browser. Die Zahlung läuft über den gesicherten
        Shopify-Checkout – dabei wechselst du auf unsere Checkout-Adresse.</p>
```
12. **Neue FAQ-Zeile** direkt danach einfügen:
```html
      <details><summary>Wie funktioniert der Mengenrabatt?</summary>
        <p>Er greift automatisch im Checkout, ohne Code: ab 2 Artikeln 10 %, ab 3 Artikeln 15 %,
        ab 5 Artikeln 20 %. Gezählt werden alle Artikel im Warenkorb – auch verschiedene. Ein
        Matcha-Set plus ein Trinkglas sind also schon zwei.</p></details>
```
13. **Organization-Schema.** Vor `</head>` einfügen (die Startseite hat heute null strukturierte Daten):
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Organization",
"name":"Sipra","url":"https://sipra.shop/","logo":"https://sipra.shop/Logo.jpg",
"email":"bnjmn.business0@gmail.com","telephone":"+4915906809155",
"address":{"@type":"PostalAddress","streetAddress":"Hindenburgdamm 135","postalCode":"12203","addressLocality":"Berlin","addressCountry":"DE"}}
</script>
```
   Sobald TikTok- und Instagram-Profil stehen, `"sameAs":["…","…"]` ergänzen. Vorher weglassen — ein Platzhalter im Schema ist schlechter als kein Feld.

---

### 3.2 `trinkhalme.html`

1. Baustein A, B, C, D, E, F.
2. **`data-`Werte des Mengenwählers** (Abschnitt 1.1): `data-variante="58514654462336"` `data-preis="19.95"` `data-pro-set="5"` `data-einheit="Halm"` `data-einheit-mz="Halme"` `data-wort="Set"` `data-wort-mz="Sets"`.
3. **Eyebrow.** suche `<div class="eyebrow">Wiederverwendbar · 30 cm</div>` → `<div class="eyebrow">Schritt 4 · Halm rein · 30 cm</div>`
4. **Setwähler → Schalter:** Zeilen 70–75 durch den Block aus 1.3 ersetzen. Die alte `<p style="margin:24px 0 0;font-weight:500">Menge – je mehr, desto günstiger</p>` ersatzlos löschen (die `<legend>` übernimmt).
5. **Preisblock, Mengenkacheln, Sparbox** (Zeilen 66–88) durch 1.1 ersetzen, **CTA-Block** (Zeilen 90–92) durch 1.2 ersetzen.
6. **Thumbnails:** `aria-current="true"` → `aria-pressed="true"`, dem zweiten Button `aria-pressed="false"` geben, beiden `data-alt` mitgeben:
```html
        <button type="button" aria-pressed="true" data-alt="Sipra Trinkhalme in Glasoptik, freigestellt auf hellem Grund"
                data-src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-trinkhalme-set.webp?v=1784844895&width=1200">
```
   Zweiter Button `data-alt="Reinigungsbürste im Halm"`.
7. **Specs-Tabelle:** jedem `<th>` `scope="row"` geben.
8. **Neuer Abschnitt** direkt nach `</section>` des Kaufblocks (Zeile 103), vor `<section class="hellgruen">`. Grund: Ziel jeder Anzeige, und bisher steht auf dieser Seite kein Satz darüber, warum es das Produkt gibt.
```html
<section class="dunkel">
  <div class="wrap mittig" style="max-width:700px">
    <h2>Warum es diesen Halm gibt</h2>
    <p>Er ist der Grund, warum es Sipra überhaupt gibt. Ende 2025 habe ich meine eigenen
    Glasstrohhalme weggeworfen – zwei hatten am Mundstück eine Stelle, die vorher nicht da war.</p>
    <p>Die Anforderungen waren am Ende überschaubar: sieht aus wie Glas, splittert nicht wie Glas.
    Durchsichtig, damit man sieht, ob er innen sauber ist. Und mit Bürste dabei, weil ein
    wiederverwendbarer Halm ohne Bürste keiner ist.</p>
    <p class="em">Alles andere im Shop kam erst danach dazu – deshalb steht der Halm auf Schritt 4
    und trotzdem am Anfang.</p>
  </div>
</section>
```
9. **JSON-LD** (Zeilen 16–25) ersetzen:
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"Product",
"name":"Sipra Trinkhalme in Glasoptik",
"description":"Wiederverwendbare Trinkhalme in Glasoptik aus Kunststoff, 30 cm, mit Reinigungsbürste.",
"brand":{"@type":"Brand","name":"Sipra"},
"image":"https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-trinkhalme-set.webp?v=1784844895",
"offers":[
{"@type":"Offer","name":"5er-Set","price":"19.95","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://sipra.shop/trinkhalme.html",
 "shippingDetails":{"@type":"OfferShippingDetails","shippingRate":{"@type":"MonetaryAmount","value":"0","currency":"EUR"},"shippingDestination":{"@type":"DefinedRegion","addressCountry":"DE"}},
 "hasMerchantReturnPolicy":{"@type":"MerchantReturnPolicy","applicableCountry":"DE","returnPolicyCategory":"https://schema.org/MerchantReturnFiniteReturnWindow","merchantReturnDays":14,"returnMethod":"https://schema.org/ReturnByMail","returnFees":"https://schema.org/ReturnShippingFees"}},
{"@type":"Offer","name":"20er-Set","price":"39.95","priceCurrency":"EUR","availability":"https://schema.org/InStock","url":"https://sipra.shop/trinkhalme.html"}]}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
{"@type":"ListItem","position":1,"name":"Sipra","item":"https://sipra.shop/"},
{"@type":"ListItem","position":2,"name":"Produkte","item":"https://sipra.shop/#shop"},
{"@type":"ListItem","position":3,"name":"Trinkhalme in Glasoptik"}]}
</script>
```
10. **og-Ergänzung** nach `og:title`:
```html
<meta property="og:type" content="product">
<meta property="og:description" content="Wiederverwendbare Trinkhalme in Glasoptik aus Kunststoff, 30 cm, mit Reinigungsbürste. 5er ab 19,95 €.">
```
11. **Buybar** (Zeilen 205–208) ersetzen:
```html
<div class="buybar">
  <span class="p"><small style="display:block;font-size:.7rem;font-weight:500;color:var(--grau)">Gesamt · inkl. Versand</small><span id="barpreis">19,95 €</span></span>
  <a class="btn" id="barlink" rel="nofollow" href="https://sipra-5870.myshopify.com/cart/58514654462336:1">Jetzt kaufen</a>
</div>
```
12. **Inline-Skript** (Zeilen 210–275) ersatzlos löschen, dafür vor `<script src="consent.js" defer></script>`:
```html
<script src="kauf.js" defer></script>
```
13. **FAQ-Antwort zur Haltbarkeit** entschärfen. suche `deshalb gibt es das 20er-Set zum günstigeren Stückpreis.` → ersetze durch `Wann er ersetzt gehört, steht in der <a href="hilfe.html">Pflege-Anleitung</a>.` — der Rest des Satzes bleibt.
14. FAQ-Abschnitt: `<section>` → `<section id="fragen">`.

---

### 3.3 `riffelglas.html`

1. Baustein A, B, C, D, E, F. Schritte 5–8, 10–12, 14 wie bei `trinkhalme.html`, mit:
   - `data-variante="58516720189824"` `data-preis="34.95"` `data-pro-set="2"` `data-einheit="Glas"` `data-einheit-mz="Gläser"` `data-wort="Set"` `data-wort-mz="Sets"`
2. **Eyebrow.** suche `<div class="eyebrow">2er-Set · 530 ml · ohne Halm</div>` → `<div class="eyebrow">Schritt 3 · Ins Glas · 530 ml · ohne Halm</div>`
3. **Formwähler → Schalter.** suche Zeilen 72–80, ersetze durch:
```html
      <p style="margin:22px 0 0;font-weight:500" id="setlabel">Form wählen</p>
      <div class="wahl" id="wahl" role="group" aria-labelledby="setlabel">
        <button type="button" aria-pressed="true"
                data-variante="58516720189824" data-preis="34.95" data-pro-set="2"
                data-bild="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/S154766205b90419b9bceaf36dc2a7133V.webp?v=1784794228&width=1200"
                data-bild-alt="Nahaufnahme der senkrechten Riffelung">Geriffelt<small>feine senkrechte Rillen</small></button>
        <button type="button" aria-pressed="false"
                data-variante="58519280058752" data-preis="34.95" data-pro-set="2"
                data-bild="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/S4942985b09e545aeb7281433546b4b1f9.webp?v=1784794228&width=1200"
                data-bild-alt="Glas mit welliger Kontur, gefüllt mit Eistee">Gewellt<small>glatte Wellenkontur</small></button>
      </div>
```
4. **Preis ohne ID** reparieren. suche `<div class="preis-gross">34,95 €</div>` und den Absatz darunter, ersetze durch den Block aus 1.1 (mit `id="preis"`).
5. **Fünf Thumbnails:** alle auf `aria-pressed` umstellen, `data-alt` je Button ergänzen, `&width=150` am `<img>`, `&width=1200` am `data-src`. Die Leiste ist bei 360 px 410 px breit und macht die Seite heute um 74 px seitwärts scrollbar — der neue `.thumbs`-Block aus 2.1 löst das.
6. **JSON-LD:** beide Formen als `offers`-Array, `url` auf `https://sipra.shop/riffelglas.html`, plus `shippingDetails`/`hasMerchantReturnPolicy` und BreadcrumbList wie oben.
7. **Uneinheitlicher Abstand:** `<p style="margin-top:22px">` am CTA fällt mit 1.2 ohnehin weg.

---

### 3.4 `matcha-set.html`

1. Baustein A, B, C, D, E, F.
2. `data-variante="58520543560064"` `data-preis="24.95"` `data-pro-set="1"` `data-wort="Set"` `data-wort-mz="Sets"` — `data-einheit` und `data-einheit-mz` **weglassen** (ein Bambusbesen hat keinen sinnvollen Stückpreis).
3. Preisblock/Mengenkacheln/Sparbox (Zeilen 61–76) durch 1.1, CTA (78–80) durch 1.2 ersetzen.
4. Thumbnails auf `aria-pressed` + `data-alt`, Specs `scope="row"`, Inline-Skript (193–237) durch `<script src="kauf.js" defer></script>`, Buybar wie 3.2/11.
5. JSON-LD: `"url"` → `https://sipra.shop/matcha-set.html`, `shippingDetails` + `hasMerchantReturnPolicy` + BreadcrumbList ergänzen.
6. og: `og:type=product` + `og:description` ergänzen.
7. FAQ-`<section>` → `<section id="fragen">`.

---

### 3.5 `eiswuerfelform.html`

Wie 3.4, mit:
- `data-variante="58519376920960"` `data-preis="19.95"` `data-pro-set="2"` `data-einheit="Form"` `data-einheit-mz="Formen"` `data-wort="Set"` `data-wort-mz="Sets"`
- Preisblock Zeilen 65–80, CTA 82–84.
- Vier Thumbnails auf `aria-pressed` + `data-alt`.
- Die mehrdeutige Kachelbeschriftung `1<small>2 Formen</small>` entfällt mit dem neuen Wähler: dort steht künftig „1 Set / 2 Formen · 9,98 € je Form".

---

### 3.6 `milchaufschaeumer.html`

Wie 3.4, mit:
- `data-variante="58520808948096"` `data-preis="21.95"` `data-pro-set="1"` `data-wort="Stück"` `data-wort-mz="Stück"`, `<legend>Wie viele Stück?</legend>`
- Preisblock Zeilen 61–76, CTA 78–80.
- **Unbelegte Haltbarkeitsaussage.** suche `Der Quirl funktioniert am ersten und am tausendsten Tag gleich.` → ersetze durch `Es gibt nichts, was leer werden oder sich abschalten kann.`
- Cross-Sell: Trinkhalme aufnehmen (Baustein E) — heute verlinkt ausgerechnet diese Seite das Kernprodukt nicht, und sie ist die einzige mit nur einem eingehenden Link im ganzen Shop.

---

### 3.7 `ueber-uns.html`

1. Baustein A, B, C.
2. **Herkunftsangabe neben dem Produkt.** suche Zeile 7, ersetze durch:
```html
<meta name="description" content="Hinter Sipra steht eine Person, kein Team: warum es die Marke gibt, was wir zusagen – und was wir bewusst nicht behaupten.">
```
3. suche Zeilen 34–37, ersetze durch:
```html
    <h1>Eine sehr kleine Marke.<br>Wirklich sehr klein.</h1>
    <p class="sub" style="font-size:1.05rem">Hinter Sipra steht keine Firma mit Team-Foto und
    Tischkicker, sondern eine Person: Benjamin, der auch die E-Mails beantwortet. Das hier ist
    die ehrliche Version der „Über uns“-Seite.</p>
```
4. **Überschrift und Absatz sind vertauscht.** suche `<h3>Wir behaupten nichts Unbelegtes</h3>` → ersetze durch `<h3>Steht es nicht da, wissen wir es nicht</h3>`
5. **Unbelegte Prüfung.** suche `<p>Von geprüften Lieferanten in Asien, direkt zu dir – ohne Zwischenlager. Deshalb sind` → ersetze durch `<p>Von Lieferanten in Asien, direkt zu dir – ohne Zwischenlager. Deshalb sind`
6. **Amazon-Antwort.** suche Zeilen 122–125, ersetze durch:
```html
      <details><summary>Warum sollte ich hier kaufen statt bei Amazon?</summary>
        <p>Musst du nicht. Was es hier gibt und dort nicht: fünf Sachen, die aufeinander
        abgestimmt sind, statt 200 Suchtreffer, die es nicht sind. Und Angaben, die dort
        aufhören, wo unser Wissen aufhört – auf jeder Produktseite steht, was uns der Lieferant
        schriftlich bestätigt hat und was nicht. „Spülmaschinenfest“ findest du bei uns nirgends,
        weil wir es nicht belegen können. Dafür dauert die Lieferung 10–15 Werktage, und
        Bewertungen gibt es noch keine. Wer beides braucht, ist bei Amazon besser aufgehoben.</p></details>
```
7. **PayPal-Käuferschutz** relativieren. suche `gesetzliche Gewährleistung, PayPal-Käuferschutz.` → ersetze durch `gesetzliche Gewährleistung. Bei Zahlung mit PayPal greift zusätzlich deren Käuferschutz nach den Bedingungen von PayPal.`
8. **Ritual-Schritte verlinken** (Zeilen 91–108): jede `<h4>` zum Link machen, Nummer zum Wort:
```html
        <h4><a href="matcha-set.html" style="text-decoration:none">Aufschlagen</a></h4>
        <h4><a href="eiswuerfelform.html" style="text-decoration:none">Eis dazu</a></h4>
        <h4><a href="riffelglas.html" style="text-decoration:none">Ins Glas</a></h4>
        <h4><a href="trinkhalme.html" style="text-decoration:none">Halm rein</a></h4>
```
9. **Doppelte Geschichte.** suche Zeilen 44–45 (`Ende 2025 ging ein Video … Weggeworfen.`) → ersetze durch:
```html
    <p>Wie es angefangen hat, steht kurz auf der Startseite: ein virales Video, zwei eigene
    Glasstrohhalme mit einer Stelle am Mundstück, die vorher nicht da war. Weggeworfen.</p>
```
10. **Unbelegte Haltung.** suche `passt, fliegt raus – auch wenn es sich gut verkaufen würde.` → ersetze durch `passt, nehmen wir nicht auf.`
11. og ergänzen: `og:type=website`, `og:description` (Text aus Punkt 2).

---

### 3.8 `hilfe.html`

1. Baustein A, B, C.
2. Versand-Abschnitt: `<section style="padding-top:0">` → `<section id="versand" style="padding-top:0">` (Ziel der Vertrauenszeile auf allen PDPs).
3. **Zeitleiste** nach der Versand-Tabelle (Zeile 47) einfügen:
```html
    <h3 style="margin-top:32px">Was nach der Bestellung passiert</h3>
    <table class="specs">
      <tr><th scope="row">Sofort</th><td>Bestellbestätigung per E-Mail mit deiner Bestellnummer.</td></tr>
      <tr><th scope="row">1–3 Werktage</th><td>Wir geben die Bestellung weiter, du bekommst die Sendungsnummer.</td></tr>
      <tr><th scope="row">10–15 Werktage</th><td>Zustellung durch DHL oder Hermes.</td></tr>
      <tr><th scope="row">Danach</th><td>14 Tage Zeit, es dir anders zu überlegen.</td></tr>
    </table>
```
4. **Rücksendeadresse.** suche `<tr><th>2. Zurücksenden</th><td>Innerhalb von 14 Tagen nach der Widerrufserklärung.</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">2. Zurücksenden</th><td>Innerhalb von 14 Tagen nach der Widerrufserklärung an:<br>
      Sipra – Benjamin Nino Zänker, Hindenburgdamm 135, 12203 Berlin</td></tr>
```
   Den übrigen `<th>` dieser und aller weiteren Tabellen `scope="row"` geben.
5. **Zoll.** suche die Zeile `<tr><th>Umsatzsteuer</th>…es kommt nichts dazu.</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">Umsatzsteuer</th><td>Wir sind Kleinunternehmer nach §&nbsp;19 UStG. Es wird
      <strong>keine Umsatzsteuer ausgewiesen</strong>.</td></tr>
      <tr><th scope="row">Zoll und Einfuhr</th><td>Du zahlst nur den angezeigten Preis. Unsere Ware
      wird ausserhalb der EU gefertigt und direkt versendet; sollten bei der Einfuhr Abgaben
      anfallen, tragen wir sie. <strong>Dir stellen wir nichts nach.</strong></td></tr>
```
   Das ist ein Versprechen, das der Inhaber selbst einhalten kann — die Alternative wäre, die Frage vorher mit dem Lieferanten zu klären. Kosten: im ungünstigen Fall Einfuhrumsatzsteuer zulasten der Marge. § 19 UStG befreit **nicht** von der Einfuhrumsatzsteuer.
6. **Rabatt, den es nicht gibt.** suche `<tr><th>Rabattcodes</th><td>Pro Bestellung gilt <strong>ein</strong> Code. Der Newsletter-Rabatt und ein Creator-Code lassen sich nicht kombinieren.</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">Mengenrabatt</th><td>Ab 2 Artikeln 10 %, ab 3 Artikeln 15 %, ab 5 Artikeln 20 %.
      Automatisch im Checkout, ohne Code. Gezählt werden alle Artikel im Warenkorb, auch
      verschiedene. Rabatte sind untereinander nicht kombinierbar – es greift immer einer.</td></tr>
```
7. **Zahlarten.** suche `<tr><th>Möglich</th><td>PayPal, Klarna, Apple&nbsp;Pay, Google&nbsp;Pay, Kredit- und Debitkarte</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">Möglich</th><td>PayPal, Klarna, Shop&nbsp;Pay, Visa, Mastercard.
      Apple&nbsp;Pay und Google&nbsp;Pay erscheinen je nach Gerät und Browser.</td></tr>
```
8. **Rückgabe-Widerspruch.** suche `Ausprobieren ist ausdrücklich erlaubt – so, wie du es im Laden auch dürftest.` → ersetze durch `Ausprobieren ist ausdrücklich erlaubt – so, wie du es im Laden auch dürftest. Wir schliessen das Widerrufsrecht für keine unserer Waren aus.`
9. **Kontakt-Abschnitt** ergänzen. suche `<p style="margin-top:24px"><a class="btn btn--hell" href="mailto:bnjmn.business0@gmail.com">bnjmn.business0@gmail.com</a></p>` → ersetze durch:
```html
    <p style="margin-top:24px"><a class="btn btn--hell" href="mailto:bnjmn.business0@gmail.com">bnjmn.business0@gmail.com</a></p>
    <p style="margin-top:14px"><a href="tel:+4915906809155" style="color:#fff">+49 1590 6809155</a>
    · werktags, am Wochenende kann es länger dauern.</p>
```
10. og ergänzen: `og:title`, `og:description`, `og:image` (`https://sipra.shop/Logo.jpg`), `og:type=website` — diese Seite erzeugt heute gar keine Vorschaukarte und ist genau die, die man einem Zweifelnden schickt.

---

### 3.9 `impressum.html`

1. Baustein A, B, C (inkl. Löschen des `noindex`).
2. **Telefon antippbar.** suche `<tr><th>Telefon</th><td>+49 1590 6809155</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">Telefon</th><td><a href="tel:+4915906809155">+49 1590 6809155</a></td></tr>
```
   Dem E-Mail-`<th>` ebenfalls `scope="row"` geben.
3. ⚠️ **Vor dem Deploy prüfen:** Shopify führt als Geschäftsnummer eine Nummer, die sich in den letzten beiden Ziffern unterscheidet. Eine der beiden ist falsch — eine nicht erreichbare Pflichtangabe im Impressum ist abmahnfähig. Richtige Nummer feststellen und in `impressum.html`, `widerruf.html`, `datenschutz.html`, Baustein B, Shopify-Shopdetails und den Shopify-Richtlinien angleichen.

---

### 3.10 `agb.html`

1. Baustein A, B, C (inkl. Löschen des `noindex`).
2. **Vertragsschluss.** suche § 2 Absatz (2) (Zeilen 46–50), ersetze durch:
```html
    <p>(2) Die Darstellung der Produkte im Onlineshop stellt kein rechtlich bindendes Angebot,
    sondern eine Aufforderung zur Bestellung dar. Mit dem Anklicken des Bestell-Buttons im
    Checkout gibst du eine verbindliche Bestellung ab. Unmittelbar danach erhältst du eine
    automatische Eingangsbestätigung per E-Mail; sie stellt noch keine Annahme dar. Der
    Kaufvertrag kommt zustande, sobald wir die Bestellung durch eine gesonderte
    Versandbestätigung annehmen oder die Ware versenden, spätestens jedoch mit Ablauf von fünf
    Werktagen nach Eingang deiner Bestellung.</p>
```
3. **Neuer § 2a** direkt danach einfügen (Art. 246c EGBGB — heute fehlt jede der vier Pflichtangaben):
```html
    <h2>§ 2a Vertragstext, Eingabefehler, Sprache</h2>
    <p>(1) <strong>Technische Schritte:</strong> Du wählst die Ware auf sipra.shop aus, klickst auf
    „Jetzt kaufen“ und wirst in den Checkout geleitet. Dort gibst du Liefer- und Zahlungsdaten
    ein, siehst eine Übersicht aller Angaben und schliesst die Bestellung mit dem Bestell-Button
    kostenpflichtig ab.</p>
    <p>(2) <strong>Eingabefehler:</strong> Vor dem Absenden kannst du alle Eingaben in der
    Bestellübersicht prüfen und über die Zurück-Funktion deines Browsers oder die
    Bearbeiten-Funktion im Checkout korrigieren. Mengen lassen sich im Warenkorb ändern, die
    Bestellung lässt sich jederzeit durch Schliessen des Fensters abbrechen.</p>
    <p>(3) <strong>Speicherung des Vertragstextes:</strong> Wir speichern den Vertragstext und
    senden dir die Bestelldaten sowie diese AGB per E-Mail zu. Die AGB kannst du jederzeit auf
    dieser Seite einsehen und ausdrucken. Deine vergangenen Bestellungen sind über den
    Bestätigungslink in der E-Mail einsehbar.</p>
    <p>(4) <strong>Vertragssprache:</strong> Der Vertragsschluss erfolgt ausschliesslich in
    deutscher Sprache.</p>
```
4. **Zahlarten angleichen.** suche § 4, ersetze durch:
```html
    <p>Die Zahlung erfolgt über die im Checkout angebotenen Zahlungsarten: PayPal, Klarna,
    Shop&nbsp;Pay, Visa und Mastercard; Apple&nbsp;Pay und Google&nbsp;Pay je nach Gerät und
    Browser. Der Kaufpreis ist mit Vertragsschluss fällig.</p>
```
5. **Mengenrabatt aufnehmen** — § 3 ergänzen um:
```html
    <p>(3) Mengenrabatte werden im Checkout automatisch berücksichtigt: ab 2 Artikeln 10 %,
    ab 3 Artikeln 15 %, ab 5 Artikeln 20 %, jeweils bezogen auf die Gesamtzahl der Artikel im
    Warenkorb. Rabatte sind nicht miteinander kombinierbar; es wird stets nur einer gewährt.</p>
```
6. ⚠️ Punkte 2–5 müssen **wortgleich** in die Shopify-Richtlinie „AGB" übernommen werden — der Vertrag wird dort geschlossen. Abweichungen zwischen beiden Fassungen sind eigenständig abmahnbar.

---

### 3.11 `datenschutz.html`

1. Baustein A, B, C (inkl. Löschen des `noindex`), `scope="row"` in allen vier Tabellen.
2. **Unwahre Pixel-Aussage.** suche Zeilen 80–82 (`Stand heute ist für diese Seite <strong>noch kein Pixel eingerichtet.</strong> …`) → **ersatzlos löschen**. `consent.js` enthält den Meta-Pixel `2118518402433213`; der Satz ist falsch, und er steht auf der Seite, die ein zweifelnder Kunde als erstes öffnet.
3. **Empfänger benennen.** In Abschnitt 4 nach der Tabelle einfügen:
```html
    <p>Aktiv ist derzeit der <strong>Meta-Pixel</strong> (Datensatz „Sipra“). Ein TikTok-Pixel ist
    vorbereitet, aber nicht aktiv und lädt nichts. Für die Erhebung und Übermittlung der Daten an
    Meta sind wir gemeinsam mit Meta Platforms Ireland Ltd. verantwortlich (Art. 26 DSGVO); das
    Wesentliche der Vereinbarung findest du in den Nutzungsbedingungen für Meta-Unternehmensdaten.
    Für die weitere Verarbeitung durch Meta ist Meta allein verantwortlich.</p>
```
4. **Platzhalter im Live-Text.** suche Zeilen 53–56, ersetze durch:
```html
    <p><strong>Hosting:</strong> Netlify, Inc., 512 2nd Street, Suite 200, San Francisco,
    CA 94107, USA. Mit dem Anbieter besteht ein Vertrag zur Auftragsverarbeitung nach
    Art. 28 DSGVO. Die Übermittlung in die USA stützt sich auf Standardvertragsklauseln und
    das EU-US Data Privacy Framework.</p>
```
   ⚠️ Vor dem Deploy gegenprüfen, dass Netlify tatsächlich der Hoster ist und die Firmierung mit deren DPA übereinstimmt. Ist es ein anderer Anbieter, dessen Angaben eintragen — aber **kein Platzhalter in eckigen Klammern darf live gehen**.
5. **Widerruf der Einwilligung.** suche `<tr><th>Widerruf</th><td>Jederzeit möglich – Browserdaten für diese Seite löschen, dann erscheint der Hinweis erneut. Der Widerruf wirkt für die Zukunft.</td></tr>` → ersetze durch:
```html
      <tr><th scope="row">Widerruf</th><td>Jederzeit mit einem Klick: Der Link
      <strong>„Cookie-Einstellungen“</strong> im Fussbereich jeder Seite öffnet den Hinweis erneut
      und setzt deine Entscheidung zurück. Der Widerruf wirkt für die Zukunft.</td></tr>
```
6. **Drittlandsgrundlage beim Versand.** suche `Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO – ohne diese Weitergabe könnten wir nicht` → ersetze durch:
```html
    Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO in Verbindung mit Art. 49 Abs. 1 lit. b DSGVO
    (Übermittlung zur Vertragserfüllung) – ohne diese Weitergabe könnten wir nicht
```
7. **Kaufknopf-Bezeichnung angleichen.** suche `Klickst du auf „In den Warenkorb“, wirst du` → ersetze durch `Klickst du auf „Jetzt kaufen“, wirst du`
8. **Stand aktualisieren:** `Stand: Juli 2026.` bleibt, Datum beim Deploy prüfen.

---

### 3.12 `widerruf.html`

1. Baustein A, B, C (inkl. Löschen des `noindex`).
2. **Telefon antippbar.** suche `Telefon: +49 1590 6809155` → ersetze durch `Telefon: <a href="tel:+4915906809155">+49 1590 6809155</a>`
3. **Widerspruch über drei Seiten auflösen.** suche Zeilen 81–87 (`<h2>Ausschluss und Erlöschen des Widerrufsrechts</h2>` samt beider Absätze) → ersetze durch:
```html
    <h2>Ausschluss des Widerrufsrechts</h2>
    <p>Für unser Sortiment gilt das Widerrufsrecht <strong>uneingeschränkt</strong>. Wir berufen
    uns auf keinen der gesetzlichen Ausschlussgründe. Ansehen, auspacken und prüfen ist
    ausdrücklich erlaubt – so wie im Laden auch.</p>
```
   Grund: `hilfe.html` und `index.html` versprechen die 14 Tage bedingungslos, `hilfe.html` legt gleichzeitig fest, dass im Konflikt der Rechtstext gilt. Ob die Ware überhaupt versiegelt geliefert wird, ist nicht belegt — die Behauptung einer Hygiene-Ausnahme wäre dann selbst eine unzulässige Beschränkung. Der Verzicht kostet ein paar Retouren und macht drei Seiten widerspruchsfrei.
4. **Unterstrich-Linien** (laufen bei 360 px 39 px aus dem Kasten). Ersetze im Formularkasten:
   - `<p style="margin:0 0 1.2em">_______________________________________________</p>` (zweimal) → `<span class="formularlinie"></span>`
   - `Bestellt am (*) ____________ / erhalten am (*) ____________` → `Bestellt am (*) <span class="formularlinie" style="display:inline-block;width:120px;height:1.2em;margin:0 6px -0.2em"></span> / erhalten am (*) <span class="formularlinie" style="display:inline-block;width:120px;height:1.2em;margin:0 6px -0.2em"></span>`
   - Die Zeilen `Name …: _______________________` und `Anschrift …: ___________________` analog mit `<span class="formularlinie"></span>` nach dem Doppelpunkt.
   - `Datum: ____________` → `Datum: <span class="formularlinie" style="display:inline-block;width:140px;height:1.2em;margin:0 6px -0.2em"></span>`
5. ⚠️ Punkt 3 muss **wortgleich** in die Shopify-Richtlinie „Widerrufsrecht" übernommen werden.

---

### 3.13 `consent.js`

1. **Ehrliche Rolle.** suche `box.setAttribute('role', 'dialog');` → ersetze durch `box.setAttribute('role', 'region');`
   Grund: Der Kasten wird als letztes Body-Element angehängt, ohne Fokusverschiebung und ohne Escape-Behandlung. Ein Dialog, den niemand ankündigt, ist keiner.
2. **Widerruf ermöglichen.** suche
```js
      speichern(wahl);
      box.remove();
      if (wahl === 'ja') pixelLaden();
```
   ersetze durch
```js
      speichern(wahl);
      box.remove();
      if (wahl === 'ja') { pixelLaden(); }
      else if (geladen) { location.reload(); }   /* Widerruf muss sofort wirken */
```
3. **Fußzeilen-Schalter.** Direkt vor dem Block `/* ---- Start ---- */` einfügen:
```js
  /* ---- Einwilligung widerrufen (Fusszeilen-Link auf jeder Seite) -------- */

  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-cookie-einstellungen]');
    if (!k) return;
    e.preventDefault();
    try {
      localStorage.removeItem(SCHLUESSEL);
      localStorage.removeItem(SCHLUESSEL + '_zeit');
    } catch (err) {}
    if (!document.querySelector('.cookiebar')) bannerZeigen();
  });
```
4. **Kürzerer Bannertext** (heute rund neun Zeilen auf 360 px). suche den `box.innerHTML =`-Block, ersetze den `<p>`-Teil durch:
```js
      '<p><strong>Kurz zu Cookies.</strong> Wir würden gern messen, welche Seiten ankommen. ' +
      'Ohne deine Zustimmung passiert das nicht – der Shop funktioniert trotzdem vollständig. ' +
      'Details im <a href="datenschutz.html">Datenschutz</a>.</p>' +
```
5. Kommentar in Zeile 5–6 stimmt jetzt mit dem Stylesheet überein (siehe 2.4) — nichts zu tun, aber nicht wieder auseinanderlaufen lassen.

---

## 4. Neue Dateien

### `robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://sipra.shop/sitemap.xml
```

### `sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://sipra.shop/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>
  <url><loc>https://sipra.shop/trinkhalme.html</loc><changefreq>weekly</changefreq><priority>0.9</priority></url>
  <url><loc>https://sipra.shop/riffelglas.html</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://sipra.shop/matcha-set.html</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://sipra.shop/eiswuerfelform.html</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://sipra.shop/milchaufschaeumer.html</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>
  <url><loc>https://sipra.shop/ueber-uns.html</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://sipra.shop/hilfe.html</loc><changefreq>monthly</changefreq><priority>0.6</priority></url>
  <url><loc>https://sipra.shop/impressum.html</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>
  <url><loc>https://sipra.shop/agb.html</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>
  <url><loc>https://sipra.shop/datenschutz.html</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>
  <url><loc>https://sipra.shop/widerruf.html</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>
</urlset>
```

### `_headers`

```
/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

# Bewusst KEIN payment=() in der Permissions-Policy: das schaltet die
# Payment Request API ab. Heute unschaedlich, weil die Kasse bei Shopify
# liegt — sobald ein Express-Button eingebettet wird, blockiert genau
# diese Zeile ihn, und der Fehler ist von aussen kaum zu finden.

# Eine Stunde statt einer Sekunde. Bewusst NICHT ein Jahr: die Dateinamen
# tragen keinen Versionsstempel, ein langer Cache wuerde jede Korrektur
# fuer Bestandsbesucher unsichtbar machen.
/brand.css
  Cache-Control: public, max-age=3600
/kauf.js
  Cache-Control: public, max-age=3600
/consent.js
  Cache-Control: public, max-age=3600

/Logo.jpg
  Cache-Control: public, max-age=31536000, immutable
```

### `404.html`

```html
<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seite nicht gefunden | Sipra</title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#5B2EE6">
<link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3E%3Crect%20width='64'%20height='64'%20rx='14'%20fill='%235B2EE6'/%3E%3Ctext%20x='32'%20y='45'%20font-family='Arial'%20font-size='38'%20font-weight='bold'%20fill='%23F9A8DC'%20text-anchor='middle'%3ES%3C/text%3E%3C/svg%3E">
<link rel="stylesheet" href="brand.css">
</head>
<body>

<div class="band">Kostenloser Versand · Lieferung 10–15 Werktage · 14 Tage Widerrufsrecht</div>

<a class="skip" href="#inhalt">Zum Inhalt springen</a>

<header class="kopf">
  <div class="wrap">
    <a class="logo" href="index.html"><svg viewBox="0 0 22 26" aria-hidden="true"><path d="M4 9h14l-1.6 14H5.6Z"/><path d="M13 9l5.5-6.5"/></svg>Sipra</a>
    <nav class="nav" aria-label="Hauptmenü">
      <a href="index.html#shop">Produkte</a>
      <a href="ueber-uns.html">Warum Sipra</a>
      <a href="hilfe.html">Hilfe</a>
    </nav>
  </div>
</header>

<main id="inhalt" tabindex="-1">
<section>
  <div class="wrap mittig" style="max-width:640px">
    <div class="eyebrow">Fehler 404</div>
    <h1>Diese Seite gibt es nicht.</h1>
    <p class="sub">Entweder hat sich ein Tippfehler in die Adresse geschlichen, oder wir haben
    die Seite umbenannt. Beides ärgerlich – hier geht es weiter:</p>
    <p style="margin-top:26px">
      <a class="btn" href="index.html#shop">Alle Produkte</a>
      <a class="btn btn--offen" href="hilfe.html" style="margin-left:8px">Versand &amp; Rückgabe</a>
    </p>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <div class="raster raster--vier">
      <a class="karte" href="trinkhalme.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/sipra-trinkhalme-set.webp?v=1784844895&width=700" alt="Trinkhalme in Glasoptik" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Halm rein</span> Trinkhalme</h3><div class="preis">ab 19,95 €</div>
      </a>
      <a class="karte" href="riffelglas.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/Scb2b68dd7e1643f5868a38f16ae3c2f4J.webp?v=1784794229&width=700" alt="Trinkglas Riffeloptik" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Ins Glas</span> Trinkglas · 2er-Set</h3><div class="preis">34,95 €</div>
      </a>
      <a class="karte" href="eiswuerfelform.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/S2488d92876014107a55a88921501e286b.webp?v=1784811250&width=700" alt="Eiswürfelform 2er-Set" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Eis dazu</span> Eiswürfelform · 2er-Set</h3><div class="preis">19,95 €</div>
      </a>
      <a class="karte" href="matcha-set.html">
        <div class="bild"><img src="https://cdn.shopify.com/s/files/1/1008/0233/1008/files/Sbbe15311c3fa434b8b05cf5d5ba4e332z.webp?v=1784825935&width=700" alt="Matcha-Set 4-teilig" loading="lazy" decoding="async" width="600" height="600"></div>
        <h3><span class="schritt">Aufschlagen</span> Matcha-Set · 4-teilig</h3><div class="preis">24,95 €</div>
      </a>
    </div>
  </div>
</section>
</main>

<footer class="fuss">
  <div class="wrap">
    <div class="cols">
      <div><h4>Sipra</h4>
        <p>Wiederverwendbare Trinkhalme in Glasoptik. Sieht aus wie Glas, splittert nicht wie Glas.</p>
        <p>Benjamin Nino Zänker<br>Hindenburgdamm 135<br>12203 Berlin</p>
        <a href="mailto:bnjmn.business0@gmail.com">bnjmn.business0@gmail.com</a>
        <a href="tel:+4915906809155">+49 1590 6809155</a>
        <p style="margin-top:12px">Kleinunternehmer gemäß §&nbsp;19 UStG – keine ausgewiesene Umsatzsteuer.</p>
      </div>
      <div><h4>Shop</h4>
        <a href="trinkhalme.html">Trinkhalme</a>
        <a href="riffelglas.html">Trinkglas</a>
        <a href="matcha-set.html">Matcha-Set</a>
        <a href="eiswuerfelform.html">Eiswürfelform</a>
        <a href="milchaufschaeumer.html">Milchaufschäumer</a>
      </div>
      <div><h4>Service</h4>
        <a href="hilfe.html">Versand &amp; Lieferzeit</a>
        <a href="ueber-uns.html">Über uns</a>
        <a href="mailto:bnjmn.business0@gmail.com">Kontakt</a>
        <button type="button" class="fussknopf" data-cookie-einstellungen>Cookie-Einstellungen</button>
      </div>
      <div><h4>Rechtliches</h4>
        <a href="impressum.html">Impressum</a>
        <a href="agb.html">AGB</a>
        <a href="datenschutz.html">Datenschutz</a>
        <a href="widerruf.html">Widerrufsbelehrung</a>
      </div>
    </div>
    <div class="unten">© 2026 Sipra · Benjamin Nino Zänker</div>
  </div>
</footer>

<script src="consent.js" defer></script>
</body>
</html>
```

### `kauf.js`
Vollständiger Inhalt steht in Abschnitt 1.4.

---

## 5. Reihenfolge der Umsetzung

**1. Gate — vor allem anderen, ohne Code (30 Minuten).**
Drei echte Warenkörbe bis zur Kassenansicht durchklicken und den tatsächlich abgezogenen Prozentsatz plus die Cent-Rundung notieren:
`/cart/58514654462336:2` · `:3` · `:5` und einmal gemischt `/cart/58514654462336:1,58520543560064:1`.
Die drei Automatikrabatte stehen alle auf `combinesWith:false` und überlappen sich ab 5 Artikeln — welcher greift, ist nirgends dokumentiert. Zieht Shopify nicht den höchsten, die drei Regeln durch eine gestaffelte ersetzen, **bevor** eine Zahl auf die Seite kommt. Bei der Gelegenheit prüfen, ob der Store noch auf „Opening soon" steht: Cart-Permalinks umgehen den Storefront-Passwortschutz nicht — dann führt jeder Kaufknopf auf eine Passwortabfrage.

**2. Rechts-Blocker (60 Minuten).** Datenschutzerklärung (3.11 Punkte 2–4), „Beliebt"-Badge weg (fällt mit 2.2 und dem neuen Wähler), jede „statt"-Konstruktion weg (fällt mit 1.4), Widerrufs-Widerspruch (3.12 Punkt 3). Vier Änderungen, die eine Abmahnung teurer machen als das gesamte erste Anzeigenbudget.

**3. Mengenwähler, Kassenzettel, `kauf.js`, `brand.css` (halber Tag).** Abschnitte 1 und 2 komplett, dazu 3.2–3.6. Danach alle fünf Seiten durchklicken: Stufen 1/2/3/5, Setwechsel bei Trinkhalmen, Formwechsel bei Riffelglas, Thumbnails, Buybar-Preis, Kauf-Link.

**4. Erstansicht auf dem Handy (1 Stunde).** Cookie-Banner über die Kaufleiste (2.4 + 2.5), Buybar ab 900 px, Nav und Tap-Ziele. Gegenprobe: echtes Telefon, `localStorage` geleert, Kaufknopf muss beim ersten Kontakt tippbar sein. Heute verdeckt der Banner 60 der 76 px der Kaufleiste — und jeder Besucher aus einer TikTok-Anzeige ist Erstbesucher.

**5. Kopf, Fuß, Band, Skip-Link, `<main>` (1 Stunde).** Bausteine A–C in allen 12 Dateien. Erledigt in einem Zug: die verwaiste Milchaufschäumer-Seite, die von Startseite und beiden Hauptprodukten unerreichbare Über-uns-Seite, drei verschiedene Navigationen, zwei Fußvarianten, zwei Bandtexte und WCAG 2.4.1.

**6. Bilder (1 Stunde).** Baustein D plus Hero-`srcset` (3.1 Punkt 2). 873 kB Bilddaten auf der ganzen Site, davon rund 60 % Verschwendung — allein die Vorschaubilder fallen von 436 kB auf 45 kB.

**7. Neue Dateien (30 Minuten).** Abschnitt 4 anlegen und mit deployen.

**8. SEO (1 Stunde).** JSON-LD je PDP inklusive `shippingDetails` und `hasMerchantReturnPolicy`, BreadcrumbList, Organization auf der Startseite, og-Ergänzungen, `rel="nofollow"` an allen myshopify-Links. **[USER]** Parallel im Shopify-Theme „Sipra 2026" in `layout/theme.liquid` einfügen, sonst indexiert Google zwei Sipras:
```liquid
{%- unless request.path contains '/checkouts' -%}<meta name="robots" content="noindex,nofollow">{%- endunless -%}
```

**9. Bestellwert (1 Stunde).** Eiskaffee-Set auf der Startseite (3.1 Punkt 6), Cross-Sells auf vier Karten (Baustein E), zweiter Kaufknopf (Baustein F). Erst jetzt, weil alles davon an Schritt 1 hängt.

**10. Text (2 Stunden).** 3.1 Punkte 3/7/8/9/10/11, 3.7 komplett, 3.8 komplett.

**Nach dem Deploy prüfen, nicht raten:** `curl -I https://sipra.shop/trinkhalme` gegen `…/trinkhalme.html` (Netlify liefert `.html`-Dateien meist auch endungslos aus — dann zwei URLs je Seite, per `_redirects` schließen). Und im Events-Manager gegenprüfen, ob `InitiateCheckout` überhaupt ankommt: `consent.js` feuert das Ereignis und navigiert unmittelbar danach weg.

**[USER], nicht Code, aber vor dem ersten Werbe-Euro fällig:** LUCID-Registrierung · Konformitätserklärung Lebensmittelkontakt für alle fünf Produkte (VO (EG) 1935/2004) · schriftliche Mehrweg-Bestätigung für die Trinkhalme (Einweg-Kunststoffhalme dürfen nicht in Verkehr gebracht werden) · Telefonnummer klären · eigene Mailadresse statt Gmail · AGB-Änderungen aus 3.10 in Shopify spiegeln.

---

## 6. Ausdrücklich verworfen

**Gegen die harten Verbote — wird nicht gebaut, egal wer es vorschlägt:**

1. **`'Du sparst … statt …'`** — steht heute fünfmal live (`trinkhalme.html:241`, `riffelglas.html:234`, `eiswuerfelform.html:217`, `matcha-set.html:212`, `milchaufschaeumer.html:213`). Ein Referenzpreis in Textform: die 59,85 € wurden nie verlangt. Fällt mit `kauf.js` ersatzlos weg. Der Mengenrabatt selbst ist zulässig — verboten ist die Vergleichsform, nicht der Rabatt. Damit ebenfalls verworfen: die vorgeschlagene Kachelbeschriftung **„5 · 79,80 € (statt 99,75 €)"** und jede Ergänzung, die die bestehende Sparbox nur um einen Satz erweitert und die Konstruktion damit zementiert.
2. **„Beliebt"-Badge** auf der 3er-Stufe aller fünf Seiten. Eine Aussage über das Kaufverhalten anderer bei null Bestellungen. *Zur Klarstellung, weil vier Audits die falsche Norm zitieren:* § 5b Abs. 3 UWG und Anhang Nr. 23b/23c erfassen **Bewertungen**. „Beliebt" ist eine Angabe über Verkaufszahlen, der richtige Haken ist § 5 Abs. 1 UWG. Ergebnis identisch — aber die Regel darf nicht falsch verallgemeinert werden: ein Badge „−15 %" ist zulässig, „meistgekauft" wird es, sobald es stimmt.
3. **„Bester Stückpreis"** als Ersatzbadge. Ohne Bezugsrahmen liest sich das als Spitzenstellungsbehauptung gegenüber dem Markt. Umgesetzt wird **„Günstigster Stückpreis der Staffel"** — arithmetisch nachrechenbar und nötig, weil bei Trinkhalmen das 20er-Set mit 2,00 € je Halm jede Staffelstufe unterbietet.
4. **„Bei 5 Sets entspricht der Rabatt genau einem Set."** Lädt zur Lesart „ein Set gratis" ein. Eine Zugabe ist rechtlich etwas anderes als ein Mengenrabatt und hat eigene Informationspflichten. Nutzen gering, Risiko unnötig.
5. **„Ersatz für die nächsten Jahre"** als Begründung für das 20er-Set. Unbelegte Haltbarkeitsaussage ohne Lieferantennachweis — und sie arbeitet gegen die eigene Rechtsposition: Kunststoff-Trinkhalme sind nur als **Mehrweg**produkt verkehrsfähig. Ein Text, der sie als planbar zu ersetzende Verbrauchsware darstellt, schwächt genau diese Einordnung. Der erste Teil desselben Vorschlags („wenn das Mundstück Kratzer bekommt … nicht weiterverwenden") ist gut und steht bereits in `hilfe.html` und im GPSR-Block.
6. **„Für alle, die keinen Glassplitter im Mund wollen."** (`index.html:49`) Transportiert das Verletzungsbild, das die Marke sich verboten hat, und behauptet indirekt ein Sicherheitsversprechen. Ersetzt — aber **nicht** durch die vorgeschlagene Gliederungsüberschrift „Fünf Sachen, eine Reihenfolge", die eine Nutzenaussage gegen eine Sortiments-Taxonomie tauscht. Der Ersatz in 3.1 Punkt 3 behält Nutzen und Erklärung.
7. **„aus Berlin" neben dem Produkt** (`ueber-uns.html:7` und `:34`, „kleines Berliner Unternehmen" in `:124`). Die Ware kommt aus Asien. Anschrift in Impressum, Fußzeile und GPSR-Block bleibt selbstverständlich — dort ist sie Pflicht.
8. **„Von geprüften Lieferanten"** und **„Der Quirl funktioniert am ersten und am tausendsten Tag gleich"**. Beides unbelegt, beides zwei Absätze neben „Wir behaupten nichts Unbelegtes". Ab 27.09.2026 gelten für Haltbarkeitsaussagen zusätzlich die verschärften Regeln der Richtlinie (EU) 2024/825.
9. **Newsletter-Anmeldung per `mailto` mit „5 % auf die erste Bestellung".** Werbe-E-Mails brauchen eine nachweisbare Einwilligung (§ 7 Abs. 2 Nr. 2 UWG); ein `mailto`-Link liefert keinen dokumentierten Double-Opt-In, keinen Art.-13-Hinweis an der Erhebungsstelle und keine Abmeldemechanik. Der richtige Teil des Funds bleibt: der Satz über den „Newsletter-Rabatt" in `hilfe.html:91` verschwindet (3.8 Punkt 6).
10. **Gütesiegel einbauen.** Studienlage gemischt bis negativ, die überzeugendsten Zahlen stammen von den Siegel-Anbietern. Ein Siegel ohne abgeschlossene Zertifizierung wäre zudem per se unlauter (Anhang Nr. 2 zu § 3 Abs. 3 UWG).
11. **„Rücksendekosten übernehmen wir" als Garantie nach § 479 BGB.** Zwei Fehler: § 479 regelt Beschaffenheits- und Haltbarkeitsgarantien, nicht Widerrufsfolgen. Und wer das zusagt, muss gleichzeitig `widerruf.html:76`, `hilfe.html:74`, `index.html:180`, AGB § 7 und die Shopify-Richtlinie ändern — sonst widerspricht die Werbung der Pflichtbelehrung, und genau das ist der neue Abmahngrund. Wenn der Inhaber es will: alle fünf Stellen oder gar nicht.

**Aus fachlichen Gründen verworfen:**

12. **`?storefront=true` auf allen Kaufknöpfen** (von drei Audits als „gross" eingestuft). Fügt 100 % der Käufer eine zusätzliche Seite und einen zusätzlichen Tap auf einer fremden Domain hinzu, um ein Problem zu lösen, das heute 0 % haben — mischen kann über einen Einzel-Permalink ohnehin niemand. Das eigentliche Problem ist die Beschriftung: der Knopf heißt „In den Warenkorb" und führt zur Kasse. Das kostet null Schritte zu reparieren (→ „Jetzt kaufen · 19,95 €", Kassenzettel sagt „Im Checkout zu zahlen"). Wer trotzdem einen Warenkorb-Zwischenstopp will: nur auf einer sekundären Aktion, nie auf dem primären CTA.
13. **`/cart/add?id=…&quantity=…&return_to=/cart`** als Ersatzroute. Zerstört die bestehende Varianten-Erkennung: `trinkhalme.html:259` und `riffelglas.html:253` lesen die ID aus dem href per `split('/cart/')[1].split(':')[0]`. Mit der neuen Form ergibt das `add?id=58514654462336&quantity=1` statt der ID. Und `return_to=/checkout` führt ohnehin wieder am Warenkorb vorbei, während der Knopf „In den Warenkorb" heißt.
14. **Alternative B (reparierte Kachelreihe) und C (Segmentregler mit Fortschrittsbalken).** B hat auf 76 px keinen Platz für den mitlaufenden Stückpreis — das stärkste ehrliche Argument — und behält die nackte Ziffer, also die Verwechslung mit „5er-Set". C ist Gamification-Vokabular in einer Marke, die sich Druckmechanik verboten hat, und die gleitende Pille lebt von einer `transition`, die `brand.css:335` für `prefers-reduced-motion` global abschaltet.
15. **Regel R1 („die Seite nennt immer den ungerabatteten Gesamtpreis als *den* Preis").** Der Gedanke ist richtig — der Checkout darf nur nach unten abweichen. Als Preisschild ist die höhere Zahl aber falsch: anzugeben ist der Gesamtpreis, den der Verbraucher tatsächlich zahlen muss (§ 3 PAngV). Umgesetzt wird stattdessen die Kombination aus `Math.floor` auf den Abzug (die Seite verspricht nie mehr als die Kasse gibt) und dem Kassenzettel in Checkout-Reihenfolge. Nebenbefund: bei 3× Trinkhalme rechnet Shopify 8,97 €, die Seite schreibt heute 8,98 € — ein Cent in die falsche Richtung.
16. **Neue Datei `produkte.html`** plus Vereinheitlichung als eigenes Projekt. Bei fünf Produkten löst die Fußzeilen-Spalte „Shop" dasselbe Problem in 20 Minuten, und der TikTok-Bio-Link soll auf die Heldenseite zeigen, nicht auf eine Übersicht.
17. **`consent.js` zu `app.js` umbauen und die Kauf-Logik hineinlegen.** Die Datei ist der Einwilligungs-Gatekeeper nach § 25 TDDDG. Ein Fehler in der Kauf-Logik darf den Consent-Teil nicht mitreißen. Deshalb `kauf.js` als getrennte Datei — die 11 kB Inline-Code verschwinden trotzdem, und die Rabattstufen stehen trotzdem nur einmal.
18. **`html, body { overflow-x: hidden }` als Sicherheitsnetz.** Macht `body` zum Scroll-Container; die sticky Kopfzeile (`brand.css:107`) hört dadurch in gängigen Browsern auf zu kleben. Die echten Überläufe (Thumbnail-Leiste, Nav, Mailadresse, Formularlinien) sind einzeln benannt und einzeln behoben.
19. **`_headers` mit `Cache-Control: max-age=0, must-revalidate` für CSS/JS.** Das ist derselbe Wert, den Netlify ohnehin ausliefert — der Vorschlag hätte das benannte Problem nicht gelöst. Und **`payment=()`** in der Permissions-Policy schaltet die Payment Request API ab; sobald ein Express-Button eingebettet wird, blockiert genau diese Zeile ihn.
20. **`width`/`height` an alle Bilder nachtragen als CLS-Maßnahme.** Erzeugt hier messbar nichts: `.karte .bild`, `.galerie .haupt` und `.thumbs button` sind per `aspect-ratio` festgenagelt, das Hero ist `position:absolute`, Systemschriften erzeugen kein FOUT, `body.hat-buybar` steht schon im HTML. Die Attribute stehen in den neuen Blöcken der Vollständigkeit halber drin — als Performance-Maßnahme wären sie verlorene Zeit. Ebenso verworfen: `og:image` in 1200 × 630 neu anlegen, bevor die Seite überhaupt live Traffic hat.
21. **Aussage „Geht nicht kaputt" über Edelstahl** (`index.html:126`) beim Hochziehen des Vergleichsblocks. Absolut und unbelegbar — auch über ein fremdes Material. Ersetzt durch „Hält praktisch ewig".
22. **Prozentualer Lift für irgendeine dieser Maßnahmen.** Der Shop hat null Bestellungen und null Traffic. Keine dieser Änderungen ist in den ersten hundert Bestellungen statistisch nachweisbar. Sortiert wurde deshalb nach „blockiert das heute einen Kauf oder eine Kaufabsicht", nicht nach geschätzter Wirkung.