(function(){
var t0=performance.now(),done=false,body=document.body,intro=document.getElementById('intro');
window.__introDone=false;
function finish(){if(done)return;done=true;intro.classList.add('out');body.classList.remove('is-intro');body.classList.add('ready');window.__introMs=Math.round(performance.now()-t0);
 setTimeout(function(){intro.style.display='none';window.__introDone=true;},520);}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var timer=setTimeout(finish,reduce?600:3050);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(timer);finish();});
document.addEventListener('keydown',function(e){if(done)return;if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space'){e.preventDefault();clearTimeout(timer);finish();}});
// calendar
var cals=document.getElementById('cals');
[[2026,12,[2,3,9,10,16,17,23,24,30,31]],[2027,1,[1,2,3,6,7,13,14,20,21,27,28]]].forEach(function(c){
 var y=c[0],m=c[1],off=c[2],first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate();
 var h='<div class="cal"><h4>'+y+'年 '+m+'月</h4><table><tr>'+['日','月','火','水','木','金','土'].map(function(d){return '<th>'+d+'</th>'}).join('')+'</tr><tr>';
 var col=0;for(var i=0;i<first;i++){h+='<td></td>';col++;}
 for(var d=1;d<=days;d++){if(col===7){h+='</tr><tr>';col=0;}h+='<td class="'+(off.indexOf(d)>=0?'off':'')+'"><span>'+d+'</span></td>';col++;}
 while(col<7){h+='<td></td>';col++;}h+='</tr></table></div>';cals.insertAdjacentHTML('beforeend',h);});
// tabs
document.querySelectorAll('.tabs').forEach(function(tl){var btns=tl.querySelectorAll('[role=tab]');
 btns.forEach(function(b){b.addEventListener('click',function(){btns.forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on);});});});});
// reveal
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in');});
// sp nav
var bg=document.getElementById('burger'),nav=document.getElementById('spnav');
function setNav(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);nav.setAttribute('aria-hidden',!o);bg.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');body.style.overflow=o?'hidden':'';}
bg.addEventListener('click',function(){setNav(!nav.classList.contains('open'));});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false);});});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),items=[],idx=0;
function vis(){return Array.prototype.filter.call(document.querySelectorAll('.zoom'),function(z){return z.offsetParent!==null;});}
function show(i){idx=(i+items.length)%items.length;var z=items[idx];li.src=z.dataset.full;li.alt=z.dataset.cap||'';lc.textContent=z.dataset.cap||'';}
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){items=vis();show(items.indexOf(z));lb.hidden=false;body.style.overflow='hidden';lb.querySelector('.lb-close').focus();});});
function close(){lb.hidden=true;body.style.overflow='';}
lb.querySelector('.lb-close').addEventListener('click',close);
lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1);});
})();
