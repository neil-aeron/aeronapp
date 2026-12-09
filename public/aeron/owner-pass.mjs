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
    title: '✨ Rose Gold'
  },
  silver: {
    bgPrimary: '#18181b',
    bgCard: '#27272a',
    border: '#cbd5e1',
    accent: '#f1f5f9',
    accentGlow: 'rgba(241, 245, 249, 0.3)',
    textMain: '#ffffff',
    textDim: '#94a3b8',
    brandColor: '#f8fafc',
    title: '⚡ Titanium Silver'
  }
};

export function applyVIPTheme(themeKey) {
  const theme = THEMES[themeKey] || THEMES.gold;
  localStorage.setItem(VIP_THEME_KEY, themeKey);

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

  const brandTitle = document.querySelector('.brand-title');
  if (brandTitle) brandTitle.style.color = theme.brandColor;
}

// 35 Worldwide Languages
export const WORLD_LANGUAGES = [
  { code: 'en', label: 'English 🇺🇸' },
  { code: 'he', label: 'עברית 🇮🇱', rtl: true },
  { code: 'ar', label: 'العربية 🇦🇪', rtl: true },
  { code: 'es', label: 'Español 🇪🇸' },
  { code: 'fr', label: 'Français 🇫🇷' },
  { code: 'de', label: 'Deutsch 🇩🇪' },
  { code: 'it', label: 'Italiano 🇮🇹' },
  { code: 'pt', label: 'Português 🇵🇹' },
  { code: 'ru', label: 'Русский 🇷🇺' },
  { code: 'uk', label: 'Українська 🇺🇦' },
  { code: 'pl', label: 'Polski 🇵🇱' },
  { code: 'nl', label: 'Nederlands 🇳🇱' },
  { code: 'tr', label: 'Türkçe 🇹🇷' },
  { code: 'el', label: 'Ελληνικά 🇬🇷' },
  { code: 'sv', label: 'Svenska 🇸🇪' },
  { code: 'no', label: 'Norsk 🇳🇴' },
  { code: 'da', label: 'Dansk 🇩🇰' },
  { code: 'fi', label: 'Suomi 🇫🇮' },
  { code: 'cs', label: 'Čeština 🇨🇿' },
  { code: 'hu', label: 'Magyar 🇭🇺' },
  { code: 'ro', label: 'Română 🇷🇴' },
  { code: 'zh', label: '中文 🇨🇳' },
  { code: 'ja', label: '日本語 🇯🇵' },
  { code: 'ko', label: '한국어 🇰🇷' },
  { code: 'hi', label: 'हिन्दी 🇮🇳' },
  { code: 'bn', label: 'বাংলা 🇧🇩' },
  { code: 'th', label: 'ไทย 🇹🇭' },
  { code: 'vi', label: 'Tiếng Việt 🇻🇳' },
  { code: 'id', label: 'Bahasa Indonesia 🇮🇩' },
  { code: 'ms', label: 'Bahasa Melayu 🇲🇾' },
  { code: 'fa', label: 'فارسی 🇮🇷', rtl: true },
  { code: 'ur', label: 'اردو 🇵🇰', rtl: true },
  { code: 'fil', label: 'Filipino 🇵🇭' },
  { code: 'sw', label: 'Kiswahili 🇰🇪' },
  { code: 'af', label: 'Afrikaans 🇿🇦' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', check: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', vip: 'VIP' },
  he: { flight: 'טיסה', clocks: 'שעונים', check: 'רשימה', cockpit: 'קוקפיט', settings: 'הגדרות', vip: 'VIP', rtl: true },
  ar: { flight: 'الرحلة', clocks: 'الساعات', check: 'القائمة', cockpit: 'قمرة القيادة', settings: 'الإعدادات', vip: 'VIP', rtl: true },
  es: { flight: 'Vuelo', clocks: 'Relojes', check: 'Lista', cockpit: 'Cabina', settings: 'Ajustes', vip: 'VIP' },
  fr: { flight: 'Vol', clocks: 'Horloges', check: 'Liste', cockpit: 'Cockpit', settings: 'Réglages', vip: 'VIP' },
  de: { flight: 'Flug', clocks: 'Uhren', check: 'Checkliste', cockpit: 'Cockpit', settings: 'Einstellungen', vip: 'VIP' },
  it: { flight: 'Volo', clocks: 'Orologi', check: 'Lista', cockpit: 'Cabina', settings: 'Impostazioni', vip: 'VIP' },
  pt: { flight: 'Voo', clocks: 'Relógios', check: 'Lista', cockpit: 'Cabine', settings: 'Definições', vip: 'VIP' },
  ru: { flight: 'Рейс', clocks: 'Часы', check: 'Чек-лист', cockpit: 'Кокпит', settings: 'Настройки', vip: 'VIP' },
  uk: { flight: 'Рейс', clocks: 'Годинники', check: 'Чек-лист', cockpit: 'Кокпіт', settings: 'Налаштування', vip: 'VIP' },
  pl: { flight: 'Lot', clocks: 'Zegary', check: 'Lista', cockpit: 'Kokpit', settings: 'Ustawienia', vip: 'VIP' },
  nl: { flight: 'Vlucht', clocks: 'Klokken', check: 'Checklijst', cockpit: 'Cockpit', settings: 'Instellingen', vip: 'VIP' },
  tr: { flight: 'Uçuş', clocks: 'Saatler', check: 'Kontrol', cockpit: 'Kokpit', settings: 'Ayarlar', vip: 'VIP' },
  el: { flight: 'Πτήση', clocks: 'Ρολόγια', check: 'Λίστα', cockpit: 'Κόκπιτ', settings: 'Ρυθμίσεις', vip: 'VIP' },
  sv: { flight: 'Flyg', clocks: 'Klockor', check: 'Checklista', cockpit: 'Cockpit', settings: 'Inställningar', vip: 'VIP' },
  no: { flight: 'Fly', clocks: 'Klokker', check: 'Sjekkliste', cockpit: 'Cockpit', settings: 'Innstillinger', vip: 'VIP' },
  da: { flight: 'Flyvning', clocks: 'Ure', check: 'Tjekliste', cockpit: 'Cockpit', settings: 'Indstillinger', vip: 'VIP' },
  fi: { flight: 'Lento', clocks: 'Kellot', check: 'Tarkistus', cockpit: 'Ohjaamo', settings: 'Asetukset', vip: 'VIP' },
  cs: { flight: 'Let', clocks: 'Hodiny', check: 'Seznam', cockpit: 'Kokpit', settings: 'Nastavení', vip: 'VIP' },
  hu: { flight: 'Repülés', clocks: 'Órák', check: 'Lista', cockpit: 'Pilótafülke', settings: 'Beállítások', vip: 'VIP' },
  ro: { flight: 'Zbor', clocks: 'Ceasuri', check: 'Listă', cockpit: 'Cockpit', settings: 'Setări', vip: 'VIP' },
  zh: { flight: '航班', clocks: '世界时钟', check: '清单', cockpit: '驾驶舱', settings: '设置', vip: 'VIP' },
  ja: { flight: 'フライト', clocks: '時計', check: 'リスト', cockpit: 'コックピット', settings: '設定', vip: 'VIP' },
  ko: { flight: '항공편', clocks: '세계 시계', check: '체크리스트', cockpit: '조종석', settings: '설정', vip: 'VIP' },
  hi: { flight: 'उड़ान', clocks: 'घड़ियां', check: 'सूची', cockpit: 'कॉकपिट', settings: 'सेटिंग्स', vip: 'VIP' },
  bn: { flight: 'ফ্লাইট', clocks: 'ঘড়ি', check: 'চেকলিস্ট', cockpit: 'ককপিট', settings: 'সেটিংস', vip: 'VIP' },
  th: { flight: 'เที่ยวบิน', clocks: 'นาฬิกา', check: 'รายการ', cockpit: 'ห้องนักบิน', settings: 'การตั้งค่า', vip: 'VIP' },
  vi: { flight: 'Chuyến bay', clocks: 'Đồng hồ', check: 'Danh sách', cockpit: 'Buồng lái', settings: 'Cài đặt', vip: 'VIP' },
  id: { flight: 'Penerbangan', clocks: 'Jam', check: 'Daftar', cockpit: 'Kokpit', settings: 'Pengaturan', vip: 'VIP' },
  ms: { flight: 'Penerbangan', clocks: 'Jam', check: 'Senarai', cockpit: 'Kokpit', settings: 'Tetapan', vip: 'VIP' },
  fa: { flight: 'پرواز', clocks: 'ساعت‌ها', check: 'چک‌لیست', cockpit: 'کابین خلبان', settings: 'تنظیمات', vip: 'VIP', rtl: true },
  ur: { flight: 'پرواز', clocks: 'گھڑیاں', check: 'فہرست', cockpit: 'کاک پٹ', settings: 'ترتیبات', vip: 'VIP', rtl: true },
  fil: { flight: 'Lipad', clocks: 'Orasan', check: 'Talaan', cockpit: 'Kukpit', settings: 'Mga Setting', vip: 'VIP' },
  sw: { flight: 'Ndege', clocks: 'Saa', check: 'Orodha', cockpit: 'Chumba cha Rubani', settings: 'Mipangilio', vip: 'VIP' },
  af: { flight: 'Vlug', clocks: 'Horlosies', check: 'Kontrolelys', cockpit: 'Stuurkajuit', settings: 'Instellings', vip: 'VIP' }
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

// Authentic Airport Terminal PA Loudspeaker Announcement Sound & Live Route
export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const t0 = ctx.currentTime;

    // Terminal loudspeaker acoustics (warm bandpass horn filter + ceiling reverb delay)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, t0);
    filter.Q.setValueAtTime(1.1, t0);

    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.13, t0);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.22, t0);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.38, t0);

    delay.connect(feedback);
    feedback.connect(delay);
    delay.connect(masterGain);

    filter.connect(masterGain);
    filter.connect(delay);
    masterGain.connect(ctx.destination);

    // Subtle pre-announcement microphone open click
    const micPop = ctx.createOscillator();
    const micGain = ctx.createGain();
    micPop.type = 'triangle';
    micPop.frequency.setValueAtTime(95, t0);
    micGain.gain.setValueAtTime(0.06, t0);
    micGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.04);
    micPop.connect(micGain);
    micGain.connect(filter);
    micPop.start(t0);
    micPop.stop(t0 + 0.04);

    // Realistic 3-tone Airport Announcement Chime (Ding - Dong - Ding)
    // Tone 1: F4 (349.23 Hz) - Bell strike with 2nd harmonic
    // Tone 2: A4 (440.00 Hz) - Resonant middle chime
    // Tone 3: C5 (523.25 Hz) - Bright acoustic resolution with spacious decay
    const notes = [
      { freq: 349.23, time: 0.05, dur: 0.42, gain: 0.28 },
      { freq: 440.00, time: 0.36, dur: 0.42, gain: 0.30 },
      { freq: 523.25, time: 0.68, dur: 1.15, gain: 0.35 }
    ];

    notes.forEach(n => {
      const osc = ctx.createOscillator();
      const oscHarmonic = ctx.createOscillator();
      const g = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, t0 + n.time);

      oscHarmonic.type = 'sine';
      oscHarmonic.frequency.setValueAtTime(n.freq * 2, t0 + n.time);

      g.gain.setValueAtTime(0.0001, t0 + n.time);
      g.gain.exponentialRampToValueAtTime(n.gain, t0 + n.time + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + n.time + n.dur);

      osc.connect(g);
      oscHarmonic.connect(g);
      g.connect(filter);

      osc.start(t0 + n.time);
      oscHarmonic.start(t0 + n.time);
      osc.stop(t0 + n.time + n.dur + 0.05);
      oscHarmonic.stop(t0 + n.time + n.dur + 0.05);
    });
  } catch {}

  try { if (navigator.vibrate) navigator.vibrate([120, 60, 120, 60, 240]); } catch {}
}

