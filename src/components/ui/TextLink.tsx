import Link from 'next/link';
import WithWedge from './WithWedge';

type TextLinkProps = {
  href: string;
  children: string;
  className?: string;
  /** Extra words for screen readers, for links whose visible text is short. */
  context?: string;
};

/** Text link with a wedge. External addresses open in a new tab and say so to screen readers. */
export default function TextLink({ href, children, className, context }: TextLinkProps) {
  const classes = ['link', className].filter(Boolean).join(' ');
  const content = (
    <>
      <WithWedge text={children} />
      {context && <span className="visually-hidden"> {context}</span>}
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
