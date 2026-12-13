(function(){
'use strict';
var W=[
 {id:'chou',cat:'花車',img:'n-chou.jpg',t:'蝶に花車（本染）',a:'森田耕三 作',d:'花車の周りに蝶々が遊ぶ様子を華やかに描いたのれんです。蔦の家紋は花輪紋になっています。加賀友禅本染の豪華なのれんです。',w:'平成27年1月　石川県K様 お誂え'},
 {id:'hanakago',cat:'花かご・くす玉',img:'n-hanakago.jpg',t:'花かご',a:'森田耕三 作',d:'淡いピンク色の濃淡ぼかしの地色に、美しい四季のお花を。お母さまのお好きなカスミソウ、夏生まれのお嬢様なのでヒマワリなどのお花もちりばめられています。家紋は花紋にして華やかに。',w:'平成29年1月　石川県H様 お誂え'},
 {id:'kusudama',cat:'花かご・くす玉',img:'n-kusudama.jpg',t:'くす玉２（本染め）',a:'',d:'御簾の後ろに見え隠れする、くす玉と桧扇を本染めで描いた、高貴なイメージのある逸品です。',w:'平成28年10月　長野県M様 お誂え'},
 {id:'oshidori-i',cat:'おしどり',img:'n-oshidori-i.jpg',t:'オシドリ（手描き）',a:'',d:'オシドリは夫婦円満の象徴です。お店のディスプレイ用にお誂えいただきました。',w:'平成28年3月　千葉県I様 お誂え'},
 {id:'hanaguruma-y',cat:'花車',img:'n-hanaguruma-y.jpg',t:'花車（手描き）',a:'',d:'家紋には、松竹梅の加賀花輪紋をあしらい華やかに。結婚式場にお掛けいただき、披露宴も美しく彩られました。',w:'平成28年1月　羽咋市 Y様 お誂え'},
 {id:'hanawamon',cat:'家紋・花輪紋',img:'n-hanawamon.jpg',t:'加賀花輪紋のアップ',a:'',d:'家紋の廻りに草花文様を染めることで、華やかさ、優美さが増します。',w:'平成28年1月　羽咋市 Y様 お誂え'},
 {id:'meoto',cat:'おしどり',img:'n-meoto.jpg',t:'夫婦おしどり',a:'林松峰 作',d:'おしどりをシンプルに描き、地色も紫や寒色でまとめました。花輪紋も華美な色をひかえてシックに。紅白の房が紫色に映えます。',w:'平成26年11月　中能登町 S様 お誂え'},
 {id:'karako',cat:'花車',img:'n-karako.jpg',t:'花車唐子（本染）',a:'北 香園 作',d:'蔦花紋。描き込みが素晴らしい本格的加賀友禅花嫁のれんです。',w:''},
 {id:'oshidori-k',cat:'おしどり',img:'n-oshidori-k.jpg',t:'オシドリ 花紋（本染）',a:'高橋秀夫 作',d:'家紋の代わりに花紋をお染しました。クリーム色の地色に、オシドリ、梅、牡丹柄の清楚な花嫁のれんに。',w:'石川県K様 お誂え'},
 {id:'hanaguruma2',cat:'花車',img:'n-hanaguruma2.jpg',t:'花車２（本染め）',a:'',d:'蔦の家紋をお入れしました。加賀友禅のれんらしく色合いを優しくしてあります。五枚ののれんの間に房をお付けいたします。',w:'平成17年9月　石川県O様 お誂え'},
 {id:'hanaguruma1',cat:'花車',img:'n-hanaguruma1.jpg',t:'花車１（本染め）',a:'',d:'剣カタバミの家紋をお入れしました。花車の周りに遊ぶ童子が愛らしい一品です。',w:'平成17年4月　滋賀県O様 お誂え'},
 {id:'oshidori-o',cat:'おしどり',img:'n-oshidori-o.jpg',t:'オシドリ（手描き）四巾',a:'',d:'五三の桐の家紋をお入れしました。四巾（四枚の布）で仕上げてございますので、五巾よりお安くなります。',w:'平成18年8月　石川県O様 お誂え'},
 {id:'futahaba',cat:'花車',img:'n-futahaba.jpg',t:'花車１（本染）二巾',a:'',d:'枡重ねに下がり藤の変わり紋。マンションの洋間のドアに掛けられるよう二巾にて別染。丈も少し短めに、現代の住宅事情に合わせて。',w:'平成23年6月　千葉県A様 お誂え'}
];
var CATS=['すべて','花車','おしどり','花かご・くす玉','家紋・花輪紋'];
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var body=document.body,intro=$('#intro'),done=false,t1,t2;
function finish(){if(done)return;done=true;clearTimeout(t1);clearTimeout(t2);intro.classList.add('gone');body.classList.remove('is-intro');reveal();}
function split(){intro.classList.add('split');body.classList.remove('is-intro');reveal();t2=setTimeout(finish,850);}
window.__introDone=function(){return done};
$('.skip').addEventListener('click',function(){finish()});
t1=setTimeout(split,2400);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done)finish()});

