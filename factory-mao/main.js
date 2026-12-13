(function(){
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var intro=document.getElementById('intro'),done=false,timer;
function endIntro(){if(done)return;done=true;clearTimeout(timer);intro.classList.add('is-done');document.body.classList.remove('is-intro');setTimeout(function(){intro.setAttribute('aria-hidden','true')},700)}
timer=setTimeout(endIntro,reduce?900:3300);
intro.addEventListener('click',endIntro);
document.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();endIntro()});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();endIntro()}});
/* drawer */
var dr=document.getElementById('drawer'),mb=document.getElementById('menuBtn');
function setDr(o){dr.classList.toggle('is-open',o);dr.setAttribute('aria-hidden',o?'false':'true');mb.setAttribute('aria-expanded',o?'true':'false')}
mb.addEventListener('click',function(){setDr(true)});
document.getElementById('drawerClose').addEventListener('click',function(){setDr(false)});
dr.addEventListener('click',function(e){if(e.target===dr||e.target.tagName==='A')setDr(false)});
/* hero slideshow */
var hi=[].slice.call(document.querySelectorAll('.hero__img')),hd=[].slice.call(document.querySelectorAll('.hero__dot')),hc=document.getElementById('heroCap'),cur=0,ht;
function showH(n){cur=(n+hi.length)%hi.length;hi.forEach(function(im,k){im.classList.toggle('is-on',k===cur)});hd.forEach(function(d,k){d.classList.toggle('is-on',k===cur)});hc.style.opacity='0';clearTimeout(hc._t);hc._t=setTimeout(function(){hc.textContent=window.HERO[cur];hc.style.opacity='1'},reduce?0:650)}
function runH(){clearInterval(ht);if(!reduce)ht=setInterval(function(){showH(cur+1)},4800)}
hd.forEach(function(d){d.addEventListener('click',function(){showH(+d.dataset.h);runH()})});
hi.forEach(function(im){im.loading='eager'});runH();
/* filter */
var chips=[].slice.call(document.querySelectorAll('.chip')),items=[].slice.call(document.querySelectorAll('.wk'));
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.dataset.f;chips.forEach(function(x){var on=x===c;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on?'true':'false')});items.forEach(function(it){it.hidden=!(f==='all'||it.dataset.c===f)})})});
/* lightbox */
var W=window.WORKS,lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),idx=0,last=null;
function vis(){return items.filter(function(it){return !it.hidden}).map(function(it){return +it.querySelector('button').dataset.i})}
function render(){var w=W[idx],v=vis(),p=v.indexOf(idx);li.src='./img/'+w.f+'.jpg';li.alt=w.t;lc.innerHTML='';var em=document.createElement('em');em.textContent=(p+1)+' / '+v.length+'　'+w.c;var s=document.createElement('small');s.textContent=w.n;lc.appendChild(em);lc.appendChild(document.createTextNode(w.t));lc.appendChild(s)}
function openLb(i){idx=i;last=document.activeElement;render();lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';document.getElementById('lbClose').focus({preventScroll:true})}
function closeLb(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';if(last)last.focus({preventScroll:true})}
function step(d){var v=vis(),p=v.indexOf(idx);idx=v[(p+d+v.length)%v.length];render()}
document.querySelectorAll('.wk__btn').forEach(function(b){b.addEventListener('click',function(){openLb(+b.dataset.i)})});
document.getElementById('lbClose').addEventListener('click',closeLb);
document.getElementById('lbPrev').addEventListener('click',function(){step(-1)});
document.getElementById('lbNext').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)});
var sx=null,sy=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);sx=null});
/* copy */
var cb=document.getElementById('copyBtn'),cm=document.getElementById('copyMsg'),addr='master@factory-mao.com';
function ok(){cm.textContent='メールアドレスをコピーしました'}
function fb(){var t=document.createElement('textarea');t.value=addr;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy');ok()}catch(e){cm.textContent='コピーできませんでした：'+addr}document.body.removeChild(t)}
cb.addEventListener('click',function(){if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,fb)}else fb()});
/* reveal */
var rv=[].slice.call(document.querySelectorAll('.sec__hd,.sv,.st-card,.nw,.fls li,.co,.ct'));
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){e.classList.add('rv');io.observe(e)})}
})();