/* ═══ Produktseite ohne Sternify (v30, 17.09.2026) ═══════════════════════════
   Vier Aufgaben, alle frueher in layout/theme.liquid und der Sternify-Section:
   1. Galerie: Swiper mit Miniaturen, Start beim Titelbild (data-start-media).
   2. Zeile 1 der Set-Box schreibt die Varianten-ID ins Kaufformular und verteilt
      Groesse/Farbe auf die zugeklappten Stufen (es gibt keinen Variantenwaehler).
   3. Die grosse Zahl (.st_pi-price) zeigt die Summe der gewaehlten Stufe, der
      Streichpreis (.st_pi-compare) den Vergleichspreis: aus der Ersparnis der
      Karte, sonst aus dem Vergleichspreis der Variante mal Menge.
   4. Kaufleiste am unteren Rand, sobald der echte Kaufknopf nach oben aus dem
      Bild ist; sie klickt den echten Knopf und spiegelt seinen Status.
   ⛔ Kein requestAnimationFrame fuer Sichtbarkeit (Hintergrund-Tab), keine
      window.scrollY-Messung (Dokument ist nicht immer der Scroller). */
(function () {
  'use strict';
  if (window.__kkProduktJs) return;
  window.__kkProduktJs = true;

  function bereit(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  /* ── 1. Galerie ──────────────────────────────────────────────────────── */
  function galerie() {
    var haupt = document.querySelector('[data-kkp-galerie]');
    var minis = document.querySelector('[data-kkp-minis]');
    if (!haupt || !window.Swiper) return false;
    var folien = haupt.querySelectorAll('.swiper-slide');
    var start = 0;
    var soll = haupt.getAttribute('data-start-media');
    folien.forEach(function (f, i) { if (soll && f.getAttribute('data-media-id') === soll) start = i; });

    var thumbs = null;
    if (minis) {
      thumbs = new Swiper(minis, {
        slidesPerView: 'auto',
        spaceBetween: 8,
        freeMode: true,
        watchSlidesProgress: true,
        preloadImages: false,
        /* v45 (26.09.2026): kein a11y-Modul fuer die Miniaturen, sie sind schon <button> mit aria-label. */
        a11y: { enabled: false },
        initialSlide: start
      });
      /* v45: fortlaufende Namen fuer Vorleser („Bild 2 von 10“); im Liquid zaehlt forloop auch ausgeblendete Bilder mit. */
      minis.querySelectorAll('.kkp__mini').forEach(function (m, i, alle) { m.setAttribute('aria-label', 'Bild ' + (i + 1) + ' von ' + alle.length); });
    }
    var sw = new Swiper(haupt, {
      initialSlide: start,
      spaceBetween: 0,
      preloadImages: false,
      /* Tempo (18.09.2026): nur die aktive und die naechste Folie laden, der Rest beim Blaettern. */
      /* Tempo Handy (26.09.2026): loadPrevNext erst nach dem Laden der Seite (siehe vorladenSpaeter). */
      lazy: { loadPrevNext: false, loadPrevNextAmount: 1, loadOnTransitionStart: true, checkInView: false },
      navigation: { nextEl: haupt.querySelector('[data-kkp-weiter]'), prevEl: haupt.querySelector('[data-kkp-zurueck]') },
      thumbs: thumbs ? { swiper: thumbs } : undefined
    });
    /* Ein Klick auf eine Miniatur springt auch dann, wenn thumbs-Modul fehlt. */
    if (minis) {
      minis.querySelectorAll('.kkp__mini').forEach(function (m, i) {
        m.addEventListener('click', function () { sw.slideTo(i); });
      });
      sw.on('slideChange', function () {
        if (thumbs && !thumbs.destroyed) thumbs.slideTo(sw.activeIndex, 250);
      });
    }
    /* Tempo Handy (26.09.2026): die Nachbarfolie erst laden, wenn die Seite fertig ist und der Browser
       Luft hat. Wer vorher wischt, bekommt die Zielfolie ueber loadOnTransitionStart wie bisher. */
    var vorladenSpaeter = function () {
      var los = function () {
        try {
          if (sw.destroyed) return;
          sw.params.lazy.loadPrevNext = true;
          if (sw.lazy && sw.lazy.load) sw.lazy.load();
        } catch (e) {}
      };
      var danach = function () { if ('requestIdleCallback' in window) window.requestIdleCallback(los, { timeout: 2500 }); else setTimeout(los, 1200); };
      if (document.readyState === 'complete') danach(); else window.addEventListener('load', danach, { once: true });
    };
    vorladenSpaeter();
    /* Layout kann beim Start 0 breit sein (Hintergrund-Tab): nachmessen. */
    var nachmessen = function () { try { sw.update(); if (thumbs) thumbs.update(); } catch (e) {} };
    window.addEventListener('load', nachmessen);
    document.addEventListener('visibilitychange', nachmessen);
    if (window.ResizeObserver) new ResizeObserver(nachmessen).observe(haupt);
    return true;
  }

  function galerieStarten(versuch) {
    if (galerie()) return;
    if ((versuch || 0) < 60) setTimeout(function () { galerieStarten((versuch || 0) + 1); }, 100);
  }

  /* ── 2. und 3. Set-Box → Formular und grosser Preis ───────────────────── */
  function zahl(text) {
    var m = String(text || '').match(/(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})/);
    if (!m) return null;
    return parseFloat(m[1].replace(/\./g, '') + '.' + m[2]);
  }

  function geld(betrag) {
    /* Tempo Handy (26.09.2026): einmal gebauter Formatierer, gleiche Ausgabe wie toLocaleString. */
    var f = window.__kkGeldFormat || (window.__kkGeldFormat = new Intl.NumberFormat('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
    return f.format(betrag) + ' €';
  }

  var varianten = null;
  function variantenTabelle() {
    if (varianten) return varianten;
    varianten = {};
    try {
      var s = document.querySelector('[data-kkp-varianten]');
      if (s) varianten = JSON.parse(s.textContent);
    } catch (e) {}
    return varianten;
  }

  function grosserPreis() {
    var oben = document.querySelector('.st_pi-price');
    if (!oben) return;
    var radio = document.querySelector('.kkbb__radio:checked');
    var streich = document.querySelector('.st_pi-compare');
    var sparen = document.querySelector('[data-kkp-sparen]');
    var vorteil = document.querySelector('[data-kkp-vorteil]');
    var form = document.querySelector('form[action*="/cart/add"]');
    var feld = form && form.querySelector('input[name="id"], select[name="id"]');
    var tab = variantenTabelle();
    var eintrag = feld && tab[String(feld.value)];

    var summe = null;
    var voll = null;
    var nurMenge = false;
    if (radio) {
      var stufe = radio.closest('.kkbb__stufe');
      var summeEl = stufe && stufe.querySelector('.kkbb__summe');
      if (summeEl) summe = zahl(summeEl.dataset.gesamt || summeEl.textContent);
      var gespart = stufe ? zahl((stufe.querySelector('.kkbb__sparen') || {}).textContent) : null;
      if (summe != null && gespart) voll = summe + gespart;
      /* v45 (26.09.2026), normales Bundle (Fummelbrett): ab zwei Stueck steht oben derselbe Streichpreis wie in der
         Karte (heutiger Preis mal Anzahl), sonst stuenden zwei verschiedene „statt“ auf einem Bildschirm. Die
         Herbst-Pille gehoert zum Vergleichspreis des einzelnen Stuecks und bleibt dann weg. */
      var leiter = radio.closest('buybox-ladder');
      if (leiter && leiter.dataset.upsell !== '1' && leiter.dataset.jubi !== '1' && (Number(radio.value) || 1) > 1) {
        var kartenVoll = zahl((stufe && stufe.querySelector('.kkbb__voll') || {}).textContent);
        voll = kartenVoll;
        nurMenge = true;
      }
      /* Stufe 1 mit Vergleichspreis: Vergleichspreis mal Menge. */
      if (voll == null && !nurMenge && eintrag && eintrag[1] > eintrag[0]) {
        var menge = Number(radio.value) || 1;
        voll = (eintrag[1] / 100) * menge;
      }
    } else if (eintrag) {
      summe = eintrag[0] / 100;
      if (eintrag[1] > eintrag[0]) voll = eintrag[1] / 100;
    }
    if (summe == null) return;
    var sollText = geld(summe);
    if (oben.textContent.trim() !== sollText) {
      oben.textContent = sollText;
      // v35 (24.09.2026): kurzer Puls, damit man sieht, dass der Preis mitgeht; nicht beim ersten Zeichnen
      if (grosserPreis.gezeichnet) {
        oben.classList.remove('kkp__preis--neu');
        void oben.offsetWidth;
        oben.classList.add('kkp__preis--neu');
      }
    }
    grosserPreis.gezeichnet = true;

    if (voll != null && voll > summe) {
      var vollText = geld(voll);
      if (streich) { if (streich.textContent.trim() !== vollText) streich.textContent = vollText; streich.hidden = false; }
      if (sparen) {
        var proz = Math.round((voll - summe) / voll * 100);
        var sText = proz + ' % sparen (' + geld(voll - summe) + ')';
        if (sparen.textContent.trim() !== sText) sparen.textContent = sText;
        sparen.hidden = false;
      }
      if (vorteil) vorteil.hidden = nurMenge;
    } else {
      if (streich) streich.hidden = true;
      if (sparen) sparen.hidden = true;
      if (vorteil) vorteil.hidden = true;
    }
  }

  function ausZeileEins() {
    var el = document.querySelector('buybox-ladder');
    if (!el || !el.karte) { grosserPreis(); return; }
    var panel = el.querySelector('.kkbb__auswahl:not([hidden])');
    if (!panel) { grosserPreis(); return; }
    var g = panel.querySelector('select[data-teil="groesse"][data-zeile="1"]');
    var f = panel.querySelector('select[data-teil="farbe"][data-zeile="1"]');
    if (!g || !f) { grosserPreis(); return; }
    var id = el.karte[g.value + '||' + f.value];
    if (!id) { grosserPreis(); return; }
    var form = document.querySelector('form[action*="/cart/add"]');
    var feld = form && form.querySelector('input[name="id"], select[name="id"]');
    if (feld && String(feld.value) !== String(id)) {
      feld.value = String(id);
      feld.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (typeof el.nachziehen === 'function') el.nachziehen();
    grosserPreis();
  }

  function verteileZeileEins(quelle) {
    var el = document.querySelector('buybox-ladder');
    if (!el || !quelle || quelle.dataset.zeile !== '1') return;
    var teil = quelle.dataset.teil;
    var wert = quelle.value;
    var eigenes = quelle.closest('.kkbb__auswahl');
    el.querySelectorAll('.kkbb__auswahl').forEach(function (panel) {
      if (panel === eigenes) return;
      var zu = panel.hasAttribute('hidden');
      panel.querySelectorAll('select[data-teil="' + teil + '"]').forEach(function (s) {
        if (!zu && s.dataset.zeile !== '1') return;
        var passt = Array.prototype.some.call(s.options, function (o) { return o.value === wert; });
        if (passt && s.value !== wert) s.value = wert;
      });
    });
    if (typeof el.zeichnen === 'function') el.zeichnen();
  }

  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t && t.classList && t.classList.contains('kkbb__radio')) {
      [0, 120, 420].forEach(function (ms) { setTimeout(grosserPreis, ms); });
    }
    if (t && t.tagName === 'SELECT' && t.dataset && t.dataset.teil) {
      verteileZeileEins(t);
      [0, 160, 520].forEach(function (ms) { setTimeout(ausZeileEins, ms); });
      [200, 600].forEach(function (ms) { setTimeout(function () { verteileZeileEins(t); }, ms); });
    }
  }, true);

  document.addEventListener('click', function () {
    [260, 700].forEach(function (ms) { setTimeout(ausZeileEins, ms); });
  }, true);

  /* ── 4. Kaufleiste ───────────────────────────────────────────────────── */
  function kaufleiste() {
    var leiste = document.querySelector('[data-kkp-leiste]');
    if (!leiste) return;
    var knopf = leiste.querySelector('[data-kk-kl-knopf]');
    var preisFeld = leiste.querySelector('[data-kk-kl-preis]');

    function echterKnopf() {
      return document.querySelector('form[action*="/cart/add"] button[name="add"]');
    }

    function preisSpiegeln() {
      if (!preisFeld) return;
      var p = document.querySelector('.st_pi-price');
      var text = p ? p.textContent.trim() : '';
      if (!text) {
        var k = echterKnopf();
        var treffer = k ? (k.textContent.match(/\d{1,3}(?:\.\d{3})*,\d{2}\s?€/g) || []) : [];
        if (treffer.length) text = treffer[treffer.length - 1];
      }
      if (preisFeld.textContent !== text) preisFeld.textContent = text;
    }

    function zeigen(an) {
      if (an) {
        leiste.hidden = false;
        preisSpiegeln();
        setTimeout(function () { leiste.setAttribute('data-kk-an', '1'); }, 20);
      } else {
        leiste.removeAttribute('data-kk-an');
        leiste.hidden = true;
      }
    }

    var beobachtet = null;
    var io = window.IntersectionObserver ? new IntersectionObserver(function (eintraege) {
      var e = eintraege[eintraege.length - 1];
      if (e.isIntersecting) zeigen(false);
      else zeigen(e.boundingClientRect.bottom < 8 && e.boundingClientRect.height > 0);
    }, { threshold: 0 }) : null;

    function pruefen() {
      var k = echterKnopf();
      if (!k) { leiste.hidden = true; return; }
      if (io && k !== beobachtet) {
        if (beobachtet) io.unobserve(beobachtet);
        beobachtet = k;
        io.observe(k);
      }
    }

    // Mit Farb- oder Groessenwahl legt die Leiste nichts in den Korb, sondern bringt zur Auswahl zurueck:
    // wer von unten kauft, hat die vorgewaehlte Variante nie gesehen (Fehlkauf, Ruecksendung).
    function auswahlKnoepfe() {
      return [].filter.call(document.querySelectorAll('.kkbb__farbe, .kkbb__groesse'), function (b) {
        return b.getClientRects().length > 0;
      });
    }

    function zurAuswahl(wahl) {
      var felder = [];
      wahl.forEach(function (b) {
        var f = b.closest('.kkbb__auswahl') || b.parentElement;
        if (felder.indexOf(f) < 0) felder.push(f);
      });
      var ziel = felder[0];
      var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ziel.style.scrollMarginTop = '96px';
      ziel.scrollIntoView({ behavior: ruhig ? 'auto' : 'smooth', block: 'start' });
      try { wahl[0].focus({ preventScroll: true }); } catch (e) {}
      felder.forEach(function (f) {
        f.style.transition = 'outline-color .4s ease';
        f.style.outline = '2px solid transparent';
        f.style.outlineOffset = '4px';
      });
      // Der Umriss geht erst an, wenn die Seite steht: der Weg nach oben dauert am Handy gut 1 s (gemessen),
      // vorher leuchtete er waehrend der Fahrt. Rueckfall ohne scrollend-Ereignis nach 1,3 s.
      var an = false;
      function markieren() {
        if (an) return;
        an = true;
        document.removeEventListener('scrollend', markieren, true);
        felder.forEach(function (f) { f.style.outlineColor = '#2f5e48'; });
        setTimeout(function () { felder.forEach(function (f) { f.style.outlineColor = 'transparent'; }); }, 1600);
        setTimeout(function () {
          felder.forEach(function (f) { f.style.outline = ''; f.style.outlineOffset = ''; f.style.transition = ''; });
        }, 2100);
      }
      document.addEventListener('scrollend', markieren, true);
      setTimeout(markieren, ruhig ? 0 : 1300);
    }

    knopf.addEventListener('click', function () {
      var wahl = auswahlKnoepfe();
      if (wahl.length > 1) { zurAuswahl(wahl); return; }
      var k = echterKnopf();
      if (k) k.click();
    });

    var leistenText = knopf.textContent.trim();
    function statusSpiegeln() {
      var k = echterKnopf();
      var status = k && k.dataset ? k.dataset.kkStatus : '';
      if (status) {
        var innen = k.querySelector('.st_pi-atc-inner') || k;
        knopf.textContent = innen.textContent.trim();
        knopf.setAttribute('data-kk-status', status);
      } else if (knopf.getAttribute('data-kk-status')) {
        knopf.textContent = leistenText;
        knopf.removeAttribute('data-kk-status');
      }
    }
    var k0 = echterKnopf();
    if (k0 && window.MutationObserver) {
      new MutationObserver(statusSpiegeln).observe(k0, { attributes: true, attributeFilter: ['data-kk-status'], childList: true, subtree: true, characterData: true });
    }
    document.addEventListener('change', function () { setTimeout(preisSpiegeln, 300); }, true);
    document.addEventListener('click', function () { setTimeout(preisSpiegeln, 400); }, true);
    if (!io) window.addEventListener('scroll', function () {
      var k = echterKnopf();
      if (k) { var r = k.getBoundingClientRect(); zeigen(r.bottom < 8 && r.height > 0); }
    }, { passive: true });
    setInterval(pruefen, 1500);
    pruefen();
  }

  bereit(function () {
    galerieStarten(0);
    kaufleiste();
    [300, 900, 1800].forEach(function (ms) { setTimeout(ausZeileEins, ms); });
  });
})();
