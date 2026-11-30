/** Shared surface colours for the CSS fallback and the official host token layer. */
import { PALETTE } from './palette.js'

export type VariantName = string
export const THEME_TOKEN_SOURCE = 'dsh-bloom-theme'

export interface HostThemeTokenService {
  overrideTokens?: (
    source: string,
    tokens: Record<string, { light: string; dark: string }>,
  ) => () => void
}

/** Keep the palette's temperature, with colour concentrated in accents and ambience.
 * Reading, navigation and input occupy distinct planes in both host and fallback CSS. */
export function surfacePalette(p: { bgL: string; bgD: string }, dark: boolean): Record<'base' | 'layer1' | 'layer2' | 'sidebar', string> {
  const match = /^oklch\(([\d.]+)%\s+[\d.]+\s+([\d.]+)\)$/.exec(dark ? p.bgD : p.bgL)
  const lightness = match ? Number(match[1]) : dark ? 24 : 97
  const hue = match ? Number(match[2]) : 240
  const base = dark ? Math.max(18, Math.min(23, lightness - 5)) : lightness
  const colour = (l: number) => `oklch(${l.toFixed(2)}% ${dark ? 0.006 : 0.004} ${hue})`
  return {
    base: colour(base),
    layer1: colour(Math.min(99.2, base + (dark ? 5 : 1.5))),
    layer2: colour(base + (dark ? 9 : -2.2)),
    sidebar: colour(base - (dark ? 1 : 1.7)),
  }
}

/** Supply both modes together: the host applies these as body inline variables. */
export function buildThemeTokenOverrides(variant: VariantName): Record<string, { light: string; dark: string }> {
  const p = PALETTE[variant]
  if (!p) return {}
  const light = surfacePalette(p, false)
  const dark = surfacePalette(p, true)
  return {
    '--dsw-specific-sidebar-fill': { light: light.sidebar, dark: dark.sidebar },
    '--dsw-alias-bg-base': { light: light.base, dark: dark.base },
    '--dsw-alias-bg-layer-1': { light: light.layer1, dark: dark.layer1 },
    '--dsw-alias-bg-layer-2': { light: light.layer2, dark: dark.layer2 },
  }
}

export function applyThemeTokens(service: HostThemeTokenService | null, variant: VariantName): () => void {
  if (!service || typeof service.overrideTokens !== 'function') return () => {}
  const overrides = buildThemeTokenOverrides(variant)
  if (!Object.keys(overrides).length) return () => {}
  try {
    const dispose = service.overrideTokens(THEME_TOKEN_SOURCE, overrides)
    return typeof dispose === 'function' ? dispose : () => {}
  } catch {
    return () => {}
  }
}
