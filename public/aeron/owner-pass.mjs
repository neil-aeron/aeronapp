// AERON VIP Owner Lifetime Pass & Gold Luxury Theme
// Secret code: aeron2026 (stored as SHA-256 hash)
export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_KEY = 'aeron_owner_pass_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase().replace(/\s+/g, '');
}

export async function hashCode(code) {
  const bytes = new TextEncoder().encode(normalizeCode(code));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function isOwnerCode(code) {
  return (await hashCode(code)) === OWNER_CODE_HASH;
}

export function hasOwnerPass(storage) {
  try { return JSON.parse(storage.getItem(OWNER_KEY) || 'null')?.plan === 'lifetime'; } catch { return false; }
}

function injectVIPStyles() {
  const style = document.createElement('style');
  style.id = 'aeron-vip-styles';
  style.textContent = `
    /* VIP Gold Luxury Theme */
    [data-vip-theme="gold"] {
      --amber: #fbbf24 !important;
      --sky: #f59e0b !important;
      --bg-primary: #0a0802 !important;
      --bg-card: rgba(22, 17, 7, 0.94) !important;
      --border: rgba(245, 158, 11, 0.35) !important;
    }
    [data-vip-theme="gold"] .auth-card,
    [data-vip-theme="gold"] .flight-card,
    [data-vip-theme="gold"] .dash-card {
      border: 1px solid rgba(245, 158, 11, 0.5) !important;
      box-shadow: 0 0 25px rgba(245, 158, 11, 0.15) !important;
    }
    [data-vip-theme="gold"] .btn-main {
      background: linear-gradient(135deg, #f59e0b, #fbbf24, #d97706) !important;
      color: #000 !important;
      font-weight: 700 !important;
      border: none !important;
      box-shadow: 0 4px 15px rgba(245, 158, 11, 0.4) !important;
    }

    /* VIP Obsidian Stealth Theme */
    [data-vip-theme="obsidian"] {
      --bg-primary: #000000 !important;
      --bg-card: rgba(12, 12, 16, 0.95) !important;
      --border: rgba(56, 189, 248, 0.25) !important;
    }

    .vip-gold-pill {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(217, 119, 6, 0.15));
      border: 1px solid rgba(245, 158, 11, 0.6);
      color: #fbbf24;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.72rem;
      letter-spacing: 0.04em;
    }
    .vip-badge-tag {
      display: inline-block;
      margin-top: 6px;
      padding: 4px 10px;
      border-radius: 6px;
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(217, 119, 6, 0.05));
      border: 1px solid rgba(245, 158, 11, 0.45);
      color: #fbbf24;
      font-size: 0.72rem;
      font-weight: 700;
    }
  `;
  document.head.append(style);
}

function applyTheme(theme) {
  localStorage.setItem(VIP_THEME_KEY, theme);
  document.documentElement.setAttribute('data-vip-theme', theme);
  const themeBtn = document.getElementById('vip-theme-btn');
  if (themeBtn) {
    if (theme === 'gold') themeBtn.textContent = '👑 Gold VIP';
    else if (theme === 'obsidian') themeBtn.textContent = '🌌 Obsidian';
    else themeBtn.textContent = '✈️ Classic';
  }
}

function setup() {
  injectVIPStyles();

  // 1. Remove public Pro Plans buttons so regular users never see them
  document.getElementById('open-pro-plans')?.remove();
  document.querySelectorAll('.pro-entry').forEach(el => el.remove());

  // 2. Secret Owner Pass Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog';
  dialog.setAttribute('aria-labelledby', 'owner-title');
  dialog.innerHTML = `
    <div class="pro-heading">
      <div><span class="pro-eyebrow">VIP OWNER ACCESS</span><h2 id="owner-title">Owner Lifetime Pass</h2></div>
      <button type="button" class="pill-btn pro-close owner-close" aria-label="Close owner pass" title="Close">×</button>
    </div>
    <form class="owner-form">
      <div class="field"><label for="owner-code">Secret owner code</label>
      <input type="password" id="owner-code" autocomplete="off" autocapitalize="characters" placeholder="Enter secret code..."></div>
      <p class="pro-billing owner-msg" aria-live="polite"></p>
      <button type="submit" class="btn-main">👑 Unlock Lifetime Pass</button>
    </form>`;
  document.body.append(dialog);

  const msg = dialog.querySelector('.owner-msg');
  const input = dialog.querySelector('#owner-code');
  dialog.querySelector('.owner-close').addEventListener('click', () => dialog.close());

  dialog.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!(await isOwnerCode(input.value))) {
      msg.textContent = '❌ Wrong code. Try again.';
      return;
    }
    localStorage.setItem(OWNER_KEY, JSON.stringify({ plan: 'lifetime', owner: true, since: Date.now() }));
    localStorage.setItem(VIP_THEME_KEY, 'gold');
    const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: 'Owner', phone: '' };
    localStorage.setItem('aeron_user_v10', JSON.stringify({ ...profile, verified: true }));
    msg.textContent = '👑 Lifetime Pass unlocked! Activating Gold VIP...';
    setTimeout(() => location.reload(), 700);
  });

  // 3. Triple-tap on any AERON logo
  let taps = 0, timer;
  document.querySelectorAll('.brand-logo').forEach(logo => logo.addEventListener('click', () => {
    taps += 1;
    clearTimeout(timer);
    timer = setTimeout(() => { taps = 0; }, 1500);
    if (taps >= 3) {
      taps = 0;
      msg.textContent = '';
      input.value = '';
      dialog.showModal();
    }
  }));

  // 4. If Lifetime Pass is active: Activate Gold Theme & VIP UI
  if (hasOwnerPass(localStorage)) {
    const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyTheme(currentTheme);

    // Add VIP Gold Badge
    const actions = document.querySelector('.pro-entry-actions');
    if (actions) {
      const badge = document.createElement('span');
      badge.className = 'vip-gold-pill';
      badge.textContent = '👑 Owner • Lifetime Pass';
      actions.prepend(badge);

      // VIP Theme Selector Button
      const themeBtn = document.createElement('button');
      themeBtn.type = 'button';
      themeBtn.id = 'vip-theme-btn';
      themeBtn.className = 'pill-btn';
      themeBtn.style.fontSize = '0.74rem';
      themeBtn.textContent = currentTheme === 'gold' ? '👑 Gold VIP' : (currentTheme === 'obsidian' ? '🌌 Obsidian' : '✈️ Classic');
      themeBtn.addEventListener('click', () => {
        const next = currentTheme === 'gold' ? 'obsidian' : (currentTheme === 'obsidian' ? 'classic' : 'gold');
        applyTheme(next);
      });
      actions.append(themeBtn);
    }

    // Add Gold VIP Details to the Boarding Pass
    const authSub = document.getElementById('auth-sub');
    if (authSub) {
      const vipTag = document.createElement('div');
      vipTag.className = 'vip-badge-tag';
      vipTag.textContent = '👑 VIP FIRST CLASS SUITE • SEAT 1A • PRIORITY 1';
      authSub.after(vipTag);
    }
  }
}

if (typeof document !== 'undefined') setup();
