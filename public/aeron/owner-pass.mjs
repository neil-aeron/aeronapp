// AERON VIP OWNER PASS, WORLDWIDE DRIVE & FLIGHT DECK RADAR ENGINE
// Master Owner Code: aeron2026 (stored as SHA-256 hash)

export const OWNER_PASS_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_PASS_STORAGE_KEY = 'aeron_owner_pass_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const NOTIF_PREF_KEY = 'aeron_notif_enabled_v1';
export const DEST_CHOSEN_KEY = 'aeron_dest_chosen_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const LANG_KEY = 'aeron_lang_v1';
export const LAST_DRIVE_DEST_KEY = 'aeron_last_drive_dest_v1';

export async function sha256(str) {
  const buf = new TextEncoder().encode(String(str || '').trim().toLowerCase());
  const hashBuf = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function isOwnerCode(rawCode) {
  if (!rawCode) return false;
  const hash = await sha256(rawCode);
  if (hash === OWNER_PASS_HASH) return true;
  try {
    const issued = JSON.parse(localStorage.getItem(ISSUED_CODES_KEY) || '[]');
    return issued.includes(String(rawCode).trim().toUpperCase());
  } catch {
    return false;
  }
}

export function hasOwnerPass(storage = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  try {
    if (!storage) return false;
    const item = storage.getItem(OWNER_PASS_STORAGE_KEY);
    return Boolean(item && JSON.parse(item)?.lifetime === true);
  } catch {
    return false;
  }
}

export function grantOwnerPass() {
  localStorage.setItem(OWNER_PASS_STORAGE_KEY, JSON.stringify({
    lifetime: true,
    tier: 'Owner VIP Pass',
    grantedAt: new Date().toISOString()
  }));
  localStorage.setItem(VIP_THEME_KEY, 'gold');
  applyOwnerStateToUI();
}

// 8 EXCLUSIVE VIP THEMES
export const VIP_THEMES = {
  gold: { name: 'Rich Gold (VIP)', bg: '#140f02', fg: '#fef08a', card: '#241a04', border: '#ca8a04', accent: '#eab308' },
  obsidian: { name: 'Obsidian Jet', bg: '#050505', fg: '#f4f4f5', card: '#121212', border: '#27272a', accent: '#38bdf8' },
  blue: { name: 'AERON Blue', bg: '#020617', fg: '#e0f2fe', card: '#0f172a', border: '#0284c7', accent: '#38bdf8' },
  emerald: { name: 'Emerald First Class', bg: '#021a0c', fg: '#dcfce7', card: '#052e16', border: '#15803d', accent: '#22c55e' },
  purple: { name: 'Royal Midnight', bg: '#130424', fg: '#fae8ff', card: '#260847', border: '#7e22ce', accent: '#a855f7' },
  crimson: { name: 'First Class Crimson', bg: '#1a0307', fg: '#ffe4e6', card: '#330811', border: '#be123c', accent: '#f43f5e' },
  rose: { name: 'Rose Gold VIP', bg: '#1a080d', fg: '#fce7f3', card: '#311019', border: '#be185d', accent: '#ec4899' },
  titanium: { name: 'Titanium Silver', bg: '#0f172a', fg: '#f8fafc', card: '#1e293b', border: '#475569', accent: '#94a3b8' }
};

export function applyVIPTheme(themeKey) {
  const theme = VIP_THEMES[themeKey] || VIP_THEMES.gold;
  const root = document.documentElement;

  root.style.setProperty('--bg-primary', theme.bg);
  root.style.setProperty('--bg-card', theme.card);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--text-main', theme.fg);

  document.body.style.backgroundColor = theme.bg;
  document.body.style.color = theme.fg;

  const shell = document.querySelector('.app-shell');
  if (shell) shell.style.backgroundColor = theme.bg;

  document.querySelectorAll('.card').forEach(c => {
    c.style.backgroundColor = theme.card;
    c.style.borderColor = theme.border;
  });

  const dock = document.querySelector('.tab-dock');
  if (dock) {
    dock.style.backgroundColor = theme.card;
    dock.style.borderColor = theme.border;
  }

  localStorage.setItem(VIP_THEME_KEY, themeKey);
}

// 35 WORLD LANGUAGES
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
  { code: 'tl', name: 'Filipino', flag: '🇵🇭', dir: 'ltr' },
  { code: 'fa', name: 'فارسی', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰', dir: 'rtl' },
  { code: 'sw', name: 'Kiswahili', flag: '🇰🇪', dir: 'ltr' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', destinationPrompt: '✈️ Choose Destination Airport...' },
  he: { flight: 'טיסה', clocks: 'שעונים', checklist: 'צ׳קליסט', cockpit: 'תא טייס', settings: 'הגדרות', destinationPrompt: '✈️ בחר שדה תעופה יעד...' },
  ar: { flight: 'رحلة', clocks: 'ساعات', checklist: 'قائمة', cockpit: 'قمرة القيادة', settings: 'إعدادات', destinationPrompt: '✈️ اختر مطار الوجهة...' }
};

export function applyLanguage(langCode) {
  const lang = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
  const t = TRANSLATIONS[langCode] || TRANSLATIONS.en;

  document.documentElement.setAttribute('lang', lang.code);
  document.documentElement.setAttribute('dir', lang.dir);
  localStorage.setItem(LANG_KEY, lang.code);

  const tabFlight = document.querySelector('[data-tab="flight"]');
  if (tabFlight) tabFlight.textContent = t.flight;
  const tabClocks = document.querySelector('[data-tab="clocks"]');
  if (tabClocks) tabClocks.textContent = t.clocks;
  const tabChecklist = document.querySelector('[data-tab="checklist"]');
  if (tabChecklist) tabChecklist.textContent = t.checklist;
  const tabCockpit = document.querySelector('[data-tab="cockpit"]');
  if (tabCockpit) tabCockpit.textContent = t.cockpit;
  const tab5 = document.getElementById('aeron-5th-tab-btn');
  if (tab5) tab5.textContent = hasOwnerPass() ? '👑 VIP' : t.settings;

  const destInp = document.getElementById('f-dest');
  if (destInp && (!destInp.value || destInp.value === 'AUH')) {
    destInp.placeholder = t.destinationPrompt;
  }
}

export function playCabinChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.frequency.setValueAtTime(587.33, now);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.6);

    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.frequency.setValueAtTime(880.00, now + 0.35);
    gain2.gain.setValueAtTime(0.18, now + 0.35);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.35);
    osc2.stop(now + 1.1);
  } catch {}
}

export function showFlightAlertBanner(title, message) {
  let banner = document.getElementById('aeron-flight-alert');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'aeron-flight-alert';
    banner.style.cssText = `
      position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
      width: 90%; max-width: 420px; z-index: 10000;
      background: rgba(18, 14, 2, 0.96); border: 2px solid #ca8a04;
      border-radius: 14px; padding: 12px 16px; color: #fff;
      box-shadow: 0 10px 35px rgba(0,0,0,0.85); font-family: system-ui, sans-serif;
      display: flex; gap: 12px; align-items: center; transition: opacity 0.3s ease;
    `;
    document.body.appendChild(banner);
  }

  banner.innerHTML = `
    <div style="font-size: 1.6rem;">🔔</div>
    <div style="flex: 1;">
      <div style="font-weight: 800; color: #fde047; font-size: 0.88rem;">${title}</div>
      <div style="font-size: 0.78rem; color: #cbd5e1; margin-top: 2px;">${message}</div>
    </div>
    <button type="button" style="background: none; border: none; color: #94a3b8; font-size: 1.1rem; cursor: pointer;" onclick="this.parentElement.style.display='none'">✕</button>
  `;
  banner.style.display = 'flex';
  banner.style.opacity = '1';

  setTimeout(() => {
    if (banner) banner.style.display = 'none';
  }, 7000);
}

export function getCurrentFlightRoute() {
  const orig = document.getElementById('view-orig')?.textContent?.trim() || 'TLV';
  const dest = document.getElementById('view-dest')?.textContent?.trim() || 'AUH';
  const num = document.getElementById('badge-flight')?.textContent?.split('•')[0]?.trim() || 'EY 1';
  return { orig, dest, num };
}

export function enableFingerPinchZoom() {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
  }
}

