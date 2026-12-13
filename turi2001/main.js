(function(){
var d=document,b=d.body,intro=d.getElementById('intro'),done=false;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;intro.classList.add('is-done');b.classList.remove('is-intro');setTimeout(function(){intro.setAttribute('aria-hidden','true')},700);reveal();}
setTimeout(finish,reduce?300:3100);
intro.addEventListener('click',finish);
d.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();finish()});
d.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();finish()}});
// reveal
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05}):null;
function reveal(){d.querySelectorAll('.rv,.season__chart').forEach(function(el){if(io)io.observe(el);else el.classList.add('is-in')})}
// drawer
var drawer=d.getElementById('drawer'),mb=d.getElementById('menuBtn');
function setDrawer(o){drawer.classList.toggle('is-open',o);drawer.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o)}
mb.addEventListener('click',function(){setDrawer(true)});
d.getElementById('drawerClose').addEventListener('click',function(){setDrawer(false)});
drawer.addEventListener('click',function(e){if(e.target===drawer||e.target.closest('a'))setDrawer(false)});
// tabs
var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];sel(n);n.focus()}})});
d.querySelectorAll('[data-tab]').forEach(function(a){a.addEventListener('click',function(){sel(d.getElementById(a.getAttribute('data-tab')))})});
// lightbox
var items=[].slice.call(d.querySelectorAll('#gal [data-lb]')),lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lc=d.getElementById('lbCap'),cur=0,list=items,last=null;
function show(i){cur=(i+list.length)%list.length;var it=list[cur];li.src=it.getAttribute('data-lb');li.alt=it.getAttribute('data-cap');lc.textContent=it.getAttribute('data-cap')+'（'+(cur+1)+' / '+list.length+'）'}
function open(set,i,from){list=set;last=from;show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');b.style.overflow='hidden';d.getElementById('lbClose').focus()}
function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');b.style.overflow='';if(last)last.focus()}
items.forEach(function(it,i){it.addEventListener('click',function(){open(items,i,it)})});
var phs=[].slice.call(d.querySelectorAll('.entry [data-lb]'));
phs.forEach(function(it,i){it.addEventListener('click',function(){open(phs,i,it)})});
d.getElementById('lbClose').addEventListener('click',close);
d.getElementById('lbNext').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
d.getElementById('lbPrev').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});
// checklist
var cbs=[].slice.call(d.querySelectorAll('#check input'));
cbs.forEach(function(c){c.addEventListener('change',function(){var n=cbs.filter(function(x){return x.checked}).length;d.getElementById('checkNum').textContent=n;d.getElementById('checkDone').hidden=n!==cbs.length})});
// copy
function copyText(t,msg){var ok=function(){var m=d.getElementById('copyMsg');m.textContent=msg;clearTimeout(m._t);m._t=setTimeout(function(){m.textContent=''},2500)};
 function fb(){var ta=d.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';b.appendChild(ta);ta.select();try{d.execCommand('copy')}catch(e){}b.removeChild(ta);ok()}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,fb)}else fb()}
d.getElementById('copyBtn').addEventListener('click',function(){copyText('turi2001@alpha.ocn.ne.jp','メールアドレスをコピーしました')});
d.getElementById('addrBtn').addEventListener('click',function(){copyText('青森県三戸郡階上町大字道仏字浜久保20','住所をコピーしました')});
})();