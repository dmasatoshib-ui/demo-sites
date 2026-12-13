(function(){
"use strict";
var T0=performance.now(),intro=document.getElementById('intro'),done=false,TOTAL=3150,timers=[];
window.__introT=function(){return performance.now()-T0};
window.__introDone=function(){return done};
window.__introMs=null;
function at(ms,fn){timers.push(setTimeout(fn,Math.max(0,ms-(performance.now()-T0))))}
function finish(){if(done)return;timers.forEach(clearTimeout);intro.classList.add('open','s1','s2','s3','hide');document.body.classList.remove('lock');
 setTimeout(function(){intro.style.display='none';done=true;window.__introMs=Math.round(performance.now()-T0);},330)}
window.__skip=finish;
document.getElementById('skipBtn').addEventListener('click',finish);
// gold dust outside the text column
(function(){var st=document.getElementById('stage'),box=document.getElementById('inBox'),d=document.getElementById('dust');
 var sr=st.getBoundingClientRect(),W=sr.width,H=sr.height;var cw=Math.min(W*0.86,520),ch=260;var cx0=(W-cw)/2,cy0=(H-ch)/2;
 var n=W<500?26:46,made=0,guard=0;
 while(made<n&&guard<600){guard++;var x=Math.random()*(W-16)+8,y=Math.random()*(H-16)+8;
  if(x>cx0-10&&x<cx0+cw+10&&y>cy0-10&&y<cy0+ch+10)continue;
  var i=document.createElement('i');i.style.left=x+'px';i.style.top=y+'px';i.style.animationDelay=(Math.random()*1.6).toFixed(2)+'s';i.style.animationDuration=(1.2+Math.random()*1.2).toFixed(2)+'s';d.appendChild(i);made++;}
})();
if(matchMedia('(prefers-reduced-motion: reduce)').matches){TOTAL=1200}
at(250,function(){intro.classList.add('open')});
at(1350,function(){intro.classList.add('s1')});
at(1650,function(){intro.classList.add('s2')});
at(1850,function(){intro.classList.add('s3')});
at(TOTAL-330,finish);

// header menu
var hdr=document.getElementById('hdr'),mb=document.getElementById('menuBtn');
mb.addEventListener('click',function(){var on=hdr.classList.toggle('on');mb.setAttribute('aria-expanded',on);mb.setAttribute('aria-label',on?'メニューを閉じる':'メニューを開く')});
document.querySelectorAll('#gnav a').forEach(function(a){a.addEventListener('click',function(){hdr.classList.remove('on');mb.setAttribute('aria-expanded','false')})});

// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
function obs(root){(root||document).querySelectorAll('.rv:not(.in)').forEach(function(el){io.observe(el)})}
obs();

// categories
var CATS=[
 {k:'kaiga',n:'絵画',en:'Painting',img:'img/kaiga-collage.jpg',t:'日本画・洋画・水墨画・油絵・ドローイング・リトグラフ・パステル画・版画など、各種絵画の買取りを承っております。絵画データベースや公開オークション情報に基づいた、リアルタイム相場を反映した買取り価格をご提示します。',c:['草間彌生','片岡球子','平山郁夫','藤田嗣治','東山魁夷','横山大観','上村松園','棟方志功','熊谷守一','竹久夢二'],note:'買取強化作家の一部です。掲載のない作家もお気軽にご相談ください。'},
 {k:'kake',n:'掛軸',en:'Hanging Scroll',img:'img/kake-scrolls.jpg',t:'書画や日本画、水墨画の掛軸を一点ずつ丁寧に拝見します。サインや落款から作者を判断して鑑定いたしますので、読めない・判断がつかない掛軸もそのままお持ちください。近代・現代の掛軸は作品の共箱の有無も大切なポイントです。',c:['書画','日本画','水墨画','共箱付き作品'],note:'保存状態によって価値が大きく変わることがあります。'},
 {k:'chou',n:'彫刻',en:'Sculpture',img:'img/chou-zou.jpg',t:'ブロンズ像や木彫など、彫刻作品を高価買取りしています。贈られた彫刻で価値が分からないものも、有名作家の作品である可能性があります。ご処分の前にぜひ一度ご相談ください。',c:['舟越保武','平櫛田中','澤田政廣','柳原義達','圓鍔勝三','佐藤朝山','朝倉文夫','佐藤忠良'],note:'ブロンズ彫刻・木彫ともに対応しております。'},
 {k:'cha',n:'茶道具',en:'Tea Ceremony',img:'img/cha-boxes.jpg',t:'茶碗・棗・茶入・風炉など茶道具の高価買取を実施中。裏千家・表千家等の書付道具など骨董的価値のある茶道具から、稽古用の茶道具まで買取いたします。',c:['茶碗','棗・中次','茶入','風炉・釜','書付道具','稽古用茶道具'],note:'共箱・書付などの付属品は捨てずにお手元に保管ください。'},
 {k:'tou',n:'陶磁器',en:'Industrial Arts',img:'img/tou-plate.jpg',t:'有田焼・九谷焼・益子焼や、マイセン・ロイヤルコペンハーゲン・ウエッジウッドなど海外ブランドまで、陶器・磁器・焼物を買取いたします。有名作家や人気ブランドの陶磁器は思わぬ高値となることもございます。',c:['北大路魯山人','板谷波山','徳田八十吉','柿右衛門','今右衛門','富本憲吉','浜田庄司','加藤唐九郎'],note:'欠けやひびなど保存状態も査定に影響します。'},
 {k:'kotto',n:'古美術・骨董品',en:'Antique',img:'img/kotto-collage.jpg',t:'古美術や骨董品を、来歴や保存状態まで確認のうえ相場を踏まえた適正評価で買取りいたします。初めての方にも分かりやすくご説明し、相続・遺品整理のご相談にも対応します。',c:['古美術','骨董品','蒔絵・漆器','螺鈿','七宝','相続・遺品整理'],note:'「薄汚い」「壊れている」と自己判断で捨てずにご相談ください。'},
 {k:'chu',n:'中国・朝鮮美術',en:'Chinese Art',img:'img/chu-jar.jpg',t:'青磁・白磁・書画・工芸品などの中国美術に加え、朝鮮美術にも対応しています。取引価格が時流により大きく変動する分野のため、売り時の判断も含めて実績のある専門家にご相談ください。',c:['青磁','白磁','書画','工芸品','朝鮮美術'],note:'以前の鑑定より現在の査定額が高額になるケースも増えております。'},
 {k:'seiyou',n:'西洋アンティーク',en:'European Antique',img:'img/seiyou-cup.jpg',t:'アール・ヌーヴォーやアール・デコのガラス工芸、銀器、陶磁器など、ヨーロッパの骨董品・美術工芸品を一点ずつ丁寧に査定。エミール・ガレ、ドーム・ナンシー、ルネ・ラリックや、マイセン・KPM・セーヴルなどの窯元も歓迎です。',c:['ガレ','ドーム','ラリック','バカラ','サン・ルイ','マイセン','ヘレンド','ロイヤル・コペンハーゲン','ベルリンKPM','セーヴル'],note:'2026年12月はガラス工芸の買取情報を掲載中です。'},
 {k:'furu',n:'諸道具・古道具',en:'Other',img:'img/furu-collage.jpg',t:'和服・帯留などの小物や時代人形、懐かしいおもちゃに至るまで買い取りいたします。遺品整理や蔵の片づけで見つかった古道具の査定・鑑定もぜひご依頼ください。',c:['和服・帯留','時代人形','古いおもちゃ','贈答品・高級ギフト','蔵の片づけ'],note:'ジャンルに分類されにくいお品も何でもご相談ください。'}
];
var cTabs=document.getElementById('cTabs'),cPanel=document.getElementById('cPanel');
CATS.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.k=c.k;b.textContent=c.n;b.setAttribute('aria-selected',i===0);b.addEventListener('click',function(){setTab(c.k,true)});cTabs.appendChild(b)});
function setTab(k,scroll){var c=CATS.filter(function(x){return x.k===k})[0];if(!c)return false;
 cTabs.querySelectorAll('button').forEach(function(b){var on=b.dataset.k===k;b.setAttribute('aria-selected',on);if(on&&scroll){cTabs.scrollTo({left:b.offsetLeft-cTabs.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}});
 cPanel.innerHTML='<div class="ph"><img src="'+c.img+'" alt="'+c.n+'の買取" loading="lazy"><span class="en">'+c.en+'</span></div><div><h3 class="mincho">'+c.n+'の買取</h3><p>'+c.t+'</p><div class="chips">'+c.c.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><p class="note">※'+c.note+'</p></div>';
 cPanel.classList.remove('fade');void cPanel.offsetWidth;cPanel.classList.add('fade');return c.n}
window.__tab=function(k){return setTab(k,false)};
setTab('kaiga');

// gallery
var G=[
 ['img/galle-suguri.jpg','seiyou','エミール・ガレ スグリ文花瓶（2026年12月 買取）'],
 ['img/galle-set.jpg','seiyou','ガレ・ドーム他 アール・ヌーヴォーのガラス工芸（2026年12月 買取）'],
 ['img/daum-hinageshi.jpg','seiyou','ドーム ひなげし文花瓶（2026年10月 買取）'],
 ['img/tiffany-pumpkin.jpg','seiyou','ティファニー 蓋付銀器・ラリックのグラス（2026年10月 買取）'],
 ['img/galle-futamono.jpg','seiyou','エミール・ガレ 花文蓋物ガラス器（2026年8月 買取）'],
 ['img/natsume-maki.jpg','cha','蒔絵の棗・中次（2026年8月 買取）'],
 ['img/cha-bowl.jpg','cha','茶碗の鑑定'],
 ['img/cha-kama.jpg','cha','茶釜'],
 ['img/cha-collage.jpg','cha','茶道具の買取例'],
 ['img/kaiga-frames.jpg','kaiga','額装の洋画'],
 ['img/kake-collage.jpg','kaiga','掛軸の買取例'],
 ['img/tou-collage.jpg','tou','陶磁器・焼き物の買取例'],
 ['img/chu-bowl.jpg','tou','共箱と茶碗'],
 ['img/chu-collage.jpg','tou','中国美術・朝鮮美術の買取例'],
 ['img/seiyou-glass.jpg','seiyou','西洋アンティークのガラス器'],
 ['img/seiyou-putto.jpg','seiyou','磁器人形'],
 ['img/seiyou-collage.jpg','seiyou','西洋アンティークの買取例'],
 ['img/chou-collage.jpg','kotto','彫刻の買取例'],
 ['img/chou-zou.jpg','kotto','象の彫刻'],
 ['img/kotto-collage.jpg','kotto','骨董品・古美術の買取例'],
 ['img/furu-collage.jpg','kotto','諸道具・古道具の買取例'],
 ['img/chu-jar.jpg','tou','染付の蓋物']
];
var F=[['all','すべて'],['seiyou','西洋アンティーク'],['cha','茶道具'],['kaiga','絵画・掛軸'],['tou','陶磁器・東洋美術'],['kotto','彫刻・骨董']];
var gF=document.getElementById('gFilter'),gG=document.getElementById('gGrid');
F.forEach(function(f,i){var b=document.createElement('button');b.type='button';b.dataset.g=f[0];b.textContent=f[1];b.setAttribute('aria-pressed',i===0);b.addEventListener('click',function(){setFilter(f[0])});gF.appendChild(b)});
G.forEach(function(g,i){var li=document.createElement('li');li.dataset.g=g[1];li.className='rv';li.innerHTML='<button type="button" data-i="'+i+'"><img src="'+g[0]+'" alt="'+g[2]+'" loading="lazy"><span>'+g[2]+'</span></button>';li.querySelector('button').addEventListener('click',function(){openLb(i)});gG.appendChild(li)});
obs(gG);
function vis(){return [].slice.call(gG.children).filter(function(li){return !li.classList.contains('out')}).map(function(li){return +li.querySelector('button').dataset.i})}
function setFilter(g){gF.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.g===g)});
 [].forEach.call(gG.children,function(li){var show=g==='all'||li.dataset.g===g;li.classList.toggle('out',!show);if(show)li.classList.add('in')});return vis().length}
