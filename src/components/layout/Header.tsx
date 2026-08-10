'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

const ALL_OBSERVED_SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'why', label: 'Why Us' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState<string>('work');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -50% 0px',
      threshold: 0,
    };

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    ALL_OBSERVED_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeLabel = ALL_OBSERVED_SECTIONS.find((s) => s.id === activeSection)?.label || 'Work';

  return (
    <header className="site-header">
      <nav className="site-nav">
        <div className="nav-left">
          {/* Logo */}
          <Link href="/" className="logo" aria-label="Tequorra home">
            <Image
              src="/images/logo-black-alt-bgremoved.png"
              alt="Tequorra"
              width={140}
              height={40}
              priority
              className="logo-img"
            />
          </Link>

          {/* Mobile Breadcrumb */}
          <div className="nav-breadcrumb" aria-label="Breadcrumb navigation">
            <span className="breadcrumb-sep">/</span>
            <button
              type="button"
              className="breadcrumb-active-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-label="Toggle section navigation menu"
            >
              <span className="breadcrumb-current">{activeLabel}</span>
              <span className={`breadcrumb-chevron ${menuOpen ? 'open' : ''}`}>▼</span>
            </button>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <ul className="nav-links">
          {SECTIONS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA & Mobile Menu Button */}
        <div className="nav-right">
          <a href="#contact" className="btn btn-solid nav-cta-btn" id="nav-cta-btn">
            Get Started
            <span className="tri" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`hamburger ${menuOpen ? 'is-active' : ''}`}>
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <div className={`mobile-nav-drawer ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-nav-breadcrumb-header">
          <span className="mobile-nav-breadcrumb-title">Navigation Path</span>
          <span className="breadcrumb-path">Home / <strong>{activeLabel}</strong></span>
        </div>
        <ul className="mobile-nav-list">
          {SECTIONS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-nav-label">{item.label}</span>
                {activeSection === item.id && <span className="mobile-active-dot" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="mobile-drawer-footer">
          <a
            href="#contact"
            className="btn btn-solid btn-full"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
            <span className="tri" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
