import type { Service } from '@/data/services';
import styles from './ServiceOutcomes.module.css';

export default function ServiceOutcomes({ service }: { service: Service }) {
  const [first, ...rest] = service.outcomes.items;

  return (
    <section className="section on-ink" aria-labelledby="outcomes-title">
      <div className={`container ${styles.layout}`}>
        <h2 id="outcomes-title" className={`heading ${styles.heading}`}>
          {service.outcomes.heading}
        </h2>
        <div className={styles.lead}>
          <h3 className="title">{first.title}</h3>
          <p className="lead">{first.body}</p>
        </div>
        {rest.map((item) => (
          <div key={item.title} className={styles.item}>
            <h3 className="heading">{item.title}</h3>
            <p className="soft">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