window.__setFilter=setFilter;
var lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),lbNum=document.getElementById('lbNum'),cur=0,lastFocus=null;
function showLb(i){var v=vis();cur=(i+v.length)%v.length;var g=G[v[cur]];lbImg.src=g[0];lbImg.alt=g[2];lbCap.textContent=g[2];lbNum.textContent=(cur+1)+' / '+v.length}
function openLb(gi){lastFocus=document.activeElement;var v=vis();lb.hidden=false;document.body.classList.add('lock');showLb(Math.max(0,v.indexOf(gi)));lb.querySelector('.lb-x').focus()}
function closeLb(){lb.hidden=true;document.body.classList.remove('lock');if(lastFocus)lastFocus.focus()}
lb.querySelector('.lb-n').addEventListener('click',function(){showLb(cur+1)});
lb.querySelector('.lb-p').addEventListener('click',function(){showLb(cur-1)});
lb.querySelector('.lb-x').addEventListener('click',closeLb);
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')showLb(cur+1);if(e.key==='ArrowLeft')showLb(cur-1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)showLb(cur+(dx<0?1:-1));sx=null});

// flow
var FLOW=[
 {s:[['お電話・メールでご相談','お品物の詳細情報をお伝えください。'],['内容確認と日程調整','数量・内容に応じて、担当スタッフが日時を打ち合わせた上でご訪問します。来店買取（銀座店のみ）にも対応。'],['無料でお見積り','遠方の場合や内容によっては実費がかかる場合がございます。品物により評価に時間を要することもあります。'],['ご納得いただければ即金買取','原則即金でお支払いします。金額によっては後日のお取引になる場合もございます。']],
  n:'来店買取は必ずご予約の上お越しください（臨時休業や鑑定スタッフ不在の場合がございます）。来店買取の際は身分証のご提示が必要です。営業上の秘密は厳守いたします。'},
 {s:[['メールでお品物の情報を送信','写真・作家名・サイズ・箱の有無などを ginza@taigadou.jp 宛にお送りください。'],['簡易査定のご報告','ご送信いただいた内容から簡易鑑定を行い、お客様にご報告いたします。'],['ご希望に応じて本査定へ','出張・来店・宅配の方法をご相談のうえ、実物を拝見して正式にお見積りします。']],
  n:'メール査定は無料です。営業上の秘密は厳守いたします。'},
 {s:[['事前にお問い合わせ','まずはお電話・メールでご相談ください。'],['当社へ宅配便で送付','事前にご一報の上、お品物をお送りください。'],['査定結果のご連絡とご提案','鑑定結果をご連絡いたします。'],['買取成立後、即金支払い','ご納得いただけない場合は作品をご返送いたします（返送の送料はお客様負担）。']],
  n:'宅配の場合も必ず事前にご一報くださいますようお願い申し上げます。'}
];
var fTabs=document.getElementById('fTabs'),fSteps=document.getElementById('fSteps'),fNote=document.getElementById('fNote');
function setFlow(i){var f=FLOW[i];if(!f)return false;fTabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',+b.dataset.f===i)});
 fSteps.innerHTML=f.s.map(function(s){return '<li class="rv in"><h4>'+s[0]+'</h4><p>'+s[1]+'</p></li>'}).join('');fSteps.style.gridTemplateColumns=innerWidth>980?'repeat('+f.s.length+',1fr)':'';fNote.textContent='※'+f.n;
 fSteps.animate&&fSteps.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease'});return f.s.length}
fTabs.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){setFlow(+b.dataset.f)})});
window.__flow=setFlow;setFlow(0);
addEventListener('resize',function(){var n=fSteps.children.length;fSteps.style.gridTemplateColumns=innerWidth>980?'repeat('+n+',1fr)':''});

