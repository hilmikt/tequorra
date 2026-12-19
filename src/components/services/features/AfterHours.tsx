import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const lanes = ['Customer', 'Automatic', 'Your team'] as const;

const events: { lane: (typeof lanes)[number]; when: string; text: string }[] = [
  { lane: 'Customer', when: '9:40 pm', text: 'Sends a WhatsApp message asking about a treatment.' },
  {
    lane: 'Automatic',
    when: '9:40 pm',
    text: 'A reply thanks them, explains when the clinic opens and asks which treatment and day they prefer.',
  },
  { lane: 'Customer', when: '9:42 pm', text: 'Answers both questions in two taps.' },
  {
    lane: 'Automatic',
    when: '9:42 pm',
    text: 'The details are saved as a new enquiry and assigned to the front desk.',
  },
  {
    lane: 'Your team',
    when: '8:45 am',
    text: 'The receptionist opens the overnight list and calls back with everything already in view.',
  },
  {
    lane: 'Automatic',
    when: 'The day before',
    text: 'An appointment reminder goes out, with an easy way to reschedule.',
  },
];

export default function AfterHours() {
  return (
    <FeatureFrame
      title="What happens to a message sent at 9:40 pm"
      body="Software handles the parts that follow a rule. The conversation that matters still happens between two people."
      caption="An example workflow for a clinic. Times and steps are illustrative."
    >
      <div className={styles.laneHeads} aria-hidden="true">
        {lanes.map((lane) => (
          <span key={lane}>{lane}</span>
        ))}
      </div>
      <ol className={styles.lanes}>
        {events.map((event, index) => (
          <li key={event.text} className={styles.event} data-lane={event.lane} data-last={index === events.length - 1 || undefined}>
            <span className={styles.when}>
              {event.when}
              <span className={styles.lane}>, {event.lane.toLowerCase()}</span>
            </span>
            {event.text}
          </li>
        ))}
      </ol>
    </FeatureFrame>
  );
}
