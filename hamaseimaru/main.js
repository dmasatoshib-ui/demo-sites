(function(){
var sv=document.querySelector('.intro-stage svg');if(sv&&window.innerWidth<700)sv.setAttribute('viewBox','78 30 272 270');
var b=document.body,intro=document.getElementById('intro'),done=false;
function end(){if(done)return;done=true;intro.classList.add('is-out');setTimeout(function(){intro.style.display='none';b.classList.remove('is-intro');},450);}
setTimeout(end,3000);
document.getElementById('skip').addEventListener('click',end);
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();end();}});
var mb=document.getElementById('menuBtn'),sm=document.getElementById('spMenu');
function setM(o){sm.classList.toggle('is-open',o);sm.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o);b.style.overflow=o?'hidden':'';}
mb.addEventListener('click',function(){setM(true)});sm.querySelector('.close').addEventListener('click',function(){setM(false)});
sm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setM(false)})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target);}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var tabs=document.querySelectorAll('[role=tab]');
tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});});});
var m=document.getElementById('modal'),mi=m.querySelector('img'),mc=m.querySelector('figcaption');
document.querySelectorAll('.ph').forEach(function(p){p.addEventListener('click',function(){var im=p.querySelector('img');mi.src=im.getAttribute('src');mi.alt=im.alt;mc.textContent=p.getAttribute('data-cap')||im.alt;m.hidden=false;});});
function cl(){m.hidden=true;}
m.querySelector('button').addEventListener('click',cl);m.addEventListener('click',function(e){if(e.target===m)cl();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!m.hidden)cl();if(sm.classList.contains('is-open'))setM(false);}});
})();