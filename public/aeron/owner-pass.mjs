// AERON 5th Tab (Settings / VIP), Worldwide Languages, Flight Alerts & VIP Upgrades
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
  const codes = getIssuedCodes();
  codes.push(code);
  localStorage.setItem(ISSUED_CODES_KEY, JSON.stringify(codes));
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

export function unlockLifetimePass(grantee = 'VIP Member') {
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
    bgCard: '#093623',
    border: '#10b981',
    accent: '#34d399',
    accentGlow: 'rgba(52, 211, 153, 0.35)',
    textMain: '#ecfdf5',
    textDim: '#6ee7b7',
    brandColor: '#34d399',
    title: '💎 Emerald Club'
  },
  purple: {
    bgPrimary: '#1a0b2e',
    bgCard: '#2d144d',
    border: '#a855f7',
    accent: '#c084fc',
    accentGlow: 'rgba(192, 132, 252, 0.35)',
    textMain: '#faf5ff',
    textDim: '#d8b4fe',
    brandColor: '#c084fc',
    title: '💜 Midnight Velvet'
  },
  crimson: {
    bgPrimary: '#280709',
    bgCard: '#3f0c10',
    border: '#f43f5e',
    accent: '#fb7185',
    accentGlow: 'rgba(251, 113, 133, 0.35)',
    textMain: '#fff1f2',
    textDim: '#fda4af',
    brandColor: '#fb7185',
    title: '🌹 First Class Crimson'
  },
  rosegold: {
    bgPrimary: '#241215',
    bgCard: '#381c21',
    border: '#fecdd3',
    accent: '#fda4af',
    accentGlow: 'rgba(253, 164, 175, 0.35)',
    textMain: '#fff1f2',
    textDim: '#f43f5e',
    brandColor: '#fda4af',
    title: '🌸 Rose Gold Jet'
  },
  stealth: {
    bgPrimary: '#18181b',
    bgCard: '#27272a',
    border: '#52525b',
    accent: '#a1a1aa',
    accentGlow: 'rgba(161, 161, 170, 0.3)',
    textMain: '#f4f4f5',
    textDim: '#71717a',
    brandColor: '#e4e4e7',
    title: '⚡ Stealth Titanium'
  }
};

export function applyVIPTheme(themeKey) {
  const t = THEMES[themeKey] || THEMES.gold;
  localStorage.setItem(VIP_THEME_KEY, themeKey);

  const root = document.documentElement;
  root.style.setProperty('--bg-primary', t.bgPrimary);
  root.style.setProperty('--bg-card', t.bgCard);
  root.style.setProperty('--border', t.border);
  root.style.setProperty('--accent', t.accent);
  root.style.setProperty('--accent-glow', t.accentGlow);
  root.style.setProperty('--text-main', t.textMain);
  root.style.setProperty('--text-dim', t.textDim);
  root.style.setProperty('--brand-color', t.brandColor);

  document.body.style.backgroundColor = t.bgPrimary;
  document.body.style.color = t.textMain;

  document.querySelectorAll('.app-header, .tab-dock, .tab-panel, .sub-panel, .card, .glass-card, .flight-card, .board-pass').forEach(el => {
    el.style.borderColor = t.border;
  });
}

