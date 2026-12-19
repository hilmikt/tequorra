import Link from 'next/link';
import { breadcrumbJsonLd, type Crumb } from '@/lib/seo';
import JsonLd from './JsonLd';
import styles from './Breadcrumbs.module.css';

/** Visible breadcrumb trail plus matching BreadcrumbList data. Home is added automatically. */
export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...trail];

  return (
    <nav aria-label="Breadcrumb" className={styles.nav}>
      <ol className={styles.list}>
        {crumbs.map((crumb, index) => (
          <li key={crumb.path}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.name}</span>
            ) : (
              <Link href={crumb.path}>{crumb.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </nav>
  );
}
