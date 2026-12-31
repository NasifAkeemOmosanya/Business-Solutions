const ORIGINAL_LOGO_SRC = '/assets/aistudio/K_Akinyele_logo_v2_c2c7d423.png';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandMark({ variant = 'light', size = 'md' }: BrandMarkProps) {
  const dimensions = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11';
  const borderClass =
    variant === 'dark'
      ? 'ring-1 ring-inset ring-brand-mint/35'
      : 'ring-1 ring-inset ring-light-outline-variant/60';

  return (
    <span
      className={`${dimensions} ${borderClass} relative inline-flex items-center justify-center rounded-sm shrink-0 overflow-hidden bg-brand-forest`}
      aria-hidden="true"
    >
      <img
        src={ORIGINAL_LOGO_SRC}
        alt=""
        className="absolute max-w-none w-[337.84%] h-[337.84%] -left-[18.92%] -top-[108.11%] select-none pointer-events-none"
      />
    </span>
  );
}
