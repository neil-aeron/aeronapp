// AERON VIP OWNER PASS & WORLDWIDE DRIVE NAVIGATION ENGINE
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

  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect && destSelect.options[0] && destSelect.options[0].value === '') {
    destSelect.options[0].textContent = t.destinationPrompt;
  }
}

export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(2600, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.32, ctx.currentTime);
    lowpass.connect(masterGain);
    masterGain.connect(ctx.destination);

    const notes = [
      { freq: 349.23, time: 0.00, dur: 0.40 },
      { freq: 440.00, time: 0.32, dur: 0.45 },
      { freq: 523.25, time: 0.65, dur: 0.85 }
    ];

    notes.forEach(t => {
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
  } catch {}
}

export function getCurrentFlightRoute() {
  const orig = document.getElementById('view-orig')?.textContent?.trim() || 'Origin';
  const dest = document.getElementById('view-dest')?.textContent?.trim() || 'Destination';
  const flightNum = document.getElementById('f-num')?.value || 'EY 1';
  return { orig, dest, flightNum };
}

export function showFlightAlertBanner(title, body) {
  const existing = document.getElementById('aeron-flight-alert-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'aeron-flight-alert-banner';
  banner.style.cssText = `
    position: fixed; top: 14px; left: 14px; right: 14px; max-width: 420px; margin: 0 auto;
    background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(12px);
    border: 1.5px solid #eab308; border-radius: 14px; padding: 12px 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.7); z-index: 100000;
    color: #fff; font-family: system-ui, sans-serif;
    display: flex; align-items: flex-start; gap: 12px;
  `;

  banner.innerHTML = `
    <div style="font-size:1.6rem; line-height:1;">✈️</div>
    <div style="flex:1;">
      <div style="font-weight:800; font-size:0.90rem; color:#fde047;">${title}</div>
      <div style="font-size:0.78rem; color:#cbd5e1; margin-top:2px; line-height:1.35;">${body}</div>
    </div>
    <button type="button" style="background:none; border:none; color:#94a3b8; font-size:1.1rem; cursor:pointer;" onclick="this.closest('#aeron-flight-alert-banner').remove()">✕</button>
  `;

  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 6500);
}

export function enableFingerPinchZoom() {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.setAttribute('content', 'width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0, user-scalable=yes');
  }
}

export function fixDestinationAirportAndGPS() {
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    const saved = localStorage.getItem(DEST_CHOSEN_KEY);
    if (!saved && destSelect.value === 'AUH') {
      destSelect.value = '';
    } else if (saved) {
      destSelect.value = saved;
    }
    destSelect.addEventListener('change', (e) => {
      if (e.target.value) localStorage.setItem(DEST_CHOSEN_KEY, e.target.value);
    });
  }

  if (navigator.geolocation && !localStorage.getItem('aeron_gps_init_v1')) {
    navigator.geolocation.getCurrentPosition(
      () => localStorage.setItem('aeron_gps_init_v1', 'true'),
      () => {},
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }
}

// ============================================================================
// POPULAR VENUES WITH OFFICIAL PARKING SPOTS
// ============================================================================
export const POPULAR_VENUES_WITH_PARKING = [
  {
    name: 'Ferrari World Abu Dhabi',
    lat: 24.4839,
    lng: 54.6071,
    city: 'Abu Dhabi, UAE',
    parking: {
      name: 'Ferrari World & Yas Mall Fashion Parking',
      lat: 24.4845,
      lng: 54.6062,
      note: 'Free Official Covered Parking • Direct Walkway'
    }
  },
  {
    name: 'Yas Mall, Abu Dhabi',
    lat: 24.4880,
    lng: 54.6085,
    city: 'Abu Dhabi, UAE',
    parking: {
      name: 'Yas Mall Grand Prix Parking P1',
      lat: 24.4872,
      lng: 54.6074,
      note: 'Covered Multi-Storey Parking'
    }
  },
  {
    name: 'Sheikh Zayed Grand Mosque',
    lat: 24.4128,
    lng: 54.4750,
    city: 'Abu Dhabi, UAE',
    parking: {
      name: 'Grand Mosque Visitor North Parking',
      lat: 24.4148,
      lng: 54.4725,
      note: 'Free Visitor Underground & Surface Parking'
    }
  },
  {
    name: 'Abu Dhabi International Airport (AUH)',
    lat: 24.4440,
    lng: 54.6540,
    city: 'Abu Dhabi, UAE',
    parking: {
      name: 'AUH Terminal A Short & Long-Term Parking',
      lat: 24.4428,
      lng: 54.6525,
      note: 'Direct Terminal Walkway'
    }
  },
  {
    name: 'Louvre Abu Dhabi',
    lat: 24.5337,
    lng: 54.3985,
    city: 'Abu Dhabi, UAE',
    parking: {
      name: 'Louvre Abu Dhabi Main Visitor Parking',
      lat: 24.5350,
      lng: 54.3970,
      note: 'Free Shaded Visitor Parking'
    }
  },
  {
    name: 'Burj Khalifa & Dubai Mall',
    lat: 25.1972,
    lng: 55.2744,
    city: 'Dubai, UAE',
    parking: {
      name: 'Dubai Mall Cinema & Fashion Parking',
      lat: 25.1985,
      lng: 55.2795,
      note: 'P1-P9 Covered Parking'
    }
  },
  {
    name: 'Ben Gurion Airport (TLV)',
    lat: 32.0055,
    lng: 34.8854,
    city: 'Tel Aviv, Israel',
    parking: {
      name: 'Terminal 3 Multi-Storey Parking',
      lat: 32.0020,
      lng: 34.8720,
      note: 'Short & Long-Term Parking'
    }
  }
];

