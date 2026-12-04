import { describe, expect, it } from 'vitest';
import { selectedPhoto, routeEstimate, mergeTrips, departureMs } from '../../public/aeron/travel-core.mjs';
const catalog={Emirates:{name:'Emirates'},'Boeing 777':{name:'777'}};
describe('AERON travel upgrades',()=>{
 it('prioritises airline, then aircraft, then no image',()=>{
  expect(selectedPhoto({airline:'Emirates',aircraft:'Boeing 777'},catalog).name).toBe('Emirates');
  expect(selectedPhoto({aircraft:'Boeing 777'},catalog).name).toBe('777');
  expect(selectedPhoto({},catalog)).toBeNull();
 });
 it('estimates distance and duration',()=>{expect(routeEstimate({lat:51.47,lon:-0.4543},{lat:40.6413,lon:-73.7781}).km).toBeGreaterThan(5500);});
 it('keeps existing local trips when cloud trips load',()=>{expect(mergeTrips([{id:'a'}],[{id:'b'}]).map(x=>x.id).sort()).toEqual(['a','b']);});
 it('counts down to departure-airport local time',()=>{expect(new Date(departureMs({time:'2026-07-01T10:00',origTz:'America/New_York'})).toISOString()).toBe('2026-07-01T14:00:00.000Z');});
});
