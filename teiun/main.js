(function(){
var body=document.body, intro=document.getElementById('intro'), done=false;
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.__introDone=function(){return done};
function finish(){ if(done) return; done=true; body.classList.remove('is-intro'); body.classList.add('i-done'); }
function leave(fast){ if(done||!intro) return; if(fast){finish();return;} intro.classList.add('out'); setTimeout(finish,650); }
if(reduce||!intro){ finish(); } else {
  var t=setTimeout(function(){leave(false)},4200);
  var sl=intro.querySelector('.i-seal'); sl.addEventListener('animationend',function(){clearTimeout(t);t=setTimeout(function(){leave(false)},150)});
  intro.querySelector('.skip').addEventListener('click',function(){clearTimeout(t);leave(true)});
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!done){clearTimeout(t);leave(true)} });
}
// メニュー
var menu=document.querySelector('.menu'), nav=document.getElementById('gnav');
menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
// フェードイン
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
document.querySelectorAll('.fx').forEach(function(el){io.observe(el)});
// タブ
function bindTabs(list){
  var tabs=list.querySelectorAll('.tab');
  tabs.forEach(function(tb){tb.addEventListener('click',function(){
    tabs.forEach(function(x){x.classList.remove('on');x.setAttribute('aria-selected','false');var p=document.getElementById(x.getAttribute('aria-controls'));if(p){p.classList.remove('on');p.hidden=true}});
    tb.classList.add('on');tb.setAttribute('aria-selected','true');var p=document.getElementById(tb.getAttribute('aria-controls'));if(p){p.hidden=false;p.classList.add('on')}
  })});
}
document.querySelectorAll('.tabs:not(#monthTabs)').forEach(bindTabs);
// 稽古日程（2026年11月24日更新の指導日程表より）
var M=[
 {y:2026,m:11,c:[9,16,30],a:[10,24],b:[12,15,19,26,29],x:[2],s:[],n:['11/2（月）は中止です。']},
 {y:2026,m:12,c:[7,14,21],a:[8,22],b:[6,9,17,24],x:[3,10,20],s:[25,26,27],n:['12/3・12/10（木）、12/20（日）は中止です。12/9（水）も指導日です。','12/25・26・27は予約制の子供の部書初めです（予約票を配布中）。']},
 {y:2027,m:1,c:[11,15,18],a:[12,26],b:[7,10,14,17,21,24],x:[],s:[5],n:['日曜日は12月分の代講として3回開講します。','1/15（金）午後2時半〜7時は子供の部を開講します（月曜代講）。','1/5は予約制の子供の部書初めです。']},
 {y:2027,m:2,c:[1,8,15],a:[9,16],b:[4,14,18,21,25],x:[11],s:[],n:['2/11（木・祝）は中止です。']}
];
var WD=['日','月','火','水','木','金','土'];
var mt=document.getElementById('monthTabs'), cal=document.getElementById('cal');
function render(i){
  var d=M[i], first=new Date(d.y,d.m-1,1).getDay(), days=new Date(d.y,d.m,0).getDate();
  var h='<p class="cal-h"><b>'+d.m+'月</b><span>'+d.y+'年</span></p><div class="cal-grid" role="grid">';
  WD.forEach(function(w,k){h+='<div class="wd'+(k===0?' sun':'')+'">'+w+'</div>'});
  for(var k=0;k<first;k++)h+='<div class="e"></div>';
  for(var n=1;n<=days;n++){
    var cls='',lab='';
    if(d.x.indexOf(n)>-1){cls='d-x';lab='中止'} else if(d.s.indexOf(n)>-1){cls='d-s';lab='子供の部書初め（予約制）'} else if(d.b.indexOf(n)>-1){cls='d-b';lab='子供の部・大人の部'} else if(d.c.indexOf(n)>-1){cls='d-c';lab='子供の部'} else if(d.a.indexOf(n)>-1){cls='d-a';lab='大人の部'}
    h+='<div'+(lab?' aria-label="'+d.m+'月'+n+'日 '+lab+'"':'')+'><span class="d '+cls+'"><span>'+n+'</span></span></div>';
  }
  var rest=(first+days)%7; if(rest)for(k=rest;k<7;k++)h+='<div class="e"></div>';
  h+='</div><ul class="cal-note">'+d.n.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>';
  cal.innerHTML=h;
  mt.querySelectorAll('.tab').forEach(function(t,k){t.classList.toggle('on',k===i);t.setAttribute('aria-selected',k===i)});
}
M.forEach(function(d,i){var b=document.createElement('button');b.className='tab';b.type='button';b.setAttribute('role','tab');b.id='m'+d.m;b.textContent=d.m+'月';b.addEventListener('click',function(){cal.classList.remove('flip');void cal.offsetWidth;cal.classList.add('flip');render(i)});mt.appendChild(b)});
var now=new Date(), start=0; M.forEach(function(d,i){if(now.getFullYear()===d.y&&now.getMonth()+1===d.m)start=i});
render(start);
// ライトボックス
var lb=document.getElementById('lb'), li=document.getElementById('lbImg'), lc=document.getElementById('lbCap'), last=null;
document.addEventListener('click',function(e){var z=e.target.closest('.zoom');if(!z)return;last=z;li.src=z.dataset.src;li.alt=z.dataset.cap||'';lc.textContent=z.dataset.cap||'';lb.classList.add('on');document.documentElement.style.overflow='hidden';lb.querySelector('.lb-close').focus()});
function closeLb(){if(!lb.classList.contains('on'))return;lb.classList.remove('on');document.documentElement.style.overflow='';if(last)last.focus({preventScroll:true})}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-close'))closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb()});
// 上へ
var tt=document.querySelector('.totop');
window.addEventListener('scroll',function(){tt.classList.toggle('show',window.scrollY>600)},{passive:true});
})();