"use client";

import { TooltipAnchor } from './Tooltip.js';

export interface HelpTooltipProps {
  /** Localized accessible name of the question-mark button. */
  label: string;
  text: string;
  className?: string;
}

export function HelpTooltip({ label, text, className = '' }: HelpTooltipProps) {
  return (
    <TooltipAnchor text={text} className={`yyp-help ${className}`} pinOnClick>
      {trigger => (
        <button
          {...trigger}
          type="button"
          className="yyp-btn yyp-btn-ghost yyp-help-trigger"
          aria-label={label}
        >
          <span aria-hidden="true">?</span>
        </button>
      )}
    </TooltipAnchor>
  );
}
