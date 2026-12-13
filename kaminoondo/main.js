(function(){
'use strict';
var d=document,b=d.body,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/* intro */
var intro=$('#intro'),ended=false;
function endIntro(){if(ended)return;ended=true;clearTimeout(window.__introTimer);intro.classList.add('is-out');b.classList.remove('is-intro');
  setTimeout(function(){intro.classList.add('is-gone');intro.setAttribute('aria-hidden','true')},rm?0:780);}
window.__endIntro=endIntro;
if(rm){endIntro()}else{window.__introTimer=setTimeout(endIntro,2700)}
$('#skip').addEventListener('click',endIntro);
/* header */
var hd=$('#hd'),fab=$('#fab');
function onScroll(){var y=window.scrollY;hd.classList.toggle('is-scrolled',y>8);fab.classList.toggle('is-on',y>window.innerHeight*.55)}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
/* drawer */
var burger=$('#burger'),drawer=$('#drawer');
function setDrawer(o){drawer.classList.toggle('is-open',o);burger.setAttribute('aria-expanded',o?'true':'false');burger.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');b.style.overflow=o?'hidden':''}
burger.addEventListener('click',function(){setDrawer(!drawer.classList.contains('is-open'))});
$$('a',drawer).forEach(function(a){a.addEventListener('click',function(){setDrawer(false)})});
/* reveal */
if('IntersectionObserver' in window&&!rm){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.05});$$('.rv').forEach(function(el){io.observe(el)})}else{$$('.rv').forEach(function(el){el.classList.add('is-in')})}
/* generic segmented tabs */
function tabset(btns,attr,prefix){btns.forEach(function(bt){bt.addEventListener('click',function(){btns.forEach(function(x){var on=x===bt;x.setAttribute('aria-selected',on?'true':'false');var p=d.getElementById(prefix+x.dataset[attr]);if(p)p.hidden=!on})})})}
tabset($$('.tab'),'tab','p-');
tabset($$('[data-cls]'),'cls','cl-');
tabset($$('[data-acc]'),'acc','ap-');
/* calendar */
var CAL={'2026-12':{y:2026,m:12,off:[6,13,20,27,28,29,30,31],ev:[15,16,17,18,19,21,22,23,24,25,26],img:'img/cal-2026-12.jpg',evName:'蔵出しセール'},
 '2027-01':{y:2027,m:1,off:[1,2,3,10,17,24,31],ev:[4,5,6,7,8,9,11,12,13,14,15,16,18,19,20,21,22,23,28,29,30],img:'img/cal-2027-01.jpg',evName:'新春初売りセール／王朝継ぎ紙展'}};
var cur='2026-12',grid=$('#calGrid');
function drawCal(k){cur=k;var c=CAL[k],first=new Date(c.y,c.m-1,1).getDay(),n=new Date(c.y,c.m,0).getDate(),h='',i,t=new Date(),kk=0;
 ['日','月','火','水','木','金','土'].forEach(function(w){h+='<span class="w">'+w+'</span>'});
 for(i=0;i<first;i++)h+='<span class="d e" aria-hidden="true"></span>';
 for(i=1;i<=n;i++){var off=c.off.indexOf(i)>-1,ev=c.ev.indexOf(i)>-1,td=t.getFullYear()===c.y&&t.getMonth()+1===c.m&&t.getDate()===i;
  h+='<span class="d'+(off?' off':'')+(ev&&!off?' ev':'')+(td?' today':'')+'" style="--k:'+(kk++)+'" title="'+c.m+'月'+i+'日'+(off?' 定休日':(ev?' '+c.evName:''))+'">'+i+'</span>'}
 grid.innerHTML=h;}
$$('[data-cal]').forEach(function(bt){bt.addEventListener('click',function(){$$('[data-cal]').forEach(function(x){x.setAttribute('aria-selected',x===bt?'true':'false')});drawCal(bt.dataset.cal)})});
drawCal('2026-12');
/* lightbox */
var lb=$('#lb'),lbImg=$('#lbImg'),lbT=$('#lbTitle'),lbC=$('#lbCap'),list=[],idx=0,lastFocus=null;
function items(g){return $$('[data-lb][data-group="'+g+'"]').filter(function(el){return el.offsetParent!==null||g==='cal'})}
function show(i){idx=(i+list.length)%list.length;var el=list[idx];lbImg.src=el.dataset.lb;lbImg.alt=el.dataset.title||'';lbT.textContent=el.dataset.title||'';lbC.textContent=el.dataset.cap||'';var multi=list.length>1;$('#lbPrev').hidden=!multi;$('#lbNext').hidden=!multi;}
function openLb(el){lastFocus=el;list=el.dataset.group?items(el.dataset.group):[el];if(list.indexOf(el)<0)list=[el];show(list.indexOf(el));lb.hidden=false;b.style.overflow='hidden';$('#lbClose').focus({preventScroll:true})}
function closeLb(){lb.hidden=true;b.style.overflow='';if(lastFocus)lastFocus.focus({preventScroll:true})}
d.addEventListener('click',function(e){var el=e.target.closest('[data-lb]');if(el){e.preventDefault();openLb(el)}});
$('#calImg').addEventListener('click',function(){var c=CAL[cur];var tmp=d.createElement('button');tmp.dataset.lb=c.img;tmp.dataset.title=c.y+'年'+c.m+'月 営業カレンダー';tmp.dataset.cap='公式の営業カレンダー画像';lastFocus=$('#calImg');list=[tmp];show(0);lb.hidden=false;b.style.overflow='hidden';$('#lbClose').focus({preventScroll:true})});
$('#lbClose').addEventListener('click',closeLb);$('#lbBg').addEventListener('click',closeLb);
$('#lbPrev').addEventListener('click',function(){show(idx-1)});$('#lbNext').addEventListener('click',function(){show(idx+1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50&&list.length>1)show(idx+(dx<0?1:-1));sx=null});
d.addEventListener('keydown',function(e){
 if(e.key==='Escape'){if(!ended){endIntro();return}if(!lb.hidden){closeLb();return}if(drawer.classList.contains('is-open'))setDrawer(false)}
 if(!lb.hidden){if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)}
});
})();
