import Image from 'next/image';
import Link from 'next/link';
import { nav } from '@/data/content';

export default function Header() {
  return (
    <header className="site-header">
      <nav className="site-nav">
        {/* Logo */}
        <Link href="/" className="logo" aria-label="Tequorra home">
          <Image
            src="/images/logo-black-alt-bgremoved.png"
            alt="Tequorra"
            width={300}
            height={100}
            style={{ height: '52px', width: 'auto' }}
            priority
          />
        </Link>

        {/* Nav Links */}
        <ul className="nav-links">
          {nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="nav-cta">
          <a href={nav.cta.href} className="btn btn-solid" id="nav-cta-btn">
            {nav.cta.label}
            <span className="tri" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
