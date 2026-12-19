import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { DevelopingFrame, loveData } from '../config/loveData';
import { ArchivalPhoto } from './ArchivalPhoto';
import { CrosshairMark } from './CustomSvg';

interface ContactFrameProps {
  frame: DevelopingFrame;
  index: number;
}

const DevelopingContactFrame: React.FC<ContactFrameProps> = ({
  frame,
  index,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const sepia = useTransform(scrollYProgress, [0, 0.72], [0.5, 0]);
  const brightness = useTransform(scrollYProgress, [0, 0.72], [0.75, 1]);
  const blur = useTransform(
    scrollYProgress,
    [0, 0.72],
    prefersReducedMotion ? [0, 0] : [3, 0]
  );
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, 0]
  );
  const captionOpacity = useTransform(scrollYProgress, [0.1, 0.72], [0.4, 1]);

  const filterStyle = useMotionTemplate`sepia(${sepia}) brightness(${brightness}) blur(${blur}px)`;
  const isOdd = index % 2 === 1;

  return (
    <article
      ref={containerRef}
      className={`relative ${isOdd ? 'pl-4 pr-0' : 'pl-0 pr-4'}`}
    >
      <motion.div
        style={{ y: parallaxY }}
        className="border border-[#D8C3A5]/18 bg-[#151210] p-2.5"
      >
        {/* Top 35mm film strip metadata bar */}
        <div className="mb-2 flex items-center justify-between px-0.5">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#D8C3A5] uppercase">
            {frame.frameLabel}
          </span>
          <span className="font-mono text-[9px] tracking-[0.18em] text-[#A89C8E] uppercase">
            {frame.exposureTag}
          </span>
        </div>

        {/* Developing photo frame */}
        <div className="relative overflow-hidden border border-[#D8C3A5]/15">
          <CrosshairMark className="pointer-events-none absolute top-2 left-2 z-20 h-3 w-3 text-[#D8C3A5]/50" />
          <motion.div
            style={{ filter: filterStyle }}
            className="will-change-[filter]"
          >
            <ArchivalPhoto
              src={frame.src}
              alt={`${frame.chapterTitle} — ${frame.line}`}
              frameLabel={frame.frameLabel}
              objectPosition={frame.objectPosition}
              className="aspect-[3/4] w-full"
            />
          </motion.div>
        </div>

        {/* Bottom emotional line & chapter title */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="px-1 pt-3.5 pb-1.5"
        >
          <p className="font-mono text-[9px] tracking-[0.22em] text-[#B85A52] uppercase">
            {frame.chapterTitle}
          </p>
          <p className="mt-1.5 font-serif text-[22px] leading-[1.3] font-normal italic text-[#EFE7DC]">
            &ldquo;{frame.line}&rdquo;
          </p>
        </motion.div>
      </motion.div>
    </article>
  );
};

/**
 * Scene 2: The Darkroom Developing Sequence (Scroll-Linked Motion).
 */
export const Scene2Darkroom: React.FC = () => {
  return (
    <section
      aria-label="Darkroom developing frames"
      className="px-4 py-14"
    >
      <header className="mb-10 border-t border-[#D8C3A5]/18 pt-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-[#A89C8E] uppercase">
          {loveData.developingSectionTag}
        </p>
        <h2 className="mt-2 font-serif text-[32px] leading-[1.12] font-normal text-[#EFE7DC]">
          Frames that <em className="italic text-[#D8C3A5]">stayed</em> with me
        </h2>
      </header>

      <div className="flex flex-col gap-12">
        {loveData.developingFrames.map((frame, idx) => (
          <DevelopingContactFrame key={frame.id} frame={frame} index={idx} />
        ))}
      </div>
    </section>
  );
};
