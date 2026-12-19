import React from 'react';

interface SvgProps {
  className?: string;
}

/**
 * Delicate 1px corner registration crosshair for 35mm film frames.
 */
export const CrosshairMark: React.FC<SvgProps> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 1V15M1 8H15"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="square"
    />
    <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="0.9" />
  </svg>
);

/**
 * Minimal 90s camera aperture & wax-seal concentric emblem.
 */
export const ApertureSealMark: React.FC<SvgProps> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="18" cy="18" r="15" stroke="currentColor" strokeWidth="1" />
    <circle
      cx="18"
      cy="18"
      r="10.5"
      stroke="currentColor"
      strokeWidth="0.85"
      strokeDasharray="2 3"
    />
    <path
      d="M18 7.5L23.5 18L18 28.5L12.5 18L18 7.5Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />
    <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1" />
  </svg>
);

/**
 * Ultra-thin 1px vintage cassette tape reel.
 */
export const CassetteReelSvg: React.FC<SvgProps> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="12" cy="12" r="3" stroke="#B85A52" strokeWidth="1" />
    <path
      d="M12 2.5V6M12 18V21.5M3.77 7.25L6.8 9M17.2 15L20.23 16.75M20.23 7.25L17.2 9M6.8 15L3.77 16.75"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Delicate 1px handwritten-style curved left arrow.
 */
export const HandwrittenArrowLeft: React.FC<SvgProps> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M19 12.2C14.5 11.7 9.8 12.1 5.5 12.3M5.5 12.3C7.3 10.6 8.8 8.9 10.2 7.2M5.5 12.3C7.4 13.8 8.9 15.5 10.4 17.1"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Delicate 1px handwritten-style curved right arrow.
 */
export const HandwrittenArrowRight: React.FC<SvgProps> = ({
  className = 'w-5 h-5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M5 12.2C9.5 11.7 14.2 12.1 18.5 12.3M18.5 12.3C16.7 10.6 15.2 8.9 13.8 7.2M18.5 12.3C16.6 13.8 15.1 15.5 13.6 17.1"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Delicate 1px vertical stem with downward scroll tick.
 */
export const ScrollCueLine: React.FC<SvgProps> = ({
  className = 'w-4 h-8',
}) => (
  <svg
    viewBox="0 0 16 32"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 2V28M8 28L4 23.5M8 28L12 23.5"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Minimal 1px wax stamp geometric monogram for sealed letter & ticket stub.
 */
export const WaxSealStamp: React.FC<SvgProps> = ({
  className = 'w-7 h-7',
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="14" cy="14" r="11.5" stroke="currentColor" strokeWidth="1" />
    <circle cx="14" cy="14" r="8" stroke="currentColor" strokeWidth="0.75" />
    <path
      d="M14 9.5L17.5 14L14 18.5L10.5 14L14 9.5Z"
      stroke="currentColor"
      strokeWidth="0.9"
    />
  </svg>
);
