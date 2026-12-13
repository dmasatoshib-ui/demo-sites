(function(){
'use strict';
var MENU=[
['マイルドブレンド',680,'b','ブラジルベースのミディアムロースト。クセのない、円やかな口当たりが特徴です。'],
['スペシャルブレンド',700,'b','香り・甘い酸味とコクのバランスが取れた当店のロングセラー'],
['亀戸ブレンド',700,'b','深煎りのブラジルベースのブレンドにホンジュラスを少量加え、より深い風味とコクを楽しめます。'],
['恵比寿ブレンド',860,'b','ソフトで気品のあるドミニカのスペシャルティをベースに、コク、香りとバランスのとれたブレンドです。'],
['ブルーマウンテンブレンド',1740,'b','コク、香り、全てに優れたブルーマウンテンの最高峰ＮＯ．１をブレンド致しました。'],
['モカブレンド',700,'b','浅煎りのソフトで飲みやすい中に香り高いエチオピア モカの風味を楽しめるブレンドです。'],
['アメリカンブレンド',700,'b','浅煎りのブレンド。爽やかな口当たり、酸味を持っています。'],
['ゴールデンブレンド',700,'b','マンデリンベースの深煎りブレンドです。香ばしい香りとコクが特徴です。'],
['キリマンジャロブレンド',700,'b','キリマンジャロの良質な酸味とコクを活かした、口当たりのよい、すっきりとした味わい'],
['ロイヤルブレンド',700,'b','香り・コク・苦味・酸味・甘みのベストバランス。ヨーロッパで好まれているロースト'],
['ジャーマンブレンド',700,'b','厳選されたコーヒー豆を深煎りにした、濃厚でビターな味わいをお楽しみ下さい。'],
['イタリアンブレンド',700,'b','深煎りの苦みを強調した中に、すっきりとした味わいのあるバリエーション豊かなブレンドです。'],
['アイスブレンド',700,'b','アイスコーヒーに最適なブレンドを深煎りにしました。'],
['ブラジルサントス',700,'s','香ばしい甘い香りと癖のない、まろやかな味わい。'],
['ブラジルサントス（フレンチロースト）',700,'s','甘い香りと香ばしさ、しっかりとした苦みが特徴です。'],
['コロンビア スプレモ',700,'s','さっぱりした甘みと爽やかな酸味'],
['コロンビア スプレモ（フレンチロースト）',700,'s','フレンチローストの濃厚さの中に爽やかな甘みとすっきりとした後味'],
['モカ シダモG/4',780,'s','香り豊かなナチュラルビーンズのエチオピアモカ。古くより親しまれてきたモカの風味をお楽しみください。'],
['モカ イルガチェフェG/2',880,'s','エチオピアモカの最高峰のイルガチェフェは紅茶にも似たフレーバー、上品な甘さがあります'],
['グアテマラ SHB',880,'s','甘みを伴った香りがあり、柔らかな口当たり'],
['キリマンジャロ',880,'s','甘さを伴うコクがあり、すっきりした酸味も感じられます。'],
['マンデリン G/1',880,'s','香りとコクが身上、甘みも豊かでなめらかな口当たり。'],
['マンデリン トバコ',980,'s','コーヒー栽培にとても適したＴＯＢＡ高原に限定された良質な香味を持ったマンデリンです。'],
['コスタリカ クラシックタラス',880,'s','熟成されたマイルドなコクと甘い香りが特徴な上品さと力強さを持ち合わせた贅沢な逸品です。'],
['カロシ トラジャ',980,'s','濃厚なコクと口当たりのやわらかさが特徴'],
['ドミニカ バラオナ',980,'s','芳醇な香りと豊かなコク、柔らかな酸味をお楽しみください。'],
['マタリ クラシックモカ',1200,'s','「ワイン・フレーバー」と呼ばれる独特の香気と、柔らかな酸味、豊かなコクを持つ、モカの最高級品です。'],
['ブルーマウンテンNO.1',3700,'s','芳醇な香りに爽やかな酸味、そして上品な甘みをお楽しみください。'],
['メキシコ デカフェ・オーガニック',1040,'s','デカフェとは思えない綺麗な風味があり、とりわけカラメルのような甘さを感じます。']
];
var GENTEI=[
{o:'ETHIOPIA',n:'エチオピア G/1 チェルチェレ ストロベリーインフュージョン',p:'1,400',c:['ストロベリー','まろやかな口あたり'],d:['チェルチェレWSでは、地域の小規模生産農家から運び込まれたチェリーの生産処理を行っています。品質向上に向けて様々なルール作りを行っており、持ち込まれたチェリーは、プロセス前に再度ハンドピックが行われ、未熟豆、過完熟豆は取り除き、均一性の高い完熟したチェリーのみを厳選し、ウォッシングステーション側がチェリーの受け入れを行います。結果的に生産者の意識や収穫精度が高まり、毎年安定した品質を目指しています。','ストロベリーインフュージョンプロセスでは、ステンレスタンクにチェリーと用途によって使い分けられる3種類のイースト菌10ｇと、ストロベリージュース150ｇを入れ、撹拌し発酵させます。タンク内で発酵を進めたコーヒーをアフリカンベットに並べ、じっくりと乾燥させます。']},
{o:'EL SALVADOR',n:'エルサルバドル サン タリタ',p:'1,100',c:['赤ワイン','フローラル','オレンジ','スイート','フルーティー'],d:['サンタリタ農園はエル・サルバドル西部ソンソネテ県のサンタアナ火山の裾野に位置しています。この農園は火山灰土壌に加え、シェードツリーの落葉が腐葉土を作り出すことから土壌環境は良く、高品質コーヒーを栽培するのに適しており、ここにブルボン、パカス、パカラマと全てブルボン系品種が栽培されています。','この農園で最も標高の高い「イラマテペック区画」で収穫されたブルボン100％のコーヒーを中米では珍しい「ナチュラル生産処理」で仕上げています。シェイドツリーが十分に管理されたコーヒーはゆっくりと成熟し、赤紫色になりワインフレーバーを伴った甘みを醸し出しています。','高級エチオピアモカを思わせる、特有なアロマとフレーバーを併せ持った甘みの強い「サンタ・リタ　ナチュラル」をぜひご賞味ください。']},
{o:'COSTA RICA',n:'コスタリカ ラ・イスラ ゲイシャハニー',p:'1,900',c:['ティーライク','シロップ','ジューシー'],d:['コスタリカのセントラルバレー、その中心に位置するナランホ、ロウルデスにあるラ・イスラ農園は2017年に設立されました。3世代にわたってコーヒーの栽培に努めてきたヒメネス家とパディージャ家によって生産・管理されています。','農学者であり、経営学も学んでいるルイス氏とデザイナーである奥様のジョルジアーナ氏が主導として小さな2人の娘さんと共に肥沃な土壌を生かしたコーヒー生産に取り組んでいます。この農園では、ハニーとナチュラルのプロセスに力を注ぎ、毎年様々な品種を植えて実験を重ねています。','また、持続可能な生産の取り組みとして、地元の団体と提携して毎年数百本の木々を植樹しています。新進気鋭の彼らが作り出すコーヒーをぜひご堪能下さい。']},
{o:'BURUNDI',n:'ブルンジ ギビンゴ CWS',p:'1,040',c:['ブルーベリー','ブライトシリック','ハニーフレーバー','トロピカルフルーツ'],d:['キビンゴCWSは1986年にカヤンザ州の高い標高に設立されました。周辺の標高の高いいくつもの農場からコーヒーが集められ精選されます。各農家との信頼関係を築くことに非常に熱心なため素晴らしいコーヒーが出来上がります。','丁寧なハンドピックと精製によって作られるコーヒーは焙煎中もレモンやブラックチェリーのような芳醇なフレーバーを感じさせ、挽いた時のアロマは他のコーヒーとは画したきれいな香りを漂わせます。','2017年にブルンジカップオブエクセレンスで優勝し、都の名を一躍有名にしました。是非一度ご賞味ください。']}
];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* ---------- intro ---------- */
var intro=document.getElementById('intro'),done=false,DUR=2550;
window.__introDone=function(){return done};
function endIntro(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('is-intro');setTimeout(function(){intro.classList.add('gone')},850);kickReveal()}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(endIntro,reduce?300:DUR);
intro.querySelector('.skip').addEventListener('click',endIntro);
document.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Enter')endIntro()});

/* ---------- header / drawer ---------- */
var bar=document.getElementById('bar');
function onScroll(){var y=window.scrollY;bar.classList.toggle('solid',y>30)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
function setDrawer(on){drawer.classList.toggle('on',on);burger.setAttribute('aria-expanded',on);drawer.setAttribute('aria-hidden',!on)}
burger.addEventListener('click',function(){setDrawer(!drawer.classList.contains('on'))});
drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDrawer(false)})});