// 35 Major World Languages
export const WORLD_LANGUAGES = [
  { code: 'en', label: '🇺🇸 English' },
  { code: 'he', label: '🇮🇱 עברית (Hebrew)' },
  { code: 'ar', label: '🇦🇪 العربية (Arabic)' },
  { code: 'es', label: '🇪🇸 Español' },
  { code: 'fr', label: '🇫🇷 Français' },
  { code: 'de', label: '🇩🇪 Deutsch' },
  { code: 'it', label: '🇮🇹 Italiano' },
  { code: 'pt', label: '🇵🇹 Português' },
  { code: 'ru', label: '🇷🇺 Русский' },
  { code: 'zh', label: '🇨🇳 中文 (Chinese)' },
  { code: 'ja', label: '🇯🇵 日本語 (Japanese)' },
  { code: 'ko', label: '🇰🇷 한국어 (Korean)' },
  { code: 'hi', label: '🇮🇳 हिन्दी (Hindi)' },
  { code: 'tr', label: '🇹🇷 Türkçe' },
  { code: 'nl', label: '🇳🇱 Nederlands' },
  { code: 'el', label: '🇬🇷 Ελληνικά' },
  { code: 'pl', label: '🇵🇱 Polski' },
  { code: 'sv', label: '🇸🇪 Svenska' },
  { code: 'no', label: '🇳🇴 Norsk' },
  { code: 'da', label: '🇩🇰 Dansk' },
  { code: 'fi', label: '🇫🇮 Suomi' },
  { code: 'cs', label: '🇨🇿 Čeština' },
  { code: 'hu', label: '🇭🇺 Magyar' },
  { code: 'ro', label: '🇷🇴 Română' },
  { code: 'uk', label: '🇺🇦 Українська' },
  { code: 'fa', label: '🇮🇷 فارسی (Persian)' },
  { code: 'ur', label: '🇵🇰 اردو (Urdu)' },
  { code: 'th', label: '🇹🇭 ไทย (Thai)' },
  { code: 'vi', label: '🇻🇳 Tiếng Việt' },
  { code: 'id', label: '🇮🇩 Bahasa Indonesia' },
  { code: 'ms', label: '🇲🇾 Bahasa Melayu' },
  { code: 'tl', label: '🇵🇭 Filipino' },
  { code: 'bn', label: '🇧🇩 বাংলা (Bengali)' },
  { code: 'pa', label: '🇮🇳 ਪੰਜਾਬੀ (Punjabi)' },
  { code: 'sw', label: '🇰🇪 Kiswahili' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', check: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', vip: 'VIP', days: 'DAYS', hours: 'HRS', mins: 'MIN', secs: 'SEC' },
  he: { flight: 'טיסה', clocks: 'שעונים', check: 'רשימה', cockpit: 'תא טייס', settings: 'הגדרות', vip: 'VIP', days: 'ימים', hours: 'שעות', mins: 'דק', secs: 'שנ', rtl: true },
  ar: { flight: 'رحلة', clocks: 'ساعات', check: 'قائمة', cockpit: 'قمرة', settings: 'إعدادات', vip: 'VIP', days: 'أيام', hours: 'ساعات', mins: 'دقيقة', secs: 'ثوان', rtl: true },
  es: { flight: 'Vuelo', clocks: 'Relojes', check: 'Lista', cockpit: 'Cabina', settings: 'Ajustes', vip: 'VIP', days: 'DÍAS', hours: 'HORAS', mins: 'MIN', secs: 'SEG' },
  fr: { flight: 'Vol', clocks: 'Horloges', check: 'Checklist', cockpit: 'Cockpit', settings: 'Réglages', vip: 'VIP', days: 'JOURS', hours: 'HEURES', mins: 'MIN', secs: 'SEC' },
  de: { flight: 'Flug', clocks: 'Uhren', check: 'Checkliste', cockpit: 'Cockpit', settings: 'Einst.', vip: 'VIP', days: 'TAGE', hours: 'STD', mins: 'MIN', secs: 'SEK' },
  it: { flight: 'Volo', clocks: 'Orologi', check: 'Lista', cockpit: 'Cabina', settings: 'Impost.', vip: 'VIP', days: 'GIORNI', hours: 'ORE', mins: 'MIN', secs: 'SEC' },
  pt: { flight: 'Voo', clocks: 'Relógios', check: 'Lista', cockpit: 'Cabine', settings: 'Ajustes', vip: 'VIP', days: 'DIAS', hours: 'HORAS', mins: 'MIN', secs: 'SEG' },
  ru: { flight: 'Рейс', clocks: 'Часы', check: 'Чеклист', cockpit: 'Кабина', settings: 'Настр.', vip: 'VIP', days: 'ДНЕЙ', hours: 'ЧАСОВ', mins: 'МИН', secs: 'СЕК' },
  zh: { flight: '航班', clocks: '时钟', check: '清单', cockpit: '驾驶舱', settings: '设置', vip: '贵宾', days: '天', hours: '时', mins: '分', secs: '秒' },
  ja: { flight: 'フライト', clocks: '時計', check: 'リスト', cockpit: '操縦室', settings: '設定', vip: 'VIP', days: '日', hours: '時間', mins: '分', secs: '秒' },
  ko: { flight: '항공편', clocks: '시계', check: '체크리스트', cockpit: '조종실', settings: '설정', vip: 'VIP', days: '일', hours: '시간', mins: '분', secs: '초' },
  hi: { flight: 'उड़ान', clocks: 'घड़ियां', check: 'सूची', cockpit: 'कॉकपिट', settings: 'सेटिंग्स', vip: 'वीआईपी', days: 'दिन', hours: 'घंटे', mins: 'मिनट', secs: 'सेकंड' },
  tr: { flight: 'Uçuş', clocks: 'Saatler', check: 'Liste', cockpit: 'Kokpit', settings: 'Ayarlar', vip: 'VIP', days: 'GÜN', hours: 'SAAT', mins: 'DK', secs: 'SN' },
  nl: { flight: 'Vlucht', clocks: 'Klokken', check: 'Lijst', cockpit: 'Cockpit', settings: 'Instell.', vip: 'VIP', days: 'DAGEN', hours: 'UUR', mins: 'MIN', secs: 'SEC' },
  el: { flight: 'Πτήση', clocks: 'Ρολόγια', check: 'Λίστα', cockpit: 'Πιλοτήριο', settings: 'Ρυθμίσεις', vip: 'VIP', days: 'ΜΕΡΕΣ', hours: 'ΩΡΕΣ', mins: 'ΛΕΠ', secs: 'ΔΕΥΤ' },
  pl: { flight: 'Lot', clocks: 'Zegary', check: 'Lista', cockpit: 'Kokpit', settings: 'Ustaw.', vip: 'VIP', days: 'DNI', hours: 'GODZ', mins: 'MIN', secs: 'SEK' },
  sv: { flight: 'Flyg', clocks: 'Klockor', check: 'Lista', cockpit: 'Cockpit', settings: 'Inställ.', vip: 'VIP', days: 'DAGAR', hours: 'TIM', mins: 'MIN', secs: 'SEK' },
  no: { flight: 'Fly', clocks: 'Klokker', check: 'Sjekkliste', cockpit: 'Cockpit', settings: 'Innstill.', vip: 'VIP', days: 'DAGER', hours: 'TIMER', mins: 'MIN', secs: 'SEK' },
  da: { flight: 'Fly', clocks: 'Ure', check: 'Tjekliste', cockpit: 'Cockpit', settings: 'Indstill.', vip: 'VIP', days: 'DAGE', hours: 'TIMER', mins: 'MIN', secs: 'SEK' },
  fi: { flight: 'Lento', clocks: 'Kellot', check: 'Lista', cockpit: 'Ohjaamo', settings: 'Asetukset', vip: 'VIP', days: 'PÄIVÄÄ', hours: 'TUNTIA', mins: 'MIN', secs: 'SEK' },
  cs: { flight: 'Let', clocks: 'Hodiny', check: 'Seznam', cockpit: 'Kokpit', settings: 'Nastav.', vip: 'VIP', days: 'DNÍ', hours: 'HOD', mins: 'MIN', secs: 'SEK' },
  hu: { flight: 'Járat', clocks: 'Órák', check: 'Lista', cockpit: 'Pilótafülke', settings: 'Beáll.', vip: 'VIP', days: 'NAP', hours: 'ÓRA', mins: 'PERC', secs: 'MP' },
  ro: { flight: 'Zbor', clocks: 'Ceasuri', check: 'Listă', cockpit: 'Cabina', settings: 'Setări', vip: 'VIP', days: 'ZILE', hours: 'ORE', mins: 'MIN', secs: 'SEC' },
  uk: { flight: 'Рейс', clocks: 'Годинники', check: 'Список', cockpit: 'Кабіна', settings: 'Налашт.', vip: 'VIP', days: 'ДНІВ', hours: 'ГОД', mins: 'ХВ', secs: 'СЕК' },
  fa: { flight: 'پرواز', clocks: 'ساعت‌ها', check: 'فهرست', cockpit: 'کابین خلبان', settings: 'تنظیمات', vip: 'VIP', days: 'روز', hours: 'ساعت', mins: 'دقیقه', secs: 'ثانیه', rtl: true },
  ur: { flight: 'پرواز', clocks: 'گھڑیاں', check: 'فہرست', cockpit: 'کاک پٹ', settings: 'ترتیبات', vip: 'VIP', days: 'دن', hours: 'گھنٹے', mins: 'منٹ', secs: 'سیکنڈ', rtl: true },
  th: { flight: 'เที่ยวบิน', clocks: 'นาฬิกา', check: 'รายการ', cockpit: 'ห้องนักบิน', settings: 'การตั้งค่า', vip: 'VIP', days: 'วัน', hours: 'ชม.', mins: 'นาที', secs: 'วินาที' },
  vi: { flight: 'Chuyến bay', clocks: 'Đồng hồ', check: 'Danh sách', cockpit: 'Buồng lái', settings: 'Cài đặt', vip: 'VIP', days: 'NGÀY', hours: 'GIỜ', mins: 'PHÚT', secs: 'GIÂY' },
  id: { flight: 'Penerbangan', clocks: 'Jam', check: 'Daftar', cockpit: 'Kokpit', settings: 'Pengaturan', vip: 'VIP', days: 'HARI', hours: 'JAM', mins: 'MNT', secs: 'DTK' },
  ms: { flight: 'Penerbangan', clocks: 'Jam', check: 'Senarai', cockpit: 'Kokpit', settings: 'Tetapan', vip: 'VIP', days: 'HARI', hours: 'JAM', mins: 'MIN', secs: 'SAAT' },
  tl: { flight: 'Lipad', clocks: 'Orasan', check: 'Talaan', cockpit: 'Kompis', settings: 'Mga Setting', vip: 'VIP', days: 'ARAW', hours: 'ORAS', mins: 'MIN', secs: 'SEK' },
  bn: { flight: 'ফ্লাইট', clocks: 'ঘড়ি', check: 'তালিকা', cockpit: 'ককপিট', settings: 'সেটিংস', vip: 'ভিআইপি', days: 'দিন', hours: 'ঘণ্টা', mins: 'মিনিট', secs: 'সেকেন্ড' },
  pa: { flight: 'ਉਡਾਣ', clocks: 'ਘੜੀਆਂ', check: 'ਸੂਚੀ', cockpit: 'ਕਾਕਪਿਟ', settings: 'ਸੈਟਿੰਗਾਂ', vip: 'VIP', days: 'ਦਿਨ', hours: 'ਘੰਟੇ', mins: 'ਮਿੰਟ', secs: 'ਸਕਿੰਟ' },
  sw: { flight: 'Ndege', clocks: 'Saa', check: 'Orodha', cockpit: 'Chumba cha Rubani', settings: 'Mipangilio', vip: 'VIP', days: 'SIKU', hours: 'MASAA', mins: 'DAK', secs: 'SEK' }
};

