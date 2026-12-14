import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Journey } from '@/components/Journey';
import { Skills } from '@/components/Skills';
import { PROFILE_PHOTO, profile } from '@/data/profile';
import { siteUrl } from '@/lib/site';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  image: siteUrl + PROFILE_PHOTO.src,
  email: 'mailto:' + profile.email,
  telephone: profile.phoneE164,
  address: { '@type': 'PostalAddress', addressLocality: 'Phnom Penh', addressCountry: 'KH' },
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Royal University of Phnom Penh' }],
  sameAs: [profile.linkedin],
  knowsLanguage: ['km', 'en', 'ko'],
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Skills />
        <Journey />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }} />
    </>
  );
}
