import { useRef, useState } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { Button, Combobox, Input, Popover, SegmentedControl, Tabs } from './primitives.js';

afterEach(cleanup);

const choices = [
  { value: 'first', label: 'First' },
  { value: 'disabled', label: 'Unavailable', disabled: true },
  { value: 'last', label: 'Last' },
];

it('Tabs moves focus and selects a panel by arrow, Home and End, skipping disabled tabs', () => {
  function Example() {
    const [value, setValue] = useState('first');
    return <Tabs label="Settings" value={value} onChange={setValue}
      items={choices.map(item => ({ ...item, content: item.value + ' content' }))} />;
  }
  render(<Example />);
  const first = screen.getByRole('tab', { name: 'First', selected: true });
  const last = screen.getByRole('tab', { name: 'Last' });
  expect(screen.getByRole('tab', { name: 'Unavailable' }).tabIndex).toBe(-1);
  first.focus();
  fireEvent.keyDown(first, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(last);
  expect(screen.getByRole('tabpanel', { name: 'Last' }).textContent).toBe('last content');
  fireEvent.keyDown(last, { key: 'Home' });
  expect(document.activeElement).toBe(first);
  fireEvent.keyDown(first, { key: 'End' });
  expect(last.getAttribute('aria-selected')).toBe('true');
  expect(last.getAttribute('aria-controls')).toBe(screen.getByRole('tabpanel', { name: 'Last' }).id);
});

it('SegmentedControl exposes a single group selection and cycles through available choices', () => {
  function Example() {
    const [value, setValue] = useState('last');
    return <SegmentedControl label="View mode" value={value} onChange={setValue} options={choices} />;
  }
  render(<Example />);
  const group = screen.getByRole('radiogroup', { name: 'View mode' });
  const last = within(group).getByRole('radio', { checked: true });
  last.focus();
  fireEvent.keyDown(last, { key: 'ArrowDown' });
  const first = within(group).getByRole('radio', { name: 'First', checked: true });
  expect(document.activeElement).toBe(first);
  expect(last.tabIndex).toBe(-1);
});

it('Popover focuses its content, restores focus on Escape, and closes when pressed outside', () => {
  const changed = vi.fn();
  function Example() {
    const [open, setOpen] = useState(false);
    const field = useRef<HTMLInputElement>(null);
    return <>
      <Popover open={open} onOpenChange={(next, reason) => { changed(next, reason); setOpen(next); }}
        label="Filters" initialFocusRef={field} trigger={props => <Button {...props}>Open filters</Button>}>
        <Input ref={field} aria-label="Filter value" />
      </Popover>
      <button>Outside</button>
    </>;
  }
  render(<Example />);
  const trigger = screen.getByRole('button', { name: 'Open filters' });
  fireEvent.click(trigger);
  const panel = screen.getByRole('dialog', { name: 'Filters' });
  const field = within(panel).getByRole('textbox', { name: 'Filter value' });
  expect(document.activeElement).toBe(field);
  fireEvent.keyDown(field, { key: 'Escape' });
  expect(changed).toHaveBeenLastCalledWith(false, 'escape');
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(document.activeElement).toBe(trigger);
  fireEvent.click(trigger);
  fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
  expect(changed).toHaveBeenLastCalledWith(false, 'outside');
  expect(screen.queryByRole('dialog')).toBeNull();
});

it('Combobox searches a 100-option list by keyword and commits an enabled choice with Enter', () => {
  const options = Array.from({ length: 100 }, (_, index) => ({
    value: String(index), label: `Камера ${index}`, keywords: `10.0.0.${index}`,
    disabled: index === 98,
  }));
  const selections = vi.fn();
  function Example() {
    const [value, setValue] = useState<string | null>(null);
    return <Combobox label="Камера" emptyText="Совпадений нет" locale="ru" value={value}
      onChange={next => { selections(next); setValue(next); }} options={options} />;
  }
  render(<Example />);
  const input = screen.getByRole<HTMLInputElement>('combobox', { name: 'Камера' });
  act(() => input.focus());
  fireEvent.change(input, { target: { value: '10.0.0.98' } });
  expect(screen.getAllByRole('option')).toHaveLength(1);
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(selections).not.toHaveBeenCalled();
  fireEvent.change(input, { target: { value: '10.0.0.99' } });
  fireEvent.keyDown(input, { key: 'ArrowDown' });
  const active = screen.getByRole('option', { name: 'Камера 99', selected: true });
  expect(input.getAttribute('aria-activedescendant')).toBe(active.id);
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(selections.mock.calls).toEqual([['99']]);
  expect(input.value).toBe('Камера 99');
  expect(document.activeElement).toBe(input);
  expect(screen.queryByRole('listbox')).toBeNull();

  fireEvent.change(input, { target: { value: 'unknown' } });
  expect(screen.getByRole('status').textContent).toBe('Совпадений нет');
  fireEvent.keyDown(input, { key: 'Escape' });
  expect(input.value).toBe('Камера 99');
  expect(selections).toHaveBeenCalledTimes(1);
});
