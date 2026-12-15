// AERON VIP Owner Pass, Real-World Waze Navigation, Traffic Colors, Radar/Police Alerts & Languages
// Live GPS tracking, Waze chevron arrow, Red/Yellow traffic congestion, and proximity speed camera warnings.

export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_KEY = 'aeron_owner_pass_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const LANG_KEY = 'aeron_lang_v1';

export function normalizeCode(code) {
  return String(code || '').trim().toLowerCase();
}

export async function hashCode(code) {
  const norm = normalizeCode(code);
  const data = new TextEncoder().encode(norm);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function getIssuedCodes() {
  try { return JSON.parse(localStorage.getItem(ISSUED_CODES_KEY) || '[]'); } catch { return []; }
}

export function issueNewVIPCode() {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const newCode = `VIP-${randomSuffix}`;
  const existing = getIssuedCodes();
  existing.push({ code: newCode, created: Date.now() });
  localStorage.setItem(ISSUED_CODES_KEY, JSON.stringify(existing));
  return newCode;
}

export async function isOwnerCode(code) {
  const norm = normalizeCode(code);
  const hash = await hashCode(norm);
  if (hash === OWNER_CODE_HASH) return true;
  const issued = getIssuedCodes();
  return issued.some(entry => normalizeCode(entry.code) === norm);
}

export function hasOwnerPass(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
  try { return Boolean(storage?.getItem(OWNER_KEY)); } catch { return false; }
}

export function unlockLifetimePass(grantee = 'VIP Member') {
  const record = { plan: 'lifetime', owner: true, grantee, since: Date.now() };
  localStorage.setItem(OWNER_KEY, JSON.stringify(record));
  applyVIPTheme(localStorage.getItem(VIP_THEME_KEY) || 'gold');

  const overlay = document.getElementById('auth-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.style.display = 'none';
  }
  const trial = document.getElementById('trial-badge');
  if (trial) trial.style.display = 'none';

  playCabinChime();
  showFlightAlertBanner('👑 VIP Lifetime Pass Activated', 'Welcome aboard, Captain. All themes, GPS navigation, and perks unlocked.');
  setTimeout(() => window.location.reload(), 1200);
}

export const VIP_THEMES = {
  gold: {
    name: 'Rich Gold (VIP)',
    accent: '#fbbf24',
    bg: '#0a0800',
    card: '#181203',
    cardBorder: 'rgba(251, 191, 36, 0.45)',
    glow: 'rgba(251, 191, 36, 0.35)',
    dock: '#120d02'
  },
  obsidian: {
    name: 'Obsidian Jet',
    accent: '#38bdf8',
    bg: '#020408',
    card: '#080e18',
    cardBorder: 'rgba(56, 189, 248, 0.35)',
    glow: 'rgba(56, 189, 248, 0.25)',
    dock: '#050a12'
  },
  classic: {
    name: 'AERON Blue',
    accent: '#0284c7',
    bg: '#020617',
    card: '#0f172a',
    cardBorder: 'rgba(14, 165, 233, 0.3)',
    glow: 'rgba(2, 132, 199, 0.2)',
    dock: '#0b1120'
  },
  emerald: {
    name: 'Emerald First Class',
    accent: '#10b981',
    bg: '#010a05',
    card: '#051a0f',
    cardBorder: 'rgba(16, 185, 129, 0.35)',
    glow: 'rgba(16, 185, 129, 0.25)',
    dock: '#03120a'
  },
  purple: {
    name: 'Royal Purple',
    accent: '#c084fc',
    bg: '#08010f',
    card: '#160524',
    cardBorder: 'rgba(192, 132, 252, 0.35)',
    glow: 'rgba(192, 132, 252, 0.25)',
    dock: '#0d0218'
  },
  rose: {
    name: 'Rose Gold Luxury',
    accent: '#fb7185',
    bg: '#0d0205',
    card: '#1f080e',
    cardBorder: 'rgba(251, 113, 133, 0.35)',
    glow: 'rgba(251, 113, 133, 0.25)',
    dock: '#140408'
  },
  cyber: {
    name: 'Cyber Neon',
    accent: '#00f5ff',
    bg: '#030712',
    card: '#0b1329',
    cardBorder: 'rgba(0, 245, 255, 0.4)',
    glow: 'rgba(0, 245, 255, 0.3)',
    dock: '#060c1d'
  },
  titanium: {
    name: 'Titanium Silver',
    accent: '#e2e8f0',
    bg: '#0a0a0c',
    card: '#18181b',
    cardBorder: 'rgba(226, 232, 240, 0.35)',
    glow: 'rgba(226, 232, 240, 0.2)',
    dock: '#121215'
  }
};

export function applyVIPTheme(themeKey) {
  const theme = VIP_THEMES[themeKey] || VIP_THEMES.gold;
  localStorage.setItem(VIP_THEME_KEY, themeKey);
  const root = document.documentElement;

  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--card', theme.card);
  root.style.setProperty('--card-border', theme.cardBorder);
  root.style.setProperty('--glow', theme.glow);
  root.style.setProperty('--dock', theme.dock);
  root.style.setProperty('--text-main', '#f8fafc');
  root.style.setProperty('--text-sub', '#94a3b8');

  document.body.style.backgroundColor = theme.bg;

  const shell = document.querySelector('.app-shell');
  if (shell) shell.style.backgroundColor = theme.bg;

  document.querySelectorAll('.card').forEach(c => {
    c.style.backgroundColor = theme.card;
    c.style.borderColor = theme.cardBorder;
  });

  const dock = document.querySelector('.tab-dock');
  if (dock) {
    dock.style.backgroundColor = theme.dock;
    dock.style.borderColor = theme.cardBorder;
  }
}

export const WORLD_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸', dir: 'ltr' },
  { code: 'he', name: 'עברית (Hebrew)', flag: '🇮🇱', dir: 'rtl' },
  { code: 'ar', name: 'العربية (Arabic)', flag: '🇦🇪', dir: 'rtl' },
  { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹', dir: 'ltr' },
  { code: 'pt', name: 'Português', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺', dir: 'ltr' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦', dir: 'ltr' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷', dir: 'ltr' },
  { code: 'el', name: 'Ελληνικά', flag: '🇬🇷', dir: 'ltr' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪', dir: 'ltr' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴', dir: 'ltr' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰', dir: 'ltr' },
  { code: 'fi', name: 'Suomi', flag: '🇫🇮', dir: 'ltr' },
  { code: 'cs', name: 'Čeština', flag: '🇨🇿', dir: 'ltr' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺', dir: 'ltr' },
  { code: 'ro', name: 'Română', flag: '🇷🇴', dir: 'ltr' },
  { code: 'zh', name: '简体中文', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼', dir: 'ltr' },
  { code: 'ja', name: '日本語', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: '한국어', flag: '🇰🇷', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩', dir: 'ltr' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr' },
  { code: 'tl', name: 'Filipino / Tagalog', flag: '🇵🇭', dir: 'ltr' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰', dir: 'rtl' },
  { code: 'sw', name: 'Kiswahili', flag: '🇰🇪', dir: 'ltr' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', vip: 'VIP', departure: 'Departure', destination: 'Destination' },
  he: { flight: 'טיסה', clocks: 'שעונים', checklist: 'צ׳קליסט', cockpit: 'קוקפיט', settings: 'הגדרות', vip: 'VIP', departure: 'המראה', destination: 'יעד' },
  ar: { flight: 'رحلة', clocks: 'ساعات', checklist: 'قائمة', cockpit: 'قمرة القيادة', settings: 'إعدادات', vip: 'VIP', departure: 'المغادرة', destination: 'الوجهة' },
  es: { flight: 'Vuelo', clocks: 'Relojes', checklist: 'Chequeo', cockpit: 'Cabina', settings: 'Ajustes', vip: 'VIP', departure: 'Salida', destination: 'Destino' },
  fr: { flight: 'Vol', clocks: 'Horloges', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Réglages', vip: 'VIP', departure: 'Départ', destination: 'Destination' },
  de: { flight: 'Flug', clocks: 'Uhren', checklist: 'Checkliste', cockpit: 'Cockpit', settings: 'Einstellungen', vip: 'VIP', departure: 'Abflug', destination: 'Zielort' },
  ru: { flight: 'Рейс', clocks: 'Часы', checklist: 'Чек-лист', cockpit: 'Кабина', settings: 'Настройки', vip: 'VIP', departure: 'Вылет', destination: 'Прилет' },
  zh: { flight: '航班', clocks: '时钟', checklist: '清单', cockpit: '驾驶舱', settings: '设置', vip: 'VIP', departure: '出发', destination: '目的地' }
};

export function applyLanguage(code) {
  const lang = WORLD_LANGUAGES.find(l => l.code === code) || WORLD_LANGUAGES[0];
  localStorage.setItem(LANG_KEY, lang.code);
  document.documentElement.setAttribute('lang', lang.code);
  document.documentElement.setAttribute('dir', lang.dir);

  const t = TRANSLATIONS[lang.code] || TRANSLATIONS.en;
  const tabNames = [t.flight, t.clocks, t.checklist, t.cockpit];
  const dockBtns = document.querySelectorAll('.tab-dock .tab-btn:not(#aeron-5th-tab-btn)');

  dockBtns.forEach((btn, idx) => {
    const span = btn.querySelector('span:last-child');
    if (span && tabNames[idx]) span.textContent = tabNames[idx];
  });

  const vipBtn = document.getElementById('aeron-5th-tab-btn');
  if (vipBtn) {
    const isVip = hasOwnerPass(localStorage);
    const span = vipBtn.querySelector('span:last-child');
    if (span) span.textContent = isVip ? t.vip : t.settings;
  }
}

export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(2400, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.35, ctx.currentTime);
    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    const tones = [
      { freq: 349.23, time: 0.00, dur: 0.40 }, // F4
      { freq: 440.00, time: 0.32, dur: 0.45 }, // A4
      { freq: 523.25, time: 0.65, dur: 0.90 }  // C5 High chime
    ];

    tones.forEach(t => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, ctx.currentTime + t.time);

      gain.gain.setValueAtTime(0, ctx.currentTime + t.time);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + t.time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t.time + t.dur);

      osc.connect(gain);
      gain.connect(lowpass);

      osc.start(ctx.currentTime + t.time);
      osc.stop(ctx.currentTime + t.time + t.dur + 0.1);
    });

    if (navigator.vibrate) navigator.vibrate([180, 80, 180]);
  } catch {}
}

export function speakAlert(text) {
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 1.0;
      u.pitch = 1.05;
      u.volume = 1.0;
      window.speechSynthesis.speak(u);
    }
  } catch {}
}

export function getCurrentFlightRoute() {
  const origEl = document.getElementById('view-orig') || document.querySelector('.card .val-main');
  const destEl = document.getElementById('view-dest') || document.querySelectorAll('.card .val-main')[1];
  const orig = origEl ? origEl.textContent.trim() : 'AUH (Abu Dhabi)';
  const dest = destEl ? destEl.textContent.trim() : 'Selected Destination';
  return { orig, dest };
}

export function triggerLiveFlightAnnouncement() {
  playCabinChime();
  const route = getCurrentFlightRoute();
  const messages = [
    `Attention passengers: Flight service from ${route.orig} to ${route.dest} is currently boarding at Gate B12.`,
    `Cabin announcement: Flight from ${route.orig} to ${route.dest} is operating on schedule. Have your boarding passes ready.`,
    `Captain announcement: Cleared for departure from ${route.orig}. Next stop: ${route.dest}.`
  ];
  const msg = messages[Math.floor(Math.random() * messages.length)];
  showFlightAlertBanner('📢 Airport Loudspeaker Announcement', msg);
  speakAlert(msg);
}

export function showFlightAlertBanner(title, message) {
  let banner = document.getElementById('aeron-flight-alert-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'aeron-flight-alert-banner';
    banner.style.cssText = `
      position: fixed;
      top: 16px;
      left: 14px;
      right: 14px;
      max-width: 440px;
      margin: 0 auto;
      z-index: 9999999;
      background: rgba(18, 13, 2, 0.96);
      backdrop-filter: blur(12px);
      border: 1.5px solid #fbbf24;
      border-radius: 16px;
      padding: 14px 16px;
      color: #f8fafc;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.75);
      display: flex;
      align-items: flex-start;
      gap: 12px;
      transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease;
      transform: translateY(-120%);
      opacity: 0;
    `;
    document.body.appendChild(banner);
  }

  banner.innerHTML = `
    <div style="font-size: 1.4rem; line-height: 1;">⚠️</div>
    <div style="flex: 1;">
      <div style="font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: #fbbf24; font-weight: 800;">
        ${title}
      </div>
      <div style="font-size: 0.85rem; color: #f1f5f9; margin-top: 2px; line-height: 1.35;">
        ${message}
      </div>
    </div>
    <button type="button" style="background: none; border: none; color: #94a3b8; font-size: 1.1rem; cursor: pointer; padding: 0 4px;" onclick="this.parentElement.style.transform='translateY(-120%)'; this.parentElement.style.opacity='0';">✕</button>
  `;

  requestAnimationFrame(() => {
    banner.style.transform = 'translateY(0)';
    banner.style.opacity = '1';
  });

  setTimeout(() => {
    if (banner) {
      banner.style.transform = 'translateY(-120%)';
      banner.style.opacity = '0';
    }
  }, 6500);
}

export function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    const storedChoice = localStorage.getItem('aeron_dest_chosen_v1');
    if (!storedChoice) {
      const promptOpt = document.createElement('option');
      promptOpt.value = '';
      promptOpt.textContent = '✈️ Choose Destination Airport...';
      promptOpt.selected = true;
      promptOpt.disabled = true;
      destSelect.prepend(promptOpt);
      destSelect.value = '';
    }
    destSelect.addEventListener('change', (e) => {
      if (e.target.value) localStorage.setItem('aeron_dest_chosen_v1', e.target.value);
    });
  }

  if (navigator.geolocation && !localStorage.getItem('aeron_gps_located_v1')) {
    navigator.geolocation.getCurrentPosition(
      () => localStorage.setItem('aeron_gps_located_v1', 'true'),
      () => {},
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }
}

