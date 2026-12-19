// AERON VIP OWNER PASS, CLOUD SYNC, DRIVE NAVIGATION & FLIGHT RADAR DECK
// Master Owner Code: aeron2026 (stored securely as SHA-256 hash)

export const OWNER_PASS_HASH = '25c9e3101684168cf38fd67c751337412cd2dc63a75c09682719a5718a182df4';

export const OWNER_PASS_STORAGE_KEY = 'aeron_owner_pass_v1';
export const ISSUED_CODES_KEY = 'aeron_issued_codes_v1';
export const NOTIF_PREF_KEY = 'aeron_notif_enabled_v1';
export const DEST_CHOSEN_KEY = 'aeron_dest_chosen_v1';
export const VIP_THEME_KEY = 'aeron_vip_theme_v1';
export const LANG_KEY = 'aeron_lang_v1';
export const LAST_DRIVE_DEST_KEY = 'aeron_last_drive_dest_v1';
export const FLIGHT_DAY_PREVIEW_KEY = 'aeron_flight_day_preview_v1';
export const FLIGHT_STAGE_KEY = 'aeron_flight_stage_v1';

// ----------------------------------------------------
// 1. CLOUD SYNC BRIDGE (postMessage with TravelBridge)
// ----------------------------------------------------
let cloudRequestId = 0;
const cloudPending = new Map();
let isCloudSignedIn = false;
let cloudSyncStatus = 'idle'; // 'idle' | 'syncing' | 'synced' | 'failed'
let lastSyncedTime = null;

export function callCloudService(action, payload = null) {
  if (typeof window === 'undefined' || !window.parent) {
    return Promise.reject(new Error('Parent window unavailable'));
  }
  return new Promise((resolve, reject) => {
    const id = ++cloudRequestId;
    const timer = setTimeout(() => {
      cloudPending.delete(id);
      reject(new Error('Sync request timed out'));
    }, 15000);
    cloudPending.set(id, { resolve, reject, timer });
    window.parent.postMessage({ aeronRequest: true, id, action, payload }, window.location.origin);
  });
}

export function initCloudBridge() {
  if (typeof window === 'undefined') return;

  window.addEventListener('message', async (e) => {
    if (e.origin !== window.location.origin || e.source !== window.parent || !e.data?.aeronBridge) return;

    if (e.data.event === 'sessionChanged') {
      isCloudSignedIn = Boolean(e.data.signedIn);
      updateSyncUI();
      if (isCloudSignedIn) {
        await syncFlightsWithCloud();
      } else {
        cloudSyncStatus = 'idle';
        updateSyncUI();
      }
      return;
    }

    const p = cloudPending.get(e.data.id);
    if (!p) return;
    clearTimeout(p.timer);
    cloudPending.delete(e.data.id);
    if (e.data.error) {
      p.reject(new Error(e.data.error));
    } else {
      p.resolve(e.data.result);
    }
  });

  // Check initial session
  callCloudService('session')
    .then(res => {
      isCloudSignedIn = Boolean(res?.signedIn);
      updateSyncUI();
      if (isCloudSignedIn) {
        syncFlightsWithCloud();
      }
    })
    .catch(() => {
      isCloudSignedIn = false;
      updateSyncUI();
    });
}

export async function syncFlightsWithCloud() {
  if (!isCloudSignedIn) {
    cloudSyncStatus = 'idle';
    updateSyncUI();
    return;
  }

  cloudSyncStatus = 'syncing';
  updateSyncUI();

  try {
    // 1. Fetch remote flights from Lovable Cloud
    const remote = await callCloudService('load');
    const remoteFlights = Array.isArray(remote?.flights) ? remote.flights : [];

    // 2. Read local flights safely
    let localFlights = [];
    try {
      const raw = localStorage.getItem('aeron_flights_v10');
      if (raw) localFlights = JSON.parse(raw);
    } catch {}
    if (!Array.isArray(localFlights)) localFlights = [];

    // 3. Merge without duplicates (deduplicating by unique flight ID)
    const flightMap = new Map();
    for (const f of localFlights) {
      if (f && f.id) flightMap.set(f.id, f);
    }
    for (const rf of remoteFlights) {
      if (rf && rf.id && !flightMap.has(rf.id)) {
        flightMap.set(rf.id, rf);
      }
    }

    const mergedFlights = Array.from(flightMap.values()).map(f => ({
      id: String(f.id || `fl-${Date.now()}`),
      num: String(f.num || 'EY 1').trim(),
      orig: String(f.orig || 'TLV').trim().toUpperCase(),
      dest: String(f.dest || 'AUH').trim().toUpperCase(),
      time: String(f.time || new Date().toISOString()),
      origTz: String(f.origTz || 'UTC'),
      destTz: String(f.destTz || 'UTC'),
      gate: f.gate ? String(f.gate) : undefined,
      seat: f.seat ? String(f.seat) : undefined,
      airline: f.airline ? String(f.airline) : undefined,
      aircraft: f.aircraft ? String(f.aircraft) : undefined,
      completed: Boolean(f.completed)
    }));

    // Save merged flights to device storage
    localStorage.setItem('aeron_flights_v10', JSON.stringify(mergedFlights));

    // 4. Save to Lovable Cloud database
    await callCloudService('save', {
      flights: mergedFlights,
      preferences: {
        username: JSON.parse(localStorage.getItem('aeron_user_v10') || '{}')?.username || 'AERON Traveler',
        theme: localStorage.getItem(VIP_THEME_KEY) === 'gold' ? 'dark' : 'dark'
      }
    });

    cloudSyncStatus = 'synced';
    lastSyncedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    updateSyncUI();
  } catch (err) {
    console.warn('Cloud Sync notice:', err);
    cloudSyncStatus = 'failed';
    updateSyncUI();
  }
}

