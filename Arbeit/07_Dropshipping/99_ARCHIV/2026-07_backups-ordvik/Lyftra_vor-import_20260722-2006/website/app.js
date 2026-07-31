/* Lyftra – gemeinsame Seiten-Logik: Header-Zustand + Reveal-Animationen */
(function(){
  // Header: nach Scroll "solid" schalten (nur wenn dunkler Hero vorhanden)
  var hdr=document.getElementById('hdr');
  var hasDarkHero=document.querySelector('.hero-brand,.hero-img');
  if(hdr){
    if(!hasDarkHero) hdr.classList.add('on-light');
    var onScroll=function(){
      if(hasDarkHero){ hdr.classList.toggle('solid', window.scrollY>60); }
    };
    onScroll(); window.addEventListener('scroll',onScroll,{passive:true});
  }
  // Reveal beim Sichtbarwerden
  var rises=[].slice.call(document.querySelectorAll('.rise'));
  if('IntersectionObserver' in window && rises.length){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rises.forEach(function(el){ io.observe(el); });
  } else { rises.forEach(function(el){ el.classList.add('in'); }); }
})();
