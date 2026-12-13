(function(){
'use strict';
var d=document,de=d.documentElement,body=d.body;
var rm=de.classList.contains('rm');
var intro=d.getElementById('intro');
var ended=false;
function endIntro(){if(ended)return;ended=true;clearTimeout(window.__introTimer);intro.classList.add('is-out');body.classList.remove('is-intro');setTimeout(function(){intro.classList.add('is-gone')},650);reveal()}
window.__endIntro=endIntro;
if(rm){intro.classList.add('is-out','is-gone');body.classList.remove('is-intro');ended=true}
else{window.__introTimer=setTimeout(endIntro,2950)}
d.getElementById('skip').addEventListener('click',endIntro);
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ended)endIntro()});

// ヘッダー・固定ボタン
var hd=d.getElementById('hd'),fab=d.getElementById('fab'),hero=d.querySelector('.hero');
function onScroll(){var y=window.scrollY;hd.classList.toggle('is-solid',y>hero.offsetHeight-80);fab.classList.toggle('is-on',y>hero.offsetHeight*.6)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

// メニュー
var burger=d.getElementById('burger'),drawer=d.getElementById('drawer');
function setMenu(o){drawer.classList.toggle('is-open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');drawer.setAttribute('aria-hidden',!o);hd.classList.toggle('is-menu',o);body.style.overflow=o?'hidden':''}
burger.addEventListener('click',function(){setMenu(!drawer.classList.contains('is-open'))});
drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});

// スクロール表示
var io;
function reveal(){var els=d.querySelectorAll('.rv:not(.is-in)');if(!('IntersectionObserver' in window)||rm){els.forEach(function(e){e.classList.add('is-in')});return}
  if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  els.forEach(function(e){io.observe(e)})}
if(ended)reveal();

// タブ（汎用）
function tabs(sel,attr,prefix){var btns=[].slice.call(d.querySelectorAll(sel));
  function act(b,focus){btns.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=d.getElementById(prefix+x.dataset[attr]);p.hidden=!on;if(on)p.querySelectorAll('.rv').forEach(function(r){r.classList.add('is-in')})});if(focus)b.focus()}
  btns.forEach(function(b,i){b.addEventListener('click',function(){act(b)});b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();act(btns[(i+k+btns.length)%btns.length],true)}})})}
tabs('.tab','tab','p-');tabs('.stab','shop','sp-');

// 笑美玉フレーバー
var sets=[].slice.call(d.querySelectorAll('.emi__set')),fl=[].slice.call(d.querySelectorAll('#flavors li'));
sets.forEach(function(b){b.addEventListener('click',function(){sets.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b)});var s=b.dataset.set;fl.forEach(function(li,i){var on=s==='all'||li.dataset.s===s;li.classList.toggle('is-off',!on);li.classList.remove('is-pop');if(on){setTimeout(function(){li.classList.add('is-pop');setTimeout(function(){li.classList.remove('is-pop')},300)},i*40)}})})});

// 送料
var fee=[['北海道',[2200,2310,2420,2420,2750,3190]],['北東北','青森・秋田・岩手',[1430,1485,1595,1595,1980,2310]],['南東北','宮城・山形・福島',[1320,1430,1485,1485,1870,2200]],['関東','茨城・栃木・群馬・埼玉・千葉・山梨・神奈川',[1100,1210,1320,1320,1485,1540]],['東京',[1100,1210,1320,1320,1485,1540]],['信越','新潟・長野',[1100,1210,1320,1320,1485,1540]],['北陸','富山・石川・福井',[1045,1155,1265,1265,1430,1485]],['中部','静岡・愛知・三重・岐阜',[1045,1155,1265,1265,1430,1485]],['関西','大阪・京都・滋賀・奈良・和歌山・兵庫',[1045,1155,1265,1265,1430,1485]],['中国','岡山・広島・山口・鳥取・島根',[1045,1155,1265,1265,1430,1485]],['四国','香川・徳島・愛媛・高知',[1100,1210,1210,1375,1485,1540]],['九州','福岡・佐賀・長崎・熊本・大分・宮崎・鹿児島',[1100,1210,1210,1375,1485,1540]],['沖縄',[1705,2365,2970,3630,4290,4895]]];
var fb=d.getElementById('feeBody'),sizes=['60','80','100','120','140','160'];
function drawFee(s,anim){fb.innerHTML=fee.map(function(r){var pr=r[r.length-1],sub=r.length===3?'<small>'+r[1]+'</small>':'';return '<tr><th scope="row">'+r[0]+sub+'</th><td'+(anim?' class="flash"':'')+'>'+pr[s].toLocaleString('ja-JP')+'円</td></tr>'}).join('');d.getElementById('feeSize').textContent=sizes[s]}
drawFee(0);
var fbs=[].slice.call(d.querySelectorAll('.fee__btn'));
fbs.forEach(function(b){b.addEventListener('click',function(){fbs.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-pressed',x===b)});drawFee(+b.dataset.size,true)})});

// ライトボックス
var lb=d.getElementById('lb'),lbImg=d.getElementById('lbImg'),lbT=d.getElementById('lbTitle'),lbC=d.getElementById('lbCap'),group=[],idx=0,last=null;
function show(i){idx=(i+group.length)%group.length;var b=group[idx];lbImg.src=b.dataset.lb;lbImg.alt=b.dataset.title||'';lbT.textContent=b.dataset.title||'';lbC.textContent=b.dataset.cap||'';var one=group.length<2;d.getElementById('lbPrev').hidden=one;d.getElementById('lbNext').hidden=one}
function open(b){last=b;group=[].slice.call(d.querySelectorAll('[data-lb][data-group="'+b.dataset.group+'"]')).filter(function(x){return x.offsetParent!==null});if(!group.length)group=[b];show(group.indexOf(b));lb.hidden=false;body.style.overflow='hidden';d.getElementById('lbClose').focus()}
function close(){lb.hidden=true;body.style.overflow='';if(last)last.focus({preventScroll:true})}
d.querySelectorAll('[data-lb]').forEach(function(b){b.addEventListener('click',function(){open(b)})});
d.getElementById('lbPrev').addEventListener('click',function(){show(idx-1)});
d.getElementById('lbNext').addEventListener('click',function(){show(idx+1)});
d.getElementById('lbClose').addEventListener('click',close);
lb.querySelector('[data-close]').addEventListener('click',close);
d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')show(idx+1);else if(e.key==='ArrowLeft')show(idx-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50&&group.length>1)show(idx+(dx<0?1:-1))});
})();