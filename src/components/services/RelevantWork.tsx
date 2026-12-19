import TextLink from '@/components/ui/TextLink';
import ProjectCard from '@/components/work/ProjectCard';
import { projectsById } from '@/data/projects';
import styles from './RelevantWork.module.css';

type RelevantWorkProps = { heading: string; body: string; projectIds: string[] };

export default function RelevantWork({ heading, body, projectIds }: RelevantWorkProps) {
  return (
    <section className="section on-white" aria-labelledby="relevant-title">
      <div className="container">
        <div className={styles.intro}>
          <h2 id="relevant-title" className="title">
            {heading}
          </h2>
          <p className="lead">{body}</p>
        </div>
        <div className={styles.grid}>
          {projectsById(projectIds).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              sizes="(min-width: 90rem) 40rem, (min-width: 48rem) 48vw, 92vw"
            />
          ))}
        </div>
        <div className={styles.more}>
          <TextLink href="/work">See the full portfolio</TextLink>
        </div>
      </div>
    </section>
  );
}
