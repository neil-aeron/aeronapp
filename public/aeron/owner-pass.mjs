// AERON 5th Tab (Settings / VIP), 35 Worldwide Languages, Flight Alerts & Destination Fix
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

export function unlockLifetimePass(grantee = 'Owner') {
  const pass = { plan: 'lifetime', owner: true, since: new Date().toISOString(), grantee };
  localStorage.setItem(OWNER_KEY, JSON.stringify(pass));
  localStorage.setItem(VIP_THEME_KEY, 'gold');
  window.location.reload();
}

// 8 Luxury Themes
const THEMES = {
  gold: {
    bgPrimary: '#2c1f05',
    bgCard: '#3e2c07',
    border: '#fbbf24',
    accent: '#fbbf24',
    accentGlow: 'rgba(251, 191, 36, 0.4)',
    textMain: '#fef3c7',
    textDim: '#d97706',
    brandColor: '#fbbf24',
    title: '👑 24K Rich Gold'
  },
  obsidian: {
    bgPrimary: '#050505',
    bgCard: '#121212',
    border: '#27272a',
    accent: '#e4e4e7',
    accentGlow: 'rgba(228, 228, 231, 0.25)',
    textMain: '#ffffff',
    textDim: '#a1a1aa',
    brandColor: '#ffffff',
    title: '🖤 Obsidian Black'
  },
  blue: {
    bgPrimary: '#0a192f',
    bgCard: '#112240',
    border: '#38bdf8',
    accent: '#38bdf8',
    accentGlow: 'rgba(56, 189, 248, 0.35)',
    textMain: '#e0f2fe',
    textDim: '#7dd3fc',
    brandColor: '#38bdf8',
    title: '✈️ Classic Blue'
  },
  emerald: {
    bgPrimary: '#032314',
    bgCard: '#063b22',
    border: '#10b981',
    accent: '#34d399',
    accentGlow: 'rgba(52, 211, 153, 0.4)',
    textMain: '#ecfdf5',
    textDim: '#6ee7b7',
    brandColor: '#34d399',
    title: '💵 Money Emerald'
  },
  purple: {
    bgPrimary: '#1a0b2e',
    bgCard: '#2a114d',
    border: '#c084fc',
    accent: '#c084fc',
    accentGlow: 'rgba(192, 132, 252, 0.4)',
    textMain: '#faf5ff',
    textDim: '#d8b4fe',
    brandColor: '#c084fc',
    title: '🔮 Royal Velvet'
  },
  ruby: {
    bgPrimary: '#28050e',
    bgCard: '#430917',
    border: '#f43f5e',
    accent: '#fb7185',
    accentGlow: 'rgba(251, 113, 133, 0.4)',
    textMain: '#fff1f2',
    textDim: '#fda4af',
    brandColor: '#fb7185',
    title: '💎 Crimson Ruby'
  },
  rose: {
    bgPrimary: '#261219',
    bgCard: '#3d1b27',
    border: '#f472b6',
    accent: '#f472b6',
    accentGlow: 'rgba(244, 114, 182, 0.35)',
    textMain: '#fdf2f8',
    textDim: '#fbcfe8',
    brandColor: '#f472b6',
    title: '🌸 Rose Gold'
  },
  platinum: {
    bgPrimary: '#181b22',
    bgCard: '#232832',
    border: '#cbd5e1',
    accent: '#f1f5f9',
    accentGlow: 'rgba(241, 245, 249, 0.35)',
    textMain: '#f8fafc',
    textDim: '#94a3b8',
    brandColor: '#f1f5f9',
    title: '⚡ Platinum Pearl'
  }
};

export function applyVIPTheme(themeKey) {
  const theme = THEMES[themeKey] || THEMES.gold;
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', theme.bgPrimary);
  root.style.setProperty('--bg-card', theme.bgCard);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-glow', theme.accentGlow);
  root.style.setProperty('--text-main', theme.textMain);
  root.style.setProperty('--text-dim', theme.textDim);

  document.body.style.backgroundColor = theme.bgPrimary;
  document.body.style.color = theme.textMain;

  document.querySelectorAll('.card, .countdown-wrap, .tab-dock, .pro-dialog, .welcome-banner').forEach(el => {
    el.style.backgroundColor = theme.bgCard;
    el.style.borderColor = theme.border;
  });

  document.querySelectorAll('.brand-logo, .hero-route, .num').forEach(el => {
    el.style.color = theme.brandColor;
  });

  localStorage.setItem(VIP_THEME_KEY, themeKey);
}

