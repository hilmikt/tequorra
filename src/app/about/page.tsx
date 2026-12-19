import Mark from '@/components/brand/Mark';
import ClosingCta from '@/components/layout/ClosingCta';
import PageHeader from '@/components/ui/PageHeader';
import TextLink from '@/components/ui/TextLink';
import { pageMetadata } from '@/lib/seo';
import styles from './about.module.css';

export const metadata = pageMetadata({
  title: 'About Us: An India-Based Digital Solutions Company',
  description:
    'Tequorra is an India-based, technology-first digital solutions company with an international focus. Read how we think, how our remote team works and who we work with.',
  path: '/about',
});

const working = [
  {
    title: 'One point of contact',
    body: 'A single person knows your project from end to end and brings in specialists as they are needed.',
  },
  {
    title: 'A shared plan, kept current',
    body: 'You can see what is in progress, what is waiting on you and what comes next, without asking.',
  },
  {
    title: 'Regular calls, written follow-ups',
    body: 'We agree a rhythm that suits your time zone, and put decisions in writing afterwards.',
  },
  {
    title: 'Local hands where it matters',
    body: 'When a project needs photography or video on site, we coordinate local media support.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="We look after the whole digital side of a business"
        lead="Tequorra is a technology-first digital solutions and growth company. Our team is based in India, and our clients can be anywhere."
        trail={[{ name: 'About', path: '/about' }]}
      />

      <section className="section on-white" aria-labelledby="story-title">
        <div className={`container ${styles.story}`}>
          <h2 id="story-title" className="title">
            Why Tequorra exists
          </h2>
          <div className={`prose ${styles.large}`}>
            <p>
              A growing business rarely has a digital problem in just one place. The logo came from a
              friend, the website from a freelancer, the ads from an agency and the social accounts
              from whoever had time. Each part might be fine. Nobody is responsible for the result.
            </p>
            <p>
              Tequorra was set up to close that gap between what a business wants to achieve and what
              its digital presence delivers. We bring strategy, design, technology and marketing into
              one team, so the parts are planned together and judged together.
            </p>
            <p>
              We call ourselves an end-to-end digital presence and growth partner. In practice, that
              means we care about what happens after the website goes live: who finds it, who gets in
              touch, and how quickly someone replies.
            </p>
          </div>
        </div>
      </section>

      <section className={`on-marigold ${styles.mark}`} aria-labelledby="mark-title">
        <div className={`container ${styles.markLayout}`}>
          <div className={styles.markFigure}>
            <Mark />
          </div>
          <div className={styles.markCopy}>
            <h2 id="mark-title" className="title">
              The logo is the business model
            </h2>
            <p className="lead">
              Our mark divides into seven pieces, and we offer seven services. Any one of them is
              useful alone. Put together, they read as a single thing, and that is how your brand
              should feel to a customer.
            </p>
            <TextLink href="/services">See the seven services</TextLink>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="belief-title">
        <div className={`container ${styles.beliefs}`}>
          <h2 id="belief-title" className="title">
            How we approach the work
          </h2>
          <div className={styles.belief}>
            <h3 className={styles.statement}>Understand the business first.</h3>
            <p className="soft">
              We start with how you earn money and who decides to buy. Design and channel choices come
              out of those answers.
            </p>
          </div>
          <div className={styles.belief}>
            <h3 className={styles.statement}>Use technology where it earns its place.</h3>
            <p className="soft">
              We build with modern tools and automate what we sensibly can. If a simple page or a
              phone call solves it, we will say so.
            </p>
          </div>
          <div className={styles.belief}>
            <h3 className={styles.statement}>Be honest about what we know.</h3>
            <p className="soft">
              We do not promise rankings or invent numbers. We tell you what we expect, measure what
              happens and change course when the evidence says to.
            </p>
          </div>
        </div>
      </section>

      <section className="section on-ink" aria-labelledby="remote-title">
        <div className={`container ${styles.remote}`}>
          <div className={styles.remoteIntro}>
            <h2 id="remote-title" className="title">
              What working with a remote team is like
            </h2>
            <p className="lead">
              We serve international clients from India, with a particular focus on small and medium
              businesses in Malaysia. Distance works when communication is organized.
            </p>
            <TextLink href="/malaysia">Working with us from Malaysia</TextLink>
          </div>
          <div className={styles.working}>
            {working.map((item) => (
              <div key={item.title}>
                <h3 className="heading">{item.title}</h3>
                <p className="soft">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        heading="Let us hear about your business"
        body="The first conversation is about you: what you do, what is working and what is not. Bring questions, and expect some back."
      />
    </>
  );
}
