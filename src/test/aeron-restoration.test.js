import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';

const html = readFileSync('public/aeron/index.html', 'utf8');
const savedFlight = { id: 'saved-trip', num: 'BA 117', orig: 'LHR', dest: 'JFK', time: '2027-01-01T10:00', gate: 'B12', seat: '14A', origTz: 'Europe/London', destTz: 'America/New_York', airline: 'British Airways', completed: false };

describe('AERON restoration data safety', () => {
  it('reads existing flights, profile, checklist and preferences without resetting them', () => {
    const dom = new JSDOM(html, { url: 'http://localhost/aeron/index.html', runScripts: 'outside-only' });
    const { window } = dom;
    const saved = {
      aeron_flights_v10: JSON.stringify([savedFlight]),
      aeron_active_flight_idx_v10: '0',
      aeron_user_v10: JSON.stringify({ username: 'Returning Traveler', verified: true }),
      aeron_checks_v10: JSON.stringify([{ txt: 'Saved travel item', done: true }]),
      aeron_preferences_v12: JSON.stringify({ language: 'ar', aircraft: 'Boeing 777' }),
      aeron_theme: 'light',
    };
    try {
      for (const [key, value] of Object.entries(saved)) window.localStorage.setItem(key, value);
      for (const script of window.document.querySelectorAll('script:not([src])')) window.eval(script.textContent || '');
      for (const [key, value] of Object.entries(saved)) expect(window.localStorage.getItem(key), key).toBe(value);
      expect(window.document.getElementById('view-orig')?.textContent).toBe('LHR');
      expect(window.document.getElementById('view-dest')?.textContent).toBe('JFK');
    } finally { window.close(); }
  });
});