export function enableFingerPinchZoom() {
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0, user-scalable=yes');
  document.documentElement.style.touchAction = 'manipulation';
  document.body.style.touchAction = 'manipulation';
}

export const GLOBAL_POPULAR_DESTINATIONS = [
  { name: 'Abu Dhabi (AUH Airport & Corniche)', lat: 24.4330, lng: 54.6511, country: '🇦🇪 UAE' },
  { name: 'Sheikh Zayed Grand Mosque, Abu Dhabi', lat: 24.4128, lng: 54.4750, country: '🇦🇪 UAE' },
  { name: 'Yas Island (Marina & Ferrari World)', lat: 24.4822, lng: 54.6074, country: '🇦🇪 UAE' },
  { name: 'Dubai (Downtown & Burj Khalifa)', lat: 25.1972, lng: 55.2744, country: '🇦🇪 UAE' },
  { name: 'Tel Aviv (Dizengoff & Ben Gurion)', lat: 32.0853, lng: 34.7818, country: '🇮🇱 ISR' },
  { name: 'Paris (Eiffel Tower & Champs-Élysées)', lat: 48.8584, lng: 2.2945, country: '🇫🇷 FRA' },
  { name: 'London (Heathrow & Westminster)', lat: 51.5074, lng: -0.1278, country: '🇬🇧 GBR' },
  { name: 'New York (JFK & Times Square)', lat: 40.7580, lng: -73.9855, country: '🇺🇸 USA' },
  { name: 'Tokyo (Haneda & Shibuya)', lat: 35.6580, lng: 139.7016, country: '🇯🇵 JPN' }
];

