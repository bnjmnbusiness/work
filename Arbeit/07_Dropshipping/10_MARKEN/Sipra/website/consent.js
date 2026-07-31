/* ==========================================================================
   SIPRA — consent.js
   Cookie-Banner nach § 25 TDDDG. Kernregel: Es wird NICHTS geladen und
   NICHTS gesetzt, bevor der Besucher auf "Akzeptieren" geklickt hat.
   Ablehnen ist gleichwertig sichtbar — ein Banner, das nur "OK" anbietet,
   ist keine Einwilligung.

   Meta-Pixel steht (24.07.2026), TikTok fehlt noch. Solange eine ID ein
   Platzhalter ist, laedt genau dieser eine Dienst gar nichts — auch nicht
   nach Zustimmung. Das ist Absicht, kein Fehler.
   ========================================================================== */

(function () {
  'use strict';

  var META   = '2118518402433213';  // Datensatz „Sipra", Events Manager, angelegt 24.07.2026
  var TIKTOK = 'TIKTOK_PLATZHALTER';   // ersetzen, sobald das TikTok-Werbekonto steht

  var SCHLUESSEL = 'sipra_consent';
  var LAUFZEIT_TAGE = 180;

  function gespeichert() {
    try { return localStorage.getItem(SCHLUESSEL); } catch (e) { return null; }
  }
  function speichern(wert) {
    try {
      localStorage.setItem(SCHLUESSEL, wert);
      localStorage.setItem(SCHLUESSEL + '_zeit', String(Date.now()));
    } catch (e) {}
  }
  function abgelaufen() {
    try {
      var t = Number(localStorage.getItem(SCHLUESSEL + '_zeit') || 0);
      return !t || (Date.now() - t) > LAUFZEIT_TAGE * 864e5;
    } catch (e) { return true; }
  }

  function istPlatzhalter(id) {
    return !id || /^[A-Z_]+$/.test(id);
  }

  /* ---- Pixel erst NACH Zustimmung ------------------------------------- */

  var geladen = false;

  function pixelLaden() {
    if (geladen) return;
    geladen = true;

    if (!istPlatzhalter(META)) {
      !function (f, b, e, v, n, t, s) {
        if (f.fbq) return; n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
        t = b.createElement(e); t.async = !0; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', META);
      window.fbq('track', 'PageView');
    }

    if (!istPlatzhalter(TIKTOK)) {
      !function (w, d, t) {
        w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
        ttq.methods = ['page', 'track', 'identify', 'instances', 'debug', 'on', 'off',
          'once', 'ready', 'alias', 'group', 'enableCookie', 'disableCookie'];
        ttq.setAndDefer = function (o, m) { o[m] = function () { o.push([m].concat([].slice.call(arguments, 0))); }; };
        for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
        ttq.load = function (e) {
          var s = 'https://analytics.tiktok.com/i18n/pixel/events.js';
          ttq._i = ttq._i || {}; ttq._i[e] = []; ttq._i[e]._u = s;
          ttq._t = ttq._t || {}; ttq._t[e] = +new Date();
          ttq._o = ttq._o || {}; ttq._o[e] = {};
          var a = d.createElement('script'); a.type = 'text/javascript'; a.async = !0; a.src = s + '?sdkid=' + e;
          var f = d.getElementsByTagName('script')[0]; f.parentNode.insertBefore(a, f);
        };
        ttq.load(TIKTOK); ttq.page();
      }(window, document, 'ttq');
    }
  }

  /* ---- Kauf-Klicks melden (nur mit Zustimmung) -------------------------- */

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="/cart/"]');
    if (!a || gespeichert() !== 'ja') return;
    try {
      if (window.fbq) window.fbq('track', 'InitiateCheckout');
      if (window.ttq) window.ttq.track('InitiateCheckout');
    } catch (err) {}
  }, true);

  /* ---- Banner ----------------------------------------------------------- */

  function bannerZeigen() {
    var box = document.createElement('div');
    box.className = 'cookiebar';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Hinweis zu Cookies');
    box.innerHTML =
      '<p><strong>Kurz zu Cookies.</strong> Wir würden gern messen, welche Seiten ankommen. ' +
      'Ohne deine Zustimmung passiert das nicht — der Shop funktioniert trotzdem vollständig. ' +
      'Details im <a href="datenschutz.html">Datenschutz</a>.</p>' +
      '<div class="knoepfe">' +
      '<button type="button" class="btn btn--offen" data-c="nein">Nur Notwendige</button>' +
      '<button type="button" class="btn" data-c="ja">Akzeptieren</button>' +
      '</div>';

    box.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-c]');
      if (!b) return;
      var wahl = b.getAttribute('data-c');
      speichern(wahl);
      box.remove();
      if (wahl === 'ja') { pixelLaden(); }
      else if (geladen) { location.reload(); }   /* Widerruf muss sofort wirken */
    });

    document.body.appendChild(box);
  }

  /* ---- Einwilligung widerrufen (Fusszeilen-Link auf jeder Seite) -------- */

  document.addEventListener('click', function (e) {
    var k = e.target.closest && e.target.closest('[data-cookie-einstellungen]');
    if (!k) return;
    e.preventDefault();
    try {
      localStorage.removeItem(SCHLUESSEL);
      localStorage.removeItem(SCHLUESSEL + '_zeit');
    } catch (err) {}
    if (!document.querySelector('.cookiebar')) bannerZeigen();
  });

  /* ---- Start ------------------------------------------------------------ */

  function start() {
    var wahl = gespeichert();
    if (wahl === 'ja' && !abgelaufen()) { pixelLaden(); return; }
    if (wahl === 'nein' && !abgelaufen()) { return; }
    bannerZeigen();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
