import TextLink from '@/components/ui/TextLink';
import WithWedge from '@/components/ui/WithWedge';
import { audiences } from '@/data/home';
import styles from './Audiences.module.css';

export default function Audiences() {
  return (
    <section className="section on-white" aria-labelledby="audience-title">
      <div className={`container ${styles.layout}`}>
        <h2 id="audience-title" className="heading">
          Who we work with
        </h2>
        <ul className={styles.list}>
          {audiences.map((audience) => (
            <li key={audience}>
              <WithWedge text={audience} wedgeClassName={styles.separator} />
            </li>
          ))}
        </ul>
        <div className={styles.note}>
          <p className="lead">
            Our team is based in India and works remotely with clients internationally. Small and
            medium businesses in Malaysia are a particular focus, and we coordinate local photography
            and media support when a project needs it.
          </p>
          <TextLink href="/malaysia">How we work with Malaysian businesses</TextLink>
        </div>
      </div>
    </section>
  );
}
