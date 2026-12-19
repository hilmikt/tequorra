import ClosingCta from '@/components/layout/ClosingCta';
import PageHeader from '@/components/ui/PageHeader';
import Portfolio from '@/components/work/Portfolio';
import { pageMetadata } from '@/lib/seo';
import styles from './work.module.css';

export const metadata = pageMetadata({
  title: 'Our Work: Websites and Digital Projects',
  description:
    'Websites and digital products by Tequorra, including The Travel Shopee, Kubz Coworking, AX Ventures, Guidance Arc Consultancy, The Growth Company and Penumbra.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <>
      <PageHeader
        title="Work you can click through"
        lead="Six websites and products for six very different businesses, from a coworking space to a trading prototype."
        trail={[{ name: 'Work', path: '/work' }]}
      />
      <section className={styles.section} aria-label="Projects">
        <Portfolio />
      </section>
      <ClosingCta
        heading="Your project could sit here next"
        body="Tell us what you are building, who it is for and when you need it. We will reply with questions and a suggested way forward."
        service="website-digital-experience"
      />
    </>
  );
}
