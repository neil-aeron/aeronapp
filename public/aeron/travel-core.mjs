export const AIRLINES = ['Emirates', 'Etihad Airways', 'Qatar Airways', 'Turkish Airlines', 'Lufthansa', 'EL AL', 'British Airways', 'Singapore Airlines', 'Air France', 'Ryanair'];
export const AIRCRAFT = ['Airbus A320', 'Airbus A321', 'Airbus A330', 'Airbus A350', 'Airbus A380', 'Boeing 737', 'Boeing 777', 'Boeing 787', 'Boeing 747'];
export function selectedPhoto(flight, catalog) {
  if (flight.airline) return catalog[flight.airline] ?? null;
  return flight.aircraft ? catalog[flight.aircraft] ?? null : null;
}
// Interpret a boarding-pass wall time in the departure airport's IANA zone.
export function departureMs(flight) {
  if (/[zZ]|[+-]\d\d:\d\d$/.test(flight.time)) return Date.parse(flight.time);
  const target = Date.parse(flight.time + 'Z');
  if (!Number.isFinite(target)) return NaN;
  let guess = target;
  try {
    const format = new Intl.DateTimeFormat('en-CA', {timeZone: flight.origTz || 'UTC', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit', hourCycle:'h23'});
    for (let i=0; i<3; i++) {
      const p = Object.fromEntries(format.formatToParts(new Date(guess)).map(p => [p.type,p.value]));
      const represented = Date.parse(`${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}Z`);
      guess += target - represented;
    }
    return guess;
  } catch { return target; }
}
export function tripGroup(flight, now = Date.now()) {
  return flight.completed === true ? 'completed' : departureMs(flight) > now ? 'upcoming' : 'past';
}
export function mergeTrips(local, remote) {
  const map = new Map(remote.map(f => [f.id, f]));
  for (const f of local) if (!map.has(f.id)) map.set(f.id, f);
  return [...map.values()];
}
export function distanceKm(a,b) {
  const rad = Math.PI/180;
  const h = Math.sin((b.lat-a.lat)*rad/2)**2 + Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(Math.max(0,1-h)));
}
export function routeEstimate(a,b) {
  const km = distanceKm(a,b);
  return { km: Math.round(km), minutes: Math.round(km/800*60+30) };
}
export function greatCircle(a,b) {
  const rad=Math.PI/180;
  const vector=p=>[Math.cos(p.lat*rad)*Math.cos(p.lon*rad),Math.cos(p.lat*rad)*Math.sin(p.lon*rad),Math.sin(p.lat*rad)];
  const v=vector(a),w=vector(b),angle=Math.acos(Math.max(-1,Math.min(1,v.reduce((s,x,i)=>s+x*w[i],0))));
  if (angle<1e-8) return [[a.lat,a.lon],[b.lat,b.lon]];
  if (Math.abs(Math.sin(angle))<1e-8) return [[a.lat,a.lon],[b.lat,b.lon]];
  let last=a.lon;
  return Array.from({length:81},(_,i)=>{
    const t=i/80, u=Math.sin((1-t)*angle)/Math.sin(angle),q=Math.sin(t*angle)/Math.sin(angle);
    const p=v.map((x,j)=>x*u+w[j]*q);
    let lon=Math.atan2(p[1],p[0])/rad;
    while (lon-last>180) lon-=360;
    while (lon-last<-180) lon+=360;
    last=lon;
    return [Math.atan2(p[2],Math.hypot(p[0],p[1]))/rad,lon];
  });
}