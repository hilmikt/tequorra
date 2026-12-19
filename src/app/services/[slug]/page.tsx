import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ClosingCta from '@/components/layout/ClosingCta';
import { serviceFeatures } from '@/components/services/features';
import Offerings, { type OfferingsVariant } from '@/components/services/Offerings';
import RelatedServices from '@/components/services/RelatedServices';
import RelevantWork from '@/components/services/RelevantWork';
import ServiceHero from '@/components/services/ServiceHero';
import ServiceOutcomes from '@/components/services/ServiceOutcomes';
import ServiceOverview from '@/components/services/ServiceOverview';
import JsonLd from '@/components/ui/JsonLd';
import { getService, serviceHref, serviceSlugs, type ServiceSlug } from '@/data/services';
import { pageMetadata, serviceJsonLd } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

/** How each category page is composed. */
const compositions: Record<
  ServiceSlug,
  {
    offerings: OfferingsVariant;
    /** Show the worked example before the offerings, where it explains the category better. */
    featureFirst?: boolean;
    work?: { heading: string; body: string; projectIds: string[] };
  }
> = {
  'branding-creative': { offerings: 'tiles' },
  'website-digital-experience': {
    offerings: 'guided',
    featureFirst: true,
    work: {
      heading: 'Websites we have made',
      body: 'A coworking space, a travel agency, a venture builder and a trading prototype. Each one needed a different first impression.',
      projectIds: ['kubz-coworking', 'travel-shopee', 'ax-ventures', 'penumbra'],
    },
  },
  'seo-content': { offerings: 'ledger', featureFirst: true },
  'social-media-content': { offerings: 'tiles', featureFirst: true },
  'performance-marketing': { offerings: 'guided' },
  'business-automation': { offerings: 'ledger', featureFirst: true },
  'founder-growth': {
    offerings: 'tiles',
    work: {
      heading: 'For companies that work with founders',
      body: 'Two websites we designed and built for a venture builder and a growth consultancy.',
      projectIds: ['growth-company', 'ax-ventures'],
    },
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    ...service.meta,
    path: serviceHref(service.slug),
    image: `/og/${service.slug}.png`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const { offerings, featureFirst = false, work } = compositions[service.slug];
  const Feature = serviceFeatures[service.slug];

  return (
    <>
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      {featureFirst && <Feature />}
      <Offerings service={service} variant={offerings} />
      {!featureFirst && <Feature />}
      <ServiceOutcomes service={service} />
      {work && <RelevantWork {...work} />}
      <RelatedServices service={service} />
      <ClosingCta {...service.cta} service={service.slug} />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
