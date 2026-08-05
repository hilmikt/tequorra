import { services } from '@/data/content';

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="tri" aria-hidden="true" />
            {services.eyebrow}
          </div>
          <h2>{services.headline}</h2>
          <p>{services.body}</p>
        </div>

        <div className="service-list" role="list">
          {services.items.map((item) => (
            <div
              key={item.num}
              className="service-row"
              role="listitem"
              id={`service-${item.num}`}
            >
              <span className="service-num">{item.num}</span>
              <span className="service-name">{item.name}</span>
              <span className="service-arrow" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