export function fixDestinationAirportAndGPS() {
  const dest = document.getElementById('f-dest');
  const viewDest = document.getElementById('view-dest');
  const viewDestName = document.getElementById('view-dest-name');
  const userChosen = localStorage.getItem(DEST_CHOSEN_KEY);

  if (dest && !userChosen && dest.value === 'AUH') {
    dest.value = '';
    dest.placeholder = 'Choose Destination (IATA)...';
    if (viewDest) viewDest.textContent = '---';
    if (viewDestName) viewDestName.textContent = 'Tap to Choose Destination';
  }

  if (dest) {
    dest.addEventListener('change', () => {
      if (dest.value.trim()) {
        localStorage.setItem(DEST_CHOSEN_KEY, dest.value.trim().toUpperCase());
      }
    });
  }

  const gpsBtn = document.getElementById('detect-gps-btn');
  if (gpsBtn && !userChosen && !localStorage.getItem('aeron_gps_init_done')) {
    localStorage.setItem('aeron_gps_init_done', '1');
    setTimeout(() => {
      try { gpsBtn.click(); } catch {}
    }, 1200);
  }
}

// POPULAR HUBS WITH PARKING
export const POPULAR_VENUES_WITH_PARKING = [
  { name: 'Ferrari World Abu Dhabi', query: 'Ferrari World Yas Island Abu Dhabi', lat: 24.4837, lng: 54.6074, parking: { name: 'Ferrari World Official Parking', lat: 24.4842, lng: 54.6086 } },
  { name: 'Yas Mall Abu Dhabi', query: 'Yas Mall Abu Dhabi', lat: 24.4880, lng: 54.6080, parking: { name: 'Yas Mall Grand Parking (P1-P4)', lat: 24.4891, lng: 54.6092 } },
  { name: 'Sheikh Zayed Grand Mosque', query: 'Sheikh Zayed Grand Mosque Abu Dhabi', lat: 24.4128, lng: 54.4750, parking: { name: 'Grand Mosque Visitor Parking (North/South)', lat: 24.4140, lng: 54.4735 } },
  { name: 'Louvre Abu Dhabi', query: 'Louvre Abu Dhabi Saadiyat', lat: 24.5337, lng: 54.3983, parking: { name: 'Louvre Visitor Parking', lat: 24.5325, lng: 54.3970 } },
  { name: 'Dubai Mall & Burj Khalifa', query: 'The Dubai Mall Downtown Dubai', lat: 25.1972, lng: 55.2744, parking: { name: 'Dubai Mall Grand Parking / Cinema Parking', lat: 25.1985, lng: 55.2785 } },
  { name: 'Abu Dhabi Int. Airport (AUH)', query: 'Zayed International Airport Abu Dhabi', lat: 24.4430, lng: 54.6490, parking: { name: 'AUH Short & Long Term Parking', lat: 24.4445, lng: 54.6475 } },
  { name: 'Tel Aviv Ben Gurion (TLV)', query: 'Ben Gurion Airport Tel Aviv', lat: 32.0055, lng: 34.8854, parking: { name: 'Terminal 3 Multi-Storey Parking', lat: 32.0012, lng: 34.8715 } }
];

export function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function calculateBearing(lat1, lon1, lat2, lon2) {
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

export async function ensureLeaflet() {
  if (typeof window.L !== 'undefined') return window.L;

  if (!document.getElementById('aeron-leaflet-css')) {
    const css = document.createElement('link');
    css.id = 'aeron-leaflet-css';
    css.rel = 'stylesheet';
    css.href = './vendor/leaflet.css';
    document.head.appendChild(css);
  }

  return new Promise((resolve) => {
    if (document.getElementById('aeron-leaflet-js')) {
      const check = setInterval(() => {
        if (typeof window.L !== 'undefined') {
          clearInterval(check);
          resolve(window.L);
        }
      }, 50);
      return;
    }

    const script = document.createElement('script');
    script.id = 'aeron-leaflet-js';
    script.src = './vendor/leaflet.js';
    script.onload = () => resolve(window.L);
    document.head.appendChild(script);
  });
}

export async function searchWorldwidePlaces(query, nearLat = null, nearLng = null) {
  if (!query || !query.trim()) return [];
  const q = query.trim();

  const venue = POPULAR_VENUES_WITH_PARKING.find(v => v.name.toLowerCase().includes(q.toLowerCase()));
  if (venue) {
    return [{
      name: venue.name,
      lat: venue.lat,
      lng: venue.lng,
      label: venue.name,
      parking: venue.parking
    }];
  }

  try {
    let url = `https://nominatim.openstreetmap.org/search?format=json&limit=6&q=${encodeURIComponent(q)}`;
    if (nearLat && nearLng) {
      url += `&viewbox=${nearLng - 0.4},${nearLat + 0.4},${nearLng + 0.4},${nearLat - 0.4}`;
    }
    const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
    if (!res.ok) throw new Error('Search failed');
    const data = await res.json();
    return data.map(item => ({
      name: item.name || item.display_name.split(',')[0],
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      label: item.display_name,
      parking: null
    }));
  } catch {
    return POPULAR_VENUES_WITH_PARKING.map(v => ({
      name: v.name, lat: v.lat, lng: v.lng, label: v.name, parking: v.parking
    }));
  }
}

export async function calculateRoadRoute(start, dest) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Route failed');
    const data = await res.json();
    if (!data.routes || data.routes.length === 0) throw new Error('No route found');

    const fastest = data.routes.reduce((best, r) => (!best || r.duration < best.duration ? r : best), null);
    const distKm = (fastest.distance / 1000).toFixed(1);
    const durationMins = Math.round(fastest.duration / 60);

    const etaDate = new Date(Date.now() + fastest.duration * 1000);
    const etaStr = etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let stepText = `Head towards ${dest.name || 'destination'}`;
    let turnIcon = '⬆️';
    if (fastest.legs?.[0]?.steps?.length > 0) {
      const step = fastest.legs[0].steps[0];
      const mMod = step.maneuver?.modifier || '';
      if (mMod.includes('right')) turnIcon = '↱';
      else if (mMod.includes('left')) turnIcon = '↰';
      else if (step.maneuver?.type?.includes('roundabout')) turnIcon = '🔄';

      const road = step.name ? ` onto ${step.name}` : '';
      stepText = `In ${Math.round(step.distance)}m, continue${road}`;
    }

    return {
      success: true,
      distKm,
      durationMins,
      etaStr,
      stepText,
      turnIcon,
      coords: fastest.geometry.coordinates.map(c => [c[1], c[0]])
    };
  } catch {
    const dist = calculateHaversineDistance(start.lat, start.lng, dest.lat, dest.lng).toFixed(1);
    const mins = Math.max(1, Math.round(dist * 1.15));
    const now = new Date();
    now.setMinutes(now.getMinutes() + mins);
    return {
      success: false,
      distKm: dist,
      durationMins: mins,
      etaStr: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      stepText: `Drive towards ${dest.name || 'destination'}`,
      turnIcon: '⬆️',
      coords: [[start.lat, start.lng], [dest.lat, dest.lng]]
    };
  }
}

// DRIVE NAVIGATION ENGINE STATE
let driveMap = null;
let driveRouteLayers = [];
let driveCarChevron = null;
let currentCoords = { lat: 24.4539, lng: 54.3773 };
let activeDest = POPULAR_VENUES_WITH_PARKING[0];
let activeParking = POPULAR_VENUES_WITH_PARKING[0].parking;
let currentHeading = 0;
let isHeadingUpMode = false;
let isNavigating = false;
let gpsWatchId = null;
let lastGpsPos = null;

export function mountAeronDriveLaunchers() {
  const existing = document.getElementById('aeron-drive-modal');
  if (existing) return;

  const header = document.querySelector('header.app-header .header-actions');
  if (header && !document.getElementById('hdr-drive-btn')) {
    const btn = document.createElement('button');
    btn.id = 'hdr-drive-btn';
    btn.className = 'pill-btn';
    btn.style.cssText = 'background: linear-gradient(135deg, #22c55e, #15803d); color:#fff; font-weight:700; border:none; box-shadow:0 2px 10px rgba(34,197,94,0.4);';
    btn.innerHTML = '🚗 Drive';
    btn.addEventListener('click', () => openAeronDrive());
    header.prepend(btn);
  }

  const flightCard = document.querySelector('#tab-flight .card .flight-actions-row');
  if (flightCard && !document.getElementById('card-drive-btn')) {
    const btn2 = document.createElement('button');
    btn2.id = 'card-drive-btn';
    btn2.className = 'pill-btn';
    btn2.style.cssText = 'background: linear-gradient(135deg, #15803d, #052e16); border-color:#22c55e; color:#4ade80; font-weight:700;';
    btn2.innerHTML = '🚗 Airport Drive & Parking';
    btn2.addEventListener('click', () => openAeronDrive());
    flightCard.prepend(btn2);
  }
}

