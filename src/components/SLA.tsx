import { useState, useRef } from 'react';

export function SLA() {
  const [progress, setProgress] = useState(30);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Handle drag for the scrubber
  const handlePointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateProgress(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      updateProgress(e.clientX);
    }
  };

  const updateProgress = (clientX: number) => {
    if (sliderRef.current) {
      const rect = sliderRef.current.getBoundingClientRect();
      const raw = (clientX - rect.left) / rect.width;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(Math.round(clamped * 100));
    }
  };

  // Status derived from progress
  const statusClass = progress < 50 ? 'bg-white' : progress < 80 ? 'bg-white/50 text-white' : 'bg-red-500 text-white';
  const barClass = progress < 50 ? 'bg-white/20' : progress < 80 ? 'bg-white/40' : 'bg-red-500/50';
  const handleClass = progress < 50 ? 'bg-white' : progress < 80 ? 'bg-white' : 'bg-red-500';
  const statusLabel = progress < 50 ? 'On track' : progress < 80 ? 'Warning' : 'Breached';
  const escalation = progress < 50 ? 'None' : progress < 80 ? 'Team Lead notified' : 'QA Manager notified';

  return (
    <section className="py-32 border-t border-white/5">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-10">
        <h2 className="text-white mb-16 text-center">
          Every stage has its own clock.
        </h2>

        {/* SLA Interactive Timeline */}
        <div className="glass rounded-2xl p-8 sm:p-12 mb-12">
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-center text-sm font-medium text-text-muted mb-8 gap-4">
            <span className="tracking-widest uppercase">Stage: Review</span>
            <span className={`px-4 py-1.5 rounded-full text-black text-center transition-colors duration-500 shadow-glow ${statusClass}`}>{statusLabel}</span>
          </div>

          {/* Scrubber track */}
          <div 
            ref={sliderRef}
            className="h-6 bg-surface-elevated rounded-full border border-white/5 relative cursor-pointer touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
          >
            {/* The fill bar */}
            <div 
              className={`absolute top-0 left-0 bottom-0 rounded-full transition-colors duration-500 ${barClass}`}
              style={{ width: `${progress}%` }}
            />
            {/* The scrubber handle */}
            <div 
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-surface shadow-glow transition-colors duration-500 ${handleClass}`}
              style={{ left: `${progress}%` }}
            />
          </div>

          {/* The Escalation Display */}
          <div className="mt-12 p-6 rounded-xl bg-surface-elevated border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm font-medium text-text-muted">Automated Escalation</div>
            <div className="text-lg font-medium text-white tracking-tight">{escalation}</div>
          </div>

        </div>

      </div>
    </section>
  );
}
