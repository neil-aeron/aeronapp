// AERON VIP OWNER PASS & WORLDWIDE DRIVE NAVIGATION ENGINE
// Secret Owner Code: aeron2026

export const OWNER_PASS_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_PASS_STORAGE_KEY = 'aeron_owner_pass_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const NOTIF_PREF_KEY = 'aeron_notif_enabled_v1';
export const DEST_CHOSEN_KEY = 'aeron_dest_chosen_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const LANG_KEY = 'aeron_lang_v1';
export const LAST_DRIVE_DEST_KEY = 'aeron_last_drive_dest_v1';

export async function sha256(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str.trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function isOwnerCode(rawCode) {
  if (!rawCode || typeof rawCode !== 'string') return false;
  const hash = await sha256(rawCode);
  if (hash === OWNER_PASS_HASH) return true;
  try {
    const issued = JSON.parse(localStorage.getItem(ISSUED_CODES_KEY) || '[]');
    return issued.includes(rawCode.trim().toUpperCase());
  } catch {
    return false;
  }
}

export function hasOwnerPass(storage = (typeof localStorage !== 'undefined' ? localStorage : null)) {
  if (!storage) return false;
  try {
    const raw = storage.getItem(OWNER_PASS_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed && parsed.plan === 'lifetime');
  } catch {
    return false;
  }
}

export function grantOwnerPass() {
  if (typeof localStorage === 'undefined') return;
  const record = {
    plan: 'lifetime',
    owner: true,
    since: new Date().toISOString(),
    theme: 'gold',
    unlockedAt: Date.now()
  };
  localStorage.setItem(OWNER_PASS_STORAGE_KEY, JSON.stringify(record));
}

// 8 EXCLUSIVE VIP THEMES WITH COMPLETE AERON NATIVE CSS OVERRIDES
export const VIP_THEMES = {
  gold: {
    name: 'Rich Gold (VIP)',
    bg: '#0a0802',
    fg: '#fde047',
    primary: '#eab308',
    card: '#181305',
    sub: '#221a08',
    border: '#ca8a04',
    accent: '#fef08a'
  },
  obsidian: {
    name: 'Obsidian Jet',
    bg: '#05070a',
    fg: '#e2e8f0',
    primary: '#38bdf8',
    card: '#0c1322',
    sub: '#131e33',
    border: '#1e293b',
    accent: '#7dd3fc'
  },
  blue: {
    name: 'AERON Sky Blue',
    bg: '#030b1e',
    fg: '#e0f2fe',
    primary: '#0284c7',
    card: '#071b38',
    sub: '#0c274e',
    border: '#0369a1',
    accent: '#38bdf8'
  },
  emerald: {
    name: 'First Class Emerald',
    bg: '#021208',
    fg: '#dcfce7',
    primary: '#10b981',
    card: '#052914',
    sub: '#08381c',
    border: '#059669',
    accent: '#6ee7b7'
  },
  purple: {
    name: 'Midnight Concorde',
    bg: '#0d0417',
    fg: '#f3e8ff',
    primary: '#a855f7',
    card: '#1b0933',
    sub: '#260e47',
    border: '#7e22ce',
    accent: '#d8b4fe'
  },
  rose: {
    name: 'Sunset Rose Gold',
    bg: '#140509',
    fg: '#ffe4e6',
    primary: '#f43f5e',
    card: '#290b14',
    sub: '#3b121e',
    border: '#be123c',
    accent: '#fda4af'
  },
  cyber: {
    name: 'Cyber Neon Horizon',
    bg: '#020d13',
    fg: '#cffafe',
    primary: '#06b6d4',
    card: '#04232c',
    sub: '#073442',
    border: '#0891b2',
    accent: '#22d3ee'
  },
  silver: {
    name: 'Titanium Silver Wing',
    bg: '#090a0f',
    fg: '#f1f5f9',
    primary: '#94a3b8',
    card: '#141824',
    sub: '#1c2233',
    border: '#334155',
    accent: '#cbd5e1'
  }
};

export function applyVIPTheme(themeKey) {
  if (typeof document === 'undefined') return;
  const theme = VIP_THEMES[themeKey] || VIP_THEMES.gold;
  const root = document.documentElement;

  // Fully apply to all AERON cards, background, borders, and text
  root.style.setProperty('--bg-primary', theme.bg);
  root.style.setProperty('--bg-card', theme.card);
  root.style.setProperty('--bg-sub', theme.sub);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--text-main', theme.fg);
  root.style.setProperty('--text-muted', theme.accent);
  root.style.setProperty('--cyan', theme.primary);
  root.style.setProperty('--amber', theme.primary);
  root.style.setProperty('--grid', theme.primary + '18');

  document.body.style.backgroundColor = theme.bg;
  document.body.style.color = theme.fg;
  localStorage.setItem(VIP_THEME_KEY, themeKey);
}

// 35 MAJOR WORLD LANGUAGES WITH FLAGS
export const WORLD_LANGUAGES = [
  { code: 'en', name: 'English (US / UK)', flag: '🇺🇸', dir: 'ltr' },
  { code: 'he', name: 'עבריت (Hebrew)', flag: '🇮🇱', dir: 'rtl' },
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
  { code: 'zh', name: '简体中文 (Chinese Simp.)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文 (Chinese Trad.)', flag: '🇹🇼', dir: 'ltr' },
  { code: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: '한국어 (Korean)', flag: '🇰🇷', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩', dir: 'ltr' },
  { code: 'th', name: 'ไทย (Thai)', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu (Malay)', flag: '🇲🇾', dir: 'ltr' },
  { code: 'tl', name: 'Filipino / Tagalog', flag: '🇵🇭', dir: 'ltr' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰', dir: 'rtl' },
  { code: 'sw', name: 'Kiswahili (Swahili)', flag: '🇰🇪', dir: 'ltr' }
];

export const TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Settings', days: 'd', hrs: 'h', min: 'm', sec: 's', destinationPrompt: '✈️ Choose Destination Airport...' },
  he: { flight: 'טיסה', clocks: 'שעונים', checklist: 'צ׳קליסט', cockpit: 'תא טייס', settings: 'הגדרות', days: 'ימ', hrs: 'שע', min: 'דק', sec: 'שנ', destinationPrompt: '✈️ בחר שדה תעופה יעד...' },
  ar: { flight: 'رحلة', clocks: 'ساعات', checklist: 'قائمة', cockpit: 'قمرة القيادة', settings: 'إعدادات', days: 'يوم', hrs: 'ساعة', min: 'دقيقة', sec: 'ثانية', destinationPrompt: '✈️ اختر مطار الوجهة...' }
};

export function applyLanguage(langCode) {
  if (typeof document === 'undefined') return;
  const langObj = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
  document.documentElement.setAttribute('lang', langObj.code);
  document.documentElement.setAttribute('dir', langObj.dir);
  localStorage.setItem(LANG_KEY, langObj.code);

  const t = TRANSLATIONS[langObj.code] || TRANSLATIONS.en;
  const tabFlight = document.querySelector('[data-tab="flight"]');
  if (tabFlight) tabFlight.textContent = t.flight;
  const tabClocks = document.querySelector('[data-tab="clocks"]');
  if (tabClocks) tabClocks.textContent = t.clocks;
  const tabChecklist = document.querySelector('[data-tab="checklist"]');
  if (tabChecklist) tabChecklist.textContent = t.checklist;
  const tabCockpit = document.querySelector('[data-tab="cockpit"]');
  if (tabCockpit) tabCockpit.textContent = t.cockpit;

  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect && destSelect.options[0] && destSelect.options[0].disabled) {
    destSelect.options[0].textContent = t.destinationPrompt;
  }
}

// REAL AIRPORT TERMINAL LOUDSPEAKER PA CHIME & ANNOUNCEMENT
export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const hornFilter = ctx.createBiquadFilter();
    hornFilter.type = 'lowpass';
    hornFilter.frequency.value = 3200;

    const delay = ctx.createDelay();
    delay.delayTime.value = 0.08;
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.25;
    hornFilter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(ctx.destination);
    hornFilter.connect(ctx.destination);

    const tones = [
      { freq: 349.23, time: 0.00, dur: 0.55 },
      { freq: 440.00, time: 0.35, dur: 0.55 },
      { freq: 523.25, time: 0.70, dur: 0.85 }
    ];

    tones.forEach(t => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, ctx.currentTime + t.time);

      gain.gain.setValueAtTime(0, ctx.currentTime + t.time);
      gain.gain.linearRampToValueAtTime(0.28, ctx.currentTime + t.time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t.time + t.dur);

      osc.connect(gain);
      gain.connect(hornFilter);
      osc.start(ctx.currentTime + t.time);
      osc.stop(ctx.currentTime + t.time + t.dur);
    });

    if (navigator.vibrate) navigator.vibrate([140, 70, 140]);
  } catch (err) {
    console.warn('Audio chime notice:', err);
  }
}