export async function openAeronDrive() {
  let modal = document.getElementById('aeron-drive-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'aeron-drive-modal';
    modal.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: #020617; display: flex; flex-direction: column;
      font-family: system-ui, sans-serif; color: #fff;
    `;
    modal.innerHTML = `
      <div style="background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(10px); border-bottom: 1px solid #1e293b; padding: 12px 16px; display: flex; align-items: center; gap: 10px; z-index: 1000;">
        <button type="button" id="drive-close-btn" style="background: #1e293b; border: 1px solid #334155; color: #fff; width: 36px; height: 36px; border-radius: 50%; font-size: 1.1rem; cursor: pointer;">✕</button>
        <div style="flex: 1; position: relative;">
          <input type="text" id="drive-search-input" placeholder="Search destination (Ferrari World, Yas Mall, AUH...)" style="width: 100%; box-sizing: border-box; background: #0f172a; border: 1.5px solid #0284c7; border-radius: 12px; padding: 10px 14px; color: #fff; font-size: 0.92rem; outline: none;" />
          <div id="drive-search-results" style="display: none; position: absolute; top: 105%; left: 0; right: 0; background: #0f172a; border: 1px solid #334155; border-radius: 12px; max-height: 240px; overflow-y: auto; z-index: 1001; box-shadow: 0 10px 30px rgba(0,0,0,0.85);"></div>
        </div>
        <button type="button" id="drive-heading-toggle" style="background: #1e293b; border: 1px solid #334155; color: #38bdf8; width: 38px; height: 38px; border-radius: 10px; font-size: 1.1rem; cursor: pointer;" title="Toggle Camera Heading / North-Up">🧭</button>
        <button type="button" id="drive-recenter-btn" style="background: #1e293b; border: 1px solid #334155; color: #22c55e; width: 38px; height: 38px; border-radius: 10px; font-size: 1.1rem; cursor: pointer;" title="Recenter on My Car">🎯</button>
      </div>

      <div id="drive-instruction-banner" style="background: linear-gradient(135deg, #0284c7, #0369a1); padding: 10px 16px; display: flex; align-items: center; gap: 14px; box-shadow: 0 4px 20px rgba(0,0,0,0.5); z-index: 1000;">
        <div id="drive-turn-icon" style="font-size: 1.8rem; font-weight: 800; min-width: 32px; text-align: center;">⬆️</div>
        <div style="flex: 1;">
          <div id="drive-instruction-text" style="font-size: 0.95rem; font-weight: 800; color: #fff;">Calculating route...</div>
          <div id="drive-sub-instruction" style="font-size: 0.75rem; color: #e0f2fe; opacity: 0.9;">Fastest route selected</div>
        </div>
        <div id="drive-speedometer" style="background: rgba(0,0,0,0.45); border: 1.5px solid #38bdf8; border-radius: 10px; padding: 4px 10px; text-align: center; min-width: 58px;">
          <div id="speed-value" style="font-size: 1.1rem; font-weight: 900; color: #38bdf8; font-family: monospace;">0</div>
          <div style="font-size: 0.6rem; color: #94a3b8; font-weight: 700;">KM/H</div>
        </div>
      </div>

      <div id="drive-quick-chips" style="background: #0b1120; padding: 8px 12px; display: flex; gap: 8px; overflow-x: auto; white-space: nowrap; z-index: 1000; border-bottom: 1px solid #1e293b;">
        <button type="button" class="drive-chip" data-preset="ferrari" style="background: #1e293b; border: 1px solid #ca8a04; color: #fde047; padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; cursor: pointer;">🏎️ Ferrari World</button>
        <button type="button" class="drive-chip" data-preset="yas" style="background: #1e293b; border: 1px solid #334155; color: #cbd5e1; padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600; cursor: pointer;">🛍️ Yas Mall</button>
        <button type="button" class="drive-chip" data-preset="mosque" style="background: #1e293b; border: 1px solid #334155; color: #cbd5e1; padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600; cursor: pointer;">🕌 Grand Mosque</button>
        <button type="button" class="drive-chip" data-preset="louvre" style="background: #1e293b; border: 1px solid #334155; color: #cbd5e1; padding: 5px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 600; cursor: pointer;">🏛️ Louvre AD</button>
        <button type="button" id="drive-parking-chip" style="background: linear-gradient(135deg, #1d4ed8, #1e40af); border: 1px solid #60a5fa; color: #fff; padding: 5px 14px; border-radius: 999px; font-size: 0.78rem; font-weight: 800; cursor: pointer;">🅿️ Route to Parking Spot</button>
      </div>

      <div id="aeron-drive-map-leaflet" style="flex: 1; width: 100%; position: relative; background: #020617;"></div>

      <div style="background: rgba(15, 23, 42, 0.96); border-top: 1px solid #1e293b; padding: 12px 18px; display: flex; align-items: center; justify-content: space-between; z-index: 1000;">
        <div>
          <div style="display: flex; align-items: baseline; gap: 8px;">
            <span id="drive-hud-eta" style="font-size: 1.4rem; font-weight: 900; color: #22c55e;">--:--</span>
            <span style="font-size: 0.8rem; color: #94a3b8; font-weight: 600;">ETA</span>
          </div>
          <div style="font-size: 0.8rem; color: #cbd5e1; margin-top: 2px;">
            <span id="drive-hud-duration">-- min</span> • <span id="drive-hud-dist">-- km</span>
          </div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button type="button" id="drive-start-toggle-btn" style="background: linear-gradient(135deg, #22c55e, #16a34a); color: #000; border: none; padding: 11px 22px; border-radius: 12px; font-weight: 800; font-size: 0.95rem; cursor: pointer; box-shadow: 0 4px 15px rgba(34,197,94,0.45);">
            ▶ Start Drive
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#drive-close-btn').addEventListener('click', () => {
      modal.style.display = 'none';
      stopGpsWatch();
    });

    const searchInp = modal.querySelector('#drive-search-input');
    const resultsBox = modal.querySelector('#drive-search-results');
    let searchDebounce = null;

    searchInp.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      const q = searchInp.value.trim();
      if (!q) {
        resultsBox.style.display = 'none';
        return;
      }
      searchDebounce = setTimeout(async () => {
        const places = await searchWorldwidePlaces(q, currentCoords.lat, currentCoords.lng);
        if (places.length === 0) {
          resultsBox.innerHTML = '<div style="padding: 12px; color: #94a3b8; font-size: 0.82rem;">No matching locations found.</div>';
        } else {
          resultsBox.innerHTML = places.map((p, idx) => `
            <div class="drive-search-item" data-idx="${idx}" style="padding: 10px 14px; border-bottom: 1px solid #1e293b; cursor: pointer;">
              <div style="font-weight: 700; color: #f8fafc; font-size: 0.88rem;">📍 ${p.name}</div>
              <div style="font-size: 0.72rem; color: #94a3b8; margin-top: 2px;">${p.label}</div>
            </div>
          `).join('');

          resultsBox.querySelectorAll('.drive-search-item').forEach(el => {
            el.addEventListener('click', () => {
              const idx = el.getAttribute('data-idx');
              const chosen = places[idx];
              activeDest = chosen;
              activeParking = chosen.parking;
              resultsBox.style.display = 'none';
              searchInp.value = chosen.name;
              updateRouteAndDriveHUD();
            });
          });
        }
        resultsBox.style.display = 'block';
      }, 350);
    });

    modal.querySelectorAll('.drive-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const presetKey = chip.getAttribute('data-preset');
        const match = POPULAR_VENUES_WITH_PARKING.find(v => v.name.toLowerCase().includes(presetKey));
        if (match) {
          activeDest = match;
          activeParking = match.parking;
          searchInp.value = match.name;
          updateRouteAndDriveHUD();
        }
      });
    });

    modal.querySelector('#drive-parking-chip').addEventListener('click', () => {
      if (activeParking) {
        activeDest = activeParking;
        searchInp.value = `🅿️ ${activeParking.name}`;
        showFlightAlertBanner('🅿️ Parking Navigation', `Routing directly to official parking at ${activeParking.name}`);
        updateRouteAndDriveHUD();
      } else {
        showFlightAlertBanner('🅿️ Search Parking', 'Finding closest parking space near destination...');
        searchWorldwidePlaces(`parking ${activeDest.name}`, activeDest.lat, activeDest.lng).then(places => {
          if (places.length > 0) {
            activeDest = places[0];
            searchInp.value = `🅿️ ${places[0].name}`;
            updateRouteAndDriveHUD();
          }
        });
      }
    });

    modal.querySelector('#drive-heading-toggle').addEventListener('click', () => {
      isHeadingUpMode = !isHeadingUpMode;
      const btn = modal.querySelector('#drive-heading-toggle');
      btn.style.color = isHeadingUpMode ? '#22c55e' : '#38bdf8';
      showFlightAlertBanner('🧭 Camera Mode', isHeadingUpMode ? 'Heading-Up: Camera rotates with car' : 'North-Up: Fixed camera');
    });

    modal.querySelector('#drive-recenter-btn').addEventListener('click', () => {
      if (driveMap && currentCoords) {
        driveMap.setView([currentCoords.lat, currentCoords.lng], 16);
      }
    });

    const startBtn = modal.querySelector('#drive-start-toggle-btn');
    startBtn.addEventListener('click', () => {
      isNavigating = !isNavigating;
      if (isNavigating) {
        startBtn.innerHTML = '⏹ Stop Drive';
        startBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
        startBtn.style.color = '#fff';
        playCabinChime();
        showFlightAlertBanner('🚗 Navigation Active', `En route to ${activeDest.name}. Safe travels!`);
        startGpsWatch();
      } else {
        startBtn.innerHTML = '▶ Start Drive';
        startBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        startBtn.style.color = '#000';
        showFlightAlertBanner('⏹ Navigation Paused', 'Drive navigation paused.');
        stopGpsWatch();
      }
    });
  }

  modal.style.display = 'flex';

  await ensureLeaflet();
  initDriveLeafletMap();
  startGpsWatch();
}

