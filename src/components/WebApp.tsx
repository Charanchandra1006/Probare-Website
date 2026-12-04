import { siteConfig } from '../../site.config';
import { Globe, ArrowUpRight, Check } from 'lucide-react';

export function WebApp() {
  return (
    <section id="web-app" className="py-32 px-5 sm:px-10 max-w-[1200px] mx-auto border-t border-white/5 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="glass rounded-3xl p-8 sm:p-16 lg:p-20 relative z-10 overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          {/* Left Copy */}
          <div className="lg:w-7/12 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium tracking-widest uppercase text-accent mb-6">
              <Globe size={14} />
              Web Application
            </div>

            <h2 className="text-white mb-6 text-4xl sm:text-5xl">
              Use {siteConfig.productName} right in your browser.
            </h2>

            <p className="text-lg sm:text-xl text-text-muted font-medium leading-relaxed mb-8 max-w-2xl mx-auto lg:mx-0">
              Need instant access without installing the desktop client? Open the {siteConfig.productName} web version from any device to review cases, track SLAs, and collaborate in real time.
            </p>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-sm text-text-muted font-medium mb-10">
              <li className="flex items-center gap-2">
                <Check size={16} className="text-accent shrink-0" />
                No installation required
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-accent shrink-0" />
                Works on Windows, Mac &amp; mobile
              </li>
              <li className="flex items-center gap-2">
                <Check size={16} className="text-accent shrink-0" />
                Synced with your workspace
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={siteConfig.webAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-14 px-8 rounded-full bg-white text-black text-lg font-medium inline-flex items-center justify-center gap-2.5 transition-all hover:scale-105 hover:shadow-glow active:scale-95"
              >
                Open Web App
                <ArrowUpRight size={20} />
              </a>
              <span className="text-sm text-text-muted font-medium">
                probare.vercel.app
              </span>
            </div>
          </div>

          {/* Right Browser Card Preview */}
          <div className="lg:w-5/12 w-full max-w-md">
            <div className="bg-surface rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              <div className="h-11 px-4 border-b border-white/5 bg-surface-elevated/60 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex-1 h-6 px-3 rounded-full bg-white/5 border border-white/5 flex items-center text-[11px] text-text-muted font-medium truncate">
                  {siteConfig.webAppUrl}
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-text-muted mb-1">Web Workspace</div>
                    <div className="text-lg font-display font-medium text-white">Live Case Board</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    Online
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-white">QA-2026-104</div>
                      <div className="text-xs text-text-muted">Assembly Line B &middot; Review</div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white font-medium">On Track</span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="text-sm font-medium text-white">QA-2026-102</div>
                      <div className="text-xs text-text-muted">Packaging &middot; Verification</div>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white text-black font-medium">Resolved</span>
                  </div>
                </div>

                <a
                  href={siteConfig.webAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors"
                >
                  View Web Version
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
