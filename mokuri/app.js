(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var NS='http://www.w3.org/2000/svg';
function el(tag,attrs,parent){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
/* 年輪（ゆらぎのある円）のパス */
function ringPath(cx,cy,r,seed,amp){var d='',n=96;for(var i=0;i<=n;i++){var t=i/n*Math.PI*2;
  var rr=r*(1+amp*Math.sin(3*t+seed)+amp*.6*Math.sin(7*t+seed*1.7)+amp*.3*Math.sin(13*t+seed*.4));
  var x=cx+rr*Math.cos(t),y=cy+rr*Math.sin(t)*.92;d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}return d+'Z'}

/* ---------- 最初の演出 ---------- */
var intro=$('#intro'),done=false,timers=[],raf=0;
function buildIntro(){
  var W=window.innerWidth;
  var top=$('#inTop'),bot=$('#inBot');
  var th=top.getBoundingClientRect().height||140,bh=bot.getBoundingClientRect().height||170;
  top.setAttribute('viewBox','0 0 '+W+' '+th);bot.setAttribute('viewBox','0 0 '+W+' '+bh);
  // 年輪：上辺の外側に芯を置き、弧だけが帯に現れる
  var cx=W*.5,cy=-th*.55,maxR=Math.sqrt(W*W/4+Math.pow(th*1.6,2)),gap=Math.max(9,Math.min(15,W/60)),k=0;
  for(var r=th*.62;r<maxR;r+=gap*(0.75+((k*37)%10)/16)){
    var p=el('path',{d:ringPath(cx+Math.sin(k)*6,cy+Math.cos(k*1.3)*4,r,k*1.31,0.012+(k%3)*0.004),'stroke-width':(k%4===0?1.6:0.9),opacity:(0.85-k*0.012).toFixed(2)},top);
    var L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;
    p.style.transition='stroke-dashoffset '+(1.3+k*0.03)+'s cubic-bezier(.4,0,.2,1) '+(k*0.035)+'s';k++;
  }
  // 湿原の川
  var y0=bh*.5,a=bh*.16,seg=Math.max(3,Math.round(W/170)),step=(W+80)/seg,d='M-40 '+(y0+a*.4);
  for(var i=0;i<seg;i++){var x1=-40+i*step,x2=x1+step,s=i%2?1:-1;d+=' C'+(x1+step*.45)+' '+(y0+s*a*1.3)+' '+(x2-step*.45)+' '+(y0-s*a*1.1)+' '+x2+' '+(y0+(i%2?-1:1)*a*.4)}
  var defs=el('defs',{},bot),g=el('linearGradient',{id:'rvg',x1:0,x2:1},defs);
  el('stop',{offset:0,'stop-color':'#b9c6cb'},g);el('stop',{offset:.5,'stop-color':'#8fa2ab'},g);el('stop',{offset:1,'stop-color':'#b3c1c6'},g);
  var water=el('path',{d:d,'class':'rv-water',stroke:'url(#rvg)','stroke-width':Math.max(14,bh*.13)},bot);
  var shine=el('path',{d:d,'class':'rv-water',stroke:'#f6f1e7','stroke-width':1.5,'stroke-dasharray':'2 10',opacity:.9},bot);
  var WL=water.getTotalLength();water.style.strokeDasharray=WL;water.style.strokeDashoffset=WL;water.style.transition='stroke-dashoffset 1.5s ease .1s';
  shine.style.opacity=0;shine.style.transition='opacity .8s ease 1.2s';
  // 葦（川の向こう岸と手前）
  var nR=Math.round(W/8);
  function reedRow(g,baseY,hMin,hVar,op,count,off){for(var j=0;j<count;j++){var rx=(j+.5)*(W/count)+(((j+off)*53)%9)-4,hh=hMin+(((j+off)*29)%10)/10*hVar,by=baseY+(((j+off)*17)%5);
    var bend=((j+off)%2)?1:-1;
    var path=el('path',{'class':'reed',d:'M'+rx.toFixed(1)+' '+by.toFixed(1)+' Q'+(rx+bend*3).toFixed(1)+' '+(by-hh*.55).toFixed(1)+' '+(rx+bend*7).toFixed(1)+' '+(by-hh).toFixed(1),'stroke-width':(1+((j+off)%3)*.35).toFixed(2),opacity:op},g);
    path.style.transformOrigin=rx.toFixed(1)+'px '+by.toFixed(1)+'px';path.style.transformBox='view-box';path.style.transform='scaleY(0)';path.style.transition='transform .9s cubic-bezier(.2,.8,.3,1) '+(0.2+((j+off)%17)*0.04)+'s';}}
  var reeds=el('g',{},bot);bot.insertBefore(reeds,water);
  reedRow(reeds,y0-a*.2,bh*.14,bh*.16,.5,nR,0);
  var reeds2=el('g',{},bot);reedRow(reeds2,bh-1,bh*.16,bh*.2,.75,Math.round(nR*.8),5);
  // カヌーのシルエット
  var c=el('g',{id:'inCanoe',opacity:0},bot);
  el('ellipse',{cx:0,cy:5,rx:30,ry:3.4,fill:'#f6f1e7',opacity:.75},c);
  el('path',{d:'M-28 0 Q0 11 28 0 Q0 5 -28 0Z',fill:'#6f4426'},c);
  el('path',{d:'M-5 -1 Q-4 -12 0 -13 Q4 -12 5 -1Z',fill:'#5a3a22'},c);
  el('circle',{cx:0,cy:-17,r:4,fill:'#5a3a22'},c);
  el('path',{d:'M-16 -16 L15 6',stroke:'#5a3a22','stroke-width':1.8,'stroke-linecap':'round'},c);
  el('path',{d:'M13 4 l5 4 l-2 2 z',fill:'#5a3a22'},c);
  return {water:water,shine:shine,canoe:c,top:top,reeds:[reeds,reeds2]};
}
var IN=null;
function moveCanoe(start){var t=Math.min(1,(performance.now()-start)/2500),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  var L=IN.water.getTotalLength(),pos=L*(0.06+0.62*e),p=IN.water.getPointAtLength(pos),q=IN.water.getPointAtLength(Math.min(L,pos+2));
  var ang=Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI;IN.canoe.setAttribute('transform','translate('+p.x.toFixed(1)+' '+(p.y-2).toFixed(1)+') rotate('+(ang*.6).toFixed(1)+')');
  IN.canoe.setAttribute('opacity',Math.min(1,t*5).toFixed(2));if(t<1&&!done)raf=requestAnimationFrame(function(){moveCanoe(start)})}
function finish(){if(done)return;done=true;timers.forEach(clearTimeout);cancelAnimationFrame(raf);intro.classList.add('hide');document.body.classList.remove('intro-on');reveal();onScroll();}
function openUp(){if(done)return;intro.classList.add('open');timers.push(setTimeout(finish,650));}
try{IN=buildIntro();}catch(err){IN=null}
requestAnimationFrame(function(){requestAnimationFrame(function(){
  intro.classList.add('go');
  if(IN){$$('path',IN.top).forEach(function(p){p.style.strokeDashoffset=0});IN.water.style.strokeDashoffset=0;IN.shine.style.opacity=.9;
   IN.reeds.forEach(function(g){$$('path',g).forEach(function(p){p.style.transform='scaleY(1)'})});[].forEach(function(p){p.style.transform='scaleY(1)'});var s=performance.now()+250;timers.push(setTimeout(function(){moveCanoe(performance.now())},250));}
})});
timers.push(setTimeout(openUp,2750));
$('#intro .skip').addEventListener('click',finish);
document.addEventListener('keydown',function(e){if(!done&&e.key==='Escape')finish()});
window.__introDone=function(){return done};

/* ---------- メニュー ---------- */
var mb=$('#menuBtn'),nav=$('#gnav');
mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false')});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');mb.setAttribute('aria-expanded','false')})});

