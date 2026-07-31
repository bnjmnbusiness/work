/* Ordvik — Warenkorb auf der eigenen Seite
 *
 * Der Kunde sammelt hier, sieht Positionen und Summe, und wird ERST zum
 * Bezahlen zu Shopify geschickt. Der Warenkorb liegt in localStorage.
 *
 * WICHTIG — warum die Weiterleitung so gebaut ist:
 * Unsere Produkte haben die Farbe NICHT als echte Shopify-Variante, sondern als
 * Warenkorb-Eigenschaft (properties[Farbe]). Shopifys kurzer Sammel-Link
 * (/cart/id:menge,id:menge) kann solche Eigenschaften NICHT übertragen — die
 * Farbwahl ginge verloren. Deshalb ketten wir stattdessen /cart/add-Aufrufe über
 * `return_to` aneinander: Artikel 1 wird gelegt und leitet auf Artikel 2 weiter,
 * ... der letzte leitet auf /checkout. So bleibt jede Farbe an ihrer Position.
 * Kosten: eine kurze Weiterleitungskette (bei 1–4 Artikeln unmerklich).
 */

/* ---------------------------------------------------------------------------
   hauptbildSetzen(pfad) — tauscht das große Produktbild auf einer Produktseite.

   Warum das eine eigene Funktion sein muss: Die Bilder liegen seit dem
   WebP-Umbau in einem <picture>-Element. Darin hat die <source> Vorrang vor dem
   <img> — ein simples `img.src = …` bliebe also WIRKUNGSLOS, das alte Bild
   würde stehen bleiben. Genau diese Falle hat den WebP-Umbau lange blockiert.
   Deshalb wird hier BEIDES gesetzt: die WebP-Quelle und das JPEG-Rückfallbild.

   Der WebP-Pfad wird aus dem JPEG-Pfad abgeleitet. So bleibt das `data-img` der
   Farbfelder die einzige Stelle, an der ein Bildpfad gepflegt wird.
   Global (nicht in der Kapselung unten), weil die Picker-Skripte in den
   Produktseiten sie aufrufen.
--------------------------------------------------------------------------- */
function hauptbildSetzen(pfad) {
  if (!pfad) return;
  var img = document.getElementById('mainimg');
  var src = document.getElementById('mainsrc');
  if (img) img.src = pfad;
  if (src) src.srcset = pfad.replace(/\.jpe?g$/i, '.webp');
}

