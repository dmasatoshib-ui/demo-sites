(function(){
var d=document,b=d.body,intro=d.getElementById('intro');
function endIntro(){if(!intro||intro.classList.contains('out'))return;intro.classList.add('out');b.classList.remove('is-intro');setTimeout(function(){if(intro&&intro.parentNode)intro.parentNode.removeChild(intro);},600);startHero();}
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced||!intro){if(intro)intro.parentNode.removeChild(intro);intro=null;b.classList.remove('is-intro');}
else{window.__introTimer=setTimeout(endIntro,3000);d.getElementById('introSkip').addEventListener('click',endIntro);
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&intro&&!intro.classList.contains('out'))endIntro();});}
window.__endIntro=endIntro;

/* hero slideshow */
var started=false;
function startHero(){if(started)return;started=true;var imgs=d.querySelectorAll('.hero-slides img'),dots=d.querySelectorAll('.hero-dots i'),i=0;
 setInterval(function(){imgs[i].classList.remove('on');dots[i].classList.remove('on');i=(i+1)%imgs.length;imgs[i].classList.add('on');dots[i].classList.add('on');},5500);}
if(!intro)startHero();

/* menu */
var burger=d.getElementById('burger'),nav=d.getElementById('gnav');
burger.addEventListener('click',function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');burger.setAttribute('aria-expanded','false');});});

/* fade in */
var fades=d.querySelectorAll('.fade');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});fades.forEach(function(f){io.observe(f);});}
else fades.forEach(function(f){f.classList.add('in');});

/* tabs */
var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=d.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('on',on);});
 t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){var k=e.key;if(k==='ArrowRight'||k==='ArrowLeft'){e.preventDefault();var n=tabs[(i+(k==='ArrowRight'?1:tabs.length-1))%tabs.length];sel(n);n.focus();}});});
window.__selTab=function(n){sel(tabs[n-1]);};

/* worry */
var W={
 eye:['クイック鍼','疲れ目・眼精疲労に','目がショボショボする方にオススメの部分施術。眼精疲労には効果大です。15分・¥1,600、着替えもなしで気軽にお試しいただけます。',3],
 face:['美容鍼灸','顔のむくみ・たるみに','表情筋のコリをほぐし血流を改善することで、むくみやたるみの改善につながります。肌質改善にもおすすめ。60分・¥6,500。',2],
 stiff:['鍼灸／あん摩マッサージ指圧','肩こり・筋肉のこわばりに','鍼や灸で、かたまった筋肉を緩める・血行を良くする等の効果が期待できます。手技で筋肉をほぐす、あん摩マッサージ指圧も選べます。',1],
 cold:['鍼灸（灸）','冷え・むくみに','お灸のワークショップでも取り上げてきた「冷えとむくみ」。鍼または灸40分・¥4,400、鍼プラス灸60分・¥6,500からお選びいただけます。',1],
 local:['クイック鍼','テニス肘・ゴルフ肘・寝違いに','疲れ目やテニス肘、ゴルフ肘、寝違いなど、1か所で完結できる局所限定の施術です。来院からお帰りまで15〜20分くらい。',3],
 head:['頭皮鍼','頭のスッキリ感・抜け毛予防に','頭皮の筋肉の緊張緩和や頭皮のむくみがとれ頭がスッキリし、睡眠の質の向上や抜け毛の予防にもつながります。1回¥5,000。',5]};
var ans=d.getElementById('answer');
function showW(k){var w=W[k];ans.classList.remove('swap');void ans.offsetWidth;ans.classList.add('swap');
 ans.innerHTML='<p class="ans-h"><span class="ans-tag">おすすめ</span>'+w[0]+'</p><p><b>'+w[1]+'</b>　'+w[2]+'</p><a class="ans-go" href="#menu" data-tab="'+w[3]+'">メニューの詳細を見る</a>';}
d.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){d.querySelectorAll('.chip').forEach(function(x){x.classList.toggle('on',x===c);});showW(c.dataset.w);});});
ans.addEventListener('click',function(e){var a=e.target.closest('.ans-go');if(a){sel(tabs[+a.dataset.tab-1]);}});
showW('eye');

/* lightbox */
var lb=d.getElementById('lb'),li=d.getElementById('lbImg'),lc=d.getElementById('lbCap'),last=null;
function openLb(src,cap){li.src=src;li.alt=cap||'';lc.textContent=cap||'';lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('on');});b.style.overflow='hidden';d.getElementById('lbX').focus();}
function closeLb(){lb.classList.remove('on');setTimeout(function(){lb.hidden=true;},300);b.style.overflow='';if(last)last.focus();}
d.querySelectorAll('.zoom').forEach(function(z){z.addEventListener('click',function(){last=z;openLb(z.dataset.src,z.dataset.cap);});});
lb.addEventListener('click',function(e){if(e.target===lb||e.target.id==='lbX')closeLb();});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb();});

/* sp bar */
var bar=d.querySelector('.sp-bar');
function onS(){bar.classList.toggle('show',window.scrollY>window.innerHeight*.6);}
window.addEventListener('scroll',onS,{passive:true});onS();

/* form (見本：送信は行わず内容確認のみ) */
var f=d.getElementById('rform'),m=d.getElementById('rformMsg');
f.addEventListener('submit',function(e){e.preventDefault();var miss=[];if(!f.elements['name'].value.trim())miss.push('お名前');if(!f.tel.value.trim())miss.push('ご連絡先');if(!f.menu.value)miss.push('施術内容');
 if(miss.length){m.className='rform-msg';m.textContent=miss.join('・')+'をご入力ください。';return;}
 m.className='rform-msg ok';m.textContent=f.elements['name'].value.trim()+' 様／'+f.menu.value+(f.date.value?'／希望日 '+f.date.value:'')+' — 入力内容を確認しました。※こちらはリニューアル見本のため送信は行われません（本公開時に現在の予約フォームの送信機能を接続します）。';});
})();