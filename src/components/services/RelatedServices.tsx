import Link from 'next/link';
import Glyph from '@/components/brand/Glyph';
import { getService, serviceHref, type Service } from '@/data/services';
import styles from './RelatedServices.module.css';

export default function RelatedServices({ service }: { service: Service }) {
  return (
    <section className="section" aria-labelledby="related-title">
      <div className={`container ${styles.layout}`}>
        <h2 id="related-title" className="title">
          Works best with
        </h2>
        <ul className={styles.list}>
          {service.related.map(({ slug, reason }) => {
            const related = getService(slug);
            if (!related) return null;
            return (
              <li key={slug}>
                <Link href={serviceHref(slug)} className={styles.link}>
                  <span className={styles.glyph}>
                    <Glyph piece={related.piece} />
                  </span>
                  <span className={styles.text}>
                    <span className={styles.name}>
                      {related.name}
                      <span className="wedge wedge-right" aria-hidden="true" />
                    </span>
                    <span className="soft">{reason}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
