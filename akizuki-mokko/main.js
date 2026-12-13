(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var body=document.body;
/* ---------- Intro ---------- */
var intro=$('#intro'), done=false, t0=performance.now();
function endIntro(){ if(done) return; done=true; intro.classList.add('out'); body.classList.remove('is-intro'); startHero();
  setTimeout(function(){intro.classList.add('gone');},720); }
window.__introDone=function(){return done && intro.classList.contains('gone');};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(endIntro, reduce?600:2550);
$('#skip').addEventListener('click',endIntro);
document.addEventListener('keydown',function(e){ if(!done && (e.key==='Escape'||e.key==='Enter')) endIntro(); });

/* ---------- Header / nav ---------- */
var burger=$('#burger'), gnav=$('#gnav');
burger.addEventListener('click',function(){var o=!gnav.classList.contains('open');gnav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){gnav.classList.remove('open');burger.setAttribute('aria-expanded','false');});});

/* ---------- Hero slideshow ---------- */
var slides=$$('#slides img'), si=0, bar=$('#slideBar'), no=$('#slideNo'), heroStarted=false, DUR=5000;
function tickBar(){ bar.style.transition='none'; bar.style.transform='scaleX(0)'; void bar.offsetWidth; bar.style.transition='transform '+DUR+'ms linear'; bar.style.transform='scaleX(1)'; }
function startHero(){ if(heroStarted) return; heroStarted=true; tickBar();
  setInterval(function(){ slides[si].classList.remove('on'); si=(si+1)%slides.length; slides[si].classList.add('on'); no.textContent=('0'+(si+1)).slice(-2); tickBar(); },DUR); }

/* ---------- Reveal ---------- */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.06});
  $$('.rv').forEach(function(el){io.observe(el);});
} else $$('.rv').forEach(function(el){el.classList.add('in');});

/* ---------- JYABARA door demo ---------- */
var range=$('#jbRange'), door=$('#jbDoor'), hint=$('#jbHint'), touched=false;
function setDoor(v){ door.style.width=(100-v*0.9)+'%'; }
range.addEventListener('input',function(){touched=true;hint.style.opacity=0;setDoor(+range.value);});
setDoor(0);
if('IntersectionObserver' in window){
  var jio=new IntersectionObserver(function(es){ if(es[0].isIntersecting && !touched){ jio.disconnect(); var v=0; var iv=setInterval(function(){ if(touched){clearInterval(iv);return;} v+=2; range.value=v; setDoor(v); if(v>=55) clearInterval(iv); },24); } },{threshold:.5});
  jio.observe($('#jbStage'));
}

/* ---------- Products ---------- */
var P=window.PRODUCTS||[], grid=$('#pgrid'), fs='すべて', fw='すべて';
function minPrice(p){ var m=null; p.prices.forEach(function(x){var n=+x[1].replace(/,/g,''); if(m===null||n<m) m=n;}); return m; }
function yen(n){ return n.toLocaleString('ja-JP'); }
P.forEach(function(p,i){
  var b=document.createElement('article'); b.className='card'; b.tabIndex=0; b.setAttribute('role','button'); b.setAttribute('aria-label',p.name+' の詳細を見る'); b.dataset.id=p.id;
  b.innerHTML='<span class="ph"><span class="no">No.'+('0'+(i+1)).slice(-2)+'</span><img src="'+p.thumb+'" alt="'+p.name+'" loading="lazy"><span class="zoom">詳細を見る</span></span>'+
    '<h3 class="pn">'+p.name+'</h3><p class="ja">'+p.ja+'</p><p class="meta">'+p.size+'</p><p class="pr">¥'+yen(minPrice(p))+(p.prices.length>1?'〜':'')+' <small>税込</small></p>';
  b.addEventListener('click',function(){openProduct(p);}); b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openProduct(p);}});
  grid.appendChild(b);
  var o=document.createElement('option'); o.value=p.name; o.textContent=p.name+'（'+p.ja+'）'; $('#prodSel').appendChild(o);
});
var seriesList=['すべて','JYABARA','AKI+','kokona'];
var woodList=['すべて','オーク','ウォールナット','ブラックチェリー','レッドオーク','パイン','リサイクルレザー','ローズウッド調人工突板'];
function mkChips(box,list,get,set){ list.forEach(function(v){ var c=document.createElement('button'); c.type='button'; c.className='chip'+(v===get()?' on':''); c.textContent=v; c.dataset.v=v;
  c.addEventListener('click',function(){ set(v); }); box.appendChild(c); }); }
