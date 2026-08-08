/* Kelnora — Warenkorb auf der eigenen Seite
 * Portiert von Ordvik am 03.08.2026. Die Kommentare aus Ordvik sind absichtlich
 * mitgekommen: Jeder von ihnen steht für einen Fehler, der dort schon einmal
 * live war.
 *
 * Der Kunde sammelt hier, sieht Positionen und Summe, und wird ERST zum
 * Bezahlen zu Shopify geschickt. Der Warenkorb liegt in localStorage.
 *
 * WICHTIG — warum die Weiterleitung so gebaut ist:
 * Vier der fünf Produkte haben Farbe bzw. Größe NICHT als echte Shopify-Variante,
 * sondern als Warenkorb-Eigenschaft (properties[Farbe] / properties[Größe]).
 * Shopifys kurzer Sammel-Link (/cart/id:menge,id:menge) kann solche Eigenschaften
 * NICHT übertragen — die Auswahl ginge verloren. Deshalb ketten wir stattdessen
 * /cart/add-Aufrufe über `return_to` aneinander: Artikel 1 wird gelegt und leitet
 * auf Artikel 2 weiter, … der letzte leitet auf /checkout.
 *
 * UNTERSCHIED ZU ORDVIK — hier gibt es ZWEI Varianten-Architekturen:
 *   a) Blanket Hoodie: fünf ECHTE Shopify-Varianten, die Farbe steckt in der ID.
 *      Kein properties-Anhang nötig, die Farbe steht fest an der Variante.
 *   b) die vier übrigen Produkte: je EINE Variante, Auswahl als Eigenschaft.
 *      Das Feld heißt je nach Produkt „Farbe" ODER „Größe" — deshalb steht der
 *      Feldname unten in PRODUKTE und wird nicht wie bei Ordvik fest verdrahtet.
 *   Warum überhaupt so: Beim Anlegen über die Oberfläche erzwingen zwei
 *   AliExpress-Achsen (Farbe + Größe) ein Varianten-Mapping, das weder per
 *   Automation noch in DSers sauber durchläuft. Steht in 00_FAKTEN.md § 2.
 */

/* ---------------------------------------------------------------------------
   hauptbildSetzen(pfad) — tauscht das große Produktbild auf einer Produktseite.

   Warum das eine eigene Funktion sein muss: Die Bilder liegen seit dem
   WebP-Umbau vom 03.08.2026 in einem <picture>-Element. Darin hat die <source>
   Vorrang vor dem <img> — ein simples `img.src = …` ist also WIRKUNGSLOS, das
   alte Bild bleibt stehen.
   ⚠️ Genau das war auf allen fünf Kelnora-Produktseiten der Fall: Der Klick auf
   ein Vorschaubild hat sichtbar nichts getan. Der Fehler war unsichtbar, weil
   das JPEG-Fallback im Code korrekt gesetzt wurde — nur zeigte der Browser es
   nie an, solange er WebP kann.

   Der WebP-Pfad wird aus dem JPEG-Pfad abgeleitet. So bleibt der Bildpfad an
   genau einer Stelle gepflegt.
   Global (nicht in der Kapselung unten), weil die Picker-Skripte in den
   Produktseiten sie aufrufen.
--------------------------------------------------------------------------- */
function hauptbildSetzen(pfad) {
  if (!pfad) return;
  var img = document.getElementById('mainimg');
  var src = document.getElementById('mainsrc');
  if (img) img.src = pfad;
  if (src) src.srcset = pfad.replace(/\.jpe?g$/i, '.webp');
}

