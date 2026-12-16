/* ============ EDIT ME ============ */
// Gallery photos (photos/ folder). Add more lines if you have more photos.
const PHOTOS = ['photos/1.jpg','photos/2.jpg','photos/3.jpg','photos/4.jpg','photos/5.jpg','photos/6.jpg'];
const NOTES = [
  {i:'😂', t:'LMTO: Yeah Karon Kharap kotha bola jabena'},
  {i:'🥹', t:'BHai is Universal'},
  {i:'🤖', t:'VC Ay GAN shuni'},
  {i:'🐸', t:'Eita na Banglay Ay!! '},
  {i:'🤣', t:'Ei Snap de!! Streaks venge jacche'},
  {i:'🎧', t:'Eta kintu Naiseeee'},
  {i:'🤡', t:'shor -,-'},
  {i:'🫦', t:'BHalo hoite poysha Lage na'}
];
const GIFTS = [
  {i:'🎁', t:'Pera hoile knock dish!! 📲'},
  {i:'🍫', t:'Call dish asi 😜'},
  {i:'💰', t:'Janaish pera nai'},
  {i:'💸', t:'Ganta shei shunis 🎶'},
  {i:'🎸', t:'Update dish'},
  {i:'🍰', t:'Wishing a year full of good sleep, good food and good people. 😴'}
];
const CONFIG = { musicFile:'music/bg.mp3' }; // put an mp3 here (optional)
/* ================================= */

const $ = s => document.querySelector(s);
const timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
const clearTimers = () => { while(timers.length) clearTimeout(timers.pop()); };

/* floating stars */
(function(){
  const sky = $('#sky'), sym = ['✦','✧','⭐','✨','💜','🌸','•'];
  for(let i=0;i<22;i++){
    const s = document.createElement('span');
    s.className='star'; s.textContent = sym[i % sym.length];
    s.style.left = Math.random()*100+'%';
    s.style.fontSize = (10+Math.random()*22)+'px';
    s.style.color = ['#fff','#9b7ad8','#ff8fb7'][i%3];
    s.style.animationDuration = (9+Math.random()*10)+'s';
    s.style.animationDelay = (-Math.random()*18)+'s';
    sky.appendChild(s);
  }
})();

/* animated letters */
function animateText(el){
  const txt = el.dataset.text; el.textContent='';
  let d = 0;
  txt.split(' ').forEach((word,wi,arr)=>{
    const w = document.createElement('span'); w.style.whiteSpace='nowrap'; w.style.display='inline-block';
    [...word].forEach(c=>{
      const s = document.createElement('span'); s.className='ch'; s.textContent=c;
      s.style.animationDelay=(d++*0.04)+'s'; w.appendChild(s);
    });
    el.appendChild(w);
    if(wi<arr.length-1){ el.appendChild(document.createTextNode(' ')); d++; }
  });
}

/* page navigation */
let current = 'p1';
function go(id){
  clearTimers();
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const page = document.getElementById(id);
  page.classList.add('active'); page.scrollTop = 0; current = id;
  page.querySelectorAll('.anim-text').forEach(animateText);
  loadDecor(id);
  if(id==='final') loadFinalPic();
  if(id==='flower') loadFlowerPic();
  if(id==='flower'){ petals(); later(()=>go('final'),3000); }
  if(id==='p2') later(()=>go('p3'),3000);
  if(id==='p3') later(()=>go('p4'),2000);
  if(id==='p4'){ later(()=>bigConfetti(),500); later(()=>bigConfetti(),2200); }
  if(id==='final'){ later(()=>bigConfetti(),600); }
}
document.addEventListener('click',e=>{
  const b = e.target.closest('[data-go]'); if(b) go(b.dataset.go);
});

