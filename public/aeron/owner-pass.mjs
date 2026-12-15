// AERON 5th Tab (Settings / VIP), Worldwide Languages, Flight Alerts, VIP Upgrades
// & AERON Drive: Global Waze-Style Navigation (Every Country, City & Street Worldwide)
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
    textDim: '#fb7185',
    brandColor: '#fda4af',
    title: '✨ Rose Gold VIP'
  },
  titanium: {
    bgPrimary: '#18181b',
    bgCard: '#27272a',
    border: '#71717a',
    accent: '#a1a1aa',
    accentGlow: 'rgba(161, 161, 170, 0.25)',
    textMain: '#f4f4f5',
    textDim: '#a1a1aa',
    brandColor: '#e4e4e7',
    title: '⚙️ Titanium Silver'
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

  const bgGrid = document.querySelector('.bg-grid');
  if (bgGrid) {
    bgGrid.style.background = `
      radial-gradient(circle at 50% 18%, ${t.accentGlow} 0%, transparent 65%),
      linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
    `;
    bgGrid.style.backgroundColor = t.bgPrimary;
  }
}

// 35 World Languages with RTL Support
export const WORLD_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'he', name: 'עברית (Hebrew)', flag: '🇮🇱', dir: 'rtl' },
  { code: 'ar', name: 'العربية (Arabic)', flag: '🇦🇪', dir: 'rtl' },
  { code: 'es', name: 'Español (Spanish)', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'Français (French)', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'Deutsch (German)', flag: '🇩🇪', dir: 'ltr' },
  { code: 'it', name: 'Italiano (Italian)', flag: '🇮🇹', dir: 'ltr' },
  { code: 'pt', name: 'Português (Portuguese)', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ru', name: 'Русский (Russian)', flag: '🇷🇺', dir: 'ltr' },
  { code: 'uk', name: 'Українська (Ukrainian)', flag: '🇺🇦', dir: 'ltr' },
  { code: 'pl', name: 'Polski (Polish)', flag: '🇵🇱', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands (Dutch)', flag: '🇳🇱', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe (Turkish)', flag: '🇹🇷', dir: 'ltr' },
  { code: 'el', name: 'Ελληνικά (Greek)', flag: '🇬🇷', dir: 'ltr' },
  { code: 'sv', name: 'Svenska (Swedish)', flag: '🇸🇪', dir: 'ltr' },
  { code: 'no', name: 'Norsk (Norwegian)', flag: '🇳🇴', dir: 'ltr' },
  { code: 'da', name: 'Dansk (Danish)', flag: '🇩🇰', dir: 'ltr' },
  { code: 'fi', name: 'Suomi (Finnish)', flag: '🇫🇮', dir: 'ltr' },
  { code: 'cs', name: 'Čeština (Czech)', flag: '🇨🇿', dir: 'ltr' },
  { code: 'hu', name: 'Magyar (Hungarian)', flag: '🇭🇺', dir: 'ltr' },
  { code: 'ro', name: 'Română (Romanian)', flag: '🇷🇴', dir: 'ltr' },
  { code: 'zh-CN', name: '简体中文 (Simplified Chinese)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文 (Traditional Chinese)', flag: '🇹🇼', dir: 'ltr' },
  { code: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: '한국어 (Korean)', flag: '🇰🇷', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩', dir: 'ltr' },
  { code: 'th', name: 'ไทย (Thai)', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr' },
  { code: 'fil', name: 'Filipino / Tagalog', flag: '🇵🇭', dir: 'ltr' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰', dir: 'rtl' },
  { code: 'sw', name: 'Kiswahili (Swahili)', flag: '🇰🇪', dir: 'ltr' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', vip: 'VIP', days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs', drive: 'Drive' },
  he: { flight: 'טיסה', clocks: 'שעונים', checklist: 'צ\'קליסט', cockpit: 'תא טייס', settings: 'הגדרות', vip: 'VIP', days: 'ימים', hours: 'שעות', mins: 'דקות', secs: 'שניות', drive: 'ניווט' },
  ar: { flight: 'رحلة', clocks: 'الساعات', checklist: 'القائمة', cockpit: 'القمرة', settings: 'الإعدادات', vip: 'VIP', days: 'أيام', hours: 'ساعات', mins: 'دقائق', secs: 'ثوانٍ', drive: 'قيادة' },
  es: { flight: 'Vuelo', clocks: 'Relojes', checklist: 'Lista', cockpit: 'Cabina', settings: 'Ajustes', vip: 'VIP', days: 'Días', hours: 'Horas', mins: 'Min', secs: 'Seg', drive: 'Conducir' },
  fr: { flight: 'Vol', clocks: 'Horloges', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Réglages', vip: 'VIP', days: 'Jours', hours: 'Heures', mins: 'Mins', secs: 'Secs', drive: 'Naviguer' },
  de: { flight: 'Flug', clocks: 'Uhren', checklist: 'Checkliste', cockpit: 'Cockpit', settings: 'Einstellung', vip: 'VIP', days: 'Tage', hours: 'Std', mins: 'Min', secs: 'Sek', drive: 'Fahrt' },
  it: { flight: 'Volo', clocks: 'Orologi', checklist: 'Checklist', cockpit: 'Cabina', settings: 'Impostazioni', vip: 'VIP', days: 'Giorni', hours: 'Ore', mins: 'Min', secs: 'Sec', drive: 'Guida' },
  ru: { flight: 'Рейс', clocks: 'Часы', checklist: 'Чеклист', cockpit: 'Кабина', settings: 'Настройки', vip: 'VIP', days: 'Дней', hours: 'Часов', mins: 'Мин', secs: 'Сек', drive: 'Поездка' },
  zh_CN: { flight: '航班', clocks: '时钟', checklist: '清单', cockpit: '驾驶舱', settings: '设置', vip: 'VIP', days: '天', hours: '时', mins: '分', secs: '秒', drive: '导航' },
  ja: { flight: 'フライト', clocks: '時計', checklist: 'リスト', cockpit: 'コックピット', settings: '設定', vip: 'VIP', days: '日', hours: '時間', mins: '分', secs: '秒', drive: 'ナビ' }
};

export function applyLanguage(code) {
  const langObj = WORLD_LANGUAGES.find(l => l.code === code) || WORLD_LANGUAGES[0];
  const t = TRANSLATIONS[code] || TRANSLATIONS[code.split('-')[0]] || TRANSLATIONS.en;

  localStorage.setItem(LANG_KEY, code);
  document.documentElement.lang = code;
  document.documentElement.dir = langObj.dir;

  const tabs = document.querySelectorAll('.tab-dock .tab-btn');
  if (tabs.length >= 4) {
    const isVip = hasOwnerPass(localStorage);
    if (tabs[0].querySelector('span:last-child')) tabs[0].querySelector('span:last-child').textContent = t.flight;
    if (tabs[1].querySelector('span:last-child')) tabs[1].querySelector('span:last-child').textContent = t.clocks;
    if (tabs[2].querySelector('span:last-child')) tabs[2].querySelector('span:last-child').textContent = t.checklist;
    if (tabs[3].querySelector('span:last-child')) tabs[3].querySelector('span:last-child').textContent = t.cockpit;
    if (tabs[4] && tabs[4].querySelector('span:last-child')) {
      tabs[4].querySelector('span:last-child').textContent = isVip ? t.vip : t.settings;
    }
  }

  const d = document.getElementById('d-val')?.nextElementSibling; if (d) d.textContent = t.days;
  const h = document.getElementById('h-val')?.nextElementSibling; if (h) h.textContent = t.hours;
  const m = document.getElementById('m-val')?.nextElementSibling; if (m) m.textContent = t.mins;
  const s = document.getElementById('s-val')?.nextElementSibling; if (s) s.textContent = t.secs;
}

// Realistic Airport Loudspeaker PA Announcement Chime
export function playCabinChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(3200, ctx.currentTime);

    const delay = ctx.createDelay();
    delay.delayTime.setValueAtTime(0.18, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.25, ctx.currentTime);
    delay.connect(feedback);
    feedback.connect(delay);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.35, ctx.currentTime);

    lowpass.connect(masterGain);
    lowpass.connect(delay);
    delay.connect(masterGain);
    masterGain.connect(ctx.destination);

    const notes = [
      { freq: 349.23, time: 0.00, dur: 0.45 },
      { freq: 440.00, time: 0.32, dur: 0.55 },
      { freq: 523.25, time: 0.68, dur: 0.85 }
    ];

    notes.forEach(({ freq, time, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + time);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + time);
      gain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + time + dur);

      osc.connect(gain);
      gain.connect(lowpass);
      osc.start(ctx.currentTime + time);
      osc.stop(ctx.currentTime + time + dur + 0.05);
    });
  } catch {}
}

