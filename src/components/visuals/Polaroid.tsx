import type { CSSProperties, ReactNode } from 'react';

type Props = { caption: string; tilt?: number; aspect?: 'landscape' | 'portrait'; children: ReactNode; className?: string };

export function Polaroid({ caption, tilt = 0, aspect = 'landscape', children, className }: Props) {
  const portrait = aspect === 'portrait';
  return (
    <figure
      style={{ '--tilt': `${tilt}deg` } as CSSProperties}
      className={`settle w-full ${portrait ? 'max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]' : 'max-w-[340px] sm:max-w-[420px] lg:max-w-[480px]'} rotate-[calc(var(--tilt)*0.5)] rounded-[14px] bg-paper p-2.5 pb-0 shadow-polaroid lg:rotate-(--tilt) lg:p-3 lg:pb-0 motion-safe:transition-transform motion-safe:duration-300 lg:hover:rotate-0 ${className ?? ''}`}
    >
      <div className={`relative overflow-hidden rounded-md bg-neutral-200 ${portrait ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>{children}</div>
      <figcaption className="py-3 text-center font-hand text-xl text-neutral-900 lg:py-4 lg:text-[26px]">{caption}</figcaption>
    </figure>
  );
}
