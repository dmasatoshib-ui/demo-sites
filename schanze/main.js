(function(){
  var intro=document.getElementById('intro'), body=document.body, done=false;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish(){ if(done) return; done=true; intro.classList.add('is-done'); body.classList.remove('is-intro'); setTimeout(function(){intro.setAttribute('aria-hidden','true');},800); }
  intro.addEventListener('click',finish);
  document.getElementById('skipBtn').addEventListener('click',function(e){e.stopPropagation();finish();});
  document.addEventListener('keydown',function(e){ if(!done && (e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();finish();} });
  if(reduce){ setTimeout(finish,600); } else { setTimeout(finish,3300); }

  // snow + light particles
  var cv=document.getElementById('snow'), cx=cv.getContext('2d'), P=[], W=0, H=0, raf;
  function size(){ var d=Math.min(window.devicePixelRatio||1,2); W=cv.clientWidth; H=cv.clientHeight; cv.width=W*d; cv.height=H*d; cx.setTransform(d,0,0,d,0,0); }
  size(); window.addEventListener('resize',size);
  var n=Math.round(Math.min(70, W/10));
  for(var i=0;i<n;i++) P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.6,v:Math.random()*.5+.25,s:Math.random()*Math.PI*2,g:Math.random()<.25});
  function tick(){ cx.clearRect(0,0,W,H);
    for(var i=0;i<P.length;i++){var p=P[i]; p.y+=p.v; p.s+=.015; p.x+=Math.sin(p.s)*.35; if(p.y>H+5){p.y=-5;p.x=Math.random()*W;}
      cx.beginPath(); cx.arc(p.x,p.y,p.r,0,6.283); cx.fillStyle=p.g?'rgba(255,226,160,.85)':'rgba(255,255,255,.9)'; cx.fill(); }
    if(!done) raf=requestAnimationFrame(tick); }
  if(!reduce) tick();

  // header / bar
  var hd=document.getElementById('hd'), bar=document.querySelector('.bar');
  function onScroll(){ var y=window.scrollY; hd.classList.toggle('is-scrolled',y>10); bar.classList.toggle('is-show',y>420); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // drawer
  var mb=document.getElementById('menuBtn'), dr=document.getElementById('drawer');
  function setDr(o){ mb.setAttribute('aria-expanded',o); mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く'); dr.classList.toggle('is-open',o); dr.setAttribute('aria-hidden',!o); body.style.overflow=o?'hidden':''; }
  mb.addEventListener('click',function(){ setDr(mb.getAttribute('aria-expanded')!=='true'); });
  dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDr(false);});});

  // tabs
  function tabs(sel){ var list=document.querySelector(sel); if(!list) return; var bs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function act(b){ bs.forEach(function(x){ var on=x===b; x.classList.toggle('is-on',on); x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; var p=document.getElementById(x.getAttribute('aria-controls')); p.hidden=!on; p.classList.toggle('is-on',on); }); }
    bs.forEach(function(b,i){ b.addEventListener('click',function(){act(b);}); b.addEventListener('keydown',function(e){ var k=e.key; if(k==='ArrowRight'||k==='ArrowLeft'){ var j=(i+(k==='ArrowRight'?1:-1)+bs.length)%bs.length; bs[j].focus(); act(bs[j]); } }); }); }
  tabs('.stabs'); tabs('.ptabs');

  // reveal
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduce){ var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px',threshold:.08}); els.forEach(function(e){io.observe(e);}); }
  else els.forEach(function(e){e.classList.add('is-in');});

  // lightbox
  var lb=document.getElementById('lb'), li=document.getElementById('lbImg'), lc=document.getElementById('lbCap'), last;
  function open(img){ last=document.activeElement; li.src=img.getAttribute('src'); li.alt=img.alt; lc.textContent=img.alt; lb.hidden=false; requestAnimationFrame(function(){lb.classList.add('is-open');}); document.getElementById('lbClose').focus(); }
  function close(){ lb.classList.remove('is-open'); setTimeout(function(){lb.hidden=true;},250); if(last) last.focus(); }
  document.querySelectorAll('.gal button, .mapbtn').forEach(function(b){ b.addEventListener('click',function(){ open(b.querySelector('img')); }); });
  document.getElementById('lbClose').addEventListener('click',close);
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape' && !lb.hidden) close(); });
})();