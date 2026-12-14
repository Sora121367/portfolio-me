import { contact } from '@/data/profile';
import { accents } from '@/lib/accents';
import { Icon } from './decor/Icon';
import { Squiggle } from './decor/Squiggle';

export function Footer() {
  return (
    <footer className="px-5 pb-12 pt-24 lg:px-20 lg:pt-40">
      <Squiggle id="footer-squiggle" from="var(--color-ice)" to="var(--color-leaf)" className="mx-auto mb-24 w-[min(725px,88%)] lg:mb-40" />
      <h2 className="sr-only">Contact</h2>
      <address className="mx-auto grid max-w-[1280px] gap-16 text-center not-italic lg:grid-cols-3">
        {contact.map((c) => (
          <div key={c.icon}>
            <Icon name={c.icon} className="mx-auto size-14 text-white lg:size-16" />
            <p className="mt-8 text-xl font-semibold leading-snug lg:mt-14 lg:text-[30px] lg:leading-[48px]">
              {c.lead}
              <br />
              {c.href ? (
                <a href={c.href} className={`underline decoration-2 underline-offset-[6px] [overflow-wrap:anywhere] hover:decoration-wavy ${c.accent ? accents[c.accent].text : ''}`}>{c.label}</a>
              ) : (
                c.label
              )}
            </p>
          </div>
        ))}
      </address>
      <p className="mt-24 text-center text-sm text-white/50">© {new Date().getFullYear()} Un Sovannara · Built with Next.js and Tailwind CSS</p>
    </footer>
  );
}
