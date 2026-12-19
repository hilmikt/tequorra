import type { CSSProperties } from 'react';
import { processSteps } from '@/data/home';
import styles from './Process.module.css';

export default function Process() {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="process-title" className="title">
            How we work
          </h2>
          <p className="lead">
            Four steps, in the same order for every project. The last one feeds straight back into the
            first.
          </p>
        </div>
        <ol className={styles.steps}>
          {processSteps.map((step, index) => (
            <li key={step.title} className={styles.step} style={{ '--n': index } as CSSProperties}>
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
              <div className={styles.text}>
                <h3 className={styles.name}>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <p className={styles.output}>
                <span className={styles.outputLabel}>You get</span>
                {step.output}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
