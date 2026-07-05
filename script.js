// ═══════════════════════════════════
// SCRIPT.JS – Rw_9 Bio-Link Core Logic
// ═══════════════════════════════════

// ── SHARED ONLINE COUNTERS (CounterAPI v1 – free, keyless, real-time) ──
const RW9_CNT_NS   = 'rw967-rw9-biolink';
const RW9_CNT_BASE = `https://api.counterapi.dev/v1/${RW9_CNT_NS}`;

async function rw9CntGet(name) {
  const r = await fetch(`${RW9_CNT_BASE}/${name}`);
  if (!r.ok) throw new Error('counter get failed');
  const d = await r.json();
  return d.count;
}
async function rw9CntUp(name) {
  const r = await fetch(`${RW9_CNT_BASE}/${name}/up`);
  if (!r.ok) throw new Error('counter up failed');
  const d = await r.json();
  return d.count;
}
async function rw9CntDown(name) {
  const r = await fetch(`${RW9_CNT_BASE}/${name}/down`);
  if (!r.ok) throw new Error('counter down failed');
  const d = await r.json();
  return d.count;
}

// ── REUSABLE LOADING SCREEN (boot + language switch) ────────────────
function rw9RunLoader(opts, onDone) {
  opts = opts || {};
  const loadScreen = document.getElementById('loadScreen');
  const loadFill    = document.getElementById('loadFill');
  const loadPct     = document.getElementById('loadPct');
  const loadHint    = document.getElementById('loadHint');
  const loadLogo    = loadScreen.querySelector('.load-logo');
  const loadSub     = loadScreen.querySelector('.load-sub');
  if (!loadScreen) { if (onDone) onDone(); return; }

  if (opts.logoHTML) loadLogo.innerHTML = opts.logoHTML;
  if (opts.subText)  loadSub.textContent = opts.subText;

  loadScreen.style.display = 'flex';
  loadScreen.classList.remove('out');
  loadFill.style.width = '0%';
  loadPct.textContent = '0%';
  if (loadHint) loadHint.classList.remove('show');

  let pct = 0;
  const stepBase = opts.fast ? 14 : 8;
  const stepJit  = opts.fast ? 10 : 3;
  const stepMs   = opts.fast ? 32 : 55;

  function finish() {
    if (onDone) onDone();
    setTimeout(() => {
      loadScreen.classList.add('out');
      setTimeout(() => { loadScreen.style.display = 'none'; }, 650);
    }, 150);
  }

  function waitForInteraction() {
    if (loadHint) loadHint.classList.add('show');
    function trigger(e) {
      if (e.type === 'keydown' && e.key !== 'Enter') return;
      cleanup();
      finish();
    }
    function cleanup() {
      if (loadHint) loadHint.classList.remove('show');
      document.removeEventListener('keydown', trigger, true);
      loadScreen.removeEventListener('click', trigger, true);
    }
    document.addEventListener('keydown', trigger, true);
    loadScreen.addEventListener('click', trigger, true);
  }

  const timer = setInterval(() => {
    pct += Math.random() * stepJit + stepBase;
    if (pct >= 100) { pct = 100; clearInterval(timer); }
    loadFill.style.width = pct + '%';
    loadPct.textContent  = Math.floor(pct) + '%';
    if (pct >= 100) {
      if (opts.requireInteraction) {
        setTimeout(waitForInteraction, 200);
      } else {
        setTimeout(finish, opts.fast ? 120 : 250);
      }
    }
  }, stepMs);
}
window.rw9RunLoader = rw9RunLoader;

