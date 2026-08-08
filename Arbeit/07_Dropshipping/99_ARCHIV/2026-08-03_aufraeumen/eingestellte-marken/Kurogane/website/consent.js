/* KUROGANE — Cookie-Einwilligung und Tracking.
 *
 * Grundsatz: Vor der Einwilligung passiert NICHTS. Kein Pixel, kein Skript,
 * kein Request nach draußen. window.kuroganeTrack existiert erst danach.
 *
 * ┌─ NOCH NICHT AKTIV ────────────────────────────────────────────────────┐
 * │ Solange unten keine echten IDs stehen, wird kein Banner angezeigt und  │
 * │ nichts geladen — die Seite bleibt trackingfrei, so wie die aktuelle    │
 * │ Datenschutzerklärung es beschreibt. Das ist gewollt, kein Fehler:      │
 * │ auch der Fußzeilen-Link „Cookie-Einstellungen" fehlt dann.             │
 * │                                                                        │
 * │ ZUM AKTIVIEREN, in dieser Reihenfolge:                                 │
 * │  1. META_PIXEL und/oder TIKTOK_PIXEL unten eintragen.                  │
 * │  2. Abschnitt „Reichweitenmessung" in datenschutz.html durch die       │
 * │     ausführliche Fassung ersetzen, in der Meta bzw. TikTok namentlich  │
 * │     genannt sind — sonst stimmt die Erklärung nicht mehr.              │
 * │  3. Testen: Vor „Einverstanden" darf im Netzwerk-Tab KEIN Request an   │
 * │     facebook.net oder tiktok.com auftauchen.                           │
 * └────────────────────────────────────────────────────────────────────────┘
 *
 * ⚠️ NIEMALS die Pixel-ID einer Schwestermarke hier stehen lassen. Beim
 * Übernehmen aus einem Vorprojekt ist genau das die wahrscheinlichste
 * Fehlerquelle — und das Deploy-Skript findet sie nicht.
 */

