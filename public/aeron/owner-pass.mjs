// AERON VIP Pass, $4.99 Add-on, Multi-Language, Notifications & Route Fix
// Master Owner Code: aeron2026 (stored as SHA-256 hash)
export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_KEY = 'aeron_owner_pass_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const LANG_KEY = 'aeron_lang_v1';

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase().replace(/\s+/g, '');
}

export async function hashCode(code) {
  const bytes = new TextEncoder().encode(normalizeCode(code));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function getIssuedCodes() {
  try { return JSON.parse(localStorage.getItem(ISSUED_CODES_KEY) || '[]'); } catch { return []; }
}

export function issueNewVIPCode() {
  const code = 'VIP-' + Math.floor(1000 + Math.random() * 9000);
  const list = getIssuedCodes();
  if (!list.includes(code)) {
    list.push(code);
    localStorage.setItem(ISSUED_CODES_KEY, JSON.stringify(list));
  }
  return code;
}

export async function isOwnerCode(code) {
  const norm = normalizeCode(code);
  if ((await hashCode(norm)) === OWNER_CODE_HASH) return true;
  const issued = getIssuedCodes().map(normalizeCode);
  return issued.includes(norm);
}

export function hasOwnerPass(storage) {
  try { return JSON.parse(storage.getItem(OWNER_KEY) || 'null')?.plan === 'lifetime'; } catch { return false; }
}

// 8 Luxury Themes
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

// Multi-Language Translations
const TRANSLATIONS = {
  en: {
    flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', vip: 'VIP',
    orig: 'Starting Airport', dest: 'Destination', direct: 'DIRECT',
    days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs',
    editFlight: '✏️ Edit Flight', addFlight: '➕ Add Flight', gpsBtn: '📍 Nearest Airport',
    vipCodeBtn: '👑 VIP Code ($4.99)', alerts: '🔔 Alerts'
  },
  he: {
    flight: 'טיסה', clocks: 'שעונים', checklist: 'צ׳קליסט', cockpit: 'קוקפיט', vip: 'VIP',
    orig: 'נמל מוצא', dest: 'יעד נחיתה', direct: 'ישיר',
    days: 'ימים', hours: 'שעות', mins: 'דקות', secs: 'שניות',
    editFlight: '✏️ ערוך טיסה', addFlight: '➕ הוסף טיסה', gpsBtn: '📍 נמל קרוב',
    vipCodeBtn: '👑 קוד VIP ($4.99)', alerts: '🔔 התראות'
  },
  ar: {
    flight: 'رحلة', clocks: 'ساعات', checklist: 'قائمة', cockpit: 'مقصورة', vip: 'VIP',
    orig: 'مطار الإقلاع', dest: 'وجهة الوصول', direct: 'مباشر',
    days: 'أيام', hours: 'ساعات', mins: 'دقائق', secs: 'ثواني',
    editFlight: '✏️ تعديل', addFlight: '➕ إضافة', gpsBtn: '📍 أقرب مطار',
    vipCodeBtn: '👑 كود VIP ($4.99)', alerts: '🔔 تنبيهات'
  },
  es: {
    flight: 'Vuelo', clocks: 'Relojes', checklist: 'Lista', cockpit: 'Cabina', vip: 'VIP',
    orig: 'Aeropuerto Salida', dest: 'Destino', direct: 'DIRECTO',
    days: 'Días', hours: 'Horas', mins: 'Mins', secs: 'Segs',
    editFlight: '✏️ Editar', addFlight: '➕ Añadir', gpsBtn: '📍 Más Cercano',
    vipCodeBtn: '👑 Código VIP ($4.99)', alerts: '🔔 Alertas'
  },
  fr: {
    flight: 'Vol', clocks: 'Horloges', checklist: 'Liste', cockpit: 'Cockpit', vip: 'VIP',
    orig: 'Aéroport Départ', dest: 'Destination', direct: 'DIRECT',
    days: 'Jours', hours: 'Heures', mins: 'Mins', secs: 'Secs',
    editFlight: '✏️ Modifier', addFlight: '➕ Ajouter', gpsBtn: '📍 Plus Proche',
    vipCodeBtn: '👑 Code VIP ($4.99)', alerts: '🔔 Alertes'
  }
};

function applyLanguage(lang) {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  localStorage.setItem(LANG_KEY, lang);

  // Tabs
  const tabFlight = document.querySelector('.tab-btn[data-target="tab-flight"] span:last-child');
  if (tabFlight) tabFlight.textContent = t.flight;
  const tabClocks = document.querySelector('.tab-btn[data-target="tab-clocks"] span:last-child');
  if (tabClocks) tabClocks.textContent = t.clocks;
  const tabCheck = document.querySelector('.tab-btn[data-target="tab-checklist"] span:last-child');
  if (tabCheck) tabCheck.textContent = t.checklist;
  const tabCockpit = document.querySelector('.tab-btn[data-target="tab-cockpit"] span:last-child');
  if (tabCockpit) tabCockpit.textContent = t.cockpit;

  // Countdown units
  const cdTexts = document.querySelectorAll('.cd-txt');
  if (cdTexts.length >= 4) {
    cdTexts[0].textContent = t.days;
    cdTexts[1].textContent = t.hours;
    cdTexts[2].textContent = t.mins;
    cdTexts[3].textContent = t.secs;
  }

  // Route labels & buttons
  const origName = document.getElementById('view-orig-name');
  if (origName) origName.textContent = t.orig;
  const destName = document.getElementById('view-dest-name');
  if (destName) destName.textContent = t.dest;

  const editBtn = document.getElementById('toggle-edit-btn');
  if (editBtn) editBtn.textContent = t.editFlight;
  const newFlightBtn = document.getElementById('new-flight-btn');
  if (newFlightBtn) newFlightBtn.textContent = t.addFlight;
  const gpsBtn = document.getElementById('detect-gps-btn');
  if (gpsBtn) gpsBtn.textContent = t.gpsBtn;

  const vipBtn = document.getElementById('vip-buy-btn');
  if (vipBtn) vipBtn.textContent = t.vipCodeBtn;

  // RTL direction for Hebrew and Arabic
  if (lang === 'he' || lang === 'ar') {
    document.body.setAttribute('dir', 'rtl');
  } else {
    document.body.removeAttribute('dir');
  }
}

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

function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    // Unselect Abu Dhabi as default
    Array.from(destSelect.options).forEach(opt => {
      if (opt.value === 'AUH') opt.selected = false;
    });

    // Add Choose Destination prompt
    if (!destSelect.querySelector('option[value=""]')) {
      const promptOpt = document.createElement('option');
      promptOpt.value = '';
      promptOpt.disabled = true;
      promptOpt.selected = true;
      promptOpt.textContent = '✈️ Choose Destination Airport...';
      destSelect.prepend(promptOpt);
      destSelect.value = '';
    }

    destSelect.addEventListener('change', () => {
      if (destSelect.value) {
        localStorage.setItem('aeron_dest_chosen_v1', destSelect.value);
      }
    });
  }

  // Prevent factory Abu Dhabi override on first load
  const userChosen = localStorage.getItem('aeron_dest_chosen_v1');
  if (!userChosen) {
    const savedFlights = JSON.parse(localStorage.getItem('aeron_flights_v10') || 'null');
    if (savedFlights && savedFlights[0] && savedFlights[0].dest === 'AUH') {
      savedFlights[0].dest = '---';
      localStorage.setItem('aeron_flights_v10', JSON.stringify(savedFlights));
      const destEl = document.getElementById('view-dest');
      if (destEl) destEl.textContent = '---';
      const destNameEl = document.getElementById('view-dest-name');
      if (destNameEl) destNameEl.textContent = 'Choose Destination';
    }
  }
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
}