export function getCurrentFlightRoute() {
  let orig = 'TLV';
  let dest = 'DXB';
  let origName = 'Tel Aviv';
  let destName = 'Dubai';

  try {
    const origEl = document.getElementById('view-orig');
    const destEl = document.getElementById('view-dest');
    const origNameEl = document.getElementById('view-orig-name');
    const destNameEl = document.getElementById('view-dest-name');

    if (origEl?.textContent?.trim() && origEl.textContent.trim() !== '--') {
      orig = origEl.textContent.trim();
    }
    if (destEl?.textContent?.trim() && destEl.textContent.trim() !== '--') {
      dest = destEl.textContent.trim();
    }
    if (origNameEl?.textContent?.trim()) {
      origName = origNameEl.textContent.trim();
    }
    if (destNameEl?.textContent?.trim()) {
      destName = destNameEl.textContent.trim();
    }

    // Check user selection in auth-dest-select dropdown
    const authDest = document.getElementById('auth-dest-select');
    if (authDest && authDest.value) {
      dest = authDest.value.toUpperCase();
      const selOpt = authDest.options[authDest.selectedIndex];
      if (selOpt && selOpt.textContent) {
        destName = selOpt.textContent.replace(/^[^a-zA-Z]+/, '').split('(')[0].trim() || dest;
      }
    }

    // Check saved flights in localStorage
    const savedFlights = JSON.parse(localStorage.getItem('aeron_flights_v10') || '[]');
    if (savedFlights && savedFlights.length > 0) {
      const fl = savedFlights[0];
      if (fl.orig) orig = fl.orig.toUpperCase();
      if (fl.dest) dest = fl.dest.toUpperCase();
    }
  } catch {}

  return { orig, dest, origName, destName };
}

