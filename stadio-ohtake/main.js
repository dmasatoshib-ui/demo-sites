(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
/* intro */
var done=false,t0=performance.now(),tOut,tEnd;
function finish(){if(done)return;done=true;var i=$('#intro');i.style.display='none';document.body.classList.remove('intro-on');window.__introMs=Math.round(performance.now()-t0);reveal();}
function leave(){clearTimeout(tOut);var i=$('#intro');i.classList.add('out');tEnd=setTimeout(finish,520);}
tOut=setTimeout(leave,2650);
$('#skipBtn').addEventListener('click',function(){clearTimeout(tOut);clearTimeout(tEnd);finish();});
window.__introDone=function(){return done};window.__introT=function(){return performance.now()-t0};
/* reveal */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function reveal(){$('.hero').classList.add('in');$$('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')})}
/* nav */
var mb=$('#menuBtn'),nav=$('#gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.classList.toggle('on',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く')});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.classList.remove('on');mb.setAttribute('aria-expanded','false')})});
/* news */
$$('#newslist li>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
/* menu data */
function T(cap,head,rows,note){var h='<div class="tw"><table class="pt"><caption>'+cap+'</caption>';if(head)h+='<thead><tr>'+head.map(function(x){return '<th>'+x+'</th>'}).join('')+'</tr></thead>';h+='<tbody>'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return i?'<td class="y">'+c+'</td>':'<th scope="row">'+c+'</th>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';if(note)h+='<p class="note">'+note+'</p>';return h}
function L(a){return '<ul class="pts">'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'}
var SV={memo:'<svg viewBox="0 0 120 90" fill="none" stroke="#8a6d43" stroke-width="1.6"><rect x="18" y="10" width="84" height="70" fill="#faf5ea"/><rect x="26" y="18" width="68" height="54"/><rect x="34" y="26" width="52" height="38" fill="#e8dcc4"/><path d="M34 58l14-14 10 10 8-8 20 18" stroke="#b08d57"/><circle cx="74" cy="36" r="5" stroke="#b08d57"/></svg>',
 id:'<svg viewBox="0 0 120 90" fill="none" stroke="#8a6d43" stroke-width="1.6"><rect x="14" y="14" width="40" height="52" fill="#faf5ea"/><rect x="66" y="14" width="40" height="52" fill="#faf5ea"/><circle cx="34" cy="34" r="9"/><path d="M20 62c3-10 8-14 14-14s11 4 14 14"/><circle cx="86" cy="34" r="9"/><path d="M72 62c3-10 8-14 14-14s11 4 14 14"/><path d="M14 76h92" stroke="#b08d57"/></svg>'};
var M=[
{k:'753',t:'七五三',h:'スタジオ大竹の七五三',lead:'和装・洋装の貸衣装を多数ご用意。お母様とお子様の同時お支度、本格メイク仕上げ、ブランド衣裳もOK。お子様の一番調子の良い時間に予約撮影でき、撮影後のお食事予約もスムーズです。',
 body:T('スタジオコース（衣装お持ち込み・写真付）',['年齢','9月末までの料金','10月・11月の料金'],[['3歳','¥13,500','¥17,000'],['5歳','¥13,500','¥17,000'],['7歳','¥17,500','¥22,000']])+T('お出かけレンタル衣装（早期予約でお得）',['年齢','9月末までの料金','10月・11月の料金'],[['3歳','¥15,400','¥22,000'],['5歳','¥15,400','¥22,000'],['7歳','¥24,500','¥35,000']],'※2026年七五三の公式掲載料金です。翌年の料金はお電話でご確認ください。')+L(['格安定額のお出かけプラン（お好きな日に）','着物お持ち込みの方は、撮影日の2〜3日前の10:00〜17:00に一式をお持ちください','展示会以外の日でも衣裳をご覧になれます']),
 img:'img/kimono-set-1.jpg',cap:'七五三 着物お持ち込みの持ち物見本（公式チェックリスト掲載写真）'},
{k:'seijin',t:'成人式・卒業袴',h:'成人式・卒業袴',lead:'二十歳の記念日、それは人生で最も輝く瞬間を残すこと。本格振袖の貸衣装を多数用意し、ゆっくり撮れる前撮りがおすすめです。成人式当日は特別メニューで早朝より営業（撮影は完全予約制）。',
 body:T('成人式（女性）',null,[['写真のみ 六切2ポーズ','¥22,000'],['前撮りお支度料','¥14,300'],['当日お支度 ヘアーセット','¥25,300'],['メイク料金（別途）','¥3,300'],['当店貸衣装コース 写真1ポーズ（着付け・ヘアメイク付）','¥37,400'],['式当日レンタル 振袖一式セット 前撮りと当日の2回お支度（六切1ポーズ付）','¥143,000']])+T('成人式（男性）',null,[['式当日レンタル 羽織袴一式（レンタルパック）','¥38,500均一']],'※当日お着付け料 ¥7,000サービス。成人式当日の外出もできます。')+T('卒業袴',null,[['二尺袖＋卒業袴','¥40,000〜'],['お支度＋写真 六切1ポーズ','¥27,500'],['着物と袴レンタル＋着付け','¥29,000'],['着物と袴レンタル ヘアスタイル＋着付け','¥32,000'],['卒業式袴レンタル（成人ページ掲載）','¥20,000〜¥65,000']],'※着物と袴のセット：着物・長襦袢・袴・袴帯・伊達襟・腰ひも・伊達締め（草履・巾着は付きません。ブーツをご持参ください）'),
 img:'img/furisode-set.jpg',cap:'成人振袖 お持ち込み時の持ち物見本（公式チェックリスト掲載写真）'},
{k:'miya',t:'お宮参り・百日',h:'お宮参り・百日記念',lead:'お子様誕生の喜びを写真に残します。生後1ヶ月くらいでの撮影が目安。赤ちゃんの一番ご機嫌の良い時間に予約撮影でき、お参りやお食事の予定も立てられます。',
 body:T('お宮参り・百日記念（お食い初め）',null,[['六つ切1ポーズ・台紙付','¥12,100']])+L(['お出かけ用掛け着は無料（前日にお渡しします）','金太郎・桃太郎・横綱の衣装もあります','お母様の訪問着レンタル（お出掛けもできます）','ホームページをご覧の方は写真撮影代金の10％割引クーポンあり（他の割引と併用不可）']),
 img:'img/houmongi-set.jpg',cap:'お母様 訪問着お持ち込み時の持ち物見本（公式チェックリスト掲載写真）'},
{k:'nyu',t:'入園・入学',h:'入園・入学・卒業の記念写真',lead:'入園から高校卒業まで。毎年3月1日〜5月15日はキャンペーン期間です。卒業と入学の写真を組み合わせることもできます。',
 body:T('入園入学フォト',null,[['六切1ポーズ 高級レザー台紙付（通常価格）','¥12,100'],['キャンペーン 家族のみ','¥11,000']],'※オープン31周年記念サービス（3月1日〜5月15日）。家族・兄弟姉妹の撮影も承ります。詳しくはお電話でご確認ください。')+L(['ヘアメイクにも対応','クーポン：入園・入学・卒業（お子様）撮影＋同時焼増し1回']),
 img:'img/leather-mount.jpg',cap:'高級レザー台紙（公式サイト掲載写真）'},
{k:'id',t:'証明写真・オーディション',h:'証明写真・オーディション・お見合い',lead:'人生を変える証明写真を、確かな技術で。ライティング・ヘアーをチェックし、すべての証明写真に修整が入ります。24時間仕上げ（お急ぎはご相談ください）。データはスマートフォン送り、またはCD-R・USBでお渡しします。',
 body:T('証明写真（修整込み）',['枚数','4×3cm 撮影','5×4cm 撮影','4×3cm 焼増','5×4cm 焼増'],[['2枚','¥2,200','¥2,300','¥880','¥1,100'],['5枚','¥3,300','¥3,520','¥1,870','¥2,420'],['10枚','¥4,730','¥5,390','¥3,520','¥4,400']])+T('受験・お見合い・オーディション',null,[['受験用個人写真 70×50まで（2枚）','¥2,200'],['127×89まで','¥7,700'],['お見合い写真 手札（115×80）1ポーズ','¥4,400'],['お見合い写真 手札 2ポーズ','¥8,250'],['オーディション・宣材 撮影＋修正＋写真2枚＋データ','¥4,950'],['オーディション・宣材 撮影＋修正＋データ','¥4,070']])+T('メイク・ヘア',null,[['メンズメイク','¥1,100'],['メンズヘアー','¥2,200'],['ポイントメイク','¥2,200'],['フルメイク','¥3,300'],['ヘアスタイリング','¥2,200']],'※撮影用レンタルスーツは無料。国立・公立・私立の受験や「未来コンパス」等の希望データも作成します。'),
 svg:SV.id,cap:'パスポート・受験・資格など、すべての証明写真を承ります'},
{k:'family',t:'家族・記念日・ペット',h:'家族記念・金婚銀婚・還暦・ペット',lead:'人生の節目、大切な思い出を写真に。結婚記念・誕生記念・金婚・銀婚・還暦・古希など、様々な記念日に。ペットは家族の一員として、ご家族と一緒の撮影やポスター（483×329mm）も承ります。お着物のレンタル・着付け美容もございます（要予約）。',
 body:T('通常料金（台紙付）',['ポーズ数','四切（200×255）','六切（175×230）'],[['1ポーズ','¥14,850','¥12,100'],['2ポーズ','¥25,300','¥22,000'],['3ポーズ','¥35,750','¥31,900'],['4ポーズ','¥46,200','¥41,800'],['5ポーズ','以降1ポーズ増 ¥10,450','¥51,700'],['6ポーズ','—','以降1ポーズ増 ¥9,900'],['焼き増し','¥5,500','¥4,950']],'※8名以上の集合写真は¥4,000増し。'),
 img:'img/pet-2.jpg',cap:'ペット撮影（公式サイト掲載写真）'},
{k:'memo',t:'復元複写・メモリアル',h:'復元複写・メモリアルアート',lead:'古くなった写真を残すお手伝い。写真がわかるスタジオ大竹ならではの高度な技術で撮影し、大切な思い出を鮮やかによみがえらせます。いざという時のための写真のご用意や、生前の元気な時の撮影もおまかせください。',
 body:T('メモリアルアート',null,[['撮影とプリント〜半切額入れ','¥22,000']])+L(['復元複写は、単純複写レベル・修正レベルのお見積りを無料で行います','過去の写真から作ることもできます','料金はすぐにお見積りします。お気軽にお問い合わせください']),
 svg:SV.memo,cap:'古い写真の複写・デジタル修整も承ります'}];
var tabs=$('#menuTabs'),panel=$('#menuPanel');
tabs.innerHTML=M.map(function(m,i){return '<button type="button" role="tab" data-k="'+m.k+'" aria-selected="'+(i?'false':'true')+'">'+m.t+'</button>'}).join('');
function showTab(k){var m=M.filter(function(x){return x.k===k})[0];if(!m)return null;$$('#menuTabs button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.k===k)});
 var side=m.img?'<figure class="side"><div class="mat"><div class="ph"><img src="'+m.img+'" alt="'+m.cap+'"></div></div><figcaption>'+m.cap+'</figcaption></figure>':'<figure class="side"><div class="mat"><div class="ph svgart">'+m.svg+'</div></div><figcaption>'+m.cap+'</figcaption></figure>';
 panel.classList.remove('sw');void panel.offsetWidth;panel.classList.add('sw');
 panel.innerHTML='<div class="pg"><div><h3>'+m.h+'</h3><p class="lead">'+m.lead+'</p>'+m.body+'<div class="btns" style="margin-top:18px"><a class="btn dark" href="tel:0356661355">電話で予約・相談する</a></div></div>'+side+'</div>';return m.h}
$$('#menuTabs button').forEach(function(b){b.addEventListener('click',function(){showTab(b.dataset.k)})});showTab('753');window.__tab=showTab;
/* flow */
var F=[['ご予約','お電話（03-5666-1355）またはご来店でご予約ください。メール・FAXだけでのご予約はお受けできません。お客様の為のご予約制で、お待たせいたしません。'],['衣装選び','貸衣装は多数ご用意しています。衣装選びには時間がかかるため、来店のご予約をおすすめします。衣裳はいつでもご覧になれますので、お電話ください。'],['お持ち込みの準備','着物をお持ちの方は、チェックリストをご確認のうえ、袋等からすべて出して風呂敷等に一式まとめ、撮影日の2〜3日前の10:00〜17:00にお持ちください（長襦袢の半襟付け・しつけ糸外しをお願いします）。'],['お支度〜撮影','ヘアーメイク・着付け・スタジオカメラマンが時間を追ってお迎えします。お支度から撮影まで内容を確認し、時間をご相談しながら進めます。'],['仕上げ','修整を施し、目的に合わせて台紙・アルバム・額装・データ（スマートフォン送り・CD-R・USB）でお渡しします。証明写真は24時間仕上げ（お急ぎはご相談ください）。']];
$('#flowSteps').innerHTML=F.map(function(f,i){return '<li><button type="button" data-i="'+i+'" aria-selected="'+(i?'false':'true')+'"><span class="n">STEP '+(i+1)+'</span><b>'+f[0]+'</b></button></li>'}).join('').replace(/STEP /g,'手順 ');
function flow(i){var f=F[i];if(!f)return null;$$('#flowSteps button').forEach(function(b){b.setAttribute('aria-selected',+b.dataset.i===i)});var d=$('#flowDetail');d.classList.remove('sw');void d.offsetWidth;d.classList.add('sw');d.innerHTML='<h4>手順'+(i+1)+'　'+f[0]+'</h4><p>'+f[1]+'</p>';return f[0]}
$$('#flowSteps button').forEach(function(b){b.addEventListener('click',function(){flow(+b.dataset.i)})});flow(0);window.__flow=flow;
/* gallery */
var G=[['img/exterior.jpg','studio','店舗外観（瑞江駅北口・東部フレンドホール前）'],['img/shooting.jpg','studio','ロケーション撮影の様子'],['img/awards.jpg','studio','表彰状・盾とカメラ'],['img/kimono-set-1.jpg','kimono','七五三 着物お持ち込みの持ち物見本'],['img/kimono-set-2.jpg','kimono','七五三（男の子）羽織袴の持ち物見本'],['img/kimono-set-3.jpg','kimono','七五三 着物と小物一式の見本'],['img/furisode-set.jpg','kimono','成人振袖 お持ち込みの持ち物見本'],['img/houmongi-set.jpg','kimono','お母様 訪問着の持ち物見本'],['img/album.jpg','mount','写真台紙・アルバム'],['img/leather-mount.jpg','mount','高級レザー台紙'],['img/pet-1.jpg','pet','ペット撮影（ダックスフンド）'],['img/pet-2.jpg','pet','ペット撮影（2匹そろって）'],['img/pet-3.jpg','pet','ペット撮影（スタジオ背景）'],['img/753-price.jpg','guide','2026年 七五三料金表'],['img/calendar.jpg','guide','定休カレンダー（2026年7月〜2027年3月）'],['img/kataage.jpg','guide','七五三 着物の肩上げのしかた'],['img/map.jpg','guide','周辺地図']];
var GF=[['all','すべて'],['studio','店舗・撮影'],['kimono','衣装・小物'],['mount','台紙・アルバム'],['pet','ペット'],['guide','案内資料']];
$('#gfilter').innerHTML=GF.map(function(g,i){return '<button type="button" data-g="'+g[0]+'" aria-pressed="'+(i?'false':'true')+'">'+g[1]+'</button>'}).join('');
$('#ggrid').innerHTML=G.map(function(g,i){return '<li class="rv" data-g="'+g[1]+'"><button type="button" data-i="'+i+'"><img src="'+g[0]+'" alt="'+g[2]+'" loading="lazy"><span>'+g[2]+'</span></button></li>'}).join('');
function setFilter(k){$$('#gfilter button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===k)});var n=0;$$('#ggrid li').forEach(function(li){var on=k==='all'||li.dataset.g===k;li.classList.toggle('out',!on);if(on){n++;li.classList.add('in')}});return n}
$$('#gfilter button').forEach(function(b){b.addEventListener('click',function(){setFilter(b.dataset.g)})});window.__setFilter=setFilter;
var lb=$('#lb'),cur=0;function vis(){return $$('#ggrid li:not(.out) button').map(function(b){return +b.dataset.i})}
function openLb(i){cur=i;$('#lbImg').src=G[i][0];$('#lbImg').alt=G[i][2];$('#lbCap').textContent=G[i][2];lb.hidden=false;document.body.style.overflow='hidden'}
function step(d){var v=vis();if(v.indexOf(cur)<0)v=G.map(function(_,i){return i});var p=v.indexOf(cur);openLb(v[(p+d+v.length)%v.length])}
function closeLb(){lb.hidden=true;document.body.style.overflow=''}
$('#ggrid').addEventListener('click',function(e){var b=e.target.closest('button');if(b)openLb(+b.dataset.i)});
$('.lb-x').addEventListener('click',closeLb);$('.lb-n').addEventListener('click',function(){step(1)});$('.lb-p').addEventListener('click',function(){step(-1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
$('#mapBtn').addEventListener('click',function(){openLb(16)});
/* calendar */
var C={'2026-12':[2,3,9,10,16,17,23,24,29,30,31],'2027-1':[1,2,3,4,5,6,7,13,14,20,21,27,28],'2027-2':[3,4,10,11,17,18,24,25],'2027-3':[3,4,10,11,17,18,24,25,31]};
var keys=Object.keys(C);$('#calMonths').innerHTML=keys.map(function(k,i){var p=k.split('-');return '<button type="button" data-m="'+k+'" aria-pressed="'+(i?'false':'true')+'">'+p[0]+'年'+p[1]+'月</button>'}).join('');
function cal(k){if(!C[k])return null;var p=k.split('-'),y=+p[0],m=+p[1];$$('#calMonths button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.m===k)});
 var first=new Date(y,m-1,1).getDay(),days=new Date(y,m,0).getDate(),h=['日','月','火','水','木','金','土'].map(function(w){return '<div class="w">'+w+'</div>'}).join('');
 for(var i=0;i<first;i++)h+='<div></div>';for(var d=1;d<=days;d++){var off=C[k].indexOf(d)>=0,dw=(first+d-1)%7;h+='<div class="'+(off?'off':'')+(dw===0&&!off?' sun':'')+'" '+(off?'aria-label="'+d+'日 休業日"':'')+'>'+d+'</div>'}
 $('#calGrid').innerHTML=h;$('#calTitle').textContent=y+'年'+m+'月の休業日：'+C[k].length+'日';return y+'/'+m+':'+C[k].length}
$$('#calMonths button').forEach(function(b){b.addEventListener('click',function(){cal(b.dataset.m)})});cal('2026-12');window.__cal=cal;
/* faq */
var Q=[['メールで予約できますか？','メール・FAXだけでのご予約はお受けできません。お電話（03-5666-1355）またはご来店のうえ、ご予約の確認をお願いいたします。メールはお問い合わせにご利用ください。'],['定休日と年末年始のお休みは？','毎週水曜・木曜が定休日です。年末年始は2026年12月29日（火）〜2027年1月7日（木）が休業日です。'],['駐車場はありますか？','一般撮影用の駐車場があります。ご来店の際は受付に声をかけてください。'],['自分の着物を持ち込めますか？','お持ち込みも予約制でお受けしています。チェックリストをご確認のうえ、撮影日の2〜3日前の10:00〜17:00に一式をお持ちください。お支度を済ませて写真のみの方もどうぞ。'],['成人式当日は何時から？','成人式当日は特別メニューで早朝より営業いたします。撮影は完全予約制です。卒業式の早朝着付け・早朝撮影も承ります（要予約）。'],['証明写真はどのくらいで仕上がりますか？','24時間仕上げです。お急ぎの方はご相談ください。データはスマートフォン送り、またはCD-R・USBでお渡しできます。'],['クーポンはありますか？','ホームページをご覧の方に、証明写真10％割引（写真のみ）、お宮参り撮影代金10％割引、入園・入学・卒業の撮影＋同時焼増し1回のいずれか一つをご用意しています。撮影前にご提示ください（他の割引との併用不可）。']];
$('#faq').innerHTML=Q.map(function(q,i){return '<li><button type="button" aria-expanded="false" data-i="'+i+'">'+q[0]+'</button><div class="a"><div>'+q[1]+'</div></div></li>'}).join('');
function faq(i){var li=$$('#faq li')[i];if(!li)return null;var o=li.classList.toggle('open');li.querySelector('button').setAttribute('aria-expanded',o);return o}
$$('#faq button').forEach(function(b){b.addEventListener('click',function(){faq(+b.dataset.i)})});window.__faq=faq;
/* purpose mail */
var P=['撮影のご相談','七五三','成人式・卒業袴','お宮参り','証明写真','家族記念・ペット','復元複写'];
$('#purpose').innerHTML=P.map(function(p,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i?'false':'true')+'">'+p+'</button>'}).join('');
function purpose(i){var p=P[i];if(!p)return null;$$('#purpose button').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.i===i)});var s='【お問い合わせ】'+p;$('#mailSub').textContent='件名：'+s;
 $('#mailBtn').href='mailto:NQG21449@nifty.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent('お名前：\nご希望の撮影：'+p+'\nご希望日：\nお電話番号：\n\n※ご予約はお電話またはご来店で確定となります。');return s}
$$('#purpose button').forEach(function(b){b.addEventListener('click',function(){purpose(+b.dataset.i)})});purpose(0);window.__purpose=purpose;
})();