(function(){
var intro=document.getElementById('intro'),done=false,t0=Date.now();
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('lock');setTimeout(function(){intro.style.display='none'},600)}
window.__introDone=function(){return done&&getComputedStyle(intro).display==='none'};
setTimeout(finish,reduce?1200:2850);
intro.addEventListener('click',finish);
intro.addEventListener('touchstart',finish,{passive:true});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '))finish();if(e.key==='Escape')closeLb()});
// header & bar
var hd=document.getElementById('hd'),bar=document.getElementById('bar');
function onS(){var y=window.scrollY;hd.classList.toggle('solid',y>20);bar.classList.toggle('on',y>240)}
window.addEventListener('scroll',onS,{passive:true});onS();
var bg=document.getElementById('burger'),dr=document.getElementById('drawer');
function tg(o){bg.classList.toggle('on',o);dr.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);hd.classList.toggle('solid',o||window.scrollY>20)}
bg.addEventListener('click',function(){tg(!dr.classList.contains('on'))});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){tg(false)})});
// reveal
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
// tabs
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected',x===b)});document.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',p.id===b.dataset.t)})})});
// lightbox
var lb=document.getElementById('lb'),li=lb.querySelector('img'),lp=lb.querySelector('p');
function openLb(src,cap){li.style.maxWidth='';li.onload=function(){var m=Math.round(li.naturalWidth*1.5);li.style.maxWidth='min(92vw,1000px,'+m+'px)'};li.src=src;li.alt=cap||'';lp.textContent=cap||'';lb.classList.add('on');lb.setAttribute('aria-hidden','false')}
function closeLb(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true')}
lb.addEventListener('click',closeLb);
document.querySelectorAll('[data-lb]').forEach(function(el){el.addEventListener('click',function(){openLb(el.dataset.lb,el.dataset.cap)})});
// today
var d=new Date(),wd=d.getDay(),n=Math.ceil(d.getDate()/7),W='日月火水木金土'.charAt(wd);
var tT=document.getElementById('todayT'),tD=document.getElementById('todayD'),box=document.getElementById('today');
var lbl='本日 '+(d.getMonth()+1)+'月'+d.getDate()+'日（'+W+'）';
if(wd===2||(wd===1&&(n===2||n===4))){tT.textContent=lbl+'は定休日です';tD.textContent='　又のご来店お待ち申し上げます';box.classList.add('closed')}
else if(wd===1){tT.textContent=lbl+'は営業日です';tD.textContent='　お昼のみ 11:00〜15:00（月曜日の夜はお休み）'}
else{tT.textContent=lbl+'は営業日です';tD.textContent='　11:00〜15:00／17:00〜20:30'}
})();