(function () {
  'use strict';

  var SHOP = 'https://ordvik-store.myshopify.com';
  var KEY = 'ordvik_cart_v1';

  var PRODUKTE = {
    '54012517089623': { name: 'Organizer-Tasche',  preis: 54.95, bild: 'img/organizer-tasche.jpg', url: 'organizer-tasche.html' },
    '54019063710039': { name: 'Packwürfel-Set',    preis: 34.95, bild: 'img/packwuerfel.jpg',      url: 'packwuerfel.html' },
    '54019075735895': { name: 'Kabel-Organizer',   preis: 29.95, bild: 'img/kabel-organizer.jpg',  url: 'kabel-organizer.html' },
    '54019084714327': { name: 'Kulturbeutel',      preis: 29.95, bild: 'img/kulturbeutel.jpg',     url: 'kulturbeutel.html' }
  };

  /* Bild je Farbe. Ohne das zeigte der Warenkorb immer das Standardbild:
     Kunde wählt Mint, sieht auf der Produktseite Mint — und im Warenkorb liegt
     ein beiges Set mit der Beschriftung „Farbe: Mint". Nicht falsch, aber es
     sät genau den Zweifel, den man im letzten Schritt vor der Kasse nicht will.
     Die Pfade sind dieselben wie die data-img der Farbfelder auf den PDPs.
     ⚠️ Bei neuen Farben hier UND im Picker der Produktseite ergänzen. */
  var FARBBILD = {
    '54019063710039': {                              // Packwürfel-Set
      'Beige': 'img/packwuerfel.jpg',
      'Rosé':  'img/packwuerfel-rose.jpg',
      'Mint':  'img/packwuerfel-mint.jpg'
    },
    '54019084714327': {                              // Kulturbeutel
      'Grau':       'img/kulturbeutel-grau.jpg',
      'Dunkelblau': 'img/kulturbeutel-dunkelblau.jpg',
      'Schwarz':    'img/kulturbeutel-schwarz.jpg'
    },
    '54019075735895': {                              // Kabel-Organizer
      'Schwarz': 'img/kabel-organizer-schwarz.jpg',
      'Grau':    'img/kabel-organizer-grau.jpg',
      'Blau':    'img/kabel-organizer-blau.jpg'
    }
  };
  /* Bild für eine Position: Farbfoto wenn vorhanden, sonst das Standardbild. */
  function bildFuer(variante, farbe) {
    var f = FARBBILD[variante];
    if (f && farbe && f[farbe]) return f[farbe];
    return PRODUKTE[variante].bild;
  }

  var euro = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };

  function lesen() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(r) ? r.filter(function (i) { return PRODUKTE[i.v]; }) : [];
    } catch (e) { return []; }
  }
  function schreiben(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    zeichnen();
  }
  function anzahl() { return lesen().reduce(function (s, i) { return s + i.q; }, 0); }
  function summe() {
    return lesen().reduce(function (s, i) { return s + PRODUKTE[i.v].preis * i.q; }, 0);
  }

  function hinzufuegen(variante, farbe) {
    if (!PRODUKTE[variante]) return;
    var items = lesen();
    // gleiche Variante + gleiche Farbe = eine Position, Menge erhöhen
    var vorhanden = items.filter(function (i) {
      return i.v === variante && (i.c || '') === (farbe || '');
    })[0];
    if (vorhanden) vorhanden.q += 1;
    else items.push({ v: variante, q: 1, c: farbe || '' });
    schreiben(items);
    oeffnen();
  }

  function menge(index, delta) {
    var items = lesen();
    if (!items[index]) return;
    items[index].q += delta;
    if (items[index].q < 1) items.splice(index, 1);
    schreiben(items);
  }

  /* Kette aus /cart/add-Aufrufen bauen, damit die Farben erhalten bleiben.
     Von hinten nach vorne: der letzte Artikel leitet auf /checkout.

     ⚠️ WICHTIG — der Aufruf beginnt mit /cart/clear:
     /cart/add LEGT DAZU, es ersetzt nicht. Der Shopify-Warenkorb überlebt in
     einem Cookie. Ohne das Leeren summierte sich alles: Kunde legt etwas rein,
     geht zurück, klickt nochmal "Zur Kasse" -> derselbe Artikel lag doppelt bei
     Shopify, und im Checkout ließ er sich kaum wieder entfernen.
     Unser localStorage-Warenkorb ist die einzige Wahrheit; der Shopify-Korb wird
     bei jedem Kassengang frisch daraus aufgebaut. */
  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var ziel = '/checkout';
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      var u = '/cart/add?id=' + encodeURIComponent(it.v) + '&quantity=' + it.q;
      if (it.c) u += '&properties%5BFarbe%5D=' + encodeURIComponent(it.c);
      u += '&return_to=' + encodeURIComponent(ziel);
      ziel = u;
    }
    // Erst leeren, dann die Kette abarbeiten
    return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
  }

  function zurKasse() {
    var url = kasseUrl();
    if (!url) return;
    // Kauf-Signal an die Pixel, falls der Kunde eingewilligt hat
    try { if (window.fbq) fbq('track', 'InitiateCheckout'); } catch (e) {}
    try { if (window.ttq) ttq.track('InitiateCheckout'); } catch (e) {}
    location.href = url;
  }

  /* ---------- Oberfläche ---------- */

  var wrap, liste, fuss, badge;

  function aufbauen() {
    wrap = document.createElement('div');
    wrap.className = 'cartwrap';
    wrap.innerHTML =
      '<div class="cartveil" data-zu></div>' +
      '<aside class="cartpanel" role="dialog" aria-label="Warenkorb" aria-modal="true">' +
        '<header><strong>Dein Warenkorb</strong>' +
          '<button class="cartx" data-zu aria-label="Warenkorb schließen">&times;</button></header>' +
        '<div class="cartlist"></div>' +
        '<footer></footer>' +
      '</aside>';
    document.body.appendChild(wrap);
    liste = wrap.querySelector('.cartlist');
    fuss = wrap.querySelector('footer');

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-zu')) schliessen();
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape') schliessen();
    });

    // Warenkorb-Knopf in die Kopfzeile
    var nav = document.querySelector('header.site nav');
    if (nav) {
      var b = document.createElement('button');
      b.className = 'cartbtn';
      b.type = 'button';
      b.setAttribute('aria-label', 'Warenkorb öffnen');
      /* Symbol + Wort. Auf schmalen Handys blendet die CSS-Regel .cartlabel aus
         und es bleibt das Symbol — sonst schiebt der Knopf die Kopfzeile aus dem
         Bild. Deshalb steht das Symbol IMMER da, damit der Knopf ohne Wort noch
         als Warenkorb erkennbar ist. Bewusst ein anderer Beutel als die
         Bildmarke links (die hat Fächer), sonst sähe es aus wie zweimal Logo. */
      b.innerHTML =
        '<svg class="carticon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>' +
        '<span class="cartlabel">Warenkorb</span> <span class="cartcount">0</span>';
      b.addEventListener('click', oeffnen);
      nav.appendChild(b);
      badge = b.querySelector('.cartcount');
    }
  }

  function zeichnen() {
    if (!liste) return;
    var items = lesen();
    if (badge) {
      badge.textContent = anzahl();
      badge.classList.toggle('leer', anzahl() === 0);
    }
    if (!items.length) {
      liste.innerHTML = '<p class="cartleer">Noch nichts drin.</p>';
      fuss.innerHTML = '';
      return;
    }
    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      return '<div class="cartitem">' +
        /* Kein loading="lazy" hier — getestet und verworfen: Die Schublade fährt
           von rechts ein, der Browser hält das Bild dabei für „außerhalb des
           Bildes" und lädt es nicht. Ergebnis waren leere Kästen im Warenkorb,
           also ausgerechnet im letzten Schritt vor der Kasse. Es sind ohnehin
           nur ein paar 62-px-Bilder, die meist schon im Zwischenspeicher liegen.
           <picture>, damit hier dieselbe WebP-Datei benutzt wird wie auf der
           Produktseite — sonst lädt der Warenkorb das JPEG als zweite Kopie. */
        '<picture>' +
          '<source srcset="' + bildFuer(it.v, it.c).replace(/\.jpe?g$/i, '.webp') + '" type="image/webp">' +
          '<img src="' + bildFuer(it.v, it.c) + '" alt="">' +
        '</picture>' +
        '<div class="ci-txt"><a href="' + p.url + '">' + p.name + '</a>' +
          (it.c ? '<span class="ci-var">Farbe: ' + it.c + '</span>' : '') +
          '<span class="ci-pr">' + euro(p.preis) + '</span></div>' +
        '<div class="ci-qty">' +
          '<button data-m="' + idx + '" data-d="-1" aria-label="Menge verringern">−</button>' +
          '<span>' + it.q + '</span>' +
          '<button data-m="' + idx + '" data-d="1" aria-label="Menge erhöhen">+</button>' +
        '</div></div>';
    }).join('');
    liste.querySelectorAll('button[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        menge(parseInt(b.dataset.m, 10), parseInt(b.dataset.d, 10));
      });
    });
    /* Hinweis auf getrennte Pakete, sobald ZWEI VERSCHIEDENE Produkte im Korb sind.
       Grund: unsere vier Artikel liegen bei vier verschiedenen Lieferanten
       (Bagsac / A- Baking & Cooking / RuiYi Home Goods / Black Mirror Mall).
       AliExpress kann keine shopuebergreifende Bestellung — es wird pro Verkaeufer
       aufgeteilt. Der Kunde bekommt also zwangslaeufig mehrere Pakete und mehrere
       Versandmails. Lieber hier vorher sagen als hinterher im Support erklaeren.
       Zaehlt Produkte, nicht Positionen: zweimal dieselbe Tasche in Schwarz ist
       EIN Lieferant und braucht den Hinweis nicht. */
    var produkte = {};
    items.forEach(function (i) { produkte[i.v] = 1; });
    var mehrereLieferanten = Object.keys(produkte).length > 1;

    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      '<p class="cartnote">Endpreis · kostenloser Versand · 14 Tage Widerruf</p>' +
      (mehrereLieferanten
        ? '<p class="cartsplit">Deine Artikel kommen aus verschiedenen Lagern und treffen ' +
          'deshalb <strong>in getrennten Paketen</strong> ein – mit je eigener Sendungsnummer. ' +
          'Ohne Aufpreis. <a href="versand.html">Warum das so ist</a></p>'
        : '') +
      '<button class="btn cartgo">Zur Kasse <span class="arw">→</span></button>' +
      '<p class="cartnote small">Bezahlt wird sicher über Shopify.</p>';
    fuss.querySelector('.cartgo').addEventListener('click', zurKasse);
  }

  function oeffnen() { if (wrap) { wrap.classList.add('offen'); document.body.style.overflow = 'hidden'; } }
  function schliessen() { if (wrap) { wrap.classList.remove('offen'); document.body.style.overflow = ''; } }

  function start() {
    aufbauen();
    zeichnen();
    // Buttons mit data-cart-add übernehmen den Klick
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(b.getAttribute('data-cart-add'), b.getAttribute('data-cart-farbe') || '');
    });
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();

  window.OrdvikCart = { add: hinzufuegen, open: oeffnen, count: anzahl };
})();
