"use client";

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { ensureStyles } from './ensurePrimitivesStyles.js';

export interface SegmentedOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  className?: string;
}

export interface SegmentedControlProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SegmentedOption[];
  className?: string;
  choicesClassName?: string;
}

export interface TabItem extends SegmentedOption {
  content: ReactNode;
}

export interface TabsProps extends Omit<SegmentedControlProps, 'options'> {
  items: readonly TabItem[];
}

function ChoiceRow({ label, value, onChange, options, className = '', choicesClassName = '', tabsId }: SegmentedControlProps & {
  tabsId?: string;
}) {
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const enabled = options.filter(option => !option.disabled);
  const tabStop = enabled.find(option => option.value === value) ?? enabled[0];
  useEffect(ensureStyles, []);

  const selectByKey = (event: KeyboardEvent<HTMLButtonElement>, current: string) => {
    const index = enabled.findIndex(option => option.value === current);
    const rtl = event.currentTarget.ownerDocument.defaultView?.getComputedStyle(event.currentTarget).direction === 'rtl';
    let next: number;
    switch (event.key) {
      case 'Home': next = 0; break;
      case 'End': next = enabled.length - 1; break;
      case 'ArrowLeft': next = index + (rtl ? 1 : -1); break;
      case 'ArrowRight': next = index + (rtl ? -1 : 1); break;
      case 'ArrowUp': if (tabsId) return; next = index - 1; break;
      case 'ArrowDown': if (tabsId) return; next = index + 1; break;
      default: return;
    }
    const option = enabled[(next + enabled.length) % enabled.length];
    if (!option) return;
    event.preventDefault();
    buttons.current.get(option.value)?.focus();
    if (option.value !== value) onChange(option.value);
  };

  return (
    <div className={`yyp-choice-row ${className} ${choicesClassName}`} role={tabsId ? 'tablist' : 'radiogroup'} aria-label={label}>
      {options.map((option, index) => {
        const selected = option.value === value && !option.disabled;
        return (
          <button
            key={option.value}
            ref={element => {
              if (element) buttons.current.set(option.value, element);
              else buttons.current.delete(option.value);
            }}
            id={tabsId && `${tabsId}-tab-${index}`}
            type="button"
            className={`yyp-btn yyp-btn-ghost yyp-choice ${option.className ?? ''}`}
            data-selected={selected}
            role={tabsId ? 'tab' : 'radio'}
            aria-selected={tabsId ? selected : undefined}
            aria-controls={tabsId && `${tabsId}-panel-${index}`}
            aria-checked={tabsId ? undefined : selected}
            tabIndex={option === tabStop ? 0 : -1}
            disabled={option.disabled}
            onClick={() => { if (!selected) onChange(option.value); }}
            onKeyDown={event => selectByKey(event, option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function SegmentedControl(props: SegmentedControlProps) {
  return <ChoiceRow {...props} />;
}

export function Tabs({ items, className = '', ...props }: TabsProps) {
  const id = useId();
  const active = items.find(item => item.value === props.value && !item.disabled);
  return (
    <div className={`yyp-tabs ${className}`}>
      <ChoiceRow {...props} options={items} tabsId={id} />
      {items.map((item, index) => (
        <div
          key={item.value}
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          role="tabpanel"
          className="yyp-tabpanel"
          hidden={item !== active}
          tabIndex={0}
        >
          {item === active && item.content}
        </div>
      ))}
    </div>
  );
}
