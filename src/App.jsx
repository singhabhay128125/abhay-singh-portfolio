import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { siteConfig } from './config/site';
import About from './components/About';
import Contact from './components/Contact';
import CrosshairCursor from './components/CrosshairCursor';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import SwarmCanvas from './components/SwarmCanvas';

function getInitialMotion() {
  try {
    const saved = localStorage.getItem(siteConfig.storageKeys.motion);
    if (saved === 'off') return false;
    if (saved === 'on') return true;
  } catch {
    // Ignore storage issues
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return true;
}

export default function App() {
  const [motionEnabled, setMotionEnabled] = useState(getInitialMotion);

  useEffect(() => {
    try {
      localStorage.setItem(siteConfig.storageKeys.motion, motionEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage issues
    }
  }, [motionEnabled]);

  const toggleMotion = () => setMotionEnabled((prev) => !prev);

  return (
    <MotionConfig reducedMotion={motionEnabled ? 'user' : 'always'}>
      <div className="relative min-h-screen bg-[#090909] text-[#f2efeb]">
        {/* Fixed Ambient Backdrop Layers */}
        <div aria-hidden="true" className="ambient-backdrop">
          <div className="ambient-grid" />
          <div className="ambient-glow ambient-glow-primary" />
          <div className="ambient-glow ambient-glow-secondary" />
          <div className="ambient-grain" />
        </div>

        {/* Swarmline Multiplayer Cursor Simulation & Coordinate Crosshair */}
        <SwarmCanvas enabled={motionEnabled} />
        <CrosshairCursor enabled={motionEnabled} />

        <Navbar motionEnabled={motionEnabled} onToggleMotion={toggleMotion} />

        <main className="relative z-10">
          <Hero motionEnabled={motionEnabled} />
          <Projects motionEnabled={motionEnabled} />
          <About motionEnabled={motionEnabled} />
          <Experience motionEnabled={motionEnabled} />
          <Contact motionEnabled={motionEnabled} />
        </main>

        <Footer motionEnabled={motionEnabled} />
      </div>
    </MotionConfig>
  );
}
