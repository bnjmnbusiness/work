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

  /* ⚠️ Shopify rechnet den Rabatt JE STÜCK und rundet dort ab, nicht auf die
     Gesamtsumme. Am 25.07. im echten Checkout gemessen:
       2 × 19,95 € mit 10 %  →  Abzug 3,98 €, nicht 3,99 €
     (19,95 × 0,10 = 1,995 → 1,99 je Stück → 1,99 × 2 = 3,98)
     Die alte Formel `floor(gesamt × satz)` ergab 3,99 und zeigte damit
     35,91 € an, während die Kasse 35,92 € verlangte — die Seite versprach
     also WENIGER als der Checkout nahm. Das ist die falsche Richtung und als
     Preisangabe angreifbar. Nicht auf die Gesamtsumme zurückbauen. */
  function rechne(m) {
    var roh      = cent(basis * m);
    var satz     = STUFEN[m] || 0;
    var jeStueck = Math.floor(basis * satz * 100) / 100;
    var abzug    = cent(jeStueck * m);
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

    var naechste = menge === 1 ? 'Ab 2 Stück 10 %. '
                 : menge === 2 ? 'Ab 3 Stück 15 %. '
                 : menge === 3 ? 'Ab 5 Stück 20 %. ' : '';
    /* Seit dem 25.07. gilt der Rabatt JE PRODUKT: mehrere Stück desselben
       Artikels, nicht mehrere verschiedene. Der Satz „liegt schon etwas im
       Warenkorb, kann der Abzug höher ausfallen" ist damit hinfällig — die
       hier gezeigte Zahl stimmt jetzt unabhängig vom übrigen Warenkorb. */
    if ($('kz-hinweis')) $('kz-hinweis').textContent = naechste +
      'Gilt für mehrere Stück dieses Artikels und wird im Checkout automatisch ' +
      'abgezogen, ohne Code.';

    if ($('preis'))      $('preis').textContent      = eur(r.zahlung);
    if ($('preislabel')) $('preislabel').textContent = menge > 1 ? 'für ' + menge + ' ' + wortM : '';
    if ($('stueck'))     $('stueck').textContent     = inhalt(menge);
    if ($('barpreis'))   $('barpreis').textContent   = eur(r.zahlung);

    /* Seit dem Warenkorb (cart.js) legen die Knöpfe in die eigene Schublade,
       statt direkt in den Shopify-Checkout zu springen. Grund: Die Mengenrabatte
       zählen ALLE Artikel im Korb, auch verschiedene — mit Direktsprung konnte ein
       Kunde zwei verschiedene Produkte nie zusammenlegen und den Rabatt darüber
       nie erreichen.
       `href` bleibt als Rückfallebene stehen: Ohne JavaScript fängt cart.js den
       Klick nicht ab, und der Link führt weiterhin zu einer funktionierenden Kasse. */
    var url = KASSE + vid + ':' + menge;
    ['kaufen', 'kaufen2', 'barlink'].forEach(function (id) {
      var el = $(id); if (!el) return;
      el.href = url;
      el.setAttribute('data-cart-add', vid);
      el.setAttribute('data-cart-menge', menge);
      if (id !== 'barlink') el.textContent = 'In den Warenkorb';
    });

    if ($('kaufstatus')) $('kaufstatus').textContent =
      menge + ' ' + (menge === 1 ? wort : wortM) + ', ' + eur(r.zahlung) + '.';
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
