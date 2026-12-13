(function(){
  'use strict';
  var d=document, intro=d.getElementById('intro'), body=d.body;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ended=false;
  function endIntro(){
    if(ended||!intro)return; ended=true; clearTimeout(window.__introTimer);
    intro.classList.add('is-out'); body.classList.remove('is-locked');
    setTimeout(function(){intro.hidden=true;},600);
    d.removeEventListener('keydown',introKey);
  }
  function introKey(e){if(e.key==='Escape'||e.key==='Esc')endIntro();}
  window.__endIntro=endIntro;
  if(intro){
    // needle path from stitch rect
    var tag=d.getElementById('tag');
    function setPath(){
      if(!tag)return; var w=tag.clientWidth,h=tag.clientHeight,i=12,r=14;
      var p='M '+(i+r)+' '+i+' H '+(w-i-r)+' A '+r+' '+r+' 0 0 1 '+(w-i)+' '+(i+r)+' V '+(h-i-r)+' A '+r+' '+r+' 0 0 1 '+(w-i-r)+' '+(h-i)+' H '+(i+r)+' A '+r+' '+r+' 0 0 1 '+i+' '+(h-i-r)+' V '+(i+r)+' A '+r+' '+r+' 0 0 1 '+(i+r)+' '+i;
      tag.style.setProperty('--np','path("'+p+'")');
      var svg=tag.querySelector('svg'); svg.setAttribute('viewBox','0 0 '+w+' '+h);
      tag.querySelectorAll('svg path').forEach(function(el){el.setAttribute('d',p);});
    }
    setPath();
    if(reduce){ endIntro(); }
    else{
      body.classList.add('is-locked');
      window.__introTimer=setTimeout(endIntro,3250);
      d.addEventListener('keydown',introKey);
    }
    d.getElementById('skip').addEventListener('click',endIntro);
  }
  // header / drawer
  var burger=d.getElementById('burger'), drawer=d.getElementById('drawer');
  function setDrawer(open){drawer.classList.toggle('is-open',open);burger.setAttribute('aria-expanded',open?'true':'false');body.classList.toggle('is-locked',open);}
  burger.addEventListener('click',function(){setDrawer(!drawer.classList.contains('is-open'));});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDrawer(false);});});
  // tabs generic
  function tabs(sel,panelAttr){
    var btns=[].slice.call(d.querySelectorAll(sel));
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;var p=d.getElementById(x.getAttribute('aria-controls'));if(p)p.hidden=!on;});
    });
    b.addEventListener('keydown',function(e){var i=btns.indexOf(b);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=btns[(i+(e.key==='ArrowRight'?1:-1)+btns.length)%btns.length];n.focus();n.click();}});
    });
  }
  tabs('#items .tab');tabs('#leather .lbtn');tabs('#access .tab');
  // reveal
  var rv=[].slice.call(d.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
    rv.forEach(function(el){io.observe(el);});
  } else rv.forEach(function(el){el.classList.add('is-in');});
  // fab
  var fab=d.getElementById('fab'), hero=d.getElementById('top');
  function onScroll(){ if(fab) fab.classList.toggle('is-on', window.scrollY > (hero?hero.offsetHeight*0.6:300)); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  // lightbox
  var lb=d.getElementById('lb'), lbImg=d.getElementById('lbImg'), lbTitle=d.getElementById('lbTitle'), lbText=d.getElementById('lbText');
  var group=[], idx=0, lastFocus=null;
  function visible(el){return el.offsetParent!==null;}
  function show(i){var el=group[i];if(!el)return;idx=i;lbImg.src=el.getAttribute('data-full');lbImg.alt=el.getAttribute('data-title')||'';lbTitle.textContent=el.getAttribute('data-title')||'';lbText.textContent=el.getAttribute('data-text')||'';}
  function open(el){var g=el.getAttribute('data-group');group=[].slice.call(d.querySelectorAll('[data-lb][data-group="'+g+'"]')).filter(visible);if(!group.length)group=[el];lastFocus=el;lb.hidden=false;body.classList.add('is-locked');show(Math.max(0,group.indexOf(el)));d.getElementById('lbClose').focus({preventScroll:true});}
  function close(){lb.hidden=true;if(!drawer.classList.contains('is-open')&&(!intro||intro.hidden||ended))body.classList.remove('is-locked');if(lastFocus)lastFocus.focus({preventScroll:true});}
  d.querySelectorAll('[data-lb]').forEach(function(el){el.addEventListener('click',function(){open(el);});});
  d.getElementById('lbClose').addEventListener('click',close);
  d.getElementById('lbBg').addEventListener('click',close);
  d.getElementById('lbPrev').addEventListener('click',function(){show((idx-1+group.length)%group.length);});
  d.getElementById('lbNext').addEventListener('click',function(){show((idx+1)%group.length);});
  d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')d.getElementById('lbPrev').click();else if(e.key==='ArrowRight')d.getElementById('lbNext').click();});
  var y=d.getElementById('year'); if(y) y.textContent='2026';
})();