(function(){
var d=document,b=d.body,intro=d.getElementById('intro');
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function endIntro(){if(!intro||intro.classList.contains('is-gone'))return;clearTimeout(window.__introTimer);intro.classList.add('is-gone');b.classList.remove('is-intro');setTimeout(function(){reveal()},100)}
window.__endIntro=endIntro;
if(rm){intro.classList.add('is-gone');b.classList.remove('is-intro')}else{window.__introTimer=setTimeout(endIntro,3050)}
d.getElementById('skip').addEventListener('click',endIntro);
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!intro.classList.contains('is-gone'))endIntro();else if(!lb.hidden)closeLb();else if(drawer.classList.contains('is-open'))toggleDrawer(false)}else if(!lb.hidden){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}});
// header & fab
var hd=d.getElementById('hd'),fab=d.getElementById('fab');
function onScroll(){var y=scrollY;hd.classList.toggle('is-scrolled',y>10);fab.classList.toggle('is-on',y>420)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// drawer
var burger=d.getElementById('burger'),drawer=d.getElementById('drawer');
function toggleDrawer(o){drawer.classList.toggle('is-open',o);burger.setAttribute('aria-expanded',o?'true':'false')}
burger.addEventListener('click',function(){toggleDrawer(!drawer.classList.contains('is-open'))});
drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){toggleDrawer(false)})});
// reveal
var io;function reveal(){var els=d.querySelectorAll('.rv:not(.is-in)');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});
 els.forEach(function(e){io.observe(e)})}
if(rm)reveal();
// generic tab groups
function group(btnSel,attr,prefix){var bs=d.querySelectorAll(btnSel);bs.forEach(function(btn){btn.addEventListener('click',function(){bs.forEach(function(x){var on=x===btn;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',on?'true':'false');var p=d.getElementById(prefix+x.dataset[attr]);if(p){p.hidden=!on;if(on)p.querySelectorAll('.rv').forEach(function(r){r.classList.add('is-in')})}})})})}
group('[data-tab]','tab','p-');group('[data-y]','y','yp-');group('[data-store]','store','sp-');group('[data-acc]','acc','ap-');
// lightbox
var lb=d.getElementById('lb'),lbImg=d.getElementById('lbImg'),lbTitle=d.getElementById('lbTitle'),list=[],idx=0,last=null;
function visibleTriggers(scope){return [].slice.call(scope.querySelectorAll('[data-lb]')).filter(function(e){return e.offsetParent!==null})}
function show(i){idx=(i+list.length)%list.length;var t=list[idx];lbImg.src='img/'+t.dataset.lb+'.jpg';lbImg.alt=t.dataset.title;lbTitle.textContent=t.dataset.title}
function step(n){show(idx+n)}
function openLb(t){var scope=t.closest('.panel,.st,.limited,.kodawari,.hero')||d;list=visibleTriggers(scope);if(!list.length)list=[t];last=t;show(Math.max(0,list.indexOf(t)));lb.hidden=false;b.style.overflow='hidden';d.getElementById('lbClose').focus({preventScroll:true})}
function closeLb(){lb.hidden=true;b.style.overflow='';if(last)last.focus({preventScroll:true})}
d.querySelectorAll('[data-lb]').forEach(function(t){t.addEventListener('click',function(){openLb(t)})});
d.getElementById('lbPrev').addEventListener('click',function(){step(-1)});d.getElementById('lbNext').addEventListener('click',function(){step(1)});
d.getElementById('lbClose').addEventListener('click',closeLb);d.getElementById('lbBg').addEventListener('click',closeLb);
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)step(dx<0?1:-1)});
})();
