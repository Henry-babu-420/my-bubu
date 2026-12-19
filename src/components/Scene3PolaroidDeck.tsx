import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  PanInfo,
  Variants,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { loveData } from '../config/loveData';
import { ArchivalPhoto } from './ArchivalPhoto';
import {
  HandwrittenArrowLeft,
  HandwrittenArrowRight,
  WaxSealStamp,
} from './CustomSvg';

/**
 * Scene 3: Interactive 3D Polaroid Stack (Drag, Tilt & Flip!).
 * - Real CSS 3D (perspective: 1200px, preserve-3d, backface-hidden).
 * - Swipe left/right (or tap arrows) to cycle cards.
 * - Tap card to flip 180deg and read handwritten Caveat secret notes.
 */
const cardVariants: Variants = {
  enter: (dir: number) =>
    dir === -1
      ? { x: -290, opacity: 0, rotateZ: -10, scale: 0.96 }
      : { scale: 0.92, y: 20, opacity: 0, rotateZ: 3 },
  exit: (dir: number) =>
    dir === 1
      ? {
          x: -310,
          opacity: 0,
          rotateZ: -14,
          scale: 0.92,
          transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
        }
      : {
          opacity: 0,
          scale: 0.88,
          y: 22,
          transition: { duration: 0.25 },
        },
};