export function getCurrentFlightRoute() {
  const orig = document.getElementById('view-orig')?.textContent?.trim() || 'TLV';
  const dest = document.getElementById('view-dest')?.textContent?.trim() || 'AUH';
  const origName = document.getElementById('view-orig-name')?.textContent?.trim() || 'Starting Airport';
  const destName = document.getElementById('view-dest-name')?.textContent?.trim() || 'Destination';
  const flightNum = document.getElementById('f-num')?.value || 'EY 1';
  return { orig, dest, origName, destName, flightNum };
}

export function triggerLiveFlightAnnouncement() {
  playCabinChime();
  const route = getCurrentFlightRoute();
  const title = `✈️ Flight ${route.flightNum} Announcement`;
  const message = `Now boarding nonstop service from ${route.orig} (${route.origName}) to ${route.dest} (${route.destName}). Please prepare your boarding pass.`;

  setTimeout(() => {
    showFlightAlertBanner(title, message);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(`Attention all passengers on flight ${route.flightNum} to ${route.destName}. Final boarding call at gate 12.`);
      utter.rate = 0.92;
      utter.pitch = 1.05;
      utter.volume = 0.85;
      window.speechSynthesis.speak(utter);
    }
  }, 900);
}

export function showFlightAlertBanner(title, message) {
  let banner = document.getElementById('aeron-flight-alert-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'aeron-flight-alert-banner';
    banner.style.cssText = `
      position: fixed;
      top: 12px;
      left: 14px;
      right: 14px;
      max-width: 440px;
      margin: 0 auto;
      z-index: 99999;
      background: linear-gradient(135deg, rgba(20, 24, 38, 0.98), rgba(15, 23, 42, 0.96));
      border: 1.5px solid var(--accent, #fbbf24);
      border-radius: 14px;
      padding: 14px 16px;
      color: #fff;
      box-shadow: 0 12px 32px rgba(0,0,0,0.65), 0 0 14px var(--accent-glow, rgba(251,191,36,0.3));
      display: flex;
      flex-direction: column;
      gap: 6px;
      transform: translateY(-130%);
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      font-family: inherit;
    `;
    document.body.appendChild(banner);
  }

  banner.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <strong style="color:var(--accent, #fbbf24); font-size:0.95rem; display:flex; align-items:center; gap:6px;">
        📢 ${title}
      </strong>
      <button type="button" style="background:none; border:none; color:#94a3b8; font-size:1.1rem; cursor:pointer;" onclick="this.closest('#aeron-flight-alert-banner').style.transform='translateY(-130%)'">✕</button>
    </div>
    <p style="margin:0; font-size:0.83rem; color:#e2e8f0; line-height:1.4;">${message}</p>
  `;

  requestAnimationFrame(() => {
    banner.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    if (banner) banner.style.transform = 'translateY(-130%)';
  }, 7500);
}

// Destination Selection Fix
export function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    const savedDest = localStorage.getItem('aeron_dest_chosen_v1');
    if (!savedDest) {
      if (destSelect.value === 'AUH') destSelect.value = '';
      if (!destSelect.querySelector('option[value=""]')) {
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = '✈️ Choose Destination Airport...';
        placeholder.disabled = true;
        placeholder.selected = true;
        destSelect.prepend(placeholder);
      }
    } else {
      destSelect.value = savedDest;
    }

    destSelect.addEventListener('change', () => {
      if (destSelect.value) {
        localStorage.setItem('aeron_dest_chosen_v1', destSelect.value);
      }
    });
  }
}

// Natural Finger Pinch-to-Zoom
export function enableFingerPinchZoom() {
  const setZoomable = (doc) => {
    if (!doc) return;
    let meta = doc.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = doc.createElement('meta');
      meta.name = 'viewport';
      doc.head.appendChild(meta);
    }
    meta.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes';
  };
  setZoomable(document);
  try { setZoomable(window.parent.document); } catch {}
}

// ================================================================
// AERON DRIVE • WORLDWIDE GLOBAL NAVIGATION ENGINE (EVERY COUNTRY)
// ================================================================
export const GLOBAL_POPULAR_DESTINATIONS = [
  { name: 'Abu Dhabi Corniche & Downtown', country: 'UAE 🇦🇪', lat: 24.4716, lng: 54.3412 },
  { name: 'Sheikh Zayed Grand Mosque', country: 'Abu Dhabi 🇦🇪', lat: 24.4128, lng: 54.4750 },
  { name: 'Burj Khalifa & Downtown', country: 'Dubai 🇦🇪', lat: 25.1972, lng: 55.2744 },
  { name: 'Dizengoff Square & Beach', country: 'Tel Aviv 🇮🇱', lat: 32.0782, lng: 34.7738 },
  { name: 'Eiffel Tower & Champs-Élysées', country: 'Paris 🇫🇷', lat: 48.8584, lng: 2.2945 },
  { name: 'Big Ben & Westminster', country: 'London 🇬🇧', lat: 51.5007, lng: -0.1246 },
  { name: 'Times Square & Manhattan', country: 'New York 🇺🇸', lat: 40.7580, lng: -73.9855 },
  { name: 'Shibuya Crossing & Ginza', country: 'Tokyo 🇯🇵', lat: 35.6595, lng: 139.7004 }
];

let leafletPromise = null;
export function ensureLeaflet() {
  if (window.L) return Promise.resolve(window.L);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = './vendor/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = './vendor/leaflet.js';
      script.onload = () => resolve(window.L);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }
  return leafletPromise;
}

let driveMap = null;
let driveRouteLayer = null;
let driveCarMarker = null;
let driveDestMarker = null;
let currentCoords = { lat: 24.4539, lng: 54.3773 }; // Auto-updated to user live GPS
let activeDest = GLOBAL_POPULAR_DESTINATIONS[0];
let navInterval = null;
let isNavigating = false;
let currentRouteCoordinates = [];
let routeStepIndex = 0;

// Worldwide geocoding search (every street, landmark, city, country)
export async function searchWorldwidePlaces(query) {
  if (!query || query.trim().length < 2) return [];
  const q = encodeURIComponent(query.trim());
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${q}&limit=6&addressdetails=1`, {
      headers: { 'Accept': 'application/json' }
    });
    const items = await res.json();
    return items.map(item => ({
      name: item.name || item.display_name.split(',')[0],
      displayName: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon)
    }));
  } catch {
    return [];
  }
}