/* ---------- 表示アニメーション ---------- */
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1}):null;
function reveal(){$$('.rv').forEach(function(e){io?io.observe(e):e.classList.add('in')})}

/* ---------- 年輪アイコン ---------- */
$$('.ring-ico').forEach(function(s){var n=+s.getAttribute('data-n')||1,svg=el('svg',{viewBox:'0 0 52 52'},s);
  for(var i=0;i<n;i++){el('path',{d:ringPath(26+(i%2?0.8:-0.5),26+(i%3?0.6:-0.4),21*(i+1)/n,i*1.7+n,0.03)},svg)}});

/* ---------- ヒーローの年輪線 ---------- */
function heroGrain(){var svg=$('#heroGrain'),box=svg.getBoundingClientRect(),w=box.width,h=box.height;if(!w)return;
  svg.setAttribute('viewBox','0 0 '+w+' '+h);while(svg.firstChild)svg.removeChild(svg.firstChild);
  [4,9,13].forEach(function(o,i){var rx=w/2-14+o,ry=h/2-14+o,d='',n=120;
    for(var k=0;k<=n;k++){var t=k/n*Math.PI*2,f=1+0.012*Math.sin(3*t+i)+0.008*Math.sin(5*t+i*2);d+=(k?'L':'M')+(w/2+rx*f*Math.cos(t)).toFixed(1)+' '+(h/2+ry*f*Math.sin(t)).toFixed(1)}
    el('path',{d:d+'Z',opacity:(0.9-i*0.25)},svg)})}
