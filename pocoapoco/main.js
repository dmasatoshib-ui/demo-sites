(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var yen=function(n){return '¥'+n.toLocaleString('ja-JP')};
/* ---------- intro ---------- */
var intro=$('#intro'),t0=performance.now(),done=false,timers=[];
window.__introT=function(){return done?99999:performance.now()-t0};
window.__introDone=function(){return done};
function finish(){if(done)return;done=true;window.__introMs=Math.round(performance.now()-t0);timers.forEach(clearTimeout);intro.classList.add('out');document.body.classList.remove('intro-on');document.body.classList.add('ready');setTimeout(function(){intro.style.display='none'},380);revealCheck()}
requestAnimationFrame(function(){intro.classList.add('go')});
timers.push(setTimeout(function(){intro.classList.add('s1')},300));
timers.push(setTimeout(function(){intro.classList.add('s2')},800));
timers.push(setTimeout(function(){intro.classList.add('s3')},1250));
timers.push(setTimeout(finish,2950));
$('#skipBtn').addEventListener('click',finish);
/* ---------- nav ---------- */
var nav=$('#gnav'),mb=$('#menuBtn');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.classList.toggle('x',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.classList.remove('x')})});
/* ---------- reveal ---------- */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function revealCheck(){$$('.rv:not(.in)').forEach(function(e){io?io.observe(e):e.classList.add('in')})}
var sp=$('#spbar');addEventListener('scroll',function(){sp.classList.toggle('show',scrollY>320)},{passive:true});
/* ---------- news accordion ---------- */
$$('#newslist li>button').forEach(function(b){b.setAttribute('aria-expanded',b.parentNode.classList.contains('open'));b.addEventListener('click',function(){var o=b.parentNode.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
/* ---------- calendar ---------- */
var off={7:1,9:1,13:1,14:1,21:1,27:1,28:1,29:1,30:1,31:1},cal=$('#cal'),c='';
'日月火水木金土'.split('').forEach(function(w){c+='<span class="w">'+w+'</span>'});
c+='<span class="w"></span><span class="w"></span>';
for(var d=1;d<=31;d++){c+='<span class="'+(off[d]?'off':'')+(d>=23&&d<=25?' xm':'')+'">'+d+'</span>'}
cal.innerHTML=c;
/* ---------- daily lunch ---------- */
var L=[[1,'火','チキンのマルサラクリーム'],[2,'水','ビーフのラトビア風ストロガノフ'],[3,'木','白身魚のアンチョビクリームソース'],[4,'金','ポークロースの白ワインとセージソース'],[5,'土','手作りハンバーグ デミグラスソース'],[6,'日','チキンのスリランカ風ソース'],[7,'月',0,'定休日のためお休み'],[8,'火','ビーフコロッケ デミグラスソース'],[9,'水',0,'臨時休業のためお休み'],[10,'木','手作りハンバーグ 和風おろしソース'],[11,'金','白身魚のクラムチャウダーソース'],[12,'土','ポークロースのロースト デミクリームソース'],[13,'日',0,'定休日のためお休み'],[14,'月',0,'臨時休業のためお休み'],[15,'火','ポークロースのレモンクリームソース'],[16,'水','白身魚のピエモンテ風ソース'],[17,'木','チキンのカツレツ シャスール'],[18,'金','ビーフのジンジャーソース'],[19,'土','白身魚のガンベリクリームソース'],[20,'日','手作りハンバーグ トマトソース'],[21,'月',0,'定休日のためお休み'],[22,'火','チキンの白ワイン煮込み'],[23,'水','ポークロースのコーンクリームソース'],[24,'木','ビーフのステーキソース'],[25,'金','手作りハンバーグ ほうれん草クリームソース'],[26,'土','チキンのカチャトーラ ローマ風'],[27,'日',0,'冬期休暇（〜1/4）']];
var now=new Date(Date.now()+9*3600e3),isDec=now.getUTCFullYear()===2026&&now.getUTCMonth()===11,today=isDec?now.getUTCDate():0;
var start=0;if(isDec){for(var i=0;i<L.length;i++){if(L[i][0]>=today){start=i;break}}}
var ul=$('#lunchDays'),h='';
L.forEach(function(x,i){var cls=(x[2]?'':'off')+(x[0]===today?' today':'')+((i<start||i>=start+7)?' hide':'');h+='<li class="'+cls+'"><span class="d">12/'+x[0]+'（'+x[1]+'）'+'</span><span class="m">'+(x[2]||x[3])+(x[0]===today?' <b class="chalk-y">← 本日</b>':'')+'</span></li>'});
ul.innerHTML=h;var allShown=false;
window.__lunchToggle=function(){allShown=!allShown;$$('#lunchDays li').forEach(function(li,i){li.classList.toggle('hide',!allShown&&(i<start||i>=start+7))});$('#lunchMore').textContent=allShown?'これからの日程だけ表示':'12月の全日程を見る';return $$('#lunchDays li:not(.hide)').length};
$('#lunchMore').addEventListener('click',window.__lunchToggle);
/* ---------- menu ---------- */
var M={
 lunch:{t:'ランチ',en:'PRANZO',lead:'11:30〜15:00（L.O.14:30）／スパゲティ中・大盛り +¥500・ライス大盛り +¥100',g:[
  ['Aランチ（パスタランチ）',[['たらこ',1000,'パン・サラダ付'],['ボロネーゼ',1000,'パン・サラダ付'],['ペスカトーレ',1100,'パン・サラダ付']]],
  ['Bランチ（日替わりランチ）',[['本日のメインディッシュ',1100,'パン or ライス・コーヒー or 紅茶']]],
  ['Cランチ（スープ・ケーキ付）',[['本日のスープ・本日のメインディッシュ',1800,'パン or ライス・コーヒー or 紅茶・自家製ケーキ']]],
  ['ポコアポコランチ',[['前菜の盛り合わせ・Aランチのパスタ or 本日のメインディッシュ',2800,'パン or ライス・コーヒー or 紅茶・自家製デザートの盛り合わせ']]],
  ['スペシャルランチ（SPECIALE）',[['前菜の盛り合わせ・Aランチのパスタ＆本日のメインディッシュ',3300,'パン or ライス・コーヒー or 紅茶・自家製デザートの盛り合わせ']]],
  ['ランチボックス（要予約・テイクアウト）',[['日替わりランチボックス',1100,'当日11:00までの事前予約制'],['サーロインステーキ弁当',1800,'マイバッグのご持参をお願いします']]]]},
 pizza:{t:'ピッツァ',en:'PIZZA',lead:'',g:[['ピッツァ',[['キノコ',1300],['魚介',1500],['ミックス',1500],['アンチョビとタマゴ',1500],['マルゲリータ',1500],['クワトロフロマッジョ（4種チーズ）',1600],['スモークサーモン',1700],['パルマ産生ハム',1800]]],['パン（PANE）',[['イカ墨のバゲット',300],['ガーリックトースト',450]]]]},
 pasta:{t:'パスタ',en:'SPAGHETTI',lead:'グルテンフリーご希望のお客様は +¥300 でご提供いたします',g:[
  ['トマトソースベース',[['トマトとオレガノ',1300],['田舎風（野菜入りのトマトソース）',1400],['ナスとトマト',1400],['アマトリチャーナ',1600],['ボンゴレロッソ（トマト入りアサリ）',1700],['ペスカトーレ',1700],['マーレモンテ（海と山の幸）',1800],['ブガティーニのアマトリチャーナ',1900]]],
  ['クリームソース',[['ツナクリーム',1400],['ひき肉とクリーム',1500],['カルボナーラ',1700],['ブルーチーズ',1700]]],
  ['オイルベース',[['アーリオオーリオ・ペペロンチーノ',1300],['キャベツとジャガイモ',1400],['ベーコンとブロッコリー',1400],['ペスカトーレ',1700]]],
  ['その他のソース',[['たらこ',1400],['ボロネーゼ',1400],['和風キノコ',1400],['バジリコ',1600],['ボンゴレ',1700],['イカ墨',1800]]]]},
 anti:{t:'前菜・米・グラタン',en:'ANTIPASTO',lead:'',g:[
  ['前菜（ANTIPASTO）',[['アサリの白ワイン蒸し',1000],['カマンベールフライ',1000],['スペイン風オムレツ',1100],['砂ずりのガーリック風味',1200],['ノルウェー産スモークサーモン',1400],['イカの墨煮',1400],['牛タンのグリーンソース',1500],['前菜の盛り合わせ',1800]]],
  ['米料理（RISO）',[['スップリ（ライスコロッケ）',1200],['野菜のリゾット',1200],['キノコのリゾット',1200],['チーズ入りミルクリゾット',1500],['魚介のリゾット',1600],['イカ墨のリゾット',1700],['タコのガーリックライス',1700],['魚介のパエリア',2200]]],
  ['グラタン（GRATIN）',[['マカロニグラタン',1200],['なすびグラタン',1300],['ジャガイモグラタン',1300],['ラザニア',1500],['本日のグラタン',1600],['エビグラタン',1700]]]]},
 salad:{t:'サラダ・スープ',en:'INSALATA',lead:'',g:[
  ['サラダ（INSALATA）',[['スモールサラダ',600],['グリーンサラダ',800],['トマトサラダ',1000],['カプレーゼ',1300],['気まぐれサラダ',1400],['魚介のサラダ',1400],['パルマ産生ハムサラダ',1500]]],
  ['スープ（ZUPPA）',[['ローマ風カキ玉スープ',800],['ミネストローネ',900],['コーンポタージュ',900],['キノコのポタージュ',900],['オニオンスープ',1000]]]]},
 main:{t:'メイン',en:'SECONDO',lead:'',g:[
  ['魚料理（PESCE）',[['白身魚のアンチョビクリームソース',1700],['白身魚のバルサミコソース',1700],['白身魚のバジリコソース',1700],['白身魚の海洋風',1900],['白身魚のグラタン仕立て',1900],['白身魚の紙包み焼き',2000],['アクアパッツァ',2100]]],
  ['鶏肉（POLLO）',[['若鳥の小悪魔焼き',1500],['チキンのチリドロン',1500],['チキンのトマトクリーム煮込み',1500],['鶏モモ肉の香草焼き',1800]]],
  ['豚肉（MAIALE）',[['三元豚のロースソテー レモン風味',1700],['三元豚のチリドロン',1700],['三元豚のロースト デミクリーム',1700],['三元豚ロースカツレツ ミラノ風',2000]]],
  ['牛肉（MANZO）',[['牛ロースソテー マルサラ酒風味',2000],['牛ロースソテー レモン風味',2100],['牛ロースカツレツ ボローニャ風',2400],['ビーフシチュー',2800],['牛タンシチュー',2800]]]]},
 course:{t:'ディナーコース',en:'CENA',lead:'平日 17:00〜22:00（L.O.21:00）／日祝 17:00〜21:00（L.O.20:00）',g:[
  ['Aコース',[['グラスワイン・前菜の盛り合わせ・本日のメインディッシュ・パン・コーヒー or 紅茶',3800]]],
  ['Bコース',[['グラスワイン・前菜の盛り合わせ・スープ or パスタ・本日のメインディッシュ・パン・コーヒー or 紅茶・自家製デザート',4800]]],
  ['Cコース',[['グラスワイン・前菜の盛り合わせ・スープ or パスタ・本日のメインディッシュ2種（魚料理・肉料理）・パン・コーヒー or 紅茶・自家製デザート',6300]]]]},
 drink:{t:'ドリンク・ケーキ',en:'BEVANDE',lead:'',g:[
  ['コーヒー・紅茶',[['エスプレッソ（S／W）',400],['アメリカン',400],['アイスコーヒー',400],['カフェオレ',600],['カプチーノ',600],['紅茶（milk／lemon・ice／hot）',400],['ロイヤルミルクティー',600],['シナモンティー',600]]],
  ['ソフトドリンク・フレッシュジュース',[['ウーロン茶・ミルク・コーラ・ジンジャーエール・メロンソーダ',500,'各'],['オレンジ・リンゴ・レモンスカッシュ・いちご・バナナ・ミックスジュース',600,'各']]],
  ['アルコール',[['瓶ビール',600],['生ビール 小',450],['生ビール 中',600],['グラスワイン',600],['酎ハイ（サワー）',600],['焼酎',600],['ウイスキー',600],['ハイボール',600]]],
  ['自家製ケーキ',[['自家製ケーキ',550,'〜'],['ケーキセット（ドリンク＋自家製ケーキ −100円）',850,'〜']]]]},
 osusume:{t:'今月のおすすめ',en:'12月',lead:'入荷状況により変更することがあります。その時々の旬の食材をお出ししています。',g:[
  ['おすすめ料理',[['パテ・ド・カンパーニュ',1400],['イカ墨と魚介類のピザ',1800],['ジャガイモのニョッキ サルシッチャのラグーソース',1800],['カキと白菜のクリームスパゲッティ',1800],['三元豚のヒレ レモンケッパーソース',2400]]],
  ['おすすめワイン',[['スパークリングワイン（白・ロゼ）グラス',700],['2026 イタリアンヌーボ ノヴェッロ 750ml',3000],['ヴァルポリチェッラ（赤）750cc',3700]]]]}
};
var keys=Object.keys(M),tabs=$('#menuTabs'),panel=$('#menuPanel');
tabs.innerHTML=keys.map(function(k){return '<button type="button" role="tab" data-k="'+k+'" aria-selected="false">'+M[k].t+'</button>'}).join('');
window.__tab=function(k){var m=M[k];$$('#menuTabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===k)});
 panel.innerHTML='<h3>'+m.t+'<small>'+m.en+'</small></h3>'+(m.lead?'<p class="lead">'+m.lead+'</p>':'')+'<div class="mgroups">'+m.g.map(function(g){return '<div class="mg"><h4>'+g[0]+'</h4><ul>'+g[1].map(function(it){var sx=(it[2]==='各'||it[2]==='〜');return '<li><span>'+it[0]+(it[2]&&!sx?'<small>'+it[2]+'</small>':'')+'</span><span class="pr">'+(it[2]==='各'?'各':'')+yen(it[1])+(it[2]==='〜'?'〜':'')+'</span></li>'}).join('')+'</ul></div>'}).join('')+'</div>';
 panel.style.animation='none';panel.offsetHeight;panel.style.animation='';return panel.querySelectorAll('li').length};
tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;window.__tab(b.dataset.k);b.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})});
window.__tab('lunch');
/* ---------- gallery ---------- */
var G=[['xmas_cake.jpg','food','クリスマスケーキとモンブラン'],['xmas_hors.jpg','food','クリスマスオードブル（4名様分）'],['lunchbox_a.jpg','food','日替わりランチボックス'],['lunchbox_b.jpg','food','日替わりランチボックス（パン／ライス）'],['lunchbox_steak.jpg','food','サーロインステーキ弁当'],['hero_counter.jpg','room','オープンキッチンのカウンター'],['int_hall1.jpg','room','テーブル席と窓辺'],['int_hall2.jpg','room','奥まで続くテーブル席'],['int_hall3.jpg','room','カウンター側から見た店内'],['int_kitchen.jpg','room','アーチの入口と店内'],['int_window.jpg','room','ソファ席と窓辺'],['int_wall.jpg','room','ワインが並ぶ壁飾り'],['ext_night.jpg','ext','夜の外観（トリコロールの看板）']];
var F={all:'すべて',food:'料理',room:'店内',ext:'外観'};
$('#gfilter').innerHTML=Object.keys(F).map(function(k){return '<button type="button" data-g="'+k+'" class="'+(k==='all'?'on':'')+'">'+F[k]+'</button>'}).join('');
$('#ggrid').innerHTML=G.map(function(g,i){return '<li data-c="'+g[1]+'"><button type="button" data-i="'+i+'" aria-label="'+g[2]+'を拡大"><img src="img/'+g[0]+'" alt="'+g[2]+'" loading="lazy"><span class="cap">'+g[2]+'</span></button></li>'}).join('');
window.__setFilter=function(k){$$('#gfilter button').forEach(function(b){b.classList.toggle('on',b.dataset.g===k)});$$('#ggrid li').forEach(function(li){li.classList.toggle('out',k!=='all'&&li.dataset.c!==k)});return $$('#ggrid li:not(.out)').length};
$('#gfilter').addEventListener('click',function(e){var b=e.target.closest('button');if(b)window.__setFilter(b.dataset.g)});
var lb=$('#lb'),cur=0,list=[];
function show(){var g=G[list[cur]];$('#lbImg').src='img/'+g[0];$('#lbImg').alt=g[2];$('#lbCap').textContent=g[2];$('#lbNum').textContent=(cur+1)+' / '+list.length}
function open(i){list=$$('#ggrid li:not(.out) button').map(function(b){return +b.dataset.i});cur=Math.max(0,list.indexOf(i));show();lb.hidden=false;document.body.style.overflow='hidden'}
function close(){lb.hidden=true;document.body.style.overflow=''}
$('#ggrid').addEventListener('click',function(e){var b=e.target.closest('button');if(b)open(+b.dataset.i)});
$('.lb-n').addEventListener('click',function(){cur=(cur+1)%list.length;show()});
$('.lb-p').addEventListener('click',function(){cur=(cur-1+list.length)%list.length;show()});
$('.lb-x').addEventListener('click',close);
lb.addEventListener('click',function(e){if(e.target===lb)close()});
addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')$('.lb-n').click();if(e.key==='ArrowLeft')$('.lb-p').click()});
/* ---------- faq ---------- */
var Q=[['定休日はいつですか？','毎週月曜日と第2・第4日曜日が定休日です。年末年始は12月27日〜1月4日までお休みをいただき、1月5日より通常営業します。臨時休業はお知らせの黒板・カレンダーでご確認ください。'],
['クリスマスの予約はいつまでですか？','12月23・24・25日のクリスマスメニュー（ANGERO ¥6,000／SANTA ¥8,000）、クリスマスケーキ・オードブルのご予約は12月20日までです。数量限定のため、数量に達し次第終了となります。'],
['ランチボックスはどうやって予約しますか？','当日11:00までの事前予約制です。朝はお電話がつながりにくいため、前日またはメール（件名「ランチボックス予約」、日時・個数・お名前・連絡先・パンかライスか）でのご予約がおすすめです。'],
['駐車場はありますか？','駐車スペースがございます。'],
['グルテンフリーや大盛りはできますか？','スパゲティはグルテンフリーをご希望の場合 +¥300 でご用意します。ランチのスパゲティ中・大盛りは +¥500、ライス大盛りは +¥100 です。'],
['パーティーや宴会はできますか？','2階にパーティースペースがございます。歓送迎会・各種パーティーのご相談を、ご予算に合わせて承ります。'],
['持ち込みはできますか？','持ち込み飲食はご遠慮いただいております。ただし乳幼児の離乳食や具合の悪い方など、状況次第で例外となります。']];
var fu=$('#faq ul');fu.innerHTML=Q.map(function(q){return '<li class="rv"><button type="button" aria-expanded="false">'+q[0]+'</button><div class="a"><p>'+q[1]+'</p></div></li>'}).join('');
window.__faq=function(i){var li=$$('#faq li')[i],o=li.classList.toggle('open');li.querySelector('button').setAttribute('aria-expanded',o);return o};
$$('#faq li button').forEach(function(b,i){b.addEventListener('click',function(){window.__faq(i)})});
/* ---------- contact ---------- */
var P=['ご予約','クリスマスのご予約','ランチボックス予約','パーティーのご相談','その他のお問い合わせ'];
$('#purpose').innerHTML=P.map(function(p,i){return '<button type="button" data-i="'+i+'">'+p+'</button>'}).join('');
window.__purpose=function(i){$$('#purpose button').forEach(function(b){b.classList.toggle('on',+b.dataset.i===i)});var s=P[i];
 $('#mailSub').textContent='件名：'+s;$('#mailBtn').href='mailto:pocoapoco-1993@ams.odn.ne.jp?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent('お名前：\nご連絡先：\nご希望日時・人数（個数）：\n')
 ;return s};
$('#purpose').addEventListener('click',function(e){var b=e.target.closest('button');if(b)window.__purpose(+b.dataset.i)});
window.__purpose(0);
})();