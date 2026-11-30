/**
 * 「Bloom 外观」设置页 —— settings.section 槽位的 React 壳。
 *
 * 下拉菜单只留「主题 + 模式 + 设置入口」，细节配置（质感、背景、流星、自动换色、
 * 动效）收敛进 DSH 设置的「Bloom 外观」页。
 *
 * 这套 DOM 是给设置面板重写的（不是把下拉的行搬过来）：
 *   - 下拉是窄栏、控件紧贴标题；设置页是宽栏，标题在上、控件右对齐
 *   - 分组用卡片 + 组标题，视觉基线见 AGENTS.md「干净、通透、耐看，正文优先」
 *   - 侧栏图标走 settings.section.icon 槽（注册 id 必须等于 section id）
 */
import { buildDetailRowsHTML, bindDetailEvents } from './detail.js'
import { LANG_CHANGE_EVENT, tr, variantName } from './lang.js'
import { VARIANTS } from './palette.js'
import { readVariant } from './dom.js'
import { applyVariant, onVariantChange } from './switcher.js'
import { bloomIconSVG } from './bloom-icon.js'
import type { HostReact } from './ui.js'

/** 设置节 id —— settings.section 与 settings.section.icon 共用它。 */
export const BLOOM_SECTION_ID = 'dsh-bloom-theme.appearance'

export function buildDetailHTML(): string {
  // Blank conversations do not render the host's header utilities Slot.
  // Keep palette selection reachable through the existing settings Slot as well.
  const current = document.body?.dataset.bloomVariant ?? readVariant()
  const choices = VARIANTS.map(variant =>
    `<option value="${variant}"${variant === current ? ' selected' : ''}>${variantName(variant)}</option>`,
  ).join('')
  return `<div class="dsh-bloom-group">${tr('主题')}</div>
    <div class="dsh-bloom-group__body">
      <div class="dsh-bloom-row">
        <span class="dsh-bloom-row__lead"><span class="dsh-bloom-row__icon" aria-hidden="true">${bloomIconSVG()}</span><span class="dsh-bloom-row__label">${tr('配色')}</span></span>
        <span class="dsh-bloom-row__control"><select class="dsh-bloom-palette__select" aria-label="${tr('配色')}">${choices}</select></span>
      </div>
    </div>${buildDetailRowsHTML()}`
}

interface SlotsLike {
  inject: (name: string, fn: () => unknown) => unknown
  register: (options: unknown, component: unknown) => unknown
}

/**
 * 注册设置节 —— DSH 设置对话框左导航新增「Bloom 外观」页（order 50，排在 Agent 预设之后）。
 *
 * 契约（见 dsh-client-ui-settings/lib/types/client/contract/slots.d.ts）：
 *   settings.section: { kind: 'list'; scope: 'root'; owner: SettingsSectionOwnerProps }
 *   owner: { close: () => void } —— 关闭设置面板（shell 管理 open 状态）。
 *
 * ⚠️ label 必须是零 ctx 依赖的惰性函数。shell 渲染导航时才调用它；闭包里读
 *    ctx.locale 会因本模块 exports.inject = ['slots']（locale 是可选依赖）而
 *    直接抛 "cannot get property 'locale' without inject" —— 2026-10-30 同款
 *    陷阱，可选链和 try/catch 都救不了（抛在取值那一步），整条菜单项直接消失。
 *    用插件自己的 tr()：bindLocaleToHost 已把它接到 DSH 语言上，每次调用现取
 *    文案，换语言后 shell 重渲拿到的就是新词。
 */
export function registerBloomSettings(
  ctx: { slots: SlotsLike },
  ns: string,
  React: HostReact,
): void {
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section',
    id: BLOOM_SECTION_ID,
    order: 50,
    // 导航文字要短：owner 2026-11-21「英文字母为什么搞那么长？短一点、能看出是插件就行」。
    // 「Bloom」既是插件名，两端用户都认得，也不会在窄导航里被截成省略号。
    label: () => tr('Bloom'),
    locale: ns,
  }, createBloomSettings(React)))

  // 侧栏图标：注册 id 必须等于 section id，否则永不渲染。
  // 用 Bloom 自己的五瓣花（与 icon.svg 同形）——不同配色共用同一花形，便于识别插件。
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

/**
 * 生成设置节组件。
 *
 * 语言是 DSH 的偏好（locale.preference）：换语言时面板要跟着重画 ——
 * 否则会出现「DSH 是中文、设置页还是英文」的割裂。监听挂在 window 上，
 * 重建后委托事件仍然挂在容器上，无需重绑。
 */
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
      const onPaletteChange = (e: Event) => {
        const choice = (e.target as HTMLElement).closest<HTMLSelectElement>('.dsh-bloom-palette__select')
        if (choice) applyVariant(choice.value)
      }
      const stopPaletteSync = onVariantChange(variant => {
        const choice = el.querySelector<HTMLSelectElement>('.dsh-bloom-palette__select')
        if (choice) choice.value = variant
      })
      el.addEventListener('change', onPaletteChange)
      const onLanguageChange = () => rebuild()
      window.addEventListener(LANG_CHANGE_EVENT, onLanguageChange)
      return () => {
        window.removeEventListener(LANG_CHANGE_EVENT, onLanguageChange)
        el.removeEventListener('change', onPaletteChange)
        stopPaletteSync()
        unbind()
      }
    }, [])
    return React.createElement('div', { ref, className: 'dsh-bloom-detail' })
  }
}
