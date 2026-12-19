import type { Service } from '@/data/services';
import styles from './ServiceOverview.module.css';

export default function ServiceOverview({ service }: { service: Service }) {
  return (
    <section className="section on-white" aria-labelledby="overview-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.main}>
          <h2 id="overview-title" className="title">
            {service.overview.heading}
          </h2>
          <div className="prose">
            {service.overview.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className={styles.signals}>
          <h3 className="heading">{service.signals.heading}</h3>
          <ul className={styles.list}>
            {service.signals.items.map((item) => (
              <li key={item}>
                <span className="wedge wedge-right" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
