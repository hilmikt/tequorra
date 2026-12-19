import TextLink from '@/components/ui/TextLink';
import ProjectCard from '@/components/work/ProjectCard';
import { projects } from '@/data/projects';
import styles from './SelectedWork.module.css';

export default function SelectedWork() {
  return (
    <section className="section" aria-labelledby="work-title">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <h2 id="work-title" className="title">
              Selected work
            </h2>
            <p className="lead">
              Six projects for ventures, consultancies, a travel agency, a coworking space and
              an institutional trading product.
            </p>
            <TextLink href="/work">See the full portfolio</TextLink>
          </div>
          {projects.map((project) => (
            <div key={project.id} className={styles.item}>
              <ProjectCard
                project={project}
                sizes="(min-width: 90rem) 46rem, (min-width: 48rem) 50vw, 92vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
