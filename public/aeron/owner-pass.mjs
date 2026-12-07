// AERON Rich Gold VIP Owner Pass & VIP Theme Studio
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
  style.id = 'aeron-vip-rich-styles';
  style.textContent = `
    /* 💰 24K PURE GOLD RICH MONEY THEME */
    [data-vip-theme="gold"] {
      --amber: #fbbf24 !important;
      --sky: #f59e0b !important;
      --cyan: #f59e0b !important;
      --bg-primary: #0a0802 !important;
      --bg-card: rgba(22, 17, 6, 0.94) !important;
      --border: rgba(245, 158, 11, 0.45) !important;
      --text-muted: #d4af37 !important;
    }
    [data-vip-theme="gold"] body {
      background: radial-gradient(ellipse at 50% 0%, rgba(245, 158, 11, 0.32) 0%, rgba(13, 10, 3, 0.98) 65%, #050401 100%) !important;
      background-attachment: fixed !important;
    }
    /* Rich Gold Bottom Tabs */
    [data-vip-theme="gold"] .tab-dock {
      background: rgba(24, 18, 5, 0.95) !important;
      border: 1.5px solid rgba(245, 158, 11, 0.75) !important;
      box-shadow: 0 0 30px rgba(245, 158, 11, 0.35), inset 0 1px 0 rgba(251, 191, 36, 0.4) !important;
    }
    [data-vip-theme="gold"] .tab-btn {
      color: #d4af37 !important;
    }
    [data-vip-theme="gold"] .tab-btn.active {
      background: linear-gradient(135deg, #f59e0b, #fbbf24, #d97706) !important;
      color: #000000 !important;
      font-weight: 800 !important;
      border-radius: 999px !important;
      box-shadow: 0 0 16px rgba(245, 158, 11, 0.6) !important;
    }
    /* Rich Gold Cards & Borders */
    [data-vip-theme="gold"] .auth-card,
    [data-vip-theme="gold"] .flight-card,
    [data-vip-theme="gold"] .dash-card,
    [data-vip-theme="gold"] header {
      border: 1.5px solid rgba(245, 158, 11, 0.55) !important;
      box-shadow: 0 8px 30px rgba(245, 158, 11, 0.22) !important;
    }
    [data-vip-theme="gold"] .brand-title {
      background: linear-gradient(135deg, #fff2a8, #fbbf24, #f59e0b) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      font-weight: 900 !important;
    }
    [data-vip-theme="gold"] .btn-main {
      background: linear-gradient(135deg, #f59e0b, #fbbf24, #d97706) !important;
      color: #000 !important;
      font-weight: 800 !important;
      border: none !important;
      box-shadow: 0 4px 20px rgba(245, 158, 11, 0.5) !important;
    }

    /* 👑 ROYAL BLACK & GOLD THEME */
    [data-vip-theme="royal"] {
      --bg-primary: #000000 !important;
      --bg-card: rgba(10, 10, 12, 0.96) !important;
      --border: rgba(245, 158, 11, 0.4) !important;
      --amber: #fbbf24 !important;
    }
    [data-vip-theme="royal"] body {
      background: #000000 !important;
    }
    [data-vip-theme="royal"] .tab-dock {
      background: rgba(10, 10, 12, 0.98) !important;
      border: 1px solid rgba(245, 158, 11, 0.6) !important;
      box-shadow: 0 0 25px rgba(245, 158, 11, 0.2) !important;
    }
    [data-vip-theme="royal"] .tab-btn.active {
      background: #fbbf24 !important;
      color: #000 !important;
      font-weight: 800 !important;
    }

    /* 💎 DIAMOND PLATINUM THEME */
    [data-vip-theme="platinum"] {
      --bg-primary: #080c14 !important;
      --bg-card: rgba(15, 23, 42, 0.94) !important;
      --border: rgba(148, 163, 184, 0.4) !important;
      --sky: #38bdf8 !important;
    }
    [data-vip-theme="platinum"] .tab-dock {
      border: 1.5px solid rgba(148, 163, 184, 0.5) !important;
      box-shadow: 0 0 25px rgba(56, 189, 248, 0.25) !important;
    }

    /* VIP Studio Button */
    .vip-studio-btn {
      background: linear-gradient(135deg, rgba(245, 158, 11, 0.25), rgba(217, 119, 6, 0.15)) !important;
      border: 1px solid rgba(245, 158, 11, 0.7) !important;
      color: #fbbf24 !important;
      font-weight: 700 !important;
      padding: 6px 12px !important;
      border-radius: 999px !important;
      font-size: 0.74rem !important;
      cursor: pointer !important;
    }

    /* Studio Modal */
    .vip-studio-card {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .vip-theme-opt {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #fff;
      font-size: 0.88rem;
      cursor: pointer;
      font-weight: 600;
    }
    .vip-theme-opt:active {
      transform: scale(0.98);
    }
  `;
  document.head.append(style);
}

