import type { ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Lightweight section container ensuring immediate above/below-the-fold paint
 * on constrained mobile networks with zero layout-blocking JS overhead.
 */
export function CivicReveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
