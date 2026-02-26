const childrenTips = [
  "Never talk to strangers online or offline.",
  "Always tell a trusted adult where you are going.",
  "Do not share personal info like your address or school name.",
  "If something feels wrong, speak up immediately.",
  "Use strong passwords for devices and ask for help from parents."
];
const parentsTips = [
  "Set clear screen time and online boundaries with your child.",
  "Keep devices in shared family spaces when possible.",
  "Review privacy settings on apps and games your child uses.",
  "Teach children how to report bullying and inappropriate content.",
  "Know your child’s friends and their contact information."
];

const tipsChildrenList = document.getElementById('tips-children-list');
const tipsParentsList = document.getElementById('tips-parents-list');
const userBtn = document.getElementById('userBtn');
const adminBtn = document.getElementById('adminBtn');
const userWrapper = document.getElementById('userWrapper');
const adminWrapper = document.getElementById('adminWrapper');
const toast = document.getElementById('toast');

const reportFormChildren = document.getElementById('reportFormChildren');
const reportFormParents = document.getElementById('reportFormParents');
const adminMsg = document.getElementById('adminMsg');
const adminReports = document.getElementById('adminReports');
const replyChildContent = document.getElementById('replyChildContent');
const replyParentContent = document.getElementById('replyParentContent');

const loginModal = document.getElementById('loginModal');
const doLogin = document.getElementById('doLogin');
const closeLogin = document.getElementById('closeLogin');
const loginEmail = document.getElementById('loginEmail');
const loginPassword = document.getElementById('loginPassword');

let reportsStore = [];
let adminLoggedIn = false;

childrenTips.forEach(tip => {
  const li = document.createElement('li');
  li.textContent = tip;
  tipsChildrenList.appendChild(li);
});
parentsTips.forEach(tip => {
  const li = document.createElement('li');
  li.textContent = tip;
  tipsParentsList.appendChild(li);
});

function showUser(){
  adminWrapper.classList.add('hidden');
  userWrapper.classList.remove('hidden');
  setTimeout(()=> userWrapper.classList.add('reveal'), 30);
}
function showAdmin(){
  userWrapper.classList.add('hidden');
  if (!adminLoggedIn) {
    loginModal.classList.remove('hidden');
    adminWrapper.classList.add('hidden');
  } else {
    adminWrapper.classList.remove('hidden');
    setTimeout(()=> adminWrapper.classList.add('reveal'), 30);
    updateAdminList();
  }
}
userBtn.addEventListener('click', showUser);
adminBtn.addEventListener('click', showAdmin);

function showToast(msg, timeout = 3000) {
  toast.textContent = msg;
  toast.classList.remove('hidden');
  toast.style.opacity = '1';
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(()=> toast.classList.add('hidden'), 400);
  }, timeout);
}

function submitReport(firstId, lastId, phoneId, issueId, category) {
  const firstName = document.getElementById(firstId).value.trim();
  const lastName = document.getElementById(lastId).value.trim();
  const phone = document.getElementById(phoneId).value.trim();
  const issue = document.getElementById(issueId).value.trim();
  if (!issue) {
    showToast('Please describe the issue before submitting.');
    return false;
  }
  const report = {
    id: Date.now(),
    firstName,
    lastName,
    phone,
    issue,
    category,
    reply: null,
    createdAt: new Date().toISOString()
  };
  reportsStore.unshift(report);
  showToast('Thank you — your report was submitted.');
  if (adminLoggedIn) updateAdminList();
  return true;
}

reportFormChildren.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = submitReport('firstNameChildren','lastNameChildren','phoneChildren','issueChildren','Children');
  if (ok) reportFormChildren.reset();
});

reportFormParents.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = submitReport('firstNameParents','lastNameParents','phoneParents','issueParents','Parents');
  if (ok) reportFormParents.reset();
});

closeLogin.addEventListener('click', () => {
  loginModal.classList.add('hidden');
});

doLogin.addEventListener('click', () => {
  const email = loginEmail.value.trim();
  const pwd = loginPassword.value.trim();
  if (email === 'admin@site.com' && pwd === 'admin123') {
    adminLoggedIn = true;
    loginModal.classList.add('hidden');
    showToast('Admin signed in');
    adminWrapper.classList.remove('hidden');
    setTimeout(()=> adminWrapper.classList.add('reveal'), 30);
    updateAdminList();
  } else {
    showToast('Invalid credentials (demo).');
  }
});

function updateAdminList(){
  adminReports.innerHTML = '';
  if (reportsStore.length === 0) {
    adminMsg.textContent = 'No reports yet.';
  } else {
    adminMsg.textContent = `Showing ${reportsStore.length} report(s) — newest first.`;
    reportsStore.forEach(r => {
      const li = document.createElement('li');
      const badgeClass = r.category === 'Children' ? 'badge-child' : 'badge-parent';
      const displayName = `${(r.firstName||'').trim()} ${(r.lastName||'').trim()}`.trim() || 'Anonymous';
      const phoneText = r.phone ? ` — <small>${escapeHtml(r.phone)}</small>` : '';
      const replyBlock = r.reply ? `<div class="reply-content"><em>Admin reply:</em> ${escapeHtml(r.reply)}</div>` : '';
      li.innerHTML = `
        <div class="report-row">
          <span class="badge ${badgeClass}">${r.category}</span>
          <strong>${escapeHtml(displayName)}</strong>${phoneText}
          — <small>${new Date(r.createdAt).toLocaleString()}</small>
          <div>${escapeHtml(r.issue)}</div>
          <div style="margin-top:6px;">
            <button class="primary reply-btn" data-id="${r.id}" type="button">Reply</button>
          </div>
          ${replyBlock}
        </div>
      `;
      adminReports.appendChild(li);
    });
    updateReplyBoxes();
  }
}

