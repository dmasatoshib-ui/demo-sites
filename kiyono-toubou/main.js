(function(){
var intro=document.getElementById('intro'),body=document.body,done=false,timer;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;clearTimeout(timer);intro.classList.add('is-done');body.classList.remove('is-intro');intro.setAttribute('aria-hidden','true');setTimeout(revealHero,80)}
timer=setTimeout(finish,reduce?250:3100);
intro.addEventListener('click',finish);
intro.addEventListener('touchstart',finish,{passive:true});
document.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();finish()});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();finish()}});
function revealHero(){document.querySelectorAll('.hero .rv').forEach(function(el,i){setTimeout(function(){el.classList.add('is-in')},i*110)})}
// reveal
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var el=e.target;if(el.closest('.hero')&&!done)return;el.classList.add('is-in');io.unobserve(el);if(el.classList.contains('spec')||el.closest('.spec'))count(el)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
document.querySelectorAll('.rv').forEach(function(el){if(el.closest('.hero'))return;io?io.observe(el):el.classList.add('is-in')});
function count(el){var c=el.querySelector('.cnt');if(!c||c.dataset.done)return;c.dataset.done=1;var to=+c.dataset.to,s=performance.now();if(reduce){c.textContent=to;return}function f(t){var p=Math.min(1,(t-s)/900);c.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
// calendar pop
var calIO='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-shown');calIO.unobserve(e.target)}})},{threshold:.2}):null;
document.querySelectorAll('.cal-panel').forEach(function(p){p.querySelectorAll('.cal__d span.on').forEach(function(s,i){s.style.transitionDelay=(i*35)+'ms'});calIO?calIO.observe(p):p.classList.add('is-shown')});
// tabs
document.querySelectorAll('[role=tablist]').forEach(function(list){var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
 function sel(t,focus){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on&&p.classList.contains('cal-panel')){p.classList.remove('is-shown');void p.offsetWidth;p.classList.add('is-shown')}});if(focus)t.focus()}
 tabs.forEach(function(t,i){t.tabIndex=t.getAttribute('aria-selected')==='true'?0:-1;t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){sel(tabs[(i+1)%tabs.length],1)}if(e.key==='ArrowLeft'){sel(tabs[(i-1+tabs.length)%tabs.length],1)}})})});
// drawer
var dr=document.getElementById('drawer'),mb=document.getElementById('menuBtn');
function od(){dr.classList.add('is-open');dr.setAttribute('aria-hidden','false');mb.setAttribute('aria-expanded','true')}
function cd(){dr.classList.remove('is-open');dr.setAttribute('aria-hidden','true');mb.setAttribute('aria-expanded','false')}
mb.addEventListener('click',od);document.getElementById('drawerClose').addEventListener('click',cd);
dr.addEventListener('click',function(e){if(e.target===dr)cd()});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',cd)});
// copy
var cb=document.getElementById('copyBtn'),cm=document.getElementById('copyMsg'),addr='fuu.ichiro@gmail.com';
cb.addEventListener('click',function(){function ok(){cm.textContent='メールアドレスをコピーしました'}function fb(){var t=document.createElement('textarea');t.value=addr;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){cm.textContent=addr}document.body.removeChild(t)}
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,fb)}else fb()});
// lightbox
var items=[].slice.call(document.querySelectorAll('#gal button')),lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),cur=0,lastF;
function show(i){cur=(i+items.length)%items.length;var im=items[cur].querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=im.alt+'（'+(cur+1)+'/'+items.length+'）'}
function open(i){lastF=document.activeElement;show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');document.getElementById('lbClose').focus()}
function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');if(lastF)lastF.focus()}
items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
document.getElementById('lbNext').addEventListener('click',function(){show(cur+1)});
document.getElementById('lbPrev').addEventListener('click',function(){show(cur-1)});
document.getElementById('lbClose').addEventListener('click',close);
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.classList.contains('is-open')){if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)}else if(e.key==='Escape'&&dr.classList.contains('is-open'))cd()});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(cur+(dx<0?1:-1));sx=null});
})();