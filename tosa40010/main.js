(function(){
  'use strict';
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  /* ---- 最初の演出 ---- */
  var intro=$('#intro'), done=false, INTRO_MS=2900;
  function finishIntro(){ if(done) return; done=true; intro.classList.add('out'); document.body.classList.remove('intro-on');
    setTimeout(function(){ intro.style.display='none'; startHero(); },700); }
  window.__introDone=function(){ return done && intro.style.display==='none'; };
  $('.skip',intro).addEventListener('click',finishIntro);
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(finishIntro, reduce?600:INTRO_MS);

  /* ---- メニュー ---- */
  var mb=$('#menuBtn'), nav=$('#gnav');
  mb.addEventListener('click',function(){ var o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o?'true':'false'); });
  $$('a',nav).forEach(function(a){ a.addEventListener('click',function(){ nav.classList.remove('open'); mb.setAttribute('aria-expanded','false'); }); });

  /* ---- ヒーロー写真 ---- */
  var slides=$$('#heroSlides img'), cap=$('#heroCap'), dots=$('#heroDots'), cur=0, timer=null;
  slides.forEach(function(im,i){ var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-label',(i+1)+'枚目の写真'); if(i===0)b.className='on';
    b.addEventListener('click',function(){ go(i); restart(); }); dots.appendChild(b); });
  function go(i){ slides[cur].classList.remove('on'); dots.children[cur].classList.remove('on'); cur=(i+slides.length)%slides.length;
    slides[cur].classList.add('on'); dots.children[cur].classList.add('on'); cap.textContent=slides[cur].alt; }
  function restart(){ clearInterval(timer); timer=setInterval(function(){ go(cur+1); },4800); }
  function startHero(){ if(!timer) restart(); }
  window.__heroGo=function(i){ go(i); return slides[cur].alt; };

  /* ---- 表示アニメーション ---- */
  if('IntersectionObserver' in window){ var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.12});
    $$('.rv').forEach(function(el){ io.observe(el); }); } else { $$('.rv').forEach(function(el){ el.classList.add('in'); }); }

  /* ---- 料金タブ ---- */
  var tabs=$$('.tab');
  function setTab(id){ tabs.forEach(function(t){ var on=t.dataset.tab===id; t.classList.toggle('on',on); t.setAttribute('aria-selected',on?'true':'false'); $('#'+t.dataset.tab).hidden=!on; }); return id; }
  tabs.forEach(function(t){ t.addEventListener('click',function(){ setTab(t.dataset.tab); }); });
  window.__setTab=function(id){ setTab(id); return !$('#'+id).hidden; };

  /* ---- 料金計算 ---- */
  var sel=$('#cPlan'), P=1, N=1;
  function fmt(n){ return n.toLocaleString('ja-JP'); }
  function calc(){ var v=sel.value.split('|'), price=+v[0], name=v[1], from=v[2]==='1';
    var w=[]; if(/団体/.test(name)&&P<10) w.push('団体様料金は10名様以上でのご利用となります。');
    if(/連泊/.test(name)&&N<2) w.push('平日連泊プランは2泊以上でのご利用となります。');
    $('#cP').textContent=P; $('#cN').textContent=N; $('#cTotal').textContent=fmt(price*P*N);
    $('#cFrom').textContent=(from?'「〜」料金のため最低料金での目安です。':'')+'（'+fmt(price)+'円 × '+P+'名 × '+N+'泊・税込）';
    var cw=$('#cWarn'); cw.hidden=!w.length; cw.textContent=w.join(' ');
    $$('.plan').forEach(function(p){ p.classList.toggle('pick', name.indexOf(p.querySelector('.plan-n').textContent)===0); });
    return {plan:name,total:price*P*N}; }
  sel.addEventListener('change',calc);
  $$('[data-step]').forEach(function(b){ b.addEventListener('click',function(){ var s=b.dataset.step.split(','), d=+s[1];
    if(s[0]==='p') P=Math.min(25,Math.max(1,P+d)); else N=Math.min(14,Math.max(1,N+d)); calc(); }); });
  $$('.plan').forEach(function(p){ p.addEventListener('click',function(){ var k=p.querySelector('.plan-n').textContent;
    $$('option',sel).forEach(function(o){ if(o.value.split('|')[1].indexOf(k)===0) sel.value=o.value; }); calc(); }); });
  $('#cMail').addEventListener('click',function(e){ var r=calc(); ctType='宿泊のご予約'; setChip(ctType);
    ctExtra='希望プラン：'+r.plan+'\n人数：'+P+'名\n泊数：'+N+'泊\n'; updateMail(); });
  window.__calc=function(plan,p,n){ $$('option',sel).forEach(function(o){ if(o.value.indexOf(plan)>=0) sel.value=o.value; }); P=p; N=n; var r=calc(); return r.total+(!$('#cWarn').hidden?'!warn':''); };
  calc();

  /* ---- ギャラリー絞り込み ---- */
  var figs=$$('#gallery figure');
  function setFilter(f){ $('#gallery').classList.toggle('all',f==='all'); $$('#gFilters button').forEach(function(b){ b.classList.toggle('on',b.dataset.f===f); });
    var n=0; figs.forEach(function(fg){ var show=f==='all'||fg.dataset.c===f; fg.classList.toggle('hide',!show); if(show){ n++; fg.classList.remove('pop'); void fg.offsetWidth; fg.classList.add('pop'); } }); return n; }
  $$('#gFilters button').forEach(function(b){ b.addEventListener('click',function(){ setFilter(b.dataset.f); }); });
  window.__setFilter=setFilter;

  /* ---- 拡大表示 ---- */
  var lb=$('#lb'), lbImg=$('#lbImg'), lbCap=$('#lbCap'), list=[], li=0;
  function openLb(arr,i){ list=arr; li=i; showLb(); lb.hidden=false; document.body.style.overflow='hidden'; }
  function showLb(){ var im=list[li].querySelector('img'); lbImg.src=im.getAttribute('src'); lbImg.alt=im.alt; lbCap.textContent=(list[li].querySelector('figcaption')||{}).textContent||im.alt; }
  function closeLb(){ lb.hidden=true; document.body.style.overflow=''; }
  function visGal(){ return figs.filter(function(f){ return !f.classList.contains('hide'); }); }
  figs.forEach(function(f){ f.addEventListener('click',function(){ var v=visGal(); openLb(v,v.indexOf(f)); }); });
  var foods=$$('#foodGal figure'); foods.forEach(function(f,i){ f.addEventListener('click',function(){ openLb(foods,i); }); });
  $('.lb-x',lb).addEventListener('click',closeLb);
  $('.lb-prev',lb).addEventListener('click',function(){ li=(li-1+list.length)%list.length; showLb(); });
  $('.lb-next',lb).addEventListener('click',function(){ li=(li+1)%list.length; showLb(); });
  lb.addEventListener('click',function(e){ if(e.target===lb) closeLb(); });
  document.addEventListener('keydown',function(e){ if(lb.hidden) return; if(e.key==='Escape') closeLb(); if(e.key==='ArrowRight') $('.lb-next',lb).click(); if(e.key==='ArrowLeft') $('.lb-prev',lb).click(); });
  window.__openLb=function(i){ openLb(visGal(),i||0); return !lb.hidden; };

  /* ---- お料理スクロール ---- */
  var fg=$('#foodGal');
  function step(d){ var w=fg.querySelector('figure').getBoundingClientRect().width+14; fg.scrollBy({left:d*w,behavior:'smooth'}); }
  $('#fPrev').addEventListener('click',function(){ step(-1); }); $('#fNext').addEventListener('click',function(){ step(1); });

  /* ---- 住所コピー ---- */
  $('#copyAddr').addEventListener('click',function(){ var t='〒787-0014 高知県四万十市駅前町5-13 民宿土佐', msg=$('#copied');
    function ok(){ msg.textContent='住所をコピーしました'; setTimeout(function(){ msg.textContent=''; },2500); }
    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(ok,function(){ msg.textContent=t; }); } else { msg.textContent=t; } });

  /* ---- メール導線 ---- */
  var ctType='宿泊のご予約', ctExtra='';
  function setChip(t){ $$('#ctChips button').forEach(function(b){ b.classList.toggle('on',b.dataset.t===t); }); }
  function updateMail(){ var subj='【民宿土佐】'+ctType;
    var body='民宿土佐 御中\n\nご用件：'+ctType+'\nお名前：\nお電話番号：\nご宿泊日：\n'+(ctExtra||'人数：\n泊数：\nご希望のプラン：\n')+'\nその他ご要望：\n';
    $('#ctSubj').textContent=subj; $('#ctMail').href='mailto:info@tosa40010.net?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body); }
  $$('#ctChips button').forEach(function(b){ b.addEventListener('click',function(){ ctType=b.dataset.t; ctExtra=''; setChip(ctType); updateMail(); }); });
  window.__mailHref=function(){ return decodeURIComponent($('#ctMail').href); };
  updateMail();

  /* ---- スマホ下部バー ---- */
  var bar=$('#spBar'), hero=$('.hero');
  function onScroll(){ bar.classList.toggle('show', window.scrollY>hero.offsetHeight*0.6); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
