import { useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

export function WorksOffline() {
  const [isOffline, setIsOffline] = useState(false);

  return (
    <section id="offline" className="py-32 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1000px] mx-auto px-5 sm:px-10 text-center relative z-10">
        
        <h2 className="text-white mb-6">
          Works without a signal.
        </h2>
        <p className="text-xl text-text-muted font-medium mb-16 max-w-2xl mx-auto">
          The factory floor has dead zones. Your software shouldn't. Log errors, review cases, and attach evidence entirely offline.
        </p>

        {/* Interactive Element */}
        <div className="max-w-[600px] mx-auto glass rounded-2xl p-8 sm:p-12 relative overflow-hidden transition-all duration-700">
          
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-surface-elevated p-1 rounded-full border border-white/5">
              <button 
                onClick={() => setIsOffline(false)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${!isOffline ? 'bg-white text-black shadow-glow' : 'text-text-muted hover:text-white'}`}
              >
                <Wifi size={16} /> Online
              </button>
              <button 
                onClick={() => setIsOffline(true)}
                className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${isOffline ? 'bg-white text-black shadow-glow' : 'text-text-muted hover:text-white'}`}
              >
                <WifiOff size={16} /> Offline
              </button>
            </div>
          </div>

          {/* The Mock UI Response */}
          <div className="text-left bg-surface rounded-xl border border-white/5 p-6 relative overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm font-medium text-white">Save Findings</div>
              <div className={`text-xs font-medium px-2 py-1 rounded transition-colors duration-500 ${isOffline ? 'bg-white/10 text-white' : 'bg-white text-black'}`}>
                {isOffline ? 'Queued' : 'Saved'}
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-2 w-full bg-white/5 rounded" />
              <div className="h-2 w-3/4 bg-white/5 rounded" />
            </div>
            
            <div className={`absolute bottom-0 left-0 w-full p-3 bg-white/5 text-xs text-center font-medium text-text-muted border-t border-white/5 transition-all duration-500 ${isOffline ? 'translate-y-0' : 'translate-y-full opacity-0'}`}>
              Changes will sync when connection is restored.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
