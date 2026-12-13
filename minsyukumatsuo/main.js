(function(){
var body=document.body,intro=document.getElementById('intro'),done=false,t0=performance.now();
function finish(){if(done)return;done=true;intro.classList.add('open');body.classList.remove('is-intro');body.classList.add('ready');setTimeout(function(){intro.style.display='none';},560);}
window.__introDone=function(){return done&&intro.style.display==='none';};
var timer=setTimeout(finish,2750);
intro.querySelector('.skip').addEventListener('click',function(){clearTimeout(timer);finish();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done){clearTimeout(timer);finish();}});
// header + dock
var head=document.querySelector('.site-head'),dock=document.querySelector('.dock');
function onScroll(){var y=window.scrollY;head.classList.toggle('small',y>40);dock.classList.toggle('show',y>window.innerHeight*0.6);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
// drawer
var mb=document.querySelector('.menu-btn'),dr=document.getElementById('drawer');
mb.addEventListener('click',function(){var o=mb.getAttribute('aria-expanded')==='true';mb.setAttribute('aria-expanded',String(!o));dr.hidden=o;});
dr.addEventListener('click',function(e){if(e.target.tagName==='A'){mb.setAttribute('aria-expanded','false');dr.hidden=true;}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
// tabs
var tabs=[].slice.call(document.querySelectorAll('.tabs [role=tab]')),ink=document.querySelector('.tab-ink');
function placeInk(b){ink.style.width=b.offsetWidth+'px';ink.style.transform='translateX('+b.offsetLeft+'px)';}
tabs.forEach(function(b,i){b.addEventListener('click',function(){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('is-on',on);});placeInk(b);});
 b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click();}});});
placeInk(tabs[0]);window.addEventListener('resize',function(){placeInk(document.querySelector('.tabs [aria-selected=true]'));});
// seasons
var sb=[].slice.call(document.querySelectorAll('.season button'));
sb.forEach(function(b){b.addEventListener('click',function(){sb.forEach(function(x){x.setAttribute('aria-selected',x===b);});document.querySelectorAll('.chips').forEach(function(u){var on=u.dataset.s===b.dataset.s;u.hidden=!on;if(on){u.querySelectorAll('li').forEach(function(li){li.style.animation='none';li.offsetWidth;li.style.animation='';});}});});});
// strip
var strip=document.querySelector('.strip'),bar=document.querySelector('.sn-bar i');
function upd(){var m=strip.scrollWidth-strip.clientWidth;var r=strip.clientWidth/strip.scrollWidth;bar.style.width=(Math.min(1,r)*100)+'%';bar.style.transform='translateX('+(m>0?strip.scrollLeft/m*(1/r-1)*100:0)+'%)';}
strip.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
document.querySelector('.sn.prev').addEventListener('click',function(){strip.scrollBy({left:-strip.clientWidth*0.8,behavior:'smooth'});});
document.querySelector('.sn.next').addEventListener('click',function(){strip.scrollBy({left:strip.clientWidth*0.8,behavior:'smooth'});});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){li.src=z.dataset.full;li.alt=z.dataset.cap||'';lc.textContent=z.dataset.cap||'';lb.hidden=false;body.style.overflow='hidden';});});
function closeLb(){lb.hidden=true;body.style.overflow='';}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))closeLb();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb();});
// smooth details
document.querySelectorAll('.acc details').forEach(function(d){var s=d.querySelector('summary'),b=d.querySelector('.acc-body');
 s.addEventListener('click',function(e){e.preventDefault();if(d.open){var h=b.scrollHeight;b.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:300,easing:'ease'}).onfinish=function(){d.open=false;};}else{d.open=true;var h2=b.scrollHeight;b.animate([{height:'0px',opacity:0},{height:h2+'px',opacity:1}],{duration:350,easing:'ease'});}});});
})();