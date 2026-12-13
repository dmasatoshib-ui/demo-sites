(function(){
'use strict';
var d=document,b=d.body,intro=d.getElementById('intro');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var done=false,timer;
function endIntro(){if(done)return;done=true;clearTimeout(timer);intro.classList.add('is-done');b.classList.remove('is-intro');intro.setAttribute('aria-hidden','true');d.removeEventListener('keydown',onKey,true);setTimeout(function(){intro.style.display='none'},700)}
function onKey(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'||e.code==='Space'){e.preventDefault();endIntro()}}
timer=setTimeout(endIntro,reduce?1200:3300);
intro.addEventListener('click',endIntro);
d.getElementById('introSkip').addEventListener('click',function(e){e.stopPropagation();endIntro()});
d.addEventListener('keydown',onKey,true);
// drawer
var dr=d.getElementById('drawer'),mb=d.getElementById('menuBtn');
function setDr(o){dr.classList.toggle('is-open',o);dr.setAttribute('aria-hidden',String(!o));mb.setAttribute('aria-expanded',String(o))}
mb.addEventListener('click',function(){setDr(true)});
d.getElementById('drawerClose').addEventListener('click',function(){setDr(false)});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDr(false)})});
// catch
var data=window.CATCH||[],list=d.getElementById('catchList'),cnt=d.getElementById('catchCount');
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function render(f){
  var html='',n=0;
  data.forEach(function(day){
    var its=day.it.filter(function(i){return f==='all'||i[0].indexOf(f)>-1});
    if(!its.length)return;n++;
    html+='<article class="cc rv is-in"><p class="cc__h"><b>'+esc(day.d)+'</b><span>'+esc(day.t)+'</span></p><ul>'+its.map(function(i){return '<li><span class="bn">'+esc(i[0])+'</span><span class="rs">'+esc(i[1])+'</span>'+(i[2]?'<span class="sp">魚種：'+esc(i[2])+'</span>':'')+'</li>'}).join('')+'</ul>'+(day.c&&f==='all'?'<p class="cc__c">'+esc(day.c)+'</p>':'')+'</article>';
  });
  list.innerHTML=html;cnt.textContent=(f==='all'?'すべての釣りもの':f)+'：'+n+'日分の釣果（12/1〜12/13）';
}
render('all');
d.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){d.querySelectorAll('.chip').forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-pressed','false')});c.classList.add('is-on');c.setAttribute('aria-pressed','true');render(c.dataset.f)})});
// tabs
var tabs=[].slice.call(d.querySelectorAll('.tab'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',String(on));x.tabIndex=on?0:-1;d.getElementById(x.getAttribute('aria-controls')).hidden=!on});t.scrollIntoView({block:'nearest',inline:'nearest'})}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();var n=tabs[(i+k+tabs.length)%tabs.length];sel(n);n.focus()}})});
// copy
var cb=d.getElementById('copyBtn'),cm=d.getElementById('copyMsg'),addr=d.getElementById('mailAddr').textContent.trim();
function fallback(){var ta=d.createElement('textarea');ta.value=addr;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';b.appendChild(ta);ta.select();var ok=false;try{ok=d.execCommand('copy')}catch(e){}b.removeChild(ta);return ok}
cb.addEventListener('click',function(){
  var ok=function(){cm.textContent='メールアドレスをコピーしました：'+addr};
  if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,function(){fallback();ok()})}else{fallback();ok()}
});
// lightbox
var lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lc=d.getElementById('lbCap'),items=[],cur=0;
var srcs=[].slice.call(d.querySelectorAll('[data-lb]'));
srcs.forEach(function(el,i){items.push({s:'./img/'+el.dataset.lb,c:el.dataset.cap||''});el.addEventListener('click',function(){open(i)})});
function show(i){cur=(i+items.length)%items.length;li.src=items[cur].s;li.alt=items[cur].c;lc.textContent=items[cur].c+'（'+(cur+1)+' / '+items.length+'）'}
function open(i){show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');d.getElementById('lbClose').focus()}
function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true')}
d.getElementById('lbClose').addEventListener('click',close);
d.getElementById('lbPrev').addEventListener('click',function(){show(cur-1)});
d.getElementById('lbNext').addEventListener('click',function(){show(cur+1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
d.addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
// reveal
var rv=d.querySelectorAll('.sh,.panel,.ev,.ch__i,.rn__card,.fc figure,.ac__c,.tl li,.ct__c,.boatc');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});rv.forEach(function(e){e.classList.add('rv');io.observe(e)})}
})();