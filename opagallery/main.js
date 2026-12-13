(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const body=document.body,intro=$('#intro');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let done=false;
function finish(){if(done)return;done=true;intro.classList.add('is-done');body.classList.remove('is-intro');setTimeout(()=>intro.setAttribute('aria-hidden','true'),700)}
const timer=setTimeout(finish,reduce?300:3100);
intro.addEventListener('click',()=>{clearTimeout(timer);finish()});
$('#introSkip').addEventListener('click',e=>{e.stopPropagation();clearTimeout(timer);finish()});
addEventListener('keydown',e=>{if(!done&&['Escape','Enter',' ','Spacebar'].includes(e.key)){e.preventDefault();clearTimeout(timer);finish()}});

/* status by date (JST) */
const now=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
$$('[data-start]').forEach(el=>{const s=el.dataset.start,e=el.dataset.end,st=$('[data-status]',el);if(!st)return;
 if(now<s){st.textContent='COMING SOON';st.classList.add('is-soon')}else if(now<=e){st.textContent='ON VIEW';st.classList.add('is-on')}else{st.textContent='CLOSED';st.classList.add('is-end')}});

/* header */
const hd=$('.hd');const onS=()=>hd.classList.toggle('is-scrolled',scrollY>10);addEventListener('scroll',onS,{passive:true});onS();

/* drawer */
const mb=$('#menuBtn'),dr=$('#drawer');
const setDr=o=>{dr.classList.toggle('is-open',o);mb.setAttribute('aria-expanded',o);dr.setAttribute('aria-hidden',!o);mb.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');body.style.overflow=o?'hidden':''};
mb.addEventListener('click',()=>setDr(!dr.classList.contains('is-open')));
$$('#drawer a').forEach(a=>a.addEventListener('click',()=>setDr(false)));

/* tabs */
const tabs=$$('[role=tab]'),bar=$('.tabs__bar');
function sel(t,focus){tabs.forEach((x,i)=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on;if(on){bar.style.transform='translateX('+(i*100)+'%)'}});
 $$('.reveal',$('#'+t.getAttribute('aria-controls'))).forEach(r=>r.classList.add('is-in'));if(focus)t.focus()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(n){e.preventDefault();sel(n,true)}})});
$$('a[href="#portfolio"]').forEach(a=>a.addEventListener('click',()=>{}));

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.reveal').forEach(r=>io.observe(r));

/* lightbox */
const items=$$('#gal button').map(b=>({src:b.dataset.lb,cap:b.dataset.cap}));
items.push({src:'./img/access-map.jpg',cap:'OPA gallery・shop 周辺地図（東京都渋谷区神宮前4-1-23 1F）'});
const lb=$('#lb'),li=$('#lbImg'),lc=$('#lbCap');let cur=0,last=null;
function show(i){cur=(i+items.length)%items.length;li.src=items[cur].src;li.alt=items[cur].cap;lc.textContent=items[cur].cap}
function open(i){last=document.activeElement;show(i);lb.classList.add('is-open');lb.setAttribute('aria-hidden','false');body.style.overflow='hidden';$('#lbClose').focus()}
function close(){lb.classList.remove('is-open');lb.setAttribute('aria-hidden','true');body.style.overflow='';if(last)last.focus({preventScroll:true})}
$$('#gal button').forEach((b,i)=>b.addEventListener('click',()=>open(i)));
$$('[data-lbi]').forEach(b=>b.addEventListener('click',()=>open(+b.dataset.lbi)));
$('#lbClose').addEventListener('click',close);$('#lbNext').addEventListener('click',()=>show(cur+1));$('#lbPrev').addEventListener('click',()=>show(cur-1));
lb.addEventListener('click',e=>{if(e.target===lb)close()});
addEventListener('keydown',e=>{if(!lb.classList.contains('is-open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
let tx=0;lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});

/* copy */
const cb=$('#copyBtn'),cm=$('#copyMsg'),mail='mail@opagallery.net';
cb.addEventListener('click',async()=>{let ok=false;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(mail);ok=true}}catch(e){}
 if(!ok){const t=document.createElement('textarea');t.value=mail;t.setAttribute('readonly','');t.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(t);t.select();try{ok=document.execCommand('copy')}catch(e){}t.remove()}
 cm.textContent=ok?'メールアドレスをコピーしました：'+mail:'コピーできませんでした。'+mail+' をご利用ください。'});
})();
