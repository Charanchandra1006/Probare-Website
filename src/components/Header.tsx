import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../../site.config';
import { LogoIcon } from './Logo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-6 px-4 md:px-8 ${
        scrolled ? 'translate-y-0' : 'translate-y-0'
      }`}
    >
      <div className={`mx-auto max-w-[1200px] flex items-center justify-between transition-all duration-500 ${
        scrolled 
          ? 'glass h-14 px-6 rounded-full shadow-glow w-full md:w-[800px]' 
          : 'h-14 w-full'
      }`}>
        
        <div className="flex items-center gap-3 shrink-0">
          <LogoIcon />
          <span className="text-2xl font-display font-semibold tracking-tighter text-white lowercase">
            {siteConfig.productName}
          </span>
          {siteConfig.releaseStage === 'testing' && (
            <span className="hidden sm:flex items-center px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-[10px] uppercase tracking-widest text-text-muted font-medium">
              Testing
            </span>
          )}
        </div>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-medium text-text-muted hover:text-white transition-colors">How it works</a>
          <a href="#offline" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Offline</a>
          <a href="#security" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Security</a>
          <a href="#web-app" className="text-sm font-medium text-text-muted hover:text-white transition-colors">Web App</a>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <a 
            href={siteConfig.downloadUrl}
            className="hidden md:flex h-8 px-4 rounded-full bg-white text-black text-sm font-medium items-center justify-center transition-transform hover:scale-105 active:scale-95"
          >
            Download
          </a>
          <button 
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="md:hidden text-text-muted hover:text-white transition-colors p-1"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-bg flex flex-col p-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex justify-between items-center mb-12">
            <span className="text-xl font-display font-medium text-white">{siteConfig.productName}</span>
            <button 
              type="button"
              aria-label="Close navigation menu"
              className="text-text-muted hover:text-white transition-colors p-1"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-6 text-2xl font-display font-medium tracking-tight">
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-white hover:text-text-muted transition-colors">How it works</a>
            <a href="#offline" onClick={() => setMenuOpen(false)} className="text-white hover:text-text-muted transition-colors">Offline</a>
            <a href="#security" onClick={() => setMenuOpen(false)} className="text-white hover:text-text-muted transition-colors">Security</a>
            <a href="#web-app" onClick={() => setMenuOpen(false)} className="text-white hover:text-text-muted transition-colors">Web App</a>
            <a href="#release-notes" onClick={() => setMenuOpen(false)} className="text-white hover:text-text-muted transition-colors">Release notes</a>
          </nav>
          <div className="mt-auto pb-8">
            <a 
              href={siteConfig.downloadUrl}
              onClick={() => setMenuOpen(false)}
              className="w-full h-14 rounded-full bg-white text-black text-lg font-medium flex items-center justify-center transition-transform active:scale-95"
            >
              Download for Windows
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
