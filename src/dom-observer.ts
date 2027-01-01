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

export const ARIA_MODAL = '[role="dialog"][aria-modal="true"]'
const MODAL = `dialog[open], ${ARIA_MODAL}`

// Frost can mount before the header slot. Share one index until the last user leaves.
const modals = new Set<Element>()
const modalListeners = new Set<() => void>()
let modalObserver: MutationObserver | undefined

function updateModals(records: MutationRecord[]) {
  let changed = false
  for (const record of records) {
    if (record.type === 'childList') {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element) || !document.body.contains(node)) continue
        if (node.matches(MODAL)) { modals.add(node); changed = true }
        if (node.childElementCount) {
          for (const modal of node.querySelectorAll(MODAL)) { modals.add(modal); changed = true }
        }
      }
      continue
    }
    const target = record.target as Element
    const attr = record.attributeName
    if (attr === 'open' || attr === 'role' || attr === 'aria-modal') {
      if (target.matches(MODAL) && document.body.contains(target)) {
        modals.add(target)
        changed = true
      } else if (modals.delete(target)) changed = true
    }
    // A hidden/class/style change on a modal or its ancestor can change coverage.
    if (changed) continue
    for (const modal of modals) {
      if (target.contains(modal)) { changed = true; break }
    }
  }
  // Check the few tracked nodes, not the contents of every removed message.
  for (const modal of modals) {
    if (!document.body.contains(modal)) { modals.delete(modal); changed = true }
  }
  if (changed) for (const notify of modalListeners) notify()
}

export function watchModals(notify: () => void) {
  if (!modalObserver) {
    for (const modal of document.body.querySelectorAll(MODAL)) modals.add(modal)
    modalObserver = new MutationObserver(updateModals)
    modalObserver.observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ['open', 'role', 'aria-modal', 'aria-hidden', 'hidden', 'class', 'style'],
    })
  }
  modalListeners.add(notify)
  return {
    elements: modals as ReadonlySet<Element>,
    dispose() {
      modalListeners.delete(notify)
      if (modalListeners.size) return
      modalObserver?.disconnect()
      modalObserver = undefined
      modals.clear()
    },
  }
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
      'data-phase',
      'data-sending',
      'hidden',
      'aria-modal',
      'data-bloom-variant',
      'data-ds-dark-theme',
      'data-bloom-ambience-dark',
      'data-bloom-ambience-light',
      'data-bloom-motion',
      'data-bloom-frost',
      'data-bloom-clock',
      'data-bloom-festival-choice',
      'data-bloom-glass',
      'data-bloom-season-choice',
      'data-bloom-season-override',
      'data-bloom-festival-override',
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
