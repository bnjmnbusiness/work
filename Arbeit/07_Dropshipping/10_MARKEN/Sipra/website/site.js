/* ==========================================================================
   SIPRA — site.js
   Kopfzeilen-Verhalten + Reveal-Animationen. Auf allen Seiten laden
   (defer). Kein Tracking, keine Cookies — das macht nur consent.js.

   - Der fixe Kopf ist auf dunklem Hero transparent und wird beim
     Scrollen deckend (.solid). Seiten ohne Vollbild-Hero tragen die
     Klasse .on-light am <header> und starten deckend.
   - .rise-Elemente blenden beim ersten Sichtbarwerden ein. Die
     .js-Klasse am <html> sorgt dafür, dass ohne JavaScript nichts
     versteckt bleibt.
   ========================================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var kopf = document.querySelector('header.kopf');
  if (kopf && !kopf.classList.contains('on-light')) {
    var setze = function () {
      kopf.classList.toggle('solid', window.scrollY > 40);
    };
    window.addEventListener('scroll', setze, { passive: true });
    setze();
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (eintraege) {
      eintraege.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rise').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.rise').forEach(function (el) { el.classList.add('in'); });
  }
})();