let leafletPromise = null;
export function ensureLeaflet() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve) => {
      if (window.L) return resolve(window.L);
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = './vendor/leaflet.css';
      document.head.appendChild(link);

      const script = document.createElement('script');
      script.src = './vendor/leaflet.js';
      script.onload = () => resolve(window.L);
      document.head.appendChild(script);
    });
  }
  return leafletPromise;
}

export function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function calculateBearing(lat1, lon1, lat2, lon2) {
  const y = Math.sin((lon2 - lon1) * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180);
  const x = Math.cos(lat1 * Math.PI / 180) * Math.sin(lat2 * Math.PI / 180) -
            Math.sin(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.cos((lon2 - lon1) * Math.PI / 180);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

// SEARCH WORLDWIDE PLACES WITH PARKING DETECTION
export async function searchWorldwidePlaces(query, userCoords = currentCoords) {
  if (!query || query.trim().length < 2) return [];
  const cleanQ = query.trim();
  const qLower = cleanQ.toLowerCase();

  const popularMatches = [];
  for (const v of POPULAR_VENUES_WITH_PARKING) {
    if (v.name.toLowerCase().includes(qLower) || v.city.toLowerCase().includes(qLower)) {
      popularMatches.push({
        name: v.name,
        full: `${v.city} • Official Parking Available`,
        lat: v.lat,
        lng: v.lng,
        parking: v.parking,
        distKm: calculateHaversineDistance(userCoords.lat, userCoords.lng, v.lat, v.lng),
        estMins: Math.max(2, Math.round(calculateHaversineDistance(userCoords.lat, userCoords.lng, v.lat, v.lng) * 1.15))
      });
      if (v.parking) {
        popularMatches.push({
          name: `🅿️ ${v.parking.name}`,
          full: `${v.name} • ${v.parking.note}`,
          lat: v.parking.lat,
          lng: v.parking.lng,
          isParking: true,
          distKm: calculateHaversineDistance(userCoords.lat, userCoords.lng, v.parking.lat, v.parking.lng),
          estMins: Math.max(2, Math.round(calculateHaversineDistance(userCoords.lat, userCoords.lng, v.parking.lat, v.parking.lng) * 1.15))
        });
      }
    }
  }

  try {
    const lat = userCoords.lat || 24.4539;
    const lng = userCoords.lng || 54.3773;
    const viewbox = `${lng - 0.7},${lat + 0.7},${lng + 0.7},${lat - 0.7}`;
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(cleanQ)}&viewbox=${viewbox}&bounded=0&limit=8&addressdetails=1`;

    const res = await fetch(url, { headers: { 'Accept-Language': 'en,ar,he' } });
    if (!res.ok) return popularMatches;
    const data = await res.json();

    const nominatimResults = data.map(item => {
      const itemLat = parseFloat(item.lat);
      const itemLng = parseFloat(item.lon);
      const dist = calculateHaversineDistance(userCoords.lat, userCoords.lng, itemLat, itemLng);
      return {
        name: item.name || item.display_name.split(',')[0],
        full: item.display_name,
        lat: itemLat,
        lng: itemLng,
        distKm: dist,
        estMins: Math.max(1, Math.round(dist * 1.15))
      };
    });

    const combined = [...popularMatches, ...nominatimResults];
    combined.sort((a, b) => a.distKm - b.distKm);
    return combined.slice(0, 8);
  } catch {
    return popularMatches;
  }
}

// FASTEST ROUTE ENGINE WITH OSRM ALTERNATIVES
export async function calculateRoadRoute(start, dest) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('OSRM API error');
    const data = await res.json();

    if (!data.routes || data.routes.length === 0) throw new Error('No routes returned');

    const sortedRoutes = [...data.routes].sort((a, b) => a.duration - b.duration);
    const fastest = sortedRoutes[0];

    const distKm = (fastest.distance / 1000).toFixed(1);
    const durationMins = Math.round(fastest.duration / 60);

    const now = new Date();
    now.setMinutes(now.getMinutes() + durationMins);
    const etaStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let stepText = 'Follow route towards destination';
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
let lastGpsTime = null;

export function openAeronDrive() {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-drive-overlay');
  if (existing) existing.remove();

  const savedDestRaw = localStorage.getItem(LAST_DRIVE_DEST_KEY);
  let savedDest = null;
  if (savedDestRaw) {
    try { savedDest = JSON.parse(savedDestRaw); } catch {}
  }

  const overlay = document.createElement('div');
  overlay.id = 'aeron-drive-overlay';
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 99999;
    background: #0b1120; display: flex; flex-direction: column;
    font-family: system-ui, -apple-system, sans-serif;
  `;

  overlay.innerHTML = `
    <!-- Top Header Navigation HUD -->
    <div style="background:#0f172a; border-bottom:1px solid rgba(56,189,248,0.25); padding:8px 12px; display:flex; flex-direction:column; gap:8px; z-index:1000; flex-shrink:0;">
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="font-size:1.3rem;">🚗</span>
          <div>
            <div style="font-weight:900; font-size:0.95rem; color:#fff; display:flex; align-items:center; gap:6px;">
              AERON Drive <span style="font-size:0.65rem; background:#0284c7; padding:2px 6px; border-radius:4px; font-weight:800;">WAZE 3D</span>
            </div>
            <div style="font-size:0.70rem; color:#38bdf8;">⚡ Fastest route, radar alerts & parking finder</div>
          </div>
        </div>
        <button type="button" id="close-drive-btn" style="background:rgba(255,255,255,0.1); border:none; color:#fff; font-size:1.1rem; width:34px; height:34px; border-radius:50%; cursor:pointer; display:flex; align-items:center; justify-content:center;">✕</button>
      </div>

      <!-- Resume Drive Prompt Banner -->
      ${savedDest ? `
        <div id="drive-resume-banner" style="background:linear-gradient(135deg, #1e293b, #0f172a); border:1.5px solid #38bdf8; border-radius:10px; padding:8px 10px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
          <div style="font-size:0.78rem; color:#e0f2fe; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
            Resume drive to <strong>${savedDest.name}</strong>?
          </div>
          <div style="display:flex; gap:6px; flex-shrink:0;">
            <button type="button" id="resume-drive-yes-btn" style="background:#0284c7; color:#fff; border:none; padding:4px 9px; border-radius:6px; font-size:0.74rem; font-weight:800; cursor:pointer;">▶ Resume</button>
            <button type="button" id="resume-drive-no-btn" style="background:rgba(255,255,255,0.15); color:#cbd5e1; border:none; padding:4px 8px; border-radius:6px; font-size:0.74rem; cursor:pointer;">New</button>
          </div>
        </div>
      ` : ''}

      <!-- Search Input -->
      <div style="position:relative;">
        <input type="search" id="drive-global-search-input" placeholder="🔍 Search place (e.g. Ferrari World, gas station, airport)..." style="width:100%; box-sizing:border-box; padding:9px 12px 9px 34px; background:#1e293b; border:1px solid rgba(56,189,248,0.4); border-radius:10px; color:#fff; font-size:0.86rem; outline:none;">
        <span style="position:absolute; left:10px; top:9px; font-size:0.95rem; pointer-events:none;">📍</span>
        <div id="drive-search-results" style="display:none; position:absolute; top:42px; left:0; right:0; background:#0f172a; border:1.5px solid #38bdf8; border-radius:10px; max-height:250px; overflow-y:auto; z-index:2000; box-shadow:0 12px 32px rgba(0,0,0,0.85);"></div>
      </div>

      <!-- Quick Category Chips -->
      <div style="display:flex; gap:6px; overflow-x:auto; padding-bottom:2px;" id="drive-quick-categories">
        <button type="button" class="drive-cat-chip" data-query="parking" style="background:#1e293b; border:1.5px solid #38bdf8; border-radius:20px; padding:4px 10px; color:#38bdf8; font-size:0.72rem; font-weight:800; white-space:nowrap; cursor:pointer;">🅿️ Find Parking</button>
        <button type="button" class="drive-cat-chip" data-query="gas station" style="background:#1e293b; border:1px solid #ca8a04; border-radius:20px; padding:4px 10px; color:#fde047; font-size:0.72rem; font-weight:800; white-space:nowrap; cursor:pointer;">⛽ Gas Station</button>
        <button type="button" class="drive-cat-chip" data-query="food restaurant" style="background:#1e293b; border:1px solid rgba(255,255,255,0.2); border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">🍔 Food</button>
        <button type="button" class="drive-cat-chip" data-query="coffee cafe" style="background:#1e293b; border:1px solid rgba(255,255,255,0.2); border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">☕ Coffee</button>
      </div>
    </div>

    <!-- Waze Turn-by-Turn Navigation Bar -->
    <div id="drive-waze-bar" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:linear-gradient(135deg, #0369a1, #0284c7); color:#fff; box-shadow:0 4px 12px rgba(0,0,0,0.35); flex-shrink:0;">
      <div style="display:flex; align-items:center; gap:12px; overflow:hidden;">
        <div id="drive-turn-icon" style="font-size:1.6rem; line-height:1; flex-shrink:0;">↱</div>
        <div style="overflow:hidden;">
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="background:#15803d; color:#fff; font-size:0.62rem; font-weight:900; padding:2px 5px; border-radius:4px;">⚡ FASTEST</span>
            <span id="drive-turn-text" style="font-size:0.88rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              Calculating fastest path...
            </span>
          </div>
          <div id="drive-turn-sub" style="font-size:0.72rem; color:#e0f2fe; margin-top:2px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            To: <strong id="drive-dest-label">${activeDest.name}</strong>
          </div>
        </div>
      </div>
      <div id="drive-route-stats" style="text-align:right; font-family:monospace; flex-shrink:0;">
        <div id="drive-eta-txt" style="font-size:1.15rem; font-weight:900; color:#4ade80;">--:--</div>
        <div id="drive-dist-txt" style="font-size:0.72rem; color:#bae6fd;">-- km • -- min</div>
      </div>
    </div>

    <!-- Parking Destination Suggestion Strip -->
    <div id="drive-parking-prompt" style="display:none; background:#082f49; border-bottom:1px solid #0284c7; padding:6px 12px; align-items:center; justify-content:space-between; flex-shrink:0;">
      <div style="display:flex; align-items:center; gap:8px; overflow:hidden;">
        <span style="font-size:1.2rem;">🅿️</span>
        <div style="overflow:hidden;">
          <div id="drive-parking-name" style="font-size:0.78rem; font-weight:800; color:#7dd3fc; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Official Parking</div>
          <div id="drive-parking-note" style="font-size:0.68rem; color:#bae6fd; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">Covered Visitor Parking</div>
        </div>
      </div>
      <button type="button" id="drive-set-parking-btn" style="background:#0284c7; color:#fff; border:none; padding:5px 10px; border-radius:6px; font-size:0.72rem; font-weight:800; cursor:pointer; flex-shrink:0;">
        Route to Parking ➔
      </button>
    </div>

    <!-- Map Viewport -->
    <div style="flex:1; position:relative; overflow:hidden;">
      <div id="aeron-drive-map-el" style="width:100%; height:100%; background:#0b1120;"></div>

      <!-- Speedometer -->
      <div style="position:absolute; top:12px; left:12px; z-index:1000; background:rgba(15,23,42,0.92); border:1.5px solid rgba(56,189,248,0.4); border-radius:14px; padding:10px 14px; box-shadow:0 8px 24px rgba(0,0,0,0.6); display:flex; align-items:center; gap:12px;">
        <div style="text-align:center;">
          <div id="drive-speed-val" style="font-family:monospace; font-size:1.9rem; font-weight:900; color:#fff; line-height:1;">0</div>
          <div style="font-size:0.60rem; font-weight:800; color:#38bdf8; letter-spacing:0.05em; margin-top:2px;">KM/H</div>
        </div>
        <div style="width:1px; height:32px; background:rgba(255,255,255,0.15);"></div>
        <div style="width:34px; height:34px; border-radius:50%; border:3px solid #ef4444; background:#fff; color:#000; font-weight:900; font-size:0.72rem; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 8px rgba(0,0,0,0.4);" title="Highway Speed Limit">
          120
        </div>
      </div>

      <!-- Floating Map Controls -->
      <div style="position:absolute; top:12px; right:12px; z-index:1000; display:flex; flex-direction:column; gap:8px;">
        <button type="button" id="drive-camera-mode-btn" title="Toggle 3D Heading / North Up" style="background:#0284c7; color:#fff; border:none; width:42px; height:42px; border-radius:12px; font-size:1.1rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
          🧭
        </button>
        <button type="button" id="drive-zoom-in-btn" title="Zoom In" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:42px; height:42px; border-radius:12px; font-size:1.2rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          +
        </button>
        <button type="button" id="drive-zoom-out-btn" title="Zoom Out" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:42px; height:42px; border-radius:12px; font-size:1.2rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          −
        </button>
        <button type="button" id="drive-recenter-btn" title="Center on Vehicle" style="background:#0284c7; color:#fff; border:none; width:42px; height:42px; border-radius:12px; font-size:1.1rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
          🎯
        </button>
      </div>

      <!-- MAIN BOTTOM BAR: START DRIVE & DRIVER REPORTS -->
      <div style="position:absolute; bottom:12px; left:12px; right:12px; z-index:2000; display:flex; gap:8px; align-items:center;">
        <!-- UNMISSABLE START DRIVE BUTTON -->
        <button type="button" id="drive-start-toggle-btn" style="flex:2; background:linear-gradient(135deg, #10b981, #059669); color:#000; border:none; border-radius:14px; height:48px; padding:0 14px; font-size:0.95rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:8px; box-shadow:0 6px 20px rgba(16,185,129,0.6); transition:all 0.2s ease;">
          <span style="font-size:1.2rem;">▶</span>
          <span>Start Drive</span>
        </button>

        <!-- Driver Reports -->
        <button type="button" class="drive-report-btn" data-type="traffic" style="flex:0.8; background:rgba(15,23,42,0.92); border:1px solid rgba(251,191,36,0.5); border-radius:12px; height:48px; color:#fff; font-size:0.68rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <span>🚗</span><span>Traffic</span>
        </button>
        <button type="button" class="drive-report-btn" data-type="radar" style="flex:0.8; background:rgba(15,23,42,0.92); border:1px solid rgba(239,68,68,0.5); border-radius:12px; height:48px; color:#fff; font-size:0.68rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <span>📸</span><span>Radar</span>
        </button>
        <button type="button" class="drive-report-btn" data-type="police" style="flex:0.8; background:rgba(15,23,42,0.92); border:1px solid rgba(56,189,248,0.5); border-radius:12px; height:48px; color:#fff; font-size:0.68rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center; justify-content:center;">
          <span>🚓</span><span>Police</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  updateParkingPrompt();

  function updateParkingPrompt() {
    const promptEl = overlay.querySelector('#drive-parking-prompt');
    if (!promptEl) return;
    const venue = POPULAR_VENUES_WITH_PARKING.find(v =>
      v.name.toLowerCase() === activeDest.name.toLowerCase() ||
      v.parking?.name.toLowerCase() === activeDest.name.toLowerCase()
    );

    if (venue && venue.parking && activeDest.name !== venue.parking.name) {
      activeParking = venue.parking;
      overlay.querySelector('#drive-parking-name').textContent = venue.parking.name;
      overlay.querySelector('#drive-parking-note').textContent = venue.parking.note;
      promptEl.style.display = 'flex';
    } else {
      promptEl.style.display = 'none';
    }
  }

  // Parking Button Listener
  overlay.querySelector('#drive-set-parking-btn')?.addEventListener('click', () => {
    if (activeParking) {
      activeDest = { name: activeParking.name, lat: activeParking.lat, lng: activeParking.lng };
      localStorage.setItem(LAST_DRIVE_DEST_KEY, JSON.stringify(activeDest));
      updateParkingPrompt();
      drawDriveNavigation();
      showFlightAlertBanner('🅿️ Parking Destination Set', `Navigating to ${activeParking.name}`);
    }
  });

  // START DRIVE BUTTON TOGGLE
  const startBtn = overlay.querySelector('#drive-start-toggle-btn');
  startBtn?.addEventListener('click', () => {
    isNavigating = !isNavigating;
    if (isNavigating) {
      startBtn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
      startBtn.style.color = '#fff';
      startBtn.style.boxShadow = '0 6px 20px rgba(239,68,68,0.6)';
      startBtn.innerHTML = '<span style="font-size:1.2rem;">⏹</span><span>Stop Drive</span>';

      playCabinChime();
      showFlightAlertBanner('🚗 Navigation Active', `Following fastest route to ${activeDest.name}`);

      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const turnTxt = overlay.querySelector('#drive-turn-text')?.textContent || '';
          const utterance = new SpeechSynthesisUtterance(`Starting drive to ${activeDest.name}. ${turnTxt}`);
          utterance.rate = 0.95;
          window.speechSynthesis.speak(utterance);
        }
      } catch {}

      if (driveMap) driveMap.setView([currentCoords.lat, currentCoords.lng], 16);
    } else {
      startBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      startBtn.style.color = '#000';
      startBtn.style.boxShadow = '0 6px 20px rgba(16,185,129,0.6)';
      startBtn.innerHTML = '<span style="font-size:1.2rem;">▶</span><span>Start Drive</span>';
    }
  });

  // Close Navigation
  overlay.querySelector('#close-drive-btn').addEventListener('click', () => {
    stopLiveGpsTracking();
    if (driveMap) {
      driveMap.remove();
      driveMap = null;
    }
    overlay.remove();
  });

  // Resume Drive Button
  if (savedDest) {
    overlay.querySelector('#resume-drive-yes-btn')?.addEventListener('click', () => {
      activeDest = savedDest;
      overlay.querySelector('#drive-resume-banner')?.remove();
      updateParkingPrompt();
      drawDriveNavigation();
      showFlightAlertBanner('🚗 Drive Resumed', `Continuing navigation to ${savedDest.name}`);
    });
    overlay.querySelector('#resume-drive-no-btn')?.addEventListener('click', () => {
      localStorage.removeItem(LAST_DRIVE_DEST_KEY);
      overlay.querySelector('#drive-resume-banner')?.remove();
    });
  }

  // Quick Category Chips
  overlay.querySelectorAll('.drive-cat-chip').forEach(chip => {
    chip.addEventListener('click', async () => {
      const query = chip.getAttribute('data-query');
      const searchInput = document.getElementById('drive-global-search-input');
      if (searchInput) searchInput.value = chip.textContent;
      triggerDriveSearch(query);
    });
  });

  // Search Autocomplete
  const searchInput = overlay.querySelector('#drive-global-search-input');
  const resultsBox = overlay.querySelector('#drive-search-results');
  let debounceTimer = null;

  async function triggerDriveSearch(query) {
    resultsBox.innerHTML = '<div style="padding:10px; color:#38bdf8; font-size:0.8rem;">Searching closest places...</div>';
    resultsBox.style.display = 'block';

    const places = await searchWorldwidePlaces(query, currentCoords);
    if (places.length === 0) {
      resultsBox.innerHTML = '<div style="padding:10px; color:#94a3b8; font-size:0.8rem;">No places found. Tap map to select destination.</div>';
      return;
    }

    resultsBox.innerHTML = places.map((p, idx) => `
      <div class="search-place-item" data-idx="${idx}" style="padding:10px 12px; border-bottom:1px solid rgba(255,255,255,0.08); cursor:pointer; display:flex; align-items:center; justify-content:space-between;">
        <div style="overflow:hidden; padding-right:8px;">
          <div style="color:#fff; font-weight:700; font-size:0.84rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
            ${p.isParking ? '🅿️ ' : ''}${p.name}
          </div>
          <div style="color:#94a3b8; font-size:0.70rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.full}</div>
        </div>
        <div style="text-align:right; flex-shrink:0;">
          <span style="background:${p.isParking ? '#0284c7' : '#1e293b'}; color:#fff; font-size:0.68rem; font-weight:800; padding:2px 6px; border-radius:4px; border:1px solid ${p.isParking ? '#38bdf8' : '#475569'};">${p.distKm.toFixed(1)} km</span>
          <div style="font-size:0.65rem; color:#4ade80; margin-top:2px;">~${p.estMins} min</div>
        </div>
      </div>
    `).join('');

    resultsBox.querySelectorAll('.search-place-item').forEach(item => {
      item.addEventListener('click', () => {
        const idx = parseInt(item.getAttribute('data-idx'), 10);
        const chosen = places[idx];
        if (chosen) {
          activeDest = { name: chosen.name, lat: chosen.lat, lng: chosen.lng };
          localStorage.setItem(LAST_DRIVE_DEST_KEY, JSON.stringify(activeDest));
          resultsBox.style.display = 'none';
          searchInput.value = chosen.name;
          updateParkingPrompt();
          drawDriveNavigation();
        }
      });
    });
  }

  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const val = e.target.value;
    if (val.trim().length < 2) {
      resultsBox.style.display = 'none';
      return;
    }
    debounceTimer = setTimeout(() => triggerDriveSearch(val), 350);
  });

  // Map Controls
  overlay.querySelector('#drive-zoom-in-btn')?.addEventListener('click', () => driveMap?.zoomIn());
  overlay.querySelector('#drive-zoom-out-btn')?.addEventListener('click', () => driveMap?.zoomOut());
  overlay.querySelector('#drive-recenter-btn')?.addEventListener('click', () => {
    if (driveMap) driveMap.setView([currentCoords.lat, currentCoords.lng], 16, { animate: true });
  });

  overlay.querySelector('#drive-camera-mode-btn')?.addEventListener('click', () => {
    isHeadingUpMode = !isHeadingUpMode;
    const btn = overlay.querySelector('#drive-camera-mode-btn');
    if (btn) btn.textContent = isHeadingUpMode ? '⬆️' : '🧭';
    showFlightAlertBanner(
      isHeadingUpMode ? '🧭 3D Heading-Up View' : '🧭 North-Up View',
      isHeadingUpMode ? 'Camera follows vehicle direction' : 'Camera locked to North'
    );
    updateCarChevronMarker(currentCoords.lat, currentCoords.lng, currentHeading);
  });

  // Driver Reports
  overlay.querySelectorAll('.drive-report-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      playCabinChime();
      showFlightAlertBanner(`🚨 ${type.toUpperCase()} Reported`, 'Shared with live AERON drivers in area.');
    });
  });

  // Initial GPS Lock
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

// LIVE GPS TRACKING
function startLiveGpsTracking() {
  if (!navigator.geolocation) return;
  if (gpsWatchId !== null) navigator.geolocation.clearWatch(gpsWatchId);

  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const now = Date.now();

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

      if (lastGpsPos && (lastGpsPos.lat !== lat || lastGpsPos.lng !== lng)) {
        currentHeading = calculateBearing(lastGpsPos.lat, lastGpsPos.lng, lat, lng);
      } else if (typeof pos.coords.heading === 'number' && !isNaN(pos.coords.heading)) {
        currentHeading = pos.coords.heading;
      }

      lastGpsPos = { lat, lng };
      lastGpsTime = now;
      currentCoords = { lat, lng };

      const speedEl = document.getElementById('drive-speed-val');
      if (speedEl) speedEl.textContent = speedKmH;

      updateCarChevronMarker(lat, lng, currentHeading);

      if (isNavigating && driveMap) {
        driveMap.panTo([lat, lng], { animate: true, duration: 0.8 });
      }
    },
    () => {},
    { enableHighAccuracy: true, maximumAge: 2000, timeout: 8000 }
  );
}

function stopLiveGpsTracking() {
  if (gpsWatchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
  }
  isNavigating = false;
}

function updateCarChevronMarker(lat, lng, heading) {
  if (!window.L || !driveMap) return;

  const rotation = isHeadingUpMode ? 0 : heading;
  const iconHtml = `
    <div style="width:36px; height:36px; display:flex; align-items:center; justify-content:center; transform:rotate(${rotation}deg); filter:drop-shadow(0 4px 10px rgba(56,189,248,0.7));">
      <div style="width:0; height:0; border-left:11px solid transparent; border-right:11px solid transparent; border-bottom:24px solid #38bdf8;"></div>
    </div>
  `;

  const chevronIcon = window.L.divIcon({
    html: iconHtml,
    className: 'aeron-car-chevron',
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  if (!driveCarChevron) {
    driveCarChevron = window.L.marker([lat, lng], { icon: chevronIcon, zIndexOffset: 1000 }).addTo(driveMap);
  } else {
    driveCarChevron.setLatLng([lat, lng]);
    driveCarChevron.setIcon(chevronIcon);
  }
}

// DRAW REAL-WORLD VECTOR MAP AND ROUTE
async function drawDriveNavigation() {
  const L = await ensureLeaflet();
  const mapEl = document.getElementById('aeron-drive-map-el');
  if (!L || !mapEl) return;

  if (!driveMap) {
    driveMap = L.map(mapEl, {
      zoomControl: false,
      attributionControl: false,
      minZoom: 3,
      maxZoom: 19
    }).setView([currentCoords.lat, currentCoords.lng], 14);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19
    }).addTo(driveMap);

    driveMap.on('click', (e) => {
      activeDest = { name: 'Pinned Location', lat: e.latlng.lat, lng: e.latlng.lng };
      localStorage.setItem(LAST_DRIVE_DEST_KEY, JSON.stringify(activeDest));
      const promptEl = document.getElementById('drive-parking-prompt');
      if (promptEl) promptEl.style.display = 'none';
      drawDriveNavigation();
    });
  }

  driveRouteLayers.forEach(layer => layer.remove());
  driveRouteLayers = [];

  const destLabel = document.getElementById('drive-dest-label');
  if (destLabel) destLabel.textContent = activeDest.name;

  const routeData = await calculateRoadRoute(currentCoords, activeDest);

  const turnIconEl = document.getElementById('drive-turn-icon');
  if (turnIconEl) turnIconEl.textContent = routeData.turnIcon || '↱';
  const turnTxtEl = document.getElementById('drive-turn-text');
  if (turnTxtEl) turnTxtEl.textContent = routeData.stepText;
  const etaTxtEl = document.getElementById('drive-eta-txt');
  if (etaTxtEl) etaTxtEl.textContent = routeData.etaStr;
  const distTxtEl = document.getElementById('drive-dist-txt');
  if (distTxtEl) distTxtEl.textContent = `${routeData.distKm} km • ${routeData.durationMins} min`;

  const polylineGlow = L.polyline(routeData.coords, {
    color: '#0284c7',
    weight: 9,
    opacity: 0.5,
    lineCap: 'round',
    lineJoin: 'round'
  }).addTo(driveMap);
  driveRouteLayers.push(polylineGlow);

  const polylineMain = L.polyline(routeData.coords, {
    color: '#38bdf8',
    weight: 5,
    opacity: 0.95,
    lineCap: 'round',
    lineJoin: 'round'
  }).addTo(driveMap);
  driveRouteLayers.push(polylineMain);

  const destMarker = L.marker([activeDest.lat, activeDest.lng], {
    icon: L.divIcon({
      html: `
        <div style="background:#ef4444; border:2px solid #fff; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 14px rgba(239,68,68,0.7); font-size:0.9rem;">
          📍
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    })
  }).addTo(driveMap);
  driveRouteLayers.push(destMarker);

  updateCarChevronMarker(currentCoords.lat, currentCoords.lng, currentHeading);

  const bounds = L.latLngBounds([
    [currentCoords.lat, currentCoords.lng],
    [activeDest.lat, activeDest.lng]
  ]);
  driveMap.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
}

