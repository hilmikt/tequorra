'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState, type FocusEvent, type PointerEvent } from 'react';
import Logo from '@/components/brand/Logo';
import Mark from '@/components/brand/Mark';
import { ButtonLink } from '@/components/ui/Button';
import { contactCta, primaryNav } from '@/lib/site';
import MobileMenu from './MobileMenu';
import type { NavService } from './nav';
import styles from './Header.module.css';

export default function Header({ services }: { services: NavService[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const current = (href: string) => {
    if (pathname === href) return 'page';
    return pathname.startsWith(`${href}/`) ? 'true' : undefined;
  };

  const close = () => {
    clearTimeout(closeTimer.current);
    setOpen(false);
  };

  // Hover opens the panel for a mouse only. Touch and keyboard use the toggle button.
  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  const onBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.logo} aria-label="Tequorra home">
          <Logo />
        </Link>

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {primaryNav.map((item) =>
              item.href === '/services' ? (
                <li
                  key={item.href}
                  className={styles.services}
                  onPointerEnter={onPointerEnter}
                  onPointerLeave={onPointerLeave}
                  onBlur={onBlur}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && open) {
                      close();
                      toggleRef.current?.focus();
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    className={styles.link}
                    aria-current={current(item.href)}
                    onClick={close}
                  >
                    {item.label}
                  </Link>
                  <button
                    ref={toggleRef}
                    type="button"
                    className={styles.toggle}
                    aria-expanded={open}
                    aria-controls="services-panel"
                    aria-label="Show all service categories"
                    onClick={() => setOpen((value) => !value)}
                  >
                    <span className="wedge" aria-hidden="true" />
                  </button>

                  <div id="services-panel" className={styles.panel} data-open={open}>
                    <div className={`container ${styles.panelInner}`}>
                      <div className={styles.panelMark}>
                        <Mark />
                      </div>
                      <ul className={styles.panelList}>
                        {services.map((service) => (
                          <li key={service.href} data-item={service.piece}>
                            <Link
                              href={service.href}
                              className={styles.panelLink}
                              aria-current={pathname === service.href ? 'page' : undefined}
                              onClick={close}
                            >
                              <span className={styles.panelName}>{service.name}</span>
                              <span className={styles.panelSummary}>{service.summary}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.link}
                    aria-current={current(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <ButtonLink href={contactCta.href} size="small" className={styles.cta}>
          {contactCta.label}
        </ButtonLink>

        <MobileMenu services={services} />
      </div>
    </header>
  );
}