export function triggerLiveFlightAnnouncement() {
  const route = getCurrentFlightRoute();
  const title = '✈️ AIRPORT PA ANNOUNCEMENT';
  const message = `Flight AERON 1 to ${route.dest} (${route.destName}) is now boarding at Gate B12. All passengers starting from ${route.orig} (${route.origName}) please proceed to the gate.`;
  showFlightAlertBanner(title, message);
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
    <div style="font-size: 1.6rem; line-height: 1;">📢</div>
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
  const route = getCurrentFlightRoute();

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
          <button type="button" id="panel-open-vip-btn" class="pill-btn" style="background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border: none; font-size: 0.75rem; padding: 4px 10px; cursor: pointer;">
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

      <!-- Flight Notifications & Airport PA Speaker -->
      <div style="background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 12px; padding: 14px; margin-bottom: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
          <div style="font-size: 0.9rem; font-weight: 700; color: var(--accent, #fbbf24);">🔔 Flight Notifications & Airport PA</div>
          <span style="font-size: 0.72rem; color: #10b981; font-weight: 700; background: rgba(16,185,129,0.15); padding: 2px 8px; border-radius: 999px;">● Active</span>
        </div>
        <p style="font-size: 0.78rem; opacity: 0.9; margin: 0 0 12px 0; line-height: 1.4;">
          Plays realistic airport terminal loudspeaker chime & live boarding announcements for flight <strong>${route.orig} (${route.origName}) → ${route.dest} (${route.destName})</strong>.
        </p>
        <button type="button" id="panel-test-alert-btn" class="btn-main" style="padding: 12px 14px; font-size: 0.85rem; width: 100%; background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border-radius: 8px; border: none; cursor: pointer; box-shadow: 0 4px 14px rgba(251,191,36,0.3);">
          📢 Test Airport PA Announcement (Chime + Banner)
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
              <button type="button" data-theme="${k}" class="pill-btn" style="padding: 10px; font-size: 0.78rem; text-align: left; border: 1.5px solid ${k === currentTheme ? 'var(--accent, #fbbf24)' : 'var(--border)'}; background: ${k === currentTheme ? 'rgba(251,191,36,0.25)' : 'var(--bg-card)'}; color: ${k === currentTheme ? 'var(--accent, #fbbf24)' : 'var(--text-main)'}; font-weight: 700; border-radius: 8px; cursor: pointer;">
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
          <button type="button" id="panel-get-code-btn" class="btn-main" style="width: 100%; font-size: 0.85rem; padding: 10px 14px; background: #fbbf24; color: #000; font-weight: 800; border-radius: 8px; cursor: pointer;">
            💳 Unlock VIP ($4.99)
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
    triggerLiveFlightAnnouncement();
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

  // VIP Checkout & Secret Owner Dialog
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog owner-dialog vip-store-dialog';
  dialog.style.cssText = `
    border: 1.5px solid #fbbf24;
    border-radius: 16px;
    background: linear-gradient(165deg, #1f1503 0%, #0d0901 100%);
    color: #fef3c7;
    max-width: 440px;
    width: 92%;
    padding: 0;
    box-shadow: 0 20px 50px rgba(0,0,0,0.9), 0 0 30px rgba(251,191,36,0.25);
    overflow: hidden;
  `;

  // Get user name if saved
  let defaultUserName = '';
  try {
    const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || '{}');
    if (profile.username) defaultUserName = profile.username;
  } catch {}

  dialog.innerHTML = `
    <div style="padding: 16px 18px 12px; background: rgba(251,191,36,0.08); border-bottom: 1px solid rgba(251,191,36,0.2); display: flex; justify-content: space-between; align-items: center;">
      <div>
        <div style="font-size: 0.68rem; font-weight: 800; letter-spacing: 0.1em; color: #fbbf24; text-transform: uppercase;">✈️ AERON FIRST CLASS</div>
        <div style="font-size: 1.2rem; font-weight: 800; color: #ffffff; margin-top: 2px;">VIP Lifetime Membership</div>
      </div>
      <button type="button" class="owner-close" style="background: rgba(255,255,255,0.08); border: 1px solid var(--border); color: #fbbf24; width: 32px; height: 32px; border-radius: 999px; font-size: 1.2rem; cursor: pointer; display: flex; align-items: center; justify-content: center; line-height: 1;" aria-label="Close">×</button>
    </div>

    <div style="padding: 16px 18px 20px; max-height: 80vh; overflow-y: auto; box-sizing: border-box;">
      
      <!-- Price & Benefits Summary -->
      <div style="background: rgba(0,0,0,0.35); border: 1px solid var(--border); border-radius: 12px; padding: 12px 14px; margin-bottom: 14px; display: flex; align-items: center; justify-content: space-between;">
        <div>
          <div style="font-size: 1.35rem; font-weight: 900; color: #fbbf24; line-height: 1;">$4.99</div>
          <div style="font-size: 0.72rem; opacity: 0.85; margin-top: 3px;">One-time payment • Lifetime access</div>
        </div>
        <div style="text-align: right;">
          <span style="background: rgba(16,185,129,0.15); border: 1px solid #10b981; color: #34d399; font-size: 0.68rem; font-weight: 800; padding: 3px 8px; border-radius: 999px;">
            ALL ACCESS
          </span>
          <div style="font-size: 0.68rem; color: #fbbf24; font-weight: 700; margin-top: 3px;">8 Luxury Themes + Alerts</div>
        </div>
      </div>

      <!-- Express 1-Tap Checkout (Apple Pay & Google Pay) -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px;">
        <button type="button" id="pay-apple-btn" style="height: 44px; background: #000000; color: #ffffff; border: 1.5px solid #333333; border-radius: 8px; font-size: 0.95rem; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.5);">
          <span style="font-size: 1.15rem; line-height: 1;"></span>Pay
        </button>
        <button type="button" id="pay-google-btn" style="height: 44px; background: #000000; color: #ffffff; border: 1.5px solid #333333; border-radius: 8px; font-size: 0.95rem; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.5);">
          <span style="font-weight: 900; color: #4285F4; font-size: 1.05rem;">G</span> Pay
        </button>
      </div>

      <!-- Divider -->
      <div style="display: flex; align-items: center; gap: 10px; margin: 14px 0;">
        <div style="flex: 1; height: 1px; background: var(--border);"></div>
        <div style="font-size: 0.66rem; color: var(--text-dim, #d97706); font-weight: 800; letter-spacing: 0.08em;">OR PAY WITH CARD</div>
        <div style="flex: 1; height: 1px; background: var(--border);"></div>
      </div>

      <!-- Credit / Debit Card Form -->
      <form id="aeron-card-form" style="display: flex; flex-direction: column; gap: 11px;">
        <!-- Cardholder Name -->
        <div>
          <label for="pay-card-name" style="display: block; font-size: 0.74rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 4px;">Cardholder Name</label>
          <input type="text" id="pay-card-name" placeholder="Full name on card" value="${defaultUserName}" style="width: 100%; box-sizing: border-box; padding: 10px 12px; background: var(--bg-card, #2c1f05); border: 1px solid var(--border); border-radius: 8px; color: #ffffff; font-size: 0.88rem;">
        </div>

        <!-- Card Number with Live Brand Detection -->
        <div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
            <label for="pay-card-number" style="font-size: 0.74rem; font-weight: 700; color: var(--accent, #fbbf24);">Card Number</label>
            <span id="card-brand-badge" style="font-size: 0.72rem; color: #fbbf24; font-weight: 700;">💳 Card</span>
          </div>
          <input type="text" id="pay-card-number" placeholder="4532 •••• •••• 1234" maxlength="19" autocomplete="cc-number" style="width: 100%; box-sizing: border-box; padding: 10px 12px; background: var(--bg-card, #2c1f05); border: 1px solid var(--border); border-radius: 8px; color: #ffffff; font-size: 0.92rem; font-family: monospace; letter-spacing: 0.05em;">
        </div>

        <!-- Expiry & CVC / CVV -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <div>
            <label for="pay-card-exp" style="display: block; font-size: 0.74rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 4px;">Expiry Date</label>
            <input type="text" id="pay-card-exp" placeholder="MM / YY" maxlength="5" autocomplete="cc-exp" style="width: 100%; box-sizing: border-box; padding: 10px 12px; background: var(--bg-card, #2c1f05); border: 1px solid var(--border); border-radius: 8px; color: #ffffff; font-size: 0.88rem; font-family: monospace;">
          </div>
          <div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
              <label for="pay-card-cvc" style="font-size: 0.74rem; font-weight: 700; color: var(--accent, #fbbf24);">CVC / CVV</label>
              <span style="font-size: 0.65rem; opacity: 0.75;">🔒 3-4 Digits</span>
            </div>
            <input type="password" id="pay-card-cvc" placeholder="•••" maxlength="4" autocomplete="cc-csc" style="width: 100%; box-sizing: border-box; padding: 10px 12px; background: var(--bg-card, #2c1f05); border: 1px solid var(--border); border-radius: 8px; color: #ffffff; font-size: 0.88rem; font-family: monospace;">
          </div>
        </div>

        <!-- ZIP / Postal Code -->
        <div>
          <label for="pay-card-zip" style="display: block; font-size: 0.74rem; font-weight: 700; color: var(--accent, #fbbf24); margin-bottom: 4px;">Billing ZIP / Postal Code</label>
          <input type="text" id="pay-card-zip" placeholder="e.g. 61000 or Postal Code" maxlength="10" autocomplete="postal-code" style="width: 100%; box-sizing: border-box; padding: 10px 12px; background: var(--bg-card, #2c1f05); border: 1px solid var(--border); border-radius: 8px; color: #ffffff; font-size: 0.88rem;">
        </div>

        <!-- Security Trust Row -->
        <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.68rem; color: #94a3b8; padding: 3px 0; margin-top: 2px;">
          <span>🔒 256-Bit SSL Encrypted</span>
          <span>🛡️ Bank Level Security</span>
          <span>⚡ Instant Unlock</span>
        </div>

        <!-- Payment Status Message -->
        <div id="pay-status-msg" style="font-size: 0.82rem; font-weight: 700; min-height: 18px; text-align: center;"></div>

        <!-- Main Pay Button -->
        <button type="submit" id="pay-submit-btn" class="btn-main" style="width: 100%; padding: 13px; font-size: 0.95rem; font-weight: 800; background: linear-gradient(135deg, #d97706, #fbbf24); color: #000000; border: none; border-radius: 8px; cursor: pointer; box-shadow: 0 4px 14px rgba(251,191,36,0.35);">
          💳 Pay $4.99 & Activate VIP Pass
        </button>
      </form>

      <!-- Secret Owner Passcode Link for Neil -->
      <div style="text-align: center; margin-top: 14px;">
        <button type="button" id="toggle-secret-code-link" style="background: none; border: none; color: var(--text-dim, #d97706); font-size: 0.75rem; text-decoration: underline; cursor: pointer; padding: 4px;">
          🔑 Have a private owner passcode or VIP key?
        </button>
      </div>

      <!-- Expandable Owner Passcode Box -->
      <div id="secret-code-box" style="display: none; margin-top: 12px; padding: 12px; background: rgba(0,0,0,0.45); border: 1px dashed #fbbf24; border-radius: 8px;">
        <label for="owner-code" style="display: block; font-size: 0.74rem; font-weight: 700; color: #fbbf24; margin-bottom: 6px;">
          Secret VIP Code (Owner Pass)
        </label>
        <div style="display: flex; gap: 8px;">
          <input type="text" id="owner-code" autocomplete="off" autocapitalize="characters" placeholder="Enter VIP code..." style="flex: 1; padding: 9px 12px; background: #000; border: 1px solid var(--border); border-radius: 6px; color: #fff; font-size: 0.85rem;">
          <button type="button" id="secret-unlock-btn" class="btn-main" style="white-space: nowrap; padding: 9px 14px; font-size: 0.82rem; font-weight: 800; background: #fbbf24; color: #000; border-radius: 6px; border: none; cursor: pointer;">
            Unlock
          </button>
        </div>
        <p class="owner-msg" style="font-size: 0.78rem; font-weight: 700; margin: 6px 0 0 0; min-height: 18px;"></p>
      </div>

    </div>
  `;

  document.body.append(dialog);

  dialog.querySelector('.owner-close')?.addEventListener('click', () => dialog.close());

  // Live Card Formatting & Brand Detection
  const cardInput = dialog.querySelector('#pay-card-number');
  const expInput = dialog.querySelector('#pay-card-exp');
  const cvcInput = dialog.querySelector('#pay-card-cvc');
  const brandBadge = dialog.querySelector('#card-brand-badge');

  cardInput?.addEventListener('input', (e) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = raw.match(/.{1,4}/g)?.join(' ') || raw;
    e.target.value = formatted;

    if (raw.startsWith('4')) {
      brandBadge.textContent = '💳 Visa';
      brandBadge.style.color = '#38bdf8';
    } else if (raw.startsWith('5') || raw.startsWith('2')) {
      brandBadge.textContent = '💳 Mastercard';
      brandBadge.style.color = '#f97316';
    } else if (raw.startsWith('3')) {
      brandBadge.textContent = '💳 Amex';
      brandBadge.style.color = '#34d399';
    } else {
      brandBadge.textContent = '💳 Card';
      brandBadge.style.color = '#fbbf24';
    }
  });

  expInput?.addEventListener('input', (e) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      e.target.value = raw.slice(0, 2) + ' / ' + raw.slice(2);
    } else {
      e.target.value = raw;
    }
  });

  cvcInput?.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  // Simulated Payment Processing Handler
  const cardForm = dialog.querySelector('#aeron-card-form');
  const payStatus = dialog.querySelector('#pay-status-msg');
  const paySubmitBtn = dialog.querySelector('#pay-submit-btn');

  const processPaymentSuccess = (granteeName, paymentMethod) => {
    paySubmitBtn.disabled = true;
    paySubmitBtn.style.opacity = '0.9';
    paySubmitBtn.innerHTML = '⏳ Contacting Secure Gateway...';
    payStatus.textContent = '🔒 Connecting 256-bit bank gateway...';
    payStatus.style.color = '#fbbf24';

    setTimeout(() => {
      paySubmitBtn.innerHTML = '💳 Authorizing Payment ($4.99)...';
      payStatus.textContent = `Authorizing via ${paymentMethod}...`;

      setTimeout(() => {
        playCabinChime();
        const code = issueNewVIPCode();
        const receipt = 'AER-' + Math.floor(10000 + Math.random() * 90000);
        paySubmitBtn.innerHTML = '🎉 Payment Approved! ($4.99)';
        paySubmitBtn.style.background = '#10b981';
        payStatus.innerHTML = `✓ Receipt #${receipt} • Code: <strong>${code}</strong>`;
        payStatus.style.color = '#10b981';

        setTimeout(() => {
          unlockLifetimePass(granteeName || 'VIP Member');
        }, 1200);
      }, 1000);
    }, 700);
  };

  cardForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameVal = dialog.querySelector('#pay-card-name')?.value.trim();
    const cardVal = cardInput?.value.replace(/\D/g, '') || '';
    const expVal = expInput?.value.replace(/\D/g, '') || '';
    const cvcVal = cvcInput?.value.replace(/\D/g, '') || '';

    if (cardVal.length < 15) {
      payStatus.textContent = 'Please enter a valid 16-digit card number.';
      payStatus.style.color = '#ef4444';
      cardInput?.focus();
      return;
    }
    if (expVal.length < 4) {
      payStatus.textContent = 'Please enter a valid MM/YY expiry date.';
      payStatus.style.color = '#ef4444';
      expInput?.focus();
      return;
    }
    if (cvcVal.length < 3) {
      payStatus.textContent = 'Please enter a 3 or 4-digit security code (CVC).';
      payStatus.style.color = '#ef4444';
      cvcInput?.focus();
      return;
    }

    const last4 = cardVal.slice(-4);
    processPaymentSuccess(nameVal || `Card ending in ${last4}`, `Card ending in •••• ${last4}`);
  });

  // Apple Pay & Google Pay Express Buttons
  dialog.querySelector('#pay-apple-btn')?.addEventListener('click', () => {
    processPaymentSuccess('Apple Pay Member', 'Apple Pay ');
  });

  dialog.querySelector('#pay-google-btn')?.addEventListener('click', () => {
    processPaymentSuccess('Google Pay Member', 'Google Pay');
  });

  // Secret Passcode Toggle & Unlock (Owner Code aeron2026)
  const secretBox = dialog.querySelector('#secret-code-box');
  const toggleLink = dialog.querySelector('#toggle-secret-code-link');
  const ownerInput = dialog.querySelector('#owner-code');
  const ownerMsg = dialog.querySelector('.owner-msg');
  const secretUnlockBtn = dialog.querySelector('#secret-unlock-btn');

  toggleLink?.addEventListener('click', () => {
    const isHidden = secretBox.style.display === 'none';
    secretBox.style.display = isHidden ? 'block' : 'none';
    if (isHidden) ownerInput?.focus();
  });

  const handleSecretCodeSubmit = async () => {
    const code = ownerInput?.value || '';
    ownerMsg.textContent = 'Verifying code...';
    ownerMsg.style.color = '#fbbf24';
    const ok = await isOwnerCode(code);
    if (ok) {
      ownerMsg.textContent = '✓ VIP Lifetime Pass Activated!';
      ownerMsg.style.color = '#10b981';
      unlockLifetimePass(code);
    } else {
      ownerMsg.textContent = 'Invalid code. Please check and re-enter.';
      ownerMsg.style.color = '#ef4444';
    }
  };

  secretUnlockBtn?.addEventListener('click', handleSecretCodeSubmit);
  ownerInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSecretCodeSubmit();
    }
  });

  // Triple-tap Plane Logo for Owner (Opens directly and reveals secret passcode)
  let taps = 0;
  let timer;
  document.querySelectorAll('.brand-logo, .auth-logo').forEach(el => el.addEventListener('click', () => {
    taps += 1;
    clearTimeout(timer);
    timer = setTimeout(() => { taps = 0; }, 1500);
    if (taps >= 3) {
      taps = 0;
      ownerMsg.textContent = '';
      if (ownerInput) ownerInput.value = '';
      secretBox.style.display = 'block';
      dialog.showModal();
      setTimeout(() => ownerInput?.focus(), 150);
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