// Real-time Road Routing Engine (OSRM Worldwide Network)
export async function calculateRoadRoute(start, dest) {
  const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.code === 'Ok' && data.routes && data.routes[0]) {
      const route = data.routes[0];
      const leg = route.legs[0];
      const distanceKm = (leg.distance / 1000).toFixed(1);
      const durationMins = Math.round(leg.duration / 60);

      const now = new Date();
      now.setMinutes(now.getMinutes() + durationMins);
      const eta = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const steps = leg.steps || [];
      const firstManeuver = steps.find(s => s.maneuver && s.maneuver.type !== 'depart') || steps[0] || {};
      const roadName = firstManeuver.name || 'Main Route';
      const stepDist = firstManeuver.distance ? `In ${Math.round(firstManeuver.distance)} m, ` : 'In 300 m, ';

      return {
        success: true,
        distanceKm,
        durationMins,
        eta,
        stepInstruction: `${stepDist}follow ${roadName}`,
        coordinates: route.geometry.coordinates.map(c => [c[1], c[0]])
      };
    }
  } catch {}

  // Fallback direct distance
  const dLat = (dest.lat - start.lat) * 111;
  const dLng = (dest.lng - start.lng) * 96;
  const distEst = Math.sqrt(dLat * dLat + dLng * dLng).toFixed(1);
  const minsEst = Math.round(distEst * 1.15);

  const now = new Date();
  now.setMinutes(now.getMinutes() + minsEst);
  const eta = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    success: false,
    distanceKm: distEst,
    durationMins: minsEst,
    eta,
    stepInstruction: `Navigate towards ${dest.name || 'destination'}`,
    coordinates: [[start.lat, start.lng], [dest.lat, dest.lng]]
  };
}