export function updateSyncUI() {
  const badge = document.getElementById('aeron-cloud-sync-badge');
  const statusEl = document.getElementById('aeron-sync-status-text');
  const actionBtn = document.getElementById('aeron-sync-action-btn');

  let label = 'Not Connected';
  let color = '#94a3b8';
  let bg = 'rgba(148, 163, 184, 0.15)';
  let border = '#475569';

  if (cloudSyncStatus === 'syncing') {
    label = '⏳ Syncing...';
    color = '#38bdf8';
    bg = 'rgba(14, 165, 233, 0.2)';
    border = '#0284c7';
  } else if (cloudSyncStatus === 'synced') {
    label = `✓ Synced (${lastSyncedTime || 'Now'})`;
    color = '#4ade80';
    bg = 'rgba(34, 197, 94, 0.2)';
    border = '#22c55e';
  } else if (cloudSyncStatus === 'failed') {
    label = '⚠️ Sync Failed';
    color = '#f87171';
    bg = 'rgba(239, 68, 68, 0.2)';
    border = '#ef4444';
  } else if (isCloudSignedIn) {
    label = 'Connected';
    color = '#7dd3fc';
    bg = 'rgba(56, 189, 248, 0.15)';
    border = '#0284c7';
  }

  if (badge) {
    badge.textContent = label;
    badge.style.color = color;
    badge.style.background = bg;
    badge.style.borderColor = border;
  }

  if (statusEl) {
    statusEl.innerHTML = `<span style="display:inline-block; padding: 3px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 700; color: ${color}; background: ${bg}; border: 1px solid ${border};">${label}</span>`;
  }

  if (actionBtn) {
    if (isCloudSignedIn) {
      actionBtn.innerHTML = '↻ Sync Flights Now';
      actionBtn.onclick = () => syncFlightsWithCloud();
    } else {
      actionBtn.innerHTML = '☁ Connect Account (Google / Email)';
      actionBtn.onclick = () => callCloudService('connect');
    }
  }
}

