import type { ReactNode } from 'react';

export function NoteCard({ children }: { children: ReactNode }) {
  return <div className="rounded-[20px] bg-card p-5 text-base leading-7 text-white/90 lg:text-lg lg:leading-8">{children}</div>;
}
