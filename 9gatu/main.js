(function(){
var intro=document.getElementById('intro'),done=false,body=document.body;
window.__introDone=function(){return done};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){ if(done)return; done=true; intro.classList.add('open'); body.classList.remove('is-intro'); body.classList.add('ready');
  setTimeout(function(){intro.classList.add('gone')},1000); }
var t1=setTimeout(function(){intro.classList.add('open')},reduce?50:2350);
var t2=setTimeout(finish,reduce?80:2400);
function skip(){clearTimeout(t1);clearTimeout(t2);finish()}
intro.querySelector('.skip').addEventListener('click',skip);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!done)skip();else closeLb()}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=((i%4)*0.08)+'s';io.observe(el)});
// header
var head=document.getElementById('head');
function onS(){head.classList.toggle('scrolled',window.scrollY>30)} window.addEventListener('scroll',onS,{passive:true}); onS();
// burger
var bg=document.getElementById('burger'),nav=document.getElementById('nav');
bg.addEventListener('click',function(){var o=nav.classList.toggle('on');bg.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('on');bg.setAttribute('aria-expanded',false)})});
// lightbox
var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbc=lb.querySelector('figcaption');
document.querySelectorAll('.g, figure.zoomable').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img');lbi.src=im.getAttribute('src');lbi.alt=im.alt;var c=f.querySelector('figcaption');lbc.textContent=c?c.textContent:im.alt;lb.classList.add('on');lb.setAttribute('aria-hidden','false')})});
function closeLb(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true')}
lb.addEventListener('click',function(e){if(e.target!==lbi)closeLb()});
})();