heroGrain();

/* ---------- 川の進み具合 ---------- */
var rsvg=$('#riverSvg'),rPath=null,rCanoe=null;
function buildRiver(){if(!rsvg)return;var b=rsvg.getBoundingClientRect(),h=b.height,w=b.width;if(!h||!w)return;
  rsvg.setAttribute('viewBox','0 0 '+w+' '+h);while(rsvg.firstChild)rsvg.removeChild(rsvg.firstChild);
  var d='M'+(w/2)+' 0',n=Math.max(4,Math.round(h/160)),st=h/n;
  for(var i=0;i<n;i++){var y1=i*st,s=i%2?1:-1;d+=' C'+(w/2+s*16)+' '+(y1+st*.35)+' '+(w/2-s*16)+' '+(y1+st*.65)+' '+(w/2)+' '+(y1+st)}
  el('path',{d:d,fill:'none',stroke:'#c3ced2','stroke-width':6,'stroke-linecap':'round'},rsvg);
  rPath=el('path',{d:d,fill:'none',stroke:'#7f939d','stroke-width':6,'stroke-linecap':'round'},rsvg);
  var L=rPath.getTotalLength();rPath.style.strokeDasharray=L;rPath.style.strokeDashoffset=L;
  rCanoe=el('g',{},rsvg);el('path',{d:'M0 -12 Q5 0 0 12 Q2 0 0 -12Z',fill:'#9c6439'},rCanoe);el('circle',{cx:1.2,cy:0,r:2.4,fill:'#6f4426'},rCanoe);}
function onScroll(){var sh=document.documentElement.scrollHeight-innerHeight,pr=sh>0?Math.min(1,Math.max(0,scrollY/sh)):0;
  document.documentElement.style.setProperty('--prog',(pr*100).toFixed(1)+'%');
  if(rPath){var L=rPath.getTotalLength();rPath.style.strokeDashoffset=L*(1-pr);var p=rPath.getPointAtLength(L*pr),q=rPath.getPointAtLength(Math.min(L,L*pr+2));
   rCanoe.setAttribute('transform','translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+(Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI-90).toFixed(1)+')')}
  var sp=$('.spbar');if(sp)sp.classList.toggle('show',scrollY>innerHeight*.6);}
buildRiver();window.addEventListener('scroll',onScroll,{passive:true});
var rz;window.addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){heroGrain();buildRiver();onScroll()},200)});

/* ---------- お知らせ ---------- */
$$('.nw-q').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')==='true'?'false':'true')})});

