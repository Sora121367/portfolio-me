'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { navLinks } from '@/data/profile';
import { accents } from '@/lib/accents';

const REF_LINE = 0.35;
const SECTION_IDS = ['top', 'skills', 'journey', 'contact'];

function pickActive(): number {
  const line = window.innerHeight * REF_LINE;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) return navLinks.findIndex((l) => l.href === '#contact');

  // Projects: a matched card crosses the reference line.
  for (let i = 0; i < navLinks.length; i++) {
    for (const id of navLinks[i].matches ?? []) {
      const r = document.getElementById(id)?.getBoundingClientRect();
      if (r && r.top <= line && r.bottom > line) return i;
    }
  }
  // Otherwise the last section whose top has passed the line.
  let active = 0;
  for (const id of SECTION_IDS) {
    const r = document.getElementById(id)?.getBoundingClientRect();
    if (r && r.top <= line) {
      const idx = navLinks.findIndex((l) => l.href === `#${id}`);
      if (idx >= 0) active = idx;
    }
  }
  return active;
}

export function NavLinks() {
  const [active, setActive] = useState(0);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(pickActive());
    };
    const onEvent = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onEvent, { passive: true });
    window.addEventListener('resize', onEvent, { passive: true });
    return () => {
      window.removeEventListener('scroll', onEvent);
      window.removeEventListener('resize', onEvent);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const measure = useCallback(() => {
    const el = itemRefs.current[active];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useLayoutEffect(() => {
    measure();
    const ul = listRef.current;
    const el = itemRefs.current[active];
    if (ul && el) {
      const target = el.offsetLeft - (ul.clientWidth - el.offsetWidth) / 2;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      ul.scrollTo({ left: Math.max(0, target), behavior: reduce ? 'auto' : 'smooth' });
    }
  }, [active, measure]);

  useEffect(() => {
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, [measure]);

  const accentColor = accents[navLinks[active].accent].color;

  return (
    <ul ref={listRef} className="relative flex snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <span
        aria-hidden="true"
        data-nav-indicator
        className={`pointer-events-none absolute inset-y-0 rounded-full ring-1 transition-[left,width,background-color] duration-300 ease-out ${pill ? '' : 'invisible'}`}
        style={{
          left: pill?.left ?? 0,
          width: pill?.width ?? 0,
          backgroundColor: `color-mix(in srgb, ${accentColor} 18%, transparent)`,
          ['--tw-ring-color' as string]: accentColor,
        }}
      />
      {navLinks.map((l, i) => (
        <li key={l.href} className="snap-start">
          <a
            ref={(el) => { itemRefs.current[i] = el; }}
            href={l.href}
            aria-current={i === active ? 'location' : undefined}
            className={`relative block whitespace-nowrap rounded-full px-3 py-2 font-mono text-xs font-bold transition-opacity sm:px-4 sm:text-sm ${accents[l.accent].text} ${i === active ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
          >
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
