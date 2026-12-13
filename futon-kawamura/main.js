(function(){
var intro=document.getElementById('intro'),done=false;
var st=document.getElementById('stars');
for(var i=0;i<34;i++){var s=document.createElement('i');s.style.left=(Math.random()*100)+'%';s.style.top=(Math.random()*60)+'%';s.style.animationDelay=(Math.random()*2.4)+'s';st.appendChild(s);}
function endIntro(){if(done)return;done=true;intro.classList.add('out');document.body.classList.remove('lock');setTimeout(function(){intro.style.display='none';},600);}
if(/[?&]nointro/.test(location.search)){intro.style.display='none';done=true;document.body.classList.remove('lock');}
else{setTimeout(endIntro,3250);}
document.getElementById('skip').addEventListener('click',endIntro);
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter'||e.key===' '||e.key==='Spacebar')){e.preventDefault();endIntro();}else if(e.key==='Escape'){closeModal();closeMenu();}});
var mb=document.getElementById('menuBtn'),menu=document.getElementById('menu');
function closeMenu(){menu.classList.remove('on');mb.classList.remove('on');mb.setAttribute('aria-expanded','false');if(done)document.body.classList.remove('lock');}
mb.addEventListener('click',function(){var on=!menu.classList.contains('on');menu.classList.toggle('on',on);mb.classList.toggle('on',on);mb.setAttribute('aria-expanded',on?'true':'false');document.body.classList.toggle('lock',on);});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu);});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
document.querySelectorAll('.tabs button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.tabs button').forEach(function(x){x.classList.toggle('on',x===b);});document.querySelectorAll('.panel').forEach(function(p){p.classList.toggle('on',p.id===b.dataset.t);});});});
var modal=document.getElementById('modal'),mi=modal.querySelector('img'),mp=modal.querySelector('p');
function closeModal(){modal.classList.remove('on');modal.setAttribute('aria-hidden','true');}
document.querySelectorAll('img.zoom').forEach(function(im){im.addEventListener('click',function(){mi.src=im.getAttribute('src');mi.alt=im.alt;mp.textContent=im.dataset.cap||im.alt;modal.classList.add('on');modal.setAttribute('aria-hidden','false');});});
modal.addEventListener('click',function(e){if(e.target!==mi)closeModal();});
function yen(n){return n.toLocaleString('ja-JP');}
var cot={kake:[25000,23000,21000],shiki:[28000,24000,19800]};
function rc(k){document.getElementById('cotton').innerHTML=['A','B','C'].map(function(c,i){return '<div class="pcard"><h4>'+c+'コース</h4><div class="y">'+yen(cot[k][i])+'<small>円</small></div><div class="l">'+'側生地の品質違い'+'</div></div>';}).join('');}
var dn=[['ポリエステル混 とくとく無地コース',[21780,32780,18700],'側生地 ポリエステル85％・綿15％／ホワイトダックダウン85％'],['ポリエステル混 とくとく柄物コース',[26290,39435,18150],'側生地 ポリエステル85％・綿15％／ホワイトダックダウン85％'],['お手軽コース',[37620,53284,24860],'側生地 綿100％／ホワイトダックダウン85％'],['サービス標準コース',[47520,67144,34760],'側生地 超長綿100％／ホワイトダックダウン85％'],['標準コース',[65340,91300,40700],'側生地 超長綿100％／欧州産ホワイトダックダウン90％'],['こだわりコース',[77550,107910,45650],'側生地 高級超長綿100％／欧州産ホワイトグースダウン93％'],['スペシャルコース',[108900,151140,67100],'側生地 最高級超長綿100％／欧州産ホワイトマザーグースダウン93％']];
function rd(k){var mx=Math.max.apply(null,dn.map(function(d){return d[1][k];}));document.getElementById('down').innerHTML=dn.map(function(d,i){return '<div class="dc'+(i===6?' top':'')+'"><h5>'+d[0]+'</h5><div class="y">'+yen(d[1][k])+'<small>円</small></div><p>'+d[2]+'</p><div class="bar"><i style="width:'+Math.round(d[1][k]/mx*100)+'%"></i></div></div>';}).join('');}
function sz(id,fn){var w=document.getElementById(id);w.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b);});fn(b.dataset.k);});});}
rc('kake');rd(0);sz('cottonSz',rc);sz('downSz',function(k){rd(+k);});
})();