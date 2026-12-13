const VIEWPORT_MARGIN = 8;

export type FloatingAlignment = 'center' | 'start' | 'end';

export function mountFloating(
  anchor: HTMLElement,
  panel: HTMLElement,
  align: FloatingAlignment,
  options: { matchWidth?: boolean; gap?: number; point?: { x: number; y: number } } = {},
): () => void {
  const view = anchor.ownerDocument.defaultView;
  if (!view) return () => {};
  const { matchWidth = false, gap = 0, point } = options;
  const viewport = view.visualViewport;

  // A native popover escapes clipping ancestors and stays inside a modal's top layer.
  if (typeof panel.showPopover === 'function') {
    panel.setAttribute('popover', 'manual');
    panel.showPopover();
  }

  const position = () => {
    const left = (viewport?.offsetLeft ?? 0) + VIEWPORT_MARGIN;
    const top = (viewport?.offsetTop ?? 0) + VIEWPORT_MARGIN;
    const width = Math.max(0, (viewport?.width ?? view.document.documentElement.clientWidth) - 2 * VIEWPORT_MARGIN);
    const height = Math.max(0, (viewport?.height ?? view.document.documentElement.clientHeight) - 2 * VIEWPORT_MARGIN);
    const rect = point ? { left: point.x, right: point.x, top: point.y, bottom: point.y, width: 0 }
      : anchor.getBoundingClientRect();

    panel.style.setProperty('--yyp-floating-width', `${width}px`);
    if (matchWidth) panel.style.minWidth = `${Math.min(width, rect.width)}px`;
    const below = top + height - rect.bottom - gap;
    const above = rect.top - top - gap;
    const placeAbove = panel.scrollHeight > below && above > below;
    panel.style.maxHeight = `${Math.max(0, placeAbove ? above : below)}px`;

    const bubble = panel.getBoundingClientRect();
    const rtl = view.getComputedStyle(anchor).direction === 'rtl';
    const alignLeft = align === (rtl ? 'end' : 'start');
    const aligned = align === 'center' ? rect.left + (rect.width - bubble.width) / 2
      : alignLeft ? rect.left : rect.right - bubble.width;
    panel.style.left = `${Math.max(left, Math.min(aligned, left + width - bubble.width))}px`;
    const adjacent = placeAbove ? rect.top - bubble.height - gap : rect.bottom + gap;
    panel.style.top = `${Math.max(top, Math.min(adjacent, top + height - bubble.height))}px`;
  };

  position();
  panel.dataset.positioned = '';
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(position) : undefined;
  observer?.observe(anchor);
  observer?.observe(panel);
  view.addEventListener('resize', position);
  view.addEventListener('scroll', position, true);
  viewport?.addEventListener('resize', position);
  viewport?.addEventListener('scroll', position);
  return () => {
    observer?.disconnect();
    view.removeEventListener('resize', position);
    view.removeEventListener('scroll', position, true);
    viewport?.removeEventListener('resize', position);
    viewport?.removeEventListener('scroll', position);
    delete panel.dataset.positioned;
    if (panel.isConnected) panel.hidePopover?.();
  };
}