/* nav */
var mb=$('#menuBtn');
mb.addEventListener('click',function(){var o=body.classList.toggle('nav-open');mb.setAttribute('aria-expanded',o)});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){body.classList.remove('nav-open');mb.setAttribute('aria-expanded','false')})});

/* reveal */
var io;
function reveal(){
 if(io)return;
 if(!('IntersectionObserver' in window)){$$('.rv').forEach(function(e){e.classList.add('in')});return}
 io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
 $$('.rv').forEach(function(e){io.observe(e)});
}

/* gallery */
var chips=$('#chips'),grid=$('#wgrid'),cnt=$('#wcount'),cur='すべて',list=W;
CATS.forEach(function(c){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=c;b.setAttribute('aria-selected',c===cur);b.addEventListener('click',function(){setFilter(c)});chips.appendChild(b)});
function render(){
 list=W.filter(function(w){return cur==='すべて'||w.cat===cur});
 grid.innerHTML='';
 list.forEach(function(w,i){var li=document.createElement('li');li.style.animationDelay=(i*45)+'ms';
  li.innerHTML='<button type="button" aria-label="'+w.t+'を拡大"><div class="wimg"><img src="img/'+w.img+'" alt="花嫁のれん '+w.t+'" loading="lazy"></div><h3>'+w.t+'</h3><p>'+(w.a?w.a+'　':'')+w.cat+'</p></button>';
  li.querySelector('button').addEventListener('click',function(){openW(i)});grid.appendChild(li)});
 cnt.textContent=cur+'：'+list.length+'点';
 $$('button',chips).forEach(function(b){b.setAttribute('aria-selected',b.textContent===cur)});
}
function setFilter(c){cur=c;render();return list.length}
window.__setFilter=setFilter;
render();

/* lightbox */
var lb=$('#lb'),lbImg=$('#lbImg'),lbCap=$('#lbCap'),lbI=0,lbMode='w',lastFocus;
function show(){var w=list[lbI];lbImg.src='img/'+w.img;lbImg.alt='花嫁のれん '+w.t;lbCap.innerHTML='<b>'+w.t+(w.a?'　'+w.a:'')+'</b>'+w.d+(w.w?'<br><small>'+w.w+'</small>':'');}
function openW(i){lbMode='w';lbI=i;lb.classList.remove('single');show();open()}
function open(){lastFocus=document.activeElement;lb.hidden=false;body.style.overflow='hidden';$('.lb-x').focus()}
function close(){lb.hidden=true;body.style.overflow='';if(lastFocus)lastFocus.focus()}
function step(d){if(lbMode!=='w')return;lbI=(lbI+d+list.length)%list.length;show()}
window.__openLb=function(i){openW(i||0);return !lb.hidden};
$('.lb-x').addEventListener('click',close);$('.lb-prev').addEventListener('click',function(){step(-1)});$('.lb-next').addEventListener('click',function(){step(1)});
lb.addEventListener('click',function(e){if(e.target===lb)close()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
var sx=null;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)step(dx<0?1:-1);sx=null});
$$('[data-lb-src]').forEach(function(b){b.addEventListener('click',function(){lbMode='s';lb.classList.add('single');lbImg.src=b.getAttribute('data-lb-src');lbImg.alt=b.getAttribute('data-lb-cap');lbCap.innerHTML='<b>'+b.getAttribute('data-lb-cap')+'</b>';open()})});

/* steps accordion */
$$('.step').forEach(function(s){var h=$('.st-h',s);h.addEventListener('click',function(){var o=s.classList.toggle('open');h.setAttribute('aria-expanded',o)})});
window.__openStep=function(n){var s=$$('.step')[n];if(!s.classList.contains('open'))$('.st-h',s).click();return s.classList.contains('open')};

/* tabs */
$$('.tabs button').forEach(function(b){b.addEventListener('click',function(){$$('.tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b)});$$('.tp').forEach(function(p){var on=p.id===b.getAttribute('data-tab');p.hidden=!on;p.classList.toggle('on',on)})})});

/* before/after */
$$('.ba').forEach(function(c){var b=$('.ba-btn',c);b.addEventListener('click',function(){var a=c.classList.toggle('after');b.setAttribute('aria-pressed',a);b.textContent=a?'ビフォーに戻す':'アフターを見る'})});

/* contact chips -> mailto */
var mail='morizen@mx3.et.tiki.ne.jp',ct=$('#ctMail');
function setMail(label){ct.href='mailto:'+mail+'?subject='+encodeURIComponent('【ご相談】'+label)+'&body='+encodeURIComponent('きもの処 森善 御中\n\nご相談内容：'+label+'\n\nお名前：\nお電話番号：\nご相談の詳細：\n');document.getElementById('ctSubj').textContent='件名：【ご相談】'+label;}
$$('#ctChips button').forEach(function(b){b.addEventListener('click',function(){$$('#ctChips button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});setMail(b.textContent)})});
setMail('花嫁のれんのお誂え');
window.__mailHref=function(){return ct.href};
})();