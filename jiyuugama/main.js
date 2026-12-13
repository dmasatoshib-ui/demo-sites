(function(){
  var body=document.body, intro=document.getElementById('intro');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var done=false, timer;
  function endIntro(){ if(done) return; done=true; clearTimeout(timer);
    intro.classList.add('is-done'); body.classList.remove('is-intro');
    setTimeout(function(){ intro.setAttribute('hidden',''); },800);
    document.removeEventListener('keydown',onKey);
  }
  function onKey(e){ if(e.key==='Escape'||e.key==='Enter'||e.key===' '){ e.preventDefault(); endIntro(); } }
  if(reduce){ timer=setTimeout(endIntro,600); } else {
    // 演出は文字が浮かび上がり終えてから0.55秒余韻を残して終了（読み込みが遅い回線でも文字を必ず見せる）
    var sub=document.querySelector('.intro__sub');
    sub.addEventListener('animationend',function(){ setTimeout(endIntro,550); });
    timer=setTimeout(endIntro,4300);
  }
  intro.addEventListener('click',endIntro);
  document.addEventListener('keydown',onKey);

  // header / bottom bar
  var hd=document.querySelector('.hd'), bar=document.querySelector('.bar');
  function onScroll(){ var y=window.scrollY; hd.classList.toggle('is-solid',y>40); bar.classList.toggle('is-show',y>window.innerHeight*0.55); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // drawer
  var mb=document.getElementById('menuBtn'), dr=document.getElementById('drawer');
  function setDrawer(o){ mb.setAttribute('aria-expanded',o); dr.classList.toggle('is-open',o); dr.setAttribute('aria-hidden',!o); body.style.overflow=o?'hidden':''; }
  mb.addEventListener('click',function(){ setDrawer(mb.getAttribute('aria-expanded')!=='true'); });
  dr.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',function(){ setDrawer(false); }); });

  // reveal + counters
  function countUp(el){ var to=+el.dataset.count, t0=null, d=1200; if(reduce){el.textContent=to;return;}
    function step(t){ if(!t0)t0=t; var p=Math.min((t-t0)/d,1); el.textContent=Math.round(to*(1-Math.pow(1-p,3))); if(p<1) requestAnimationFrame(step); }
    el.textContent='0'; requestAnimationFrame(step); }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('is-in'); var c=e.target.querySelector('[data-count]'); if(c) countUp(c); io.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  } else { document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('is-in'); }); }

  // gallery filter
  var tabs=document.querySelectorAll('.tabs button'), items=[].slice.call(document.querySelectorAll('#gallery li'));
  tabs.forEach(function(b){ b.addEventListener('click',function(){
    tabs.forEach(function(x){ x.setAttribute('aria-selected',x===b); });
    var f=b.dataset.filter;
    items.forEach(function(li){ var show=f==='all'||li.dataset.cat===f; li.classList.toggle('is-hide',!show); li.classList.remove('is-in'); if(show){ void li.offsetWidth; li.classList.add('is-in'); } });
  }); });

  // lightbox
  var lb=document.getElementById('lb'), lbImg=document.getElementById('lbImg'), lbCap=document.getElementById('lbCap'), cur=0, list=[];
  function visible(){ return items.filter(function(li){ return !li.classList.contains('is-hide'); }); }
  function show(i){ cur=(i+list.length)%list.length; var im=list[cur].querySelector('img'); lbImg.src=im.getAttribute('src'); lbImg.alt=im.alt; lbCap.textContent=im.alt; }
  function open(){ lb.classList.add('is-open'); lb.setAttribute('aria-hidden','false'); body.style.overflow='hidden'; }
  function close(){ lb.classList.remove('is-open'); lb.setAttribute('aria-hidden','true'); body.style.overflow=''; }
  items.forEach(function(li){ li.querySelector('button').addEventListener('click',function(){ list=visible(); show(list.indexOf(li)); open(); document.getElementById('lbPrev').hidden=document.getElementById('lbNext').hidden=list.length<2; }); });
  var mapb=document.querySelector('.mapbtn');
  if(mapb) mapb.addEventListener('click',function(){ list=[mapb.parentNode.parentNode.parentNode.querySelector('.mapbtn').parentNode]; lbImg.src='./img/map.jpg'; lbImg.alt='時游窯工房 周辺地図'; lbCap.textContent='周辺地図'; document.getElementById('lbPrev').hidden=document.getElementById('lbNext').hidden=true; open(); });
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbPrev').addEventListener('click',function(e){ e.stopPropagation(); show(cur-1); });
  document.getElementById('lbNext').addEventListener('click',function(e){ e.stopPropagation(); show(cur+1); });
  lb.addEventListener('click',function(e){ if(e.target===lb) close(); });
  document.addEventListener('keydown',function(e){ if(!lb.classList.contains('is-open')) return; if(e.key==='Escape') close(); if(e.key==='ArrowLeft'&&list.length>1) show(cur-1); if(e.key==='ArrowRight'&&list.length>1) show(cur+1); });

  // timeline
  var tm=document.getElementById('tlMore');
  tm.addEventListener('click',function(){ tm.closest('.timeline').classList.add('is-open'); tm.setAttribute('aria-expanded','true'); });

  // mailto（元サイトのメール雛形と同じ項目）
  function mail(sub,lines){ return 'mailto:jiyuugama@hotmail.co.jp?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent('※以下の項目にご回答の上、送信して下さい。\n\n'+lines.join('\n')); }
  document.getElementById('mailTaiken').href=mail('陶芸体験予約',['１．体験希望日時　（例）１月１日１３時','２．体験者人数','３．お名前（代表者）','４．ご住所（〒も）','５．メールアドレス','６．電話番号','７．ご質問等']);
  document.getElementById('mailClass').href=mail('陶芸教室入会申し込み',['１．入会希望月　（例）１０月','２．入会希望コース　（例）木曜日午前','３．お名前','４．ご住所（〒も）','５．メールアドレス','６．電話番号','７．陶芸経験の有無','８．ご質問等']);
})();