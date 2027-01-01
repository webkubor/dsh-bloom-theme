/**
 * 「Bloom 外观」设置页 —— settings.section 槽位的 React 壳。
 */
import { buildDetailRowsHTML, buildRotationRowHTML, bindDetailEvents } from './detail.js'
import { LANG_CHANGE_EVENT, tr, variantName } from './lang.js'
import { FEATURED_VARIANTS, PALETTE } from './palette.js'
import { readVariant } from './dom.js'
import { applyVariant, onVariantChange } from './switcher.js'
import { bloomIconSVG } from './bloom-icon.js'
import type { HostReact } from './ui.js'

/** 设置节 id —— settings.section 与 settings.section.icon 共用它。 */
export const BLOOM_SECTION_ID = 'dsh-bloom-theme.appearance'

function buildPaletteSwatchesHTML(current: string): string {
  const dark = typeof document !== 'undefined' && document.body?.hasAttribute('data-ds-dark-theme')
  return FEATURED_VARIANTS.map((variant) => {
    const p = PALETTE[variant as keyof typeof PALETTE]
    const active = variant === current
    const accent = dark ? p.accentD : p.accentL
    const bg = dark ? p.bgD : p.bgL
    return `<button type="button" class="dsh-bloom-swatch" role="radio" aria-checked="${active}" data-variant="${variant}" data-active="${active}" style="--sw-accent:${accent};--sw-bg:${bg};--sw-rgb:${p.morandi}">
      <span class="dsh-bloom-swatch__orb" aria-hidden="true"></span>
      <span class="dsh-bloom-swatch__name">${variantName(variant)}</span>
    </button>`
  }).join('')
}

export function buildDetailHTML(): string {
  const current = document.body?.dataset.bloomVariant ?? readVariant()
  return `<div class="dsh-bloom-group">${tr('主题')}</div>
    <div class="dsh-bloom-group__body">
      <div class="dsh-bloom-row dsh-bloom-row--palette">
        <span class="dsh-bloom-row__lead"><span class="dsh-bloom-row__icon" aria-hidden="true">${bloomIconSVG()}</span><span class="dsh-bloom-row__label">${tr('配色')}</span></span>
        <div class="dsh-bloom-palette-grid" role="radiogroup" aria-label="${tr('配色')}">${buildPaletteSwatchesHTML(current)}</div>
      </div>
      ${buildRotationRowHTML()}
    </div>${buildDetailRowsHTML()}`
}

/** 已绑定细节行事件的设置页内容，供测试夹具与截图脚本脱离 React 使用。 */
export function buildDetailEl(): HTMLElement {
  const el = document.createElement('div')
  el.className = 'dsh-bloom-detail'
  el.innerHTML = buildDetailHTML()
  bindDetailEvents(el)
  return el
}

interface SlotsLike {
  inject: (name: string, fn: () => unknown) => unknown
  register: (options: unknown, component: unknown) => unknown
}

export function registerBloomSettings(
  ctx: { slots: SlotsLike },
  ns: string,
  React: HostReact,
): void {
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: BLOOM_SECTION_ID,
    order: 50,
    label: () => tr('Bloom'),
    locale: ns,
  }, createBloomSettings(React)))

  ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
    name: 'settings.section.icon',
    id: BLOOM_SECTION_ID,
    order: 50,
    label: () => tr('Bloom'),
    locale: ns,
  }, createBloomIcon(React)))
}

/** 侧栏图标：Bloom 五瓣花。React 由宿主 loader 提供，跟 createBloomSettings 同源传入。 */
export function createBloomIcon(React: HostReact) {
  return function BloomIcon({ size = 16 }: { size?: number }) {
    return React.createElement('span', {
      className: 'dsh-bloom-settings-icon',
      style: { width: `${size}px`, height: `${size}px` },
      'aria-hidden': 'true',
      dangerouslySetInnerHTML: { __html: bloomIconSVG() },
    })
  }
}

export function createBloomSettings(React: HostReact) {
  return function BloomAppearance() {
    const ref = React.useRef<HTMLElement | null>(null)
    React.useEffect(() => {
      const el = ref.current
      if (!el) return
      const rebuild = () => {
        el.innerHTML = buildDetailHTML()
        ;(el as HTMLElement & { rebuildDetail?: () => void }).rebuildDetail = rebuild
      }
      rebuild()
      const unbind = bindDetailEvents(el)
      const onPaletteClick = (e: Event) => {
        const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.dsh-bloom-swatch[data-variant]')
        if (btn?.dataset.variant) applyVariant(btn.dataset.variant)
      }
      const stopPaletteSync = onVariantChange((variant) => {
        el.querySelectorAll<HTMLButtonElement>('.dsh-bloom-swatch[data-variant]').forEach((btn) => {
          const on = btn.dataset.variant === variant
          btn.dataset.active = String(on)
          btn.setAttribute('aria-checked', String(on))
        })
      })
      el.addEventListener('click', onPaletteClick)
      const onLanguageChange = () => rebuild()
      window.addEventListener(LANG_CHANGE_EVENT, onLanguageChange)
      return () => {
        window.removeEventListener(LANG_CHANGE_EVENT, onLanguageChange)
        el.removeEventListener('click', onPaletteClick)
        stopPaletteSync()
        unbind()
      }
    }, [])
    return React.createElement('div', { ref, className: 'dsh-bloom-detail' })
  }
}
