import Link from 'next/link';
import Glyph from '@/components/brand/Glyph';
import ClosingCta from '@/components/layout/ClosingCta';
import PageHeader from '@/components/ui/PageHeader';
import TextLink from '@/components/ui/TextLink';
import { getService, serviceHref, services, type ServiceSlug } from '@/data/services';
import { pageMetadata } from '@/lib/seo';
import styles from './services.module.css';

export const metadata = pageMetadata({
  title: 'Digital Marketing, Website and Branding Services',
  description:
    'Seven connected services for growing businesses: branding, website development, SEO, social media management, performance marketing, automation and growth consulting.',
  path: '/services',
});

const startingPoints: { situation: string; advice: string; services: ServiceSlug[] }[] = [
  {
    situation: 'We are about to launch',
    advice: 'Settle the positioning and identity, then build a website that carries them.',
    services: ['branding-creative', 'website-digital-experience'],
  },
  {
    situation: 'Our website brings in very little',
    advice: 'Find out if the problem is traffic, the site itself or both. Then fix that first.',
    services: ['website-digital-experience', 'seo-content'],
  },
  {
    situation: 'We need enquiries this quarter',
    advice: 'Run focused campaigns to a dedicated page, with follow-up ready before launch.',
    services: ['performance-marketing', 'business-automation'],
  },
  {
    situation: 'People do not know what we know',
    advice: 'Put your expertise in public through founder content and a steady social presence.',
    services: ['founder-growth', 'social-media-content'],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Digital services that connect to each other"
        lead="Seven categories cover everything from your first logo to the follow-up after an enquiry. Take one on its own, or let us run several together."
        trail={[{ name: 'Services', path: '/services' }]}
      />

      <section className={`on-white ${styles.catalogue}`} aria-label="Service categories">
        <ol className="container">
          {services.map((service) => (
            <li key={service.slug} className={styles.row}>
              <div className={styles.glyph}>
                <Glyph piece={service.piece} />
              </div>
              <div className={styles.main}>
                <p className={styles.number}>{service.number}</p>
                <h2 className={styles.name}>
                  <Link href={serviceHref(service.slug)}>{service.name}</Link>
                </h2>
                <p className="lead">{service.hero.lead}</p>
                <TextLink href={serviceHref(service.slug)}>
                  Explore<span className="visually-hidden"> {service.name}</span>
                </TextLink>
              </div>
              <ul className={styles.offerings}>
                {service.offerings.map((offering) => (
                  <li key={offering.id}>
                    <Link href={`${serviceHref(service.slug)}#${offering.id}`}>{offering.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <h2 id="start-title" className="title">
            Not sure where to start?
          </h2>
          <div className={styles.starts}>
            {startingPoints.map((point) => (
              <div key={point.situation} className={styles.start}>
                <h3 className={styles.situation}>“{point.situation}”</h3>
                <p>{point.advice}</p>
                <ul>
                  {point.services.map((slug) => (
                    <li key={slug}>
                      <TextLink href={serviceHref(slug)}>{getService(slug)?.name}</TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Describe the problem. We will suggest the service."
        body="You do not need to know which category your project belongs to. Tell us what you are trying to achieve and we will work out the rest together."
      />
    </>
  );
}
