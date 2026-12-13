(function(){
var intro=document.getElementById('intro'),body=document.body,done=false;
var T0=performance.now();function endIntro(){if(done)return;done=true;window.__introDone=true;window.__introMs=Math.round(performance.now()-T0);intro.classList.add('out');body.classList.remove('is-intro');setTimeout(function(){intro.style.display='none'},520);reveal();}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var t=setTimeout(endIntro,reduce?600:3100);
document.getElementById('skip').addEventListener('click',function(){clearTimeout(t);endIntro()});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar')){e.preventDefault();clearTimeout(t);endIntro();}});
// menu
var bg=document.getElementById('burger'),sp=document.getElementById('spnav');
function setMenu(o){bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');sp.classList.toggle('open',o);sp.setAttribute('aria-hidden',!o);body.style.overflow=o?'hidden':'';}
bg.addEventListener('click',function(){setMenu(bg.getAttribute('aria-expanded')!=='true')});
sp.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
// reveal
var io;
function reveal(){var els=document.querySelectorAll('.reveal');if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
 if(!io){io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{rootMargin:'0px 0px -8% 0px'});}
 els.forEach(function(e){io.observe(e)});}
// tabs
var tabs=[].slice.call(document.querySelectorAll('.t-tab'));
tabs.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){sel((i+1)%tabs.length);tabs[(i+1)%tabs.length].focus()}if(e.key==='ArrowLeft'){var j=(i-1+tabs.length)%tabs.length;sel(j);tabs[j].focus()}})});
function sel(i){tabs.forEach(function(b,j){b.setAttribute('aria-selected',i===j);document.getElementById(b.getAttribute('aria-controls')).classList.toggle('on',i===j)});}
// gallery filter
var items=[].slice.call(document.querySelectorAll('.g-item'));
document.querySelectorAll('.g-filter button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.g-filter button').forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;applyMore(f);items.forEach(function(it){var show=f==='all'||it.dataset.cat===f;it.classList.toggle('hide',!show);if(show)it.classList.add('in')})})});
var LIM=12,gm=document.getElementById('gMore'),expanded=false;
function applyMore(f){items.forEach(function(it,i){it.classList.toggle('more',f==='all'&&!expanded&&i>=LIM)});gm.hidden=!(f==='all'&&!expanded);}
applyMore('all');gm.addEventListener('click',function(){expanded=true;applyMore('all');items.forEach(function(it){it.classList.add('in')})});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),cur=0,last=null;
function vis(){return items.filter(function(x){return !x.classList.contains('hide')&&!x.classList.contains('more')})}
function open(it){var v=vis();cur=v.indexOf(it);show();lb.hidden=false;body.style.overflow='hidden';last=it;lb.querySelector('.lb-close').focus();}
function show(){var v=vis(),it=v[cur];li.src=it.dataset.src;li.alt=it.dataset.cap;lc.textContent=it.dataset.cap+'（'+(cur+1)+' / '+v.length+'）';}
function close(){lb.hidden=true;body.style.overflow='';if(last)last.focus();}
function step(d){var v=vis();cur=(cur+d+v.length)%v.length;show();}
items.forEach(function(it){it.addEventListener('click',function(){open(it)})});
lb.querySelector('.lb-close').addEventListener('click',close);
lb.querySelector('.lb-prev').addEventListener('click',function(){step(-1)});
lb.querySelector('.lb-next').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)step(dx<0?1:-1)});
})();