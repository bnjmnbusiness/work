/* ==========================================================================
   SIPRA — Warenkorb auf der eigenen Seite
   Muster übernommen von Ordvik (`Ordvik/website/cart.js`), an Sipra angepasst.

   Der Kunde sammelt hier, sieht Positionen und Summe, und wird ERST zum
   Bezahlen zu Shopify geschickt. Der Warenkorb liegt in localStorage.

   ⭐ RABATT GILT JE PRODUKT (Stand 25.07.2026):
   In Shopify liegen 15 AUTOMATISCHE Rabatte — 5 Produkte × 3 Stufen, jeder auf
   sein Produkt begrenzt. Es gibt also Rabatt nur auf MEHRERE STÜCK DESSELBEN
   Artikels; zwei verschiedene Produkte ergeben keinen. Ausdrücklicher Wunsch
   des Inhabers: keine Bündel aus mehreren Artikeln.
   ⚠️ Die frühere Fassung nutzte drei warenkorbweite Rabatte (`AllDiscountItems`),
   bei denen 1× Halm + 1× Matcha schon 10 % ergaben. Nicht dorthin zurückbauen.

   ⭐ EINFACHER ALS BEI ORDVIK — und warum:
   Ordvik muss `/cart/add`-Aufrufe über `return_to` verketten, weil dort die
   Farbe eine Warenkorb-EIGENSCHAFT ist (`properties[Farbe]`), die der kurze
   Sammel-Link nicht überträgt. Bei Sipra sind Set-Größe und Form ECHTE
   Shopify-Varianten mit eigener ID. Deshalb reicht der kurze Sammel-Link
   `/cart/<id>:<menge>,<id>:<menge>` — eine Weiterleitung statt einer Kette.
   ⚠️ Sollte je eine Auswahl als `properties[…]` dazukommen, muss auf Ordviks
   Kettenverfahren umgestellt werden.

   ⭐ KEIN discount-Parameter nötig:
   Ordvik hängt `?discount=BUNDLE20` an. Sipras Rabatte sind AUTOMATISCH — der
   Checkout zieht sie von selbst ab. Ein Code-Parameter wäre hier sogar
   schädlich: Automatikrabatte und Codes stehen auf `combinesWith:false`.

   ⚠️ Der Aufruf beginnt mit /cart/clear — Lehre aus Ordvik (19.07.):
   `/cart/add` bzw. der Sammel-Link LEGEN DAZU, sie ersetzen nicht. Der
   Shopify-Warenkorb überlebt in einem Cookie. Ohne das Leeren summiert sich
   alles: Kunde legt etwas rein, geht zurück, klickt nochmal „Zur Kasse" — und
   der Artikel liegt bei Shopify doppelt, im Checkout kaum zu entfernen.
   Unser localStorage-Warenkorb ist die einzige Wahrheit; der Shopify-Korb wird
   bei jedem Kassengang frisch daraus aufgebaut.
   ========================================================================== */

