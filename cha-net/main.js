(function(){
  'use strict';
  var d=document, b=d.body;
  var intro=d.getElementById('intro');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false,timer;
  function endIntro(){ if(done) return; done=true; clearTimeout(timer); intro.classList.add('is-done'); b.classList.remove('is-intro'); intro.setAttribute('aria-hidden','true'); setTimeout(function(){intro.style.display='none'},750); }
  timer=setTimeout(endIntro, reduce?300:3200);
  intro.addEventListener('click',endIntro);
  d.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();endIntro();});
  d.addEventListener('keydown',function(e){ if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();endIntro();} });

  // JST today
  var n=new Date(Date.now()+9*3600e3), Y=n.getUTCFullYear(), M=n.getUTCMonth()+1, D=n.getUTCDate(), T=Date.UTC(Y,M-1,D);

  // band countdown (年末年始 2026/12/29〜2027/1/5)
  var cd=d.getElementById('bandCd'), hs=Date.UTC(2026,11,29), he=Date.UTC(2027,0,5);
  if(T<hs){ var left=Math.round((hs-T)/864e5); cd.textContent='お休みまであと'+left+'日'; }
  else if(T<=he){ cd.textContent='ただいま年末年始休業中'; }

  // calendar today
  var td=d.getElementById('today');
  var cell=d.querySelector('.cal td[data-ym="'+Y+'-'+M+'"][data-d="'+D+'"]');
  if(cell){ cell.classList.add('is-today'); td.textContent='本日 '+M+'月'+D+'日は'+(cell.classList.contains('off')?'発送業務お休みです':'発送業務日です'); }

  // drawer
  var drawer=d.getElementById('drawer'), mb=d.getElementById('menuBtn');
  function setDrawer(o){ drawer.classList.toggle('is-open',o); drawer.setAttribute('aria-hidden',o?'false':'true'); mb.setAttribute('aria-expanded',o?'true':'false'); b.style.overflow=o?'hidden':''; }
  mb.addEventListener('click',function(){setDrawer(true)});
  d.getElementById('drawerClose').addEventListener('click',function(){setDrawer(false)});
  drawer.addEventListener('click',function(e){ if(e.target===drawer||e.target.closest('a')) setDrawer(false); });
  d.addEventListener('keydown',function(e){ if(e.key==='Escape'&&drawer.classList.contains('is-open')) setDrawer(false); });

  // tab groups
  function tabGroup(sel){
    var tabs=[].slice.call(d.querySelectorAll(sel));
    function pick(t,focus){ tabs.forEach(function(x){ var on=x===t; x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1; d.getElementById(x.getAttribute('aria-controls')).hidden=!on; }); if(focus) t.focus(); if(t.parentNode.scrollWidth>t.parentNode.clientWidth){ var p=t.parentNode; p.scrollTo({left:t.offsetLeft-p.clientWidth/2+t.offsetWidth/2,behavior:'smooth'}); } }
    tabs.forEach(function(t,i){ t.addEventListener('click',function(){pick(t)}); t.addEventListener('keydown',function(e){ var k=e.key; if(k==='ArrowRight'||k==='ArrowLeft'){ e.preventDefault(); pick(tabs[(i+(k==='ArrowRight'?1:tabs.length-1))%tabs.length],true);} }); });
  }
  tabGroup('.tab'); tabGroup('.gd__btn');

  // copy mail
  var cb=d.getElementById('copyBtn'), cm=d.getElementById('copyMsg'), addr=d.getElementById('mailAddr').textContent.trim();
  cb.addEventListener('click',function(){
    function ok(){ cm.textContent='コピーしました：'+addr; }
    function fb(){ var ta=d.createElement('textarea'); ta.value=addr; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.opacity='0'; b.appendChild(ta); ta.select(); try{d.execCommand('copy');}catch(e){} b.removeChild(ta); ok(); }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(addr).then(ok,fb); } else fb();
  });

  // lightbox
  var gal=d.getElementById('gal'), items=JSON.parse(gal.dataset.items), lb=d.getElementById('lb'), li=d.getElementById('lbImg'), lc=d.getElementById('lbCap'), cur=0, lastFocus=null;
  function show(i){ cur=(i+items.length)%items.length; li.src='./img/'+items[cur].f; li.alt=items[cur].c; lc.textContent=items[cur].c+'（'+(cur+1)+' / '+items.length+'）'; }
  function open(i){ lastFocus=d.activeElement; show(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden','false'); b.style.overflow='hidden'; d.getElementById('lbClose').focus(); }
  function close(){ lb.classList.remove('is-open'); lb.setAttribute('aria-hidden','true'); b.style.overflow=''; if(lastFocus) lastFocus.focus(); }
  gal.addEventListener('click',function(e){ var bt=e.target.closest('button[data-i]'); if(bt) open(+bt.dataset.i); });
  d.getElementById('lbClose').addEventListener('click',close);
  d.getElementById('lbPrev').addEventListener('click',function(){show(cur-1)});
  d.getElementById('lbNext').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  d.addEventListener('keydown',function(e){ if(!lb.classList.contains('is-open')) return; if(e.key==='Escape') close(); else if(e.key==='ArrowLeft') show(cur-1); else if(e.key==='ArrowRight') show(cur+1); });
  var sx=null; lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){ if(sx===null) return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>45) show(cur+(dx<0?1:-1)); sx=null; });

  // reveal
  var rv=[].slice.call(d.querySelectorAll('.nw__it,.ab__it,.four__it,.trial,.sm__img,.sp3__it,.cals,.gal__it,.co__dl,.co__map,.ct__it'));
  if('IntersectionObserver' in window && !reduce){
    rv.forEach(function(el){el.classList.add('rv')});
    var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target);} }); },{rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }
})();
