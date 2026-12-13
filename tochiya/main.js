(function(){
var intro=document.getElementById('intro'),t0=performance.now(),done=false,timers=[];
window.__introDone=false;
function finish(){if(done)return;done=true;timers.forEach(clearTimeout);intro.classList.add('out');document.body.classList.remove('lock');window.__introMs=Math.round(performance.now()-t0);setTimeout(function(){intro.classList.add('gone');window.__introDone=true;},620);}
document.body.classList.add('lock');
requestAnimationFrame(function(){requestAnimationFrame(function(){intro.classList.add('go');});});
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
timers.push(setTimeout(finish,reduce?900:2850));
document.getElementById('skip').addEventListener('click',finish);
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();finish();}});
// header
var hd=document.querySelector('.hd');function sc(){hd.classList.toggle('sc',scrollY>20);}addEventListener('scroll',sc,{passive:true});sc();
// mobile nav
var mb=document.getElementById('menuBtn');
function nav(o){document.body.classList.toggle('nav-open',o);document.body.classList.toggle('lock',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');}
mb.addEventListener('click',function(){nav(!document.body.classList.contains('nav-open'));});
document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav(false);});});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
// tabs
var tabs=[].slice.call(document.querySelectorAll('.tab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('show',on);});t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var n=tabs[(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length];n.focus();sel(n);}});});
// lightbox
var lb=document.getElementById('lb'),D=window.ITEMS,last=null;
function open(id){var d=D[id];if(!d)return;last=document.activeElement;var im=document.getElementById('lbimg');im.src=d.img;im.alt=d.name;
document.getElementById('lbt').textContent=d.name;
var dl=document.getElementById('lbd');dl.innerHTML='';[['区分',d.cat],['時代',d.era],['サイズ',d.size],['価格',d.price+'円（税込）'],['商品番号',d.code]].forEach(function(r){if(!r[1])return;var dt=document.createElement('dt');dt.textContent=r[0];var dd=document.createElement('dd');dd.textContent=r[1];dl.appendChild(dt);dl.appendChild(dd);});
var ul=document.getElementById('lbn');ul.innerHTML='';d.notes.forEach(function(n){var li=document.createElement('li');li.textContent=n;ul.appendChild(li);});
lb.hidden=false;document.body.classList.add('lock');requestAnimationFrame(function(){lb.classList.add('on');});document.getElementById('lbx').focus();}
function close(){lb.classList.remove('on');document.body.classList.remove('lock');setTimeout(function(){lb.hidden=true;},250);if(last)last.focus();}
document.querySelectorAll('.card .ph').forEach(function(b){b.addEventListener('click',function(){open(b.dataset.id);});});
document.getElementById('lbx').addEventListener('click',close);
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
})();
