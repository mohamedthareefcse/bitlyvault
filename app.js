// ── VAULT DATA ──
let vault = [
  { id:1, site:'GitHub', url:'https://github.com', icon:'🐙', user:'dev@example.com', pw:'G!thub#2024xZ', strength:'strong' },
  { id:2, site:'Google', url:'https://google.com', icon:'🔍', user:'user@gmail.com', pw:'G00gl3Secure!', strength:'strong' },
  { id:3, site:'Netflix', url:'https://netflix.com', icon:'🎬', user:'user@email.com', pw:'Nflx@pass1', strength:'medium' },
  { id:4, site:'Twitter', url:'https://twitter.com', icon:'🐦', user:'@user_handle', pw:'tw1t3r_weak', strength:'weak' },
];

let loggedIn = false;
let confirmedShards = new Set();

// ── SCREEN ROUTING ──
const allScreens = ['home','login','register','about','contact'];
function goScreen(s) {
  allScreens.forEach(id => {
    const el = document.getElementById('screen-' + id);
    if(el) { el.style.display = 'none'; el.classList.remove('active'); }
  });
  document.getElementById('appShell').style.display = 'none';
  ['nb-home','nb-about','nb-contact','nb-login'].forEach(id => {
    const b = document.getElementById(id); if(b) b.classList.remove('active');
  });
  const target = document.getElementById('screen-' + s);
  if(target){ target.style.display='block'; target.classList.add('active'); }
  const navMap = {home:'nb-home',about:'nb-about',contact:'nb-contact',login:'nb-login',register:'nb-login'};
  if(navMap[s]){ const b=document.getElementById(navMap[s]); if(b)b.classList.add('active'); }
  if(s==='vault') showVault();
}

function showVault() {
  document.getElementById('appShell').style.display = 'flex';
  allScreens.forEach(id => {
    const el = document.getElementById('screen-' + id);
    if(el){ el.style.display='none'; el.classList.remove('active'); }
  });
  switchTab('vault');
  renderVault();
  setTimeout(() => {
    const f = document.getElementById('strengthFill');
    if(f) f.style.width = '72%';
  }, 300);
}

// ── SIDEBAR TABS ──
function switchTab(t) {
  document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.screen[id^="screen-"]').forEach(el => {
    if(el.closest('.app-shell')) { el.style.display='none'; el.classList.remove('active'); }
  });
  const tabEl = document.getElementById('tab-' + t);
  if(tabEl) tabEl.classList.add('active');
  const screenEl = document.getElementById('screen-' + t);
  if(screenEl){ screenEl.style.display='block'; screenEl.classList.add('active'); }
  if(t==='generator') generatePw();
  if(t==='recovery') renderShards();
  if(t==='audit') renderAudit();
  if(t==='logins') renderLogins();
}

// ── VAULT RENDER ──
function renderVault(filter='') {
  const tbody = document.getElementById('vaultBody');
  const filtered = vault.filter(v =>
    v.site.toLowerCase().includes(filter.toLowerCase()) ||
    v.user.toLowerCase().includes(filter.toLowerCase())
  );
  tbody.innerHTML = filtered.map(v => `
    <tr>
      <td><div class="site-cell"><div class="favicon">${v.icon}</div>${v.site}</div></td>
      <td><span style="color:var(--cyan);font-size:.8rem">${v.url}</span></td>
      <td>${v.user}</td>
      <td><span class="pw-mask">•••••••••••</span></td>
      <td><span class="tag ${v.strength}">${v.strength}</span></td>
      <td><div class="action-btns">
        <button class="icon-btn" onclick="revealPw(${v.id})" title="Reveal">👁️</button>
        <button class="icon-btn" onclick="copyPw(${v.id})" title="Copy">📋</button>
        <button class="icon-btn" title="Edit">✏️</button>
        <button class="icon-btn" onclick="deleteEntry(${v.id})" title="Delete" style="color:var(--red)">🗑️</button>
      </div></td>
    </tr>
  `).join('');
  document.getElementById('stat-total').textContent = vault.length;
  document.getElementById('badge-count').textContent = vault.length;
}

function filterVault() {
  renderVault(document.getElementById('searchInput').value);
}
function revealPw(id) {
  const entry = vault.find(v=>v.id===id);
  if(entry) showToast('Password: ' + entry.pw);
}
function copyPw(id) {
  const entry = vault.find(v=>v.id===id);
  if(entry){ navigator.clipboard?.writeText(entry.pw); showToast('Password copied to clipboard ✓'); }
}
function deleteEntry(id) {
  vault = vault.filter(v=>v.id!==id); renderVault();
}

