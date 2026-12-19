import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { loveData } from '../config/loveData';
import { ArchivalPhoto } from './ArchivalPhoto';
import { WaxSealStamp } from './CustomSvg';

interface Scene4ScratchSurpriseProps {
  resetKey: number;
}

/**
 * Scene 4: Tactile HTML5 Canvas Scratch Foil + Soft Heirloom Keepsake (107110.jpg).
 */
export const Scene4ScratchSurprise: React.FC<Scene4ScratchSurpriseProps> = ({
  resetKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const hasScratchedRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckTimeRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = rect.width;
    const height = rect.height;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Brushed vintage silver/champagne foil base
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#C8BEB1');
    grad.addColorStop(0.35, '#DFD5C7');
    grad.addColorStop(0.68, '#BFB4A6');
    grad.addColorStop(1, '#D3C9BA');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle brushed horizontal metallic grain lines
    for (let y = 0; y < height; y += 2) {
      ctx.fillStyle =
        y % 4 === 0 ? 'rgba(255, 255, 255, 0.09)' : 'rgba(35, 30, 26, 0.05)';
      ctx.fillRect(0, y, width, 1);
    }

    // Inner antique hairline foil frame
    ctx.strokeStyle = 'rgba(35, 30, 26, 0.22)';
    ctx.lineWidth = 1;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // Engraved prompt text
    ctx.fillStyle = '#3B332C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '500 11px "IBM Plex Mono", monospace';
    ctx.fillText(
      loveData.scratch.prompt.toUpperCase(),
      width / 2,
      height / 2 - 6
    );

    ctx.fillStyle = 'rgba(59, 51, 44, 0.65)';
    ctx.font = 'italic 16px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('a hidden line awaits beneath', width / 2, height / 2 + 16);
  }, []);

  useEffect(() => {
    hasScratchedRef.current = false;
    setIsRevealed(false);
    paintFoil();
  }, [paintFoil, resetKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(() => {
      if (!isRevealed && !hasScratchedRef.current) {
        paintFoil();
      }
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [isRevealed, paintFoil]);

  const checkScratchProgress = useCallback(() => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width || !canvas.height) return;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentPixels = 0;
    let sampledPixels = 0;

    // Sample every 16th pixel (stride 64 bytes) for crisp 60fps performance
    for (let i = 3; i < data.length; i += 64) {
      sampledPixels++;
      if (data[i] < 128) {
        transparentPixels++;
      }
    }

    if (sampledPixels > 0 && transparentPixels / sampledPixels >= 0.45) {
      setIsRevealed(true);
      navigator.vibrate?.(18);
    }
  }, [isRevealed]);

  const scratchAt = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000000';
    ctx.strokeStyle = '#000000';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    const prev = lastPointRef.current;
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 21, 0, Math.PI * 2);
      ctx.fill();
    }

    lastPointRef.current = { x, y };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isRevealed) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture issues
    }
    hasScratchedRef.current = true;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || isRevealed) return;
    scratchAt(e.clientX, e.clientY);

    const now = performance.now();
    if (now - lastCheckTimeRef.current > 130) {
      lastCheckTimeRef.current = now;
      checkScratchProgress();
    }
  };

  const handlePointerEnd = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  return (
    <section
      aria-label="Scratch secret and keepsake"
      className="px-4 py-14"
    >
      {/* Part A: Tactile Scratch-to-Reveal Card */}
      <header className="mb-6 border-t border-[#D8C3A5]/18 pt-6">
        <p className="font-mono text-[10px] tracking-[0.24em] text-[#A89C8E] uppercase">
          {loveData.scratch.sectionTag}
        </p>
      </header>

      <div
        ref={containerRef}
        className="relative mx-auto min-h-[196px] w-full overflow-hidden border border-[#D8C3A5]/30 bg-[#F2E9DD] p-6 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
      >
        {/* Hidden Promise Underneath */}
        <div className="flex min-h-[148px] select-none flex-col items-center justify-center text-center">
          <WaxSealStamp className="mb-3 h-6 w-6 text-[#B85A52]" />
          <p className="max-w-[300px] font-serif text-[23px] leading-[1.35] font-normal italic text-[#231E1A]">
            &ldquo;{loveData.scratch.revealedMessage}&rdquo;
          </p>
          <span className="mt-3 font-hand text-[22px] text-[#6E6358]">
            {loveData.scratch.signature}
          </span>
        </div>

        {/* Interactive Brushed Silver Foil Canvas */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label={loveData.scratch.prompt}
          className={`absolute inset-0 z-10 h-full w-full touch-none select-none transition-opacity duration-700 ${
            isRevealed
              ? 'pointer-events-none opacity-0'
              : 'cursor-crosshair opacity-100'
          }`}
        />
      </div>

      {/* Discreet accessibility fallback */}
      <div className="mt-3 flex min-h-[44px] items-center justify-center">
        {!isRevealed ? (
          <button
            type="button"
            onClick={() => setIsRevealed(true)}
            className="min-h-[44px] px-4 font-mono text-[10px] tracking-[0.18em] text-[#A89C8E] underline decoration-[#D8C3A5]/30 underline-offset-4 transition-colors hover:text-[#D8C3A5]"
          >
            Tap softly if foil resists
          </button>
        ) : (
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#D8C3A5] uppercase">
            Promise Uncovered
          </span>
        )}
      </div>

      {/* Part B: Pure Surprise Heirloom Frame (107110.jpg) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-12 flex flex-col items-center text-center"
      >
        {/* Warm spotlight ambient backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(216,195,165,0.13) 0%, rgba(184,90,82,0.06) 44%, transparent 72%)',
          }}
        />

        <div className="relative rounded-[28px] border border-[#D8C3A5]/30 p-2.5 shadow-[0_18px_46px_rgba(0,0,0,0.55)]">
          <div className="rounded-[20px] border border-[#D8C3A5]/15 p-1.5">
            <div className="aspect-square w-72 overflow-hidden rounded-[16px] bg-[#1B1815] sm:w-80">
              <ArchivalPhoto
                src={loveData.surpriseFrame.src}
                alt={loveData.surpriseFrame.caption}
                frameLabel={loveData.surpriseFrame.tag}
                objectPosition={loveData.surpriseFrame.objectPosition}
                className="h-full w-full rounded-[16px]"
              />
            </div>
          </div>
        </div>

        <p className="mt-6 font-mono text-[10px] tracking-[0.24em] text-[#D8C3A5] uppercase">
          {loveData.surpriseFrame.tag}
        </p>

        <p className="mt-3 max-w-[310px] font-serif text-[23px] leading-[1.35] font-normal italic text-[#EFE7DC]">
          &ldquo;{loveData.surpriseFrame.caption}&rdquo;
        </p>
      </motion.div>
    </section>
  );
};