/* ---------- gentei ---------- */
document.getElementById('glist').innerHTML=GENTEI.map(function(g){
 return '<article class="g-card reveal"><div class="g-head"><p class="g-origin">'+g.o+'</p><h3 class="g-name">★'+esc(g.n)+'</h3><p class="g-price">200g<b>'+g.p+'円</b></p><div class="g-cup" aria-label="カッピングコメント">'+g.c.map(function(c){return '<span>'+esc(c)+'</span>'}).join('')+'</div></div><details><summary>産地・生産処理のストーリーを読む</summary><div class="g-body">'+g.d.map(function(p){return '<p>'+esc(p)+'</p>'}).join('')+'</div></details></article>';
}).join('');

/* ---------- menu ---------- */
var f='all',q='',sorted=false,list=document.getElementById('blist'),cnt=document.getElementById('count'),empty=document.getElementById('empty');
function norm(s){return s.toLowerCase().replace(/[\s　]/g,'').replace(/[Ａ-Ｚａ-ｚ０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-0xFEE0)})}
function render(){
 var items=MENU.filter(function(m){return (f==='all'||(f==='blend'?m[2]==='b':m[2]==='s'))&&(!q||norm(m[0]+m[3]).indexOf(norm(q))>-1)});
 if(sorted)items=items.slice().sort(function(a,b){return a[1]-b[1]});
 list.innerHTML=items.map(function(m,i){return '<li class="bean" style="animation-delay:'+Math.min(i*35,500)+'ms"><h3><span class="kind '+m[2]+'">'+(m[2]==='b'?'BLEND':'STRAIGHT')+'</span>'+esc(m[0])+'</h3><span class="pr">¥'+m[1].toLocaleString('ja-JP')+'<small>/200g</small></span><p>'+esc(m[3])+'</p></li>'}).join('');
 cnt.textContent=items.length+'件を表示中（全'+MENU.length+'種）';empty.hidden=items.length>0;
}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false')});t.classList.add('on');t.setAttribute('aria-selected','true');f=t.dataset.f;render()})});
document.getElementById('q').addEventListener('input',function(e){q=e.target.value.trim();render()});
var sb=document.getElementById('sort');sb.addEventListener('click',function(){sorted=!sorted;sb.setAttribute('aria-pressed',sorted);sb.textContent=sorted?'価格順 ✓':'価格順';render()});
render();

