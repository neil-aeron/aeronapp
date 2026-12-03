import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { lovable } from '@/integrations/lovable';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { aviationNews, destinationWeather, loadTravel, saveTravel, deleteTravel } from '@/lib/travel.functions';

export function TravelBridge() {
  const [connect, setConnect] = useState(false);
  const [error, setError] = useState('');
  const news = useServerFn(aviationNews), weather = useServerFn(destinationWeather);
  const load = useServerFn(loadTravel), save = useServerFn(saveTravel), remove = useServerFn(deleteTravel);
  useEffect(() => {
    function send(message: object) {
      document.querySelector('iframe')?.contentWindow?.postMessage({aeronBridge:true,...message},window.location.origin);
    }
    const listener = async (event: MessageEvent) => {
      const frame = document.querySelector('iframe');
      if(event.origin !== window.location.origin || event.source !== frame?.contentWindow || event.data?.aeronRequest !== true) return;
      const {id,action,payload}=event.data;
      try {
        let result: unknown;
        if(action==='news') result=await news();
        else if(action==='weather') result=await weather({data:payload});
        else if(action==='session') {const {data}=await supabase.auth.getUser();result={signedIn:!!data.user};}
        else if(action==='load') result=await load();
        else if(action==='save') result=await save({data:payload});
        else if(action==='delete') result=await remove({data:payload});
        else if(action==='connect') {setConnect(true);result={opened:true};}
        else if(action==='disconnect') {await supabase.auth.signOut();result={signedIn:false};}
        else return;
        send({id,result});
      } catch {send({id,error:'This service could not complete your request. Please try again.'});}
    };
    window.addEventListener('message',listener);
    const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{
      if(event==='SIGNED_IN' || event==='SIGNED_OUT') send({event:'sessionChanged',signedIn:event==='SIGNED_IN'});
    });
    return ()=>{window.removeEventListener('message',listener);subscription.unsubscribe();};
  },[news,weather,load,save,remove]);
  async function signIn(provider: 'google'|'lovable') {
    setError('');
    const result=await lovable.auth.signInWithOAuth(provider,{redirect_uri:window.location.origin});
    if(result.error) {setError('Sign-in could not be completed. Please try again.');return;}
    if(!result.redirected) setConnect(false);
  }
  if(!connect) return null;
  return <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4" role="dialog" aria-modal="true" aria-labelledby="cloud-title">
    <div className="w-full max-w-sm rounded-lg border border-border bg-card p-6 text-card-foreground shadow-lg">
      <h2 id="cloud-title" className="text-xl font-semibold">AERON · Save across devices</h2>
      <p className="mt-3 text-sm text-muted-foreground">Connect a secure account to save your flights and preferences. Your existing device profile and trips stay intact.</p>
      <div className="mt-5 grid gap-3">
        <Button variant="outline" className="h-11" onClick={()=>void signIn('google')}>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
          Continue with Google
        </Button>
        <Button variant="outline" className="h-11" onClick={()=>void signIn('lovable')}><LovableMark/>Continue with Lovable</Button>
        <Button variant="ghost" onClick={()=>setConnect(false)}>Cancel</Button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
    </div>
  </div>;
}