// faq
var FAQ=[
 ['査定や見積りに費用はかかりますか？','お見積り・評価は無料です。ただし出張買取の際、遠方の場合や内容によっては実費がかかる場合がございます。'],
 ['お店に直接持ち込んでもよいですか？','銀座店での来店買取に対応しております。臨時休業や鑑定スタッフ不在の場合がございますので、必ずご予約の上お越しください。来店時は身分証のご提示が必要です。'],
 ['代金はいつ支払われますか？','ご納得いただけた場合、原則として即金で買取いたします。品物の金額によっては後日のお取引になる場合もございます。'],
 ['箱や付属品がなくても大丈夫ですか？','査定は可能ですが、作品の箱や備品を捨てたり無くしたりすると、有名作家の作品でも高値が付かない場合がございます。共箱・鑑定書などは捨てずにお手元に残してください。'],
 ['汚れている品はきれいにしてから出すべきですか？','塗物などを薬品で汚れ落としして駄目にしてしまうケースがございます。なるべくそのままの状態でご相談ください。一揃いの物も分けずにお持ちいただくのがおすすめです。'],
 ['売却後にキャンセル（クーリングオフ）はできますか？','当店は古物の特定取引法に基づくクーリングオフ制度を遵守しております。詳しくはご相談時にご説明いたします。'],
 ['遠方でも出張してもらえますか？','関東を中心に日本全国への出張お見積・買取に対応しております。他府県の業者とのネットワークもございますので、お気軽にご相談ください。']
];
var fl=document.getElementById('faqList');
FAQ.forEach(function(q,i){var li=document.createElement('li');li.innerHTML='<button type="button" aria-expanded="false" id="fq'+i+'" aria-controls="fa'+i+'">'+q[0]+'</button><div class="a" id="fa'+i+'" role="region" aria-labelledby="fq'+i+'"><div><p>'+q[1]+'</p></div></div>';
 li.querySelector('button').addEventListener('click',function(){toggleFaq(i)});fl.appendChild(li)});
