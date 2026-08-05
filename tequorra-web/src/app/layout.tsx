import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Tequorra — Helping Businesses Achieve Digital Success',
  description:
    'Tequorra is a results-driven digital agency that partners with ambitious businesses to craft strategies that generate real, measurable growth through brand, web, marketing, SEO, and analytics.',
  keywords: [
    'digital agency',
    'digital marketing',
    'brand strategy',
    'web design',
    'SEO',
    'content strategy',
    'analytics',
    'Tequorra',
  ],
  openGraph: {
    title: 'Tequorra — Helping Businesses Achieve Digital Success',
    description:
      'Results-driven digital agency. Strategy, design, and growth — all under one roof.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Tequorra',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tequorra — Helping Businesses Achieve Digital Success',
    description:
      'Results-driven digital agency. Strategy, design, and growth — all under one roof.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
