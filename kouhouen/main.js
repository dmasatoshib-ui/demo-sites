(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var yen=function(n){return n.toLocaleString('ja-JP')+'円'};
var NS='http://www.w3.org/2000/svg';
function hexPts(cx,cy,r){var p=[];for(var i=0;i<6;i++){var a=Math.PI/180*(60*i-30);p.push((cx+r*Math.cos(a)).toFixed(1)+','+(cy+r*Math.sin(a)).toFixed(1))}return p.join(' ')}

/* ===== intro ===== */
var intro=$('#intro'), done=false, timer;
function buildIntro(){
  var top=$('#inTop'), bot=$('#inBot');
  var W=top.clientWidth, H=top.clientHeight, cx=W/2;
  var r=Math.max(16,Math.min(26,W/16)), dx=r*Math.sqrt(3), dy=r*1.5;
  var s='<svg viewBox="0 0 '+W+' '+H+'" aria-hidden="true"><defs><radialGradient id="dropG" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#FFE7A3"/><stop offset=".55" stop-color="#E9AE34"/><stop offset="1" stop-color="#B9741B"/></radialGradient><radialGradient id="glowG"><stop offset="0" stop-color="#FFE4A0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE4A0" stop-opacity="0"/></radialGradient></defs>';
  // comb across the top, fading toward centre
  var k=0;
  for(var row=0;row<2;row++){for(var x=-dx;x<W+dx;x+=dx){var hx=x+(row%2?dx/2:0), hy=r+row*dy;
    var d=Math.abs(hx-cx)/(W/2); if(row===1 && d<.12 && Math.abs(hx-cx)>dx*0.6) continue;
    var fill=(row===0 && Math.abs(hx-cx)<dx*0.6)||((k*7)%5===0);
    if(fill) s+='<polygon class="hxf" style="animation-delay:'+Math.min(1.3,0.25+k*0.025).toFixed(2)+'s;fill:'+((k*3)%7===0?'#E07D9C':'#E3A72F')+'" points="'+hexPts(hx,hy,r-2.5)+'"/>';
    s+='<polygon class="hx" style="animation-delay:'+Math.min(0.9,k*0.025).toFixed(2)+'s;opacity:'+(0.35+0.5*(1-d)).toFixed(2)+'" points="'+hexPts(hx,hy,r)+'"/>'; k++;}}
  var startY=r*1.6, landY=Math.min(H*0.66, H-46), hr=Math.min(H-landY-6, landY-startY, 60);
  hr=Math.max(34,Math.min(hr+40, H-landY-4, landY-startY));
  s+='<circle class="glow" cx="'+cx+'" cy="'+landY+'" r="'+hr+'" fill="url(#glowG)" style="animation-delay:1.55s"/>';
  ['h1','h2','h3'].forEach(function(c,i){s+='<polygon class="halo '+c+'" style="animation-delay:'+(1.65+i*0.18).toFixed(2)+'s" points="'+hexPts(cx,landY,hr-2)+'"/>'});
  s+='<path class="drop" style="--fall:'+(landY-startY-30).toFixed(0)+'px" d="M'+cx+' '+startY+' C'+(cx+4)+' '+(startY+11)+' '+(cx+15)+' '+(startY+20)+' '+(cx+15)+' '+(startY+29)+' A15 15 0 1 1 '+(cx-15)+' '+(startY+29)+' C'+(cx-15)+' '+(startY+20)+' '+(cx-4)+' '+(startY+11)+' '+cx+' '+startY+'Z"/>';
  s+='</svg>'; top.innerHTML=s;
  // bottom comb filling with honey
  var BW=bot.clientWidth, BH=bot.clientHeight, b='<svg viewBox="0 0 '+BW+' '+BH+'" aria-hidden="true">'; k=0;
  for(var row2=0;row2<3;row2++){for(var x2=-dx;x2<BW+dx;x2+=dx){var bx=x2+(row2%2?dx/2:0), by=BH-r-row2*dy;
    if(row2===2 && ((k*5)%3)) {k++;continue}
    var dd=Math.abs(bx-BW/2)/(BW/2);
    if(row2===0||(k*11)%4===0) b+='<polygon class="hxf" style="animation-delay:'+(0.9+row2*0.25+dd*0.4).toFixed(2)+'s;fill:'+((k*5)%9===0?'#E07D9C':'#E3A72F')+'" points="'+hexPts(bx,by,r-2.5)+'"/>';
    b+='<polygon class="hx" style="animation-delay:'+Math.min(0.9,0.2+k*0.012).toFixed(2)+'s" points="'+hexPts(bx,by,r)+'"/>'; k++;}}
  b+='</svg>'; bot.innerHTML=b;
}
function finishIntro(){ if(done) return; done=true; clearTimeout(timer); intro.classList.add('out'); document.body.classList.remove('intro-on');
  setTimeout(function(){intro.style.display='none'; revealCheck()},560); }
window.__introDone=function(){return done};
buildIntro(); requestAnimationFrame(function(){intro.classList.add('play')});
timer=setTimeout(finishIntro,2950);
$('#intro .skip').addEventListener('click',finishIntro);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done)finishIntro()});

