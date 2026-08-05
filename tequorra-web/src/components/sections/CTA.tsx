import { cta } from '@/data/content';

export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      {/* Decorative triangle */}
      <div className="cta-tri" aria-hidden="true" />

      <div className="wrap">
        <h2>{cta.headline}</h2>
        <p>{cta.body}</p>

        <div className="cta-actions">
          <a
            href={cta.primaryCta.href}
            className="btn btn-solid btn-light"
            id="cta-primary-btn"
          >
            {cta.primaryCta.label}
            <span className="tri" aria-hidden="true" />
          </a>
          <a
            href={cta.secondaryCta.href}
            className="btn btn-ghost btn-light"
            id="cta-secondary-btn"
          >
            {cta.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