export function applyLanguage(code) {
  const t = TRANSLATIONS[code] || TRANSLATIONS.en;
  localStorage.setItem(LANG_KEY, code);
  document.body.dir = t.rtl ? 'rtl' : 'ltr';

  const tabBtns = document.querySelectorAll('.tab-dock .tab-btn');
  if (tabBtns[0]) tabBtns[0].innerHTML = `<span class="tab-ico">🛫</span><span>${t.flight}</span>`;
  if (tabBtns[1]) tabBtns[1].innerHTML = `<span class="tab-ico">🕒</span><span>${t.clocks}</span>`;
  if (tabBtns[2]) tabBtns[2].innerHTML = `<span class="tab-ico">📋</span><span>${t.check}</span>`;
  if (tabBtns[3]) tabBtns[3].innerHTML = `<span class="tab-ico">🎛️</span><span>${t.cockpit}</span>`;

  const fifthTab = document.getElementById('aeron-5th-tab-btn');
  if (fifthTab) {
    const isVip = hasOwnerPass(localStorage);
    fifthTab.innerHTML = `<span class="tab-ico">${isVip ? '👑' : '⚙️'}</span><span>${isVip ? t.vip : t.settings}</span>`;
  }
}

// In-App Flight Alert Banner + Cabin Chime
export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const t0 = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.frequency.setValueAtTime(659.25, t0);
    gain1.gain.setValueAtTime(0.2, t0);
    gain1.gain.exponentialRampToValueAtTime(0.001, t0 + 0.6);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(t0);
    osc1.stop(t0 + 0.6);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.frequency.setValueAtTime(523.25, t0 + 0.28);
    gain2.gain.setValueAtTime(0.22, t0 + 0.28);
    gain2.gain.exponentialRampToValueAtTime(0.001, t0 + 1.1);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(t0 + 0.28);
    osc2.stop(t0 + 1.1);
  } catch {}

  try { if (navigator.vibrate) navigator.vibrate([150, 80, 150]); } catch {}
}

