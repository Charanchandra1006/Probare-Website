import { siteConfig } from '../../site.config';
import { Beaker } from 'lucide-react';
import { LogoIcon } from './Logo';

export function Footer() {
  return (
    <footer className="bg-bg border-t border-white/5 py-16 px-5 sm:px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-4">
        
        {/* Brand & Left Info */}
        <div className="md:col-span-5 flex flex-col items-start gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <LogoIcon className="w-8 h-8" />
            <span className="text-3xl font-display font-semibold tracking-tighter text-white lowercase">
              {siteConfig.productName}
            </span>
          </div>
          <p className="text-text-muted max-w-xs font-medium leading-relaxed">
            Every quality error, from first flag to lasting fix.
          </p>
          
          <div className="flex items-center gap-3 mt-4">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-medium tracking-wide uppercase border border-white/5">
              <Beaker size={12} /> Testing
            </span>
            <span className="text-xs text-text-muted font-medium tracking-wide uppercase">v{siteConfig.version}</span>
            {siteConfig.releaseDate && <span className="text-xs text-text-muted tracking-wide uppercase">&middot; Updated {siteConfig.releaseDate}</span>}
          </div>
        </div>
        
        {/* Links */}
        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          
          <div className="flex flex-col gap-4">
            <div className="text-xs font-medium tracking-widest uppercase text-white mb-2 border-b border-white/5 pb-2 inline-block">Product</div>
            <a href="#how-it-works" className="text-text-muted font-medium hover:text-white transition-colors">How it works</a>
            <a href="#offline" className="text-text-muted font-medium hover:text-white transition-colors">Offline capabilities</a>
            <a href="#security" className="text-text-muted font-medium hover:text-white transition-colors">Security & Audit</a>
          </div>

          <div className="flex flex-col gap-4">
            <div className="text-xs font-medium tracking-widest uppercase text-white mb-2 border-b border-white/5 pb-2 inline-block">Resources</div>
            <a href={siteConfig.downloadUrl} className="text-text-muted font-medium hover:text-white transition-colors">Download</a>
            <a href={siteConfig.webAppUrl} target="_blank" rel="noopener noreferrer" className="text-text-muted font-medium hover:text-white transition-colors">Web App</a>
            <a href="#release-notes" className="text-text-muted font-medium hover:text-white transition-colors">Release notes</a>
            <a href="#faq" className="text-text-muted font-medium hover:text-white transition-colors">FAQ</a>
          </div>

          <div className="flex flex-col gap-4">
            {/* Show only if config is present */}
            {(siteConfig.supportContact || siteConfig.privacyUrl || siteConfig.termsUrl) && (
              <div className="text-xs font-medium tracking-widest uppercase text-white mb-2 border-b border-white/5 pb-2 inline-block">Support & Legal</div>
            )}
            {siteConfig.supportContact && (
              <a href={siteConfig.supportContact} className="text-text-muted font-medium hover:text-white transition-colors">Support</a>
            )}
            {siteConfig.privacyUrl && (
              <a href={siteConfig.privacyUrl} className="text-text-muted font-medium hover:text-white transition-colors">Privacy</a>
            )}
            {siteConfig.termsUrl && (
              <a href={siteConfig.termsUrl} className="text-text-muted font-medium hover:text-white transition-colors">Terms</a>
            )}
          </div>
        </div>

      </div>
      
      {siteConfig.copyrightHolder && (
        <div className="max-w-[1200px] mx-auto mt-24 pt-8 border-t border-white/5 text-sm text-text-muted font-medium">
          &copy; {new Date().getFullYear()} {siteConfig.copyrightHolder}. All rights reserved.
        </div>
      )}
    </footer>
  );
}
