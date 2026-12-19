import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const weeks = [
  [
    ['Carousel', 'What to expect at your first visit'],
    ['Reel', 'Inside the treatment room'],
    ['Photo', 'Meet one of our therapists'],
  ],
  [
    ['Carousel', 'Three signs your desk is hurting your back'],
    ['Reel', 'One stretch for stiff shoulders'],
    ['Photo', 'New evening booking hours'],
  ],
  [
    ['Carousel', 'Sports massage or deep tissue?'],
    ['Reel', 'The question we hear every week'],
    ['Photo', 'A quiet corner of the centre'],
  ],
  [
    ['Carousel', 'How to prepare for your session'],
    ['Reel', 'Behind the scenes on shoot day'],
    ['Photo', 'What is on next month'],
  ],
];

export default function ContentMonth() {
  return (
    <FeatureFrame
      title="One shoot day, one month of posts"
      body="Most of a month’s content can come from a single well-planned day on site. This is how that might look for a wellness centre."
      caption="An example calendar. Formats, themes and posting frequency are set with you in the strategy stage."
    >
      <div className={styles.month}>
        {weeks.map((posts, index) => (
          <div key={index} className={styles.week}>
            <h3>Week {index + 1}</h3>
            <ul className={styles.posts}>
              {posts.map(([format, title]) => (
                <li key={title} className={styles.post} data-format={format}>
                  <span>{format}</span>
                  <strong>{title}</strong>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </FeatureFrame>
  );
}
