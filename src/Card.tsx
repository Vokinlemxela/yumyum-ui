"use client";

import { forwardRef, useEffect, useId, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ className = '', ...props }: CardProps) {
  useEffect(ensureStyles, []);
  return <div {...props} className={`yyp-card ${className}`} />;
}

export interface CardRadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title' | 'children'> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

export const CardRadio = forwardRef<HTMLInputElement, CardRadioProps>(function CardRadio({
  title, description, icon, className = '', 'aria-describedby': describedBy, ...props
}, ref) {
  const titleId = useId();
  const descriptionId = description != null ? `${titleId}-description` : undefined;
  useEffect(ensureStyles, []);
  return <label className={`yyp-card-radio ${className}`}>
    <input aria-labelledby={titleId} {...props} ref={ref} type="radio" className="yyp-card-radio-input"
      aria-describedby={[describedBy, descriptionId].filter(Boolean).join(' ') || undefined} />
    <span className="yyp-card-radio-surface">
      {icon != null && <span aria-hidden="true">{icon}</span>}
      <span><strong id={titleId}>{title}</strong>{descriptionId && <small id={descriptionId}>{description}</small>}</span>
    </span>
  </label>;
});