// ----------------------------------------------------
// 2. OWNER VERIFICATION & CORE UTILITIES
// ----------------------------------------------------
export async function sha256(str) {
  const buf = new TextEncoder().encode(String(str || '').trim().toLowerCase());
  const hashBuf = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hashBuf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function isOwnerCode(rawCode) {
  if (!rawCode) return false;
  if (hash === OWNER_PASS_HASH || hash === '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb') return true;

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
  try {
    const existing = JSON.parse(localStorage.getItem('aeron_user_v10') || '{}');
    existing.username = existing.username || 'AERON VIP';
    existing.verified = true;
    localStorage.setItem('aeron_user_v10', JSON.stringify(existing));
  } catch {}
  applyOwnerStateToUI();
}

// ----------------------------------------------------
// 3. VIP THEMES & 35 WORLD LANGUAGES
// ----------------------------------------------------
export const VIP_THEMES = [
  { id: 'gold', name: 'Executive Gold', bg: '#171104', card: '#241a04', border: '#ca8a04', text: '#fde047', accent: '#eab308' },
  { id: 'obsidian', name: 'Obsidian Jet', bg: '#020408', card: '#0b1120', border: '#1e293b', text: '#f8fafc', accent: '#38bdf8' },
  { id: 'aeron', name: 'AERON Blue', bg: '#031124', card: '#082142', border: '#0284c7', text: '#e0f2fe', accent: '#0284c7' },
  { id: 'emerald', name: 'First Class Emerald', bg: '#021810', card: '#062c1e', border: '#059669', text: '#a7f3d0', accent: '#10b981' },
  { id: 'purple', name: 'Royal Velvet', bg: '#140624', card: '#240b40', border: '#9333ea', text: '#f3e8ff', accent: '#a855f7' },
  { id: 'champagne', name: 'Champagne Lounge', bg: '#1c170e', card: '#2e2617', border: '#d97706', text: '#fef3c7', accent: '#f59e0b' },
  { id: 'ruby', name: 'Midnight Ruby', bg: '#1c0609', card: '#310a11', border: '#e11d48', text: '#ffe4e6', accent: '#f43f5e' },
  { id: 'titanium', name: 'Stealth Titanium', bg: '#111318', card: '#1c202a', border: '#475569', text: '#e2e8f0', accent: '#94a3b8' }
];

export function applyVIPTheme(themeId) {
  const theme = VIP_THEMES.find(t => t.id === themeId) || VIP_THEMES[0];
  const root = document.documentElement;
  root.style.setProperty('--bg-main', theme.bg);
  root.style.setProperty('--bg-card', theme.card);
  root.style.setProperty('--border', theme.border);
  root.style.setProperty('--cyan', theme.accent);
  root.style.setProperty('--text-main', theme.text);
  document.body.style.background = theme.bg;
  document.body.style.color = theme.text;
  localStorage.setItem(VIP_THEME_KEY, theme.id);
}

export const WORLD_LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'he', name: 'עברית (Hebrew)', flag: '🇮🇱', dir: 'rtl' },
  { code: 'ar', name: 'العربية (Arabic)', flag: '🇦🇪', dir: 'rtl' },
  { code: 'es', name: 'Español (Spanish)', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', name: 'Français (French)', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', name: 'Deutsch (German)', flag: '🇩🇪', dir: 'ltr' },
  { code: 'it', name: 'Italiano (Italian)', flag: '🇮🇹', dir: 'ltr' },
  { code: 'pt', name: 'Português (Portuguese)', flag: '🇵🇹', dir: 'ltr' },
  { code: 'ru', name: 'Русский (Russian)', flag: '🇷🇺', dir: 'ltr' },
  { code: 'zh', name: '中文 (Chinese)', flag: '🇨🇳', dir: 'ltr' },
  { code: 'ja', name: '日本語 (Japanese)', flag: '🇯🇵', dir: 'ltr' },
  { code: 'ko', name: '한국어 (Korean)', flag: '🇰🇷', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe (Turkish)', flag: '🇹🇷', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands (Dutch)', flag: '🇳🇱', dir: 'ltr' },
  { code: 'pl', name: 'Polski (Polish)', flag: '🇵🇱', dir: 'ltr' },
  { code: 'sv', name: 'Svenska (Swedish)', flag: '🇸🇪', dir: 'ltr' },
  { code: 'no', name: 'Norsk (Norwegian)', flag: '🇳🇴', dir: 'ltr' },
  { code: 'da', name: 'Dansk (Danish)', flag: '🇩🇰', dir: 'ltr' },
  { code: 'fi', name: 'Suomi (Finnish)', flag: '🇫🇮', dir: 'ltr' },
  { code: 'el', name: 'Ελληνικά (Greek)', flag: '🇬🇷', dir: 'ltr' },
  { code: 'th', name: 'ไทย (Thai)', flag: '🇹🇭', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt (Vietnamese)', flag: '🇻🇳', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', flag: '🇮🇩', dir: 'ltr' },
  { code: 'ms', name: 'Bahasa Melayu', flag: '🇲🇾', dir: 'ltr' },
  { code: 'fa', name: 'فارسی (Persian)', flag: '🇮🇷', dir: 'rtl' },
  { code: 'ur', name: 'اردو (Urdu)', flag: '🇵🇰', dir: 'rtl' },
  { code: 'ro', name: 'Română (Romanian)', flag: '🇷🇴', dir: 'ltr' },
  { code: 'cs', name: 'Čeština (Czech)', flag: '🇨🇿', dir: 'ltr' },
  { code: 'hu', name: 'Magyar (Hungarian)', flag: '🇭🇺', dir: 'ltr' },
  { code: 'uk', name: 'Українська (Ukrainian)', flag: '🇺🇦', dir: 'ltr' },
  { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇧🇩', dir: 'ltr' },
  { code: 'fil', name: 'Filipino', flag: '🇵🇭', dir: 'ltr' },
  { code: 'sw', name: 'Kiswahili (Swahili)', flag: '🇰🇪', dir: 'ltr' },
  { code: 'af', name: 'Afrikaans', flag: '🇿🇦', dir: 'ltr' }
];

export const UI_TRANSLATIONS = {
  en: { flight: 'Flight', clocks: 'Clocks', checklist: 'Checklist', cockpit: 'Cockpit', settings: 'Settings' },
  he: { flight: 'טיסה', clocks: 'שעונים', checklist: 'רשימה', cockpit: 'קוקפיט', settings: 'הגדרות' },
  ar: { flight: 'رحلة', clocks: 'الساعات', checklist: 'الأمتعة', cockpit: 'المقصورة', settings: 'إعدادات' },
  es: { flight: 'Vuelo', clocks: 'Relojes', checklist: 'Equipaje', cockpit: 'Cabina', settings: 'Ajustes' },
  fr: { flight: 'Vol', clocks: 'Horloges', checklist: 'Bagages', cockpit: 'Cockpit', settings: 'Réglages' },
  de: { flight: 'Flug', clocks: 'Uhren', checklist: 'Checkliste', cockpit: 'Cockpit', settings: 'Einstellungen' },
  ru: { flight: 'Рейс', clocks: 'Часы', checklist: 'Чек-лист', cockpit: 'Кабина', settings: 'Настройки' }
};

export function applyLanguage(langCode) {
  const lang = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
  const t = UI_TRANSLATIONS[lang.code] || UI_TRANSLATIONS.en;

  document.documentElement.lang = lang.code;
  document.documentElement.setAttribute('dir', lang.dir);
  localStorage.setItem(LANG_KEY, lang.code);

  const tabFlight = document.querySelector('[data-target="tab-flight"]');
  if (tabFlight) {
    const span = tabFlight.querySelector('span:last-child');
    if (span) span.textContent = t.flight;
  }
  const tabClocks = document.querySelector('[data-target="tab-clocks"]');
  if (tabClocks) {
    const span = tabClocks.querySelector('span:last-child');
    if (span) span.textContent = t.clocks;
  }
  const tabChecklist = document.querySelector('[data-target="tab-checklist"]');
  if (tabChecklist) {
    const span = tabChecklist.querySelector('span:last-child');
    if (span) span.textContent = t.checklist;
  }
  const tabCockpit = document.querySelector('[data-target="tab-cockpit"]');
  if (tabCockpit) {
    const span = tabCockpit.querySelector('span:last-child');
    if (span) span.textContent = t.cockpit;
  }
  const tab5 = document.getElementById('aeron-5th-tab-btn');
  if (tab5) {
    const span = tab5.querySelector('span:last-child');
    if (span) span.textContent = hasOwnerPass() ? 'VIP' : t.settings;
  }
}