/* ---------- 営業カレンダー（2026年12月13日時点の公式カレンダー） ---------- */
var CAL=[{y:2026,m:12,off:[2,3,4,9,10,11,15,16,20,21,22,27,28,29,30,31]},{y:2027,m:1,off:[1,2,3,4,5,6,7,8,12,13,16,17,18,19,24,28]},{y:2027,m:2,off:[2,3,4,9,10,14,15,19,24,25]},{y:2027,m:3,off:[3,4,7,8,9,10,11,12,13,18,19,24,25,26,31]}];
var grid=$('#calGrid');
function setMonth(i){var M=CAL[i];if(!M)return false;
  $$('.mtabs button').forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});
  $('#calTitle').textContent=M.y+'年'+M.m+'月';grid.classList.remove('show');grid.innerHTML='';
  var first=new Date(M.y,M.m-1,1).getDay(),days=new Date(M.y,M.m,0).getDate(),now=new Date(),h='';
  for(var p=0;p<first;p++)h+='<span class="pad"></span>';
  for(var d=1;d<=days;d++){var off=M.off.indexOf(d)>=0,td=(now.getFullYear()===M.y&&now.getMonth()+1===M.m&&now.getDate()===d);
    h+='<span class="'+(off?'off':'open')+(td?' today':'')+'" style="transition-delay:'+(d*12)+'ms">'+d+(off?'<small>休業</small>':'')+'</span>'}
  grid.innerHTML=h;void grid.offsetWidth;requestAnimationFrame(function(){grid.classList.add('show')});
  $('#calSum').textContent=M.m+'月の営業日 '+(days-M.off.length)+'日 ／ 休業日 '+M.off.length+'日';
  return M.m+'月:'+(days-M.off.length);}
$$('.mtabs button').forEach(function(b){b.addEventListener('click',function(){setMonth(+b.getAttribute('data-m'))})});
setMonth(0);window.__setMonth=setMonth;

/* ---------- カヌーのコース ---------- */
var cp=$('#coursePath'),cc=$('#courseCanoe'),cRaf=0;
(function(){var g=$('#courseReeds');for(var i=0;i<46;i++){var x=10+((i*97)%500),y=20+((i*61)%320),h=8+(i%5)*3;
  if((x>30&&x<210&&y>20&&y<95)||(x>285&&x<490&&y>92&&y<132)||(x>260&&x<490&&y>305&&y<350)||(x>20&&x<60&&y>55&&y<85))continue;el('path',{d:'M'+x+' '+y+' q'+((i%2)?3:-3)+' '+(-h/2)+' '+((i%2)?5:-4)+' '+(-h)},g)}})();
function placeCanoe(t){var L=cp.getTotalLength(),p=cp.getPointAtLength(L*t),q=cp.getPointAtLength(Math.min(L,L*t+2));
  cc.setAttribute('transform','translate('+p.x.toFixed(1)+' '+(p.y-3).toFixed(1)+') rotate('+(Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI).toFixed(1)+')')}
function playCourse(){cancelAnimationFrame(cRaf);var s=performance.now();(function f(){var t=Math.min(1,(performance.now()-s)/4200);placeCanoe(t*t*(3-2*t));if(t<1)cRaf=requestAnimationFrame(f)})();return true}
placeCanoe(0);$('#coursePlay').addEventListener('click',playCourse);window.__playCourse=playCourse;
if(io){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&done){playCourse();co.disconnect()}})},{threshold:.5});co.observe($('#courseSvg'))}

/* ---------- ツアー絞り込み ---------- */
function setTour(t){var n=0;$$('.tfilter button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-t')===t)});
  $$('#tourList li').forEach(function(li){var ok=t==='all'||li.getAttribute('data-t').split(' ').indexOf(t)>=0;li.classList.toggle('out',!ok);li.classList.remove('pop');if(ok){void li.offsetWidth;li.classList.add('pop');n++}});
  $('#tourCnt').textContent=n+'件のツアーを表示中（宿泊者に限る・要予約）';return n}
$$('.tfilter button').forEach(function(b){b.addEventListener('click',function(){setTour(b.getAttribute('data-t'))})});
setTour('all');window.__setTour=setTour;

/* ---------- 料金タブ・目安計算 ---------- */
function setFee(f){var ok=false;$$('.ftabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-f')===f)});
  $$('.fpanel').forEach(function(p){var on=p.getAttribute('data-f')===f;p.hidden=!on;if(on)ok=true});return ok&&f}
$$('.ftabs button').forEach(function(b){b.addEventListener('click',function(){setFee(b.getAttribute('data-f'))})});
window.__setFee=setFee;
function yen(n){return n.toLocaleString('ja-JP')}
function calc(){var plan=+$('#cPlan').value,ni=+$('#cNight').value,pe=+$('#cPeople').value,heat=$('#cHeat').checked?400:0;
  var per=plan+100+heat,total=per*ni*pe;$('#cTotal').textContent=yen(total);
  $('#cBreak').textContent='（'+yen(plan)+'円＋宿泊税100円'+(heat?'＋暖房料400円':'')+'）× '+ni+'泊 × '+pe+'名';return total}