document.addEventListener('DOMContentLoaded', () => {

  // ── APPLY SAVED LANGUAGE IMMEDIATELY (before boot bar starts) ──
  const savedLang = window.RW9_I18N ? window.RW9_I18N.getLang() : 'de';
  if (window.RW9_I18N) window.RW9_I18N.applyTranslations(savedLang);
  if (window.RW9_I18N) window.RW9_I18N.initLangSwitcher();

  // ── BOOT LOADING SCREEN ──────────────────────────────────
  rw9RunLoader({ requireInteraction: true }, startApp);

  function startApp() {
    document.getElementById('mainCard').classList.add('show');
    document.querySelectorAll('.link-btn').forEach((b,i) => setTimeout(()=>b.classList.add('in'),120+i*90));
    if (typeof window.initMusic === 'function') window.initMusic();
    trackVisit();
    loadReactions();
  }

  // ── PARTICLES ───────────────────────────────────────────
  const canvas=document.getElementById('bgCanvas'), ctx=canvas.getContext('2d');
  let W,H,pts=[];
  const mouse={x:-9999,y:-9999}, COLS=['#00fff0','#7b2fff','#ffffff'];
  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  function mkP(){return{x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.28,a:Math.random()*.55+.08,c:COLS[Math.floor(Math.random()*3)],ts:Math.random()*.016+.004,td:Math.random()>.5?1:-1};}
  function drawLines(){for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);if(d<105){ctx.beginPath();ctx.strokeStyle=`rgba(0,255,240,${.05*(1-d/105)})`;ctx.lineWidth=.4;ctx.moveTo(pts[i].x,pts[i].y);ctx.lineTo(pts[j].x,pts[j].y);ctx.stroke();}}}
  function loop(){ctx.clearRect(0,0,W,H);drawLines();pts.forEach(p=>{p.a+=p.ts*p.td;if(p.a>.6||p.a<.04)p.td*=-1;const d=Math.hypot(p.x-mouse.x,p.y-mouse.y);if(d<85){p.x+=(p.x-mouse.x)/d*.7;p.y+=(p.y-mouse.y)/d*.7;}p.x+=p.vx;p.y+=p.vy;if(p.x<-8)p.x=W+8;if(p.x>W+8)p.x=-8;if(p.y<-8)p.y=H+8;if(p.y>H+8)p.y=-8;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=p.c;ctx.globalAlpha=p.a;ctx.fill();ctx.globalAlpha=1;});requestAnimationFrame(loop);}
  resize();for(let i=0;i<65;i++)pts.push(mkP());
  window.addEventListener('resize',resize);
  window.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});
  loop();

  // ── CARD TILT ───────────────────────────────────────────
  const mc=document.getElementById('mainCard');
  if(mc&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
    let fr;
    document.addEventListener('mousemove',e=>{cancelAnimationFrame(fr);fr=requestAnimationFrame(()=>{const r=mc.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width/2),dy=(e.clientY-(r.top+r.height/2))/(r.height/2);mc.style.transform=`perspective(900px) rotateX(${dy*-3}deg) rotateY(${dx*3}deg)`;});});
    document.addEventListener('mouseleave',()=>{mc.style.transition='transform .5s ease';mc.style.transform='perspective(900px) rotateX(0) rotateY(0)';});
    mc.addEventListener('mouseenter',()=>mc.style.transition='transform .1s ease');
  }

  // ── SLIDE TO PROFILE (animated from right) ───────────────
  const slidesWrap  = document.getElementById('slidesWrap');
  const avatarBtn   = document.getElementById('avatarWrapper');
  const backBtn     = document.getElementById('backBtn');
  const profileCard = document.getElementById('profileCard');

  function goProfile(){
    slidesWrap.classList.add('show-profile');
    setTimeout(()=>profileCard.classList.add('show'),80);
  }
  function goMain(){
    profileCard.classList.remove('show');
    slidesWrap.classList.remove('show-profile');
  }
  if(avatarBtn) avatarBtn.addEventListener('click', goProfile);
  if(backBtn)   backBtn.addEventListener('click', goMain);

  // ── REACTIONS (real, shared, online) — resets every refresh, so a new ──
  // page load can like/dislike again, same as a "new viewer" ────────────
  let likes    = parseInt(localStorage.getItem('rw9_likes_cache')||'0');
  let dislikes = parseInt(localStorage.getItem('rw9_dislikes_cache')||'0');
  let userLiked    = false;
  let userDisliked = false;

  function renderReactions(){
    document.getElementById('likeCount').textContent    = likes;
    document.getElementById('dislikeCount').textContent = dislikes;
    localStorage.setItem('rw9_likes_cache', likes);
    localStorage.setItem('rw9_dislikes_cache', dislikes);
  }

  async function loadReactions(){
    // show cached values instantly, then sync with the real global count
    renderReactions();
    try{
      const [l,d] = await Promise.all([rw9CntGet('likes'), rw9CntGet('dislikes')]);
      likes = l; dislikes = d;
      renderReactions();
    }catch(e){ /* offline / API unreachable → keep cached numbers */ }
  }

  function spawnFloat(btn,text,color){
    const el=document.createElement('div');
    el.className='float-num';el.textContent=text;el.style.color=color;
    el.style.cssText+=';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);pointer-events:none;font-weight:900;font-size:.85rem;z-index:10;';
    btn.style.position='relative';btn.appendChild(el);
    setTimeout(()=>el.remove(),900);
  }

  document.getElementById('likeBtn').addEventListener('click',function(){
    const btn=this, dislikeBtn=document.getElementById('dislikeBtn');
    if(userDisliked){
      dislikes=Math.max(0,dislikes-1);userDisliked=false;
      dislikeBtn.classList.remove('active');
      rw9CntDown('dislikes').then(c=>{dislikes=c;renderReactions();}).catch(()=>{});
    }
    if(!userLiked){
      likes++;userLiked=true;btn.classList.add('active','pop');
      spawnFloat(btn,'+1','#00c850');
      showToast(window.RW9_I18N ? window.RW9_I18N.t('toast.liked') : '👍 Danke! Das freut mich!');
      setTimeout(()=>btn.classList.remove('pop'),400);
      rw9CntUp('likes').then(c=>{likes=c;renderReactions();}).catch(()=>{});
    } else {
      likes=Math.max(0,likes-1);userLiked=false;btn.classList.remove('active');
      rw9CntDown('likes').then(c=>{likes=c;renderReactions();}).catch(()=>{});
    }
    renderReactions();
  });

  document.getElementById('dislikeBtn').addEventListener('click',function(){
    const btn=this, likeBtn=document.getElementById('likeBtn');
    if(userLiked){
      likes=Math.max(0,likes-1);userLiked=false;
      likeBtn.classList.remove('active');
      rw9CntDown('likes').then(c=>{likes=c;renderReactions();}).catch(()=>{});
    }
    if(!userDisliked){
      dislikes++;userDisliked=true;btn.classList.add('active','pop');
      spawnFloat(btn,'-1','#ff3c3c');
      setTimeout(()=>btn.classList.remove('pop'),400);
      rw9CntUp('dislikes').then(c=>{dislikes=c;renderReactions();}).catch(()=>{});
    } else {
      dislikes=Math.max(0,dislikes-1);userDisliked=false;btn.classList.remove('active');
      rw9CntDown('dislikes').then(c=>{dislikes=c;renderReactions();}).catch(()=>{});
    }
    renderReactions();
  });

  // ── VISITOR COUNTER + POPUP (real, global, shared) — every refresh ──
  // counts as a brand-new visitor, exactly like the reactions above ────
  async function trackVisit(){
    const el = document.getElementById('visitCount');
    const lang = window.RW9_I18N ? window.RW9_I18N.getLang() : 'de';
    const cached = localStorage.getItem('rw9_visits_cache');
    if (cached && el) el.textContent = window.RW9_I18N ? window.RW9_I18N.fmtNum(Number(cached), lang) : cached;

    try{
      const count = await rw9CntUp('visits');
      localStorage.setItem('rw9_visits_cache', String(count));
      if(el) el.textContent = window.RW9_I18N ? window.RW9_I18N.fmtNum(count, lang) : count;
    }catch(e){ /* offline / API unreachable → keep cached number shown above */ }
  }

  // Create backdrop
  const backdrop=document.createElement('div');
  backdrop.className='popup-backdrop';
  document.body.appendChild(backdrop);

  const visitCounter=document.getElementById('visitCounter');
  const visitPopup  =document.getElementById('visitPopup');
  const vpClose     =document.getElementById('visitPopupClose');

  function openVisitPopup(){
    const lang = window.RW9_I18N ? window.RW9_I18N.getLang() : 'de';
    const visits = localStorage.getItem('rw9_visits_cache')||'1';
    document.getElementById('vpVisits').textContent = window.RW9_I18N ? window.RW9_I18N.fmtNum(Number(visits), lang) : visits;
    document.getElementById('vpLikes').textContent  = window.RW9_I18N ? window.RW9_I18N.fmtNum(likes, lang) : likes;
    visitPopup.classList.add('open');
    backdrop.classList.add('open');
  }

  function closeVisitPopup(){
    vpClose.classList.add('closing-anim');
    visitPopup.classList.add('closing');
    backdrop.classList.remove('open');
    setTimeout(()=>{
      visitPopup.classList.remove('open','closing');
      vpClose.classList.remove('closing-anim');
    },350);
  }

  if(visitCounter) visitCounter.addEventListener('click', openVisitPopup);
  if(vpClose) vpClose.addEventListener('click', closeVisitPopup);
  backdrop.addEventListener('click', closeVisitPopup);

  // ── TOAST ───────────────────────────────────────────────
  function showToast(msg){
    const t=document.getElementById('toast');
    t.textContent=msg;t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'),2400);
  }
  window.showToast=showToast;

  // ── MODAL ───────────────────────────────────────────────
  const overlay=document.getElementById('modalOverlay');
  const openM=()=>{overlay.classList.add('open');};
  const closeM=()=>{overlay.classList.remove('open');};
  document.getElementById('datenschutzBtn').addEventListener('click',openM);
  document.getElementById('modalClose').addEventListener('click',closeM);
  document.getElementById('modalOk').addEventListener('click',closeM);
  overlay.addEventListener('click',e=>{if(e.target===overlay)closeM();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM();});

  // ── CONTACT MODAL ───────────────────────────────────────
  const contactOverlay = document.getElementById('contactOverlay');
  const contactBtn     = document.getElementById('contactBtn');
  const contactClose   = document.getElementById('contactClose');
  const contactCopy    = document.getElementById('contactCopy');

  if(contactBtn && contactOverlay){
    const openC  = () => contactOverlay.classList.add('open');
    const closeC = () => contactOverlay.classList.remove('open');
    contactBtn.addEventListener('click', openC);
    if(contactClose) contactClose.addEventListener('click', closeC);
    contactOverlay.addEventListener('click', e=>{ if(e.target===contactOverlay) closeC(); });
    document.addEventListener('keydown', e=>{ if(e.key==='Escape' && contactOverlay.classList.contains('open')) closeC(); });

    if(contactCopy) contactCopy.addEventListener('click', async () => {
      const name = document.getElementById('contactName').textContent.trim();
      try{
        await navigator.clipboard.writeText(name);
      }catch(e){
        const ta=document.createElement('textarea');
        ta.value=name;ta.style.position='fixed';ta.style.opacity='0';
        document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy');}catch(_){}
        ta.remove();
      }
      contactCopy.classList.add('copied');
      showToast(window.RW9_I18N ? window.RW9_I18N.t('contact.copied') : '✅ Name kopiert!');
      setTimeout(()=>contactCopy.classList.remove('copied'),1200);
    });
  }

  // ── SPOTIFY TIP ─────────────────────────────────────────
  const spotifyTip=document.getElementById('spotifyTip');
  if(spotifyTip) spotifyTip.addEventListener('click',()=>{
    window.open('https://open.spotify.com/playlist/0SfXKT65MSbypPLInItqIm','_blank');
  });

  // Also make player-info click go to Spotify
  const playerInfo=document.querySelector('.player-info');
  if(playerInfo) playerInfo.addEventListener('click',()=>{
    window.open('https://open.spotify.com/playlist/0SfXKT65MSbypPLInItqIm','_blank');
  });

  // ── EASTER EGG (Konami Code) ────────────────────────────
  const KONAMI=[38,38,40,40,37,39,37,39,66,65];
  let ki=0;
  document.addEventListener('keydown',e=>{
    if(e.keyCode===KONAMI[ki]){ki++;if(ki===KONAMI.length){triggerEasterEgg();ki=0;}}else ki=0;
  });
  // Also: triple-click on copyright
  let clickCount=0,clickTimer;
  const copy=document.querySelector('.copyright');
  if(copy) copy.addEventListener('click',()=>{
    clickCount++;
    clearTimeout(clickTimer);
    clickTimer=setTimeout(()=>clickCount=0,600);
    if(clickCount>=3){triggerEasterEgg();clickCount=0;}
  });

  function triggerEasterEgg(){
    const ee=document.getElementById('easterEgg');
    if(!ee)return;
    ee.classList.add('show');
    showToast(window.RW9_I18N ? window.RW9_I18N.t('easterEgg.text') : '🥚 Easter Egg gefunden!');
    setTimeout(()=>ee.classList.remove('show'),3500);
  }

});