// 35 Worldwide Languages
export const WORLD_LANGUAGES = [
  { code: 'en', label: '🇺🇸 English', flight: 'Flight', clocks: 'Clocks', check: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', vip: 'VIP', days: 'DAYS', hours: 'HOURS', mins: 'MINS', secs: 'SECS' },
  { code: 'he', label: '🇮🇱 עברית (Hebrew)', flight: 'טיסה', clocks: 'שעונים', check: 'רשימה', cockpit: 'קוקפיט', settings: 'הגדרות', vip: 'אח״מ VIP', days: 'ימים', hours: 'שעות', mins: 'דקות', secs: 'שניות', rtl: true },
  { code: 'ar', label: '🇦🇪 العربية (Arabic)', flight: 'رحلة', clocks: 'ساعات', check: 'قائمة', cockpit: 'قمرة القيادة', settings: 'الإعدادات', vip: 'كبار الشخصيات', days: 'أيام', hours: 'ساعات', mins: 'دقائق', secs: 'ثواني', rtl: true },
  { code: 'es', label: '🇪🇸 Español (Spanish)', flight: 'Vuelo', clocks: 'Relojes', check: 'Lista', cockpit: 'Cabina', settings: 'Ajustes', vip: 'VIP', days: 'DÍAS', hours: 'HORAS', mins: 'MINS', secs: 'SEGS' },
  { code: 'fr', label: '🇫🇷 Français (French)', flight: 'Vol', clocks: 'Horloges', check: 'Liste', cockpit: 'Cockpit', settings: 'Paramètres', vip: 'VIP', days: 'JOURS', hours: 'HEURES', mins: 'MINS', secs: 'SECS' },
  { code: 'de', label: '🇩🇪 Deutsch (German)', flight: 'Flug', clocks: 'Uhren', check: 'Checkliste', cockpit: 'Cockpit', settings: 'Einst.', vip: 'VIP', days: 'TAGE', hours: 'STD', mins: 'MIN', secs: 'SEK' },
  { code: 'it', label: '🇮🇹 Italiano (Italian)', flight: 'Volo', clocks: 'Orologi', check: 'Lista', cockpit: 'Cabina', settings: 'Impost.', vip: 'VIP', days: 'GIORNI', hours: 'ORE', mins: 'MIN', secs: 'SEC' },
  { code: 'pt', label: '🇵🇹 Português (Portuguese)', flight: 'Voo', clocks: 'Relógios', check: 'Lista', cockpit: 'Cabine', settings: 'Ajustes', vip: 'VIP', days: 'DIAS', hours: 'HORAS', mins: 'MIN', secs: 'SEG' },
  { code: 'ru', label: '🇷🇺 Русский (Russian)', flight: 'Рейс', clocks: 'Часы', check: 'Чеклист', cockpit: 'Кабина', settings: 'Настр.', vip: 'VIP', days: 'ДНЕЙ', hours: 'ЧАСОВ', mins: 'МИН', secs: 'СЕК' },
  { code: 'zh', label: '🇨🇳 简体中文 (Chinese Simp.)', flight: '航班', clocks: '时钟', check: '清单', cockpit: '驾驶舱', settings: '设置', vip: '贵宾', days: '天', hours: '时', mins: '分', secs: '秒' },
  { code: 'zh-TW', label: '🇹🇼 繁體中文 (Chinese Trad.)', flight: '航班', clocks: '時鐘', check: '清單', cockpit: '駕駛艙', settings: '設定', vip: '貴賓', days: '天', hours: '時', mins: '分', secs: '秒' },
  { code: 'ja', label: '🇯🇵 日本語 (Japanese)', flight: 'フライト', clocks: '時計', check: 'リスト', cockpit: '操縦室', settings: '設定', vip: 'VIP', days: '日', hours: '時間', mins: '分', secs: '秒' },
  { code: 'ko', label: '🇰🇷 한국어 (Korean)', flight: '항공편', clocks: '시계', check: '체크리스트', cockpit: '조종석', settings: '설정', vip: 'VIP', days: '일', hours: '시간', mins: '분', secs: '초' },
  { code: 'hi', label: '🇮🇳 हिन्दी (Hindi)', flight: 'उड़ान', clocks: 'घड़ियाँ', check: 'सूची', cockpit: 'कॉकपिट', settings: 'सेटिंग्स', vip: 'वीआईपी', days: 'दिन', hours: 'घंटे', mins: 'मिनट', secs: 'सेकंड' },
  { code: 'tr', label: '🇹🇷 Türkçe (Turkish)', flight: 'Uçuş', clocks: 'Saatler', check: 'Liste', cockpit: 'Kokpit', settings: 'Ayarlar', vip: 'VIP', days: 'GÜN', hours: 'SAAT', mins: 'DAK', secs: 'SN' },
  { code: 'nl', label: '🇳🇱 Nederlands (Dutch)', flight: 'Vlucht', clocks: 'Klokken', check: 'Lijst', cockpit: 'Cockpit', settings: 'Instell.', vip: 'VIP', days: 'DAGEN', hours: 'UREN', mins: 'MIN', secs: 'SEC' },
  { code: 'pl', label: '🇵🇱 Polski (Polish)', flight: 'Lot', clocks: 'Zegary', check: 'Lista', cockpit: 'Kokpit', settings: 'Ustaw.', vip: 'VIP', days: 'DNI', hours: 'GODZ', mins: 'MIN', secs: 'SEK' },
  { code: 'uk', label: '🇺🇦 Українська (Ukrainian)', flight: 'Рейс', clocks: 'Годинники', check: 'Чекліст', cockpit: 'Кабіна', settings: 'Налашт.', vip: 'VIP', days: 'ДНІВ', hours: 'ГОД', mins: 'ХВ', secs: 'СЕК' },
  { code: 'sv', label: '🇸🇪 Svenska (Swedish)', flight: 'Flyg', clocks: 'Klockor', check: 'Lista', cockpit: 'Cockpit', settings: 'Inställ.', vip: 'VIP', days: 'DAGAR', hours: 'TIM', mins: 'MIN', secs: 'SEK' },
  { code: 'no', label: '🇳🇴 Norsk (Norwegian)', flight: 'Flyvning', clocks: 'Klokker', check: 'Liste', cockpit: 'Cockpit', settings: 'Innstill.', vip: 'VIP', days: 'DAGER', hours: 'TIMER', mins: 'MIN', secs: 'SEK' },
  { code: 'da', label: '🇩🇰 Dansk (Danish)', flight: 'Fly', clocks: 'Ure', check: 'Liste', cockpit: 'Cockpit', settings: 'Indstill.', vip: 'VIP', days: 'DAGE', hours: 'TIMER', mins: 'MIN', secs: 'SEK' },
  { code: 'fi', label: '🇫🇮 Suomi (Finnish)', flight: 'Lento', clocks: 'Kellot', check: 'Lista', cockpit: 'Ohjaamo', settings: 'Asetukset', vip: 'VIP', days: 'PV', hours: 'T', mins: 'MIN', secs: 'SEK' },
  { code: 'el', label: '🇬🇷 Ελληνικά (Greek)', flight: 'Πτήση', clocks: 'Ρολόγια', check: 'Λίστα', cockpit: 'Πιλοτήριο', settings: 'Ρυθμίσεις', vip: 'VIP', days: 'ΗΜΕΡΕΣ', hours: 'ΩΡΕΣ', mins: 'ΛΕΠΤΑ', secs: 'ΔΕΥΤ' },
  { code: 'cs', label: '🇨🇿 Čeština (Czech)', flight: 'Let', clocks: 'Hodiny', check: 'Seznam', cockpit: 'Kokpit', settings: 'Nastavení', vip: 'VIP', days: 'DNY', hours: 'HOD', mins: 'MIN', secs: 'SEK' },
  { code: 'hu', label: '🇭🇺 Magyar (Hungarian)', flight: 'Járat', clocks: 'Órák', check: 'Lista', cockpit: 'Pilótafülke', settings: 'Beáll.', vip: 'VIP', days: 'NAP', hours: 'ÓRA', mins: 'PERC', secs: 'MP' },
  { code: 'ro', label: '🇷🇴 Română (Romanian)', flight: 'Zbor', clocks: 'Ceasuri', check: 'Listă', cockpit: 'Cockpit', settings: 'Setări', vip: 'VIP', days: 'ZILE', hours: 'ORE', mins: 'MIN', secs: 'SEC' },
  { code: 'th', label: '🇹🇭 ไทย (Thai)', flight: 'เที่ยวบิน', clocks: 'นาฬิกา', check: 'รายการ', cockpit: 'ห้องนักบิน', settings: 'ตั้งค่า', vip: 'วีไอพี', days: 'วัน', hours: 'ชม.', mins: 'นาที', secs: 'วินาที' },
  { code: 'vi', label: '🇻🇳 Tiếng Việt (Vietnamese)', flight: 'Chuyến bay', clocks: 'Đồng hồ', check: 'Danh sách', cockpit: 'Buồng lái', settings: 'Cài đặt', vip: 'VIP', days: 'NGÀY', hours: 'GIỜ', mins: 'PHÚT', secs: 'GIÂY' },
  { code: 'id', label: '🇮🇩 Bahasa Indonesia (Indonesian)', flight: 'Penerbangan', clocks: 'Jam', check: 'Daftar', cockpit: 'Kokpit', settings: 'Pengaturan', vip: 'VIP', days: 'HARI', hours: 'JAM', mins: 'MENIT', secs: 'DETIK' },
  { code: 'ms', label: '🇲🇾 Bahasa Melayu (Malay)', flight: 'Penerbangan', clocks: 'Jam', check: 'Senarai', cockpit: 'Kokpit', settings: 'Tetapan', vip: 'VIP', days: 'HARI', hours: 'JAM', mins: 'MINIT', secs: 'SAAT' },
  { code: 'tl', label: '🇵🇭 Filipino / Tagalog', flight: 'Lipad', clocks: 'Orasan', check: 'Talaan', cockpit: 'Sabungan', settings: 'Settings', vip: 'VIP', days: 'ARAW', hours: 'ORAS', mins: 'MIN', secs: 'SEK' },
  { code: 'fa', label: '🇮🇷 فارسی (Persian)', flight: 'پرواز', clocks: 'ساعت‌ها', check: 'فهرست', cockpit: 'کابین خلبان', settings: 'تنظیمات', vip: 'ویژه VIP', days: 'روز', hours: 'ساعت', mins: 'دقیقه', secs: 'ثانیه', rtl: true },
  { code: 'ur', label: '🇵🇰 اردو (Urdu)', flight: 'پرواز', clocks: 'گھڑیاں', check: 'فہرست', cockpit: 'کاک پٹ', settings: 'ترتیبات', vip: 'وی آئی پی', days: 'دن', hours: 'گھنٹے', mins: 'منٹ', secs: 'سیکنڈ', rtl: true },
  { code: 'bn', label: '🇧🇩 বাংলা (Bengali)', flight: 'ফ্লাইট', clocks: 'ঘড়ি', check: 'তালিকা', cockpit: 'ককপিট', settings: 'সেটিংস', vip: 'ভিআইপি', days: 'দিন', hours: 'ঘণ্টা', mins: 'মিনিট', secs: 'সেকেন্ড' },
  { code: 'sw', label: '🇰🇪 Kiswahili (Swahili)', flight: 'Ndege', clocks: 'Saa', check: 'Orodha', cockpit: 'Chumba cha Rubani', settings: 'Mipangilio', vip: 'VIP', days: 'SIKU', hours: 'MASAA', mins: 'DAK', secs: 'SEK' }
];

export function applyLanguage(code) {
  const t = WORLD_LANGUAGES.find(l => l.code === code) || WORLD_LANGUAGES[0];
  localStorage.setItem(LANG_KEY, code);

  document.body.dir = t.rtl ? 'rtl' : 'ltr';

  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns[0]) tabBtns[0].innerHTML = `<span class="tab-ico">🛫</span><span>${t.flight}</span>`;
  if (tabBtns[1]) tabBtns[1].innerHTML = `<span class="tab-ico">🕒</span><span>${t.clocks}</span>`;
  if (tabBtns[2]) tabBtns[2].innerHTML = `<span class="tab-ico">📋</span><span>${t.check}</span>`;
  if (tabBtns[3]) tabBtns[3].innerHTML = `<span class="tab-ico">🎛️</span><span>${t.cockpit}</span>`;

  const fifthTab = document.getElementById('aeron-5th-tab-btn');
  if (fifthTab) {
    const isVip = hasOwnerPass(localStorage);
    fifthTab.innerHTML = `<span class="tab-ico">${isVip ? '👑' : '⚙️'}</span><span>${isVip ? t.vip : t.settings}</span>`;
  }

  const lbls = document.querySelectorAll('.countdown-unit .lbl');
  if (lbls[0]) lbls[0].textContent = t.days;
  if (lbls[1]) lbls[1].textContent = t.hours;
  if (lbls[2]) lbls[2].textContent = t.mins;
  if (lbls[3]) lbls[3].textContent = t.secs;
}

