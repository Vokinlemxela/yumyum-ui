"use client";

import { useCallback, useEffect, useId, useRef, type MouseEventHandler, type ReactElement, type ReactNode, type RefCallback, type RefObject } from 'react';
import { tabbable } from 'tabbable';
import { ensureStyles } from './ensurePrimitivesStyles.js';
import { mountFloating, type FloatingAlignment } from './floating.js';

export type PopoverChangeReason = 'trigger' | 'escape' | 'outside' | 'focus-out';

export interface PopoverTriggerProps {
  ref: RefCallback<HTMLElement>;
  onClick: MouseEventHandler<HTMLElement>;
  'aria-haspopup': 'dialog';
  'aria-expanded': boolean;
  'aria-controls': string;
}

export interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean, reason: PopoverChangeReason) => void;
  label: string;
  trigger: (props: PopoverTriggerProps) => ReactElement;
  children: ReactNode;
  align?: FloatingAlignment;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function Popover({
  open, onOpenChange, label, trigger, children, align = 'start', initialFocusRef, className = '',
}: PopoverProps) {
  const id = useId();
  const anchorRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onOpenChange);
  const closeReason = useRef<PopoverChangeReason | null>(null);
  const setAnchor: RefCallback<HTMLElement> = useCallback(element => {
    anchorRef.current = element;
  }, []);

  useEffect(ensureStyles, []);
  useEffect(() => { onChangeRef.current = onOpenChange; }, [onOpenChange]);

  const requestClose = useCallback((reason: PopoverChangeReason) => {
    closeReason.current = reason;
    onChangeRef.current(false, reason);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const anchor = anchorRef.current;
    const wrapper = wrapperRef.current;
    if (!open || !panel || !anchor || !wrapper) return;
    const document = panel.ownerDocument;
    closeReason.current = null;
    const unmountFloating = mountFloating(anchor, panel, align, { gap: 4 });
    const initial = initialFocusRef?.current;
    if (initial && panel.contains(initial)) initial.focus();
    if (!panel.contains(document.activeElement)) (tabbable(panel)[0] ?? panel).focus();

    const dismissOutside = (event: PointerEvent) => {
      if (!event.composedPath().includes(wrapper)) requestClose('outside');
    };
    document.addEventListener('pointerdown', dismissOutside, true);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true);
      const active = document.activeElement;
      unmountFloating();
      if (closeReason.current !== 'outside' && closeReason.current !== 'focus-out'
          && anchor.isConnected && (panel.contains(active) || active === document.body)) {
        anchor.focus();
      }
    };
  }, [open, align, initialFocusRef, requestClose]);

  return (
    <div
      ref={wrapperRef}
      className="yyp-popover-anchor"
      onKeyDown={event => {
        if (open && event.key === 'Escape' && !event.defaultPrevented) {
          event.preventDefault();
          requestClose('escape');
        }
      }}
      onBlur={event => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)
            && closeReason.current !== 'outside') {
          requestClose('focus-out');
        }
      }}
    >
      {trigger({
        ref: setAnchor,
        'aria-haspopup': 'dialog',
        'aria-expanded': open,
        'aria-controls': id,
        onClick: () => {
          if (open) requestClose('trigger');
          else onOpenChange(true, 'trigger');
        },
      })}
      <div
        id={id}
        ref={panelRef}
        className={`yyp-floating yyp-popover ${className}`}
        role="dialog"
        aria-label={label}
        tabIndex={-1}
        hidden={!open}
      >
        {children}
      </div>
    </div>
  );
}
