import React, { useState } from 'react';
import { CrosshairMark } from './CustomSvg';

interface ArchivalPhotoProps {
  src: string;
  alt: string;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
  frameLabel?: string;
  objectPosition?: string;
}

/**
 * Portrait-safe 35mm archival image wrapper.
 * - Accepts a calibrated per-image `objectPosition` (defaulting to `'50% 18%'`)
 *   so faces, eyes, foreheads, bindis, and smiles never crop awkwardly.
 * - Warm `#1B1815` shimmer placeholder while loading.
 * - Graceful unexposed film fallback if the photo file is missing.
 */
export const ArchivalPhoto: React.FC<ArchivalPhotoProps> = ({
  src,
  alt,
  eager = false,
  className = '',
  imgClassName = '',
  frameLabel,
  objectPosition = '50% 18%',
}) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'missing'>(
    'loading'
  );

  const fileName = src.split('/').pop() || src;

  return (
    <div className={`relative overflow-hidden bg-[#1B1815] ${className}`}>
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="film-shimmer absolute inset-0 z-0"
        />
      )}

      {status === 'missing' ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center border border-[#D8C3A5]/15 bg-[#1B1815] px-4 text-center">
          <CrosshairMark className="mb-3 h-5 w-5 text-[#D8C3A5]/45" />
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#D8C3A5]/70 uppercase">
            {frameLabel || '35MM NEGATIVE'}
          </span>
          <span className="mt-1.5 font-mono text-[10px] tracking-[0.12em] text-[#A89C8E]/70">
            Missing {fileName} in public/images
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          draggable={false}
          style={{ objectPosition }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('missing')}
          className={`h-full w-full object-cover transition-opacity duration-700 select-none ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
};
