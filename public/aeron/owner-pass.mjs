// AERON VIP 5th Tab, Color Studio & Natural Finger Zoom
// Secret Code: aeron2026 (stored as SHA-256 hash)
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

const THEMES = {
  gold: {
    bgPrimary: '#2c1f05',
    bgCard: '#3e2c07',
    border: '#fbbf24',
    accent: '#fbbf24',
    text: '#fff8e7',
    tabBg: '#3e2c07',
    tabBorder: '#fbbf24',
    tabActive: 'linear-gradient(135deg, #f59e0b, #fbbf24, #d97706)',
    tabActiveText: '#000000',
    title: '🪙 24K Rich Gold'
  },
  obsidian: {
    bgPrimary: '#000000',
    bgCard: '#121214',
    border: '#383842',
    accent: '#38bdf8',
    text: '#f8fafc',
    tabBg: '#121214',
    tabBorder: '#383842',
    tabActive: '#38bdf8',
    tabActiveText: '#000000',
    title: '⬛ Obsidian Black'
  },
  blue: {
    bgPrimary: '#0B1120',
    bgCard: 'rgba(15, 23, 42, 0.88)',
    border: 'rgba(56, 189, 248, 0.24)',
    accent: '#38BDF8',
    text: '#F8FAFC',
    tabBg: 'rgba(15, 23, 42, 0.95)',
    tabBorder: 'rgba(56, 189, 248, 0.4)',
    tabActive: 'rgba(56, 189, 248, 0.2)',
    tabActiveText: '#38BDF8',
    title: '🔷 AERON Blue'
  },
  emerald: {
    bgPrimary: '#041f14',
    bgCard: '#083321',
    border: '#10b981',
    accent: '#10b981',
    text: '#f0fdf4',
    tabBg: '#083321',
    tabBorder: '#10b981',
    tabActive: 'linear-gradient(135deg, #10b981, #34d399)',
    tabActiveText: '#000000',
    title: '🟢 Money Emerald'
  },
  purple: {
    bgPrimary: '#180826',
    bgCard: '#2a0e42',
    border: '#c084fc',
    accent: '#c084fc',
    text: '#faf5ff',
    tabBg: '#2a0e42',
    tabBorder: '#c084fc',
    tabActive: 'linear-gradient(135deg, #a855f7, #c084fc)',
    tabActiveText: '#000000',
    title: '🟣 Royal Velvet'
  },
  ruby: {
    bgPrimary: '#240608',
    bgCard: '#3b0b0e',
    border: '#f43f5e',
    accent: '#f43f5e',
    text: '#fff1f2',
    tabBg: '#3b0b0e',
    tabBorder: '#f43f5e',
    tabActive: 'linear-gradient(135deg, #f43f5e, #fb7185)',
    tabActiveText: '#ffffff',
    title: '🔴 Crimson Ruby'
  },
  rose: {
    bgPrimary: '#261215',
    bgCard: '#3b1d22',
    border: '#f472b6',
    accent: '#f472b6',
    text: '#fdf2f8',
    tabBg: '#3b1d22',
    tabBorder: '#f472b6',
    tabActive: 'linear-gradient(135deg, #f472b6, #fb7185)',
    tabActiveText: '#000000',
    title: '🌸 Rose Gold'
  },
  platinum: {
    bgPrimary: '#0f172a',
    bgCard: '#1e293b',
    border: '#94a3b8',
    accent: '#e2e8f0',
    text: '#f8fafc',
    tabBg: '#1e293b',
    tabBorder: '#94a3b8',
    tabActive: 'linear-gradient(135deg, #e2e8f0, #cbd5e1)',
    tabActiveText: '#000000',
    title: '⚪ Platinum Pearl'
  }
};

function enableFingerPinchZoom() {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
  }
  try {
    const parentMeta = window.parent?.document?.querySelector('meta[name="viewport"]');
    if (parentMeta) {
      parentMeta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
    }
  } catch (_) {}
}

function applyVIPTheme(key) {
  const theme = THEMES[key] || THEMES.gold;
  localStorage.setItem(VIP_THEME_KEY, key);

  let styleEl = document.getElementById('aeron-vip-active-styles');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'aeron-vip-active-styles';
    document.head.append(styleEl);
  }

  styleEl.textContent = `
    html, body {
      background-color: ${theme.bgPrimary} !important;
      background: ${theme.bgPrimary} !important;
      color: ${theme.text} !important;
    }
    :root {
      --bg-primary: ${theme.bgPrimary} !important;
      --bg-card: ${theme.bgCard} !important;
      --border: ${theme.border} !important;
      --cyan: ${theme.accent} !important;
      --amber: ${theme.accent} !important;
      --text-main: ${theme.text} !important;
    }
    .auth-card, .flight-card, .dash-card, header, .city-item, .pro-dialog, #tab-vip-settings .vip-card {
      background: ${theme.bgCard} !important;
      border: 1.5px solid ${theme.border} !important;
    }
    .tab-dock {
      grid-template-columns: repeat(5, 1fr) !important;
      background: ${theme.tabBg} !important;
      border: 2px solid ${theme.tabBorder} !important;
      box-shadow: 0 4px 20px rgba(0,0,0,0.5) !important;
    }
    .tab-btn.active {
      background: ${theme.tabActive} !important;
      color: ${theme.tabActiveText} !important;
      font-weight: 800 !important;
    }
    .btn-main {
      background: ${theme.tabActive} !important;
      color: ${theme.tabActiveText} !important;
      font-weight: 800 !important;
      border: none !important;
    }
  `;

  document.querySelectorAll('.vip-theme-card').forEach(card => {
    if (card.getAttribute('data-theme') === key) {
      card.style.outline = '2px solid #fff';
      card.style.transform = 'scale(1.02)';
    } else {
      card.style.outline = 'none';
      card.style.transform = 'scale(1)';
    }
  });
}