export function initDriveLeafletMap() {
  if (driveMap) {
    try { driveMap.invalidateSize(); } catch {}
    return;
  }

  const mapEl = document.getElementById('aeron-drive-map-leaflet');
  if (!mapEl || typeof window.L === 'undefined') return;

  driveMap = window.L.map('aeron-drive-map-leaflet', {
    zoomControl: false,
    attributionControl: false
  }).setView([currentCoords.lat, currentCoords.lng], 14);

  window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 19
  }).addTo(driveMap);

  const carIcon = window.L.divIcon({
    className: 'aeron-car-marker',
    html: `
      <div id="aeron-car-chevron" style="
        width: 32px; height: 32px; border-radius: 50%; background: #0284c7;
        border: 2px solid #fff; box-shadow: 0 0 15px rgba(2,132,199,0.8);
        display: flex; align-items: center; justify-content: center;
        font-size: 1.1rem; transform: rotate(${currentHeading}deg); transition: transform 0.3s ease;
      ">🚗</div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });

  driveCarChevron = window.L.marker([currentCoords.lat, currentCoords.lng], { icon: carIcon }).addTo(driveMap);

  updateRouteAndDriveHUD();
}

export async function updateRouteAndDriveHUD() {
  if (!driveMap || typeof window.L === 'undefined') return;

  driveRouteLayers.forEach(l => {
    try { driveMap.removeLayer(l); } catch {}
  });
  driveRouteLayers = [];

  const routeData = await calculateRoadRoute(currentCoords, activeDest);

  const polyline = window.L.polyline(routeData.coords, {
    color: '#0284c7',
    weight: 5,
    opacity: 0.9,
    lineJoin: 'round'
  }).addTo(driveMap);
  driveRouteLayers.push(polyline);

  const destIcon = window.L.divIcon({
    className: 'aeron-dest-marker',
    html: `<div style="background: #ef4444; color: #fff; padding: 4px 8px; border-radius: 8px; font-weight: 800; font-size: 0.75rem; border: 1.5px solid #fff; box-shadow: 0 2px 10px rgba(0,0,0,0.5);">📍 ${activeDest.name.slice(0, 18)}</div>`,
    iconSize: [80, 24]
  });
  const destMarker = window.L.marker([activeDest.lat, activeDest.lng], { icon: destIcon }).addTo(driveMap);
  driveRouteLayers.push(destMarker);

  driveMap.fitBounds(polyline.getBounds(), { padding: [40, 40] });

  const bannerText = document.getElementById('drive-instruction-text');
  if (bannerText) bannerText.textContent = routeData.stepText;
  const turnIco = document.getElementById('drive-turn-icon');
  if (turnIco) turnIco.textContent = routeData.turnIcon;

  const hudEta = document.getElementById('drive-hud-eta');
  if (hudEta) hudEta.textContent = routeData.etaStr;
  const hudDur = document.getElementById('drive-hud-duration');
  if (hudDur) hudDur.textContent = `${routeData.durationMins} min`;
  const hudDist = document.getElementById('drive-hud-dist');
  if (hudDist) hudDist.textContent = `${routeData.distKm} km`;
}

export function startGpsWatch() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) return;
  if (gpsWatchId) return;

  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const speedKmh = pos.coords.speed !== null && !isNaN(pos.coords.speed) ? Math.round(pos.coords.speed * 3.6) : 0;

      if (lastGpsPos) {
        currentHeading = Math.round(calculateBearing(lastGpsPos.lat, lastGpsPos.lng, lat, lng));
      } else if (pos.coords.heading !== null && !isNaN(pos.coords.heading)) {
        currentHeading = Math.round(pos.coords.heading);
      }

      lastGpsPos = { lat, lng };
      currentCoords = { lat, lng };

      const spdEl = document.getElementById('speed-value');
      if (spdEl) spdEl.textContent = String(Math.max(0, speedKmh));

      if (driveCarChevron && driveMap) {
        driveCarChevron.setLatLng([lat, lng]);
        const chevronEl = document.getElementById('aeron-car-chevron');
        if (chevronEl) chevronEl.style.transform = `rotate(${currentHeading}deg)`;

        if (isNavigating) {
          driveMap.setView([lat, lng], 17);
        }
      }
    },
    () => {},
    { enableHighAccuracy: true, maximumAge: 1000, timeout: 5000 }
  );
}

export function stopGpsWatch() {
  if (gpsWatchId) {
    navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
  }
}

export function mountFifthTab() {
  const dock = document.querySelector('.tab-dock');
  if (!dock) return;

  dock.style.gridTemplateColumns = 'repeat(5, 1fr)';

  if (!document.getElementById('aeron-5th-tab-btn')) {
    const btn = document.createElement('button');
    btn.id = 'aeron-5th-tab-btn';
    btn.className = 'tab-btn';
    btn.setAttribute('data-tab', 'vip-settings');
    btn.innerHTML = hasOwnerPass() ? '👑 VIP' : '⚙️ Settings';

    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      const p = document.getElementById('tab-vip-settings');
      if (p) p.classList.add('active');
    });

    dock.appendChild(btn);
  }

  const shell = document.querySelector('.app-shell');
  if (shell && !document.getElementById('tab-vip-settings')) {
    const panel = document.createElement('main');
    panel.id = 'tab-vip-settings';
    panel.className = 'tab-panel';
    renderFifthPanelContent(panel);
    shell.insertBefore(panel, dock);
  }

  document.querySelectorAll('.tab-btn:not(#aeron-5th-tab-btn)').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = document.getElementById('tab-vip-settings');
      if (p) p.classList.remove('active');
      const b = document.getElementById('aeron-5th-tab-btn');
      if (b) b.classList.remove('active');
    });
  });
}

export function renderFifthPanelContent(panel) {
  const isVIP = hasOwnerPass();
  const currentLang = localStorage.getItem(LANG_KEY) || 'en';

  panel.innerHTML = `
    <div class="welcome-banner" style="border: 1px solid #ca8a04; background: radial-gradient(circle at top right, rgba(202, 138, 4, 0.2), transparent);">
      <div>
        <div class="welcome-title" style="color:#fde047;">${isVIP ? '👑 AERON VIP & Settings' : '⚙️ AERON Settings'}</div>
        <div class="welcome-sub">${isVIP ? 'Lifetime Owner Access Verified' : 'Personalize your aviation flight deck'}</div>
      </div>
      <span style="font-size:0.75rem; background:#241a04; border:1px solid #ca8a04; color:#fde047; padding:4px 10px; border-radius:999px; font-weight:700;">
        ${isVIP ? 'LIFETIME' : 'STANDARD'}
      </span>
    </div>

    <!-- Quick Navigation Launchers -->
    <div class="card" style="margin-top:14px; border-color: #22c55e;">
      <span class="card-tag" style="background:#052e16; color:#4ade80;">Ground Travel & Transfers</span>
      <div style="font-size:1rem; font-weight:800; color:#4ade80; margin-bottom:4px;">🚗 AERON Drive & Parking Radar</div>
      <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">Worldwide turn-by-turn navigation with speedometers, camera heading follow, and official parking lots.</p>
      <button type="button" id="panel-launch-drive" class="btn-main" style="background: linear-gradient(135deg, #22c55e, #15803d); color:#fff; font-weight:800; border:none;">
        Launch AERON Drive Map ➔
      </button>
    </div>

    <!-- Language Selector -->
    <div class="card" style="margin-top:14px;">
      <span class="card-tag">Internationalization</span>
      <div style="font-size:1rem; font-weight:800; color:var(--cyan); margin-bottom:4px;">🌐 35 World Languages</div>
      <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">Choose your native language. Includes full Right-to-Left (RTL) support for Hebrew, Arabic, Persian & Urdu.</p>
      <select id="aeron-lang-select" style="width:100%; box-sizing:border-box; background:#0f172a; color:#fff; border:1.5px solid var(--border); border-radius:10px; padding:10px 12px; font-size:0.9rem; outline:none;">
        ${WORLD_LANGUAGES.map(l => `<option value="${l.code}" ${l.code === currentLang ? 'selected' : ''}>${l.flag} ${l.name}</option>`).join('')}
      </select>
    </div>

    <!-- VIP Theme Studio -->
    <div class="card" style="margin-top:14px;">
      <span class="card-tag">VIP Color Palettes</span>
      <div style="font-size:1rem; font-weight:800; color:#fde047; margin-bottom:4px;">🎨 8 Exclusive VIP Themes</div>
      <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">Rich gold, obsidian jet, deep emerald, and royal cabin palettes designed for premium OLED displays.</p>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
        ${Object.entries(VIP_THEMES).map(([k, t]) => `
          <button type="button" class="vip-theme-btn" data-theme="${k}" style="padding:10px; border-radius:10px; border:1px solid ${t.border}; background:${t.bg}; color:${t.fg}; font-size:0.78rem; font-weight:700; cursor:pointer; text-align:left;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="width:12px; height:12px; border-radius:50%; background:${t.accent}; display:inline-block;"></span>
              ${t.name}
            </div>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  panel.querySelector('#panel-launch-drive')?.addEventListener('click', () => openAeronDrive());

  panel.querySelector('#aeron-lang-select')?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
    showFlightAlertBanner('🌐 Language Updated', 'Interface updated successfully.');
  });

  panel.querySelectorAll('.vip-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const themeKey = btn.getAttribute('data-theme');
      applyVIPTheme(themeKey);
      showFlightAlertBanner('🎨 VIP Theme Set', `Applied ${VIP_THEMES[themeKey].name}.`);
    });
  });
}

// =========================================================================
// FEATURE 1: FLIGHT DAY & COUNTDOWN FINISHED EXPERIENCE
// FEATURE 2: INTERACTIVE LIVE FLIGHT MAP (100% FREE & ZERO-COST)
// =========================================================================

const FLIGHT_STAGE_KEY = 'aeron_flight_stage_v1';
const FLIGHT_DAY_PREVIEW_KEY = 'aeron_flight_day_preview_v1';

export const FLIGHT_STAGES = [
  { id: 'flight-day', label: '🛫 Flight Day', title: 'YOUR FLIGHT DAY IS HERE!', desc: 'Prepare for departure • Check travel documents, baggage allowance & airport terminal.', badge: 'ON SCHEDULE', alt: 'Ground', speed: '0 km/h' },
  { id: 'boarding', label: '🚪 Boarding', title: 'BOARDING IN PROGRESS', desc: 'Gate is now open! Please have your boarding pass and passport ready for priority boarding.', badge: 'BOARDING NOW', alt: 'Gate Area', speed: '0 km/h' },
  { id: 'departed', label: '💨 Departed', title: 'TAXI & DEPARTURE', desc: 'Aircraft has pushed back from the gate, taxiing to active runway for take-off.', badge: 'AIRBORNE', alt: '3,500 FT (Climbing)', speed: '380 km/h' },
  { id: 'in-air', label: '✈️ In the Air', title: 'CRUISING EN ROUTE', desc: 'Aircraft cruising smoothly at high altitude. In-flight service & entertainment available.', badge: 'CRUISING', alt: '38,000 FT (FL380)', speed: '895 km/h' },
  { id: 'landed', label: '🛬 Landed', title: 'TOUCHDOWN & ARRIVAL', desc: 'Flight successfully arrived at destination! Thank you for flying with us.', badge: 'LANDED', alt: 'Runway Final', speed: '0 km/h' }
];

export function getActiveFlightData() {
  try {
    const raw = localStorage.getItem('aeron_flights_v10');
    const flights = raw ? JSON.parse(raw) : [];
    const idx = Number(localStorage.getItem('aeron_active_flight_idx_v10')) || 0;
    return flights[idx] || flights[0] || {
      id: 'fl-1', num: 'EY 1', orig: 'TLV', dest: 'AUH', time: new Date().toISOString()
    };
  } catch {
    return { id: 'fl-1', num: 'EY 1', orig: 'TLV', dest: 'AUH', time: new Date().toISOString() };
  }
}

export function getAirportCoords(iataCode) {
  const code = (iataCode || '').toUpperCase().trim();
  const CITIES = [
    { code: 'AUH', name: 'Abu Dhabi', lat: 24.4330, lon: 54.6511 },
    { code: 'DXB', name: 'Dubai', lat: 25.2532, lon: 55.3657 },
    { code: 'TLV', name: 'Tel Aviv', lat: 32.0055, lon: 34.8854 },
    { code: 'JFK', name: 'New York', lat: 40.6413, lon: -73.7781 },
    { code: 'LAX', name: 'Los Angeles', lat: 33.9416, lon: -118.4085 },
    { code: 'LHR', name: 'London', lat: 51.4700, lon: -0.4543 },
    { code: 'CDG', name: 'Paris', lat: 49.0097, lon: 2.5479 },
    { code: 'FCO', name: 'Rome', lat: 41.8003, lon: 12.2389 },
    { code: 'FRA', name: 'Frankfurt', lat: 50.0379, lon: 8.5622 },
    { code: 'AMS', name: 'Amsterdam', lat: 52.3105, lon: 4.7683 },
    { code: 'IST', name: 'Istanbul', lat: 41.2753, lon: 28.7519 },
    { code: 'ATH', name: 'Athens', lat: 37.9356, lon: 23.9484 },
    { code: 'MAD', name: 'Madrid', lat: 40.4983, lon: -3.5676 },
    { code: 'BCN', name: 'Barcelona', lat: 41.2974, lon: 2.0833 },
    { code: 'ZRH', name: 'Zurich', lat: 47.4582, lon: 8.5555 },
    { code: 'BER', name: 'Berlin', lat: 52.3667, lon: 13.5033 },
    { code: 'HND', name: 'Tokyo', lat: 35.5494, lon: 139.7798 },
    { code: 'SIN', name: 'Singapore', lat: 1.3644, lon: 103.9915 },
    { code: 'HKG', name: 'Hong Kong', lat: 22.3080, lon: 113.9185 },
    { code: 'BKK', name: 'Bangkok', lat: 13.6900, lon: 100.7501 },
    { code: 'SYD', name: 'Sydney', lat: -33.9399, lon: 151.1753 },
    { code: 'YYZ', name: 'Toronto', lat: 43.6777, lon: -79.6248 },
    { code: 'MIA', name: 'Miami', lat: 25.7959, lon: -80.2870 },
    { code: 'ORD', name: 'Chicago', lat: 41.9742, lon: -87.9073 }
  ];
  const found = CITIES.find(c => c.code === code);
  if (found) return found;
  return { code, name: code, lat: 25.2048, lon: 55.2708 };
}

export function computeGreatCircleArc(startLat, startLng, endLat, endLng, numPoints = 25) {
  const toRad = deg => (deg * Math.PI) / 180;
  const toDeg = rad => (rad * 180) / Math.PI;

  const φ1 = toRad(startLat);
  const λ1 = toRad(startLng);
  const φ2 = toRad(endLat);
  const λ2 = toRad(endLng);

  const d = 2 * Math.asin(Math.sqrt(
    Math.sin((φ2 - φ1) / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin((λ2 - λ1) / 2) ** 2
  ));

  if (d === 0) return [[startLat, startLng], [endLat, endLng]];

  const points = [];
  for (let i = 0; i <= numPoints; i++) {
    const f = i / numPoints;
    const A = Math.sin((1 - f) * d) / Math.sin(d);
    const B = Math.sin(f * d) / Math.sin(d);
    const x = A * Math.cos(φ1) * Math.cos(λ1) + B * Math.cos(φ2) * Math.cos(λ2);
    const y = A * Math.cos(φ1) * Math.sin(λ1) + B * Math.cos(φ2) * Math.sin(λ2);
    const z = A * Math.sin(φ1) + B * Math.sin(φ2);
    const φi = Math.atan2(z, Math.sqrt(x * x + y * y));
    const λi = Math.atan2(y, x);
    points.push([toDeg(φi), toDeg(λi)]);
  }
  return points;
}

let flightDeckMap = null;
let flightMapPlaneMarker = null;

export function mountFlightDeckEnhancements() {
  if (typeof document === 'undefined') return;

  const card = document.querySelector('#tab-flight .card');
  if (!card) return;

  let actionsRow = card.querySelector('.flight-actions-row');
  if (actionsRow && !document.getElementById('btn-toggle-flight-day')) {
    const btnFlightDay = document.createElement('button');
    btnFlightDay.id = 'btn-toggle-flight-day';
    btnFlightDay.className = 'pill-btn';
    btnFlightDay.style.cssText = 'background: linear-gradient(135deg, rgba(234, 179, 8, 0.25), rgba(202, 138, 4, 0.25)); border-color: #eab308; color: #fde047; font-weight: 700;';
    btnFlightDay.innerHTML = '✨ Flight Day Deck';
    btnFlightDay.title = 'View or preview the interactive Flight Day experience';
    actionsRow.insertBefore(btnFlightDay, actionsRow.firstChild);

    const btnFlightMap = document.createElement('button');
    btnFlightMap.id = 'btn-toggle-flight-map';
    btnFlightMap.className = 'pill-btn';
    btnFlightMap.style.cssText = 'background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(2, 132, 199, 0.2)); border-color: #38bdf8; color: #7dd3fc; font-weight: 700;';
    btnFlightMap.innerHTML = '🗺️ Live Flight Map';
    btnFlightMap.title = 'Toggle interactive flight radar route map';
    actionsRow.insertBefore(btnFlightMap, btnFlightDay.nextSibling);

    btnFlightDay.addEventListener('click', () => {
      const active = localStorage.getItem(FLIGHT_DAY_PREVIEW_KEY) === '1';
      localStorage.setItem(FLIGHT_DAY_PREVIEW_KEY, active ? '0' : '1');
      renderFlightDayUI();
    });

    btnFlightMap.addEventListener('click', () => {
      toggleLiveFlightMap();
    });
  }

  if (!document.getElementById('aeron-flight-day-container')) {
    const cdGrid = card.querySelector('.cd-grid');
    const container = document.createElement('div');
    container.id = 'aeron-flight-day-container';
    container.style.display = 'none';
    container.style.cssText = `
      margin: 14px 0; border-radius: 16px; border: 1.5px solid #ca8a04;
      background: radial-gradient(circle at 50% 0%, #261904, #120c02 85%);
      padding: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
      position: relative; overflow: hidden;
    `;
    if (cdGrid && cdGrid.parentNode) {
      cdGrid.parentNode.insertBefore(container, cdGrid.nextSibling);
    }
  }

  if (!document.getElementById('aeron-flight-map-wrapper')) {
    const wrapper = document.createElement('div');
    wrapper.id = 'aeron-flight-map-wrapper';
    wrapper.style.display = 'none';
    wrapper.style.cssText = `
      margin: 14px 0; border-radius: 16px; border: 1.5px solid #0284c7;
      background: #020617; padding: 12px; position: relative; overflow: hidden;
      box-shadow: 0 12px 35px rgba(0,0,0,0.6);
    `;
    wrapper.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="font-size: 1.1rem;">🛰️</span>
          <span style="font-size: 0.85rem; font-weight: 800; color: #7dd3fc; letter-spacing: 0.05em;">LIVE FLIGHT RADAR & ROUTE</span>
        </div>
        <div style="display: flex; align-items: center; gap: 6px;">
          <span style="font-size: 0.65rem; background: rgba(2, 132, 199, 0.25); border: 1px solid #0284c7; color: #38bdf8; padding: 2px 8px; border-radius: 999px; font-family: monospace; font-weight: 700;">ESTIMATED ROUTE</span>
          <button type="button" id="btn-close-flight-map" style="background: none; border: none; color: #94a3b8; font-size: 1.2rem; cursor: pointer; padding: 0 4px;">✕</button>
        </div>
      </div>
      <div id="aeron-flight-map-leaflet" style="height: 270px; width: 100%; border-radius: 12px; background: #0b1120; position: relative;"></div>
      <div id="aeron-flight-telemetry" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 10px; font-family: monospace; text-align: center;">
        <div style="background: rgba(15, 23, 42, 0.8); border: 1px solid #1e293b; border-radius: 8px; padding: 6px 2px;">
          <div style="font-size: 0.6rem; color: #94a3b8;">ALTITUDE</div>
          <div id="tel-alt" style="font-size: 0.76rem; font-weight: 700; color: #38bdf8;">38,000 FT</div>
        </div>
        <div style="background: rgba(15, 23, 42, 0.8); border: 1px solid #1e293b; border-radius: 8px; padding: 6px 2px;">
          <div style="font-size: 0.6rem; color: #94a3b8;">GROUND SPD</div>
          <div id="tel-spd" style="font-size: 0.76rem; font-weight: 700; color: #4ade80;">895 KM/H</div>
        </div>
        <div style="background: rgba(15, 23, 42, 0.8); border: 1px solid #1e293b; border-radius: 8px; padding: 6px 2px;">
          <div style="font-size: 0.6rem; color: #94a3b8;">DISTANCE</div>
          <div id="tel-dist" style="font-size: 0.76rem; font-weight: 700; color: #fbbf24;">1,840 KM</div>
        </div>
        <div style="background: rgba(15, 23, 42, 0.8); border: 1px solid #1e293b; border-radius: 8px; padding: 6px 2px;">
          <div style="font-size: 0.6rem; color: #94a3b8;">EST. TIME</div>
          <div id="tel-time" style="font-size: 0.76rem; font-weight: 700; color: #cbd5e1;">02H 15M</div>
        </div>
      </div>
    `;

    const cdGrid = card.querySelector('.cd-grid');
    if (cdGrid && cdGrid.parentNode) {
      cdGrid.parentNode.insertBefore(wrapper, cdGrid.nextSibling);
    }

    wrapper.querySelector('#btn-close-flight-map')?.addEventListener('click', () => {
      wrapper.style.display = 'none';
    });
  }

  setInterval(renderFlightDayUI, 1000);
  renderFlightDayUI();
}

export function renderFlightDayUI() {
  const container = document.getElementById('aeron-flight-day-container');
  const cdGrid = document.querySelector('#tab-flight .card .cd-grid');
  if (!container) return;

  const flight = getActiveFlightData();
  const depTime = new Date(flight.time).getTime();
  const now = Date.now();
  const diff = depTime - now;

  const dVal = document.getElementById('d-val')?.textContent?.trim();
  const hVal = document.getElementById('h-val')?.textContent?.trim();
  const mVal = document.getElementById('m-val')?.textContent?.trim();
  const sVal = document.getElementById('s-val')?.textContent?.trim();
  const isZeroOnScreen = (dVal === '00' && hVal === '00' && mVal === '00' && sVal === '00');

  const isPreview = localStorage.getItem(FLIGHT_DAY_PREVIEW_KEY) === '1';
  const isExpired = isNaN(diff) || diff <= 0 || isZeroOnScreen;
  const showFlightDay = isPreview || isExpired;

  const toggleBtn = document.getElementById('btn-toggle-flight-day');
  if (toggleBtn) {
    toggleBtn.innerHTML = showFlightDay ? '⏱️ Countdown View' : '✨ Flight Day Deck';
  }

  if (!showFlightDay) {
    container.style.display = 'none';
    if (cdGrid) cdGrid.style.display = 'grid';
    return;
  }

  container.style.display = 'block';
  if (cdGrid) cdGrid.style.display = 'none';

  const badge = document.getElementById('badge-flight');
  if (badge) {
    badge.textContent = `${flight.num?.toUpperCase() || 'EY 1'} • FLIGHT DAY ACTIVE`;
  }

  const savedStageId = localStorage.getItem(FLIGHT_STAGE_KEY) || 'flight-day';
  const currentStage = FLIGHT_STAGES.find(s => s.id === savedStageId) || FLIGHT_STAGES[0];

  const origCity = getAirportCoords(flight.orig);
  const destCity = getAirportCoords(flight.dest);

  container.innerHTML = `
    <!-- Realistic Sky Horizon with Flying Jet -->
    <div style="position: relative; height: 110px; border-radius: 12px; background: linear-gradient(180deg, #02203c 0%, #034870 50%, #ca8a04 100%); overflow: hidden; margin-bottom: 14px; box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);">
      <div style="position: absolute; top: 12px; left: 0; width: 200%; height: 24px; background: radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.2) 0%, transparent 70%); animation: aeronCloudsDrift 18s linear infinite;"></div>
      <div style="position: absolute; top: 38px; left: -10%; animation: aeronFlightJetCruise 8.5s ease-in-out infinite;">
        <div style="display: flex; align-items: center;">
          <div style="width: 55px; height: 3px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7)); border-radius: 2px;"></div>
          <span style="font-size: 1.8rem; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.8)); transform: rotate(12deg); display: inline-block;">✈️</span>
        </div>
      </div>
      <div style="position: absolute; bottom: 8px; left: 12px; right: 12px; display: flex; justify-content: space-between; align-items: flex-end; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.9);">
        <div>
          <span style="font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.85;">CURRENT STATUS</span>
          <div style="font-size: 1.05rem; font-weight: 800; color: #fde047;">${currentStage.title}</div>
        </div>
        <div style="text-align: right;">
          <span style="font-size: 0.65rem; background: rgba(0,0,0,0.4); border: 1px solid rgba(253,224,71,0.5); color: #fef08a; padding: 2px 8px; border-radius: 6px; font-family: monospace; font-weight: 700;">${currentStage.badge}</span>
        </div>
      </div>
    </div>

    <!-- Flight Identity Banner -->
    <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.3); border: 1px solid #ca8a04; border-radius: 10px; padding: 10px 12px; margin-bottom: 12px;">
      <div>
        <div style="font-size: 0.7rem; color: #cbd5e1; font-family: monospace;">FLIGHT NUMBER</div>
        <div style="font-size: 1.2rem; font-weight: 900; color: #fde047; font-family: monospace;">${flight.num || 'EY 1'}</div>
      </div>
      <div style="text-align: center;">
        <div style="font-size: 0.7rem; color: #cbd5e1; font-family: monospace;">ROUTING</div>
        <div style="font-size: 1rem; font-weight: 800; color: #fff;">${flight.orig || 'TLV'} ➔ ${flight.dest || 'AUH'}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 0.7rem; color: #cbd5e1; font-family: monospace;">DESTINATION</div>
        <div style="font-size: 0.85rem; font-weight: 700; color: #38bdf8;">${destCity.name}</div>
      </div>
    </div>

    <!-- 5 Flight Stages Pills Selector -->
    <div style="margin-bottom: 12px;">
      <div style="font-size: 0.68rem; color: #94a3b8; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 600;">FLIGHT PROGRESSION (TAP TO UPDATE)</div>
      <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px;">
        ${FLIGHT_STAGES.map((st) => {
          const isActive = st.id === currentStage.id;
          return `
            <button type="button" class="stage-pill-btn" data-stage="${st.id}" style="
              padding: 7px 2px; border-radius: 8px; font-size: 0.65rem; font-weight: 700; cursor: pointer; text-align: center;
              border: 1.5px solid ${isActive ? '#eab308' : '#334155'};
              background: ${isActive ? 'linear-gradient(135deg, #ca8a04, #854d0e)' : '#1e293b'};
              color: ${isActive ? '#000' : '#cbd5e1'};
              box-shadow: ${isActive ? '0 0 12px rgba(234, 179, 8, 0.45)' : 'none'};
              transition: all 0.2s ease;
            ">
              ${st.label}
            </button>
          `;
        }).join('')}
      </div>
    </div>

    <!-- Stage Description Card -->
    <div style="background: rgba(15, 23, 42, 0.75); border: 1px solid #334155; border-radius: 10px; padding: 10px 12px; margin-bottom: 12px;">
      <div style="font-size: 0.8rem; color: #e2e8f0; line-height: 1.4;">${currentStage.desc}</div>
      <div style="display: flex; gap: 12px; margin-top: 8px; font-size: 0.7rem; font-family: monospace; color: #94a3b8;">
        <div>ALTITUDE: <span style="color: #38bdf8; font-weight: 700;">${currentStage.alt}</span></div>
        <div>EST. SPEED: <span style="color: #4ade80; font-weight: 700;">${currentStage.speed}</span></div>
      </div>
    </div>

    <!-- Landed Celebration Experience -->
    ${currentStage.id === 'landed' ? `
      <div style="background: linear-gradient(135deg, rgba(234, 179, 8, 0.15), rgba(34, 197, 94, 0.15)); border: 2px solid #22c55e; border-radius: 12px; padding: 14px; text-align: center; margin-bottom: 12px; animation: aeronCelebrationPulse 1.8s ease-in-out infinite;">
        <div style="font-size: 2rem; margin-bottom: 4px;">🎉 🛬 🌟</div>
        <div style="font-size: 1.25rem; font-weight: 900; color: #4ade80; text-shadow: 0 0 15px rgba(74, 222, 128, 0.5);">WELCOME TO ${destCity.name.toUpperCase()}!</div>
        <div style="font-size: 0.8rem; color: #e2e8f0; margin: 4px 0 10px;">Your flight was successfully completed. Have a wonderful stay!</div>
        <div style="font-size: 0.72rem; color: #cbd5e1; font-family: monospace;">Route: ${flight.orig} ➔ ${flight.dest} • Status: Complete</div>
      </div>
    ` : ''}

    <!-- Action Buttons -->
    <div style="display: flex; gap: 8px;">
      <button type="button" id="btn-plan-next-flight" style="flex: 1; padding: 10px; border-radius: 8px; border: none; background: linear-gradient(135deg, #eab308, #ca8a04); color: #000; font-weight: 800; font-size: 0.82rem; cursor: pointer;">
        ➕ Plan My Next Flight
      </button>
      <button type="button" id="btn-view-flight-map-shortcut" style="flex: 1; padding: 10px; border-radius: 8px; border: 1.5px solid #0284c7; background: #0f172a; color: #38bdf8; font-weight: 700; font-size: 0.82rem; cursor: pointer;">
        🗺️ View Flight Radar
      </button>
    </div>
  `;

  container.querySelectorAll('.stage-pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const stageId = btn.getAttribute('data-stage');
      localStorage.setItem(FLIGHT_STAGE_KEY, stageId);
      playCabinChime();
      renderFlightDayUI();
      if (stageId === 'landed') {
        showFlightAlertBanner('🛬 Flight Landed', `Welcome to ${destCity.name}!`);
      }
    });
  });

  container.querySelector('#btn-plan-next-flight')?.addEventListener('click', () => {
    const newBtn = document.getElementById('new-flight-btn');
    if (newBtn) {
      localStorage.setItem(FLIGHT_DAY_PREVIEW_KEY, '0');
      renderFlightDayUI();
      newBtn.click();
    }
  });

  container.querySelector('#btn-view-flight-map-shortcut')?.addEventListener('click', () => {
    toggleLiveFlightMap();
  });
}

