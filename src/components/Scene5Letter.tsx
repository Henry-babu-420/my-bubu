import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { loveData } from '../config/loveData';
import { WaxSealStamp } from './CustomSvg';

interface Scene5LetterProps {
  resetKey: number;
}

/**
 * Scene 5: The Unfolding Handmade Letter (CSS 3D Paper Fold on Vintage Cream).
 */
export const Scene5Letter: React.FC<Scene5LetterProps> = ({ resetKey }) => {
  const [isOpen, setIsOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setIsOpen(false);
  }, [resetKey]);

  return (
    <section
      aria-label="Handmade unfolding letter"
      className="px-4 py-14"
    >
      <header className="mb-8 border-t border-[#D8C3A5]/18 pt-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-[#A89C8E] uppercase">
          {loveData.letter.sectionTag}
        </p>
        <h2 className="mt-2 font-serif text-[32px] leading-[1.12] font-normal text-[#EFE7DC]">
          Words written <em className="italic text-[#D8C3A5]">slowly</em>
        </h2>
      </header>

      <div className="perspective-1200">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* Folded / Sealed Vintage Stationery Envelope Sheet */
            <motion.div
              key="folded-letter"
              initial={{ opacity: 0, rotateX: -18 }}
              animate={{ opacity: 1, rotateX: 0 }}
              exit={{
                opacity: 0,
                rotateX: 25,
                transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="preserve-3d relative overflow-hidden border border-[#D8C3A5]/30 bg-[#F2E9DD] shadow-[0_20px_48px_rgba(0,0,0,0.55)]"
            >
              {/* Top Triangular Envelope Flap Fold */}
              <div
                aria-hidden="true"
                className="relative h-24 w-full border-b border-[#231E1A]/12 bg-[#EAE0D2]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 92%)',
                }}
              />

              {/* Subtle crease shadow */}
              <div
                aria-hidden="true"
                className="h-3 w-full bg-gradient-to-b from-[#231E1A]/[0.06] to-transparent"
              />

              <div className="flex flex-col items-center px-6 pt-3 pb-10 text-center">
                <WaxSealStamp className="h-8 w-8 text-[#B85A52]" />

                <p className="mt-4 font-hand text-[32px] leading-none text-[#231E1A]">
                  {loveData.letter.sealedLabel}
                </p>

                <p className="mt-2 font-mono text-[10px] tracking-[0.2em] text-[#6E6358] uppercase">
                  {loveData.letter.dateLine}
                </p>

                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="mt-7 inline-flex min-h-[44px] items-center justify-center border border-[#B85A52]/65 px-6 py-2.5 font-mono text-[11px] tracking-[0.22em] text-[#B85A52] uppercase transition-colors hover:bg-[#B85A52] hover:text-[#F2E9DD] focus-visible:outline-1 focus-visible:outline-[#B85A52]"
                >
                  {loveData.letter.openButtonLabel}
                </button>
              </div>
            </motion.div>
          ) : (
            /* Unfolded Ruled Stationery Letter */
            <motion.article
              key="unfolded-letter"
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotateX: -72, y: -14 }
              }
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: -32 }}
              transition={{
                duration: prefersReducedMotion ? 0.3 : 0.78,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: 'top center' }}
              className="stationery-ruled relative border border-[#D8C3A5]/35 px-6 py-8 shadow-[0_24px_56px_rgba(0,0,0,0.6)]"
            >
              {/* Subtle horizontal paper fold crease across the middle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 h-4 -translate-y-1/2 bg-gradient-to-b from-[#231E1A]/[0.06] via-transparent to-[#231E1A]/[0.03]"
              />

              {/* Header date + seal */}
              <div className="flex items-center justify-between border-b border-[#231E1A]/15 pb-3">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#6E6358] uppercase">
                  {loveData.letter.dateLine}
                </span>
                <WaxSealStamp className="h-5 w-5 text-[#B85A52]/80" />
              </div>

              {/* Salutation */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="mt-6 font-hand text-[30px] leading-snug text-[#231E1A]"
              >
                {loveData.letter.salutation}
              </motion.p>

              {/* Staggered Paragraphs */}
              <div className="mt-5 flex flex-col gap-5">
                {loveData.letter.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.28 + idx * 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-hand text-[23px] leading-[1.42] text-[#231E1A]"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              {/* Sign-off */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.28 + loveData.letter.paragraphs.length * 0.16,
                }}
                className="mt-8 flex items-end justify-between border-t border-[#231E1A]/12 pt-5"
              >
                <div>
                  <p className="font-serif text-[17px] italic text-[#6E6358]">
                    {loveData.letter.signOff}
                  </p>
                  <p className="mt-1 font-hand text-[29px] leading-none text-[#B85A52]">
                    {loveData.letter.signatureName}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[44px] px-3 font-mono text-[10px] tracking-[0.18em] text-[#6E6358] uppercase underline decoration-[#231E1A]/25 underline-offset-4 transition-colors hover:text-[#231E1A]"
                >
                  {loveData.letter.closeButtonLabel}
                </button>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
