/**
 * Starlight particle generation for dark-scheme ambience presets.
 * Preset selection lives in ambience.ts; visibility per preset is pure CSS (background.ts).
 */

import { STORAGE_KEY } from './meta.js'
import { mountStarfield, type Star, type StarCluster } from './starfield.js'

interface ChoiceStore<T extends string> {
  read(): T
  write(value: T): boolean
}

function createChoiceStore<T extends string>(suffix: string, values: readonly T[], fallback: T): ChoiceStore<T> {
  const key = `${STORAGE_KEY}-${suffix}`
  const isValue = (raw: unknown): raw is T => typeof raw === 'string' && (values as readonly string[]).includes(raw)
  let current = fallback
  let pendingWrite = false
  let priorValue: string | null | undefined
  return {
    read() {
      try {
        const stored = localStorage.getItem(key)
        if (pendingWrite && priorValue !== undefined && priorValue === stored) return current
        current = isValue(stored) ? stored : fallback
        pendingWrite = false
        priorValue = undefined
      } catch { /* retain the session choice */ }
      return current
    },
    write(value) {
      if (!isValue(value)) return false
      let previous: string | null | undefined
      try { previous = localStorage.getItem(key) } catch { /* private mode */ }
      current = value
      try {
        localStorage.setItem(key, value)
        pendingWrite = false
        priorValue = undefined
      } catch {
        pendingWrite = true
        priorValue = previous
      }
      return true
    },
  }
}

export type MeteorColorMode = 'colorful' | 'solid'
export type MeteorDensity = 'none' | 'sparse' | 'standard' | 'dense'
export type MeteorSpeed = 'slow' | 'standard' | 'fast'

export const METEOR_DENSITIES: readonly MeteorDensity[] = ['none', 'sparse', 'standard', 'dense']

/** How many of the METEOR_MAX meteors each density shows; `none` turns the shower off (#186). */
const METEOR_VISIBLE: Record<MeteorDensity, number> = { none: 0, sparse: 20, standard: 40, dense: Infinity }
const isMeteorHidden = (density: MeteorDensity, index: number): boolean => index >= METEOR_VISIBLE[density]
export const METEOR_SPEEDS: readonly MeteorSpeed[] = ['slow', 'standard', 'fast']
export const METEOR_DENSITY_ATTR = 'data-bloom-meteor-density'
export const METEOR_SPEED_ATTR = 'data-bloom-meteor-speed'

const colorModeStore = createChoiceStore<MeteorColorMode>('meteor-color-mode', ['colorful', 'solid'], 'colorful')
const densityStore = createChoiceStore<MeteorDensity>('meteor-density', METEOR_DENSITIES, 'standard')
const speedStore = createChoiceStore<MeteorSpeed>('meteor-speed', METEOR_SPEEDS, 'standard')

export const readMeteorColorMode = (): MeteorColorMode => colorModeStore.read()
export const writeMeteorColorMode = (mode: MeteorColorMode): boolean => colorModeStore.write(mode)
export const readMeteorDensity = (): MeteorDensity => densityStore.read()
export const writeMeteorDensity = (density: MeteorDensity): boolean => densityStore.write(density)
export const readMeteorSpeed = (): MeteorSpeed => speedStore.read()
export const writeMeteorSpeed = (speed: MeteorSpeed): boolean => speedStore.write(speed)

function applyChoiceAttr(doc: Document, attr: string, value: string): void {
  if (!doc.body) return
  if (value === 'standard') doc.body.removeAttribute(attr)
  else doc.body.setAttribute(attr, value)
}

export function applyMeteorDensity(doc: Document, density: MeteorDensity): void {
  applyChoiceAttr(doc, METEOR_DENSITY_ATTR, density)
  doc.querySelectorAll<HTMLElement>('.s-met').forEach((meteor, index) => {
    meteor.dataset.meteorIndex = String(index + 1)
    const hidden = isMeteorHidden(density, index)
    meteor.classList.toggle('dsh-bloom-meteor-hidden', hidden)
  })
}

export function applyMeteorSpeed(doc: Document, speed: MeteorSpeed): void {
  applyChoiceAttr(doc, METEOR_SPEED_ATTR, speed)
}

const LAYER_ID = 'dsh-bloom-sparkles'
const CORNER_COUNT = 64
const CORNER_W = 360
const CORNER_H = 220
const METEOR_MAX = 60
const MOTION_VARS = ['--bloom-motion-1', '--bloom-motion-2', '--bloom-motion-3']

