(function(){
  var body=document.body, intro=document.getElementById('intro');
  // pipes (symmetrical, mitre-style towers)
  var g=document.getElementById('pipes'), NS='http://www.w3.org/2000/svg';
  var hs=[150,118,96,124,168,206,232,206,168,124,96,118,150];
  var n=hs.length, x0=62, span=276, pw=15, gap=(span-pw*n)/(n-1);
  var order=[6,5,7,4,8,3,9,2,10,1,11,0,12];
  for(var i=0;i<n;i++){
    var x=x0+i*(pw+gap), h=hs[i], yb=330, foot=26, top=yb-foot-h;
    var grp=document.createElementNS(NS,'g'); grp.setAttribute('class','pipe');
    grp.style.animationDelay=(0.18+order.indexOf(i)*0.075)+'s';
    var f=document.createElementNS(NS,'path');
    f.setAttribute('d','M'+(x+pw*0.32)+' '+yb+' L'+x+' '+(yb-foot)+' L'+(x+pw)+' '+(yb-foot)+' L'+(x+pw*0.68)+' '+yb+' Z');
    f.setAttribute('fill','url(#pewter)');
    var r=document.createElementNS(NS,'rect');
    r.setAttribute('x',x);r.setAttribute('y',top);r.setAttribute('width',pw);r.setAttribute('height',h);r.setAttribute('rx',1.5);r.setAttribute('fill','url(#pewter)');
    var m=document.createElementNS(NS,'path'); var my=yb-foot-10;
    m.setAttribute('d','M'+(x+3)+' '+(my+6)+' L'+(x+pw-3)+' '+(my+6)+' L'+(x+pw-4.5)+' '+my+' Q'+(x+pw/2)+' '+(my-5)+' '+(x+4.5)+' '+my+' Z');
    m.setAttribute('fill','#1d2a2b');
    grp.appendChild(f);grp.appendChild(r);grp.appendChild(m);g.appendChild(grp);
  }
  var done=false,t1,t2;
  function endIntro(){ if(done) return; done=true; clearTimeout(t1);clearTimeout(t2);
    intro.classList.add('is-out'); body.classList.remove('is-intro');
    setTimeout(function(){ intro.style.display='none'; },480); revealCheck(); }
  requestAnimationFrame(function(){ intro.classList.add('play'); });
  t1=setTimeout(endIntro,3100);
  document.getElementById('skip').addEventListener('click',endIntro);
  document.addEventListener('keydown',function(e){
    if(!done && (e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar')){ e.preventDefault(); endIntro(); return; }
    if(e.key==='Escape'){ closeModal(); closeMenu(); }
  });

  // reveal
  var els=[].slice.call(document.querySelectorAll('.reveal'));
  var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);} });},{threshold:.12,rootMargin:'0px 0px -40px 0px'}):null;
  function revealCheck(){ els.forEach(function(el){ if(io) io.observe(el); else el.classList.add('is-in'); }); }

  // menu
  var mb=document.getElementById('menuBtn'), sm=document.getElementById('spMenu');
  function closeMenu(){ sm.classList.remove('is-open'); mb.setAttribute('aria-expanded','false'); sm.setAttribute('aria-hidden','true'); if(done) body.style.overflow=''; }
  mb.addEventListener('click',function(){ var o=!sm.classList.contains('is-open'); sm.classList.toggle('is-open',o); mb.setAttribute('aria-expanded',String(o)); sm.setAttribute('aria-hidden',String(!o)); body.style.overflow=o?'hidden':''; });
  sm.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closeMenu); });

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(t){ tabs.forEach(function(b){ var on=b===t; b.setAttribute('aria-selected',on); b.tabIndex=on?0:-1; var p=document.getElementById(b.getAttribute('aria-controls')); p.hidden=!on; p.classList.toggle('is-active',on); }); }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){sel(t);}); t.addEventListener('keydown',function(e){ if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ var j=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length; tabs[j].focus(); sel(tabs[j]); } }); });

  // modal
  var md=document.getElementById('modal'), mi=document.getElementById('modalImg'), mc=document.getElementById('modalCap'), last=null;
  function openModal(src,cap,btn){ last=btn; mi.src=src; mi.alt=cap; mc.textContent=cap; md.hidden=false; body.style.overflow='hidden'; document.getElementById('modalClose').focus(); }
  function closeModal(){ if(md.hidden) return; md.hidden=true; body.style.overflow=''; if(last) last.focus(); }
  document.querySelectorAll('[data-zoom]').forEach(function(b){ b.addEventListener('click',function(){ openModal(b.getAttribute('data-zoom'),b.getAttribute('data-cap')||'',b); }); });
  document.getElementById('modalClose').addEventListener('click',closeModal);
  md.addEventListener('click',function(e){ if(e.target===md) closeModal(); });
})();
