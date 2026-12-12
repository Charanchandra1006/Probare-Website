import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../../site.config';

const faqs = [
  {
    q: `Do I need internet to use ${siteConfig.productName}?`,
    a: `Sign-in session caching works offline for up to 3 days on Windows Desktop, and the backend sync engine supports server-wins conflict resolution. Full offline UI queuing for error creation and evidence attachments is currently in active testing; live sync, the AI SOP & CAPA Advisor, Email/Teams alerts, and analytics require an internet connection.`
  },
  {
    q: 'What happens to my offline work when I reconnect?',
    a: `The sync engine reconciles cached changes in sequence upon reconnection. Live web edits also use optimistic concurrency control to prevent silent overwrites.`
  },
  {
    q: 'Who can see my cases?',
    a: 'What you can see is enforced at the database query level by your data scope, and what you can do is enforced server-side by your role (Frontline Employee, QA Auditor, QA Manager, Quality Governance, or System Administrator).'
  },
  {
    q: 'Is my data safe on my computer?',
    a: `Yes. Cached authentication tokens on Windows Desktop are encrypted via Electron's safeStorage API (backed by Windows DPAPI) for up to 3 days. Sign-in sessions are managed securely via Clerk JWTs.`
  },
  {
    q: 'What if two people edit the same case?',
    a: `On sync conflicts, the server's state wins on workflow-critical fields (status, severity, SLA deadline, owner) while the conflicting local payload is preserved in the sync history log. Live web edits return a version conflict alert rather than overwriting another user's changes.`
  },
  {
    q: `Does ${siteConfig.productName} need AI to work?`,
    a: `No. ${siteConfig.productName} is 100% functional without AI—Natural-Language Search falls back to a deterministic rule parser, and manual RCA and CAPA workflows never depend on AI. When enabled by your admin, live AI runs via Google Gemini 2.5 Flash through the backend API without exposing keys to the client.`
  },
  {
    q: 'How do I sign in?',
    a: `You sign in with your ${siteConfig.productName} account via Clerk SSO (or configured Microsoft Entra ID). Ask your workspace administrator for access details.`
  },
  {
    q: 'How do I update?',
    a: `To get a newer desktop version, download the latest installer from this page and run it. The web version updates automatically.`
  },
  {
    q: 'Can I use it on Mac or a phone?',
    a: `Yes, via the ${siteConfig.productName} web application at ${siteConfig.webAppUrl} in any modern browser on Windows, Mac, or mobile. The native Windows desktop installer is Windows 64-bit only.`
  },
  {
    q: 'What if the installer is blocked by my IT policy?',
    a: `The current testing installer is unsigned, so Windows SmartScreen or IT policies may prompt a warning. Contact your system administrator if installation is restricted.`
  },
  {
    q: `Is ${siteConfig.productName} finished?`,
    a: `${siteConfig.productName} is currently in its testing phase (v${siteConfig.version}). Features and behavior may evolve before general release.`
  }
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-surface border-t border-white/5">
      <div className="max-w-[800px] mx-auto px-5 sm:px-10">
        <h2 className="text-white mb-16">
          Frequently asked
        </h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIdx === idx ? 'bg-white/5 border-white/10' : 'bg-transparent border-transparent hover:bg-white/5'
              }`}
            >
              <button
                className="w-full text-left px-6 py-6 flex justify-between items-center text-lg font-medium text-white focus-visible:outline-none"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                aria-expanded={openIdx === idx}
              >
                {faq.q}
                <ChevronDown 
                  size={20} 
                  className={`text-text-muted transition-transform duration-500 ${openIdx === idx ? 'rotate-180 text-white' : ''}`}
                />
              </button>
              
              <div 
                className={`px-6 text-text-muted font-medium leading-relaxed transition-all duration-500 ease-in-out ${
                  openIdx === idx ? 'max-h-96 pb-8 opacity-100' : 'max-h-0 py-0 opacity-0'
                }`}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