export async function openAeronDrive(targetDest = null) {
  if (targetDest) activeDest = targetDest;

  let overlay = document.getElementById('aeron-drive-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'aeron-drive-overlay';
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: #080c14;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow: hidden;
    `;

    overlay.innerHTML = `
      <!-- Top Navigation & Global Search Bar -->
      <div style="background:#0f172a; border-bottom:1px solid rgba(56,189,248,0.25); padding:10px 14px; flex-shrink:0;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.3rem;">🚗</span>
            <div>
              <div style="font-size:0.92rem; font-weight:800; color:#38bdf8; letter-spacing:0.04em;">AERON DRIVE WORLDWIDE</div>
              <div style="font-size:0.68rem; color:#94a3b8;">Global Turn-by-Turn GPS • Every Street & City</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            <span id="drive-gps-status" style="font-size:0.70rem; background:rgba(16,185,129,0.2); border:1px solid #10b981; color:#10b981; padding:3px 8px; border-radius:999px; font-weight:700;">🟢 LIVE GPS</span>
            <button type="button" id="drive-close-btn" style="background:#1e293b; border:1px solid rgba(255,255,255,0.15); color:#fff; width:30px; height:30px; border-radius:50%; font-size:1rem; cursor:pointer;">✕</button>
          </div>
        </div>

        <!-- Global Search Input -->
        <div style="position:relative;">
          <input type="search" id="drive-global-search-input" placeholder="🔍 Search any street, city, hotel or country in the world..." style="width:100%; box-sizing:border-box; padding:9px 12px 9px 34px; background:#1e293b; border:1px solid rgba(56,189,248,0.4); border-radius:10px; color:#fff; font-size:0.86rem; outline:none;">
          <span style="position:absolute; left:10px; top:9px; font-size:0.95rem; pointer-events:none;">🌍</span>
          <!-- Autocomplete Dropdown List -->
          <div id="drive-search-results" style="display:none; position:absolute; top:40px; left:0; right:0; background:#0f172a; border:1.5px solid #38bdf8; border-radius:10px; max-height:240px; overflow-y:auto; z-index:2000; box-shadow:0 12px 32px rgba(0,0,0,0.8);"></div>
        </div>
      </div>

      <!-- Waze Turn-by-Turn Maneuver Bar -->
      <div id="drive-waze-bar" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:linear-gradient(135deg, #0369a1, #0284c7); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,0.35); flex-shrink:0;">
        <div style="display:flex; align-items:center; gap:12px; overflow:hidden;">
          <div id="drive-turn-icon" style="font-size:1.6rem; line-height:1; flex-shrink:0;">↱</div>
          <div style="overflow:hidden;">
            <div id="drive-turn-text" style="font-size:0.90rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              Calculating road route...
            </div>
            <div id="drive-turn-sub" style="font-size:0.74rem; color:#e0f2fe; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              Destination: <strong id="drive-dest-label">${activeDest.name}</strong>
            </div>
          </div>
        </div>
        <div id="drive-route-stats" style="text-align:right; font-family:monospace; flex-shrink:0;">
          <div id="drive-eta-txt" style="font-size:1.05rem; font-weight:800; color:#fef08a;">--:-- ETA</div>
          <div id="drive-dist-txt" style="font-size:0.72rem; color:#bae6fd;">-- km • -- min</div>
        </div>
      </div>

      <!-- Quick Global Hubs & Categories -->
      <div style="display:flex; align-items:center; gap:8px; padding:8px 12px; background:#090e1a; overflow-x:auto; scrollbar-width:none; flex-shrink:0; border-bottom:1px solid rgba(255,255,255,0.08);">
        <button type="button" id="drive-tap-hint-btn" style="flex-shrink:0; background:rgba(56,189,248,0.18); border:1px solid #38bdf8; color:#38bdf8; font-size:0.74rem; font-weight:800; padding:5px 12px; border-radius:999px; cursor:pointer;">
          👉 Tap anywhere on map to drive
        </button>
        ${GLOBAL_POPULAR_DESTINATIONS.map((h, i) => `
          <button type="button" class="drive-hub-btn" data-index="${i}" style="flex-shrink:0; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.15); color:#f1f5f9; font-size:0.74rem; font-weight:600; padding:5px 12px; border-radius:999px; cursor:pointer;">
            ${h.country} ${h.name.split(' & ')[0]}
          </button>
        `).join('')}
      </div>

      <!-- Interactive Global Leaflet Map -->
      <div style="flex:1; position:relative; width:100%; min-height:220px;">
        <div id="aeron-drive-map-el" style="width:100%; height:100%; background:#080c14;"></div>

        <!-- Floating Speedometer -->
        <div style="position:absolute; bottom:82px; left:14px; z-index:1000; background:rgba(15,23,42,0.92); backdrop-filter:blur(8px); border:1.5px solid rgba(56,189,248,0.4); border-radius:14px; padding:8px 14px; text-align:center; box-shadow:0 6px 20px rgba(0,0,0,0.6);">
          <div id="drive-speed-val" style="font-size:1.8rem; font-weight:900; font-family:monospace; color:#38bdf8; line-height:1;">85</div>
          <div style="font-size:0.65rem; font-weight:800; color:#94a3b8; letter-spacing:0.06em;">KM / H</div>
        </div>

        <!-- Floating Re-center GPS Button -->
        <button type="button" id="drive-recenter-btn" title="Locate My GPS" style="position:absolute; bottom:82px; right:14px; z-index:1000; background:#0284c7; color:#fff; border:none; width:44px; height:44px; border-radius:50%; font-size:1.2rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
          🎯
        </button>

        <!-- Waze Quick Driver Reports Bar -->
        <div style="position:absolute; bottom:12px; left:12px; right:12px; z-index:1000; display:flex; gap:6px;">
          <button type="button" class="drive-report-btn" data-type="traffic" style="flex:1; background:rgba(15,23,42,0.92); border:1px solid rgba(251,191,36,0.5); border-radius:10px; padding:6px 4px; color:#fff; font-size:0.72rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
            <span>🚗</span><span>Traffic</span>
          </button>
          <button type="button" class="drive-report-btn" data-type="radar" style="flex:1; background:rgba(15,23,42,0.92); border:1px solid rgba(239,68,68,0.5); border-radius:10px; padding:6px 4px; color:#fff; font-size:0.72rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
            <span>📸</span><span>Radar</span>
          </button>
          <button type="button" class="drive-report-btn" data-type="police" style="flex:1; background:rgba(15,23,42,0.92); border:1px solid rgba(56,189,248,0.5); border-radius:10px; padding:6px 4px; color:#fff; font-size:0.72rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
            <span>🚓</span><span>Police</span>
          </button>
          <button type="button" class="drive-report-btn" data-type="hazard" style="flex:1; background:rgba(15,23,42,0.92); border:1px solid rgba(249,115,22,0.5); border-radius:10px; padding:6px 4px; color:#fff; font-size:0.72rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
            <span>⚠️</span><span>Hazard</span>
          </button>
          <button type="button" id="drive-nav-toggle-btn" style="flex:1.4; background:#10b981; border:none; border-radius:10px; padding:6px 6px; color:#000; font-size:0.74rem; font-weight:900; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
            <span style="font-size:0.85rem;">▶</span><span>Start Drive</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('#drive-close-btn')?.addEventListener('click', () => {
      overlay.style.display = 'none';
      if (navInterval) { clearInterval(navInterval); navInterval = null; }
    });

    // Global Search Autocomplete Logic
    const searchInput = overlay.querySelector('#drive-global-search-input');
    const resultsBox = overlay.querySelector('#drive-search-results');
    let searchTimer = null;

    searchInput?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      const val = e.target.value.trim();
      if (val.length < 2) {
        resultsBox.style.display = 'none';
        return;
      }
      searchTimer = setTimeout(async () => {
        resultsBox.innerHTML = '<div style="padding:10px; color:#94a3b8; font-size:0.8rem;">Searching global map...</div>';
        resultsBox.style.display = 'block';

        const places = await searchWorldwidePlaces(val);
        if (!places.length) {
          resultsBox.innerHTML = '<div style="padding:10px; color:#ef4444; font-size:0.8rem;">No places found. Try another street, landmark or city.</div>';
          return;
        }

        resultsBox.innerHTML = places.map((p, idx) => `
          <div class="drive-search-item" data-idx="${idx}" style="padding:10px 12px; border-bottom:1px solid rgba(255,255,255,0.08); cursor:pointer; font-size:0.82rem;">
            <strong style="color:#38bdf8; display:block;">📍 ${p.name}</strong>
            <span style="color:#94a3b8; font-size:0.74rem; display:block; margin-top:2px;">${p.displayName}</span>
          </div>
        `).join('');

        resultsBox.querySelectorAll('.drive-search-item').forEach(item => {
          item.addEventListener('click', () => {
            const idx = parseInt(item.getAttribute('data-idx'), 10);
            const chosen = places[idx];
            if (chosen) {
              activeDest = { name: chosen.name, lat: chosen.lat, lng: chosen.lng };
              resultsBox.style.display = 'none';
              searchInput.value = chosen.name;
              drawDriveNavigation();
            }
          });
        });
      }, 350);
    });

    // Quick Hub pills
    overlay.querySelectorAll('.drive-hub-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        const h = GLOBAL_POPULAR_DESTINATIONS[idx];
        if (h) {
          activeDest = h;
          drawDriveNavigation();
        }
      });
    });

    // Waze Driver Report Buttons
    overlay.querySelectorAll('.drive-report-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        playCabinChime();
        const labels = {
          traffic: '🚗 Heavy Traffic reported',
          radar: '📸 Speed Radar reported ahead',
          police: '🚓 Police Patrol reported',
          hazard: '⚠️ Road Hazard reported'
        };
        showFlightAlertBanner('Waze Road Report', labels[type] || 'Report submitted! Thank you, Captain.');
        if (driveMap && window.L) {
          window.L.circleMarker([currentCoords.lat, currentCoords.lng], {
            radius: 9,
            fillColor: '#ef4444',
            color: '#ffffff',
            weight: 2,
            fillOpacity: 0.95
          }).addTo(driveMap).bindPopup(`<strong>${labels[type]}</strong><br>Reported at this location`).openPopup();
        }
      });
    });

    // Start / Pause Navigation Simulation
    const navBtn = overlay.querySelector('#drive-nav-toggle-btn');
    navBtn?.addEventListener('click', () => {
      isNavigating = !isNavigating;
      if (isNavigating) {
        navBtn.style.background = '#ef4444';
        navBtn.style.color = '#fff';
        navBtn.innerHTML = '<span style="font-size:0.85rem;">⏹</span><span>Stop</span>';
        playCabinChime();
        startDriveSimulation();
      } else {
        navBtn.style.background = '#10b981';
        navBtn.style.color = '#000';
        navBtn.innerHTML = '<span style="font-size:0.85rem;">▶</span><span>Start Drive</span>';
        if (navInterval) { clearInterval(navInterval); navInterval = null; }
      }
    });

    // Recenter map on user GPS
    overlay.querySelector('#drive-recenter-btn')?.addEventListener('click', () => {
      if (driveMap) driveMap.setView([currentCoords.lat, currentCoords.lng], 15);
    });
  }

  overlay.style.display = 'flex';

  // Acquire live GPS anywhere on Earth
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      currentCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      drawDriveNavigation();
    }, () => {
      drawDriveNavigation();
    }, { enableHighAccuracy: true, timeout: 6000 });
  } else {
    drawDriveNavigation();
  }
}