// MOUNT DRIVE LAUNCHERS & CLEAN FLIGHT TAB
export function mountAeronDriveLaunchers() {
  if (typeof document === 'undefined') return;

  const topBtns = document.querySelector('.top-btns');
  if (topBtns && !document.getElementById('header-aeron-drive-btn')) {
    const drivePill = document.createElement('button');
    drivePill.type = 'button';
    drivePill.id = 'header-aeron-drive-btn';
    drivePill.className = 'pill-btn';
    drivePill.innerHTML = '🚗 Drive';
    drivePill.style.cssText = `
      background: linear-gradient(135deg, #0369a1, #0284c7);
      color: #fff; font-weight: 800; font-size: 0.78rem;
      border: 1px solid #38bdf8; box-shadow: 0 2px 8px rgba(2,132,199,0.4);
    `;
    drivePill.addEventListener('click', () => openAeronDrive());
    topBtns.prepend(drivePill);
  }

  cleanUpFlightTab();
}

function cleanUpFlightTab() {
  const tabFlight = document.getElementById('tab-flight');
  if (!tabFlight) return;

  // Remove leftover Pro plans buttons
  const proBtn = tabFlight.querySelector('#open-pro-plans');
  if (proBtn) proBtn.remove();
  const proEntries = tabFlight.querySelectorAll('.pro-entry');
  proEntries.forEach(el => el.remove());

  // Ground Nav Card on Flight Tab
  if (!document.getElementById('flight-ground-nav-card')) {
    const card = document.createElement('div');
    card.id = 'flight-ground-nav-card';
    card.className = 'card';
    card.style.cssText = `
      margin-top: 12px; padding: 14px 16px; border-radius: 14px;
      background: linear-gradient(145deg, rgba(15,23,42,0.92), rgba(7,11,20,0.95));
      border: 1px solid rgba(56,189,248,0.3);
      cursor: pointer; display: flex; align-items: center; justify-content: space-between;
      box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    `;
    card.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px;">
        <div style="background:#0284c7; width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1.4rem;">
          🚗
        </div>
        <div>
          <div style="font-weight:800; font-size:0.92rem; color:#fff;">Airport Ground Navigation & Transfers</div>
          <div style="font-size:0.75rem; color:#94a3b8; margin-top:2px;">Waze 3D driving, traffic routes, parking & radar</div>
        </div>
      </div>
      <div style="color:#38bdf8; font-weight:900; font-size:1.1rem;">➔</div>
    `;
    card.addEventListener('click', () => openAeronDrive());
    tabFlight.querySelector('.card')?.after(card);
  }
}

// 5TH TAB (SETTINGS / VIP STUDIO)
export function mountFifthTab() {
  if (typeof document === 'undefined') return;
  const dock = document.querySelector('.tab-dock');
  const shell = document.querySelector('.app-shell');
  if (!dock || !shell || document.getElementById('aeron-5th-tab-btn')) return;

  dock.style.gridTemplateColumns = 'repeat(5, minmax(0, 1fr))';

  const isOwner = hasOwnerPass();
  const tabBtn = document.createElement('button');
  tabBtn.type = 'button';
  tabBtn.id = 'aeron-5th-tab-btn';
  tabBtn.className = 'tab-btn';
  tabBtn.setAttribute('data-tab', 'settings');
  tabBtn.innerHTML = isOwner ? '👑 VIP' : '⚙️ Settings';

  dock.appendChild(tabBtn);

  const panel = document.createElement('section');
  panel.id = 'tab-settings';
  panel.className = 'tab-panel';
  renderFifthPanelContent(panel);
  shell.appendChild(panel);

  const allTabs = dock.querySelectorAll('.tab-btn');
  const allPanels = shell.querySelectorAll('.tab-panel');

  const switchTab = (targetBtn, targetPanel) => {
    allTabs.forEach(b => b.classList.remove('active'));
    allPanels.forEach(p => {
      p.classList.remove('active');
      p.style.removeProperty('display');
    });
    targetBtn.classList.add('active');
    targetPanel.classList.add('active');
    targetPanel.style.removeProperty('display');
  };

  tabBtn.addEventListener('click', () => switchTab(tabBtn, panel));

  allTabs.forEach(btn => {
    if (btn === tabBtn) return;
    const tabName = btn.getAttribute('data-tab');
    const matchedPanel = document.getElementById(`tab-${tabName}`);
    if (matchedPanel) {
      btn.addEventListener('click', () => switchTab(btn, matchedPanel));
    }
  });
}

export function renderFifthPanelContent(panel) {
  const isOwner = hasOwnerPass();
  const savedLang = localStorage.getItem(LANG_KEY) || 'en';

  panel.innerHTML = `
    <div style="padding:16px; font-family:system-ui, sans-serif;">
      <!-- Language Selector -->
      <div class="card" style="margin-bottom:14px; padding:14px; border-radius:14px; background:var(--bg-card); border:1px solid var(--border);">
        <h4 style="margin:0 0 8px; font-size:0.95rem; font-weight:800; color:var(--text-main);">🌐 Language / שפה / لغة</h4>
        <select id="settings-lang-select" style="width:100%; padding:10px; background:var(--bg-primary); border:1px solid var(--border); border-radius:8px; color:var(--text-main); font-size:0.85rem;">
          ${WORLD_LANGUAGES.map(l => `
            <option value="${l.code}" ${l.code === savedLang ? 'selected' : ''}>${l.flag} ${l.name}</option>
          `).join('')}
        </select>
      </div>

      <!-- Navigation Launcher Card -->
      <div class="card" style="margin-bottom:14px; padding:14px; border-radius:14px; background:var(--bg-card); border:1px solid var(--border); cursor:pointer;" id="panel-open-drive-btn">
        <div style="display:flex; align-items:center; justify-content:space-between;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:1.8rem;">🚗</span>
            <div>
              <div style="font-weight:900; font-size:0.95rem; color:#38bdf8;">AERON Drive Navigation</div>
              <div style="font-size:0.75rem; color:#94a3b8;">Waze 3D follow, fastest route, parking & radar alerts</div>
            </div>
          </div>
          <span style="color:#38bdf8; font-weight:900;">➔</span>
        </div>
      </div>

      <!-- Themes Studio -->
      <div class="card" style="padding:14px; border-radius:14px; background:var(--bg-card); border:1px solid var(--border);">
        <h4 style="margin:0 0 10px; font-size:0.95rem; font-weight:800; color:var(--text-main);">🎨 Color Themes (VIP Studio)</h4>
        <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
          ${Object.entries(VIP_THEMES).map(([k, v]) => `
            <button type="button" class="vip-theme-btn" data-theme="${k}" style="padding:10px; border-radius:8px; border:1px solid ${v.border}; background:${v.bg}; color:${v.fg}; font-size:0.78rem; font-weight:800; cursor:pointer;">
              ${v.name}
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;

  panel.querySelector('#panel-open-drive-btn')?.addEventListener('click', () => openAeronDrive());

  panel.querySelector('#settings-lang-select')?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
    showFlightAlertBanner('🌐 Language Changed', 'Interface and layout updated successfully.');
  });

  panel.querySelectorAll('.vip-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const themeKey = btn.getAttribute('data-theme');
      applyVIPTheme(themeKey);
      showFlightAlertBanner('🎨 VIP Theme Set', `Applied ${VIP_THEMES[themeKey].name}.`);
    });
  });
}

// SETUP & TRIPLE TAP OWNER PASS
export function setup() {
  if (typeof document === 'undefined') return;

  const init = () => {
    enableFingerPinchZoom();
    fixDestinationAirportAndGPS();
    mountFifthTab();
    mountAeronDriveLaunchers();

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
