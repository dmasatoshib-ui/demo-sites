(function(){
var intro=document.getElementById('intro'),done=false,b=document.body;
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;intro.classList.add('gone');b.classList.remove('intro-on');document.removeEventListener('keydown',onKey);}
window.__introDone=function(){return done};
function skip(){if(done||intro.classList.contains('skipping'))return;intro.classList.add('skipping');setTimeout(finish,600);}
function onKey(e){if(e.key==='Escape')skip();}
if(reduce){finish();}else{
  document.addEventListener('keydown',onKey);
  intro.querySelector('.skip').addEventListener('click',skip);
  var dl=intro.querySelector('.door.l');
  dl.addEventListener('animationend',function(e){if(e.animationName==='doorL')finish();});
  setTimeout(finish,3600);
}
// スクロール出現
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.reveal').forEach(function(el,i){var p=el.parentElement;var idx=[].indexOf.call(p.children,el);el.style.transitionDelay=Math.min(idx,5)*0.08+'s';io.observe(el);});
// タブ
function activate(btn){var list=btn.parentElement;list.querySelectorAll('[role=tab]').forEach(function(t){var on=t===btn;t.setAttribute('aria-selected',on);var p=document.getElementById(t.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on);});}
document.querySelectorAll('[role=tab]').forEach(function(t){t.addEventListener('click',function(){activate(t)});});
document.querySelectorAll('a[data-tab]').forEach(function(a){a.addEventListener('click',function(){var t=document.querySelector('[role=tab][data-tab="'+a.dataset.tab+'"]');if(t)activate(t);});});
// ライトボックス
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
function close(){lb.classList.remove('on');}
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){li.src=z.dataset.full;li.alt=z.dataset.cap||'';lc.textContent=z.dataset.cap||'';li.onload=function(){var w=li.naturalWidth;li.style.maxWidth=Math.min(w*2.5,600)+'px';li.style.width='100%';};lb.classList.add('on');});});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&lb.classList.contains('on'))close();});
// 下部メニュー
var tb=document.querySelector('.tabbar');
function onS(){tb.classList.toggle('show',scrollY>innerHeight*0.5);}
addEventListener('scroll',onS,{passive:true});onS();
})();