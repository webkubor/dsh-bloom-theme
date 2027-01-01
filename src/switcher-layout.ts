import { scrollMoves, watchModals } from './dom-observer.js'

/** A viewport intersection box fitted to the anchor detects moves without reading it every frame. */
export function watchAnchorMove(anchor: HTMLElement, changed: () => void): () => void {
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

/** Observe Bloom's own anchor, without a perpetual animation-frame loop. */
export function watchSwitcherLayout(
  el: HTMLElement, anchor: HTMLElement, trigger: HTMLElement, position: (covered: boolean) => void,
): () => void {
  let frame = 0
  let disposed = false
  const update = () => {
    frame = 0
    if (disposed) return
    // Media queries can hide an existing modal without a DOM mutation.
    for (const modal of modals.elements) {
      if (!el.contains(modal) && modal.getClientRects().length && getComputedStyle(modal).visibility !== 'hidden') {
        position(true)
        return
      }
    }
    position(false)
  }
  const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(update) }
  const modals = watchModals(schedule)
  update()
  const stopMove = watchAnchorMove(anchor, schedule)
  const resize = new ResizeObserver(schedule)
  resize.observe(trigger)
  return () => {
    disposed = true
    cancelAnimationFrame(frame)
    stopMove()
    resize.disconnect()
    modals.dispose()
  }
}
