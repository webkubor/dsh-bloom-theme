export const BACKGROUND_CSS = `
/* [LES-04][LES-10][LES-12][LES-17][LES-27] */
body[data-bloom-variant] {
  
  --bloom-ambience:
    
    radial-gradient(1200px circle at 8% -6%, color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%), transparent 48%),
    
    radial-gradient(1000px circle at 95% -4%, color-mix(in oklch, var(--bloom-aurora-stream-2), transparent 88%), transparent 45%);
}
/* The desktop host clears html[data-platform] body later in the cascade. */
html body[data-bloom-variant]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) {
  background-attachment: fixed;
  background-image: var(--bloom-ambience);
}

/* Local colour leaves the reading and navigation planes calm. */
body[data-bloom-variant][data-ds-dark-theme] {
  --bloom-ambience:
    radial-gradient(ellipse 580px 390px at 60% 57%, color-mix(in oklch, var(--bloom-motion-1), transparent 82%), transparent 72%),
    radial-gradient(ellipse 440px 300px at 72% 70%, color-mix(in oklch, var(--bloom-motion-2), transparent 88%), transparent 75%);
}
body[data-bloom-variant][data-ds-dark-theme][data-bloom-ambience-dark="diagonal"] {
  --bloom-ambience:
    radial-gradient(ellipse 70% 32% at 62% 60%, color-mix(in oklch, var(--bloom-motion-1), transparent 84%), transparent 75%),
    radial-gradient(ellipse 50% 40% at 82% 78%, color-mix(in oklch, var(--bloom-motion-3), transparent 90%), transparent 72%);
}

body[data-bloom-variant]:not([data-ds-dark-theme]) {
  /* [LES-33] */
  --bloom-companion-3: var(--bloom-motion-3, var(--bloom-accent));
  --bloom-tint-1: color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent)) 8%, var(--dsw-alias-bg-base, #fff));
  --bloom-tint-2: color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 6%, var(--dsw-alias-bg-base, #fff));
  --bloom-tint-3: color-mix(in oklch, var(--bloom-companion-3) 6%, var(--dsw-alias-bg-base, #fff));
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.05) 28%, rgba(255,255,255,.30) 58%, rgba(255,255,255,.72) 84%, #fff 100%);
  --bloom-fog-mask: url("#dsh-bloom-fog-stream");
  --bloom-fog-glaze: linear-gradient(rgba(255,255,255,.92), rgba(255,255,255,.92));
  --bloom-ambience:
    radial-gradient(ellipse 72% 62% at 65% 52%, var(--bloom-tint-1), transparent 74%),
    radial-gradient(ellipse 65% 50% at 78% 72%, var(--bloom-tint-3), transparent 76%);
}
@supports (color: oklch(from red l c h)) {
  body[data-bloom-variant]:not([data-ds-dark-theme]) {
    --bloom-companion-3: color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 50%, oklch(from var(--bloom-motion-1, var(--bloom-accent)) l c calc(h + 150)));
  }
}
body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="wash"] {
  --bloom-fog-mask: url("#dsh-bloom-fog-wash");
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.06) 30%, rgba(255,255,255,.34) 60%, rgba(255,255,255,.76) 86%, #fff 100%);
  --bloom-ambience:
    var(--bloom-veil),
    radial-gradient(96% 78% at 50% 6%, var(--bloom-tint-1), transparent 68%),
    radial-gradient(86% 70% at 6% 22%, var(--bloom-tint-2), transparent 70%),
    radial-gradient(86% 70% at 94% 26%, var(--bloom-tint-3), transparent 70%);
}

body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="clear"] {
  --bloom-fog-mask: url("#dsh-bloom-fog-clear");
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.10) 34%, rgba(255,255,255,.46) 66%, #fff 100%);
  --bloom-ambience:
    var(--bloom-veil),
    linear-gradient(180deg, var(--bloom-tint-1) 0%, var(--bloom-tint-2) 16%, var(--bloom-tint-3) 32%, rgba(255,255,255,0) 62%);
}
body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="off"],
body[data-bloom-variant][data-ds-dark-theme][data-bloom-ambience-dark="off"] { --bloom-ambience: none; --bloom-fog-mask: none; --bloom-fog-glaze: none; }


body::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  
  background-image: var(--bloom-ambience);
}
/* Dark colour is painted once on the body; the fixed seat repeats that same image. */
body[data-bloom-variant][data-ds-dark-theme]::before { background-image: none; }
body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-ambience-light="off"])::after {
  content: '';
  display: block;
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: var(--bloom-fog-glaze);
  -webkit-mask-image: var(--bloom-fog-mask);
  mask-image: var(--bloom-fog-mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

body[data-bloom-variant] [class*="_root"] [class*="_composerSeat"] {
  background-image: none;
  /* Keep the fixed backdrop aligned to the viewport. */
  will-change: auto;
}
body[data-bloom-variant] [class*="_root"] [class*="_composerSeat"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: var(--dsw-alias-bg-base, #101010);
  background-image: var(--bloom-ambience);
  background-attachment: fixed;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
  mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
}


/* 浅色档：输入框区域用**不透明**底，不再叠 backdrop-filter。
   原来是 rgba(255,255,255,.28) + blur(5px) —— 半透明底把下方的建议文字透上来，
   两者叠在一起看不清（#159）。不透明就不需要模糊，这一层 backdrop-filter 也省掉
   （它叠在整宽层上，是浅色档最贵的一块）。顶部仍用 mask 渐隐，边缘照样柔和。 */
body[data-bloom-variant]:not([data-ds-dark-theme]) [class*="_root"] [class*="_composerSeat"]::before {
  background: var(--dsw-alias-bg-base, #fff);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000);
  mask-image: linear-gradient(to bottom, transparent, #000);
}
@media (prefers-contrast: more), (forced-colors: active) {
  html body[data-bloom-variant]:is([data-ds-dark-theme],:not([data-ds-dark-theme])) [class*="_root"] [class*="_composerSeat"]::before {
    background: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
@media (prefers-reduced-transparency: reduce) {
  html body[data-bloom-variant]:not([data-bloom-glass]):is([data-ds-dark-theme],:not([data-ds-dark-theme])) [class*="_root"] [class*="_composerSeat"]::before {
    background: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
body[data-bloom-variant="aurora"]::after,
body[data-bloom-variant="cinnabar"]::after { display: none; }
@media (prefers-reduced-motion: reduce) {
  body[data-bloom-variant="aurora"]::after,
  body[data-bloom-variant="cinnabar"]::after { display: none; }
}
.dsh-bloom-sparkles {
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 220px;
  /* #116: 全屏(sidebar 收起+galaxy/diagonal)时 z-index:0 会盖住宿主 fixed 的
     z-index:auto tooltip(span._bubble) —— 同为 positioned 且 sparkles 挂载在
     body 末尾(shell.overlay)更晚，0 层画在 auto 提示之上，星系粒子遮住提示。
     改回 -1，与 body::before / composerSeat::before 同级，装饰只垫底，
     玻璃半透明表面仍能透出粒子。 */
  z-index: -1;
  opacity: 0.45;
  overflow: hidden;
  pointer-events: none;
  background: none;
}
body[data-ds-dark-theme] .dsh-bloom-sparkles { display: block; }
body[data-ds-dark-theme][data-bloom-ambience-dark="off"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="matrix"] .dsh-bloom-sparkles { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="diagonal"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles {
  width: 100vw;
  height: 100vh;
  -webkit-mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
  mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles {
  opacity: 1;
  -webkit-mask-image: radial-gradient(ellipse 56% 46% at 50% 54%, rgba(0, 0, 0, 0.25) 30%, black 80%);
  mask-image: radial-gradient(ellipse 56% 46% at 50% 54%, rgba(0, 0, 0, 0.25) 30%, black 80%);
}

.dsh-bloom-sparkles > b.s-met { display: none; }
@media (prefers-reduced-motion: no-preference) {
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met { display: block; }
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"]:not([data-bloom-meteor-density="dense"]) .dsh-bloom-sparkles > b.s-met:nth-of-type(n+41),
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"][data-bloom-meteor-density="sparse"] .dsh-bloom-sparkles > b.s-met:nth-of-type(n+21),
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"][data-bloom-meteor-density="none"] .dsh-bloom-sparkles > b.s-met { display: none; }
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met:not(.dsh-bloom-meteor-hidden) { display: block; }
}
body[data-bloom-meteor-speed="slow"] { --bloom-meteor-pace: 1.6; }
body[data-bloom-meteor-speed="fast"] { --bloom-meteor-pace: 0.6; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met {
  position: absolute;
  border-radius: 999px;
  opacity: 0;
  transform-origin: 0 50%;
  --c: var(--meteor-color, var(--bloom-motion-1, var(--bloom-accent, #6b8f71)));
  background: linear-gradient(90deg, #fff 0%, color-mix(in oklch, var(--c) 70%, #fff) 6%, color-mix(in oklch, var(--c), transparent 35%) 30%, transparent 100%);
  filter: drop-shadow(0 0 3px color-mix(in oklch, var(--c) 80%, #fff)) drop-shadow(0 0 10px var(--c));
  animation: bloom-meteor linear infinite;
  will-change: transform, opacity;
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met.dsh-bloom-meteor-hidden { display: none; }
.dsh-bloom-sparkles > b.s-met.m2 { --c: var(--meteor-color, var(--bloom-motion-2, var(--bloom-accent, #6b8f71))); }
.dsh-bloom-sparkles > b.s-met.m3 { --c: var(--meteor-color, var(--bloom-motion-3, var(--bloom-accent, #6b8f71))); }

body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-amb.t,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-bl.t {
  background: color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent, #6b8f71)) 55%, #fff);
  box-shadow: 0 0 calc(var(--glow, 3px) * 1.6) var(--bloom-motion-2, var(--bloom-accent, #6b8f71));
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-amb:not(.t) {
  background: color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent, #6b8f71)) 45%, #fff);
  box-shadow: 0 0 calc(var(--glow, 3px) * 1.6) var(--bloom-motion-3, var(--bloom-accent, #6b8f71));
}
@keyframes bloom-meteor {
  0%   { transform: rotate(var(--rot)) translateX(0); opacity: 0; }
  2%   { opacity: var(--peak); }
  18%  { opacity: var(--peak); }
  24%  { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
  100% { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
}

.dsh-bloom-sparkles > i.s-bl,
.dsh-bloom-sparkles > i.s-amb,
.dsh-bloom-sparkles > i.s-galaxy-edge { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="diagonal"] .dsh-bloom-sparkles > i.s-bl,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-bl,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-amb,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-galaxy-edge { display: block; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-amb,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-galaxy-edge {
  animation-name: bloom-spark-drift, bloom-galaxy-firefly;
}
@keyframes bloom-galaxy-firefly {
  0%, 100% { opacity: calc(var(--peak) * .24); }
  22% { opacity: var(--peak); }
  42% { opacity: calc(var(--peak) * .4); }
  66% { opacity: calc(var(--peak) * .9); }
  84% { opacity: calc(var(--peak) * .3); }
}
.dsh-bloom-sparkles > i {
  display: block;
  position: absolute;
  border-radius: 50%;
  opacity: 0;
  background: #fff;
  box-shadow: 0 0 var(--glow, 3px) rgba(255, 255, 255, 0.7);
  animation-name: bloom-spark-drift, bloom-spark-twinkle;
  animation-timing-function: cubic-bezier(.25, .6, .35, 1), ease-in-out;
  animation-iteration-count: infinite, infinite;
  will-change: transform, opacity;
}
.dsh-bloom-sparkles > i.t {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 40%, #fff);
  box-shadow: 0 0 var(--glow, 3px) color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 15%);
}

@keyframes bloom-spark-drift {
  0%   { transform: translate(0, 0) scale(.3); }
  25%  { transform: translate(calc(var(--dx) * .35), calc(var(--dy) * .35)) scale(.9); }
  100% { transform: translate(var(--dx), var(--dy)) scale(1); }
}

@keyframes bloom-spark-twinkle {
  0%   { opacity: 0; }
  20%  { opacity: var(--peak); }
  35%  { opacity: calc(var(--peak) * .3); }
  55%  { opacity: var(--peak); }
  75%  { opacity: calc(var(--peak) * .15); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-sparkles > i,
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-amb,
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > i.s-galaxy-edge { animation: none; opacity: .4; }
}

.dsh-bloom-ripples {
  display: none;
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

body[data-ds-dark-theme][data-bloom-ambience-dark="matrix"] .dsh-bloom-ripples {
  display: block;
}

.dsh-bloom-ripple-canvas {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dsh-bloom-home-studio {
  position: fixed;
  z-index: 4;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 10px 12px;
  border-radius: 14px;
  overflow-y: auto;
  pointer-events: auto;
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #181a1f), transparent 14%);
  backdrop-filter: blur(var(--bloom-glass-blur, 20px)) saturate(1.2);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 20px)) saturate(1.2);
  border: 1px solid var(--bloom-hairline, rgba(140, 150, 165, 0.28));
  box-shadow: var(--bloom-shadow, 0 12px 30px rgba(0, 0, 0, 0.36));
  color: var(--dsw-alias-label-primary, #f0f2f5);
  font-size: 12px;
}

.dsh-bloom-home-studio[hidden] {
  display: none;
}

.dsh-bloom-hs-tabs {
  display: inline-flex;
  align-self: flex-start;
  gap: 4px;
  padding: 2px;
  border-radius: 9px;
  background: var(--bloom-code-bg, rgba(140, 150, 165, 0.14));
}

.dsh-bloom-hs-tab,
.dsh-bloom-hs-chip,
.dsh-bloom-hs-range {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary, #9aa3b2);
  font: 500 11.5px/1.2 inherit;
  padding: 4px 9px;
  border-radius: 7px;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease;
}

.dsh-bloom-hs-tab[aria-selected="true"],
.dsh-bloom-hs-chip[aria-pressed="true"],
.dsh-bloom-hs-range[aria-pressed="true"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 82%);
  border-color: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 55%);
  color: var(--dsw-alias-label-primary, #f0f2f5);
}

.dsh-bloom-hs-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.dsh-bloom-hs-select {
  background: var(--bloom-code-bg, rgba(140, 150, 165, 0.14));
  color: var(--dsw-alias-label-primary, #f0f2f5);
  border: 1px solid var(--bloom-hairline, rgba(140, 150, 165, 0.28));
  border-radius: 7px;
  font: 11.5px/1.2 inherit;
  padding: 4px 8px;
}

.dsh-bloom-hs-ranges {
  display: inline-flex;
  gap: 2px;
  margin-left: auto;
}

.dsh-bloom-hs-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.dsh-bloom-hs-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 6px 9px;
  border-radius: 9px;
  background: var(--bloom-code-bg, rgba(140, 150, 165, 0.12));
  border: 1px solid color-mix(in oklch, var(--bloom-hairline, rgba(140, 150, 165, 0.2)), transparent 35%);
}

.dsh-bloom-hs-k {
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary, #9aa3b2);
}

.dsh-bloom-hs-v {
  font-size: 15px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary, #f0f2f5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsh-bloom-hs-v--model {
  font-size: 12px;
  line-height: 18px;
}

.dsh-bloom-hs-sub {
  font-size: 10px;
  color: var(--dsw-alias-label-tertiary, #7d8594);
}

.dsh-bloom-hs-heat-wrap {
  position: relative;
}

/* Home Studio 在场时欢迎页内容整体上移：热力图加入后面板变高，
   宿主默认的垂直居中会让下半屏放不下整个面板。translate 不改布局流，
   面板定位量的是 getBoundingClientRect，会跟随卡片一起上移；
   面板隐藏（进入对话）时 :has 不成立，欢迎页布局自动还原。 */
body:has(#dsh-bloom-home-studio:not([hidden])) div[class*="_composerHero"] {
  transform: translateY(-8vh);
}

.dsh-bloom-hs-heat {
  display: grid;
  grid-template-rows: repeat(7, 12px);
  grid-auto-flow: column;
  grid-auto-columns: minmax(11px, 1fr);
  gap: 3px;
}

@keyframes dsh-bloom-hs-wave {
  0% {
    opacity: 0;
    transform: scale(0.7);
  }
  70% {
    opacity: 1;
    transform: scale(1.06);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.dsh-bloom-hs-cell {
  position: relative;
  border-radius: 4px;
  cursor: pointer;
  background: color-mix(in oklch, var(--dsw-alias-label-tertiary, #7d8594), transparent 84%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1), filter 160ms ease, box-shadow 160ms ease;
  animation: dsh-bloom-hs-wave 360ms cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: calc(var(--col, 0) * 16ms + var(--row, 0) * 10ms);
}

.dsh-bloom-hs-cell[data-lv="1"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 66%);
}

.dsh-bloom-hs-cell[data-lv="2"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 44%);
}

.dsh-bloom-hs-cell[data-lv="3"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 22%);
}

.dsh-bloom-hs-cell[data-lv="4"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 88%, #fff);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 0 8px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 55%);
}

.dsh-bloom-hs-cell.is-neighbor {
  transform: scale(1.09);
  filter: brightness(1.22);
  z-index: 1;
}

.dsh-bloom-hs-cell.is-hover {
  transform: scale(1.26);
  filter: brightness(1.3);
  z-index: 2;
  outline: 1.5px dashed color-mix(in oklch, var(--bloom-accent, #6b8f71) 70%, #fff);
  outline-offset: 2px;
  box-shadow: 0 0 12px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 32%);
}

.dsh-bloom-hs-tip {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 10;
  pointer-events: none;
  opacity: 0;
  padding: 5px 9px;
  border-radius: 8px;
  background: #141821;
  color: #f4f6f9;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.28);
  font-size: 11px;
  line-height: 1.35;
  white-space: nowrap;
  transform: translate(-50%, calc(-100% - 8px)) scale(0.95);
  transition: opacity 120ms ease, transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
}

body[data-ds-dark-theme] .dsh-bloom-hs-tip {
  background: #f4f6f9;
  color: #11161f;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
}

.dsh-bloom-hs-tip[data-visible="true"] {
  opacity: 1;
  transform: translate(-50%, calc(-100% - 10px)) scale(1);
}

.dsh-bloom-hs-tip-d {
  display: block;
  font-size: 10px;
  opacity: 0.72;
}

.dsh-bloom-hs-tip-v {
  display: block;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.dsh-bloom-hs-foot {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary, #9aa3b2);
}

.dsh-bloom-hs-note {
  color: var(--dsw-alias-label-tertiary, #7d8594);
}

.dsh-bloom-hs-models,
.dsh-bloom-hs-quota {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.dsh-bloom-hs-mhead,
.dsh-bloom-hs-qrow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11.5px;
}

.dsh-bloom-hs-bar {
  height: 5px;
  margin-top: 3px;
  border-radius: 999px;
  background: var(--bloom-code-bg, rgba(140, 150, 165, 0.16));
  overflow: hidden;
}

.dsh-bloom-hs-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--bloom-motion-1, var(--bloom-accent)), var(--bloom-motion-2, var(--bloom-accent)));
}

.dsh-bloom-hs-empty {
  padding: 16px 8px;
  text-align: center;
  color: var(--dsw-alias-label-secondary, #9aa3b2);
}

@media (max-width: 640px) {
  .dsh-bloom-hs-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.dsh-bloom-typing-sparks {
  position: fixed;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
}

.dsh-bloom-typing-horizon {
  position: absolute;
  height: 1px;
  transform: translateY(-1px);
  opacity: 0;
  transition: opacity 280ms ease;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 38%) 30%,
    color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent, #6b8f71)), transparent 28%) 50%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 38%) 70%,
    transparent 100%
  );
}

body[data-ds-dark-theme] .dsh-bloom-typing-horizon {
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent, #6b8f71)), #fff 35%) 24%,
    rgba(255, 255, 255, 0.78) 50%,
    color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent, #6b8f71)), #fff 35%) 76%,
    transparent 100%
  );
  box-shadow: 0 0 10px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 35%);
}

.dsh-bloom-typing-horizon[data-active="true"] {
  opacity: 0.9;
}

.dsh-bloom-typing-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
`
