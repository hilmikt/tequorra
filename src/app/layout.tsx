import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { navServices } from '@/components/layout/nav';
import JsonLd from '@/components/ui/JsonLd';
import { pageMetadata, siteJsonLd } from '@/lib/seo';
import { site } from '@/lib/site';
import './globals.css';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Tequorra | Digital Solutions Company for Growing Businesses',
    description: site.description,
    path: '/',
  }),
  metadataBase: new URL(site.url),
  applicationName: site.name,
};

export const viewport: Viewport = {
  themeColor: '#f2f4f0',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header services={navServices} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={siteJsonLd()} />
      </body>
    </html>
  );
}
