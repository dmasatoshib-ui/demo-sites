(function(){
  'use strict';
  var body=document.body, intro=document.getElementById('intro'), skip=document.getElementById('skip');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false, timer;
  function endIntro(){
    if(done) return; done=true; clearTimeout(timer);
    intro.classList.add('is-out'); body.classList.remove('is-intro');
    document.removeEventListener('keydown',onEsc);
    setTimeout(function(){intro.classList.add('is-gone');},520);
    revealInView();
  }
  function onEsc(e){ if(e.key==='Escape'||e.key==='Esc') endIntro(); }
  skip.addEventListener('click',endIntro);
  window.__endIntro=endIntro;
  document.addEventListener('keydown',onEsc);

  // petals: placed only in zones that never touch the frame, texts or the skip button
  var PETAL='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.5c3.6 3 5 6.2 4.2 9.3-.7 2.8-2.6 4.5-4.2 5.7-1.6-1.2-3.5-2.9-4.2-5.7C5 7.7 6.4 4.5 10 1.5z" fill="#E6B2BF"/><path d="M10 4.5v10" stroke="#B85D74" stroke-width=".6" opacity=".45"/></svg>';
  function placePetals(){
    var box=document.getElementById('petals'); if(!box) return;
    var vw=window.innerWidth, vh=window.innerHeight;
    var f=document.getElementById('introFrame').getBoundingClientRect();
    var lab=document.getElementById('introLabel').getBoundingClientRect();
    var s=skip.getBoundingClientRect();
    var P=18, M=12, D=26; // petal size, margin, drift amplitude
    var zones=[];
    // top band: below skip button, above the frame
    var tTop=s.bottom+M, tBot=f.top-M-14;
    if(tBot-tTop>P+D) zones.push({x1:M,x2:vw-M,y1:tTop,y2:tBot,n:3});
    // bottom band: below the label
    var bTop=lab.bottom+M+8, bBot=vh-M;
    if(bBot-bTop>P+D) zones.push({x1:M,x2:vw-M,y1:bTop,y2:bBot,n:3});
    // side bands on wide screens
    if(f.left-M*2>P+D+20){
      zones.push({x1:M,x2:f.left-M,y1:f.top,y2:f.bottom,n:2});
      zones.push({x1:f.right+M,x2:vw-M,y1:f.top,y2:f.bottom,n:2});
    }
    var k=0;
    zones.forEach(function(z){
      for(var i=0;i<z.n;i++){
        var w=z.x2-z.x1-P-D, h=z.y2-z.y1-P-D;
        if(w<0||h<0) continue;
        var el=document.createElement('span'); el.className='petal'; el.innerHTML=PETAL;
        var sz=12+((k*5)%8);
        var x=z.x1+D/2+w*((i+0.5)/z.n)+((k%2)?6:-6);
        x=Math.max(z.x1+D/2,Math.min(z.x2-D/2-P,x));
        var y=z.y1+((k*37)%Math.max(1,Math.floor(h)));
        el.style.left=x+'px'; el.style.top=y+'px'; el.style.width=sz+'px'; el.style.height=sz+'px';
        el.style.setProperty('--dx',((k%2)?D/2:-D/2)+'px');
        el.style.setProperty('--dy',(D*0.8)+'px');
        el.style.setProperty('--r',((k%2)?140:-120)+'deg');
        el.style.animationDelay=(0.55+k*0.12)+'s';
        box.appendChild(el); k++;
      }
    });
  }
  if(reduce){ endIntro(); }
  else { placePetals(); timer=setTimeout(endIntro,2900); window.__introTimer=timer; }

  // header menu
  var burger=document.getElementById('burger'), drawer=document.getElementById('drawer');
  function setMenu(open){
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
    drawer.classList.toggle('is-open',open); drawer.setAttribute('aria-hidden',open?'false':'true');
    body.style.overflow=open?'hidden':'';
  }
  burger.addEventListener('click',function(){ setMenu(burger.getAttribute('aria-expanded')!=='true'); });
  drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setMenu(false); }); });
  window.addEventListener('resize',function(){ if(window.innerWidth>900) setMenu(false); });

  // reveal
  var items=[].slice.call(document.querySelectorAll('.reveal'));
  var io=('IntersectionObserver' in window)? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); io.unobserve(e.target);} });
  },{rootMargin:'0px 0px -8% 0px',threshold:.08}) : null;
  function revealInView(){
    items.forEach(function(el,i){
      if(io){ io.observe(el); } else { el.classList.add('is-in'); }
    });
  }
  // stagger within grids
  document.querySelectorAll('.ex__list,.gal,.steps').forEach(function(g){
    [].slice.call(g.children).forEach(function(c,i){ c.style.transitionDelay=(i%4)*0.08+'s'; });
  });

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(t){
    tabs.forEach(function(x){
      var on=x===t; x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1;
      document.getElementById(x.getAttribute('aria-controls')).hidden=!on;
    });
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ selectTab(t); });
    t.addEventListener('keydown',function(e){
      var n=null; if(e.key==='ArrowRight') n=tabs[(i+1)%tabs.length]; if(e.key==='ArrowLeft') n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){ e.preventDefault(); selectTab(n); n.focus(); }
    });
  });

  // lightbox
  var lb=document.getElementById('lb'), lbImg=document.getElementById('lbImg'), lbCap=document.getElementById('lbCap');
  var triggers=[].slice.call(document.querySelectorAll('.js-lb')), cur=0, last=null;
  function show(i){ cur=(i+triggers.length)%triggers.length; var t=triggers[cur]; lbImg.src=t.getAttribute('data-src'); lbImg.alt=t.getAttribute('data-cap')||''; lbCap.textContent=t.getAttribute('data-cap')||''; }
  function open(i){ last=document.activeElement; show(i); lb.hidden=false; body.style.overflow='hidden'; document.getElementById('lbClose').focus(); }
  function close(){ lb.hidden=true; body.style.overflow=''; if(last) last.focus(); }
  triggers.forEach(function(t,i){ t.addEventListener('click',function(){ open(i); }); });
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbPrev').addEventListener('click',function(){ show(cur-1); });
  document.getElementById('lbNext').addEventListener('click',function(){ show(cur+1); });
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  document.addEventListener('keydown',function(e){
    if(lb.hidden) return;
    if(e.key==='Escape') close(); if(e.key==='ArrowRight') show(cur+1); if(e.key==='ArrowLeft') show(cur-1);
  });

  // to top
  var totop=document.getElementById('totop');
  window.addEventListener('scroll',function(){ totop.classList.toggle('is-show',window.scrollY>600); },{passive:true});
})();
