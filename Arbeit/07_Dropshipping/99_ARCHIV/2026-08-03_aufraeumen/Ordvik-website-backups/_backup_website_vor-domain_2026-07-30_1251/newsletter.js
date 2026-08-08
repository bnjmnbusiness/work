/* Ordvik — Newsletter-Anmeldung (Klaviyo)
 *
 * DSGVO — der wichtigste Punkt an dieser Datei:
 * Es wird KEIN Klaviyo-Skript eingebunden. Klaviyos eigenes onsite.js wuerde bei
 * JEDEM Seitenaufruf laden, ein Cookie setzen und die IP an Klaviyo schicken —
 * also genau das Problem, das wir bei den Google Fonts beseitigt haben.
 * Stattdessen geht hier ein einziger fetch() raus, und zwar ausschliesslich
 * dann, wenn der Besucher das Formular selbst abschickt. Wer nur liest,
 * kontaktiert Klaviyo nie.
 *
 * Double-Opt-In ist in Klaviyo auf der Liste aktiviert (Pflicht in DE).
 * Die Anmeldung ist deshalb erst gueltig, NACHDEM der Kunde den Link in der
 * Bestaetigungsmail geklickt hat. Der Erfolgstext sagt das ausdruecklich —
 * sonst wartet jemand auf einen Gutscheincode, der nie kommt.
 */
