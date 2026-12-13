(function(){
  var body=document.body, intro=document.getElementById('intro');
  window.__introDone=false;window.__introStart=performance.now();
  /* ---- snow ---- */
  function snow(cv,count,excl){
    var ctx=cv.getContext('2d'),W,H,fl=[],dpr=Math.min(window.devicePixelRatio||1,2),run=true,rects=[],fr=0;
    function calc(){var c=cv.getBoundingClientRect();rects=[];if(!excl)return;document.querySelectorAll(excl).forEach(function(e){var r=e.getBoundingClientRect();if(r.width&&r.height)rects.push([r.left-c.left-8,r.top-c.top-8,r.right-c.left+8,r.bottom-c.top+8]);});}
    function hidden(x,y){for(var i=0;i<rects.length;i++){var r=rects[i];if(x>r[0]&&x<r[2]&&y>r[1]&&y<r[3])return true;}return false;}
    function size(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
    size();window.addEventListener('resize',size);
    for(var i=0;i<count;i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.4+.6,s:Math.random()*.7+.35,d:Math.random()*Math.PI*2});
    function tick(){ if(!run)return; if(fr++%20===0)calc(); ctx.clearRect(0,0,W,H); ctx.fillStyle='rgba(255,255,255,.85)';
      for(var i=0;i<fl.length;i++){var f=fl[i];f.y+=f.s;f.d+=.01;f.x+=Math.sin(f.d)*.4;if(f.y>H+5){f.y=-5;f.x=Math.random()*W;}if(hidden(f.x,f.y))continue;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,6.283);ctx.fill();}
      requestAnimationFrame(tick);}
    tick(); return function(){run=false;};
  }
  var stopIntroSnow=snow(document.getElementById('i-snow'),90,'#intro .i-core,#skip');
  snow(document.getElementById('snow'),window.innerWidth<700?45:80,'.hero-txt>*,.badges li,.hero-cta a,.hero-photo,#hd .logo,#menuBtn,#gnav a,.scroll-cue');

  /* ---- intro (3.0s total, skippable) ---- */
  var finished=false,t1,t2;
  function finish(fast){
    if(finished)return; finished=true; clearTimeout(t1);
    intro.classList.add('leave');
    body.classList.remove('intro-on'); body.classList.add('ready');
    setTimeout(function(){intro.style.display='none';stopIntroSnow();window.__introDone=true;window.__introMs=Math.round(performance.now()-window.__introStart);},fast?300:450);
  }
  window.__finishIntro=function(){finish(true);};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  t1=setTimeout(function(){finish(false);},reduce?600:2550);
  document.getElementById('skip').addEventListener('click',function(){finish(true);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter')finish(true);});

  /* ---- header / bottom bar ---- */
  var hd=document.getElementById('hd');
  function onScroll(){var y=window.scrollY;hd.classList.toggle('solid',y>40);body.classList.toggle('scrolled',y>window.innerHeight*.6);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  var mb=document.getElementById('menuBtn');
  mb.addEventListener('click',function(){var o=body.classList.toggle('nav-open');mb.setAttribute('aria-expanded',o);});
  document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){body.classList.remove('nav-open');mb.setAttribute('aria-expanded','false');});});

  /* ---- reveal ---- */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(function(el,i){el.style.transitionDelay=((i%4)*0.08)+'s';io.observe(el);});

  /* ---- tabs ---- */
  document.querySelectorAll('.tabs').forEach(function(t){
    var btns=t.querySelectorAll('.tab');
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false');var p=document.getElementById(x.dataset.tab);if(p)p.classList.remove('on');});
      b.classList.add('on');b.setAttribute('aria-selected','true');var p=document.getElementById(b.dataset.tab);if(p){p.classList.add('on');p.classList.add('in');}
    });});
  });

  /* ---- lightbox ---- */
  var lb=document.getElementById('lb'),lbi=document.getElementById('lbimg');
  document.querySelectorAll('main img').forEach(function(im){im.addEventListener('click',function(){lbi.src=im.getAttribute('src');lbi.alt=im.alt;lb.classList.add('on');lb.setAttribute('aria-hidden','false');});});
  function close(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');}
  document.getElementById('lbx').addEventListener('click',close);
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
})();