/* ===== nav ===== */
var gnav=$('#gnav'), mb=$('#menuBtn');
mb.addEventListener('click',function(){var o=gnav.classList.toggle('open');mb.classList.toggle('on',o)});
$$('#gnav a').forEach(function(a){a.addEventListener('click',function(){gnav.classList.remove('open');mb.classList.remove('on')})});

/* ===== reveal ===== */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'}):null;
function revealCheck(){$$('.rv').forEach(function(el){io?io.observe(el):el.classList.add('in')})}
var spbar=$('#spbar');
window.addEventListener('scroll',function(){spbar.classList.toggle('show',scrollY>innerHeight*0.6)},{passive:true});

/* ===== honey ===== */
var HONEY=[
 {id:'renge',name:'特選れんげ蜜',c:'#F2C14E',season:'春・久山町一帯',desc:'レンゲ草が咲く春に久山町一帯で採れた蜂蜜。まろやかで上品な味と香りは蜂蜜の最高級品です。',st:'end',stTxt:'2026年の販売は終了致しました（次回は2027年6月頃の予定）',p:[null,null,5950,5950,5900,4550,3420]},
 {id:'sato',name:'里の蜜',c:'#E3A72F',season:'春・山里の花々',desc:'ナタネなど春の山里に咲く色々な花の蜜。くせが少ないので食べやすく使いやすい蜂蜜です。',st:'ok'},
 {id:'mochi',name:'もちの木蜜',c:'#D6B04E',season:'クロガネモチ・ネズミモチ',desc:'クロガネモチやネズミモチの木の花の蜜。すっきりとした甘さが特長のさわやかな蜂蜜です。',st:'ok'},
 {id:'sansho',name:'山ざんしょう蜜',c:'#A8621C',season:'夏・西日本の山地',desc:'夏に西日本の山地に咲くカラスザンショウやイヌザンショウの花の蜜。しっかりとした濃い味で酸味も感じられます。',st:'ok'},
 {id:'mori',name:'森の蜜',c:'#7E4718',season:'夏〜秋・雑木山',desc:'夏から秋に雑木山で採れる蜜。夏に咲く花の蜜特有のコクのある味と苦みが特長です。',st:'ok'}
];
var SIZES=['900g','900g袋入','450g','450gポリ容器','450g袋入','350g','240g'];
var BASE=[6670,6620,3420,3420,3370,2660,1910];
HONEY.forEach(function(h){if(!h.p)h.p=BASE});
function ptable(h){return '<table class="ptable">'+SIZES.map(function(s,i){return '<tr><th>'+s+'</th>'+(h.p[i]==null?'<td class="na">取り扱いなし</td>':'<td>'+yen(h.p[i])+'</td>')+'</tr>'}).join('')+'</table>'}
var hc=$('#hchips');
HONEY.forEach(function(h,i){var b=document.createElement('button');b.type='button';b.className='hchip';b.style.setProperty('--c',h.c);b.innerHTML='<span>'+h.name.replace('特選','特選<br>').replace('山ざんしょう蜜','山ざん<br>しょう蜜')+'</span>';b.addEventListener('click',function(){pickHoney(i)});hc.appendChild(b)});
function pickHoney(i){var h=HONEY[i];$$('.hchip').forEach(function(b,j){b.classList.toggle('on',i===j)});
  var d=$('#hdetail');d.style.setProperty('--c',h.c);
  d.innerHTML='<div class="jar"></div><span class="season">'+h.season+'</span><h3>'+h.name+'</h3><span class="status '+h.st+'">'+(h.st==='ok'?'取扱中':'2026年の販売終了')+'</span><p>'+h.desc+'</p>'+ptable(h)+'<p class="note">※2026年5月1日より価格改定致しております。価格は全て税込です。'+(h.st==='end'?'<br>※'+h.stTxt:'')+'</p><button type="button" class="btn gold add" style="margin-top:12px" '+(h.st==='ok'?'':'disabled style="opacity:.5;margin-top:12px"')+'>注文メモに追加</button>';
  var ab=$('.add',d); if(h.st==='ok') ab.addEventListener('click',function(){addMemo(h.name+'（容量・数量をご記入ください）')});
  return h.name}