/* ---------- today ---------- */
(function(){
 var now=new Date(Date.now()+(9*60+new Date().getTimezoneOffset())*60000);
 var d=now.getDay(),h=now.getHours()+now.getMinutes()/60,mo=now.getMonth()+1,da=now.getDate();
 var H={2:[14,19],3:[9,19],4:[9,19],5:[9,19],6:[9,18]},W='日月火水木金土';
 var row=document.querySelector('#htable tr[data-d="'+d+'"]');if(row)row.classList.add('now');
 var el=document.getElementById('today'),st,cls='',sub='祝日は休業（土曜が祝日の場合は営業）。現金のみのお取り扱いです。';
 var yearEnd=(mo===12&&da>=27)||(mo===1&&da<=4);
 if(yearEnd){st='年末年始のお休み中です（12月27日～1月4日）';sub='1月5日(火)は午後2時より営業いたします。'}
 else if(!H[d]){st='本日（'+W[d]+'曜）は定休日です';sub='火曜は14時ころ～19時、水～金曜は9時～19時、土曜は9時～18時の営業です。'}
 else{var r=H[d],t=(mo===1&&da===5)?[14,19]:r;if(h>=t[0]&&h<t[1]){st='ただいま営業中';cls=' open'}else{st='本日の営業時間'}st+='　<b>'+W[d]+'曜 '+(t[0]===14?'14時ころ':t[0]+'時')+'～'+t[1]+'時</b>'}
 el.innerHTML='<span class="dot'+cls+'"></span><span>'+st+'</span><span class="t-sub">'+sub+'</span>';
})();

/* ---------- reveal ---------- */
var io;
function kickReveal(){
 var els=document.querySelectorAll('.reveal');
 if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 io=io||new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var t=e.target;var sib=[].indexOf.call(t.parentNode.children,t);t.style.transitionDelay=Math.min(sib*70,280)+'ms';t.classList.add('in');io.unobserve(t)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
 els.forEach(function(e){io.observe(e)});
}

/* ---------- nav current ---------- */
var secs=['about','kameido','month','gentei','menu','info','access'].map(function(id){return document.getElementById(id)});
var links=document.querySelectorAll('.gnav a');
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('cur',a.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(function(s){so.observe(s)});
})();