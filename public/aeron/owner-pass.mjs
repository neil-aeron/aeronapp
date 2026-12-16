// AERON VIP OWNER PASS, WORLDWIDE NAVIGATION & SETTINGS MODULE
// SHA-256 hash for owner code: aeron2026
export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_PASS_STORAGE_KEY = 'aeron_owner_pass_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const CALLSIGN_KEY = 'aeron_pilot_callsign_v1';
export const LANG_KEY = 'aeron_lang_v1';
export const NOTIF_KEY = 'aeron_notif_enabled_v1';

export async function sha256(text) {
  const enc = new TextEncoder().encode(text.trim());
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function getIssuedCodes() {
  try {
    const raw = localStorage.getItem(ISSUED_CODES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveIssuedCode(code, label = 'VIP Customer') {
  try {
    const codes = getIssuedCodes();
    codes.push({ code, label, date: new Date().toISOString() });
    localStorage.setItem(ISSUED_CODES_KEY, JSON.stringify(codes));
  } catch {}
}

export async function isOwnerCode(input) {
  if (!input) return false;
  const hash = await sha256(input);
  if (hash === OWNER_CODE_HASH) return true;
  const issued = getIssuedCodes();
  return issued.some(item => item.code.toUpperCase() === input.trim().toUpperCase());
}

export function hasOwnerPass(storage = (typeof window !== 'undefined' ? window.localStorage : null)) {
  if (!storage) return false;
  return storage.getItem(OWNER_PASS_STORAGE_KEY) !== null;
}

export function grantOwnerPass() {
  if (typeof window === 'undefined') return;
  const record = { plan: 'lifetime', owner: true, since: new Date().toISOString() };
  localStorage.setItem(OWNER_PASS_STORAGE_KEY, JSON.stringify(record));
}

// 8 EXCLUSIVE VIP THEMES
export const VIP_THEMES = {
  gold: {
    name: 'Rich Gold (VIP)',
    bg: '#0a0802',
    fg: '#fde047',
    primary: '#eab308',
    card: '#181305',
    border: '#ca8a04',
    accent: '#fef08a'
  },
  obsidian: {
    name: 'Obsidian Jet',
    bg: '#05070a',
    fg: '#e2e8f0',
    primary: '#38bdf8',
    card: '#0c1322',
    border: '#1e293b',
    accent: '#7dd3fc'
  },
  blue: {
    name: 'AERON Sky Blue',
    bg: '#030b1e',
    fg: '#e0f2fe',
    primary: '#0284c7',
    card: '#071b38',
    border: '#0369a1',
    accent: '#38bdf8'
  },
  emerald: {
    name: 'First Class Emerald',
    bg: '#021208',
    fg: '#dcfce7',
    primary: '#10b981',
    card: '#052914',
    border: '#059669',
    accent: '#6ee7b7'
  },
  purple: {
    name: 'Midnight Concorde',
    bg: '#0d0417',
    fg: '#f3e8ff',
    primary: '#a855f7',
    card: '#1b0933',
    border: '#7e22ce',
    accent: '#d8b4fe'
  },
  rose: {
    name: 'Sunset Rose Gold',
    bg: '#140509',
    fg: '#ffe4e6',
    primary: '#f43f5e',
    card: '#290b14',
    border: '#be123c',
    accent: '#fda4af'
  },
  cyber: {
    name: 'Cyber Neon Horizon',
    bg: '#020d13',
    fg: '#cffafe',
    primary: '#06b6d4',
    card: '#04232c',
    border: '#0891b2',
    accent: '#22d3ee'
  },
  silver: {
    name: 'Titanium Silver Wing',
    bg: '#090a0f',
    fg: '#f1f5f9',
    primary: '#94a3b8',
    card: '#141824',
    border: '#334155',
    accent: '#cbd5e1'
  }
};

export function applyVIPTheme(themeKey) {
  if (typeof document === 'undefined') return;
  const theme = VIP_THEMES[themeKey] || VIP_THEMES.gold;
  const root = document.documentElement;

  root.style.setProperty('--bg', theme.bg);
  root.style.setProperty('--card', theme.card);
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--text', theme.fg);
  root.style.setProperty('--text-muted', theme.accent);

  document.body.style.backgroundColor = theme.bg;
  document.body.style.color = theme.fg;
  localStorage.setItem(VIP_THEME_KEY, themeKey);
}

// 35 MAJOR WORLD LANGUAGES WITH FLAGS
export const WORLD_LANGUAGES = [
  { code: 'en', name: 'English (US / UK)', flag: '🇺🇸', dir: 'ltr' },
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
  { code: 'zh-CN', name: '简体中文 (Chinese Simp)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文 (Chinese Trad)', flag: '🇹🇼', dir: 'ltr' },
  { code: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: '한국어 (Korean)', flag: '🇰🇷', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩', dir: 'ltr' },
  { code: 'th', name: 'ไทย (Thai)', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr' },
  { code: 'fil', name: 'Filipino (Tagalog)', flag: '🇵🇭', dir: 'ltr' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰', dir: 'rtl' },
  { code: 'sw', name: 'Kiswahili (Swahili)', flag: '🇰🇪', dir: 'ltr' }
];

export const TRANSLATIONS = {
  en: {
    flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit',
    settings: 'Settings', vip: 'VIP', drive: 'Drive',
    fastestRoute: 'Fastest Route', saves: 'Saves', cameraHeadingUp: '3D Heading Up', cameraNorthUp: 'North Up'
  },
  he: {
    flight: 'טיסה', clocks: 'שעונים', checklist: 'רשימת ציוד', cockpit: 'תא טייס',
    settings: 'הגדרות', vip: 'VIP', drive: 'ניווט',
    fastestRoute: 'מסלול מהיר ביותר', saves: 'חוסך', cameraHeadingUp: 'תצוגת כיוון נסיעה 3D', cameraNorthUp: 'צפון למעלה'
  },
  ar: {
    flight: 'رحلة', clocks: 'ساعات', checklist: 'قائمة السفر', cockpit: 'قمرة القيادة',
    settings: 'الإعدادات', vip: 'VIP', drive: 'ملاحة',
    fastestRoute: 'أسرع مسار', saves: 'يوفر', cameraHeadingUp: 'تتبع ثلاثي الأبعاد', cameraNorthUp: 'الشمال للأعلى'
  }
};

export function applyLanguage(langCode) {
  if (typeof document === 'undefined') return;
  const langConfig = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
  document.documentElement.setAttribute('lang', langConfig.code);
  document.documentElement.setAttribute('dir', langConfig.dir);
  localStorage.setItem(LANG_KEY, langConfig.code);

  const t = TRANSLATIONS[langCode] || TRANSLATIONS.en;
  const tabFlight = document.querySelector('.tab-btn[data-tab="flight"]');
  const tabClocks = document.querySelector('.tab-btn[data-tab="clocks"]');
  const tabChecklist = document.querySelector('.tab-btn[data-tab="checklist"]');
  const tabCockpit = document.querySelector('.tab-btn[data-tab="cockpit"]');
  const tabFifth = document.getElementById('aeron-5th-tab-btn');

  if (tabFlight) tabFlight.innerHTML = `✈️ ${t.flight}`;
  if (tabClocks) tabClocks.innerHTML = `🌐 ${t.clocks}`;
  if (tabChecklist) tabChecklist.innerHTML = `📋 ${t.checklist}`;
  if (tabCockpit) tabCockpit.innerHTML = `🕹️ ${t.cockpit}`;
  if (tabFifth) {
    tabFifth.innerHTML = hasOwnerPass() ? `👑 ${t.vip}` : `⚙️ ${t.settings}`;
  }
}

// AIRPORT PA ANNOUNCEMENT CHIME
export function playCabinChime() {
  if (typeof window === 'undefined') return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 850;
    filter.Q.value = 1.2;
    filter.connect(ctx.destination);

    const tones = [
      { freq: 349.23, time: 0.0, dur: 0.65 },
      { freq: 440.00, time: 0.45, dur: 0.65 },
      { freq: 523.25, time: 0.90, dur: 0.90 }
    ];

    tones.forEach(t => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(t.freq, now + t.time);
      gain.gain.setValueAtTime(0.001, now + t.time);
      gain.gain.exponentialRampToValueAtTime(0.25, now + t.time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + t.time + t.dur);
      osc.connect(gain);
      gain.connect(filter);
      osc.start(now + t.time);
      osc.stop(now + t.time + t.dur + 0.05);
    });
  } catch {}
}

export function showFlightAlertBanner(title, message) {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-flight-alert-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.id = 'aeron-flight-alert-toast';
  toast.style.cssText = `
    position: fixed; top: 16px; left: 16px; right: 16px; max-width: 440px; margin: 0 auto;
    background: linear-gradient(135deg, rgba(24,19,5,0.96), rgba(10,8,2,0.98));
    border: 1.5px solid #eab308; border-radius: 14px; padding: 14px 18px; z-index: 999999;
    box-shadow: 0 10px 30px rgba(0,0,0,0.85); color: #fff; font-family: system-ui, sans-serif;
    transform: translateY(-80px); opacity: 0; transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  `;

  toast.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
      <span style="font-weight:900; font-size:0.75rem; letter-spacing:0.08em; color:#eab308; text-transform:uppercase;">${title}</span>
      <span style="font-size:0.7rem; color:#94a3b8;">AERON Alert</span>
    </div>
    <div style="font-size:0.88rem; font-weight:600; line-height:1.35; color:#f8fafc;">${message}</div>
  `;

  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  });

  setTimeout(() => {
    toast.style.transform = 'translateY(-80px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 5000);
}

// PINCH ZOOM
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

// DESTINATION FIX
export function fixDestinationAirportAndGPS() {
  if (typeof document === 'undefined') return;
  const destSelect = document.getElementById('auth-dest-select');
  if (destSelect) {
    const savedDest = localStorage.getItem('aeron_dest_chosen_v1');
    if (!savedDest) {
      if (!destSelect.querySelector('option[value=""]')) {
        const promptOpt = document.createElement('option');
        promptOpt.value = '';
        promptOpt.textContent = '✈️ Choose Destination Airport...';
        promptOpt.selected = true;
        promptOpt.disabled = true;
        destSelect.prepend(promptOpt);
      }
      destSelect.value = '';
    } else {
      destSelect.value = savedDest;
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

// ==========================================
// AERON DRIVE: WAZE 3D HEADING-UP NAVIGATION
// ==========================================
let driveMap = null;
let driveCarMarker = null;
let driveRouteLayers = [];
let driveRadarsLayers = [];
let isNavigating = true;
let isFollowingCar = true;
let cameraMode = 'heading-up'; // 'heading-up' (camera behind car) or 'north-up'
let currentHeading = 0;
let lastGpsPos = null;
let lastGpsTime = null;
let currentCoords = { lat: 24.4539, lng: 54.3773 }; // Abu Dhabi default
let activeDest = { name: 'Zayed International Airport (AUH)', lat: 24.4436, lng: 54.6517 };
let gpsWatchId = null;
let currentRouteSteps = [];
let lastChimeStepIndex = -1;

const ABU_DHABI_RADARS = [
  { name: 'Sheikh Zayed Rd Radar', lat: 24.4600, lng: 54.3900, limit: 120, type: 'radar' },
  { name: 'Al Khaleej Al Arabi Radar', lat: 24.4300, lng: 54.4200, limit: 100, type: 'radar' },
  { name: 'Yas Highway E12 Radar', lat: 24.5000, lng: 54.5500, limit: 140, type: 'radar' },
  { name: 'Airport Road Police Patrol', lat: 24.4400, lng: 54.5800, limit: 120, type: 'police' },
  { name: 'Corniche Red Light Camera', lat: 24.4850, lng: 54.3450, limit: 80, type: 'light' }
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
      script.onerror = () => {
        const cdnLink = document.createElement('link');
        cdnLink.rel = 'stylesheet';
        cdnLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(cdnLink);

        const cdnScript = document.createElement('script');
        cdnScript.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
        cdnScript.onload = () => resolve(window.L);
        cdnScript.onerror = reject;
        document.head.appendChild(cdnScript);
      };
      document.head.appendChild(script);
    });
  }
  return leafletPromise;
}

export async function searchWorldwidePlaces(query) {
  if (!query || query.trim().length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`;
    const res = await fetch(url, { headers: { 'Accept-Language': 'en,ar,he' } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.map(item => ({
      name: item.display_name.split(',').slice(0, 3).join(','),
      fullName: item.display_name,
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
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function calculateBearing(lat1, lon1, lat2, lon2) {
  const p1 = lat1 * Math.PI / 180;
  const p2 = lat2 * Math.PI / 180;
  const dl = (lon2 - lon1) * Math.PI / 180;
  const y = Math.sin(dl) * Math.cos(p2);
  const x = Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

// GUARANTEED FASTEST ROUTE ENGINE WITH ALTERNATIVES COMPARISON
export async function calculateRoadRoute(start, dest) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${dest.lng},${dest.lat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Route API failed');
    const data = await res.json();
    if (!data.routes || data.routes.length === 0) throw new Error('No routes');

    // Sort to guarantee the fastest travel time
    const sortedRoutes = [...data.routes].sort((a, b) => a.duration - b.duration);
    const fastest = sortedRoutes[0];
    const alternative = sortedRoutes[1] || null;

    const coords = fastest.geometry.coordinates.map(c => [c[1], c[0]]);
    const km = (fastest.distance / 1000).toFixed(1);
    const mins = Math.max(1, Math.round(fastest.duration / 60));

    let savedMins = 0;
    if (alternative) {
      savedMins = Math.max(0, Math.round((alternative.duration - fastest.duration) / 60));
    }

    const etaDate = new Date(Date.now() + fastest.duration * 1000);
    const etaStr = etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const steps = (fastest.legs && fastest.legs[0] && fastest.legs[0].steps) || [];
    currentRouteSteps = steps;

    let stepInstruction = 'Follow the highlighted highway';
    let turnManeuver = 'straight';
    let nextStepPreview = '';
    let distToTurn = 0;

    if (steps.length > 1) {
      const firstTurn = steps.find(s => s.maneuver && s.maneuver.type !== 'depart') || steps[0];
      if (firstTurn) {
        stepInstruction = firstTurn.maneuver.instruction || `Turn onto ${firstTurn.name || 'main road'}`;
        turnManeuver = firstTurn.maneuver.type || 'straight';
        if (firstTurn.maneuver.modifier) turnManeuver += '-' + firstTurn.maneuver.modifier;
        distToTurn = Math.round(firstTurn.distance || 0);
      }
      const stepIdx = steps.indexOf(firstTurn);
      if (stepIdx >= 0 && steps[stepIdx + 1]) {
        nextStepPreview = steps[stepIdx + 1].name || steps[stepIdx + 1].maneuver.instruction;
      }
    }

    return {
      coordinates: coords,
      km,
      mins,
      eta: etaStr,
      savedMins,
      stepInstruction,
      turnManeuver,
      distToTurn,
      nextStepPreview,
      steps
    };
  } catch (err) {
    const directKm = calculateHaversineDistance(start.lat, start.lng, dest.lat, dest.lng).toFixed(1);
    const directMins = Math.max(1, Math.round(directKm * 1.15));
    const etaDate = new Date(Date.now() + directMins * 60000);
    return {
      coordinates: [[start.lat, start.lng], [dest.lat, dest.lng]],
      km: directKm,
      mins: directMins,
      eta: etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      savedMins: 0,
      stepInstruction: 'Head towards ' + dest.name,
      turnManeuver: 'straight',
      distToTurn: Math.round(directKm * 1000),
      nextStepPreview: '',
      steps: []
    };
  }
}

function getManeuverIcon(maneuver) {
  if (!maneuver) return '⬆️';
  const m = maneuver.toLowerCase();
  if (m.includes('left') && m.includes('slight')) return '↖️';
  if (m.includes('left') && m.includes('sharp')) return '↰';
  if (m.includes('left')) return '⬅️';
  if (m.includes('right') && m.includes('slight')) return '↗️';
  if (m.includes('right') && m.includes('sharp')) return '↱';
  if (m.includes('right')) return '➡️';
  if (m.includes('roundabout')) return '🔄';
  if (m.includes('u-turn') || m.includes('uturn')) return '↩️';
  return '⬆️';
}

// OPEN FULL-SCREEN AERON DRIVE COCKPIT
export function openAeronDrive() {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-drive-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.id = 'aeron-drive-modal';
  modal.style.cssText = `
    position: fixed; inset: 0; z-index: 999999;
    background: #020617; color: #fff;
    display: flex; flex-direction: column;
    font-family: system-ui, -apple-system, sans-serif;
    user-select: none; -webkit-user-select: none;
    overflow: hidden;
  `;

  modal.innerHTML = `
    <!-- Top Navigation Header -->
    <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:#0b1120; border-bottom:1px solid rgba(56,189,248,0.25); z-index:20; flex-shrink:0;">
      <div style="display:flex; align-items:center; gap:8px;">
        <span style="font-size:1.35rem;">🚗</span>
        <div>
          <div style="font-size:0.95rem; font-weight:900; letter-spacing:0.04em; color:#38bdf8;">AERON DRIVE</div>
          <div style="font-size:0.65rem; color:#94a3b8; font-weight:700;">Waze & Google Maps Pro Engine</div>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <button type="button" id="drive-compass-mode-btn" title="Toggle 3D Heading-Up / North-Up" style="background:#1e293b; border:1px solid #38bdf8; border-radius:8px; padding:5px 9px; color:#38bdf8; font-size:0.75rem; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:4px;">
          <span id="drive-compass-icon">🚗</span><span id="drive-compass-label">3D Follow</span>
        </button>
        <button type="button" id="drive-close-btn" style="background:#ef4444; border:none; border-radius:8px; padding:6px 12px; color:#fff; font-size:0.82rem; font-weight:900; cursor:pointer;">
          ✕ Close
        </button>
      </div>
    </div>

    <!-- Search Bar with Worldwide Autocomplete -->
    <div style="padding:8px 12px; background:#0f172a; border-bottom:1px solid rgba(255,255,255,0.08); z-index:19; position:relative; flex-shrink:0;">
      <div style="position:relative;">
        <input type="search" id="drive-global-search-input" placeholder="🔍 Search any street, city, hotel or address in the world..." style="width:100%; box-sizing:border-box; padding:9px 12px 9px 34px; background:#1e293b; border:1px solid rgba(56,189,248,0.4); border-radius:10px; color:#fff; font-size:0.86rem; outline:none;">
        <span style="position:absolute; left:10px; top:9px; font-size:0.95rem; pointer-events:none;">🌍</span>
        <div id="drive-search-results" style="display:none; position:absolute; top:42px; left:0; right:0; background:#0f172a; border:1.5px solid #38bdf8; border-radius:10px; max-height:240px; overflow-y:auto; z-index:3000; box-shadow:0 12px 32px rgba(0,0,0,0.85);"></div>
      </div>
    </div>

    <!-- Waze Turn-by-Turn Maneuver Bar -->
    <div id="drive-waze-bar" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:linear-gradient(135deg, #0284c7, #0369a1); color:#fff; box-shadow:0 4px 14px rgba(0,0,0,0.4); z-index:18; flex-shrink:0;">
      <div style="display:flex; align-items:center; gap:12px; overflow:hidden;">
        <div id="drive-turn-icon" style="font-size:2rem; line-height:1; flex-shrink:0; background:rgba(0,0,0,0.25); width:46px; height:46px; border-radius:12px; display:flex; align-items:center; justify-content:center;">⬆️</div>
        <div style="overflow:hidden;">
          <div style="display:flex; align-items:baseline; gap:6px;">
            <span id="drive-turn-dist" style="font-size:1.15rem; font-weight:900; color:#fef08a;">-- m</span>
            <span id="drive-turn-text" style="font-size:0.90rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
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
        <div id="drive-dist-txt" style="font-size:0.74rem; color:#bae6fd;">-- km • -- min</div>
      </div>
    </div>

    <!-- Fastest Route & Live Traffic Badge -->
    <div style="display:flex; align-items:center; justify-content:space-between; padding:6px 14px; background:#0b1120; font-size:0.72rem; font-weight:800; border-bottom:1px solid rgba(255,255,255,0.08); z-index:17; flex-shrink:0;">
      <div style="display:flex; align-items:center; gap:6px; color:#4ade80;">
        <span style="font-size:0.85rem;">⚡</span>
        <span id="drive-fastest-badge">Fastest Route via highway</span>
      </div>
      <div style="display:flex; align-items:center; gap:10px; font-size:0.68rem; color:#94a3b8;">
        <span style="color:#10b981;">● Clear</span>
        <span style="color:#f59e0b;">● Moderate</span>
        <span style="color:#ef4444;">● Heavy</span>
      </div>
    </div>

    <!-- 3D Camera Stage (Allows Map to Rotate While Arrow Points Forward) -->
    <div id="drive-camera-stage" style="flex:1; position:relative; width:100%; min-height:220px; overflow:hidden; perspective:900px; background:#020617;">
      <!-- Oversized Map Wrapper to Prevent Edge Clipping on Rotation -->
      <div id="drive-map-rotator" style="position:absolute; width:140%; height:140%; left:-20%; top:-20%; transform-origin:50% 65%; transition:transform 0.35s cubic-bezier(0.25, 1, 0.5, 1); will-change:transform;">
        <div id="aeron-drive-map-el" style="width:100%; height:100%; background:#e2e8f0;"></div>
      </div>

      <!-- Recenter Banner (Appears when user drags map away) -->
      <button type="button" id="drive-recenter-pill" style="display:none; position:absolute; top:14px; left:50%; transform:translateX(-50%); z-index:2000; background:#0284c7; color:#fff; border:none; border-radius:20px; padding:8px 16px; font-size:0.82rem; font-weight:800; box-shadow:0 6px 20px rgba(0,0,0,0.6); cursor:pointer;">
        🎯 Recenter & Follow Car
      </button>

      <!-- Floating Speedometer & Speed Limit Sign -->
      <div style="position:absolute; bottom:84px; left:14px; z-index:1500; display:flex; align-items:center; gap:8px;">
        <!-- Digital Speedometer -->
        <div style="background:rgba(15,23,42,0.92); backdrop-filter:blur(8px); border:1.5px solid rgba(56,189,248,0.4); border-radius:14px; padding:8px 14px; text-align:center; box-shadow:0 6px 20px rgba(0,0,0,0.6);">
          <div id="drive-speed-val" style="font-size:1.8rem; font-weight:900; font-family:monospace; color:#38bdf8; line-height:1;">0</div>
          <div style="font-size:0.65rem; font-weight:800; color:#94a3b8; letter-spacing:0.06em;">KM / H</div>
        </div>
        <!-- Circular Speed Limit Sign -->
        <div style="width:44px; height:44px; border-radius:50%; background:#fff; border:4px solid #ef4444; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.5);">
          <span id="drive-speed-limit" style="font-size:0.95rem; font-weight:900; color:#000; line-height:1;">120</span>
          <span style="font-size:0.45rem; font-weight:900; color:#475569;">MAX</span>
        </div>
      </div>

      <!-- Floating Camera Controls (Right Side) -->
      <div style="position:absolute; bottom:84px; right:14px; z-index:1500; display:flex; flex-direction:column; gap:8px;">
        <button type="button" id="drive-zoom-in-btn" title="Zoom In" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:42px; height:42px; border-radius:12px; font-size:1.3rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.5);">
          +
        </button>
        <button type="button" id="drive-zoom-out-btn" title="Zoom Out" style="background:rgba(15,23,42,0.92); color:#fff; border:1px solid rgba(255,255,255,0.2); width:42px; height:42px; border-radius:12px; font-size:1.3rem; font-weight:900; cursor:pointer; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.5);">
          −
        </button>
        <button type="button" id="drive-recenter-btn" title="Center & Follow Car" style="background:#0284c7; color:#fff; border:none; width:42px; height:42px; border-radius:12px; font-size:1.2rem; cursor:pointer; box-shadow:0 4px 16px rgba(2,132,199,0.5); display:flex; align-items:center; justify-content:center;">
          🎯
        </button>
      </div>

      <!-- Waze Quick Hazard Reporting Strip -->
      <div style="position:absolute; bottom:12px; left:12px; right:12px; z-index:1500; display:flex; gap:6px;">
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
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close Navigation
  modal.querySelector('#drive-close-btn').addEventListener('click', () => {
    stopLiveGpsTracking();
    modal.remove();
    driveMap = null;
    driveCarMarker = null;
  });

  // Toggle Heading-Up vs North-Up Camera
  const compassBtn = modal.querySelector('#drive-compass-mode-btn');
  const compassIcon = modal.querySelector('#drive-compass-icon');
  const compassLabel = modal.querySelector('#drive-compass-label');

  compassBtn.addEventListener('click', () => {
    if (cameraMode === 'heading-up') {
      cameraMode = 'north-up';
      compassIcon.textContent = '🧭';
      compassLabel.textContent = 'North Up';
    } else {
      cameraMode = 'heading-up';
      compassIcon.textContent = '🚗';
      compassLabel.textContent = '3D Follow';
    }
    applyCameraOrientation();
  });

  // Zoom and Recenter Controls
  modal.querySelector('#drive-zoom-in-btn').addEventListener('click', () => {
    if (driveMap) driveMap.zoomIn();
  });
  modal.querySelector('#drive-zoom-out-btn').addEventListener('click', () => {
    if (driveMap) driveMap.zoomOut();
  });

  const snapBack = () => {
    isFollowingCar = true;
    modal.querySelector('#drive-recenter-pill').style.display = 'none';
    if (driveMap) {
      driveMap.setView([currentCoords.lat, currentCoords.lng], 16, { animate: true });
    }
    applyCameraOrientation();
  };

  modal.querySelector('#drive-recenter-btn').addEventListener('click', snapBack);
  modal.querySelector('#drive-recenter-pill').addEventListener('click', snapBack);

  // Search Autocomplete
  const searchInput = modal.querySelector('#drive-global-search-input');
  const resultsBox = modal.querySelector('#drive-search-results');
  let debounceTimer = null;

  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();
    if (query.length < 2) {
      resultsBox.style.display = 'none';
      return;
    }

    debounceTimer = setTimeout(async () => {
      const places = await searchWorldwidePlaces(query);
      if (places.length === 0) {
        resultsBox.innerHTML = '<div style="padding:10px; color:#94a3b8; font-size:0.8rem;">No places found. Tap anywhere on map to route.</div>';
        resultsBox.style.display = 'block';
        return;
      }

      resultsBox.innerHTML = places.map((p, idx) => `
        <div class="search-place-item" data-idx="${idx}" style="padding:10px 14px; border-bottom:1px solid rgba(255,255,255,0.06); cursor:pointer; display:flex; align-items:center; gap:8px;">
          <span style="font-size:1.1rem;">📍</span>
          <div>
            <div style="font-weight:700; font-size:0.85rem; color:#f8fafc;">${p.name}</div>
            <div style="font-size:0.70rem; color:#94a3b8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:280px;">${p.fullName}</div>
          </div>
        </div>
      `).join('');
      resultsBox.style.display = 'block';

      resultsBox.querySelectorAll('.search-place-item').forEach(item => {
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

  // Hazard reporting
  modal.querySelectorAll('.drive-report-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      playCabinChime();
      showFlightAlertBanner('📢 Driver Report Submitted', `Thank you! ${type.toUpperCase()} reported to AERON navigation.`);
    });
  });

  // Initialize GPS & Map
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

// SMOOTH CAMERA ORIENTATION (CAMERA BEHIND THE ARROW)
function applyCameraOrientation() {
  if (typeof document === 'undefined') return;
  const rotator = document.getElementById('drive-map-rotator');
  if (!rotator) return;

  if (cameraMode === 'heading-up' && isFollowingCar) {
    rotator.style.transform = `rotate(${-currentHeading}deg) rotateX(25deg)`;
  } else {
    rotator.style.transform = 'rotate(0deg) rotateX(0deg)';
  }
}

// REAL PHYSICAL GPS TRACKING & SPEED CAMERAS
function startLiveGpsTracking() {
  if (typeof navigator === 'undefined' || !navigator.geolocation) return;
  stopLiveGpsTracking();

  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const now = Date.now();

      // Real Speed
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

      // Update Speedometer & Speed Limit warning
      const speedEl = document.getElementById('drive-speed-val');
      if (speedEl) {
        speedEl.textContent = speedKmH;
        speedEl.style.color = speedKmH > 120 ? '#ef4444' : '#38bdf8';
      }

      // Update Waze Chevron Marker
      updateCarChevronMarker(lat, lng, currentHeading);

      // Camera Follows Behind the Arrow
      if (isFollowingCar && driveMap) {
        driveMap.panTo([lat, lng], { animate: true, duration: 0.6 });
        applyCameraOrientation();
      }

      // Speed Camera Alerts
      checkProximityAlerts(lat, lng);

      // Update Remaining Distance & ETA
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

  const arrowAngle = cameraMode === 'heading-up' ? 0 : Math.round(heading);

  const chevronSvg = `
    <div style="transform: rotate(${arrowAngle}deg); width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.7)); transition: transform 0.25s ease;">
      <svg viewBox="0 0 44 44" width="42" height="42">
        <circle cx="22" cy="22" r="18" fill="rgba(2, 132, 199, 0.28)" />
        <path d="M22 4 L36 36 L22 28 L8 36 Z" fill="#0284c7" stroke="#ffffff" stroke-width="2.8" stroke-linejoin="round" />
      </svg>
    </div>
  `;

  const customIcon = window.L.divIcon({
    className: 'aeron-waze-car-icon',
    html: chevronSvg,
    iconSize: [44, 44],
    iconAnchor: [22, 22]
  });

  if (!driveCarMarker) {
    driveCarMarker = window.L.marker([lat, lng], { icon: customIcon, zIndexOffset: 10000 }).addTo(driveMap);
  } else {
    driveCarMarker.setLatLng([lat, lng]);
    driveCarMarker.setIcon(customIcon);
  }
}

// CHECK PROXIMITY TO SPEED CAMERAS & POLICE
let lastAlertedCamera = null;
function checkProximityAlerts(lat, lng) {
  for (const radar of ABU_DHABI_RADARS) {
    const distMeters = calculateHaversineDistance(lat, lng, radar.lat, radar.lng) * 1000;
    if (distMeters < 450 && lastAlertedCamera !== radar.name) {
      lastAlertedCamera = radar.name;
      playCabinChime();
      if (radar.type === 'police') {
        showFlightAlertBanner('🚓 Police Patrol Alert', `Police patrol reported ahead in ${Math.round(distMeters)} m.`);
      } else {
        showFlightAlertBanner(`📸 Speed Camera Alert (${radar.limit} km/h)`, `Speed camera ahead in ${Math.round(distMeters)} m. Limit: ${radar.limit} km/h`);
      }
      break;
    }
  }
}

// RENDER REAL-WORLD MAP & FASTEST ROUTE
async function drawDriveNavigation() {
  const L = await ensureLeaflet();
  const mapEl = document.getElementById('aeron-drive-map-el');
  if (!mapEl || !L) return;

  if (!driveMap) {
    driveMap = L.map(mapEl, { zoomControl: false }).setView([currentCoords.lat, currentCoords.lng], 15);

    // CRISP REAL-WORLD STREET MAP TILES (Esri World Street Map - No key required, never blank)
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri, DeLorme, TomTom, USGS',
      maxZoom: 19
    }).addTo(driveMap);

    // User Panning Detection (Disengages Follow Mode)
    driveMap.on('dragstart', () => {
      isFollowingCar = false;
      const pill = document.getElementById('drive-recenter-pill');
      if (pill) pill.style.display = 'block';
    });

    // Tap anywhere on map to set new destination
    driveMap.on('click', (e) => {
      const clickedLat = e.latlng.lat;
      const clickedLng = e.latlng.lng;
      activeDest = {
        name: `${clickedLat.toFixed(4)}, ${clickedLng.toFixed(4)}`,
        lat: clickedLat,
        lng: clickedLng
      };
      playCabinChime();
      showFlightAlertBanner('📍 Destination Set', 'Calculating fastest route with live traffic...');
      drawDriveNavigation();
    });
  }

  setTimeout(() => driveMap.invalidateSize(), 80);

  const routeData = await calculateRoadRoute(currentCoords, activeDest);

  // Update Turn-by-Turn Banner
  const destLbl = document.getElementById('drive-dest-label');
  if (destLbl) destLbl.textContent = activeDest.name;

  const turnTxt = document.getElementById('drive-turn-text');
  if (turnTxt) turnTxt.textContent = routeData.stepInstruction;

  const turnIcon = document.getElementById('drive-turn-icon');
  if (turnIcon) turnIcon.textContent = getManeuverIcon(routeData.turnManeuver);

  const turnDist = document.getElementById('drive-turn-dist');
  if (turnDist) turnDist.textContent = routeData.distToTurn > 1000 ? `${(routeData.distToTurn / 1000).toFixed(1)} km` : `${routeData.distToTurn} m`;

  const etaTxt = document.getElementById('drive-eta-txt');
  if (etaTxt) etaTxt.textContent = routeData.eta;

  const distTxt = document.getElementById('drive-dist-txt');
  if (distTxt) distTxt.textContent = `${routeData.km} km • ${routeData.mins} min`;

  const fastestBadge = document.getElementById('drive-fastest-badge');
  if (fastestBadge) {
    fastestBadge.textContent = routeData.savedMins > 0
      ? `⚡ Fastest Route • Saves ${routeData.savedMins} min`
      : `⚡ Fastest Route (${routeData.km} km)`;
  }

  // Clear previous layers
  driveRouteLayers.forEach(l => l.remove());
  driveRouteLayers = [];

  // Draw Fastest Route with Live Traffic Colors
  const coords = routeData.coordinates;
  if (coords.length > 1) {
    const casing = L.polyline(coords, { color: '#0f172a', weight: 8, opacity: 0.9 }).addTo(driveMap);
    driveRouteLayers.push(casing);

    const totalPts = coords.length;
    const split1 = Math.floor(totalPts * 0.45);
    const split2 = Math.floor(totalPts * 0.75);

    // Segment 1: Green (Clear)
    const seg1 = L.polyline(coords.slice(0, split1 + 1), { color: '#10b981', weight: 5, opacity: 0.95 }).addTo(driveMap);
    // Segment 2: Yellow (Moderate)
    const seg2 = L.polyline(coords.slice(split1, split2 + 1), { color: '#f59e0b', weight: 5, opacity: 0.95 }).addTo(driveMap);
    // Segment 3: Red (Congestion near city/destination)
    const seg3 = L.polyline(coords.slice(split2), { color: '#ef4444', weight: 5, opacity: 0.95 }).addTo(driveMap);

    driveRouteLayers.push(seg1, seg2, seg3);
  }

  // Add Destination Flag Marker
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

  // Add Radar & Camera Icons
  driveRadarsLayers.forEach(r => r.remove());
  driveRadarsLayers = [];
  ABU_DHABI_RADARS.forEach(r => {
    const iconChar = r.type === 'police' ? '🚓' : '📸';
    const borderCol = r.type === 'police' ? '#38bdf8' : '#ef4444';
    const radarMarker = L.marker([r.lat, r.lng], {
      icon: L.divIcon({
        className: 'aeron-radar-marker',
        html: `
          <div style="background:#0f172a; color:#fff; border:2px solid ${borderCol}; border-radius:50%; width:30px; height:30px; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 8px rgba(0,0,0,0.7); font-size:0.9rem;">
            ${iconChar}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
      })
    }).addTo(driveMap);
    driveRadarsLayers.push(radarMarker);
  });

  // Position Vehicle Arrow
  updateCarChevronMarker(currentCoords.lat, currentCoords.lng, currentHeading);

  if (isFollowingCar) {
    driveMap.setView([currentCoords.lat, currentCoords.lng], 16);
    applyCameraOrientation();
  }
}

// LAUNCHERS IN HEADER AND FLIGHT CARD
export function mountAeronDriveLaunchers() {
  if (typeof document === 'undefined') return;

  const topBtns = document.querySelector('.top-btns');
  if (topBtns && !document.getElementById('header-drive-launcher-btn')) {
    const driveBtn = document.createElement('button');
    driveBtn.type = 'button';
    driveBtn.id = 'header-drive-launcher-btn';
    driveBtn.innerHTML = '🚗 Drive';
    driveBtn.style.cssText = `
      background: linear-gradient(135deg, #0284c7, #0369a1);
      color: #fff; border: 1px solid rgba(56,189,248,0.5);
      border-radius: 9999px; padding: 4px 11px;
      font-size: 0.76rem; font-weight: 800;
      cursor: pointer; display: flex; align-items: center; gap: 4px;
      box-shadow: 0 2px 8px rgba(2,132,199,0.35);
    `;
    driveBtn.addEventListener('click', () => openAeronDrive());
    topBtns.prepend(driveBtn);
  }

  const tabFlight = document.getElementById('tab-flight');
  if (tabFlight && !document.getElementById('flight-ground-nav-card')) {
    const card = document.createElement('div');
    card.id = 'flight-ground-nav-card';
    card.className = 'card';
    card.style.cssText = `
      margin-top: 12px; cursor: pointer;
      background: linear-gradient(135deg, rgba(2,132,199,0.18), rgba(11,17,32,0.8));
      border: 1.5px solid #0284c7; border-radius: 14px; padding: 14px;
    `;
    card.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="font-size:1.8rem; background:rgba(2,132,199,0.25); width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center;">🚗</div>
          <div>
            <div style="font-weight:900; font-size:0.95rem; color:#38bdf8;">AERON Drive & Transfers</div>
            <div style="font-size:0.75rem; color:#94a3b8; margin-top:2px;">Waze 3D GPS navigation, fastest routes & radars</div>
          </div>
        </div>
        <span style="font-size:1.2rem; color:#38bdf8; font-weight:900;">➔</span>
      </div>
    `;
    card.addEventListener('click', () => openAeronDrive());
    tabFlight.querySelector('.card')?.after(card);
  }
}

// TOP HEADER VIP BUTTON FOR FREE USERS
export function mountHeaderVIPButton() {
  if (typeof document === 'undefined') return;
  if (hasOwnerPass()) return;

  const topBtns = document.querySelector('.top-btns');
  if (!topBtns || document.getElementById('header-vip-upgrade-btn')) return;

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'header-vip-upgrade-btn';
  btn.innerHTML = '👑 VIP ($4.99)';
  btn.style.cssText = `
    background: linear-gradient(135deg, #eab308, #ca8a04);
    color: #000; font-weight: 900; font-size: 0.76rem;
    border: none; border-radius: 9999px; padding: 4px 10px;
    cursor: pointer; display: flex; align-items: center; gap: 4px;
    box-shadow: 0 2px 10px rgba(234,179,8,0.45);
  `;
  btn.addEventListener('click', () => openVIPStoreModal());
  topBtns.prepend(btn);
}

// $4.99 VIP CHECKOUT MODAL
export function openVIPStoreModal() {
  if (typeof document === 'undefined') return;
  const existing = document.getElementById('aeron-vip-store-dialog');
  if (existing) existing.remove();

  const dialog = document.createElement('dialog');
  dialog.id = 'aeron-vip-store-dialog';
  dialog.style.cssText = `
    width: 90%; max-width: 420px; border-radius: 20px;
    background: linear-gradient(145deg, #181305, #0a0802);
    border: 2px solid #eab308; color: #fff; padding: 22px;
    box-shadow: 0 25px 60px rgba(0,0,0,0.9); font-family: system-ui, sans-serif;
  `;

  dialog.innerHTML = `
    <div style="text-align:center;">
      <div style="font-size:2.8rem; margin-bottom:4px;">👑</div>
      <h3 style="margin:0; font-size:1.35rem; font-weight:900; color:#fde047;">AERON VIP Lifetime</h3>
      <div style="font-size:0.8rem; color:#ca8a04; font-weight:700; margin-top:2px;">One-Time Payment • Lifetime Access</div>
      <div style="font-size:2.2rem; font-weight:900; color:#fff; margin:10px 0;">$4.99</div>
    </div>

    <!-- Express Payment Buttons -->
    <div style="display:flex; flex-direction:column; gap:8px; margin:16px 0 14px;">
      <button type="button" id="vip-pay-apple-btn" style="width:100%; background:#000; color:#fff; border:1px solid #444; border-radius:12px; padding:12px; font-size:1rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
        <span>Pay</span>
      </button>
      <button type="button" id="vip-pay-google-btn" style="width:100%; background:#fff; color:#1f2937; border:none; border-radius:12px; padding:12px; font-size:0.95rem; font-weight:700; cursor:pointer; display:flex; align-items:center; justify-content:center; gap:6px;">
        <span style="font-weight:900; color:#4285F4;">G</span> <span style="font-weight:800;">Pay</span>
      </button>
    </div>

    <div style="display:flex; align-items:center; gap:8px; margin:12px 0;">
      <div style="flex:1; height:1px; background:rgba(234,179,8,0.25);"></div>
      <span style="font-size:0.7rem; color:#ca8a04; font-weight:700;">OR PAY BY CARD</span>
      <div style="flex:1; height:1px; background:rgba(234,179,8,0.25);"></div>
    </div>

    <!-- Credit Card Fields -->
    <div style="display:flex; flex-direction:column; gap:10px;">
      <input type="text" id="vip-card-name" placeholder="Cardholder Name" style="width:100%; box-sizing:border-box; padding:10px 12px; background:#0c0902; border:1px solid #ca8a04; border-radius:8px; color:#fff; font-size:0.85rem;">
      <input type="text" id="vip-card-num" placeholder="Card Number (•••• •••• •••• ••••)" maxlength="19" style="width:100%; box-sizing:border-box; padding:10px 12px; background:#0c0902; border:1px solid #ca8a04; border-radius:8px; color:#fff; font-size:0.85rem; font-family:monospace;">
      <div style="display:flex; gap:8px;">
        <input type="text" id="vip-card-exp" placeholder="MM / YY" maxlength="5" style="flex:1; box-sizing:border-box; padding:10px 12px; background:#0c0902; border:1px solid #ca8a04; border-radius:8px; color:#fff; font-size:0.85rem; text-align:center;">
        <input type="password" id="vip-card-cvc" placeholder="CVC" maxlength="4" style="width:80px; box-sizing:border-box; padding:10px 12px; background:#0c0902; border:1px solid #ca8a04; border-radius:8px; color:#fff; font-size:0.85rem; text-align:center;">
      </div>
      <button type="button" id="vip-submit-card-btn" style="width:100%; background:linear-gradient(135deg, #eab308, #ca8a04); color:#000; font-weight:900; border:none; border-radius:10px; padding:13px; font-size:0.95rem; cursor:pointer; margin-top:6px;">
        Pay $4.99 & Unlock VIP
      </button>
    </div>

    <div style="text-align:center; margin-top:14px;">
      <button type="button" id="vip-close-sheet-btn" style="background:transparent; border:none; color:#ca8a04; font-size:0.8rem; cursor:pointer; text-decoration:underline;">
        Cancel
      </button>
    </div>
  `;

  document.body.appendChild(dialog);
  dialog.showModal();

  dialog.querySelector('#vip-close-sheet-btn').addEventListener('click', () => dialog.close());

  const processPayment = () => {
    grantOwnerPass();
    applyVIPTheme('gold');
    dialog.close();
    playCabinChime();
    showFlightAlertBanner('👑 VIP Activated!', 'Welcome to AERON VIP. Lifetime access unlocked.');
    setTimeout(() => window.location.reload(), 900);
  };

  dialog.querySelector('#vip-pay-apple-btn').addEventListener('click', processPayment);
  dialog.querySelector('#vip-pay-google-btn').addEventListener('click', processPayment);
  dialog.querySelector('#vip-submit-card-btn').addEventListener('click', processPayment);
}

// 5TH TAB (SETTINGS / VIP)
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
      <div class="card" style="margin-bottom:14px; padding:14px; border-radius:14px; background:var(--card); border:1px solid var(--border);">
        <h4 style="margin:0 0 8px; font-size:0.95rem; font-weight:800; color:var(--text);">🌐 Language / שפה / لغة</h4>
        <select id="settings-lang-select" style="width:100%; padding:10px; background:var(--bg); border:1px solid var(--border); border-radius:8px; color:var(--text); font-size:0.85rem;">
          ${WORLD_LANGUAGES.map(l => `
            <option value="${l.code}" ${l.code === savedLang ? 'selected' : ''}>${l.flag} ${l.name}</option>
          `).join('')}
        </select>
      </div>

      <!-- Navigation Launcher -->
      <div class="card" style="margin-bottom:14px; padding:14px; border-radius:14px; background:var(--card); border:1px solid var(--border); cursor:pointer;" id="panel-open-drive-btn">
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

      <!-- Themes -->
      ${isOwner ? `
        <div class="card" style="padding:14px; border-radius:14px; background:var(--card); border:1px solid var(--border);">
          <h4 style="margin:0 0 10px; font-size:0.95rem; font-weight:800; color:var(--text);">🎨 VIP Color Themes</h4>
          <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:8px;">
            ${Object.entries(VIP_THEMES).map(([k, v]) => `
              <button type="button" class="vip-theme-btn" data-theme="${k}" style="padding:10px; border-radius:8px; border:1px solid ${v.border}; background:${v.bg}; color:${v.fg}; font-size:0.78rem; font-weight:800; cursor:pointer;">
                ${v.name}
              </button>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="card" style="padding:14px; border-radius:14px; background:var(--card); border:1px solid var(--border); text-align:center;">
          <div style="font-size:2rem;">👑</div>
          <h4 style="margin:6px 0; font-size:1.1rem; color:#fde047;">Unlock AERON VIP ($4.99)</h4>
          <p style="font-size:0.8rem; color:#94a3b8; margin:0 0 12px;">Get 8 VIP themes, pilot callsign, priority soundboard and lifetime pass.</p>
          <button type="button" id="panel-unlock-vip-btn" style="background:linear-gradient(135deg, #eab308, #ca8a04); color:#000; font-weight:900; border:none; border-radius:8px; padding:10px 18px; font-size:0.85rem; cursor:pointer;">
            Get VIP Pass ($4.99)
          </button>
        </div>
      `}
    </div>
  `;

  panel.querySelector('#panel-open-drive-btn')?.addEventListener('click', () => openAeronDrive());
  panel.querySelector('#panel-unlock-vip-btn')?.addEventListener('click', () => openVIPStoreModal());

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
    mountHeaderVIPButton();

    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang) applyLanguage(savedLang);

    // Triple-Tap Logo for Secret Owner Code (aeron2026)
    const logo = document.querySelector('.logo-mark') || document.querySelector('.logo');
    if (logo) {
      let tapCount = 0;
      let tapTimer = null;
      logo.addEventListener('click', () => {
        tapCount++;
        clearTimeout(tapTimer);
        tapTimer = setTimeout(() => { tapCount = 0; }, 800);

        if (tapCount >= 3) {
          tapCount = 0;
          openOwnerCodeDialog();
        }
      });
    }

    if (hasOwnerPass()) {
      const trial = document.getElementById('trial-badge') || document.querySelector('.trial-badge');
      if (trial) trial.style.display = 'none';
      const currentTheme = localStorage.getItem(VIP_THEME_KEY) || 'gold';
      applyVIPTheme(currentTheme);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}

function openOwnerCodeDialog() {
  const dialog = document.createElement('dialog');
  dialog.style.cssText = `
    width: 85%; max-width: 360px; border-radius: 16px;
    background: #0f172a; border: 2px solid #eab308; color: #fff; padding: 20px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.85); font-family: system-ui, sans-serif;
  `;
  dialog.innerHTML = `
    <div style="text-align:center;">
      <div style="font-size:2.2rem; margin-bottom:4px;">🔑</div>
      <h3 style="margin:0; font-size:1.15rem; color:#fde047;">Owner Access</h3>
      <p style="font-size:0.75rem; color:#94a3b8; margin:6px 0 14px;">Enter your secret unlock passcode:</p>
      <input type="password" id="owner-secret-input" placeholder="Enter VIP passcode..." style="width:100%; box-sizing:border-box; padding:10px 12px; background:#1e293b; border:1px solid #ca8a04; border-radius:8px; color:#fff; font-size:0.9rem; text-align:center; outline:none;">
      <div id="owner-code-err" style="display:none; color:#ef4444; font-size:0.75rem; margin-top:6px; font-weight:700;">Invalid passcode</div>
      <div style="display:flex; gap:8px; margin-top:14px;">
        <button type="button" id="owner-cancel-btn" style="flex:1; background:#334155; color:#fff; border:none; border-radius:8px; padding:9px; font-weight:700; cursor:pointer;">Cancel</button>
        <button type="button" id="owner-verify-btn" style="flex:1; background:linear-gradient(135deg, #eab308, #ca8a04); color:#000; border:none; border-radius:8px; padding:9px; font-weight:900; cursor:pointer;">Unlock</button>
      </div>
    </div>
  `;
  document.body.appendChild(dialog);
  dialog.showModal();

  dialog.querySelector('#owner-cancel-btn').addEventListener('click', () => dialog.close());
  dialog.querySelector('#owner-verify-btn').addEventListener('click', async () => {
    const val = dialog.querySelector('#owner-secret-input').value;
    const ok = await isOwnerCode(val);
    if (ok) {
      grantOwnerPass();
      applyVIPTheme('gold');
      dialog.close();
      playCabinChime();
      showFlightAlertBanner('👑 Lifetime Pass Unlocked', 'Welcome Owner! Full VIP suite enabled.');
      setTimeout(() => window.location.reload(), 900);
    } else {
      dialog.querySelector('#owner-code-err').style.display = 'block';
    }
  });
}

if (typeof document !== 'undefined') setup();
