import FeatureFrame from './FeatureFrame';
import styles from './features.module.css';

const types = [
  {
    name: 'Landing page',
    when: 'You have one offer, one audience and one action in mind, often with an ad campaign behind it.',
    contains: 'A single focused page, a form or WhatsApp link, and conversion tracking.',
  },
  {
    name: 'Business website',
    when: 'Customers need to understand several services and decide if they trust you before they call.',
    contains: 'A page for each service, an about page, contact routes and local search foundations.',
  },
  {
    name: 'Corporate or portfolio website',
    when: 'Partners, investors or larger clients will judge the company by its site.',
    contains: 'Company story, people, projects, and a structure that can grow with new divisions.',
  },
  {
    name: 'Web application',
    when: 'People need to do something on the site, such as book, log in, calculate or manage.',
    contains: 'User accounts, custom logic, integrations, and a release plan in stages.',
  },
];

export default function WebsiteTypes() {
  return (
    <FeatureFrame
      title="Which kind of website do you need?"
      body="Paying for more site than you need is as common as building too little. These four cover most projects."
    >
      <div className={styles.types}>
        {types.map((type) => (
          <div key={type.name} className={styles.type}>
            <h3 className="heading">{type.name}</h3>
            <dl>
              <div>
                <dt>Choose it when</dt>
                <dd>{type.when}</dd>
              </div>
              <div>
                <dt>It usually contains</dt>
                <dd>{type.contains}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </FeatureFrame>
  );
}
