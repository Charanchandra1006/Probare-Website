import { useState } from 'react';
import { User, SearchCheck, ShieldCheck, Scale, Settings } from 'lucide-react';

const roles = [
  {
    id: 'frontline',
    name: 'Frontline Employee',
    icon: <User size={20} />,
    desc: 'Views assigned, created, and team-scoped events (enforced at the data-scope query level), submits Right-of-Reply rebuttals, and attaches evidence.',
    ui: ['My Work & Team-Scoped Events', 'Right-of-Reply Rebuttal & Evidence Upload']
  },
  {
    id: 'auditor',
    name: 'QA Auditor',
    icon: <SearchCheck size={20} />,
    desc: 'Logs quality events with AI Auto-Classify, reviews rebuttals, performs 5-Whys and 6M Fishbone RCA, consults the SOP Advisor, and submits blind calibration scores.',
    ui: ['Fast Error Logging + AI Auto-Classify', '5-Whys / Fishbone RCA & Blind Calibration']
  },
  {
    id: 'manager',
    name: 'QA Manager',
    icon: <ShieldCheck size={20} />,
    desc: 'Arbitrates escalated disputes, conducts 30-day Effectiveness Reviews, approves case closure, manages project SOPs, and monitors Quality Intelligence.',
    ui: ['Dispute Arbitration & Closure Approval', '30-Day Effectiveness Review & SOP Library']
  },
  {
    id: 'governance',
    name: 'Quality Governance',
    icon: <Scale size={20} />,
    desc: 'Oversees cross-team compliance, arbitrates escalations, leads calibration alignment, exports audit packages, and holds reopen authority on closed events.',
    ui: ['Cross-Team Compliance & Audit Exports', 'Calibration Alignment & Closed-Case Reopen Authority']
  },
  {
    id: 'admin',
    name: 'System Administrator',
    icon: <Settings size={20} />,
    desc: 'Full control across all 13 modules: creates projects, configures custom taxonomies and SLA policies, assigns RBAC roles, and controls AI flags and daily call caps.',
    ui: ['Project & SLA Policy Configuration', 'RBAC, SOP RAG Libraries & AI Guardrails']
  }
];

export function Roles() {
  const [activeRole, setActiveRole] = useState(roles[0].id);

  return (
    <section className="py-32 border-t border-white/5 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-white mb-6">Five server-enforced roles.</h2>
          <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto">
            Access is zero-trust by default. Your role determines what actions you can take, and your data scope strictly enforces which records you can see.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          <div className="md:w-5/12 flex flex-col gap-3">
            {roles.map(role => (
              <button
                type="button"
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                className={`text-left p-5 rounded-2xl transition-all duration-300 flex items-start gap-4 border ${
                  activeRole === role.id 
                    ? 'glass border-white/20' 
                    : 'border-transparent hover:border-white/5 hover:bg-white/5 text-text-muted'
                }`}
              >
                <div className={`mt-1 shrink-0 ${activeRole === role.id ? 'text-white' : 'text-text-muted'}`}>
                  {role.icon}
                </div>
                <div>
                  <div className={`font-display font-medium text-lg mb-1 tracking-tight ${activeRole === role.id ? 'text-white' : ''}`}>
                    {role.name}
                  </div>
                  <div className="text-sm font-medium leading-relaxed opacity-80">{role.desc}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="md:w-7/12 glass rounded-2xl p-8 sm:p-12 flex flex-col justify-center min-h-[400px] relative">
            {roles.map(role => (
              <div 
                key={role.id} 
                className={`transition-all duration-500 w-full flex flex-col justify-center ${
                  activeRole === role.id ? 'opacity-100 relative translate-y-0' : 'opacity-0 absolute inset-0 p-8 sm:p-12 translate-y-4 pointer-events-none'
                }`}
              >
                <div className="text-xs font-medium text-text-muted tracking-widest uppercase mb-8 border-b border-white/5 pb-4">
                  Server-Enforced Permissions &middot; {role.name}
                </div>
                
                <div className="space-y-6">
                  {role.ui.map((uiItem, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10 transition-colors group-hover:bg-white/20">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      </div>
                      <div className="text-lg font-medium text-white tracking-tight">{uiItem}</div>
                    </div>
                  ))}
                  <div className="flex items-center gap-4 opacity-30 pt-6">
                    <div className="w-6 h-6 rounded-full border border-dashed border-white/20 flex items-center justify-center shrink-0" />
                    <div className="text-lg font-medium text-white/50 tracking-tight line-through">Out-of-Scope Actions Blocked</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
