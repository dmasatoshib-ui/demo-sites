(function(){
var d=document,b=d.body,intro=d.getElementById('intro');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function endIntro(){if(!intro||intro.classList.contains('is-out'))return;clearTimeout(window.__introTimer);intro.classList.add('is-out');b.classList.remove('is-intro');setTimeout(function(){intro.classList.add('is-gone')},600)}
window.__endIntro=endIntro;
if(rm){intro.classList.add('is-out','is-gone');b.classList.remove('is-intro')}else{window.__introTimer=setTimeout(endIntro,3200)}
d.getElementById('skip').addEventListener('click',endIntro);
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!intro.classList.contains('is-out'))endIntro();else if(!lb.hidden)closeLb();else if(dr.classList.contains('is-open'))toggle(false)}});
// drawer
var bg=d.getElementById('burger'),dr=d.getElementById('drawer');
function toggle(o){dr.classList.toggle('is-open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');dr.setAttribute('aria-hidden',!o);b.style.overflow=o?'hidden':''}
bg.addEventListener('click',function(){toggle(!dr.classList.contains('is-open'))});
dr.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){toggle(false)})});
// tabs
var tabs=[].slice.call(d.querySelectorAll('.tab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;d.getElementById('p-'+x.dataset.tab).hidden=!on});
 d.querySelectorAll('#p-'+t.dataset.tab+' .rv').forEach(function(e){e.classList.add('is-in')})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];n.focus();sel(n)}})});
// lightbox
var lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lt=d.getElementById('lbTitle'),lp=d.getElementById('lbPrice'),ld=d.getElementById('lbDesc'),grp=[],idx=0,last=null;
function show(i){idx=(i+grp.length)%grp.length;var e=grp[idx];li.src=e.dataset.src;li.alt=e.dataset.title||'';lt.textContent=e.dataset.title||'';lp.textContent=e.dataset.price||'';ld.textContent=e.dataset.desc||'';
 var multi=grp.length>1;d.getElementById('lbPrev').hidden=!multi;d.getElementById('lbNext').hidden=!multi}
function openLb(e){last=e;grp=[].slice.call(d.querySelectorAll('[data-lb="'+e.dataset.lb+'"]'));show(grp.indexOf(e));lb.hidden=false;b.style.overflow='hidden';d.getElementById('lbClose').focus()}
function closeLb(){lb.hidden=true;b.style.overflow='';li.removeAttribute('src');if(last)last.focus({preventScroll:true})}
d.addEventListener('click',function(e){var t=e.target.closest('[data-lb]');if(t){e.preventDefault();openLb(t)}});
d.getElementById('lbClose').addEventListener('click',closeLb);
d.getElementById('lbPrev').addEventListener('click',function(){show(idx-1)});
d.getElementById('lbNext').addEventListener('click',function(){show(idx+1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(idx+(dx<0?1:-1));sx=null});
// reveal
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('is-in')});
// fab
var fab=d.getElementById('fab');function onS(){fab.classList.toggle('is-on',scrollY>innerHeight*.6)}addEventListener('scroll',onS,{passive:true});onS();
})();