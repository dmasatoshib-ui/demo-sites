(function(){
var intro=document.getElementById('intro'),body=document.body,done=false;
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function finish(){if(done)return;done=true;intro.classList.add('out');body.classList.remove('lock');setTimeout(function(){intro.style.display='none';},750);reveal();setTimeout(startSl,2600);}
window.__introDone=function(){return done&&getComputedStyle(intro).display==='none';};
var t=setTimeout(finish,rm?900:2900);
intro.addEventListener('click',function(){clearTimeout(t);finish();});
document.addEventListener('keydown',function(e){if(!done&&(e.key==='Escape'||e.key==='Enter')){clearTimeout(t);finish();}});
// header / bar
var hd=document.getElementById('hd'),bar=document.querySelector('.bar');
function onS(){var y=window.scrollY;hd.classList.toggle('solid',y>30);bar.classList.toggle('on',y>320);}
window.addEventListener('scroll',onS,{passive:true});onS();
// drawer
var bg=document.getElementById('burger'),dr=document.getElementById('drawer');
function setDr(o){dr.classList.toggle('on',o);bg.setAttribute('aria-expanded',o);dr.setAttribute('aria-hidden',!o);hd.classList.toggle('solid',o||window.scrollY>30);}
bg.addEventListener('click',function(){setDr(!dr.classList.contains('on'));});
dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setDr(false);});});
// reveal
var io=null;
function reveal(){if(!('IntersectionObserver' in window)){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return;}
 if(io)return;io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px',threshold:.08});
 document.querySelectorAll('.rv').forEach(function(e,i){var r=e.getBoundingClientRect();if(r.top<innerHeight){e.style.transitionDelay=(Math.min(i,6)*0.08)+'s';}io.observe(e);});}
// slides
var sl=[].slice.call(document.querySelectorAll('.sl')),si=0;
var slT=null;function startSl(){if(rm||slT)return;slT=setInterval(function(){sl[si].classList.remove('on');si=(si+1)%sl.length;sl[si].classList.add('on');},4600);}
// tabs
document.querySelectorAll('.tab').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.tab').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b);});document.querySelectorAll('.menu').forEach(function(m){m.classList.toggle('on',m.id===b.dataset.t);});});});
// lightbox
var lb=document.getElementById('lb'),li=document.getElementById('lb-img'),lc=document.getElementById('lb-cap');
document.querySelectorAll('.zoom').forEach(function(f){f.addEventListener('click',function(){var im=f.querySelector('img');li.src=im.getAttribute('src');li.alt=im.alt;lc.textContent=f.dataset.cap||'';lb.classList.add('on');lb.setAttribute('aria-hidden','false');});});
function closeLb(){lb.classList.remove('on');lb.setAttribute('aria-hidden','true');}
lb.addEventListener('click',closeLb);document.addEventListener('keydown',function(e){if(e.key==='Escape')closeLb();});
// LA time status (hours as listed on Google Maps)
try{
 var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());
 var o={};p.forEach(function(x){o[x.type]=x.value});
 var wd={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[o.weekday],h=(+o.hour)%24,mi=+o.minute,m=h*60+mi;
 var late=function(d){return d===5||d===6};
 var prev=(wd+6)%7,st='',open=false;
 var h12=h%12===0?12:h%12,hhmm=h12+':'+(mi<10?'0':'')+mi+' '+(h<12?'AM':'PM');
 if(m>=690&&m<840){open=true;st='Open now · Lunch until 2:00 PM';}
 else if(m>=1020&&m<1320){open=true;st='Open now · Dinner until '+(late(wd)?'1:00 AM':'10:00 PM');}
 else if(m>=1320&&late(wd)){open=true;st='Open now · Dinner until 1:00 AM';}
 else if(m<60&&late(prev)){open=true;st='Open now · Dinner until 1:00 AM';}
 else if(m<690){st='Closed now · Opens at 11:30 AM';}
 else if(m<1020){st='Closed now · Dinner from 5:00 PM';}
 else{st='Closed for today';}
 var el=document.getElementById('status');el.classList.toggle('open',open);
 document.getElementById('status-now').textContent='Los Angeles time '+hhmm;document.getElementById('status-t').textContent=st;
 var tr=document.querySelector('tr[data-d="'+wd+'"]');if(tr)tr.classList.add('today');
}catch(e){}
})();