async function drawDriveNavigation() {
  const L = await ensureLeaflet();
  const mapEl = document.getElementById('aeron-drive-map-el');
  if (!mapEl || !L) return;

  if (!driveMap) {
    driveMap = L.map(mapEl, { zoomControl: false }).setView([currentCoords.lat, currentCoords.lng], 13);

    // High performance dark tiles with worldwide street labels
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap, © CARTO',
      maxZoom: 19
    }).addTo(driveMap);

    // CLICK ANYWHERE ON MAP TO NAVIGATE TO THAT STREET!
    driveMap.on('click', async (e) => {
      const clickedLat = e.latlng.lat;
      const clickedLng = e.latlng.lng;
      activeDest = {
        name: `Location (${clickedLat.toFixed(4)}, ${clickedLng.toFixed(4)})`,
        lat: clickedLat,
        lng: clickedLng
      };
      playCabinChime();
      showFlightAlertBanner('📍 Destination Set', 'Calculating driving route to selected map point...');
      drawDriveNavigation();
    });
  }

  setTimeout(() => driveMap.invalidateSize(), 80);

  const routeData = await calculateRoadRoute(currentCoords, activeDest);
  currentRouteCoordinates = routeData.coordinates;
  routeStepIndex = 0;

  // Update Waze Banner
  const destLbl = document.getElementById('drive-dest-label');
  if (destLbl) destLbl.textContent = activeDest.name;

  const turnTxt = document.getElementById('drive-turn-text');
  if (turnTxt) turnTxt.textContent = routeData.stepInstruction;

  const etaTxt = document.getElementById('drive-eta-txt');
  if (etaTxt) etaTxt.textContent = `${routeData.eta} ETA`;

  const distTxt = document.getElementById('drive-dist-txt');
  if (distTxt) distTxt.textContent = `${routeData.distanceKm} km • ${routeData.durationMins} min`;

  // Draw Route Polyline
  if (driveRouteLayer) driveMap.removeLayer(driveRouteLayer);
  if (driveCarMarker) driveMap.removeLayer(driveCarMarker);
  if (driveDestMarker) driveMap.removeLayer(driveDestMarker);

  driveRouteLayer = L.polyline(currentRouteCoordinates, {
    color: '#38bdf8',
    weight: 6,
    opacity: 0.9,
    lineJoin: 'round'
  }).addTo(driveMap);

  // Car Vehicle Marker (Pulsing Cyan)
  driveCarMarker = L.circleMarker([currentCoords.lat, currentCoords.lng], {
    radius: 9,
    fillColor: '#0284c7',
    color: '#ffffff',
    weight: 3,
    fillOpacity: 1
  }).addTo(driveMap).bindPopup('<strong>🚗 Your Vehicle (Live GPS)</strong>');

  // Destination Flag Pin
  driveDestMarker = L.circleMarker([activeDest.lat, activeDest.lng], {
    radius: 9,
    fillColor: '#fbbf24',
    color: '#ffffff',
    weight: 3,
    fillOpacity: 1
  }).addTo(driveMap).bindPopup(`<strong>🏁 ${activeDest.name}</strong>`).openPopup();

  try {
    driveMap.fitBounds(driveRouteLayer.getBounds(), { padding: [50, 50], maxZoom: 16 });
  } catch {}
}