(function () {
  'use strict';

  var META_PIXEL   = '';   // noch keiner angelegt
  var TIKTOK_PIXEL = '';   // noch keiner angelegt

  var SCHLUESSEL = 'kurogane_consent';
  var aktiv = META_PIXEL || TIKTOK_PIXEL;
  if (!aktiv) return;                      // nichts konfiguriert → nichts tun

  var stand = null;
  try { stand = localStorage.getItem(SCHLUESSEL); } catch (e) {}

  if (stand === 'ja') laden();
  else if (stand !== 'nein') banner();

  /* Widerruf muss so einfach sein wie die Einwilligung (Art. 7 Abs. 3 DSGVO).
     Deshalb hängt in der Fußzeile jeder Seite ein Link, der das Banner erneut
     öffnet. Ohne den wäre die Zusage in der Datenschutzerklärung nicht gedeckt. */
  window.kuroganeConsent = {
    oeffnen: function () {
      var alt = document.querySelector('.cookiebar');
      if (alt) alt.remove();
      banner();
    },
    stand: function () {
      try { return localStorage.getItem(SCHLUESSEL) || 'offen'; } catch (e) { return 'offen'; }
    }
  };

  /* Fußzeilen-Link nachrüsten, damit er auf keiner Seite vergessen werden kann.
     Wichtig: auch dann setzen, wenn das Dokument schon fertig geladen ist —
     sonst fehlt der Widerrufs-Link stillschweigend, sobald das Skript einmal
     nicht als defer im Kopf steht. */
  function fussLink() {
    var liste = document.querySelector('.fuss .links');
    if (!liste || liste.querySelector('[data-cookie-link]')) return;
    var a = document.createElement('a');
    a.href = '#';
    a.setAttribute('data-cookie-link', '');
    a.textContent = 'Cookie-Einstellungen';
    a.addEventListener('click', function (e) {
      e.preventDefault();
      window.kuroganeConsent.oeffnen();
    });
    liste.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fussLink);
  else fussLink();

  /* --- Dienste laden, erst nach Einwilligung ------------------------------ */
  function laden() {
    if (META_PIXEL) {
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
      n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
      t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
      (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', META_PIXEL);
      window.fbq('track', 'PageView');
    }

    if (TIKTOK_PIXEL) {
      !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
      ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];
      ttq.setAndDefer=function(e,n){e[n]=function(){e.push([n].concat(Array.prototype.slice.call(arguments,0)))}};
      for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
      ttq.load=function(e){var n='https://analytics.tiktok.com/i18n/pixel/events.js';
      ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=n;ttq._t=ttq._t||{};ttq._t[e]=+new Date;
      ttq._o=ttq._o||{};ttq._o[e]={};var o=d.createElement('script');o.type='text/javascript';
      o.async=!0;o.src=n+'?sdkid='+e+'&lib='+t;var a=d.getElementsByTagName('script')[0];
      a.parentNode.insertBefore(o,a)};ttq.load(TIKTOK_PIXEL);ttq.page()}
      (window,document,'ttq');
    }

    /* Ab jetzt darf cart.js Ereignisse melden. Vorher existiert die Funktion nicht.
       ⚠️ Dieser Name steht an drei Stellen: hier, unten beim Aufruf, und in
       cart.js. Alle drei zusammen ändern. */
    window.kuroganeTrack = function (name, daten) {
      if (window.fbq) window.fbq('track', name, daten || {});
      if (window.ttq) window.ttq.track(name, daten || {});
    };

    /* Produktseite gesehen */
    if (document.querySelector('[data-cart-add]')) {
      window.kuroganeTrack('ViewContent', {
        content_name: (document.querySelector('.art') || {}).textContent || document.title,
        currency: 'EUR'
      });
    }
  }

  /* --- Banner ------------------------------------------------------------- */
  function banner() {
    var b = document.createElement('div');
    b.className = 'cookiebar';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie-Einstellungen');
    /* Nur nennen, was auch wirklich geladen wird. Sonst holt das Banner
       Einwilligung für einen Dienst, der nie startet. */
    var dienste = [];
    if (META_PIXEL) dienste.push('Meta');
    if (TIKTOK_PIXEL) dienste.push('TikTok');
    var dienstText = dienste.length > 1
      ? 'Messwerkzeuge von ' + dienste.slice(0, -1).join(', ') + ' und ' + dienste[dienste.length - 1]
      : 'ein Messwerkzeug von ' + dienste[0];

    b.innerHTML =
      '<div class="cookiebar-inner">' +
        '<p><strong>Kurz zu Cookies.</strong> Für den Shop selbst brauche ich keine. ' +
        'Um zu sehen, welche Videos überhaupt jemanden hierher bringen, würde ich gerne ' +
        dienstText + ' laden. Ohne dein Ja passiert das nicht — ' +
        'die Seite funktioniert genauso gut. Details in der ' +
        '<a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
        '<div class="cookiebar-btns">' +
          '<button type="button" data-ok>Einverstanden</button>' +
          '<button type="button" data-nein class="sek">Nur das Nötige</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(b);

    b.querySelector('[data-ok]').addEventListener('click', function () {
      try { localStorage.setItem(SCHLUESSEL, 'ja'); } catch (e) {}
      b.remove();
      laden();
    });
    b.querySelector('[data-nein]').addEventListener('click', function () {
      var vorher = null;
      try { vorher = localStorage.getItem(SCHLUESSEL); } catch (e) {}
      try { localStorage.setItem(SCHLUESSEL, 'nein'); } catch (e) {}
      b.remove();

      /* War vorher eingewilligt, läuft der Pixel bereits in dieser Seite und
         lässt sich nicht sauber entladen. Also: Meta-Cookies löschen und neu
         laden — danach ist die Seite nachweislich trackingfrei. */
      if (vorher === 'ja') {
        ['_fbp', '_fbc'].forEach(function (name) {
          document.cookie = name + '=; Max-Age=0; path=/';
          document.cookie = name + '=; Max-Age=0; path=/; domain=.' + location.hostname;
        });
        location.reload();
      }
    });
  }
})();