// In-App Flight Alert with Airplane Chime
export function playCabinChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();

    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.frequency.setValueAtTime(659.25, now);
    gain1.gain.setValueAtTime(0.25, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc1.connect(gain1).connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.55);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.frequency.setValueAtTime(523.25, now + 0.35);
    gain2.gain.setValueAtTime(0.25, now + 0.35);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    osc2.connect(gain2).connect(ctx.destination);
    osc2.start(now + 0.35);
    osc2.stop(now + 1.15);
  } catch (err) {}

  if ('vibrate' in navigator) {
    try { navigator.vibrate([150, 80, 150]); } catch {}
  }
}

export function showFlightAlertBanner(title, message) {
  playCabinChime();

  document.getElementById('aeron-flight-alert')?.remove();
  const banner = document.createElement('div');
  banner.id = 'aeron-flight-alert';
  banner.style.cssText = `
    position: fixed;
    top: 14px;
    left: 14px;
    right: 14px;
    z-index: 999999;
    background: linear-gradient(135deg, rgba(30,20,5,0.96), rgba(15,10,2,0.98));
    border: 1.5px solid var(--accent, #fbbf24);
    box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 20px var(--accent-glow, rgba(251,191,36,0.4));
    border-radius: 16px;
    padding: 14px 16px;
    color: var(--text-main, #fef3c7);
    display: flex;
    align-items: center;
    gap: 12px;
  `;
  banner.innerHTML = `
    <div style="font-size: 1.8rem; line-height: 1;">🔔</div>
    <div style="flex: 1; min-width: 0;">
      <div style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.12em; color: var(--accent, #fbbf24); font-weight: 700;">AERON FLIGHT ALERT</div>
      <div style="font-size: 0.92rem; font-weight: 700; margin-top: 2px;">${title}</div>
      <div style="font-size: 0.78rem; opacity: 0.85; margin-top: 2px;">${message}</div>
    </div>
    <button type="button" style="background:none; border:none; color:var(--text-main,#fff); font-size:1.4rem; padding:4px; cursor:pointer;" onclick="this.parentElement.remove()">×</button>
  `;
  document.body.append(banner);
  setTimeout(() => banner.remove(), 6000);
}

