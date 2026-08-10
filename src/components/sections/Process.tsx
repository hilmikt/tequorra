import { process } from '@/data/content';

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">
            <span className="tri" aria-hidden="true" />
            {process.eyebrow}
          </div>
          <h2>{process.headline}</h2>
          <p>{process.body}</p>
        </div>

        <div className="process-track">
          {process.steps.map((step, i) => (
            <div
              key={step.index}
              className="process-step"
              id={`process-step-${step.index}`}
            >
              <p className="process-index">{step.index}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {/* Arrow connector between steps */}
              {i < process.steps.length - 1 && (
                <div className="process-connector" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <p className="process-note">
          <em>{process.note}</em>
        </p>
      </div>
    </section>
  );
}
