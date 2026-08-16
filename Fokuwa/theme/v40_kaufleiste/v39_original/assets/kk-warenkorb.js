/* ═══ Warenkorb-Schublade ohne Sternify (v30, 17.09.2026) ══════════════════════
   1. „Wird oft dazu gekauft": Karten aus snippets/kk-warenkorb-zugaben.liquid.
      Auswahl → Variante, Preis, Bild; Knopf → /cart/add.js mit sections, danach
      Horizons CartLinesUpdateEvent, damit cart-items-component die Schublade
      neu aufbaut (die Karten kommen aus Liquid gleich richtig mit).
   2. Wache fuer Zugaben und Angebotszeilen (seit 10.09.2026): liegt das
      Hauptprodukt nicht mehr im Warenkorb, fliegt die verbilligte Zeile beim
      naechsten Aufruf, bei jeder Aenderung und vor dem Gang zur Kasse.
   ⚠️ Ereignisse werden an einem Element in der Schublade gefeuert, nicht an der
      Karte selbst: cart-items-component ignoriert Ereignisse aus seinem Inneren
      nicht, aber die Karte liegt IN der Komponente; deshalb dispatch am document.
*/
(function () {
  'use strict';
  if (window.__kkWarenkorbJs) return;
  window.__kkWarenkorbJs = true;

  function geld(cent) {
    return (cent / 100).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }

  function sektionen() {
    return Array.from(document.querySelectorAll('cart-items-component[data-section-id]'))
      .map(function (el) { return el.dataset.sectionId; })
      .filter(Boolean);
  }

  /* Das Ereignismodul liefert ein Inline-Modul in snippets/cart-drawer.liquid als
     window.kkEvents. Kein import() hier: Shopifys Minifizierer macht daraus require(). */
  function ereignisModul() {
    if (window.kkEvents) return Promise.resolve(window.kkEvents);
    return new Promise(function (ok, nein) {
      var timer = setTimeout(function () { nein(new Error('Ereignismodul fehlt')); }, 4000);
      document.addEventListener('kk:events-bereit', function () { clearTimeout(timer); ok(window.kkEvents); }, { once: true });
    });
  }

  /* Nach einer Aenderung per fetch: Horizon ueber das Standard-Ereignis informieren. */
  function melden(aktion, zeilen, antwortVersprechen) {
    return ereignisModul().then(function (ev) {
      var promise = antwortVersprechen.then(function (warenkorb) {
        return {
          cart: ev.CartLinesUpdateEvent.createCartFromAjaxResponse(warenkorb),
          detail: { items: warenkorb.items, itemCount: warenkorb.item_count, sections: warenkorb.sections, source: 'kk-warenkorb', didError: false }
        };
      });
      document.dispatchEvent(new ev.CartLinesUpdateEvent({ action: aktion, context: 'cart', lines: zeilen, promise: promise }));
      return promise;
    }).catch(function (err) {
      /* Ohne Ereignismodul wenigstens die Seite frisch laden; ein Fehler aus der
         Anfrage selbst geht an den Aufrufer, nicht in einen Reload. */
      if (err && /Ereignismodul/.test(err.message)) { console.warn('[kk-warenkorb]', err.message); window.location.reload(); return; }
      throw err;
    });
  }

  function warenkorbLesen() {
    return fetch('/cart.js', { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
      .then(function (a) { return a.json(); });
  }

  /* ── 1. Zugaben ──────────────────────────────────────────────────────── */
  /* v38 (25.09.2026): Horizon baut die Schublade per Morph um und verwendet Karten-Elemente weiter.
     Deshalb keine Daten mehr pro Karte in Closures: Klick und Auswahl laufen über das document und
     lesen bei jedem Ereignis die aktuelle Karte (Varianten-JSON, Felder, Eigenschaft). */
  function kartenVarianten(karte) {
    try { return JSON.parse(karte.querySelector('[data-kkzg-varianten]').textContent); } catch (e) { return []; }
  }

  function gewaehlt(karte) {
    var varianten = kartenVarianten(karte);
    var felder = karte.querySelectorAll('[data-kkzg-option]');
    if (!felder.length) return varianten[0];
    var w = Array.prototype.map.call(felder, function (f) { return f.value; });
    for (var i = 0; i < varianten.length; i++) {
      var ok = true;
      for (var o = 0; o < w.length; o++) if (varianten[i].o[o] !== w[o]) { ok = false; break; }
      if (ok) return varianten[i];
    }
    return varianten[0];
  }

  function zeigen(karte) {
    var v = gewaehlt(karte);
    if (!v) return;
    var preis = karte.querySelector('[data-kkzg-preis]');
    var voll = karte.querySelector('[data-kkzg-voll]');
    var bild = karte.querySelector('[data-kkzg-bild]');
    var knopf = karte.querySelector('[data-kkzg-knopf]');
    /* Nur schreiben, was sich ändert: der Abgleich läuft nach jedem Neuaufbau, und jede Textänderung
       meldet der MutationObserver in start() sonst wieder als Neuaufbau (Endlosschleife). */
    var p = geld(v.p);
    if (preis && preis.textContent !== p) preis.textContent = p;
    if (voll) {
      var c = v.c > v.p ? geld(v.c) : '';
      if (voll.textContent !== c) voll.textContent = c;
      if (voll.hidden !== !(v.c > v.p)) voll.hidden = !(v.c > v.p);
    }
    if (bild && v.b && bild.getAttribute('src') !== v.b) bild.setAttribute('src', v.b);
    if (knopf && knopf.dataset.variante !== String(v.id)) knopf.dataset.variante = String(v.id);
  }

  /* Warenkorb aus der add.js-Antwort (Sektion kk-warenkorb-json), sonst null */
  function warenkorbAusSektionen(sektionenRoh) {
    var roh = sektionenRoh ? sektionenRoh['kk-warenkorb-json'] : null;
    if (sektionenRoh) delete sektionenRoh['kk-warenkorb-json'];
    if (typeof roh !== 'string') return null;
    try {
      var k = JSON.parse(roh.slice(roh.indexOf('{'), roh.lastIndexOf('}') + 1));
      return k && Array.isArray(k.items) ? k : null;
    } catch (e) { return null; }
  }

  var kette = Promise.resolve();

  function hinzufuegen(karte, knopf) {
    var v = gewaehlt(karte);
    if (!v) return;
    var fehler = karte.querySelector('[data-kkzg-fehler]');
    var e = karte.getAttribute('data-eigenschaft');
    var alt = knopf.textContent;
    knopf.disabled = true;
    knopf.textContent = 'Wird gelegt …';
    if (fehler) fehler.hidden = true;
    var eigenschaften = {};
    if (e) eigenschaften['Angebot'] = e;
    kette = kette.then(function () {
      var koerper = { items: [{ id: v.id, quantity: 1, properties: eigenschaften }] };
      koerper.sections = sektionen().slice(0, 4).concat('kk-warenkorb-json').join(',');
      koerper.sections_url = window.location.pathname;
      var antwort = fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(koerper)
      }).then(function (a) {
        return a.json().then(function (j) {
          if (!a.ok || j.status || j.errors) throw new Error((j && (j.description || j.message)) || 'Konnte nicht dazugelegt werden.');
          var k = warenkorbAusSektionen(j.sections);
          if (k) { k.sections = j.sections; return k; }
          return warenkorbLesen().then(function (w) { w.sections = j.sections; return w; });
        });
      });
      return melden('add', [{ merchandiseId: String(v.id), quantity: 1 }], antwort)
        .catch(function (err) {
          if (fehler) { fehler.textContent = err && err.message ? err.message : 'Konnte nicht dazugelegt werden.'; fehler.hidden = false; }
        })
        .then(function () { knopf.disabled = false; knopf.textContent = alt; });
    });
  }

  function alleKartenVerdrahten() {
    document.querySelectorAll('[data-kkzg]').forEach(zeigen);
  }

  document.addEventListener('change', function (ev) {
    var f = ev.target && ev.target.closest ? ev.target.closest('[data-kkzg-option]') : null;
    var karte = f ? f.closest('[data-kkzg]') : null;
    if (karte) zeigen(karte);
  }, true);

  document.addEventListener('click', function (ev) {
    var knopf = ev.target && ev.target.closest ? ev.target.closest('[data-kkzg-knopf]') : null;
    var karte = knopf ? knopf.closest('[data-kkzg]') : null;
    if (!karte) return;
    ev.preventDefault();
    if (knopf.disabled) return;
    hinzufuegen(karte, knopf);
  }, true);

  /* ── 2. Wache ────────────────────────────────────────────────────────── */
  var GESCHENKE = [
    { handle: 'geschenk-matte-zur-bestellung', nur: ['katzenkorb-naturgeflecht'], staffel: [] },
    { handle: 'geschenk-fummelbrett-zur-bestellung', nur: ['katzenkorb-naturgeflecht'], staffel: [] },
    { handle: 'instinkt-matte-angebot-fummelbrett', nur: ['instinkt-fummelbrett-holz', 'katzenkorb-naturgeflecht'], staffel: [{ ab: 1, menge: 1 }] },
    { handle: 'instinkt-fummelbrett-angebot-matte', nur: ['instinkt-matte-baumwollseil', 'katzenkorb-naturgeflecht'], staffel: [{ ab: 1, menge: 1 }] },
    { handle: 'katzenkorb-angebot-warenkorb', nur: ['instinkt-matte-baumwollseil', 'instinkt-fummelbrett-holz'], staffel: [{ ab: 1, menge: 1 }] },
    /* 💶 Folgekoerbe (26.09.2026): je Hauptkorb hoechstens ein zweiter, je zweitem hoechstens ein dritter.
       Liegt kein Hauptkorb mehr im Warenkorb, fallen zweiter und dritter heraus. */
    { handle: 'katzenkorb-naturgeflecht-zweiter', grenze: function (k) { return anzahl(k, 'katzenkorb-naturgeflecht'); } },
    { handle: 'katzenkorb-naturgeflecht-dritter', grenze: function (k) { return Math.min(anzahl(k, 'katzenkorb-naturgeflecht'), anzahl(k, 'katzenkorb-naturgeflecht-zweiter')); } }
  ];

  function anzahl(k, handle) {
    return k.items.reduce(function (s, i) { return i.handle === handle ? s + i.quantity : s; }, 0);
  }

  function istGeschenk(handle) {
    return GESCHENKE.some(function (g) { return g.handle === handle; });
  }

  /* v37 (25.09.2026): snippets/cart-drawer.liquid schreibt bei jedem Neuaufbau die Handles in
     [data-kk-korb-handles]. Liegt keine Angebots- oder Geschenkzeile im Korb, braucht die Wache
     keine Anfrage. Fehlt das Element (Warenkorbseite), gilt „unbekannt" und es wird wie bisher geprueft. */
  function korbHandles() {
    var el = document.querySelectorAll('[data-kk-korb-handles]');
    if (!el.length) return null;
    var wert = el[el.length - 1].getAttribute('data-kk-korb-handles') || '';
    return wert ? wert.split(',') : [];
  }

  function hatGeschenkzeile() {
    var h = korbHandles();
    if (h === null) return true;
    return h.some(istGeschenk);
  }

  function erlaubt(g, menge) {
    for (var i = 0; i < g.staffel.length; i++) {
      var z = g.staffel[i];
      if (z.bis && Date.now() >= new Date(z.bis).getTime()) continue;
      if (menge >= z.ab) return z.menge;
    }
    return 0;
  }

  function zaehlt(g, i) {
    if (istGeschenk(i.handle)) return false;
    if (!g.nur || !g.nur.length) return true;
    return g.nur.indexOf(i.handle) > -1;
  }

  function befund(k) {
    for (var gi = 0; gi < GESCHENKE.length; gi++) {
      var g = GESCHENKE[gi];
      var zeilen = k.items.filter(function (i) { return i.handle === g.handle; });
      if (!zeilen.length) continue;
      var menge = k.items.reduce(function (s, i) { return zaehlt(g, i) ? s + i.quantity : s; }, 0);
      var darf = g.grenze ? g.grenze(k) : erlaubt(g, menge);
      var haben = zeilen.reduce(function (s, i) { return s + i.quantity; }, 0);
      if (haben <= darf) continue;
      var letzte = zeilen[zeilen.length - 1];
      var neu = letzte.quantity - (haben - darf);
      if (neu < 0) neu = 0;
      return { key: letzte.key, quantity: neu, id: letzte.variant_id };
    }
    return null;
  }

  var laeuft = false;
  var zuletzt = 0;

  function pruefen(danach) {
    if (laeuft) { if (danach) danach(false); return; }
    laeuft = true;
    return warenkorbLesen().then(function (k) {
      var b = befund(k);
      if (!b) { laeuft = false; if (danach) danach(false); return false; }
      var koerper = { id: b.key, quantity: b.quantity };
      var s = sektionen();
      if (s.length) { koerper.sections = s.join(','); koerper.sections_url = window.location.pathname; }
      var antwort = fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(koerper)
      }).then(function (a) { return a.json(); });
      return melden(b.quantity > 0 ? 'update' : 'remove', [{ id: b.key, quantity: b.quantity }], antwort).then(function () {
        laeuft = false;
        /* Nur die Warenkorbseite selbst; form[action$="/cart"] traefe auch die Schublade auf jeder Seite. */
        if (document.querySelector('main[data-template="cart"]')) {
          window.location.reload();
          return true;
        }
        return pruefen(danach);
      });
    }).catch(function () { laeuft = false; if (danach) danach(false); });
  }

  function anstossen() {
    var jetzt = Date.now();
    if (jetzt - zuletzt < 400) return;
    zuletzt = jetzt;
    setTimeout(function () { if (hatGeschenkzeile()) pruefen(); }, 350);
  }

  /* ── Summe anheften ──────────────────────────────────────────────────── */
  /* v37 (25.09.2026, gemessen live und in der Vorschau): Horizons cart-drawer.js misst die Summe
     direkt nach dem Hinzufuegen, bevor der Neuaufbau steht, findet keine oder die alte Summe und setzt
     cart-summary-sticky="false". Dann klebt die Summe nicht unten, und auf 360 × 740 lag der
     Kassenknopf unter dem Bildschirmrand. Hier dieselbe Regel (Schwelle 0,62) nach jedem Neuaufbau. */
  function summeAnheften() {
    var d = document.querySelector('#cart-drawer dialog');
    if (!d || !d.open) return;
    var s = d.querySelector('.cart-drawer__summary');
    if (!s) return;
    var hoehe = d.getBoundingClientRect().height;
    if (!hoehe) return;
    d.setAttribute('cart-summary-sticky', s.getBoundingClientRect().height / hoehe > 0.62 ? 'false' : 'true');
  }

  /* ── Start ───────────────────────────────────────────────────────────── */
  function start() {
    alleKartenVerdrahten();
    if (hatGeschenkzeile()) pruefen();
    var geplant = false;
    new MutationObserver(function () {
      if (geplant) return;
      geplant = true;
      setTimeout(function () {
        geplant = false;
        alleKartenVerdrahten();
        summeAnheften();
      }, 120);
    }).observe(document.getElementById('cart-drawer') || document.documentElement, { childList: true, subtree: true });

    document.addEventListener('cart:update', anstossen);
    var schublade = document.getElementById('cart-drawer');
    if (schublade) schublade.addEventListener('theme-drawer:open', function () { setTimeout(summeAnheften, 60); });
    ereignisModul().then(function (ev) {
      /* v37 (25.09.2026): Horizons Kaufweg meldet das Hinzufuegen sofort beim Klick, oeffnet die
         Schublade bei leerem Warenkorb aber erst nach add.js und dem Warenkorb-Abruf (gemessen:
         2 s am Handy). Steht die Antwort noch aus, geht sie hier sofort auf, mit Ladehinweis.
         kk-staffel.js oeffnet selbst und meldet erst nach der Antwort, das Versprechen ist dann
         schon erfuellt und hier passiert nichts. */
      document.addEventListener(ev.StandardEvents.cartLinesUpdate, function (e) {
        if (!e || e.action !== 'add' || !e.promise || !e.promise.then) return;
        var d = document.getElementById('cart-drawer');
        if (!d || typeof d.open !== 'function' || d.hasAttribute('data-kk-laedt')) return;
        /* v38: ist die Schublade schon offen (Upsell-Karte, Menge), bleibt der Warenkorb sichtbar;
           der Knopf zeigt „Wird gelegt …“, der Ladehinweis würde nur alles verdecken. */
        if (d.isOpen) return;
        if (document.querySelector('main[data-template="cart"]')) return;
        var erledigt = false;
        e.promise.then(function () { erledigt = true; }, function () { erledigt = true; });
        setTimeout(function () {
          if (erledigt) return;
          var warOffen = d.isOpen;
          d.setAttribute('data-kk-laedt', '');
          if (!d.isOpen) { try { d.open(); } catch (x) { d.removeAttribute('data-kk-laedt'); return; } }
          var fertig = false;
          function aus(zumachen) {
            if (fertig) return;
            fertig = true;
            d.removeAttribute('data-kk-laedt');
            if (zumachen && !warOffen) { try { d.close(); } catch (x) {} }
          }
          e.promise.then(function (r) {
            if (r && r.detail && r.detail.didError) { aus(true); return; }
            var b = new MutationObserver(function () {
              b.disconnect();
              requestAnimationFrame(function () { requestAnimationFrame(function () { aus(false); }); });
            });
            b.observe(d, { childList: true, subtree: true, characterData: true });
            setTimeout(function () { b.disconnect(); aus(false); }, 1500);
          }, function () { aus(true); });
          setTimeout(function () { aus(false); }, 8000);
        }, 0);
      });
      document.addEventListener(ev.StandardEvents.cartLinesUpdate, function (e) {
        var p = e && e.promise;
        if (p && p.then) p.then(anstossen, function () {});
        else anstossen();
      });
    }).catch(function () {});

    /* v37 (25.09.2026), Inhaber: „es dauert viel zu lange, bis der Checkout geöffnet wird".
       Vorher (gemessen am Handy): erst /cart.js fuer die Wache, dann POST /cart, dann der Umweg ueber
       shop.app (Shop-Pay-Erkennung), zusammen gut 1,5 s vor der Kasse. Jetzt: Wache nur mit Angebots-
       oder Geschenkzeile, danach direkt /checkout?skip_shop_pay=true. Der Knopf dreht bis zur Kasse. */
    function zurKasse(ziel) {
      if (ziel && ziel.classList) {
        ziel.classList.add('kkwk--unterwegs');
        ziel.setAttribute('aria-busy', 'true');
      }
      window.location.assign('/checkout?skip_shop_pay=true');
    }

    document.addEventListener('click', function (ev) {
      var ziel = ev.target && ev.target.closest
        ? ev.target.closest('[name="checkout"], a[href*="/checkout"], button[value="checkout"]')
        : null;
      if (!ziel || ziel.__geschenkGeprueft) return;
      if (ziel.disabled || ziel.getAttribute('aria-disabled') === 'true') return;
      ev.preventDefault();
      ev.stopPropagation();
      ziel.__geschenkGeprueft = true;
      if (!hatGeschenkzeile()) { zurKasse(ziel); return; }
      if (ziel.classList) ziel.classList.add('kkwk--unterwegs');
      pruefen(function () { zurKasse(ziel); });
    }, true);

    /* Zurueck aus der Kasse (Zurueck-Taste, Seite aus dem Speicher): Knopf wieder normal */
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      document.querySelectorAll('.kkwk--unterwegs').forEach(function (b) {
        b.classList.remove('kkwk--unterwegs');
        b.removeAttribute('aria-busy');
        b.__geschenkGeprueft = false;
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
