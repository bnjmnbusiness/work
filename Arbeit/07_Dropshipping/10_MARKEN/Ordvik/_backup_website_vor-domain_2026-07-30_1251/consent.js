/* Ordvik – DSGVO-Cookie-Consent + Marketing-Pixel (Meta/TikTok)
   Pixel laden ERST nach "Alles akzeptieren". Platzhalter-IDs unten ersetzen,
   sobald ein Meta-/TikTok-Pixel existiert. Für echte Kauf-Conversions zusätzlich
   den Pixel im Shopify-Store einbinden (Kundenereignisse / Vertriebskanal). */
(function(){
  var META='1695156551761856', TIKTOK='TIKTOK_PIXEL_ID', KEY='cc_consent';
  /* Auf die EIGENE Datenschutzerklärung zeigen, nicht auf die Shopify-Auto-Policy.
     Nur hier stehen Meta-Pixel, Klaviyo und Cloudflare beschrieben — genau die
     Dienste, über die der Kunde hier gerade entscheiden soll. Die Shopify-Seite
     erwähnt den Meta-Pixel nicht und liegt zudem auf einer fremden Domain, die
     bis zum Launch passwortgeschützt sein kann: Die nach § 25 Abs. 1 TDDDG und
     Art. 13 DSGVO geschuldete Information VOR der Einwilligung liefe ins Leere. */
  var PRIVACY='datenschutz.html';
  var bar=document.createElement('div');
  bar.className='cookiebar'; bar.style.display='none';
  bar.innerHTML='<div class="cc-txt"><strong>Kurz zu Cookies 🍪</strong>Wir verwenden Cookies, um dir passende Angebote zu zeigen und deinen Einkauf angenehmer zu machen. Du entscheidest – und kannst das jederzeit ändern. Mehr in der <a href="'+PRIVACY+'" target="_blank" rel="noopener">Datenschutzerklärung</a>.</div><div class="cc-btns"><button type="button" class="cc-no">Ablehnen</button><button type="button" class="cc-yes">Alles akzeptieren</button></div>';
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
