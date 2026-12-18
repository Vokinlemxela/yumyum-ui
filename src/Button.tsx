"use client";

import { forwardRef, useEffect, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';

export interface ButtonAppearance {
  variant?: 'default' | 'ghost' | 'primary' | 'danger' | 'row' | 'card';
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
  wrap?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const variants = {
  default: 'yyp-btn-default',
  ghost: 'yyp-btn-ghost',
  primary: 'primary',
  danger: 'danger',
  row: 'yyp-btn-row',
  card: 'yyp-btn-card',
};

export function useButtonClassName({
  variant = 'default', size = 'md', iconOnly, wrap, fullWidth, className,
}: ButtonAppearance = {}, active = false): string {
  useEffect(ensureStyles, []);
  const sizeClass = size === 'md' ? '' : `yyp-btn-${size}`;
  return [
    'yyp-btn', variant === 'default' && active ? 'yyp-btn-active' : variants[variant], sizeClass,
    iconOnly && 'yyp-btn-icon', wrap && 'yyp-btn-wrap', fullWidth && 'yyp-btn-wide', className,
  ].filter(Boolean).join(' ');
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonAppearance {
  active?: boolean;
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  children, active, loading = false, disabled, variant, size, iconOnly, wrap, fullWidth, className, ...props
}, ref) {
  const classes = useButtonClassName({ variant, size, iconOnly, wrap, fullWidth, className }, active);
  return <button ref={ref} className={loading ? `${classes} yyp-btn-loading` : classes}
    aria-pressed={active} aria-busy={loading || undefined} disabled={disabled || loading} {...props}>
    {loading && <span className="yyp-btn-spin" aria-hidden="true" />}
    {children}
  </button>;
});

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement>, ButtonAppearance {
  href: string;
}

export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton({
  variant, size, iconOnly, wrap, fullWidth, className, ...props
}, ref) {
  const classes = useButtonClassName({ variant, size, iconOnly, wrap, fullWidth, className });
  return <a {...props} ref={ref} className={classes} />;
});
