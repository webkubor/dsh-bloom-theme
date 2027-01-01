/**
 * 顶栏主题切换器与外观菜单样式。
 * 路由：conversation.session.header.utilities 提供锚点，shell.overlay 承载控件。
 */
import { dewLayer, sunLayer } from '../season-art.js'

function frostCornerSvg(stroke: string, glow: string, highlight: string, flipX = false, flipY = false): string {
  const tx = flipX ? 'translate(96 0) scale(-1 1)' : flipY ? 'translate(0 96) scale(1 -1)' : ''
  const xf = flipX && flipY ? 'translate(96 96) scale(-1 -1)' : tx
  const svg = [
    '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">',
    '<defs><radialGradient id="g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(2 2) scale(78)">',
    '<stop offset="0" stop-color="' + glow + '" stop-opacity=".28"/>',
    '<stop offset=".45" stop-color="' + glow + '" stop-opacity=".11"/>',
    '<stop offset="1" stop-color="' + glow + '" stop-opacity="0"/>',
    '</radialGradient></defs>',
    '<g transform="' + xf + '"><rect width="96" height="96" fill="url(#g)"/>',
    '<g fill="none" stroke="' + stroke + '" stroke-linecap="round">',
    '<path d="M2 24 C10 17, 17 10, 25 2 M8 37 C14 27, 23 18, 38 7 M2 13 L13 2" stroke-width=".75" stroke-opacity=".46"/>',
    '<path d="M12 14 L8 6 M12 14 L20 10 M21 9 L20 3 M15 22 L7 21 M27 12 L33 13 M19 29 L17 36 M4 48 C10 41, 14 35, 18 28 M47 4 C40 9, 34 14, 27 18" stroke-width=".6" stroke-opacity=".36"/>',
    '<path d="M5 18 L5 13 M17 5 L12 5 M30 4 L28 10 M4 30 L10 28 M42 12 L46 6 M12 42 L6 46" stroke-width=".55" stroke-opacity=".32"/>',
    '</g><g stroke="' + highlight + '" stroke-width=".6" stroke-opacity=".55" stroke-linecap="round">',
    '<path d="M17 17v5M14.5 19.5h5M31 9v3.6M29.2 10.8h3.6M9.5 31v3.6M7.7 32.8h3.6"/>',
    '</g></g></svg>',
  ].join('')
  return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'
}

function winterFrostLayer(dark: boolean): string {
  const stroke = dark ? '#dcf0ff' : '#5ea6db'
  const glow = dark ? '#cfeaff' : '#ffffff'
  const hi = dark ? '#ffffff' : '#9ed4f8'
  const topFade = dark ? 'rgba(215, 240, 255, .12)' : 'rgba(255, 255, 255, .40)'
  const botFade = dark ? 'rgba(195, 230, 255, .08)' : 'rgba(180, 222, 250, .16)'
  return [
    frostCornerSvg(stroke, glow, hi) + ' top left / 72px 72px no-repeat',
    frostCornerSvg(stroke, glow, hi, true, false) + ' top right / 72px 72px no-repeat',
    frostCornerSvg(stroke, glow, hi, false, true) + ' bottom left / 72px 72px no-repeat',
    frostCornerSvg(stroke, glow, hi, true, true) + ' bottom right / 72px 72px no-repeat',
    'linear-gradient(180deg, ' + topFade + ' 0%, transparent 16%, transparent 86%, ' + botFade + ' 100%)',
  ].join(', ')
}

