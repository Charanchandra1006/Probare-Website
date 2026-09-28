import { useState } from 'react';
import { User, ShieldCheck, BarChart3, Settings } from 'lucide-react';

const roles = [
  {
    id: 'operator',
    name: 'Operator',
    icon: <User size={20} />,
    desc: 'Can log errors, attach evidence, and view cases in their department.',
    ui: ['Log Error Button Active', 'Department View Only']
  },
  {
    id: 'lead',
    name: 'Team Lead',
    icon: <ShieldCheck size={20} />,
    desc: 'Can review errors, assign severity, and request rebuttals.',
    ui: ['Review Queue Active', 'Severity Assignment Unlocked']
  },
  {
    id: 'manager',
    name: 'QA Manager',
    icon: <BarChart3 size={20} />,
    desc: 'Can arbitrate disputes, enforce SLAs, and view cross-department analytics.',
    ui: ['Analytics Dashboard', 'Global Dispute Arbitration']
  },
  {
    id: 'admin',
    name: 'System Admin',
    icon: <Settings size={20} />,
    desc: 'Configures SLA timers, data scopes, and integration endpoints.',
    ui: ['System Config Hub', 'Integration Settings']
  }
];

export function Roles() {
  const [activeRole, setActiveRole] = useState(roles[0].id);

  return (
    <section className="py-32 border-t border-white/5 bg-surface relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-white mb-6">Strict, server-enforced roles.</h2>
          <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto">
            Access is zero-trust by default. Your role determines what you can see, and your data scope determines who you can see.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          
          {/* Switcher */}
          <div className="md:w-1/3 flex flex-col gap-4">
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => setActiveRole(role.id)}
                className={`text-left p-6 rounded-2xl transition-all duration-300 flex items-start gap-4 border ${
                  activeRole === role.id 
                    ? 'glass border-white/20' 
                    : 'border-transparent hover:border-white/5 hover:bg-white/5 text-text-muted'
                }`}
              >
                <div className={`mt-1 ${activeRole === role.id ? 'text-white' : 'text-text-muted'}`}>
                  {role.icon}
                </div>
                <div>
                  <div className={`font-display font-medium text-xl mb-2 tracking-tight ${activeRole === role.id ? 'text-white' : ''}`}>
                    {role.name}
                  </div>
                  <div className="text-sm font-medium leading-relaxed opacity-80">{role.desc}</div>
                </div>
              </button>
            ))}
          </div>

          {/* Visualization */}
          <div className="md:w-2/3 glass rounded-2xl p-8 sm:p-12 flex flex-col justify-center min-h-[400px]">
            {roles.map(role => (
              <div 
                key={role.id} 
                className={`transition-all duration-500 absolute w-full h-full left-0 top-0 p-8 sm:p-12 flex flex-col justify-center ${
                  activeRole === role.id ? 'opacity-100 relative translate-y-0' : 'opacity-0 absolute translate-y-4 pointer-events-none'
                }`}
              >
                <div className="text-xs font-medium text-text-muted tracking-widest uppercase mb-8 border-b border-white/5 pb-4">
                  Simulated Workspace Access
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
                    <div className="text-lg font-medium text-white/50 tracking-tight line-through">Unauthorized Actions Hidden</div>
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