function mountVIPTab() {
  const dock = document.querySelector('.tab-dock');
  const appShell = document.querySelector('.app-shell');
  if (!dock || !appShell || document.getElementById('tab-vip-btn')) return;

  // 1. Configure dock for 5 side-by-side tabs in a single row
  dock.style.setProperty('grid-template-columns', 'repeat(5, 1fr)', 'important');

  // 2. Add 5th VIP Tab Button next to Cockpit
  const vipBtn = document.createElement('button');
  vipBtn.className = 'tab-btn';
  vipBtn.id = 'tab-vip-btn';
  vipBtn.dataset.target = 'tab-vip-settings';
  vipBtn.innerHTML = `
    <span class="tab-ico">👑</span>
    <span>VIP</span>
  `;
  dock.append(vipBtn);

  // 3. Add VIP Settings & Color Panel inside the tab
  const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: 'Owner' };
  const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';

  const panel = document.createElement('section');
  panel.className = 'tab-panel';
  panel.id = 'tab-vip-settings';
  panel.style.paddingBottom = '110px';
  panel.innerHTML = `
    <div class="dash-card vip-card" style="padding:16px; margin-bottom:14px; border-radius:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h2 style="font-size:1.15rem; margin:0; display:flex; align-items:center; gap:8px;">👑 VIP Owner Studio</h2>
        <span class="pill-btn" style="background:rgba(245,158,11,0.2); border:1px solid #fbbf24; color:#fbbf24; font-size:0.72rem; font-weight:700;">LIFETIME PASS</span>
      </div>
      
      <div style="margin-bottom:18px;">
        <label style="display:block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:6px;">Owner Username / Callsign</label>
        <div style="display:flex; gap:8px;">
          <input type="text" id="vip-username-input" value="${profile.username || 'Owner'}" style="flex:1; background:rgba(0,0,0,0.3); border:1px solid var(--border); color:#fff; padding:8px 12px; border-radius:8px; font-size:0.9rem;">
          <button type="button" id="vip-save-username" class="btn-main" style="padding:8px 14px; font-size:0.8rem; cursor:pointer;">Save</button>
        </div>
        <p id="vip-name-saved" style="font-size:0.72rem; color:#10b981; margin-top:4px; display:none;">✓ Username saved!</p>
      </div>

      <div>
        <label style="display:block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:10px;">Select Theme & Background</label>
        <div id="vip-theme-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"></div>
      </div>
    </div>
  `;
  appShell.append(panel);

  // Populate color theme cards inside VIP tab
  const grid = panel.querySelector('#vip-theme-grid');
  for (const [key, theme] of Object.entries(THEMES)) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'vip-theme-card';
    card.dataset.theme = key;
    card.style.cssText = `
      background: ${theme.bgCard};
      border: 1.5px solid ${theme.border};
      color: ${theme.accent};
      padding: 12px 10px;
      border-radius: 10px;
      font-size: 0.8rem;
      font-weight: 700;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s ease;
    `;
    card.textContent = theme.title;
    card.addEventListener('click', () => applyVIPTheme(key));
    grid.append(card);
  }

  // Handle Username Save
  panel.querySelector('#vip-save-username').addEventListener('click', () => {
    const val = panel.querySelector('#vip-username-input').value.trim() || 'Owner';
    const existing = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || {};
    localStorage.setItem('aeron_user_v10', JSON.stringify({ ...existing, username: val, verified: true }));
    const title = document.getElementById('welcome-user-title');
    if (title) title.textContent = 'Welcome, ' + val + ' ✈️';
    const msg = panel.querySelector('#vip-name-saved');
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 2000);
  });

  // Tab switching: clicking VIP activates VIP tab and panel
  vipBtn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    vipBtn.classList.add('active');
    panel.classList.add('active');
  });

  // Clicking any other tab hides VIP panel
  document.querySelectorAll('.tab-btn:not(#tab-vip-btn)').forEach(btn => {
    btn.addEventListener('click', () => {
      vipBtn.classList.remove('active');
      panel.classList.remove('active');
    });
  });
}

function setup() {
  enableFingerPinchZoom();

  // Hide Pro Plans button from public visitors
  document.getElementById('open-pro-plans')?.remove();
  document.querySelectorAll('.pro-entry').forEach(el => el.remove());

  // Secret Owner Pass Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog owner-dialog';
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
    msg.textContent = '👑 Lifetime Pass unlocked!';
    setTimeout(() => location.reload(), 600);
  });

  // Triple-tap on any AERON logo opens owner unlock dialog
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

  // If Lifetime Pass is active: Dismiss overlay, mount 5th VIP tab, and apply theme
  if (hasOwnerPass(localStorage)) {
    const overlay = document.getElementById('auth-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      overlay.style.display = 'none';
    }
    const trial = document.getElementById('trial-badge');
    if (trial) trial.style.display = 'none';

    mountVIPTab();
    const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyVIPTheme(currentTheme);
  }
}

if (typeof document !== 'undefined') setup();
