type Props = { id: string; from: string; to: string; className?: string; mode?: 'load' | 'scroll' };

export function Squiggle({ id, from, to, className, mode = 'scroll' }: Props) {
  return (
    <svg viewBox="0 0 728 150" fill="none" aria-hidden="true" focusable="false" className={`${mode === 'load' ? 'hero-sweep' : 'ink-reveal'} ${className ?? ''}`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="728" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: from }} />
          <stop offset="1" style={{ stopColor: to }} />
        </linearGradient>
      </defs>
      <path
        d="M2 72 C30 20,120 25,160 55 C195 80,190 125,160 127 C135 128,135 95,160 65 C200 20,290 5,330 50 C355 80,350 110,335 110 C315 110,312 80,335 50 C370 5,450 0,490 45 C525 85,525 140,490 140 C455 140,455 95,490 60 C550 10,660 15,726 70"
        stroke={`url(#${id}-g)`}
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
