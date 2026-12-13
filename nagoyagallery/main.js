(function(){
'use strict';
var d=document,body=d.body,intro=d.getElementById('intro');
var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var done=false,timer;
function finish(){if(done)return;done=true;clearTimeout(timer);intro.classList.add('is-done');body.classList.remove('is-intro');intro.setAttribute('aria-hidden','true');d.removeEventListener('keydown',onKey,true);}
function onKey(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.code==='Space'){e.preventDefault();finish();}}
timer=setTimeout(finish,reduce?300:3000);
intro.addEventListener('click',finish);
d.addEventListener('keydown',onKey,true);

// today status (JST)
function jstNow(){var n=new Date();return new Date(n.getTime()+(n.getTimezoneOffset()+540)*60000);}
var now=jstNow(),dow=now.getDay(),mins=now.getHours()*60+now.getMinutes();
var HOL=['2026-12-23','2027-01-01','2027-01-11','2027-02-11','2027-02-23'];
var ymd=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
var tt=d.getElementById('todayTxt'),tb=d.getElementById('today');
if(tt){var o=null;
  if(dow===0||HOL.indexOf(ymd)>=0){tt.textContent='本日は休廊日です（日・祝休廊）';}
  else{o=dow===6?[720,1020,'12:00-17:00']:[660,1080,'11:00-18:00'];
    if(mins>=o[0]&&mins<o[1]){tt.textContent='本日 '+o[2]+' 開廊予定　※臨時休廊はお知らせをご確認ください';tb.classList.add('is-open');}
    else if(mins<o[0]){tt.textContent='本日の開廊時間 '+o[2];}
    else{tt.textContent='本日の開廊時間は終了しました（'+o[2]+'）';}}
}
d.querySelectorAll('.htable tr[data-d]').forEach(function(tr){if(tr.getAttribute('data-d').split(',').indexOf(String(dow))>=0)tr.classList.add('is-today');});
// exhibition badges
d.querySelectorAll('[data-start]').forEach(function(el){var b=el.querySelector('[data-badge]');if(!b)return;var s=el.getAttribute('data-start'),e=el.getAttribute('data-end');
  if(ymd<s){b.textContent='開催予定';b.classList.add('is-next');}else if(ymd<=e){b.textContent='開催中';b.classList.add('is-now');}else{b.textContent='会期終了';b.classList.add('is-past');}});

// header menu
var mb=d.getElementById('menuBtn'),dr=d.getElementById('drawer');
function setMenu(open){mb.setAttribute('aria-expanded',open?'true':'false');mb.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');dr.classList.toggle('is-open',open);dr.setAttribute('aria-hidden',open?'false':'true');}
mb.addEventListener('click',function(){setMenu(mb.getAttribute('aria-expanded')!=='true');});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});

// tabs
var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on;});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){var k=e.key,j=null;if(k==='ArrowRight')j=(i+1)%tabs.length;if(k==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();tabs[j].focus();sel(tabs[j]);}});});

// filter
var chips=[].slice.call(d.querySelectorAll('.chip')),items=[].slice.call(d.querySelectorAll('#gal li')),empty=d.getElementById('galEmpty');
chips.forEach(function(c){c.addEventListener('click',function(){var f=c.getAttribute('data-f');chips.forEach(function(x){x.setAttribute('aria-pressed',x===c?'true':'false');});var n=0;items.forEach(function(li){var show=f==='all'||li.getAttribute('data-cat')===f;li.classList.toggle('is-hide',!show);if(show)n++;});empty.hidden=n>0;});});

// lightbox
var data=JSON.parse(d.getElementById('lbData').textContent),lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lc=d.getElementById('lbCap'),ls=d.getElementById('lbSub'),ln=d.getElementById('lbCount');
var list=data,idx=0,last=null;
function visibleList(){return items.filter(function(x){return !x.classList.contains('is-hide');}).map(function(x){return +x.querySelector('button').getAttribute('data-i');});}
var vis=[];
function render(){var it=list[idx];li.src=it.src;li.alt=it.cap;lc.textContent=it.cap;ls.textContent=it.sub;ln.textContent=list.length>1?(idx+1)+' / '+list.length:'';lb.classList.toggle('is-single',list.length<2);}
function open(l,i,from){list=l;idx=i;last=from;render();lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');body.style.overflow='hidden';d.getElementById('lbClose').focus({preventScroll:true});}
function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');body.style.overflow='';if(last)last.focus({preventScroll:true});}
function step(n){idx=(idx+n+list.length)%list.length;render();}
d.querySelectorAll('#gal button').forEach(function(b){b.addEventListener('click',function(){vis=visibleList();var all=vis.map(function(i){return data[i];});open(all,vis.indexOf(+b.getAttribute('data-i')),b);});});
d.querySelectorAll('.now__zoom').forEach(function(b){b.addEventListener('click',function(){open([{src:b.getAttribute('data-src'),cap:b.getAttribute('data-cap'),sub:b.getAttribute('data-sub')}],0,b);});});
d.getElementById('lbClose').addEventListener('click',close);
d.getElementById('lbPrev').addEventListener('click',function(){step(-1);});
d.getElementById('lbNext').addEventListener('click',function(){step(1);});
lb.addEventListener('click',function(e){if(e.target===lb)close();});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)step(dx<0?1:-1);sx=null;});

// copy
var cb=d.getElementById('copyBtn'),cm=d.getElementById('copyMsg'),addr='nagoya@nagoyagallery.co.jp';
cb.addEventListener('click',function(){function ok(){cm.textContent='コピーしました';setTimeout(function(){cm.textContent='';},2600);}
  function fb(){var t=d.createElement('textarea');t.value=addr;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';d.body.appendChild(t);t.select();try{d.execCommand('copy');ok();}catch(e){cm.textContent=addr;}d.body.removeChild(t);}
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,fb);}else fb();});

// reveal
var rv=d.querySelectorAll('.sec__head,.now__card,.sch__list,.arc,.gal li,.about__grid > div,.hours__grid > *,.access__grid > *,.cbox');
if('IntersectionObserver' in window&&!reduce){rv.forEach(function(e){e.classList.add('rv');});var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('is-in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){io.observe(e);});}
})();