// ── LOGINS RENDER ──
function renderLogins() {
  const tbody = document.getElementById('loginsBody');
  tbody.innerHTML = vault.map(v=>`
    <tr>
      <td><div class="site-cell"><div class="favicon">${v.icon}</div>${v.site}</div></td>
      <td>${v.user}</td>
      <td style="color:var(--subtle);font-size:.8rem">Just now</td>
    </tr>`).join('');
}

// ── ADD MODAL ──
function openAddModal(){ document.getElementById('addModal').classList.add('open'); }
function closeModal(){ document.getElementById('addModal').classList.remove('open'); }
function autoFillPw(){
  document.getElementById('newPw').value = generatePassword(16);
}
function saveCredential() {
  const site = document.getElementById('newSite').value.trim();
  const url = document.getElementById('newUrl').value.trim();
  const user = document.getElementById('newUser').value.trim();
  const pw = document.getElementById('newPw').value;
  if(!site||!user||!pw){ showToast('⚠️ Fill all required fields'); return; }
  const icons = ['💡','🌟','⚡','🔥','💎','🚀','🎯','🌈'];
  vault.push({
    id: Date.now(), site, url: url||'#',
    icon: icons[Math.floor(Math.random()*icons.length)],
    user, pw,
    strength: pw.length >= 14 ? 'strong' : pw.length >= 10 ? 'medium' : 'weak'
  });
  renderVault();
  closeModal();
  showToast('Credential saved & encrypted ✓');
  ['newSite','newUrl','newUser','newPw'].forEach(id=>document.getElementById(id).value='');
}

