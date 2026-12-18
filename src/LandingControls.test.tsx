import { createRef, useState } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, expect, it, vi } from 'vitest';
import { Button, CardRadio, CopyButton, Disclosure, LinkButton, NumberField, Select, Slider, TextArea } from './primitives.js';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

it('keeps navigation native and preserves explicit form button types', () => {
  const navigate = createRef<HTMLAnchorElement>();
  const submit = vi.fn(event => event.preventDefault());
  render(<form onSubmit={submit}>
    <LinkButton href="#downloads" ref={navigate} download="app.zip" hrefLang="ru" target="_blank">Download</LinkButton>
    <Button type="button">Open</Button><Button type="submit">Submit</Button>
  </form>);
  const link = screen.getByRole('link', { name: 'Download' });
  expect(navigate.current).toBe(link);
  expect(link.getAttribute('href')).toBe('#downloads');
  expect(link.getAttribute('download')).toBe('app.zip');
  expect(link.querySelector('button')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Open' }));
  expect(submit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  expect(submit).toHaveBeenCalledOnce();
});

it('keeps number drafts, steps decimals and applies a lower external maximum on the next step', () => {
  const changes = vi.fn();
  const commit = vi.fn();
  function Demo({ max }: { max: number }) {
    const [value, setValue] = useState('0.1');
    return <NumberField label="Months" value={value} min={0} max={max} step={0.1}
      description="Use decimals" decrementLabel="Decrease months" incrementLabel="Increase months"
      onChange={(next, reason) => { changes(next, reason); setValue(next); }} onCommit={commit} />;
  }
  const { rerender } = render(<Demo max={1} />);
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Months' });
  const increase = screen.getByRole('button', { name: 'Increase months' });
  fireEvent.click(increase);
  expect(input.value).toBe('0.2');
  fireEvent.keyDown(input, { key: 'ArrowUp' });
  expect(input.value).toBe('0.3');
  rerender(<Demo max={0.2} />);
  expect((increase as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Decrease months' }));
  expect(input.value).toBe('0.2');
  fireEvent.change(input, { target: { value: '' } });
  fireEvent.change(input, { target: { value: '-' } });
  expect(changes.mock.calls.slice(-2)).toEqual([['', 'input'], ['-', 'input']]);
  fireEvent.blur(input);
  expect(commit).toHaveBeenCalledWith('-');
});

it('participates in radio FormData and reset', () => {
  render(<form aria-label="Server"><fieldset><legend>Host</legend>
    <CardRadio name="host" value="local" title="Local" defaultChecked required />
    <CardRadio name="host" value="server" title="Server" description="Separate hardware" />
    <CardRadio name="host" value="offline" title="Offline" disabled />
  </fieldset></form>);
  const form = screen.getByRole<HTMLFormElement>('form', { name: 'Server' });
  fireEvent.click(screen.getByText('Separate hardware'));
  expect(new FormData(form).get('host')).toBe('server');
  form.reset();
  expect(new FormData(form).get('host')).toBe('local');
});

it('renders a native disclosure with its content on the server', () => {
  const html = renderToString(<Disclosure title="FAQ" defaultOpen><input defaultValue="retained" /></Disclosure>);
  expect(html).toContain('<details open=""');
  expect(html).toContain('<summary');
  expect(html).toContain('retained');
});

it('reports denied writes only for the latest click and expires its feedback', async () => {
  vi.useFakeTimers();
  let rejectFirst!: (error: Error) => void;
  const writeText = vi.fn().mockImplementationOnce(() => new Promise((_, reject) => { rejectFirst = reject; }))
    .mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('denied'));
  const fallback = vi.fn();
  vi.stubGlobal('navigator', { clipboard: { writeText } });
  render(<CopyButton text="demo" successMessage="Copied" errorMessage="Use manual copy" feedbackDuration={50} onCopyError={fallback}>Copy</CopyButton>);
  const copy = screen.getByRole('button', { name: 'Copy' });
  fireEvent.click(copy);
  await act(async () => fireEvent.click(copy));
  expect(screen.getByRole('status').textContent).toBe('Copied');
  await act(async () => rejectFirst(new Error('denied')));
  expect(fallback).not.toHaveBeenCalled();
  await act(async () => fireEvent.click(copy));
  expect(fallback).toHaveBeenCalledExactlyOnceWith('demo');
  expect(screen.getByRole('status').textContent).toBe('Use manual copy');
  act(() => vi.advanceTimersByTime(50));
  expect(screen.getByRole('status').textContent).toBe('');
});

it('forwards Select and TextArea DOM refs and Slider value text', () => {
  const select = createRef<HTMLSelectElement>();
  const textarea = createRef<HTMLTextAreaElement>();
  render(<><Select ref={select} aria-label="Server"><optgroup label="Servers"><option>Local</option></optgroup></Select>
    <TextArea ref={textarea} aria-label="Link" defaultValue="test" />
    <Slider aria-label="Time" aria-valuetext="Three seconds" value={3} onChange={() => {}} /></>);
  expect(select.current).toBe(screen.getByRole('combobox', { name: 'Server' }));
  expect(textarea.current).toBe(screen.getByRole('textbox', { name: 'Link' }));
  expect(screen.getByRole('slider').getAttribute('aria-valuetext')).toBe('Three seconds');
});
