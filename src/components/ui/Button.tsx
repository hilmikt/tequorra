import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  size?: 'default' | 'small';
  className?: string;
  onClick?: () => void;
};

/** Contents of every button: the arm of the T, then its wedge. */
export function ButtonFace({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-wedge" aria-hidden="true" />
    </>
  );
}

export function ButtonLink({ href, children, size = 'default', className, onClick }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={['btn', size === 'small' && 'btn-small', className].filter(Boolean).join(' ')}
    >
      <ButtonFace>{children}</ButtonFace>
    </Link>
  );
}
