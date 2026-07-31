/* Fokuwa — Interaktion.
   Bewusst klein: eine Bewegung auf der ganzen Domain, sonst nur Zustände. */

(function () {
  'use strict';

  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Kopfzeile: feine Trennlinie, sobald gescrollt wird */
  var kopf = document.getElementById('kopf');
  if (kopf) {
    var linie = function () { kopf.classList.toggle('fest', window.scrollY > 12); };
    linie();
    window.addEventListener('scroll', linie, { passive: true });
  }

  /* Die einzige Bewegung: der Würfel kippt einmal und rastet ein. */
  var wuerfel = document.getElementById('wuerfel');
  if (wuerfel && !ruhig) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { wuerfel.classList.add('gerastet'); });
    });
  }

  /* Bildergalerie auf den Produktseiten.
     Die Thumbnails tragen ihr großes Bild in data-gross und den Alt-Text in
     data-alt. Beim Klick wird beides ins Hauptbild übernommen — hart, ohne
     Übergang, weil sich pro Seite nur eine Sache bewegen soll. */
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

  /* Mobile Kaufleiste: sichtbar, sobald der obere Kauf-Button weg ist.
     Ausgeblendet ist sie auch für Tastatur und Screenreader inaktiv. */
  var leiste = document.getElementById('kaufleiste');
  var knopf = document.getElementById('kaufknopf');
  var zeige = function (an) {
    leiste.classList.toggle('sichtbar', an);
    leiste.toggleAttribute('inert', !an);
  };
  if (leiste && knopf && 'IntersectionObserver' in window) {
    zeige(false);
    new IntersectionObserver(function (e) { zeige(!e[0].isIntersecting); }, { threshold: 0 }).observe(knopf);
  } else if (leiste) {
    zeige(true);
  }

  /* Das Kauf-Tracking sitzt jetzt in cart.js, weil dort die Ereignisse
     tatsächlich passieren: AddToCart beim Hineinlegen, InitiateCheckout erst
     beim Gang zur Kasse. Vorher stand hier ein Aufruf, der auf JEDER
     Produktseite "FW-PT01" gemeldet hat — die Zahlen wären unbrauchbar
     gewesen, sobald ein Pixel eingetragen ist. */
})();