(function () {
  'use strict';

  var SHOP = 'https://sipra-5870.myshopify.com';
  var KEY  = 'sipra_cart_v1';
  var CDN  = 'https://cdn.shopify.com/s/files/1/1008/0233/1008/files/';

  /* Die Rabattstufen stehen hier UND in kauf.js. Beide Dateien müssen
     denselben Stand haben wie die 15 Automatikrabatte in Shopify.
     Gemessen im echten Checkout am 25.07.2026 — gezählt wird die Stückzahl
     JE PRODUKT, nicht über den ganzen Warenkorb:
       2 Stück −10 % · 3 Stück −15 % · 5 Stück −20 % */
  var STUFEN = [
    { ab: 5, satz: 0.20 },
    { ab: 3, satz: 0.15 },
    { ab: 2, satz: 0.10 }
  ];

  /* ⚠️ Bei Preis- oder Sortimentsänderung HIER mitpflegen — sonst filtert
     lesen() die Position stillschweigend aus dem Warenkorb. */
  var PRODUKTE = {
    '58514654462336': { name: 'Trinkhalme in Glasoptik', variante: '5er-Set',   preis: 14.95, bild: CDN + 'sipra-trinkhalme-set.webp?v=1784844895&width=150',            url: 'trinkhalme.html' },
    '58516720189824': { name: 'Trinkglas Riffeloptik',   variante: 'Geriffelt', preis: 24.95, bild: CDN + 'S154766205b90419b9bceaf36dc2a7133V.webp?v=1784794228&width=150', url: 'riffelglas.html' },
    '58519280058752': { name: 'Trinkglas Riffeloptik',   variante: 'Gewellt',   preis: 24.95, bild: CDN + 'S4942985b09e545aeb7281433546b4b1f9.webp?v=1784794228&width=150', url: 'riffelglas.html' },
    '58519376920960': { name: 'Eiswürfelform',           variante: '2er-Set',   preis: 14.95, bild: CDN + 'S2488d92876014107a55a88921501e286b.webp?v=1784811250&width=150', url: 'eiswuerfelform.html' },
    '58520543560064': { name: 'Matcha-Set',              variante: '4-teilig',  preis: 21.95, bild: CDN + 'Sbbe15311c3fa434b8b05cf5d5ba4e332z.webp?v=1784825935&width=150', url: 'matcha-set.html' },
    '58520808948096': { name: 'Milchaufschäumer',        variante: '',          preis: 21.95, bild: CDN + 'S6de53df5a5c940d393c000670e0a0a55b.webp?v=1784844676&width=150', url: 'milchaufschaeumer.html' }
  };

  function euro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }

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
  function summe()  { return lesen().reduce(function (s, i) { return s + PRODUKTE[i.v].preis * i.q; }, 0); }

  /* Satz für eine Stückzahl DESSELBEN Produkts. */
  function satzFuer(q) {
    for (var i = 0; i < STUFEN.length; i++) if (q >= STUFEN[i].ab) return STUFEN[i].satz;
    return 0;
  }

  /* Welcher Rabatt gilt für diesen Warenkorb?

     ⚠️ JE POSITION, nicht über den ganzen Warenkorb. Seit dem 25.07. liegen in
     Shopify 15 produktbezogene Automatikrabatte (5 Produkte × 3 Stufen) statt
     drei warenkorbweiten. Damit gibt es Rabatt nur noch auf MEHRERE STÜCK
     DESSELBEN Produkts — ausdrücklicher Wunsch des Inhabers: keine Bündel aus
     verschiedenen Artikeln.

     Im echten Checkout am 25.07. geprüft:
       1× Halm + 1× Matcha (2 Artikel)  → KEIN Rabatt
       2× Halm                          → 10 % auf die Halme
       2× Halm + 2× Matcha              → beide Positionen je 10 % (kombinieren)
       5× Halm (Stufe 2 UND 5 gültig)   → nur 20 %, Stufen stapeln NICHT

     Gerundet wird JE STÜCK abwärts, weil Shopify es so macht (siehe kauf.js). */
  function rabatt() {
    var items = lesen(), gesamt = 0, hoechster = 0;
    for (var i = 0; i < items.length; i++) {
      var p = PRODUKTE[items[i].v];
      var satz = satzFuer(items[i].q);
      if (satz <= 0) continue;
      gesamt += Math.floor(p.preis * satz * 100) / 100 * items[i].q;
      if (satz > hoechster) hoechster = satz;
    }
    gesamt = Math.round(gesamt * 100) / 100;
    if (gesamt <= 0) return null;
    return {
      satz: hoechster,
      betrag: gesamt,
      text: 'Mengenrabatt bis ' + Math.round(hoechster * 100) + ' %'
    };
  }

  /* Wie viele Stück fehlen bis zur nächsten Stufe? Bezogen auf die Position,
     die am dichtesten dran ist — der Rabatt gilt ja je Produkt.
     Bewusst eine Tatsache, keine Dringlichkeit: der Rabatt läuft nicht ab. */
  function naechsteStufe() {
    var items = lesen(), best = null;
    for (var i = 0; i < items.length; i++) {
      var q = items[i].q;
      for (var s = STUFEN.length - 1; s >= 0; s--) {
        if (q < STUFEN[s].ab) {
          var fehlt = STUFEN[s].ab - q;
          if (!best || fehlt < best.fehlt) {
            best = { fehlt: fehlt, satz: Math.round(STUFEN[s].satz * 100), name: PRODUKTE[items[i].v].name };
          }
          break;
        }
      }
    }
    return best;
  }

  /* Nimmt eine Varianten-ID oder mehrere, komma-getrennt ("id,id,id" bzw.
     "id:2,id:1"). Das Mehrfach-Zulegen braucht die Bündelkachel auf der
     Startseite: Sie legt drei Produkte auf einmal, statt — wie vorher — direkt
     in den Checkout zu springen und dabei einen schon gefüllten Warenkorb
     zu übergehen. */
  function hinzufuegen(spec, menge) {
    if (!spec) return;
    var m = parseInt(menge, 10); if (!m || m < 1) m = 1;
    var items = lesen();
    var etwasGelegt = false;

    String(spec).split(',').forEach(function (teil) {
      var st = teil.trim().split(':');
      var v  = st[0];
      if (!PRODUKTE[v]) return;
      var q = st.length > 1 ? (parseInt(st[1], 10) || 1) : m;
      var vorhanden = items.filter(function (i) { return i.v === v; })[0];
      if (vorhanden) vorhanden.q += q;
      else items.push({ v: v, q: q });
      etwasGelegt = true;
    });

    if (!etwasGelegt) return;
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

  /* Kurzer Sammel-Link, weil Sipra echte Varianten hat (siehe Kopf).
     Erst leeren, dann alles in einem Rutsch legen und zur Kasse. */
  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var teile = items.map(function (i) { return i.v + ':' + i.q; }).join(',');
    /* Kein '?checkout' anhängen: `/cart/<id>:<menge>` führt bereits direkt in
       den Checkout (am 24.07. gegen den echten Shop geprüft — Endadresse war
       /checkouts/cn/…). Ein zusätzlicher, unbekannter Parameter bringt nichts
       und ist ein Risiko. */
    var ziel = '/cart/' + teile;
    return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
  }

  function zurKasse() {
    var url = kasseUrl();
    if (!url) return;
    /* Kauf-Signal an die Pixel, falls der Kunde eingewilligt hat.
       consent.js lädt sie erst nach „Akzeptieren" — ohne Einwilligung
       existieren fbq/ttq gar nicht und der Block läuft leer durch. */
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
    fuss  = wrap.querySelector('footer');

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-zu')) schliessen();
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape') schliessen();
    });

    /* Warenkorb-Knopf in die Kopfzeile.
       Symbol + Wort: Auf schmalen Handys blendet die CSS-Regel .cartlabel aus
       und es bleibt das Symbol — sonst schiebt der Knopf die Kopfzeile aus dem
       Bild. Deshalb steht das Symbol IMMER da. Bewusst ein Beutel und nicht
       das Halm-Glas der Bildmarke links, sonst sähe es aus wie zweimal Logo. */
    var nav = document.querySelector('header.kopf .nav');
    if (nav) {
      var b = document.createElement('button');
      b.className = 'cartbtn';
      b.type = 'button';
      b.setAttribute('aria-label', 'Warenkorb öffnen');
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

    /* Kein loading="lazy" — Lehre aus Ordvik: Die Schublade fährt von rechts
       ein, der Browser hält das Bild dabei für „außerhalb des Bildes" und lädt
       es nicht. Ergebnis wären leere Kästen ausgerechnet im letzten Schritt
       vor der Kasse. Es sind ohnehin nur 150-px-Bilder aus dem Zwischenspeicher. */
    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      return '<div class="cartitem">' +
        '<img src="' + p.bild + '" alt="">' +
        '<div class="ci-txt"><a href="' + p.url + '">' + p.name + '</a>' +
          (p.variante ? '<span class="ci-var">' + p.variante + '</span>' : '') +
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

    /* Rabatt hier sichtbar machen, nicht erst im Checkout. Wer den Abzug erst
       zwei Schritte später sieht, hat vorher womöglich schon abgebrochen. */
    var r = rabatt();
    var n = naechsteStufe();
    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      (r ? '<div class="cartsum cartrabatt"><span>' + r.text + '</span><strong>−&nbsp;' + euro(r.betrag) + '</strong></div>' +
           '<div class="cartsum cartgesamt"><span>Im Checkout zu zahlen</span><strong>' + euro(summe() - r.betrag) + '</strong></div>' : '') +
      /* Bewusst OHNE den Zusatz „auch Verschiedenes": Der Shop bietet keine
         Bündel aus mehreren Produkten an, also wird das Mischen auch nicht
         beworben. Die Rabattmechanik zählt trotzdem alle Artikel — wer mischt,
         bekommt also mehr als angekündigt. Das ist die richtige Fehlerrichtung. */
      (n ? '<p class="cartstufe">Noch <strong>' + n.fehlt + '×</strong> ' + n.name +
           ' bis <strong>−' + n.satz + ' %</strong> auf dieses Produkt.</p>' : '') +
      '<p class="cartnote">Endpreis · kostenloser Versand · 14 Tage Widerrufsrecht</p>' +
      '<button class="btn cartgo">Zur Kasse <span class="arw">→</span></button>' +
      '<p class="cartnote small">' + (r ? 'Der Rabatt wird an der Kasse automatisch abgezogen, ohne Code. ' : '') +
      'Bezahlt wird sicher über Shopify.</p>';
    fuss.querySelector('.cartgo').addEventListener('click', zurKasse);
  }

  function oeffnen()   { if (wrap) { wrap.classList.add('offen');    document.body.style.overflow = 'hidden'; } }
  function schliessen(){ if (wrap) { wrap.classList.remove('offen'); document.body.style.overflow = ''; } }

  function start() {
    aufbauen();
    zeichnen();
    /* Buttons mit data-cart-add übernehmen den Klick. Die Menge kommt aus
       data-cart-menge, das kauf.js beim Wechsel der Mengenstufe mitschreibt. */
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(b.getAttribute('data-cart-add'), b.getAttribute('data-cart-menge') || 1);
    });
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();

  window.SipraCart = { add: hinzufuegen, open: oeffnen, count: anzahl };
})();
