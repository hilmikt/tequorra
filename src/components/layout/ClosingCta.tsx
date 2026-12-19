import { MARK_SOLID } from '@/components/brand/geometry';
import { ButtonLink } from '@/components/ui/Button';
import TextLink from '@/components/ui/TextLink';
import type { ServiceSlug } from '@/data/services';
import { contactCta, site } from '@/lib/site';
import styles from './ClosingCta.module.css';

type ClosingCtaProps = {
  heading: string;
  body: string;
  /** Preselects this service in the enquiry form. */
  service?: ServiceSlug;
};

/** Closing section on every page. On wide screens the stem of the mark runs down into the footer. */
export default function ClosingCta({ heading, body, service }: ClosingCtaProps) {
  return (
    <section className={`on-marigold ${styles.section}`} aria-labelledby="cta-title">
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <h2 id="cta-title" className="title">
            {heading}
          </h2>
          <p className="lead">{body}</p>
          <div className="actions">
            <ButtonLink href={service ? `${contactCta.href}?service=${service}` : contactCta.href}>
              {contactCta.label}
            </ButtonLink>
            <TextLink href={site.calendlyUrl}>Book a discovery call</TextLink>
          </div>
        </div>
        <svg className={styles.mark} viewBox="0 0 466 290" aria-hidden="true" focusable="false">
          <path d={MARK_SOLID} fill="currentColor" />
        </svg>
      </div>
    </section>
  );
}
