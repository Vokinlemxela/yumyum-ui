import { afterEach, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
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
