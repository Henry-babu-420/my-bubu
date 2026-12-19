import React, { useCallback, useEffect, useState } from 'react';
import { FilmGrainOverlay } from './components/FilmGrainOverlay';
import { CassetteDock } from './components/CassetteDock';
import { Scene0Gate } from './components/Scene0Gate';
import { Scene1Hero } from './components/Scene1Hero';
import { Scene2Darkroom } from './components/Scene2Darkroom';
import { Scene3PolaroidDeck } from './components/Scene3PolaroidDeck';
import { Scene4ScratchSurprise } from './components/Scene4ScratchSurprise';
import { Scene5Letter } from './components/Scene5Letter';
import { Scene6Finale } from './components/Scene6Finale';
import { audioEngine } from './utils/audioEngine';

export const App: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  // Prevent invisible background scrolling while Scene 0 darkroom veil is closed
  useEffect(() => {
    if (!isUnlocked) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isUnlocked]);

  const handleUnlock = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsUnlocked(true);
  }, []);

  const handleReplay = useCallback(() => {
    audioEngine.resetToGate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setResetKey((prev) => prev + 1);
      setIsUnlocked(false);
    }, 280);
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#110F0D] md:bg-[#0B0908]">
      {/* Desktop (>= 768px) Atmospheric Darkroom Bokeh Surround */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden md:block"
      >
        <div
          className="absolute top-[14%] left-[12%] h-96 w-96 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(216,195,165,0.055) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute right-[10%] bottom-[16%] h-[420px] w-[420px] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(184,90,82,0.065) 0%, transparent 70%)',
          }}
        />
        <span className="fixed top-6 left-7 font-mono text-[10px] tracking-[0.26em] text-[#A89C8E]/40 uppercase">
          A QUIET CINEMA • 35MM
        </span>
        <span className="fixed right-7 bottom-6 font-mono text-[10px] tracking-[0.26em] text-[#A89C8E]/40 uppercase">
          MOBILE VIEWFINDER STAGE
        </span>
      </div>

      {/* Fixed 35mm Film Grain Overlay across the entire viewport */}
      <FilmGrainOverlay />

      {/* Centered Mobile-First Phone Stage (360px - 430px) */}
      <div className="relative mx-auto min-h-[100dvh] w-full max-w-[430px] bg-[#110F0D] md:border-x md:border-[#D8C3A5]/18 md:shadow-[0_0_96px_rgba(0,0,0,0.92)]">
        {/* Scene 0: Mystery Darkroom Curtain Gate */}
        <Scene0Gate isOpen={!isUnlocked} onUnlock={handleUnlock} />

        {/* Scenes 1–6 Story Reel */}
        <main
          aria-hidden={!isUnlocked}
          className={isUnlocked ? 'opacity-100' : 'pointer-events-none opacity-0'}
        >
          <Scene1Hero unlocked={isUnlocked} />
          <Scene2Darkroom />
          <Scene3PolaroidDeck key={`polaroid-${resetKey}`} />
          <Scene4ScratchSurprise resetKey={resetKey} />
          <Scene5Letter resetKey={resetKey} />
          <Scene6Finale resetKey={resetKey} onReplay={handleReplay} />
        </main>

        {/* Persistent 90s Cassette Mini-Dock */}
        <CassetteDock />
      </div>
    </div>
  );
};

export default App;
