export function settingsCSS(): string {
  const css = `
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
`
  return css
}
