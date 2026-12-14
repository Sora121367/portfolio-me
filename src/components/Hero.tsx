import Image from 'next/image';
import { PROFILE_PHOTO, hero } from '@/data/profile';
import { Squiggle } from './decor/Squiggle';

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="px-5 pt-16 text-center lg:pt-28">
      <div className="hero-ring mx-auto size-36 rounded-full bg-[conic-gradient(from_210deg,var(--color-sky),var(--color-iris),var(--color-lilac),var(--color-ice),var(--color-sky))] p-2.5 lg:size-54 lg:p-3">
        <div className="size-full overflow-hidden rounded-full border-[3px] border-black bg-linear-to-br from-iris to-lilac">
          <Image
            src={PROFILE_PHOTO.src}
            alt={PROFILE_PHOTO.alt}
            width={PROFILE_PHOTO.width}
            height={PROFILE_PHOTO.height}
            loading="eager"
            fetchPriority="high"
            className="hero-photo size-full object-cover object-top"
          />
        </div>
      </div>
      <h1 id="hero-title" className="mx-auto mt-10 font-mono text-[clamp(2.25rem,6.6vw,6rem)] font-bold leading-[1.3] tracking-tight lg:mt-16">
        <span className="hero-l1 mx-auto block w-fit text-balance bg-linear-to-r from-iris to-lilac bg-clip-text text-transparent">{hero.greeting}</span>
        <span className="hero-l2 mx-auto block w-fit text-balance bg-linear-to-r from-iris to-lilac bg-clip-text text-transparent">{hero.tagline}</span>
      </h1>
      <p className="hero-sub mx-auto mt-6 max-w-2xl text-base text-white/70 lg:text-xl">{hero.subtitle}</p>
      <Squiggle id="hero-squiggle" mode="load" from="var(--color-lilac)" to="var(--color-iris)" className="mx-auto mt-14 w-[min(725px,88%)] lg:mt-24" />
    </section>
  );
}
