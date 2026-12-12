import { Bell, Network, Lock, Check, FileCheck2 } from 'lucide-react';

export function Trio() {
  return (
    <section className="py-32 border-t border-white/5 relative">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 flex flex-col lg:flex-row gap-16">
        
        <div className="lg:w-[40%] flex flex-col justify-center">
          <h2 className="text-white mb-6">Built for precision.</h2>
          <p className="text-xl text-text-muted font-medium mb-12">
            Every feature in Probare is designed to enforce process, maintain accountability, and surface the truth.
          </p>
        </div>
        
        <div className="lg:w-[60%] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="glass p-8 rounded-2xl flex flex-col items-start hover:bg-white/5 transition-colors">
            <div className="p-3 bg-white/10 rounded-xl border border-white/10 mb-6">
              <Network size={24} className="text-white" />
            </div>
            <div className="text-xl font-display font-medium text-white mb-3 tracking-tight">Project &amp; Team Routing</div>
            <div className="text-text-muted font-medium leading-relaxed">
              Findings route automatically by Project, Team, Process Area, and Notification Rules—delivering targeted alerts directly to the evaluated employee.
            </div>
          </div>
          
          <div className="glass p-8 rounded-2xl flex flex-col items-start hover:bg-white/5 transition-colors">
            <div className="p-3 bg-white/10 rounded-xl border border-white/10 mb-6">
              <Bell size={24} className="text-white" />
            </div>
            <div className="text-xl font-display font-medium text-white mb-3 tracking-tight">Smart Notifications</div>
            <div className="text-text-muted font-medium leading-relaxed">
              Dual-transport Email (Resend + SMTP) and optional Microsoft Teams alerts notify teams only when action is required, respecting user preferences.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function AIAssist() {
  return (
    <section className="py-32 border-t border-white/5 bg-surface relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 flex flex-col md:flex-row items-center gap-16 relative z-10">
        
        <div className="md:w-1/2 w-full">
          <div className="glass rounded-2xl p-2.5 border border-white/10 shadow-2xl">
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#FAF9F6]">
              <img
                src="/screenshots/log-error-modal.webp"
                alt="Probare Log Quality Error Finding modal showing fast entry mode under 60 seconds, AI auto-classify, severity calculator, and evidence attachments"
                width={406}
                height={398}
                loading="lazy"
                className="w-full h-auto block select-none brightness-[0.97]"
              />
            </div>
          </div>
        </div>

        <div className="md:w-1/2">
          <h2 className="text-white mb-6">Assists, never blocks.</h2>
          <p className="text-xl text-text-muted font-medium mb-6">
            Powered by Google Gemini 2.5 Flash through secure backend APIs (with zero client-side keys). Probare accelerates logging with AI Auto-Classification, Natural-Language Search, and the Project-Scoped SOP &amp; CAPA Advisor with exact page and section citations.
          </p>
          <p className="text-xl text-text-muted font-medium">
            100% optional and controlled by admin feature flags and daily call caps—with deterministic rule fallbacks whenever AI is turned off.
          </p>
        </div>

      </div>
    </section>
  );
}

export function Insight() {
  return (
    <section className="py-32 border-t border-white/5">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 flex flex-col md:flex-row items-center gap-16">
        
        <div className="md:w-1/2">
          <h2 className="text-white mb-6">See the whole board.</h2>
          <p className="text-xl text-text-muted font-medium mb-6">
            Managers and Quality Governance get real-time Quality Intelligence across teams, process areas, and blind calibration sessions—spotting bottlenecks before SLAs breach.
          </p>
          <ul className="space-y-4 text-white font-medium">
            <li className="flex items-center gap-3"><Check size={20} className="text-text-muted" /> Real-time SLA compliance &amp; First-Time-Right (FTR %) tracking</li>
            <li className="flex items-center gap-3"><Check size={20} className="text-text-muted" /> Team &times; Process defect heatmaps &amp; coaching radar</li>
            <li className="flex items-center gap-3"><Check size={20} className="text-text-muted" /> Rebuttal overturn rates &amp; SOP clarity gap index</li>
          </ul>
        </div>

        <div className="md:w-1/2 w-full">
          <div className="glass p-8 sm:p-12 rounded-2xl flex flex-col gap-6">
            <div className="flex items-end gap-2 h-40 border-b border-white/10 pb-4">
              <div className="w-1/6 bg-white/20 rounded-t-md h-1/3 hover:bg-white/40 transition-colors" />
              <div className="w-1/6 bg-white/40 rounded-t-md h-1/2 hover:bg-white/60 transition-colors" />
              <div className="w-1/6 bg-white/10 rounded-t-md h-1/4 hover:bg-white/30 transition-colors" />
              <div className="w-1/6 bg-white/80 rounded-t-md h-full hover:bg-white transition-colors shadow-glow relative">
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold py-1 px-2 rounded">Peak</div>
              </div>
              <div className="w-1/6 bg-white/30 rounded-t-md h-2/3 hover:bg-white/50 transition-colors" />
              <div className="w-1/6 bg-white/20 rounded-t-md h-1/2 hover:bg-white/40 transition-colors" />
            </div>
            <div className="flex justify-between text-xs font-medium text-text-muted tracking-widest uppercase">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span>Q4</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section id="security" className="py-32 border-t border-white/5 bg-surface relative">
      <div className="max-w-[1000px] mx-auto px-5 sm:px-10 text-center">
        
        <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-10 relative">
          <div className="absolute inset-0 border border-white/20 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-2 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <Lock size={32} className="text-white" />
        </div>
        
        <h2 className="text-white mb-6">
          Immutable audit trails.
        </h2>
        <p className="text-xl text-text-muted font-medium mb-16 max-w-2xl mx-auto">
          Every workflow action is recorded in an append-only AuditEvent ledger with actor, timestamp, and field-level diffs. Evidence files are verified via SHA-256 checksums and anti-spoofing checks in private storage with short-lived signed URLs, enforcing ISO 9001 and Six Sigma workflows.
        </p>

        <div className="max-w-xl mx-auto text-left">
          <div className="glass rounded-2xl p-8 flex items-center gap-6">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
              <FileCheck2 size={24} className="text-white" />
            </div>
            <div>
              <div className="text-white font-medium text-lg mb-1 tracking-tight">Immutable Audit Trail</div>
              <div className="text-text-muted text-sm font-medium">
                Version-locked &amp; traceable &middot; Evidence verified via SHA-256 &middot; Private Signed URLs
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2 shrink-0">
              <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.5)]" />
              <span className="text-xs font-bold tracking-widest uppercase text-white/50">Verified</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
