(function(){
"use strict";
var body=document.body,intro=document.getElementById('intro'),done=false;
window.__introDone=function(){return done};
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var L=intro.querySelector('.i-leaf.l'),R=intro.querySelector('.i-leaf.r'),L2=intro.querySelector('.i-leaf.l2'),R2=intro.querySelector('.i-leaf.r2'),core=intro.querySelector('.i-core'),anims=[],timers=[];
function finish(){
  if(done)return;done=true;
  timers.forEach(clearTimeout);
  intro.classList.add('out');
  body.classList.remove('is-intro');
  setTimeout(function(){intro.classList.add('gone');anims.forEach(function(a){try{a.cancel()}catch(e){}})},460);
  document.querySelector('.sp-bar').classList.add('show');
  revealNow();
}
function play(){
  if(reduce){intro.classList.add('reduce');timers.push(setTimeout(finish,900));return}
  var W=window.innerWidth,H=window.innerHeight,desk=W>=1000;
  var cy=Math.round(H*(desk?0.58:0.57));
  intro.style.setProperty('--cy',cy+'px');
  var lw=Math.min(W*0.82,430),lh=lw*96/320;
  intro.style.setProperty('--lw',lw+'px');
  intro.style.setProperty('--hw',Math.min(W*0.7,380)+'px');
  var cr=core.getBoundingClientRect(),top=cr.top-24;
  function box(deg,sc){var a=deg*Math.PI/180;return {w:sc*(lw*Math.cos(a)+lh*Math.sin(a)),h:sc*(lw*Math.sin(a)+lh*Math.cos(a))}}
  var b1=box(20,1),s=Math.max(0.4,Math.min(0.85,(top-30)/b1.h));
  var m=box(20,s),k=box(44,s*0.74);
  var yC=cy-H/2;
  var cfg=[
    {el:L,side:-1,rot:20,sc:s,x:6+m.w/2,y:top-m.h/2,c0:-8},
    {el:R,side:1,rot:-20,sc:s,x:6+m.w/2,y:top-m.h/2,c0:8},
    {el:L2,side:-1,rot:44,sc:s*0.74,x:6+m.w*0.62,y:top-k.h/2-m.h*0.22,c0:-14},
    {el:R2,side:1,rot:-44,sc:s*0.74,x:6+m.w*0.62,y:top-k.h/2-m.h*0.32,c0:14}];
  var base='translate(-50%,-50%) ';
  cfg.forEach(function(c,i){
    var fx=c.side*c.x,fy=c.y-H/2;
    var f0=base+'translate(0px,'+yC+'px) rotate('+c.c0+'deg) scale(1)';
    var f1=base+'translate('+(fx*0.2)+'px,'+(yC-34)+'px) rotate('+(c.c0*0.3)+'deg) scale(.97)';
    var f2=base+'translate('+fx+'px,'+fy+'px) rotate('+c.rot+'deg) scale('+c.sc+')';
    if(c.el.animate){anims.push(c.el.animate([{transform:f0},{offset:.35,transform:f1},{transform:f2}],{duration:1150+(i>1?120:0),delay:560+(i>1?60:0),easing:'cubic-bezier(.55,0,.2,1)',fill:'both'}))}
    else c.el.style.transform=f2;
  });
  intro.classList.add('play');window.__introT0=performance.now();
  timers.push(setTimeout(finish,3000));
}
[L,R,L2,R2].forEach(function(e){e.style.transform='translate(-50%,-50%)'});
intro.addEventListener('click',finish);
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' ')){e.preventDefault();finish()}});
var started=false;function go(){if(started)return;started=true;play()}
var lg=intro.querySelector('.i-name img');if(lg.complete)go();else{lg.addEventListener('load',go);lg.addEventListener('error',go);window.addEventListener('load',go);setTimeout(go,1500)}

/* header */
var hd=document.getElementById('hd');
function onScroll(){hd.classList.toggle('sc',window.scrollY>10);vine()}
window.addEventListener('scroll',onScroll,{passive:true});

/* reveal */
var rvs=[].slice.call(document.querySelectorAll('.rv,.cal'));
document.querySelectorAll('.cal-g .d.off').forEach(function(d,i){d.style.setProperty('--n',i)});
var io=null;
function revealNow(){
  if(!('IntersectionObserver' in window)){rvs.forEach(function(e){e.classList.add('in')});return}
  if(io)return;
  io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  rvs.forEach(function(e){io.observe(e)});
}

/* vine */
var sozai=document.querySelector('.sozai'),vp=document.querySelector('.vine');
function vine(){if(!sozai)return;var r=sozai.getBoundingClientRect(),h=window.innerHeight;var p=(h*0.75-r.top)/(r.height);p=Math.max(0,Math.min(1,p));vp.style.setProperty('--p',p.toFixed(3))}
vine();

/* tabs */
var tabs=[].slice.call(document.querySelectorAll('.tab'));
function sel(t,focus){tabs.forEach(function(b){var on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);document.getElementById('p-'+b.dataset.t).classList.toggle('on',on)});if(focus)t.focus();t.scrollIntoView({block:'nearest',inline:'nearest'})}
tabs.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight')sel(tabs[(i+1)%tabs.length],true);if(e.key==='ArrowLeft')sel(tabs[(i-1+tabs.length)%tabs.length],true)})});

/* nav current */
var secs=['kodawari','oshinagaki','rekishi','chumon','tenpo'].map(function(id){return document.getElementById(id)});
var navs=[].slice.call(document.querySelectorAll('.hd-nav a'));
if('IntersectionObserver' in window){var nio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){navs.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});secs.forEach(function(s){nio.observe(s)})}

/* lightbox */
var lb=document.getElementById('lb'),lbi=lb.querySelector('img'),lbc=lb.querySelector('figcaption');
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-zoom]');if(!b)return;e.preventDefault();lbi.src=b.getAttribute('data-zoom');lbi.alt=b.getAttribute('data-cap')||'';lbc.textContent=b.getAttribute('data-cap')||'';lb.classList.add('on');lb.setAttribute('aria-hidden','false')});
function closeLb(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true')}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
lbi.addEventListener('load',function(){var nw=lbi.naturalWidth;lbi.style.maxWidth=Math.min(nw*1.6,window.innerWidth*0.86)+'px'});
})();