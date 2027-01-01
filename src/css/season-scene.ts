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

export function seasonSceneCSS(): string {
  const css = `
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
body:not([data-ds-dark-theme]) .ss-firefly {
  background: radial-gradient(circle, rgba(212, 140, 22, 0.92) 0%, rgba(226, 168, 52, 0.42) 48%, transparent 74%);
}
body:not([data-ds-dark-theme]) .ss-firefly--jade {
  background: radial-gradient(circle, rgba(32, 148, 108, 0.88) 0%, rgba(68, 178, 138, 0.38) 48%, transparent 74%);
}
@media (prefers-reduced-motion: reduce) {
  .ss-flake, .ss-petal, .ss-leaf, .ss-firefly { animation: none; display: none; }
}

.dsh-bloom-shichen-clock {
  position: fixed;
  right: 22px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  pointer-events: none;
  color: #f3d08a;
  opacity: 0.96;
  transition: opacity 220ms ease;
}
.dsh-bloom-shichen-clock[hidden] { display: none; }
.dsh-bloom-shichen-clock__svg { display: block; overflow: visible; }
.dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(24, 30, 38, 0.72); }
.dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(16, 21, 28, 0.54); }
.dsh-bloom-shichen-clock .sc-bg-out { stop-color: rgba(12, 16, 22, 0.28); }
.dsh-bloom-shichen-clock .sc-ring { stroke: rgba(232, 212, 170, 0.38); stroke-width: 1.1; }
.dsh-bloom-shichen-clock .sc-ring-inner { stroke: rgba(232, 212, 170, 0.18); stroke-width: 0.75; stroke-dasharray: 2 3; }
.dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(236, 218, 180, 0.58); stroke-width: 1.15; }
.dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(236, 218, 180, 0.24); stroke-width: 0.7; }
.dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(246, 212, 134, 0.42); }
.dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(255, 224, 148, 0.92); }
.dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(255, 248, 226, 1); }
.dsh-bloom-shichen-clock .sc-tip { fill: #fff7dc; }
.dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(22, 27, 34, 0.94); stroke: rgba(244, 212, 140, 0.82); stroke-width: 1.3; }
.dsh-bloom-shichen-clock .sc-hub-inner { fill: #f7db98; }
.dsh-bloom-shichen-clock .sc-label {
  font-size: 9.2px;
  font-weight: 500;
  font-family: "Songti SC", "STSong", "Noto Serif SC", Georgia, serif;
  fill: rgba(234, 230, 220, 0.64);
  letter-spacing: 0.03em;
}
.dsh-bloom-shichen-clock .sc-label.is-active {
  font-size: 10.8px;
  font-weight: 700;
  fill: #fff6dc;
}
.dsh-bloom-shichen-clock .sc-sub {
  font-size: 9px;
  font-weight: 500;
  font-family: "Songti SC", "STSong", "Noto Serif SC", serif;
  fill: rgba(244, 226, 186, 0.84);
  letter-spacing: 0.1em;
}
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock { color: #9c6414; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(255, 253, 249, 0.92); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(248, 243, 234, 0.82); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-out { stop-color: rgba(238, 230, 216, 0.66); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring { stroke: rgba(96, 70, 36, 0.52); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring-inner { stroke: rgba(96, 70, 36, 0.24); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(92, 66, 32, 0.66); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(92, 66, 32, 0.34); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-halo { opacity: 0.16; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(156, 100, 20, 0.55); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(140, 86, 16, 0.92); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(96, 56, 8, 1); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tip { fill: #8a520c; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(255, 252, 246, 0.96); stroke: rgba(138, 86, 18, 0.85); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-inner { fill: #8a520c; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label { fill: rgba(46, 36, 24, 0.74); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label.is-active { fill: #6e3f08; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-sub { fill: rgba(62, 44, 22, 0.86); }
body[data-bloom-frost="off"] .dsh-bloom-shichen-clock,
body[data-bloom-frost="off"] .dsh-bloom-season-scene { display: none; }
`
  return css
}
