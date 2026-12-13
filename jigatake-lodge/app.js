(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
/* ---------- intro ---------- */
var intro=$('#intro'),done=false,timers=[];
$$('.snowbox').forEach(function(b){var n=+b.getAttribute('data-n')||20,h=b.clientHeight||200;
  for(var i=0;i<n;i++){var e=document.createElement('i');var s=2+Math.random()*4;
   e.style.left=(Math.random()*96)+'%';e.style.width=e.style.height=s+'px';
   e.style.setProperty('--h',(h+10)+'px');
   e.style.animationDuration=(2.2+Math.random()*2.2)+'s';e.style.animationDelay=(-Math.random()*2.5)+'s';b.appendChild(e);}
});
function finish(){if(done)return;done=true;timers.forEach(clearTimeout);intro.classList.add('hide');document.body.classList.remove('intro-on');reveal();}
function openUp(){if(done)return;intro.classList.add('open');timers.push(setTimeout(finish,680));}
requestAnimationFrame(function(){intro.classList.add('go')});
timers.push(setTimeout(openUp,2650));
$('#intro .skip').addEventListener('click',finish);
window.__introDone=function(){return done};
/* ---------- menu ---------- */
var mb=$('#menuBtn'),nav=$('#gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')})});
/* ---------- reveal ---------- */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12}):null;
function reveal(){$$('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')})}
/* ---------- vacancy ---------- */
function rep(c,n){return new Array(n+1).join(c)}
var months=[
 {t:'2026年 12月',y:2026,m:11,s:rep('-',11)+'o'+rep('-',6)+rep('o',7)+'t'+'o'+rep('t',4)},
 {t:'2027年 1月',y:2027,m:0,s:rep('t',3)+rep('x',8)+rep('o',3)+rep('x',2)+rep('o',12)+rep('x',3)},
 {t:'2027年 2月',y:2027,m:1,s:rep('o',4)+rep('t',2)+rep('x',4)+rep('t',2)+rep('x',6)+'o'+'t'+rep('x',3)+rep('o',4)+'x'},
 {t:'2027年 3月',y:2027,m:2,s:rep('x',4)+rep('o',17)+rep('-',10)}
];
var SYM={o:'○',t:'△',x:'×','-':'−'},CLS={o:'o',t:'t',x:'x','-':'dash'};
function setMonth(i){var M=months[i];if(!M)return false;
 $$('.mtabs button').forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
 $('#calTitle').textContent=M.t;
 var h='',W=['日','月','火','水','木','金','土'];W.forEach(function(w,k){h+='<div class="w'+(k===0?' su':k===6?' sa':'')+'">'+w+'</div>'});
 var st=new Date(M.y,M.m,1).getDay();for(var k=0;k<st;k++)h+='<div class="e"></div>';
 var c={o:0,t:0,x:0,'-':0};
 for(var d=0;d<M.s.length;d++){var s=M.s[d];c[s]++;h+='<div class="d '+CLS[s]+'" style="animation-delay:'+(d*12)+'ms"><b>'+(d+1)+'</b><i>'+SYM[s]+'</i></div>'}
 $('#cal').innerHTML=h;
 $('#calSum').textContent='空室あり '+c.o+'日 ／ 残りわずか '+c.t+'日 ／ 満室 '+c.x+'日 ／ お問い合わせ '+c['-']+'日';
 return M.s.length===new Date(M.y,M.m+1,0).getDate()}
$$('.mtabs button').forEach(function(b){b.addEventListener('click',function(){setMonth(+b.getAttribute('data-m'))})});
setMonth(0);window.__setMonth=setMonth;
/* ---------- generic tabs ---------- */
function tabs(btnSel,attr,paneSel){return function(v){var ok=false;
 $$(btnSel).forEach(function(b){var on=b.getAttribute(attr)===v;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);ok=ok||on});
 $$(paneSel).forEach(function(p){p.classList.toggle('on',p.getAttribute(attr)===v)});return ok}}
var setSeason=tabs('.stabs button','data-s','.spane'),setFee=tabs('.ftabs button','data-f','.fpane'),setTab=tabs('.ctabs button','data-c','.cpane');
$$('.stabs button').forEach(function(b){b.addEventListener('click',function(){setSeason(b.getAttribute('data-s'))})});
$$('.ftabs button').forEach(function(b){b.addEventListener('click',function(){setFee(b.getAttribute('data-f'))})});
$$('.ctabs button').forEach(function(b){b.addEventListener('click',function(){setTab(b.getAttribute('data-c'))})});
$$('[data-season]').forEach(function(a){a.addEventListener('click',function(){setSeason(a.getAttribute('data-season'))})});
$$('[data-fee]').forEach(function(a){a.addEventListener('click',function(){setFee(a.getAttribute('data-fee'))})});
window.__setSeason=setSeason;window.__setFee=setFee;window.__setTab=setTab;
/* ---------- mail subject ---------- */
var sel=$('#purpose'),MAIL='lodge@dhk.janis.or.jp';
function mailHref(){var s='【'+sel.value+'】マルハン爺ガ岳ロッヂ';
 var body='ご希望日：\n泊数：\n人数（大人・小学生・幼児）：\nご希望プラン：\nお名前：\nお電話番号：\nご質問など：\n';
 return 'mailto:'+MAIL+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(body)}
