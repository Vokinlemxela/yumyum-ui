interface Layer {
  element: HTMLElement;
  dismiss?: () => void;
}

interface Registry {
  layers: Layer[];
  onKeyDown: (event: KeyboardEvent) => void;
}

const registries = new WeakMap<Document, Registry>();

// A document can host several React roots. Escape belongs to the last visible
// popup inside the active modal, including when the focused control was removed.
export function registerEscapeLayer(element: HTMLElement, dismiss?: () => void): () => void {
  const document = element.ownerDocument;
  let registry = registries.get(document);
  if (!registry) {
    const layers: Layer[] = [];
    const onKeyDown = (event: KeyboardEvent) => { dismissEscapeLayer(document, event); };
    registry = { layers, onKeyDown };
    registries.set(document, registry);
    document.addEventListener('keydown', onKeyDown);
  }

  const { layers, onKeyDown } = registry;
  const layer = { element, dismiss };
  layers.push(layer);
  return () => {
    layers.splice(layers.indexOf(layer), 1);
    if (!layers.length) {
      document.removeEventListener('keydown', onKeyDown);
      registries.delete(document);
    }
  };
}

export function dismissEscapeLayer(document: Document, event: KeyboardEvent): boolean {
  if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented) return false;
  const newestFirst = [...(registries.get(document)?.layers ?? [])].reverse();
  const modal = newestFirst.find(layer => !layer.dismiss && layer.element.isConnected
    && layer.element.hasAttribute('open'))?.element;
  const top = newestFirst.find(layer => layer.dismiss && layer.element.isConnected
    && !layer.element.closest('[hidden], dialog:not([open])')
    && (!modal || modal.contains(layer.element))
    && (!layer.element.hasAttribute('popover') || layer.element.matches(':popover-open')));
  // Repeated Escape may trigger a non-cancelable native close. Guard browsers
  // without closedby support while still letting a nested popup dismiss first.
  if (!top?.dismiss && modal?.getAttribute('closedby') !== 'none') return false;
  event.preventDefault();
  top?.dismiss?.();
  return true;
}
