(function(){
var d=document,b=d.body,intro=d.getElementById('intro'),done=false,timers=[];
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.__introDone=function(){return done};
function finish(fast){
  if(done)return;done=true;timers.forEach(clearTimeout);
  intro.classList.add('open');b.classList.remove('is-intro');
  setTimeout(function(){intro.classList.add('gone');reveal()},fast?900:900);
  setTimeout(reveal,60);
}
if(reduce){intro.classList.add('gone');b.classList.remove('is-intro');done=true}
else{
  var s=intro.querySelector('.sugar');
  var cols=['#fff','#fff','#ffe3a8','#f6c1c8'];for(var i=0;i<48;i++){var e=d.createElement('i');e.style.background=cols[i%4];var a=Math.random()*Math.PI*2,r=90+Math.random()*Math.min(innerWidth,innerHeight)*.42;
    e.style.left='50%';e.style.top='38%';e.style.setProperty('--dx',Math.cos(a)*r+'px');e.style.setProperty('--dy',Math.sin(a)*r+'px');
    e.style.animationDelay=(1.05+Math.random()*.5)+'s';var z=4+Math.random()*7;e.style.width=e.style.height=z+'px';s.appendChild(e)}
  var gift=intro.querySelector('.gift');
  function place(){var g=gift.getBoundingClientRect();s.querySelectorAll('i').forEach(function(e){e.style.left=(g.left+g.width/2)+'px';e.style.top=(g.top+g.height*.3)+'px'})}
  place();
  timers.push(setTimeout(function(){finish(false)},2450));
  intro.querySelector('.skip').addEventListener('click',function(){finish(true)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done)finish(true)});
}
// reveal
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08}):null;
function reveal(){d.querySelectorAll('.rv:not(.in)').forEach(function(el){if(!io||reduce)el.classList.add('in');else io.observe(el)})}
if(done)reveal();
// header
var hd=d.getElementById('hd'),last=0,tt=d.querySelector('.totop');
addEventListener('scroll',function(){var y=scrollY;hd.classList.toggle('hide',y>last&&y>400&&!b.classList.contains('sheet-on'));last=y;tt.classList.toggle('on',y>700)},{passive:true});
// sheet
var mb=d.getElementById('menuBtn');function sheet(on){b.classList.toggle('sheet-on',on);mb.setAttribute('aria-expanded',on)}
mb.addEventListener('click',function(){sheet(!b.classList.contains('sheet-on'))});
d.getElementById('sheetBg').addEventListener('click',function(){sheet(false)});
d.querySelectorAll('.sheet a').forEach(function(a){a.addEventListener('click',function(){sheet(false)})});
// active nav
var navs=[].slice.call(d.querySelectorAll('.gnav a'));
if(io){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){navs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
navs.forEach(function(a){var t=d.querySelector(a.getAttribute('href'));if(t)so.observe(t)})}
// tabs
var tabs=[].slice.call(d.querySelectorAll('[role=tab]')),ink=d.querySelector('.tab-ink');
tabs.forEach(function(t,i){t.addEventListener('click',function(){tabs.forEach(function(x,j){x.setAttribute('aria-selected',j===i);var p=d.getElementById(x.getAttribute('aria-controls'));p.hidden=j!==i;p.classList.toggle('on',j===i)});ink.style.transform='translateX('+(i*100)+'%)'})});
// accordion smooth
d.querySelectorAll('.acc details').forEach(function(det){var sm=det.querySelector('summary'),inn=det.querySelector('.acc-in');
  sm.addEventListener('click',function(e){if(reduce)return;e.preventDefault();
    if(det.open){var h=inn.scrollHeight;inn.animate([{height:h+'px',opacity:1},{height:'0px',opacity:0}],{duration:320,easing:'ease'}).onfinish=function(){det.open=false}}
    else{det.open=true;var h2=inn.scrollHeight;inn.animate([{height:'0px',opacity:0},{height:h2+'px',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}})});
// gallery
var CAT={cake:'ケイク',cookie:'クッキー',tart:'タルト・パイ',nama:'生菓子',scone:'スコーン・イースト菓子'};
var grid=d.getElementById('grid');
GAL.forEach(function(g,i){var bt=d.createElement('button');bt.type='button';bt.className='g rv';bt.dataset.c=g.c;bt.dataset.i=i;
  bt.innerHTML='<span class="gi"><img src="'+g.i[0]+'" alt="'+g.n+'" loading="lazy" width="480" height="320"></span><span class="gt"><span class="gn">'+g.n+'</span><span class="gs">'+'☆'.repeat(g.s)+'</span></span>';
  bt.addEventListener('click',function(){openLb(i)});grid.appendChild(bt)});
d.querySelectorAll('.filters button').forEach(function(f){f.addEventListener('click',function(){
  d.querySelectorAll('.filters button').forEach(function(x){x.classList.toggle('on',x===f)});var k=f.dataset.f;
  grid.querySelectorAll('.g').forEach(function(g){var show=k==='all'||g.dataset.c===k;g.classList.toggle('hide',!show);g.classList.remove('pop');if(show){void g.offsetWidth;g.classList.add('pop','in')}})})});
// lightbox
var lb=d.getElementById('lb'),cur=0,lastFocus=null;
function vis(){return [].slice.call(grid.querySelectorAll('.g:not(.hide)')).map(function(g){return +g.dataset.i})}
function setImg(src){var im=d.getElementById('lbImg');im.animate([{opacity:.2},{opacity:1}],{duration:350});im.src=src}
function fill(i){var g=GAL[i];cur=i;setImg(g.i[0]);d.getElementById('lbImg').alt=g.n;d.getElementById('lbCat').textContent=CAT[g.c];d.getElementById('lbName').textContent=g.n;
  d.getElementById('lbStars').innerHTML='☆'.repeat(g.s)+(g.note?'<small>'+g.note+'</small>':'');d.getElementById('lbDesc').textContent=g.d;
  var th=d.getElementById('lbThumbs');th.innerHTML='';if(g.i.length>1)g.i.forEach(function(s,k){var t=d.createElement('button');t.type='button';t.className=k?'':'on';t.setAttribute('aria-label','写真'+(k+1));t.innerHTML='<img src="'+s+'" alt="">';
    t.onclick=function(){setImg(s);th.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===t)})};th.appendChild(t)})}
