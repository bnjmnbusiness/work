/* KUROGANE — Interaktion.
   Bewusst klein: eine Bewegung auf der ganzen Domain, sonst nur Zustände.

   ⚠️ Die Klasse `js` setzt der Inline-Schnipsel im <head> jeder Seite, NICHT
   diese Datei. Grund: Galerie und Farbwahl sind ohne JavaScript bewusst
   anders gestaltet, und dieser Zustand darf nicht erst nach dem Laden
   umspringen. Wer eine neue Seite anlegt, muss den Schnipsel mitnehmen —
   sonst sind Galerie und Farbwahl auf dieser einen Seite tot. */

(function () {
  'use strict';

  /* Kopfzeile: feine Trennlinie, sobald gescrollt wird */
  var kopf = document.getElementById('kopf');
  if (kopf) {
    var linie = function () { kopf.classList.toggle('fest', window.scrollY > 12); };
    linie();
    window.addEventListener('scroll', linie, { passive: true });
  }

  /* Bildergalerie auf der Produktseite.
     Die Thumbnails tragen ihr großes Bild in data-gross und den Alt-Text in
     data-alt. Beim Klick wird beides ins Hauptbild übernommen — hart, ohne
     Übergang, weil sich pro Seite nur eine Sache bewegen soll.

     ⚠️ Das Hauptbild darf KEIN <picture> mit <source> sein: hier wird nur
     img.src gesetzt, und ein <source> würde immer gewinnen. Der Kunde klickte
     dann auf ein Thumbnail und sähe weiter dasselbe Bild. */
  var galerie = document.querySelector('.galerie');
  if (galerie) {
    var haupt = galerie.querySelector('.haupt img');
    galerie.querySelectorAll('.thumbs button').forEach(function (b) {
      b.addEventListener('click', function () {
        var gross = b.getAttribute('data-gross');
        if (!gross || !haupt) return;
        haupt.src = gross;
        haupt.alt = b.getAttribute('data-alt') || '';
        galerie.querySelectorAll('.thumbs button').forEach(function (x) {
          x.setAttribute('aria-current', x === b ? 'true' : 'false');
        });
      });
    });
  }

  /* Mobile Kaufleiste: sichtbar, sobald der obere Kauf-Knopf weg ist.
     Ausgeblendet ist sie auch für Tastatur und Screenreader inaktiv —
     sonst tabbt man in einen unsichtbaren Knopf. */
  var leiste = document.getElementById('kaufleiste');
  var knopf  = document.getElementById('kaufknopf');
  if (leiste) {
    var zeige = function (an) {
      leiste.classList.toggle('sichtbar', an);
      leiste.toggleAttribute('inert', !an);
    };
    if (knopf && 'IntersectionObserver' in window) {
      zeige(false);
      new IntersectionObserver(function (e) { zeige(!e[0].isIntersecting); }, { threshold: 0 }).observe(knopf);
    } else {
      zeige(true);
    }
  }

  /* Das Kauf-Tracking sitzt in cart.js, weil dort die Ereignisse tatsächlich
     passieren: AddToCart beim Hineinlegen, InitiateCheckout erst beim Gang zur
     Kasse. Hier stünde es auf jeder Seite und würde falsche Zahlen liefern. */
})();
