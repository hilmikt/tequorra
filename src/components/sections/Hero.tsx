import Image from 'next/image';
import { hero } from '@/data/content';

export default function Hero() {
  return (
    <section className="hero" id="work">
      {/* Decorative triangle */}
      <div className="hero-tri" aria-hidden="true" />

      <div className="wrap">
        <div className="hero-grid">
          {/* Left column */}
          <div>
            <div className="eyebrow hero-eyebrow">
              <span className="tri" aria-hidden="true" />
              {hero.eyebrow}
            </div>

            <h1>{hero.headline}</h1>

            <p className="hero-copy">{hero.body}</p>

            <div className="hero-actions">
              <a
                href={hero.primaryCta.href}
                className="btn btn-solid"
                id="hero-primary-cta"
              >
                {hero.primaryCta.label}
                <span className="tri" aria-hidden="true" />
              </a>
              <a
                href={hero.secondaryCta.href}
                className="btn btn-ghost"
                id="hero-secondary-cta"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* Right column - floating logo mark */}
          <div className="hero-side">
            <Image
              src="/images/logo-icon-black-bgremoved.png"
              alt="Tequorra mark"
              width={250}
              height={250}
              className="hero-mark"
              priority
            />
            <p className="hero-mark-cap">{hero.markCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
