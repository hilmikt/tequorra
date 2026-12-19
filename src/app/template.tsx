import { ViewTransition, type ReactNode } from 'react';

/** Crossfades page content on navigation. Browsers without support simply swap the page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
