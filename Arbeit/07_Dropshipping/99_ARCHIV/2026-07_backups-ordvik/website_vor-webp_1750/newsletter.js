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
              '<button class="btn" type="submit">Anmelden <span class="arw">→</span></button>' +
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

    var form = document.querySelector('.nlform');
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

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', einbauen);
  else einbauen();
})();