/* confetti */
const cv = $('#confetti'), ctx = cv.getContext('2d'); let parts = [], raf = null;
function resize(){ cv.width = innerWidth*devicePixelRatio; cv.height = innerHeight*devicePixelRatio; }
addEventListener('resize',resize); resize();
const COL = ['#9b7ad8','#cdb8f0','#ff8fb7','#ffd3e2','#ffe08a','#ffffff','#8fd3ff'];
function burst(x,y,n=90){
  const dpr = devicePixelRatio;
  for(let i=0;i<n;i++){
    const a = Math.random()*Math.PI*2, v = (4+Math.random()*9)*dpr;
    parts.push({x:x*dpr,y:y*dpr,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5*dpr,
      w:(6+Math.random()*6)*dpr,h:(4+Math.random()*5)*dpr,r:Math.random()*6,vr:(Math.random()-.5)*.4,
      c:COL[Math.floor(Math.random()*COL.length)],life:0});
  }
  if(!raf) loop();
}
function bigConfetti(){
  const w=innerWidth,h=innerHeight;
  burst(w/2,h*0.4,160); burst(w*0.2,h*0.5,90); burst(w*0.8,h*0.5,90);
  for(let i=0;i<70;i++) parts.push({x:Math.random()*cv.width,y:-20,vx:(Math.random()-.5)*3,vy:(2+Math.random()*4)*devicePixelRatio,
    w:8*devicePixelRatio,h:5*devicePixelRatio,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:COL[i%COL.length],life:0});
  if(!raf) loop();
}
function loop(){
  ctx.clearRect(0,0,cv.width,cv.height);
  parts = parts.filter(p=>p.life<260 && p.y<cv.height+40);
  for(const p of parts){
    p.life++; p.vy += .22*devicePixelRatio; p.vx *= .99; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r);
    ctx.globalAlpha = Math.max(0,1-p.life/260); ctx.fillStyle=p.c; ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h); ctx.restore();
  }
  raf = parts.length ? requestAnimationFrame(loop) : null;
  if(!raf) ctx.clearRect(0,0,cv.width,cv.height);
}
document.addEventListener('pointerdown',e=>{ if(current==='final'||current==='p4') burst(e.clientX,e.clientY,30); });

/* notes */
let notesOpen = 0;
function buildNotes(){
  const g = $('#notesGrid'); g.innerHTML=''; notesOpen = 0; $('#notesNext').classList.add('hidden');
  NOTES.forEach(n=>{
    const b = document.createElement('button'); b.className='flip';
    b.innerHTML = `<div class="flip-in"><div class="face front">${n.i}</div><div class="face back">${n.t}</div></div>`;
    b.onclick = ()=>{
      if(b.classList.contains('open')) return;
      b.classList.add('open'); notesOpen++;
      const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,25);
      if(notesOpen>=3) $('#notesNext').classList.remove('hidden');
    };
    g.appendChild(b);
  });
}

/* image probe: tries jpg/jpeg/png/webp (+ uppercase) and calls back with the first that loads */
const EXTS=['jpg','jpeg','png','webp','JPG','JPEG','PNG'];
function probe(base,cb){
  let i=0;
  (function next(){
    if(i>=EXTS.length) return cb(null);
    const u=base+'.'+EXTS[i++], im=new Image();
    im.onload=()=>cb(u); im.onerror=next; im.src=u;
  })();
}

/* optional photos on every page: photos/pages/<page>-<top|bottom|left|right>.jpg */
const decorDone={};
function loadDecor(id){
  if(decorDone[id]) return; decorDone[id]=1;
  const page=document.getElementById(id);
  ['top','bottom','left','right'].forEach(pos=>probe('photos/pages/'+id+'-'+pos,u=>{
    if(!u) return;
    const d=document.createElement('div'); d.className='deco deco-'+pos;
    d.innerHTML='<img alt="" src="'+u+'">';
    page.appendChild(d); page.classList.add('has-'+pos);
  }));
}
let flowerDone=false;
function loadFlowerPic(){
  if(flowerDone) return; flowerDone=true;
  probe('photos/pages/flower-main',u=>{
    if(!u) return;
    const box=$('#flowerPic'); box.querySelector('img').src=u; box.hidden=false;
  });
}
let finalDone=false;
function loadFinalPic(){
  if(finalDone) return; finalDone=true;
  probe('photos/pages/final-main',u=>{
    if(!u) return;
    const box=$('#finalPic'); box.querySelector('img').src=u; box.hidden=false;
  });
}