export function showFlightAlertBanner(title, message) {
  playCabinChime();

  const prev = document.getElementById('aeron-flight-alert-banner');
  if (prev) prev.remove();

  const banner = document.createElement('div');
  banner.id = 'aeron-flight-alert-banner';
  banner.style.cssText = `
    position: fixed;
    top: 14px;
    left: 12px;
    right: 12px;
    max-width: 480px;
    margin: 0 auto;
    z-index: 999999;
    background: linear-gradient(135deg, #2c1f05 0%, #151004 100%);
    border: 1.5px solid #fbbf24;
    border-radius: 12px;
    padding: 14px 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.8), 0 0 20px rgba(251,191,36,0.35);
    color: #fef3c7;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    animation: aeronSlideDown 0.35s ease-out;
  `;

  banner.innerHTML = `
    <div style="font-size: 1.6rem; line-height: 1;">✈️</div>
    <div style="flex: 1; min-width: 0;">
      <div style="font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: #fbbf24; font-weight: 800;">
        ${title}
      </div>
      <div style="font-size: 0.88rem; font-weight: 600; margin-top: 3px; line-height: 1.35; color: #ffffff;">
        ${message}
      </div>
    </div>
    <button type="button" style="background: none; border: none; color: #fbbf24; font-size: 1.3rem; line-height: 1; cursor: pointer; padding: 0 4px;" aria-label="Close">×</button>
  `;

  banner.querySelector('button')?.addEventListener('click', () => banner.remove());
  document.body.append(banner);
  setTimeout(() => { if (banner.isConnected) banner.remove(); }, 6000);
}

