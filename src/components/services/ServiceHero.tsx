import Mark from '@/components/brand/Mark';
import { PIECES } from '@/components/brand/geometry';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/Button';
import type { Service } from '@/data/services';
import { contactCta } from '@/lib/site';
import styles from './ServiceHero.module.css';

/** Frames the mark tightly around one piece, so every category opens on a different composition. */
function cropAround(piece: Service['piece']) {
  const [x, y, width, height] = PIECES[piece - 1].box;
  const size = Math.max(width, height) * 1.9;
  return `${x + width / 2 - size / 2} ${y + height / 2 - size / 2} ${size} ${size}`;
}

export default function ServiceHero({ service }: { service: Service }) {
  return (
    <section className={styles.hero}>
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
      <div className={`on-marigold ${styles.plane}`} aria-hidden="true">
        <Mark lit={[service.piece]} viewBox={cropAround(service.piece)} assemble />
      </div>
    </section>
  );
}