export async function toggleLiveFlightMap() {
  const wrapper = document.getElementById('aeron-flight-map-wrapper');
  if (!wrapper) return;

  if (wrapper.style.display === 'block') {
    wrapper.style.display = 'none';
    return;
  }

  wrapper.style.display = 'block';
  wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });

  await ensureLeaflet();

  const mapEl = document.getElementById('aeron-flight-map-leaflet');
  if (!mapEl || typeof window.L === 'undefined') return;

  const flight = getActiveFlightData();
  const orig = getAirportCoords(flight.orig);
  const dest = getAirportCoords(flight.dest);

  if (flightDeckMap) {
    try { flightDeckMap.remove(); } catch {}
    flightDeckMap = null;
  }

  flightDeckMap = window.L.map('aeron-flight-map-leaflet', {
    zoomControl: true,
    attributionControl: false
  });

  window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18
  }).addTo(flightDeckMap);

  const origIcon = window.L.divIcon({
    className: 'aeron-radar-orig',
    html: `<div style="background: #0284c7; color: #fff; padding: 3px 6px; border-radius: 6px; font-size: 0.68rem; font-weight: 800; font-family: monospace; border: 1.5px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.7); text-align: center;">🛫 ${orig.code}</div>`,
    iconSize: [44, 22]
  });
  window.L.marker([orig.lat, orig.lon], { icon: origIcon }).addTo(flightDeckMap).bindPopup(`<b>${orig.name} (${orig.code})</b><br>Departure Airport`);

  const destIcon = window.L.divIcon({
    className: 'aeron-radar-dest',
    html: `<div style="background: #ca8a04; color: #000; padding: 3px 6px; border-radius: 6px; font-size: 0.68rem; font-weight: 800; font-family: monospace; border: 1.5px solid #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.7); text-align: center;">🛬 ${dest.code}</div>`,
    iconSize: [44, 22]
  });
  window.L.marker([dest.lat, dest.lon], { icon: destIcon }).addTo(flightDeckMap).bindPopup(`<b>${dest.name} (${dest.code})</b><br>Arrival Destination`);

  const arcPoints = computeGreatCircleArc(orig.lat, orig.lon, dest.lat, dest.lon, 30);
  window.L.polyline(arcPoints, {
    color: '#38bdf8',
    weight: 3.5,
    opacity: 0.85,
    dashArray: '6, 8'
  }).addTo(flightDeckMap);

  const midIdx = Math.floor(arcPoints.length * 0.55);
  const planePos = arcPoints[midIdx];
  const nextPos = arcPoints[Math.min(midIdx + 1, arcPoints.length - 1)];
  const bearing = calculateBearing(planePos[0], planePos[1], nextPos[0], nextPos[1]);

  const planeIcon = window.L.divIcon({
    className: 'aeron-radar-plane',
    html: `<div style="font-size: 1.6rem; transform: rotate(${bearing - 45}deg); filter: drop-shadow(0 2px 6px rgba(0,0,0,0.9)); text-align: center;">✈️</div>`,
    iconSize: [28, 28]
  });
  flightMapPlaneMarker = window.L.marker(planePos, { icon: planeIcon }).addTo(flightDeckMap);

  const bounds = window.L.latLngBounds([ [orig.lat, orig.lon], [dest.lat, dest.lon] ]);
  flightDeckMap.fitBounds(bounds, { padding: [35, 35] });

  const distKm = Math.round(calculateHaversineDistance(orig.lat, orig.lon, dest.lat, dest.lon));
  const telDist = document.getElementById('tel-dist');
  if (telDist) telDist.textContent = `${distKm.toLocaleString()} KM`;

  const estHours = Math.floor(distKm / 850);
  const estMins = Math.round(((distKm % 850) / 850) * 60);
  const telTime = document.getElementById('tel-time');
  if (telTime) telTime.textContent = `${String(estHours).padStart(2, '0')}H ${String(estMins).padStart(2, '0')}M`;

  if (!document.getElementById('aeron-flight-day-keyframes')) {
    const kf = document.createElement('style');
    kf.id = 'aeron-flight-day-keyframes';
    kf.textContent = `
      @keyframes aeronCloudsDrift {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      @keyframes aeronFlightJetCruise {
        0% { left: -15%; transform: translateY(0); }
        50% { transform: translateY(-6px); }
        100% { left: 110%; transform: translateY(0); }
      }
      @keyframes aeronCelebrationPulse {
        0% { box-shadow: 0 0 10px rgba(74, 222, 128, 0.2); }
        50% { box-shadow: 0 0 25px rgba(74, 222, 128, 0.5); }
        100% { box-shadow: 0 0 10px rgba(74, 222, 128, 0.2); }
      }
    `;
    document.head.appendChild(kf);
  }
}

