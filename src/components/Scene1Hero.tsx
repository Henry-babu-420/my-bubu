import React from 'react';
import { motion } from 'framer-motion';
import { loveData } from '../config/loveData';
import { ArchivalPhoto } from './ArchivalPhoto';
import { CrosshairMark, ScrollCueLine } from './CustomSvg';

interface Scene1HeroProps {
  unlocked: boolean;
}

/**
 * Scene 1: The Vintage Hero Reveal (107518.jpg) with slow 18s Ken Burns drift
 * and 1px antique-gold corner film marks.
 */
export const Scene1Hero: React.FC<Scene1HeroProps> = ({ unlocked }) => {
  return (
    <section
      aria-label="Hero opening portrait"
      className="relative flex min-h-[100svh] flex-col justify-between px-4 pb-24"
      style={{
        paddingTop: 'max(20px, env(safe-area-inset-top))',
      }}
    >
      {/* Top archival film header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={unlocked ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between border-b border-[#D8C3A5]/18 pb-2.5"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#A89C8E] uppercase">
          A QUIET CINEMA
        </span>
        <span className="font-mono text-[10px] tracking-[0.22em] text-[#D8C3A5] uppercase">
          {loveData.hero.monoTag}
        </span>
      </motion.div>

      {/* Main 35mm framed portrait */}
      <motion.div
        initial={{ opacity: 0, scale: 0.985 }}
        animate={
          unlocked ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }
        }
        transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-5 overflow-hidden border border-[#D8C3A5]/20 bg-[#1B1815]"
      >
        {/* Corner registration marks */}
        <CrosshairMark className="pointer-events-none absolute top-2.5 left-2.5 z-20 h-3.5 w-3.5 text-[#D8C3A5]/65" />
        <CrosshairMark className="pointer-events-none absolute top-2.5 right-2.5 z-20 h-3.5 w-3.5 text-[#D8C3A5]/65" />

        <div className="relative aspect-[3/4] max-h-[64dvh] w-full overflow-hidden">
          <ArchivalPhoto
            src={loveData.hero.src}
            alt={loveData.hero.alt}
            eager
            frameLabel={loveData.hero.monoTag}
            objectPosition={loveData.hero.objectPosition}
            className="h-full w-full"
            imgClassName={unlocked ? 'animate-ken-burns' : ''}
          />

          {/* Bottom editorial gradient scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#110F0D] via-[#110F0D]/72 to-transparent"
          />

          {/* Overlaid Editorial Caption */}
          <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5 pt-8">
            <p className="font-mono text-[10px] tracking-[0.25em] text-[#D8C3A5] uppercase drop-shadow-[0_1px_6px_rgba(17,15,13,0.95)]">
              {loveData.hero.monoTag}
            </p>
            <h2 className="mt-2 font-serif text-[29px] leading-[1.18] font-normal text-[#EFE7DC]">
              {loveData.hero.captionBeforeItalic}
              <em className="font-normal italic text-[#D8C3A5]">
                {loveData.hero.captionItalicWord}
              </em>
              {loveData.hero.captionAfterItalic}
            </h2>
          </div>
        </div>
      </motion.div>

      {/* Downward hairline scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={unlocked ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="flex flex-col items-center gap-2 pt-1"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] text-[#A89C8E] uppercase">
          {loveData.hero.scrollCue}
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[#D8C3A5]/70"
        >
          <ScrollCueLine className="h-7 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};