function refresh(){
  var n=0; $$('.card',grid).forEach(function(c){ var p=P.filter(function(x){return x.id===c.dataset.id;})[0];
    var ok=(fs==='すべて'||p.series===fs)&&(fw==='すべて'||p.woods.indexOf(fw)>=0); c.classList.toggle('hide',!ok); if(ok) n++; });
  $('#pCount').textContent=n;
  $$('#fSeries .chip').forEach(function(c){c.classList.toggle('on',c.dataset.v===fs);});
  $$('#fWood .chip').forEach(function(c){c.classList.toggle('on',c.dataset.v===fw);});
}
mkChips($('#fSeries'),seriesList,function(){return fs;},function(v){fs=v;refresh();});
mkChips($('#fWood'),woodList,function(){return fw;},function(v){fw=v;refresh();});
$$('#woodTiles button').forEach(function(b){ b.addEventListener('click',function(){ fs='すべて'; fw=b.dataset.wood; refresh(); $('#products').scrollIntoView({behavior:'smooth'}); }); });
window.__setFilter=function(s,w){fs=s;fw=w;refresh();return $('#pCount').textContent;};

/* ---------- Modal helpers ---------- */
var lastFocus=null;
function openModal(m){ lastFocus=document.activeElement; m.hidden=false; body.style.overflow='hidden'; var x=$('.x',m); if(x) x.focus({preventScroll:true}); }
function closeModal(m){ m.hidden=true; if(!$$('.modal,.lb').some(function(x){return !x.hidden;})) body.style.overflow=''; if(lastFocus) lastFocus.focus({preventScroll:true}); }
$$('.modal,.lb').forEach(function(m){ m.addEventListener('click',function(e){ if(e.target===m||e.target.hasAttribute('data-close')) closeModal(m); }); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ $$('.modal,.lb').forEach(function(m){ if(!m.hidden) closeModal(m); }); }
  if(!$('#lb').hidden){ if(e.key==='ArrowRight') lbGo(1); if(e.key==='ArrowLeft') lbGo(-1); } });

var pm=$('#pm'), curP=null;
function openProduct(p){ curP=p;
  $('#pmImg').src=p.main; $('#pmImg').alt=p.name; $('#pmSeries').textContent=p.series+' series'; $('#pmTitle').textContent=p.name; $('#pmJa').textContent=p.ja; $('#pmDesc').textContent=p.desc;
  $('#pmSpec').innerHTML='<div><dt>素材</dt><dd>'+p.woods.join('／')+'</dd></div><div><dt>仕上げ</dt><dd>'+p.finish+'</dd></div><div><dt>サイズ</dt><dd>'+p.size+'</dd></div>';
  $('#pmPrice').innerHTML=p.prices.map(function(x){return '<tr><td>'+x[0]+'</td><td>¥'+x[1]+'<small>（税抜¥'+x[2]+'）</small></td></tr>';}).join('');
  openModal(pm); $('.modal-box',pm).scrollTop=0; }
$('#pmAsk').addEventListener('click',function(){ closeModal(pm); $('#prodSel').value=curP.name; $('#contact').scrollIntoView({behavior:'smooth'}); });
window.__openProduct=function(id){ openProduct(P.filter(function(x){return x.id===id;})[0]); };

/* ---------- Works / lightbox ---------- */
var W=[
 ['dl-ai-1','2022','設計・Ai空間デザイン室'],['dl-ai-2','2022','設計・Ai空間デザイン室'],['dl-ai-3','2022','設計・Ai空間デザイン室'],
 ['dl-ho-012','2022','AKIテーブルW2000、saraベンチW1500'],['dl-ho-053','2022','AKIテーブルW2000、saraベンチW1500'],['dl-ho-028','2022','saraチェアー'],['dl-ho-056','2022','AKIテーブルW2000、saraベンチW1500'],['dl-ho-063','2022','AKIテーブルW2000、saraベンチW1500'],
 ['dl-2021-1','2021','S様邸　1500丸テーブルとsalaチェアー 納品実例'],['dl-2021-2','2021','S様邸　1500丸テーブルとsalaチェアー 納品実例'],['dl-2021-3','2021','S工務店様　Komai Chair 納品実例'],
 ['dl-2020','2020','「AKI+ Low Table」を納品させていただきました。'],
 ['dl-2019-1','2019','納品写真'],['dl-2019-2','2019','納品写真'],['dl-2019-3','2019','納品写真'],['dl-2019-4','2019','納品写真'],['dl-2019-5','2019','納品写真'],['dl-2019-6','2019','納品写真']];
