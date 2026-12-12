"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { registerEscapeLayer } from './escapeLayers.js';
import { ensureStyles } from './ensurePrimitivesStyles.js';
import { mountFloating } from './floating.js';

export interface ComboboxOption {
  value: string;
  label: string;
  keywords?: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  label: string;
  value: string | null;
  onChange: (value: string) => void;
  options: readonly ComboboxOption[];
  placeholder?: string;
  emptyText?: string;
  locale?: string;
  disabled?: boolean;
  className?: string;
}

export function Combobox({
  label, value, onChange, options, placeholder, emptyText = 'No results',
  locale, disabled = false, className = '',
}: ComboboxProps) {
  const id = useId();
  const listId = `${id}-list`;
  const inputRef = useRef<HTMLInputElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);
  const lastCommittedValue = useRef(value);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeValue, setActiveValue] = useState<string | null>(null);
  const showing = open && !disabled;
  const normalize = (text: string) => text.toLocaleLowerCase(locale);
  const needle = normalize(query.trim());
  const matches = options.filter(option => !needle || normalize(`${option.label} ${option.value} ${option.keywords ?? ''}`).includes(needle));
  const enabled = matches.filter(option => !option.disabled);
  const active = enabled.find(option => option.value === activeValue);
  const activeIndex = active ? matches.indexOf(active) : -1;
  const selected = options.find(option => option.value === value);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveValue(null);
  }, []);

  useEffect(ensureStyles, []);

  useEffect(() => {
    if (lastCommittedValue.current !== value) {
      lastCommittedValue.current = value;
      setQuery('');
      setActiveValue(showing && selected && !selected.disabled ? value : null);
    } else if (activeValue !== null && !active) {
      setActiveValue(null);
    }
  }, [active, activeValue, selected, showing, value]);

  useEffect(() => {
    const input = inputRef.current;
    const popup = popupRef.current;
    if (!showing || !input || !popup) return;
    const unmountFloating = mountFloating(input, popup, 'start', { matchWidth: true, gap: 4 });
    const unregisterEscape = registerEscapeLayer(popup, close);
    return () => {
      unregisterEscape();
      unmountFloating();
    };
  }, [showing, close]);

  useEffect(() => {
    if (disabled) close();
  }, [disabled, close]);

  useEffect(() => {
    const item = activeRef.current;
    const popup = popupRef.current;
    if (!showing || !item || !popup) return;
    const itemRect = item.getBoundingClientRect();
    const popupRect = popup.getBoundingClientRect();
    if (itemRect.top < popupRect.top) popup.scrollTop -= popupRect.top - itemRect.top;
    else if (itemRect.bottom > popupRect.bottom) popup.scrollTop += itemRect.bottom - popupRect.bottom;
  }, [showing, activeIndex]);

  function choose(option: ComboboxOption) {
    if (option.disabled) return;
    onChange(option.value);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === 'Tab' && showing) {
      // Hide before the browser moves focus so the native popover cannot restore it.
      popupRef.current?.hidePopover?.();
      close();
    } else if (event.key === 'Enter' && showing) {
      event.preventDefault();
      if (active) choose(active);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const down = event.key === 'ArrowDown';
      if (!showing) {
        setOpen(true);
        setActiveValue((enabled.find(option => option.value === value) ?? (down ? enabled[0] : enabled.at(-1)))?.value ?? null);
        return;
      }
      const index = active ? enabled.indexOf(active) : (down ? -1 : enabled.length);
      const next = enabled[(index + (down ? 1 : -1) + enabled.length) % enabled.length];
      setActiveValue(next?.value ?? null);
    }
  }

  return (
    <div className={`yyp-combobox ${className}`}>
      <label className="yyp-field-label" htmlFor={id}>{label}</label>
      <input
        ref={inputRef}
        id={id}
        className="yyp-input"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={showing}
        aria-controls={listId}
        aria-activedescendant={showing && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
        autoComplete="off"
        disabled={disabled}
        placeholder={placeholder}
        value={showing ? query : selected?.label ?? ''}
        onClick={() => { if (!showing) setOpen(true); }}
        onFocus={event => event.currentTarget.select()}
        onBlur={event => {
          const input = event.currentTarget;
          if (!showing) return;
          // Let native focus finish moving before hiding a manual popover.
          input.ownerDocument.defaultView?.requestAnimationFrame(() => {
            if (input.isConnected && input.ownerDocument.activeElement !== input) close();
          });
        }}
        onKeyDown={handleKeyDown}
        onChange={event => {
          setQuery(event.currentTarget.value);
          setActiveValue(null);
          setOpen(true);
        }}
      />
      <div ref={popupRef} className="yyp-floating yyp-combobox-popup" tabIndex={-1} hidden={!showing}>
        <div id={listId} role="listbox" aria-label={label}>
          {showing && matches.map((option, index) => (
            <div
              key={option.value}
              ref={option === active ? activeRef : undefined}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option === active}
              aria-disabled={option.disabled || undefined}
              className="yyp-combobox-option"
              onMouseDown={event => event.preventDefault()}
              onClick={() => choose(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
        {showing && matches.length === 0 && <div className="yyp-combobox-empty" role="status">{emptyText}</div>}
      </div>
    </div>
  );
}
