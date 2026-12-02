// GeoNames rows: [unique ID, name, ASCII name, country code, region index, zone index].
export function normalizeSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const countryAliases = {
  US: 'USA United States of America', GB: 'UK Great Britain England Scotland Wales Northern Ireland',
  AE: 'UAE Emirates', KR: 'South Korea', KP: 'North Korea', CZ: 'Czechia',
  TR: 'Türkiye Turkey', VA: 'Vatican City', PS: 'Palestine Palestinian Territories',
};
const cityAliases = {
  'New York City': 'New York NYC JFK', 'Mumbai': 'Bombay BOM', 'Kolkata': 'Calcutta',
  'Chennai': 'Madras', 'Bengaluru': 'Bangalore', 'Kyiv': 'Kiev', 'Ho Chi Minh City': 'Saigon',
  'Dubai': 'DXB', 'Abu Dhabi': 'AUH', 'Tel Aviv': 'TLV', 'London': 'LHR',
  'Paris': 'CDG', 'Tokyo': 'HND NRT', 'Los Angeles': 'LAX', 'Singapore': 'SIN',
};

export function indexDirectory(data) {
  return data.cities.map(row => ({
    id: row[0], name: row[1], countryCode: row[3], country: data.countries[row[3]],
    region: data.regions[row[4]], tz: data.zones[row[5]],
    search: normalizeSearch([row[1], row[2], data.countries[row[3]], row[3],
      data.regions[row[4]], countryAliases[row[3]] || '', cityAliases[row[1]] || ''].join(' ')),
  }));
}

export function searchDirectory(cities, query = '', country = '') {
  const words = normalizeSearch(query).split(' ').filter(Boolean);
  return cities.filter(city => (!country || city.countryCode === country) && words.every(word => city.search.includes(word)));
}

const formatters = new Map();
export function localClock(tz, now = new Date()) {
  let formatter = formatters.get(tz);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
      weekday: 'short', day: '2-digit', month: 'short',
    });
    formatters.set(tz, formatter);
  }
  const parts = Object.fromEntries(formatter.formatToParts(now).map(part => [part.type, part.value]));
  return { time: `${parts.hour}:${parts.minute}`, date: `${parts.weekday}, ${parts.day} ${parts.month}`,
    icon: Number(parts.hour) >= 6 && Number(parts.hour) < 19 ? '☀️' : '🌙' };
}

function mountDirectory() {
  const container = document.getElementById('world-clocks-container');
  const search = document.getElementById('world-search');
  const country = document.getElementById('world-country');
  const status = document.getElementById('world-status');
  const previous = document.getElementById('world-prev');
  const next = document.getElementById('world-next');
  const pageLabel = document.getElementById('world-page');
  const retry = document.getElementById('world-retry');
  if (!container || !search || !country || !status || !previous || !next || !pageLabel || !retry) return;
  let cities = [];
  let results = [];
  let visible = [];
  let page = 0;
  let loading = false;
  let loaded = false;
  const pageSize = 50;

  function updateTimes() {
    if (!document.getElementById('tab-clocks')?.classList.contains('active')) return;
    const now = new Date();
    for (const { city, time, date } of visible) {
      try {
        const clock = localClock(city.tz, now);
        time.textContent = `${clock.icon} ${clock.time}`;
        date.textContent = clock.date;
      } catch {
        time.textContent = 'Unavailable';
        date.textContent = city.tz;
      }
    }
  }

  function render() {
    const pages = Math.max(1, Math.ceil(results.length / pageSize));
    page = Math.min(page, pages - 1);
    const start = page * pageSize;
    const shown = results.slice(start, start + pageSize);
    status.textContent = results.length
      ? `${results.length.toLocaleString()} places · ${start + 1}–${start + shown.length}`
      : 'No matching places';
    pageLabel.textContent = `${page + 1} / ${pages.toLocaleString()}`;
    previous.disabled = page === 0;
    next.disabled = page >= pages - 1;
    visible = [];
    container.replaceChildren();
    container.scrollTop = 0;
    if (!shown.length) {
      const empty = document.createElement('p');
      empty.className = 'world-empty';
      empty.textContent = 'No cities or towns found.';
      container.append(empty);
    }
    const fragment = document.createDocumentFragment();
    for (const city of shown) {
      const item = document.createElement('div');
      item.className = 'world-clock-item';
      item.dataset.cityId = city.id;
      item.dataset.timezone = city.tz;
      const info = document.createElement('div');
      info.className = 'wc-info';
      const name = document.createElement('span');
      name.className = 'wc-city';
      name.textContent = city.name;
      const location = document.createElement('span');
      location.className = 'wc-code';
      location.textContent = [city.region, city.country].filter(Boolean).join(', ');
      info.append(name, location);
      const clock = document.createElement('div');
      clock.className = 'wc-clock';
      const time = document.createElement('span');
      time.className = 'wc-time';
      const date = document.createElement('span');
      date.className = 'wc-date';
      clock.append(time, date);
      item.append(info, clock);
      fragment.append(item);
      visible.push({ city, time, date });
    }
    container.append(fragment);
    updateTimes();
  }

  function filter() {
    if (!loaded) return;
    page = 0;
    results = searchDirectory(cities, search.value, country.value);
    render();
  }

  async function load() {
    if (loading || loaded) { updateTimes(); return; }
    loading = true;
    status.textContent = 'Loading worldwide directory…';
    retry.hidden = true;
    container.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch('./world-cities.json');
      if (!response.ok) throw new Error('Directory unavailable');
      const data = await response.json();
      cities = indexDirectory(data);
      for (const [code, name] of Object.entries(data.countries).sort((a, b) => a[1].localeCompare(b[1]))) {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = name;
        country.append(option);
      }
      loaded = true;
      country.disabled = false;
      filter();
    } catch {
      status.textContent = 'Could not load the city directory. Check your connection.';
      retry.hidden = false;
    } finally {
      loading = false;
      container.setAttribute('aria-busy', 'false');
    }
  }
  let searchTimer;
  search.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(filter, 160); });
  country.addEventListener('change', filter);
  previous.addEventListener('click', () => { page = Math.max(0, page - 1); render(); });
  next.addEventListener('click', () => { page++; render(); });
  retry.addEventListener('click', load);
  document.querySelector('[data-target="tab-clocks"]')?.addEventListener('click', load);
  if (document.getElementById('tab-clocks')?.classList.contains('active')) load();
  setInterval(updateTimes, 1000);
}

if (typeof document !== 'undefined') mountDirectory();