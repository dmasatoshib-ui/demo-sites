(function(){
var t0=performance.now(),b=document.body,intro=document.getElementById('intro'),done=false;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;intro.classList.add('out');b.classList.remove('intro-on');
 setTimeout(function(){intro.classList.add('gone');intro.setAttribute('aria-hidden','true');window.__introDone=true;window.__introMs=Math.round(performance.now()-t0);},560);
 document.removeEventListener('keydown',key);}
function key(e){if(['Escape','Enter',' ','Spacebar'].indexOf(e.key)>-1){e.preventDefault();finish();}}
document.addEventListener('keydown',key);
document.getElementById('skip').addEventListener('click',finish);
setTimeout(finish,reduce?300:2700);
// header
var hd=document.querySelector('.hd');addEventListener('scroll',function(){hd.classList.toggle('scrolled',scrollY>10)},{passive:true});
// menu
var mb=document.getElementById('menuBtn'),gn=document.getElementById('gnav');
function setNav(o){b.classList.toggle('nav-open',o);mb.setAttribute('aria-expanded',o);if(o){gn.hidden=false;b.style.overflow='hidden';}else{b.style.overflow='';setTimeout(function(){if(!b.classList.contains('nav-open'))gn.hidden=true;},300);}}
mb.addEventListener('click',function(){setNav(!b.classList.contains('nav-open'))});
gn.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.keyline,.flow li').forEach(function(el){io.observe(el)});
// tabs
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});t.scrollIntoView({block:'nearest',inline:'nearest'});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(n){e.preventDefault();sel(n);n.focus();}})});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap'),last=null;
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){var im=z.querySelector('img');last=z;li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=z.getAttribute('data-cap')||im.alt;lb.hidden=false;b.style.overflow='hidden';document.getElementById('lbx').focus();})});
function closeLb(){lb.hidden=true;b.style.overflow='';if(last)last.focus();}
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb();if(e.key==='Escape'&&b.classList.contains('nav-open'))setNav(false);});
})();