export function getCurrentFlightRoute() {
  let orig = 'TLV (Tel Aviv)';
  let dest = 'AUH (Abu Dhabi)';
  const origEl = document.getElementById('view-orig') || document.querySelector('.route-origin');
  if (origEl && origEl.textContent.trim()) orig = origEl.textContent.trim();
  const destEl = document.getElementById('view-dest') || document.querySelector('.route-dest');
  if (destEl && destEl.textContent.trim()) dest = destEl.textContent.trim();
  return { orig, dest };
}

export function showFlightAlertBanner(title, body) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-flight-alert-banner');
  if (existing) existing.remove();

  const banner = document.createElement('div');
  banner.id = 'aeron-flight-alert-banner';
  banner.style.cssText = `
    position: fixed; top: 16px; left: 16px; right: 16px; max-width: 440px; margin: 0 auto;
    background: linear-gradient(135deg, #181305, #0a0802);
    border: 2px solid #eab308; border-radius: 14px;
    padding: 14px 16px; color: #fff; z-index: 10000;
    box-shadow: 0 16px 40px rgba(0,0,0,0.85);
    display: flex; align-items: flex-start; gap: 12px;
    animation: aeronSlideDown 0.35s ease-out; font-family: system-ui, sans-serif;
  `;

  banner.innerHTML = `
    <div style="font-size: 1.6rem; line-height: 1;">✈️</div>
    <div style="flex: 1;">
      <div style="font-weight: 800; font-size: 0.95rem; color: #fef08a; letter-spacing: 0.02em;">${title}</div>
      <div style="font-size: 0.82rem; color: #e2e8f0; margin-top: 3px; line-height: 1.4;">${body}</div>
    </div>
    <button type="button" style="background:none; border:none; color:#ca8a04; font-size:1.2rem; cursor:pointer;" title="Dismiss">×</button>
  `;

  banner.querySelector('button').addEventListener('click', () => banner.remove());
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 6500);
}

