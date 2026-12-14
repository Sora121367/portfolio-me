import type { ArrowVariant } from '@/data/profile';

const VARIANTS = {
  'drop-left': { w: 240, h: 420, d: 'M190 4 C230 130,215 300,12 412' },
  'loop-left': { w: 520, h: 460, d: 'M290 4 C400 60,420 200,330 222 C262 238,258 160,330 136 C420 106,516 150,498 242 C478 332,250 330,14 452' },
  'wave-down': { w: 380, h: 540, d: 'M372 6 C292 12,280 62,300 112 C330 172,390 228,330 236 C232 246,212 292,200 342 C186 420,150 420,62 382 C4 360,2 452,12 532' },
  'swoop-left': { w: 660, h: 440, d: 'M650 4 C640 120,560 250,400 250 C250 250,60 262,12 432' },
  'pointer-up': { w: 90, h: 220, d: 'M78 214 C18 180,2 92,42 10' },
  'dash-right': { w: 170, h: 60, d: 'M4 4 C30 40,110 50,162 34' },
} as const;

type Props = { id: string; variant: ArrowVariant; from: string; to: string; dashed?: boolean; flip?: boolean; className?: string };

export function Arrow({ id, variant, from, to, dashed, flip, className }: Props) {
  const { w, h, d } = VARIANTS[variant];
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`h-auto max-w-full ${flip ? '-scale-x-100' : ''} ${className ?? ''}`}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2={w * 0.3} y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: from }} />
          <stop offset="1" style={{ stopColor: to }} />
        </linearGradient>
        <marker id={`${id}-head`} viewBox="0 0 12 12" refX="10" refY="6" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M1 1 L10 6 L1 11" fill="none" style={{ stroke: to }} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <path d={d} stroke={`url(#${id}-g)`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={dashed ? '4 8' : undefined} markerEnd={`url(#${id}-head)`} />
    </svg>
  );
}