(function () {
  'use strict';

  var COMPANY = 'Yq2ub6';   // Public API Key (oeffentlich, darf im Quelltext stehen)
  var LISTE   = 'TpKBc7';   // Liste "Email List"
  var REVISION = '2024-10-15';

  var BLOCK =
    '<section class="nlband">' +
      '<div class="wrap">' +
        '<div class="nlinner">' +
          '<div class="nltext">' +
            '<span class="eyebrow">Newsletter</span>' +
            '<h2>5&nbsp;% auf deine erste Bestellung</h2>' +
            '<p>Ein bis zwei Mails im Monat: neue Stücke, gelegentlich ein Rabatt. ' +
               'Kein täglicher Werbedruck, Abmeldung mit einem Klick.</p>' +
          '</div>' +
          '<form class="nlform" novalidate>' +
            '<div class="nlrow">' +
              '<label class="nlsr" for="nlmail">E-Mail-Adresse</label>' +
              '<input id="nlmail" type="email" name="email" required autocomplete="email" ' +
                     'placeholder="deine@email.de" spellcheck="false">' +
              '<button class="btn" type="submit">Anmelden <span class="arw" aria-hidden="true"></span></button>' +
            '</div>' +
            '<label class="nlcheck">' +
              '<input type="checkbox" required>' +
              '<span>Ich möchte den Ordvik-Newsletter per E-Mail erhalten. Die ' +
                '<a href="datenschutz.html">Datenschutzerklärung</a> habe ich gelesen.</span>' +
            '</label>' +
            '<p class="nlmsg" role="status" aria-live="polite"></p>' +
          '</form>' +
        '</div>' +
      '</div>' +
    '</section>';

  function einbauen() {
    var fuss = document.querySelector('footer.site');
    if (!fuss || document.querySelector('.nlband')) return;
    fuss.insertAdjacentHTML('beforebegin', BLOCK);
    verdrahten(document.querySelector('.nlband .nlform'));
  }

  /* Hängt die Absende-Logik an ein Formular. Wird von BEIDEN benutzt — dem Band
     im Footer und dem Popup. Vorher stand das fest im Band drin; als das Popup
     dazukam, hätte man es sonst doppelt pflegen müssen, und genau daraus
     entstehen die Fehler, bei denen eine Stelle geändert wird und die andere
     nicht. */
  function verdrahten(form) {
    if (!form || form.dataset.bereit) return;
    form.dataset.bereit = '1';

    var feld = form.querySelector('input[type=email]');
    var haken = form.querySelector('input[type=checkbox]');
    var knopf = form.querySelector('button');
    var msg = form.querySelector('.nlmsg');

    function sagen(text, art) {
      msg.textContent = text;
      msg.className = 'nlmsg ' + (art || '');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var mail = (feld.value || '').trim();

      // Bewusst nachsichtig pruefen: die harte Pruefung macht Klaviyo.
      if (!mail || mail.indexOf('@') < 1 || mail.indexOf('.') < 0) {
        sagen('Bitte eine gültige E-Mail-Adresse eingeben.', 'fehler');
        feld.focus();
        return;
      }
      if (!haken.checked) {
        sagen('Bitte bestätige noch kurz die Einwilligung.', 'fehler');
        return;
      }

      knopf.disabled = true;
      sagen('Einen Moment …');

      fetch('https://a.klaviyo.com/client/subscriptions/?company_id=' + COMPANY, {
        method: 'POST',
        headers: { 'content-type': 'application/json', revision: REVISION },
        body: JSON.stringify({
          data: {
            type: 'subscription',
            attributes: {
              custom_source: 'Website — Fußzeile',
              profile: { data: { type: 'profile', attributes: { email: mail } } }
            },
            relationships: { list: { data: { type: 'list', id: LISTE } } }
          }
        })
      })
        .then(function (r) {
          if (r.status === 202 || r.ok) {
            form.querySelector('.nlrow').style.display = 'none';
            form.querySelector('.nlcheck').style.display = 'none';
            /* Wer sich angemeldet hat, soll das Popup nie wieder sehen —
               egal über welches der beiden Formulare er kam. */
            popupMerken();
            var nein = document.querySelector('.nlpop-nein');
            if (nein) nein.textContent = 'Schließen';
            /* Der Code steht bewusst HIER und kommt nicht per Mail:
               Solange in Klaviyo kein Willkommens-Flow eingerichtet ist, verschickt
               ihn niemand. Lieber sofort einloesen lassen als etwas versprechen,
               das nicht ankommt. WILLKOMMEN5 gilt ohnehin nur einmal pro Kunde. */
            msg.innerHTML = 'Danke dir. Dein Code: <strong class="nlcode">WILLKOMMEN5</strong> — ' +
                  '5&nbsp;% auf deine Bestellung, direkt im Warenkorb einlösbar.<br>' +
                  'Wir haben dir außerdem eine E-Mail geschickt: bestätige darin kurz ' +
                  'deine Anmeldung, sonst hörst du nichts weiter von uns. ' +
                  'Schau notfalls im Spam-Ordner nach.';
            msg.className = 'nlmsg gut';
          } else {
            throw new Error('Status ' + r.status);
          }
        })
        .catch(function () {
          knopf.disabled = false;
          sagen('Das hat gerade nicht geklappt. Bitte später noch einmal versuchen — ' +
                'oder schreib uns an bnjmn.business0@gmail.com.', 'fehler');
        });
    });
  }

  /* ------------------------------------------------------------------
     POPUP
     Das Band im Footer sieht nur, wer bis ganz nach unten scrollt — also
     die wenigsten. Deshalb zusätzlich ein Fenster.

     Bewusste Entscheidungen:
     · Erst nach 25 Sekunden ODER wenn die Maus zum Schließen-Knopf wandert
       (Exit-Intent). Sofort aufzupoppen vertreibt Leute, die noch gar nicht
       wissen, was der Shop verkauft.
     · Nur EINMAL pro Besucher — die Ablehnung wird gespeichert.
     · Nie, wenn jemand schon angemeldet ist.
     · Auf dem Handy KEIN Exit-Intent (es gibt keine Maus) und die Box sitzt
       unten statt über der ganzen Seite. Google straft Werbefenster ab, die
       den Inhalt verdecken — ein Balken unten fällt nicht darunter.
     · Escape schließt, Fokus wandert ins Eingabefeld. Wer die Box nicht
       schließen kann, kauft auch nicht.
     ------------------------------------------------------------------ */
  var POPUP_KEY = 'ordvik_nl_popup';

  function popupErledigt() {
    try { return localStorage.getItem(POPUP_KEY) === '1'; } catch (e) { return true; }
  }
  function popupMerken() {
    try { localStorage.setItem(POPUP_KEY, '1'); } catch (e) {}
  }

  /* Solange die Cookie-Frage offen ist, kommt kein Popup.
     Zwei Fenster übereinander sind zudringlich, und das Cookie-Banner liegt
     ohnehin darüber (z-index 200 gegen 140) — das Popup wäre also halb verdeckt.
     Beim Testen am 20.07. genau so passiert. */
  function cookieOffen() {
    try { if (localStorage.getItem('cc_consent')) return false; } catch (e) { return false; }
    var bar = document.querySelector('.cookiebar');
    return !!bar && getComputedStyle(bar).display !== 'none';
  }

  /* Und erst recht nicht, während der Warenkorb offen ist.
     Ergänzt 25.07.: Wer die Schublade geöffnet hat, ist im Kaufvorgang — ihm
     ein Newsletter-Fenster über den „Zur Kasse"-Knopf zu legen, ist der teuerste
     denkbare Moment für eine Unterbrechung. Der Warenkorb liegt zwar seit heute
     über dem Popup, aber verdeckt ist verdeckt: keins von beiden gehört
     gleichzeitig auf den Schirm. */
  function warenkorbOffen() {
    var w = document.querySelector('.cartwrap');
    return !!w && w.classList.contains('offen');
  }

  function popupBauen() {
    if (popupErledigt() || document.querySelector('.nlpop')) return;
    // Cookie-Banner oder Warenkorb offen? Später nochmal versuchen, nicht endlos.
    if (cookieOffen() || warenkorbOffen()) {
      if (popupBauen.versuche === undefined) popupBauen.versuche = 0;
      if (++popupBauen.versuche > 12) return;      // nach ~60 s aufgeben
      setTimeout(popupBauen, 5000);
      return;
    }

    var wrap = document.createElement('div');
    wrap.className = 'nlpop';
    wrap.innerHTML =
      '<div class="nlpop-veil" data-zu></div>' +
      '<div class="nlpop-box" role="dialog" aria-modal="true" aria-labelledby="nlpop-t">' +
        '<button class="nlpop-x" data-zu aria-label="Schließen">&times;</button>' +
        '<span class="eyebrow">Newsletter</span>' +
        '<h2 id="nlpop-t">5&nbsp;% auf deine erste Bestellung</h2>' +
        '<p>Ein bis zwei Mails im Monat. Kein täglicher Werbedruck, Abmeldung mit einem Klick.</p>' +
        '<form class="nlform nlform-pop" novalidate>' +
          '<div class="nlrow">' +
            '<label class="nlsr" for="nlpopmail">E-Mail-Adresse</label>' +
            '<input id="nlpopmail" type="email" name="email" required autocomplete="email" ' +
                   'placeholder="deine@email.de" spellcheck="false">' +
            '<button class="btn" type="submit">Code sichern <span class="arw" aria-hidden="true"></span></button>' +
          '</div>' +
          '<label class="nlcheck">' +
            '<input type="checkbox" required>' +
            '<span>Ich möchte den Ordvik-Newsletter erhalten. Die ' +
              '<a href="datenschutz.html">Datenschutzerklärung</a> habe ich gelesen.</span>' +
          '</label>' +
          '<p class="nlmsg" role="status" aria-live="polite"></p>' +
        '</form>' +
        '<button class="nlpop-nein" data-zu>Nein danke</button>' +
      '</div>';
    document.body.appendChild(wrap);

    verdrahten(wrap.querySelector('.nlform'));

    function zu() {
      popupMerken();
      wrap.classList.remove('offen');
      setTimeout(function () { wrap.remove(); }, 300);
      document.removeEventListener('keydown', beiTaste);
    }
    function beiTaste(e) { if (e.key === 'Escape') zu(); }

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-zu')) zu();
    });
    document.addEventListener('keydown', beiTaste);

    /* setTimeout statt requestAnimationFrame: rAF feuert NICHT, wenn der Tab im
       Hintergrund liegt. Dann bliebe das Popup dauerhaft auf Deckkraft 0 und
       ohne Klickfläche — also unsichtbar und nutzlos, ohne dass es auffällt.
       Beim Testen am 20.07. genau so passiert. 20 ms reichen für den Übergang. */
    setTimeout(function () {
      wrap.classList.add('offen');
      var f = wrap.querySelector('input[type=email]');
      if (f && innerWidth > 720) f.focus();
    }, 20);
  }

  function popupPlanen() {
    if (popupErledigt()) return;
    var ausgeloest = false;
    function los() {
      if (ausgeloest) return;
      ausgeloest = true;
      document.removeEventListener('mouseout', beiMausRaus);
      popupBauen();
    }
    function beiMausRaus(e) {
      // Exit-Intent: Maus verlässt das Fenster nach oben (Richtung Adressleiste)
      if (e.clientY <= 0 && !e.relatedTarget) los();
    }
    setTimeout(los, 25000);
    if (innerWidth > 720) document.addEventListener('mouseout', beiMausRaus);
  }

  function start() {
    einbauen();
    popupPlanen();
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();
})();
