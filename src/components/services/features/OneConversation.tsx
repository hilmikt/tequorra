import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const uses = [
  {
    name: 'LinkedIn posts',
    body: 'Individual ideas and stories from the conversation, each edited into a post you approve.',
  },
  { name: 'Short videos', body: 'The clearest moments, trimmed and captioned for people who watch without sound.' },
  { name: 'An article', body: 'The full argument, published on your website where search engines can find it.' },
  { name: 'Sales notes', body: 'Your best explanations, written down so the rest of the team can use them.' },
];

export default function OneConversation() {
  return (
    <FeatureFrame
      title="You talk. We do the writing."
      body="Most founders do not have hours each week for content, and they should not need them. We record one focused conversation and work from that."
    >
      <div className={styles.conversation}>
        <div className={styles.source}>
          <h3 className="title">One recorded conversation</h3>
          <p>We bring the questions. You answer the way you would with a client.</p>
        </div>
        <div className={styles.uses}>
          {uses.map((use) => (
            <div key={use.name} className={styles.use}>
              <h3>{use.name}</h3>
              <p className="soft">{use.body}</p>
            </div>
          ))}
        </div>
      </div>
    </FeatureFrame>
  );
}
