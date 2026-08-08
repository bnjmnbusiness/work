/* Fokuwa — Warenkorb auf der eigenen Seite
 *
 * Der Kunde sammelt hier, sieht Positionen und Summe, und wird ERST zum
 * Bezahlen zu Shopify geschickt. Der Warenkorb liegt in localStorage.
 *
 * WICHTIG — warum die Weiterleitung so gebaut ist:
 * Unsere Produkte haben die Farbe NICHT als echte Shopify-Variante, sondern als
 * Warenkorb-Eigenschaft (properties[Farbe]). Shopifys kurzer Sammel-Link
 * (/cart/id:menge,id:menge) kann solche Eigenschaften NICHT übertragen — die
 * Farbwahl ginge verloren. Deshalb ketten wir stattdessen /cart/add-Aufrufe über
 * `return_to` aneinander: Artikel 1 wird gelegt und leitet auf Artikel 2 weiter,
 * ... der letzte leitet auf /checkout. So bleibt jede Farbe an ihrer Position.
 * Kosten: eine kurze Weiterleitungskette (bei 1–4 Artikeln unmerklich).
 */

/* ---------------------------------------------------------------------------
   hauptbildSetzen(pfad) — tauscht das große Produktbild auf einer Produktseite.

   Warum das eine eigene Funktion sein muss: Die Bilder liegen seit dem
   WebP-Umbau in einem <picture>-Element. Darin hat die <source> Vorrang vor dem
   <img> — ein simples `img.src = …` bliebe also WIRKUNGSLOS, das alte Bild
   würde stehen bleiben. Genau diese Falle hat den WebP-Umbau lange blockiert.
   Deshalb wird hier BEIDES gesetzt: die WebP-Quelle und das JPEG-Rückfallbild.

   Der WebP-Pfad wird aus dem JPEG-Pfad abgeleitet. So bleibt das `data-img` der
   Farbfelder die einzige Stelle, an der ein Bildpfad gepflegt wird.
   Global (nicht in der Kapselung unten), weil die Picker-Skripte in den
   Produktseiten sie aufrufen.
--------------------------------------------------------------------------- */
function hauptbildSetzen(pfad) {
  if (!pfad) return;
  var img = document.getElementById('mainimg');
  var src = document.getElementById('mainsrc');
  if (img) {
    /* ⚠️ srcset ZUERST entfernen (ergänzt 06.08.2026): Das Hauptbild trägt
       seit Phase 1 ein srcset mit Größenvarianten — und srcset GEWINNT über
       src. Ohne diese Zeile bliebe beim Farbwechsel das alte Bild stehen,
       obwohl src längst auf das neue zeigt. Der Wechsel lädt dann bewusst
       das Original ohne Varianten — Farbwechsel sind selten, Korrektheit
       schlägt hier die letzten KB. */
    img.removeAttribute('srcset');
    img.removeAttribute('sizes');
    img.src = pfad;
  }
  if (src) src.srcset = pfad.replace(/\.jpe?g$/i, '.webp');
}

