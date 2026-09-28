import { useState, useEffect } from 'react';
import { siteConfig } from '../../site.config';
import { Beaker } from 'lucide-react';

export function Download() {
  const [downloadState, setDownloadState] = useState<'idle' | 'preparing' | 'started'>('idle');
  const [copied, setCopied] = useState(false);
  const [os, setOs] = useState<'windows' | 'other'>('windows');

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (!userAgent.includes('windows')) {
      setOs('other');
    }
  }, []);

  const handleDownloadClick = (e: React.MouseEvent) => {
    if (os === 'other') {
      e.preventDefault();
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    if (downloadState === 'idle') {
      e.preventDefault();
      setDownloadState('preparing');
      
      setTimeout(() => {
        setDownloadState('started');
        window.location.href = siteConfig.downloadUrl;
      }, 2000);
    }
  };


  return (
    <section id="download" className="py-32 px-5 sm:px-10 max-w-[1200px] mx-auto text-center border-t border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="glass rounded-3xl p-8 sm:p-20 relative z-10 overflow-hidden">
        <h2 className="text-white mb-8 text-5xl">
          Get {siteConfig.productName} for Windows.
        </h2>

        {/* Primary Action */}
        <div className="max-w-md mx-auto mb-10">
          <a
            href={siteConfig.downloadUrl}
            onClick={handleDownloadClick}
            className={`w-full h-14 rounded-full text-lg font-medium flex items-center justify-center transition-all ${
              os === 'other' ? 'glass text-white hover:bg-white/10' :
              downloadState === 'idle' ? 'bg-white text-black shadow-glow hover:scale-105 active:scale-95' :
              downloadState === 'preparing' ? 'bg-white/20 text-white cursor-wait' :
              'bg-white text-black'
            }`}
          >
            {os === 'other' ? (copied ? 'Copied!' : 'Copy page link') :
             downloadState === 'idle' ? `Download ${siteConfig.productName} ${siteConfig.version}` :
             downloadState === 'preparing' ? 'Preparing your download...' :
             'Download started'}
          </a>
          
          <div aria-live="polite" className="sr-only">
            {downloadState === 'started' ? 'Your download has started.' : ''}
            {copied ? 'Copied' : ''}
          </div>

          {os === 'other' && (
            <p className="mt-6 text-sm text-text-muted font-medium">
              {siteConfig.productName} runs on Windows. Open this page on your Windows computer to download.
            </p>
          )}

          {downloadState === 'started' && os === 'windows' && (
            <p className="mt-6 text-sm text-text-muted animate-in fade-in slide-in-from-top-2 font-medium">
              Your download has started. If it didn't, use this <a href={siteConfig.downloadUrl} className="text-white hover:underline underline-offset-4">direct link</a>.
            </p>
          )}
        </div>

        {/* Meta Row */}
        {siteConfig.fileSizeMB && siteConfig.releaseDate && (
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm text-text-muted font-medium mb-12">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full border border-white/10 bg-white/5 text-white">
              <Beaker size={14} /> Testing
            </span>
            <span>Version {siteConfig.version}</span>
            <span className="text-white/20">&middot;</span>
            <span>{siteConfig.fileSizeMB} MB</span>
            <span className="text-white/20">&middot;</span>
            <span>{siteConfig.releaseDate}</span>
            <span className="text-white/20">&middot;</span>
            <span>Windows 64-bit</span>
          </div>
        )}

        {/* Checksum & Install Details removed per user request */}

        {/* Steps */}
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row justify-between gap-8 text-left border-t border-white/5 pt-12">
          <div className="flex-1 flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full border border-white/20 text-white text-xs font-medium flex items-center justify-center shrink-0">1</div>
            <div>
              <div className="font-medium text-white mb-2">Download</div>
              <div className="text-sm text-text-muted leading-relaxed">Get the latest installer from this page.</div>
            </div>
          </div>
          <div className="flex-1 flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full border border-white/20 text-white text-xs font-medium flex items-center justify-center shrink-0">2</div>
            <div>
              <div className="font-medium text-white mb-2">Run</div>
              <div className="text-sm text-text-muted leading-relaxed">If Windows blocks the installer, contact your system administrator.</div>
            </div>
          </div>
          <div className="flex-1 flex gap-4 items-start">
            <div className="w-8 h-8 rounded-full border border-white/20 text-white text-xs font-medium flex items-center justify-center shrink-0">3</div>
            <div>
              <div className="font-medium text-white mb-2">Sign in</div>
              <div className="text-sm text-text-muted leading-relaxed">{siteConfig.productName} requires an authorized account to connect.</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
