const STAR = 'M20 0 C22 14,26 18,40 20 C26 22,22 26,20 40 C18 26,14 22,0 20 C14 18,18 14,20 0 Z';

export function Sparkles({ id, className }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 150 120" fill="none" aria-hidden="true" focusable="false" className={`pop-in ${className ?? ''}`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="150" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: 'var(--color-butter)' }} />
          <stop offset="1" style={{ stopColor: 'var(--color-peach)' }} />
        </linearGradient>
      </defs>
      <g transform="translate(4 4) scale(1.75)">
        <path d={STAR} stroke={`url(#${id}-g)`} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </g>
      <g transform="translate(98 62) scale(1.1)">
        <path d={STAR} stroke={`url(#${id}-g)`} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
