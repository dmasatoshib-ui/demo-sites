(function(){
  var intro=document.getElementById('intro');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DUR=reduce?900:3000, t0=performance.now(), raf, finished=false;
  // ticks
  var g=document.getElementById('ticks'), ns='http://www.w3.org/2000/svg', ticks=[];
  for(var i=0;i<60;i++){var a=i/60*Math.PI*2-Math.PI/2,big=i%5===0,r1=big?126:129,r2=136;
    var l=document.createElementNS(ns,'line');l.setAttribute('x1',150+r1*Math.cos(a));l.setAttribute('y1',150+r1*Math.sin(a));l.setAttribute('x2',150+r2*Math.cos(a));l.setAttribute('y2',150+r2*Math.sin(a));if(big)l.setAttribute('class','big');g.appendChild(l);ticks.push(l);}
  var cnt=document.getElementById('cnt');
  function pad(n){return (n<10?'0':'')+n}
  function frame(now){var e=now-t0;var p=Math.min(1,Math.max(0,(e-350)/2300));
    var on=Math.floor(p*60);for(var i=0;i<60;i++){var c=i<on;if(ticks[i].__on!==c){ticks[i].__on=c;ticks[i].classList.toggle('on',c);}}
    var s=Math.min(e,DUR)/1000;cnt.textContent='00:'+pad(Math.floor(s))+'.'+pad(Math.floor((s%1)*100));
    if(e>=DUR){finish();return}raf=requestAnimationFrame(frame);}
  function finish(){if(finished)return;finished=true;cancelAnimationFrame(raf);window.__introMs=Math.round(performance.now()-t0);
    intro.classList.add('out');document.body.classList.remove('lock');
    setTimeout(function(){intro.hidden=true;window.__introDone=true;},460);
    var f=document.querySelector('.hero h2');}
  raf=requestAnimationFrame(frame);
  document.getElementById('skip').addEventListener('click',finish);
  document.addEventListener('keydown',function(e){if(!finished&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();finish();}});
  setTimeout(finish,DUR+600);

  // menu
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('gnav');
  function setNav(o){document.body.classList.toggle('nav-open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');nav.setAttribute('aria-hidden',!o);}
  btn.addEventListener('click',function(){setNav(!document.body.classList.contains('nav-open'))});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&document.body.classList.contains('nav-open'))setNav(false)});

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
    document.getElementById(t.getAttribute('aria-controls')).querySelectorAll('.rv').forEach(function(r){r.classList.add('in')});}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();sel(n);}})});

  // reveal
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(r){io.observe(r)});}
  else rv.forEach(function(r){r.classList.add('in')});

  // lightbox
  var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap'),last;
  document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){last=z;li.src=z.getAttribute('data-src');li.alt=z.getAttribute('data-cap')||'';lc.textContent=z.getAttribute('data-cap')||'';lb.hidden=false;document.getElementById('lbx').focus();})});
  function close(){lb.hidden=true;li.removeAttribute('src');if(last)last.focus();}
  document.getElementById('lbx').addEventListener('click',close);
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
})();