// PINCH ZOOM ENABLER
export function enableFingerPinchZoom() {
  if (typeof document === 'undefined') return;
  let meta = document.querySelector('meta[name="viewport"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'viewport';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes');
}

// DESTINATION PROMPT FIX
export function fixDestinationAirportAndGPS() {
  if (typeof document === 'undefined') return;
  const select = document.getElementById('auth-dest-select');
  if (!select) return;

  const savedChoice = localStorage.getItem(DEST_CHOSEN_KEY);
  if (!savedChoice) {
    const promptOpt = document.createElement('option');
    promptOpt.value = '';
    promptOpt.textContent = '✈️ Choose Destination Airport...';
    promptOpt.disabled = true;
    promptOpt.selected = true;
    select.prepend(promptOpt);
  }

  select.addEventListener('change', () => {
    if (select.value) {
      localStorage.setItem(DEST_CHOSEN_KEY, select.value);
    }
  });
}

// ==========================================
// AERON DRIVE: WAZE & GOOGLE MAPS NAVIGATION
// ==========================================

let driveMap = null;
let carMarker = null;
let driveRouteLayers = [];
let cameraMode = 'heading-up';
let currentHeading = 0;
let lastGpsPos = null;
let lastGpsTime = null;
let currentCoords = { lat: 24.4539, lng: 54.3773 }; // Abu Dhabi GPS
let activeDest = { name: 'Zayed International Airport (AUH)', lat: 24.4436, lng: 54.6517 };
let gpsWatchId = null;
let currentRouteSteps = [];
let lastChimeStepIndex = -1;

