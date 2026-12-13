import { useRef, useState } from 'react';
import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { Button, Checkbox, ContextMenu, Field, FileInput, FilterChip, Notice, type ContextMenuPoint } from './primitives.js';

afterEach(cleanup);

it('renders a native mixed checkbox in SSR markup and exposes its DOM ref', () => {
  expect(renderToString(<Checkbox indeterminate aria-label="All cameras" />)).toContain('aria-checked="mixed"');
  const ref = { current: null as HTMLInputElement | null };
  const view = (mixed?: boolean) => <Checkbox ref={ref} aria-label="All cameras" checked={false} indeterminate={mixed}
    onChange={() => {}} />;
  const { rerender, unmount } = render(view(true));
  const input = screen.getByRole<HTMLInputElement>('checkbox', { name: 'All cameras' });
  expect(input).toBe(ref.current);
  expect(input.indeterminate).toBe(true);
  input.focus();
  expect(document.activeElement).toBe(input);

  fireEvent.click(input);
  expect(input.indeterminate).toBe(true);
  expect(input.checked).toBe(false);
  rerender(view(false));
  expect(input.indeterminate).toBe(false);
  rerender(view(true));
  rerender(view());
  expect(input.indeterminate).toBe(false);
  input.indeterminate = true;
  rerender(view());
  expect(input.indeterminate).toBe(true);
  unmount();
  expect(ref.current).toBeNull();
});

it('updates group selection and skips a camera already added in a discovery list', () => {
  function Discovery() {
    const [selected, setSelected] = useState<string[]>([]);
    const devices = [{ name: 'Gate' }, { name: 'Already installed', disabled: true }, { name: 'Garage' }];
    const available = devices.filter(device => !device.disabled).map(device => device.name);
    const all = selected.length === available.length;
    return <>
      <Checkbox aria-label="All cameras" checked={all} indeterminate={selected.length > 0 && !all}
        onChange={() => setSelected(all ? [] : available)} />
      {devices.map(device => <Checkbox key={device.name} aria-label={device.name} checked={selected.includes(device.name)}
        disabled={device.disabled} onChange={event => setSelected(event.currentTarget.checked
          ? [...selected, device.name] : selected.filter(name => name !== device.name))} />)}
    </>;
  }
  render(<Discovery />);
  const group = screen.getByRole<HTMLInputElement>('checkbox', { name: 'All cameras' });
  const unavailable = screen.getByRole<HTMLInputElement>('checkbox', { name: 'Already installed' });
  fireEvent.click(screen.getByRole('checkbox', { name: 'Gate' }));
  expect(group.indeterminate).toBe(true);
  fireEvent.click(group);
  expect(group.checked).toBe(true);
  expect(group.indeterminate).toBe(false);
  expect(screen.getByRole('checkbox', { name: 'Garage', checked: true })).toBeTruthy();
  expect(unavailable.disabled).toBe(true);
  expect(unavailable.checked).toBe(false);
  fireEvent.click(group);
  expect(group.checked).toBe(false);
  expect(screen.getByRole('checkbox', { name: 'Gate', checked: false })).toBeTruthy();
});

it('keeps file accept, required, disabled, form submission and Field labeling on the input', () => {
  const ref = { current: null as HTMLInputElement | null };
  const result = vi.fn();
  const file = new File(['data'], 'license.lic');
  const props = { accept: '.lic,.txt', required: true, name: 'license' };
  const view = (disabled = false, resetKey = 0) => <form>
    <Field label="License" description="Text or license file" error="Select the signed license">
      {control => <FileInput {...control} {...props} ref={ref} disabled={disabled} resetKey={resetKey}
        emptyText="LIC / TXT" chooseLabel="Choose" replaceLabel="Replace" icon={<span>📁</span>}
        onChange={event => result(event.currentTarget.files?.[0])} />}
    </Field>
  </form>;
  const { rerender } = render(view());
  const input = screen.getByLabelText<HTMLInputElement>('License');
  expect(input).toBe(ref.current);
  expect(input.accept).toBe('.lic,.txt');
  expect(input.name).toBe('license');
  expect(input.getAttribute('aria-describedby')?.split(' ').map(id => document.getElementById(id)?.textContent))
    .toEqual(['Text or license file', 'Select the signed license']);
  expect(input.validity.valueMissing).toBe(true);
  expect(screen.getByText('Choose')).toBeTruthy();
  fireEvent.change(input, { target: { files: [file] } });
  expect(result).toHaveBeenCalledExactlyOnceWith(file);
  expect(screen.getByText(file.name)).toBeTruthy();
  expect(screen.getByText('Replace')).toBeTruthy();
  input.focus();
  rerender(view(false, 1));
  expect(screen.queryByText(file.name)).toBeNull();
  expect(document.activeElement).toBe(input);
  rerender(view(true, 1));
  expect(input.disabled).toBe(true);
  expect(input.willValidate).toBe(false);
});

