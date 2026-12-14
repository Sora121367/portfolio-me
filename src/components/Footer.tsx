import { contact } from '@/data/profile';
import { accents } from '@/lib/accents';
import { Icon } from './decor/Icon';
import { Squiggle } from './decor/Squiggle';

export function Footer() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="px-5 pb-12 pt-24 lg:px-20 lg:pt-40">
      <Squiggle id="footer-squiggle" from="var(--color-ice)" to="var(--color-leaf)" className="mx-auto mb-24 w-[min(725px,88%)] lg:mb-40" />
      <h2 id="contact-title" className="sr-only">Contact</h2>
      <address className="mx-auto grid max-w-[1280px] gap-16 text-center not-italic md:grid-cols-2 md:gap-x-12 md:gap-y-16">
        {contact.map((c) => (
          <div key={c.icon}>
            <Icon name={c.icon} className="mx-auto size-14 text-white lg:size-16" />
            <p className="mt-8 text-xl font-semibold leading-snug lg:mt-14 lg:text-[26px] lg:leading-[44px]">{c.lead}</p>
            <p className="text-lg font-semibold leading-snug sm:text-xl xl:text-2xl">
              {c.href ? (
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className={`whitespace-nowrap underline decoration-2 underline-offset-[6px] hover:decoration-wavy ${c.accent ? accents[c.accent].text : ''}`}
                >
                  {c.label}
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              ) : (
                <span className="whitespace-nowrap">{c.label}</span>
              )}
            </p>
          </div>
        ))}
      </address>
      <p className="mt-24 text-center text-sm text-white/50">© {new Date().getFullYear()} Un Sovannara · My Portfolio</p>
    </footer>
  );
}
