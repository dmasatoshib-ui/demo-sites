(function(){
'use strict';
var t0=performance.now(),body=document.body,intro=document.getElementById('intro'),done=false,timer;
function endIntro(){if(done)return;done=true;clearTimeout(timer);window.__introMs=Math.round(performance.now()-t0);intro.classList.add('out');body.classList.remove('is-intro');
 setTimeout(function(){intro.classList.add('gone');window.__introDone=true;},560);}
timer=setTimeout(endIntro,3000);
document.getElementById('skip').addEventListener('click',endIntro);
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar')){e.preventDefault();endIntro();}});

/* products (公式サイト掲載内容) */
var BASE='丸大豆（国産、カナダ産）／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）';
var P=[
 {c:'tofu',id:'sagatofu',n:'嵯峨豆腐',s:'登録商標',img:'img/sagatofu.jpg',tag:'看板の味',d:'すまし粉（石膏）を用いた弊店考案のお豆腐。なめらかでコシがありつるりとした食感、しっかりした大豆の風味を持ちながらもすっきりとした後味。そういう“淡い味”を大切にしています。',lim:'当日中（要冷蔵）',al:'大豆',raw:BASE,kcal:'56kcal'},
 {c:'tofu',id:'yaki',n:'焼豆腐',img:'img/yaki.jpg',d:'程よく味のしみこむ隙間を持ちながら型崩れせず、火を通せばほどけるような食感と大豆の風味が特徴です。',lim:'当日中（要冷蔵）',al:'大豆',raw:BASE,kcal:'60kcal'},
 {c:'tofu',id:'kinu',n:'きぬごし',s:'夏季限定',img:'img/kinu.jpg',tag:'5月中旬〜9月中旬',d:'独自に考案した製法で、嵯峨豆腐より滑らかでつるりとした食感。青ゆずの皮だけを下ろし金ですり入れた爽やかな香りが特徴です。',lim:'当日中（要冷蔵）',al:'大豆',raw:'丸大豆（国産、カナダ産）、ゆず／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'56kcal'},
 {c:'tofu',id:'karashi',n:'からし豆腐',s:'夏季限定',img:'img/karashi.jpg',tag:'5月中旬〜9月中旬',d:'独自の型で造ったお椀型の豆腐。中心に俵型の和からし、上には四万十川産すじ青のり。半分に割り、からし醤油でお召し上がりください。',lim:'当日中（要冷蔵）',al:'大豆',raw:'丸大豆（国産、カナダ産）、からし、すじ青のり（四万十川産）、のり／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'64.8kcal'},
 {c:'tofu',id:'tounyu',n:'豆乳',s:'200ml・500ml',img:'img/tounyu.jpg',d:'弊店豆腐は全てこの豆乳より製造しています。',lim:'当日中（要冷蔵）',al:'大豆',raw:BASE,kcal:'56kcal'},
 {c:'age',id:'hirousu',n:'飛龍頭',s:'ひろうす',img:'img/hirousu.jpg',tag:'お取り寄せ可',pr:'2個入り 670円〜',d:'特製生地に銀杏とたっぷりのゆり根を包んでいます。銀杏は殻付きから湯がいて剥き、ゆり根は1枚ずつほぐして選別。甘辛く炊き上げると、たっぷりお出汁を吸ってホクホクに。',lim:'冷蔵で2日',al:'大豆・やまいも・ごま',raw:'丸大豆（国産、カナダ産）、ゆり根、銀杏、山の芋、人参、ごぼう、木耳、ごま、麻の実、植物油／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'179kcal',sub:'img/hirousu-cut.jpg'},
 {c:'age',id:'bou',n:'棒ひろうす',img:'img/bouhirousu.jpg',tag:'お取り寄せ可',pr:'1本 584円',d:'嵯峨豆腐、ごぼう、人参、黒ゴマ、麻の実、山の芋、木耳を使った特製生地のみ。切り分けてお好みの大きさでお使いになれます（ゆり根・銀杏は入っておりません）。',lim:'冷蔵で2日',al:'大豆・やまいも・ごま',raw:'丸大豆（国産、カナダ産）、山の芋、人参、ごぼう、木耳、ごま、麻の実、植物油／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'165kcal'},
 {c:'age',id:'age',n:'油揚げ・すしあげ',img:'img/aburaage.jpg',tag:'お取り寄せ可',pr:'油あげ2枚 670円〜／すしあげ5枚 594円〜',d:'職人が手揚げで1枚1枚丁寧に揚げた油揚げ。油揚げ用の豆腐づくりから一貫して製造。焼けば香ばしく、煮炊きや味噌汁ではジュワッと味を含みます。すしあげはお買い上げの状態のまま開いていただくのがおすすめです。',lim:'冷蔵で2日',al:'大豆',raw:'丸大豆（国産、カナダ産）、植物油／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）、膨張剤',kcal:'472kcal',sub:'img/sushiage.jpg'},
 {c:'age',id:'atsu',n:'あつあげ',img:'img/atsuage.jpg',d:'外は香ばしく、中身はお豆腐に近い滑らかさに。焦げない様に焼けば香ばしく、コトコト炊けばしっとりと味がなじみます。油抜きはごく軽めがおすすめです。',lim:'冷蔵で1日',al:'大豆',raw:'丸大豆（国産、カナダ産）、植物油／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'128kcal'},
 {c:'etc',id:'gise',n:'擬製豆腐',s:'ぎせどうふ',img:'img/gise.jpg',tag:'販売休止中',off:1,d:'豆腐百珍にも紹介された一品を、お豆腐のお菓子として仕上げました。生地は100%お豆腐。上に芥子の実をあしらい、銅製の鍋で備長炭を使い焼き上げた甘すぎない甘口です。',lim:'冷蔵で4日',al:'大豆',raw:'丸大豆（国産、カナダ産）、砂糖、塩、けしの実、植物油／凝固剤（硫酸カルシウム）、消泡剤（炭酸カルシウム）',kcal:'179kcal'},
 {c:'etc',id:'toku',n:'特注品',s:'卸売のみ',d:'卸売りに限り、ひろうすや油あげのサイズ違い、田楽生地などの特注品も扱っております。詳しくはお電話でお問い合わせください。'}
];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
document.querySelectorAll('.cards').forEach(function(box){
 P.filter(function(p){return p.c===box.dataset.cat;}).forEach(function(p){
  var b=document.createElement('button');b.type='button';b.className='card';b.dataset.id=p.id;
  b.innerHTML='<div class="card-img">'+(p.img?'<img src="'+p.img+'" alt="'+esc(p.n)+'" loading="lazy">':'<div class="card-noimg">卸売・特注</div>')+'</div>'+
  '<div class="card-body"><h3>'+esc(p.n)+(p.s?'<small>'+esc(p.s)+'</small>':'')+'</h3><p>'+esc(p.d.length>58?p.d.slice(0,58)+'…':p.d)+'</p><div class="card-meta">'+(p.lim?'<span>消費期限 '+esc(p.lim)+'</span>':'')+(p.pr?'<span class="pr">取寄 '+esc(p.pr)+'</span>':'')+'</div></div>';
  box.appendChild(b);
 });
});
/* tabs */
var tabs=[].slice.call(document.querySelectorAll('.tabs [role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){var n=tabs[(i+k+tabs.length)%tabs.length];sel(n);n.focus();}});});
/* lightbox */
var lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),lbDet=document.getElementById('lbDetail'),last;
function openLb(src,cap,html){last=document.activeElement;lb.querySelector('.lb-media').style.display=src?'':'none';if(src){lbImg.src=src;lbImg.alt=cap;}lbCap.textContent=cap;lbDet.innerHTML=html||'';lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('on');});body.style.overflow='hidden';lb.querySelector('.lb-close').focus();}
function closeLb(){lb.classList.remove('on');setTimeout(function(){lb.hidden=true;},250);body.style.overflow='';if(last)last.focus();}
document.addEventListener('click',function(e){
 var c=e.target.closest('.card');if(c){var p=P.filter(function(x){return x.id===c.dataset.id;})[0];
  var h='<p>'+esc(p.d)+'</p><dl>'+(p.lim?'<dt>消費期限</dt><dd>'+esc(p.lim)+'</dd>':'')+(p.al?'<dt>アレルギー</dt><dd>'+esc(p.al)+'（28品目中）</dd>':'')+(p.raw?'<dt>原材料</dt><dd>'+esc(p.raw)+'</dd>':'')+(p.kcal?'<dt>エネルギー</dt><dd>'+esc(p.kcal)+'（100g当たり・推定値）</dd>':'')+(p.pr?'<dt>お取り寄せ</dt><dd>'+esc(p.pr)+'（税込・送料別）</dd>':'')+'</dl>';
  openLb(p.img,p.n+(p.s?'（'+p.s+'）':''),h);return;}
 var z=e.target.closest('[data-zoom]');if(z){openLb(z.dataset.zoom,z.dataset.cap,'');return;}
 if(e.target===lb||e.target.closest('.lb-close'))closeLb();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb();});
/* sp nav */
var bg=document.getElementById('burger'),nav=document.getElementById('spnav');
function setNav(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');body.style.overflow=o?'hidden':'';}
bg.addEventListener('click',function(){setNav(!nav.classList.contains('open'));});
nav.addEventListener('click',function(e){if(e.target.closest('a[href^="#"]'))setNav(false);});
/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});}
else document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
/* fixbar */
var fb=document.querySelector('.fixbar');function onS(){fb.classList.toggle('show',scrollY>240);}addEventListener('scroll',onS,{passive:true});onS();
})();
