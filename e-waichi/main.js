(()=>{
const intro=document.getElementById('intro');
const endIntro=()=>{if(!intro||intro.hidden)return;intro.classList.add('is-out');document.body.classList.remove('is-locked');setTimeout(()=>{intro.hidden=true},600)};
window.__endIntro=endIntro;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced){endIntro();intro&&(intro.hidden=true)}
else if(intro){
  requestAnimationFrame(()=>intro.classList.add('is-open'));
  window.__introTimer=setTimeout(endIntro,3200);
  document.getElementById('skip').addEventListener('click',()=>{clearTimeout(window.__introTimer);endIntro()});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!intro.hidden){clearTimeout(window.__introTimer);endIntro()}});
}

const burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
const closeDrawer=()=>{drawer.classList.remove('is-open');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false')};
burger.addEventListener('click',()=>{const on=!drawer.classList.contains('is-open');drawer.classList.toggle('is-open',on);drawer.setAttribute('aria-hidden',String(!on));burger.setAttribute('aria-expanded',String(on))});
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeDrawer));

const fab=document.getElementById('fab');
const onScroll=()=>{fab.classList.toggle('is-on',scrollY>280)};
addEventListener('scroll',onScroll,{passive:true});onScroll();

const tabs=[...document.querySelectorAll('.tabs .tab')];
tabs.forEach(btn=>btn.addEventListener('click',()=>{
  tabs.forEach(b=>{b.setAttribute('aria-selected',String(b===btn));b.tabIndex=b===btn?0:-1});
  document.querySelectorAll('#items .panel').forEach(p=>{p.hidden=p.id!==btn.getAttribute('aria-controls')});
}));

function buildCal(el){
  const y=+el.dataset.y,m=+el.dataset.m,off=new Set((el.dataset.off||'').split(',').map(Number));
  const first=new Date(y,m-1,1),start=first.getDay(),days=new Date(y,m,0).getDate();
  const today=new Date(); const isToday=(d)=>today.getFullYear()===y&&today.getMonth()+1===m&&today.getDate()===d;
  let html='<table><caption>'+y+'年'+m+'月</caption><tr><th class="sun">日</th><th>月</th><th>火</th><th>水</th><th>木</th><th>金</th><th class="sat">土</th></tr><tr>';
  for(let i=0;i<start;i++) html+='<td></td>';
  for(let d=1;d<=days;d++){
    const dow=(start+d-1)%7; const cls=[dow===0?'sun':'',dow===6?'sat':'',off.has(d)?'off':'',isToday(d)?'today':''].filter(Boolean).join(' ');
    html+='<td'+(cls?' class="'+cls+'"':'')+'>'+d+'</td>';
    if(dow===6&&d!==days) html+='</tr><tr>';
  }
  html+='</tr></table>'; el.innerHTML=html;
}
document.querySelectorAll('.cal__p').forEach(buildCal);
const cTabs=[...document.querySelectorAll('.cal__tabs [role=tab]')];
cTabs.forEach(btn=>btn.addEventListener('click',()=>{
  cTabs.forEach(b=>{b.setAttribute('aria-selected',String(b===btn));b.tabIndex=b===btn?0:-1});
  document.querySelectorAll('.cal__p').forEach(p=>{p.hidden=p.id!==btn.getAttribute('aria-controls')});
}));

const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbTitle=document.getElementById('lbTitle'),lbCap=document.getElementById('lbCap');
let gallery=[],gIdx=0;
const openLb=(list,i)=>{gallery=list;gIdx=i;const it=gallery[gIdx];lbImg.src=it.src;lbImg.alt=it.title;lbTitle.textContent=it.title;lbCap.textContent=it.cap||'';lb.hidden=false;document.body.style.overflow='hidden'};
const closeLb=()=>{lb.hidden=true;document.body.style.overflow='';lbImg.removeAttribute('src')};
const show=delta=>{if(!gallery.length)return;gIdx=(gIdx+delta+gallery.length)%gallery.length;const it=gallery[gIdx];lbImg.src=it.src;lbImg.alt=it.title;lbTitle.textContent=it.title;lbCap.textContent=it.cap||''};
document.getElementById('lbClose').onclick=closeLb;
document.getElementById('lbBg').onclick=closeLb;
document.getElementById('lbPrev').onclick=()=>show(-1);
document.getElementById('lbNext').onclick=()=>show(1);
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(-1);if(e.key==='ArrowRight')show(1)});
const groups={};
document.querySelectorAll('[data-lb]').forEach(btn=>{
  const g=btn.dataset.lb; (groups[g]=groups[g]||[]).push({src:btn.dataset.src,title:btn.dataset.title,cap:btn.dataset.cap,el:btn});
});
Object.values(groups).forEach(list=>list.forEach((it,i)=>it.el.addEventListener('click',()=>openLb(list.map(({src,title,cap})=>({src,title,cap})),i))));

if('IntersectionObserver' in window){
  const io=new IntersectionObserver(ents=>{ents.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('is-in'));
})();