function rand(seed: number): () => number {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

/** Sample the current theme motion colour so an in-flight meteor keeps its launch hue. */
function sampleMotionColor(doc: Document, streamIndex: number): string {
  const view = doc.defaultView
  if (!view || !doc.body) return ''
  const prop = readMeteorColorMode() === 'solid' ? '--bloom-accent' : (MOTION_VARS[streamIndex] ?? MOTION_VARS[0])
  return view.getComputedStyle(doc.body).getPropertyValue(prop).trim()
}

/** Deterministic star layout: the same seed always gives the same sky. */
export function createStars(seed = 7): Star[] {
  const stars: Star[] = []
  // Top-right cluster: the v0.26.0 corner starlight, same seed and parameters,
  // anchored in pixels to the corner so every preset keeps it unchanged.
  const r = rand(seed * 9973 + 17)
  for (let i = 0; i < CORNER_COUNT; i++) {
    const x = 88 + r() * 12
    const y = -3 + r() * 10
    const ang = (95 + r() * 90) * Math.PI / 180
    const k = r()
    const dist = 50 + k * k * 560
    const big = r() < 0.15
    const size = big ? 1.8 + r() * 0.9 : 0.7 + r() * 1.0
    const star = makeStar(r, 's-tr', size, Math.cos(ang) * dist, Math.sin(ang) * dist * 0.75, 6, 7, 1.1, 1.6, 0.55)
    star.x = CORNER_W - (x / 100) * CORNER_W - size
    star.y = (y / 100) * CORNER_H
    stars.push(star)
  }

  // Extra clusters for the wider presets use their own stream so the corner
  // cluster above stays bit-for-bit identical.
  const q = rand(seed * 7919 + 3)
  // Cluster 2: Bottom-Left Counter-Glow
  for (let i = 0; i < 26; i++) {
    const x = 2 + q() * 24
    const y = 74 + q() * 24
    const ang = (275 + q() * 85) * Math.PI / 180
    const dist = 30 + Math.pow(q(), 1.6) * 460
    stars.push(createParticle(q, x, y, ang, dist, 's-bl'))
  }

  // Cluster 3: Ambient Cosmic Dust
  for (let i = 0; i < 28; i++) {
    const x = q() * 100
    const y = q() * 100
    const ang = q() * 360 * Math.PI / 180
    const dist = 25 + q() * 160
    stars.push(createParticle(q, x, y, ang, dist, 's-amb'))
  }

  // Cluster 4: Bottom-Right Corner Starlight (extends coverage to the right-lower side)
  for (let i = 0; i < 36; i++) {
    const x = 68 + q() * 31
    const y = 58 + q() * 40
    const ang = (150 + q() * 120) * Math.PI / 180
    const dist = 35 + Math.pow(q(), 1.6) * 420
    stars.push(createParticle(q, x, y, ang, dist, 's-amb'))
  }

  // Cluster 5: Full Bottom Horizon Starlight (spreads across the entire lower edge)
  for (let i = 0; i < 44; i++) {
    const x = 4 + q() * 92
    const y = 76 + q() * 23
    const ang = (195 + q() * 150) * Math.PI / 180
    const dist = 25 + Math.pow(q(), 1.6) * 320
    stars.push(createParticle(q, x, y, ang, dist, 's-amb'))
  }

  // A separate deterministic stream adds glow around all four edges only in galaxy.
  // It cannot change the existing clusters or the independent meteor stream below.
  const edge = rand(seed * 104729 + 11)
  for (let i = 0; i < 72; i++) {
    const side = i % 4
    const along = 2 + edge() * 96
    const inset = 1 + edge() * 16
    const x = side === 0 || side === 1 ? along : side === 2 ? inset : 100 - inset
    const y = side === 2 || side === 3 ? along : side === 0 ? inset : 100 - inset
    const angle = edge() * 2 * Math.PI
    const distance = 20 + edge() * 150
    stars.push(createParticle(edge, x, y, angle, distance, 's-galaxy-edge'))
  }
  return stars
}

export function buildSparkles(doc: Document, seed = 7): HTMLElement {
  applyMeteorDensity(doc, readMeteorDensity())
  applyMeteorSpeed(doc, readMeteorSpeed())
  const layer = doc.createElement('div')
  layer.id = LAYER_ID
  layer.className = 'dsh-bloom-sparkles'
  layer.setAttribute('aria-hidden', 'true')

  mountStarfield(layer, createStars(seed))

  // Meteor shower for the galaxy preset: original shape and direction; density picks how many show.
  const m = rand(seed * 6151 + 29)
  for (let i = 0; i < METEOR_MAX; i++) layer.appendChild(makeMeteor(doc, m, i))
  const density = readMeteorDensity()
  layer.querySelectorAll<HTMLElement>('.s-met').forEach((meteor, index) => {
    meteor.dataset.meteorIndex = String(index + 1)
    const hidden = isMeteorHidden(density, index)
    meteor.classList.toggle('dsh-bloom-meteor-hidden', hidden)
  })

  // Per-meteor colour transition: in-flight meteors keep their old colour,
  // newly launched meteors pick up the new palette colour.
  layer.addEventListener('animationstart', (event) => {
    const el = event.target as HTMLElement | null
    if (!el || el.tagName !== 'B') return
    const match = /\bm([123])\b/.exec(el.className)
    const color = sampleMotionColor(doc, match ? Number(match[1]) - 1 : 0)
    if (color) el.style.setProperty('--meteor-color', color)
  })
  // Landed: wait out the rest of the cycle, then fly again.
  layer.addEventListener('animationend', (event) => {
    const el = event.target as HTMLElement
    const cycle = cycles.get(el)
    if (!cycle) return
    el.style.animationDelay = paced(cycle.rest * (doc.body.hasAttribute('data-bloom-snowing') ? 3 : 1))
    el.style.animationName = el.style.animationName ? '' : 'bloom-meteor-again'
  })
  // Hidden in flight: return to the initial spread, so showing the sky again is not a long empty wait.
  // Browsers do not always report meteors hidden while waiting; those simply wait out their own rest.
  layer.addEventListener('animationcancel', (event) => {
    const el = event.target as HTMLElement
    const cycle = cycles.get(el)
    if (cycle) el.style.animationDelay = paced(cycle.first)
  })

  return layer
}

/** Share of a meteor's cycle spent in flight; it is invisible for the rest. */
const FLIGHT = .24
/** Seconds before the first flight (negative: already flying) and between later flights. */
const cycles = new WeakMap<HTMLElement, { first: number; rest: number }>()
const paced = (seconds: number): string => `calc(${seconds.toFixed(2)}s * var(--bloom-meteor-pace, 1))`

function makeMeteor(doc: Document, r: () => number, i: number): HTMLElement {
  const meteor = doc.createElement('b')
  meteor.className = `s-met m${(i % 3) + 1}`
  meteor.dataset.meteorIndex = String(i + 1)
  // Original top/right start, original angle, original shape — only travel extended so it reaches bottom-left.
  const fromTop = r() < 0.62
  const left = fromTop ? 8 + r() * 100 : 70 + r() * 34
  const top = fromTop ? -6 + r() * 10 : r() * 62
  const len = 140 + r() * 200
  const dur = 4.5 + r() * 7
  const st = meteor.style
  st.left = `${left.toFixed(2)}%`
  st.top = `${top.toFixed(2)}%`
  st.width = `${len.toFixed(0)}px`
  st.height = `${(1.8 + r() * 1.4).toFixed(2)}px`
  st.setProperty('--rot', `${(-28 - r() * 16).toFixed(1)}deg`)
  st.setProperty('--travel', `${(920 + r() * 980).toFixed(0)}px`)
  st.setProperty('--peak', (0.75 + r() * 0.25).toFixed(2))
  const elapsed = r() * dur
  const first = elapsed < dur * FLIGHT ? -elapsed : dur - elapsed
  cycles.set(meteor, { first, rest: dur * (1 - FLIGHT) })
  st.animationDuration = paced(dur * FLIGHT)
  st.animationDelay = paced(first)
  const color = sampleMotionColor(doc, i % 3)
  if (color) st.setProperty('--meteor-color', color)
  return meteor
}

function makeStar(
  r: () => number, cluster: StarCluster, size: number, dx: number, dy: number,
  durBase: number, durSpan: number, twBase: number, twSpan: number, tintRatio: number,
): Star {
  const peak = 0.35 + r() * 0.65
  const drift = durBase + r() * durSpan
  const twinkle = twBase + r() * twSpan
  const tint = r() < tintRatio
  return { cluster, tint, size, glow: size * 2.4, x: 0, y: 0, dx, dy, peak, drift, twinkle, driftPhase: r() * drift, twinklePhase: r() * twinkle }
}

function createParticle(r: () => number, x: number, y: number, ang: number, dist: number, cluster: StarCluster): Star {
  const galaxyOnly = cluster === 's-amb' || cluster === 's-galaxy-edge'
  const big = r() < (galaxyOnly ? 0.32 : 0.15)
  const size = big ? 1.8 + r() * 0.9 : 0.7 + r() * 1.0
  const star = makeStar(r, cluster, size, Math.cos(ang) * dist, Math.sin(ang) * dist * 0.75, 6.5, 7.5, 1.2, 1.8, 0.55)
  if (galaxyOnly) {
    star.peak = Math.max(0.55, star.peak)
    star.glow = Math.max(3, star.glow)
  }
  star.x = x
  star.y = y
  return star
}