window.__pickHoney=pickHoney; pickHoney(1);
var CONT=[['bin9001.jpg','ビン900ｇ'],['bin45011.jpg','ビン450ｇ'],['bin3501.jpg','ビン350ｇ'],['bin2401.jpg','ビン240ｇ'],['poly1.jpg','ポリ容器450ｇ'],['pouch9001.jpg','袋入り900ｇ'],['pouch4501.jpg','袋入り450ｇ']];
var ct=$('#containers');
CONT.forEach(function(c){var d=document.createElement('button');d.type='button';d.className='cont';d.innerHTML='<img src="img/'+c[0]+'" alt="'+c[1]+'" loading="lazy" width="433" height="577"><span>'+c[1]+'</span>';d.addEventListener('click',function(){openImg('img/'+c[0],c[1])});ct.appendChild(d)});
var lu=document.createElement('button');lu.type='button';lu.className='cont';lu.innerHTML='<img src="img/honey20261_s.jpg" alt="蜂蜜のラインナップ" loading="lazy" style="object-fit:contain"><span>ラインナップ</span>';lu.addEventListener('click',function(){openImg('img/honey20261.png','久山蜂蜜のラインナップ')});ct.appendChild(lu);

/* ===== items ===== */
var JAM=[['いちごジャム','あまおう','#D2475F'],['マーマレード','山見坂ネーブル','#E88A1F'],['ブルーベリージャム','ラビットアイ','#4B3A6B'],['ぶどうジャム','巨峰','#6B2D5C'],['かきジャム','富有','#E0762B'],['いちじくジャム','とよみつひめ','#9C4A6A'],['キウイフルーツジャム','ヘイワード','#7FA23A'],['りんごジャム','ふじ','#C9423A'],['れもんジャム','璃の香','#D9B52A',1]];
var GIFT=[['J-14',1512,['いちごジャム 130g','ブルーベリージャム 130g'],'gift_j14.jpg'],['A-18',1980,['里の蜜 240g'],'gift_a18.jpg'],['A-25',2730,['里の蜜 350g'],'gift_a25.jpg'],['AJ-20',2160,['森の蜜 120g','いちごジャム 130g'],'gift_aj20.jpg'],['AJ-30',3240,['里の蜜 160g','いちごジャム 130g','ブルーベリージャム 130g'],'gift_aj30.jpg'],['AJ-40',4320,['里の蜜 160g','森の蜜 120g','いちごジャム 130g','ブルーベリージャム 130g'],'gift_aj40.jpg'],['A-30',3240,['里の蜜 160g','森の蜜 160g'],'gift_a30.jpg'],['A-50',5400,['里の蜜 160g','森の蜜 160g','生ローヤルゼリー2g添加蜂蜜 160g'],'gift_a50.jpg'],['HR-50（1本入）',5400,['生ローヤルゼリー5g添加蜂蜜 450g'],'gift_hr.jpg','※写真はHR-100です。'],['HR-100（2本入）',10800,['生ローヤルゼリー5g添加蜂蜜 450g ×2本'],'gift_hr.jpg','※写真はHR-100です。']];
var ITEMS=[];
HONEY.forEach(function(h,i){ITEMS.push({cat:'honey',catJ:'国産天然蜂蜜',name:h.name,price:h.st==='end'?'450g 5,950円〜':'240g 1,910円〜',st:h.st,hex:h.c,body:'<p>'+h.desc+'</p>'+ptable(h)+(h.st==='end'?'<p class="note">※'+h.stTxt+'</p>':''),img:'img/honey20261.png',memo:h.name})});
JAM.forEach(function(j){ITEMS.push({cat:'jam',catJ:'低糖度ジャム',name:j[0],price:'130g 750円',st:j[3]?'sold':'ok',hex:j[2],sub:j[1],body:'<p>品種：'+j[1]+'</p><p>福岡県内産の新鮮な高級果実と蜂蜜で作り上げた自然派ジャムです。保存料・着色料・香料・砂糖を使わず、自然の風味を大切にしながら仕上げました。</p><table class="ptable"><tr><th>130g</th><td>750円（税込み）</td></tr></table>'+(j[3]?'<p class="note">※2026.7.8 完売しました。次回の販売は2027年1月頃販売予定です。</p>':''),img:'img/jyam20261.png',memo:j[0]+' 130g'})});
GIFT.forEach(function(g){ITEMS.push({cat:'gift',catJ:'ギフトセット',name:g[0],price:yen(g[1]),st:'ok',thumb:'img/'+g[3],img:'img/'+g[3],body:'<ul style="list-style:none;margin:6px 0 10px">'+g[2].map(function(x){return '<li>⬢ '+x+'</li>'}).join('')+'</ul><table class="ptable"><tr><th>価格（税込）</th><td>'+yen(g[1])+'</td></tr></table>'+(g[4]?'<p class="note">'+g[4]+'</p>':''),memo:'ギフト '+g[0]})});
[
 ['国産生ローヤルゼリー','30g 7,710円／100g 23,100円','rj20261_s.jpg','rj20261.png','<table class="ptable"><tr><th>30g</th><td>7,710円</td></tr><tr><th>100g</th><td>23,100円</td></tr></table><p class="note">※写真は100g入りです</p>'],
 ['蜜王','450g 4,930円','mituou2026_s.jpg','mituou2026.png','<p>≪栄養価の高い蜂蜜≫蜜王は、天然蜂蜜に花粉とローヤルゼリーをたっぷり配合し、近代養蜂では得難い手絞りの味に仕上げたものです。このため、ぶどう糖・果糖はもちろん、活性ビタミン・ミネラル・カリウム・必須アミノ酸を多く含んでいます。</p><p class="note">国産生ローヤルゼリー4g・スペイン産花粉8g配合</p><table class="ptable"><tr><th>450g</th><td>4,930円</td></tr></table>'],
 ['久山プロポリス液','30g 8,640円','propolis20261_s.jpg','propolis20261.png','<p>プロポリスとは蜜蜂が森林から採取した樹液に消化酵素を加えて創り出したもので、その抗菌作用によって巣内を清潔に保ち、蜜蜂を病原菌から守る働きがあります。久山プロポリス液は福岡県内で採取したプロポリスをエチルアルコールに抽出したもので耐病性を高めるフラボノイド類の他にアミノ酸、ミネラル、ビタミン、有機酸等の微量成分を含んだ栄養補助食品です。</p><table class="ptable"><tr><th>30g</th><td>8,640円</td></tr></table>'],
 ['巣蜜','100g 1,200円','sumitu1.jpg','sumitu1.jpg','<p>巣蜜は蜂蜜が貯まった巣を小さく切り分けたものです。適当な大きさにスプーン等で切り取り噛んで頂くと、口の中いっぱいに天然蜂蜜の風味が広がって自然の味が満喫できます。5～6回噛んで残ったカスは捨てて下さい。巣は蜂蜜が原料の蜜蝋ですからそのまま食べても構いません。糟屋郡や島根県で初夏の花盛りに作りました。</p><table class="ptable"><tr><th>100g</th><td>1,200円</td></tr></table>'],
 ['蜜蝋（みつろう）','スティック 110円／ブロック 1,100円','block1.jpg','block1.jpg','<p>蜜蜂が作り出す天然のロウです。ハンドクリームやロウソクの材料としてお使いいただけます。</p><table class="ptable"><tr><th>スティック（約8～10g）</th><td>110円</td></tr><tr><th>ブロック（100g）</th><td>1,100円</td></tr></table>']
].forEach(function(o){ITEMS.push({cat:'other',catJ:'その他（蜜蝋・ローヤルゼリー・プロポリス）',name:o[0],price:o[1],st:'ok',thumb:'img/'+o[2],img:'img/'+o[3],body:o[4],memo:o[0]})});
var CATS=[['all','すべて'],['honey','蜂蜜'],['jam','ジャム'],['gift','ギフト'],['other','その他'],['sold','完売・販売終了']];
var STT={ok:['ok','取扱中'],sold:['end','完売'],end:['end','2026年販売終了']};
var grid=$('#grid');
ITEMS.forEach(function(it,i){var b=document.createElement('button');b.type='button';b.className='card'+(it.st!=='ok'?' sold':'');b.dataset.cat=it.cat;b.dataset.st=it.st;
  var ph=it.thumb?'<div class="ph"><img src="'+it.thumb+'" alt="'+it.name+'" loading="lazy"></div>':'<div class="ph jam"><div class="hexi" style="--c:'+it.hex+'">'+(it.sub||'国産<br>天然')+'</div></div>';
  if(it.st!=='ok') ph=ph.replace('</div>','</div>').replace(/<\/div>$/,'<span class="ribbon">'+STT[it.st][1]+'</span></div>');
  b.innerHTML=ph+'<div class="bd"><span class="cat">'+it.catJ.split('（')[0]+'</span><h4>'+it.name+'</h4><span class="pr">'+it.price+'</span><span class="st"><span class="status '+STT[it.st][0]+'">'+STT[it.st][1]+'</span></span></div>';
  b.addEventListener('click',function(){openItem(i)});grid.appendChild(b)});
