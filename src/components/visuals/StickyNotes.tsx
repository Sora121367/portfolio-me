import type { CSSProperties } from 'react';

const BG = ['bg-lemon', 'bg-mint', 'bg-bubblegum', 'bg-ice', 'bg-peach'];

export function StickyNotes({ items }: { items: string[] }) {
  return (
    <ul aria-label="Key technologies" className="mt-8 flex flex-wrap justify-center gap-4 lg:absolute lg:-bottom-6 lg:-right-4 lg:mt-0 lg:w-[150px] lg:flex-col lg:items-end">
      {items.map((t, i) => (
        <li key={t} style={{ '--i': i } as CSSProperties} className={`settle size-24 lg:size-28 ${i % 2 ? 'rotate-3' : '-rotate-3'}`}>
          <div className={`wiggle-hover grid size-full place-items-center p-2 text-center font-hand text-lg leading-tight text-neutral-900 shadow-md lg:text-xl ${BG[i % 5]}`}>{t}</div>
        </li>
      ))}
    </ul>
  );
}
