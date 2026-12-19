import Link from 'next/link';
import ClosingCta from '@/components/layout/ClosingCta';
import PageHeader from '@/components/ui/PageHeader';
import { serviceHref, type ServiceSlug } from '@/data/services';
import { pageMetadata } from '@/lib/seo';
import styles from './malaysia.module.css';

export const metadata = pageMetadata({
  title: 'Digital Marketing and Website Development Malaysia',
  description:
    'Website development, SEO, social media and performance marketing for Malaysian SMEs and clinics, from a remote digital marketing agency based in India.',
  path: '/malaysia',
});

const needs: { title: string; body: string; links: { slug: ServiceSlug; label: string }[] }[] = [
  {
    title: 'A website that works on a phone first',
    body: 'Many of your customers will only ever see the business on a mobile screen. We design for that view from the start, keep pages light, and put WhatsApp, directions and booking within reach of a thumb.',
    links: [{ slug: 'website-digital-experience', label: 'Website development' }],
  },
  {
    title: 'A strong result when people search nearby',
    body: 'Customers search by area: Petaling Jaya, Johor Bahru, George Town. We set up your Google Business Profile properly, keep your details consistent, and build pages for the places you serve.',
    links: [{ slug: 'seo-content', label: 'Local SEO services' }],
  },
  {
    title: 'WhatsApp that keeps up with you',
    body: 'WhatsApp is where many customers would rather ask, often after closing time. We set up prompt first replies, simple questions that qualify the lead, and a clear handover to your staff.',
    links: [{ slug: 'business-automation', label: 'WhatsApp Business integration' }],
  },
  {
    title: 'Campaigns planned around your calendar',
    body: 'Ramadan and Raya, Chinese New Year, Deepavali and school holidays all change when people buy and when they go quiet. We plan content, Meta and Google campaigns around the seasons that matter to you.',
    links: [
      { slug: 'performance-marketing', label: 'Performance marketing' },
      { slug: 'social-media-content', label: 'Social media management' },
    ],
  },
];

const questions = [
  {
    question: 'Do you have an office in Malaysia?',
    answer:
      'No. Our team is based in India and works remotely. We meet by video call, and coordinate local photographers or media support when a project needs someone on site.',
  },
  {
    question: 'Does the time difference cause problems?',
    answer:
      'Malaysia is two and a half hours ahead of India, so most of the working day overlaps. Calls can usually be arranged within your normal office hours.',
  },
  {
    question: 'Can you help clinics with advertising?',
    answer:
      'Yes, with care. Advertising for healthcare services in Malaysia is regulated, and some material needs approval before it is published. We plan time for that and prepare content with it in mind. Your clinic remains responsible for obtaining approvals.',
  },
  {
    question: 'Do we have to take every service?',
    answer:
      'No. Many projects begin with one clear need, such as a new website or a campaign. We will tell you if something else should come first, and the choice is yours.',
  },
];

export default function MalaysiaPage() {
  return (
    <>
      <PageHeader
        title="A digital partner for Malaysian SMEs"
        lead="Tequorra provides website development, SEO, social media and digital marketing for businesses in Malaysia. We work remotely from India, close to your time zone."
        trail={[{ name: 'Malaysia', path: '/malaysia' }]}
      />

      <section className="section on-white" aria-labelledby="needs-title">
        <div className="container">
          <h2 id="needs-title" className={`title ${styles.title}`}>
            Where we usually begin
          </h2>
          <div className={styles.needs}>
            {needs.map((need) => (
              <div key={need.title} className={styles.need}>
                <h3 className={styles.name}>{need.title}</h3>
                <div className={styles.body}>
                  <p className="soft">{need.body}</p>
                  <ul className={styles.links}>
                    {need.links.map((link) => (
                      <li key={link.slug}>
                        <Link href={serviceHref(link.slug)} className="link">
                          {link.label}
                          <span className="wedge wedge-right" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section on-ink" aria-labelledby="questions-title">
        <div className={`container ${styles.questions}`}>
          <h2 id="questions-title" className="title">
            Questions worth asking us
          </h2>
          <div className={styles.answers}>
            {questions.map((item) => (
              <div key={item.question} className={styles.answer}>
                <h3 className="heading">{item.question}</h3>
                <p className="soft">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Tell us about your business in Malaysia"
        body="Where you are, who you serve and what you would like more of. We will suggest where to begin and what it would involve."
      />
    </>
  );
}
