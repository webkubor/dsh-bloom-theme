const ACC = 'var(--bloom-accent, #6b8f71)'
const FLOAT = '0 2px 4px -2px rgba(24,38,54,.14), 0 12px 28px -20px rgba(24,38,54,.22)'
/*
 * 性能（2026-11 实测，DSH 桌面端 / Win / dpr1.5）：这里原本是
 *   blur(3px) url("#dsh-bloom-liquid-lens") saturate(1.2)
 * 把 SVG feDisplacementMap 当 backdrop-filter 用。它每帧都要把背后已合成
 * 的内容取回、跑一遍滤镜图再合成 —— 只有 4 条规则，但页面上每个大面板都中招。
 * 实测（14.9k 节点）：带 url() 20 fps -> 换成纯 blur 98 fps -> 完全不要 119 fps。
 * 位移量只有 0.016，肉眼几乎看不出差别，所以统一退回纯模糊。
 * 不要再把 SVG 滤镜塞回 backdrop-filter。
 */
const BLUR = 'blur(3px) saturate(1.2)'

export function liquidSurfaces(s: string, dark = false): string {
  const base = 'var(--dsw-alias-bg-layer-1, #17202b)'
  const PANE = dark
    ? `linear-gradient(145deg, color-mix(in oklch, ${base} 52%, transparent), color-mix(in oklch, ${base} 18%, transparent) 42%, color-mix(in oklch, ${base} 34%, transparent))`
    : 'linear-gradient(145deg, rgba(255,255,255,.46), rgba(255,255,255,.08) 42%, rgba(255,255,255,.22))'
  const MENU = dark
    ? `linear-gradient(145deg, color-mix(in oklch, ${base} 94%, transparent), color-mix(in oklch, ${base} 90%, transparent))`
    : 'linear-gradient(145deg, rgba(255,255,255,.90), rgba(255,255,255,.84))'
  const RIM = dark
    ? 'inset 0 1px 0 rgba(255,255,255,.24), inset 1px 0 0 rgba(255,255,255,.12), inset 0 -1px 0 rgba(0,0,0,.24), inset -1px 0 0 rgba(0,0,0,.12), inset 0 4px 5px -4px rgba(255,255,255,.3)'
    : 'inset 0 1px 0 rgba(255,255,255,.98), inset 1px 0 0 rgba(255,255,255,.72), inset 0 -1px 0 rgba(60,75,90,.10), inset -1px 0 0 rgba(60,75,90,.06), inset 0 4px 5px -4px #fff'
  const highlight = dark ? 'rgba(255,255,255,.20)' : 'rgba(255,255,255,.8)'
  const css = `
/* [LES-27] */
${s} header[class*="_header"],
${s} [class*="_sidebarCol"],
${s} div[class*="_composer"] div[class*="_card"] {
  position: relative;
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: ${RIM}, ${FLOAT};
}
${s} header[class*="_header"]::before,
${s} [class*="_sidebarCol"]::before,
${s} div[class*="_composer"] div[class*="_card"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border: 0;
  border-radius: inherit;
  pointer-events: none;
  background: ${PANE};
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: none;
}
${s} [class*="_sidebarCol"] {
  box-shadow: 8px 0 26px -14px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? '34%' : '16%'}, transparent);
}
${s} header[class*="_header"] {
  box-shadow: none;
}
${s} [class*="_centerCol"] {
  border-left-color: transparent;
}
${s} [class*="_sidebarCol"]::before,
${s} header[class*="_header"]::before {
  /* #125: inset:6px + 14px 圆角会把顶栏/侧栏画成悬空卡片，窗口角上留出
     一块没玻璃的缝，用户实拍「左上角单独圆角了」。面板必须贴边、圆角
     继承宿主容器（窗口本身的圆角），不再自造悬浮卡片观感。 */
  inset: 0;
  border-radius: inherit;
  box-shadow: ${RIM};
}
${s} [class*="_sidebarCol"]::before {
  box-shadow:
    ${RIM},
    inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? '30%' : '20%'}, rgba(255,255,255,${dark ? '0.14' : '0.45'})),
    inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? '38%' : '18%'}, transparent);
}
${s} [class*="_sidebarCol"] [class*="_root"]:has(> [class*="_regionArea"]),
${s} [class*="_sidebarCol"] :is([class*="_regionArea"], [class*="_listArea"], [class*="_treeBody"], [class*="_list"]) {
  background: none;
}
${s} [class*="_sidebarCol"] [class*="_fade"] {
  background: none;
}
${s} [class*="_sidebarCol"] [class*="_footerActions"] {
  box-shadow: none;
}

/* [LES-25] */
${s} header[class*="_header"]::before {
  bottom: 0;
}
${s} header[class*="_header"] > div[class*="_tabs"] {
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
}
${s} .dsh-bloom-menu {
  position: absolute;
  background: ${MENU};
  border-color: transparent;
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: ${RIM}, 0 12px 32px -14px rgba(24,38,54,.2);
}
${s} .dsh-bloom-head { box-shadow: none; }
${s} div[class*="_bubble"],
${s} div[class*="_dock"]:has(> [class*="_preview"]),
${s} [class*="_menu"]:not([class*="_menuAnchor"]),
${s} [class*="_selector"],
${s} .md-code-block {
  background: ${PANE};
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: ${RIM};
}

${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"],
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_preview"] {
  background: transparent;
  border-color: transparent;
  box-shadow: inset 0 1px 0 ${highlight};
}
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]::before,
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_preview"]::before {
  background: ${PANE};
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: none;
}

/* [LES-21] */
${s} div[class*="_composer"] div[class*="_card"]:hover,
${s} div[class*="_composer"] div[class*="_card"]:focus-within {
  border-color: transparent;
  box-shadow: ${RIM}, ${FLOAT};
}
${s} div[class*="_composer"] div[class*="_card"]:has(:focus-visible) {
  box-shadow: inset 0 0 0 1px color-mix(in oklch, ${ACC} 42%, #fff), ${FLOAT};
}

${s} .dsh-bloom-trigger,
${s} :is(.dsh-bloom-appearance__btn, .dsh-bloom-icon-choice)[data-active="true"] {
  background: ${dark ? PANE : 'linear-gradient(150deg, rgba(255,255,255,.8), rgba(255,255,255,.36))'};
  border-color: transparent;
  box-shadow: ${RIM}, 0 2px 6px -4px rgba(24,38,54,.2);
}
`
  return css
}
