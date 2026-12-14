import type { Metadata, Viewport } from 'next';
import { PROFILE_PHOTO, profile } from '@/data/profile';
import { dmSans, patrickHand, spaceMono } from '@/lib/fonts';
import { siteUrl } from '@/lib/site';
import './globals.css';

const title = 'Un Sovannara · Full-Stack & AI Developer';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description: profile.description,
    locale: 'en_US',
    images: [{ url: PROFILE_PHOTO.src, width: PROFILE_PHOTO.width, height: PROFILE_PHOTO.height, alt: PROFILE_PHOTO.alt }],
  },
  twitter: { card: 'summary', title, description: profile.description, images: [PROFILE_PHOTO.src] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${spaceMono.variable} ${patrickHand.variable}`}>
      <body className="bg-ink font-sans text-white antialiased overflow-x-clip">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-lemon focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-bold focus:text-black">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
