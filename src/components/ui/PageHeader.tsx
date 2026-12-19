import type { ReactNode } from 'react';
import type { Crumb } from '@/lib/seo';
import Breadcrumbs from './Breadcrumbs';
import styles from './PageHeader.module.css';

type PageHeaderProps = { title: string; lead: string; trail: Crumb[]; children?: ReactNode };

/** Typographic opening for pages that do not carry a colour plane. */
export default function PageHeader({ title, lead, trail, children }: PageHeaderProps) {
  return (
    <div className={`container ${styles.header}`}>
      <Breadcrumbs trail={trail} />
      <h1 className={`display ${styles.title}`}>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </div>
  );
}