// Starting Airport GPS & No Default Abu Dhabi
export function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    if (!destSelect.querySelector('option[value=""]')) {
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = '✈️ Choose Destination Airport...';
      placeholder.selected = true;
      placeholder.disabled = true;
      destSelect.prepend(placeholder);
    }
    const saved = localStorage.getItem('aeron_dest_chosen_v1');
    if (saved) {
      destSelect.value = saved;
    } else {
      destSelect.value = '';
    }
    destSelect.addEventListener('change', () => {
      if (destSelect.value) localStorage.setItem('aeron_dest_chosen_v1', destSelect.value);
    });
  }

  const gpsBtn = document.getElementById('auth-gps-btn');
  if (gpsBtn && !gpsBtn.dataset.boundAeron) {
    gpsBtn.dataset.boundAeron = 'true';
    gpsBtn.addEventListener('click', () => {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(
        () => {},
        () => {},
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });
  }
}

// Finger Pinch Zoom Support
export function enableFingerPinchZoom() {
  const setZoomable = (doc) => {
    if (!doc || !doc.head) return;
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

// Top Header VIP Button for Free Users
function mountHeaderVIPButton() {
  if (hasOwnerPass(localStorage)) return;
  const topBtns = document.querySelector('.top-btns');
  if (!topBtns || document.getElementById('header-vip-upgrade-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'header-vip-upgrade-btn';
  btn.className = 'pill-btn';
  btn.style.cssText = 'background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border: none; box-shadow: 0 0 10px rgba(251,191,36,0.4);';
  btn.innerHTML = '👑 VIP ($4.99)';
  btn.addEventListener('click', () => {
    const dialog = document.querySelector('.vip-store-dialog') || document.querySelector('.owner-dialog');
    dialog?.showModal();
  });
  topBtns.prepend(btn);
}

// Dedicated 5th Tab (Settings for everyone, VIP Studio for passholders)
export function mountFifthTab() {
  const dock = document.querySelector('.tab-dock');
  const shell = document.querySelector('.app-shell');
  if (!dock || !shell || document.getElementById('aeron-5th-tab-btn')) return;

  dock.style.gridTemplateColumns = 'repeat(5, 1fr)';

  const isVip = hasOwnerPass(localStorage);
  const currentLang = localStorage.getItem(LANG_KEY) || 'en';
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'tab-btn';
  btn.id = 'aeron-5th-tab-btn';
  btn.innerHTML = `<span class="tab-ico">${isVip ? '👑' : '⚙️'}</span><span>${isVip ? t.vip : t.settings}</span>`;

  const panel = document.createElement('section');
  panel.id = 'aeron-5th-tab-panel';
  panel.className = 'tab-panel';
  panel.style.cssText = 'width: 100%; box-sizing: border-box; padding-bottom: 120px;';

  renderFifthPanelContent(panel);
  shell.append(panel);
  dock.append(btn);

  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-dock .tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.app-shell .tab-panel').forEach(p => {
      p.classList.remove('active');
      p.style.removeProperty('display');
    });
    btn.classList.add('active');
    panel.classList.add('active');
    panel.style.display = 'flex';
  });

  dock.querySelectorAll('.tab-btn:not(#aeron-5th-tab-btn)').forEach(otherBtn => {
    otherBtn.addEventListener('click', () => {
      btn.classList.remove('active');
      panel.classList.remove('active');
      panel.style.removeProperty('display');
      document.querySelectorAll('.app-shell .tab-panel').forEach(p => p.style.removeProperty('display'));
    });
  });
}

