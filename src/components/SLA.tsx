import { useState, useRef } from 'react';

export function SLA() {
  const [progress, setProgress] = useState(30);
  const sliderRef = useRef<HTMLDivElement>(null);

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

  const statusClass =
    progress < 45
      ? 'bg-white text-black'
      : progress < 70
        ? 'bg-white/60 text-black'
        : progress < 90
          ? 'bg-amber-400 text-black'
          : 'bg-red-500 text-white';
  const barClass =
    progress < 45
      ? 'bg-white/25'
      : progress < 70
        ? 'bg-white/45'
        : progress < 90
          ? 'bg-amber-400/50'
          : 'bg-red-500/50';
  const handleClass =
    progress < 45
      ? 'bg-white'
      : progress < 70
        ? 'bg-white'
        : progress < 90
          ? 'bg-amber-400'
          : 'bg-red-500';
  const statusLabel =
    progress < 45
      ? 'On Track'
      : progress < 70
        ? 'Warning'
        : progress < 90
          ? 'At Risk'
          : 'Breached';
  const escalation =
    progress < 45
      ? 'Target window active (Critical 4h · High 24h · Medium 72h · Low 168h)'
      : progress < 70
        ? 'Owner & QA Auditor alerted'
        : progress < 90
          ? 'Working-hours SLA nearing deadline · Urgent alert sent'
          : 'QA Manager & escalation rule triggered';

  return (
    <section className="py-32 border-t border-white/5">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-10">
        <h2 className="text-white mb-6 text-center">
          Every stage has its own clock.
        </h2>
        <p className="text-lg text-text-muted font-medium text-center max-w-2xl mx-auto mb-14">
          Severity-based SLA targets calculated against working-hours calendars and configured holidays.
        </p>

        <div className="glass rounded-2xl p-8 sm:p-12 mb-12">
          
          <div className="flex flex-col sm:flex-row justify-between sm:items-center text-sm font-medium text-text-muted mb-8 gap-4">
            <span className="tracking-widest uppercase">Stage: Rebuttal Pending</span>
            <span className={`px-4 py-1.5 rounded-full text-center transition-colors duration-500 shadow-glow ${statusClass}`}>{statusLabel}</span>
          </div>

          <div 
            ref={sliderRef}
            className="h-6 bg-surface-elevated rounded-full border border-white/5 relative cursor-pointer touch-none"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
          >
            <div 
              className={`absolute top-0 left-0 bottom-0 rounded-full transition-colors duration-500 ${barClass}`}
              style={{ width: `${progress}%` }}
            />
            <div 
              className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-4 border-surface shadow-glow transition-colors duration-500 ${handleClass}`}
              style={{ left: `${progress}%` }}
            />
          </div>

          <div className="mt-12 p-6 rounded-xl bg-surface-elevated border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm font-medium text-text-muted shrink-0">Automated Escalation</div>
            <div className="text-base sm:text-lg font-medium text-white tracking-tight text-center sm:text-right">{escalation}</div>
          </div>

        </div>

      </div>
    </section>
  );
}