// Destination Airport Fix (No AUH Default)
export function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    let promptOpt = destSelect.querySelector('option[value=""]');
    if (!promptOpt) {
      promptOpt = document.createElement('option');
      promptOpt.value = '';
      promptOpt.textContent = '✈️ Choose Destination Airport...';
      promptOpt.disabled = true;
      destSelect.prepend(promptOpt);
    }
    const savedDest = localStorage.getItem('aeron_dest_chosen_v1');
    if (!savedDest) {
      destSelect.value = '';
    }
    destSelect.addEventListener('change', () => {
      if (destSelect.value) localStorage.setItem('aeron_dest_chosen_v1', destSelect.value);
    });
  }
}

// Finger Pinch Zoom
export function enableFingerPinchZoom() {
  const setZoomable = doc => {
    let vp = doc.querySelector('meta[name="viewport"]');
    if (!vp) {
      vp = doc.createElement('meta');
      vp.name = 'viewport';
      doc.head.append(vp);
    }
    vp.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=0.5, maximum-scale=5.0, user-scalable=yes');
  };
  setZoomable(document);
  try { if (window.parent && window.parent.document) setZoomable(window.parent.document); } catch {}
}

// Dedicated 5th Tab (Mounted cleanly into .app-shell with safe switching)
export function mountFifthTab() {
  const dock = document.querySelector('.tab-dock');
  const shell = document.querySelector('.app-shell');
  if (!dock || !shell || document.getElementById('aeron-5th-tab-btn')) return;

  dock.style.gridTemplateColumns = 'repeat(5, 1fr)';

  const isVip = hasOwnerPass(localStorage);
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tab-btn';
  btn.id = 'aeron-5th-tab-btn';
  btn.innerHTML = `<span class="tab-ico">${isVip ? '👑' : '⚙️'}</span><span>${isVip ? 'VIP' : 'Settings'}</span>`;

  const panel = document.createElement('section');
  panel.id = 'aeron-5th-tab-panel';
  panel.className = 'tab-panel';
  panel.style.cssText = 'width: 100%; box-sizing: border-box; padding-bottom: 120px;';

  renderFifthPanelContent(panel);
  shell.append(panel);
  dock.append(btn);

  // When tapping the 5th Tab (VIP / Settings)
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.remove('active');
      p.style.removeProperty('display');
    });
    btn.classList.add('active');
    panel.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // When tapping any original tab (Flight, Clocks, Checklist, Cockpit)
  document.querySelectorAll('.tab-btn:not(#aeron-5th-tab-btn)').forEach(other => {
    other.addEventListener('click', () => {
      btn.classList.remove('active');
      panel.classList.remove('active');
      document.querySelectorAll('.tab-panel').forEach(p => p.style.removeProperty('display'));
    });
  });
}