(function () {
  'use strict';

  var SHOP = 'https://pnucva-jn.myshopify.com';
  var KEY = 'kelnora_cart_v1';

  /* ⛔ Der Handle bleibt `pnucva-jn`, auch wenn der Store im Admin anders heißt.
     Eine Umbenennung bricht jeden Kauf-Link. Steht als Verbot 1 in CLAUDE.md. */

  /* Schlüssel ist immer die VARIANTEN-ID, nie die Produkt-ID.
     `feld`  = Name der Warenkorb-Eigenschaft (nur Architektur b)
     `farbe` = feste Farbe einer echten Variante (nur Architektur a)
     Preise sind Endpreise (§ 19 UStG, keine MwSt-Ausweisung).
     ⚠️ Preisänderung IMMER auch hier eintragen — sonst filtert lesen() das
     Produkt still aus dem Warenkorb und der Kunde verliert seine Auswahl. */
  var PRODUKTE = {
    /* a) Blanket Hoodie — fünf echte Varianten, alle 44,95 € */
    '57701949669720': { name: 'Blanket Hoodie', farbe: 'Braun',    preis: 44.95, bild: '/img/index-2.jpg', url: '/blanket-hoodie.html' },
    '57701949571416': { name: 'Blanket Hoodie', farbe: 'Schwarz',  preis: 44.95, bild: '/img/index-2.jpg', url: '/blanket-hoodie.html' },
    '57701949538648': { name: 'Blanket Hoodie', farbe: 'Navy',     preis: 44.95, bild: '/img/index-2.jpg', url: '/blanket-hoodie.html' },
    '57701949604184': { name: 'Blanket Hoodie', farbe: 'Grau',     preis: 44.95, bild: '/img/index-2.jpg', url: '/blanket-hoodie.html' },
    '57701949636952': { name: 'Blanket Hoodie', farbe: 'Weinrot',  preis: 44.95, bild: '/img/index-2.jpg', url: '/blanket-hoodie.html' },
    /* b) je eine Variante, Auswahl als Eigenschaft */
    '57708830032216': { name: 'Cloud-Hausschuhe',           feld: 'Größe', preis: 34.95, bild: '/img/index-3.jpg', url: '/hausschuhe.html' },
    '57708978536792': { name: 'Winterhaut Thermo-Leggings', feld: 'Farbe', preis: 24.95, bild: '/img/index-4.jpg', url: '/thermo-leggings.html' },
    '57709022642520': { name: 'Feierabend Plüsch-Pyjama',   feld: 'Farbe', preis: 49.95, bild: '/img/index-5.jpg', url: '/pluesch-pyjama.html' },
    '57709026279768': { name: 'Streiflicht Satin-Pyjama',   feld: 'Größe', preis: 39.95, bild: '/img/index-6.jpg', url: '/satin-pyjama.html' }
  };

  /* Bild je Auswahl. Bei Ordvik hängt hier für jede Farbe ein eigenes Foto.
     Kelnora hat das noch NICHT: In website/img/ liegt je Produkt genau ein
     Hauptbild, alle fünf Hoodie-Farben zeigen dasselbe braune Modellfoto.
     Solange das so ist, bleibt die Tabelle leer und bildFuer() fällt auf das
     Standardbild zurück — das ist ehrlicher als ein falsches Farbfoto.
     ⚠️ Sobald eigene Produktfotos da sind: hier UND im Picker der Produktseite
     ergänzen, sonst driften die beiden Stellen auseinander. */
  var FARBBILD = {};

  function bildFuer(variante, wahl) {
    var f = FARBBILD[variante];
    if (f && wahl && f[wahl]) return f[wahl];
    return PRODUKTE[variante].bild;
  }

  /* Beschriftung einer Position: „Farbe: Navy" bzw. „Größe: 42/43".
     Bei den echten Hoodie-Varianten steckt die Farbe in der ID, nicht in der
     Auswahl — sonst stünde im Warenkorb fünfmal „Blanket Hoodie" ohne Hinweis,
     welche Farbe der Kunde eigentlich angeklickt hat. */
  function auswahlText(variante, wahl) {
    var p = PRODUKTE[variante];
    if (p.farbe) return 'Farbe: ' + p.farbe;
    if (p.feld && wahl) return p.feld + ': ' + wahl;
    return '';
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

  /* ---------------------------------------------------------------------
     Rabatt

     KUSCHELDUO ist laut 00_FAKTEN.md § 4 ein BESTELLRABATT von 10,00 € ab
     Mindestartikelmenge 2 — er zählt also über den ganzen Warenkorb, nicht pro
     Produkt (anders als Ordviks BUNDLE20). 2× Hoodie kostet damit 79,90 € statt
     89,90 €, und genau das verspricht der „Kuschel-Duo"-Knopf auf der
     Produktseite bereits. Der Warenkorb muss dieselbe Zahl zeigen, sonst
     widerspricht sich die Seite im letzten Schritt vor der Kasse.

     Warum die Zählung über den ganzen Korb geht und nicht pro Produkt: So ist
     der Rabatt in Shopify konfiguriert. Zählten wir pro Produkt, bekäme
     1× Hoodie + 1× Hausschuh hier „kein Rabatt" angezeigt, obwohl Shopify ihn
     an der Kasse gewährt — der Kunde springt mit der falschen Zahl im Kopf ab.
     Bei Ordvik ist genau dieser Fehler am 25.07. aufgefallen.

     🔴 UNGEPRÜFT: Der Code stammt aus der Mysvik-Zeit desselben Stores und ist
     seit dem 13.07.2026 dokumentiert, aber nie am Live-System nachgesehen
     worden (Store passwortgeschützt, kein Shopify-Connector). Sollte er nicht
     mehr existieren, zahlt der Kunde 10 € mehr als hier angezeigt.
     ➡️ Vor dem Livegang im Admin prüfen. Falls tot: RABATT auf null setzen —
     UND den „Kuschel-Duo"-Knopf in blanket-hoodie.html entfernen. Beide Stellen,
     sonst bleibt das Versprechen auf der Seite stehen.

     ⚠️ Zweiter offener Punkt: Für die Thermo-Leggings ist zusätzlich ein
     AUTOMATISCHER Rabatt „Winter-Duo" dokumentiert (1 kaufen, 1 zu 40 %).
     Shopify kombiniert automatische Rabatte und Rabattcodes standardmäßig
     NICHT. Die Beträge liegen mit 9,98 € und 10,00 € praktisch gleichauf, der
     Kunde sieht also in beiden Fällen ungefähr das Erwartete — aber welcher der
     beiden greift, ist ungeprüft.
  --------------------------------------------------------------------- */
  function rabatt() {
    if (anzahl() < 2) return null;
    var betrag = 10.00;
    // Nie mehr abziehen als der Warenkorb wert ist (Schutz vor Negativsummen,
    // falls je ein Produkt unter 10 € dazukommt).
    if (betrag > summe()) betrag = summe();
    return { code: 'KUSCHELDUO', betrag: betrag, text: 'Kuschel-Duo · ab 2 Artikeln' };
  }

  function hinzufuegen(variante, wahl, menge_) {
    if (!PRODUKTE[variante]) return;
    var n = parseInt(menge_, 10);
    if (!(n > 0)) n = 1;
    var items = lesen();
    // gleiche Variante + gleiche Auswahl = eine Position, Menge erhöhen
    var vorhanden = items.filter(function (i) {
      return i.v === variante && (i.c || '') === (wahl || '');
    })[0];
    if (vorhanden) vorhanden.q += n;
    else items.push({ v: variante, q: n, c: wahl || '' });
    schreiben(items);
    oeffnen();
  }

  function menge(index, delta) {
    var items = lesen();
    if (!items[index]) return;
    items[index].q += delta;
    if (items[index].q < 1) items.splice(index, 1);
    schreiben(items);
  }

  /* Kette aus /cart/add-Aufrufen bauen, damit Farbe und Größe erhalten bleiben.
     Von hinten nach vorne: der letzte Artikel leitet auf /checkout.

     ⚠️ WICHTIG — der Aufruf beginnt mit /cart/clear:
     /cart/add LEGT DAZU, es ersetzt nicht. Der Shopify-Warenkorb überlebt in
     einem Cookie. Ohne das Leeren summiert sich alles: Kunde legt etwas rein,
     geht zurück, klickt nochmal „Zur Kasse" → derselbe Artikel liegt doppelt bei
     Shopify und lässt sich im Checkout kaum wieder entfernen. Bei Ordvik live
     reproduziert: 69,90 € statt 34,95 €.
     ⛔ Genau dieser Fehler stand bis heute auf vier Kelnora-Produktseiten: Sie
     verlinkten direkt auf /cart/add?… ohne vorheriges /cart/clear.
     Unser localStorage-Warenkorb ist die einzige Wahrheit; der Shopify-Korb wird
     bei jedem Kassengang frisch daraus aufgebaut. */
  function kasseUrl() {
    var items = lesen();
    if (!items.length) return null;
    var r = rabatt();
    var ziel = '/checkout' + (r ? '?discount=' + r.code : '');
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      var p = PRODUKTE[it.v];
      var u = '/cart/add?id=' + encodeURIComponent(it.v) + '&quantity=' + it.q;
      /* Nur Architektur b hängt eine Eigenschaft an. Der Feldname wird
         mitkodiert — „Größe" enthält Umlaut und ß; roh übertragen kommt die
         Auswahl im Checkout falsch oder gar nicht an. */
      if (p.feld && it.c) {
        u += '&properties%5B' + encodeURIComponent(p.feld) + '%5D=' + encodeURIComponent(it.c);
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
      b.setAttribute('aria-label', 'Warenkorb öffnen');
      /* Symbol + Wort. Auf schmalen Handys blendet die CSS-Regel .cartlabel aus
         und es bleibt das Symbol — sonst schiebt der Knopf die Kopfzeile aus dem
         Bild. Deshalb steht das Symbol IMMER da, damit der Knopf ohne Wort noch
         als Warenkorb erkennbar ist. */
      b.innerHTML =
        '<svg class="carticon" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>' +
        '<span class="cartlabel">Warenkorb</span> <span class="cartcount">0</span>';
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
    }
    if (!items.length) {
      /* Der leere Warenkorb darf keine Sackgasse sein: Der Warenkorb-Knopf oben
         rechts wird auch aus Neugier angetippt, und dann stünde dort nichts
         außer dem Schließkreuz — also derselben Geste, mit der man abbricht.
         Die Liste kommt aus PRODUKTE und kann deshalb nie auseinanderdriften.
         Ein Eintrag je PRODUKT, nicht je Variante — sonst stünde der Blanket
         Hoodie fünfmal untereinander. */
      var gesehen = {}, alle = '';
      Object.keys(PRODUKTE).forEach(function (v) {
        var p = PRODUKTE[v];
        if (gesehen[p.name]) return;
        gesehen[p.name] = 1;
        alle += '<li><a href="' + p.url + '">' + p.name +
                '<span>' + euro(p.preis) + '</span></a></li>';
      });
      liste.innerHTML =
        '<div class="cartleer">' +
          '<p><strong>Noch nichts drin.</strong></p>' +
          '<p>Was du hineinlegst, bleibt gespeichert — auch wenn du die Seite später wieder öffnest.</p>' +
          '<ul class="cartleer-links">' + alle + '</ul>' +
        '</div>';
      fuss.innerHTML = '<button type="button" class="btn cartweiter-gross" data-zu>Weiter einkaufen</button>';
      return;
    }
    liste.innerHTML = items.map(function (it, idx) {
      var p = PRODUKTE[it.v];
      var txt = auswahlText(it.v, it.c);
      return '<div class="cartitem">' +
        /* Kein loading="lazy" hier — bei Ordvik getestet und verworfen: Die
           Schublade fährt von rechts ein, der Browser hält das Bild dabei für
           „außerhalb des Bildes" und lädt es nicht. Ergebnis waren leere Kästen
           im Warenkorb, also ausgerechnet im letzten Schritt vor der Kasse.
           <picture>, damit hier dieselbe WebP-Datei benutzt wird wie auf der
           Produktseite — sonst lädt der Warenkorb das JPEG als zweite Kopie. */
        '<picture>' +
          '<source srcset="' + bildFuer(it.v, it.c).replace(/\.jpe?g$/i, '.webp') + '" type="image/webp">' +
          '<img src="' + bildFuer(it.v, it.c) + '" alt="">' +
        '</picture>' +
        '<div class="ci-txt"><a href="' + p.url + '">' + p.name + '</a>' +
          (txt ? '<span class="ci-var">' + txt + '</span>' : '') +
          /* Zeilensumme: Bei Menge 3 stünde sonst nur der Einzelpreis. Wer
             nachrechnen will, warum die Zwischensumme so hoch ist, müsste selbst
             multiplizieren — im letzten Schritt vor der Kasse ist das genau die
             falsche Denkarbeit. */
          '<span class="ci-pr">' + (it.q > 1
              ? euro(p.preis * it.q) + ' <em>' + it.q + ' × ' + euro(p.preis) + '</em>'
              : euro(p.preis)) + '</span>' +
          /* „Entfernen" gehört in DIESE Spalte, nicht zur Mengenspalte:
             .cartitem ist ein Grid mit `62px 1fr auto`, und die dritte Spalte
             wächst mit ihrem Inhalt — mit „Entfernen" darin bliebe für den
             Produktnamen zu wenig übrig. Ohne den Knopf ginge Entfernen nur,
             indem man das Minus so oft drückt, bis die Menge unter 1 fällt. */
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
    /* Rabatt hier sichtbar machen, nicht erst im Checkout. Wer den Abzug erst
       zwei Schritte später sieht, hat vorher womöglich schon abgebrochen. */
    var r = rabatt();
    fuss.innerHTML =
      '<div class="cartsum"><span>Zwischensumme</span><strong>' + euro(summe()) + '</strong></div>' +
      (r ? '<div class="cartsum cartrabatt"><span>' + r.text + '</span><strong>−&nbsp;' + euro(r.betrag) + '</strong></div>' +
           '<div class="cartsum cartgesamt"><span>Gesamt</span><strong>' + euro(summe() - r.betrag) + '</strong></div>' : '') +
      '<p class="cartnote">Endpreis · kostenloser Versand · Lieferung in 10–15 Werktagen · 14 Tage Widerruf</p>' +
      '<button class="btn cartgo">Zur Kasse <span class="arw" aria-hidden="true"></span></button>' +
      /* Zahlungsarten gehören HIER hin, nicht nur auf die Produktseite. Die Frage
         „kann ich damit überhaupt bezahlen" entsteht im letzten Schritt. */
      '<div class="cartpays"><span>PayPal</span><span>Klarna</span><span>Visa</span>' +
        '<span>Mastercard</span><span>Apple&nbsp;Pay</span></div>' +
      /* Der Kunde verlässt beim Klick die Domain. Ohne Ankündigung kommt die
         fremde Adresse in der Leiste überraschend — wer sie nicht erwartet,
         bricht ab. */
      '<p class="cartnote small">' + (r ? 'Der Rabatt wird an der Kasse automatisch abgezogen. ' : '') +
        'Adresse und Bezahlung laufen über die gesicherte Kelnora-Kasse auf ' +
        '<b>pnucva-jn.myshopify.com</b> — auf Deutsch, verschlüsselt, dieselben Preise.</p>' +
      '<button type="button" class="cartweiter" data-zu>Weiter einkaufen</button>';
    fuss.querySelector('.cartgo').addEventListener('click', function () { zurKasse(this); });
  }

  /* Fokus-Führung. Ohne sie bliebe der Tastaturfokus beim Öffnen irgendwo auf
     der Seite hinter der Schublade stehen — man müsste sich blind hineintabben.
     Jetzt springt er auf das Schließkreuz und kehrt beim Schließen dorthin
     zurück, wo er war. Die geschlossene Schublade ist zusätzlich per
     visibility:hidden aus der Tab-Reihenfolge (brand.css). */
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

  /* Kunde tippt „In den Warenkorb", ohne Größe oder Farbe gewählt zu haben.

     Bis zum 03.08.2026 war der Knopf in diesem Fall AUSGEGRAUT und nicht klickbar
     (`.btn.soon` mit `pointer-events:none`). Das ist der teuerste Zustand, den ein
     Kaufknopf haben kann: Ein grauer Knopf mit der Aufschrift „Bitte Größe wählen"
     liest sich wie „nicht verfügbar", nicht wie „mach noch einen Schritt" — und in
     der festen Kaufleiste am Handy ist er das Erste, was man sieht.

     Jetzt ist der Knopf immer aktiv. Wer ohne Auswahl tippt, wird zur Auswahl
     GEFÜHRT statt abgewiesen: Die Seite springt zum Picker und blinkt ihn kurz an.
     Der Kunde behält seine Absicht, er bekommt nur den fehlenden Schritt gezeigt. */
  function auswahlAnstossen(btn) {
    /* `.sizepick` trägt bei allen vier Produktseiten den Picker — die IDs heißen
       unterschiedlich (`#sizepick` bzw. `#pick`), die Klasse ist die verlässliche. */
    var pick = document.querySelector('.sizepick');
    if (!pick) return;
    try { pick.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { pick.scrollIntoView(); }
    pick.classList.remove('blitz');
    void pick.offsetWidth;              // Neustart der Animation erzwingen
    pick.classList.add('blitz');
    /* Tastaturnutzer landen sonst nirgends — der Fokus muss mitwandern. */
    var erste = pick.querySelector('button');
    if (erste) setTimeout(function () { try { erste.focus({ preventScroll: true }); } catch (e) {} }, 320);
    var hinweis = document.querySelector('.sizehint');
    if (hinweis) hinweis.classList.add('fehlt');
  }

  function start() {
    aufbauen();
    zeichnen();
    // Buttons mit data-cart-add übernehmen den Klick
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-cart-add]') : null;
      if (!b) return;
      e.preventDefault();
      var variante = b.getAttribute('data-cart-add');
      var wahl = b.getAttribute('data-cart-wahl') || '';
      var p = PRODUKTE[variante];
      /* Nur Produkte mit `feld` brauchen eine Auswahl. Der Blanket Hoodie hat echte
         Varianten — dort ist immer eine Farbe vorausgewählt, er darf sofort in den
         Korb. Ohne diese Unterscheidung würde er hier fälschlich abgefangen. */
      if (p && p.feld && !wahl) { auswahlAnstossen(b); return; }
      hinzufuegen(variante, wahl, b.getAttribute('data-cart-menge') || 1);
    });
  }

  if (document.readyState === 'loading') addEventListener('DOMContentLoaded', start);
  else start();

  /* `kasseUrl` ist absichtlich mit exportiert: Die Kodierungsebenen der
     Weiterleitungskette lassen sich sonst nicht prüfen, ohne den Kauf wirklich
     auszulösen. In der Konsole `KelnoraCart.kasseUrl()` aufrufen und die Kette
     lesen — das ist der einzige Weg, sie zu testen, solange der Store
     passwortgeschützt ist. Ändert am Verhalten der Seite nichts. */
  window.KelnoraCart = { add: hinzufuegen, open: oeffnen, count: anzahl, kasseUrl: kasseUrl, zeichnen: zeichnen };
})();
