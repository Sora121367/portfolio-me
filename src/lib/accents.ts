import type { Accent } from '@/data/profile';
export const accents: Record<Accent, { text: string; title: string; border: string; marker: string; color: string }> = {
  blue:   { text: 'text-sky',   title: 'from-sky to-ice',              border: 'border-sky',    marker: 'marker:text-sky',    color: 'var(--color-sky)' },
  green:  { text: 'text-mint',  title: 'from-ice to-mint',             border: 'border-mint',   marker: 'marker:text-mint',   color: 'var(--color-mint)' },
  yellow: { text: 'text-peach', title: 'from-mint via-lemon to-peach', border: 'border-butter', marker: 'marker:text-butter', color: 'var(--color-butter)' },
  coral:  { text: 'text-coral', title: 'from-coral to-cherry',         border: 'border-coral',  marker: 'marker:text-coral',  color: 'var(--color-coral)' },
  purple: { text: 'text-iris',  title: 'from-iris to-lilac',           border: 'border-iris',   marker: 'marker:text-iris',   color: 'var(--color-iris)' },
};
