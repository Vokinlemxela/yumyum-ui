import { afterEach, expect, it, vi } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Button, Tooltip } from './primitives.js';

afterEach(cleanup);

it('describes the existing action and preserves its click handler', () => {
  const snapshot = vi.fn();
  render(
    <>
      <span id="camera-name">Camera 1</span>
      <Tooltip text="Save a JPEG" describedBy="camera-name">
        {trigger => <Button {...trigger} aria-label="Snapshot" onClick={snapshot}>▣</Button>}
      </Tooltip>
    </>,
  );
  const button = screen.getByRole('button', { name: 'Snapshot', description: 'Camera 1 Save a JPEG' });
  fireEvent.pointerOver(button, { pointerType: 'mouse' });
  expect(screen.getByRole('tooltip').textContent).toBe('Save a JPEG');
  fireEvent.click(button);
  expect(snapshot).toHaveBeenCalledOnce();
  fireEvent.pointerOut(button, { pointerType: 'mouse', relatedTarget: document.body });
  expect(screen.queryByRole('tooltip')).toBeNull();
});

it('dismisses a focused tooltip when its trigger becomes disabled or focus moves', async () => {
  const view = (disabled: boolean) => (
    <>
      <Tooltip text="Save a JPEG">
        {props => <Button {...props} disabled={disabled}>Snapshot</Button>}
      </Tooltip>
      <Button>Other action</Button>
    </>
  );
  const { rerender } = render(view(false));
  const snapshot = screen.getByRole('button', { name: 'Snapshot' });
  act(() => snapshot.focus());
  expect(screen.getByRole('tooltip').textContent).toBe('Save a JPEG');

  rerender(view(true));
  await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());

  act(() => screen.getByRole('button', { name: 'Other action' }).focus());
  rerender(view(false));
  expect(screen.queryByRole('tooltip')).toBeNull();
  act(() => snapshot.focus());
  expect(screen.getByRole('tooltip').textContent).toBe('Save a JPEG');
  act(() => screen.getByRole('button', { name: 'Other action' }).focus());
  expect(screen.queryByRole('tooltip')).toBeNull();
});

it('dismisses the tooltip when React replaces its focused trigger', () => {
  const view = (key: string) => (
    <Tooltip text="Save a JPEG">
      {props => <Button {...props} key={key}>Snapshot</Button>}
    </Tooltip>
  );
  const { rerender } = render(view('first'));
  act(() => screen.getByRole('button', { name: 'Snapshot' }).focus());
  expect(screen.getByRole('tooltip').textContent).toBe('Save a JPEG');

  rerender(view('second'));
  expect(screen.queryByRole('tooltip')).toBeNull();
});
