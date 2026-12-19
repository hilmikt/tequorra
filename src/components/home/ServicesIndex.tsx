import Link from 'next/link';
import Glyph from '@/components/brand/Glyph';
import Mark from '@/components/brand/Mark';
import TextLink from '@/components/ui/TextLink';
import { serviceHref, services } from '@/data/services';
import styles from './ServicesIndex.module.css';

export default function ServicesIndex() {
  return (
    <section className="section on-ink" aria-labelledby="services-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.aside}>
          <h2 id="services-title" className="title">
            Seven services, each a piece of the whole
          </h2>
          <div className={styles.mark}>
            <Mark />
          </div>
          <TextLink href="/services">Compare all services</TextLink>
        </div>

        <ol className={styles.list}>
          {services.map((service) => (
            <li key={service.slug} data-row={service.piece} className={styles.row}>
              <Link href={serviceHref(service.slug)} className={styles.link}>
                <span className={styles.number}>{service.number}</span>
                <span className={styles.glyph}>
                  <Glyph piece={service.piece} />
                </span>
                <span className={styles.body}>
                  <span className={styles.name}>{service.name}</span>
                  <span className={styles.summary}>{service.summary}</span>
                </span>
                <span className={`wedge wedge-right ${styles.arrow}`} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
