(function(){
var body=document.body,intro=document.getElementById('intro'),skip=document.getElementById('skip');
var t0=performance.now(),done=false,timer;
window.__introDone=false;
function finish(){
  if(done)return;done=true;clearTimeout(timer);
  intro.classList.add('out');
  body.classList.remove('intro-on');body.classList.add('ready');
  setTimeout(function(){intro.style.display='none';window.__introDone=true;window.__introMs=Math.round(performance.now()-t0);},460);
  document.removeEventListener('keydown',onKey);
}
function onKey(e){if(['Escape','Enter',' ','Spacebar'].indexOf(e.key)>-1){e.preventDefault();finish();}}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
timer=setTimeout(finish,reduce?600:2650);
skip.addEventListener('click',finish);
document.addEventListener('keydown',onKey);
setTimeout(function(){try{skip.focus({preventScroll:true})}catch(e){}},50);

/* header / progress / rail */
var hd=document.querySelector('.hd'),bar=document.querySelector('.prog span'),dot=document.querySelector('.rail-dot'),rail=document.querySelector('.rail');
function onScroll(){
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight,p=h>0?Math.min(1,y/h):0;
  hd.classList.toggle('scrolled',y>8);
  body.classList.toggle('scrolled-far',y>innerHeight*.6);
  bar.style.transform='scaleX('+p+')';
  if(rail.offsetHeight)dot.style.top=(p*(rail.offsetHeight-7))+'px';
  flowUpdate();
}
/* flow steps */
var fl=document.getElementById('flList'),steps=[].slice.call(fl.querySelectorAll('.fl-step'));
function flowUpdate(){
  var on=0;steps.forEach(function(s,i){var r=s.getBoundingClientRect();if(r.top<innerHeight*.78){s.classList.add('on');on=i+1;}});
  fl.style.setProperty('--p',steps.length>1?Math.max(0,(on-1)/(steps.length-1)):0);
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

/* reveal */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
}else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}

/* tabs */
var tabs=[].slice.call(document.querySelectorAll('.tab')),ink=document.querySelector('.tab-ink');
function sel(t){tabs.forEach(function(b,i){var on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.dataset.tab).hidden=!on;if(on)ink.style.transform='translateX('+(i*100)+'%)';});}
tabs.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(n){sel(n);n.focus();}});});

/* menu */
var mb=document.getElementById('menuBtn'),gn=document.getElementById('gnav');
function setNav(o){body.classList.toggle('nav-open',o);mb.setAttribute('aria-expanded',o);gn.setAttribute('aria-hidden',!o);mb.querySelector('.mb-tx').textContent=o?'CLOSE':'MENU';}
mb.addEventListener('click',function(){setNav(!body.classList.contains('nav-open'))});
gn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false)})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&body.classList.contains('nav-open'))setNav(false)});

/* lightbox */
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap'),lx=document.getElementById('lbx');
document.querySelectorAll('.ph').forEach(function(b){b.addEventListener('click',function(){var im=b.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=b.dataset.cap||'';lb.hidden=false;lx.focus();})});
function closeLb(){lb.hidden=true}
lx.addEventListener('click',closeLb);lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
})();