function toggleFaq(i){var li=fl.children[i];if(!li)return null;var on=li.classList.toggle('open');li.querySelector('button').setAttribute('aria-expanded',on);return on}
window.__faq=toggleFaq;

// contact purpose -> subject
var P=[['絵画・掛軸の査定','【査定相談】絵画・掛軸について'],['茶道具の査定','【査定相談】茶道具について'],['骨董品・陶磁器の査定','【査定相談】骨董品・陶磁器について'],['西洋アンティーク・ガラス工芸','【査定相談】西洋アンティーク・ガラス工芸について'],['出張買取のご相談','【出張買取のご相談】'],['来店のご予約','【来店予約】銀座店へのご来店について']];
var pu=document.getElementById('purpose'),subj=document.getElementById('subjText'),mail=document.getElementById('mailBtn');
var BODY='お名前：\nお電話番号：\nお品物の種類・作家名：\nサイズ・点数：\n箱・鑑定書など付属品の有無：\n（出張ご希望の場合）ご住所の市区町村：\n\n※お品物の写真（全体・サイン／落款・箱）を添付してください。';
P.forEach(function(p,i){var b=document.createElement('button');b.type='button';b.textContent=p[0];b.setAttribute('aria-pressed',i===0);b.addEventListener('click',function(){setPurpose(i)});pu.appendChild(b)});
function setPurpose(i){var p=P[i];if(!p)return null;pu.querySelectorAll('button').forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});subj.textContent=p[1];
 mail.href='mailto:ginza@taigadou.jp?subject='+encodeURIComponent(p[1])+'&body='+encodeURIComponent(BODY);return p[1]}
window.__purpose=setPurpose;setPurpose(0);
document.querySelectorAll('[data-purpose]').forEach(function(a){a.addEventListener('click',function(){setPurpose(+a.dataset.purpose)})});
})();