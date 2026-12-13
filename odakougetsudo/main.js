(function(){
var intro=document.getElementById('intro'),done=false,t0=performance.now();
function finish(){if(done)return;done=true;intro.classList.add('open');setTimeout(function(){intro.classList.add('gone');document.body.classList.remove('is-intro');window.__introEnd=performance.now();},900);}
window.__introDone=function(){return done&&intro.classList.contains('gone')};
intro.querySelector('.skip').addEventListener('click',finish);
setTimeout(finish,2450);
// nav
var mb=document.querySelector('.menu-btn'),nav=document.getElementById('gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')}});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
// product tabs
var tabs=document.querySelectorAll('.tabs button'),cards=document.querySelectorAll('.card');
tabs.forEach(function(b){b.addEventListener('click',function(){tabs.forEach(function(x){x.setAttribute('aria-selected',x===b)});var c=b.dataset.cat,i=0;
cards.forEach(function(k){var on=k.dataset.cat===c;k.hidden=!on;k.classList.remove('show');if(on){void k.offsetWidth;k.style.animationDelay=(i++*70)+'ms';k.classList.add('show')}})})});
// seasons
var S={haru:[['d26_ume_zono','梅の園','小さなウグイスをちょこんと。春はすぐそこに'],['d26_sitamoe','下萌','軽羹を少しの黒糖で色付け'],['d26_hana-dayori','桜餡のお菓子','モチモチの新食感の桜餡'],['d26_tubaki','椿','大きな木型で。椿の色は魅力的'],['d26_sarasa','花更紗','いろんな表情を'],['d26_kun_pu','薫風','新しい配色の棹もの'],['d26_seiran','青嵐','水の様にも見えますが、あえて「青嵐」']],
natsu:[['d26_ame_agari','雨上がり','ツルンとした水菓子の茶巾絞り'],['d26_taki','滝しぶき','いろんな製法が入っています'],['d26_yuri','百合','写実的な百合の木型で'],['d26_natu_kodati','夏木立','緑の夏木立'],['d26_kingyo','金魚','毎年いろいろ作りたい流しもの'],['d26_suichu','水中花','水まんじゅうのいろんな色の寒天'],['d26_kuzu_macha','くずキャン 抹茶','9番目の味'],['d26_lemon_man','レモン饅頭','夏向けのさっぱりしたお味']],
aki:[['aut_koimo','小芋','十五夜の芋名月に、衣被を表して（練りきり製）'],['aut_kohagi_moti','小萩餅','餡そぼろを萩の花に見立てて（ういろう製）'],['aut_usagi','うさぎ上用','中秋の名月に「月にうさぎ」（上用製）'],['aut_syurei2','秋麗','思いがけずいい色の紅葉を（村雨製）'],['aut_karanisiki','唐錦','色づき始めた紅葉を染め分けて（練りきり製）'],['aut_ichou','いちょう','折ったり畳んだり（ういろう製）'],['aut_siragiku','白菊','清楚な菊を織部に（上用製）'],['d26_kiku_hiyori','菊日和','古い木型の彫りを現代に'],['d26_kuri_dora','栗どら','栗の蜜で炊いた餡に刻み栗'],['d26_waguri','和栗生大福','オリジナルのパッケージができました']],
fuyu:[['wint_sazanka','さざんか','冬の庭を華やかにする山茶花（練りきり製）'],['wint_korokaki','ころ柿','干し柿を模したお菓子（ぎゅうひ製）'],['wint_kabu','かぶ','師走の食材をかわいらしく（練りきり製）'],['wint_simokoe','冬木立','小豆の味がしっかり（むらさめ製）'],['d26_takara_fune','宝船','木型を借りて'],['d26_oni','鬼','赤鬼 青鬼 虎のパンツも'],['d26_coffee','コーヒーの蒸しまんじゅう','カフェオレの焼印も']]};
var gal=document.getElementById('gal'),st=document.querySelectorAll('.stabs button');
function showS(k){gal.innerHTML='';S[k].forEach(function(a,i){var b=document.createElement('button');b.type='button';b.className='gi';b.style.animationDelay=(i*60)+'ms';
b.innerHTML='<div class="gph"><img src="img/'+a[0]+'.jpg" alt="'+a[1]+'" loading="lazy"></div><b>'+a[1]+'</b><span>'+a[2]+'</span>';b.addEventListener('click',function(){openLb('img/'+a[0]+'.jpg',a[1]+' — '+a[2])});gal.appendChild(b)});
st.forEach(function(x){x.setAttribute('aria-selected',x.dataset.s===k)})}
st.forEach(function(b){b.addEventListener('click',function(){showS(b.dataset.s)})});
var m=new Date().getMonth()+1;showS(m>=3&&m<=5?'haru':m>=6&&m<=8?'natsu':m>=9&&m<=11?'aki':'fuyu');
// lightbox
var lb=document.getElementById('lb');
function openLb(s,c){document.getElementById('lbimg').src=s;document.getElementById('lbimg').alt=c;document.getElementById('lbcap').textContent=c;lb.hidden=false}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))lb.hidden=true});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.hidden=true});
// diary
var D=[['12月2日','saisei_skip',''],['10月18日','d26_waguri','「和栗生大福」のパッケージを作りました。やっとオリジナルって感じです'],['10月12日','d26_satuma','小田巻を使った生菓子'],['10月8日','d26_kiku_hiyori','「菊日和」古い木型でも彫りを部分的に。現代に生かされます、古典の良さ'],['10月1日','d26_kuri_dora','「栗どら」年々進化。栗の蜜で炊いた餡に刻み栗、美味しい！'],['7月14日','d26_kingyo','ことしの金魚はこの型で。毎年、流しものはいろいろ作りたい'],['6月8日','d26_ame_agari','「雨上がり」ツルンとした水菓子の茶巾絞り。いいお菓子ができました'],['5月15日','d26_anko','「生餡」かつては毎日配達があったのに、とうとう宅急便に'],['4月16日','d26_syoubu','古い木型を調整してもらう。昭和30年代の木型が現在に生きる'],['3月27日','d26_5star','食品衛生はゆるめてはいけない。五つ星認証は最低限の目標だ'],['3月11日','d26_houga','ぐるぐるシリーズ、よもぎも出ました！'],['2月15日','d26_ume_zono','「梅の園」小さなウグイスをちょこんと。春はすぐそこに'],['1月2日','d26_eto','今年も始まりました。お菓子日記はなんとか続けるのでよろしくです']].filter(function(d){return d[2]});
var strip=document.getElementById('strip');
D.forEach(function(d){var a=document.createElement('article');a.className='di';a.innerHTML='<img src="img/'+d[1]+'.jpg" alt="'+d[0]+'の日記の写真" loading="lazy"><div><time>2026年'+d[0]+'</time><p>'+d[2]+'</p></div>';strip.appendChild(a)});
document.querySelectorAll('.sbtn').forEach(function(b){b.addEventListener('click',function(){strip.scrollBy({left:(+b.dataset.d)*Math.min(280,strip.clientWidth*.8),behavior:'smooth'})})});
})();