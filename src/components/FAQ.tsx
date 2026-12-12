import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../../site.config';

const faqs = [
  {
    q: `Do I need internet to use ${siteConfig.productName}?`,
    a: `Partially. You can view cached cases, create new errors, attach evidence, and draft rebuttals while entirely offline. Email and Teams notifications, AI suggestions, and cross-team analytics require an active connection and will wait until you are back online.`
  },
  {
    q: 'What happens to my offline work when I reconnect?',
    a: `It synchronizes automatically in the background. If you made decisions offline (like accepting a rebuttal), they take effect immediately upon sync. All data is sent safely in the order you saved it.`
  },
  {
    q: 'Who can see my cases?',
    a: 'What you can see is defined by your data scope, and what you can do is defined by your role. Both are enforced strictly on the server. If a case is outside your assigned scope (e.g. another department), you cannot access it even if you have the direct link.'
  },
  {
    q: 'Is my data safe on my computer?',
    a: `Yes. All local data cached by ${siteConfig.productName} is encrypted and stored safely. Sign-in credentials are held securely by the Windows credential vault.`
  },
  {
    q: 'What if two people edit the same case?',
    a: `If an edit collision occurs (e.g. two people try to update the same field while offline), the server's record wins and is preserved. Your version is kept in the sync history so you don't lose your work.`
  },
  {
    q: `Does ${siteConfig.productName} need AI to work?`,
    a: `No. ${siteConfig.productName} is fully functional without any AI suggestions. AI is an optional assistant to help categorize and analyze, but it never makes decisions or blocks your workflow.`
  },
  {
    q: 'How do I sign in?',
    a: `You sign in with your ${siteConfig.productName} account using a secure sign-in process. Ask the person who shared the application with you for account details.`
  },
  {
    q: 'How do I update?',
    a: `To get a newer version, download the latest installer from this page and run it.`
  },
  {
    q: 'Can I use it on Mac or a phone?',
    a: `Yes, via the ${siteConfig.productName} web application at ${siteConfig.webAppUrl} in any modern browser on Windows, Mac, or mobile. The native offline-first desktop installer is currently Windows-only.`
  },
  {
    q: 'What if the installer is blocked by my IT policy?',
    a: `If Windows blocks the installer, contact your system administrator.`
  },
  {
    q: `Is ${siteConfig.productName} finished?`,
    a: `No, ${siteConfig.productName} is currently in its testing phase. Features and behavior may change before the final release.`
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
