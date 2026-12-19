import type { Offering, Service } from '@/data/services';
import styles from './Offerings.module.css';

export type OfferingsVariant = 'ledger' | 'tiles' | 'guided';

type OfferingsProps = {
  service: Service;
  /**
   * ledger: wide rows, for a set of parallel disciplines.
   * tiles: coloured panels, for creative and founder work.
   * guided: a sticky index beside long-form entries.
   */
  variant: OfferingsVariant;
};

function Includes({ offering }: { offering: Offering }) {
  return (
    <div className={styles.includes}>
      <h4 className={styles.label}>What it covers</h4>
      <ul className={styles.items}>
        {offering.includes.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function Deliverable({ offering }: { offering: Offering }) {
  return (
    <div className={styles.deliverable}>
      <h4 className={styles.label}>What you receive</h4>
      <p>{offering.deliverable}</p>
    </div>
  );
}

export default function Offerings({ service, variant }: OfferingsProps) {
  return (
    <section className={`section ${styles[variant]}`} aria-labelledby="offerings-title">
      <div className="container">
        <h2 id="offerings-title" className={`title ${styles.title}`}>
          {service.offeringsHeading}
        </h2>
        <div className={styles.layout}>
          {variant === 'guided' && (
            <nav className={styles.index} aria-label="Services on this page">
              <ul className={styles.indexList}>
                {service.offerings.map((offering) => (
                  <li key={offering.id}>
                    <a href={`#${offering.id}`}>{offering.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className={styles.entries} data-count={service.offerings.length}>
            {service.offerings.map((offering) => (
              <article key={offering.id} id={offering.id} className={styles.entry}>
                <div className={styles.intro}>
                  <h3 className={styles.name}>{offering.name}</h3>
                  <p className={styles.description}>{offering.description}</p>
                </div>
                <div className={styles.detail}>
                  <Includes offering={offering} />
                  <Deliverable offering={offering} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
