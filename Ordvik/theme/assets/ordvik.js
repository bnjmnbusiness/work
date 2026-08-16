/* ORDVIK Grundskript. Eigener Code.
   Menue- und Warenkorb-Leiste, Ankuendigung, Warenkorb, Gratiszugabe. */
(function () {
  'use strict';
  var O = window.ordvik = window.ordvik || {};
  var GESCHENK = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M4.5 13v7.5h15V13M12 8v12.5"/><path d="M12 8C10.5 4.5 6.5 4 6.5 6.3 6.5 8 10 8 12 8zm0 0c1.5-3.5 5.5-4 5.5-1.7C17.5 8 14 8 12 8z"/></svg>';

  function geld(cent) {
    return (Number(cent) / 100).toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  O.geld = geld;
  O.esc = esc;

  /* ---------- Leisten ---------- */
  function oeffne(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else { d.setAttribute('open', ''); }
    requestAnimationFrame(function () { requestAnimationFrame(function () { d.setAttribute('data-offen', ''); }); });
    document.documentElement.style.overflow = 'hidden';
  }
  function schliesse(d) {
    if (!d) return;
    d.removeAttribute('data-offen');
    setTimeout(function () {
      if (d.open && typeof d.close === 'function') d.close(); else d.removeAttribute('open');
      document.documentElement.style.overflow = '';
    }, 300);
  }
  O.oeffne = oeffne;
  O.schliesse = schliesse;

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-ok-oeffne],[data-ok-schliesse]') : null;
    if (t) {
      e.preventDefault();
      var id = t.getAttribute('data-ok-oeffne') || t.getAttribute('data-ok-schliesse');
      var d = document.getElementById(id);
      if (t.hasAttribute('data-ok-oeffne')) {
        if (id === 'ok-korb') korbLaden(true); else oeffne(d);
      } else {
        schliesse(d);
      }
      return;
    }
    if (e.target && e.target.classList && e.target.classList.contains('ok-leiste')) schliesse(e.target);
  });
  document.querySelectorAll('dialog.ok-leiste').forEach(function (d) {
    d.addEventListener('cancel', function (e) { e.preventDefault(); schliesse(d); });
  });

  /* ---------- Ankuendigung ---------- */
  document.querySelectorAll('[data-ok-ank]').forEach(function (box) {
    var t = box.querySelectorAll('.ok-ank__text');
    if (t.length < 2) return;
    var i = 0;
    setInterval(function () {
      t[i].setAttribute('aria-hidden', 'true');
      i = (i + 1) % t.length;
      t[i].removeAttribute('aria-hidden');
    }, 4500);
  });

  /* ---------- Warenkorb ---------- */
  var JSONH = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  function holeKorb() {
    return fetch('/cart.js', { headers: { 'Accept': 'application/json' }, credentials: 'same-origin' }).then(function (r) { return r.json(); });
  }
  function aendere(zeile, menge) {
    return fetch('/cart/change.js', { method: 'POST', headers: JSONH, credentials: 'same-origin', body: JSON.stringify({ line: zeile, quantity: menge }) })
      .then(function (r) { return r.json(); });
  }
  function fuegeHinzu(items) {
    return fetch('/cart/add.js', { method: 'POST', headers: JSONH, credentials: 'same-origin', body: JSON.stringify({ items: items }) })
      .then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error(j.description || j.message || 'Das hat nicht geklappt.'); });
        return r.json();
      });
  }
  O.holeKorb = holeKorb;
  O.fuegeHinzu = fuegeHinzu;

  function geschenk() { return window.ordvikGeschenk || null; }

  /* Legt die Zugabe dazu, sobald ein Stick im Korb liegt, und nimmt sie wieder raus,
     wenn keiner mehr drin ist. Nie mehr als ein Beutel. */
  function geschenkAbgleich(c) {
    var g = geschenk();
    if (!g || !g.aktiv || !g.variante) return Promise.resolve(c);
    var gv = Number(g.variante);
    var hatStick = c.items.some(function (i) { return i.product_type === g.typ && i.variant_id !== gv; });
    var idx = -1;
    c.items.forEach(function (i, n) { if (i.variant_id === gv) idx = n; });
    if (hatStick && idx === -1) {
      return fuegeHinzu([{ id: gv, quantity: 1, properties: { _geschenk: '1' } }]).then(holeKorb).catch(function () { return c; });
    }
    if (!hatStick && idx > -1) return aendere(idx + 1, 0);
    if (idx > -1 && c.items[idx].quantity > 1) return aendere(idx + 1, 1);
    return Promise.resolve(c);
  }

  function zaehlerSetzen(n) {
    document.querySelectorAll('[data-ok-zahl]').forEach(function (z) {
      z.textContent = n;
      if (n > 0) z.removeAttribute('data-leer'); else z.setAttribute('data-leer', '');
    });
  }

  function bildUrl(u, b) {
    if (!u) return '';
    return u + (u.indexOf('?') > -1 ? '&' : '?') + 'width=' + b;
  }

  function zeileHtml(i, n, gv) {
    var istG = i.variant_id === gv;
    var meta = [];
    if (i.variant_title && i.variant_title !== 'Default Title' && !istG) meta.push(esc(i.variant_title));
    if (i.properties) {
      Object.keys(i.properties).forEach(function (k) {
        var v = i.properties[k];
        if (k.charAt(0) === '_' || v === '' || v == null) return;
        meta.push(esc(k) + ': ' + esc(v));
      });
    }
    if (i.selling_plan_allocation && i.selling_plan_allocation.selling_plan) meta.push(esc(i.selling_plan_allocation.selling_plan.name));
    var bild = i.image
      ? '<img src="' + esc(bildUrl(i.image, 200)) + '" alt="" width="76" height="76">'
      : '<span class="ok-leer" style="background:#EBDFCC;color:#98663C;opacity:1">' + (istG ? GESCHENK : '') + '</span>';
    var menge = istG
      ? '<span class="ok-marke">Geschenkt</span>'
      : '<div class="ok-menge"><button type="button" data-ok-menge="' + (n + 1) + '" data-wert="' + (i.quantity - 1) + '" aria-label="Weniger">&minus;</button><span>' + i.quantity + '</span><button type="button" data-ok-menge="' + (n + 1) + '" data-wert="' + (i.quantity + 1) + '" aria-label="Mehr">+</button></div>'
        + '<button type="button" class="ok-entfernen" data-ok-menge="' + (n + 1) + '" data-wert="0">Entfernen</button>';
    var alt = (i.original_line_price > i.final_line_price) ? '<span class="ok-zeile__alt">' + geld(i.original_line_price) + '</span>' : '';
    return '<div class="ok-zeile">'
      + '<a class="ok-zeile__bild" href="' + esc(i.url) + '"' + (istG ? ' tabindex="-1"' : '') + '>' + bild + '</a>'
      + '<div><a class="ok-zeile__name" href="' + esc(i.url) + '">' + esc(i.product_title.replace(/^ORDVIK\s+/, '')) + '</a>'
      + (meta.length ? '<div class="ok-zeile__meta">' + meta.join('<br>') + '</div>' : '')
      + '<div>' + menge + '</div></div>'
      + '<div class="ok-zeile__preis">' + alt + geld(i.final_line_price) + '</div>'
      + '</div>';
  }

  function zeichne(c) {
    O.korb = c;
    zaehlerSetzen(c.item_count);
    var box = document.getElementById('ok-korb');
    if (!box) return c;
    var liste = box.querySelector('[data-ok-korb-liste]');
    var fuss = box.querySelector('[data-ok-korb-fuss]');
    var leer = box.querySelector('[data-ok-korb-leer]');
    var anzahl = box.querySelector('[data-ok-korb-anzahl]');
    var hinweis = box.querySelector('[data-ok-korb-hinweis]');
    var g = geschenk();
    var gv = g ? Number(g.variante) : 0;
    anzahl.textContent = c.item_count ? '(' + c.item_count + ')' : '';
    if (!c.items.length) {
      liste.innerHTML = '';
      fuss.hidden = true;
      leer.hidden = false;
      if (hinweis) hinweis.hidden = true;
      return c;
    }
    leer.hidden = true;
    fuss.hidden = false;
    if (hinweis && g && g.aktiv) {
      var drin = c.items.some(function (i) { return i.variant_id === gv; });
      hinweis.hidden = false;
      hinweis.querySelector('span').textContent = drin ? g.textDrin : g.textFehlt;
    }
    liste.innerHTML = c.items.map(function (i, n) { return zeileHtml(i, n, gv); }).join('');
    fuss.querySelector('[data-ok-korb-summe]').textContent = geld(c.total_price);
    return c;
  }

  function korbLaden(oeffnen) {
    var box = document.getElementById('ok-korb');
    if (oeffnen && box) oeffne(box);
    if (box) box.classList.add('ok-laedt');
    return holeKorb().then(geschenkAbgleich).then(zeichne).then(function (c) {
      if (box) box.classList.remove('ok-laedt');
      return c;
    }).catch(function () { if (box) box.classList.remove('ok-laedt'); });
  }
  O.korbLaden = korbLaden;

  /* Fuer die Warenkorbseite: gleicht ab und meldet, ob sich etwas geaendert hat. */
  O.korbAbgleich = function () {
    return holeKorb().then(function (vorher) {
      var a = JSON.stringify(vorher.items.map(function (i) { return [i.variant_id, i.quantity]; }));
      return geschenkAbgleich(vorher).then(function (nachher) {
        var b = JSON.stringify((nachher.items || []).map(function (i) { return [i.variant_id, i.quantity]; }));
        return a !== b;
      });
    });
  };

  document.addEventListener('click', function (e) {
    var m = e.target.closest ? e.target.closest('#ok-korb [data-ok-menge]') : null;
    if (!m) return;
    e.preventDefault();
    var box = document.getElementById('ok-korb');
    box.classList.add('ok-laedt');
    aendere(Number(m.getAttribute('data-ok-menge')), Math.max(0, Number(m.getAttribute('data-wert'))))
      .then(geschenkAbgleich).then(zeichne)
      .finally(function () { box.classList.remove('ok-laedt'); });
  });

  /* Andere Skripte melden neue Artikel mit diesem Ereignis. */
  document.addEventListener('ok:warenkorb', function () { korbLaden(true); });

  /* Zaehler beim Laden aktuell halten, ohne die Leiste zu oeffnen. */
  if (document.getElementById('ok-korb')) {
    holeKorb().then(function (c) {
      if (c.item_count > 0) return geschenkAbgleich(c).then(zeichne);
      return zeichne(c);
    }).catch(function () {});
  }
})();
