(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var body=document.body,intro=$('#intro'),done=false,timers=[];

/* ノミ目（さすり模様）を生成 */
$$('.nomi').forEach(function(g){
  var svg=g.parentNode,W=Math.max(320,Math.round(svg.parentNode.getBoundingClientRect().width)),h='',n=Math.ceil(W/15);
  svg.setAttribute('viewBox','0 0 '+W+' 60');
  h+='<rect x="0" y="2" width="'+W+'" height="3" fill="#1e1b18"/><rect x="0" y="55" width="'+W+'" height="3" fill="#1e1b18"/>';
  for(var i=0;i<n;i++){
    var x=i*15+3,c=(i%2?'#1e3765':'#c4351f');
    h+='<path d="M'+x+' 12 Q'+(x+7)+' 30 '+x+' 48 Q'+(x+3)+' 30 '+x+' 12Z" fill="'+c+'"/>';
    h+='<path d="M'+(x+9)+' 18 L'+(x+12)+' 30 L'+(x+9)+' 42 L'+(x+8)+' 30Z" fill="#d6a21e"/>';
  }
  g.innerHTML=h;
});

function finishIntro(){
  if(done)return; done=true; timers.forEach(clearTimeout);
  intro.classList.add('open');
  setTimeout(function(){intro.style.display='none';body.classList.remove('intro-on');body.classList.add('ready');},800);
}
window.__introDone=function(){return done && intro.style.display==='none'};
$('#skipBtn').addEventListener('click',finishIntro);
timers.push(setTimeout(finishIntro,2700));

/* メニュー */
var mb=$('#menuBtn'),nav=$('#gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')})});

/* スクロール表示 */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv').forEach(function(el){io.observe(el)});
var sp=$('#spbar');
window.addEventListener('scroll',function(){sp.classList.toggle('show',scrollY>window.innerHeight*.6)},{passive:true});

/* ギャラリー絞り込み＆拡大 */
var items=$$('#ggrid li');
function setFilter(g){
  $$('.gfilter button').forEach(function(b){var on=b.dataset.g===g;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  var n=0;items.forEach(function(li){var show=g==='all'||li.dataset.g===g;li.classList.toggle('out',!show);if(show)n++});
  return n;
}
window.__setFilter=setFilter;
$$('.gfilter button').forEach(function(b){b.addEventListener('click',function(){setFilter(b.dataset.g)})});
var lb=$('#lb'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),cur=0,vis=[];
function openLb(i){vis=items.filter(function(li){return !li.classList.contains('out')});cur=i;showLb();lb.hidden=false;$('.lb-x').focus()}
function showLb(){var li=vis[cur],im=$('img',li);lbImg.src=im.getAttribute('src');lbImg.alt=im.alt;lbCap.textContent=$('span',li).textContent+'（'+(cur+1)+' / '+vis.length+'）'}
function step(d){cur=(cur+d+vis.length)%vis.length;showLb()}
items.forEach(function(li){$('button',li).addEventListener('click',function(){var v=items.filter(function(x){return !x.classList.contains('out')});openLb(v.indexOf(li))})});
$('.lb-x').addEventListener('click',function(){lb.hidden=true});
$('.lb-p').addEventListener('click',function(){step(-1)});$('.lb-n').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)lb.hidden=true});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)step(d<0?1:-1)});

/* 体験料金の目安 */
var n=4,cNum=$('#cNum'),cR=$('#cRange'),cT=$('#cTotal'),cB=$('#cBreak');
function yen(v){return v.toLocaleString('ja-JP')}
function calc(v){
  n=Math.max(1,Math.min(15,v));cNum.textContent=n;cR.value=n;
  var t=10000,b='1〜6名様 10,000円';
  if(n>6){t+=1650*(n-6)+5500;b+=' ＋ 追加'+(n-6)+'名様×1,650円 ＋ 講師2名体制 5,500円'}
  cT.textContent=yen(t);cB.textContent=b;cT.classList.add('pop');setTimeout(function(){cT.classList.remove('pop')},250);
  return t;
}
window.__calc=calc;
$('#cMinus').addEventListener('click',function(){calc(n-1)});$('#cPlus').addEventListener('click',function(){calc(n+1)});
cR.addEventListener('input',function(){calc(+cR.value)});calc(4);

