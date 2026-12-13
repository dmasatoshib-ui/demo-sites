(function(){
var t0=performance.now();var body=document.body;var intro=document.getElementById('intro');var done=false;
function finish(){if(done)return;done=true;intro.classList.add('out');body.classList.remove('intro-on');window.__introMs=Math.round(performance.now()-t0);window.__introDone=true;setTimeout(function(){intro.style.display='none';},500);reveal();}
var timer=setTimeout(finish,3000);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(timer);finish();});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();clearTimeout(timer);finish();}});
// reveal
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function reveal(){document.querySelectorAll('.rv').forEach(function(el){if(io)io.observe(el);else el.classList.add('in');});}
// nav
var btn=document.getElementById('menuBtn');var mtx=btn.querySelector('.mtx');
function setNav(o){body.classList.toggle('nav-open',o);btn.setAttribute('aria-expanded',o);mtx.textContent=o?'とじる':'メニュー';}
btn.addEventListener('click',function(){setNav(!body.classList.contains('nav-open'));});
document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){setNav(false);});});
// tabs
var tabs=[].slice.call(document.querySelectorAll('.tab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
tabs.forEach(function(t){t.addEventListener('click',function(){sel(t);});});
document.querySelectorAll('[data-jump]').forEach(function(b){b.addEventListener('click',function(){sel(document.getElementById('t-'+b.dataset.jump));document.getElementById('menu').scrollIntoView({behavior:'smooth'});});});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbimg');
document.querySelectorAll('button.ph').forEach(function(b){b.addEventListener('click',function(){var im=b.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;document.getElementById('lbn').textContent=b.dataset.name||im.alt;document.getElementById('lbp').textContent=b.dataset.price||'';document.getElementById('lbd').textContent=b.dataset.desc||'';lb.hidden=false;body.classList.add('lb-open');});});
function closeLb(){lb.hidden=true;body.classList.remove('lb-open');}
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!lb.hidden)closeLb();if(body.classList.contains('nav-open'))setNav(false);}});
})();