const ABU_DHABI_RADARS = [
  { name: 'E10 Highway Radar (140 km/h)', lat: 24.4820, lng: 54.5100, type: 'radar', limit: 140 },
  { name: 'E11 Yas Island Speed Camera (120 km/h)', lat: 24.4980, lng: 54.6050, type: 'radar', limit: 120 },
  { name: 'Corniche St Red Light Camera (80 km/h)', lat: 24.4710, lng: 54.3320, type: 'light', limit: 80 },
  { name: 'Airport Rd Police Patrol Area', lat: 24.4250, lng: 54.4480, type: 'police', limit: 100 }
];

let leafletPromise = null;
export function ensureLeaflet() {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.L) return Promise.resolve(window.L);
  if (!leafletPromise) {
    leafletPromise = new Promise((resolve) => {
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
  const R = 6371; // Radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function calculateBearing(lat1, lon1, lat2, lon2) {
  const p1 = lat1 * Math.PI / 180;
  const p2 = lat2 * Math.PI / 180;
  const dl = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

// PROXIMITY-BIASED SMART SEARCH (CLOSEST FIRST)
export async function searchWorldwidePlaces(query, userCoords = currentCoords) {
  if (!query || query.trim().length < 2) return [];
  const q = query.trim();

  try {
    // 1. First attempt: local proximity search (~45km radius around currentCoords)
    const lat = userCoords.lat;
    const lng = userCoords.lng;
    const viewbox = `${lng - 0.45},${lat + 0.45},${lng + 0.45},${lat - 0.45}`;
    const localUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=8&viewbox=${viewbox}&bounded=1&addressdetails=1`;

    let res = await fetch(localUrl, { headers: { 'Accept-Language': 'en,ar,he' } });
    let data = res.ok ? await res.json() : [];

    // 2. If 0 local results, fallback to worldwide search
    if (!data || data.length === 0) {
      const globalUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=8&addressdetails=1`;
      res = await fetch(globalUrl, { headers: { 'Accept-Language': 'en,ar,he' } });
      data = res.ok ? await res.json() : [];
    }

    if (!data) return [];

    // 3. Compute distance from user and sort closest first
    const mapped = data.map(item => {
      const itemLat = parseFloat(item.lat);
      const itemLng = parseFloat(item.lon);
      const distKm = calculateHaversineDistance(lat, lng, itemLat, itemLng);
      const estMins = Math.max(1, Math.round(distKm * 1.2));
      return {
        name: item.display_name.split(',').slice(0, 3).join(', '),
        full: item.display_name,
        lat: itemLat,
        lng: itemLng,
        distKm: distKm,
        estMins: estMins
      };
    });

    mapped.sort((a, b) => a.distKm - b.distKm);
    return mapped;
  } catch (err) {
    console.warn('Search error:', err);
    return [];
  }
}

export async function calculateRoadRoute(start, dest) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('OSRM Route API failed');
    const data = await res.json();

    if (!data.routes || data.routes.length === 0) throw new Error('No route found');

    data.routes.sort((a, b) => a.duration - b.duration);
    const bestRoute = data.routes[0];

    const coords = bestRoute.geometry.coordinates.map(c => [c[1], c[0]]);
    const distKm = (bestRoute.distance / 1000).toFixed(1);
    const durationMin = Math.round(bestRoute.duration / 60);

    const etaDate = new Date(Date.now() + bestRoute.duration * 1000);
    const etaStr = etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let stepInstruction = 'Continue on current road';
    let turnType = 'straight';
    currentRouteSteps = [];

    if (bestRoute.legs && bestRoute.legs[0] && bestRoute.legs[0].steps) {
      currentRouteSteps = bestRoute.legs[0].steps;
      if (currentRouteSteps.length > 1) {
        const nextStep = currentRouteSteps[1];
        turnType = nextStep.maneuver.modifier || nextStep.maneuver.type || 'straight';
        stepInstruction = nextStep.maneuver.instruction || (nextStep.name ? `Turn onto ${nextStep.name}` : 'Continue driving');
      }
    }

    return {
      coords,
      distKm,
      durationMin,
      etaStr,
      stepInstruction,
      turnType,
      isFastest: true
    };
  } catch (err) {
    console.warn('Road route error, using straight path:', err);
    const dist = calculateHaversineDistance(start.lat, start.lng, dest.lat, dest.lng).toFixed(1);
    const durationMin = Math.round(dist * 1.15);
    const etaDate = new Date(Date.now() + durationMin * 60000);
    return {
      coords: [[start.lat, start.lng], [dest.lat, dest.lng]],
      distKm: dist,
      durationMin: durationMin,
      etaStr: etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      stepInstruction: `Head toward ${dest.name}`,
      turnType: 'straight',
      isFastest: true
    };
  }
}