function renderFifthPanelContent(panel) {
  const isVip = hasOwnerPass(localStorage);
  const currentLang = localStorage.getItem(LANG_KEY) || 'en';
  const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';

  panel.innerHTML = `
    <div style="width: 100%; max-width: 480px; margin: 0 auto; padding: 12px 14px; box-sizing: border-box;">
      
      <!-- Header -->
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
        <div>
          <div style="font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent, #fbbf24); font-weight: 800;">
            ${isVip ? 'VIP PASS ACTIVATED' : 'AERON SYSTEM'}
          </div>
          <h2 style="margin: 2px 0 0 0; font-size: 1.3rem; font-weight: 800; color: var(--text-main);">
            ${isVip ? '👑 VIP Studio' : '⚙️ App Settings'}
          </h2>
        </div>
        ${isVip ? `
          <span style="background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; font-size: 0.72rem; padding: 4px 10px; border-radius: 999px;">
            LIFETIME PASS
          </span>
        ` : `
          <button type="button" id="panel-open-vip-btn" class="pill-btn" style="background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border: none; font-size: 0.75rem; padding: 4px 10px;">
            👑 VIP ($4.99)
          </button>
        `}
      </div>

      <!-- Language Selector -->
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
        <label for="panel-lang-select" style="display: block; font-size: 0.85rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 8px;">
          🌐 Worldwide Language (35 Languages)
        </label>
        <select id="panel-lang-select" style="width: 100%; padding: 10px; font-size: 0.9rem; background: var(--bg-card); color: var(--text-main); border: 1px solid var(--border); border-radius: 8px; font-weight: 600;">
          ${WORLD_LANGUAGES.map(l => `<option value="${l.code}">${l.label}</option>`).join('')}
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
            ⚡ Unlock VIP ($4.99)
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

  const openDialog = () => {
    const dialog = document.querySelector('.vip-store-dialog') || document.querySelector('.owner-dialog');
    dialog?.showModal();
  };

  panel.querySelector('#panel-get-code-btn')?.addEventListener('click', openDialog);
  panel.querySelector('#panel-open-vip-btn')?.addEventListener('click', openDialog);
}

function setup() {
  enableFingerPinchZoom();
  fixDestinationAirportAndGPS();
  mountHeaderVIPButton();
  mountFifthTab();

  document.getElementById('open-pro-plans')?.remove();
  document.querySelectorAll('.pro-entry').forEach(el => el.remove());

  // VIP Upgrade & Secret Owner Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog owner-dialog vip-store-dialog';
  dialog.innerHTML = `
    <div class="pro-heading">
      <div>
        <span class="pro-eyebrow">AERON VIP ACCESS</span>
        <h2>Unlock VIP Membership</h2>
      </div>
      <button type="button" class="pill-btn pro-close owner-close">×</button>
    </div>

    <div style="padding: 10px 0; border-bottom: 1px solid var(--border); margin-bottom: 14px;">
      <div style="font-size: 1.1rem; font-weight: 800; color: #fbbf24; margin-bottom: 4px;">👑 Lifetime VIP Pass — $4.99</div>
      <p style="font-size: 0.8rem; opacity: 0.85; margin: 0 0 10px 0; line-height: 1.4;">
        Get all 8 luxury cabin themes (24K Gold, Obsidian, Emerald, Rose Gold), pilot callsign badge, priority flight alerts, and zero time limits.
      </p>
      <div style="background: rgba(251,191,36,0.1); border: 1px dashed #fbbf24; border-radius: 8px; padding: 10px; font-size: 0.78rem; color: #fef3c7; margin-bottom: 10px;">
        💳 Direct card checkout via Stripe/Wise is coming soon! Have an activation code or owner key? Enter it below:
      </div>
    </div>

    <form class="owner-form">
      <div class="field">
        <label for="owner-code">Enter VIP Activation Code</label>
        <input type="text" id="owner-code" autocomplete="off" autocapitalize="characters" placeholder="Enter VIP code...">
      </div>
      <p class="pro-billing owner-msg" aria-live="polite" style="min-height: 20px; font-size: 0.85rem; font-weight: 700;"></p>
      <button type="submit" class="btn-main" style="width: 100%; background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; padding: 12px; border-radius: 8px;">
        👑 Activate VIP Pass
      </button>
    </form>
  `;

  document.body.append(dialog);

  dialog.querySelector('.owner-close')?.addEventListener('click', () => dialog.close());

  const form = dialog.querySelector('.owner-form');
  const input = dialog.querySelector('#owner-code');
  const msg = dialog.querySelector('.owner-msg');

  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = 'Verifying code...';
    msg.style.color = 'var(--accent, #fbbf24)';
    const ok = await isOwnerCode(input.value);
    if (ok) {
      msg.textContent = '✓ VIP Lifetime Pass Activated!';
      msg.style.color = '#10b981';
      unlockLifetimePass(input.value);
      setTimeout(() => dialog.close(), 600);
    } else {
      msg.textContent = 'Invalid code. Please check and re-enter.';
      msg.style.color = '#ef4444';
    }
  });

  // Triple-tap Plane Logo for Owners
  let taps = 0;
  let timer;
  document.querySelectorAll('.brand-logo, .auth-logo').forEach(el => el.addEventListener('click', () => {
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
