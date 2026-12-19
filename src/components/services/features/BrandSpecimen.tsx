import Mark from '@/components/brand/Mark';
import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

export default function BrandSpecimen() {
  return (
    <FeatureFrame
      title="A brand system, using ours as the example"
      body="Four decisions shape every page of this website. Yours will be different, but it will have the same job: making the next design decision obvious."
    >
      <div className={styles.specimen}>
        <div className={`${styles.panel} ${styles.panelMark}`}>
          <Mark />
          <div>
            <h3>One mark, seven pieces</h3>
            <p className="soft">
              Our logo divides into seven shapes, one for each service. They become the symbols,
              crops and diagrams you see across the site.
            </p>
          </div>
        </div>
        <div className={styles.panel}>
          <p className={styles.letters} aria-hidden="true">
            Aa<span>Aa</span>
          </p>
          <div>
            <h3>One typeface, two widths</h3>
            <p className="soft">
              Archivo, set wide for headlines and at normal width for reading. The contrast comes from
              proportion, so there is no need for a second family.
            </p>
          </div>
        </div>
        <div className={styles.panel}>
          <div className={styles.swatches}>
            <span style={{ background: '#121411', color: '#f2f4f0' }}>Ink</span>
            <span style={{ background: '#f2f4f0', boxShadow: 'inset 0 0 0 1px #cfd4ca' }}>Paper</span>
            <span style={{ background: '#ffb81c' }} />
          </div>
          <div>
            <h3>Two neutrals and a marigold</h3>
            <p className="soft">A colour at home in both India and Malaysia, used sparingly so it always points at something.</p>
          </div>
        </div>
        <div className={styles.panel}>
          <div className={styles.shape} aria-hidden="true">
            <i />
            <i />
          </div>
          <div>
            <h3>One curve, one wedge</h3>
            <p className="soft">Both come from the logo. Together they make every button.</p>
          </div>
        </div>
      </div>
    </FeatureFrame>
  );
}
