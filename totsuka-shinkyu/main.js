(function(){
  'use strict';
  var body=document.body, intro=document.getElementById('intro');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finished=false;
  function endIntro(){
    if(finished)return; finished=true;
    intro.classList.add('is-done'); intro.setAttribute('aria-hidden','true');
    body.classList.remove('is-intro');
    document.removeEventListener('keydown',onKey,true);
    setTimeout(function(){intro.style.display='none';},700);
  }
  function onKey(e){ if(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar'){ e.preventDefault(); endIntro(); } }
  document.addEventListener('keydown',onKey,true);
  intro.addEventListener('click',endIntro);
  intro.addEventListener('touchend',function(e){e.preventDefault();endIntro();},{passive:false});
  setTimeout(endIntro, reduce?350:3000);

  /* ---- JST date ---- */
  function jstNow(){ var d=new Date(Date.now()+9*3600*1000); return {y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate(),w:d.getUTCDay(),h:d.getUTCHours(),mi:d.getUTCMinutes()}; }
  var WD=['日','月','火','水','木','金','土'];
  function key(y,m,d){return y*10000+m*100+d;}
  var BREAK_FROM=key(2026,12,24), BREAK_TO=key(2027,1,4);
  function dayState(y,m,d){
    var k=key(y,m,d), w=new Date(Date.UTC(y,m-1,d)).getUTCDay();
    if(k>=BREAK_FROM&&k<=BREAK_TO) return 'break';
    if(w===1||w===4) return 'off';
    return 'open';
  }
  var t=jstNow(), st=dayState(t.y,t.m,t.d);
  var tb=document.getElementById('today'), ts=document.getElementById('todayStatus'), tn=document.getElementById('todayNote');
  document.getElementById('todayDate').textContent=t.y+'年'+t.m+'月'+t.d+'日（'+WD[t.w]+'）';
  var mins=t.h*60+t.mi, label, note;
  if(st==='break'){ tb.dataset.state='off'; label='冬季休暇中'; note='2027年は1月5日（火）から診療します。'; }
  else if(st==='off'){ tb.dataset.state='off'; label='本日は休診日'; note='休診日は月曜・木曜です。ご予約はメールで承ります。'; }
  else if(mins<555){ tb.dataset.state='open'; label='本日は診療日'; note='受付 9:15〜14:00（完全予約制）'; }
  else if(mins<840){ tb.dataset.state='open'; label='ただいま受付時間'; note='14:00まで（完全予約制・前日までにメールで予約）'; }
  else { tb.dataset.state='off'; label='本日の受付は終了'; note='受付 9:15〜14:00（完全予約制）'; }
  ts.querySelector('b').textContent=label; tn.textContent=note;

  /* ---- calendar ---- */
  [].forEach.call(document.querySelectorAll('.cal__panel'),function(p){
    var y=+p.dataset.y, m=+p.dataset.m, first=new Date(Date.UTC(y,m-1,1)).getUTCDay(), days=new Date(Date.UTC(y,m,0)).getUTCDate();
    var h='<table aria-label="'+y+'年'+m+'月の診療カレンダー"><thead><tr>'+WD.map(function(w){return '<th scope="col">'+w+'</th>';}).join('')+'</tr></thead><tbody><tr>';
    for(var i=0;i<first;i++)h+='<td class="empty"></td>';
    for(var d=1;d<=days;d++){
      var s=dayState(y,m,d), cls=s==='open'?'':s, lab=s==='break'?'<small>休暇</small>':(s==='off'?'<small>'+(m===12?'休診':'定休')+'</small>':'');
      if(y===t.y&&m===t.m&&d===t.d)cls+=' today';
      h+='<td class="'+cls+'">'+d+lab+'</td>';
      if((first+d)%7===0&&d<days)h+='</tr><tr>';
    }
    var rest=(7-(first+days)%7)%7; for(i=0;i<rest;i++)h+='<td class="empty"></td>';
    p.innerHTML=h+'</tr></tbody></table>';
  });

  /* ---- tabs ---- */
  function setupTabs(list){
    var tabs=[].slice.call(list.querySelectorAll('[role=tab]'));
    function sel(tab,focus){
      tabs.forEach(function(x){ var on=x===tab; x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; document.getElementById(x.getAttribute('aria-controls')).hidden=!on; });
      if(focus)tab.focus();
    }
    tabs.forEach(function(tab,i){
      tab.addEventListener('click',function(){sel(tab);});
      tab.addEventListener('keydown',function(e){
        var n=null; if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length]; if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];
        if(e.key==='Home')n=tabs[0]; if(e.key==='End')n=tabs[tabs.length-1];
        if(n){e.preventDefault();sel(n,true);}
      });
    });
  }
  [].forEach.call(document.querySelectorAll('[role=tablist]'),setupTabs);
  var tj=document.getElementById('t-jan'); if(t.y===2027&&t.m===1&&tj)tj.click();

  /* ---- menu ---- */
  var mb=document.getElementById('menuBtn'), dr=document.getElementById('drawer');
  function menu(open){ dr.classList.toggle('is-open',open); dr.setAttribute('aria-hidden',!open); mb.setAttribute('aria-expanded',open); mb.querySelector('span').textContent=open?'閉じる':'メニュー'; body.style.overflow=open?'hidden':''; }
  mb.addEventListener('click',function(){menu(!dr.classList.contains('is-open'));});
  [].forEach.call(dr.querySelectorAll('a'),function(a){a.addEventListener('click',function(){menu(false);});});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr.classList.contains('is-open'))menu(false);});

  /* ---- copy ---- */
  var addr='FZV01262@nifty.ne.jp', cm=document.getElementById('copyMsg');
  document.getElementById('copyBtn').addEventListener('click',function(){
    function ok(){cm.textContent='コピーしました：'+addr;}
    function fb(){ var ta=document.createElement('textarea'); ta.value=addr; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');ok();}catch(e){cm.textContent='長押しでコピーしてください：'+addr;} document.body.removeChild(ta); }
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(addr).then(ok,fb);}else fb();
  });

  /* ---- lightbox ---- */
  var items=[].slice.call(document.querySelectorAll('#gal button')), lb=document.getElementById('lb'), li=document.getElementById('lbImg'), lc=document.getElementById('lbCap'), cur=0, last=null;
  function show(i){ cur=(i+items.length)%items.length; var b=items[cur], im=b.querySelector('img'); li.src=im.getAttribute('src'); li.alt=im.alt; lc.textContent=b.dataset.cap; var sp=document.createElement('span'); sp.className='lb__count'; sp.textContent=(cur+1)+' / '+items.length; lc.appendChild(sp); }
  function open(i){ last=document.activeElement; show(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden','false'); body.style.overflow='hidden'; document.getElementById('lbClose').focus(); }
  function close(){ lb.classList.remove('is-open'); lb.setAttribute('aria-hidden','true'); body.style.overflow=''; if(last)last.focus(); }
  items.forEach(function(b,i){b.addEventListener('click',function(){open(i);});});
  document.getElementById('lbClose').addEventListener('click',close);
  document.getElementById('lbNext').addEventListener('click',function(e){e.stopPropagation();show(cur+1);});
  document.getElementById('lbPrev').addEventListener('click',function(e){e.stopPropagation();show(cur-1);});
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){ if(!lb.classList.contains('is-open'))return; if(e.key==='Escape')close(); if(e.key==='ArrowRight')show(cur+1); if(e.key==='ArrowLeft')show(cur-1); });
  var sx=null; lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
  lb.addEventListener('touchend',function(e){ if(sx===null)return; var dx=e.changedTouches[0].clientX-sx; if(Math.abs(dx)>50)show(cur+(dx<0?1:-1)); sx=null; });
})();
