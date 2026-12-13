(function(){
  var intro=document.getElementById('intro'),body=document.body,done=false;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish(){if(done)return;done=true;intro.classList.add('is-done');body.classList.remove('is-intro');setTimeout(function(){intro.setAttribute('hidden','')},800);document.removeEventListener('keydown',onKey)}
  function onKey(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();finish()}}
  var t=setTimeout(finish,reduce?500:3200);
  intro.addEventListener('click',function(){clearTimeout(t);finish()});
  document.addEventListener('keydown',onKey);

  // メニュー
  var mb=document.getElementById('menuBtn'),dr=document.getElementById('drawer');
  function setMenu(o){mb.setAttribute('aria-expanded',o);dr.classList.toggle('is-open',o);dr.setAttribute('aria-hidden',!o)}
  mb.addEventListener('click',function(){setMenu(mb.getAttribute('aria-expanded')!=='true')});
  dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

  // タブ
  var tabs=[].slice.call(document.querySelectorAll('[role=tab]'));
  function sel(tb,focus){tabs.forEach(function(x){var on=x===tb;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(focus)tb.focus();tb.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})}
  tabs.forEach(function(tb,i){tb.addEventListener('click',function(){sel(tb)});tb.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){sel(tabs[(i+1)%tabs.length],true)}else if(e.key==='ArrowLeft'){sel(tabs[(i-1+tabs.length)%tabs.length],true)}})});

  // 加工前後
  document.querySelectorAll('[data-ba]').forEach(function(b){b.querySelectorAll('button').forEach(function(btn){btn.addEventListener('click',function(){var bf=btn.dataset.v==='before';b.classList.toggle('is-before',bf);b.querySelectorAll('button').forEach(function(x){var on=x===btn;x.classList.toggle('is-on',on);x.setAttribute('aria-pressed',on)})})})});

  // フェードイン
  var rv=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(el){io.observe(el)})}else{rv.forEach(function(el){el.classList.add('is-in')})}

  // サイドタブの現在地
  var st=document.querySelectorAll('.sidetabs a');
  if(st.length&&'IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){st.forEach(function(a){a.classList.toggle('is-cur',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});st.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)so.observe(s)})}

  // ライトボックス
  var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap');
  var items=[].slice.call(document.querySelectorAll('#gal button, .js-lb')),cur=0;
  function show(i){cur=(i+items.length)%items.length;var b=items[cur];li.src=b.dataset.src;li.alt=b.dataset.cap||'';lc.textContent=b.dataset.cap||''}
  function open(i){show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');body.style.overflow='hidden';document.getElementById('lbClose').focus()}
  function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');body.style.overflow=''}
  items.forEach(function(b,i){b.addEventListener('click',function(){open(i)})});
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbPrev').addEventListener('click',function(e){e.stopPropagation();show(cur-1)});
  document.getElementById('lbNext').addEventListener('click',function(e){e.stopPropagation();show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
})();