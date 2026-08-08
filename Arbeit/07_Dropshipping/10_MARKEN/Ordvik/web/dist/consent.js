/* Ordvik – DSGVO-Cookie-Consent + Marketing-Pixel (Meta/TikTok)
   Pixel laden ERST nach "Alles akzeptieren". Platzhalter-IDs unten ersetzen,
   sobald ein Meta-/TikTok-Pixel existiert. Für echte Kauf-Conversions zusätzlich
   den Pixel im Shopify-Store einbinden (Kundenereignisse / Vertriebskanal). */
(function(){
  /* Meta-Pixel — am 30.07.2026 NEU angelegt und hier ersetzt.
   *
   * NEU:  2475060593004232  Datensatz "Ordvik", Portfolio "bnjmn.business0"
   *                         (Business-ID 1760415518470831), Konto Benjamin Zaenker
   * ALT:  1695156551761856  TOT — nicht mehr verwenden.
   *
   * Warum die alte ID tot war: Sie entstand am 15.07. unter einem ANDEREN
   * Facebook-Konto, das damals frisch erstellt war. Mit dem heutigen, seit Jahren
   * bestehenden Konto war der Datensatz nicht erreichbar (Direktaufruf leitete weg,
   * das Werbekonto meldete "Keine Datenquellen"). Ein Pixel in einem fremden oder
   * gesperrten Konto ist wertlos: die Events sind nicht nutzbar und das Asset laesst
   * sich nicht herausuebertragen.
   *
   * ⚠️ Falle beim Anlegen, die eine Stunde gekostet hat: Ein Datensatz braucht ein
   * BUSINESS-PORTFOLIO als Eigentuemer. Im Events Manager mit ?act=<Werbekonto>
   * schluckt Meta den "Weiter"-Klick OHNE Fehlermeldung. Es geht nur mit
   *   business.facebook.com/events_manager2/list?business_id=<Portfolio-ID>
   * Das Konto war NICHT gesperrt — der Business-Support meldete ausdruecklich
   * "Keine Konto- oder Assetprobleme". Es war allein der falsche Kontext.
   *
   * Stand: "Dein Datensatz hat noch keine Aktivitaeten erhalten" — normal, es fehlt
   * nur der Deploy. Danach im Events Manager unter "Events testen" gegenpruefen.
   * Kauf-Conversions im Checkout brauchen zusaetzlich den Shopify-Vertriebskanal
   * "Facebook & Instagram" (installiert, aber noch nicht fertig konfiguriert). */
  var META='2475060593004232', TIKTOK='TIKTOK_PIXEL_ID', KEY='cc_consent';
  /* Auf die EIGENE Datenschutzerklärung zeigen, nicht auf die Shopify-Auto-Policy.
     Nur hier stehen Meta-Pixel, Klaviyo und Cloudflare beschrieben — genau die
     Dienste, über die der Kunde hier gerade entscheiden soll. Die Shopify-Seite
     erwähnt den Meta-Pixel nicht und liegt zudem auf einer fremden Domain, die
     bis zum Launch passwortgeschützt sein kann: Die nach § 25 Abs. 1 TDDDG und
     Art. 13 DSGVO geschuldete Information VOR der Einwilligung liefe ins Leere.

     🔴 UND DER SLASH IST DER GANZE PUNKT. Bis zum 06.08.2026 stand hier
     `datenschutz.html` — relativ. Auf `/ratgeber/kofferpacken-checkliste`
     löste der Browser das zu `/ratgeber/datenschutz.html` auf: 404. Live
     nachgemessen. Damit war genau der Fehler wieder da, den die
     Launch-Prüfung bei Kelnora gefunden hatte — die vor der Einwilligung
     geschuldete Information lief ins Leere, nur diesmal nicht auf einer
     fremden Domain, sondern im eigenen Unterordner.
     ⛔ Nie ohne führenden Slash und nie mit `.html` — Astro liefert
     `/datenschutz`. */
  var PRIVACY='/datenschutz';
  var bar=document.createElement('div');
  bar.className='cookiebar'; bar.style.display='none';
  /* Text-Audit 06.08.: Emoji raus (Markenton), fehlendes Leerzeichen nach
     </strong> ergänzt, und ehrlich benannt, wofür die Einwilligung ist —
     dahinter stecken Werbe-Pixel, kein „angenehmerer Einkauf". */
  bar.innerHTML='<div class="cc-txt"><strong>Kurz zu Cookies</strong> Wir verwenden Cookies, um dir passende Angebote zu zeigen und ihre Wirkung zu messen. Du entscheidest – und kannst das jederzeit ändern. Mehr in der <a href="'+PRIVACY+'" target="_blank" rel="noopener">Datenschutzerklärung</a>.</div><div class="cc-btns"><button type="button" class="cc-no">Ablehnen</button><button type="button" class="cc-yes">Alles akzeptieren</button></div>';
  document.body.appendChild(bar);
  function pixels(){
    if(META.indexOf('META_')<0){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',META);fbq('track','PageView');}
    if(TIKTOK.indexOf('TIKTOK_')<0){!function(w,d,t){w.TiktokAnalyticsObject=t;var q=w[t]=w[t]||[];q.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","grantConsent"];q.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<q.methods.length;i++)q.setAndDefer(q,q.methods[i]);q.load=function(e){var r="https://analytics.tiktok.com/i18n/pixel/events.js";q._i=q._i||{};q._i[e]=[];q._i[e]._u=r;q._t=q._t||{};q._t[e]=+new Date;var s=d.createElement("script");s.type="text/javascript";s.async=!0;s.src=r+"?sdkid="+e+"&lib="+t;var f=d.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f)};q.load(TIKTOK);q.page()}(window,document,'ttq');}
    document.querySelectorAll('a[href*="/cart/"]').forEach(function(a){a.addEventListener('click',function(){if(window.fbq)fbq('track','InitiateCheckout');if(window.ttq)ttq.track('InitiateCheckout');});});
  }
  var c=null;try{c=localStorage.getItem(KEY)}catch(e){}
  if(c==='yes')pixels();else if(c!=='no')bar.style.display='flex';
  bar.querySelector('.cc-yes').onclick=function(){try{localStorage.setItem(KEY,'yes')}catch(e){}bar.style.display='none';pixels();};
  bar.querySelector('.cc-no').onclick=function(){try{localStorage.setItem(KEY,'no')}catch(e){}bar.style.display='none';};
})();
