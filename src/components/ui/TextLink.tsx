import Link from 'next/link';
import type { ReactNode } from 'react';

type TextLinkProps = { href: string; children: ReactNode; className?: string };

/** Text link with a wedge. External addresses open in a new tab and say so to screen readers. */
export default function TextLink({ href, children, className }: TextLinkProps) {
  const classes = ['link', className].filter(Boolean).join(' ');
  const content = (
    <>
      {children}
      <span className="wedge wedge-right" aria-hidden="true" />
    </>
  );

  if (href.startsWith('http')) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {content}
        <span className="visually-hidden">(opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
