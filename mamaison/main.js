(function(){
  var intro=document.getElementById('intro'),done=false;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function finish(){if(done)return;done=true;intro.classList.add('gone');document.body.classList.remove('intro-on');reveal();}
  window.__introDone=function(){return done;};
  if(reduce){finish();}
  else{
    var t=setTimeout(finish,3550);
    intro.addEventListener('animationend',function(e){if(e.target===intro&&e.animationName==='introOut'){clearTimeout(t);finish();}});
    document.getElementById('skipBtn').addEventListener('click',function(){clearTimeout(t);finish();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done){clearTimeout(t);finish();}});
  }
  // メニュー
  var mb=document.querySelector('.menu-btn'),nav=document.getElementById('gnav');
  mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded',false);});});
  // スクロール出現
  var io;
  function reveal(){
    if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return;}
    if(io)return;
    io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
  }
  // タブ
  document.querySelectorAll('.tabs').forEach(function(tb){
    var box=tb.nextElementSibling;
    tb.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
      tb.querySelectorAll('button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});
      box.querySelectorAll('.panel').forEach(function(p){var on=p.dataset.panel===b.dataset.tab;p.hidden=!on;p.classList.toggle('on',on);});
    });});
  });
  document.querySelectorAll('.mtabs button').forEach(function(b){b.addEventListener('click',function(){
    document.querySelectorAll('.mtabs button').forEach(function(x){var on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);});
    document.querySelectorAll('.mpanel').forEach(function(p){var on=p.dataset.mp===b.dataset.m;p.hidden=!on;p.classList.toggle('on',on);});
  });});
  // 料金めやす
  var st={adult:2,child:0,night:1,dogL:0,dogS:0},lim={adult:[0,20],child:[0,20],night:[1,14],dogL:[0,5],dogS:[0,5]};
  function yen(n){return n.toLocaleString('ja-JP')+'円';}
  function calc(){
    var two=document.querySelector('input[name=plan]:checked').value==='2';
    var a=two?13200:9900,c=two?8800:6600;
    var base=(st.adult*a+st.child*c)*st.night, tax=(st.adult+st.child)*200*st.night, pet=(st.dogL*2000+st.dogS*1500)*st.night;
    document.getElementById('sBase').textContent=yen(base);document.getElementById('sTax').textContent=yen(tax);
    document.getElementById('sPet').textContent=yen(pet);var t=document.getElementById('sTotal');t.textContent=yen(base+tax+pet);
    t.classList.remove('bump');void t.offsetWidth;t.classList.add('bump');
  }
  document.querySelectorAll('.stp').forEach(function(s){var k=s.dataset.k,bs=s.querySelectorAll('button'),o=s.querySelector('output');
    bs[0].addEventListener('click',function(){st[k]=Math.max(lim[k][0],st[k]-1);o.textContent=st[k];calc();});
    bs[1].addEventListener('click',function(){st[k]=Math.min(lim[k][1],st[k]+1);o.textContent=st[k];calc();});
  });
  document.querySelectorAll('input[name=plan]').forEach(function(r){r.addEventListener('change',calc)});
  // ライトボックス
  var lb=document.getElementById('lb'),li=document.getElementById('lbImg'),lc=document.getElementById('lbCap'),list=[],idx=0;
  var items=[].slice.call(document.querySelectorAll('.g-item, .zoom'));
  function show(i){idx=(i+list.length)%list.length;li.src=list[idx].dataset.full;li.alt=list[idx].dataset.cap;lc.textContent=list[idx].dataset.cap;}
  items.forEach(function(el){el.addEventListener('click',function(){
    list=el.classList.contains('g-item')?[].slice.call(document.querySelectorAll('.g-item')):[el];
    show(list.indexOf(el));lb.classList.add('on');document.body.style.overflow='hidden';
    lb.querySelector('.lb-prev').style.display=lb.querySelector('.lb-next').style.display=list.length>1?'':'none';
  });});
  function close(){lb.classList.remove('on');document.body.style.overflow='';}
  lb.querySelector('.lb-close').addEventListener('click',close);
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1)});
  lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1)});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(idx-1);if(e.key==='ArrowRight')show(idx+1);});
  // ページ内移動（ヘッダー分ずらす）
  document.querySelectorAll('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var id=a.getAttribute('href');var t=document.querySelector(id);if(!t)return;e.preventDefault();
    window.scrollTo({top:id==='#hero'?0:t.getBoundingClientRect().top+window.scrollY-64,behavior:reduce?'auto':'smooth'});});});
  var tt=document.querySelector('.totop');
  window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>600);},{passive:true});
})();