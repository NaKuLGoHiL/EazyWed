import { ViewTransition } from "react";

/** Re-mounts on every navigation, so each page fades/slides in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
