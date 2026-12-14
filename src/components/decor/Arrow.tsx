import type { CSSProperties } from 'react';
import type { ArrowVariant } from '@/data/profile';

export type ArrowGeometry = {
  w: number;
  h: number;
  d: string;
  /** Arrowhead tip and direction (degrees), taken from the final cubic segment. */
  head: { x: number; y: number; angle: number };
  /** A point on the curve where an icon badge can sit (connector arrows only). */
  pt?: { x: number; y: number };
};

// Connector arrows ('loop-left', 'swoop-left', 'wave-short') are 490 tall with the tip at y=484, so when the
// svg sits at the top of a 460px connector the tip lands ~40px above the next chapter's title.
const VARIANTS: Record<ArrowVariant, ArrowGeometry> = {
  'drop-left': { w: 240, h: 500, d: 'M190 5 C230 155,215 357,12 490', head: { x: 12, y: 490, angle: 146.77 } },
  'loop-left': { w: 800, h: 490, d: 'M780 6 C776 100,700 180,570 190 C470 197,440 130,500 98 C570 64,650 130,600 214 C560 290,130 330,14 484', head: { x: 14, y: 484, angle: 126.99 }, pt: { x: 336, y: 320 } },
  'wave-short': { w: 400, h: 490, d: 'M392 6 C330 10,300 60,310 120 C322 190,370 240,320 270 C250 312,150 300,110 360 C70 420,20 400,14 484', head: { x: 14, y: 484, angle: 94.09 }, pt: { x: 204, y: 308 } },
  'wave-down': { w: 380, h: 540, d: 'M372 6 C292 12,280 62,300 112 C330 172,390 228,330 236 C232 246,212 292,200 342 C186 420,150 420,62 382 C4 360,2 452,12 532', head: { x: 12, y: 532, angle: 82.87 } },
  'swoop-left': { w: 760, h: 490, d: 'M750 6 C740 120,640 250,440 250 C280 250,100 290,14 484', head: { x: 14, y: 484, angle: 113.91 }, pt: { x: 199, y: 294 } },
  'pointer-up': { w: 90, h: 220, d: 'M78 214 C18 180,2 92,42 10', head: { x: 42, y: 10, angle: -64.0 } },
  'dash-right': { w: 170, h: 60, d: 'M4 4 C30 40,110 50,162 34', head: { x: 162, y: 34, angle: -17.1 } },
};

export function arrowGeometry(variant: ArrowVariant): ArrowGeometry {
  return VARIANTS[variant];
}

type Props = { id: string; variant: ArrowVariant; from: string; to: string; dashed?: boolean; flip?: boolean; className?: string; style?: CSSProperties };

export function Arrow({ id, variant, from, to, dashed, flip, className, style }: Props) {
  const { w, h, d, head } = VARIANTS[variant];
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`h-auto max-w-full ${dashed ? 'ink-reveal' : 'ink-svg'} ${flip ? '-scale-x-100' : ''} ${className ?? ''}`}
    >
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2={w * 0.3} y2={h} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: from }} />
          <stop offset="1" style={{ stopColor: to }} />
        </linearGradient>
      </defs>
      <path d={d} pathLength={dashed ? undefined : 1} stroke={`url(#${id}-g)`} strokeWidth="2.5" strokeLinecap="round" strokeDasharray={dashed ? '4 8' : undefined} className={dashed ? undefined : 'ink-draw'} />
      <path
        d="M-9 -5 L0 0 L-9 5"
        transform={`translate(${head.x} ${head.y}) rotate(${head.angle})`}
        style={{ stroke: to }}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={dashed ? undefined : 'ink-head'}
      />
    </svg>
  );
}
