(function(){
var intro=document.getElementById('intro'),done=false;
function end(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('lock');setTimeout(function(){intro.style.display='none';},460);}
var timer=setTimeout(end,3050);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(timer);end();});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();clearTimeout(timer);end();}});
var btn=document.getElementById('menuBtn'),menu=document.getElementById('menu');
function setMenu(on){menu.classList.toggle('on',on);btn.classList.toggle('on',on);document.body.classList.toggle('menu-open',on);document.body.style.overflow=on?'hidden':'';}
btn.addEventListener('click',function(){setMenu(!menu.classList.contains('on'));});
menu.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){
 document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b);});
 document.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',p.id===b.dataset.t);});
 b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});});});
var modal=document.getElementById('modal'),mi=modal.querySelector('img'),mp=modal.querySelector('p');
document.querySelectorAll('img.zoom').forEach(function(im){im.addEventListener('click',function(){mi.src=im.getAttribute('src');mi.alt=im.alt;mp.textContent=im.alt;modal.classList.add('on');modal.setAttribute('aria-hidden','false');});});
function closeM(){modal.classList.remove('on');modal.setAttribute('aria-hidden','true');}
modal.addEventListener('click',function(e){if(e.target!==mi)closeM();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();});
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
})();