var fl=$('#filters');
CATS.forEach(function(c,i){var b=document.createElement('button');b.type='button';b.dataset.f=c[0];var n=ITEMS.filter(function(it){return c[0]==='all'||(c[0]==='sold'?it.st!=='ok':it.cat===c[0])}).length;b.innerHTML=c[1]+'<em>'+n+'</em>';if(!i)b.className='on';b.addEventListener('click',function(){setFilter(c[0])});fl.appendChild(b)});
function setFilter(f){$$('#filters button').forEach(function(b){b.classList.toggle('on',b.dataset.f===f)});var n=0;
  $$('.card').forEach(function(c){var show=f==='all'||(f==='sold'?c.dataset.st!=='ok':c.dataset.cat===f);c.classList.toggle('hide',!show);if(show){n++;c.animate&&c.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,delay:Math.min(n,8)*35,fill:'backwards'})}});return n}
window.__setFilter=setFilter;

/* ===== lightbox ===== */
var lb=$('#lb'), lp=$('#lbPanel');
function openLb(html,imgOnly){lp.className='panel'+(imgOnly?' imgonly':'');lp.innerHTML='<button type="button" class="close" aria-label="閉じる">×</button>'+html;lb.hidden=false;requestAnimationFrame(function(){lb.classList.add('show')});$('.close',lp).addEventListener('click',closeLb);document.body.style.overflow='hidden'}
function closeLb(){lb.classList.remove('show');setTimeout(function(){lb.hidden=true;lp.innerHTML=''},250);document.body.style.overflow=''}
lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)closeLb()});
function openImg(src,alt){openLb('<div class="pimg"><img src="'+src+'" alt="'+alt+'"></div>',true)}
function openItem(i){var it=ITEMS[i];
  openLb('<div class="pimg"><img src="'+it.img+'" alt="'+it.name+'"></div><div class="ptxt"><span class="cat" style="font-size:12px;color:#B9741B;letter-spacing:.1em">'+it.catJ+'</span><h3>'+it.name+'</h3><span class="status '+STT[it.st][0]+'">'+STT[it.st][1]+'</span>'+it.body+'<p class="note">※価格は全て税込です。</p>'+(it.st==='ok'?'<button type="button" class="btn gold add" id="addBtn">注文メモに追加</button>':'')+'</div>');
  var ab=$('#addBtn'); if(ab) ab.addEventListener('click',function(){addMemo(it.memo);closeLb()}); return it.name}
