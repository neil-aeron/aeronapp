// AERON VIP Color Slider & Screen Zoom Deck
// Secret Code: aeron2026 (stored as SHA-256 hash)
export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_KEY = 'aeron_owner_pass_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const VIP_ZOOM_KEY = 'aeron_vip_zoom_v1';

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
    title: '🪙 Gold'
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
    title: '⬛ Obsidian'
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
    title: '🔷 Blue'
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
    title: '🟢 Emerald'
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
    title: '🟣 Purple'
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
    title: '🔴 Ruby'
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
    title: '⚪ Platinum'
  }
};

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
    /* Lock the entire page from sliding horizontally */
    html, body {
      background-color: ${theme.bgPrimary} !important;
      background: ${theme.bgPrimary} !important;
      color: ${theme.text} !important;
      overflow-x: hidden !important;
      width: 100% !important;
      max-width: 100vw !important;
      position: relative !important;
    }
    :root {
      --bg-primary: ${theme.bgPrimary} !important;
      --bg-card: ${theme.bgCard} !important;
      --border: ${theme.border} !important;
      --cyan: ${theme.accent} !important;
      --amber: ${theme.accent} !important;
      --text-main: ${theme.text} !important;
    }
    .auth-card, .flight-card, .dash-card, header, .city-item, .pro-dialog {
      background: ${theme.bgCard} !important;
      border: 1.5px solid ${theme.border} !important;
    }
    .tab-dock {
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

  document.querySelectorAll('.vip-color-btn').forEach(btn => {
    if (btn.getAttribute('data-theme') === key) {
      btn.style.outline = '2px solid #fff';
      btn.style.boxShadow = '0 0 10px rgba(255,255,255,0.7)';
    } else {
      btn.style.outline = 'none';
      btn.style.boxShadow = 'none';
    }
  });
}

function applyVIPZoom(zoomLevel) {
  localStorage.setItem(VIP_ZOOM_KEY, zoomLevel);
  document.body.style.zoom = zoomLevel + '%';
  const zoomBtn = document.getElementById('vip-zoom-btn');
  if (zoomBtn) {
    zoomBtn.textContent = '🔍 ' + zoomLevel + '%';
  }
}

function mountVIPSettingsBar() {
  if (document.getElementById('vip-settings-bar')) return;

  const bar = document.createElement('div');
  bar.id = 'vip-settings-bar';
  bar.style.cssText = `
    position: sticky;
    top: 0;
    z-index: 9999;
    width: 100%;
    max-width: 100vw;
    box-sizing: border-box;
    background: rgba(10, 10, 14, 0.96);
    backdrop-filter: blur(12px);
    border-bottom: 2px solid rgba(245, 158, 11, 0.5);
    padding: 8px 12px;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    overflow-y: hidden;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
    touch-action: pan-x;
    overscroll-behavior-x: contain;
    box-shadow: 0 4px 18px rgba(0,0,0,0.5);
    scrollbar-width: none;
  `;

  let buttonsHtml = '<span style="font-size:0.75rem; font-weight:800; color:#fbbf24; margin-right:2px; flex-shrink:0;">👑 VIP BAR:</span>';
  for (const [key, theme] of Object.entries(THEMES)) {
    buttonsHtml += `<button type="button" class="vip-color-btn" data-theme="${key}" style="flex-shrink:0; background:${theme.bgPrimary}; color:${theme.accent}; border:1.5px solid ${theme.border}; padding:5px 12px; border-radius:20px; font-size:0.73rem; font-weight:700; cursor:pointer;">${theme.title}</button>`;
  }

  // Zoom Button (cycles 85% fit -> 100% normal -> 75% compact)
  buttonsHtml += `<button type="button" id="vip-zoom-btn" style="flex-shrink:0; background:#1e293b; color:#38bdf8; border:1.5px solid #38bdf8; padding:5px 12px; border-radius:20px; font-size:0.73rem; font-weight:700; cursor:pointer; margin-left:4px;">🔍 Zoom</button>`;

  bar.innerHTML = buttonsHtml;
  document.body.prepend(bar);

  bar.querySelectorAll('.vip-color-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyVIPTheme(btn.getAttribute('data-theme'));
    });
  });

  const zoomBtn = bar.querySelector('#vip-zoom-btn');
  const zoomLevels = ['85', '100', '75'];
  zoomBtn.addEventListener('click', () => {
    const current = localStorage.getItem(VIP_ZOOM_KEY) || '85';
    const nextIdx = (zoomLevels.indexOf(current) + 1) % zoomLevels.length;
    applyVIPZoom(zoomLevels[nextIdx]);
  });
}

function setup() {
  // Hide Pro Plans buttons from public visitors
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
    localStorage.setItem(VIP_ZOOM_KEY, '85');
    const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: 'Owner', phone: '' };
    localStorage.setItem('aeron_user_v10', JSON.stringify({ ...profile, verified: true }));
    msg.textContent = '👑 Lifetime Pass unlocked! Activating Rich Gold...';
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

  // If Lifetime Pass is active: Show Settings Bar, Enable Isolated Color Slider & Default to 85% Zoom
  if (hasOwnerPass(localStorage)) {
    mountVIPSettingsBar();
    const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyVIPTheme(currentTheme);
    const currentZoom = localStorage.getItem(VIP_ZOOM_KEY) || '85';
    applyVIPZoom(currentZoom);
  }
}

if (typeof document !== 'undefined') setup();
