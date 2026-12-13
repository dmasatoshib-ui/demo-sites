(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var t0=performance.now();
var body=document.body,intro=document.getElementById('intro');
// build rays & segments
(function(){
  var rays=document.querySelector('.rays-in'),segs=document.querySelector('.segs');
  if(rays){for(var i=0;i<16;i++){var p=document.createElementNS(NS,'path');p.setAttribute('d','M146 30 L150 6 L154 30 Z');p.setAttribute('transform','rotate('+(i*22.5)+' 150 150) translate(0 6)');if(i%2)p.setAttribute('d','M147.5 40 L150 22 L152.5 40 Z');rays.appendChild(p);}}
  if(segs){var n=10,r=80,gap=0;for(var k=0;k<n;k++){var a1=(k/n)*Math.PI*2-Math.PI/2,a2=((k+1)/n)*Math.PI*2-Math.PI/2;var x1=150+r*Math.cos(a1),y1=150+r*Math.sin(a1),x2=150+r*Math.cos(a2),y2=150+r*Math.sin(a2);var am=(a1+a2)/2;var cx=150+r*0.32*Math.cos(am),cy=150+r*0.32*Math.sin(am);
    var p2=document.createElementNS(NS,'path');p2.setAttribute('d','M'+(150+12*Math.cos(am)).toFixed(1)+' '+(150+12*Math.sin(am)).toFixed(1)+' L'+x1.toFixed(1)+' '+y1.toFixed(1)+' A'+r+' '+r+' 0 0 1 '+x2.toFixed(1)+' '+y2.toFixed(1)+' Z');p2.style.animationDelay=(0.45+k*0.065).toFixed(3)+'s';segs.appendChild(p2);}}
})();
var done=false,timer;
function finish(){
  if(done)return;done=true;clearTimeout(timer);
  window.__introMs=Math.round(performance.now()-t0);
  intro.classList.add('out');body.classList.remove('is-intro');
  window.__introDone=true;
  setTimeout(function(){intro.classList.add('gone');},500);
  document.removeEventListener('keydown',onKey);
}
function onKey(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'){e.preventDefault();finish();}}
document.getElementById('skip').addEventListener('click',finish);
document.addEventListener('keydown',onKey);
timer=setTimeout(finish,3000);

// header / fixed bar
var fbar=document.querySelector('.fbar');
function onScroll(){var y=window.scrollY;if(fbar)fbar.classList.toggle('show',y>260);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

// burger
var burger=document.getElementById('burger'),spnav=document.getElementById('spnav');
function setNav(o){spnav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o?'true':'false');burger.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');document.documentElement.style.overflow=o?'hidden':'';}
burger.addEventListener('click',function(){setNav(!spnav.classList.contains('open'));});
spnav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setNav(false);});});

// calendar
var CAL=[
 {n:'爽やか<br>みかん',c:'c-lime',m:[10]},
 {n:'みかん',c:'c-orange',m:[11,12,1]},
 {n:'ネーブル',c:'c-deep',m:[1,2,3]},
 {n:'はっさく',c:'c-yellow',m:[1,2,3]},
 {n:'木成り<br>ネーブル',c:'c-deep',m:[3,4]},
 {n:'レモン',c:'c-lime',m:[11,12,1]},
 {n:'スモモ',c:'c-red',m:[6]},
 {n:'桃',c:'c-pink',m:[6,7,8]}
];
var cal=document.getElementById('cal');
if(cal){
  var cur=new Date().getMonth()+1;var h='<div class="mh" aria-hidden="true"></div>';
  for(var m=1;m<=12;m++)h+='<div class="mh'+(m===cur?' cur':'')+'" role="columnheader">'+m+'</div>';
  CAL.forEach(function(r,ri){
    h+='<div class="rn" role="rowheader"><i class="'+r.c+'"></i>'+r.n+'</div>';
    for(var m=1;m<=12;m++){var on=r.m.indexOf(m)>-1;var prev=r.m.indexOf(m===1?12:m-1)>-1,next=r.m.indexOf(m===12?1:m+1)>-1;
      h+='<div class="cell'+(m===cur?' cur':'')+'" role="cell" aria-label="'+r.n.replace('<br>','')+' '+m+'月'+(on?' 出荷':'')+'">'+(on?'<span class="bar '+r.c+(prev&&m!==1?'':' s')+(next&&m!==12?'':' e')+'" style="transition-delay:'+(ri*0.06+m*0.02).toFixed(2)+'s"></span>':'')+'</div>';}
  });
  cal.innerHTML=h;
}

