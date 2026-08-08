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
 * Double-Opt-In ist in Klaviyo auf der Liste TpKBc7 aktiviert (Pflicht in DE,
 * am 30.07.2026 im Admin nachgesehen: Consent → "Double opt-in").
 * Die Anmeldung ist deshalb erst gueltig, NACHDEM der Kunde den Link in der
 * Bestaetigungsmail geklickt hat.
 *
 * ⚠️ WO DER RABATTCODE LIEGT — seit 30.07.2026 geaendert:
 * WILLKOMMEN5 steht NICHT mehr in der Erfolgsmeldung dieses Formulars, sondern
 * auf Klaviyos "Success page" — der Seite nach dem Bestaetigungsklick.
 * Damit bekommt ihn nur, wer wirklich bestaetigt hat. Der Weg dorthin im Admin:
 * Klaviyo → Settings → Other → Consent pages → "Email confirmation" → Edit Page,
 * dann im Reiter oben auf "Success page".
 * Der Editor hat VIER Stufen: Subscribe page → Confirmation page → Opt-in email
 * → Success page. Aenderungen sind erst nach "Publish" beim Kunden sichtbar.
 *
 * NICHT in die Bestaetigungsmail packen — die muss werbefrei bleiben
 * (LG Stendal, 12.05.2021, Az. 22 S 87/20). Begruendung steht unten am
 * msg.innerHTML-Block.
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
            /* Der Zusatz zur Bestätigung steht hier bewusst VOR dem Absenden.
               Seit 30.07.2026 gibt es den Code erst nach dem Bestätigungsklick — wer
               das erst hinterher erfährt, fühlt sich hingehalten. Und die Bedingung
               eines Rabatts muss transparent sein, bevor man einwilligt, sonst ist die
               Einwilligung nicht informiert. */
            '<p>Ein bis zwei Mails im Monat: neue Teile, gelegentlich ein Rabatt. ' +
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
              '<span>Ich möchte den Ordvik-Newsletter per E-Mail erhalten. Die ' +
                '<a href="/datenschutz">Datenschutzerklärung</a> habe ich gelesen.</span>' +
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
            /* Zusätzlich merken, dass es eine ERFOLGREICHE Anmeldung war —
               nur so kann der Geschenk-Knopf unten links verschwinden.
               POPUP_KEY allein kann „weggeklickt" und „angemeldet" nicht
               unterscheiden, und wer angemeldet ist, soll nicht weiter
               zum Anmelden aufgefordert werden. */
            try { localStorage.setItem(ANGEMELDET_KEY, '1'); } catch (e) {}
            var g = document.querySelector('.nlgift');
            if (g) g.remove();
            var nein = document.querySelector('.nlpop-nein');
            if (nein) nein.textContent = 'Schließen';
            /* Der Code steht seit 30.07.2026 NICHT mehr hier.
             *
             * Vorher gab diese Meldung WILLKOMMEN5 sofort heraus — auch an Leute, die
             * die Anmeldung nie bestaetigt haben. Auf Wunsch des Inhabers bekommt ihn
             * jetzt nur, wer den Bestaetigungslink geklickt hat.
             *
             * WO der Code jetzt steht: auf Klaviyos "Success page" — der Seite, die
             * sich NACH dem Bestaetigungsklick oeffnet (Klaviyo → Settings → Other →
             * Consent pages → Email confirmation → Success page).
             *
             * ⚠️ WARUM nicht in die Bestaetigungsmail, obwohl das naheliegender waere:
             * Nach deutscher Rechtsprechung muss die Double-Opt-In-Bestaetigungsmail
             * WERBEFREI sein. LG Stendal, Urteil vom 12.05.2021, Az. 22 S 87/20: dort
             * genuegten bereits das Firmenlogo, die Anrede "Welcome to ..." und der
             * Satz "Hast du Fragen? Kontaktiere uns ueber ..." — das Gericht verneint
             * ausdruecklich eine Bagatellgrenze und sprach Unterlassung plus 179,27 €
             * Abmahnkosten zu. Ein Rabattcode in dieser Mail waere also eigenstaendige
             * E-Mail-Werbung ohne Einwilligung (§ 7 Abs. 2 Nr. 2 UWG).
             * Eine Webseite ist davon nicht betroffen — dorthin klickt man selbst.
             *
             * Diese Meldung muss deshalb drei Dinge leisten: sagen, WAS kommt (Absender
             * und Betreff, damit die Mail wiederzufinden ist), sagen, dass der Rabatt
             * HINTER dem Klick liegt, und den haeufigsten Fehlerfall abfangen (Spam,
             * Tippfehler). Den Code nennt sie nicht — sonst waere die Umstellung sinnlos. */
            msg.innerHTML = 'Danke dir. Wir haben dir eine E-Mail geschickt — Absender ' +
                  '<strong>Ordvik</strong>, Betreff „Bitte bestätige deine Anmeldung zum ' +
                  'Ordvik-Newsletter“. <strong>Erst der Klick auf „Anmeldung bestätigen“ ' +
                  'macht deine Anmeldung gültig</strong> — und auf der Seite, die sich ' +
                  'danach öffnet, wartet dein Willkommensrabatt.<br>' +
                  'Nichts im Postfach? Schau im <strong>Spam-Ordner</strong> nach oder ' +
                  'suche dort nach „Ordvik“. Vertippt? Dann melde dich einfach noch ' +
                  'einmal an. Wenn gar nichts ankommt, schreib an ' +
                  '<a href="mailto:support@ordvik.de">support@ordvik.de</a>.';
            msg.className = 'nlmsg gut';
          } else {
            throw new Error('Status ' + r.status);
          }
        })
        .catch(function () {
          knopf.disabled = false;
          sagen('Das hat gerade nicht geklappt. Versuch es später noch einmal — ' +
                'oder schreib uns an support@ordvik.de.', 'fehler');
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
  /* Getrennt von POPUP_KEY: „hat sich wirklich angemeldet" statt nur
     „hat das Fenster geschlossen". Steuert den Geschenk-Knopf. */
  var ANGEMELDET_KEY = 'ordvik_nl_ok';
  function bereitsAngemeldet() {
    try { return localStorage.getItem(ANGEMELDET_KEY) === '1'; } catch (e) { return false; }
  }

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

  /* erzwingen=true kommt vom Geschenk-Knopf: Wer bewusst darauf klickt, will
     das Fenster sehen — auch wenn er es vorher weggeklickt hat. */
  function popupBauen(erzwingen) {
    if (document.querySelector('.nlpop')) return;
    if (!erzwingen && popupErledigt()) return;

    /* 🔴 KORRIGIERT AM 05.08.2026 — hier stand: nach 12 Versuchen à 5 s
       endgültig aufgeben. Wirkung: Wer das Cookie-Banner nicht innerhalb von
       60 Sekunden beantwortet — also die Mehrheit —, bekam das Popup NIE zu
       sehen. Gemessen am laufenden Stand: cc_consent = null, Banner sichtbar,
       Popup kam nicht. Genau der Grund, warum der Inhaber es nie gesehen hat.

       Warum überhaupt gewartet wird, bleibt richtig: Zwei Fenster übereinander
       sind zudringlich, und das Cookie-Banner liegt mit z-index 200 über dem
       Popup (140) — es wäre halb verdeckt.

       Jetzt wird nicht mehr aufgegeben, sondern GEWARTET, bis die Bahn frei
       ist. Der Deckel bei 5 Minuten verhindert, dass das Popup nach einer
       halben Stunde Lesezeit noch aufspringt. */
    if (cookieOffen() || warenkorbOffen()) {
      if (popupBauen.beginn === undefined) popupBauen.beginn = Date.now();
      if (Date.now() - popupBauen.beginn > 300000) return;   // nach 5 min gut sein lassen
      setTimeout(popupBauen, 1200);
      return;
    }

    /* ═══════════════════════════════════════════════════════════════════
       ZWEISPALTIG SEIT 06.08.2026 (Vorbild Bagsmart, Inhaber-Wunsch)
       ═══════════════════════════════════════════════════════════════════
       Links Angebot und Formular, rechts ein Szenenbild. Grund: Ein Popup
       ohne Bild sieht nach Formular aus, mit Bild nach Angebot.

       ⛔ BEWUSST KEIN „Weiter mit Google". Bagsmart kann das, weil ihr
       Shopify-Storefront Kundenkonten hat — bei uns gibt es NICHTS zum
       Einloggen (statische Seite, Kasse liegt bei Shopify). Der Knopf würde
       außerdem Google-Skripte laden, also Einwilligung VOR dem Laden
       verlangen (§ 25 TDDDG), und eine per Google geholte Adresse ersetzt
       das Double-Opt-In für Werbemails nicht. Aufwand hoch, Nutzen null.

       Das Bild ist die 400er-Variante: es rendert nur ~230 px breit. */
    var wrap = document.createElement('div');
    wrap.className = 'nlpop';
    wrap.innerHTML =
      '<div class="nlpop-veil" data-zu></div>' +
      '<div class="nlpop-box nlpop-zwei" role="dialog" aria-modal="true" aria-labelledby="nlpop-t">' +
        '<button class="nlpop-x" data-zu aria-label="Schließen">&times;</button>' +
        '<div class="nlpop-text">' +
          '<span class="eyebrow">Newsletter</span>' +
          '<h2 id="nlpop-t">5&nbsp;% auf deine erste Bestellung</h2>' +
          '<p>Ein bis zwei Mails im Monat. Kein täglicher Werbedruck, Abmeldung mit einem Klick. ' +
            'Den Rabattcode zeigen wir dir, sobald du die Anmeldung per E-Mail bestätigt hast.</p>' +
          '<form class="nlform nlform-pop" novalidate>' +
            '<div class="nlrow">' +
              '<label class="nlsr" for="nlpopmail">E-Mail-Adresse</label>' +
              '<input id="nlpopmail" type="email" name="email" required autocomplete="email" ' +
                     'placeholder="deine@email.de" spellcheck="false">' +
              '<button class="btn" type="submit">Anmelden <span class="arw" aria-hidden="true"></span></button>' +
            '</div>' +
            '<label class="nlcheck">' +
              '<input type="checkbox" required>' +
              '<span>Ich möchte den Ordvik-Newsletter per E-Mail erhalten. Die ' +
                '<a href="/datenschutz">Datenschutzerklärung</a> habe ich gelesen.</span>' +
            '</label>' +
            '<p class="nlmsg" role="status" aria-live="polite"></p>' +
          '</form>' +
          '<button class="nlpop-nein" data-zu>Nein danke</button>' +
        '</div>' +
        '<div class="nlpop-bild" aria-hidden="true">' +
          '<img src="/img/packwuerfel-koffer-400.webp" alt="" width="400" height="400" ' +
               'loading="lazy" decoding="async">' +
          '<span class="nlpop-bildtext">Ordnung reist mit.</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    verdrahten(wrap.querySelector('.nlform'));

    function zu() {
      popupMerken();
      wrap.classList.remove('offen');
      setTimeout(function () { wrap.remove(); }, 300);
      document.removeEventListener('keydown', beiTaste);
      /* Zweite Chance: Wer weggeklickt hat, findet das Angebot über den
         Geschenk-Knopf wieder — sonst ist es für immer verloren. */
      geschenkBauen();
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

  /* ═══════════════════════════════════════════════════════════════════════
     GESCHENK-KNOPF — die zweite Chance (06.08.2026, Vorbild Bagsmart)
     ═══════════════════════════════════════════════════════════════════════
     Ohne ihn ist das Angebot nach einem Klick auf „Nein danke" für immer weg.
     Der Knopf sitzt unten LINKS, damit er der festen Kaufleiste (unten) und
     dem Warenkorb (oben rechts) nicht in die Quere kommt.

     Er erscheint nur, wenn das Popup weggeklickt wurde — und nie mehr, wenn
     jemand sich wirklich angemeldet hat (ANGEMELDET_KEY). Jemanden zum
     Anmelden aufzufordern, der schon angemeldet ist, ist die Sorte
     Aufdringlichkeit, die die Marke sich nicht leistet. */
  function geschenkBauen() {
    if (bereitsAngemeldet()) return;
    if (document.querySelector('.nlgift')) return;

    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'nlgift';
    b.setAttribute('aria-label', '5 % Willkommensrabatt sichern');
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
        '<path d="M20 12v9H4v-9M2 7h20v5H2zM12 7v14M12 7S9.5 3 7.5 3 5 4.5 5 5.5 6 7 7.5 7M12 7s2.5-4 4.5-4S19 4.5 19 5.5 18 7 16.5 7" ' +
              'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>' +
      '<span class="nlgift-text">5&nbsp;% sichern</span>';
    b.addEventListener('click', function () {
      b.remove();
      popupBauen(true);
    });
    document.body.appendChild(b);
    /* Ein Tick warten, damit der Einblend-Übergang greift (dieselbe Falle wie
       beim Popup: rAF feuert im Hintergrund-Tab nicht). */
    setTimeout(function () { b.classList.add('an'); }, 30);
  }

  function popupPlanen() {
    /* Schon weggeklickt? Dann kein Popup mehr, aber den Geschenk-Knopf
       anbieten — das ist der Unterschied zu vorher, wo das Angebot
       endgültig verloren war. */
    if (popupErledigt()) { geschenkBauen(); return; }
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
