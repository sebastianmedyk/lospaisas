import type { ReactNode } from "react";

/**
 * Former scroll-reveal wrapper. Content is now always visible at rest (no fade or rise on scroll),
 * so nothing is hidden from visitors, crawlers or audits. Kept as a plain wrapper so callers don't change.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
  /** Ignored; kept for API compatibility. */
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}