it('forwards native cancellation without clearing a previous file and reflects form reset', async () => {
  const onCancel = vi.fn();
  const changed = vi.fn();
  const file = new File(['data'], 'backup.json');
  render(<form aria-label="Backup form">
    <FileInput aria-label="Backup" allowReselect onChange={changed} onCancel={onCancel} />
  </form>);
  const input = screen.getByLabelText<HTMLInputElement>('Backup');
  fireEvent.change(input, { target: { files: [file] } });
  fireEvent(input, new Event('cancel', { bubbles: true }));
  expect(onCancel).toHaveBeenCalledOnce();
  expect(changed).toHaveBeenCalledOnce();
  expect(screen.getByText('backup.json')).toBeTruthy();

  // Testing Library shadows the native FileList when injecting a selection.
  // Remove the shadow so this assertion follows native form reset semantics.
  Reflect.deleteProperty(input, 'files');
  act(() => screen.getByRole<HTMLFormElement>('form', { name: 'Backup form' }).reset());
  await waitFor(() => expect(screen.queryByText('backup.json')).toBeNull());
});

it('provides native actions for a removable filter and selectable row, and live notice roles', () => {
  const remove = vi.fn();
  render(<>
    <FilterChip label="Gate 1" removeLabel="Remove Gate 1" onRemove={remove} />
    <FilterChip label="Gate 2" removeLabel="Remove Gate 2" onRemove={remove} disabled />
    <Button type="button" variant="row" active>Motion at Gate 1</Button>
    <Notice variant="success">Backup saved</Notice>
    <Notice variant="error">Backup failed</Notice>
  </>);
  fireEvent.click(screen.getByRole('button', { name: 'Remove Gate 1' }));
  fireEvent.click(screen.getByRole('button', { name: 'Remove Gate 2' }));
  expect(remove).toHaveBeenCalledOnce();
  expect(screen.getByRole('button', { name: 'Motion at Gate 1', pressed: true })).toBeTruthy();
  expect(screen.getByRole('status').textContent).toBe('Backup saved');
  expect(screen.getByRole('alert').textContent).toBe('Backup failed');
});

it('moves focus across a context menu, refuses disabled commands, and restores focus on select or Escape', () => {
  const onClose = vi.fn();
  const select = vi.fn();
  function Example() {
    const [position, setPosition] = useState<ContextMenuPoint | null>(null);
    const anchor = useRef<HTMLButtonElement>(null);
    return <>
      <Button ref={anchor} onClick={() => setPosition({ x: 100, y: 50 })}>Timeline</Button>
      <ContextMenu anchorRef={anchor} position={position} label="Archive actions"
        onClose={reason => { onClose(reason); setPosition(null); }} items={[
          { id: 'protect', label: 'Protect range', onSelect: select },
          { id: 'export', label: 'Export', disabled: true, onSelect: select },
          { id: 'details', label: 'View details', onSelect: select },
        ]} />
      <Button>Outside</Button>
    </>;
  }
  render(<Example />);
  const anchor = screen.getByRole('button', { name: 'Timeline' });
  fireEvent.click(anchor);
  const first = screen.getByRole('menuitem', { name: 'Protect range' });
  expect(document.activeElement).toBe(first);
  fireEvent.keyDown(first, { key: 'ArrowDown' });
  const disabled = screen.getByRole('menuitem', { name: 'Export' });
  expect(document.activeElement).toBe(disabled);
  expect(disabled.getAttribute('aria-disabled')).toBe('true');
  fireEvent.click(disabled);
  expect(select).not.toHaveBeenCalled();
  fireEvent.keyDown(disabled, { key: 'End' });
  const details = screen.getByRole('menuitem', { name: 'View details' });
  expect(document.activeElement).toBe(details);
  fireEvent.keyDown(details, { key: 'Escape' });
  expect(onClose).toHaveBeenLastCalledWith('escape');
  expect(screen.queryByRole('menu')).toBeNull();
  expect(document.activeElement).toBe(anchor);

  fireEvent.click(anchor);
  fireEvent.click(screen.getByRole('menuitem', { name: 'Protect range' }));
  expect(onClose).toHaveBeenLastCalledWith('select');
  expect(select).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(anchor);
  fireEvent.click(anchor);
  fireEvent.pointerDown(screen.getByRole('button', { name: 'Outside' }));
  expect(onClose).toHaveBeenLastCalledWith('outside');
});