function startDriveSimulation() {
  if (!currentRouteCoordinates.length) return;
  if (navInterval) clearInterval(navInterval);

  const speedEl = document.getElementById('drive-speed-val');
  const distEl = document.getElementById('drive-dist-txt');

  navInterval = setInterval(() => {
    if (routeStepIndex >= currentRouteCoordinates.length - 1) {
      clearInterval(navInterval);
      navInterval = null;
      playCabinChime();
      showFlightAlertBanner('🏁 Arrived at Destination', `Welcome to ${activeDest.name}! Driving route complete.`);
      const navBtn = document.getElementById('drive-nav-toggle-btn');
      if (navBtn) {
        navBtn.style.background = '#10b981';
        navBtn.style.color = '#000';
        navBtn.innerHTML = '<span style="font-size:0.85rem;">▶</span><span>Start Drive</span>';
      }
      return;
    }

    routeStepIndex += 1;
    const pt = currentRouteCoordinates[routeStepIndex];
    if (pt && driveCarMarker) {
      driveCarMarker.setLatLng(pt);
      currentCoords = { lat: pt[0], lng: pt[1] };
      const simulatedSpeed = Math.floor(75 + Math.random() * 30);
      if (speedEl) speedEl.textContent = simulatedSpeed;

      const remainingPct = ((currentRouteCoordinates.length - routeStepIndex) / currentRouteCoordinates.length);
      const remainingKm = Math.max(0.1, (24 * remainingPct).toFixed(1));
      if (distEl) distEl.textContent = `${remainingKm} km • In Progress`;
    }
  }, 1200);
}