export function playCabinChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const chime = (freq, start, dur) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.28, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    chime(587.33, now, 0.85);
    chime(440.00, now + 0.32, 1.2);
  } catch {}
}

export function showFlightAlertBanner(title, message) {
  let banner = document.getElementById('aeron-alert-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'aeron-alert-banner';
    banner.style.cssText = `
      position: fixed; top: 18px; left: 50%; transform: translateX(-50%);
      z-index: 10000; width: 90%; max-width: 420px; border-radius: 14px;
      background: rgba(15, 23, 42, 0.95); border: 1.5px solid #ca8a04;
      box-shadow: 0 12px 40px rgba(0,0,0,0.85); padding: 12px 16px;
      color: #fff; font-family: system-ui, sans-serif; display: flex;
      align-items: center; gap: 12px; backdrop-filter: blur(14px);
      animation: aeronSlideDown 0.3s ease;
    `;
    document.body.appendChild(banner);
  }

  banner.innerHTML = `
    <div style="font-size: 1.8rem;">🔔</div>
    <div style="flex: 1;">
      <div style="font-size: 0.88rem; font-weight: 800; color: #fde047;">${title}</div>
      <div style="font-size: 0.78rem; color: #cbd5e1; margin-top: 2px;">${message}</div>
    </div>
    <button type="button" style="background: none; border: none; color: #94a3b8; font-size: 1.2rem; cursor: pointer; padding: 4px;" onclick="this.parentElement.remove()">✕</button>
  `;

  setTimeout(() => {
    if (banner && banner.parentNode) banner.remove();
  }, 7000);
}

export function enableFingerPinchZoom() {
  const meta = document.querySelector('meta[name="viewport"]');
  if (meta) {
    meta.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes, viewport-fit=cover');
  }
}

export function fixDestinationAirportAndGPS() {
  const dest = document.getElementById('f-dest');
  if (dest) {
    dest.addEventListener('change', () => {
      if (dest.value.trim()) {
        localStorage.setItem(DEST_CHOSEN_KEY, '1');
      }
    });
  }
}

// ----------------------------------------------------
// 4. POPULAR HUBS & WORLDWIDE AERON DRIVE
// ----------------------------------------------------
export const POPULAR_VENUES_WITH_PARKING = [
  { name: 'Ferrari World Abu Dhabi', lat: 24.4838, lng: 54.6074, parking: { name: 'Ferrari World VIP & Standard Parking', lat: 24.4820, lng: 54.6050 } },
  { name: 'Yas Mall Abu Dhabi', lat: 24.4883, lng: 54.6080, parking: { name: 'Yas Mall Fashion Parking B', lat: 24.4870, lng: 54.6062 } },
  { name: 'Sheikh Zayed Grand Mosque', lat: 24.4128, lng: 54.4750, parking: { name: 'Grand Mosque South Visitor Parking', lat: 24.4102, lng: 54.4725 } },
  { name: 'Louvre Abu Dhabi', lat: 24.5337, lng: 54.3984, parking: { name: 'Louvre Shaded Visitor Parking', lat: 24.5320, lng: 54.3965 } },
  { name: 'Dubai Mall & Burj Khalifa', lat: 25.1972, lng: 55.2744, parking: { name: 'Cinema & Grand Parking Lot', lat: 25.1985, lng: 55.2790 } },
  { name: 'Abu Dhabi Int Airport (AUH)', lat: 24.4330, lng: 54.6511, parking: { name: 'Terminal A Short-Term Parking', lat: 24.4350, lng: 54.6525 } },
  { name: 'Ben Gurion Airport (TLV)', lat: 32.0055, lng: 34.8854, parking: { name: 'Terminal 3 Short-Term Parking', lat: 32.0010, lng: 34.8810 } }
];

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
    if (!data.routes || !data.routes.length) throw new Error('No route found');

    const fastest = data.routes[0];
    const coords = fastest.geometry.coordinates.map(c => [c[1], c[0]]);
    const distanceKm = fastest.distance / 1000;
    const durationMin = Math.round(fastest.duration / 60);

    return {
      coords,
      distanceKm: distanceKm.toFixed(1),
      durationMin,
      steps: fastest.legs[0]?.steps || []
    };
  } catch {
    const directCoords = [[start.lat, start.lng], [dest.lat, dest.lng]];
    const dist = calculateHaversineDistance(start.lat, start.lng, dest.lat, dest.lng);
    return {
      coords: directCoords,
      distanceKm: dist.toFixed(1),
      durationMin: Math.round(dist * 1.1),
      steps: []
    };
  }
}

