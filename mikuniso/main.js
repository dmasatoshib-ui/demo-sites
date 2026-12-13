(function(){
var t0=performance.now();var intro=document.getElementById('intro');var done=false;
var fl=document.getElementById('flakes');var ns='http://www.w3.org/2000/svg';
for(var i=0;i<26;i++){var c=document.createElementNS(ns,'circle');c.setAttribute('class','flake');c.setAttribute('cx',(i*37+11)%400);c.setAttribute('cy',(i*53)%160-20);c.setAttribute('r',(i%3)+1.6);c.style.animationDuration=(2.6+(i%5)*0.5)+'s';c.style.animationDelay=(-(i%7)*0.4)+'s';fl.appendChild(c);}
function finish(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('lock');window.__introMs=Math.round(performance.now()-t0);setTimeout(function(){intro.style.display='none';window.__introDone=true;},460);document.removeEventListener('keydown',kd);}
function kd(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();finish();}}
document.addEventListener('keydown',kd);
document.getElementById('skip').addEventListener('click',finish);
if(innerWidth>=700)document.getElementById('introSvg').setAttribute('preserveAspectRatio','xMidYMid meet');
var dur=matchMedia('(prefers-reduced-motion: reduce)').matches?1200:3200;setTimeout(finish,dur);
var b=document.body,bg=document.getElementById('burger');
bg.addEventListener('click',function(){var on=b.classList.toggle('navon');bg.setAttribute('aria-expanded',on);b.classList.toggle('lock',on);});
document.querySelectorAll('.spnav a').forEach(function(a){a.addEventListener('click',function(){b.classList.remove('navon');b.classList.remove('lock');bg.setAttribute('aria-expanded','false');});});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});});
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
function open(src,cap){li.src=src;li.alt=cap;lc.textContent=cap;lb.hidden=false;b.classList.add('lock');}
function close(){lb.hidden=true;b.classList.remove('lock');}
document.querySelectorAll('[data-lb]').forEach(function(el){el.addEventListener('click',function(){open(el.getAttribute('data-lb'),el.getAttribute('data-cap')||'');});});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-close'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
})();