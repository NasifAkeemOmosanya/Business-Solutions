import { useEffect, useState } from 'react';
import { FIRM_INFO } from '../data/firmData';

const ORIGINAL_LOGO_SRC = '/assets/aistudio/K_Akinyele_logo_v2_c2c7d423.png';

interface LaunchSplashProps {
  onComplete?: () => void;
}

export function LaunchSplash({ onComplete }: LaunchSplashProps) {
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1150);

    const removeTimer = window.setTimeout(() => {
      setDismissed(true);
      onComplete?.();
    }, 1530);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading ${FIRM_INFO.name}`}
      className={`fixed inset-0 z-50 bg-light-surface flex flex-col items-center justify-center transition-opacity duration-[380ms] ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
        {/* Static subtle outer track */}
        <svg
          viewBox="0 0 220 220"
          className="w-full h-full absolute inset-0"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="110"
            r="104"
            stroke="var(--color-light-surface-variant)"
            strokeWidth="3"
          />
        </svg>

        {/* Smooth rotating ring orbiting the original logo */}
        <svg
          viewBox="0 0 220 220"
          className="w-full h-full absolute inset-0 ka-splash-ring"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="110"
            r="104"
            stroke="var(--color-light-primary)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="185 470"
          />
        </svg>

        {/* Original uploaded logo framed cleanly inside the rotating circle */}
        <div className="relative z-10 w-[86%] h-[86%] rounded-full overflow-hidden ring-1 ring-light-outline-variant/40 bg-brand-forest shadow-sm">
          <img
            src={ORIGINAL_LOGO_SRC}
            alt={FIRM_INFO.name}
            className="w-full h-full object-cover object-center select-none"
          />
        </div>
      </div>
    </div>
  );
}
