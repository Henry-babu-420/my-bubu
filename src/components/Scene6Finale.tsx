import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { loveData } from '../config/loveData';
import { audioEngine } from '../utils/audioEngine';
import { DustCanvas } from './DustCanvas';
import { WaxSealStamp } from './CustomSvg';

interface Scene6FinaleProps {
  resetKey: number;
  onReplay: () => void;
}

const PROMISE_HOLD_MS = 1200;
const RING_RADIUS = 48;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Scene 6: The Mysterious Finale — "Heartbeat Keepsake Ticket".
 * Hold button -> warm golden embers + subtle Web Audio chime -> 90s cinema ticket stub.
 */
export const Scene6Finale: React.FC<Scene6FinaleProps> = ({
  resetKey,
  onReplay,
}) => {
  const [ticketRevealed, setTicketRevealed] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const holdStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    setTicketRevealed(false);
    setHoldProgress(0);
    setIsHolding(false);
    completedRef.current = false;
  }, [resetKey]);

  const stopHoldRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    holdStartRef.current = null;
  }, []);

  const revealTicket = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopHoldRaf();
    setHoldProgress(1);
    setIsHolding(false);
    setTicketRevealed(true);
    navigator.vibrate?.([20, 40, 20]);
    audioEngine.playPromiseChime();
  }, [stopHoldRaf]);

  const startHold = useCallback(() => {
    if (completedRef.current || ticketRevealed) return;
    setIsHolding(true);
    navigator.vibrate?.(15);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const duration = reducedMotion ? 300 : PROMISE_HOLD_MS;

    holdStartRef.current = performance.now();

    const tick = (now: number) => {
      if (holdStartRef.current === null) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / duration);
      setHoldProgress(pct);

      if (pct >= 1) {
        revealTicket();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [revealTicket, ticketRevealed]);

  const cancelHold = useCallback(() => {
    if (completedRef.current || ticketRevealed) return;
    stopHoldRaf();
    setIsHolding(false);
    setHoldProgress(0);
  }, [stopHoldRaf, ticketRevealed]);

  useEffect(() => {
    return () => stopHoldRaf();
  }, [stopHoldRaf]);

  const strokeOffset = RING_CIRCUMFERENCE * (1 - holdProgress);

  return (
    <section
      aria-label="Closing promise and keepsake ticket"
      className="relative flex min-h-[82dvh] flex-col items-center justify-center overflow-hidden px-4 pt-14 pb-32"
    >
      {/* Rising warm golden dust embers after sealing promise */}
      {ticketRevealed && (
        <div className="pointer-events-none absolute inset-0 z-0">
          <DustCanvas mode="embers" active={ticketRevealed} />
        </div>
      )}

      <div className="relative z-10 w-full border-t border-[#D8C3A5]/18 pt-10">
        <AnimatePresence mode="wait">
          {!ticketRevealed ? (
            <motion.div
              key="promise-trigger"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center py-8 text-center"
            >
              <p className="max-w-[260px] font-serif text-[25px] leading-[1.3] italic text-[#EFE7DC]">
                {loveData.finale.preTitle}
              </p>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  startHold();
                }}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
                onKeyDown={(e) => {
                  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                    e.preventDefault();
                    startHold();
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    cancelHold();
                  }
                }}
                onContextMenu={(e) => e.preventDefault()}
                aria-label={loveData.finale.holdLabel}
                className="relative mt-10 flex h-28 w-28 touch-none select-none items-center justify-center rounded-full focus-visible:outline-1 focus-visible:outline-[#D8C3A5]"
              >
                <svg
                  viewBox="0 0 112 112"
                  className="absolute inset-0 h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="56"
                    cy="56"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="rgba(184, 90, 82, 0.28)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r={RING_RADIUS}
                    fill="none"
                    stroke="#D8C3A5"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    strokeDashoffset={strokeOffset}
                  />
                </svg>

                <motion.span
                  animate={{
                    scale: isHolding ? 0.92 : [1, 1.03, 1],
                  }}
                  transition={
                    isHolding
                      ? { duration: 0.2 }
                      : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="flex h-20 w-20 items-center justify-center rounded-full border border-[#B85A52]/70 bg-[#B85A52]/20 text-[#EFE7DC]"
                >
                  <WaxSealStamp className="h-7 w-7 text-[#D8C3A5]" />
                </motion.span>
              </button>

              <span className="mt-5 font-mono text-[11px] tracking-[0.24em] text-[#D8C3A5] uppercase">
                {loveData.finale.holdLabel}
              </span>
              <span className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#A89C8E]">
                Press &amp; hold to print stub
              </span>
            </motion.div>
          ) : (
            /* Vintage 90s Cinema Ticket Stub */
            <motion.div
              key="cinema-ticket"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex w-full max-w-[348px] flex-col items-center"
            >
              <div className="relative w-full bg-[#F2E9DD] px-5 py-6 text-[#231E1A] shadow-[0_22px_54px_rgba(0,0,0,0.65)]">
                {/* Vintage ticket side notches */}
                <span
                  aria-hidden="true"
                  className="absolute top-[63%] -left-3 h-6 w-6 -translate-y-1/2 rounded-full bg-[#110F0D]"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-[63%] -right-3 h-6 w-6 -translate-y-1/2 rounded-full bg-[#110F0D]"
                />

                {/* Outer inner double hairline border */}
                <div className="border border-[#231E1A]/25 p-4">
                  <div className="flex items-center justify-between border-b border-[#231E1A]/15 pb-3">
                    <span className="border border-[#B85A52] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#B85A52] uppercase">
                      {loveData.finale.ticketTag}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#6E6358]">
                      {loveData.finale.ticketSerial}
                    </span>
                  </div>

                  <div className="py-5 text-center">
                    <p className="font-mono text-[9px] tracking-[0.24em] text-[#6E6358] uppercase">
                      {loveData.finale.ticketKicker}
                    </p>
                    <h3 className="mt-2 font-serif text-[32px] leading-tight font-medium text-[#231E1A]">
                      Feature:{' '}
                      <em className="italic text-[#B85A52]">
                        {loveData.finale.ticketTitle}
                      </em>
                    </h3>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-[#231E1A]/85 uppercase">
                      {loveData.finale.ticketSince}
                    </p>
                    <p className="mt-3 font-mono text-[9px] tracking-[0.2em] text-[#6E6358] uppercase">
                      {loveData.finale.ticketSeat}
                    </p>
                  </div>

                  {/* Perforated tear line */}
                  <div className="my-2 border-t border-dashed border-[#231E1A]/30" />

                  <div className="pt-3 text-center">
                    <p className="font-serif text-[16px] leading-snug italic text-[#231E1A]">
                      {loveData.finale.ticketNote}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onReplay}
                className="mt-8 inline-flex min-h-[44px] items-center justify-center border border-[#D8C3A5]/30 px-6 py-2.5 font-mono text-[10px] tracking-[0.24em] text-[#D8C3A5] uppercase transition-colors hover:border-[#D8C3A5]/70 hover:text-[#EFE7DC] focus-visible:outline-1 focus-visible:outline-[#D8C3A5]"
              >
                {loveData.finale.replayLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
