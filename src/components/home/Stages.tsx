import Link from 'next/link';
import Mark from '@/components/brand/Mark';
import type { PieceIndex } from '@/components/brand/geometry';
import { stages } from '@/data/home';
import { getService, serviceHref } from '@/data/services';
import styles from './Stages.module.css';

const piecesUpTo = (count: number) =>
  Array.from({ length: count }, (_, index) => (index + 1) as PieceIndex);

export default function Stages() {
  return (
    <section className="section on-white" aria-labelledby="stages-title">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="stages-title" className="title">
            From brand to growth, as one connected system
          </h2>
          <p className="lead">
            A new logo will not fix a slow website, and a bigger ad budget will not fix a confusing
            one. We plan the five parts together, so early work keeps paying off later.
          </p>
        </div>

        <ol className={styles.stages}>
          {stages.map((stage) => (
            <li key={stage.name} className={`rise ${styles.stage}`}>
              <div className={styles.mark}>
                <Mark lit={piecesUpTo(stage.pieces)} />
              </div>
              <div className={styles.text}>
                <h3 className="heading">{stage.name}</h3>
                <p className="soft">{stage.body}</p>
                <p className={styles.handover}>
                  <span className="wedge wedge-right" aria-hidden="true" />
                  <span>
                    <span className="visually-hidden">Hands over: </span>
                    {stage.handsOver}
                  </span>
                </p>
                <ul className={styles.links}>
                  {stage.services.map((slug) => (
                    <li key={slug}>
                      <Link href={serviceHref(slug)}>{getService(slug)?.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
