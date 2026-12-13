(function(){
  var intro=document.getElementById('intro');var body=document.body;var done=false;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish(){if(done)return;done=true;intro.classList.add('is-done');body.classList.remove('is-intro');body.classList.add('is-ready');intro.setAttribute('aria-hidden','true');}
  var t=setTimeout(finish,reduce?300:3100);
  intro.addEventListener('click',function(){clearTimeout(t);finish();});
  document.addEventListener('keydown',function(e){if(done)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space'){e.preventDefault();clearTimeout(t);finish();}});

  // drawer
  var dr=document.getElementById('drawer'),mb=document.getElementById('menuBtn'),dc=document.getElementById('drawerClose');
  function setDr(o){dr.classList.toggle('is-open',o);dr.setAttribute('aria-hidden',String(!o));mb.setAttribute('aria-expanded',String(o));body.style.overflow=o?'hidden':'';}
  mb.addEventListener('click',function(){setDr(true)});dc.addEventListener('click',function(){setDr(false)});
  dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDr(false)})});

  // tabs
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(tb){tabs.forEach(function(x){var on=x===tb;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
  tabs.forEach(function(tb,i){tb.addEventListener('click',function(){sel(tb)});tb.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];sel(n);n.focus();}})});

  // copy
  var cb=document.getElementById('copyBtn'),cm=document.getElementById('copyMsg'),addr='oriha@bg8.so-net.ne.jp';
  cb.addEventListener('click',function(){
    function ok(){cm.textContent='コピーしました：'+addr;}
    function fb(){var ta=document.createElement('textarea');ta.value=addr;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){cm.textContent='長押しでコピーしてください';}document.body.removeChild(ta);}
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,fb);}else fb();
  });

  // lightbox
  var items=[].slice.call(document.querySelectorAll('#gal button'));var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),cur=0,last=null;
  function show(i){cur=(i+items.length)%items.length;var im=items[cur].querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=im.alt+'（'+(cur+1)+' / '+items.length+'）';}
  function open(i){last=document.activeElement;show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');body.style.overflow='hidden';document.getElementById('lbClose').focus();}
  function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');body.style.overflow='';if(last)last.focus();}
  items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbPrev').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
  document.getElementById('lbNext').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1);});
  var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));sx=null;});

  // reveal
  var rv=[].slice.call(document.querySelectorAll('.reveal'));
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});rv.forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});}
  else rv.forEach(function(el){el.classList.add('is-in')});
})();