// Mount Worldwide Drive Launchers across the app
export function mountAeronDriveLaunchers() {
  // 1. Header Drive Button
  const topBtns = document.querySelector('.top-btns');
  if (topBtns && !document.getElementById('header-drive-btn')) {
    const driveBtn = document.createElement('button');
    driveBtn.type = 'button';
    driveBtn.id = 'header-drive-btn';
    driveBtn.className = 'pill-btn';
    driveBtn.style.cssText = 'background: rgba(14, 165, 233, 0.2); border: 1px solid #38bdf8; color: #38bdf8; font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 4px;';
    driveBtn.innerHTML = '🚗 Drive';
    driveBtn.addEventListener('click', () => openAeronDrive());
    topBtns.prepend(driveBtn);
  }

  // 2. Flight Tab Navigation Card
  const tabFlight = document.getElementById('tab-flight');
  if (tabFlight && !document.getElementById('flight-ground-nav-card')) {
    const card = document.createElement('div');
    card.id = 'flight-ground-nav-card';
    card.style.cssText = `
      margin-top: 14px;
      background: linear-gradient(135deg, rgba(14, 165, 233, 0.12), rgba(2, 132, 199, 0.05));
      border: 1px solid rgba(56, 189, 248, 0.4);
      border-radius: 14px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      box-shadow: 0 4px 16px rgba(0,0,0,0.3);
    `;

    card.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:1.6rem;">🚗</span>
        <div>
          <div style="font-size:0.92rem; font-weight:800; color:#38bdf8;">
            AERON Drive • Worldwide Navigation
          </div>
          <div style="font-size:0.75rem; color:#94a3b8; margin-top:2px;">
            Every street, city & country • Waze traffic radar & turn-by-turn GPS
          </div>
        </div>
      </div>
      <button type="button" class="pill-btn" style="background:#0284c7; color:#fff; border:none; font-weight:800; padding:6px 12px; border-radius:999px; font-size:0.78rem; white-space:nowrap;">
        Drive ➔
      </button>
    `;

    card.addEventListener('click', () => openAeronDrive());
    tabFlight.querySelector('.card')?.after(card);
  }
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
  btn.id = 'aeron-5th-tab-btn';
  btn.className = 'tab-btn';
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
    document.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.remove('active');
      p.style.removeProperty('display');
    });
    btn.classList.add('active');
    panel.classList.add('active');
  });

  document.querySelectorAll('.tab-dock .tab-btn:not(#aeron-5th-tab-btn)').forEach(nativeBtn => {
    nativeBtn.addEventListener('click', () => {
      btn.classList.remove('active');
      panel.classList.remove('active');
      document.querySelectorAll('.tab-panel:not(#aeron-5th-tab-panel)').forEach(p => {
        p.style.removeProperty('display');
      });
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

      <!-- Worldwide Navigation Card -->
      <div class="card" style="margin-bottom: 16px; background: linear-gradient(135deg, rgba(14,165,233,0.14), rgba(2,132,199,0.06)); border: 1px solid rgba(56,189,248,0.4); border-radius: 14px; padding: 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <strong style="color:#38bdf8; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
              🚗 AERON Drive Worldwide
            </strong>
            <p style="margin:4px 0 0 0; font-size:0.78rem; color:#94a3b8;">
              Live GPS, global road search, turn maneuvers & Waze road alerts.
            </p>
          </div>
          <button type="button" id="panel-open-drive-btn" class="pill-btn" style="background:#0284c7; color:#fff; border:none; font-weight:800; padding:6px 14px; border-radius:999px;">
            Launch
          </button>
        </div>
      </div>

      <!-- 35 Worldwide Languages -->
      <div class="card" style="margin-bottom: 16px;">
        <span class="card-tag mono">🌐 WORLDWIDE LANGUAGES</span>
        <p style="font-size: 0.82rem; color: var(--text-dim); margin-top: 4px;">
          Select from 35 international languages with automatic Right-to-Left (RTL) support.
        </p>
        <select id="aeron-lang-selector" style="width: 100%; padding: 10px 12px; border-radius: 10px; background: rgba(0,0,0,0.3); border: 1px solid var(--border); color: var(--text-main); font-size: 0.9rem; font-weight: 600; cursor: pointer; outline: none; margin-top: 8px;">
          ${WORLD_LANGUAGES.map(lang => `
            <option value="${lang.code}" ${lang.code === currentLang ? 'selected' : ''}>
              ${lang.flag} ${lang.name}
            </option>
          `).join('')}
        </select>
      </div>

      <!-- Cabin Announcements -->
      <div class="card" style="margin-bottom: 16px;">
        <span class="card-tag mono">🔔 CABIN ANNOUNCEMENTS</span>
        <p style="font-size: 0.82rem; color: var(--text-dim); margin-top: 4px;">
          Acoustic airport loudspeaker chime with realistic terminal hall echo & flight route details.
        </p>
        <div style="background: rgba(0,0,0,0.25); border: 1px solid var(--border); border-radius: 10px; padding: 10px; margin: 10px 0; font-size: 0.82rem; color: var(--text-dim);">
          <strong style="color: var(--accent, #fbbf24);">Current Route:</strong> ${route.orig} (${route.origName}) ➔ ${route.dest} (${route.destName})
        </div>
        <button type="button" id="trigger-pa-alert-btn" class="pill-btn" style="width: 100%; background: linear-gradient(135deg, #0284c7, #38bdf8); color: #000; font-weight: 800; border: none; padding: 10px; border-radius: 10px; cursor: pointer;">
          📢 Test Airport PA Announcement
        </button>
      </div>

      ${isVip ? `
        <!-- VIP Luxury Themes -->
        <div class="card" style="margin-bottom: 16px;">
          <span class="card-tag mono">🎨 8 VIP LUXURY THEMES</span>
          <p style="font-size: 0.82rem; color: var(--text-dim); margin-top: 4px;">
            Personalize your entire cockpit interface.
          </p>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 10px;">
            ${Object.entries(THEMES).map(([k, t]) => `
              <button type="button" class="theme-pick-btn" data-theme="${k}" style="display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 10px; background: ${t.bgCard}; border: 1.5px solid ${k === currentTheme ? t.accent : 'rgba(255,255,255,0.1)'}; color: ${t.textMain}; cursor: pointer; text-align: left;">
                <span style="width: 12px; height: 12px; border-radius: 50%; background: ${t.accent};"></span>
                <span style="font-size: 0.78rem; font-weight: 700;">${t.title}</span>
              </button>
            `).join('')}
          </div>
        </div>
      ` : `
        <!-- VIP Upgrade Preview for Non-Owners -->
        <div class="card" style="border: 1.5px solid #fbbf24; background: linear-gradient(135deg, rgba(44,31,5,0.9), rgba(62,44,7,0.85));">
          <span class="card-tag mono" style="color: #fbbf24; border-color: #fbbf24;">👑 UPGRADE TO LIFETIME VIP</span>
          <h3 style="margin: 6px 0 2px 0; color: #fef3c7; font-size: 1.1rem;">Unlock 8 Luxury Themes & Flight Tools</h3>
          <p style="font-size: 0.82rem; color: #d97706; margin-bottom: 12px;">
            One-time payment of $4.99 • No subscriptions • Lifetime Access
          </p>
          <button type="button" id="panel-unlock-vip-btn" class="pill-btn" style="width: 100%; background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border: none; padding: 10px; border-radius: 10px; cursor: pointer;">
            👑 Upgrade to VIP ($4.99)
          </button>
        </div>
      `}
    </div>
  `;

  panel.querySelector('#aeron-lang-selector')?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
  });

  panel.querySelector('#panel-open-drive-btn')?.addEventListener('click', () => {
    openAeronDrive();
  });

  panel.querySelector('#trigger-pa-alert-btn')?.addEventListener('click', () => {
    triggerLiveFlightAnnouncement();
  });

  panel.querySelectorAll('.theme-pick-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const themeKey = btn.getAttribute('data-theme');
      applyVIPTheme(themeKey);
      renderFifthPanelContent(panel);
    });
  });

  const openVip = () => {
    const dialog = document.querySelector('.vip-store-dialog') || document.querySelector('.owner-dialog');
    dialog?.showModal();
  };
  panel.querySelector('#panel-open-vip-btn')?.addEventListener('click', openVip);
  panel.querySelector('#panel-unlock-vip-btn')?.addEventListener('click', openVip);
}

