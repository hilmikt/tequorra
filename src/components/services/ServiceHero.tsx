import Mark from '@/components/brand/Mark';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import type { Service } from '@/data/services';
import { contactCta } from '@/lib/site';
import styles from './ServiceHero.module.css';

/** Every category opens on the same mark, with its own piece picked out. */
export default function ServiceHero({ service }: { service: Service }) {
  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <Breadcrumbs
          trail={[
            { name: 'Services', path: '/services' },
            { name: service.name, path: `/services/${service.slug}` },
          ]}
        />
        <h1 className="display">{service.hero.title}</h1>
        <p className="lead">{service.hero.lead}</p>
        <div className="actions">
          <ButtonLink href={`${contactCta.href}?service=${service.slug}`}>
            {contactCta.label}
          </ButtonLink>
        </div>
      </div>
      <div className={`on-marigold ${styles.panel}`} aria-hidden="true">
        <Mark lit={[service.piece]} assemble />
      </div>
    </section>
  );
}
