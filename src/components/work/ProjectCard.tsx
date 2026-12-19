import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Project } from '@/data/projects';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
  sizes: string;
  eager?: boolean;
  headingLevel?: 'h2' | 'h3';
};

/** A project screenshot set on a ground colour taken from the project itself. */
export default function ProjectCard({
  project,
  sizes,
  eager = false,
  headingLevel: Heading = 'h3',
}: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.ground} style={{ '--ground': project.ground } as CSSProperties}>
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          className={styles.image}
        />
      </div>
      <div className={styles.text}>
        <Heading className="heading">
          <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
            {project.title}
            <span className="visually-hidden">(opens in a new tab)</span>
          </a>
        </Heading>
        <p className={styles.type}>
          {project.type}, {project.sector.charAt(0).toLowerCase() + project.sector.slice(1)}
        </p>
        <p className="soft">{project.description}</p>
        <p className={styles.domain} aria-hidden="true">
          {project.domain}
          <span className="wedge wedge-right" />
        </p>
      </div>
    </article>
  );
}
