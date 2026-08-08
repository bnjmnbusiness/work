/* Sipra — Newsletter-Anmeldung (Klaviyo), 1:1 nach dem Ordvik-Muster.
 *
 * ⛔ NOCH ABGESCHALTET — COMPANY ist ein Platzhalter.
 * Sipra hat noch kein eigenes Klaviyo-Konto. Ordviks Schlüssel (Yq2ub6) hier
 * einzutragen wäre falsch: die Anmeldungen landeten in Ordviks Liste, und die
 * Bestätigungsmail käme mit Ordvik-Absender. Solange unten ein Platzhalter
 * steht, baut dieses Skript WEDER das Band NOCH das Popup ein — die Seite
 * verspricht dann auch keinen Rabattcode, den es nicht gibt.
 *
 * ➡️ Aktivieren (Reihenfolge wie bei Ordvik erprobt):
 *   1. Klaviyo-Konto für Sipra anlegen, Liste erstellen, Double-Opt-In AN.
 *   2. Rabattcode in Shopify anlegen (z. B. WILLKOMMEN5, 5 %, 1× je Kunde).
 *   3. Double-Opt-In-Seiten auf Deutsch stellen; der Code gehört auf die
 *      SUCCESS PAGE (Seite nach dem Bestätigungsklick), NICHT in die Mail —
 *      die Bestätigungsmail muss werbefrei sein (LG Stendal, 22 S 87/20).
 *      In der Mail darf auch keine URL/Mailadresse als Text stehen
 *      (Klaviyo-Free-Plan blockt sonst das Publish).
 *   4. COMPANY + LISTE unten eintragen — Band und Popup erscheinen von selbst.
 *
 * DSGVO: Es wird KEIN Klaviyo-Skript eingebunden — nur ein einziger fetch()
 * beim Absenden des Formulars. Wer nur liest, kontaktiert Klaviyo nie.
 */
(function () {
  'use strict';

  var COMPANY = 'KLAVIYO_PLATZHALTER';   // Public API Key des Sipra-Kontos
  var LISTE   = 'LISTE_PLATZHALTER';     // Listen-ID
  var REVISION = '2024-10-15';

  /* Selbstabschaltung: ohne echte Schlüssel kein Band, kein Popup. */
  if (/_PLATZHALTER$/.test(COMPANY) || /_PLATZHALTER$/.test(LISTE)) return;

  var BLOCK =
    '<section class="nlband">' +
      '<div class="wrap">' +
        '<div class="nlinner">' +
          '<div class="nltext">' +
            '<span class="eyebrow">Newsletter</span>' +
            '<h2>5&nbsp;% auf deine erste Bestellung</h2>' +
            '<p>Ein bis zwei Mails im Monat: neue Stücke, gelegentlich ein Rabatt. ' +
               'Kein täglicher Werbedruck, Abmeldung mit einem Klick. ' +
               'Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail ' +
               'bestätigt hast.</p>' +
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
              '<span>Ich möchte den Sipra-Newsletter per E-Mail erhalten. Die ' +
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
            popupMerken();
            var nein = document.querySelector('.nlpop-nein');
            if (nein) nein.textContent = 'Schließen';
            msg.innerHTML = 'Danke dir. Wir haben dir eine E-Mail geschickt — Absender ' +
                  '<strong>Sipra</strong>. <strong>Erst der Klick auf „Anmeldung bestätigen“ ' +
                  'macht deine Anmeldung gültig</strong> — und auf der Seite, die sich ' +
                  'danach öffnet, wartet dein Willkommensrabatt.<br>' +
                  'Nichts im Postfach? Schau im <strong>Spam-Ordner</strong> nach oder ' +
                  'suche dort nach „Sipra“. Vertippt? Dann melde dich einfach noch ' +
                  'einmal an.';
            msg.className = 'nlmsg gut';
          } else {
            throw new Error('Status ' + r.status);
          }
        })
        .catch(function () {
          knopf.disabled = false;
          sagen('Das hat gerade nicht geklappt. Bitte später noch einmal versuchen.', 'fehler');
        });
    });
  }

  /* ---------- Popup: nach 25 s oder Exit-Intent, einmal je Besucher ---------- */
  var POPUP_KEY = 'sipra_nl_popup';

  function popupErledigt() {
    try { return localStorage.getItem(POPUP_KEY) === '1'; } catch (e) { return true; }
  }
  function popupMerken() {
    try { localStorage.setItem(POPUP_KEY, '1'); } catch (e) {}
  }

  function cookieOffen() {
    try { if (localStorage.getItem('sipra_consent')) return false; } catch (e) { return false; }
    var bar = document.querySelector('.cookiebar');
    return !!bar && getComputedStyle(bar).display !== 'none';
  }

  function warenkorbOffen() {
    var w = document.querySelector('.cartwrap');
    return !!w && w.classList.contains('offen');
  }

  function popupBauen() {
    if (popupErledigt() || document.querySelector('.nlpop')) return;
    if (cookieOffen() || warenkorbOffen()) {
      if (popupBauen.versuche === undefined) popupBauen.versuche = 0;
      if (++popupBauen.versuche > 12) return;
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
        '<p>Ein bis zwei Mails im Monat. Kein täglicher Werbedruck, Abmeldung mit einem Klick. ' +
          'Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail bestätigt hast.</p>' +
        '<form class="nlform nlform-pop" novalidate>' +
          '<div class="nlrow">' +
            '<label class="nlsr" for="nlpopmail">E-Mail-Adresse</label>' +
            '<input id="nlpopmail" type="email" name="email" required autocomplete="email" ' +
                   'placeholder="deine@email.de" spellcheck="false">' +
            '<button class="btn" type="submit">Code sichern <span class="arw" aria-hidden="true"></span></button>' +
          '</div>' +
          '<label class="nlcheck">' +
            '<input type="checkbox" required>' +
            '<span>Ich möchte den Sipra-Newsletter erhalten. Die ' +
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

    /* setTimeout statt requestAnimationFrame: rAF feuert nicht im
       Hintergrund-Tab — das Popup bliebe unsichtbar (Ordvik, gemessen). */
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
