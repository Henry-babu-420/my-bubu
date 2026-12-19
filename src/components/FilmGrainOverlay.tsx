import React from 'react';

/**
 * Tactile 35mm analog film-grain overlay (fixed, pointer-events: none, opacity: 0.035).
 */
export const FilmGrainOverlay: React.FC = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.035]"
  >
    <filter id="quiet-cinema-grain">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.82"
        numOctaves="3"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="100%" height="100%" filter="url(#quiet-cinema-grain)" />
  </svg>
);
