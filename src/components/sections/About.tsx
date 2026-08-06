import Image from 'next/image';
import { about } from '@/data/content';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <div className="about-grid">
          {/* Visual — black square with centered white logo */}
          <div className="about-visual" aria-label="Tequorra logo on dark background">
            <Image
              src="/images/logo-icon-white-bgremoved.png"
              alt="Tequorra"
              width={200}
              height={200}
              style={{ width: '46%', height: 'auto' }}
            />
          </div>

          {/* Copy */}
          <div className="about-copy">
            <div className="eyebrow" style={{ marginBottom: '18px' }}>
              <span className="tri" aria-hidden="true" />
              {about.eyebrow}
            </div>

            <h2>{about.headline}</h2>

            {about.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}

            <a href={about.cta.href} className="btn btn-ghost" id="about-cta">
              {about.cta.label}
              <span className="tri" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