export const Scene3PolaroidDeck: React.FC = () => {
  const [deckOrder, setDeckOrder] = useState<number[]>(() =>
    loveData.polaroids.map((_, idx) => idx)
  );
  const [isFlipped, setIsFlipped] = useState(false);
  const [exitDirection, setExitDirection] = useState<number>(1);
  const prefersReducedMotion = useReducedMotion();

  // Subtle 3D tilt physics via pointer move + passive device orientation
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const tiltX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const tiltY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);
  const cardStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      const clampedY = Math.max(-7, Math.min(7, event.gamma * 0.2));
      const clampedX = Math.max(-6, Math.min(6, (event.beta - 45) * 0.14));
      rawRotateY.set(clampedY);
      rawRotateX.set(-clampedX);
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [prefersReducedMotion, rawRotateX, rawRotateY]);

  const cycleDeck = (direction: 1 | -1) => {
    setExitDirection(direction);
    setIsFlipped(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    setDeckOrder((prev) => {
      if (direction === 1) {
        const [first, ...rest] = prev;
        return [...rest, first];
      }
      const last = prev[prev.length - 1];
      return [last, ...prev.slice(0, prev.length - 1)];
    });
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    if (info.offset.x < -70 || info.velocity.x < -400) {
      cycleDeck(1);
    } else if (info.offset.x > 70 || info.velocity.x > 400) {
      cycleDeck(-1);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardStageRef.current) return;
    const rect = cardStageRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawRotateY.set(normX * 7);
    rawRotateX.set(-normY * 6);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const activeIdx = deckOrder[0];
  const visibleIndices = deckOrder.slice(0, 3);
  const currentPosition = activeIdx + 1;

  return (
    <section
      aria-label="Interactive Polaroid stack"
      className="overflow-x-clip px-4 py-14"
    >
      <header className="mb-8 border-t border-[#D8C3A5]/18 pt-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-[#A89C8E] uppercase">
          {loveData.polaroidSectionTag}
        </p>
        <h2 className="mt-2 font-serif text-[32px] leading-[1.12] font-normal text-[#EFE7DC]">
          Keep these <em className="italic text-[#D8C3A5]">close</em>
        </h2>
      </header>

      {/* 3D Polaroid Stage */}
      <div
        ref={cardStageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="perspective-1200 relative mx-auto h-[476px] w-full max-w-[320px] select-none"
      >
        <AnimatePresence initial={false} custom={exitDirection} mode="popLayout">
          {visibleIndices
            .slice()
            .reverse()
            .map((memoryIdx, reversedIdx) => {
              const stackDepth = visibleIndices.length - 1 - reversedIdx;
              const isTop = stackDepth === 0;
              const card = loveData.polaroids[memoryIdx];

              const restRotateZ =
                stackDepth === 0 ? 0 : stackDepth === 1 ? -3.2 : 2.6;
              const restY = stackDepth * 8;
              const restScale = 1 - stackDepth * 0.04;

              return (
                <motion.div
                  key={card.id}
                  custom={exitDirection}
                  variants={cardVariants}
                  style={{
                    zIndex: 30 - stackDepth,
                    rotateX: isTop && !prefersReducedMotion ? tiltX : 0,
                    rotateY: isTop && !prefersReducedMotion ? tiltY : 0,
                  }}
                  initial="enter"
                  animate={{
                    scale: restScale,
                    y: restY,
                    x: 0,
                    opacity: stackDepth === 2 ? 0.65 : 1,
                    rotateZ: restRotateZ,
                  }}
                  exit="exit"
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 26,
                  }}
                  drag={isTop ? 'x' : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  whileDrag={{ scale: 1.02 }}
                  onDragEnd={isTop ? handleDragEnd : undefined}
                  onPointerDown={
                    isTop
                      ? (e) => {
                          pointerDownPosRef.current = {
                            x: e.clientX,
                            y: e.clientY,
                          };
                        }
                      : undefined
                  }
                  onClick={
                    isTop
                      ? (e) => {
                          const start = pointerDownPosRef.current;
                          if (start) {
                            const dx = Math.abs(e.clientX - start.x);
                            const dy = Math.abs(e.clientY - start.y);
                            if (dx > 8 || dy > 8) return;
                          }
                          setIsFlipped((prev) => !prev);
                        }
                      : undefined
                  }
                  role={isTop ? 'button' : undefined}
                  tabIndex={isTop ? 0 : -1}
                  aria-label={
                    isTop
                      ? `${card.frontCaption}. Tap to flip Polaroid`
                      : undefined
                  }
                  onKeyDown={
                    isTop
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setIsFlipped((prev) => !prev);
                          } else if (e.key === 'ArrowRight') {
                            cycleDeck(1);
                          } else if (e.key === 'ArrowLeft') {
                            cycleDeck(-1);
                          }
                        }
                      : undefined
                  }
                  className={`perspective-1200 absolute inset-0 origin-center ${
                    isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                  }`}
                >
                  {/* Inner 3D flip wrapper */}
                  <motion.div
                    animate={{ rotateY: isTop && isFlipped ? 180 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0.2 : 0.62,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="preserve-3d relative h-full w-full"
                  >
                    {/* FRONT: Vintage Cream Polaroid */}
                    <div className="backface-hidden absolute inset-0 flex flex-col justify-between border border-[#D8C3A5]/25 bg-[#F2E9DD] p-3.5 pb-4 shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
                      <div className="relative flex-1 overflow-hidden border border-[#231E1A]/10 bg-[#1B1815]">
                        <ArchivalPhoto
                          src={card.src}
                          alt={card.frontCaption}
                          frameLabel={card.frameCode}
                          objectPosition={card.objectPosition}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="pt-3 text-center">
                        <p className="font-hand text-[24px] leading-tight text-[#231E1A]">
                          {card.frontCaption}
                        </p>
                        <p className="mt-1 font-mono text-[9px] tracking-[0.2em] text-[#6E6358] uppercase">
                          {card.frameCode}
                        </p>
                      </div>
                    </div>

                    {/* BACK: Handwritten Secret Note */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between border border-[#D8C3A5]/30 bg-[#F2E9DD] p-6 shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
                      <div className="flex items-center justify-between border-b border-[#231E1A]/12 pb-3">
                        <span className="font-mono text-[9px] tracking-[0.2em] text-[#6E6358] uppercase">
                          {card.backDate}
                        </span>
                        <WaxSealStamp className="h-6 w-6 text-[#B85A52]" />
                      </div>

                      <div className="my-auto py-3">
                        <p className="font-hand text-[24px] leading-[1.34] text-[#231E1A]">
                          &ldquo;{card.backNote}&rdquo;
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#231E1A]/12 pt-3">
                        <span className="font-mono text-[9px] tracking-[0.18em] text-[#6E6358] uppercase">
                          {card.frameCode}
                        </span>
                        <span className="font-mono text-[9px] tracking-[0.18em] text-[#B85A52] uppercase">
                          Tap to return
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* Controls & Discreet Hint */}
      <div className="mx-auto mt-6 flex max-w-[328px] items-center justify-between">
        <button
          type="button"
          onClick={() => cycleDeck(-1)}
          aria-label="Previous Polaroid"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/20 text-[#D8C3A5] transition-colors hover:border-[#D8C3A5]/55 focus-visible:outline-1 focus-visible:outline-[#D8C3A5]"
        >
          <HandwrittenArrowLeft className="h-5 w-5" />
        </button>

        <div className="text-center">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#D8C3A5] uppercase">
            0{currentPosition} / 0{loveData.polaroids.length}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.12em] text-[#A89C8E]">
            {loveData.polaroidHint}
          </p>
        </div>

        <button
          type="button"
          onClick={() => cycleDeck(1)}
          aria-label="Next Polaroid"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/20 text-[#D8C3A5] transition-colors hover:border-[#D8C3A5]/55 focus-visible:outline-1 focus-visible:outline-[#D8C3A5]"
        >
          <HandwrittenArrowRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};