/* 2026年 予定（公式サイトの予定表より） */
var EV=[
['2026-02-20','2026-03-01','2月20日（金）〜3月1日（日）','仙台市工芸展','エスパル仙台 1F エスパルスクエア','仙臺さすり絵付け体験予定','exp'],
['2026-03-13','2026-03-15','3月13日（金）〜15日（日）','奏でるWaza展 in 村田','道の駅村田 2F 特設会場','まん丸ホルダーの組み立て体験','exp'],
['2026-03-23','2026-03-25','3月23日（月）〜25日（水）','遊楽広場 in 泉','仙台市地下鉄 泉中央駅 2F 光の広場','まん丸ホルダーの組み立て体験','exp'],
['2026-03-27','2026-03-31','3月27日（金）〜31日（火）','仙臺さすり実演会','JR仙台駅 1階エスカレーター脇（伊達の牛タン向かい）','','live'],
['2026-04-10','2026-04-19','4月10日（金）〜19日（日）','遊楽広場 in 欅','欅産業（株）仙台東口店','まん丸ホルダーの組み立て体験','exp'],
['2026-04-24','2026-04-26','4月24日（金）〜26日（日）','奏でるWaza展 in 村田','道の駅村田 1F 特設会場','まん丸ホルダーの組み立て体験','exp'],
['2026-05-02','2026-05-05','5月2日（土）〜5日（火）','仙臺さすり実演会','藤崎百貨店 船岡店','','live'],
['2026-05-07','2026-05-10','5月7日（木）〜10日（日）','仙臺さすり実演会と体験','藤崎百貨店 大町館 4F','仙臺さすり絵付け体験','exp'],
['2026-05-11','2026-05-17','5月11日（月）〜17日（日）','仙台の味と技展','JR仙台駅 2F','','live'],
['2026-05-28','2026-05-31','5月28日（木）〜31日（日）','仙臺さすり実演会','藤崎百貨店 泉中央店','','live'],
['2026-06-06','2026-06-09','6月6日（土）〜9日（火）','遊楽広場 in 泉','仙台市地下鉄 泉中央駅 2F 光の広場','まん丸ホルダーの組み立て体験','exp'],
['2026-06-24','2026-06-26','6月24日（水）〜26日（金）','奏でるWaza展 in 村田','道の駅村田 1F 特設会場','まん丸ホルダーの組み立て体験','exp'],
['2026-07-24','2026-07-26','7月24日（金）〜26日（日）9時〜15時','奏でるWaza展 in 村田','道の駅村田 1F 特設会場','','live'],
['2026-08-02','2026-08-30','8月2日（日）〜30日（日）11時〜15時 展示販売','遊楽広場 in 欅','欅産業（株）仙台東口店','8/22（土）・23（日）まん丸ホルダーの組み立て体験','exp'],
['2026-08-07','2026-08-09','8月7日（金）〜9日（日）9時30分〜16時','奏でるWaza展 in 村田','道の駅村田 2F 特設会場','仙臺さすり絵付け体験','exp'],
['2026-09-17','2026-09-22','9月17日（木）〜22日（火）10時〜19時','東北物産展','藤崎百貨店 本館7F 催事場','','live'],
['2026-09-25','2026-09-27','9月25日（金）〜27日（日）9時〜15時','奏でるWaza展 in 村田','道の駅村田 1F 特設会場','フェルトペンで描く仙臺さすり絵付け体験','exp'],
['2026-10-02','2026-10-03','10月2日（金）〜3日（土）10時〜18時予定','フェルトペンで描く仙臺さすり絵付け体験','藤崎本館アーケード サンモール一番町内','フェルトペンで描く仙臺さすり絵付け体験','exp'],
['2026-10-17','2026-10-20','10月17日（土）〜20日（火）10時〜15時','遊楽広場 in 泉「来年の干支・未」','仙台市地下鉄 泉中央駅 2F 光の広場','フェルトペンで描くめじるしチャーム作り','exp'],
['2026-10-28','2026-11-01','10月28日〜11月1日（日）10時〜18時','仙臺さすり実演会「来年の干支・未」','藤崎百貨店 長町店（ララガーデン1F）','','live'],
['2026-11-05','2026-11-08','11月5日（木）〜8日（日）10時〜17時','仙臺さすり実演会「来年の干支・未」','藤崎百貨店 六丁の目店','','live'],
['2026-11-13','2026-11-15','11月13日（金）〜15日（日）9時〜15時','奏でるWaza展 in 村田「来年の干支・未」','道の駅村田 2F 屋内特設会場','フェルトペンで描くめじるしチャーム作り','exp'],
['2026-11-27','2026-11-29','11月27日（金）〜29日（日）10時〜16時','仙臺さすり実演会「来年の干支・未」','藤崎百貨店 石巻店','実演販売','live'],
['2026-12-07','2026-12-09','12月7日（月）〜9日10時〜17時','仙臺さすり実演会「来年の干支・未」','藤崎百貨店 泉中央店','実演販売','live'],
['2026-12-11','2026-12-13','12月11日（金）〜13日（日）10時〜17時','仙臺さすり実演会「来年の干支・未」','藤崎百貨店 六丁の目店','実演販売','live'],
['2026-12-20','2026-12-28','12月20日（日）〜28日 10時〜19時（最終日18時）','ワークショップと展示販売','JR仙台駅 ハレまちコート','フェルトペンで描くめじるしチャーム作り（ワークショップ・展示販売）','exp']
];
function today(){var d=new Date(Date.now()+9*3600e3);return d.toISOString().slice(0,10)}
var T=today();
function st(e){if(e[1]<T)return['past','終了'];if(e[0]<=T)return['now','開催中'];return['soon','これから']}
var view='tl',filt='all',showPast=false;
function render(){
  var list=EV.filter(function(e){return filt==='all'||e[6]===filt});
  var past=list.filter(function(e){return e[1]<T}),hideN=showPast?0:Math.max(0,past.length-4);
  var tl='',tb='',lastM='';
  if(hideN)tl+='<button type="button" class="ev-more" id="evMore">これまでの催事も表示する（終了 '+hideN+'件）</button>';
  list.forEach(function(e,idx){
    tb+='';
    var s=st(e),m=+e[0].slice(5,7)+'月';
    var hid=idx<hideN;
    if(!hid&&m!==lastM){tl+='<p class="ev-m">'+m+'</p>';lastM=m}
    var ex=e[5]?'<span class="ex">'+e[5]+'</span>':'<span class="ex none">体験なし（実演・展示）</span>';
    if(!hid)tl+='<article class="ev '+s[0]+'"><span class="st">'+s[1]+'</span><h4>'+e[3]+'</h4><p>'+e[2]+'<br>'+e[4]+'</p>'+ex+'</article>';
    tb+='<tr class="'+s[0]+'"><td>'+e[2]+'</td><td>'+e[3]+'</td><td>'+e[4]+'</td><td>'+(e[5]||'なし')+'</td><td>'+s[1]+'</td></tr>';
  });
  $('#evTl').innerHTML=tl;$('#evTb tbody').innerHTML=tb;
  var mo=$('#evMore');if(mo)mo.addEventListener('click',function(){showPast=true;render()});
  $('#evTl').hidden=view!=='tl';$('#evTb').hidden=view!=='tb';
  return list.length;
}
window.__showPast=function(){showPast=true;render();return $$('#evTl .ev').length};window.__setView=function(v){view=v;$$('[data-v]').forEach(function(b){b.classList.toggle('on',b.dataset.v===v)});render();return v==='tl'?!$('#evTl').hidden:!$('#evTb').hidden};
window.__setEvFilter=function(f){filt=f;$$('[data-f]').forEach(function(b){b.classList.toggle('on',b.dataset.f===f)});return render()};
$$('[data-v]').forEach(function(b){b.addEventListener('click',function(){window.__setView(b.dataset.v)})});
$$('[data-f]').forEach(function(b){b.addEventListener('click',function(){window.__setEvFilter(b.dataset.f)})});
render();
var nx=EV.filter(function(e){return e[1]>=T})[0],tk=$('#nextEv');
if(nx){var s=st(nx);tk.innerHTML='<span class="tag">'+(s[0]==='now'?'開催中':'次の催事')+'</span><b>'+nx[3]+'</b>　'+nx[2]+'　'+nx[4]}
else tk.textContent='最新の催事予定はお電話・メール・ラインでお問い合わせください。';

