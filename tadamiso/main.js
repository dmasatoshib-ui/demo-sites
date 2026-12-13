(function(){
var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
/* ---------- intro ---------- */
var intro=$('#intro'),done=false,openT,endT;
window.__introDone=function(){return done};
function snow(box,n){var h=box.clientHeight||150;for(var i=0;i<n;i++){var f=d.createElement('span');f.className='flake';var s=2+Math.random()*4;f.style.width=f.style.height=s+'px';f.style.left=(Math.random()*100)+'%';f.style.setProperty('--dx',(Math.random()*40-20)+'px');f.style.setProperty('--fy',(h+12)+'px');f.style.animationDuration=(2.2+Math.random()*2.4)+'s';f.style.animationDelay=(-Math.random()*3)+'s';f.style.opacity=.55+Math.random()*.45;box.appendChild(f)}}
function finish(){if(done)return;done=true;clearTimeout(openT);clearTimeout(endT);intro.classList.add('gone');d.body.classList.remove('intro-on');startHero()}
function openIntro(){intro.classList.add('open');endT=setTimeout(finish,640)}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
snow($('#inTop'),reduce?0:26);snow($('#inBot'),reduce?0:18);
openT=setTimeout(openIntro,reduce?900:2740);
$('#skipBtn').addEventListener('click',finish);
/* ---------- hero window ---------- */
var caps=['車窓の冬　雪の只見川を渡る只見線','車窓の秋　紅葉の只見川と鉄橋','車窓の春　新緑の只見川に架かる鉄橋','只見駅　雪山を望むホーム'];
var imgs=$$('#pane img'),cur=0,timer,dots=$('#dots');
imgs.forEach(function(_,i){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label',(i+1)+'枚目');if(!i)b.className='on';b.onclick=function(){show(i);restart()};dots.appendChild(b)});
function show(i){imgs[cur].classList.remove('on');dots.children[cur].classList.remove('on');cur=(i+imgs.length)%imgs.length;imgs[cur].classList.add('on');dots.children[cur].classList.add('on');$('#wcapTxt').textContent=caps[cur]}
function restart(){clearInterval(timer);timer=setInterval(function(){show(cur+1)},5200)}
var heroStarted=false;function startHero(){if(heroStarted)return;heroStarted=true;restart()}
/* ---------- ticker ---------- */
var news=['「また来て。」割 第4期 予約受付中（令和8年11月1日午前10時〜／対象：令和9年1月4日〜1月30日宿泊分）','国道252号 六十里越は11月4日から冬期通行止め。お車の方はご注意ください','第54回 只見ふるさとの雪まつり　令和9年2月12日（金）〜14日（日）予定','2026年4月より通常宿泊プランの期間限定 追加料金を適用しています'];
var tk=$('#ticker'),ti=0,curSpan=null;
function tick(){var s=d.createElement('span');s.className='in';s.textContent=news[ti];tk.appendChild(s);s.offsetWidth;s.className='';if(curSpan){var o=curSpan;o.className='out';setTimeout(function(){o.remove()},600)}curSpan=s;ti=(ti+1)%news.length}
tick();setInterval(tick,4200);
window.__ticker=function(){return tk.textContent};
/* ---------- news accordion ---------- */
$$('#newslist li>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode;li.classList.toggle('open');b.setAttribute('aria-expanded',li.classList.contains('open'))})});
/* ---------- plans ---------- */
var P=[{n:'リーズナブルなスタンダード',t:'1泊朝・夕食付き',img:'f-dinner.jpg',d:'当館いちおしの定番プラン。山の幸・川の幸、旬の地物で女将の手づくり料理。夕食には自慢の手打ちそば。',p:[9900,9400,7700],tag:'いちおし'},
{n:'早朝出発、朝食なし',t:'1泊・夕食付き',img:'f-soba.jpg',d:'登山・釣り・お仕事など朝の早い方に。前夜までのお申し出で朝弁当・昼弁当もご相談可。夕食には手打ちそば。',p:[8900,8400,6900],tag:'早朝出発に'},
{n:'ビジネス・一人旅 B&B',t:'1泊・朝食付き',img:'f-breakfast.jpg',d:'ビジネスに観光に、気楽なぶらり旅に。遅めのチェックインや荷物のお預かりもどうぞ。コーヒーも。',p:[7400,6900,6100],tag:'ひとり旅に'},
{n:'気ままくつろぎ',t:'素泊まり',img:'i-lobby.jpg',d:'お食事なしの気まま旅。コンビニ徒歩3分、持ち込みOK。チェックイン前後の荷物のお預かりも。',p:[6400,5900,5300],tag:'自由気まま'}];
var who=0,day=0,ADD=[0,1500,3000],WHO=['大人 1室1名様','大人 1室2名様以上','子供（小学生）'];
var box=$('#plans');
box.innerHTML=P.map(function(x,i){return '<article class="pcard rv"><div class="stub"><span>プラン '+(i+1)+'</span><span>'+x.tag+'</span></div><div class="ph"><img src="img/'+x.img+'" alt="'+x.t+'のイメージ" loading="lazy" width="640" height="480"></div><div class="pmain"><h3>'+x.n+'<br>【'+x.t+'】</h3><p>'+x.d+'</p><div class="price"><span class="lbl" data-l></span><b data-p></b></div><div class="add" data-a></div></div></article>'}).join('');
function yen(n){return n.toLocaleString('ja-JP')}
function render(){$$('.pcard',box).forEach(function(c,i){var base=P[i].p[who],v=base+ADD[day];$('[data-l]',c).textContent=WHO[who]+(i===3&&who===1?'':'');$('[data-p]',c).innerHTML=yen(v)+'<small>円</small>';$('[data-a]',c).textContent=day?('通常 '+yen(base)+'円 ＋ 追加 '+yen(ADD[day])+'円（目安）'):'税・サ込'});
 $$('#segWho button').forEach(function(b){b.classList.toggle('on',+b.dataset.w===who)});$$('#segDay button').forEach(function(b){b.classList.toggle('on',+b.dataset.d===day)});
 return $$('[data-p]',box).map(function(e){return e.textContent}).join('/')}
$$('#segWho button').forEach(function(b){b.onclick=function(){who=+b.dataset.w;render()}});
$$('#segDay button').forEach(function(b){b.onclick=function(){day=+b.dataset.d;render()}});
render();
window.__plan=function(w,dd){who=w;day=dd;return render()};
/* ---------- gallery ---------- */
var items=$$('#ggrid li'),gf=$('#gfilter');
var cnt={all:items.length};items.forEach(function(li){cnt[li.dataset.c]=(cnt[li.dataset.c]||0)+1});
$$('button',gf).forEach(function(b){var s=d.createElement('span');s.className='cnt';s.textContent=cnt[b.dataset.g]||0;b.appendChild(s)});
function setFilter(g){$$('button',gf).forEach(function(b){b.classList.toggle('on',b.dataset.g===g)});var n=0;items.forEach(function(li){var on=g==='all'||li.dataset.c===g;li.classList.toggle('out',!on);if(on){n++;li.animate&&li.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,delay:Math.min(n,12)*25,fill:'backwards'})}});return n}
$$('button',gf).forEach(function(b){b.onclick=function(){setFilter(b.dataset.g)}});
window.__setFilter=setFilter;
var lb=$('#lb'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),li=0;
function vis(){return items.filter(function(x){return !x.classList.contains('out')})}
function openLb(el){var v=vis();li=v.indexOf(el);fill();lb.hidden=false;d.body.style.overflow='hidden';$('.lb-x').focus()}
function fill(){var v=vis(),im=$('img',v[li]);lbImg.src=im.getAttribute('src');lbImg.alt=im.alt;lbCap.textContent=im.alt+'（'+(li+1)+' / '+v.length+'）'}
function step(k){var v=vis();li=(li+k+v.length)%v.length;fill()}
function closeLb(){lb.hidden=true;d.body.style.overflow=''}
items.forEach(function(x){$('button',x).onclick=function(){openLb(x)}});
$('.lb-x').onclick=closeLb;$('.lb-p').onclick=function(){step(-1)};$('.lb-n').onclick=function(){step(1)};
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
d.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)step(dx<0?1:-1)});
/* ---------- contact ---------- */
var PU=[{s:'【ご宿泊の予約】駅前旅館 只見荘',b:'ご希望の宿泊日：\n泊数：\n人数（大人・子供・幼児）：\nご希望のプラン：\nお名前：\nお電話番号：\nご要望など：'},
{s:'【福島県「また来て。」割 第4期での予約】駅前旅館 只見荘',b:'ご希望の宿泊日（令和9年1月4日〜1月30日）：\n泊数：\n人数：\nご希望のプラン：\nお名前：\nお電話番号：'},
{s:'【合宿・研修・長期滞在のご相談】駅前旅館 只見荘',b:'団体名・ご用途（合宿／研修／長期滞在）：\nご希望の期間：\n人数：\nお食事の回数・ご予算：\nご担当者名：\nお電話番号：'},
{s:'【ヒロロ細工体験について】駅前旅館 只見荘',b:'ご宿泊予定日：\n体験人数（コースター個数）：\nお名前：\nお電話番号：'},
{s:'【お問い合わせ】駅前旅館 只見荘',b:'お問い合わせ内容：\n\nお名前：\nお電話番号：'}];
var pbtn=$$('#purpose button'),pi=0;
function purpose(i){pi=i;pbtn.forEach(function(b,k){b.classList.toggle('on',k===i)});$('#mailSub').textContent=PU[i].s;$('#mailBody').textContent=PU[i].b;$('#mailBtn').href=mailHref();return PU[i].s}
function mailHref(){return 'mailto:tadamiso@nifty.com?subject='+encodeURIComponent(PU[pi].s)+'&body='+encodeURIComponent(PU[pi].b)}
pbtn.forEach(function(b,k){b.onclick=function(){purpose(k)}});
$$('[data-purpose]').forEach(function(a){a.addEventListener('click',function(){purpose(+a.dataset.purpose)})});
purpose(0);window.__purpose=purpose;window.__mailHref=mailHref;
/* ---------- menu ---------- */
var mb=$('#menuBtn'),nav=$('#gnav');
mb.onclick=function(){var o=nav.classList.toggle('open');mb.textContent=o?'閉じる':'メニュー';mb.setAttribute('aria-expanded',o)};
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.textContent='メニュー';mb.setAttribute('aria-expanded','false')})});
/* ---------- reveal ---------- */
var rv=$$('.rv');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
})();