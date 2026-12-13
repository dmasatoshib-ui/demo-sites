(function(){
var intro=document.getElementById('intro'),t0=performance.now(),done=false;
function finish(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('intro-on');window.__introMs=Math.round(performance.now()-t0);setTimeout(function(){intro.classList.add('gone');window.__introDone=true;},560);}
requestAnimationFrame(function(){requestAnimationFrame(function(){intro.classList.add('open');});});
var timer=setTimeout(finish,2950);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(timer);finish();});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();clearTimeout(timer);finish();}});
/* calendars */
function cal(id,y,m,off,sp){var el=document.getElementById(id);var h='';['日','月','火','水','木','金','土'].forEach(function(w){h+='<span class="w">'+w+'</span>';});
 var first=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate();for(var i=0;i<first;i++)h+='<span></span>';
 for(var d=1;d<=n;d++){var c='d'+(off.indexOf(d)>=0?' off':'')+(sp.indexOf(d)>=0?' sp':'');h+='<span class="'+c+'">'+d+'</span>';}el.innerHTML=h;}
cal('cal-12',2026,12,[1,8,9,15,16,22,30,31],[29]);
cal('cal-1',2027,1,[1,2,3,4,12,13,19,20,26],[5]);
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(function(e){io.observe(e);});
/* tabs */
var tabs=document.querySelectorAll('.tabs button');
tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});});});
/* nav */
var bg=document.getElementById('burger');
bg.addEventListener('click',function(){var on=document.body.classList.toggle('navon');bg.setAttribute('aria-expanded',on);});
document.querySelectorAll('.spnav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('navon');bg.setAttribute('aria-expanded',false);});});
/* lightbox */
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
document.querySelectorAll('.zoomable,.zfig').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=im.alt;lb.hidden=false;document.body.style.overflow='hidden';});});
function close(){lb.hidden=true;document.body.style.overflow='';}
lb.addEventListener('click',function(e){if(e.target!==li)close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close();});
})();