['#cPlan','#cNight','#cPeople','#cHeat'].forEach(function(s){$(s).addEventListener('change',calc)});calc();window.__calc=calc;

/* ---------- ギャラリー ---------- */
function setFilter(g){var n=0;$$('.gfilter button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-g')===g)});
  $$('#ggrid li').forEach(function(li){var ok=g==='all'||li.getAttribute('data-g')===g;li.classList.toggle('out',!ok);li.classList.remove('pop');if(ok){void li.offsetWidth;li.classList.add('pop');n++}});
  $('#gCnt').textContent=n+'枚の写真（タップで拡大）';return n}
$$('.gfilter button').forEach(function(b){b.addEventListener('click',function(){setFilter(b.getAttribute('data-g'))})});
setFilter('all');window.__setFilter=setFilter;
var lb=$('#lb'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),list=[],idx=0,lastFocus=null;
function show(i){idx=(i+list.length)%list.length;var it=list[idx];lbImg.src=it.src;lbImg.alt=it.cap;lbCap.textContent=it.cap+(list.length>1?'（'+(idx+1)+' / '+list.length+'）':'');
  lbImg.style.animation='none';void lbImg.offsetWidth;lbImg.style.animation=''}
function openLb(items,i){list=items;lastFocus=document.activeElement;lb.hidden=false;document.body.style.overflow='hidden';show(i);$('.lb-x').focus()}
function closeLb(){lb.hidden=true;document.body.style.overflow='';if(lastFocus)lastFocus.focus()}
$$('#ggrid li button').forEach(function(b){b.addEventListener('click',function(){
  var vis=$$('#ggrid li:not(.out)').map(function(li){return {src:li.querySelector('img').getAttribute('src'),cap:li.querySelector('span').textContent}});
  var me=b.parentNode.querySelector('span').textContent,i=0;vis.forEach(function(v,k){if(v.cap===me)i=k});openLb(vis,i)})});
$('#spaBtn').addEventListener('click',function(){openLb([{src:'img/spamap.jpg',cap:'木理 温泉マップ（公式サイト掲載の地図）'}],0)});
$('.lb-x').addEventListener('click',closeLb);$('.lb-p').addEventListener('click',function(){show(idx-1)});$('.lb-n').addEventListener('click',function(){show(idx+1)});
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)show(idx+(dx<0?1:-1));tx=null});

/* ---------- ご予約・お問い合わせ ---------- */
function setCtab(c){$$('.ctabs button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-c')===c)});
  $$('.cpanel').forEach(function(p){p.hidden=p.getAttribute('data-c')!==c});return c}
$$('.ctabs button').forEach(function(b){b.addEventListener('click',function(){setCtab(b.getAttribute('data-c'))})});
window.__setCtab=setCtab;
var P=[{s:'【予約】民宿木理 宿泊のご予約',b:'「予約」\n宿泊日：\nお名前：\n人数：\n食事の有無（1泊2食／夕食のみ／朝食のみ／素泊り）：\n携帯の番号：\nカヌー・ツアーのご希望：\n'},
       {s:'【問い合わせ】民宿木理 へのお問い合わせ',b:'「問い合わせ」\nお名前：\n宿泊予定日：\n人数：\n携帯の番号：\nお問い合わせ内容：\n'},
       {s:'【キャンセル】民宿木理 予約の取り消し',b:'「キャンセル」\n宿泊日：\nお名前：\n人数：\n携帯の番号：\n※当日のキャンセルはお電話でお願いいたします。\n'}];
function mailHref(){var i=+$('#purpose').value;return 'mailto:mokuri@palette.plala.or.jp?subject='+encodeURIComponent(P[i].s)+'&body='+encodeURIComponent(P[i].b)}
function purpose(i){if(i!=null)$('#purpose').value=String(i);var k=+$('#purpose').value;$('#subjTxt').textContent=P[k].s;$('#mailBtn').setAttribute('href',mailHref());return P[k].s}
$('#purpose').addEventListener('change',function(){purpose()});purpose();
window.__purpose=purpose;window.__mailHref=mailHref;
$$('a[data-mail]').forEach(function(a){a.addEventListener('click',function(){setCtab('mail')})});
})();
