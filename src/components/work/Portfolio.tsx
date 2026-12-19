'use client';

import { useState } from 'react';
import { projectCategories, projects, type ProjectCategory } from '@/data/projects';
import ProjectCard from './ProjectCard';
import styles from './Portfolio.module.css';

type Filter = ProjectCategory | 'all';

const filters: { id: Filter; label: string }[] = [{ id: 'all', label: 'All work' }, ...projectCategories];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = projects.filter((project) => filter === 'all' || project.category === filter);

  return (
    <div className="container">
      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={styles.filter}
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">
        Showing {visible.length} of {projects.length} projects
      </p>
      <div key={filter} className={styles.grid} data-filter={filter}>
        {visible.map((project, index) => (
          <div key={project.id} className={styles.item}>
            <ProjectCard
              project={project}
              headingLevel="h2"
              eager={index === 0}
              sizes={
                index % 3 === 0
                  ? '(min-width: 90rem) 82rem, 92vw'
                  : '(min-width: 90rem) 40rem, (min-width: 48rem) 46vw, 92vw'
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
