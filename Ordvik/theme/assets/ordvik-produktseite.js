/* Ordvik Produktseite: Variantenwahl, Galerie, Kauf ohne Seitenwechsel.
   Laeuft fuer jede Section mit [data-ok-produktseite]. */
(function () {
  function starten(wurzel) {
    if (wurzel.dataset.okBereit === '1') return;
    wurzel.dataset.okBereit = '1';

    var daten = wurzel.querySelector('[data-ok-daten]');
    if (!daten) return;
    var varianten;
    try { varianten = JSON.parse(daten.textContent); } catch (e) { return; }

    var feld = wurzel.querySelector('[data-ok-variante]');
    var preis = wurzel.querySelector('[data-ok-preis]');
    var knopf = wurzel.querySelector('[data-ok-kaufen]');
    var hinweis = wurzel.querySelector('[data-ok-hinweis]');
    var haupt = wurzel.querySelector('[data-ok-haupt]');
    var gruppen = Array.prototype.slice.call(wurzel.querySelectorAll('[data-ok-option]'));

    function gewaehlt() {
      return gruppen.map(function (g) {
        var an = g.querySelector('[aria-pressed="true"]');
        return an ? an.getAttribute('data-ok-wert') : null;
      });
    }

    function passt(va, wahl) {
      return wahl.every(function (w, i) { return w === null || va.options[i] === w; });
    }

    function geld(cent) {
      return (cent / 100).toLocaleString('de-DE', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
      }) + ' €';
    }

    /* Graut die Kacheln aus, die es in Verbindung mit der uebrigen Wahl
       nicht kaufbar gibt. Ohne das klickt der Kunde ins Leere. */
    function kachelnPruefen(wahl) {
      gruppen.forEach(function (g, gi) {
        g.querySelectorAll('.ok-ps__kachel').forEach(function (k) {
          var probe = wahl.slice();
          probe[gi] = k.getAttribute('data-ok-wert');
          var moeglich = varianten.some(function (va) {
            return passt(va, probe) && va.available;
          });
          k.disabled = !moeglich;
          k.setAttribute('aria-disabled', String(!moeglich));
        });
      });
    }

    function auffrischen() {
      var wahl = gewaehlt();
      kachelnPruefen(wahl);

      var treffer = varianten.filter(function (va) { return passt(va, wahl); })[0];
      if (!treffer) return;

      if (feld) feld.value = treffer.id;
      if (preis) preis.textContent = geld(treffer.price);
      if (knopf) {
        knopf.disabled = !treffer.available;
        knopf.textContent = treffer.available ? 'In den Warenkorb' : 'Zur Zeit ausverkauft';
      }
      if (treffer.featured_image && haupt) {
        haupt.removeAttribute('srcset');
        haupt.src = treffer.featured_image.src;
      }
      if (window.history && history.replaceState) {
        try {
          var u = new URL(window.location.href);
          u.searchParams.set('variant', treffer.id);
          history.replaceState({}, '', u.toString());
        } catch (e) { /* egal */ }
      }
    }

    wurzel.addEventListener('click', function (e) {
      var kachel = e.target.closest ? e.target.closest('.ok-ps__kachel') : null;
      if (kachel && !kachel.disabled) {
        var gruppe = kachel.closest('[data-ok-option]');
        gruppe.querySelectorAll('.ok-ps__kachel').forEach(function (k) {
          k.setAttribute('aria-pressed', String(k === kachel));
        });
        auffrischen();
        return;
      }
      var mini = e.target.closest ? e.target.closest('[data-ok-mini]') : null;
      if (mini && haupt) {
        haupt.removeAttribute('srcset');
        haupt.src = mini.getAttribute('data-ok-mini');
        wurzel.querySelectorAll('[data-ok-mini]').forEach(function (m) {
          m.setAttribute('aria-current', String(m === mini));
        });
      }
    });

    var form = wurzel.querySelector('form');
    if (form && knopf) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var alt = 'In den Warenkorb';
        knopf.disabled = true;
        knopf.textContent = 'Kommt in den Warenkorb …';
        if (hinweis) hinweis.textContent = '';

        fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({ items: [{ id: Number(feld.value), quantity: 1 }] })
        }).then(function (r) {
          if (!r.ok) return r.json().then(function (j) { throw new Error(j.description || 'abgelehnt'); });
          return r.json();
        }).then(function () {
          knopf.textContent = 'Liegt im Warenkorb';
          if (hinweis) hinweis.textContent = 'Weiter stöbern oder oben rechts zur Kasse.';
          document.dispatchEvent(new CustomEvent('cart:refresh', { bubbles: true }));
          document.dispatchEvent(new CustomEvent('cart:update', { bubbles: true }));
          setTimeout(function () { knopf.textContent = alt; knopf.disabled = false; }, 2400);
        }).catch(function (err) {
          knopf.textContent = alt;
          knopf.disabled = false;
          if (hinweis) hinweis.textContent = (err && err.message) ? err.message : 'Das hat nicht geklappt. Bitte noch einmal versuchen.';
        });
      });
    }

    auffrischen();
  }

  function alle() {
    document.querySelectorAll('[data-ok-produktseite]').forEach(starten);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', alle);
  } else {
    alle();
  }
  /* Der Theme-Editor rendert Sections neu, ohne die Seite zu laden. */
  document.addEventListener('shopify:section:load', alle);
})();
