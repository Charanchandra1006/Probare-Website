import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Lifecycle } from './components/Lifecycle';
import { WorksOffline } from './components/WorksOffline';
import { SLA } from './components/SLA';
import { Roles } from './components/Roles';
import { Trio, AIAssist, Insight, Trust } from './components/Features';
import { Download } from './components/Download';
import { WebApp } from './components/WebApp';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { Reveal } from './components/Reveal';
import OceanBackground from './components/fft-ocean/index';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-bg selection:bg-white/20 selection:text-white relative z-0">
      
      {/* WebGPU Particle Ocean Background */}
      <div 
        className="fixed inset-0 z-[-2] pointer-events-none opacity-50 mix-blend-screen"
        style={{ maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)' }}
      >
        <OceanBackground />
      </div>

      {/* Global Ambient 3D Background */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="ambient-orb ambient-orb-1 opacity-50" />
        <div className="ambient-orb ambient-orb-2 opacity-50" />
      </div>

      {/* Grain / Noise Filter Overlay */}
      <div className="bg-noise" />

      <Header />
      <main className="flex-1 w-full relative z-10">
        <Hero />
        <Reveal delay={100}><Problem /></Reveal>
        <Reveal delay={100}><Lifecycle /></Reveal>
        <Reveal delay={100}><WorksOffline /></Reveal>
        <Reveal delay={100}><SLA /></Reveal>
        <Reveal delay={100}><Roles /></Reveal>
        <Reveal delay={100}><Trio /></Reveal>
        <Reveal delay={100}><AIAssist /></Reveal>
        <Reveal delay={100}><Insight /></Reveal>
        <Reveal delay={100}><Trust /></Reveal>
        <Reveal delay={100}><Download /></Reveal>
        <Reveal delay={100}><WebApp /></Reveal>
        <Reveal delay={100}><FAQ /></Reveal>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