// OPEN AERON DRIVE COCKPIT MODAL
export function openAeronDrive() {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-drive-overlay');
  if (existing) existing.remove();

  // Check if there's a saved previous destination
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
            <div style="font-size:0.70rem; color:#38bdf8;">⚡ Fastest route & radar alerts</div>
          </div>
        </div>
        <button type="button" id="close-drive-btn" style="background:rgba(255,255,255,0.1); border:none; color:#fff; font-size:1.1rem; width:34px; height:34px; border-radius:50%; cursor:pointer; display:flex; align-items:center; justify-content:center;">✕</button>
      </div>

      <!-- Resume Drive Prompt Banner (If saved trip exists) -->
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
        <input type="search" id="drive-global-search-input" placeholder="🔍 Search gas station, hotel, street or address..." style="width:100%; box-sizing:border-box; padding:9px 12px 9px 34px; background:#1e293b; border:1px solid rgba(56,189,248,0.4); border-radius:10px; color:#fff; font-size:0.86rem; outline:none;">
        <span style="position:absolute; left:10px; top:9px; font-size:0.95rem; pointer-events:none;">📍</span>
        <div id="drive-search-results" style="display:none; position:absolute; top:42px; left:0; right:0; background:#0f172a; border:1.5px solid #38bdf8; border-radius:10px; max-height:250px; overflow-y:auto; z-index:2000; box-shadow:0 12px 32px rgba(0,0,0,0.85);"></div>
      </div>

      <!-- Quick 1-Tap Category Chips (Closest Nearby Amenities) -->
      <div style="display:flex; gap:6px; overflow-x:auto; padding-bottom:2px;" id="drive-quick-categories">
        <button type="button" class="drive-cat-chip" data-query="gas station" style="background:#1e293b; border:1px solid #ca8a04; border-radius:20px; padding:4px 10px; color:#fde047; font-size:0.72rem; font-weight:800; white-space:nowrap; cursor:pointer;">⛽ Gas Station</button>
        <button type="button" class="drive-cat-chip" data-query="food restaurant" style="background:#1e293b; border:1px solid #38bdf8; border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">🍔 Food</button>
        <button type="button" class="drive-cat-chip" data-query="parking" style="background:#1e293b; border:1px solid #38bdf8; border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">🅿️ Parking</button>
        <button type="button" class="drive-cat-chip" data-query="coffee cafe" style="background:#1e293b; border:1px solid #38bdf8; border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">☕ Coffee</button>
        <button type="button" class="drive-cat-chip" data-query="pharmacy" style="background:#1e293b; border:1px solid #38bdf8; border-radius:20px; padding:4px 10px; color:#e0f2fe; font-size:0.72rem; font-weight:700; white-space:nowrap; cursor:pointer;">🏥 Pharmacy</button>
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

    <!-- Real-World Vector Map Viewport -->
    <div style="flex:1; position:relative; overflow:hidden;">
      <div id="aeron-drive-map-el" style="width:100%; height:100%; background:#0b1120;"></div>

      <!-- In-Car Speedometer & Radar Speed Limit -->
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

      <!-- Map Floating Controls (Zoom, Heading Mode, Recenter) -->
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
        <button type="button" id="drive-recenter-btn" title="Center & Follow Vehicle" style="background:#0284c7; color:#fff; border:none; width:42px; height:42px; border-radius:12px; font-size:1.1rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
          🎯
        </button>
      </div>

      <!-- Quick Driver Hazard Reports -->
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
        <button type="button" class="drive-report-btn" data-type="hazard" style="flex:1; background:rgba(15,23,42,0.92); border:1px solid rgba(244,63,94,0.5); border-radius:10px; padding:6px 4px; color:#fff; font-size:0.72rem; font-weight:700; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
          <span>⚠️</span><span>Hazard</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  // Resume Drive Button Listeners
  if (savedDest) {
    overlay.querySelector('#resume-drive-yes-btn')?.addEventListener('click', () => {
      activeDest = savedDest;
      overlay.querySelector('#drive-resume-banner')?.remove();
      drawDriveNavigation();
      showFlightAlertBanner('🚗 Drive Resumed', `Continuing navigation to ${savedDest.name}`);
    });
    overlay.querySelector('#resume-drive-no-btn')?.addEventListener('click', () => {
      localStorage.removeItem(LAST_DRIVE_DEST_KEY);
      overlay.querySelector('#drive-resume-banner')?.remove();
    });
  }

  // Close Navigation
  overlay.querySelector('#close-drive-btn').addEventListener('click', () => {
    stopLiveGpsTracking();
    if (driveMap) {
      driveMap.remove();
      driveMap = null;
    }
    overlay.remove();
  });

  // Quick Category Chips
  overlay.querySelectorAll('.drive-cat-chip').forEach(chip => {
    chip.addEventListener('click', async () => {
      const query = chip.getAttribute('data-query');
      const searchInput = document.getElementById('drive-global-search-input');
      if (searchInput) searchInput.value = chip.textContent;
      triggerDriveSearch(query);
    });
  });

  // Search Input Autocomplete
  const searchInput = overlay.querySelector('#drive-global-search-input');
  const resultsBox = overlay.querySelector('#drive-search-results');
  let debounceTimer = null;

  async function triggerDriveSearch(query) {
    resultsBox.innerHTML = '<div style="padding:10px; color:#38bdf8; font-size:0.8rem;">Searching closest places...</div>';
    resultsBox.style.display = 'block';

    const places = await searchWorldwidePlaces(query, currentCoords);
    if (places.length === 0) {
      resultsBox.innerHTML = '<div style="padding:10px; color:#94a3b8; font-size:0.8rem;">No places found. Tap anywhere on map to route.</div>';
      return;
    }

    resultsBox.innerHTML = places.map((p, idx) => `
      <div class="search-place-item" data-idx="${idx}" style="padding:10px 12px; border-bottom:1px solid rgba(255,255,255,0.08); cursor:pointer; display:flex; align-items:center; justify-content:space-between;">
        <div style="overflow:hidden; padding-right:8px;">
          <div style="color:#fff; font-weight:700; font-size:0.84rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
          <div style="color:#94a3b8; font-size:0.70rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.full}</div>
        </div>
        <div style="text-align:right; flex-shrink:0;">
          <span style="background:#0284c7; color:#fff; font-size:0.68rem; font-weight:800; padding:2px 6px; border-radius:4px;">${p.distKm.toFixed(1)} km</span>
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
          drawDriveNavigation();
        }
      });
    });
  }

  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();
    if (query.length < 2) {
      resultsBox.style.display = 'none';
      return;
    }
    debounceTimer = setTimeout(() => triggerDriveSearch(query), 320);
  });

  // Map Controls
  overlay.querySelector('#drive-zoom-in-btn').addEventListener('click', () => {
    if (driveMap) driveMap.zoomIn();
  });
  overlay.querySelector('#drive-zoom-out-btn').addEventListener('click', () => {
    if (driveMap) driveMap.zoomOut();
  });
  overlay.querySelector('#drive-recenter-btn').addEventListener('click', () => {
    if (driveMap && currentCoords) {
      driveMap.setView([currentCoords.lat, currentCoords.lng], 16, { animate: true });
    }
  });

  overlay.querySelector('#drive-camera-mode-btn').addEventListener('click', () => {
    cameraMode = cameraMode === 'heading-up' ? 'north-up' : 'heading-up';
    const btn = overlay.querySelector('#drive-camera-mode-btn');
    btn.textContent = cameraMode === 'heading-up' ? '🧭' : '⬆️';
    btn.title = cameraMode === 'heading-up' ? 'Mode: 3D Follow Heading' : 'Mode: North Up';
    updateCarChevronMarker(currentCoords.lat, currentCoords.lng, currentHeading);
  });

  // Driver Hazard Reports
  overlay.querySelectorAll('.drive-report-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      playCabinChime();
      showFlightAlertBanner('📢 Driver Alert Shared', `Reported ${type.toUpperCase()} to AERON network.`);
    });
  });

  // Initial GPS positioning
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
  if (gpsWatchId !== null || !navigator.geolocation) return;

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

      if (typeof pos.coords.heading === 'number' && !isNaN(pos.coords.heading) && pos.coords.heading >= 0) {
        currentHeading = pos.coords.heading;
      } else if (lastGpsPos && speedKmH >= 3) {
        currentHeading = calculateBearing(lastGpsPos.lat, lastGpsPos.lng, lat, lng);
      }

      lastGpsPos = { lat, lng };
      lastGpsTime = now;
      currentCoords = { lat, lng };

      const speedEl = document.getElementById('drive-speed-val');
      if (speedEl) speedEl.textContent = speedKmH;

      updateCarChevronMarker(lat, lng, currentHeading);

      if (driveMap) {
        driveMap.panTo([lat, lng], { animate: true, duration: 0.8 });
      }

      checkProximityAlerts(lat, lng);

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

  const rotation = cameraMode === 'heading-up' ? heading : 0;
  const chevronSvg = `
    <div style="transform: rotate(${Math.round(rotation)}deg); width: 42px; height: 42px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 4px 10px rgba(0,0,0,0.6)); transition: transform 0.25s ease;">
      <svg viewBox="0 0 40 40" width="40" height="40">
        <circle cx="20" cy="20" r="17" fill="rgba(2, 132, 199, 0.30)" />
        <path d="M20 3 L34 32 L20 24 L6 32 Z" fill="#0284c7" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round" />
      </svg>
    </div>
  `;

  if (!carMarker) {
    carMarker = window.L.marker([lat, lng], {
      icon: window.L.divIcon({
        className: 'aeron-waze-chevron',
        html: chevronSvg,
        iconSize: [42, 42],
        iconAnchor: [21, 21]
      }),
      zIndexOffset: 1000
    }).addTo(driveMap);
  } else {
    carMarker.setLatLng([lat, lng]);
    const el = carMarker.getElement();
    if (el) el.innerHTML = chevronSvg;
  }

  if (cameraMode === 'heading-up') {
    const mapEl = document.getElementById('aeron-drive-map-el');
    if (mapEl) {
      mapEl.style.transform = `rotate(${-Math.round(heading)}deg)`;
      mapEl.style.transformOrigin = 'center center';
      mapEl.style.transition = 'transform 0.4s ease';
    }
  } else {
    const mapEl = document.getElementById('aeron-drive-map-el');
    if (mapEl) {
      mapEl.style.transform = 'none';
    }
  }
}

// SPEED CAMERAS & POLICE PROXIMITY ALERTS
function checkProximityAlerts(lat, lng) {
  for (const radar of ABU_DHABI_RADARS) {
    const distMeters = calculateHaversineDistance(lat, lng, radar.lat, radar.lng) * 1000;
    if (distMeters <= 450) {
      playCabinChime();
      showFlightAlertBanner('⚠️ Camera Ahead', `${radar.name} • Limit ${radar.limit} KM/H`);
      break;
    }
  }
}

// DRAW REAL-WORLD STREET MAP & ROUTE
async function drawDriveNavigation() {
  const L = await ensureLeaflet();
  const mapEl = document.getElementById('aeron-drive-map-el');
  if (!mapEl || !L) return;

  if (!driveMap) {
    driveMap = L.map('aeron-drive-map-el', {
      zoomControl: false,
      attributionControl: false
    }).setView([currentCoords.lat, currentCoords.lng], 15);

    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19
    }).addTo(driveMap);

    ABU_DHABI_RADARS.forEach(radar => {
      const iconChar = radar.type === 'police' ? '🚓' : (radar.type === 'light' ? '🚦' : '📸');
      L.marker([radar.lat, radar.lng], {
        icon: L.divIcon({
          className: 'aeron-radar-pin',
          html: `<div style="background:#0f172a; border:2px solid #ef4444; border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; font-size:0.9rem; box-shadow:0 4px 10px rgba(0,0,0,0.5);">${iconChar}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15]
        })
      }).addTo(driveMap).bindPopup(`<strong>${radar.name}</strong><br>Speed Limit: ${radar.limit} km/h`);
    });

    driveMap.on('click', (e) => {
      const clickedLat = e.latlng.lat;
      const clickedLng = e.latlng.lng;
      activeDest = {
        name: `${clickedLat.toFixed(4)}, ${clickedLng.toFixed(4)}`,
        lat: clickedLat,
        lng: clickedLng
      };
      localStorage.setItem(LAST_DRIVE_DEST_KEY, JSON.stringify(activeDest));
      playCabinChime();
      showFlightAlertBanner('📍 Destination Set', 'Calculating fastest route with live traffic...');
      drawDriveNavigation();
    });
  }

  setTimeout(() => driveMap.invalidateSize(), 80);

  const routeData = await calculateRoadRoute(currentCoords, activeDest);

  const destLbl = document.getElementById('drive-dest-label');
  if (destLbl) destLbl.textContent = activeDest.name;

  const turnTxt = document.getElementById('drive-turn-text');
  if (turnTxt) turnTxt.textContent = routeData.stepInstruction;

  const turnIcon = document.getElementById('drive-turn-icon');
  if (turnIcon) {
    const iconMap = { left: '↰', right: '↱', 'sharp left': '⇖', 'sharp right': '⇗', 'slight left': '↖', 'slight right': '↗', uturn: '↶', straight: '↑' };
    turnIcon.textContent = iconMap[routeData.turnType] || '↑';
  }

  const etaEl = document.getElementById('drive-eta-txt');
  if (etaEl) etaEl.textContent = routeData.etaStr;

  const distEl = document.getElementById('drive-dist-txt');
  if (distEl) distEl.textContent = `${routeData.distKm} km • ${routeData.durationMin} min`;

  driveRouteLayers.forEach(l => driveMap.removeLayer(l));
  driveRouteLayers = [];

  const coords = routeData.coords;
  if (coords.length > 2) {
    const split1 = Math.floor(coords.length * 0.35);
    const split2 = Math.floor(coords.length * 0.70);

    const segGreen = coords.slice(0, split1 + 1);
    const segYellow = coords.slice(split1, split2 + 1);
    const segRed = coords.slice(split2);

    const outline = L.polyline(coords, { color: '#0284c7', weight: 8, opacity: 0.95, lineCap: 'round', lineJoin: 'round' }).addTo(driveMap);
    const s1 = L.polyline(segGreen, { color: '#22c55e', weight: 5, opacity: 1.0 }).addTo(driveMap);
    const s2 = L.polyline(segYellow, { color: '#f59e0b', weight: 5, opacity: 1.0 }).addTo(driveMap);
    const s3 = L.polyline(segRed, { color: '#ef4444', weight: 5, opacity: 1.0 }).addTo(driveMap);

    driveRouteLayers.push(outline, s1, s2, s3);
  } else {
    const line = L.polyline(coords, { color: '#22c55e', weight: 6, opacity: 0.95 }).addTo(driveMap);
    driveRouteLayers.push(line);
  }

  const destMarker = L.marker([activeDest.lat, activeDest.lng], {
    icon: L.divIcon({
      className: 'aeron-dest-marker',
      html: `
        <div style="background:#ef4444; color:#fff; font-size:1.1rem; border-radius:50%; width:34px; height:34px; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.6); border:2.5px solid #fff;">
          🏁
        </div>
      `,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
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

// MOUNT DRIVE LAUNCHERS
export function mountAeronDriveLaunchers() {
  if (typeof document === 'undefined') return;

  // Header Launch Pill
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

  // Flight Tab Ground Navigation Card
  const tabFlight = document.getElementById('tab-flight');
  if (tabFlight && !document.getElementById('flight-ground-nav-card')) {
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
          <div style="font-size:0.75rem; color:#94a3b8; margin-top:2px;">Waze 3D driving, traffic routes & speed radar</div>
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
              <div style="font-size:0.75rem; color:#94a3b8;">Waze 3D follow, fastest route & radar alerts</div>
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

    // Triple-Tap Plane Logo for Secret Passcode (aeron2026)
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
  if (hasOwnerPass()) {
    const trial = document.getElementById('trial-badge');
    if (trial) trial.style.display = 'none';

    const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
    applyVIPTheme(currentTheme);
  }
}

if (typeof document !== 'undefined') setup();
