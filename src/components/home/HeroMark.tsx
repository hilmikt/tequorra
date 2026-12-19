import Link from 'next/link';
import type { CSSProperties } from 'react';
import { MARK_VIEWBOX, PIECES } from '@/components/brand/geometry';
import { serviceHref, services } from '@/data/services';
import styles from './HeroMark.module.css';

/**
 * The Tequorra mark, assembled from seven pieces. Each piece is one service
 * category and links to it, so the hero graphic doubles as a map of the offer.
 */
export default function HeroMark() {
  return (
    <div className={styles.figure}>
      <svg
        className={styles.mark}
        viewBox={`0 0 ${MARK_VIEWBOX.width} ${MARK_VIEWBOX.height}`}
        role="group"
        aria-label="The Tequorra mark, made of seven service categories"
      >
        {services.map((service) => {
          const piece = PIECES[service.piece - 1];
          return (
            <Link
              key={service.slug}
              href={serviceHref(service.slug)}
              aria-label={service.name}
              className={styles.piece}
              data-piece={service.piece}
              style={
                {
                  '--i': piece.index,
                  '--dx': `${piece.from[0]}px`,
                  '--dy': `${piece.from[1]}px`,
                } as CSSProperties
              }
            >
              <path d={piece.d} />
            </Link>
          );
        })}
      </svg>

      <div className={styles.captions} aria-hidden="true">
        <p className={styles.caption} data-caption="0">
          Seven disciplines, one team
        </p>
        {services.map((service) => (
          <p key={service.slug} className={styles.caption} data-caption={service.piece}>
            {service.name}
          </p>
        ))}
      </div>
    </div>
  );
}
