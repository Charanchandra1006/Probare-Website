import { useRef, useEffect, useState } from 'react';

const steps = [
  {
    id: 'flag',
    title: '1. Flag & Classify',
    desc: 'Authorized users log an error in 60 seconds with AI auto-classification, SHA-256 verified evidence, and targeted employee notifications.'
  },
  {
    id: 'dispute',
    title: '2. Dispute & Arbitrate',
    desc: 'Frontline employees submit a formal Right-of-Reply with evidence; QA Auditors and QA Managers issue documented arbitration rulings.'
  },
  {
    id: 'rca',
    title: '3. Grounded RCA & CAPA',
    desc: 'Run 5-Whys and 6M Fishbone root cause analysis or apply SOP-grounded CAPA plans with owners, due dates, and verification methods.'
  },
  {
    id: 'close',
    title: '4. Effectiveness & Close',
    desc: 'QA Managers and Quality Governance verify 30-day before-vs-after error and recurrence rates before approving final closure.'
  }
];

export function Lifecycle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { top, height } = containerRef.current.getBoundingClientRect();
      const scrollPos = -top + (window.innerHeight / 2);
      const rawProgress = scrollPos / height;
      const progress = Math.max(0, Math.min(1, rawProgress));
      const index = Math.min(steps.length - 1, Math.floor(progress * steps.length));
      setActiveIndex(index);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="how-it-works" className="relative border-t border-white/5" ref={containerRef}>
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 flex flex-col md:flex-row relative">
        
        <div className="md:w-1/2 md:sticky md:top-0 h-auto md:h-screen pt-24 pb-12 flex flex-col justify-center">
          <div className="glass rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 text-9xl font-display font-medium text-white/5 select-none pointer-events-none -translate-y-8 translate-x-8">
              {activeIndex + 1}
            </div>
            
            <div className="text-xs font-medium text-accent tracking-widest uppercase mb-2">
              8-Stage ISO 9001 &amp; Six Sigma Lifecycle
            </div>
            <div className="text-sm font-medium text-text-muted mb-8 tracking-widest uppercase">
              Current Phase: <span className="text-white">{steps[activeIndex].title}</span>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className={`h-4 w-1/3 rounded transition-all duration-500 ${activeIndex >= 0 ? 'bg-white' : 'bg-white/10'}`} />
              <div className={`h-4 w-full rounded transition-all duration-500 delay-100 ${activeIndex >= 1 ? 'bg-white/60' : 'bg-white/10'}`} />
              <div className={`h-4 w-5/6 rounded transition-all duration-500 delay-200 ${activeIndex >= 2 ? 'bg-white/40' : 'bg-white/10'}`} />
              <div className={`h-4 w-2/3 rounded transition-all duration-500 delay-300 ${activeIndex >= 3 ? 'bg-white/20' : 'bg-white/10'}`} />
            </div>
          </div>
        </div>

        <div className="md:w-1/2 py-12 md:py-[50vh] pl-0 md:pl-16 flex flex-col">
          {steps.map((step, idx) => (
            <div 
              key={step.id} 
              className={`min-h-[300px] transition-all duration-700 flex flex-col justify-center border-l-2 pl-8 pb-12 ${
                idx === activeIndex 
                  ? 'opacity-100 border-white translate-x-0' 
                  : 'opacity-30 border-white/10 -translate-x-4'
              }`}
            >
              <h2 className="text-white mb-4 tracking-tight">{step.title}</h2>
              <p className="text-xl text-text-muted font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
