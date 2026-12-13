(function(){
var intro=document.getElementById('intro'),done=false;
window.__introDone=function(){return done};
function finish(){if(done)return;done=true;intro.classList.add('gone');document.body.classList.remove('is-intro');}
function leave(fast){if(done||intro.classList.contains('out'))return;if(fast)intro.classList.add('fast');intro.classList.add('out');}
intro.addEventListener('animationend',function(e){if(e.target!==intro)return;if(e.animationName==='hold')leave(false);if(e.animationName==='ebb')finish();});
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce){finish();}else{intro.classList.add('play');setTimeout(function(){leave(false)},4500);setTimeout(finish,6000);}
intro.querySelector('.skip').addEventListener('click',function(){leave(true)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!done)leave(true);closeLb();}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{threshold:.12,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// tabs
document.querySelectorAll('[role=tablist]').forEach(function(list){
  var tabs=list.querySelectorAll('[role=tab]');
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(o){o.setAttribute('aria-selected','false');var p=document.getElementById(o.getAttribute('aria-controls'));p.classList.remove('on');});
    t.setAttribute('aria-selected','true');var p=document.getElementById(t.getAttribute('aria-controls'));p.classList.add('on');
    p.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
  })});
});
// checklist
var boxes=document.querySelectorAll('.checklist input'),bar=document.getElementById('meterBar'),txt=document.getElementById('meterText');
function upd(){var n=0;boxes.forEach(function(b){if(b.checked)n++});bar.style.width=(n/boxes.length*100)+'%';txt.textContent=n===boxes.length?'準備OK！':'あと'+(boxes.length-n)+'項目';}
boxes.forEach(function(b){b.addEventListener('change',upd)});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
function closeLb(){lb.classList.remove('on')}
document.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){li.src=z.dataset.src;li.alt=z.dataset.cap;lc.textContent=z.dataset.cap;lb.classList.add('on');})});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-close'))closeLb()});
})();