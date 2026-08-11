'use client';

import { cta } from '@/data/content';

export default function CTA() {
  return (
    <section className="cta-section" id="contact">
      {/* Decorative triangle */}
      <div className="cta-tri" aria-hidden="true" />

      <div className="wrap">
        <div className="cta-header">
          <div className="eyebrow eyebrow-center">
            <span className="tri" aria-hidden="true" />
            {cta.eyebrow}
          </div>
          <h2>{cta.headline}</h2>
          <p>{cta.body}</p>
        </div>

        {/* Embedded Calendly Frame Container */}
        <div className="calendly-frame-wrap">
          <iframe
            src={`${cta.calendlyUrl}?embed_domain=${typeof window !== 'undefined' ? window.location.hostname : 'localhost'}&hide_landing_page_details=0&hide_gdpr_banner=1`}
            width="100%"
            height="720"
            frameBorder="0"
            title="Schedule a Discovery Call with Tequorra"
            className="calendly-iframe"
          />
        </div>
      </div>
    </section>
  );
}