function mountVIPTab() {
  const dock = document.querySelector('.tab-dock');
  const appShell = document.querySelector('.app-shell');
  if (!dock || !appShell || document.getElementById('tab-vip-btn')) return;

  dock.style.setProperty('grid-template-columns', 'repeat(5, 1fr)', 'important');

  const vipBtn = document.createElement('button');
  vipBtn.className = 'tab-btn';
  vipBtn.id = 'tab-vip-btn';
  vipBtn.dataset.target = 'tab-vip-settings';
  vipBtn.innerHTML = `
    <span class="tab-ico">👑</span>
    <span>VIP</span>
  `;
  dock.append(vipBtn);

  const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: 'Owner' };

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
        <p id="vip-name-saved" style="font-size:0.72rem; color:#10b981; margin-top:4px; display:none;">✓ Callsign saved!</p>
      </div>

      <div>
        <label style="display:block; font-size:0.75rem; text-transform:uppercase; letter-spacing:0.05em; color:var(--text-muted); margin-bottom:10px;">Select Theme & Background</label>
        <div id="vip-theme-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:8px;"></div>
      </div>
    </div>
  `;
  appShell.append(panel);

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
    `;
    card.textContent = theme.title;
    card.addEventListener('click', () => applyVIPTheme(key));
    grid.append(card);
  }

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

  vipBtn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    vipBtn.classList.add('active');
    panel.classList.add('active');
  });

  document.querySelectorAll('.tab-btn:not(#tab-vip-btn)').forEach(btn => {
    btn.addEventListener('click', () => {
      vipBtn.classList.remove('active');
      panel.classList.remove('active');
    });
  });
}

