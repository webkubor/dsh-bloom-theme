/** One material system, with quiet navigation and a raised input plane. */
const ROOT = 'html body[data-bloom-variant]:is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme]))'
const HOSTS = [
  '[class*="_sidebarCol"]',
  'header[class*="_header"]',
  'div[class*="_composer"] div[class*="_card"]',
  '[class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]',
]
const scope = (suffix = '') => HOSTS.map(selector => `${ROOT} ${selector}${suffix}`).join(',\n')
const grain = (light: boolean) => {
  const color = light ? '0' : '1'
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 ' + color + ' 0 0 0 0 ' + color + ' 0 0 0 0 ' + color + ' 0 0 0 .05 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>'
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
}

export const SURFACES_CSS = `
${ROOT} {
  /* 纯模糊：SVG 位移图不要进 backdrop-filter，见 liquid.ts 的性能说明 */
  --bloom-surface-filter: blur(3px) saturate(1.2);
  --bloom-surface-opacity: 78%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 12%, transparent);
  --bloom-surface-image: radial-gradient(120% 85% at 12% -28%, rgba(255,255,255,.14), transparent 65%), linear-gradient(150deg, rgba(255,255,255,.05), transparent 32%, transparent 75%, rgba(255,255,255,.025));
}
${ROOT}[data-ds-dark-theme] {
  --bloom-surface-image: radial-gradient(120% 85% at 12% -28%, rgba(255,255,255,.08), transparent 65%), linear-gradient(150deg, rgba(255,255,255,.025), transparent 32%, transparent 75%, rgba(255,255,255,.02));
}
${ROOT}[data-bloom-glass="frosted"] {
  --bloom-surface-filter: blur(24px) saturate(1.15);
  --bloom-surface-opacity: 88%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 16%, transparent);
  --bloom-surface-image: none;
}
${ROOT}[data-bloom-glass="matte"] {
  --bloom-surface-filter: blur(8px) saturate(1.02);
  --bloom-surface-opacity: 96%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 8%, transparent);
  --bloom-surface-image: ${grain(true)};
}
${ROOT}[data-bloom-glass="matte"][data-ds-dark-theme] { --bloom-surface-image: ${grain(false)}; }
${scope()} {
  --bloom-surface-plane: var(--dsw-alias-bg-layer-1, #fff);
  --bloom-surface-shadow: 0 4px 10px rgba(0,0,0,.03), 0 16px 40px rgba(0,0,0,.07);
  position: relative;
  z-index: 0;
  background: transparent;
  background-image: none;
  border-color: transparent;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
${ROOT} [class*="_sidebarCol"] {
  --bloom-surface-plane: var(--dsw-specific-sidebar-fill);
  --bloom-surface-shadow: inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) 20%, rgba(255,255,255,.45)), inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) 18%, transparent), 8px 0 26px -14px color-mix(in oklch, var(--bloom-accent, #6b8f71) 16%, transparent);
}
${ROOT}[data-ds-dark-theme] [class*="_sidebarCol"] {
  --bloom-surface-shadow: inset 0 1px 0 rgba(255,255,255,.12), inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) 32%, rgba(255,255,255,.16)), inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) 40%, transparent), 8px 0 28px -12px color-mix(in oklch, var(--bloom-accent, #6b8f71) 36%, transparent);
}
${ROOT} header[class*="_header"] {
  --bloom-surface-plane: var(--dsw-alias-bg-base);
  --bloom-surface-shadow: 0 0 0 transparent;
}
${ROOT}[data-ds-dark-theme] div[class*="_composer"] div[class*="_card"],
${ROOT}[data-ds-dark-theme] [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"] {
  --bloom-surface-shadow: 0 4px 12px rgba(0,0,0,.16), 0 20px 48px rgba(0,0,0,.22);
}
${scope('::before')} {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border: 0;
  border-radius: inherit;
  background-color: color-mix(in oklch, var(--bloom-surface-plane) var(--bloom-surface-opacity), transparent);
  background-image: var(--bloom-surface-image);
  box-shadow: var(--bloom-surface-edge), var(--bloom-surface-shadow);
  backdrop-filter: var(--bloom-surface-filter);
  -webkit-backdrop-filter: var(--bloom-surface-filter);
}
${scope(':hover')},
${scope(':focus-within')} { border-color: transparent; box-shadow: none; }
${ROOT} div[class*="_bubble"] { backdrop-filter: none; -webkit-backdrop-filter: none; contain: style; }
${ROOT} .md-code-block { contain: style; }
/* In the host Shiki layout the banner already owns its top corners. Round the
   actual code background instead of clipping the sticky banner on every scroll.
   Keep the generic clip for streaming text, diffs and nonstandard wrappers. */
${ROOT} .md-code-block:has(> [data-code-block-content]:last-child > div:only-child > pre.shiki:only-child) {
  overflow: visible;
}
${ROOT} .md-code-block > [data-code-block-content]:last-child > div:only-child > pre.shiki:only-child {
  --bloom-code-inner-radius: max(0px, calc(var(--dsl-code-block-border-radius, var(--dsw-radius-lg, 12px)) - 1px));
  border-bottom-left-radius: var(--bloom-code-inner-radius);
  border-bottom-right-radius: var(--bloom-code-inner-radius);
}
${ROOT} .md-code-block > [data-code-block-content]:only-child > div:only-child > pre.shiki:only-child {
  border-top-left-radius: var(--bloom-code-inner-radius);
  border-top-right-radius: var(--bloom-code-inner-radius);
}
/* 宿主给高亮完成的 pre.shiki 强制铺实色，标题栏也有底色。只跳过被遮住的
   滤镜；保持原有层叠上下文和 sticky 复制栏，不影响透明的流式、diff 及普通代码。 */
html body[data-bloom-variant]:is([data-bloom-glass="matte"], [data-bloom-glass="frosted"])
  .md-code-block:has(> [data-code-block-content] > div > pre.shiki) {
  isolation: isolate;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
/* [LES-36] */
${scope()} {
  background-color: transparent;
  background-image: none;
}
${ROOT} [class*="_sidebarCol"],
${ROOT} [class*="_composerSeat"] {
  border-right-color: transparent;
  border-left-color: transparent;
}
/* [LES-36] */
html body[data-bloom-variant][data-ds-dark-theme] [class*="_frame"]:not([data-sidebar-drawer]) [class*="_sidebarCol"] {
  background: transparent;
}

/* 桌面侧栏不能自建层叠上下文，否则内部的 fixed 弹窗会被聊天输入框盖住（#217）。 */
${ROOT} [class*="_frame"]:not([data-sidebar-drawer]) [class*="_sidebarCol"] {
  z-index: auto;
}

/* 窄屏抽屉（<768px）是宿主画在遮罩上的浮层：absolute + z-index:71，底下压着
   z-index:70 的 .drawerMask。玻璃层会把它改回 relative、清空底色，并把 z-index
   压到 0 —— 侧栏于是整块落到遮罩下面：文字和聊天叠成半透明（看不清），点击和
   滑动也都被遮罩吃掉。抽屉期间整块退回宿主自己的组合，桌面宽屏不受影响。 */
${ROOT} [class*="_frame"][data-sidebar-drawer] [class*="_sidebarCol"] {
  position: absolute;
  inset: 0 auto 0 0;
  grid-area: auto;
  z-index: 71;
  background-color: var(--dsw-specific-sidebar-fill, #14171a);
  background-image: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.08), 8px 0 32px -10px rgba(0, 0, 0, 0.45);
}
${ROOT} [class*="_frame"][data-sidebar-drawer] [class*="_sidebarCol"]::before {
  content: none;
  background: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

/* 浮动玻璃顶栏兼容（如 @michengai/dsh-codex-ui 的 [data-dsh-glass-float] 云母浮动模式）：
   该模式用 margin-top: -95px 让 [data-conversation-scroll] 滚动区穿过悬浮顶栏，
   并依赖 header 的 z-index: 8 保持顶栏压在滚动区之上。上面 scope() 用更高特异度
   把 header 的 z-index 压成了 0，叠加 component.ts 给 _scrollBody 加的 position: relative，
   导致 DOM 靠后的聊天滚动区直接画在顶栏之上，文字盖住顶栏并吞掉全部 hover 与点击
   （只有挂在 overlayLayer z-index: 80 的 Bloom 切换器能点）。在浮动模式下恢复 z-index: 8，
   仍低于输入框(9)/拖拽柄(11)/overlay(20)/抽屉(71)/切换器(80)，非浮动模式不受影响。 */
html[data-dsh-glass-float] body[data-bloom-variant]:is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme])) [data-phase=active] header[class*="_header"],
${ROOT} [data-dsh-glass-float] [data-phase=active] header[class*="_header"] {
  z-index: 8;
}
@media (prefers-reduced-transparency: reduce) {
  ${ROOT}:not([data-bloom-glass]) {
    --bloom-surface-filter: none;
    --bloom-surface-opacity: 100%;
    --bloom-surface-image: none;
  }
}
@media (prefers-contrast: more), (forced-colors: active), print {
  ${ROOT}:is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme])) {
    --bloom-surface-filter: none;
    --bloom-surface-opacity: 100%;
    --bloom-surface-image: none;
  }
}
`