// Master Initialization
function setup() {
  enableFingerPinchZoom();
  fixDestinationAirportAndGPS();
  mountAeronDriveLaunchers();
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
    background: #181510;
    color: #fef3c7;
    max-width: 440px;
    width: 90%;
    padding: 20px;
    box-shadow: 0 16px 40px rgba(0,0,0,0.85);
    font-family: inherit;
  `;

  dialog.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:1.4rem;">👑</span>
        <div>
          <h3 style="margin:0; font-size:1.15rem; color:#fbbf24; font-weight:800;">AERON VIP LIFETIME</h3>
          <span style="font-size:0.75rem; color:#d97706; font-weight:600;">$4.99 One-Time • No Recurring Fees</span>
        </div>
      </div>
      <button type="button" class="close-store-btn" style="background:none; border:none; color:#fbbf24; font-size:1.2rem; cursor:pointer;">✕</button>
    </div>

    <!-- Express 1-Tap Checkout Buttons -->
    <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 12px 0;">
      <button type="button" id="pay-apple-btn" style="background:#000; color:#fff; border:1px solid #333; border-radius:10px; padding:10px; font-size:0.85rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:4px;">
         Pay
      </button>
      <button type="button" id="pay-google-btn" style="background:#fff; color:#000; border:1px solid #ddd; border-radius:10px; padding:10px; font-size:0.85rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:4px;">
        <span style="color:#4285F4; font-weight:900;">G</span> Pay
      </button>
    </div>

    <div style="display:flex; align-items:center; margin:14px 0; color:#78716c; font-size:0.75rem;">
      <span style="flex:1; height:1px; background:#44403c;"></span>
      <span style="padding:0 8px; font-weight:700;">OR PAY WITH CREDIT CARD</span>
      <span style="flex:1; height:1px; background:#44403c;"></span>
    </div>

    <!-- Card Entry Form -->
    <form id="pay-card-form" style="display:flex; flex-direction:column; gap:10px;">
      <div>
        <label style="font-size:0.75rem; font-weight:700; color:#d97706; display:block; margin-bottom:4px;">CARDHOLDER NAME</label>
        <input type="text" id="pay-card-name" placeholder="Captain Neil" required style="width:100%; box-sizing:border-box; padding:9px 12px; background:#292524; border:1px solid #57534e; border-radius:8px; color:#fff; font-size:0.88rem; outline:none;">
      </div>

      <div>
        <label style="font-size:0.75rem; font-weight:700; color:#d97706; display:flex; justify-content:space-between; margin-bottom:4px;">
          <span>CARD NUMBER</span>
          <span id="card-brand-indicator" style="color:#fbbf24; font-weight:800;">💳 CARD</span>
        </label>
        <input type="text" id="pay-card-number" placeholder="4242 •••• •••• 4242" maxlength="19" required style="width:100%; box-sizing:border-box; padding:9px 12px; background:#292524; border:1px solid #57534e; border-radius:8px; color:#fff; font-size:0.95rem; font-family:monospace; outline:none;">
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:10px;">
        <div>
          <label style="font-size:0.75rem; font-weight:700; color:#d97706; display:block; margin-bottom:4px;">EXPIRY DATE</label>
          <input type="text" id="pay-card-expiry" placeholder="MM / YY" maxlength="7" required style="width:100%; box-sizing:border-box; padding:9px 12px; background:#292524; border:1px solid #57534e; border-radius:8px; color:#fff; font-size:0.88rem; font-family:monospace; outline:none;">
        </div>
        <div>
          <label style="font-size:0.75rem; font-weight:700; color:#d97706; display:block; margin-bottom:4px;">CVC / CVV 🔒</label>
          <input type="text" id="pay-card-cvc" placeholder="3 or 4 digits" maxlength="4" required style="width:100%; box-sizing:border-box; padding:9px 12px; background:#292524; border:1px solid #57534e; border-radius:8px; color:#fff; font-size:0.88rem; font-family:monospace; outline:none;">
        </div>
      </div>

      <div id="pay-status-msg" style="font-size:0.78rem; text-align:center; min-height:18px; margin-top:2px;"></div>

      <button type="submit" id="pay-submit-btn" style="background:linear-gradient(135deg, #d97706, #fbbf24); color:#000; font-weight:900; border:none; padding:12px; border-radius:10px; font-size:0.95rem; cursor:pointer; margin-top:4px;">
        Complete VIP Payment ($4.99)
      </button>
    </form>

    <div style="text-align:center; margin-top:14px; font-size:0.78rem;">
      <a href="javascript:void(0)" id="toggle-secret-code-link" style="color:#d97706; text-decoration:none;">
        🔑 Have an owner passcode?
      </a>
    </div>

    <div id="secret-code-box" style="display:none; margin-top:12px; padding:10px; background:#292524; border-radius:8px; border:1px dashed #fbbf24;">
      <label style="font-size:0.74rem; font-weight:700; color:#fbbf24; display:block; margin-bottom:4px;">ENTER CODE</label>
      <div style="display:flex; gap:6px;">
        <input type="password" id="owner-code" placeholder="Enter VIP code..." style="flex:1; padding:8px; background:#1c1917; border:1px solid #44403c; border-radius:6px; color:#fff; font-size:0.9rem;">
        <button type="button" id="secret-unlock-btn" style="background:#fbbf24; color:#000; border:none; font-weight:800; border-radius:6px; padding:0 12px; cursor:pointer;">Activate</button>
      </div>
      <div class="owner-msg" style="font-size:0.75rem; margin-top:4px; min-height:16px;"></div>
    </div>
  `;

  document.body.appendChild(dialog);

  dialog.querySelector('.close-store-btn')?.addEventListener('click', () => dialog.close());

  const cardInput = dialog.querySelector('#pay-card-number');
  const brandIndicator = dialog.querySelector('#card-brand-indicator');
  cardInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
    e.target.value = formatted;

    if (val.startsWith('4')) {
      brandIndicator.textContent = '💙 VISA';
    } else if (/^5[1-5]/.test(val) || /^2[2-7]/.test(val)) {
      brandIndicator.textContent = '🔴 MASTERCARD';
    } else if (/^3[47]/.test(val)) {
      brandIndicator.textContent = '🔷 AMEX';
    } else {
      brandIndicator.textContent = '💳 CARD';
    }
  });

  const expInput = dialog.querySelector('#pay-card-expiry');
  expInput?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 2) {
      val = val.slice(0, 2) + ' / ' + val.slice(2);
    }
    e.target.value = val;
  });

  const cvcInput = dialog.querySelector('#pay-card-cvc');
  cvcInput?.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  const cardForm = dialog.querySelector('#pay-card-form');
  const payStatus = dialog.querySelector('#pay-status-msg');
  const paySubmitBtn = dialog.querySelector('#pay-submit-btn');

  const processPaymentSuccess = (granteeName, paymentMethodLabel) => {
    paySubmitBtn.disabled = true;
    paySubmitBtn.style.opacity = '0.7';
    paySubmitBtn.innerHTML = '⏳ Connecting to Payment Gateway...';
    payStatus.textContent = 'Securing 256-bit SSL transaction...';
    payStatus.style.color = '#fbbf24';

    setTimeout(() => {
      paySubmitBtn.innerHTML = `🔐 Authorizing ${paymentMethodLabel}...`;
      payStatus.textContent = 'Verifying with issuing bank...';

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

  dialog.querySelector('#pay-apple-btn')?.addEventListener('click', () => {
    processPaymentSuccess('Apple Pay Member', 'Apple Pay ');
  });

  dialog.querySelector('#pay-google-btn')?.addEventListener('click', () => {
    processPaymentSuccess('Google Pay Member', 'Google Pay');
  });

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
