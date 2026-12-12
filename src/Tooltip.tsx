"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactElement, type RefCallback } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';
import { mountFloating } from './floating.js';

export interface TooltipTriggerProps {
  ref: RefCallback<HTMLElement>;
  'aria-describedby': string;
}

export interface TooltipProps {
  text: string;
  /** Space-separated IDs of descriptions already associated with the trigger. */
  describedBy?: string;
  children: (trigger: TooltipTriggerProps) => ReactElement;
}

export function Tooltip(props: TooltipProps) {
  return <TooltipAnchor {...props} />;
}

export function TooltipAnchor({
  text, describedBy, children, className = 'yyp-tooltip-anchor', pinOnClick = false,
}: TooltipProps & { className?: string; pinOnClick?: boolean }) {
  const id = useId();
  const containerRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = !dismissed && (hovered || focused || pinned);
  const setTrigger: RefCallback<HTMLElement> = useCallback(element => {
    triggerRef.current = element;
  }, []);

  const dismiss = useCallback(() => {
    setPinned(false);
    setDismissed(true);
  }, []);

  useEffect(ensureStyles, []);

  useEffect(() => {
    const container = containerRef.current;
    const trigger = triggerRef.current;
    const tooltip = tooltipRef.current;
    if (!open || !container || !trigger || !tooltip) return;

    const document = tooltip.ownerDocument;
    const unmountFloating = mountFloating(trigger, tooltip, 'center');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      dismiss();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!event.composedPath().includes(container)) dismiss();
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown, true);
      unmountFloating();
    };
  }, [open, dismiss]);

  return (
    <span
      ref={containerRef}
      className={className}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          dismiss();
        }
      }}
      onPointerEnter={event => {
        if (event.pointerType === 'touch') return;
        setHovered(true);
        setDismissed(false);
      }}
      onPointerLeave={event => {
        if (event.pointerType !== 'touch') setHovered(false);
      }}
      onFocus={event => {
        if (event.target !== triggerRef.current) return;
        setFocused(true);
        setDismissed(false);
      }}
      onBlur={event => {
        if (event.target !== triggerRef.current) return;
        setFocused(false);
        setPinned(false);
      }}
      onClick={event => {
        if (!pinOnClick || !triggerRef.current?.contains(event.target as Node)) return;
        setPinned(!pinned);
        setDismissed(pinned);
      }}
    >
      {children({ ref: setTrigger, 'aria-describedby': describedBy ? `${describedBy} ${id}` : id })}
      <span
        ref={tooltipRef}
        id={id}
        role="tooltip"
        hidden={!open}
        tabIndex={-1}
        className="yyp-help-tooltip"
        onMouseDown={event => event.preventDefault()}
      >
        {text}
      </span>
    </span>
  );
}