/* お問い合わせ（件名連動） */
var HINT={'体験予約':'ご希望の日時・人数・場所（出張の場合）をお知らせください。遅くても約1ヶ月前にはご連絡ください。',
'作品のご注文':'作品名・号数・数量・お届け先をお知らせください。ご注文後、見積もりを作成いたします。',
'名入れのご相談':'お入れしたいお名前・言葉、作品名をお知らせください。直接のご注文・イベント時は無料です。',
'展示・催事のお問い合わせ':'催事名・会場・ご希望の内容（実演・体験・展示販売）をお知らせください。'};
var BODY={'体験予約':'ご希望日：\n人数：\n場所：\nお名前：\nご連絡先：\n','作品のご注文':'作品名・号数：\n数量：\nお届け先：\nお名前：\nご連絡先：\n','名入れのご相談':'作品名：\nお入れしたいお名前・言葉：\nお名前：\nご連絡先：\n','展示・催事のお問い合わせ':'催事名・会場：\n日程：\nご希望の内容：\nお名前：\nご連絡先：\n'};
var mailBtn=$('#mailBtn');
function purpose(i){
  var bs=$$('#purpose button'),b=bs[i];bs.forEach(function(x){x.classList.toggle('on',x===b)});
  var s=b.dataset.s;$('#ctHint').textContent=HINT[s];$('#mailSub').textContent='メール（件名：'+s+'）';
  mailBtn.href='mailto:t-akinori@sj8.so-net.ne.jp?subject='+encodeURIComponent('【'+s+'】民芸工房たかはし様')+'&body='+encodeURIComponent(BODY[s]);
  return s;
}
window.__purpose=purpose;window.__mailHref=function(){return mailBtn.getAttribute('href')};
$$('#purpose button').forEach(function(b,i){b.addEventListener('click',function(){purpose(i)})});
purpose(0);
})();