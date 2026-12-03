import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { z } from 'zod';
import { parseNews } from './aviation-news';

const flight = z.object({ id: z.string().min(1).max(120), num: z.string().max(30), orig: z.string().max(4), dest: z.string().max(4), time: z.string().max(40), origTz: z.string().max(80), destTz: z.string().max(80), gate: z.string().max(20).optional(), seat: z.string().max(20).optional(), airline: z.string().max(80).optional(), aircraft: z.string().max(80).optional(), imagePosition: z.enum(['above','below']).optional(), completed: z.boolean().optional() }).passthrough();
const preference = z.object({ primaryId: z.string().max(120).optional(), imagePosition: z.enum(['above','below']).optional(), airline: z.string().max(80).optional(), aircraft: z.string().max(80).optional(), language: z.enum(['en','ar','he','fr','es','de']).optional(), theme: z.enum(['dark','light']).optional(), username: z.string().max(80).optional() });

export const loadTravel = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [flights, prefs] = await Promise.all([
    context.supabase.from('saved_flights').select('id,data').eq('user_id',context.userId).order('id').limit(1000),
    context.supabase.from('travel_preferences').select('preferences').eq('user_id',context.userId).maybeSingle(),
  ]);
  if (flights.error || prefs.error) throw new Error('Your saved trips could not be loaded.');
  return { flights: flights.data.map(row=>row.data), preferences: prefs.data?.preferences ?? {} };
});
export const saveTravel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth])
  .inputValidator(z.object({flights:z.array(flight).max(1000), preferences:preference}))
  .handler(async ({data,context})=>{
    // Upsert individual trips; never delete remote rows just because a device has not loaded them.
    if (data.flights.length) {
      const {error} = await context.supabase.from('saved_flights').upsert(data.flights.map(f=>({user_id:context.userId,id:f.id,data:JSON.parse(JSON.stringify(f))})));
      if(error) throw new Error('Your flights could not be saved.');
    }
    const {error}=await context.supabase.from('travel_preferences').upsert({user_id:context.userId,preferences:data.preferences});
    if(error) throw new Error('Your preferences could not be saved.');
    return {saved:true};
  });
export const deleteTravel = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.string().min(1).max(120)})).handler(async({data,context})=>{
  const {error}=await context.supabase.from('saved_flights').delete().eq('user_id',context.userId).eq('id',data.id);
  if(error) throw new Error('The flight could not be removed from Cloud.');
  return {deleted:true};
});
export const aviationNews = createServerFn({method:'GET'}).handler(async()=>{
  const sources=[['FlightGlobal','https://www.flightglobal.com/rss'],['AeroTime','https://www.aerotime.aero/feed']];
  const result=await Promise.all(sources.map(async([name,url])=>{
    if(!name || !url) return {articles:[],error:'News source unavailable.'};
    try {
      const r=await fetch(url,{headers:{'User-Agent':'AERONTravel/1.0 (https://aeronapp.lovable.app)'},signal:AbortSignal.timeout(15000)});
      if(!r.ok) throw new Error('Feed unavailable');
      return {articles:parseNews(await r.text(),name),error:''};
    } catch {return {articles:[],error:`${name} news is currently unavailable.`};}
  }));
  return {articles:result.flatMap(r=>r.articles).sort((a,b)=>b.published.localeCompare(a.published)),errors:result.map(r=>r.error).filter(Boolean)};
});
export const destinationWeather = createServerFn({method:'GET'}).inputValidator(z.object({lat:z.number().min(-90).max(90),lon:z.number().min(-180).max(180)})).handler(async({data})=>{
  const url=new URL('https://api.open-meteo.com/v1/forecast');
  url.search=new URLSearchParams({latitude:String(data.lat),longitude:String(data.lon),current:'temperature_2m,weather_code,wind_speed_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min',forecast_days:'7',timezone:'auto'}).toString();
  try {
    const r=await fetch(url,{signal:AbortSignal.timeout(15000)});
    if(!r.ok) throw new Error('Weather unavailable');
    return {data:await r.json(),error:''};
  } catch {return {data:null,error:'Open-Meteo weather is currently unavailable. Please try again later.'};}
});