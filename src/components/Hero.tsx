import { useEffect, useState } from "react";
import { siteConfig } from "../../site.config";
import { Loader2, ArrowRight } from "lucide-react";

export function Hero() {
  const [stage, setStage] = useState<
    "offline" | "attaching" | "syncing" | "synced"
  >("offline");

  useEffect(() => {
    const cycle = () => {
      setStage("offline");
      setTimeout(() => setStage("attaching"), 2000);
      setTimeout(() => setStage("syncing"), 3500);
      setTimeout(() => setStage("synced"), 5000);
    };
    cycle();
    const interval = setInterval(cycle, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-48 pb-32 flex flex-col items-center">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-10 w-full flex flex-col items-center text-center">
        <div className="text-accent text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-6 flex gap-3">
          <span>Proactive.</span>
          <span>Precise.</span>
          <span>Quality.</span>
        </div>

        <h1 className="text-gradient mb-10 max-w-[1000px] font-medium">
          Quality Control, <br /> Zero Compromise.
        </h1>

        <p className="text-xl md:text-2xl text-text-muted max-w-[700px] mb-14 font-medium leading-relaxed tracking-tight">
          Every quality error, from first flag to lasting fix.{" "}
          {siteConfig.productName} keeps every case on the clock, on the record,
          and on the way to a real fix.
        </p>

        <a
          href={siteConfig.downloadUrl}
          className="h-16 px-10 rounded-full bg-white text-black text-xl font-medium flex items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-glow active:scale-95 shadow-[0_0_80px_-20px_rgba(255,255,255,0.7)] mb-32"
        >
          Download for Windows
          <ArrowRight size={20} className="text-black" />
        </a>

        <div className="w-full max-w-[1100px] mx-auto perspective-app">
          <div className="glass rounded-2xl p-2 relative shadow-2xl">
            <div className="bg-surface rounded-xl border border-white/5 overflow-hidden flex flex-col h-[600px] relative shadow-[0_0_100px_-20px_rgba(255,255,255,0.1)]">
              <div className="h-14 border-b border-white/5 flex items-center px-6 justify-between bg-surface-elevated/50 backdrop-blur-md">
                <div className="flex gap-2.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10" />
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10" />
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10" />
                </div>
                <div className="w-64 h-6 bg-white/5 rounded-full" />
              </div>

              <div className="flex flex-1 overflow-hidden">
                <div className="w-20 sm:w-64 border-r border-white/5 bg-surface-elevated/30 p-6 flex flex-col gap-8">
                  <div className="w-full h-8 bg-white/10 rounded-md" />
                  <div className="space-y-5 hidden sm:block">
                    <div className="w-3/4 h-3 bg-white/5 rounded-full" />
                    <div className="w-full h-3 bg-white/5 rounded-full" />
                    <div className="w-5/6 h-3 bg-white/5 rounded-full" />
                  </div>
                </div>

                <div className="flex-1 p-8 sm:p-12 flex flex-col relative bg-gradient-to-b from-transparent to-white/[0.02]">
                  <div className="flex flex-col sm:flex-row justify-between items-start mb-12 gap-6">
                    <div>
                      <div className="text-sm font-medium text-text-muted tracking-widest uppercase mb-3 flex items-center gap-2">
                        {stage === "synced" ? (
                          <>
                            <div className="w-2 h-2 rounded-full bg-white/30" />{" "}
                            Case QA-2026-089
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 rounded-full bg-white animate-pulse shadow-glow" />{" "}
                            Saved on this device
                          </>
                        )}
                      </div>
                      <div className="text-3xl sm:text-5xl font-display font-medium text-white tracking-tight leading-tight">
                        Incorrect calibration on Line 4
                      </div>
                    </div>

                    <div
                      className={`px-5 py-2.5 rounded-full border text-xs font-semibold uppercase tracking-widest transition-all duration-700 flex items-center gap-3 ${
                        stage === "offline"
                          ? "border-white/10 text-text-muted bg-surface"
                          : stage === "attaching"
                            ? "border-white/20 text-white bg-surface"
                            : stage === "syncing"
                              ? "border-white/40 text-white shadow-glow bg-white/5"
                              : "border-white/20 text-white bg-white/10 backdrop-blur-xl shadow-glass"
                      }`}
                    >
                      {stage === "syncing" && (
                        <Loader2 size={16} className="animate-spin" />
                      )}
                      {stage === "offline"
                        ? "Offline"
                        : stage === "attaching"
                          ? "Evidence Attached"
                          : stage === "syncing"
                            ? "Syncing..."
                            : "Synchronized"}
                    </div>
                  </div>

                  <div className="space-y-5 mt-auto">
                    <div className="w-full h-20 bg-white/[0.03] rounded-xl border border-white/5 flex items-center px-6 gap-6">
                      <div className="w-10 h-10 rounded-lg bg-white/10" />
                      <div className="flex-1 space-y-3">
                        <div className="w-1/3 h-3 bg-white/20 rounded-full" />
                        <div className="w-1/5 h-2 bg-white/10 rounded-full" />
                      </div>
                    </div>
                    <div className="w-3/4 h-20 bg-white/[0.03] rounded-xl border border-white/5 flex items-center px-6 gap-6">
                      <div className="w-10 h-10 rounded-lg bg-white/10" />
                      <div className="flex-1 space-y-3">
                        <div className="w-1/2 h-3 bg-white/20 rounded-full" />
                        <div className="w-1/4 h-2 bg-white/10 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
