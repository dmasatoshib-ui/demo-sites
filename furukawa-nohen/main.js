(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var MAIL='mitsuo_furukawa2103@ybb.ne.jp';
/* ---------- intro ---------- */
var intro=$('#intro'),done=false,t1,t2;
function finish(){if(done)return;done=true;clearTimeout(t1);clearTimeout(t2);intro.classList.add('open');document.body.classList.remove('intro-on');setTimeout(function(){intro.classList.add('gone');},820);}
window.__introDone=function(){return done&&intro.classList.contains('gone');};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
t1=setTimeout(finish,reduce?300:2500);
$('#skipBtn').addEventListener('click',function(){finish();});
/* ---------- menu ---------- */
var nav=$('#gnav'),mb=$('#menuBtn');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'閉じる':'メニュー';});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.textContent='メニュー';mb.setAttribute('aria-expanded','false');});});
/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
$$('.rv,.cal').forEach(function(el){io.observe(el);});
/* ---------- news ---------- */
$$('#newslist li>button').forEach(function(b){b.addEventListener('click',function(){b.parentNode.classList.toggle('open');});});
$('#newslist li').classList.add('open');
/* ---------- experiences ---------- */
var EXP=[
 {k:'mikan',name:'みかん狩',color:'#EE7F12',bars:[[10.67,13]],label:'10月下旬〜12月末',img:'mikan-tree2.jpg',
  desc:'温州みかんは食べ放題。極早生・早生・中生・晩生と、時期ごとに違う味わいを楽しめます。晩秋〜初春は完熟温州みかんや晩柑（デコポン・甘夏）の直採りも。',
  price:[['中学生以上（大人含む）','1,100円'],['小学生','700円'],['3歳以上','300円']],
  notes:['みかんは食べ放題。お持ち帰り分は大阪中央卸売市場のセリ値を参考に設定した価格で精算','極早生は10月中旬以降にオープン。早生は10月下旬〜11月下旬、晩生は11月下旬〜1月下旬が食べ頃','レモン・デコポン・甘夏・新甘夏は、畑で直接採った分を計量・精算する直採り販売','ゆら早生の畑は小学校低学年・幼稚園・保育所児童、老人介護養老施設、障碍者施設の団体優先です'],purpose:0},
 {k:'biwa',name:'びわ狩',color:'#F2B035',bars:[[6.33,7.33]],label:'6月中旬〜7月初旬',img:'biwa1.jpg',
  desc:'びわ畑は傾斜のない平地。ご年配の方や小さなお子さまも楽にびわ狩ができます。一重袋で太陽をたっぷり浴びた、まん丸のびわをどうぞ。',
  price:[['中学生以上（大人含む）','1,700円'],['小学生','1,100円'],['3歳以上','500円']],
  notes:['食べ放題（時間制限30分・期間中に変動することがあります）','お持ち帰り用の採果はできません。時期により持ち帰り用のびわを園内で販売しています','袋は破らず、袋のまま針金のところで茎を折り切ると簡単に採れます','びわの種と外した袋は畑に捨てず、お渡ししたバケツに入れて受付へ'],purpose:1},
 {k:'take',name:'たけのこ掘り',color:'#9A7B3C',bars:[[4,5.33]],label:'4月上旬〜5月初旬',img:'takenoko2.jpg',
  desc:'朝の竹林で掘りたてのたけのこを。掘りたては水分が多くアクが目立ちません。ご希望の方にはアク抜き用の米ぬかと大釜・火床をご用意しています。春は山菜採りも楽しめます。',
  price:[['小学生以上','500円'],['3歳以上','100円'],['山菜採りのみ（小学生以上／3歳以上）','200円／100円'],['たけのこ掘りと一緒に山菜採り','入園無料']],
  notes:['採取したたけのこ・山菜は大阪中央卸売市場価格でお買い上げください','用具はご持参ください（貸出なし・鍬の使用は禁止）。中型程度の先のとがったスコップがあれば容易に掘れます','竹林の規模から、大人総数5名超の複数家族・グループ・団体はお受けできません。1日6組までが原則です','ご予約は採掘数を保証するものではありません'],purpose:2},
 {k:'kuri',name:'くり拾い',color:'#8A5A2B',bars:[[9.33,10.33]],label:'9月中旬〜10月上旬',img:'kuri1.jpg',
  desc:'大粒の銀寄（ぎんよせ）や筑波（つくば）、小粒で甘い柴栗（しばぐり）。拾った栗は蒸し栗にもできます。柴栗の栗赤飯もおすすめです。',
  price:[['小学生以上','500円'],['3歳以上','100円']],
  notes:['くり拾い単独の入園料です','採取分は大阪中央卸売市場のセリ値を参考に設定した価格で精算','いも掘り（鳴門金時・9月中旬〜11月中旬）は、2026年度は高温・少雨のため中止しています'],purpose:3},
 {k:'imo',name:'いも掘り',color:'#B5A48A',bars:[[9.33,11.67]],label:'2026年度は中止',img:'imo.jpg',stop:true,hidden:true},
 {k:'bbq',name:'バーベキュー',color:'#1C78B0',bars:[[1,13]],label:'年中（年末年始を除く）',img:'hiroba.jpg',
  desc:'芝の広場で、時間を気にせずのんびりバーベキュー。味覚狩りとセットで楽しむと料金がお得です。器具の貸出もあります。',
  price:[['味覚狩りをする・器具持込なし（大人・小中学生／幼児）','200円／100円'],['味覚狩りをしない・器具持込なし（大人・小中学生／幼児）','300円／200円'],['器具1セット貸出（炭は別売）','2,500円']],
  notes:['食材・食器はお持ち込みください','時間制限なし。ただし味覚狩りを中断してBBQ後に再開することはできません','その他の料金・詳細は下の「バーベキュー」をご覧ください'],purpose:4}
];
var MN=['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
var FL=['枇杷（びわ）','水仙（すいせん）','梅（うめ）・蕪（かぶら）','桜（さくら）・山桜','温州みかん・檸檬（レモン）','くりの花・ジャガイモの花','なすびの花','トマトの花','オクラの花・彼岸花','千日紅','あざみ','山茶花'];
var BK='完熟温州みかん・晩柑（デコポン・甘夏）の直採り（晩秋〜初春）',SN='春の山菜採り（土筆・わらび・たらの芽 など）';var EXTRA={1:[BK],2:[BK],3:[SN],4:[SN],5:[SN],6:['初夏の山桃（やまもも）'],12:[BK]};
var cm=$('#calMonths'),cr=$('#calRows'),now=new Date().getMonth()+1;
MN.forEach(function(m,i){var b=document.createElement('button');b.type='button';b.textContent=(i+1);b.setAttribute('aria-label',m);b.dataset.m=i+1;if(i+1===now)b.classList.add('now');cm.appendChild(b);});
EXP.forEach(function(e,ix){var row=document.createElement('div');row.className='cal-row';row.dataset.k=e.k;
 var lab=document.createElement('button');lab.type='button';lab.className='lab';lab.innerHTML='<i style="background:'+e.color+'"></i><span>'+e.name+'<small>'+e.label+'</small></span>';lab.addEventListener('click',function(){if(!e.hidden){selExp(e.k);$('#expTabs').scrollIntoView({behavior:'smooth',block:'start'});}});
 var tr=document.createElement('div');tr.className='cal-track';
 e.bars.forEach(function(b){var s=b[0],en=Math.min(b[1],13);var d=document.createElement('div');d.className='cal-bar'+(e.stop?' stop':'');d.style.left=((s-1)/12*100)+'%';d.style.width=((en-s)/12*100)+'%';d.style.background=e.color;d.style.transitionDelay=(ix*0.12)+'s';d.title=e.name+' '+e.label;tr.appendChild(d);});
 row.appendChild(lab);row.appendChild(tr);cr.appendChild(row);});
function inMonth(e,m){return e.bars.some(function(b){return m+1>b[0]+0.01&&m<b[1]-0.01;});}
function selMonth(m){$$('#calMonths button').forEach(function(b){b.classList.toggle('on',+b.dataset.m===m);});
 var act=EXP.filter(function(e){return inMonth(e,m);});
 $$('.cal-row').forEach(function(r){var e=EXP.filter(function(x){return x.k===r.dataset.k;})[0];r.classList.toggle('dim',!inMonth(e,m));});
 $('#mbTitle').textContent=m+'月に楽しめること';
 var li=act.map(function(e){return '<li>'+e.name+(e.stop?'（2026年度は中止）':'')+'</li>';});(EXTRA[m]||[]).forEach(function(x){li.push('<li>'+x+'</li>');});
 $('#mbList').innerHTML=li.join('');
 var im=$('#mbImg');im.src='img/p'+(m<10?'0':'')+m+'.jpg';im.alt='農園四季の花（絵画）'+m+'月';
 $('#mbFlower').textContent='農園四季の花（絵画）'+m+'月：'+FL[m-1];
 return m+':'+act.map(function(e){return e.name;}).join('・');}
window.__cal=selMonth;
$$('#calMonths button').forEach(function(b){b.addEventListener('click',function(){selMonth(+b.dataset.m);});});
selMonth(now);
/* now card */
(function(){var act=EXP.filter(function(e){return !e.stop&&e.k!=='bbq'&&inMonth(e,now);});
 if(act.length){$('#nowTxt').textContent=act.map(function(e){return e.name+'（'+e.label+'）';}).join('・');$('#nowImg').src='img/'+act[0].img;}
 else{$('#nowTxt').textContent='バーベキュー（年中・年末年始を除く）';$('#nowImg').src='img/hiroba.jpg';}
 $('#nowLab').textContent=now+'月にいま楽しめる体験';})();
var tabs=$('#expTabs'),panel=$('#expPanel'),cur=null;
EXP.forEach(function(e){if(e.hidden)return;var b=document.createElement('button');b.type='button';b.textContent=e.name;b.dataset.k=e.k;b.setAttribute('role','tab');b.addEventListener('click',function(){selExp(e.k);});tabs.appendChild(b);});
function render(e){return '<div class="exp-ph"><img src="img/'+e.img+'" alt="'+e.name+'"><span class="season">'+e.label+'</span></div><div class="exp-body"><h3>'+e.name+'</h3><p class="desc">'+e.desc+'</p><table class="price"><tbody>'+e.price.map(function(p){return '<tr><th>'+p[0]+'</th><td>'+p[1]+'</td></tr>';}).join('')+'</tbody></table><ul class="notes">'+e.notes.map(function(n){return '<li>'+n+'</li>';}).join('')+'</ul><div class="exp-cta"><a class="btn or" href="#contact" data-purpose="'+e.purpose+'">'+e.name+'を予約・問い合わせ</a></div></div>';}
function selExp(k){var e=EXP.filter(function(x){return x.k===k;})[0];cur=k;
 $$('#expTabs button').forEach(function(b){var on=b.dataset.k===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});
 $$('.cal-row').forEach(function(r){r.classList.toggle('sel',r.dataset.k===k);});
 panel.classList.add('fade');setTimeout(function(){panel.innerHTML=render(e);panel.classList.remove('fade');bindPurpose(panel);},180);
 panel.innerHTML=render(e);bindPurpose(panel);
 return e.name+' '+e.price[0][1];}
window.__exp=selExp;
var first=EXP.filter(function(e){return !e.stop&&e.k!=='bbq'&&inMonth(e,now);})[0];selExp(first?first.k:'mikan');
/* ---------- bbq table ---------- */
var BBQ=[[['200円','300円','250円'],['100円','200円','150円']],[['300円','600円','500円'],['200円','400円','300円']]];
function bbq(k){var d=BBQ[k];$('#bbqBody').innerHTML='<tr><th>大人・小中学生</th>'+d[0].map(function(v,i){return '<td'+(i===0?' class="hl"':'')+'>'+v+'</td>';}).join('')+'</tr><tr><th>幼児（3歳以上）</th>'+d[1].map(function(v,i){return '<td'+(i===0?' class="hl"':'')+'>'+v+'</td>';}).join('')+'</tr>';
 $$('#segBbq button').forEach(function(b){b.classList.toggle('on',+b.dataset.k===k);});return d[0].join('/');}
window.__bbq=bbq;bbq(0);
$$('#segBbq button').forEach(function(b){b.addEventListener('click',function(){bbq(+b.dataset.k);});});
/* ---------- gallery ---------- */
var items=$$('#ggrid li');
function setFilter(g){var n=0;items.forEach(function(li){var show=g==='all'||li.dataset.c===g;li.classList.toggle('out',!show);if(show)n++;});
 $$('#gfilter button').forEach(function(b){b.classList.toggle('on',b.dataset.g===g);});return n;}
window.__setFilter=setFilter;
$$('#gfilter button').forEach(function(b){b.addEventListener('click',function(){setFilter(b.dataset.g);});});
var lb=$('#lb'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),list=[],pos=0;
function openLb(arr,i){list=arr;pos=i;showLb();lb.hidden=false;document.body.style.overflow='hidden';}
function showLb(){var it=list[pos];lbImg.src=it.src;lbImg.alt=it.cap;lbCap.textContent=it.cap;lbImg.style.animation='none';void lbImg.offsetWidth;lbImg.style.animation='';}
function closeLb(){lb.hidden=true;document.body.style.overflow='';}
items.forEach(function(li){li.querySelector('button').addEventListener('click',function(){var vis=items.filter(function(x){return !x.classList.contains('out');}).map(function(x){var b=x.querySelector('button');return {src:b.querySelector('img').getAttribute('src'),cap:b.dataset.cap};});
 var idx=items.filter(function(x){return !x.classList.contains('out');}).indexOf(li);openLb(vis,idx);});});
$$('.maps button').forEach(function(b){b.addEventListener('click',function(){openLb([{src:b.dataset.map,cap:b.dataset.cap}],0);});});
$('.lb-x').addEventListener('click',closeLb);
$('.lb-n').addEventListener('click',function(){pos=(pos+1)%list.length;showLb();});
$('.lb-p').addEventListener('click',function(){pos=(pos-1+list.length)%list.length;showLb();});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')$('.lb-n').click();if(e.key==='ArrowLeft')$('.lb-p').click();});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)(dx<0?$('.lb-n'):$('.lb-p')).click();sx=null;});
/* ---------- access ---------- */
var ROUTES=[
 ['神戸淡路鳴門自動車道「淡路IC」','料金所を出てすぐの交差点を直進','800m・車で約3分で農園へ'],
 ['JR舞子駅／山陽電鉄 舞子公園駅','高速舞子バス停から高速バスに乗車','約8分で「淡路IC」バス停','県道157号線の歩道を800m・徒歩約10分で農園へ'],
 ['明石港','高速船で約13分「岩屋ポート（岩屋港）」','農園まで1.8km・徒歩約25分／タクシー約10分']];
function route(r){$('#route').innerHTML=ROUTES[r].map(function(s){return '<li>'+s+'</li>';}).join('');$$('#routeTabs button').forEach(function(b){b.classList.toggle('on',+b.dataset.r===r);});return ROUTES[r].length;}
window.__route=route;route(0);
$$('#routeTabs button').forEach(function(b){b.addEventListener('click',function(){route(+b.dataset.r);});});
/* ---------- contact ---------- */
var P=[
 {s:'【みかん狩 予約】',n:['お名前','ご希望の日にち','ご来園時間帯（10時半から開園）','当日連絡できる携帯電話番号','人数（大人（中学生含む）・小学生・3歳以上園児・2歳以下）']},
 {s:'【びわ狩 予約】',n:['お名前','ご希望の日にち','ご来園時間帯（10時半から開園）','当日連絡できる携帯電話番号','人数（大人（中学生含む）・小学生・3歳以上園児・2歳以下）']},
 {s:'【たけのこ掘り・山菜採り 予約】',n:['ご希望の日にち','ご来園時間帯（10時半に開門）','人数（大人・小学生・3歳以上幼児・3歳未満）','お名前と当日連絡できる携帯電話番号']},
 {s:'【くり拾い 予約】',n:['お名前','ご希望の日にち','ご来園時間帯（10時半から開園）','当日連絡できる携帯電話番号','人数（大人（中学生含む）・小学生・3歳以上園児・2歳以下）']},
 {s:'【バーベキュー 予約】',n:['お名前','ご希望の日にち・時間帯','当日連絡できる携帯電話番号','人数（大人・小中学生・幼児）','味覚狩りの有無・器具持込の有無']},
 {s:'【宅配便 注文・問い合わせ】',n:['品名・数量','お名前・郵便番号・住所・電話番号','入金方法（郵便振替用紙／ゆうちょ銀行口座／他金融機関口座）','※ご注文前に価格と在庫状況をお問い合わせください']},
 {s:'【お問い合わせ】',n:['お名前','お問い合わせ内容','ご連絡先（電話番号）']}];
var pi=0;
function purpose(i){pi=i;$$('#purpose button').forEach(function(b,j){b.classList.toggle('on',j===i);});$('#mailSub').textContent=P[i].s;$('#mailNeed').innerHTML=P[i].n.map(function(x){return '<li>'+x+'</li>';}).join('');$('#mailBtn').href=mailHref();return P[i].s;}
function mailHref(){var p=P[pi];var body=p.n.filter(function(x){return x.charAt(0)!=='※';}).map(function(x){return '■'+x+'：';}).join('\n');return 'mailto:'+MAIL+'?subject='+encodeURIComponent(p.s)+'&body='+encodeURIComponent(body+'\n');}
window.__purpose=purpose;window.__mailHref=mailHref;
$$('#purpose button').forEach(function(b,j){b.addEventListener('click',function(){purpose(j);});});
purpose(0);
function bindPurpose(root){$$('[data-purpose]',root).forEach(function(a){if(a._b)return;a._b=1;a.addEventListener('click',function(){purpose(+a.dataset.purpose);});});}
bindPurpose(document);
})();