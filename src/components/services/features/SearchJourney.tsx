import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const searches = [
  {
    query: 'how long does teeth whitening last',
    intent: 'They are learning.',
    answer: 'A clear article, written with one of the clinic’s dentists, that answers the question in the first paragraph.',
  },
  {
    query: 'clear aligners price malaysia',
    intent: 'They are comparing.',
    answer: 'A treatment page that explains what affects the cost, who it suits and what the first visit involves.',
  },
  {
    query: 'dentist near me open sunday',
    intent: 'They are ready.',
    answer: 'An accurate Google Business Profile with the right hours, recent photos and a working phone number.',
  },
  {
    query: 'clinic name + reviews',
    intent: 'They are checking.',
    answer: 'Genuine reviews with replies, and an about page that shows the people behind the treatment.',
  },
];

export default function SearchJourney() {
  return (
    <FeatureFrame
      title="Four searches on the way to one appointment"
      body="One patient can search several times before booking. Each search needs a different answer, and a good SEO plan covers all of them."
      caption="An illustrative example for a dental clinic. Your own keyword research will show different phrases and priorities."
    >
      <ol className={styles.searches}>
        {searches.map((search) => (
          <li key={search.query} className={`rise ${styles.search}`}>
            <h3 className={styles.query}>{search.query}</h3>
            <p className={`soft ${styles.answer}`}>
              <strong style={{ color: 'var(--text)' }}>{search.intent}</strong>
              {search.answer}
            </p>
          </li>
        ))}
      </ol>
    </FeatureFrame>
  );
}
