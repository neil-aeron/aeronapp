import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { indexDirectory, searchDirectory, localClock } from '../../public/aeron/world-clocks.mjs';

const data = JSON.parse(readFileSync('public/aeron/world-cities.json', 'utf8'));
const cities = indexDirectory(data);

describe('Worldwide city clocks', () => {
  it('includes smaller cities beyond the original airport hubs across the world', () => {
    for (const [name, country] of [['Reykjavik', 'IS'], ['Kathmandu', 'NP'], ['Nairobi', 'KE'], ['Lima', 'PE'], ['Honolulu', 'US'], ['Suva', 'FJ']]) {
      expect(searchDirectory(cities, name, country).length, `${name}, ${country}`).toBeGreaterThan(0);
    }
    expect(cities).toHaveLength(237587);
    expect(Object.keys(data.countries)).toHaveLength(246);
    expect(new Set(cities.map(city => city.id)).size).toBe(cities.length);
  });

  it('searches regions, countries, accent-free names and alternative city names', () => {
    expect(searchDirectory(cities, 'Sao Paulo', 'BR').some(city => city.name === 'São Paulo')).toBe(true);
    expect(searchDirectory(cities, 'Austin Texas USA').some(city => city.name === 'Austin' && city.countryCode === 'US')).toBe(true);
    expect(searchDirectory(cities, 'Bombay').some(city => city.name === 'Mumbai')).toBe(true);
    expect(searchDirectory(cities, '', 'ZA').every(city => city.country === 'South Africa')).toBe(true);
    expect(searchDirectory(cities, 'zzzznonexistent')).toHaveLength(0);
  });

  it('uses the correct local clock for half-hour and quarter-hour time zones', () => {
    const now = new Date('2026-12-02T12:00:00Z');
    expect(localClock('Asia/Kathmandu', now).time).toBe('17:45');
    expect(localClock('Asia/Kolkata', now).time).toBe('17:30');
    expect(localClock('Pacific/Auckland', now)).toMatchObject({ time: '01:00', date: 'Thu, 03 Dec' });
  });

  it('changes clocks for daylight saving rather than fixing country offsets', () => {
    expect(localClock('America/New_York', new Date('2026-01-01T12:00:00Z')).time).toBe('07:00');
    expect(localClock('America/New_York', new Date('2026-07-01T12:00:00Z')).time).toBe('08:00');
  });

  it('assigns a supported IANA time zone to every city', () => {
    for (const tz of data.zones) expect(() => localClock(tz, new Date('2026-12-02T12:00:00Z'))).not.toThrow();
    expect(cities.every(city => Boolean(city.tz) && Boolean(city.country))).toBe(true);
  });
});