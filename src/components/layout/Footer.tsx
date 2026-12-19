import Link from 'next/link';
import Logo from '@/components/brand/Logo';
import { primaryNav, site } from '@/lib/site';
import { navServices } from './nav';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={`on-ink ${styles.footer}`}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.identity}>
          <Link href="/" className={styles.logo} aria-label="Tequorra home">
            <Logo />
          </Link>
          <p className={styles.positioning}>{site.positioning}</p>
        </div>

        <nav aria-label="Services" className={styles.services}>
          <h2 className={styles.heading}>Services</h2>
          <ul className={styles.list}>
            {navServices.map((service) => (
              <li key={service.href}>
                <Link href={service.href}>{service.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className={styles.heading}>Company</h2>
          <ul className={styles.list}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/malaysia">Malaysia</Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Get in touch</h2>
          <ul className={styles.list}>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book a discovery call
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <span className="visually-hidden">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        <p>© {new Date().getFullYear()} Tequorra. All rights reserved.</p>
        <Link href="/privacy">Privacy policy</Link>
      </div>
    </footer>
  );
}
