/* Sipra — Warenkorb auf der eigenen Seite
 * 1:1 nach dem Ordvik-Muster (Inhaber-Auftrag 31.07.2026), mit zwei bewussten
 * Abweichungen, die aus Sipras Shopify-Konfiguration folgen:
 *
 * 1. KEIN Rabattcode. Sipras Rabatte sind AUTOMATISCHE, produktbezogene
 *    Shopify-Rabatte (je Produkt: ab 2 Stück 10 %, ab 3 Stück 15 %, ab 5 Stück
 *    20 %). Die Kasse zieht sie selbst ab — kasseUrl() hängt deshalb keinen
 *    ?discount-Parameter an. rabatt() unten rechnet nur die ANZEIGE.
 *    ⚠️ Die frühere Fassung nutzte drei warenkorbweite Rabatte, bei denen
 *    1× Halm + 1× Matcha schon 10 % ergaben. Nicht dorthin zurückbauen —
 *    ausdrücklicher Wunsch des Inhabers: kein Rabatt über Produkte hinweg.
 *
 * 2. Set-Größen und Formen sind ECHTE Shopify-Varianten (nicht Warenkorb-
 *    Eigenschaften wie bei Ordvik). Es braucht also keine properties[Farbe].
 *    Die /cart/add-Kette bleibt trotzdem — wegen des /cart/clear am Anfang:
 *    /cart/add LEGT DAZU, es ersetzt nicht, und der Shopify-Korb überlebt im
 *    Cookie. Ohne Leeren lag ein Artikel nach Zurück+nochmal-Klicken doppelt
 *    bei Shopify (bei Ordvik live reproduziert). Unser localStorage-Korb ist
 *    die einzige Wahrheit.
 *
 * ⚠️ RUNDUNG — am 25.07. im echten Checkout gemessen und im LOG dokumentiert:
 * Shopify rechnet den Rabatt JE STÜCK und rundet dort ab, nicht auf die
 * Gesamtsumme. 2 × 19,95 € mit 10 % → Abzug 3,98 €, nicht 3,99 €.
 * Deshalb unten floor(preis*satz*100)/100 je Stück, dann mal Menge.
 * Wer das auf floor(gesamt*satz) "vereinfacht", zeigt bei manchen Mengen
 * einen Cent zu viel Rabatt an — die Seite verspräche dann weniger Endpreis,
 * als die Kasse nimmt. Genau die falsche Richtung.
 */

/* hauptbildSetzen(pfad) — tauscht das große Produktbild auf einer Produktseite.
   Die Bilder liegen in <picture>-Elementen; die <source> hat Vorrang vor dem
   <img>. Ein simples img.src=… bliebe wirkungslos. Deshalb werden BEIDE
   gesetzt; der WebP-Pfad wird aus dem JPEG-Pfad abgeleitet. Global, weil die
   Picker-Skripte der Produktseiten sie aufrufen. */
function hauptbildSetzen(pfad) {
  if (!pfad) return;
  var img = document.getElementById('mainimg');
  var src = document.getElementById('mainsrc');
  if (img) img.src = pfad;
  if (src) src.srcset = pfad.replace(/\.jpe?g$/i, '.webp');
}