window.__openLb=openItem;
$('#catalogBtn').addEventListener('click',function(){openImg('img/gihuto.jpg','ギフトセット一覧')});
$('#mapImg').addEventListener('click',function(){openImg('img/image2.gif','久山養蜂場への案内図')});
$('#combImg').addEventListener('click',function(){openImg('img/sumitu1.jpg','久山巣蜜')});

/* ===== shipping ===== */
var REG=[['九州',707,0,2],['沖縄',1436,0,3],['中国',827,1,1],['関西',875,2,2],['四国',875,2,3],['中部・北陸',986,3,1],['東北',1448,4,1],['信越・関東',1216,4,2],['北海道',1634,5,0]];
var hm=$('#hexmap'), cur=0;
REG.forEach(function(r,i){var b=document.createElement('button');b.type='button';b.className='rg';b.style.width='19%';b.style.left=(r[2]*15.2)+'%';b.style.top=(r[3]*22+(r[2]%2?11:0))+'%';b.innerHTML='<span>'+r[0].replace('・','・<br>')+'<small>'+yen(r[1])+'</small></span>';b.addEventListener('click',function(){ship(i)});hm.appendChild(b)});
function ship(i,cool,collect,island){cur=i;if(cool!=null)$('#cool').checked=cool;if(collect!=null)$('#collect').checked=collect;if(island!=null)$('#island').checked=island;
  var r=REG[i];$$('.rg').forEach(function(b,j){b.classList.toggle('on',i===j)});
  $('#islandWrap').style.display=i===0?'':'none'; var isl=i===0&&$('#island').checked;
  var base=isl?970:r[1], c=$('#cool').checked?275:0, k=$('#collect').checked?300:0, t=base+c+k;
  $('#shipArea').textContent=r[0]+(isl?'（離島）':'')+'へのお届け';
  var tot=$('#shipTotal'); tot.innerHTML=t.toLocaleString('ja-JP')+'<small>円</small>'; tot.animate&&tot.animate([{transform:'scale(.92)',opacity:.4},{transform:'none',opacity:1}],{duration:300});
  $('#shipBreak').textContent='内訳：送料 '+yen(base)+(c?' ＋ クール便 275円':'')+(k?' ＋ コレクト便 300円':'');
  return t}
