/* Sipra – DSGVO-Cookie-Consent + Marketing-Pixel (Meta/TikTok)
   1:1 nach dem Ordvik-Muster (31.07.2026). Pixel laden ERST nach
   "Alles akzeptieren". Solange eine ID ein Platzhalter ist, lädt genau dieser
   eine Dienst gar nichts — auch nicht nach Zustimmung. Absicht, kein Fehler.

   Meta-Pixel: Datensatz "Sipra" 2118518402433213, Events Manager,
   angelegt 24.07.2026. TikTok fehlt noch (Werbekonto steht nicht).
   Für echte Kauf-Conversions zusätzlich den Shopify-Vertriebskanal
   "Facebook & Instagram" im Sipra-Store verbinden (User-Schritt, OAuth). */
(function(){
  var META='2118518402433213', TIKTOK='TIKTOK_PLATZHALTER', KEY='sipra_consent';
  /* Auf die EIGENE Datenschutzerklärung zeigen, nicht auf die Shopify-Auto-Policy:
     nur hier stehen die Dienste beschrieben, über die der Kunde gerade
     entscheidet (§ 25 Abs. 1 TDDDG, Art. 13 DSGVO). */
  var PRIVACY='datenschutz.html';
  var bar=document.createElement('div');
  bar.className='cookiebar'; bar.style.display='none';
  bar.innerHTML='<div class="cc-txt"><strong>Kurz zu Cookies 🍪</strong>Wir verwenden Cookies, um dir passende Angebote zu zeigen und deinen Einkauf angenehmer zu machen. Du entscheidest – und kannst das jederzeit ändern. Mehr in der <a href="'+PRIVACY+'" target="_blank" rel="noopener">Datenschutzerklärung</a>.</div><div class="cc-btns"><button type="button" class="cc-no">Ablehnen</button><button type="button" class="cc-yes">Alles akzeptieren</button></div>';
  document.body.appendChild(bar);
  function pixels(){
    if(META.indexOf('_PLATZHALTER')<0&&META.indexOf('META_')<0){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',META);fbq('track','PageView');}
    if(TIKTOK.indexOf('_PLATZHALTER')<0&&TIKTOK.indexOf('TIKTOK_')<0){!function(w,d,t){w.TiktokAnalyticsObject=t;var q=w[t]=w[t]||[];q.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","grantConsent"];q.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<q.methods.length;i++)q.setAndDefer(q,q.methods[i]);q.load=function(e){var r="https://analytics.tiktok.com/i18n/pixel/events.js";q._i=q._i||{};q._i[e]=[];q._i[e]._u=r;q._t=q._t||{};q._t[e]=+new Date;var s=d.createElement("script");s.type="text/javascript";s.async=!0;s.src=r+"?sdkid="+e+"&lib="+t;var f=d.getElementsByTagName("script")[0];f.parentNode.insertBefore(s,f)};q.load(TIKTOK);q.page()}(window,document,'ttq');}
    document.querySelectorAll('a[href*="/cart/"]').forEach(function(a){a.addEventListener('click',function(){if(window.fbq)fbq('track','InitiateCheckout');if(window.ttq)ttq.track('InitiateCheckout');});});
  }
  var c=null;try{c=localStorage.getItem(KEY)}catch(e){}
  if(c==='yes')pixels();else if(c!=='no')bar.style.display='flex';
  bar.querySelector('.cc-yes').onclick=function(){try{localStorage.setItem(KEY,'yes')}catch(e){}bar.style.display='none';pixels();};
  bar.querySelector('.cc-no').onclick=function(){try{localStorage.setItem(KEY,'no')}catch(e){}bar.style.display='none';};
  /* Die Datenschutzerklärung bietet an, die Entscheidung zu ändern —
     jedes Element mit data-cookie-einstellungen öffnet das Banner erneut. */
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-cookie-einstellungen]');
    if(!b)return;e.preventDefault();
    try{localStorage.removeItem(KEY)}catch(err){}
    bar.style.display='flex';
  });
})();
