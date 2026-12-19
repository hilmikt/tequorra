import type { CSSProperties } from 'react';
import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const steps = [
  {
    name: 'Audience',
    check: 'Are we reaching people who could realistically buy?',
    problem: 'Targeting so broad that the budget goes to the curious.',
  },
  {
    name: 'Ad',
    check: 'Is the offer clear to someone who has never heard of you?',
    problem: 'A nice design that never says what is being sold.',
  },
  {
    name: 'Landing page',
    check: 'Does the page continue what the ad started?',
    problem: 'Every click goes to the home page, and people leave.',
  },
  {
    name: 'Enquiry',
    check: 'How little can we ask and still know who is serious?',
    problem: 'A long form, or a WhatsApp button that does not work.',
  },
  {
    name: 'Follow-up',
    check: 'How quickly does a person reply, and what do they say?',
    problem: 'A good lead waits two days and books elsewhere.',
  },
];

export default function EnquiryPath() {
  return (
    <FeatureFrame
      title="Where campaigns win or lose the enquiry"
      body="We review all five steps before recommending a bigger budget. Fixing the weakest one is often cheaper than buying more clicks."
    >
      <ol className={styles.path}>
        {steps.map((step, index) => (
          <li key={step.name} className={styles.step} style={{ '--n': index } as CSSProperties}>
            <h3 className="heading">{step.name}</h3>
            <p className="soft">
              <strong>We ask</strong>
              {step.check}
            </p>
            <p className="soft">
              <strong>What often goes wrong</strong>
              {step.problem}
            </p>
          </li>
        ))}
      </ol>
    </FeatureFrame>
  );
}
