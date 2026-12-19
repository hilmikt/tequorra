import { principles } from '@/data/home';
import styles from './Why.module.css';

function Principles({ items }: { items: typeof principles }) {
  return items.map((principle) => (
    <div key={principle.title} className={`rise ${styles.item}`}>
      <h3 className={styles.name}>{principle.title}</h3>
      <p className="soft">{principle.body}</p>
    </div>
  ));
}

export default function Why() {
  return (
    <section className="section on-white" aria-labelledby="why-title">
      <div className={`container ${styles.grid}`}>
        <div className={styles.column}>
          <h2 id="why-title" className={`title ${styles.title}`}>
            Why bring it all to one team
          </h2>
          <Principles items={principles.slice(0, 3)} />
        </div>
        <div className={styles.column}>
          <Principles items={principles.slice(3)} />
        </div>
      </div>
    </section>
  );
}
