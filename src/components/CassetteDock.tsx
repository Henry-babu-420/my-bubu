import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loveData } from '../config/loveData';
import { audioEngine, useAudioState } from '../utils/audioEngine';
import { CassetteReelSvg } from './CustomSvg';

/**
 * Persistent 90s Cassette Mini-Dock pinned cleanly above the mobile bottom safe area.
 */
export const CassetteDock: React.FC = () => {
  const { isPlaying, isAvailable, isUnlocked } = useAudioState();

  return (
    <AnimatePresence>
      {isUnlocked && (
        <motion.aside
          aria-label="90s cassette audio player"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          style={{
            bottom: 'calc(14px + env(safe-area-inset-bottom))',
          }}
          className="fixed left-1/2 z-30 w-[calc(100%-32px)] max-w-[388px] -translate-x-1/2"
        >
          <div className="flex items-center justify-between gap-3 rounded-full border border-[#D8C3A5]/20 bg-[#151210]/95 px-3.5 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.6)]">
            {/* Twin tape reels */}
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <CassetteReelSvg
                className={`h-5 w-5 text-[#D8C3A5] ${
                  isPlaying ? 'animate-reel-spin' : 'animate-reel-paused'
                }`}
              />
              <span className="h-[1px] w-2.5 bg-[#D8C3A5]/30" />
              <CassetteReelSvg
                className={`h-5 w-5 text-[#D8C3A5] ${
                  isPlaying ? 'animate-reel-spin' : 'animate-reel-paused'
                }`}
              />
            </div>

            {/* Track label + 4-bar equalizer */}
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5">
              <div className="min-w-0">
                <p className="truncate font-mono text-[10px] tracking-[0.14em] text-[#EFE7DC] uppercase">
                  {loveData.songTitle}
                </p>
                <p className="font-mono text-[9px] tracking-[0.18em] text-[#A89C8E] uppercase">
                  {!isAvailable
                    ? 'NO REEL • SILENT'
                    : isPlaying
                      ? 'PLAYING'
                      : 'PAUSED'}
                </p>
              </div>

              {/* 4-bar equalizer */}
              <div
                aria-hidden="true"
                className="flex h-3.5 items-end gap-[2.5px]"
              >
                {[0.55, 1, 0.72, 0.9].map((peak, idx) => (
                  <motion.span
                    key={idx}
                    className="w-[2px] origin-bottom rounded-full bg-[#B85A52]"
                    animate={
                      isPlaying
                        ? {
                            scaleY: [0.3, peak, 0.45, peak * 0.85, 0.3],
                          }
                        : { scaleY: 0.28 }
                    }
                    transition={
                      isPlaying
                        ? {
                            duration: 0.9 + idx * 0.14,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.25 }
                    }
                    style={{ height: '14px' }}
                  />
                ))}
              </div>
            </div>

            {/* Tactile 44x44px play/pause button */}
            <button
              type="button"
              onClick={() => void audioEngine.togglePlayback()}
              disabled={!isAvailable}
              aria-label={
                !isAvailable
                  ? 'Audio file missing'
                  : isPlaying
                    ? 'Pause music'
                    : 'Play music'
              }
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/25 text-[#EFE7DC] transition-colors hover:border-[#D8C3A5]/55 focus-visible:outline-1 focus-visible:outline-[#D8C3A5] disabled:opacity-40"
            >
              {isPlaying ? (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                >
                  <path
                    d="M5.5 3.5V12.5M10.5 3.5V12.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="ml-0.5 h-3.5 w-3.5"
                >
                  <path
                    d="M4.5 3.2L12.5 8L4.5 12.8V3.2Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
