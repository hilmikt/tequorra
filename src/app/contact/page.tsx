import { Suspense } from 'react';
import { EnquiryForm, EnquiryFormFromUrl, type DeliveryMode } from '@/components/contact/EnquiryForm';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import TextLink from '@/components/ui/TextLink';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import styles from './contact.module.css';

export const metadata = pageMetadata({
  title: 'Contact Us to Discuss Your Project',
  description:
    'Tell Tequorra about your website, branding, SEO, social media, advertising or automation project. Send an enquiry or book a 30-minute discovery call.',
  path: '/contact',
});

export default function ContactPage() {
  const mode: DeliveryMode =
    process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL ? 'server' : 'email-app';

  return (
    <div className={`container ${styles.layout}`}>
      <div className={styles.copy}>
        <Breadcrumbs trail={[{ name: 'Contact', path: '/contact' }]} />
        <h1 className={`display ${styles.title}`}>Tell us about your project</h1>
        <p className="lead">
          A few lines are enough to begin. Share what you have, what you want to change and anything
          you have already tried.
        </p>
        <div className={styles.routes}>
          <div className={styles.route}>
            <h2 className="heading">Prefer to talk?</h2>
            <p className="soft">
              Choose a time for a 30-minute discovery call and tell us about the business directly.
            </p>
            <TextLink href={site.calendlyUrl}>Book a discovery call</TextLink>
          </div>
          <div className={styles.route}>
            <h2 className="heading">Prefer to write?</h2>
            <p className="soft">Email us directly, with any files that help explain the project.</p>
            <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          </div>
        </div>
      </div>
      <div className={styles.form}>
        <Suspense fallback={<EnquiryForm mode={mode} />}>
          <EnquiryFormFromUrl mode={mode} />
        </Suspense>
      </div>
    </div>
  );
}