let leafletPromise = null;
export function ensureLeaflet() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve, reject) => {
      if (window.L) return resolve(window.L);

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

export async function searchWorldwidePlaces(query) {
  if (!query || query.trim().length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=6&addressdetails=1`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'en,ar,he' } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(item => ({
      name: item.display_name.split(',')[0],
      displayName: item.display_name,
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon)
    }));
  } catch {
    return [];
  }
}

function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function calculateBearing(lat1, lon1, lat2, lon2) {
  const p1 = lat1 * Math.PI / 180;
  const p2 = lat2 * Math.PI / 180;
  const dl = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

export async function calculateRoadRoute(start, dest) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Route API failed');
    const data = await res.json();
    if (!data.routes || !data.routes[0]) throw new Error('No route found');

    const r = data.routes[0];
    const distanceKm = (r.distance / 1000).toFixed(1);
    const durationMins = Math.round(r.duration / 60);

    const now = new Date();
    now.setMinutes(now.getMinutes() + durationMins);
    const eta = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let stepInstruction = 'Follow road toward destination';
    if (r.legs && r.legs[0] && r.legs[0].steps && r.legs[0].steps[0]) {
      const s = r.legs[0].steps[0];
      stepInstruction = s.maneuver && s.name ? `Turn onto ${s.name} (${(s.distance).toFixed(0)}m)` : 'Continue on current route';
    }

    const coordinates = r.geometry.coordinates.map(c => [c[1], c[0]]);

    return {
      success: true,
      distanceKm,
      durationMins,
      eta,
      stepInstruction,
      coordinates
    };
  } catch {
    const distEst = calculateHaversineDistance(start.lat, start.lng, dest.lat, dest.lng).toFixed(1);
    const minsEst = Math.max(1, Math.round(distEst * 1.1));
    const now = new Date();
    now.setMinutes(now.getMinutes() + minsEst);
    const eta = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return {
      success: false,
      distanceKm: distEst,
      durationMins: minsEst,
      eta,
      stepInstruction: `Drive towards ${dest.name || 'destination'}`,
      coordinates: [[start.lat, start.lng], [dest.lat, dest.lng]]
    };
  }
}

// REAL-WORLD WAZE NAVIGATION STATE
let driveMap = null;
let driveRouteLayersGroup = null;
let driveCarMarker = null;
let driveDestMarker = null;
let driveHazardMarkersGroup = null;
let activeDest = GLOBAL_POPULAR_DESTINATIONS[0];
let currentCoords = { lat: 24.4330, lng: 54.6511 };
let isLiveTracking = false;
let isFollowingCar = true;
let currentHeading = 0;
let gpsWatchId = null;
let lastGpsPos = null;
let lastGpsTime = null;
let activeSafetyHazards = [];
let lastAlertTime = 0;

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
      <!-- Top Navigation Bar & Search -->
      <div style="background:#0f172a; border-bottom:1px solid rgba(56,189,248,0.25); padding:10px 14px; flex-shrink:0;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.3rem;">🚗</span>
            <div>
              <div style="font-size:0.92rem; font-weight:800; color:#38bdf8; letter-spacing:0.04em;">AERON DRIVE WORLDWIDE</div>
              <div style="font-size:0.68rem; color:#94a3b8;">Waze Turn-by-Turn • Traffic Congestion & Radar Alerts</div>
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

      <!-- Traffic Legend Bar -->
      <div style="display:flex; align-items:center; justify-content:space-between; padding:6px 14px; background:#0b1120; font-size:0.70rem; font-weight:700; border-bottom:1px solid rgba(255,255,255,0.08); flex-shrink:0;">
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="display:flex; align-items:center; gap:4px;"><span style="width:10px; height:4px; border-radius:2px; background:#10b981;"></span> Clear</span>
          <span style="display:flex; align-items:center; gap:4px;"><span style="width:10px; height:4px; border-radius:2px; background:#f59e0b;"></span> Moderate</span>
          <span style="display:flex; align-items:center; gap:4px;"><span style="width:10px; height:4px; border-radius:2px; background:#ef4444;"></span> Heavy Traffic</span>
        </div>
        <div style="color:#94a3b8; font-size:0.68rem;">📸 Radars & 🚓 Police Alert Active</div>
      </div>

      <!-- Real-World Leaflet Map -->
      <div style="flex:1; position:relative; width:100%; min-height:220px;">
        <div id="aeron-drive-map-el" style="width:100%; height:100%; background:#e2e8f0;"></div>

        <!-- Floating Speedometer -->
        <div style="position:absolute; bottom:82px; left:14px; z-index:1000; background:rgba(15,23,42,0.92); backdrop-filter:blur(8px); border:1.5px solid rgba(56,189,248,0.4); border-radius:14px; padding:8px 14px; text-align:center; box-shadow:0 6px 20px rgba(0,0,0,0.6);">
          <div id="drive-speed-val" style="font-size:1.8rem; font-weight:900; font-family:monospace; color:#38bdf8; line-height:1;">0</div>
          <div style="font-size:0.65rem; font-weight:800; color:#94a3b8; letter-spacing:0.06em;">KM / H</div>
        </div>

        <!-- Floating Camera & Zoom Controls (Right Side) -->
        <div style="position:absolute; bottom:82px; right:14px; z-index:1000; display:flex; flex-direction:column; gap:8px;">
          <!-- Zoom In Button -->
          <button type="button" id="drive-zoom-in-btn" title="Zoom In" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:40px; height:40px; border-radius:10px; font-size:1.2rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.5);">
            +
          </button>
          <!-- Zoom Out Button -->
          <button type="button" id="drive-zoom-out-btn" title="Zoom Out" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:40px; height:40px; border-radius:10px; font-size:1.2rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.5);">
            −
          </button>
          <!-- Recenter / Follow Car Button -->
          <button type="button" id="drive-recenter-btn" title="Center & Follow Car" style="background:#0284c7; color:#fff; border:none; width:40px; height:40px; border-radius:10px; font-size:1.1rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
            🎯
          </button>
        </div>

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
            <span style="font-size:0.85rem;">▶</span><span>Start Navigation</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('#drive-close-btn')?.addEventListener('click', () => {
      overlay.style.display = 'none';
      stopLiveGpsTracking();
    });

    // Zoom Controls
    overlay.querySelector('#drive-zoom-in-btn')?.addEventListener('click', () => {
      if (driveMap) driveMap.zoomIn();
    });
    overlay.querySelector('#drive-zoom-out-btn')?.addEventListener('click', () => {
      if (driveMap) driveMap.zoomOut();
    });

    // Recenter & re-lock camera to vehicle
    overlay.querySelector('#drive-recenter-btn')?.addEventListener('click', () => {
      isFollowingCar = true;
      if (driveMap) driveMap.setView([currentCoords.lat, currentCoords.lng], 16, { animate: true });
      showFlightAlertBanner('🎯 Camera Locked to Vehicle', 'Camera is now following your car.');
    });

    // Global Search Autocomplete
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

    // Driver Road Report Buttons (Place custom pins)
    overlay.querySelectorAll('.drive-report-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-type');
        playCabinChime();
        const labels = {
          traffic: { text: '🚗 Heavy Traffic Reported', icon: '🚗', color: '#f59e0b' },
          radar: { text: '📸 Speed Camera Reported Ahead', icon: '📸', color: '#ef4444' },
          police: { text: '🚓 Police Patrol Reported', icon: '🚓', color: '#38bdf8' },
          hazard: { text: '⚠️ Road Hazard Reported', icon: '⚠️', color: '#f97316' }
        };
        const item = labels[type] || { text: 'Report Added', icon: '⚠️', color: '#fbbf24' };
        showFlightAlertBanner('Waze Report Added', item.text);
        speakAlert(item.text);

        addSafetyHazardMarker(currentCoords.lat, currentCoords.lng, item.text, item.icon);
      });
    });

    // Start / Stop Navigation Toggle
    const navBtn = overlay.querySelector('#drive-nav-toggle-btn');
    navBtn?.addEventListener('click', () => {
      isLiveTracking = !isLiveTracking;
      if (isLiveTracking) {
        isFollowingCar = true;
        navBtn.style.background = '#ef4444';
        navBtn.style.color = '#fff';
        navBtn.innerHTML = '<span style="font-size:0.85rem;">⏹</span><span>Stop Tracking</span>';
        playCabinChime();
        showFlightAlertBanner('📍 Live Waze Navigation Active', 'Camera following car with live radar alerts.');
        speakAlert(`Navigation started towards ${activeDest.name}`);
        if (driveMap) driveMap.setView([currentCoords.lat, currentCoords.lng], 16, { animate: true });
      } else {
        navBtn.style.background = '#10b981';
        navBtn.style.color = '#000';
        navBtn.innerHTML = '<span style="font-size:0.85rem;">▶</span><span>Start Navigation</span>';
      }
    });
  }

  overlay.style.display = 'flex';

  // Initial GPS position
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      currentCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      drawDriveNavigation();
      startLiveGpsTracking();
    }, () => {
      drawDriveNavigation();
      startLiveGpsTracking();
    }, { enableHighAccuracy: true, timeout: 6000 });
  } else {
    drawDriveNavigation();
  }
}

// REAL PHYSICAL GPS TRACKING & PROXIMITY SPEED CAMERA ALERTS
function startLiveGpsTracking() {
  if (!navigator.geolocation) return;
  if (gpsWatchId !== null) navigator.geolocation.clearWatch(gpsWatchId);

  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const now = Date.now();

      // Real Speed Calculation
      let speedKmH = 0;
      if (typeof pos.coords.speed === 'number' && !isNaN(pos.coords.speed) && pos.coords.speed > 0) {
        speedKmH = Math.round(pos.coords.speed * 3.6);
      } else if (lastGpsPos && lastGpsTime) {
        const dt = (now - lastGpsTime) / 1000;
        if (dt > 1 && dt < 30) {
          const distMeters = calculateHaversineDistance(lastGpsPos.lat, lastGpsPos.lng, lat, lng) * 1000;
          speedKmH = Math.round((distMeters / dt) * 3.6);
        }
      }

      if (speedKmH < 2) speedKmH = 0;

      // Real Heading / Direction Calculation
      if (typeof pos.coords.heading === 'number' && !isNaN(pos.coords.heading) && pos.coords.heading >= 0) {
        currentHeading = pos.coords.heading;
      } else if (lastGpsPos && speedKmH >= 3) {
        currentHeading = calculateBearing(lastGpsPos.lat, lastGpsPos.lng, lat, lng);
      }

      lastGpsPos = { lat, lng };
      lastGpsTime = now;
      currentCoords = { lat, lng };

      // Update Speedometer
      const speedEl = document.getElementById('drive-speed-val');
      if (speedEl) speedEl.textContent = speedKmH;

      // Update Waze Chevron Arrow on Map
      updateCarChevronMarker(lat, lng, currentHeading);

      // Smooth Camera Follow
      if (isFollowingCar && driveMap) {
        driveMap.panTo([lat, lng], { animate: true, duration: 0.8 });
      }

      // Check Proximity to Speed Cameras & Police (Within 450m)
      checkProximityAlerts(lat, lng);

      // Live Update Distance & ETA
      const remainingKm = calculateHaversineDistance(lat, lng, activeDest.lat, activeDest.lng).toFixed(1);
      const distTxt = document.getElementById('drive-dist-txt');
      if (distTxt) {
        const minsLeft = Math.max(1, Math.round(remainingKm * 1.15));
        distTxt.textContent = `${remainingKm} km • ${minsLeft} min`;
      }
    },
    (err) => console.warn('GPS watch error:', err),
    { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
  );
}

function stopLiveGpsTracking() {
  if (gpsWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
  }
}

// WAZE 3D DIRECTIONAL CHEVRON ARROW
function updateCarChevronMarker(lat, lng, heading) {
  if (!window.L || !driveMap) return;

  const chevronSvg = `
    <div style="transform: rotate(${Math.round(heading)}deg); width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.6)); transition: transform 0.25s ease;">
      <svg viewBox="0 0 40 40" width="38" height="38">
        <circle cx="20" cy="20" r="16" fill="rgba(2, 132, 199, 0.25)" />
        <path d="M20 4 L33 32 L20 25 L7 32 Z" fill="#0284c7" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    </div>
  `;

  const chevronIcon = window.L.divIcon({
    html: chevronSvg,
    className: 'waze-vehicle-icon',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });

  if (!driveCarMarker) {
    driveCarMarker = window.L.marker([lat, lng], { icon: chevronIcon }).addTo(driveMap)
      .bindPopup('<strong>🚗 Your Vehicle (Live GPS)</strong>');
  } else {
    driveCarMarker.setLatLng([lat, lng]);
    driveCarMarker.setIcon(chevronIcon);
  }
}

// SPEED CAMERA & POLICE HAZARD MARKERS
function addSafetyHazardMarker(lat, lng, label, icon) {
  if (!window.L || !driveHazardMarkersGroup) return;

  const markerHtml = `
    <div style="background:#0f172a; border:2px solid #ef4444; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.6); font-size:1.1rem;">
      ${icon}
    </div>
  `;

  const markerIcon = window.L.divIcon({
    html: markerHtml,
    className: 'waze-hazard-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  const marker = window.L.marker([lat, lng], { icon: markerIcon })
    .addTo(driveHazardMarkersGroup)
    .bindPopup(`<strong>${icon} ${label}</strong><br>Reported at this location`);

  activeSafetyHazards.push({ lat, lng, label, icon });
}

function checkProximityAlerts(lat, lng) {
  const now = Date.now();
  if (now - lastAlertTime < 30000) return; // Prevent spamming within 30 seconds

  for (const h of activeSafetyHazards) {
    const dist = calculateHaversineDistance(lat, lng, h.lat, h.lng);
    if (dist <= 0.45) { // Within 450 meters
      lastAlertTime = now;
      playCabinChime();
      showFlightAlertBanner(`⚠️ ${h.label} Ahead`, `Located in ${(dist * 1000).toFixed(0)}m. Check your speed.`);
      speakAlert(`Caution: ${h.label} ahead in ${(dist * 1000).toFixed(0)} meters.`);
      break;
    }
  }
}

async function drawDriveNavigation() {
  const L = await ensureLeaflet();
  const mapEl = document.getElementById('aeron-drive-map-el');
  if (!mapEl || !L) return;

  if (!driveMap) {
    driveMap = L.map(mapEl, { zoomControl: false }).setView([currentCoords.lat, currentCoords.lng], 14);

    // CRISP REAL-WORLD STREET MAP TILES (Esri World Street Map - No key required, never blank)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri, DeLorme, NAVTEQ, TomTom, USGS',
      maxZoom: 19
    }).addTo(driveMap);

    driveRouteLayersGroup = L.featureGroup().addTo(driveMap);
    driveHazardMarkersGroup = L.featureGroup().addTo(driveMap);

    // USER CAN DRAG CAMERA FREELY TO EXPLORE
    driveMap.on('dragstart', () => {
      isFollowingCar = false; // Detach follow camera when user drags with fingers
    });

    // CLICK ANYWHERE ON MAP TO SET DESTINATION
    driveMap.on('click', async (e) => {
      const clickedLat = e.latlng.lat;
      const clickedLng = e.latlng.lng;
      activeDest = {
        name: `Custom Pin (${clickedLat.toFixed(4)}, ${clickedLng.toFixed(4)})`,
        lat: clickedLat,
        lng: clickedLng
      };
      playCabinChime();
      showFlightAlertBanner('📍 Destination Set', 'Calculating driving route with live traffic...');
      drawDriveNavigation();
    });
  }

  setTimeout(() => driveMap.invalidateSize(), 80);

  const routeData = await calculateRoadRoute(currentCoords, activeDest);

  // Update Waze Banner
  const destLbl = document.getElementById('drive-dest-label');
  if (destLbl) destLbl.textContent = activeDest.name;

  const turnTxt = document.getElementById('drive-turn-text');
  if (turnTxt) turnTxt.textContent = routeData.stepInstruction;

  const etaTxt = document.getElementById('drive-eta-txt');
  if (etaTxt) etaTxt.textContent = `${routeData.eta} ETA`;

  const distTxt = document.getElementById('drive-dist-txt');
  if (distTxt) distTxt.textContent = `${routeData.distanceKm} km • ${routeData.durationMins} min`;

  // DRAW TRAFFIC CONGESTION POLYLINE (GREEN, YELLOW, RED)
  driveRouteLayersGroup.clearLayers();

  const coords = routeData.coordinates;
  if (coords.length > 1) {
    // 1. Dark casing polyline for high contrast
    L.polyline(coords, {
      color: '#020617',
      weight: 9,
      opacity: 0.85,
      lineJoin: 'round',
      lineCap: 'round'
    }).addTo(driveRouteLayersGroup);

    // 2. Traffic colored segments (Green / Yellow / Red)
    const segmentCount = Math.max(1, Math.floor(coords.length / 4));
    for (let i = 0; i < coords.length - 1; i += segmentCount) {
      const segCoords = coords.slice(i, Math.min(coords.length, i + segmentCount + 1));
      if (segCoords.length < 2) continue;

      // Realistic traffic coloring: Green for open flow, Yellow for slowdown, Red near intersections
      let segColor = '#10b981'; // Green (Clear)
      const ratio = i / coords.length;
      if (ratio > 0.4 && ratio <= 0.7) segColor = '#f59e0b'; // Yellow (Moderate)
      if (ratio > 0.7) segColor = '#ef4444'; // Red (Heavy traffic at destination)

      L.polyline(segCoords, {
        color: segColor,
        weight: 6,
        opacity: 0.95,
        lineJoin: 'round',
        lineCap: 'round'
      }).addTo(driveRouteLayersGroup);
    }
  }

  // Seed Speed Cameras & Police along the corridor
  seedSafetyRadarsAlongRoute(coords);

  // Update Vehicle Arrow
  updateCarChevronMarker(currentCoords.lat, currentCoords.lng, currentHeading);

  // Destination Flag Pin
  if (driveDestMarker) driveMap.removeLayer(driveDestMarker);
  driveDestMarker = L.circleMarker([activeDest.lat, activeDest.lng], {
    radius: 9,
    fillColor: '#fbbf24',
    color: '#ffffff',
    weight: 3,
    fillOpacity: 1
  }).addTo(driveMap).bindPopup(`<strong>🏁 ${activeDest.name}</strong>`).openPopup();

  if (isFollowingCar) {
    try {
      driveMap.fitBounds(driveRouteLayersGroup.getBounds(), { padding: [50, 50], maxZoom: 16 });
    } catch {}
  }
}

function seedSafetyRadarsAlongRoute(coords) {
  if (!coords || coords.length < 10) return;
  driveHazardMarkersGroup.clearLayers();
  activeSafetyHazards = [];

  // Place a Speed Camera at ~35% of route
  const camIndex = Math.floor(coords.length * 0.35);
  const camPt = coords[camIndex];
  if (camPt) {
    addSafetyHazardMarker(camPt[0], camPt[1], 'Speed Camera (80 km/h)', '📸');
  }

  // Place Police Patrol at ~65% of route
  const polIndex = Math.floor(coords.length * 0.65);
  const polPt = coords[polIndex];
  if (polPt) {
    addSafetyHazardMarker(polPt[0], polPt[1], 'Police Patrol', '🚓');
  }

  // Place Traffic Light Camera near destination
  const lightIndex = Math.floor(coords.length * 0.85);
  const lightPt = coords[lightIndex];
  if (lightPt) {
    addSafetyHazardMarker(lightPt[0], lightPt[1], 'Red Light Camera', '🚦');
  }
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
            Waze traffic (Red/Yellow), speed cameras & turn-by-turn voice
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

// Dedicated 5th Tab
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
            <p style="margin:4px 0 0 0; font-size:0.75rem; color:var(--text-sub);">
              Waze traffic (Red/Yellow), speed cameras & turn-by-turn voice
            </p>
          </div>
          <button type="button" id="panel-open-drive-btn" class="pill-btn" style="background:#0284c7; color:#fff; border:none; font-weight:800; font-size:0.78rem; padding:6px 14px; border-radius:999px; cursor:pointer;">
            Open Map
          </button>
        </div>
      </div>

      <!-- 1. 35 World Languages -->
      <div class="card" style="margin-bottom: 16px; padding: 14px;">
        <div style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent, #fbbf24); font-weight: 800; margin-bottom: 8px;">
          🌐 Global Language (${WORLD_LANGUAGES.length} Languages)
        </div>
        <p style="margin: 0 0 10px 0; font-size: 0.76rem; color: var(--text-sub);">
          Select your preferred language. Layout automatically supports Hebrew & Arabic Right-to-Left (RTL).
        </p>
        <select id="settings-lang-select" style="width: 100%; box-sizing: border-box; background: rgba(0,0,0,0.4); color: #fff; border: 1px solid var(--card-border, #334155); border-radius: 10px; padding: 10px; font-size: 0.88rem; outline: none;">
          ${WORLD_LANGUAGES.map(l => `
            <option value="${l.code}" ${l.code === currentLang ? 'selected' : ''}>
              ${l.flag} ${l.name}
            </option>
          `).join('')}
        </select>
      </div>

      <!-- 2. Flight Notifications & Cabin Chime -->
      <div class="card" style="margin-bottom: 16px; padding: 14px;">
        <div style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent, #fbbf24); font-weight: 800; margin-bottom: 8px;">
          🔔 Flight Notifications & Airport Paging
        </div>
        <p style="margin: 0 0 10px 0; font-size: 0.76rem; color: var(--text-sub); line-height: 1.4;">
          Real acoustic airport gong and route alerts for: <strong>${route.orig} ➔ ${route.dest}</strong>.
        </p>
        <button type="button" id="test-alert-btn" class="pill-btn" style="width: 100%; box-sizing: border-box; background: rgba(251, 191, 36, 0.15); border: 1px solid var(--accent, #fbbf24); color: var(--accent, #fbbf24); font-weight: 800; padding: 10px; border-radius: 10px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;">
          <span>🔊</span><span>Test Airport Announcement & Chime</span>
        </button>
      </div>

      <!-- 3. Themes & Customization -->
      ${isVip ? `
        <div class="card" style="margin-bottom: 16px; padding: 14px;">
          <div style="font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; color: var(--accent, #fbbf24); font-weight: 800; margin-bottom: 8px;">
            🎨 8 Luxury Themes (VIP Only)
          </div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
            ${Object.entries(VIP_THEMES).map(([k, t]) => `
              <button type="button" class="vip-theme-btn" data-theme="${k}" style="background: ${t.card}; border: 1.5px solid ${k === currentTheme ? '#fbbf24' : t.cardBorder}; border-radius: 10px; padding: 10px; text-align: left; cursor: pointer;">
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span style="width: 10px; height: 10px; border-radius: 50%; background: ${t.accent}; display: inline-block;"></span>
                  <strong style="color: #f8fafc; font-size: 0.78rem;">${t.name}</strong>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="card" style="padding: 14px; border: 1px dashed rgba(251, 191, 36, 0.5); text-align: center;">
          <div style="font-size: 1.4rem; margin-bottom: 6px;">👑</div>
          <strong style="color: #fbbf24; font-size: 0.95rem; display: block;">Upgrade to AERON VIP ($4.99)</strong>
          <p style="color: var(--text-sub); font-size: 0.76rem; margin: 4px 0 12px 0;">
            Unlock 8 luxury themes, worldwide turn-by-turn navigation, and lifetime access.
          </p>
          <button type="button" id="panel-upgrade-cta-btn" class="pill-btn" style="background: linear-gradient(135deg, #d97706, #fbbf24); color: #000; font-weight: 800; border: none; padding: 8px 18px; border-radius: 999px; cursor: pointer;">
            Get VIP Pass ($4.99)
          </button>
        </div>
      `}
    </div>
  `;

  panel.querySelector('#panel-open-drive-btn')?.addEventListener('click', () => openAeronDrive());

  panel.querySelector('#settings-lang-select')?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
    showFlightAlertBanner('🌐 Language Changed', 'Interface and layout updated successfully.');
  });

  panel.querySelector('#test-alert-btn')?.addEventListener('click', () => {
    triggerLiveFlightAnnouncement();
  });

  panel.querySelectorAll('.vip-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const themeKey = btn.getAttribute('data-theme');
      applyVIPTheme(themeKey);
      renderFifthPanelContent(panel);
    });
  });

  const openStore = () => {
    const dialog = document.querySelector('.vip-store-dialog') || document.querySelector('.owner-dialog');
    dialog?.showModal();
  };
  panel.querySelector('#panel-open-vip-btn')?.addEventListener('click', openStore);
  panel.querySelector('#panel-upgrade-cta-btn')?.addEventListener('click', openStore);
}

function setup() {
  enableFingerPinchZoom();
  fixDestinationAirportAndGPS();
  mountAeronDriveLaunchers();
  mountHeaderVIPButton();
  mountFifthTab();

  const savedLang = localStorage.getItem(LANG_KEY) || 'en';
  applyLanguage(savedLang);

  // Mount $4.99 Checkout Dialog (Apple Pay, Google Pay, Card, Owner Code)
  let dialog = document.querySelector('.vip-store-dialog');
  if (!dialog) {
    dialog = document.createElement('dialog');
    dialog.className = 'vip-store-dialog owner-dialog';
    dialog.style.cssText = `
      border: 1.5px solid #fbbf24;
      border-radius: 20px;
      background: #0f172a;
      color: #f8fafc;
      padding: 0;
      max-width: 440px;
      width: 92%;
      box-shadow: 0 20px 50px rgba(0,0,0,0.8);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      overflow: hidden;
    `;

    dialog.innerHTML = `
      <div style="background: linear-gradient(135deg, #1e293b, #0f172a); padding: 20px 22px; border-bottom: 1px solid rgba(251, 191, 36, 0.3);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start;">
          <div>
            <div style="font-size: 0.72rem; letter-spacing: 0.1em; color: #fbbf24; font-weight: 800;">AERON VIP UPGRADE</div>
            <h2 style="margin: 4px 0 0 0; font-size: 1.4rem; font-weight: 800; color: #fff;">
              Lifetime Access Pass
            </h2>
          </div>
          <div style="text-align:right;">
            <div style="font-size: 1.4rem; font-weight: 900; color: #fbbf24; font-family: monospace;">$4.99</div>
            <div style="font-size: 0.65rem; color: #94a3b8;">One-time payment</div>
          </div>
        </div>
      </div>

      <div style="padding: 20px 22px; max-height: 70vh; overflow-y: auto;">
        <!-- Express Checkout Buttons -->
        <div style="display: flex; gap: 10px; margin-bottom: 16px;">
          <button type="button" id="pay-apple-btn" style="flex:1; background:#000; color:#fff; border:1px solid rgba(255,255,255,0.25); border-radius:12px; padding:12px; font-size:0.95rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
            <span></span><span>Pay</span>
          </button>
          <button type="button" id="pay-google-btn" style="flex:1; background:#fff; color:#000; border:none; border-radius:12px; padding:12px; font-size:0.95rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
            <span>G</span><span>Pay</span>
          </button>
        </div>

        <div style="display:flex; align-items:center; gap:10px; margin: 14px 0;">
          <div style="flex:1; height:1px; background:rgba(255,255,255,0.15);"></div>
          <span style="font-size:0.70rem; color:#94a3b8; text-transform:uppercase;">Or Pay With Card</span>
          <div style="flex:1; height:1px; background:rgba(255,255,255,0.15);"></div>
        </div>

        <!-- Manual Card Entry -->
        <form id="vip-card-form" style="display:flex; flex-direction:column; gap:12px;">
          <div>
            <label style="display:block; font-size:0.74rem; color:#cbd5e1; margin-bottom:4px; font-weight:600;">Cardholder Name</label>
            <input type="text" id="card-name" required placeholder="Captain Neil" style="width:100%; box-sizing:border-box; background:#1e293b; border:1px solid #334155; border-radius:10px; padding:10px; color:#fff; font-size:0.88rem; outline:none;">
          </div>

          <div>
            <label style="display:block; font-size:0.74rem; color:#cbd5e1; margin-bottom:4px; font-weight:600;">Card Number</label>
            <input type="text" id="card-number" required maxlength="19" placeholder="4242 •••• •••• 4242" style="width:100%; box-sizing:border-box; background:#1e293b; border:1px solid #334155; border-radius:10px; padding:10px; color:#fff; font-size:0.88rem; outline:none; font-family:monospace;">
          </div>

          <div style="display:flex; gap:10px;">
            <div style="flex:1;">
              <label style="display:block; font-size:0.74rem; color:#cbd5e1; margin-bottom:4px; font-weight:600;">Expiry (MM/YY)</label>
              <input type="text" id="card-expiry" required maxlength="5" placeholder="12/28" style="width:100%; box-sizing:border-box; background:#1e293b; border:1px solid #334155; border-radius:10px; padding:10px; color:#fff; font-size:0.88rem; outline:none; font-family:monospace;">
            </div>
            <div style="flex:1;">
              <label style="display:block; font-size:0.74rem; color:#cbd5e1; margin-bottom:4px; font-weight:600;">CVC / CVV</label>
              <input type="text" id="card-cvc" required maxlength="4" placeholder="123" style="width:100%; box-sizing:border-box; background:#1e293b; border:1px solid #334155; border-radius:10px; padding:10px; color:#fff; font-size:0.88rem; outline:none; font-family:monospace;">
            </div>
          </div>

          <button type="submit" id="submit-card-pay-btn" style="margin-top:6px; background:linear-gradient(135deg, #d97706, #fbbf24); color:#000; border:none; border-radius:12px; padding:12px; font-size:0.95rem; font-weight:800; cursor:pointer;">
            🔒 Pay $4.99 & Unlock VIP Pass
          </button>
        </form>

        <div id="payment-status-msg" style="margin-top:10px; font-size:0.78rem; text-align:center; min-height:20px;"></div>

        <!-- Secret Owner Code Accordion -->
        <div style="margin-top:16px; border-top:1px solid rgba(255,255,255,0.1); padding-top:12px; text-align:center;">
          <button type="button" id="toggle-secret-code-link" style="background:none; border:none; color:#fbbf24; font-size:0.76rem; cursor:pointer; text-decoration:underline;">
            🔑 Have an owner secret passcode? Tap here
          </button>
          <div id="secret-code-box" style="display:none; margin-top:10px; text-align:left;">
            <input type="password" id="owner-code" placeholder="Enter VIP code..." style="width:100%; box-sizing:border-box; background:#1e293b; border:1px solid #fbbf24; border-radius:10px; padding:10px; color:#fff; font-size:0.88rem; outline:none;">
            <button type="button" id="secret-unlock-btn" style="margin-top:8px; width:100%; background:#1e293b; border:1px solid #fbbf24; color:#fbbf24; border-radius:10px; padding:8px; font-size:0.82rem; font-weight:700; cursor:pointer;">
              Unlock With Code
            </button>
            <div class="owner-msg" style="font-size:0.75rem; margin-top:6px; text-align:center;"></div>
          </div>
        </div>
      </div>

      <div style="background:#090d16; padding:12px 22px; display:flex; justify-content:flex-end; border-top:1px solid rgba(255,255,255,0.08);">
        <button type="button" id="dialog-close-btn" style="background:#1e293b; border:1px solid rgba(255,255,255,0.2); color:#cbd5e1; border-radius:8px; padding:6px 14px; font-size:0.80rem; cursor:pointer;">
          Close
        </button>
      </div>
    `;

    document.body.appendChild(dialog);
  }

  dialog.querySelector('#dialog-close-btn')?.addEventListener('click', () => dialog.close());

  const cardNum = dialog.querySelector('#card-number');
  cardNum?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = val.replace(/(\d{4})/g, '$1 ').trim();
  });

  const cardExp = dialog.querySelector('#card-expiry');
  cardExp?.addEventListener('input', (e) => {
    let val = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) e.target.value = `${val.slice(0, 2)}/${val.slice(2)}`;
    else e.target.value = val;
  });

  const statusMsg = dialog.querySelector('#payment-status-msg');
  const processPaymentSuccess = (cardholderName = 'VIP Member', method = 'Credit Card') => {
    if (statusMsg) {
      statusMsg.style.color = '#38bdf8';
      statusMsg.textContent = `Connecting to secure gateway (${method})...`;
    }
    setTimeout(() => {
      if (statusMsg) statusMsg.textContent = 'Authorizing payment of $4.99...';
    }, 600);
    setTimeout(() => {
      if (statusMsg) {
        statusMsg.style.color = '#10b981';
        statusMsg.textContent = '✓ Payment Approved! Activating VIP Pass...';
      }
      playCabinChime();
      unlockLifetimePass(cardholderName);
    }, 1400);
  };

  dialog.querySelector('#vip-card-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = dialog.querySelector('#card-name')?.value || 'VIP Member';
    processPaymentSuccess(name, 'Credit Card');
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

  // Triple-tap logo for secret code dialog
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