['cool','collect','island'].forEach(function(id){$('#'+id).addEventListener('change',function(){ship(cur)})});
window.__ship=ship; ship(0);

/* ===== order ===== */
$$('.tabs button').forEach(function(b){b.addEventListener('click',function(){setTab(b.dataset.tab)})});
function setTab(id){$$('.tabs button').forEach(function(b){b.classList.toggle('on',b.dataset.tab===id)});['tTel','tFax','tMail'].forEach(function(t){$('#'+t).hidden=t!==id});return id}
window.__setTab=setTab;
var purpose='', memo=[];
$$('#purpose button').forEach(function(b){b.addEventListener('click',function(){purpose=b.dataset.p;$$('#purpose button').forEach(function(x){x.classList.toggle('on',x===b)});updMail()})});
function addMemo(t){memo.push(t);renderMemo();toast('注文メモに追加しました：'+t.replace(/（.*/,''))}
function renderMemo(){var m=$('#memo');if(!memo.length){m.innerHTML='<span style="color:#8b6a45">注文メモは空です。商品カードの「注文メモに追加」で追加できます。</span>';}else{m.innerHTML='<b>注文メモ</b><ul>'+memo.map(function(t,i){return '<li><span>⬢ '+t+'</span><button type="button" data-i="'+i+'">削除</button></li>'}).join('')+'</ul>';$$('button',m).forEach(function(b){b.addEventListener('click',function(){memo.splice(+b.dataset.i,1);renderMemo()})})}updMail()}
function updMail(){var subj='蜂蜜注文'+purpose;$('#subjShow').textContent=subj;
  var body='久山養蜂場 御中\n\n御氏名：'+$('#fName').value+'\n御住所：'+$('#fAddr').value+'\nお電話番号：'+$('#fTel').value+'\n\n【ご注文内容】\n'+(memo.length?memo.map(function(t){return '・'+t}).join('\n')+'\n':'')+$('#fNote').value+'\n';
  var h='mailto:kohoen@fine.ocn.ne.jp?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body);$('#mailBtn').href=h;return h}
['fName','fTel','fAddr','fNote'].forEach(function(id){$('#'+id).addEventListener('input',updMail)});
window.__mailHref=function(){return decodeURIComponent(updMail())};
window.__purpose=function(i){$$('#purpose button')[i].click();return $('#subjShow').textContent};
$('#spMail').addEventListener('click',function(){setTab('tMail')});
renderMemo();
var tt;function toast(t){var e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('show')},2200)}
})();