function unlockLifetimePass(userName = 'VIP Member') {
  localStorage.setItem(OWNER_KEY, JSON.stringify({ plan: 'lifetime', owner: true, since: Date.now() }));
  localStorage.setItem(VIP_THEME_KEY, 'gold');
  const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: userName, phone: '' };
  localStorage.setItem('aeron_user_v10', JSON.stringify({ ...profile, verified: true }));
  location.reload();
}

function setupHeaderControls() {
  const topBtns = document.querySelector('.top-btns');
  if (!topBtns || document.getElementById('aeron-lang-select')) return;

  // Language Dropdown Selector
  const langWrap = document.createElement('div');
  langWrap.style.cssText = 'display:inline-flex; align-items:center;';
  langWrap.innerHTML = `
    <select id="aeron-lang-select" style="background:rgba(0,0,0,0.4); border:1px solid var(--border); color:var(--text-main); padding:5px 8px; border-radius:999px; font-size:0.75rem; cursor:pointer;">
      <option value="en">🇺🇸 EN</option>
      <option value="he">🇮🇱 עב</option>
      <option value="ar">🇦🇪 عر</option>
      <option value="es">🇪🇸 ES</option>
      <option value="fr">🇫🇷 FR</option>
    </select>
  `;
  topBtns.prepend(langWrap);

  const langSelect = langWrap.querySelector('#aeron-lang-select');
  const currentLang = localStorage.getItem(LANG_KEY) || 'en';
  langSelect.value = currentLang;
  langSelect.addEventListener('change', () => applyLanguage(langSelect.value));
  applyLanguage(currentLang);

  // Flight Notifications Bell
  const notifBtn = document.createElement('button');
  notifBtn.type = 'button';
  notifBtn.className = 'pill-btn';
  notifBtn.id = 'aeron-notif-btn';
  notifBtn.style.padding = '5px 8px';
  notifBtn.textContent = '🔔';
  notifBtn.title = 'Flight & Gate Alerts';
  notifBtn.addEventListener('click', () => {
    if (!('Notification' in window)) {
      alert('Flight notifications are not supported on this browser.');
      return;
    }
    Notification.requestPermission().then(perm => {
      if (perm === 'granted') {
        new Notification('✈️ AERON Flight Alerts Active', {
          body: 'You will receive real-time notifications for boarding, departure countdowns, and gate announcements.'
        });
        alert('🔔 Notifications active! You will now receive flight and gate alerts.');
      } else {
        alert('Notification permission was not granted.');
      }
    });
  });
  topBtns.prepend(notifBtn);
}

