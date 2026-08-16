/* ORDVIK Kaufbox. Eigener Code.
   Stick mit Kernen, freie Geschmackswahl, Varianten, Abo, Galerie, mitlaufende Kaufleiste. */
(function () {
  'use strict';

  function geld(c) {
    return (Number(c) / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  }
  function alle(w, sel) { return Array.prototype.slice.call(w.querySelectorAll(sel)); }

  function starten(w) {
    if (w.getAttribute('data-ok-bereit')) return;
    w.setAttribute('data-ok-bereit', '1');
    var d;
    try { d = JSON.parse(w.querySelector('[data-ok-daten]').textContent); } catch (e) { return; }

    var modus = d.modus || 'standard';
    var anzahl = Number(d.anzahl) || 3;
    var feld = w.querySelector('[data-ok-variante]');
    var summe = w.querySelector('[data-ok-summe]');
    var knopf = w.querySelector('[data-ok-kaufen]');
    var meldung = w.querySelector('[data-ok-meldung]');
    var status = w.querySelector('[data-ok-status]');
    var holzname = w.querySelector('[data-ok-holzname]');
    var haupt = w.querySelector('[data-ok-haupt]');
    var klebe = w.querySelector('[data-ok-klebe]');
    var klebePreis = w.querySelector('[data-ok-klebe-preis]');
    var klebeKnopf = w.querySelector('[data-ok-klebe-knopf]');
    var aboStufe = w.querySelector('[data-ok-abo-stufe]');
    var form = w.querySelector('form[data-ok-form]') || w.querySelector('form');
    var beschaeftigt = false;

    var z = {
      variante: d.varianten.filter(function (v) { return String(v.id) === String(feld.value); })[0] || d.varianten[0],
      kerne: modus === 'auswahl' ? 'auswahl' : 'ohne',
      wahl: {},
      plan: ''
    };

    /* ---------- Galerie ---------- */
    var minis = alle(w, '[data-ok-mini]');
    var aktiv = 0;
    minis.forEach(function (m, i) { if (m.getAttribute('aria-current') === 'true') aktiv = i; });
    function zeigeBild(i) {
      if (!minis.length || !haupt) return;
      aktiv = (i + minis.length) % minis.length;
      haupt.removeAttribute('srcset');
      haupt.src = minis[aktiv].getAttribute('data-src');
      minis.forEach(function (x, n) { x.setAttribute('aria-current', String(n === aktiv)); });
    }
    function zeigeMedia(id, url) {
      var treffer = -1;
      minis.forEach(function (m, i) { if (m.getAttribute('data-id') === String(id)) treffer = i; });
      if (treffer > -1) zeigeBild(treffer);
      else if (url && haupt) { haupt.removeAttribute('srcset'); haupt.src = url; }
    }

    /* ---------- Geschmackswahl ---------- */
    function raster() {
      if (modus === 'auswahl') return w.querySelector('[data-ok-wahl]');
      return w.querySelector('[data-ok-bereich="drei"] [data-ok-wahl]');
    }
    function gewaehlt() {
      var n = 0;
      Object.keys(z.wahl).forEach(function (k) { n += z.wahl[k]; });
      return n;
    }
    function vorschlag() {
      if (gewaehlt() > 0 || !raster()) return;
      var namen = alle(raster(), '[data-ok-sorte]').map(function (k) { return k.getAttribute('data-ok-sorte'); });
      var n = 0;
      (d.vorschlag || []).map(function (x) { return String(x).trim(); }).forEach(function (x) {
        if (x && n < anzahl && namen.indexOf(x) > -1) { z.wahl[x] = (z.wahl[x] || 0) + 1; n++; }
      });
    }
    function rasterZeichnen() {
      var r = raster();
      if (!r) return;
      var voll = gewaehlt() >= anzahl;
      alle(r, '[data-ok-sorte]').forEach(function (k) {
        var anz = z.wahl[k.getAttribute('data-ok-sorte')] || 0;
        k.querySelector('[data-ok-zahlsorte]').textContent = anz;
        if (anz > 0) k.setAttribute('data-an', ''); else k.removeAttribute('data-an');
        k.querySelector('[data-ok-weniger]').disabled = anz === 0;
        k.querySelector('[data-ok-mehr]').disabled = voll;
      });
    }
    function geschmaecker() {
      return Object.keys(z.wahl).filter(function (k) { return z.wahl[k] > 0; }).map(function (k) {
        return z.wahl[k] > 1 ? k + ' ×' + z.wahl[k] : k;
      }).join(', ');
    }

    /* ---------- Preis ---------- */
    function mitPlanPreis(obj) {
      if (!obj) return 0;
      if (z.plan) {
        var p = (obj.plaene || []).filter(function (x) { return String(x.id) === String(z.plan); })[0];
        if (p) return p.preis;
      }
      return obj.preis;
    }
    function gesamt() {
      if (modus === 'stick') {
        var s = z.variante.preis;
        if (z.kerne === 'drei' && d.set3) s += mitPlanPreis(d.set3);
        if (z.kerne === 'fuenf' && d.set5) s += mitPlanPreis(d.set5);
        return s;
      }
      return mitPlanPreis(z.variante);
    }
    function fehlt() {
      if (!z.variante.verfuegbar) return 'Zur Zeit ausverkauft';
      if (modus === 'auswahl' || (modus === 'stick' && z.kerne === 'drei')) {
        var rest = anzahl - gewaehlt();
        if (rest > 0) return 'Noch ' + rest + (rest === 1 ? ' Geschmack' : ' Geschmäcker') + ' wählen';
      }
      return '';
    }

    function zeichne() {
      var preis = gesamt();
      var f = fehlt();
      if (summe) summe.textContent = geld(preis);
      if (klebePreis) klebePreis.textContent = geld(preis);
      if (!beschaeftigt) {
        knopf.disabled = !!f;
        knopf.textContent = f || ('In den Warenkorb · ' + geld(preis));
      }
      if (klebeKnopf) klebeKnopf.textContent = f ? 'Auswählen' : 'In den Warenkorb';
      if (status) {
        if (modus === 'auswahl' || z.kerne === 'drei') {
          var n = gewaehlt();
          status.textContent = n + ' von ' + anzahl + ' gewählt';
          if (n === anzahl) status.setAttribute('data-fertig', ''); else status.removeAttribute('data-fertig');
        } else if (z.kerne === 'fuenf') {
          status.textContent = 'alle fünf dabei';
          status.setAttribute('data-fertig', '');
        } else {
          status.textContent = '';
          status.removeAttribute('data-fertig');
        }
      }
      if (holzname) holzname.textContent = z.variante.titel;
      feld.value = z.variante.id;
      rasterZeichnen();
      if (aboStufe && modus === 'stick') aboStufe.hidden = z.kerne === 'ohne';
    }

    /* ---------- Klicks ---------- */
    w.addEventListener('click', function (e) {
      var t = e.target;
      var kachel = t.closest('[data-ok-var]');
      if (kachel && !kachel.disabled) {
        var id = kachel.getAttribute('data-ok-var');
        z.variante = d.varianten.filter(function (v) { return String(v.id) === id; })[0] || z.variante;
        alle(w, '[data-ok-var]').forEach(function (k) { k.setAttribute('aria-pressed', String(k === kachel)); });
        if (z.variante.media || z.variante.bild) zeigeMedia(z.variante.media, z.variante.bild);
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('variant', z.variante.id);
          history.replaceState({}, '', u.toString());
        } catch (err) { /* egal */ }
        zeichne();
        return;
      }
      var kern = t.closest('[data-ok-kerne]');
      if (kern) {
        z.kerne = kern.getAttribute('data-ok-kerne');
        alle(w, '[data-ok-kerne]').forEach(function (k) { k.setAttribute('aria-pressed', String(k === kern)); });
        alle(w, '[data-ok-bereich]').forEach(function (b) { b.hidden = b.getAttribute('data-ok-bereich') !== z.kerne; });
        if (z.kerne === 'drei') vorschlag();
        zeichne();
        return;
      }
      var mehr = t.closest('[data-ok-mehr]');
      var weniger = t.closest('[data-ok-weniger]');
      if ((mehr || weniger) && !(mehr || weniger).disabled) {
        var karte = t.closest('[data-ok-sorte]');
        var name = karte.getAttribute('data-ok-sorte');
        var alt = z.wahl[name] || 0;
        if (mehr && gewaehlt() < anzahl) z.wahl[name] = alt + 1;
        if (weniger && alt > 0) z.wahl[name] = alt - 1;
        if (meldung) { meldung.textContent = ''; meldung.removeAttribute('data-fehler'); }
        zeichne();
        return;
      }
      var mini = t.closest('[data-ok-mini]');
      if (mini) { zeigeBild(Number(mini.getAttribute('data-ok-mini'))); return; }
      var blatt = t.closest('[data-ok-blaettern]');
      if (blatt) { zeigeBild(aktiv + Number(blatt.getAttribute('data-ok-blaettern'))); return; }
    });

    w.addEventListener('change', function (e) {
      if (e.target && e.target.name === 'ok-plan') { z.plan = e.target.value; zeichne(); }
    });

    /* ---------- Kaufen ---------- */
    function mitPlan(it) { if (z.plan) it.selling_plan = Number(z.plan); return it; }
    function posten() {
      var items = [];
      if (modus === 'stick') {
        items.push({ id: z.variante.id, quantity: 1 });
        if (z.kerne === 'drei' && d.set3) items.push(mitPlan({ id: d.set3.id, quantity: 1, properties: { 'Geschmäcker': geschmaecker() } }));
        if (z.kerne === 'fuenf' && d.set5) items.push(mitPlan({ id: d.set5.id, quantity: 1, properties: { 'Geschmäcker': (d.alleFuenf || []).filter(Boolean).join(', ') } }));
      } else if (modus === 'auswahl') {
        items.push(mitPlan({ id: z.variante.id, quantity: 1, properties: { 'Geschmäcker': geschmaecker() } }));
      } else {
        items.push(mitPlan({ id: z.variante.id, quantity: 1 }));
      }
      return items;
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var f = fehlt();
        if (f) {
          if (meldung) { meldung.textContent = f + '.'; meldung.setAttribute('data-fehler', ''); }
          return;
        }
        beschaeftigt = true;
        knopf.disabled = true;
        knopf.textContent = 'Kommt in den Warenkorb …';
        fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify({ items: posten() })
        }).then(function (r) {
          if (!r.ok) return r.json().then(function (j) { throw new Error(j.description || j.message || 'abgelehnt'); });
          return r.json();
        }).then(function () {
          knopf.textContent = 'Liegt im Warenkorb';
          if (meldung) { meldung.removeAttribute('data-fehler'); meldung.textContent = ''; }
          document.dispatchEvent(new CustomEvent('ok:warenkorb'));
          setTimeout(function () { beschaeftigt = false; zeichne(); }, 1800);
        }).catch(function (err) {
          beschaeftigt = false;
          zeichne();
          if (meldung) {
            meldung.textContent = 'Das hat nicht geklappt: ' + (err && err.message ? err.message : 'bitte noch einmal versuchen') + '.';
            meldung.setAttribute('data-fehler', '');
          }
        });
      });
    }

    /* ---------- Mitlaufende Kaufleiste ---------- */
    if (klebe && klebeKnopf) {
      klebeKnopf.addEventListener('click', function () {
        if (fehlt()) {
          var ziel = raster() || form;
          if (ziel) ziel.scrollIntoView({ behavior: 'smooth', block: 'center' });
          return;
        }
        if (form.requestSubmit) form.requestSubmit(); else knopf.click();
      });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (eintraege) {
          var e = eintraege[0];
          /* auch vor dem Kaufknopf zeigen: am Handy liegt er unter dem ersten Bildschirm */
          var zeigen = !e.isIntersecting;
          if (zeigen) {
            klebe.setAttribute('data-sichtbar', '');
            klebe.removeAttribute('aria-hidden');
            klebeKnopf.tabIndex = 0;
          } else {
            klebe.removeAttribute('data-sichtbar');
            klebe.setAttribute('aria-hidden', 'true');
            klebeKnopf.tabIndex = -1;
          }
        }).observe(knopf);
      }
    }

    if (modus === 'auswahl') vorschlag();
    zeichne();
  }

  function los() { alle(document, '[data-ok-kaufbox]').forEach(starten); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
  document.addEventListener('shopify:section:load', los);
})();