/* museum: tap to reveal, no captions */
function buildGallery(){
  const g=$('#gallery'); g.innerHTML='';
  PHOTOS.forEach(u=>{
    const b=document.createElement('button'); b.className='polaroid';
    b.innerHTML='<div class="ph"><img alt="" src="'+u+'"><div class="cover"><span>✨<br>Tap to reveal</span></div></div>';
    const img=b.querySelector('img');
    img.onerror=()=>{ img.parentNode.querySelector('.cover').insertAdjacentHTML('beforebegin','<span style="font-size:2.6rem">📷</span>'); img.remove(); };
    b.onclick=()=>{
      if(!b.classList.contains('revealed')){
        b.classList.add('revealed');
        const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,30);
      } else b.classList.toggle('pop');
    };
    g.appendChild(b);
  });
}

/* falling petals on the flower page */
function petals(){
  const sym=['🌸','🌷','🌼','💮','🌺'], list=[];
  for(let i=0;i<22;i++){
    const p=document.createElement('span'); p.className='petal'; p.textContent=sym[i%sym.length];
    p.style.left=Math.random()*100+'%'; p.style.fontSize=(18+Math.random()*20)+'px';
    p.style.animationDuration=(2.6+Math.random()*2.2)+'s'; p.style.animationDelay=(Math.random()*1.4)+'s';
    document.body.appendChild(p); list.push(p);
  }
  setTimeout(()=>list.forEach(p=>p.remove()),6000);
}

/* light / dark mode */
function applyTheme(dark){
  document.body.classList.toggle('dark',dark);
  $('#themeBtn').textContent = dark ? '☀️' : '🌙';
  $('#themeMeta').setAttribute('content', dark ? '#1d1433' : '#cdb8f0');
}
$('#themeBtn').onclick=()=>{
  const d=!document.body.classList.contains('dark'); applyTheme(d);
  try{ localStorage.setItem('nazah-theme', d?'dark':'light'); }catch(e){}
};
try{ applyTheme(localStorage.getItem('nazah-theme')==='dark'); }catch(e){}

/* gifts */
let giftsOpen = 0;
function buildGifts(){
  const g = $('#giftGrid'), m = $('#giftMsg'); g.innerHTML=''; giftsOpen=0;
  m.className='gift-msg'; m.textContent=''; $('#giftsNext').classList.add('hidden');
  GIFTS.forEach(x=>{
    const b = document.createElement('button'); b.className='gift'; b.textContent='🎁';
    b.onclick = ()=>{
      if(!b.classList.contains('opened')){ b.classList.add('opened'); giftsOpen++; }
      b.textContent = x.i; m.textContent = x.t; m.classList.remove('show'); void m.offsetWidth; m.classList.add('show');
      const r=b.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,35);
      if(giftsOpen>=3) $('#giftsNext').classList.remove('hidden');
    };
    g.appendChild(b);
  });
}

/* final buttons */
$('#celebrate').onclick = bigConfetti;
$('#replay').onclick = ()=>{ buildNotes(); buildGallery(); buildGifts(); go('p1'); };

/* optional music */
(function(){
  const btn = $('#musicBtn'), a = new Audio(); a.loop = true; a.src = CONFIG.musicFile;
  a.addEventListener('canplaythrough',()=>{ btn.hidden = false; },{once:true});
  btn.onclick = ()=>{ if(a.paused){ a.play(); btn.classList.remove('off'); } else { a.pause(); btn.classList.add('off'); } };
  btn.classList.add('off');
  // first tap on the site starts the music (browsers require a user tap)
  document.addEventListener('click',()=>{ if(!btn.hidden && a.paused && btn.classList.contains('off') && !a._manual){ a.play().then(()=>btn.classList.remove('off')).catch(()=>{}); a._manual=true; } },{once:true});
})();

buildNotes(); buildGallery(); buildGifts();
loadDecor('p1');
document.querySelectorAll('#p1 .anim-text').forEach(animateText);