export const SWITCHER_CSS = `
/* The host positions our empty anchor among the header utilities.
   Native corner controls keep their own slot (#142/#143). */
.dsh-bloom-slot { display: inline-block; flex: none; }
.dsh-bloom-overlay { pointer-events: none; }
.dsh-bloom-overlay #dsh-bloom-update-banner { pointer-events: auto; }
.dsh-bloom-switcher[data-slotted="true"] { --bloom-menu-max-h: calc(100vh - 24px); position: fixed; pointer-events: auto; z-index: 80; }
/* The overlay trigger follows only Bloom's own utilities anchor. left: 0 is
   the menu's pre-measure placeholder; placeMenu() measures the viewport on open
   and right-aligns / clamps the panel to keep its controls on screen. */
.dsh-bloom-switcher[data-slotted="true"] .dsh-bloom-menu { left: 0; right: auto; max-width: calc(100vw - 96px); max-height: var(--bloom-menu-max-h, calc(100vh - 24px)); overflow-y: auto; overscroll-behavior: contain; }
.dsh-bloom-switcher {
  position: relative;
  display: inline-flex;
  align-items: center;
  font: 12px/1.2 -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  user-select: none;
  /* The macOS/Windows frameless header must let its own controls receive clicks. */
  -webkit-app-region: no-drag;
}
.dsh-bloom-switcher * { -webkit-app-region: no-drag; }

.dsh-bloom-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 9px;
  border-radius: 9px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,0.08));
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 30%);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  color: var(--dsw-alias-label-secondary, #555);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.dsh-bloom-trigger:hover {
  border-color: var(--bloom-hairline-strong);
  box-shadow: 0 0 14px -6px var(--bloom-glow);
}
.dsh-bloom-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4a90e2);
  outline-offset: 2px;
}
.dsh-bloom-trigger__name {
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #222);
}
.dsh-bloom-chevron {
  opacity: 0.55;
  transition: transform 0.2s ease;
}
.dsh-bloom-trigger[aria-expanded="true"] .dsh-bloom-chevron { transform: rotate(180deg); }

.dsh-bloom-dot {
  width: 14px; height: 14px;
  border-radius: 999px;
  flex: none;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.12);
}
/* 色点是这身皮肤的「配色样本」，不能只是一块平涂 —— 它是用户判断「这个配色长什么样」
   的唯一依据。给它玻璃质感：顶部一道内高光（球面反光）+ 底部柔光晕（离开发光面）。
   跟整套皮肤的玻璃语言一致，而不是十个平涂小方块。
 *
 * ⚠️ 不要在这里用 color-mix 配 var(--bloom-morandi)：
 * --bloom-morandi 存的是 RGB 三元组（"146, 168, 179"，供 rgba(var(...)) 用），
 * 不是色值 —— 塞进 oklch 语法非法，**整条 box-shadow 一起失效**（computed 变 none）。
 * 实测踩过：规则命中、优先级也对，但画面上一点影子都没有。
 * （--bloom-accent 才是色值，可以用 color-mix。） */
.dsh-bloom-option .dsh-bloom-dot {
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.38),
    inset 0 -1px 1px rgba(0, 0, 0, 0.14),
    0 0 0 1px rgba(146, 168, 179, 0.22),
    0 1px 4px rgba(0, 0, 0, 0.22);
  transition: box-shadow var(--bloom-dur-fast, 130ms) var(--bloom-ease, cubic-bezier(0.2,0.8,0.2,1));
}
.dsh-bloom-option:hover .dsh-bloom-dot,
.dsh-bloom-option[data-active="true"] .dsh-bloom-dot {
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.45),
    inset 0 -1px 1px rgba(0, 0, 0, 0.14),
    0 0 0 1px rgba(146, 168, 179, 0.38),
    0 2px 7px rgba(0, 0, 0, 0.28);
}

/* 面板头部：标题、配色胶囊与关闭按钮 */
.dsh-bloom-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px 10px;
  border-bottom: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 7%, transparent);
}
/* 有新版时的小红点：徽标本体在「版本与更新」折叠区里，默认看不见，
   所以在触发器和那一行入口各点一个 6px 圆点。用 accent 而不是红色 ——
   这是"有更新"不是"出错了"，莫兰迪主题里一点纯红会非常突兀。 */
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-trigger::after,
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-more::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--bloom-accent, #6b8f71);
  box-shadow: 0 0 6px -1px var(--bloom-glow);
  flex: 0 0 auto;
}
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-trigger::after {
  margin-left: 1px;
}
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-more::after {
  margin-left: 4px;
}

.dsh-bloom-head__title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-head__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: auto;
  padding: 3px 10px;
  border-radius: 999px;
  /* 浅色底代替描边：一圈线在头部会和标题争视觉重量 */
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
  font-size: 12px;
}
.dsh-bloom-season-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #666);
  background: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 5%, transparent);
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 8%, transparent);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="winter"] .dsh-bloom-season-pill {
  color: #2f6c96;
  background: rgba(190, 228, 255, 0.24);
  border-color: rgba(145, 202, 242, 0.42);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="winter"] .dsh-bloom-season-pill {
  color: #cbe7ff;
  background: rgba(168, 218, 255, 0.12);
  border-color: rgba(205, 236, 255, 0.24);
}
/* 标签与输入框、面板边框用同一套季节光：春露青绿、夏日顶边彩光、秋珀从右侧渗入。 */
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="spring"] .dsh-bloom-season-pill {
  color: #1d6a52;
  background: rgba(140, 216, 186, .22);
  border-color: rgba(104, 192, 160, .5);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="spring"] .dsh-bloom-season-pill {
  color: #c4f0df;
  background: rgba(120, 204, 172, .14);
  border-color: rgba(150, 224, 196, .32);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="summer"] .dsh-bloom-season-pill {
  color: #735300;
  background: linear-gradient(90deg, transparent 30%, #ff8f6b 45%, #ffd65a 58%, #6fdc9c 70%, #5cc0ff 82%, transparent 96%) top / 100% 1.5px no-repeat, rgba(255, 220, 124, .24);
  border-color: rgba(232, 190, 88, .5);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="summer"] .dsh-bloom-season-pill {
  color: #ffe9b4;
  background: linear-gradient(90deg, transparent 30%, #ff8f6b 45%, #ffd65a 58%, #6fdc9c 70%, #5cc0ff 82%, transparent 96%) top / 100% 1.5px no-repeat, rgba(255, 220, 124, .12);
  border-color: rgba(255, 228, 156, .3);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="autumn"] .dsh-bloom-season-pill {
  color: #81450a;
  background: linear-gradient(270deg, rgba(240, 160, 58, .34), rgba(240, 170, 84, .1) 75%);
  border-color: rgba(228, 152, 66, .55);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="autumn"] .dsh-bloom-season-pill {
  color: #ffd9a8;
  background: linear-gradient(270deg, rgba(240, 160, 58, .3), rgba(240, 170, 84, .07) 75%);
  border-color: rgba(246, 184, 108, .36);
}
.dsh-bloom-season-pill__season { display: inline-flex; align-items: center; gap: 4px; }
.dsh-bloom-season-pill__icon { flex: none; display: block; opacity: .9; }
.dsh-bloom-close {
  appearance: none; border: 0; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-tertiary, #999);
  font-size: 13px; line-height: 1; padding: 4px; border-radius: 6px;
}
.dsh-bloom-close:hover { background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 90%); }

/* 分组标题：「主题」「模式」—— 弱化的小标题，把长列表切成两块 */
.dsh-bloom-section {
  padding: 10px 14px 4px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-section[hidden] { display: none; }

/* 底栏：版本信息与快捷功能区保持单行布局 */
.dsh-bloom-more {
  display: inline-flex; align-items: center; gap: 5px;
  appearance: none; border: 0; background: transparent; cursor: pointer;
  padding: 0;
  font: inherit; font-size: 11px; line-height: 1;
  color: var(--dsw-alias-label-tertiary, #999);
  transition: color .15s ease;
}
.dsh-bloom-more__name { font-weight: 600; color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-more__ver { font-variant-numeric: tabular-nums; }
.dsh-bloom-more:hover, .dsh-bloom-more:hover .dsh-bloom-more__name { color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-more:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 2px;
  border-radius: 4px;
}
.dsh-bloom-more[aria-expanded="true"] .dsh-bloom-more__arrow { transform: rotate(-90deg); }
.dsh-bloom-more__arrow { transition: transform .16s ease; }
.dsh-bloom-more-body[hidden] { display: none; }

.dsh-bloom-menu {
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  /* v0.6.0 patch: 提到 99999，确保 Bloom 下拉菜单覆盖在 DSH 原生顶栏 tabs
     （"对话 / 轨迹"，z-index 更高）之上，不被截断 */
  z-index: 99999;
  /* v0.12.x: 236 → 312。最宽的是「版本与更新」里的 DSH 检查行：
     label 28 + 版本号 63 + 状态 chip 62 + 两个按钮 92 + 5×gap 30 = 275，
     加左右 padding 28 ≈ 303 —— 236px 时 flex 把没有 nowrap 的状态 chip
     压到 min-content（1 字宽），「版本未知」被折成竖排字（owner 2026-09-14
     实拍反馈「下面怎么就变窄了」）。宽度按最宽内容实算留出余量。
     v0.31.0: 312 → 340。色块从 40px 长到 52px 后要装下「字条 + 印点」，
     格子太窄字条会顶到印点上；340px 时每格约 58px，留出右侧 8px 的印点位。 */
  min-width: 340px;
  padding: 0 0 6px;
  border-radius: 12px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,0.08));
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 6%);
  backdrop-filter: blur(14px) saturate(1.1);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  box-shadow:
    inset 0 1px 0 rgba(var(--bloom-morandi), 0.14),
    var(--bloom-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dsh-bloom-menu > .dsh-bloom-foot {
  position: sticky;
  bottom: 0;
  z-index: 1;
  background: var(--dsw-alias-bg-layer-2, #fff);
  box-shadow: 0 -8px 12px color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 28%);
}
.dsh-bloom-menu[hidden] { display: none; }
/* 菜单入场：从右上角 scale+fade 打开。
 *
 * ⚠️ 重播靠的是 JS 里的 playEnter()（见 switcher.ts）：先摘掉 .is-entering、
 * 读一次 offsetWidth 强制重排、再加回来。只靠 :not([hidden]) 这个选择器不行 ——
 * 同一个元素第二次显示时，animation 已经处于结束态，浏览器不会重播，
 * 表现就是「第一次打开有动画，后面几次都是硬弹出来」。 */
.dsh-bloom-menu { transform-origin: top right; }
/* A single short entrance keeps every option immediately available. */
@keyframes bloom-menu-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.99); }
  to { opacity: 1; transform: none; }
}
.dsh-bloom-menu.is-entering {
  animation: bloom-menu-in 140ms var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}

/* Expanded version details use one short, non-elastic transition. */
.dsh-bloom-more-body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    grid-template-rows var(--bloom-dur-slow, 180ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1)),
    opacity var(--bloom-dur, 200ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1)),
    transform var(--bloom-dur-slow, 180ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}
.dsh-bloom-more-body > * { min-height: 0; overflow: hidden; }
.dsh-bloom-more-body[data-open="true"] {
  grid-template-rows: 1fr;
  opacity: 1;
  transform: none;
}
/* 首帧之前不能有过渡：否则初始渲染会从 0fr 播一次莫名其妙的展开 */
.dsh-bloom-more-body[data-instant="true"] { transition: none; }

.dsh-bloom-rotation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 14px;
  color: var(--dsw-alias-label-secondary, #555);
}
.dsh-bloom-rotation__select {
  font: inherit;
  color: var(--dsw-alias-label-primary, #222);
  background: var(--dsw-alias-bg-layer-2, #fff);
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.15));
  border-radius: 6px;
  padding: 4px 6px;
  /* 与「动效」开关同宽：两者右对齐，宽度不一致会让左边缘错开 */
  width: 112px;
  box-sizing: border-box;
}
.dsh-bloom-rotation__select:focus-visible {
  outline: 2px solid var(--bloom-accent, #34698c);
  outline-offset: 2px;
}

/* 「动效」开关：与上方「自动换色」的 select 同一套控件语言 ——
   同宽（112px）、同边框、同底色、同圆角、同内高，两者右对齐后
   左右边缘严格对齐，不会看起来错开。选中项用主题色高亮表语义。 */
.dsh-bloom-rotation__label { white-space: nowrap; }
.dsh-bloom-motion-seg {
  display: inline-flex;
  width: 112px;
  height: 27px;                /* 与 select 的实际行高一致，避免上下错位 */
  box-sizing: border-box;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.15));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, #fff);
  overflow: hidden;
}
.dsh-bloom-motion-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  flex: 1;
  padding: 4px 6px;
  border-radius: 5px;
  cursor: pointer;
  line-height: 1.2;
  white-space: nowrap;
  text-align: center;
  transition: background-color .14s ease, color .14s ease;
}
.dsh-bloom-motion-btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 90%);
}
.dsh-bloom-motion-btn[data-active="true"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%);
  color: var(--bloom-accent, #6b8f71);
  font-weight: 600;
}
.dsh-bloom-motion-btn:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}
.dsh-bloom-options {
  display: grid;
  /* 5 列 × 3 行：15 套配色正好排满，没有落单的一行（6 列会剩 3 个）。
     格子从 ~43px 长到 ~58px（v0.31.0 跟着 312→340 一起放大），装得下字条与印点。
     变体名与诗句留在 aria-label / title（悬停可见）。 */
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px 8px;
  /* 15 个配色一起完整展开，不给列表加内层滚动条 —— 菜单本体已有
     max-height + overflow-y: auto（见上面 slotted 规则），超出视口时
     整个菜单一起滚动，配色区不会单独被切成小窗。 */
  padding: 2px 12px 0;
}
.dsh-bloom-option {
  /* 色块 + 名称：名字直接印在色块下方，不用 hover 也能一眼认出是哪套配色。
     2026-12-05 owner 实看纯色块后：「现在不行」—— 15 个色块光堆着没有任何文字，
     扫视时认不出是哪个，只能一个个 hover 看字幕。 */
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 7px;
  width: 100%;
  flex: none;
  box-sizing: border-box;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #999);
  font: inherit;
  cursor: pointer;
}
/* 名称：跟色块一起构成「这是什么配色」的答案。选中时跟着色块一起提亮。 */
.dsh-bloom-option__name {
  font-size: 11px;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--bloom-dur-fast, 120ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}
/* 英文名更长（Osmanthus、Silver Rose），缩半号才能在格子里显示完整 */
.dsh-bloom-menu[lang="en"] .dsh-bloom-option__name { font-size: 10px; letter-spacing: -.02em; }
.dsh-bloom-option:hover .dsh-bloom-option__name { color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__name {
  color: var(--dsw-alias-label-primary, #222);
  font-weight: 600;
}
/* 漆面印色 + 纸角：这一格回答「这套配色是什么颜色、装上之后在哪读字」。
   印色铺满 —— 它是 15 套之间唯一真正拉开差距的颜色（bg 全是近中性，彩度 0.005–0.01，
   铺满只会让 15 格长得一样）。纸角占右下 52%×46%，露出该配色的底色与文字色。
   三层光代替三层元素：顶 1px 高光、左上打来的柔光、底边内暗边 ——
   这是「色块」和「漆片」的区别，全部是光，不占一个 DOM 节点。 */
.dsh-bloom-option__swatch {
  position: relative;
  width: 100%;
  height: 52px;
  border-radius: 12px;
  overflow: hidden;
  /* 左上 = 浅色档主色，右下 = 深色档主色，135° 对角切。
     两半都取自 accent —— 15 套之间只有这一族颜色真正拉开差距（bg 全是近中性）。
     拼在一起回答「这套配色在浅色和深色下分别是什么颜色」，这才是明暗双配色主题该给的信息。 */
  background-color: var(--bloom-ink, #6b8f71);
  background-image:
    radial-gradient(124% 132% at 16% 0%, color-mix(in oklch, var(--bloom-ink, #6b8f71) 72%, white) 0%, transparent 58%),
    linear-gradient(135deg, transparent 0 50%, var(--bloom-ink-d, #6b8f71) 50% 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink, #6b8f71) 58%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink, #6b8f71) 74%, black);
  transition:
    transform var(--bloom-dur, 200ms) var(--bloom-ease-spring, cubic-bezier(0.22, 1.08, 0.36, 1)),
    box-shadow var(--bloom-dur-fast, 120ms) var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}
/* 深色宿主上**主色必须是深色档**：accentL（亮度 50–55%）压在深面板上只有 2.7–2.9:1，
   过不了 1.4.11。所以深色下铺底的一半换成 accentD，对角那一半换成 accentL ——
   两半还是同一对颜色，只是谁当底跟着面板走。 */
body[data-ds-dark-theme] .dsh-bloom-option__swatch {
  background-color: var(--bloom-ink-d, #6b8f71);
  background-image:
    radial-gradient(124% 132% at 16% 0%, color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 70%, white) 0%, transparent 58%),
    linear-gradient(135deg, transparent 0 50%, var(--bloom-ink, #6b8f71) 50% 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 55%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 78%, black);
}

/* ── 借自 obsidian-prism 的两件光学效果 ──────────────────────────
   两条都只用「padding:1px + mask-composite: exclude」把渐变裁成 1px 边框，
   圆角天然跟着 border-radius 走，不需要额外元素。 */

/* ① 鼠标跟随的棱镜光斑（.ag-prism-rim）：以指针为圆心的径向渐变打在边框上，
   核是提亮的一小点，向外褪成该配色的印色。指针坐标由 switcher.ts 写进
   --bloom-px / --bloom-py；没写过时落在 -99px，等于不可见。 */
.dsh-bloom-option__swatch::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    48px circle at var(--bloom-px, -99px) var(--bloom-py, -99px),
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 55%, white) 0%,
    var(--bloom-ink, #6b8f71) 40%,
    transparent 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 180ms var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}
.dsh-bloom-option:hover .dsh-bloom-option__swatch::before { opacity: 1; }

/* ② 选中态的 1px 丝绸流光（.st-chat-unified-vessel::after）：一段锥形渐变沿边缘
   缓慢单向游走，7.5s 一圈。prism 原文写着「绝非 RGB 跑马灯」—— 慢、单向、只亮
   一小段弧，所以是丝绸不是霓虹。--bloom-halo-angle 要靠 @property 注册才能插值，
   不支持时渐变停在 0deg，流光退化成一道静止的弧，不影响可读性。 */
.dsh-bloom-option__swatch::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: 0;
  background: conic-gradient(
    from var(--bloom-halo-angle, 0deg),
    transparent 0deg,
    transparent 188deg,
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 82%, transparent) 262deg,
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 40%, transparent) 322deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 320ms var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  animation: dsh-bloom-halo-drift 7.5s linear infinite;
  animation-play-state: paused;
}
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch::after {
  opacity: 1;
  animation-play-state: running;
}
/* 减动效：流光停在起始角，只留一道静止的弧 —— 选中态仍要读得出来，
   但不该有人因为一道转圈的边框头晕。 */
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-option__swatch::after { animation: none; }
  .dsh-bloom-option:hover .dsh-bloom-option__swatch { transform: none; }
}
/* 共用配色字幕：网格下方一行「名字 · 诗」，hover/focus 某个色块时更新。
   2026-11-21（owner「横版色块浮动上去是不是应该有这个颜色的描述」）：
   原先是色块内浮层，但 40px 格子放不下名字，文字缩成 "Tan…"；
   这行字幕位置恒定、宽度=面板内宽，永不被 overflow-y:auto 裁切。 */
.dsh-bloom-caption {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-height: 20px;
  margin: 8px 12px 2px;
  padding: 6px 10px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 48%, transparent);
  border: 1px solid color-mix(in oklch, var(--bloom-accent, #6b8f71) 18%, transparent);
  box-shadow: inset 2px 0 0 var(--bloom-accent, #6b8f71);
  color: var(--dsw-alias-label-primary, #222);
  font-size: 11px;
  line-height: 1.4;
  overflow: hidden;
}
.dsh-bloom-caption__name { font-weight: 600; white-space: nowrap; }
.dsh-bloom-caption__poem { color: var(--dsw-alias-label-secondary, #777); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dsh-bloom-caption:empty { display: none; }
/* 悬停：整格抬起 2px，纸角往左上探出一点 —— 弹簧曲线（prism 的 .ag-spring-ease，
   0.22 / 1.08 / 0.36 会冲过 1 再回落，比 ease-out 有肉感）。
   不做整格 scale：15 格的网格里缩放会让相邻格跟着抖。 */
.dsh-bloom-option:hover .dsh-bloom-option__swatch { transform: translateY(-2px); }
/* 键盘焦点：印色内描边，压在纸面的留白里。
   这里只覆盖 outline-offset —— 全局 :focus-visible 的 outline 颜色带 !important
   （见 component.ts），颜色得走 --dsw-focus-ring-color 这条通道；
   forced-colors 下 html :focus-visible 的 Highlight !important 仍然赢，
   鼠标点击则被 input-modality=pointer 那条压成透明。 */
.dsh-bloom-option:focus-visible {
  --dsw-focus-ring-color: var(--bloom-ink, #6b8f71);
  outline-offset: -4px;
}
body[data-ds-dark-theme] .dsh-bloom-option:focus-visible {
  --dsw-focus-ring-color: var(--bloom-ink-d, #6b8f71);
}
/* 选中态：双环 —— 2px 面板色缝 + 2px 印色环。
   为什么不用右下角 ✓ 徽点：右下角已经站着印点（发送键），徽点压上去必然重叠。
   macOS / Figma / Linear 的色板也都是 ring-only。缝用面板色（--dsw-alias-bg-layer-1），
   环用该配色自己的印色 —— 「哪一格被选中」和「选中的是什么颜色」一眼都读得出。 */
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch {
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink, #6b8f71) 58%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink, #6b8f71) 74%, black),
    0 0 0 2px var(--dsw-alias-bg-layer-1, #fff),
    0 0 0 4px var(--bloom-ink, #6b8f71);
}
body[data-ds-dark-theme] .dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch {
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 55%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 78%, black),
    0 0 0 2px var(--dsw-alias-bg-layer-1, #1c1c1e),
    0 0 0 4px var(--bloom-ink-d, #6b8f71);
}
/* 「新」标记：本版新上的配色 —— 纸面右上角一个小圆点（文字太重，不占地方） */
.dsh-bloom-option__new {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bloom-accent, #6b8f71);
  box-shadow: 0 0 0 1.5px color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 70%, transparent);
}

/* v0.5.0：氛围区（壁纸 / 玻璃 toggle / 主题包控件）已移除，菜单只保留变体列表。 */

/* 版本 / 更新指示（菜单底部）：一眼看到当前版本，有新版亮「↑ vX」 chip */
/* 外观切换（浅色/深色/跟随）——分段控件，跟变体列表用同一条分隔线语言 */
/* 模式分段控件：等宽三格，外面一圈细框（设计图的样子）。
   这里不再自带分隔线和标题 —— 标题由 .dsh-bloom-section 提供。 */
.dsh-bloom-appearance {
  padding: 0 14px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-appearance[hidden] { display: none; }

/* 质感提示：系统把透明效果降级时，说明「保留了你的选择」。 */
.dsh-bloom-hint { margin: 7px 2px 2px; font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-tertiary, #999); }
.dsh-bloom-hint[hidden] { display: none; }
.dsh-bloom-appearance__seg {
  display: flex;
  box-sizing: border-box;      /* 内边距算进宽度，右缘才和色板、字幕对齐 */
  width: 100%;                 /* 撑满面板宽度，里面三个按钮才能真正三等分
                                  （inline-flex 时宽度被内容决定，"跟随系统"四个字
                                  把那格撑到别人的两倍） */
  /* 整条用一层浅底当容器，不描边；选中项靠更实的底色浮起来 —— 
     线框 + 格间竖线在小尺寸下线太多，显得脏 */
  padding: 3px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
}
.dsh-bloom-appearance__btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  flex: 1;                     /* 三等分 */
  padding: 0;
  cursor: pointer;
  line-height: 0;              /* 图标没有文字行高 */
  white-space: nowrap;
  text-align: center;
  transition: background-color .14s ease, color .14s ease;
  /* 图标按钮的点击区：视觉是 16px 图标，但可点区域要够大（桌面指针 28px 起） */
  min-height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dsh-bloom-appearance__btn[hidden] { display: none; }
.dsh-bloom-appearance__btn { border-radius: 7px; }
/* 模式图标：与面板里的 chevron 同一种描边语言（1.4 线宽、currentColor）。
   16px 视口，实际渲染 15px —— 三个图标一排，视觉重量和上方的色点一致。 */
.dsh-bloom-appearance__icon {
  width: 15px;
  height: 15px;
  display: block;
  color: var(--dsw-alias-label-tertiary, #999);
  transition: color .14s ease;
}
.dsh-bloom-appearance__btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
}
.dsh-bloom-appearance__btn:hover .dsh-bloom-appearance__icon {
  color: var(--dsw-alias-label-secondary, #777);
}
/* 选中态用主题强调色，和上方变体的选中打勾是同一套视觉权重 */
.dsh-bloom-appearance__btn[data-active="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--bloom-accent, #6b8f71);
  font-weight: 600;
  box-shadow:
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-accent, #6b8f71) 30%, transparent),
    0 1px 3px -1px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 70%);
}
.dsh-bloom-appearance__btn[data-active="true"] .dsh-bloom-appearance__icon {
  color: var(--bloom-accent, #6b8f71);
}
.dsh-bloom-appearance__btn:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}

/* 氛围分段：深浅各一行，只显示与宿主当前深浅一致的那行 */
body[data-ds-dark-theme] .dsh-bloom-ambience[data-scheme="light"],
body:not([data-ds-dark-theme]) .dsh-bloom-ambience[data-scheme="dark"] { display: none; }
.dsh-bloom-ambience {
  display: flex;
  width: 100%;
  padding: 3px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  gap: 2px;
  margin-top: 6px;
  box-sizing: border-box;
}

/* ═══ 设置页「Bloom 外观」重新设计（2026-11-21）══════════════════════════
 * owner：设置皮肤的操作界面太丑，要重新设计；能用图标交互布局解决的，
 * 不要通过文字的形式来解决。
 *
 * 新结构（detail.ts 的 row() / groupTitle() 产出）：
 *   .dsh-bloom-group        组标题（小字、弱化）
 *   .dsh-bloom-group__body  组内容
 *   .dsh-bloom-row          一张卡片：左图标+标题 | 右控件
 *   .dsh-bloom-icon-choice  图标选项按钮（文字只进 title / aria-label）
 *
 * 秩序：卡片左对齐、控件右对齐 —— 宽面板下不会「内容全堆在左边」。
 */
.dsh-bloom-group {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: .04em;
  color: var(--dsw-alias-label-tertiary, #999);
  padding: 0 2px;
  margin: 18px 0 6px;
}
.dsh-bloom-group:first-child { margin-top: 0; }
.dsh-bloom-group__body { display: flex; flex-direction: column; gap: 4px; }

.dsh-bloom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  /* 卡片本身几乎透明，只靠一条极淡的描边分隔 —— 干净、通透（视觉基线） */
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 7%, transparent);
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 46%, transparent);
  transition: border-color var(--bloom-dur-fast) var(--bloom-ease), background-color var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-row:hover {
  border-color: color-mix(in oklch, var(--bloom-accent, #6b8f71) 26%, transparent);
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 62%, transparent);
}
.dsh-bloom-row__lead {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.dsh-bloom-row__icon { width: 16px; height: 16px; flex: none; }
.dsh-bloom-row__label {
  font-size: 12.5px;
  color: var(--dsw-alias-label-primary, #222);
  white-space: nowrap;
}
.dsh-bloom-row__control {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
}

/* 图标选项按钮：视觉 28px 方块，可点区域 30px（触控 44px 由 adaptive 的
   coarse-pointer 媒体查询补）。选中态是主题色描边 + 浅底。 */
.dsh-bloom-icon-seg {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 5%, transparent);
}
.dsh-bloom-icon-choice {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* 宽度自适应（#155）：图标旁要放文字，原来固定 30px 放不下。
     min-width 保住纯图标时的点击区，padding 给文字留呼吸。 */
  gap: 5px;
  height: 28px;
  min-width: 30px;
  border: 0;
  border-radius: 7px;
  padding: 0 8px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #999);
  cursor: pointer;
  transition: background-color var(--bloom-dur-fast) var(--bloom-ease), color var(--bloom-dur-fast) var(--bloom-ease), box-shadow var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-icon-choice:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 12%, transparent);
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-icon-choice[data-active="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--bloom-accent, #6b8f71);
  box-shadow:
    0 1px 3px -1px rgba(0,0,0,.18),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-accent, #6b8f71) 38%, transparent);
}
.dsh-bloom-icon-choice:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}
.dsh-bloom-icon-choice__icon { width: 15px; height: 15px; display: block; flex: none; }
/* 图标旁的文字（#155）：原先文字只进 title / aria-label，Electron / Win32 经常
   不出原生 tooltip，宿主自己的提示走带 portal 的 Tooltip 组件 —— 结果就是
   「鼠标放上去不显示文字，看图标根本看不出来是啥」。 */
.dsh-bloom-icon-choice__label {
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) { .dsh-bloom-icon-choice { transition: none; } }

/* 氛围两行（浅色 / 深色）：每行三个图标，上下排 */
.dsh-bloom-ambience-wrap { display: inline-flex; flex-direction: column; gap: 2px; }
.dsh-bloom-ambience { display: inline-flex; gap: 2px; }

/* 流星三行（颜色 / 密度 / 速度）只在「深色 + 漫天星辰」背景下才有意义 ——
   其他背景里流星根本不在画面上，摆出来就是三张看不懂的卡片。
   2026-11-21 重做设置页时一度丢了这条隐藏规则（连同 data-meteor-row 属性），
   导致流星控件在任何背景下都常驻；这里按旧规则补回。 */
.dsh-bloom-row[data-meteor-row] { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-row[data-meteor-row] { display: flex; }
/* 组标题与组容器跟着一起隐藏，否则「流星」标题下会留一块空白 */
.dsh-bloom-group[data-meteor-group],
.dsh-bloom-group__body[data-meteor-group] { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-group[data-meteor-group],
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-group__body[data-meteor-group] { display: block; }

/* 暗色专属项在浅色下隐藏；关闭玻璃时隐藏模糊强度；停用动效时隐藏省电策略 */
body:not([data-ds-dark-theme]) .dsh-bloom-row[data-dark-only-row] { display: none; }
body[data-bloom-glass="solid"] .dsh-bloom-row[data-blur-row] { display: none; }
body[data-bloom-motion="off"] .dsh-bloom-row[data-power-row] { display: none; }

/* 自动换色下拉：跟卡片右对齐 */
.dsh-bloom-row .dsh-bloom-rotation__select {
  appearance: none;
  min-height: 28px;
  padding: 4px 26px 4px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 10%, transparent);
  background:
    linear-gradient(45deg, transparent 50%, currentColor 50%) calc(100% - 13px) 12px / 5px 5px no-repeat,
    linear-gradient(135deg, currentColor 50%, transparent 50%) calc(100% - 9px) 12px / 5px 5px no-repeat,
    color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 70%, transparent);
  color: var(--dsw-alias-label-primary, #222);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dsh-bloom-row .dsh-bloom-rotation__select:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -1px;
}

/* 设置页配色色卡网格：5 列平铺 15 套莫兰迪皮肤，告别原生下拉 */
.dsh-bloom-row--palette {
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
}
.dsh-bloom-palette-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}
@media (max-width: 560px) {
  .dsh-bloom-palette-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.dsh-bloom-swatch {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 9px;
  border-radius: 10px;
  border: 1px solid rgba(var(--sw-rgb, 146, 168, 179), 0.24);
  background: rgba(var(--sw-rgb, 146, 168, 179), 0.06);
  color: var(--dsw-alias-label-primary, #e6eef0);
  font: inherit;
  font-size: 12px;
  line-height: 1.2;
  cursor: pointer;
  text-align: left;
  transition: transform 130ms ease, border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;
}
.dsh-bloom-swatch:hover {
  transform: translateY(-1px);
  border-color: rgba(var(--sw-rgb, 146, 168, 179), 0.58);
  background: rgba(var(--sw-rgb, 146, 168, 179), 0.14);
}
.dsh-bloom-swatch[data-active="true"] {
  border-color: var(--sw-accent, var(--bloom-accent));
  background: rgba(var(--sw-rgb, 146, 168, 179), 0.20);
  box-shadow: 0 0 0 1px var(--sw-accent, var(--bloom-accent)), 0 4px 12px -4px rgba(var(--sw-rgb, 146, 168, 179), 0.42);
  font-weight: 600;
}
.dsh-bloom-swatch:focus-visible {
  outline: 2px solid var(--sw-accent, var(--bloom-accent));
  outline-offset: 2px;
}
.dsh-bloom-swatch__orb {
  flex: none;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #fff 0%, var(--sw-accent) 44%, rgba(var(--sw-rgb, 146, 168, 179), 0.92) 100%);
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.22), 0 0 8px rgba(var(--sw-rgb, 146, 168, 179), 0.45);
}
.dsh-bloom-swatch__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-bloom-range-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.dsh-bloom-range {
  width: 132px;
  accent-color: var(--bloom-accent, #6b8f71);
  cursor: pointer;
}
.dsh-bloom-range__val {
  min-width: 38px;
  text-align: right;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #777);
}

/* ═══ 深浅切换按压微弹 + View Transitions 径向波浪转场 ═══════════════════════ */
.dsh-bloom-appearance__btn:active,
.dsh-bloom-icon-choice:active {
  transform: scale(0.96);
}
@keyframes dsh-bloom-sweep-hold {
  from { opacity: 1; }
  to { opacity: 1; }
}
html[data-bloom-sweep] [data-bloom-sweep-band] {
  view-transition-name: dsh-bloom-sweep-band;
}
html[data-bloom-sweep]::view-transition {
  pointer-events: none;
}
html[data-bloom-sweep]::view-transition-group(*) {
  animation: dsh-bloom-sweep-hold 86400s linear both;
}
html[data-bloom-sweep]::view-transition-image-pair(*) {
  isolation: auto;
}
html[data-bloom-sweep]::view-transition-old(*),
html[data-bloom-sweep]::view-transition-new(*) {
  animation: none;
  mix-blend-mode: normal;
  opacity: 1;
}
html[data-bloom-sweep]::view-transition-group(root) {
  transform-origin: 0% 100%;
}
html[data-bloom-sweep]::view-transition-old(root) {
  z-index: 2;
}
html[data-bloom-sweep]::view-transition-new(root) {
  z-index: 1;
}
html[data-bloom-sweep]::view-transition-group(dsh-bloom-sweep-band) {
  z-index: 2147483646;
}
html[data-bloom-sweep]::view-transition-old(dsh-bloom-sweep-band) {
  display: none;
}

/* 「关于 Bloom」组：版本号与外链。
   2026-11-21（owner「配置项可以多一点，比如更新日志、GitHub 链接等介绍」）。
   外链做成宿主设置页常见的次级文字链：常态低调，hover 才提亮到主题色。 */
.dsh-bloom-about__ver {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-about__link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #777);
  text-decoration: none;
  border-radius: 6px;
  padding: 2px 4px;
  transition: color var(--bloom-dur-fast) var(--bloom-ease), background-color var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-about__link:hover {
  color: var(--bloom-accent, #6b8f71);
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 10%, transparent);
}
.dsh-bloom-about__link:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 1px;
}
.dsh-bloom-about__ext { font-size: 10px; opacity: .7; }
@media (prefers-reduced-motion: reduce) { .dsh-bloom-about__link { transition: none; } }

.dsh-bloom-callout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 4px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px dashed color-mix(in oklch, var(--bloom-accent, #6b8f71) 28%, transparent);
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 5%, color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 46%, transparent));
}
.dsh-bloom-callout__body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.dsh-bloom-callout__title {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #222);
}
.dsh-bloom-callout__desc {
  font-size: 11px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-callout .dsh-bloom-about__link {
  flex: none;
  white-space: nowrap;
}

.dsh-bloom-version {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  padding: 6px 14px 2px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-version__name {
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #666);
  text-decoration: none;
}
.dsh-bloom-version__name:hover { color: var(--dsw-alias-brand-primary, #4a90e2); }
.dsh-bloom-version__current { font-variant-numeric: tabular-nums; }
.dsh-bloom-version__update {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 7px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), transparent 84%);
  color: var(--dsw-alias-brand-primary, #4a90e2);
  font-weight: 600;
  text-decoration: none;
}
/* display:inline-flex 会压掉 [hidden] 的 display:none —— 没有新版时这里
   原本留着一颗空胶囊（截图里版本行右侧那条灰短线）。 */
.dsh-bloom-version__update[hidden] { display: none; }
/* 版本行现在只剩「↑ 可更新」徽标（名字和版本号已在底栏），没新版时整行不占位 */
.dsh-bloom-version:not(:has(.dsh-bloom-version__update:not([hidden]))) { display: none; }
.dsh-bloom-version__update:hover { color: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), black 15%); }


/* ── 本版更新（CHANGELOG 注入）─────────────────────────────────
   展开体里的第一块。条目按 --i 错峰入场（每条 18ms），读起来像一行行落下，
   而不是一次全亮。 */
.dsh-bloom-log {
  /* 和 .dsh-bloom-version / DSH 行同一套 14px 左右内边距，不然贴边 */
  margin: 0 14px;
  padding: 12px 0;
  /* 两端渐隐的细线，像一笔收锋，不切断面板 */
  background: linear-gradient(90deg, transparent, var(--bloom-hairline-strong, rgba(0,0,0,.14)) 18% 82%, transparent) top / 100% 1px no-repeat;
}
.dsh-bloom-log__head {
  display: flex; align-items: baseline; justify-content: space-between;
  gap: 8px; margin-bottom: 8px;
}
.dsh-bloom-log__title {
  font-size: 11px; font-weight: 600; letter-spacing: .02em;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-log__all {
  font-size: 10.5px; color: var(--dsw-alias-label-tertiary, #999);
  text-decoration: none; white-space: nowrap;
  transition: color .15s ease;
}
.dsh-bloom-log__all:hover { color: var(--bloom-accent, #6b8f71); text-decoration: underline; }
.dsh-bloom-log__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.dsh-bloom-log__item {
  display: flex; gap: 8px; align-items: flex-start;
  font-size: 11.5px; line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #777);
  animation: dsh-bloom-log-in .26s var(--bloom-ease, ease) both;
  animation-delay: calc(var(--i, 0) * 18ms);
}
@keyframes dsh-bloom-log-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: none; }
}
/* 小印章：新增用实印（朱文反白），修复与优化用空印，一眼分得出轻重。 */
.dsh-bloom-log__tag {
  flex: 0 0 auto; box-sizing: border-box;
  width: 16px; height: 16px; margin-top: 1px;
  display: inline-grid; place-items: center;
  font: 600 10px/1 'Songti SC', STSong, SimSun, serif;
  border-radius: 3px;
  border: 1px solid var(--bloom-accent, #6b8f71);
  color: var(--bloom-accent, #6b8f71);
}
.dsh-bloom-log__tag[data-kind="feat"] {
  background: var(--bloom-accent, #6b8f71);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-log__item { animation: none; }
}

/* ── 遥测开关（外形见 .dsh-bloom-tool） ─────────────────────── */
.dsh-bloom-telemetry { position: relative; }
.dsh-bloom-telemetry__box {
  position: absolute; opacity: 0; width: 0; height: 0; pointer-events: none;
}
.dsh-bloom-telemetry__box-ui {
  width: 22px; height: 12px; border-radius: 6px; flex: 0 0 auto;
  background: var(--dsw-alias-label-primary, #222);
  opacity: .16; position: relative;
  transition: opacity .18s ease, background .18s ease;
}
.dsh-bloom-telemetry__box-ui::after {
  content: ''; position: absolute; top: 2px; left: 2px;
  width: 8px; height: 8px; border-radius: 50%;
  background: #fff;
  transition: transform .18s var(--bloom-ease, ease);
}
.dsh-bloom-telemetry__box:checked + .dsh-bloom-telemetry__box-ui {
  background: var(--bloom-accent, #6b8f71); opacity: .85;
}
.dsh-bloom-telemetry__box:checked + .dsh-bloom-telemetry__box-ui::after { transform: translateX(10px); }
.dsh-bloom-telemetry__box:focus-visible + .dsh-bloom-telemetry__box-ui {
  outline: 2px solid var(--bloom-accent, #6b8f71); outline-offset: 2px;
}

/* 快捷面板里的季节边框：与设置页是同一个选项。 */
.dsh-bloom-season-choice__row { padding: 0 14px; }
.dsh-bloom-season-choice__label { font-size: 11px; line-height: 1; color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-menu[lang="en"] .dsh-bloom-season-choice__label { font-size: 10px; letter-spacing: -.02em; }
.dsh-bloom-appearance__btn[data-active="true"] .dsh-bloom-season-choice__label { color: var(--bloom-accent, #6b8f71); }
/* 「关闭玻璃」时没有季节边框，选项也不出现。 */
body[data-bloom-glass="solid"] .dsh-bloom-season-choice { display: none; }

/* ── DSH 升级检查区块（紧贴 Bloom 版本行下方）── */
/* 展开区分三组：本版更新 / DSH 版本 / 工具，组间 12px 留白加一条细线。
   DSH 已是最新时只有一行；有新版才出现「最新」行和填入按钮。
   版本区：两行封顶（当前+按钮 / 最新），按钮收进第一行右侧。
   原来是三行——版本、最新、两个大按钮各占一行，菜单被撑得很长（owner 反馈"太拥挤"）。 */
.dsh-bloom-dsh-spacer { flex: 1; }
/* 只压淡文字，不压状态 chip，保住它的对比度 */
.dsh-bloom-dsh-row--latest > :is(.dsh-bloom-dsh-label, .dsh-bloom-dsh-ver) { opacity: .72; }
.dsh-bloom-dsh-update {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 14px;
  padding: 9px 12px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #999);
}
/* 状态并到第一行后，「最新」行没有新信息，收起。 */
.dsh-bloom-dsh-row--latest:not(:has([data-dsh-state])) { display: none; }
/* 状态并到第一行时不再套底色，紧挨着刷新，读作一句「✓ 已是最新 ↻」。 */
.dsh-bloom-dsh-update .dsh-bloom-dsh-spacer + .dsh-bloom-dsh-state[data-state] { padding: 0; background: none; font-size: 11px; }
/* 三枚等宽小格，和上方分段条、色板同一套圆角与底色。 */
.dsh-bloom-tools {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
  margin: 6px 14px 12px;
}
.dsh-bloom-tool {
  box-sizing: border-box; min-width: 0; min-height: 50px; margin: 0; padding: 8px 4px 7px;
  width: auto;
  display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 7px;
  appearance: none; border: 0; border-radius: 9px; cursor: pointer;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  color: var(--dsw-alias-label-secondary, #777);
  font: inherit; font-size: 11px; line-height: 1.2; text-align: center; text-decoration: none;
  transition: background-color .14s ease, color .14s ease;
}
.dsh-bloom-tool:hover { background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 87%); color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-tool:focus-visible, .dsh-bloom-tool:has(:focus-visible) { outline: 2px solid var(--bloom-accent, #6b8f71); outline-offset: -2px; }
.dsh-bloom-tool .dsh-bloom-foot__icon { width: 16px; height: 16px; }
.dsh-bloom-tool .dsh-bloom-telemetry__box-ui { margin: 2px 0; }
.dsh-bloom-dsh-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}
.dsh-bloom-dsh-label {
  flex: 0 0 28px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-dsh-ver {
  font-weight: 500;
  color: var(--dsw-alias-label-secondary, #555);
  font-family: ui-monospace, SFMono-Regular, 'Menlo', monospace;
  font-size: 10.5px;
  white-space: nowrap;
}
/* 状态 chip：绝不允许折行 —— 折行后 flex-shrink 会把它压到 1 字宽，
   「版本未知」变成竖排字。推右交给 .dsh-bloom-dsh-spacer（flex:1），
   不再用 margin-left:auto，两份「吃光自由空间」会互相抵消语义。 */
.dsh-bloom-dsh-state {
  /* 放在「最新」那一行：和两个按钮同行时只剩一个字宽，「已是最新」读不全。
     报错原文可能很长，超出整行才省略，全文在 title。 */
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dsw-alias-label-tertiary, #999), transparent 88%);
  color: var(--dsw-alias-label-secondary, #666);
}
/* 没有状态时（检查中）chip 只剩背景，截图里是「DSH —」后面一条灰短线 */
.dsh-bloom-dsh-state:empty { display: none; }
.dsh-bloom-dsh-state[data-state="update"] {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a), transparent 78%);
  color: var(--bloom-accent, #c47b4a);
  font-weight: 600;
}
/* 状态 chip 的绿/红必须明暗分档 —— oklch(60%) 是「中间亮度」，两头都不够:
   亮底上实测 ≈2.9:1、暗底上 ≈3.4:1，10px 字号更需要对比度。
   亮色压暗到 45%/48%，暗色提亮到 78%/72%，两档都过 AA。 */
.dsh-bloom-dsh-state[data-state="latest"] {
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 88%);
  color: oklch(45% 0.13 150);
}
.dsh-bloom-dsh-state[data-state="managed"],
.dsh-bloom-dsh-state[data-state="ahead"] {
  background: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), transparent 88%);
  color: var(--dsw-alias-brand-primary, #4a90e2);
}
.dsh-bloom-dsh-state[data-state="err"] {
  background: color-mix(in oklch, oklch(48% 0.17 28), transparent 88%);
  color: oklch(48% 0.17 28);
}
/* 宿主形态标签（桌面端 / Web）：与状态 chip 同风格，但用中性色 ——
   它不是「有更新」那种状态提示，只是告诉用户自己装的是哪一版宿主。
   对比度同状态 chip 的明暗分档：亮色 45%、暗色 78%，都过 AA。 */
.dsh-bloom-dsh-platform {
  flex: none;
  white-space: nowrap;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in oklch, oklch(45% 0.06 250), transparent 88%);
  color: oklch(45% 0.06 250);
}
.dsh-bloom-dsh-platform[data-platform="desktop"] {
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 88%);
  color: oklch(45% 0.13 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-platform {
  background: color-mix(in oklch, oklch(78% 0.05 250), transparent 88%);
  color: oklch(78% 0.05 250);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-platform[data-platform="desktop"] {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-state[data-state="latest"] {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-state[data-state="err"] {
  background: color-mix(in oklch, oklch(72% 0.16 28), transparent 88%);
  color: oklch(72% 0.16 28);
}
.dsh-bloom-dsh-actions {
  display: flex;
  gap: 4px;
  margin-top: 4px;
}
/* 菜单 min-width 312px 时 actions 区实际可用 ≈ 284px。两个按钮原本都 flex:1
   平分,而「复制升级命令」6 字 × 10.5px + 左右 padding 装不下就折成两行,
   加上 line-height:1 两行字直接贴在一起。修法三件套:
     · 文案缩到「复制命令」(完整说明进 title)
     · white-space: nowrap 兜底 —— 以后换文案/换字号也不会再折行
     · 宽度按内容分配:次要按钮取内容宽,主按钮吃掉剩余空间 */
.dsh-bloom-dsh-btn {
  flex: 0 0 auto;
  white-space: nowrap;
  padding: 4px 8px;
  font: 600 10.5px/1 -apple-system, sans-serif;
  border-radius: 6px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.08));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #666);
  cursor: pointer;
  transition: background .15s var(--bloom-ease), color .15s var(--bloom-ease), border-color .15s var(--bloom-ease);
}
/* 重新检查是次要操作，不描边，免得和版本号抢。 */
.dsh-bloom-dsh-btn[data-act="refresh"] { border-color: transparent; padding-inline: 6px; margin-right: -6px; font-weight: 500; }
.dsh-bloom-dsh-btn[data-act="refresh"]:has(+ .dsh-bloom-dsh-btn--primary:not([hidden])) { margin-right: 0; }
.dsh-bloom-dsh-btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a) 14%, transparent);
  border-color: color-mix(in oklch, var(--bloom-accent, #c47b4a) 40%, transparent);
  color: var(--dsw-alias-label-primary, #222);
}
/* 主操作按钮改实心 —— 原本是 accent 22% 底 + accent 文字,同色系互叠只有
   4.09:1(10.5px 字)。实心 accent 底 + 反色文字实测 ≈7:1,而且 PALETTE 的
   accent×bg 组合本来就由 ui-craft 守着 ≥4.5,这条路天然达标。
   它也确实是主操作,视觉上该比「↻ 检查」重。 */
.dsh-bloom-dsh-btn--primary {
  flex: 1 1 auto;
  background: var(--bloom-accent, #c47b4a);
  border-color: var(--bloom-accent, #c47b4a);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-bloom-dsh-btn--primary:hover {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a), black 10%);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
/* 复制成功/失败的就地反馈态。点击的是按钮,反馈就出现在按钮上 ——
   原先只在下方另起一行 10px 小字,而点击时视线在按钮上,极易整个错过。 */
.dsh-bloom-dsh-btn.is-done {
  background: oklch(45% 0.13 150);
  border-color: oklch(45% 0.13 150);
  color: #fff;
}
.dsh-bloom-dsh-btn.is-fail {
  background: oklch(45% 0.16 25);
  border-color: oklch(45% 0.16 25);
  color: #fff;
}
body[data-ds-dark-theme] .dsh-bloom-dsh-btn.is-done {
  background: oklch(72% 0.14 150);
  border-color: oklch(72% 0.14 150);
  color: oklch(18% 0.02 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-btn.is-fail {
  background: oklch(72% 0.16 25);
  border-color: oklch(72% 0.16 25);
  color: oklch(18% 0.02 25);
}
/* 按压反馈 —— 之前点下去毫无变化,连「点到了」都要靠猜 */
.dsh-bloom-dsh-btn:active { transform: scale(0.97); }
.dsh-bloom-dsh-btn:disabled { opacity: 0.6; cursor: default; }
/* 主按钮按内容宽度，不再吃满剩余空间：查到版本前它是禁用的，
   原来却是一大块实心 accent，比真正有用的信息还抢眼。禁用时退回描边样式。 */
.dsh-bloom-dsh-btn--primary { flex: 0 0 auto; }
.dsh-bloom-dsh-btn--primary:disabled {
  background: transparent;
  border-color: var(--bloom-hairline, rgba(0,0,0,.08));
  color: var(--dsw-alias-label-tertiary, #999);
}

/* hint 的绿必须明暗分档:oklch(60%) 是「中间亮度」,实测在暗色菜单底上只有
   3.3:1(而且是 10px 字)。这与 state chip 那次是同一个硬编码色值,当时漏了这处。 */
.dsh-bloom-dsh-hint {
  margin-top: 4px;
  padding: 4px 6px;
  border-radius: 5px;
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 90%);
  color: oklch(45% 0.13 150);
  font-size: 10px;
  text-align: center;
}
body[data-ds-dark-theme] .dsh-bloom-dsh-hint {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}

/* 底栏作为分享面板的定位边界，使面板始终贴齐菜单右侧。 */
.dsh-bloom-foot {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 2px;
  padding: 7px 14px 9px;
  font-size: 11px;
  box-shadow: 0 -6px 10px -8px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 82%);
}
.dsh-bloom-foot__link {
  color: var(--dsw-alias-label-secondary, #777);
  text-decoration: none;
  transition: color .15s ease;
  /* 「分享」是 button（要跑复制逻辑），其余是 a —— 这里把 button 的默认样式抹平，
     两种标签在这一行必须长得一模一样。 */
  border: 0;
  padding: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}
.dsh-bloom-foot__link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  line-height: 1;
}
.dsh-bloom-foot__icon {
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
  opacity: .78;
}
.dsh-bloom-foot__link:hover { color: var(--bloom-accent, #6b8f71); }
.dsh-bloom-foot__link:hover .dsh-bloom-foot__icon { opacity: 1; }
.dsh-bloom-foot__link:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 2px;
  border-radius: 4px;
}
/* 底栏一行装「版本入口 + 三个快链」，任何语言都不许折行（英文原文案曾把投票挤成两行） */
.dsh-bloom-foot__links { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; min-width: 0; }
.dsh-bloom-more { white-space: nowrap; }
.dsh-bloom-foot__link { min-height: 28px; white-space: nowrap; }
.dsh-bloom-share-wrap { display: inline-flex; }
.dsh-bloom-share-panel[hidden] { display: none; }
.dsh-bloom-share-panel {
  position: absolute;
  right: 8px;
  bottom: calc(100% + 12px);
  z-index: 2;
  box-sizing: border-box;
  width: min(280px, calc(100% - 16px));
  max-height: min(300px, calc(100% - 8px));
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.16));
  border-radius: 10px;
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 94%, transparent);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
  color: var(--dsw-alias-label-primary, #222);
  box-shadow: var(--bloom-shadow, 0 8px 24px rgba(0,0,0,.18));
  white-space: normal;
}
body[data-ds-dark-theme] .dsh-bloom-share-panel {
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #252528) 94%, transparent);
  color: var(--dsw-alias-label-primary, #f2f2f2);
}
.dsh-bloom-share-action {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  width: 100%;
  min-height: 44px;
  padding: 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dsh-bloom-share-intro { display: block; padding: 7px 8px 5px; color: var(--dsw-alias-label-secondary, #666); font-size: 11px; line-height: 1.4; }
.dsh-bloom-share-action:hover:not(:disabled) { background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 88%); }
.dsh-bloom-share-action:disabled { opacity: .55; cursor: default; }
.dsh-bloom-share-action:focus-visible, .dsh-bloom-share-result button:focus-visible, .dsh-bloom-share-result a:focus-visible, .dsh-bloom-share-cancel:focus-visible, .dsh-bloom-share-manual:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}
.dsh-bloom-share-action__title { font-size: 12px; font-weight: 600; }
.dsh-bloom-share-action__hint { font-size: 11px; line-height: 1.35; color: var(--dsw-alias-label-secondary, #555); overflow-wrap: anywhere; }
body[data-ds-dark-theme] .dsh-bloom-share-action__hint { color: var(--dsw-alias-label-secondary, #c3c3c3); }
.dsh-bloom-share-status { display: block; padding: 5px 8px; color: var(--dsw-alias-label-secondary, #666); font-size: 11px; line-height: 1.4; }
.dsh-bloom-share-status:empty { display: none; }
.dsh-bloom-share-cancel { display: inline-flex; align-items: center; min-height: 28px; margin: 0 8px 6px; padding: 0; border: 0; background: none; color: var(--bloom-accent, #6b8f71); font: inherit; cursor: pointer; }
.dsh-bloom-share-cancel[hidden] { display: none; }
.dsh-bloom-share-manual { box-sizing: border-box; width: 100%; min-height: 92px; padding: 7px; resize: vertical; color: var(--dsw-alias-label-primary, #222); background: var(--dsw-alias-bg-layer-1, #fff); border: 1px solid var(--bloom-hairline); border-radius: 6px; font: inherit; }
.dsh-bloom-share-manual[hidden] { display: none; }
.dsh-bloom-share-result { display: flex; align-items: center; gap: 8px; padding: 4px 8px 8px; font-size: 11px; line-height: 1.4; }
.dsh-bloom-share-result button, .dsh-bloom-share-result a { min-height: 28px; display: inline-flex; align-items: center; border: 0; padding: 0; background: none; color: var(--bloom-accent, #6b8f71); font: inherit; text-decoration: none; cursor: pointer; }
.dsh-bloom-share-result [hidden] { display: none; }
.dsh-bloom-share-result[hidden] { display: none; }
@media (prefers-contrast: more), (forced-colors: active) {
  html body .dsh-bloom-share-panel { background: Canvas; color: CanvasText; border-color: CanvasText; -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-reduced-transparency: reduce) {
  html body:not([data-bloom-glass]) .dsh-bloom-share-panel { background: var(--dsw-alias-bg-layer-1, #fff); -webkit-backdrop-filter: none; backdrop-filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-trigger, .dsh-bloom-chevron, .dsh-bloom-option { transition: none !important; }
  /* 设计约束④：减弱动效时一律瞬间到位，不留任何位移/回弹 */
  .dsh-bloom-menu.is-entering { animation: none; }
  .dsh-bloom-menu.is-entering .dsh-bloom-option,
  .dsh-bloom-menu.is-entering .dsh-bloom-section,
  .dsh-bloom-menu.is-entering .dsh-bloom-appearance { animation: none; }
  .dsh-bloom-more-body { transition: none; transform: none; }
}

/* 窄屏降级：DSH 顶栏在 < 900px 时空间紧张，隐藏中文名只留色点+chevron，
   避免挤压 Session log 等原生控件。色点本身 12px 渐变辨识度足够。 */
@media (max-width: 900px) {
  .dsh-bloom-trigger__name { display: none; }
  .dsh-bloom-trigger { padding: 0 7px; gap: 4px; }
}
/* 设置入口提示行 —— 细节行迁去设置后，下拉里留一行指路 */
.dsh-bloom-settings-hint {
  margin: 10px 14px 14px;
  font-size: 11px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #888);
}

/* 看版本信息时先收起这句指路，把高度让给正文。 */
.dsh-bloom-menu:has(.dsh-bloom-more-body[data-open="true"]) > .dsh-bloom-settings-hint { visibility: hidden; height: 0; margin-block: 0 6px; overflow: hidden; }

/* 设置 › Bloom 外观 内容容器 */
.dsh-bloom-detail {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 420px;
}
.dsh-bloom-detail .dsh-bloom-more-body { grid-template-rows: 1fr; }
.dsh-bloom-detail .dsh-bloom-more { display: none; }
.dsh-bloom-detail .dsh-bloom-foot { border-top: 1px solid var(--dsw-alias-hairline, rgba(0,0,0,.08)); margin-top: 8px; padding: 8px 14px 2px; }

/* 设置左导航的 Bloom 图标 —— 之前这个槽位只渲染了一个空 span（全仓没有对应
   CSS 规则），所以 owner 看到的是「设置页左边没有图标」。这里补上五瓣花的形状
   与颜色：跟随导航文字色 currentColor，激活时再借 --bloom-accent 提亮。 */
.dsh-bloom-settings-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dsh-bloom-settings-icon__svg { display: block; width: 100%; height: 100%; }

/* ═══ 季节 × 时段玻璃边缘气氛 ═════════════════════════════════════════════
 * 全画在伪元素 ::before（1.5px 折光霜边）与 ::after（四角凝霜结晶纹理）上，
 * 保持 .dsh-bloom-menu 本体完全交由 ADAPTIVE_CSS / liquid.ts 控制，
 * 既能呈现出「玻璃边上被冰霜凝住」，也不破坏毛玻璃 / 磨砂 / 液态的材质契约。
 */
.dsh-bloom-menu,
.dsh-bloom-composer-frost {
  --bloom-frost-angle: 138deg;
}
.dsh-bloom-composer-frost {
  position: fixed;
  z-index: 3;
  box-sizing: border-box;
  pointer-events: none;
}
.dsh-bloom-composer-frost[hidden] { display: none; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="dawn"] { --bloom-frost-angle: 118deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="day"] { --bloom-frost-angle: 142deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="dusk"] { --bloom-frost-angle: 224deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="night"] { --bloom-frost-angle: 316deg; }

:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before {
  padding: 1.5px;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after {
  opacity: 0;
}

/* 冬（12–2 月）：玻璃四缘冷霜光带 + 四角冰晶霜花凝结 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::before {
  opacity: 1;
  background: linear-gradient(
    var(--bloom-frost-angle),
    rgba(130, 190, 236, 0.72) 0%,
    rgba(255, 255, 255, 0.85) 20%,
    rgba(165, 212, 245, 0.24) 50%,
    rgba(255, 255, 255, 0.72) 82%,
    rgba(140, 198, 240, 0.68) 100%
  );
}
body[data-ds-dark-theme] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::before {
  background: linear-gradient(
    var(--bloom-frost-angle),
    rgba(235, 248, 255, 0.86) 0%,
    rgba(170, 218, 248, 0.44) 22%,
    rgba(205, 236, 255, 0.14) 50%,
    rgba(176, 222, 250, 0.36) 80%,
    rgba(232, 246, 255, 0.76) 100%
  );
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::after {
  opacity: 0.90;
  background: ${winterFrostLayer(false)};
  box-shadow:
    inset 0 0 16px rgba(155, 208, 246, 0.20),
    inset 0 1px 5px rgba(255, 255, 255, 0.50);
}
body[data-ds-dark-theme] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::after {
  opacity: 0.95;
  background: ${winterFrostLayer(true)};
  box-shadow:
    inset 0 0 20px rgba(188, 228, 255, 0.15),
    inset 0 1px 5px rgba(235, 247, 255, 0.22);
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"][data-bloom-daypart="night"]::after {
  box-shadow:
    inset 0 0 22px rgba(165, 214, 250, 0.19),
    inset 0 1px 7px rgba(215, 240, 255, 0.26);
}

/* 春：玻璃边凝着露珠，透一点青绿 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="spring"]::before {
  opacity: 0.85;
  background: linear-gradient(var(--bloom-frost-angle), rgba(120, 204, 172, 0.7), rgba(214, 244, 232, 0.35) 50%, rgba(136, 212, 182, 0.65));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="spring"]::after {
  opacity: .92;
  background: ${dewLayer()};
  box-shadow: inset 0 0 14px rgba(110, 204, 168, 0.18);
}
/* 夏：阳光从右上穿过玻璃边，折出一小段细彩光 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="summer"]::before {
  opacity: 0.95;
  background:
    linear-gradient(90deg, transparent calc(100% - 150px), rgba(255, 122, 107, .9) calc(100% - 128px), rgba(255, 214, 90, .95) calc(100% - 100px), rgba(111, 220, 156, .9) calc(100% - 76px), rgba(92, 192, 255, .9) calc(100% - 54px), rgba(167, 139, 255, .8) calc(100% - 34px), transparent calc(100% - 14px)) top / 100% 3px no-repeat,
    linear-gradient(var(--bloom-frost-angle), rgba(255, 220, 130, 0.62), rgba(255, 246, 214, 0.3) 50%, rgba(160, 214, 244, 0.5));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="summer"]::after {
  opacity: .8;
  background: ${sunLayer()};
}
/* 秋：琥珀边，暖金色的光从右侧渗进来 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="autumn"]::before {
  opacity: 0.95;
  background: linear-gradient(270deg, rgba(240, 160, 58, 0.95), rgba(226, 150, 74, 0.5) 40%, rgba(214, 160, 104, 0.32));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="autumn"]::after {
  opacity: 1;
  background:
    linear-gradient(270deg, rgba(255, 206, 120, .5), transparent 7px),
    radial-gradient(38% 130% at 100% 45%, rgba(238, 158, 52, .18), rgba(232, 150, 60, .06) 55%, transparent);
  box-shadow: inset -10px 0 22px -10px rgba(224, 134, 34, 0.34), inset 0 0 12px rgba(232, 164, 84, 0.12);
}

body[data-bloom-glass="solid"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
body[data-bloom-glass="solid"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after { display: none; }
body[data-bloom-frost="off"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
body[data-bloom-frost="off"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after,
body[data-bloom-frost="off"] .dsh-bloom-composer-frost { display: none; }
/* 关掉季节边框后标签只留时辰。 */
body[data-bloom-frost="off"] .dsh-bloom-season-pill__season { display: none; }
@media (prefers-contrast: more), (forced-colors: active), (prefers-reduced-transparency: reduce) {
  :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
  :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after { display: none; }
}

/* 十二时辰中国风罗盘时钟（页面右侧）与四季局部边框装饰层（仅锚定框沿上方，不全屏） */
.dsh-bloom-season-scene {
  position: fixed;
  inset: 0;
  z-index: 4;
  pointer-events: none;
}
.dsh-bloom-season-scene[hidden] { display: none; }
.dsh-bloom-season-scene__anchor {
  position: fixed;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;
}
.dsh-bloom-season-scene__anchor[hidden] { display: none; }
.dsh-bloom-season-scene__fall {
  position: absolute;
  inset: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 100%);
}
.dsh-bloom-season-scene__crown {
  position: absolute;
  left: 0;
  bottom: 0;
  pointer-events: none;
  display: block;
}
@keyframes bloom-ss-fall {
  0% { transform: translate3d(0, -10px, 0) rotate(0deg); opacity: 0; }
  22% { opacity: var(--op, 0.88); }
  85% { opacity: var(--op, 0.88); }
  100% { transform: translate3d(var(--dx, 14px), 74px, 0) rotate(140deg); opacity: 0; }
}
@keyframes bloom-ss-firefly {
  0%, 100% { transform: translate3d(0, 0, 0) scale(0.75); opacity: 0.25; }
  50% { transform: translate3d(12px, -10px, 0) scale(1.25); opacity: 0.95; }
}
.ss-flake {
  position: absolute;
  top: -12px;
  width: var(--sz, 4px);
  height: var(--sz, 4px);
  border-radius: 50%;
  background: rgba(240, 248, 255, 0.92);
  box-shadow: 0 0 6px rgba(210, 234, 255, 0.55);
  animation: bloom-ss-fall var(--dur, 10s) linear var(--del, 0s) infinite;
}
.ss-flake--star { box-shadow: 0 0 8px rgba(255, 255, 255, 0.85); }
body:not([data-ds-dark-theme]) .ss-flake { background: rgba(164, 198, 232, 0.85); }
.ss-petal {
  position: absolute;
  top: -14px;
  width: var(--sz, 7px);
  height: calc(var(--sz, 7px) * 0.58);
  border-radius: 60% 40% 60% 40%;
  background: var(--c, #ffd6e4);
  animation: bloom-ss-fall var(--dur, 12s) linear var(--del, 0s) infinite;
}
.ss-leaf {
  position: absolute;
  top: -20px;
  width: var(--sz, 13px);
  height: var(--sz, 13px);
  animation: bloom-ss-fall var(--dur, 11s) linear var(--del, 0s) infinite;
}
.ss-firefly {
  position: absolute;
  width: var(--sz, 8px);
  height: var(--sz, 8px);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 244, 186, 0.95) 0%, rgba(246, 214, 110, 0.4) 45%, transparent 72%);
  animation: bloom-ss-firefly var(--dur, 7s) ease-in-out var(--del, 0s) infinite;
}
.ss-firefly--jade {
  background: radial-gradient(circle, rgba(216, 255, 238, 0.92) 0%, rgba(122, 224, 188, 0.38) 45%, transparent 72%);
}
@media (prefers-reduced-motion: reduce) {
  .ss-flake, .ss-petal, .ss-leaf, .ss-firefly { animation: none; display: none; }
}

.dsh-bloom-shichen-clock {
  position: fixed;
  right: 26px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  pointer-events: none;
  color: #f3d08a;
  opacity: 0.92;
  transition: opacity 220ms ease;
}
.dsh-bloom-shichen-clock[hidden] { display: none; }
.dsh-bloom-shichen-clock__svg { display: block; overflow: visible; }
.dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(20, 26, 30, 0.56); }
.dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(14, 19, 24, 0.34); }
.dsh-bloom-shichen-clock .sc-bg-out { stop-color: rgba(10, 14, 18, 0); }
.dsh-bloom-shichen-clock .sc-ring { stroke: rgba(226, 206, 168, 0.24); stroke-width: 0.9; }
.dsh-bloom-shichen-clock .sc-ring-inner { stroke: rgba(226, 206, 168, 0.09); stroke-width: 0.7; stroke-dasharray: 2 3; }
.dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(232, 214, 178, 0.38); stroke-width: 1; }
.dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(232, 214, 178, 0.14); stroke-width: 0.6; }
.dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(246, 212, 134, 0.32); }
.dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(255, 224, 148, 0.88); }
.dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(255, 248, 226, 1); }
.dsh-bloom-shichen-clock .sc-tip { fill: #fff7dc; }
.dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(24, 28, 32, 0.9); stroke: rgba(244, 212, 140, 0.72); stroke-width: 1.2; }
.dsh-bloom-shichen-clock .sc-hub-inner { fill: #f7db98; }
.dsh-bloom-shichen-clock .sc-label {
  font-size: 7.8px;
  font-family: "Songti SC", "STSong", "Noto Serif SC", Georgia, serif;
  fill: rgba(226, 224, 216, 0.34);
  letter-spacing: 0.04em;
}
.dsh-bloom-shichen-clock .sc-label.is-active {
  font-size: 9.2px;
  font-weight: 600;
  fill: #fff6dc;
}
.dsh-bloom-shichen-clock .sc-sub {
  font-size: 7.6px;
  font-family: "Songti SC", "STSong", "Noto Serif SC", serif;
  fill: rgba(240, 222, 184, 0.54);
  letter-spacing: 0.14em;
}
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock { color: #b8842d; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(255, 252, 245, 0.52); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(246, 240, 228, 0.28); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring { stroke: rgba(108, 86, 52, 0.28); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(108, 86, 52, 0.42); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(108, 86, 52, 0.18); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(186, 134, 46, 0.35); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(196, 140, 44, 0.88); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(140, 88, 18, 1); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tip { fill: #b4741a; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(255, 250, 240, 0.92); stroke: rgba(168, 118, 42, 0.72); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-inner { fill: #b87c24; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label { fill: rgba(68, 58, 46, 0.36); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label.is-active { fill: #6b4210; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-sub { fill: rgba(96, 72, 42, 0.56); }
body[data-bloom-frost="off"] .dsh-bloom-shichen-clock,
body[data-bloom-frost="off"] .dsh-bloom-season-scene { display: none; }
`
