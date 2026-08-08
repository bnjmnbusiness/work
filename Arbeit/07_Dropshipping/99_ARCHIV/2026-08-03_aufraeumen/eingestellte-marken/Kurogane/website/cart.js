/* KUROGANE — Warenkorb auf der eigenen Seite.
 *
 * Der Kunde sammelt hier, sieht Positionen und Summe, und geht ERST zum
 * Bezahlen zu Shopify. Der Warenkorb liegt in localStorage.
 *
 * WARUM ÜBERHAUPT EIN EIGENER WARENKORB:
 * Führt jeder Kauf-Klick direkt auf Shopifys Warenkorb-Seite, verliert der
 * Kunde die Marke mitten im Kauf — fremdes Theme, teils englische Texte — und
 * kann nichts dazulegen, ohne zurückzuspringen. So bleibt er bis zur Kasse
 * auf kurogane.de.
 *
 * WARUM DIE WEITERLEITUNG ALS KETTE GEBAUT IST:
 * Shopifys kurzer Sammel-Link (/cart/id:menge,id:menge) landet immer auf der
 * Warenkorb-SEITE — genau die wollen wir überspringen. Deshalb ketten wir
 * /cart/add-Aufrufe über `return_to` aneinander: Artikel 1 wird gelegt und
 * leitet auf Artikel 2 weiter, der letzte leitet auf /checkout.
 *
 * ⚠️ Die Kette beginnt mit /cart/clear:
 * /cart/add LEGT DAZU, es ersetzt nicht — und Shopifys Warenkorb überlebt in
 * einem Cookie. Ohne das Leeren summiert sich alles: Kunde legt etwas rein,
 * geht zurück, klickt nochmal „Zur Kasse" → derselbe Artikel liegt doppelt in
 * der Kasse. Unser localStorage ist die einzige Wahrheit; der Shopify-Korb
 * wird bei jedem Kassengang frisch daraus aufgebaut.
 * (In zwei Vorprojekten erprobt. Nicht umbauen, ohne die Kommentare zu lesen.)
 */