function openLb(i){lastFocus=d.activeElement;fill(i);lb.classList.add('on');b.classList.add('lock');lb.querySelector('.lb-x').focus({preventScroll:true})}
function closeLb(){lb.classList.remove('on');b.classList.remove('lock');if(lastFocus)lastFocus.focus({preventScroll:true})}
function step(n){var v=vis(),p=v.indexOf(cur);fill(v[(p+n+v.length)%v.length])}
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
lb.querySelector('.lb-x').addEventListener('click',closeLb);
d.getElementById('lbPrev').addEventListener('click',function(){step(-1)});d.getElementById('lbNext').addEventListener('click',function(){step(1)});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>60)step(dx<0?1:-1)});
// rail
var rail=d.getElementById('rail');PAST.concat(PAST).forEach(function(p,k){var f=d.createElement('figure');if(k>=PAST.length)f.setAttribute('aria-hidden','true');f.innerHTML='<img src="'+p.i+'" alt="'+(k<PAST.length?p.n:'')+'" loading="lazy" width="480" height="320"><figcaption>'+p.n+'</figcaption>';rail.appendChild(f)});
// count up
if(io&&!reduce){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,n=+el.dataset.count,t0=performance.now();el.textContent='0';
  (function tick(t){var p=Math.min(1,(t-t0)/1100);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)})(t0)})},{threshold:.6});
  d.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)})}
})();