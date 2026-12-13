"use client";

import { useCallback, useEffect, useRef, type KeyboardEvent, type ReactNode, type RefObject } from 'react';
import { dismissEscapeLayer, registerEscapeLayer } from './escapeLayers.js';
import { ensureStyles } from './ensurePrimitivesStyles.js';
import { mountFloating } from './floating.js';

export interface ContextMenuPoint {
  x: number;
  y: number;
}

export interface ContextMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
  onSelect: () => void;
}

export type ContextMenuCloseReason = 'escape' | 'outside' | 'focus-out' | 'tab' | 'select';

export interface ContextMenuProps {
  position: ContextMenuPoint | null;
  anchorRef: RefObject<HTMLElement | null>;
  label: string;
  items: readonly ContextMenuItem[];
  onClose: (reason: ContextMenuCloseReason) => void;
  className?: string;
}

export function ContextMenu({
  position, anchorRef, label, items, onClose, className = '',
}: ContextMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const closeReason = useRef<ContextMenuCloseReason | null>(null);
  const onCloseRef = useRef(onClose);
  const x = position?.x;
  const y = position?.y;

  useEffect(ensureStyles, []);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  const requestClose = useCallback((reason: ContextMenuCloseReason) => {
    if (closeReason.current) return;
    closeReason.current = reason;
    if (reason === 'escape' || reason === 'tab' || reason === 'select') {
      anchorRef.current?.focus({ preventScroll: true });
    }
    onCloseRef.current(reason);
  }, [anchorRef]);

  useEffect(() => {
    const panel = panelRef.current;
    const anchor = anchorRef.current;
    if (x === undefined || y === undefined || !panel || !anchor) return;
    closeReason.current = null;
    const doc = panel.ownerDocument;
    const unmountFloating = mountFloating(anchor, panel, 'start', { point: { x, y } });
    const unregister = registerEscapeLayer(panel, () => requestClose('escape'));
    const first = panel.querySelector<HTMLElement>('[role="menuitem"]') ?? panel;
    first.focus({ preventScroll: true });
    const dismissOutside = (event: PointerEvent) => {
      if (!event.composedPath().includes(panel)) requestClose('outside');
    };
    doc.addEventListener('pointerdown', dismissOutside, true);
    return () => {
      doc.removeEventListener('pointerdown', dismissOutside, true);
      unregister();
      const active = doc.activeElement;
      unmountFloating();
      if (!closeReason.current && anchor.isConnected && (panel.contains(active) || active === doc.body)) {
        anchor.focus({ preventScroll: true });
      }
    };
  }, [anchorRef, x, y, requestClose]);

  function navigate(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Tab') {
      requestClose('tab');
      return;
    }
    // Menu shortcuts stay inside the menu. The owning dialog can handle Tab.
    event.stopPropagation();
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Escape') {
      dismissEscapeLayer(event.currentTarget.ownerDocument, event.nativeEvent);
      return;
    }
    const current = items.findIndex(item => buttons.current.get(item.id) === event.target);
    let index: number;
    switch (event.key) {
      case 'ArrowDown': index = (current + 1) % items.length; break;
      case 'ArrowUp': index = (current <= 0 ? items.length : current) - 1; break;
      case 'Home': index = 0; break;
      case 'End': index = items.length - 1; break;
      default: {
        if (event.key.length !== 1 || event.key === ' ' || event.altKey || event.ctrlKey || event.metaKey) return;
        const key = event.key.toLocaleLowerCase();
        index = items.findIndex((_, offset) =>
          items[(current + offset + 1) % items.length].label.toLocaleLowerCase().startsWith(key));
        if (index < 0) return;
        index = (current + index + 1) % items.length;
      }
    }
    const item = items[index];
    if (!item) return;
    event.preventDefault();
    buttons.current.get(item.id)?.focus();
  }

  return <div ref={panelRef} role="menu" aria-label={label}
    className={`yyp-floating yyp-context-menu ${className}`} hidden={!position} tabIndex={-1}
    onPointerDown={event => event.stopPropagation()}
    onClick={event => event.stopPropagation()}
    onContextMenu={event => { event.preventDefault(); event.stopPropagation(); }}
    onBlur={event => {
      if (position && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget as Node)) requestClose('focus-out');
    }}
    onFocus={() => { closeReason.current = null; }}
    onKeyDown={navigate}>
    {position && items.map(item => <button
      type="button" key={item.id} role="menuitem" tabIndex={-1}
      className="yyp-btn yyp-btn-ghost yyp-context-item" aria-disabled={item.disabled || undefined}
      ref={element => {
        if (element) buttons.current.set(item.id, element);
        else buttons.current.delete(item.id);
      }}
      onClick={() => {
        if (item.disabled) return;
        requestClose('select');
        item.onSelect();
      }}>
      {item.icon != null && <span className="yyp-context-icon" aria-hidden="true">{item.icon}</span>}
      <span>{item.label}</span>
    </button>)}
  </div>;
}
