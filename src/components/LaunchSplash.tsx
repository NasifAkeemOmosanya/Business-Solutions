import { useEffect, useState } from 'react';
import { FIRM_INFO } from '../data/firmData';
import { BrandMark } from './BrandMark';

interface LaunchSplashProps {
  onComplete?: () => void;
}

export function LaunchSplash({ onComplete }: LaunchSplashProps) {
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1100);

    const removeTimer = window.setTimeout(() => {
      setDismissed(true);
      onComplete?.();
    }, 1480);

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
      className={`fixed inset-0 z-50 bg-light-surface flex flex-col items-center justify-center gap-6 transition-opacity duration-[380ms] ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Static subtle outer track */}
        <svg
          viewBox="0 0 112 112"
          className="w-full h-full absolute inset-0"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="56"
            cy="56"
            r="50"
            stroke="var(--color-light-surface-variant)"
            strokeWidth="2.5"
          />
        </svg>

        {/* Smooth rotating forest-green ring */}
        <svg
          viewBox="0 0 112 112"
          className="w-full h-full absolute inset-0 ka-splash-ring"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="56"
            cy="56"
            r="50"
            stroke="var(--color-light-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="96 220"
          />
        </svg>

        {/* Centered firm logo */}
        <div className="relative z-10 scale-[1.2]">
          <BrandMark size="md" />
        </div>
      </div>

      <div className="flex flex-col items-center gap-1 text-center px-4">
        <span className="font-headline text-lg font-bold text-light-primary tracking-tight">
          {FIRM_INFO.name}
        </span>
        <span className="type-label-sm text-light-on-surface-variant">
          {FIRM_INFO.tagline}
        </span>
      </div>
    </div>
  );
}