(function () {
  'use strict';

  /* ┌─ NOCH NICHT SCHARF ──────────────────────────────────────────────────┐
     │ Es gibt noch keinen Shopify-Store. Solange hier PLATZHALTER steht,   │
     │ zeigt die Kasse einen ehrlichen Hinweis statt einer toten            │
     │ Weiterleitung.                                                        │
     │                                                                       │
     │ ZUM SCHARFSCHALTEN — beide Werte, sonst bricht es still ab:           │
     │  1. SHOP auf den echten Store-Handle setzen (ohne Schrägstrich hinten)│
     │  2. In PRODUKTE den Schlüssel durch die echte Shopify-Varianten-ID    │
     │     ersetzen — UND dieselbe ID in katana-regenschirm.html an          │
     │     data-cart-add. Steht die ID nur im HTML, bricht hinzufuegen()     │
     │     kommentarlos ab und der Kunde sieht eine leere Schublade.         │
     │  3. Danach in der Konsole KuroganeCart.kasseUrl() aufrufen und die    │
     │     Kette einmal von Hand prüfen.                                     │
     └───────────────────────────────────────────────────────────────────────┘ */

  var SHOP = 'https://PLATZHALTER-STORE.myshopify.com';
  var KEY  = 'kurogane_cart_v1';

  /* Preise stehen hier ein zweites Mal — sie müssen mit den Produktseiten und
     mit Shopify übereinstimmen. Bei Preisänderung ALLE drei Stellen anfassen.
     Es gibt keine Prüfung, die eine Abweichung meldet. */
  var PRODUKTE = {
    'PLATZHALTER_VARIANTE': {
      name:  'Katana-Regenschirm',
      sku:   'KG-RS01',
      preis: 44.95,
      url:   'katana-regenschirm.html'
    }
  };

  /* Produkte, bei denen der Kunde eine Farbe wählt.
     Shopify kennt dafür KEINE eigene Variante — es geht als Warenkorb-
     Eigenschaft mit, steht in der Bestellung und wird beim Bestellen beim
     Lieferanten von Hand ausgewählt. Genauso ist es in den Vorprojekten geloest.

     KG-RS01 startet bewusst mit EINER Farbe: Schwarz. Der Lieferant führt
     zusätzlich Blau, aber bei 36 Stück Lagerbestand ist Farbvielfalt eine
     Illusion, und jede weitere Farbe verdoppelt Musterkosten und Fehlerquote.
     Eine SKU, ein Lieferant. (Zahlen aus 00_FAKTEN.md, Stand 23.07.2026.)
     Wenn Blau dazukommt: hier ['Schwarz','Blau'] eintragen UND das fieldset
     in katana-regenschirm.html einsetzen — beides zusammen, sonst geht die
     Wahl ins Leere. */
  var FARBEN = {};

  var euro = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };

  var scharf = SHOP.indexOf('PLATZHALTER') === -1 &&
               Object.keys(PRODUKTE).every(function (v) { return v.indexOf('PLATZHALTER') === -1; });

  /* ⚠️ Warum es hier einen Zwischenspeicher im Arbeitsspeicher gibt:
     Manche Browser verbieten localStorage vollständig — „alle Website-Daten
     blockieren" in Firefox und Safari, strenge Unternehmens- und Kiosk-Profile,
     oder ein volles Kontingent. Ohne diesen Puffer wird der Schreibfehler still
     verschluckt: Der Kunde klickt „In den Warenkorb", die Schublade geht auf
     und ist LEER. Kein Hinweis, kein Grund, kein Ausweg — der Shop ist für ihn
     kaputt, und wir erfahren es nie.
     Jetzt ist der Arbeitsspeicher die Wahrheit für diese Sitzung, localStorage
     nur die Kopie, die den Seitenwechsel überlebt. Und wenn er nicht geht,
     sagen wir es dem Kunden. */
  var speicher = null;          // null = noch nicht gelesen
  var speicherGeht = true;      // wird beim ersten Schreibversuch geprüft

  function saeubern(r) {
    if (!Array.isArray(r)) return [];
    return r.filter(function (i) {
      // Unbekannte Varianten fliegen raus — z. B. nach einer Produktänderung
      if (!PRODUKTE[i.v] || !(i.q > 0)) return false;
      /* ⚠️ Und Farben, die es nicht mehr gibt. Ohne diese Prüfung schleppt ein
         Kunde, der die Seite vor der Änderung besucht hat, seine alte Wahl im
         Browser-Speicher mit — und bestellt eine Farbe, die wir gar nicht mehr
         führen. In einem Vorprojekt ist genau das passiert: der Warenkorb meldete
         weiter „Weiß" an die Kasse, nachdem Weiß entfernt worden war. */
      if (i.f && (!FARBEN[i.v] || FARBEN[i.v].indexOf(i.f) === -1)) delete i.f;
      return true;
    });
  }

  function lesen() {
    if (speicher) return speicher;
    try {
      speicher = saeubern(JSON.parse(localStorage.getItem(KEY)));
    } catch (e) {
      speicher = [];
    }
    return speicher;
  }

  function schreiben(items) {
    speicher = saeubern(items);                       // gilt sofort, egal was folgt
    try {
      localStorage.setItem(KEY, JSON.stringify(speicher));
      speicherGeht = true;
    } catch (e) {
      speicherGeht = false;
    }
    zeichnen();
    return speicherGeht;
  }

  function anzahl() {
    return lesen().reduce(function (s, i) { return s + i.q; }, 0);
  }

  function summe() {
    return lesen().reduce(function (s, i) { return s + PRODUKTE[i.v].preis * i.q; }, 0);
  }

  /* Die gewählte Farbe steht im angeklickten Bereich, nicht global — eine
     Seite kann mehrere Kauf-Knöpfe haben (oben, Mitte, Sticky-Leiste), aber
     nur eine Farbwahl. Deshalb: erst im umgebenden Abschnitt suchen, sonst
     im ganzen Dokument. */
  function gewaehlteFarbe(variante, knopf) {
    if (!FARBEN[variante]) return null;
    var feld = null;
    if (knopf && knopf.closest) {
      var box = knopf.closest('section, .panel');
      if (box) feld = box.querySelector('input[name="farbe"]:checked');
    }
    if (!feld) feld = document.querySelector('input[name="farbe"]:checked');
    var wert = feld && feld.value;
    // Nur zulassen, was wir wirklich führen — sonst geht Unsinn in die Bestellung
    return FARBEN[variante].indexOf(wert) > -1 ? wert : FARBEN[variante][0];
  }

  function hinzufuegen(variante, knopf) {
    if (!PRODUKTE[variante]) return;
    var farbe = gewaehlteFarbe(variante, knopf);
    var items = lesen();
    var vorhanden = items.filter(function (i) {
      return i.v === variante && (i.f || null) === farbe;
    })[0];
    if (vorhanden) vorhanden.q += 1;
    else items.push(farbe ? { v: variante, q: 1, f: farbe } : { v: variante, q: 1 });
    schreiben(items);

    /* Erst melden, wenn wirklich etwas im Korb liegt. Sonst feuert AddToCart
       auch dann, wenn das Ablegen fehlgeschlagen ist — und Meta optimiert auf
       Warenkorb-Ereignisse, die es nie gab. */
    if (lesen().length) {
      var p = PRODUKTE[variante];
      melden('AddToCart', { content_name: p.sku, value: p.preis, currency: 'EUR' });
    }
    oeffnen();
  }

  function menge(index, delta) {
    var items = lesen();
    if (!items[index]) return;
    items[index].q += delta;
    if (items[index].q < 1) items.splice(index, 1);
    schreiben(items);
  }

  /* Tracking meldet sich nur, wenn eingewilligt wurde.
     window.kuroganeTrack setzt ausschließlich consent.js, nach „Akzeptieren".
     ⚠️ Der Name steht an drei Stellen: hier, consent.js beim Definieren und
     consent.js beim Aufrufen. Wer nur zwei umbenennt, killt das Tracking
     lautlos. */
  function melden(ereignis, daten) {
    try {
      if (typeof window.kuroganeTrack === 'function') window.kuroganeTrack(ereignis, daten);
    } catch (e) {}
  }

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
    if (!scharf) return;                 // der Knopf existiert dann gar nicht
    var url = kasseUrl();
    if (!url) return;
    melden('InitiateCheckout', { value: summe(), currency: 'EUR', num_items: anzahl() });
    location.href = url;
  }

  /* ---------- Oberfläche ---------- */

  var wrap, liste, fuss, badge, zuletztFokussiert;

  function aufbauen() {
    wrap = document.createElement('div');
    wrap.className = 'cartwrap';
    wrap.innerHTML =
      '<div class="cartveil" data-zu></div>' +
      '<aside class="cartpanel" role="dialog" aria-modal="true" aria-label="Warenkorb">' +
        '<header><strong>Dein Warenkorb</strong>' +
          '<button class="cartx" type="button" data-zu aria-label="Warenkorb schließen">&times;</button></header>' +
        '<div class="cartlist"></div>' +
        '<footer></footer>' +
      '</aside>';
    document.body.appendChild(wrap);
    liste = wrap.querySelector('.cartlist');
    fuss = wrap.querySelector('footer');

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-zu')) schliessen();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && wrap.classList.contains('offen')) schliessen();
    });

    /* Warenkorb-Knopf in die Kopfzeile.
       ⚠️ Braucht <header class="kopf"> … <nav> auf JEDER Seite, auch auf den
       Rechtstexten. Fehlt das nav, fehlt der Warenkorb-Zugang — still, ohne
       Fehlermeldung. */
    var nav = document.querySelector('header.kopf nav');
    if (nav) {
      var b = document.createElement('button');
      b.className = 'cartbtn';
      b.type = 'button';
      b.innerHTML = 'Warenkorb <span class="cartcount">0</span>';
      b.addEventListener('click', function () { oeffnen(); });
      nav.appendChild(b);
      badge = b.querySelector('.cartcount');
    }
  }

  function zeichnen() {
    if (!liste) return;
    var items = lesen();
    var n = anzahl();

    if (badge) {
      badge.textContent = n;
      badge.classList.toggle('leer', n === 0);
      badge.parentNode.setAttribute('aria-label',
        n === 0 ? 'Warenkorb, leer' : 'Warenkorb, ' + n + ' Artikel');
    }

    if (!items.length) {
      liste.innerHTML = '<p class="cartleer">Noch nichts drin.</p>';
      fuss.innerHTML = '';
      return;
    }

    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      return '<div class="cartitem">' +
        '<div class="ci-txt">' +
          '<a href="' + p.url + '">' + p.name + '</a>' +
          (it.f ? '<span class="ci-var">' + it.f + '</span>' : '') +
          '<span class="ci-pr">' + euro(p.preis) + '</span>' +
        '</div>' +
        '<div class="ci-qty">' +
          '<button type="button" data-m="' + idx + '" data-d="-1" aria-label="Menge verringern">&minus;</button>' +
          '<span>' + it.q + '</span>' +
          '<button type="button" data-m="' + idx + '" data-d="1" aria-label="Menge erhöhen">+</button>' +
        '</div>' +
      '</div>';
    }).join('');

    liste.querySelectorAll('button[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        menge(parseInt(b.getAttribute('data-m'), 10), parseInt(b.getAttribute('data-d'), 10));
      });
    });

    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      '<p class="cartnote">Endpreis, keine Umsatzsteuer (§ 19 UStG) · kostenloser Versand · 14 Tage Widerruf</p>' +
      /* Ehrlich sagen, wenn der Korb den Seitenwechsel nicht übersteht —
         statt ihn den Kunden schweigend verlieren zu lassen. */
      (speicherGeht ? '' :
        '<p class="cartnote warn">Dein Browser erlaubt dieser Seite keinen Speicher. ' +
        'Der Warenkorb gilt deshalb nur, solange du auf dieser Seite bleibst — ' +
        'geh am besten direkt zur Kasse.</p>') +
      /* Solange kein Store existiert: kein toter Knopf, sondern die Wahrheit. */
      (scharf
        ? '<button class="btn cartgo" type="button">Zur Kasse</button>' +
          '<p class="cartnote klein">Bezahlt wird sicher über Shopify.</p>'
        : '<p class="cartnote warn">Der Shop ist noch nicht eröffnet — bestellen ' +
          'geht deshalb noch nicht. Der Warenkorb merkt sich deine Auswahl trotzdem.</p>');
    var go = fuss.querySelector('.cartgo');
    if (go) go.addEventListener('click', zurKasse);
  }

  function oeffnen() {
    if (!wrap) return;
    zeichnen();               // frisch aus localStorage, nie ein alter Stand
    zuletztFokussiert = document.activeElement;
    wrap.classList.add('offen');
    document.body.style.overflow = 'hidden';
    var x = wrap.querySelector('.cartx');
    if (x) x.focus();
  }

  function schliessen() {
    if (!wrap) return;
    wrap.classList.remove('offen');
    document.body.style.overflow = '';
    if (zuletztFokussiert && zuletztFokussiert.focus) zuletztFokussiert.focus();
  }

  function start() {
    aufbauen();
    zeichnen();

    /* Zweiter Tab offen? Dann hier mitziehen. Ohne das legt jemand in Tab A
       etwas hinein, wechselt zu Tab B und sieht dort eine veraltete Summe —
       und geht mit dieser falschen Zahl im Kopf zur Kasse. */
    window.addEventListener('storage', function (e) {
      if (e.key === KEY) { speicher = null; zeichnen(); }   // Zwischenspeicher verwerfen
    });

    // Jeder Knopf mit data-cart-add legt in den eigenen Warenkorb statt zu Shopify zu springen
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(b.getAttribute('data-cart-add'), b);
      /* Ging beim Ablegen etwas schief und der Korb ist trotzdem leer, darf der
         Kunde nicht vor einer leeren Schublade stehen: dann greift der normale
         Link des Knopfes. Kaufen geht immer — sobald es einen Shop gibt. */
      if (!lesen().length && scharf && b.getAttribute('href')) location.href = b.getAttribute('href');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  /* kasseUrl ist mit veröffentlicht, damit sich die Weiterleitungskette prüfen
     lässt, ohne einen echten Kauf auszulösen — z. B. nach einer Preis- oder
     Varianten-Änderung: KuroganeCart.kasseUrl() in der Konsole aufrufen. */
  window.KuroganeCart = { add: hinzufuegen, open: oeffnen, count: anzahl, kasseUrl: kasseUrl, scharf: scharf };
})();