function escapeHtml(s){
  return s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
}

document.addEventListener('DOMContentLoaded', () => {});

(function(){
  const advancerEl = document.getElementById('advancer');
  if (!advancerEl) return;
  const phrase = "Child Safety & Awareness Platform. children safety tips. and report an esue. trust me.";
  const sentences = phrase
    .split('.')
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => s + '.');

  let sIdx = 0;
  let cIdx = 0;
  let typing = true;
  const typeDelay = 60;
  const eraseDelay = 35;
  const holdDelay = 1000;

  function tick(){
    const current = sentences[sIdx];
    if (typing){
      advancerEl.textContent = current.slice(0, cIdx + 1);
      cIdx++;
      if (cIdx >= current.length){
        typing = false;
        setTimeout(tick, holdDelay);
        return;
      }
      setTimeout(tick, typeDelay);
    } else {
      advancerEl.textContent = current.slice(0, cIdx - 1);
      cIdx--;
      if (cIdx <= 0){
        typing = true;
        sIdx = (sIdx + 1) % sentences.length;
        setTimeout(tick, typeDelay);
        return;
      }
      setTimeout(tick, eraseDelay);
    }
  }
  tick();
})();

const themeToggle = document.getElementById('themeToggle');
if (themeToggle){
  function updateThemeLabel(){
    if (document.body.classList.contains('theme-dark')){
      themeToggle.textContent = 'Light Theme';
    } else {
      themeToggle.textContent = 'Dark Theme';
    }
  }
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('theme-dark');
    updateThemeLabel();
  });
  updateThemeLabel();
}

// Color theme swatches (orange cycles through orange->red->blue->green)
const colorSwatches = document.querySelectorAll('.theme-swatch');
function setColorTheme(name){
  const classes = ['theme-orange','theme-yellow','theme-red','theme-blue','theme-green'];
  classes.forEach(c => document.body.classList.remove(c));
  if (name && classes.includes(`theme-${name}`)){
    document.body.classList.add(`theme-${name}`);
  }
  markActiveSwatch(name);
}
function getCurrentTheme(){
  const themes = ['orange','yellow','red','blue','green'];
  for (const t of themes){
    if (document.body.classList.contains(`theme-${t}`)) return t;
  }
  return null;
}
const orangeCycle = ['orange','red','blue','green'];
colorSwatches.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.suppress === '1') return;
    const theme = btn.getAttribute('data-theme');
    if (theme === 'orange'){
      const current = getCurrentTheme();
      const idx = orangeCycle.indexOf(current ?? 'orange');
      const next = orangeCycle[(idx + 1) % orangeCycle.length];
      setColorTheme(next);
    } else {
      setColorTheme(theme);
    }
  });
});

function markActiveSwatch(name){
  colorSwatches.forEach(b => b.classList.remove('active'));
  const target = document.querySelector(`.theme-swatch[data-theme="${name}"]`);
  if (target) target.classList.add('active');
}

const autoThemes = ['green','red','orange','blue'];
let autoIdx = 0;
let autoCycleId = null;
function startAutoCycle(){
  stopAutoCycle();
  autoCycleId = setInterval(() => {
    setColorTheme(autoThemes[autoIdx]);
    autoIdx = (autoIdx + 1) % autoThemes.length;
  }, 2000);
}
function stopAutoCycle(){
  if (autoCycleId){ clearInterval(autoCycleId); autoCycleId = null; }
}
startAutoCycle();

function bindLongPress(btn){
  let timer = null;
  let long = false;
  const start = () => {
    long = false;
    timer = setTimeout(() => {
      long = true;
      btn.dataset.suppress = '1';
      stopAutoCycle();
    }, 500);
  };
  const end = () => {
    if (timer){ clearTimeout(timer); timer = null; }
    if (long){
      setTimeout(() => { btn.dataset.suppress = '0'; startAutoCycle(); }, 0);
    }
  };
  btn.addEventListener('pointerdown', start);
  btn.addEventListener('pointerup', end);
  btn.addEventListener('pointerleave', end);
  btn.addEventListener('pointercancel', end);
}
colorSwatches.forEach(bindLongPress);

// Admin reply handling (event delegation)
adminReports.addEventListener('click', (e) => {
  const target = e.target;
  if (target && target.classList.contains('reply-btn')) {
    const id = Number(target.getAttribute('data-id'));
    const rep = reportsStore.find(x => x.id === id);
    if (!rep) return;
    const txt = prompt('Enter reply to this report:');
    if (!txt || !txt.trim()) return;
    rep.reply = txt.trim();
    updateAdminList();
    updateReplyBoxes();
    showToast('Reply sent');
  }
});

function updateReplyBoxes(){
  if (replyChildContent){
    const childReply = reportsStore.find(r => r.category === 'Children' && r.reply);
    replyChildContent.textContent = childReply ? childReply.reply : 'No reply yet.';
  }
  if (replyParentContent){
    const parentReply = reportsStore.find(r => r.category === 'Parents' && r.reply);
    replyParentContent.textContent = parentReply ? parentReply.reply : 'No reply yet.';
  }
}
