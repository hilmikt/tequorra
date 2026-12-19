import { ButtonLink } from '@/components/ui/Button';
import TextLink from '@/components/ui/TextLink';
import { contactCta } from '@/lib/site';
import HeroMark from './HeroMark';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={`container ${styles.hero}`}>
      <div className={styles.copy}>
        <h1 className="display">Brand, website and marketing that work as one.</h1>
        <p className="lead">
          Tequorra builds and runs the digital side of your business, from identity and website to
          search, advertising and enquiries.
        </p>
        <div className="actions">
          <ButtonLink href={contactCta.href}>{contactCta.label}</ButtonLink>
          <TextLink href="/work">Explore our work</TextLink>
        </div>
      </div>
      <div className={`on-marigold ${styles.panel}`}>
        <HeroMark />
      </div>
    </section>
  );
}
