import { why } from '@/data/content';

export default function WhyTequorra() {
  return (
    <section className="why" id="why">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="tri" aria-hidden="true" />
            {why.eyebrow}
          </div>
          <h2>{why.headline}</h2>
          <p>{why.body}</p>
        </div>

        <div className="why-grid">
          {why.items.map((item) => (
            <div key={item.title} className="why-item">
              <div className="why-tri" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