(function () {
  'use strict';

  var SHOP = 'https://w1yc0q-6q.myshopify.com';
  var KEY = 'fokuwa_cart_v1';

  /* ⚠️ DER PREIS STEHT AN ZWEI ORTEN: hier und in Shopify. Die Seite selbst
     zieht ihn aus src/data/produkte.ts. Wer einen davon ändert und die anderen
     vergisst, erzeugt einen stillen Fehler: `lesen()` filtert Positionen aus,
     deren Variante hier nicht mehr passt, und der Kaufknopf tut dann scheinbar
     grundlos nichts.

     ⛔ `alt` ist der BEZUGSPREIS nach § 11 PAngV — der niedrigste Preis der
     letzten 30 Tage. Fokuwa verkauft den Katana-Regenschirm seit dem
     06.08.2026, es gibt also noch KEINEN 30-Tage-Bestpreis. `alt` bleibt
     deshalb null und es darf kein Streichpreis auf der Seite stehen. Ein
     Streichpreis ohne echten Bezugspreis ist ein Fake-Rabatt (Omnibus). */
  var SALE_BIS = '1970-01-01';

  var PRODUKTE = {
    '54511034859857': { name: 'Katana-Regenschirm', preis: 44.95, alt: null, bild: 'img/katana-schwarz.webp', url: '/katana-regenschirm' }
  };

  /* Läuft der Sale heute noch? Nach dem Enddatum verschwinden alle Streichpreise
     von selbst — damit kann kein Fake-Rabatt stehen bleiben, nur weil niemand
     daran gedacht hat. */
  function saleLaeuft() {
    try { return new Date().toISOString().slice(0, 10) <= SALE_BIS; }
    catch (e) { return false; }
  }

  /* Bild je Farbe. Ohne das zeigte der Warenkorb immer das Standardbild:
     Kunde wählt Mint, sieht auf der Produktseite Mint — und im Warenkorb liegt
     ein beiges Set mit der Beschriftung „Farbe: Mint". Nicht falsch, aber es
     sät genau den Zweifel, den man im letzten Schritt vor der Kasse nicht will.
     Die Pfade sind dieselben wie die data-img der Farbfelder auf den PDPs.
     ⚠️ Bei neuen Farben hier UND im Picker der Produktseite ergänzen. */
  var FARBBILD = {
    '54511034859857': {                              // Katana-Regenschirm
      'Schwarz': 'img/katana-schwarz.webp',
      'Rot':     'img/katana-rot.webp'
    }
  };
  /* Bild für eine Position: Farbfoto wenn vorhanden, sonst das Standardbild. */
  function bildFuer(variante, farbe) {
    var f = FARBBILD[variante];
    if (f && farbe && f[farbe]) return f[farbe];
    return PRODUKTE[variante].bild;
  }

  var euro = function (n) { return n.toFixed(2).replace('.', ',') + ' €'; };

  function lesen() {
    try {
      var r = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(r) ? r.filter(function (i) { return PRODUKTE[i.v]; }) : [];
    } catch (e) { return []; }
  }
  function schreiben(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {}
    zeichnen();
  }
  function anzahl() { return lesen().reduce(function (s, i) { return s + i.q; }, 0); }
  function summe() {
    return lesen().reduce(function (s, i) { return s + PRODUKTE[i.v].preis * i.q; }, 0);
  }

  /* Welcher Rabatt gilt für diesen Warenkorb?

     Ohne das hier zahlte der Kunde den vollen Preis, sobald er die Menge in der
     Schublade über „+" erhöhte statt über den Mengen-Picker auf der Produktseite:
     die Kasse wurde ohne discount-Parameter aufgerufen, obwohl jede Produktseite
     „ab 2 Stück automatisch 20 % günstiger" verspricht. Bei 2 Packwürfeln waren
     das 13,98 € zu viel — ein Versprechen, das die Seite gab und die Kasse brach.

     Es gibt nur noch EINEN Rabatt: BUNDLE20 = 20 % ab 2 Stück DERSELBEN Sorte.
     Die Sets aus verschiedenen Produkten (REISESET) wurden am 24.07.2026
     entfernt — der kurze Shopify-Sammel-Link konnte die gewählte Farbe nicht
     übertragen, das Angebot hatte den Kompromiss also eingebaut.

     ⚠️ KORRIGIERT 25.07.: Gezählt wird pro PRODUKT, nicht pro Warenkorb-Position.
     Vorher stand hier `if (it.q >= 2)` über die Positionen — und weil jede Farbe
     eine eigene Position ist, bekam der Kunde bei 1× Beige + 1× Rosé **keinen
     Rabatt angezeigt**. Das ist ausgerechnet der Kauf, zu dem die Produktseite
     ausdrücklich einlädt („einer für dich, einer für die Familie"). Shopify hätte
     ihn gewährt (BUNDLE20 zählt die Mindestmenge über alle Produkte), unsere
     Anzeige nicht — der Kunde wäre also mit „kein Rabatt" im Kopf abgesprungen,
     bevor er den echten Preis je gesehen hätte.

     FOKUWA HAT SEIT 06.08.2026 GENAU EINEN RABATT — den Duo-Rabatt:
     10 € ab 2 Schirmen, als AUTOMATISCHER Shopify-Rabatt angelegt
     (DiscountAutomaticNode/1829280547153, "Duo-Rabatt: 10 € ab 2 Schirmen").

     ⚠️ Automatisch heißt: Die Kasse zieht ihn selbst ab, es gibt KEINEN Code
     und deshalb auch keinen ?discount=-Parameter in der Kassen-URL (kasseUrl
     hängt ihn nur an, wenn r.code gesetzt ist). Diese Funktion hier ist nur
     die ANZEIGE — sie muss dieselbe Bedingung rechnen wie Shopify, sonst
     verspricht die Schublade etwas, das die Kasse nicht einlöst (oder
     verschweigt einen Rabatt, den es gibt — beides kostet Käufe).

     ⛔ Bei jeder Änderung: ZUERST den Shopify-Rabatt ändern, DANN diese
     Rechnung, dann die Hinweiszeile auf der Produktseite (produkte.ts). */
  var DUO_AB = 2, DUO_BETRAG = 10;
  function rabatt() {
    var items = lesen(), stueck = 0;
    items.forEach(function (it) {
      if (it.v === '54511034859857') stueck += it.q;
    });
    if (stueck < DUO_AB) return null;
    return { code: null, betrag: DUO_BETRAG, text: 'Duo-Rabatt (ab 2 Schirmen)' };
  }

  /* anzahl ergänzt 25.07. — der Mengen-Picker der Produktseiten legt jetzt
     n Stück in DIESEN Warenkorb, statt direkt nach Shopify zu springen.
     Warum das nötig war: Der Picker baute ab Menge 2 einen Direktlink
     `/cart/clear?return_to=/cart/add?…&return_to=/checkout`. Damit wurde
     ausschliesslich DIESES Produkt gekauft — alles, was der Kunde vorher
     gesammelt hatte, blieb im localStorage liegen und wurde nicht mitbestellt.
     Der Kunde sah nach dem Kauf einen gefüllten Warenkorb und dachte, er hätte
     alles bezahlt. */
  function hinzufuegen(variante, farbe, anzahl) {
    if (!PRODUKTE[variante]) return;
    var n = parseInt(anzahl, 10);
    if (!(n > 0)) n = 1;
    var items = lesen();
    // gleiche Variante + gleiche Farbe = eine Position, Menge erhöhen
    var vorhanden = items.filter(function (i) {
      return i.v === variante && (i.c || '') === (farbe || '');
    })[0];
    if (vorhanden) vorhanden.q += n;
    else items.push({ v: variante, q: n, c: farbe || '' });
    schreiben(items);
    /* Messung: DAS ist das wichtigste Ereignis der ganzen Seite. Es passiert
       auf fokuwa.de, nicht bei Shopify — Shopify sieht es also nie. Ohne diese
       Zeile bleibt unbekannt, wie viele Besucher überhaupt bis hierher kommen. */
    if (window.mess) window.mess('warenkorb-zugabe', {
      produkt: PRODUKTE[variante].name,
      farbe: farbe || '-',
      menge: n
    });
    oeffnen();
  }

  function menge(index, delta) {
    var items = lesen();
    if (!items[index]) return;
    var vorher = items[index].q;
    items[index].q += delta;
    /* Entfernen getrennt von Verringern messen: „rausgeworfen" ist ein
       Ablehnungssignal, „von 3 auf 2" nur eine Korrektur. */
    if (items[index].q < 1) {
      if (window.mess) window.mess('warenkorb-entfernt', {
        produkt: (PRODUKTE[items[index].v] || {}).name || items[index].v,
        menge: vorher
      });
      items.splice(index, 1);
    }
    schreiben(items);
  }

  /* Kette aus /cart/add-Aufrufen bauen, damit die Farben erhalten bleiben.
     Von hinten nach vorne: der letzte Artikel leitet auf /checkout.

     ⚠️ WICHTIG — der Aufruf beginnt mit /cart/clear:
     /cart/add LEGT DAZU, es ersetzt nicht. Der Shopify-Warenkorb überlebt in
     einem Cookie. Ohne das Leeren summierte sich alles: Kunde legt etwas rein,
     geht zurück, klickt nochmal "Zur Kasse" -> derselbe Artikel lag doppelt bei
     Shopify, und im Checkout ließ er sich kaum wieder entfernen.
     Unser localStorage-Warenkorb ist die einzige Wahrheit; der Shopify-Korb wird
     bei jedem Kassengang frisch daraus aufgebaut. */
  /* ═══════════════════════════════════════════════════════════════════════
     HERKUNFT MERKEN UND AN SHOPIFY WEITERGEBEN (06.08.2026)
     ═══════════════════════════════════════════════════════════════════════
     🔴 DAS PROBLEM, das damit endet: fokuwa.de ist statisch, die Kasse liegt
     bei Shopify. Beim Domainwechsel gehen die UTM-Parameter verloren — in der
     Shopify-Bestellung stand bisher NICHT, über welchen Kanal der Kunde kam.
     Bei 4 Kanälen (Pinterest, Instagram, YouTube, TikTok) hätte die erste
     Bestellung also nicht verraten, welcher davon funktioniert.

     LÖSUNG: `?utm_source=...` beim ersten Seitenaufruf in localStorage legen
     und beim Kassengang als WARENKORB-EIGENSCHAFT mitschicken. Shopify zeigt
     Warenkorb-Eigenschaften in der Bestellung an — dieselbe Mechanik, über
     die schon die Farbe läuft, und deshalb erprobt.

     ⚠️ `attributes[...]` statt `properties[...]`: properties hängen an der
     POSITION (dort steht die Farbe), attributes am WARENKORB. Herkunft ist
     eine Eigenschaft der Bestellung, nicht des Artikels — und sie darf nicht
     je Position mehrfach auftauchen.
     ⚠️ Nur der ERSTE Aufruf schreibt. Wer über Pinterest kommt, dann über
     Google zurückfindet, soll Pinterest zugeschrieben bleiben. */
  var HERKUNFT_KEY = 'fokuwa_herkunft';

  function herkunftMerken() {
    try {
      if (localStorage.getItem(HERKUNFT_KEY)) return;      // schon gesetzt
      var q = new URLSearchParams(location.search);
      var s = q.get('utm_source');
      if (!s) {
        /* Kein UTM? Dann grob aus dem Verweis ableiten — besser als nichts,
           und ausdrücklich als „(vermutet)" gekennzeichnet, damit in der
           Bestellung niemand eine Messung sieht, wo eine Schätzung steht. */
        var ref = document.referrer || '';
        if (!ref || ref.indexOf(location.host) > -1) return;
        var host = '';
        try { host = new URL(ref).hostname.replace(/^www\./, ''); } catch (e) { return; }
        s = host + ' (vermutet)';
      }
      localStorage.setItem(HERKUNFT_KEY, s.slice(0, 60));
    } catch (e) { /* Messung darf den Laden nie aufhalten */ }
  }
  herkunftMerken();

  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var r = rabatt();
    /* r.code nur anhängen, wenn es einen CODE gibt. Der Duo-Rabatt ist ein
       automatischer Shopify-Rabatt (code: null) — mit dem alten `r ? …` stünde
       sonst wörtlich "?discount=null" in der Kassen-URL. */
    var ziel = '/checkout' + (r && r.code ? '?discount=' + r.code : '');
    var herkunft = '';
    try { herkunft = localStorage.getItem(HERKUNFT_KEY) || ''; } catch (e) {}
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      var u = '/cart/add?id=' + encodeURIComponent(it.v) + '&quantity=' + it.q;
      if (it.c) u += '&properties%5BFarbe%5D=' + encodeURIComponent(it.c);
      /* Die Warenkorb-Eigenschaft nur EINMAL anhängen — am letzten Glied der
         Kette (i===0 ist das erste, das Shopify abarbeitet). Sie gilt danach
         für den ganzen Warenkorb. */
      if (herkunft && i === 0) {
        u += '&attributes%5BHerkunft%5D=' + encodeURIComponent(herkunft);
      }
      u += '&return_to=' + encodeURIComponent(ziel);
      ziel = u;
    }
    // Erst leeren, dann die Kette abarbeiten
    return SHOP + '/cart/clear?return_to=' + encodeURIComponent(ziel);
  }

  function zurKasse(btn) {
    var url = kasseUrl();
    if (!url) return;
    /* Ladezustand. Der Weg zur Kasse ist eine Kette aus mehreren Weiterleitungen
       (/cart/clear → je Position ein /cart/add → /checkout) auf eine fremde
       Domain. Auf Mobilfunk sind das mehrere Sekunden, in denen sichtbar nichts
       passiert — genau dann wird ein zweites Mal getippt oder abgebrochen. */
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = 'Kasse wird geöffnet …';
    }
    // Kauf-Signal an die Pixel, falls der Kunde eingewilligt hat
    try { if (window.fbq) fbq('track', 'InitiateCheckout'); } catch (e) {}
    try { if (window.ttq) ttq.track('InitiateCheckout'); } catch (e) {}
    /* Messung: der letzte Punkt, den wir sehen. Ab hier ist der Besucher auf
       der myshopify-Domain und für uns unsichtbar. Die Lücke zwischen diesem
       Ereignis und einer Bestellung in Shopify ist der Checkout-Abbruch. */
    if (window.mess) {
      var it = lesen(), stk = 0;
      for (var k = 0; k < it.length; k++) stk += it[k].q;
      var rab = rabatt();
      window.mess('zur-kasse', {
        positionen: it.length,
        stueck: stk,
        summe: Math.round(summe()),
        rabatt: rab ? rab.code : '-'
      });
    }
    location.href = url;
  }

  /* Kommt der Kunde per Zurück-Knopf aus dem Checkout, liefert der Browser die
     Seite aus dem Zwischenspeicher (bfcache) — mitsamt dem gesperrten Knopf
     „Kasse wird geöffnet …". Dann wäre der Warenkorb tot. Neu zeichnen. */
  window.addEventListener('pageshow', function (e) { if (e.persisted) zeichnen(); });

  /* ---------- Oberfläche ---------- */

  var wrap, liste, fuss, badge;

  function aufbauen() {
    wrap = document.createElement('div');
    wrap.className = 'cartwrap';
    wrap.innerHTML =
      '<div class="cartveil" data-zu></div>' +
      '<aside class="cartpanel" role="dialog" aria-label="Warenkorb" aria-modal="true">' +
        '<header><strong>Dein Warenkorb</strong>' +
          '<button class="cartx" data-zu aria-label="Warenkorb schließen">&times;</button></header>' +
        '<div class="cartlist"></div>' +
        '<footer></footer>' +
      '</aside>';
    document.body.appendChild(wrap);
    liste = wrap.querySelector('.cartlist');
    fuss = wrap.querySelector('footer');

    wrap.addEventListener('click', function (e) {
      if (e.target.hasAttribute('data-zu')) schliessen();
    });
    addEventListener('keydown', function (e) {
      if (e.key === 'Escape') schliessen();
    });

    // Warenkorb-Knopf in die Kopfzeile
    var nav = document.querySelector('header.site nav');
    if (nav) {
      var b = document.createElement('button');
      b.className = 'cartbtn';
      b.type = 'button';
      /* Der zugängliche Name muss den sichtbaren Text ('Warenkorb') ENTHALTEN,
         sonst meldet Lighthouse label-content-name-mismatch — und Sprachsteuerung
         ('klicke Warenkorb') findet den Knopf nicht. 'öffnen' als Zusatz ist ok,
         weil der Name mit dem sichtbaren Wort BEGINNT. */
      b.setAttribute('aria-label', 'Warenkorb öffnen');
      /* Symbol + Wort. Auf schmalen Handys blendet die CSS-Regel .cartlabel aus
         und es bleibt das Symbol — sonst schiebt der Knopf die Kopfzeile aus dem
         Bild. Deshalb steht das Symbol IMMER da, damit der Knopf ohne Wort noch
         als Warenkorb erkennbar ist. Bewusst ein anderer Beutel als die
         Bildmarke links (die hat Fächer), sonst sähe es aus wie zweimal Logo. */
      b.innerHTML =
        '<svg class="carticon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>' +
        /* aria-hidden am Zähler (ergänzt 06.08.2026): Sichtbar stand
           „Warenkorb 0", der zugängliche Name sagte „Warenkorb öffnen" —
           die 0 fehlte im Namen (Lighthouse: label-content-name-mismatch,
           Sprachsteuerung „klicke Warenkorb 0" fände nichts). Der Zähler ist
           für Screenreader ohnehin sinnlos ohne Kontext; die Artikelzahl
           kommt stattdessen in zeichnen() dynamisch ins aria-label. */
        '<span class="cartlabel">Warenkorb</span> <span class="cartcount" aria-hidden="true">0</span>';
      b.addEventListener('click', oeffnen);
      nav.appendChild(b);
      badge = b.querySelector('.cartcount');
    }
  }

  function zeichnen() {
    if (!liste) return;
    var items = lesen();
    if (badge) {
      badge.textContent = anzahl();
      badge.classList.toggle('leer', anzahl() === 0);
      /* Artikelzahl für Screenreader ins aria-label — der sichtbare Zähler
         ist aria-hidden (siehe aufbauen()). */
      var kb = badge.closest ? badge.closest('.cartbtn') : null;
      if (kb) kb.setAttribute('aria-label', 'Warenkorb öffnen, ' + anzahl() + ' Artikel');
    }
    if (!items.length) {
      /* Der leere Warenkorb war eine Sackgasse: drei Wörter, kein Weg zurück
         außer dem Schließkreuz — also derselben Geste, mit der man abbricht.
         Der Warenkorb-Knopf oben rechts ist der auffälligste Knopf der Kopfzeile
         und wird deshalb auch aus Neugier angetippt. Jetzt stehen dort alle
         Produkte als Einstieg. Die Liste kommt aus PRODUKTE, kann also nie
         auseinanderdriften. */
      var alle = Object.keys(PRODUKTE).map(function (v) {
        return '<li><a href="' + PRODUKTE[v].url + '">' + PRODUKTE[v].name +
               '<span>' + euro(PRODUKTE[v].preis) + '</span></a></li>';
      }).join('');
      liste.innerHTML =
        '<div class="cartleer">' +
          '<p><strong>Noch nichts drin.</strong></p>' +
          '<p>Was du hineinlegst, bleibt gespeichert — und ist noch da, wenn du die Seite später wieder öffnest.</p>' +
          '<ul class="cartleer-links">' + alle + '</ul>' +
        '</div>';
      fuss.innerHTML = '<button type="button" class="btn cartweiter-gross" data-zu>Weiter einkaufen</button>';
      return;
    }
    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      return '<div class="cartitem">' +
        /* Kein loading="lazy" hier — getestet und verworfen: Die Schublade fährt
           von rechts ein, der Browser hält das Bild dabei für „außerhalb des
           Bildes" und lädt es nicht. Ergebnis waren leere Kästen im Warenkorb,
           also ausgerechnet im letzten Schritt vor der Kasse. Es sind ohnehin
           nur ein paar 62-px-Bilder, die meist schon im Zwischenspeicher liegen.
           <picture>, damit hier dieselbe WebP-Datei benutzt wird wie auf der
           Produktseite — sonst lädt der Warenkorb das JPEG als zweite Kopie. */
        '<picture>' +
          '<source srcset="' + bildFuer(it.v, it.c).replace(/\.jpe?g$/i, '.webp') + '" type="image/webp">' +
          '<img src="' + bildFuer(it.v, it.c) + '" alt="">' +
        '</picture>' +
        '<div class="ci-txt"><a href="' + p.url + '">' + p.name + '</a>' +
          (it.c ? '<span class="ci-var">Farbe: ' + it.c + '</span>' : '') +
          /* Zeilensumme ergänzt 25.07.: Bei Menge 3 stand hier nur der
             Einzelpreis. Wer nachrechnen wollte, warum die Zwischensumme so
             hoch ist, musste selbst multiplizieren — im letzten Schritt vor
             der Kasse ist das genau die falsche Denkarbeit. */
          '<span class="ci-pr">' + (it.q > 1
              ? euro(p.preis * it.q) + ' <em>' + it.q + ' × ' + euro(p.preis) + '</em>'
              : euro(p.preis)) + '</span>' +
          /* „Entfernen" gehört in DIESE Spalte, nicht zur Mengenspalte.
             ⚠️ Erst dort einsortiert und wieder verschoben: .cartitem ist ein
             Grid mit `62px 1fr auto`. Die dritte Spalte wächst mit ihrem Inhalt —
             mit „Entfernen" darin wurde sie 193 px breit, für den Produktnamen
             blieben 77 px, und der brach buchstabenweise um. Im Screenshot
             gesehen, nicht überlegt.
             Vorher ging Entfernen nur, indem man das Minus so oft drückte, bis
             die Menge unter 1 fiel — bei 5 Stück fünfmal, ohne jeden Hinweis. */
          '<button type="button" class="ci-weg" data-weg="' + idx + '" aria-label="' +
            p.name + ' entfernen">Entfernen</button>' +
        '</div>' +
        '<div class="ci-qty">' +
          '<button type="button" data-m="' + idx + '" data-d="-1" aria-label="Menge verringern">−</button>' +
          '<span>' + it.q + '</span>' +
          '<button type="button" data-m="' + idx + '" data-d="1" aria-label="Menge erhöhen">+</button>' +
        '</div></div>';
    }).join('');
    liste.querySelectorAll('button[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        menge(parseInt(b.dataset.m, 10), parseInt(b.dataset.d, 10));
      });
    });
    liste.querySelectorAll('button[data-weg]').forEach(function (b) {
      b.addEventListener('click', function () {
        var items2 = lesen();
        items2.splice(parseInt(b.dataset.weg, 10), 1);
        schreiben(items2);
      });
    });
    /* Hinweis aus dem Ordvik-Stand hier entfernt (06.08.2026): Er nannte die
       Beschaffungsstruktur beim Namen und wurde mit ausgeliefert. Interne
       Vermerke gehoeren nicht in public/ -- die Datei geht 1:1 ins Netz. */
    /* Rabatt hier sichtbar machen, nicht erst im Checkout. Wer den Abzug erst
       zwei Schritte später sieht, hat vorher womöglich schon abgebrochen. */
    var r = rabatt();
    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      (r ? '<div class="cartsum cartrabatt"><span>' + r.text + '</span><strong>−&nbsp;' + euro(r.betrag) + '</strong></div>' +
           '<div class="cartsum cartgesamt"><span>Gesamt</span><strong>' + euro(summe() - r.betrag) + '</strong></div>' : '') +
      '<p class="cartnote">Endpreis · kostenloser Versand · Lieferung in 3 bis 4 Wochen · 14 Tage Widerruf</p>' +
      '<button class="btn cartgo">Zur Kasse <span class="arw" aria-hidden="true"></span></button>' +
      /* Zahlungsarten gehören HIER hin, nicht nur auf die Produktseite. Die Frage
         „kann ich damit überhaupt bezahlen" entsteht im letzten Schritt. */
      '<div class="cartpays"><span>PayPal</span><span>Klarna</span><span>Visa</span>' +
        '<span>Mastercard</span><span>Apple&nbsp;Pay</span></div>' +
      /* Der Kunde verlässt beim Klick die Domain. Vorher stand dazu nur
         „Bezahlt wird sicher über Shopify." in 0,78 rem — die fremde Adresse in
         der Leiste kam dann unangekündigt. Wer sie nicht erwartet, bricht ab. */
      '<p class="cartnote small">' + (r ? 'Der Rabatt wird an der Kasse automatisch abgezogen. ' : '') +
        'Adresse und Bezahlung laufen über die gesicherte Fokuwa-Kasse auf ' +
        '<b>w1yc0q-6q.myshopify.com</b> — auf Deutsch, verschlüsselt, dieselben Preise.</p>' +
      '<button type="button" class="cartweiter" data-zu>Weiter einkaufen</button>';
    fuss.querySelector('.cartgo').addEventListener('click', function () { zurKasse(this); });
  }

  /* Fokus-Führung. Vorher blieb der Tastaturfokus beim Öffnen irgendwo auf der
     Seite hinter der Schublade stehen — man musste sich blind hineintabben.
     Jetzt springt er auf das Schließkreuz (der erste sinnvolle Halt) und kehrt
     beim Schließen dorthin zurück, wo er war. Die geschlossene Schublade ist
     zusätzlich per visibility:hidden aus der Tab-Reihenfolge (brand.css). */
  var fokusVorher = null;

  function oeffnen() {
    if (!wrap) return;
    fokusVorher = document.activeElement;
    wrap.classList.add('offen');
    document.body.style.overflow = 'hidden';
    var x = wrap.querySelector('.cartx');
    if (x) setTimeout(function () { try { x.focus(); } catch (e) {} }, 60);
  }

  function schliessen() {
    if (!wrap) return;
    wrap.classList.remove('offen');
    document.body.style.overflow = '';
    if (fokusVorher && document.contains(fokusVorher)) {
      try { fokusVorher.focus(); } catch (e) {}
    }
    fokusVorher = null;
  }

  function start() {
    aufbauen();
    zeichnen();
    // Buttons mit data-cart-add übernehmen den Klick
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      hinzufuegen(
        b.getAttribute('data-cart-add'),
        b.getAttribute('data-cart-farbe') || '',
        b.getAttribute('data-cart-menge') || 1
      );
    });
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();

  window.FokuwaCart = { add: hinzufuegen, open: oeffnen, count: anzahl };
})();