// ── GENERATOR ──
const toggles = {upper:true, lower:true, num:true, sym:true};
function togToggle(k) {
  toggles[k] = !toggles[k];
  document.getElementById('tog-'+k).classList.toggle('on', toggles[k]);
}
function updateLen() {
  document.getElementById('lenVal').textContent = document.getElementById('lengthSlider').value;
}
function generatePassword(len) {
  let chars = '';
  if(toggles.upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if(toggles.lower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if(toggles.num)   chars += '0123456789';
  if(toggles.sym)   chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  if(!chars) chars = 'abcdefghijklmnopqrstuvwxyz';
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr).map(n=>chars[n%chars.length]).join('');
}
function generatePw() {
  const len = parseInt(document.getElementById('lengthSlider')?.value||16);
  const pw = generatePassword(len);
  document.getElementById('genOutput').textContent = pw;
}
function copyGen() {
  const t = document.getElementById('genOutput').textContent;
  navigator.clipboard?.writeText(t);
  showToast('Password copied ✓');
}

// ── RECOVERY ──
const shards = [
  {id:1,name:'Alice (Trusted)',icon:'👩'},
  {id:2,name:'Bob (Recovery)',icon:'👨'},
  {id:3,name:'Carol (Backup)',icon:'👩💼'},
  {id:4,name:'Device Key',icon:'💻'},
  {id:5,name:'Email Shard',icon:'📧'},
  {id:6,name:'IPFS Node',icon:'🌐'},
];
function renderShards() {
  const grid = document.getElementById('shardGrid');
  grid.innerHTML = shards.map(s=>`
    <div class="shard-card ${confirmedShards.has(s.id)?'confirmed':''}" onclick="confirmShard(${s.id})">
      <div class="shard-icon">${s.icon}</div>
      <div class="shard-name">${s.name}</div>
      <div class="shard-status">${confirmedShards.has(s.id)?'✅ Confirmed':'Click to confirm'}</div>
    </div>`).join('');
  updateQuorum();
}
function confirmShard(id) {
  confirmedShards.add(id); renderShards();
}
function updateQuorum() {
  const count = confirmedShards.size;
  const needed = 3;
  document.getElementById('quorumLabel').textContent = `${count} / ${needed} confirmed`;
  document.getElementById('quorumFill').style.width = Math.min(100, (count/needed)*100) + '%';
  const btn = document.getElementById('recoverBtn');
  if(count >= needed) {
    btn.style.opacity='1'; btn.style.pointerEvents='auto'; btn.disabled=false;
    btn.onclick = () => { showToast('🔓 Vault recovered successfully!'); confirmedShards.clear(); renderShards(); };
  } else {
    btn.style.opacity='.4'; btn.style.pointerEvents='none'; btn.disabled=true;
  }
}

// ── AUDIT LOG ──
const auditEntries = [
  {type:'success', event:'ZKP Authentication', meta:'Device: Chrome/Linux · Location: Bangalore, IN', time:'14:32:01'},
  {type:'info',    event:'Vault Sync (IPFS)',   meta:'6 shards distributed · 4,600+ nodes', time:'14:31:55'},
  {type:'success', event:'Password Added',      meta:'Service: GitHub · AES-GCM encrypted', time:'14:28:10'},
  {type:'warning', event:'Login from New Device', meta:'Firefox/Windows · Contextual MFA triggered', time:'13:15:44'},
  {type:'success', event:'MFA Verified',        meta:'Biometric hash + Device ID confirmed', time:'13:15:51'},
  {type:'info',    event:'Anomaly Scan',         meta:'No threats detected · 95% confidence', time:'12:00:00'},
  {type:'danger',  event:'Failed Auth Attempt',  meta:'Unknown device · Blocked by ZKP layer', time:'09:41:22'},
];
function renderAudit() {
  document.getElementById('auditLog').innerHTML = auditEntries.map(e=>`
    <div class="log-entry">
      <div class="log-dot ${e.type}"></div>
      <div class="log-content">
        <div class="log-event">${e.event}</div>
        <div class="log-meta">${e.meta}</div>
      </div>
      <div class="log-time">${e.time}</div>
    </div>`).join('');
}

// ── LOGIN FLOW ──
function sendOTP() {
  const ph = document.getElementById('loginPhone').value.trim();
  if(ph.length < 10){ showToast('⚠️ Enter a valid mobile number'); return; }
  document.getElementById('sendOtpBtn').style.display='none';
  document.getElementById('otpSection').style.display='block';
  // Auto-focus first OTP box
  setTimeout(()=>{
    document.getElementById('o1').focus();
    // Demo: auto-fill OTP after 1.5s
    setTimeout(()=>{
      ['1','2','3','4','5','6'].forEach((d,i)=>{
        document.getElementById('o'+(i+1)).value=d;
      });
      showToast('OTP sent to your number ✓');
    }, 1500);
  }, 200);

  // OTP navigation
  document.querySelectorAll('.otp-digit').forEach((inp,i,arr)=>{
    inp.addEventListener('input',()=>{
      if(inp.value && i < arr.length-1) arr[i+1].focus();
    });
  });
}
function verifyOTP() {
  const otp = ['o1','o2','o3','o4','o5','o6'].map(id=>document.getElementById(id).value).join('');
  if(otp.length < 6){ showToast('⚠️ Enter the 6-digit OTP'); return; }
  showToast('🔐 ZKP verified — accessing vault…');
  setTimeout(()=>{ loggedIn=true; showVault(); },1000);
}

// ── REGISTER ──
function doRegister() {
  const ph = document.getElementById('regPhone').value.trim();
  if(ph.length < 10){ showToast('⚠️ Enter a valid mobile number'); return; }
  document.getElementById('regZkp').style.display='flex';
  setTimeout(()=>{
    showToast('✅ Account created! ZK-STARK keys sent via SMS');
    setTimeout(()=>goScreen('login'),1500);
  },2000);
}

// ── LOGOUT ──
function logout() {
  loggedIn=false; confirmedShards.clear();
  showToast('Signed out securely ✓');
  setTimeout(()=>goScreen('home'),800);
}

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2800);
}

// ── PARTICLE CANVAS ──
(function(){
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize(){ W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; }
  resize(); window.addEventListener('resize',resize);
  for(let i=0;i<70;i++) particles.push({
    x:Math.random()*2000, y:Math.random()*1200,
    vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3,
    r:Math.random()*1.5+.5, a:Math.random()*.5+.1
  });
  function draw(){
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(79,70,229,${p.a})`;
      ctx.fill();
    });
    // lines
    particles.forEach((p,i)=>{
      for(let j=i+1;j<particles.length;j++){
        const q=particles[j];
        const d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d<120){
          ctx.beginPath();
          ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y);
          ctx.strokeStyle=`rgba(79,70,229,${.08*(1-d/120)})`;
          ctx.lineWidth=.5; ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

// Init
renderVault();
