(()=>{
const T0=performance.now();const intro=document.getElementById('intro');const body=document.body;let done=false;
function finish(){if(done)return;done=true;window.__introMs=Math.round(performance.now()-T0);intro.classList.add('out');body.classList.remove('lock');setTimeout(()=>{intro.style.display='none';window.__introDone=true;},460);}
const timer=setTimeout(finish,2900);
document.getElementById('skip').addEventListener('click',()=>{clearTimeout(timer);finish();});
document.addEventListener('keydown',e=>{if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar')){e.preventDefault();clearTimeout(timer);finish();}});
// menu
const btn=document.getElementById('menuBtn');
const closeNav=()=>{body.classList.remove('nav-open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','メニューを開く');};
btn.addEventListener('click',()=>{const o=body.classList.toggle('nav-open');btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});
document.querySelectorAll('#gnav a').forEach(a=>a.addEventListener('click',closeNav));
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// tabs
const items=[...document.querySelectorAll('.item')];const cnt=document.getElementById('cnt');
document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.tabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});
 const f=b.dataset.f;let n=0;
 items.forEach(it=>{const show=f==='all'||it.dataset.cat===f;it.classList.toggle('hide',!show);if(show){n++;it.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:380,delay:Math.min(n,8)*35,easing:'ease-out',fill:'backwards'});}});
 cnt.textContent=n+' ITEMS';}));
// arrivals
const arr=document.getElementById('arr'),ab=document.getElementById('arrBtn');const lbl=ab.textContent;
ab.addEventListener('click',()=>{const o=arr.classList.toggle('open');ab.setAttribute('aria-expanded',o);ab.textContent=o?'閉じる −':lbl;});
// lightbox
const lb=document.getElementById('lb'),li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
document.querySelectorAll('.zoom').forEach(z=>z.addEventListener('click',()=>{const im=z.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=z.dataset.cap||im.alt;lb.hidden=false;body.classList.add('lock');}));
const closeLb=()=>{lb.hidden=true;body.classList.remove('lock');};
document.getElementById('lbx').addEventListener('click',closeLb);lb.addEventListener('click',e=>{if(e.target===lb)closeLb();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb();});
// today (JST)
const now=new Date(Date.now()+9*3600e3);const y=now.getUTCFullYear(),m=now.getUTCMonth()+1,d=now.getUTCDate(),w=now.getUTCDay();
const hol=['2026-11-03','2026-11-23','2027-01-01','2027-01-11','2027-02-11','2027-02-23'];const key=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');
const isHol=hol.includes(key);const W='日月火水木金土'[w];const tEl=document.getElementById('today');
let t,s;if(w===2&&!isHol){t='本日（'+m+'/'+d+' 火）は定休日です';s='明日 水曜日は 11:00〜20:00 の営業です';tEl.classList.add('closed');}
else{const open=(w===0||w===6||isHol)?'10:00':'11:00';t='本日（'+m+'/'+d+' '+W+(isHol?'・祝':'')+'）の営業時間 '+open+'〜20:00';s='通常の営業時間です。火曜定休（祝日除く）';}
document.getElementById('todayT').textContent=t;document.getElementById('todayS').textContent=s;
document.querySelectorAll('.cal td.today').forEach(c=>c.classList.remove('today'));
if(y===2026&&m===12){const c=document.querySelector('.cal td[data-d="'+d+'"]');if(c)c.classList.add('today');}
})();