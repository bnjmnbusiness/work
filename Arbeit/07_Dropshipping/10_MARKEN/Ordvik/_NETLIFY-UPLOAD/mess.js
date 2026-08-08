/* ═══════════════════════════════════════════════════════════════════════════
   MESSUNG — cookielos, ohne Einwilligung
   ═══════════════════════════════════════════════════════════════════════════

   WARUM DIESE DATEI ÜBERHAUPT EXISTIERT:
   ordvik.de ist statisches HTML auf Netlify. Shopify sieht den Besucher erst
   ab dem Warenkorbklick — alles davor (wer kommt, welche Produktseite, wo
   springt er ab) war bisher NICHT gemessen. Genau dort wird aber optimiert.

   ⚠️ DIESE DATEI GEHÖRT NICHT HINTER DEN CONSENT-BANNER.
   § 25 TDDDG knüpft an das SPEICHERN und AUSLESEN von Informationen auf dem
   Endgerät an. Umami setzt keine Cookies und nutzt keinen localStorage —
   also greift die Einwilligungspflicht nicht. Würde man es trotzdem hinter
   den Banner legen, misst man nur die Zustimmenden und hat die halbe Wahrheit.
   → consent.js bleibt allein für Meta-Pixel und TikTok zuständig.
   → In die Datenschutzerklärung gehört trotzdem ein Absatz (Art. 6 Abs. 1
     lit. f DSGVO, berechtigtes Interesse an Reichweitenmessung).

   ⛔ NIEMALS hier hineinschreiben: E-Mail-Adressen, Namen, Bestellnummern,
   Adressen, Zahlungsdaten. Ereignisse tragen Produkt, Menge, Preis, Position —
   nichts, was eine Person identifiziert.
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* Website-ID aus dem Umami-Konto hier eintragen.
     Solange der Platzhalter steht, lädt NICHTS — dasselbe Muster wie in
     consent.js. So kann die Datei gefahrlos live gehen, bevor das Konto steht. */
  var UMAMI_ID  = 'a0e65629-2a16-4fd5-a790-0daeb9cd1c15';
  var UMAMI_SRC = 'https://cloud.umami.is/script.js';

  /* Kein Messen, wenn keine echte ID hinterlegt ist. window.mess bleibt als
     Attrappe bestehen, damit Aufrufe in cart.js nicht auf undefined laufen. */
  if (UMAMI_ID.indexOf('UMAMI_') === 0) {
    window.mess = function () {};
    return;
  }

  /* ---------- Skript laden ---------- */
  var s = document.createElement('script');
  s.async = true;
  s.defer = true;
  s.src = UMAMI_SRC;
  s.setAttribute('data-website-id', UMAMI_ID);
  /* Automatische Seitenaufrufe an: den Standardfall soll Umami selbst zählen. */
  document.head.appendChild(s);

  /* ---------- Die eine Funktion, die alles andere benutzt ----------
     Robust gegen drei Fälle, die sonst Fehler in der Konsole erzeugen:
     Skript noch nicht geladen, vom Blocker verhindert, oder API geändert. */
  window.mess = function (name, daten) {
    try {
      if (window.umami && typeof window.umami.track === 'function') {
        daten ? window.umami.track(name, daten) : window.umami.track(name);
      }
    } catch (e) { /* Messung darf den Laden nie aufhalten */ }
  };

  /* ---------- Welche Art Seite ist das? ----------
     Damit sich Absprünge auswerten lassen, ohne jede URL einzeln zu lesen. */
  function seitenart() {
    var p = location.pathname.replace(/\/$/, '');
    if (p === '' || /index/.test(p)) return 'start';
    if (/impressum|agb|datenschutz|widerruf|versand|kontakt/.test(p)) return 'recht';
    return 'produkt';
  }

  /* ---------- Scrolltiefe ----------
     Beantwortet „wo springen sie ab". Vier Marken, jede genau einmal.
     Gemessen wird die tiefste erreichte Stelle, nicht jede Bewegung — sonst
     entstehen hunderte Ereignisse je Besuch und das Freikontingent ist weg. */
  var marken = [25, 50, 75, 90];
  var erreicht = {};
  var tiefste = 0;

  function scrollPruefen() {
    var h = document.documentElement;
    var hoehe = (h.scrollHeight - h.clientHeight);
    if (hoehe <= 0) return;
    var p = Math.round((h.scrollTop || window.pageYOffset) / hoehe * 100);
    if (p > tiefste) tiefste = p;
    for (var i = 0; i < marken.length; i++) {
      var m = marken[i];
      if (p >= m && !erreicht[m]) {
        erreicht[m] = true;
        window.mess('scroll-' + m, { seite: seitenart() });
      }
    }
  }

  /* Gebündelt statt bei jedem Pixel — sonst feuert es hunderte Male. */
  var wartet = false;
  addEventListener('scroll', function () {
    if (wartet) return;
    wartet = true;
    setTimeout(function () { wartet = false; scrollPruefen(); }, 250);
  }, { passive: true });

  /* ---------- Verweildauer und Absprungpunkt ----------
     visibilitychange statt unload: unload wird auf iOS oft gar nicht
     ausgeführt, das Ereignis ginge dort still verloren.
     Die Dauer wird in Stufen gemeldet, nicht auf die Sekunde — eine exakte
     Sekundenzahl je Besucher wäre ein unnötig scharfes Merkmal. */
  var start = Date.now();
  var gemeldet = false;

  function stufe(sek) {
    if (sek < 10) return '0-10s';
    if (sek < 30) return '10-30s';
    if (sek < 60) return '30-60s';
    if (sek < 180) return '1-3min';
    return 'ueber-3min';
  }

  function abschluss() {
    if (gemeldet) return;
    gemeldet = true;
    window.mess('verlassen', {
      seite: seitenart(),
      dauer: stufe(Math.round((Date.now() - start) / 1000)),
      tiefe: tiefste >= 90 ? '90+' : (tiefste >= 50 ? '50-90' : (tiefste >= 25 ? '25-50' : '0-25'))
    });
  }

  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') abschluss();
  });

  /* ---------- Produktseite gesehen ----------
     Der Produktname steht im h1, den Preis liefert das Datenattribut der
     Kaufleiste, falls vorhanden. Beides unkritisch. */
  addEventListener('DOMContentLoaded', function () {
    if (seitenart() !== 'produkt') return;
    var h1 = document.querySelector('h1');
    window.mess('produkt-gesehen', {
      produkt: h1 ? h1.textContent.trim().slice(0, 60) : location.pathname
    });
  });

  /* ---------- Produktkachel geklickt (ergänzt 06.08.2026, Phase 2) ----------
     Schließt die Trichterlücke zwischen „Startseite gesehen" und
     „produkt-gesehen": Ohne dieses Ereignis war nicht unterscheidbar, ob
     jemand die Kacheln ignoriert oder die Produktseite sofort wieder
     verlässt. Delegiert am Dokument, damit es jede Kachel trifft — auch die
     im „Weitere Teile"-Block der Produktseiten.
     ⚠️ Der Klick navigiert sofort weiter; Umami sendet per sendBeacon und
     überlebt den Seitenwechsel. Kein preventDefault, kein Verzögern. */
  document.addEventListener('click', function (e) {
    var k = e.target.closest ? e.target.closest('a.pk') : null;
    if (!k) return;
    var name = k.querySelector('h3');
    window.mess('produkt-klick', {
      produkt: name ? name.textContent.trim().slice(0, 60) : (k.getAttribute('href') || '?'),
      von: seitenart()
    });
  });

})();
