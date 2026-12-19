import React, { useEffect, useRef } from 'react';

interface DustCanvasProps {
  mode?: 'dust' | 'embers';
  active?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  warmRose: boolean;
}

/**
 * Lightweight 60fps HTML5 Canvas 2D particle field for floating darkroom dust
 * motes (Scene 0) and warm rising golden embers (Scene 6).
 */
export const DustCanvas: React.FC<DustCanvasProps> = ({
  mode = 'dust',
  active = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = mode === 'embers' ? 42 : 34;
      const list: Particle[] = [];
      for (let i = 0; i < count; i++) {
        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r:
            mode === 'embers'
              ? 0.9 + Math.random() * 1.9
              : 0.6 + Math.random() * 1.35,
          vx: (Math.random() - 0.5) * (mode === 'embers' ? 0.28 : 0.16),
          vy:
            mode === 'embers'
              ? -(0.32 + Math.random() * 0.55)
              : -(0.08 + Math.random() * 0.18),
          alpha: 0.14 + Math.random() * 0.36,
          phase: Math.random() * Math.PI * 2,
          warmRose: mode === 'embers' && Math.random() > 0.72,
        });
      }
      return list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    resize();

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx + Math.sin(t * 0.6 + p.phase) * 0.12;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const flicker = reducedMotion
          ? p.alpha
          : p.alpha * (0.72 + 0.28 * Math.sin(t * 1.4 + p.phase));

        if (mode === 'embers') {
          const halo = ctx.createRadialGradient(
            p.x,
            p.y,
            0,
            p.x,
            p.y,
            p.r * 3.4
          );
          const rgb = p.warmRose ? '184, 90, 82' : '216, 195, 165';
          halo.addColorStop(0, `rgba(${rgb}, ${flicker})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(216, 195, 165, ${flicker})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        drawFrame(0);
      }
    });
    observer.observe(canvas);

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [mode, active]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
};
