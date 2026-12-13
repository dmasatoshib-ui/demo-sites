(function(){
var b=document.body,intro=document.getElementById('intro'),done=false,t0=Date.now();
window.__introDone=function(){return done};
// 舞い落ちる四季の粒（花びら・葉・紅葉・雪）
var fall=document.getElementById('introFall'),kinds=['p','l','k','s'];
for(var i=0;i<26;i++){var s=document.createElement('span');s.className=kinds[i%4];
 s.style.left=(Math.random()*100)+'%';var sz=6+Math.random()*7;s.style.width=sz+'px';s.style.height=sz+'px';
 s.style.setProperty('--dx',(Math.random()*120-60)+'px');s.style.setProperty('--dy',(window.innerHeight*(.7+Math.random()*.4))+'px');
 s.style.animationDuration=(2.2+Math.random()*1.2)+'s';s.style.animationDelay=(Math.random()*1.2)+'s';fall.appendChild(s)}
function finish(){if(done)return;done=true;intro.classList.add('open');b.classList.remove('is-intro');
 setTimeout(function(){intro.classList.add('gone');revealCheck()},720)}
setTimeout(finish,2600);
intro.querySelector('.skip').addEventListener('click',finish);
// header
var hd=document.getElementById('hd'),fab=document.querySelector('.fab');
function onScroll(){var y=window.scrollY;hd.classList.toggle('sc',y>10);fab.classList.toggle('show',y>window.innerHeight*.8)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var mb=document.getElementById('menuBtn'),nav=document.getElementById('gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
// hero snow
var sn=document.getElementById('archSnow');
for(var j=0;j<22;j++){var f=document.createElement('i');var z=2+Math.random()*4;f.style.width=f.style.height=z+'px';f.style.left=Math.random()*100+'%';
 f.style.setProperty('--dx',(Math.random()*40-20)+'px');f.style.animationDuration=(6+Math.random()*6)+'s';f.style.animationDelay=(-Math.random()*10)+'s';sn.appendChild(f)}
// reveal
var rvs=[].slice.call(document.querySelectorAll('.rv'));
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&done){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function revealCheck(){if(io){rvs.forEach(function(el){io.unobserve(el);io.observe(el)})}else rvs.forEach(function(el){el.classList.add('in')})}
// tabs
function tabs(sel,onShow){[].forEach.call(document.querySelectorAll(sel),function(list){var bs=[].slice.call(list.querySelectorAll('[role=tab]'));
 bs.forEach(function(bt){bt.addEventListener('click',function(){bs.forEach(function(x){var on=x===bt;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);
  var p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on);if(on&&onShow)onShow(p)})})})})}
tabs('.season-tabs',function(p){var u=p.querySelector('.ski');if(u){u.classList.remove('in');setTimeout(function(){u.classList.add('in')},60)}});
tabs('.stay-tabs',function(p){var c=p.querySelector('.cancel');if(c){c.classList.remove('go');setTimeout(function(){c.classList.add('go')},60)}});
// rooms carousel
var tr=document.getElementById('roomTrack'),rooms=[].slice.call(tr.children),dots=document.getElementById('roomDots');
rooms.forEach(function(){dots.appendChild(document.createElement('i'))});
function cur(){var c=tr.scrollLeft+tr.clientWidth/2,best=0,bd=1e9;rooms.forEach(function(r,i){var d=Math.abs(r.offsetLeft+r.offsetWidth/2-c);if(d<bd){bd=d;best=i}});return best}
function upd(){var k=cur();[].forEach.call(dots.children,function(d,i){d.classList.toggle('on',i===k)})}
tr.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});upd();
[].forEach.call(document.querySelectorAll('.rc'),function(bt){bt.addEventListener('click',function(){var k=Math.max(0,Math.min(rooms.length-1,cur()+ +bt.dataset.d));
 var r=rooms[k];tr.scrollTo({left:r.offsetLeft-(tr.clientWidth-r.offsetWidth)/2,behavior:'smooth'})})});
// copy template
var cb=document.getElementById('copyBtn');cb.addEventListener('click',function(){var t=document.getElementById('tplText').textContent;
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){cb.textContent='コピーしました'},function(){cb.textContent='長押しでコピー'});setTimeout(function(){cb.textContent='コピー'},2200)});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
[].forEach.call(document.querySelectorAll('[data-lb]'),function(f){f.addEventListener('click',function(){var im=f.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;
 var cap=f.querySelector('figcaption,h3');lc.textContent=cap?cap.textContent:im.alt;lb.hidden=false})});
function close(){lb.hidden=true;li.removeAttribute('src')}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();finish()}});
})();