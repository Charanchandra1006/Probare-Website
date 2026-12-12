import releases from '../../releases.json';
import { siteConfig } from '../../site.config';
import { ArrowUpRight, Tag } from 'lucide-react';

export function ReleaseNotes() {
  return (
    <section id="release-notes" className="py-32 px-5 sm:px-10 max-w-[1000px] mx-auto border-t border-white/5 relative">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div>
          <h2 className="text-white mb-4">Release notes</h2>
          <p className="text-lg text-text-muted font-medium max-w-xl">
            Latest desktop build: <span className="text-white">v{siteConfig.version}</span>. Track updates and release history for {siteConfig.productName}.
          </p>
        </div>

        <a
          href="https://github.com/AnumitaChoubey/Probare/releases"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-white px-5 py-2.5 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors self-start sm:self-auto shrink-0"
        >
          All GitHub Releases
          <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="space-y-4">
        {releases.map((release) => (
          <article
            key={release.version}
            className="glass rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-lg font-display font-medium text-white">
                  <Tag size={16} className="text-accent" />
                  v{release.version}
                </span>
                <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium uppercase tracking-wider text-text-muted">
                  {release.stage}
                </span>
              </div>
              <p className="text-text-muted font-medium leading-relaxed">
                {release.summary}
              </p>
            </div>

            <div className="text-sm text-text-muted font-medium shrink-0">
              {release.date}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
