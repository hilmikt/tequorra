import type { Metadata } from 'next';
import Mark from '@/components/brand/Mark';
import { ButtonLink } from '@/components/ui/Button';
import TextLink from '@/components/ui/TextLink';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Tequorra' },
  description: 'The page you were looking for does not exist or has moved.',
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className={`container ${styles.layout}`}>
      <div className={styles.copy}>
        <h1 className="display">A piece is missing</h1>
        <p className="lead">
          This page does not exist, or it has moved. These should get you back on track.
        </p>
        <div className="actions">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <TextLink href="/services">See our services</TextLink>
        </div>
      </div>
      <div className={styles.mark}>
        <Mark lit={[1, 2, 3, 4, 6, 7]} />
      </div>
    </div>
  );
}
