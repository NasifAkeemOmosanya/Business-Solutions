interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandMark({ variant = 'light', size = 'md' }: BrandMarkProps) {
  const dimensions = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11';
  const bg = variant === 'dark' ? '#002311' : '#0E3A23';
  const border = variant === 'dark' ? '#A3D1B1' : '#0E3A23';
  const ink = '#FFFFFF';
  const accent = '#BFEECC';

  return (
    <span
      className={`${dimensions} inline-flex items-center justify-center rounded-sm shrink-0 overflow-hidden`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 44 44" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="0.75"
          y="0.75"
          width="42.5"
          height="42.5"
          rx="3.25"
          fill={bg}
          stroke={border}
          strokeWidth="1.5"
          strokeOpacity={variant === 'dark' ? '0.45' : '1'}
        />
        <rect
          x="4"
          y="4"
          width="36"
          height="36"
          rx="1.5"
          stroke={accent}
          strokeOpacity="0.32"
          strokeWidth="0.75"
        />
        <path
          d="M12 14V30M12 22L20.5 14M15.2 19L21 30"
          stroke={ink}
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M23.5 30L28.5 14L33.5 30M25.4 24.5H31.6"
          stroke={accent}
          strokeWidth="1.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </span>
  );
}