(function () {
  'use strict';

  var SHOP = 'https://sipra-5870.myshopify.com';
  var KEY = 'sipra_cart_v1';

  /* prod: gruppiert Varianten desselben Shopify-PRODUKTS. Die automatischen
     Rabatte zählen je Produkt — 1× Geriffelt + 1× Gewellt sind 2 Stück des
     Produkts "Riffelglas" und bekommen 10 %. Wer hier je Variante zählte,
     zeigte für genau diesen Kauf keinen Rabatt an (Ordvik-Fehler vom 25.07.,
     dort mit Farben — dieselbe Falle). */
  var PRODUKTE = {
    '58514654462336': { prod: 'halme',      name: 'Trinkhalme in Glasoptik', variante: '5er-Set',   preis: 14.95, bild: 'img/halme.jpg',                url: 'trinkhalme.html' },
    '58516720189824': { prod: 'riffelglas', name: 'Trinkglas Riffeloptik',   variante: 'Geriffelt', preis: 24.95, bild: 'img/riffelglas-geriffelt.jpg', url: 'riffelglas.html' },
    '58519280058752': { prod: 'riffelglas', name: 'Trinkglas Riffeloptik',   variante: 'Gewellt',   preis: 24.95, bild: 'img/riffelglas-gewellt.jpg',   url: 'riffelglas.html' },
    '58519376920960': { prod: 'eis',        name: 'Eiswürfelform',           variante: '2er-Set',   preis: 14.95, bild: 'img/eiswuerfel.jpg',           url: 'eiswuerfelform.html' },
    '58520543560064': { prod: 'matcha',     name: 'Matcha-Set',              variante: '4-teilig',  preis: 21.95, bild: 'img/matcha.jpg',               url: 'matcha-set.html' },
    '58520808948096': { prod: 'milch',      name: 'Milchaufschäumer',        variante: '',          preis: 21.95, bild: 'img/milch.jpg',                url: 'milchaufschaeumer.html' }
  };

  /* Die Staffel. Steht in Shopify als 15 produktbezogene automatische Rabatte
     (5 Produkte × 3 Stufen; combinesWith.productDiscounts=true — verschiedene
     Produkte stapeln, Stufen desselben Produkts nicht: Shopify nimmt die beste).
     Bei Preisänderungen: Shopify UND diese Tabelle UND die qtiers-Karten der
     Produktseiten anpassen. */
  var STUFEN = [[5, 0.20], [3, 0.15], [2, 0.10]];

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

  /* Anzeige des automatischen Rabatts. Je PRODUKT (nicht je Position, nicht je
     Variante) die Menge zählen, Stufe bestimmen, je Stück abrunden. */
  function rabatt() {
    var items = lesen(), proProdukt = {}, betrag = 0;
    items.forEach(function (it) {
      var p = PRODUKTE[it.v];
      if (!p) return;
      if (!proProdukt[p.prod]) proProdukt[p.prod] = { menge: 0, preis: p.preis };
      proProdukt[p.prod].menge += it.q;
    });
    Object.keys(proProdukt).forEach(function (k) {
      var g = proProdukt[k], satz = 0;
      for (var i = 0; i < STUFEN.length; i++) {
        if (g.menge >= STUFEN[i][0]) { satz = STUFEN[i][1]; break; }
      }
      if (!satz) return;
      var jeStueck = Math.floor(g.preis * satz * 100) / 100;
      betrag += jeStueck * g.menge;
    });
    betrag = Math.round(betrag * 100) / 100;
    if (betrag <= 0) return null;
    return { betrag: betrag, text: 'Mengenrabatt (automatisch)' };
  }

  function hinzufuegen(variante, unbenutzt, anzahl) {
    if (!PRODUKTE[variante]) return;
    var n = parseInt(anzahl, 10);
    if (!(n > 0)) n = 1;
    var items = lesen();
    var vorhanden = items.filter(function (i) { return i.v === variante; })[0];
    if (vorhanden) vorhanden.q += n;
    else items.push({ v: variante, q: n });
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

  /* Kette aus /cart/add-Aufrufen, beginnend mit /cart/clear (siehe Dateikopf).
     Kein discount-Parameter: die Rabatte sind automatisch. */
  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var ziel = '/checkout';
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      var u = '/cart/add?id=' + encodeURIComponent(it.v) + '&quantity=' + it.q;
      u += '&return_to=' + encodeURIComponent(ziel);
      ziel = u;
    }
    return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
  }

  function zurKasse(btn) {
    var url = kasseUrl();
    if (!url) return;
    /* Ladezustand: der Weg ist eine Weiterleitungskette auf eine fremde
       Domain — auf Mobilfunk mehrere Sekunden ohne sichtbare Reaktion. */
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = 'Kasse wird geöffnet …';
    }
    try { if (window.fbq) fbq('track', 'InitiateCheckout'); } catch (e) {}
    try { if (window.ttq) ttq.track('InitiateCheckout'); } catch (e) {}
    location.href = url;
  }

  /* Zurück-Knopf aus dem Checkout: bfcache liefert die Seite samt gesperrtem
     Knopf „Kasse wird geöffnet …" — neu zeichnen, sonst ist der Korb tot. */
  window.addEventListener('pageshow', function (e) { if (e.persisted) zeichnen(); });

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

    var nav = document.querySelector('header.site nav');
    if (nav) {
      var b = document.createElement('button');
      b.className = 'cartbtn';
      b.type = 'button';
      b.setAttribute('aria-label', 'Warenkorb öffnen');
      /* Symbol + Wort; unter 430 px blendet CSS das Wort aus (.cartlabel).
         Bewusst ein anderer Beutel als die Bildmarke links. */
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
      /* Leerer Korb ist keine Sackgasse: alle Produkte als Einstieg. Die Liste
         kommt aus PRODUKTE, aber je Produkt nur EINMAL (das Riffelglas hat
         zwei Varianten und soll nicht doppelt erscheinen). */
      var gesehen = {}, alle = '';
      Object.keys(PRODUKTE).forEach(function (v) {
        var p = PRODUKTE[v];
        if (gesehen[p.prod]) return;
        gesehen[p.prod] = 1;
        alle += '<li><a href="' + p.url + '">' + p.name +
                '<span>' + euro(p.preis) + '</span></a></li>';
      });
      liste.innerHTML =
        '<div class="cartleer">' +
          '<p><strong>Noch nichts drin.</strong></p>' +
          '<p>Was du hineinlegst, bleibt gespeichert — auch wenn du die Seite später wieder öffnest.</p>' +
          '<ul class="cartleer-links">' + alle + '</ul>' +
        '</div>';
      fuss.innerHTML = '<button type="button" class="btn cartweiter-gross" data-zu>Weiter einkaufen</button>';
      return;
    }
    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      /* Kein loading="lazy": die Schublade fährt von rechts ein, der Browser
         hält das Bild für außerhalb und lädt es nicht (bei Ordvik gemessen —
         leere Kästen im letzten Schritt vor der Kasse). */
      return '<div class="cartitem">' +
        '<picture>' +
          '<source srcset="' + p.bild.replace(/\.jpe?g$/i, '.webp') + '" type="image/webp">' +
          '<img src="' + p.bild + '" alt="">' +
        '</picture>' +
        '<div class="ci-txt"><a href="' + p.url + '">' + p.name + '</a>' +
          (p.variante ? '<span class="ci-var">' + p.variante + '</span>' : '') +
          '<span class="ci-pr">' + (it.q > 1
              ? euro(p.preis * it.q) + ' <em>' + it.q + ' × ' + euro(p.preis) + '</em>'
              : euro(p.preis)) + '</span>' +
          '<button type="button" class="ci-weg" data-weg="' + idx + '" aria-label="' +
            p.name + ' entfernen">Entfernen</button>' +
        '</div>' +
        '<div class="ci-qty">' +
          '<button type="button" data-m="' + idx + '" data-d="-1" aria-label="Menge verringern">−</button>' +
          '<span>' + it.q + '</span>' +
          '<button type="button" data-m="' + idx + '" data-d="1" aria-label="Menge erhöhen">+</button>' +
        '</div></div>';
    }).join('');
    liste.querySelectorAll('button[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        menge(parseInt(b.dataset.m, 10), parseInt(b.dataset.d, 10));
      });
    });
    liste.querySelectorAll('button[data-weg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var items2 = lesen();
        items2.splice(parseInt(b.dataset.weg, 10), 1);
        schreiben(items2);
      });
    });
    /* Rabatt sichtbar machen, nicht erst im Checkout. */
    var r = rabatt();
    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      (r ? '<div class="cartsum cartrabatt"><span>' + r.text + '</span><strong>−&nbsp;' + euro(r.betrag) + '</strong></div>' +
           '<div class="cartsum cartgesamt"><span>Gesamt</span><strong>' + euro(summe() - r.betrag) + '</strong></div>' : '') +
      '<p class="cartnote">Endpreis · kostenloser Versand · Lieferung in 10–15 Werktagen · 14 Tage Widerruf</p>' +
      '<button class="btn cartgo">Zur Kasse <span class="arw" aria-hidden="true"></span></button>' +
      '<div class="cartpays"><span>PayPal</span><span>Klarna</span><span>Visa</span>' +
        '<span>Mastercard</span><span>Apple&nbsp;Pay</span></div>' +
      '<p class="cartnote small">' + (r ? 'Der Mengenrabatt wird an der Kasse automatisch abgezogen. ' : '') +
        'Adresse und Bezahlung laufen über die gesicherte Sipra-Kasse auf ' +
        '<b>sipra-5870.myshopify.com</b> — auf Deutsch, verschlüsselt, dieselben Preise.</p>' +
      '<button type="button" class="cartweiter" data-zu>Weiter einkaufen</button>';
    fuss.querySelector('.cartgo').addEventListener('click', function () { zurKasse(this); });
  }

  /* Fokus-Führung: beim Öffnen aufs Schließkreuz, beim Schließen zurück. */
  var fokusVorher = null;

  function oeffnen() {
    if (!wrap) return;
    fokusVorher = document.activeElement;
    wrap.classList.add('offen');
    document.body.style.overflow = 'hidden';
    var x = wrap.querySelector('.cartx');
    if (x) setTimeout(function () { try { x.focus(); } catch (e) {} }, 60);
  }

  function schliessen() {
    if (!wrap) return;
    wrap.classList.remove('offen');
    document.body.style.overflow = '';
    if (fokusVorher && document.contains(fokusVorher)) {
      try { fokusVorher.focus(); } catch (e) {}
    }
    fokusVorher = null;
  }

  function start() {
    aufbauen();
    zeichnen();
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(
        b.getAttribute('data-cart-add'),
        '',
        b.getAttribute('data-cart-menge') || 1
      );
    });
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();

  window.SipraCart = { add: hinzufuegen, open: oeffnen, count: anzahl };
})();
