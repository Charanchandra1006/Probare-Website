import { AlertTriangle, Clock, Target } from 'lucide-react';

export function Problem() {
  return (
    <section className="py-32 relative border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-16">
          <div className="md:w-5/12">
            <h2 className="text-white mb-6">
              When quality slips, silence is expensive.
            </h2>
            <p className="text-xl text-text-muted leading-relaxed font-medium">
              Without a system of record, quality errors live in spreadsheets, chat apps, and tribal knowledge. Cases stall. Rebuttals get lost. The root cause is never found.
            </p>
          </div>
          
          <div className="md:w-7/12 flex flex-col gap-6 w-full">
            
            {/* The old way */}
            <div className="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-20">
                <AlertTriangle size={80} />
              </div>
              <h3 className="text-white mb-3">The Old Way</h3>
              <p className="text-text-muted mb-6 max-w-md">Errors are caught, emailed, debated in meetings, and manually tracked. Accountability vanishes.</p>
              
              <div className="space-y-4">
                <div className="h-px w-full bg-white/5" />
                <div className="flex items-center gap-4 text-text-muted">
                  <Clock size={18} />
                  <span className="text-sm font-medium">Average resolution: 14+ days</span>
                </div>
              </div>
            </div>

            {/* The Probare way */}
            <div className="glass rounded-2xl p-8 sm:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 p-8 opacity-10 transition-opacity group-hover:opacity-30">
                <Target size={80} />
              </div>
              <h3 className="text-white mb-3 relative z-10">The Probare Way</h3>
              <p className="text-text-muted mb-6 max-w-md relative z-10">Errors are logged in 60 seconds, bound by SLAs, disputed on the record, and tied to corrective actions.</p>
              
              <div className="space-y-4 relative z-10">
                <div className="h-px w-full bg-white/5" />
                <div className="flex items-center gap-4 text-white">
                  <Clock size={18} />
                  <span className="text-sm font-medium">Average resolution: 48 hours</span>
                </div>
              </div>
            </div>

          </div>
        </div>
        
      </div>
    </section>
  );
}