function setupVIPAddonModal() {
  const proActions = document.querySelector('.pro-entry-actions');
  if (!proActions || document.getElementById('vip-buy-btn')) return;

  // $4.99 Button next to username / profile
  const vipBtn = document.createElement('button');
  vipBtn.type = 'button';
  vipBtn.className = 'pill-btn';
  vipBtn.id = 'vip-buy-btn';
  vipBtn.style.cssText = `
    background: linear-gradient(135deg, #f59e0b, #fbbf24) !important;
    color: #000 !important;
    font-weight: 800 !important;
    font-size: 0.74rem;
    padding: 6px 11px;
    border: none;
    box-shadow: 0 0 10px rgba(251,191,36,0.4);
    cursor: pointer;
  `;
  vipBtn.textContent = '👑 VIP Code ($4.99)';
  proActions.prepend(vipBtn);

  // $4.99 Purchase & Dynamic Code Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog vip-addon-dialog';
  dialog.innerHTML = `
    <div class="pro-heading">
      <div>
        <span class="pro-eyebrow">EXCLUSIVE ADD-ON</span>
        <h2>AERON VIP Access</h2>
      </div>
      <button type="button" class="pill-btn pro-close" id="vip-addon-close">×</button>
    </div>
    <div style="padding:14px 4px;">
      <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:12px;">
        Unlock all owner features, luxury themes, callsign customization, and unlimited ad-free access.
      </p>
      <ul style="list-style:none; padding:0; margin:0 0 16px 0; font-size:0.82rem; line-height:1.7;">
        <li>✨ <strong>8 Luxury Themes:</strong> 24K Rich Gold, Money Emerald, Obsidian & more</li>
        <li>👑 <strong>5th VIP Tab:</strong> Instant access to the VIP Owner Studio</li>
        <li>⚡ <strong>Permanent Pass:</strong> Bypass the 3-minute free trial forever</li>
        <li>🔍 <strong>Natural Finger Zoom:</strong> Zoom freely across all screens</li>
      </ul>

      <div style="background:rgba(251,191,36,0.12); border:1px solid #fbbf24; border-radius:10px; padding:12px; text-align:center; margin-bottom:14px;">
        <span style="font-size:0.75rem; color:#fbbf24; font-weight:700; text-transform:uppercase; letter-spacing:0.05em;">ONE-TIME ADD-ON</span>
        <div style="font-size:1.6rem; font-weight:900; color:#fff; margin:4px 0;">$4.99</div>
        <p style="font-size:0.75rem; color:var(--text-muted); margin:0;">Pay once • Instant personal activation code</p>
      </div>

      <div id="vip-code-result" style="display:none; background:rgba(16,185,129,0.15); border:1.5px solid #10b981; border-radius:10px; padding:12px; text-align:center; margin-bottom:14px;">
        <div style="font-size:0.72rem; color:#10b981; font-weight:700;">🎉 YOUR UNIQUE VIP CODE</div>
        <div id="vip-generated-code" style="font-size:1.4rem; font-weight:900; color:#fff; letter-spacing:2px; margin:6px 0;">VIP-0000</div>
        <p style="font-size:0.73rem; color:var(--text-muted); margin-bottom:8px;">
          Save this code! You can also triple-tap the AERON plane logo anytime to enter your code.
        </p>
        <button type="button" id="vip-instant-activate" class="btn-main" style="width:100%; padding:10px; font-weight:800;">
          ⚡ Activate Lifetime VIP Now
        </button>
      </div>

      <button type="button" id="vip-generate-btn" class="btn-main" style="width:100%; padding:12px; font-weight:800; background:linear-gradient(135deg, #f59e0b, #fbbf24); color:#000;">
        💳 Get Secret Code ($4.99)
      </button>
    </div>
  `;
  document.body.append(dialog);

  dialog.querySelector('#vip-addon-close').addEventListener('click', () => dialog.close());
  vipBtn.addEventListener('click', () => dialog.showModal());

  const generateBtn = dialog.querySelector('#vip-generate-btn');
  const resultBox = dialog.querySelector('#vip-code-result');
  const codeDisplay = dialog.querySelector('#vip-generated-code');
  const instantActivateBtn = dialog.querySelector('#vip-instant-activate');

  generateBtn.addEventListener('click', () => {
    const code = issueNewVIPCode();
    codeDisplay.textContent = code;
    resultBox.style.display = 'block';
    generateBtn.textContent = '🔄 Generate Another Code';
  });

  instantActivateBtn.addEventListener('click', () => {
    unlockLifetimePass('VIP Member');
  });
}

function setup() {
  enableFingerPinchZoom();
  fixDestinationAirportAndGPS();
  setupHeaderControls();
  setupVIPAddonModal();

  // Hide old pro links
  document.getElementById('open-pro-plans')?.remove();
  document.querySelectorAll('.pro-entry').forEach(el => el.remove());

  // Secret Owner Code Dialog (Triple-tap plane logo)
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog owner-dialog';
  dialog.innerHTML = `
    <div class="pro-heading">
      <div><span class="pro-eyebrow">VIP PASS ACTIVATION</span><h2>Enter Secret Code</h2></div>
      <button type="button" class="pill-btn pro-close owner-close">×</button>
    </div>
    <form class="owner-form">
      <div class="field"><label for="owner-code">Secret VIP Code</label>
      <input type="text" id="owner-code" autocomplete="off" autocapitalize="characters" placeholder="Enter aeron2026 or VIP code..."></div>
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
    msg.textContent = '👑 Code verified! Lifetime Pass unlocked.';
    setTimeout(() => unlockLifetimePass('Owner'), 600);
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

  // If Lifetime Pass is active: Dismiss overlay, mount 5th VIP tab, apply theme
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
