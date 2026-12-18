"use client";

import { useEffect, useRef, type DetailsHTMLAttributes, type ReactNode } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';

export interface DisclosureProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'open' | 'onToggle' | 'title'> {
  title: ReactNode;
  description?: ReactNode;
  defaultOpen?: boolean;
  variant?: 'border' | 'divider';
  onOpenChange?: (open: boolean) => void;
}

export function Disclosure({
  title, description, defaultOpen = false, variant = 'border', onOpenChange, children, className = '', ...props
}: DisclosureProps) {
  const initial = useRef(defaultOpen);
  const previous = useRef(defaultOpen);
  useEffect(ensureStyles, []);
  return <details {...props} open={initial.current} suppressHydrationWarning
    className={`yyp-disclosure yyp-disclosure-${variant} ${className}`}
    onToggle={event => {
      const next = event.currentTarget.open;
      if (previous.current === next) return;
      previous.current = next;
      onOpenChange?.(next);
    }}>
    <summary className="yyp-disclosure-summary">
      <span>{title}{description != null && <small>{description}</small>}</span>
      <span className="yyp-disclosure-chevron" aria-hidden="true" />
    </summary>
    <div className="yyp-disclosure-body">{children}</div>
  </details>;
}