function applyTheme(theme) {
  localStorage.setItem(VIP_THEME_KEY, theme);
  document.documentElement.setAttribute('data-vip-theme', theme);
}

function setupStudioModal() {
  const modal = document.createElement('dialog');
  modal.className = 'pro-dialog';
  modal.id = 'vip-studio-dialog';
  modal.innerHTML = `
    <div class="pro-heading">
      <div><span class="pro-eyebrow">VIP OWNER STUDIO</span><h2>Theme & Background</h2></div>
      <button type="button" class="pill-btn pro-close studio-close">×</button>
    </div>
    <div class="vip-studio-card">
      <p style="font-size:0.8rem; color:#d4af37; margin:0;">Choose your luxury look:</p>
      <button type="button" class="vip-theme-opt" data-theme="gold">
        <span>💰 24K Pure Gold</span> <span style="color:#fbbf24;">Active</span>
      </button>
      <button type="button" class="vip-theme-opt" data-theme="royal">
        <span>👑 Royal Black & Gold</span> <span>OLED Dark</span>
      </button>
      <button type="button" class="vip-theme-opt" data-theme="platinum">
        <span>💎 Diamond Platinum</span> <span>Ice Blue</span>
      </button>
      <button type="button" class="vip-theme-opt" data-theme="classic">
        <span>✈️ Classic AERON</span> <span>Standard</span>
      </button>
    </div>`;
  document.body.append(modal);

  modal.querySelector('.studio-close').addEventListener('click', () => modal.close());
  modal.querySelectorAll('.vip-theme-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTheme(btn.getAttribute('data-theme'));
      modal.close();
    });
  });

  return modal;
}

function setup() {
  injectVIPStyles();

  // Hide any Pro plans buttons from public visitors
  document.getElementById('open-pro-plans')?.remove();
  document.querySelectorAll('.pro-entry').forEach(el => el.remove());

  // Secret Owner Pass Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog';
  dialog.innerHTML = `
    <div class="pro-heading">
      <div><span class="pro-eyebrow">VIP OWNER ACCESS</span><h2>Owner Lifetime Pass</h2></div>
      <button type="button" class="pill-btn pro-close owner-close">×</button>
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
    msg.textContent = '👑 Lifetime Pass unlocked! Activating 24K Gold...';
    setTimeout(() => location.reload(), 700);
  });

  // Triple-tap on any AERON logo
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

  // If Lifetime Pass is active: load VIP Studio & Gold Theme
  if (hasOwnerPass(localStorage)) {
    const activeTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyTheme(activeTheme);

    const studioModal = setupStudioModal();

    // Add "👑 VIP Studio" button to the top header
    const topBtns = document.querySelector('.top-btns');
    if (topBtns && !document.getElementById('vip-studio-btn')) {
      const studioBtn = document.createElement('button');
      studioBtn.type = 'button';
      studioBtn.id = 'vip-studio-btn';
      studioBtn.className = 'vip-studio-btn';
      studioBtn.textContent = '👑 VIP Studio';
      studioBtn.addEventListener('click', () => studioModal.showModal());
      topBtns.prepend(studioBtn);
    }
  }
}

if (typeof document !== 'undefined') setup();