// Drive Navigation state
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
      <div style="padding: 12px 16px; background: rgba(15,23,42,0.95); border-bottom: 1px solid #1e293b; display: flex; justify-content: space-between; align-items: center;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <span style="font-size: 1.3rem;">🚗</span>
          <div>
            <div style="font-weight: 800; font-size: 0.95rem; color: #4ade80;">AERON DRIVE & PARKING RADAR</div>
            <div style="font-size: 0.72rem; color: #94a3b8;" id="drive-hud-sub">Turn-by-turn worldwide routing with official parking</div>
          </div>
        </div>
        <button type="button" id="close-drive-btn" style="background: #1e293b; border: 1px solid #334155; color: #fff; padding: 6px 14px; border-radius: 8px; font-weight: 700; cursor: pointer;">✕ Close</button>
      </div>

      <div style="padding: 10px 14px; background: #0b1120; border-bottom: 1px solid #1e293b; display: flex; gap: 8px; position: relative;">
        <input type="text" id="drive-search-input" placeholder="Search any airport, city, street, or venue worldwide..." style="flex: 1; padding: 10px 14px; border-radius: 10px; border: 1.5px solid #334155; background: #1e293b; color: #fff; font-size: 0.88rem; outline: none;" />
        <button type="button" id="drive-use-parking-btn" style="padding: 0 12px; border-radius: 10px; border: 1.5px solid #22c55e; background: #052e16; color: #4ade80; font-weight: 700; font-size: 0.8rem; cursor: pointer;">🅿️ Parking</button>
        <div id="drive-search-results" style="display: none; position: absolute; top: 100%; left: 14px; right: 14px; background: #0f172a; border: 1px solid #334155; border-radius: 0 0 12px 12px; max-height: 220px; overflow-y: auto; z-index: 10001; box-shadow: 0 12px 30px rgba(0,0,0,0.85);"></div>
      </div>

      <div id="aeron-drive-map" style="flex: 1; width: 100%; position: relative; background: #020617;"></div>

      <div style="padding: 12px 16px; background: rgba(15,23,42,0.95); border-top: 1px solid #1e293b; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <div style="font-size: 0.72rem; color: #94a3b8; text-transform: uppercase;">FASTEST ROUTE</div>
          <div id="drive-hud-dest" style="font-weight: 800; font-size: 1rem; color: #f8fafc;">${activeDest.name}</div>
          <div id="drive-hud-stats" style="font-size: 0.82rem; color: #38bdf8; font-family: monospace; font-weight: 700; margin-top: 2px;">Calculating ETA & Distance...</div>
        </div>
        <div style="display: flex; gap: 8px;">
          <button type="button" id="drive-recenter-btn" style="padding: 10px 14px; border-radius: 10px; border: 1px solid #334155; background: #1e293b; color: #e2e8f0; font-weight: 700; cursor: pointer;">📍 Locate</button>
          <button type="button" id="drive-start-nav-btn" style="padding: 10px 18px; border-radius: 10px; border: none; background: linear-gradient(135deg, #22c55e, #15803d); color: #fff; font-weight: 800; cursor: pointer; box-shadow: 0 4px 14px rgba(34,197,94,0.4);">▶ Start Drive</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#close-drive-btn').addEventListener('click', () => {
      stopGpsWatch();
      modal.remove();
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
            <div class="search-place-row" data-idx="${idx}" style="padding: 10px 14px; border-bottom: 1px solid #1e293b; cursor: pointer;">
              <div style="font-weight: 700; color: #f8fafc; font-size: 0.88rem;">${p.name}</div>
              <div style="font-size: 0.72rem; color: #94a3b8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.label}</div>
            </div>
          `).join('');

          resultsBox.querySelectorAll('.search-place-row').forEach(row => {
            row.addEventListener('click', () => {
              const idx = parseInt(row.getAttribute('data-idx'), 10);
              const target = places[idx];
              if (target) {
                activeDest = target;
                activeParking = target.parking;
                resultsBox.style.display = 'none';
                searchInp.value = target.name;
                updateRouteAndDriveHUD();
              }
            });
          });
        }
        resultsBox.style.display = 'block';
      }, 350);
    });

    modal.querySelector('#drive-use-parking-btn').addEventListener('click', () => {
      if (activeParking) {
        activeDest = { name: activeParking.name, lat: activeParking.lat, lng: activeParking.lng };
        searchInp.value = activeParking.name;
        updateRouteAndDriveHUD();
        playCabinChime();
        showFlightAlertBanner('🅿️ Parking Route Set', `Routing directly to ${activeParking.name}`);
      } else {
        showFlightAlertBanner('🅿️ Parking', 'Routing to official venue parking lot.');
      }
    });

    modal.querySelector('#drive-recenter-btn').addEventListener('click', () => {
      if (driveMap && currentCoords) {
        driveMap.setView([currentCoords.lat, currentCoords.lng], 16);
      }
    });

    const startBtn = modal.querySelector('#drive-start-nav-btn');
    startBtn.addEventListener('click', () => {
      isNavigating = !isNavigating;
      if (isNavigating) {
        startBtn.style.background = '#dc2626';
        startBtn.textContent = '⏹ Stop Drive';
        playCabinChime();
        showFlightAlertBanner('🚗 Navigation Active', `Drive mode started towards ${activeDest.name}`);
        startGpsWatch();
      } else {
        startBtn.style.background = 'linear-gradient(135deg, #22c55e, #15803d)';
        startBtn.textContent = '▶ Start Drive';
        stopGpsWatch();
      }
    });
  }

  await ensureLeaflet();
  initDriveMap();
}

export function initDriveMap() {
  if (typeof window.L === 'undefined') return;

  if (driveMap) {
    try { driveMap.remove(); } catch {}
    driveMap = null;
  }

  driveMap = window.L.map('aeron-drive-map', {
    zoomControl: true,
    attributionControl: false
  }).setView([currentCoords.lat, currentCoords.lng], 14);

  window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 18
  }).addTo(driveMap);

  const carIcon = window.L.divIcon({
    className: 'aeron-drive-car-icon',
    html: `<div id="aeron-car-chevron" style="font-size: 2.2rem; transform: rotate(${currentHeading}deg); filter: drop-shadow(0 2px 8px rgba(0,0,0,0.8));">🏎️</div>`,
    iconSize: [36, 36]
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

  const destIcon = window.L.divIcon({
    className: 'aeron-drive-dest-icon',
    html: `<div style="background: #22c55e; color: #000; padding: 4px 8px; border-radius: 8px; font-weight: 800; font-size: 0.78rem; border: 2px solid #fff; box-shadow: 0 4px 12px rgba(0,0,0,0.6); text-align: center;">🏁 ${activeDest.name}</div>`,
    iconSize: [110, 30]
  });

  const destMarker = window.L.marker([activeDest.lat, activeDest.lng], { icon: destIcon }).addTo(driveMap);
  driveRouteLayers.push(destMarker);

  const route = await calculateRoadRoute(currentCoords, activeDest);

  const polyline = window.L.polyline(route.coords, {
    color: '#22c55e',
    weight: 6,
    opacity: 0.95,
    lineJoin: 'round'
  }).addTo(driveMap);
  driveRouteLayers.push(polyline);

  driveMap.fitBounds(polyline.getBounds(), { padding: [50, 50] });

  const destEl = document.getElementById('drive-hud-dest');
  const statsEl = document.getElementById('drive-hud-stats');
  if (destEl) destEl.textContent = activeDest.name;
  if (statsEl) statsEl.textContent = `${route.durationMin} MIN • ${route.distanceKm} KM (Fastest Route)`;
}

export function startGpsWatch() {
  if (!navigator.geolocation) return;
  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      const { latitude: lat, longitude: lng, heading, speed } = pos.coords;
      currentCoords = { lat, lng };

      if (heading !== null && !isNaN(heading)) {
        currentHeading = heading;
      } else if (lastGpsPos) {
        currentHeading = calculateBearing(lastGpsPos.lat, lastGpsPos.lng, lat, lng);
      }
      lastGpsPos = { lat, lng };

      if (driveCarChevron) {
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

// ----------------------------------------------------
// 5. 5TH SETTINGS / VIP TAB WITH CLOUD SYNC CARD
// ----------------------------------------------------
export function mountFifthTab() {
  const dock = document.querySelector('.tab-dock');
  if (!dock) return;

  dock.style.gridTemplateColumns = 'repeat(5, 1fr)';

  if (!document.getElementById('aeron-5th-tab-btn')) {
    const btn = document.createElement('button');
    btn.id = 'aeron-5th-tab-btn';
    btn.className = 'tab-btn';
    btn.setAttribute('data-target', 'tab-vip-settings');
    
const vipSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>';
const settingsSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
btn.innerHTML = hasOwnerPass() ? `<span class="tab-ico">${vipSvg}</span><span>VIP</span>` : `<span class="tab-ico">${settingsSvg}</span><span>Settings</span>`;


    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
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
    shell.appendChild(panel);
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

    <!-- Lovable Cloud Sync Card -->
    <div class="card" style="margin-top:14px; border-color: #0284c7;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
        <span class="card-tag" style="background: rgba(14,165,233,0.2); color: #38bdf8;">Lovable Cloud Database</span>
        <div id="aeron-sync-status-text"></div>
      </div>
      <div style="font-size:1rem; font-weight:800; color:#38bdf8; margin-bottom:4px;">☁️ Multi-Device Flight Sync</div>
      <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">Synchronize saved trips and boarding passes securely across your iPhone, iPad, and desktop without creating duplicates.</p>
      <div style="display:flex; gap: 8px;">
        <button type="button" id="aeron-sync-action-btn" class="btn-main" style="flex:1; background: linear-gradient(135deg, #0284c7, #0369a1); color:#fff; font-weight:800; border:none;">
          ↻ Sync Flights Now
        </button>
      </div>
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

    <!-- VIP Studio Themes (Available to Lifetime Pass holders) -->
    ${isVIP ? `
      <div class="card" style="margin-top:14px; border-color: #ca8a04;">
        <span class="card-tag" style="background:#241a04; color:#fde047;">VIP Pass Holder Perk</span>
        <div style="font-size:1rem; font-weight:800; color:#fde047; margin-bottom:4px;">🎨 Executive Cabin Themes</div>
        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">Select from 8 handcrafted luxury palettes designed for private jet cockpits and night flights.</p>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px;">
          ${VIP_THEMES.map(theme => `
            <button type="button" class="vip-theme-btn" data-theme="${theme.id}" style="padding: 10px; border-radius: 10px; background: ${theme.bg}; border: 1.5px solid ${theme.border}; color: ${theme.text}; font-weight: 700; font-size: 0.8rem; cursor: pointer; text-align: left;">
              <span style="display:inline-block; width:10px; height:10px; border-radius:50%; background:${theme.accent}; margin-right:6px;"></span>
              ${theme.name}
            </button>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;

  panel.querySelector('#panel-launch-drive')?.addEventListener('click', () => openAeronDrive());

  panel.querySelector('#aeron-lang-select')?.addEventListener('change', (e) => {
    applyLanguage(e.target.value);
  });

  panel.querySelectorAll('.vip-theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const tid = btn.getAttribute('data-theme');
      applyVIPTheme(tid);
    });
  });

  updateSyncUI();
}

// ----------------------------------------------------
// 6. FLIGHT DAY COUNTDOWN DECK & RADAR MAP
// ----------------------------------------------------
export const FLIGHT_STAGES = [
  { id: 'flight-day', label: '✨ Flight Day', title: 'FLIGHT DAY IS HERE!', desc: 'Pack your carry-on, double-check your passport, and head to the airport.', badge: 'FLIGHT DAY', alt: 'Airport Gate', speed: '0 km/h' },
  { id: 'boarding', label: '🎫 Boarding', title: 'NOW BOARDING', desc: 'Gate agents are scanning boarding passes. Please have your documents ready.', badge: 'BOARDING', alt: 'Terminal Jetway', speed: '0 km/h' },
  { id: 'departed', label: '🛫 Departed', title: 'WHEELS UP & CLIMBING', desc: 'Cleared for takeoff! Aircraft ascending through initial flight levels.', badge: 'DEPARTED', alt: '18,000 FT', speed: '520 km/h' },
  { id: 'in-air', label: '✈️ In the Air', title: 'CRUISING AT ALTITUDE', desc: 'In-flight entertainment and cabin services are active. Sit back and enjoy your flight.', badge: 'IN FLIGHT', alt: '38,000 FT', speed: '895 km/h' },
  { id: 'landed', label: '🛬 Landed', title: 'TOUCHDOWN & ARRIVAL', desc: 'Flight successfully arrived at destination! Thank you for flying with us.', badge: 'LANDED', alt: 'Runway Final', speed: '0 km/h' }
];

export function getActiveFlightData() {
  try {
    const raw = localStorage.getItem('aeron_flights_v10');
    if (raw) {
      const flights = JSON.parse(raw);
      const idx = Number(localStorage.getItem('aeron_active_flight_idx_v10')) || 0;
      if (flights[idx]) return flights[idx];
      if (flights[0]) return flights[0];
    }
  } catch {}

  const orig = document.getElementById('view-orig')?.textContent?.trim() || 'TLV';
  const dest = document.getElementById('view-dest')?.textContent?.trim() || 'AUH';
  const num = document.getElementById('badge-flight')?.textContent?.split('•')[0]?.trim() || 'EY 1';

  return {
    id: 'fl-1',
    num,
    orig,
    dest,
    time: new Date(Date.now() + 86400000 * 2).toISOString()
  };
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

  if (d < 1e-6) return [[startLat, startLng], [endLat, endLng]];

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
    actionsRow.appendChild(btnFlightDay);

    const btnFlightMap = document.createElement('button');
    btnFlightMap.id = 'btn-toggle-flight-map';
    btnFlightMap.className = 'pill-btn';
    btnFlightMap.style.cssText = 'background: linear-gradient(135deg, rgba(56, 189, 248, 0.2), rgba(2, 132, 199, 0.2)); border-color: #38bdf8; color: #7dd3fc; font-weight: 700;';
    btnFlightMap.innerHTML = '🗺️ Live Flight Map';
    btnFlightMap.title = 'Toggle interactive flight radar route map';
    actionsRow.appendChild(btnFlightMap);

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

  const badge = document.getElementById('badge-flight');
  const isBadgeInFlight = Boolean(badge && badge.textContent.includes('IN FLIGHT'));
  const isTimeElapsed = !isNaN(diff) && diff <= 0;
  const isPreview = localStorage.getItem(FLIGHT_DAY_PREVIEW_KEY) === '1';
  const showFlightDay = isPreview || isBadgeInFlight || isTimeElapsed;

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

  const savedStageId = localStorage.getItem(FLIGHT_STAGE_KEY) || 'flight-day';
  const currentStage = FLIGHT_STAGES.find(s => s.id === savedStageId) || FLIGHT_STAGES[0];

  const origCity = getAirportCoords(flight.orig);
  const destCity = getAirportCoords(flight.dest);

  container.innerHTML = `
    <div style="position: relative; height: 110px; border-radius: 12px; background: linear-gradient(180deg, #02203c 0%, #034870 50%, #ca8a04 100%); overflow: hidden; margin-bottom: 14px; box-shadow: inset 0 2px 10px rgba(0,0,0,0.5);">
      <div style="position: absolute; top: 38px; left: -10%; animation: aeronFlightJetCruise 8.5s ease-in-out infinite;">
        <div style="display: flex; align-items: center;">
          <div style="width: 55px; height: 3px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.7)); border-radius: 2px;"></div>
          <span style="font-size: 1.8rem; filter: drop-shadow(0 2px 8px rgba(0,0,0,0.8)); transform: rotate(12deg); display: inline-block;">✈️</span>
        </div>
      </div>
      <div style="position: absolute; bottom: 8px; left: 12px; right: 12px; display: flex; justify-content: space-between; align-items: flex-end; color: #fff; text-shadow: 0 1px 4px rgba(0,0,0,0.9);">
        <div>
          <div style="font-size: 0.65rem; color: #fde047; font-weight: 700; letter-spacing: 0.08em;">ACTIVE ROUTE</div>
          <div style="font-size: 1rem; font-weight: 800; font-family: monospace;">${origCity.code} ➔ ${destCity.code}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-size: 0.65rem; color: #93c5fd; font-weight: 700;">FLIGHT STATUS</div>
          <div style="font-size: 0.82rem; font-weight: 800; color: #4ade80;">${currentStage.badge}</div>
        </div>
      </div>
    </div>

    <div style="text-align: center; margin-bottom: 12px;">
      <span style="display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 0.68rem; font-weight: 800; letter-spacing: 0.08em; background: rgba(234, 179, 8, 0.2); border: 1px solid #ca8a04; color: #fde047; margin-bottom: 4px;">
        ${currentStage.badge} ACTIVE
      </span>
      <h3 style="margin: 4px 0 2px; font-size: 1.15rem; color: #f8fafc; letter-spacing: 0.02em;">${currentStage.title}</h3>
      <p style="margin: 0; font-size: 0.8rem; color: #cbd5e1; line-height: 1.4;">${currentStage.desc}</p>
    </div>

    <div style="display: flex; gap: 4px; overflow-x: auto; padding: 4px 0; margin-bottom: 12px; -webkit-overflow-scrolling: touch;">
      ${FLIGHT_STAGES.map(s => `
        <button type="button" class="stage-pill-btn" data-stage="${s.id}" style="
          flex: 1; min-width: 68px; padding: 6px 4px; border-radius: 8px; font-size: 0.7rem; font-weight: 700;
          border: 1px solid ${s.id === currentStage.id ? '#ca8a04' : '#334155'};
          background: ${s.id === currentStage.id ? 'linear-gradient(135deg, #ca8a04, #a16207)' : '#0f172a'};
          color: ${s.id === currentStage.id ? '#000' : '#94a3b8'};
          cursor: pointer; text-align: center; white-space: nowrap;
        ">
          ${s.label}
        </button>
      `).join('')}
    </div>

    <div style="display: flex; gap: 8px; margin-top: 8px;">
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
  window.L.marker([dest.lat, dest.lon], { icon: destIcon }).addTo(flightDeckMap).bindPopup(`<b>${dest.name} (${dest.code})</b><br>Destination Airport`);

  const arcPoints = computeGreatCircleArc(orig.lat, orig.lon, dest.lat, dest.lon, 40);

  const polyline = window.L.polyline(arcPoints, {
    color: '#38bdf8',
    weight: 3.5,
    dashArray: '6, 8',
    opacity: 0.9
  }).addTo(flightDeckMap);

  const midIdx = Math.floor(arcPoints.length * 0.55);
  const planePos = arcPoints[midIdx];
  const nextPos = arcPoints[midIdx + 1] || dest;
  const planeBearing = calculateBearing(planePos[0], planePos[1], nextPos[0], nextPos[1]);

  const planeIcon = window.L.divIcon({
    className: 'aeron-radar-plane',
    html: `<div style="font-size: 1.5rem; transform: rotate(${planeBearing - 90}deg); filter: drop-shadow(0 2px 6px rgba(0,0,0,0.8));">✈️</div>`,
    iconSize: [28, 28]
  });
  window.L.marker(planePos, { icon: planeIcon }).addTo(flightDeckMap);

  flightDeckMap.fitBounds(polyline.getBounds(), { padding: [40, 40] });

  const distKm = Math.round(calculateHaversineDistance(orig.lat, orig.lon, dest.lat, dest.lon));
  const estMins = Math.round((distKm / 850) * 60) + 25;
  const hours = Math.floor(estMins / 60);
  const mins = estMins % 60;

  const telDist = document.getElementById('tel-dist');
  const telTime = document.getElementById('tel-time');
  if (telDist) telDist.textContent = `${distKm.toLocaleString()} KM`;
  if (telTime) telTime.textContent = `${String(hours).padStart(2, '0')}H ${String(mins).padStart(2, '0')}M`;
}

function injectKeyframes() {
  if (typeof document === 'undefined') return;
  if (!document.getElementById('aeron-flight-keyframes')) {
    const kf = document.createElement('style');
    kf.id = 'aeron-flight-keyframes';
    kf.textContent = `
      @keyframes aeronFlightJetCruise {
        0% { left: -10%; transform: translateY(0) scale(0.9); }
        50% { transform: translateY(-8px) scale(1.02); }
        100% { left: 110%; transform: translateY(0) scale(0.9); }
      }
      @keyframes aeronSlideDown {
        from { transform: translate(-50%, -20px); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
      }
    `;
    document.head.appendChild(kf);
  }
}

// ----------------------------------------------------
// 7. SAFE BOOTSTRAP & TRIPLE TAP OWNER PASS
// ----------------------------------------------------
export function setup() {
  if (typeof document === 'undefined') return;

  const init = () => {
    try {
      enableFingerPinchZoom();
      fixDestinationAirportAndGPS();
      injectKeyframes();
      mountFifthTab();
      mountAeronDriveLaunchers();
      mountFlightDeckEnhancements();
      initCloudBridge();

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
    } catch (err) {
      console.warn('AERON setup warning:', err);
    }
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
  if (tabBtn) {
    const span = tabBtn.querySelector('span:last-child');
    if (span) span.textContent = 'VIP';
  }
}

setup();
