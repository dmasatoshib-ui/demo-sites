(function(){
  'use strict';
  var d=document, b=d.body;
  var intro=d.getElementById('intro');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false,timer;
  function endIntro(){ if(done) return; done=true; clearTimeout(timer); intro.classList.add('is-done'); b.classList.remove('is-intro'); intro.setAttribute('aria-hidden','true'); setTimeout(function(){intro.style.display='none'},800); }
  var art=intro.querySelector('.intro__art');
  if(art){ var h=art.getBoundingClientRect().height; art.style.setProperty('--fall',Math.max(40,Math.round(h*0.39-14))+'px'); }
  timer=setTimeout(endIntro, reduce?250:3200);
  intro.addEventListener('click',endIntro);
  d.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();endIntro();});
  d.addEventListener('keydown',function(e){ if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();endIntro();} });

  // JST today
  function jst(){ var n=new Date(Date.now()+9*3600e3); return {y:n.getUTCFullYear(),m:n.getUTCMonth()+1,d:n.getUTCDate(),t:Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())}; }
  var today=jst();

  // drawer
  var drawer=d.getElementById('drawer'), mb=d.getElementById('menuBtn');
  function setDrawer(o){ drawer.classList.toggle('is-open',o); drawer.setAttribute('aria-hidden',o?'false':'true'); mb.setAttribute('aria-expanded',o?'true':'false'); b.style.overflow=o?'hidden':''; }
  mb.addEventListener('click',function(){setDrawer(true)});
  d.getElementById('drawerClose').addEventListener('click',function(){setDrawer(false)});
  drawer.addEventListener('click',function(e){ if(e.target===drawer) setDrawer(false); if(e.target.closest('a')) setDrawer(false); });

  // tabs
  var tabs=[].slice.call(d.querySelectorAll('.tab'));
  function sel(t,focus){ tabs.forEach(function(x){ var on=x===t; x.setAttribute('aria-selected',on?'true':'false'); x.tabIndex=on?0:-1; d.getElementById(x.getAttribute('aria-controls')).hidden=!on; }); if(focus) t.focus(); t.scrollIntoView({block:'nearest',inline:'nearest'}); }
  tabs.forEach(function(t,i){ t.addEventListener('click',function(){sel(t)}); t.addEventListener('keydown',function(e){ var k=e.key; if(k==='ArrowRight'||k==='ArrowLeft'){ e.preventDefault(); sel(tabs[(i+(k==='ArrowRight'?1:tabs.length-1))%tabs.length],true);} }); });

  // promo countdown
  [].forEach.call(d.querySelectorAll('.pc__cd'),function(el){
    var s=el.dataset.start.split('-'), e=el.dataset.end.split('-');
    var st=Date.UTC(+s[0],s[1]-1,+s[2]), en=Date.UTC(+e[0],e[1]-1,+e[2]);
    var diff=Math.round((st-today.t)/864e5);
    if(diff>0) el.textContent='開催まであと'+diff+'日';
    else if(today.t<=en) el.textContent='ただいま開催中';
    else el.textContent='';
  });

  // hanare today
  var td=d.getElementById('today');
  if(today.y===2026&&today.m===12){
    var cell=d.querySelector('.cal td[data-d="'+today.d+'"]');
    if(cell){ cell.classList.add('is-today'); td.textContent= cell.classList.contains('off') ? '本日 12月'+today.d+'日は休業日です' : '本日 12月'+today.d+'日は営業日です（12:00〜18:00）'; }
  }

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
  var rv=[].slice.call(d.querySelectorAll('.pc,.news,.toki,.tl li,.trio figure,.step,.sho,.gal li,.hn__grid>*,.ac>*,.ct__box'));
  if('IntersectionObserver' in window && !reduce){
    rv.forEach(function(el){el.classList.add('rv')});
    var io=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('is-in'); io.unobserve(en.target);} }); },{rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }
})();
