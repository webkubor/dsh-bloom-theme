import { settingsCSS } from './settings.js'
import { seasonSceneCSS } from './season-scene.js'
/**
 * 顶栏主题切换器与外观菜单样式。
 * 路由：conversation.session.header.utilities 提供锚点，shell.overlay 承载控件。
 */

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
` + settingsCSS() + seasonSceneCSS()