// SETUP & TRIPLE TAP OWNER PASS
export function setup() {
  if (typeof document === 'undefined') return;

  const init = () => {
    enableFingerPinchZoom();
    fixDestinationAirportAndGPS();
    mountFifthTab();
    mountAeronDriveLaunchers();
    mountFlightDeckEnhancements();

    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang) applyLanguage(savedLang);

    const savedTheme = localStorage.getItem(VIP_THEME_KEY) || (hasOwnerPass() ? 'gold' : null);
    if (savedTheme) applyVIPTheme(savedTheme);

    const logo = document.querySelector('.brand-logo');
    if (logo) {
      let tapCount = 0;
      let tapTimer = null;
      logo.addEventListener('click', () => {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { tapCount = 0; }, 750);
        if (tapCount >= 3) {
          tapCount = 0;
          openOwnerPassDialog();
        }
      });
    }

    applyOwnerStateToUI();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

function openOwnerPassDialog() {
  const existing = document.getElementById('aeron-owner-pass-dialog');
  if (existing) existing.remove();

  const dialog = document.createElement('dialog');
  dialog.id = 'aeron-owner-pass-dialog';
  dialog.style.cssText = `
    width: 88%; max-width: 360px; border-radius: 18px;
    background: #0f172a; border: 2px solid #eab308;
    color: #fff; padding: 22px; box-shadow: 0 20px 50px rgba(0,0,0,0.85);
    font-family: system-ui, sans-serif; margin: auto;
  `;

  dialog.innerHTML = `
    <div style="text-align: center;">
      <div style="font-size: 2.2rem;">👑</div>
      <h3 style="margin: 8px 0 4px; font-size: 1.2rem; color: #fde047;">Owner Lifetime Pass</h3>
      <p style="font-size: 0.8rem; color: #94a3b8; margin: 0 0 16px;">Enter your secret owner verification passcode.</p>
      <input type="password" id="owner-pass-input" placeholder="Enter VIP code..." style="width: 100%; box-sizing: border-box; padding: 12px; border-radius: 10px; border: 1.5px solid #ca8a04; background: #1e293b; color: #fff; font-size: 0.95rem; text-align: center; outline: none; letter-spacing: 0.08em;" />
      <div id="owner-code-err" style="display: none; color: #f87171; font-size: 0.78rem; margin-top: 8px;">Passcode does not match records.</div>
      <div style="display: flex; gap: 8px; margin-top: 18px;">
        <button type="button" id="owner-code-cancel" style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid #475569; background: #1e293b; color: #cbd5e1; font-weight: 600; cursor: pointer;">Cancel</button>
        <button type="button" id="owner-code-submit" style="flex: 1; padding: 10px; border-radius: 8px; border: none; background: linear-gradient(135deg, #eab308, #ca8a04); color: #000; font-weight: 800; cursor: pointer;">Unlock Pass</button>
      </div>
    </div>
  `;

  document.body.appendChild(dialog);
  dialog.showModal();

  dialog.querySelector('#owner-code-cancel').addEventListener('click', () => dialog.close());
  dialog.querySelector('#owner-code-submit').addEventListener('click', async () => {
    const val = dialog.querySelector('#owner-pass-input').value;
    const ok = await isOwnerCode(val);
    if (ok) {
      grantOwnerPass();
      dialog.close();
      playCabinChime();
      showFlightAlertBanner('👑 Lifetime Pass Active', 'Owner verified. Welcome to AERON VIP!');
      applyVIPTheme('gold');
      setTimeout(() => window.location.reload(), 900);
    } else {
      dialog.querySelector('#owner-code-err').style.display = 'block';
    }
  });
}

export function applyOwnerStateToUI() {
  if (!hasOwnerPass()) return;

  const trial = document.getElementById('trial-badge');
  if (trial) trial.style.display = 'none';

  const overlay = document.getElementById('auth-overlay');
  if (overlay) {
    overlay.classList.remove('open');
    overlay.style.display = 'none';
  }

  const welcomeSub = document.getElementById('welcome-user-sub');
  if (welcomeSub) {
    welcomeSub.innerHTML = '👑 <strong style="color:#fde047;">VIP Lifetime Owner</strong> • All perks unlocked';
  }

  const profileBtn = document.getElementById('profile-btn');
  if (profileBtn) {
    profileBtn.innerHTML = '👑 Owner VIP';
    profileBtn.style.borderColor = '#ca8a04';
    profileBtn.style.color = '#fde047';
  }

  const tabBtn = document.getElementById('aeron-5th-tab-btn');
  if (tabBtn) tabBtn.innerHTML = '👑 VIP';
}

setup();
