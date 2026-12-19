'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import Glyph from '@/components/brand/Glyph';
import Logo from '@/components/brand/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { contactCta, primaryNav, site } from '@/lib/site';
import type { NavService } from './nav';
import styles from './MobileMenu.module.css';

/**
 * Full-screen menu built on the native dialog element, which supplies the focus
 * trap, Escape handling and inert background without extra code.
 */
export default function MobileMenu({ services }: { services: NavService[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => dialogRef.current?.close();

  return (
    <div className={styles.root}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        Menu
        <span className="wedge" aria-hidden="true" />
      </button>

      <dialog ref={dialogRef} className={`on-ink ${styles.dialog}`} aria-label="Menu">
        <div className={styles.top}>
          <Link href="/" className={styles.logo} aria-label="Tequorra home" onClick={close}>
            <Logo />
          </Link>
          <button type="button" className={styles.trigger} onClick={close}>
            Close
          </button>
        </div>

        <nav aria-label="Mobile" className={styles.nav}>
          <ul className={styles.links}>
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.link}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  onClick={close}
                >
                  {item.label}
                </Link>
                {item.href === '/services' && (
                  <ul className={styles.services}>
                    {services.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          className={styles.service}
                          aria-current={pathname === service.href ? 'page' : undefined}
                          onClick={close}
                        >
                          <span className={styles.glyph}>
                            <Glyph piece={service.piece} />
                          </span>
                          {service.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.bottom}>
          <ButtonLink href={contactCta.href} onClick={close}>
            {contactCta.label}
          </ButtonLink>
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </div>
      </dialog>
    </div>
  );
}
