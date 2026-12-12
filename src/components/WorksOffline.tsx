import { useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export function WorksOffline() {
  const [isOffline, setIsOffline] = useState(false);

  return (
    <section id="offline" className="py-32 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto px-5 sm:px-10 text-center relative z-10">
        
        <h2 className="text-white mb-6">
          Resilient by design.
        </h2>
        <p className="text-xl text-text-muted font-medium mb-16 max-w-2xl mx-auto">
          Built for FinTech, enterprise operations, BPO, and regulated compliance QA. Probare Desktop monitors live backend health and latency, caches encrypted sessions for up to 3 days, and includes a server-wins sync engine (offline queuing in active testing).
        </p>

        <div className="max-w-[600px] mx-auto glass rounded-2xl p-8 sm:p-12 relative overflow-hidden transition-all duration-700">
          
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-surface-elevated p-1 rounded-full border border-white/5">
              <button 
                type="button"
                onClick={() => setIsOffline(false)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!isOffline ? 'bg-white text-black shadow-glow' : 'text-text-muted hover:text-white'}`}
              >
                <Wifi size={16} /> System Online
              </button>
              <button 
                type="button"
                onClick={() => setIsOffline(true)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isOffline ? 'bg-white text-black shadow-glow' : 'text-text-muted hover:text-white'}`}
              >
                <WifiOff size={16} /> Backend Unreachable
              </button>
            </div>
          </div>

          <div className="text-left bg-surface rounded-xl border border-white/5 p-6 relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm font-medium text-white">Desktop Shell &amp; Session State</div>
              <div className={`text-xs font-medium px-2.5 py-1 rounded transition-colors duration-500 ${isOffline ? 'bg-white/10 text-white' : 'bg-white text-black'}`}>
                {isOffline ? 'Session Cached' : 'Operational · 42ms'}
              </div>
            </div>
            <div className="space-y-2.5 text-xs text-text-muted font-medium">
              <div>{isOffline ? 'Encrypted auth session valid (up to 3 days via Windows DPAPI)' : 'Live REST API + Clerk JWT + native OS alerts active'}</div>
              <div className="text-white/40">{isOffline ? 'Sync engine reconciles pending state on reconnect' : 'Real-time health & latency telemetry active'}</div>
            </div>
            
            <div className={`mt-6 p-3 bg-white/5 text-xs text-center font-medium text-text-muted rounded-lg border border-white/5 transition-all duration-500 ${isOffline ? 'opacity-100' : 'opacity-60'}`}>
              {isOffline
                ? 'Backend unreachable detected in StatusBar. Reconnecting automatically.'
                : 'Connected to live workspace. Full offline edit queuing in active testing.'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
