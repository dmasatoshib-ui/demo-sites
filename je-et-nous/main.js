(function(){
var body=document.body,intro=document.getElementById('intro'),t0=performance.now(),done=false;
var DUR=matchMedia('(prefers-reduced-motion: reduce)').matches?800:3200;
function finish(){if(done)return;done=true;intro.classList.add('leaving');body.classList.remove('is-intro');
 window.__introMs=Math.round(performance.now()-t0);
 setTimeout(function(){intro.classList.add('gone');window.__introDone=true;},460);
 document.removeEventListener('keydown',onKey);}
function onKey(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();finish();}}
document.addEventListener('keydown',onKey);
document.getElementById('skip').addEventListener('click',finish);
setTimeout(finish,DUR);
// nav
var mb=document.getElementById('menuBtn'),nav=document.getElementById('gnav');
function setNav(o){body.classList.toggle('nav-open',o);mb.setAttribute('aria-expanded',o?'true':'false');mb.querySelector('.mlabel').textContent=o?'Close':'Menu';}
mb.addEventListener('click',function(){setNav(!body.classList.contains('nav-open'));});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false);});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setNav(false);closeLb();}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
// scrolled
var lastY=scrollY;function onScroll(){var y=scrollY;body.classList.toggle('scrolled',y>innerHeight*.5);var nearEnd=y+innerHeight>document.documentElement.scrollHeight-160;if(Math.abs(y-lastY)>6||nearEnd){body.classList.toggle('up',y<lastY||nearEnd);lastY=y;}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// band crossfade
var bi=document.querySelectorAll('.band img'),bk=0;
setInterval(function(){bi[bk].classList.remove('on');bk=(bk+1)%bi.length;bi[bk].classList.add('on');},3600);
// filter
var tabs=document.querySelectorAll('.tabs [role=tab]'),items=document.querySelectorAll('.item'),cnt=document.getElementById('cnt');
tabs.forEach(function(t){t.addEventListener('click',function(){
 tabs.forEach(function(x){x.setAttribute('aria-selected',x===t?'true':'false');});
 var f=t.dataset.f,n=0;
 items.forEach(function(it){var show=f==='all'||it.dataset.cat===f;it.classList.toggle('hide',!show);it.classList.remove('pop');if(show){n++;it.classList.add('in');void it.offsetWidth;it.classList.add('pop');}});
 cnt.textContent=n;t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});});});
// lightbox
var lb=document.getElementById('lb'),lbimg=document.getElementById('lbimg'),lbcap=document.getElementById('lbcap'),last=null;
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){last=z;lbimg.src=z.dataset.src;lbimg.alt=z.dataset.cap;lbcap.textContent=z.dataset.cap;lb.hidden=false;body.classList.add('lb-open');document.getElementById('lbx').focus();});});
function closeLb(){if(lb.hidden)return;lb.hidden=true;body.classList.remove('lb-open');if(last)last.focus({preventScroll:true});}
window.closeLb=closeLb;
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
})();