function renderFifthPanelContent(panel) {
  const isVip = hasOwnerPass(localStorage);
  const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
  const currentLang = localStorage.getItem(LANG_KEY) || 'en';

  panel.innerHTML = `
    <div class="card" style="width: 100%; text-align: left; box-sizing: border-box; padding: 18px; margin-top: 10px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;">
        <h2 style="font-size: 1.25rem; font-weight: 800; margin: 0; color: var(--accent, #fbbf24);">
          ${isVip ? '👑 AERON VIP Studio' : '⚙️ App Settings'}
        </h2>
        <span style="background: var(--accent, #fbbf24); color: #000; font-weight: 800; font-size: 0.72rem; padding: 4px 10px; border-radius: 999px;">
          ${isVip ? 'LIFETIME OWNER' : 'STANDARD'}
        </span>
      </div>

      <!-- Worldwide Language -->
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
        <label style="display:block; font-size: 0.85rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 8px;">
          🌐 Worldwide Language (${WORLD_LANGUAGES.length} Languages)
        </label>
        <select id="panel-lang-select" style="width: 100%; background: var(--bg-card); color: var(--text-main); border: 1px solid var(--border); padding: 10px 12px; border-radius: 8px; font-size: 0.92rem; font-weight: 600;">
          ${WORLD_LANGUAGES.map(l => `
            <option value="${l.code}" ${l.code === currentLang ? 'selected' : ''}>${l.label}</option>
          `).join('')}
        </select>
      </div>

      <!-- Flight Notifications -->
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div style="font-size: 0.9rem; font-weight: 700; color: var(--accent, #fbbf24);">🔔 Flight Notifications</div>
          <span style="font-size: 0.72rem; color: #10b981; font-weight: 700; background: rgba(16,185,129,0.15); padding: 2px 8px; border-radius: 999px;">● Active</span>
        </div>
        <p style="font-size: 0.78rem; opacity: 0.9; margin: 0 0 12px 0; line-height: 1.4;">
          Plays authentic airplane cabin chime, phone vibration, and live boarding alerts.
        </p>
        <button type="button" id="panel-test-alert-btn" class="btn-main" style="padding: 12px 14px; font-size: 0.85rem; width: 100%; background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border-radius: 8px; border: none; cursor: pointer; box-shadow: 0 4px 14px rgba(251,191,36,0.3);">
          🔔 Test Flight Alert Now (Chime + Banner)
        </button>
      </div>

      <!-- VIP Unlock / Themes -->
      ${isVip ? `
        <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 12px; padding: 14px;">
          <label style="display:block; font-size: 0.85rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 10px;">
            🎨 8 Luxury Themes
          </label>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;" id="theme-btn-grid">
            ${Object.entries(THEMES).map(([k, t]) => `
              <button type="button" data-theme="${k}" class="pill-btn" style="padding: 10px; font-size: 0.78rem; text-align: left; border: 1.5px solid ${k === currentTheme ? 'var(--accent, #fbbf24)' : 'var(--border)'}; background: ${k === currentTheme ? 'rgba(251,191,36,0.25)' : 'var(--bg-card)'}; color: ${k === currentTheme ? 'var(--accent, #fbbf24)' : 'var(--text-main)'}; font-weight: 700; border-radius: 8px;">
                ${t.title}
              </button>
            `).join('')}
          </div>
        </div>
      ` : `
        <div style="background: linear-gradient(135deg, rgba(44,31,5,0.7), rgba(20,15,3,0.9)); border: 1.5px solid #fbbf24; border-radius: 12px; padding: 16px; text-align: center;">
          <div style="font-size: 1.2rem; font-weight: 800; color: #fbbf24; margin-bottom: 4px;">👑 VIP Lifetime Pass ($4.99)</div>
          <p style="font-size: 0.78rem; opacity: 0.9; margin: 0 0 12px 0;">
            Unlock all 8 luxury gold/obsidian themes, custom callsign, and lifetime pass.
          </p>
          <button type="button" id="panel-get-code-btn" class="btn-main" style="width: 100%; font-size: 0.85rem; padding: 10px 14px; background: #fbbf24; color: #000; font-weight: 800; border-radius: 8px;">
            ⚡ Get Secret Code ($4.99)
          </button>
        </div>
      `}
    </div>
  `;

  const langSel = panel.querySelector('#panel-lang-select');
  if (langSel) {
    langSel.value = currentLang;
    langSel.addEventListener('change', () => {
      applyLanguage(langSel.value);
      renderFifthPanelContent(panel);
    });
  }

  panel.querySelector('#panel-test-alert-btn')?.addEventListener('click', () => {
    showFlightAlertBanner('GATE ANNOUNCEMENT', 'Flight TLV → DXB is now boarding at Gate B12. Please proceed to the aircraft.');
  });

  panel.querySelectorAll('#theme-btn-grid button').forEach(b => {
    b.addEventListener('click', () => {
      const themeKey = b.getAttribute('data-theme');
      applyVIPTheme(themeKey);
      renderFifthPanelContent(panel);
    });
  });

  panel.querySelector('#panel-get-code-btn')?.addEventListener('click', () => {
    document.querySelector('.owner-dialog')?.showModal();
  });
}

function setup() {
  enableFingerPinchZoom();
  fixDestinationAirportAndGPS();
  mountFifthTab();

  const savedLang = localStorage.getItem(LANG_KEY) || 'en';
  applyLanguage(savedLang);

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

  if (hasOwnerPass(localStorage)) {
    const overlay = document.getElementById('auth-overlay');
    if (overlay) {
      overlay.classList.remove('open');
      overlay.style.display = 'none';
    }
    const trial = document.getElementById('trial-badge');
    if (trial) trial.style.display = 'none';

    const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyVIPTheme(currentTheme);
  }
}

if (typeof document !== 'undefined') setup();
