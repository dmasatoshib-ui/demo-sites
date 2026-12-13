(function(){
  var body=document.body,intro=document.getElementById('intro');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // build loom lines
  var NS='http://www.w3.org/2000/svg',warp=intro.querySelector('.warp'),weft=intro.querySelector('.weft');
  for(var i=0;i<=12;i++){var l=document.createElementNS(NS,'line');var x=10+i*23.33;l.setAttribute('x1',x);l.setAttribute('x2',x);l.setAttribute('y1',4);l.setAttribute('y2',196);l.style.animationDelay=(i*0.045)+'s';warp.appendChild(l)}
  for(var j=0;j<=8;j++){var y=12+j*22;if(Math.abs(y-100)<8)continue;var m=document.createElementNS(NS,'line');m.setAttribute('y1',y);m.setAttribute('y2',y);if(j%2){m.setAttribute('x1',296);m.setAttribute('x2',4)}else{m.setAttribute('x1',4);m.setAttribute('x2',296)}m.style.animationDelay=(0.35+j*0.07)+'s';weft.appendChild(m)}
  var ended=false;
  function endIntro(){if(ended)return;ended=true;clearTimeout(window.__introTimer);intro.classList.add('is-out');body.classList.remove('is-intro');setTimeout(function(){intro.classList.add('is-gone')},620);startReveal()}
  window.__endIntro=endIntro;
  if(reduce){intro.classList.add('is-gone');ended=true;body.classList.remove('is-intro')}
  else{window.__introTimer=setTimeout(endIntro,3200)}
  document.getElementById('skip').addEventListener('click',endIntro);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ended)endIntro()});
  // reveal
  var io;
  function startReveal(){
    if(io)return;
    if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv,.cal__grid').forEach(function(e){e.classList.add('is-in')});return}
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    document.querySelectorAll('.rv,.cal__grid').forEach(function(e){io.observe(e)});
  }
  if(ended)startReveal();
  // calendar Dec 2026
  var grid=document.getElementById('calGrid'),W=['日','月','火','水','木','金','土'],off={6:1,7:1,13:1,20:1,21:1,27:1},rest={30:1,31:1};
  W.forEach(function(w,i){var d=document.createElement('div');d.className='w'+(i===0?' sun':'');d.textContent=w;grid.appendChild(d)});
  var first=2;for(var k=0;k<first;k++){var e=document.createElement('div');e.className='d e';grid.appendChild(e)}
  for(var n=1;n<=31;n++){var c=document.createElement('div');var dow=(first+n-1)%7;c.className='d'+(dow===0?' sun':'')+(off[n]?' off':'')+(rest[n]?' rest':'');c.style.transitionDelay=(n*0.018)+'s';c.innerHTML='<small>'+(off[n]?'定休':rest[n]?'休み':'&nbsp;')+'</small><span>'+n+'</span>';grid.appendChild(c)}
  // tabs
  var tabs=[].slice.call(document.querySelectorAll('.tabs__btn'));
  tabs.forEach(function(t){t.addEventListener('click',function(){tabs.forEach(function(o){var on=o===t;o.classList.toggle('is-on',on);o.setAttribute('aria-selected',on);document.getElementById(o.getAttribute('aria-controls')).hidden=!on})})});
  // header / burger
  var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
  function setMenu(open){drawer.classList.toggle('is-open',open);burger.setAttribute('aria-expanded',open);drawer.setAttribute('aria-hidden',!open);burger.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く')}
  burger.addEventListener('click',function(){setMenu(!drawer.classList.contains('is-open'))});
  drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
  var fab=document.getElementById('fab');
  window.addEventListener('scroll',function(){fab.classList.toggle('is-on',window.scrollY>window.innerHeight*0.7)},{passive:true});
  // lightbox
  var lb=document.getElementById('lb'),img=document.getElementById('lbImg'),cap=document.getElementById('lbCap'),list=[],idx=0;
  function visible(){return [].slice.call(document.querySelectorAll('[data-lb]')).filter(function(b){return b.offsetParent!==null})}
  function show(i){idx=(i+list.length)%list.length;var b=list[idx];img.src=b.getAttribute('data-lb');img.alt=b.getAttribute('data-cap')||'';cap.textContent=b.getAttribute('data-cap')||''}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-lb]');if(!b)return;list=visible();show(list.indexOf(b));lb.hidden=false;body.style.overflow='hidden';document.getElementById('lbClose').focus()});
  function close(){lb.hidden=true;body.style.overflow=''}
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbPrev').addEventListener('click',function(){show(idx-1)});
  document.getElementById('lbNext').addEventListener('click',function(){show(idx+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1)});
})();