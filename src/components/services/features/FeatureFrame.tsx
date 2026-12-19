import type { ReactNode } from 'react';
import styles from './features.module.css';

type FeatureFrameProps = { title: string; body: string; caption?: string; children: ReactNode };

export default function FeatureFrame({ title, body, caption, children }: FeatureFrameProps) {
  return (
    <section className="section on-white" aria-labelledby="feature-title">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="feature-title" className="title">
            {title}
          </h2>
          <p className="lead">{body}</p>
        </div>
        {children}
        {caption && <p className={styles.caption}>{caption}</p>}
      </div>
    </section>
  );
}