// reveal
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:0.05}):null;
document.querySelectorAll('.reveal').forEach(function(el){if(io)io.observe(el);else el.classList.add('in');});

// tabs
var tabs=[].slice.call(document.querySelectorAll('.t-tabs [role=tab]'));
function selTab(btn,focus){tabs.forEach(function(b){var on=b===btn;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;var p=document.getElementById(b.getAttribute('aria-controls'));p.classList.toggle('on',on);p.hidden=!on;});if(focus)btn.focus();}
tabs.forEach(function(b,i){b.addEventListener('click',function(){selTab(b);});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var j=(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selTab(tabs[j],true);}});});
selTab(document.getElementById('tab-mikan'));

// gallery filter
var gItems=[].slice.call(document.querySelectorAll('.g-item'));
document.querySelectorAll('.g-filter button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;document.querySelectorAll('.g-filter button').forEach(function(x){x.classList.toggle('on',x===b);});gItems.forEach(function(g){var show=f==='all'||g.dataset.cat===f;g.classList.toggle('hidef',!show);if(show)g.classList.add('in');});});});

// lightbox
var lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap'),list=[],idx=0,lastFocus=null;
function visibleList(src){
  var gal=gItems.filter(function(g){return !g.classList.contains('hidef');}).map(function(g){var im=g.querySelector('img');return {s:im.getAttribute('src'),c:g.querySelector('figcaption').textContent,a:im.alt};});
  if(src&&src.closest&&src.closest('.g-item'))return gal;
  return [].slice.call(document.querySelectorAll('img.zoomable')).filter(function(im){return im.offsetParent!==null;}).map(function(im){return {s:im.getAttribute('src'),c:im.dataset.cap||im.alt,a:im.alt};});
}
function show(){var it=list[idx];lbImg.src=it.s;lbImg.alt=it.a;lbCap.textContent=it.c;}
function open(el){list=visibleList(el);var s=el.getAttribute('src');idx=Math.max(0,list.findIndex(function(x){return x.s===s;}));show();lastFocus=document.activeElement;lb.hidden=false;document.documentElement.style.overflow='hidden';lb.querySelector('.lb-close').focus();}
function close(){lb.hidden=true;document.documentElement.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus();}
document.addEventListener('click',function(e){var t=e.target;if(t.matches&&t.matches('img.zoomable')){open(t);return;}var g=t.closest&&t.closest('.g-item');if(g){open(g.querySelector('img'));}});
lb.querySelector('.lb-close').addEventListener('click',close);
lb.querySelector('.lb-next').addEventListener('click',function(){idx=(idx+1)%list.length;show();});
lb.querySelector('.lb-prev').addEventListener('click',function(){idx=(idx-1+list.length)%list.length;show();});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')lb.querySelector('.lb-next').click();else if(e.key==='ArrowLeft')lb.querySelector('.lb-prev').click();});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)(dx<0?lb.querySelector('.lb-next'):lb.querySelector('.lb-prev')).click();sx=null;});

// order template
var tpl=document.getElementById('tpl'),msg=document.getElementById('tplMsg'),mail=document.getElementById('mailOrder');
if(mail&&tpl)mail.href='mailto:ueyama5@orion.ocn.ne.jp?subject='+encodeURIComponent('ご注文')+'&body='+encodeURIComponent(tpl.textContent);
document.getElementById('copyTpl').addEventListener('click',function(){
  var txt=tpl.textContent;function ok(){msg.textContent='コピーしました。メール本文に貼り付けてご記入ください。';}
  function fb(){var ta=document.createElement('textarea');ta.value=txt;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');ok();}catch(e){msg.textContent='長押しで選択してコピーしてください。';}document.body.removeChild(ta);}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(txt).then(ok,fb);}else fb();
});
})();