function upd(){$('#subj').textContent='【'+sel.value+'】マルハン爺ガ岳ロッヂ';$('#mailBtn').setAttribute('href',mailHref())}
sel.addEventListener('change',upd);upd();
function purpose(i){sel.selectedIndex=i;upd();setTab('mail');return sel.value}
$$('[data-purpose]').forEach(function(a){a.addEventListener('click',function(){purpose(+a.getAttribute('data-purpose'))})});
window.__purpose=purpose;window.__mailHref=mailHref;
/* ---------- gallery ---------- */
var G=[
 ['room21','room','洋室。木のぬくもりのある客室'],['room71','room','洋室4人部屋。窓から渓流が見えます'],['room131','room','和室もあります'],['room2rofuto1','room','すべてのお部屋にロフトがあります'],
 ['genkan11','inside','ようこそマルハン爺ガ岳ロッヂへ'],['200512051','inside','天窓のある明るい廊下'],['shokudou11','inside','ダイニングルーム（定員65名）'],['kotatu1','inside','談話室。マンガ多数、冬はこたつで'],['jihanki1','inside','キッズルーム。マッサージ機もあります'],['kauntaa1','inside','カウンターバー。夜はお酒でまったり'],['inko21','inside','手作りのかわいいグッズも販売しています'],['sutadio4-2','inside','音楽スタジオ'],['sutadio3-2','inside','音楽スタジオ'],
 ['gaikan26','outside','ロッヂの外観'],['gaikankita11','outside','緑に囲まれたロッヂ'],['bbq31','outside','屋根付きのBBQガーデン'],['kawa','outside','ロッヂ裏の鹿島川の清流'],['P42900901','outside','ロッヂの庭に咲く山さくら'],['yuki21','outside','冬はあたり一面の雪景色'],['10meingerende','outside','目の前の爺ガ岳スキー場'],
 ['yukinoootani','sight','立山黒部アルペンルート 春の雪の壁'],['kurobedamu1','sight','黒部ダムの放水'],['murodou1','sight','立山黒部アルペンルート'],['hana','sight','夏の高山植物'],['kouyou1','sight','色鮮やかな信州の紅葉'],['alpus2','sight','春の山スキー'],['alpus1','sight','残雪の北アルプス'],['kizakiko1','sight','木崎湖（車で10分）']
];
var gg=$('#ggrid'),cur=[],idx=0;
gg.innerHTML=G.map(function(g,i){return '<li data-g="'+g[1]+'"><button type="button" data-i="'+i+'"><img src="img/'+g[0]+'.jpg" alt="'+g[2]+'" loading="lazy" width="320" height="240"><span>'+g[2]+'</span></button></li>'}).join('');
function setFilter(v){var n=0;$$('.gfilter button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-g')===v)});
 $$('#ggrid li').forEach(function(li){var on=v==='all'||li.getAttribute('data-g')===v;li.classList.toggle('out',!on);if(on)n++});return n}
$$('.gfilter button').forEach(function(b){b.addEventListener('click',function(){setFilter(b.getAttribute('data-g'))})});
window.__setFilter=setFilter;
var lb=$('#lb'),li=$('#lbImg'),lc=$('#lbCap');
function vis(){return $$('#ggrid li').filter(function(l){return !l.classList.contains('out')}).map(function(l){return +$('button',l).getAttribute('data-i')})}
function show(i){var g=G[i];li.src='img/'+g[0]+'.jpg';li.alt=g[2];lc.textContent=g[2];idx=i}
function openLb(i){if(!G[i])return false;cur=vis();show(i);lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('show')});document.addEventListener('keydown',key);return true}
function closeLb(){lb.classList.remove('show');setTimeout(function(){lb.hidden=true},300);document.removeEventListener('keydown',key)}
function step(d){var p=cur.indexOf(idx);if(p<0)p=0;show(cur[(p+d+cur.length)%cur.length])}
function key(e){if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
gg.addEventListener('click',function(e){var b=e.target.closest('button');if(b)openLb(+b.getAttribute('data-i'))});
$('.lb-x').addEventListener('click',closeLb);$('.lb-n').addEventListener('click',function(){step(1)});$('.lb-p').addEventListener('click',function(){step(-1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)step(dx<0?1:-1);sx=null});
window.__openLb=openLb;window.__closeLb=closeLb;
})();