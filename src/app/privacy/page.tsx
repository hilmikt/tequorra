import PageHeader from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import styles from './privacy.module.css';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'What information the Tequorra website handles when you send an enquiry or book a call, why we use it, who processes it and how to have it removed.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        title="Privacy policy"
        lead="This page explains what happens to the information you share with us through this website."
        trail={[{ name: 'Privacy policy', path: '/privacy' }]}
      />
      <div className={`on-white ${styles.page}`}>
        <div className={`container ${styles.content}`}>
          <section>
            <h2>What we collect</h2>
            <p>
              When you contact us, we receive the details you choose to give: your name, business
              name, email address, website, the services you are interested in and your message.
            </p>
            <p>
              This website does not use advertising or analytics cookies. Our hosting provider
              processes technical information, such as IP addresses, to deliver and secure the site.
            </p>
          </section>
          <section>
            <h2>How we use it</h2>
            <p>
              We use your details to reply to your enquiry, prepare a proposal if you ask for one, and
              keep a record of our conversation. We do not sell your information.
            </p>
          </section>
          <section>
            <h2>Services that process it for us</h2>
            <p>
              Enquiries reach us by email, so our email providers handle the messages. Discovery calls
              are booked through Calendly, which collects the details you enter on its own page under
              its own privacy policy. Portfolio links lead to websites we do not control.
            </p>
          </section>
          <section>
            <h2>Where it goes and how long we keep it</h2>
            <p>
              Our team is based in India, so your information may be processed there and in the
              countries where our providers operate. We keep enquiries for as long as we need them to
              deal with your request and any work that follows.
            </p>
          </section>
          <section>
            <h2>Your choices</h2>
            <p>
              You can ask to see, correct or delete the information we hold about you. Write to{' '}
              <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