var wg=$('#worksGrid'), vis=[], li=0;
W.forEach(function(w,i){ var f=document.createElement('figure'); f.dataset.y=w[1]; f.dataset.i=i; f.tabIndex=0;
  f.innerHTML='<img src="img/'+w[0]+'.jpg" alt="'+w[2]+'" loading="lazy"><figcaption><b>'+w[1]+'</b>'+w[2]+'</figcaption>';
  f.addEventListener('click',function(){openLb(i);}); f.addEventListener('keydown',function(e){if(e.key==='Enter')openLb(i);}); wg.appendChild(f); });
$$('#ytabs button').forEach(function(b){ b.addEventListener('click',function(){ $$('#ytabs button').forEach(function(x){x.classList.toggle('on',x===b);}); var y=b.dataset.y;
  $$('figure',wg).forEach(function(f){ f.classList.toggle('hide', y!=='all' && f.dataset.y!==y); }); }); });
function visible(){ return $$('figure',wg).filter(function(f){return !f.classList.contains('hide');}).map(function(f){return +f.dataset.i;}); }
function showLb(){ var w=W[vis[li]]; $('#lbimg').src='img/'+w[0]+'.jpg'; $('#lbimg').alt=w[2]; $('#lbcap').textContent=w[1]+'　'+w[2]+'（'+(li+1)+' / '+vis.length+'）'; }
function openLb(i){ vis=visible(); li=Math.max(0,vis.indexOf(i)); showLb(); openModal($('#lb')); }
function lbGo(d){ li=(li+d+vis.length)%vis.length; showLb(); }
$('#lbPrev').addEventListener('click',function(){lbGo(-1);}); $('#lbNext').addEventListener('click',function(){lbGo(1);});
var tx=null; $('#lb').addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});
$('#lb').addEventListener('touchend',function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50) lbGo(dx<0?1:-1); tx=null; });
window.__openLb=function(){openLb(0);};

/* ---------- Contact demo ---------- */
var form=$('#cform'), cm=$('#cm'), mailText='';
form.addEventListener('submit',function(e){ e.preventDefault(); var fd=new FormData(form), err=[];
  var name=(fd.get('name')||'').trim(), email=(fd.get('email')||'').trim(), msg=(fd.get('msg')||'').trim();
  if(!name) err.push('お名前'); if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.push('メールアドレス'); if(!msg) err.push('お問い合わせ内容');
  if(err.length){ $('#ferr').textContent=err.join('・')+'をご確認ください。'; return; }
  $('#ferr').textContent='';
  var woods=fd.getAll('wood');
  mailText='秋月木工有限会社 御中\n\n【ご用件】'+fd.get('kind')+'\n【気になる製品】'+(fd.get('product')||'指定なし')+'\n【ご希望の樹種】'+(woods.length?woods.join('、'):'指定なし')+
    '\n\n'+msg+'\n\n――――――――――\nお名前：'+name+'\nメール：'+email+'\n電話番号：'+((fd.get('tel')||'').trim()||'未記入');
  $('#cmText').textContent=mailText;
  $('#cmMail').href='mailto:info@akizuki-mokko.co.jp?subject='+encodeURIComponent('【お問い合わせ】'+fd.get('kind'))+'&body='+encodeURIComponent(mailText);
  $('#cmMsg').textContent=''; openModal(cm); });
$('#cmCopy').addEventListener('click',function(){ var done=function(){ $('#cmMsg').textContent='文面をコピーしました。メールに貼り付けてご利用ください。'; };
  if(navigator.clipboard&&window.isSecureContext){ navigator.clipboard.writeText(mailText).then(done,fallback); } else fallback();
  function fallback(){ var t=document.createElement('textarea'); t.value=mailText; t.style.position='fixed'; t.style.opacity='0'; document.body.appendChild(t); t.select(); try{document.execCommand('copy');done();}catch(e){$('#cmMsg').textContent='コピーできませんでした。文面を選択してコピーしてください。';} t.remove(); } });
})();