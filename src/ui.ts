import { mountSwitcher } from './switcher.js'
import { buildSparkles } from './starlight.js'
import { disposeStarfield } from './starfield.js'
import { buildLiquidLens } from './liquid-lens.js'
import { buildFogDefinitions } from './fog.js'
import { buildTypingSparksLayer, TYPING_SPARKS_ID } from './typing.js'
import { buildRipplesLayer, RIPPLES_ID } from './ripple.js'
import { buildHomeStudioLayer, HOME_STUDIO_ID } from './home-studio.js'
import { buildComposerFrostLayer, COMPOSER_FROST_ID } from './season.js'
import { buildFireworksLayer, FIREWORKS_ID } from './fireworks.js'

/** React comes from the host loader; no second React copy is bundled. */
export interface HostReact {
  createElement(type: string | (() => unknown), props: Record<string, unknown>): unknown
  useRef<T>(initial: T): { current: T }
  useEffect(setup: () => void | (() => void), deps: unknown[]): void
}

/** Both containers belong to Bloom's Slots. The menu escapes clipped host headers. */
export function createBloomComponents(React: HostReact, installUpdateCheck: (host: HTMLElement) => () => void) {
  let overlay: HTMLElement | null = null
  const onOverlayChange = new Set<() => void>()

  function Switcher() {
    const anchor = React.useRef<HTMLDivElement | null>(null)
    React.useEffect(() => {
      let dispose: (() => void) | undefined
      const sync = () => {
        dispose?.()
        dispose = overlay && anchor.current ? mountSwitcher(overlay, anchor.current) : undefined
      }
      onOverlayChange.add(sync)
      sync()
      return () => { onOverlayChange.delete(sync); dispose?.() }
    }, [])
    return React.createElement('div', {
      ref: anchor, className: 'dsh-bloom-slot', 'data-bloom-slot': 'switcher', 'aria-hidden': true,
    })
  }

  function Decorations() {
    const host = React.useRef<HTMLDivElement | null>(null)
    React.useEffect(() => {
      const container = host.current
      if (!container) return
      const sparkles = buildSparkles(container.ownerDocument)
      const lens = buildLiquidLens(container.ownerDocument)
      const fog = buildFogDefinitions(container.ownerDocument)
      const ripples = buildRipplesLayer(container.ownerDocument)
      const typingSparks = buildTypingSparksLayer(container.ownerDocument)
      const homeStudio = buildHomeStudioLayer(container.ownerDocument)
      const composerFrost = buildComposerFrostLayer(container.ownerDocument)
      const fireworks = buildFireworksLayer(container.ownerDocument)
      for (const id of [RIPPLES_ID, TYPING_SPARKS_ID, HOME_STUDIO_ID, COMPOSER_FROST_ID, FIREWORKS_ID]) {
        container.ownerDocument.querySelectorAll(`#${id}`).forEach((el) => {
          if (!container.contains(el)) el.remove()
        })
      }
      container.append(lens, fog, sparkles, ripples, fireworks, typingSparks, homeStudio, composerFrost)
      const stopUpdates = installUpdateCheck(container)
      overlay = container
      onOverlayChange.forEach((sync) => sync())
      return () => {
        overlay = null
        onOverlayChange.forEach((sync) => sync())
        stopUpdates()
        disposeStarfield(sparkles)
        sparkles.remove()
        lens.remove()
        fog.remove()
        ripples.remove()
        fireworks.remove()
        typingSparks.remove()
        homeStudio.remove()
        composerFrost.remove()
      }
    }, [])
    return React.createElement('div', { ref: host, className: 'dsh-bloom-overlay', 'data-bloom-slot': 'decorations' })
  }

  return { Switcher, Decorations }
}
