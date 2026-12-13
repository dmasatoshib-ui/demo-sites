(function(){
var t0=performance.now();var body=document.body;var intro=document.getElementById('intro');var done=false;
window.__introDone=false;
function finish(fast){if(done)return;done=true;intro.classList.add(fast?'fast':'x');intro.classList.add('out');body.classList.remove('intro-on');
  setTimeout(function(){intro.style.display='none';window.__introDone=true;window.__introMs=Math.round(performance.now()-t0);reveal();},fast?240:520);}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var tm=setTimeout(function(){finish(false)},reduce?600:2650);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(tm);finish(true)});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();clearTimeout(tm);finish(true)}});
/* reveal */
var io;function reveal(){if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return;}
  io=io||new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  document.querySelectorAll('.rv:not(.in)').forEach(function(e){io.observe(e)});}
/* menu */
var mb=document.getElementById('menuBtn'),gn=document.getElementById('gnav');
function setNav(o){body.classList.toggle('nav-open',o);mb.setAttribute('aria-expanded',o);gn.setAttribute('aria-hidden',!o);}
mb.addEventListener('click',function(){setNav(!body.classList.contains('nav-open'))});
gn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
/* price tabs */
var pt=document.querySelectorAll('.ptab');pt.forEach(function(b){b.addEventListener('click',function(){pt.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});});
/* calendar */
var V=window.VACANCY||{};var cal=document.getElementById('cal'),ct=document.getElementById('calTitle'),cn=document.getElementById('calNote');
var notes={'2026-12':'12月13日〜の掲載分です（12日以前は過去日）。12月31日・1月1日は休館日です。','2027-01':'2027年1月の掲載分です。','2027-02':'2027年2月の掲載分です。','2027-03':'3月はリピーターさま先行予約受付中。掲載時点では記号がなく「営業未定」です。メールまたはお電話でご確認ください。'};
var cls={'×':'full','△':'few','〇':'ok','休':'close'};
function render(m){var y=+m.slice(0,4),mo=+m.slice(5,7);var d=V[m]||{};var first=new Date(y,mo-1,1).getDay();var last=new Date(y,mo,0).getDate();
  var h='';'日月火水木金土'.split('').forEach(function(w){h+='<div class="wd">'+w+'</div>'});
  for(var i=0;i<first;i++)h+='<div class="day blank"></div>';
  for(var n=1;n<=last;n++){var has=Object.prototype.hasOwnProperty.call(d,n);var s=has?d[n]:'';var c=has?(cls[s]||'none'):'past';
    var lab=has?(s===''?'営業未定':s==='休'?'休館':s==='×'?'満室':s==='△'?'まだ泊まれます':s):'過去日';
    h+='<div class="day '+c+'" title="'+mo+'月'+n+'日 '+lab+'"><span class="n">'+n+'</span><span class="s">'+(has?s:'')+'</span></div>';}
  cal.innerHTML=h;ct.textContent=y+'年'+mo+'月';cn.textContent=notes[m]||'';}
var tabs=document.querySelectorAll('.ctab');tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});cal.classList.add('sw');setTimeout(function(){render(b.dataset.m);cal.classList.remove('sw')},200);});});
render('2026-12');
/* lightbox */
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
document.querySelectorAll('.ph').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=f.dataset.cap||im.alt;lb.hidden=false;});});
function closeLb(){lb.hidden=true;li.removeAttribute('src')}
document.getElementById('lbx').addEventListener('click',closeLb);lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
})();