import type { ReactNode } from 'react';
import type { Accent } from '@/data/profile';
import { accents } from '@/lib/accents';

type Props = { children: ReactNode; accent: Accent; className?: string; as?: 'p' | 'span' };

export function HandNote({ children, accent, className = '', as: Tag = 'p' }: Props) {
  return (
    <Tag className={`ink-write font-hand text-xl leading-snug tracking-wide lg:text-[28px] lg:leading-10 ${accents[accent].text} ${className}`}>
      {children}
    </Tag>
  );
}
