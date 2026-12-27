/**
 * Shared MutationObserver bus on document.body.
 * Coalesces DOM mutations into a single observer instead of waking 4+ separate
 * observers on every token during streaming output.
 */

/** Capture also receives scrolls from unrelated panes and from inside the element itself. */
export function scrollMoves(event: Event, element: Element): boolean {
  const target = event.target
  return target === window || target === document ||
    (target instanceof Element && target !== element && target.contains(element))
}

export type DomMutationListener = (records: MutationRecord[]) => void

const listeners = new Set<DomMutationListener>()
let observer: MutationObserver | null = null

function ensureObserver(): void {
  if (observer || typeof MutationObserver === 'undefined' || !document.body) return
  observer = new MutationObserver((records) => {
    for (const listener of listeners) {
      try {
        listener(records)
      } catch {
        // Isolate subscriber errors so one listener never breaks others.
      }
    }
  })
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: [
      'data-content-phase',
      'hidden',
      'aria-modal',
      'data-bloom-frost',
      'data-bloom-season-choice',
      'data-bloom-season-override',
      'data-bloom-daypart-override',
    ],
  })
}

export function subscribeDomMutations(listener: DomMutationListener): () => void {
  listeners.add(listener)
  ensureObserver()
  return () => {
    listeners.delete(listener)
    if (listeners.size === 0 && observer) {
      observer.disconnect()
      observer = null
    }
  }
}
