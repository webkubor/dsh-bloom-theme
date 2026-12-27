import { scrollMoves } from './dom-observer.js'
/** Observe Bloom's own anchor, without a perpetual animation-frame loop. */
const MODAL = 'dialog[open], [role="dialog"][aria-modal="true"]'

function hasModal(node: Node): boolean {
  return node instanceof Element && (node.matches(MODAL) || !!node.querySelector(MODAL))
}

function modalVisibilityChanged(records: MutationRecord[], modals: HTMLElement[]): boolean {
  return records.some(record => {
    if (record.type === 'childList') return [...record.addedNodes, ...record.removedNodes].some(hasModal)
    const target = record.target as Element
    return target.matches('dialog, [role="dialog"]') || modals.some(modal => target.contains(modal))
  })
}

/** A viewport intersection box fitted to the anchor detects moves without reading it every frame. */
function watchAnchorMove(anchor: HTMLElement, changed: () => void): () => void {
  let observer: IntersectionObserver | undefined
  const arm = () => {
    observer?.disconnect()
    const box = anchor.getBoundingClientRect()
    const { clientWidth, clientHeight } = document.documentElement
    const margins = [box.top, clientWidth - box.right, clientHeight - box.bottom, box.left]
    const rootMargin = box.width && box.height ? margins.map(n => `${-Math.floor(n)}px`).join(' ') : '0px'
    let initial: number | undefined
    observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      if (initial === undefined) {
        initial = entry.intersectionRatio
        // Delivery is asynchronous: an animated ancestor may have moved since arm().
        // Ignoring that first entry can strand the overlay midway through a transition.
        const current = entry.boundingClientRect
        if (current.left === box.left && current.top === box.top) return
      } else if (entry.intersectionRatio === initial) return
      changed()
      arm()
    }, { rootMargin, threshold: [0, 1] })
    observer.observe(anchor)
  }
  arm()
  // A resize/scroll can change viewport clipping as well as the anchor's position.
  const reset = () => { changed(); arm() }
  window.addEventListener('resize', reset)
  const onScroll = (event: Event) => { if (scrollMoves(event, anchor)) reset() }
  window.addEventListener('scroll', onScroll, true)
  const resize = new ResizeObserver(reset)
  resize.observe(anchor)
  return () => {
    observer?.disconnect()
    resize.disconnect()
    window.removeEventListener('resize', reset)
    window.removeEventListener('scroll', onScroll, true)
  }
}

export function watchSwitcherLayout(
  el: HTMLElement, anchor: HTMLElement, trigger: HTMLElement, position: (covered: boolean) => void,
): () => void {
  let frame = 0
  let disposed = false
  let modalDirty = true
  let modals: HTMLElement[] = []
  const update = () => {
    frame = 0
    if (disposed) return
    if (modalDirty) {
      modalDirty = false
      modals = Array.from(document.querySelectorAll<HTMLElement>(MODAL)).filter(modal => !el.contains(modal))
    }
    // Media queries can hide an existing modal without a DOM mutation.
    const covered = modals.some(modal => modal.getClientRects().length > 0 && getComputedStyle(modal).visibility !== 'hidden')
    position(covered)
  }
  const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(update) }
  const modalObserver = new MutationObserver(records => {
    if (!modalVisibilityChanged(records, modals)) return
    modalDirty = true
    schedule()
  })
  modalObserver.observe(document.body, {
    childList: true, subtree: true, attributes: true,
    attributeFilter: ['open', 'role', 'aria-modal', 'aria-hidden', 'hidden', 'class', 'style'],
  })
  update()
  const stopMove = watchAnchorMove(anchor, schedule)
  const resize = new ResizeObserver(schedule)
  resize.observe(trigger)
  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    stopMove()
    resize.disconnect()
    modalObserver.disconnect()
  }
}
