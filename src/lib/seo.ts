import type { Metadata } from 'next';
import { services, serviceHref, type Service } from '@/data/services';
import { absoluteUrl, site } from './site';

export type Crumb = { name: string; path: string };

type PageMeta = {
  title: string;
  description: string;
  path: string;
  /** Path to a 1200x630 image in /public. */
  image?: string;
};

/** Complete, unique metadata for a page: title, description, canonical, Open Graph and X. */
export function pageMetadata({ title, description, path, image = '/og/tequorra.png' }: PageMeta): Metadata {
  const socialTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
  const images = [{ url: image, width: 1200, height: 630, alt: socialTitle }];

  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: site.name,
      type: 'website',
      locale: 'en_GB',
      images,
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images },
  };
}

const organizationId = `${site.url}/#organization`;

/**
 * Company and site data for the root layout.
 *
 * OnlineBusiness is the accurate type for a remote company. LocalBusiness types
 * (including ProfessionalService) expect a street address, which Tequorra does not publish.
 */
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'OnlineBusiness',
        '@id': organizationId,
        name: site.name,
        url: absoluteUrl('/'),
        logo: absoluteUrl('/images/logo-icon-black.png'),
        image: absoluteUrl('/og/tequorra.png'),
        description: site.description,
        email: site.email,
        address: { '@type': 'PostalAddress', addressCountry: 'IN' },
        areaServed: [
          { '@type': 'Country', name: 'Malaysia' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Place', name: 'Worldwide' },
        ],
        sameAs: [site.linkedin],
        knowsAbout: services.map((service) => service.name),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Digital services',
          itemListElement: services.map((service) => ({
            '@type': 'Offer',
            itemOffered: { '@id': `${absoluteUrl(serviceHref(service.slug))}#service` },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: absoluteUrl('/'),
        name: site.name,
        description: site.positioning,
        publisher: { '@id': organizationId },
        inLanguage: 'en',
      },
    ],
  };
}

export function serviceJsonLd(service: Service) {
  const url = absoluteUrl(serviceHref(service.slug));
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.meta.description,
    url,
    provider: { '@id': organizationId },
    areaServed: [{ '@type': 'Country', name: 'Malaysia' }, { '@type': 'Place', name: 'Worldwide' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.name,
      itemListElement: service.offerings.map((offering) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: offering.name,
          description: offering.description,
          url: `${url}#${offering.id}`,
        },
      })),
    },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
