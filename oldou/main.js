(function(){
'use strict';
var d=document,b=d.body,intro=d.getElementById('intro');
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var ended=false,t1,t2;
function endIntro(fast){
  if(ended)return;ended=true;clearTimeout(t1);clearTimeout(t2);
  intro.classList.add('is-leaving');
  setTimeout(function(){intro.style.display='none';b.classList.remove('is-intro');b.classList.add('is-ready');revealCheck();},fast?260:450);
}
t1=setTimeout(function(){endIntro(false)},reduce?600:2850);
d.getElementById('skip').addEventListener('click',function(){endIntro(true)});
d.addEventListener('keydown',function(e){
  if(!ended&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space')){e.preventDefault();endIntro(true);return;}
  if(e.key==='Escape'){closeModal();closeMenu();}
});

/* menu */
var mb=d.getElementById('menuBtn'),sm=d.getElementById('spMenu');
function closeMenu(){sm.classList.remove('is-open');mb.setAttribute('aria-expanded','false');sm.setAttribute('aria-hidden','true');}
mb.addEventListener('click',function(){var o=!sm.classList.contains('is-open');sm.classList.toggle('is-open',o);mb.setAttribute('aria-expanded',String(o));sm.setAttribute('aria-hidden',String(!o));});
sm.addEventListener('click',function(e){if(e.target.closest('a'))closeMenu();});

/* cards */
var items=window.OLDOU_ITEMS||[],byId={};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function firstSentence(s){var i=s.indexOf('。');return i>0&&i<70?s.slice(0,i+1):(s.length>60?s.slice(0,58)+'…':s)}
items.forEach(function(it){byId[it.id]=it;});
[].forEach.call(d.querySelectorAll('.cards'),function(box){
  var cat=box.getAttribute('data-cat'),h='';
  items.filter(function(it){return it.cat===cat}).forEach(function(it){
    var alt=(it.artist?it.artist+'「'+it.name+'」':it.name);
    h+='<article class="card reveal" data-cat="'+cat+'">'+
      '<button type="button" class="ph js-open" data-id="'+it.id+'" aria-label="'+esc(alt)+'を拡大表示"><img src="'+it.imgs[0]+'" alt="'+esc(alt)+'" loading="lazy" width="320" height="320"></button>'+
      '<div class="meta"><p class="code">'+esc(it.code)+'　'+esc(it.kind)+'</p>'+
      '<h3>'+esc(it.name)+'</h3>'+(it.artist?'<p class="artist">'+esc(it.artist)+'　'+esc(it.size||'')+'</p>':'<p class="artist">'+esc(firstSentence(it.desc))+'</p>')+
      '<p class="pr"><b>'+esc(it.price)+'</b><span class="rank">評価 '+esc(it.rank)+'</span></p>'+
      '<button type="button" class="more js-open" data-id="'+it.id+'">詳しく見る</button></div></article>';
  });
  box.innerHTML=h;
});

/* tabs */
var tabs=[].slice.call(d.querySelectorAll('.tab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
  var p=d.getElementById(t.getAttribute('aria-controls'));[].forEach.call(p.querySelectorAll('.reveal'),function(e){io?io.observe(e):e.classList.add('is-in')});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){var k=tabs[(i+n+tabs.length)%tabs.length];k.focus();sel(k);}})});

/* modal */
var modal=d.getElementById('modal'),mImg=d.getElementById('mImg'),mTh=d.getElementById('mThumbs'),mInfo=d.getElementById('mInfo'),lastFocus=null;
function mail(it){var s='オール堂　'+(it.cat==='art'?'絵画':'釣具')+'問合せ（'+it.code+'）';return 'mailto:uii13221@nifty.com?subject='+encodeURIComponent(s);}
function openModal(it){
  lastFocus=d.activeElement;
  mImg.src=it.imgs[0];mImg.alt=it.artist?it.artist+'「'+it.name+'」':it.name;
  mTh.innerHTML=it.imgs.map(function(s,i){return '<button type="button" data-src="'+s+'" class="'+(i?'':'is-on')+'" aria-label="写真'+(i+1)+'"><img src="'+s+'" alt=""></button>'}).join('');
  var h='<p class="code">'+esc(it.code)+'　'+esc(it.kind)+'</p><h3 id="mTitle">'+esc(it.name)+'</h3>';
  if(it.artist)h+='<p><b>作家</b>　'+esc(it.artist)+'　<b>サイズ</b>　'+esc(it.size)+'</p>';
  h+='<p class="pr"><b>'+esc(it.price)+'</b><span class="rank">評価 '+esc(it.rank)+'</span>'+(it.cat==='art'?'<span class="src">税込</span>':'')+'</p>';
  if(it.note&&it.note.length)h+='<div class="tags">'+it.note.map(function(n){return '<span>'+esc(n)+'</span>'}).join('')+'</div>';
  h+='<p>'+esc(it.desc)+'</p>';
  if(it.frame)h+='<p><b>額の状態</b>　'+esc(it.frame)+'</p>';
  h+='<a class="btn btn-main" href="'+mail(it)+'">この品をメールで問い合わせる</a><p class="src">商品説明は公式サイト掲載文より。在庫・価格は変わることがあります。</p>';
  mInfo.innerHTML=h;modal.hidden=false;b.style.overflow='hidden';
  modal.querySelector('.m-close').focus();
}
function openZoom(src,cap){
  lastFocus=d.activeElement;mImg.src=src;mImg.alt=cap;mTh.innerHTML='';mInfo.innerHTML='<h3 id="mTitle">'+esc(cap)+'</h3>';modal.hidden=false;b.style.overflow='hidden';modal.querySelector('.m-close').focus();
}
function closeModal(){if(modal.hidden)return;modal.hidden=true;b.style.overflow='';if(lastFocus)lastFocus.focus();}
d.addEventListener('click',function(e){
  var o=e.target.closest('.js-open');if(o){openModal(byId[o.getAttribute('data-id')]);return;}
  var z=e.target.closest('.js-zoom');if(z){openZoom(z.getAttribute('data-src'),z.getAttribute('data-cap'));return;}
  if(e.target.closest('[data-close]')){closeModal();return;}
  var th=e.target.closest('.m-thumbs button');if(th){mImg.src=th.getAttribute('data-src');[].forEach.call(mTh.children,function(c){c.classList.toggle('is-on',c===th)});}
});

/* reveal */
var io=null;
function revealCheck(){
  var els=[].slice.call(d.querySelectorAll('.reveal:not(.is-in)'));
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('is-in')});return;}
  if(!io)io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('is-in');io.unobserve(x.target);}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)});
}
})();