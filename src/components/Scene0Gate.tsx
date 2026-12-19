import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { loveData } from '../config/loveData';
import { audioEngine } from '../utils/audioEngine';
import { DustCanvas } from './DustCanvas';
import { ApertureSealMark, CrosshairMark } from './CustomSvg';

interface Scene0GateProps {
  isOpen: boolean;
  onUnlock: () => void;
}

const HOLD_DURATION_MS = 1500;
const RING_RADIUS = 48;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Scene 0: The Mystery Darkroom Gate.
 * Press & hold 1.5s to draw the aperture ring, unlock audio seamlessly, and
 * part the darkroom curtains into Scene 1.
 */
export const Scene0Gate: React.FC<Scene0GateProps> = ({ isOpen, onUnlock }) => {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [showEarlyHint, setShowEarlyHint] = useState(false);
  const [showPasscode, setShowPasscode] = useState(false);
  const [pinDigits, setPinDigits] = useState('');
  const [pinError, setPinError] = useState(false);
  const [isCurtainParting, setIsCurtainParting] = useState(false);

  const holdStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const hintTimeoutRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  // Eagerly preload hero image while user is at the darkroom gate
  useEffect(() => {
    if (!isOpen) return;
    const img = new Image();
    img.src = loveData.hero.src;
    void audioEngine.verifyAudioAsset();
  }, [isOpen]);

  // Reset internal states when replayed
  useEffect(() => {
    if (isOpen) {
      completedRef.current = false;
      setProgress(0);
      setIsHolding(false);
      setShowEarlyHint(false);
      setShowPasscode(false);
      setPinDigits('');
      setPinError(false);
      setIsCurtainParting(false);
    }
  }, [isOpen]);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    holdStartRef.current = null;
  }, []);

  const triggerCurtainUnlock = useCallback(() => {
    if (isCurtainParting) return;
    setIsCurtainParting(true);
    navigator.vibrate?.([15, 45, 20]);
    void audioEngine.unlockAndFadeIn();
    window.setTimeout(() => {
      onUnlock();
    }, 620);
  }, [isCurtainParting, onUnlock]);

  const completeHold = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    stopAnimation();
    setProgress(1);
    setIsHolding(false);

    if (loveData.enablePasscode) {
      navigator.vibrate?.(15);
      setShowPasscode(true);
    } else {
      triggerCurtainUnlock();
    }
  }, [stopAnimation, triggerCurtainUnlock]);

  const startHold = useCallback(() => {
    if (completedRef.current || showPasscode || isCurtainParting) return;

    if (hintTimeoutRef.current !== null) {
      window.clearTimeout(hintTimeoutRef.current);
      hintTimeoutRef.current = null;
    }

    setShowEarlyHint(false);
    setIsHolding(true);
    audioEngine.primeGesture();
    navigator.vibrate?.(15);

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const duration = reducedMotion ? 350 : HOLD_DURATION_MS;

    holdStartRef.current = performance.now();

    const tick = (now: number) => {
      if (holdStartRef.current === null) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / duration);
      setProgress(pct);

      if (pct >= 1) {
        completeHold();
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [completeHold, isCurtainParting, showPasscode]);

  const cancelHold = useCallback(() => {
    if (completedRef.current || showPasscode) return;
    const hadProgress = progress > 0.04 && progress < 1;
    stopAnimation();
    setIsHolding(false);
    setProgress(0);
    audioEngine.cancelPrime();

    if (hadProgress) {
      setShowEarlyHint(true);
      hintTimeoutRef.current = window.setTimeout(() => {
        setShowEarlyHint(false);
      }, 2200);
    }
  }, [progress, showPasscode, stopAnimation]);

  useEffect(() => {
    return () => {
      stopAnimation();
      if (hintTimeoutRef.current !== null) {
        window.clearTimeout(hintTimeoutRef.current);
      }
    };
  }, [stopAnimation]);

  const handleDigit = (digit: string) => {
    if (pinDigits.length >= 4) return;
    setPinError(false);
    const next = pinDigits + digit;
    setPinDigits(next);

    if (next.length === 4) {
      if (next === loveData.secretPin) {
        triggerCurtainUnlock();
      } else {
        navigator.vibrate?.([25, 30, 25]);
        setPinError(true);
        window.setTimeout(() => {
          setPinDigits('');
        }, 550);
      }
    }
  };

  const handleBackspace = () => {
    setPinError(false);
    setPinDigits((prev) => prev.slice(0, -1));
  };

  const strokeOffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="A Quiet Cinema entrance"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-y-0 left-1/2 z-40 flex min-h-[100dvh] w-full max-w-[430px] -translate-x-1/2 flex-col justify-between overflow-hidden bg-[#110F0D] px-6"
          style={{
            paddingTop: 'max(28px, env(safe-area-inset-top))',
            paddingBottom: 'max(32px, env(safe-area-inset-bottom))',
          }}
        >
          {/* Cinema Curtain Split Panels for departure transition */}
          <motion.div
            aria-hidden="true"
            animate={
              isCurtainParting
                ? { x: '-100%', opacity: 0.65 }
                : { x: '0%', opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-[#110F0D] ${
              isCurtainParting ? 'border-r border-[#D8C3A5]/15' : ''
            }`}
          />
          <motion.div
            aria-hidden="true"
            animate={
              isCurtainParting
                ? { x: '100%', opacity: 0.65 }
                : { x: '0%', opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[#110F0D] ${
              isCurtainParting ? 'border-l border-[#D8C3A5]/15' : ''
            }`}
          />

          {/* Drifting warm golden dust motes */}
          <div className="pointer-events-none absolute inset-0">
            <DustCanvas mode="dust" active={isOpen && !isCurtainParting} />
          </div>

          {/* Top darkroom frame strip */}
          <motion.header
            animate={isCurtainParting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex items-center justify-between border-b border-[#D8C3A5]/18 pb-3"
          >
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#A89C8E] uppercase">
              {loveData.gateArchiveTag}
            </span>
            <CrosshairMark className="h-3.5 w-3.5 text-[#D8C3A5]/65" />
          </motion.header>

          {/* Center mystery typography & tactile seal */}
          <motion.div
            animate={
              isCurtainParting
                ? { opacity: 0, scale: 0.97 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45 }}
            className="relative z-10 my-auto flex flex-col items-center text-center"
          >
            <p className="font-mono text-[11px] tracking-[0.26em] text-[#D8C3A5] uppercase">
              {loveData.gateMeta}
            </p>

            <h1 className="mt-5 max-w-[300px] font-serif text-[30px] leading-[1.24] font-normal italic text-[#EFE7DC]">
              &ldquo;{loveData.gateQuote}&rdquo;
            </h1>

            <div className="mt-2 h-[1px] w-10 bg-[#B85A52]/65" />

            {!showPasscode ? (
              <div className="mt-12 flex flex-col items-center">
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
                  aria-label={loveData.gateButtonLabel}
                  className="group relative flex h-28 w-28 touch-none select-none items-center justify-center rounded-full focus-visible:outline-1 focus-visible:outline-[#D8C3A5]"
                >
                  {/* Subtle outer resting hairline ring */}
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
                      stroke="rgba(216, 195, 165, 0.22)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="56"
                      cy="56"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={progress > 0.65 ? '#B85A52' : '#D8C3A5'}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={strokeOffset}
                    />
                  </svg>

                  {/* Inner wax-seal / aperture disc */}
                  <motion.span
                    animate={{
                      scale: isHolding ? 0.93 : 1,
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full border border-[#D8C3A5]/28 bg-[#181512] text-[#D8C3A5] transition-colors group-hover:border-[#D8C3A5]/50"
                  >
                    <ApertureSealMark
                      className={`h-8 w-8 transition-colors duration-300 ${
                        isHolding ? 'text-[#B85A52]' : 'text-[#D8C3A5]'
                      }`}
                    />
                  </motion.span>
                </button>

                <span className="mt-5 font-mono text-[11px] tracking-[0.24em] text-[#EFE7DC]/90 uppercase">
                  {loveData.gateButtonLabel}
                </span>

                <p className="mt-2 h-4 font-mono text-[10px] tracking-[0.14em] text-[#A89C8E]">
                  {showEarlyHint
                    ? loveData.gateHoldHint
                    : isHolding
                      ? 'Developing exposure...'
                      : 'Sound on • Press & hold 1.5s'}
                </p>
              </div>
            ) : (
              /* Optional 4-digit Secret Passcode Entry */
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 flex w-full max-w-[260px] flex-col items-center"
              >
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#A89C8E] uppercase">
                  {loveData.passcodePrompt}
                </p>

                <div className="mt-4 flex gap-3.5">
                  {[0, 1, 2, 3].map((slot) => (
                    <span
                      key={slot}
                      className={`flex h-10 w-9 items-center justify-center border-b font-mono text-base transition-colors ${
                        pinError
                          ? 'border-[#B85A52] text-[#B85A52]'
                          : pinDigits[slot]
                            ? 'border-[#D8C3A5] text-[#EFE7DC]'
                            : 'border-[#D8C3A5]/25 text-transparent'
                      }`}
                    >
                      {pinDigits[slot] ? '•' : '0'}
                    </span>
                  ))}
                </div>

                {pinError && (
                  <p className="mt-2 font-mono text-[10px] text-[#B85A52]">
                    {loveData.passcodeError}
                  </p>
                )}

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handleDigit(num)}
                      className="flex h-11 w-14 items-center justify-center border border-[#D8C3A5]/18 font-mono text-sm text-[#EFE7DC] transition-colors hover:border-[#D8C3A5]/50 active:bg-[#1E1A17]"
                    >
                      {num}
                    </button>
                  ))}
                  <span />
                  <button
                    type="button"
                    onClick={() => handleDigit('0')}
                    className="flex h-11 w-14 items-center justify-center border border-[#D8C3A5]/18 font-mono text-sm text-[#EFE7DC] transition-colors hover:border-[#D8C3A5]/50 active:bg-[#1E1A17]"
                  >
                    0
                  </button>
                  <button
                    type="button"
                    onClick={handleBackspace}
                    aria-label="Delete digit"
                    className="flex h-11 w-14 items-center justify-center border border-[#D8C3A5]/18 font-mono text-[10px] tracking-[0.14em] text-[#A89C8E] uppercase transition-colors hover:border-[#D8C3A5]/50"
                  >
                    DEL
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* Bottom darkroom footer note */}
          <motion.footer
            animate={isCurtainParting ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 flex items-center justify-between border-t border-[#D8C3A5]/18 pt-3"
          >
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#A89C8E]/80 uppercase">
              A QUIET CINEMA
            </span>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#A89C8E]/80 uppercase">
              FRAME 00 / 08
            </span>
          </motion.footer>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
