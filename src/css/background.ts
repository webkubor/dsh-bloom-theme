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

/* Keep the viewport-aligned image outside the scrolling subtree. Only the seat size
   is needed: the active conversation pins its seat to the bottom left (z-index 9).
   Scope anchors per conversation, including embedded sessions. Older engines and
   the home screen keep the original seat pseudo-element. */
@supports (anchor-scope: --bloom-seat) and (height: anchor-size(--bloom-seat height, 0px)) {
  @media screen and (forced-colors: none) and (not (prefers-contrast: more)) and (prefers-reduced-transparency: no-preference) {
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] { anchor-scope: --bloom-seat; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat] { anchor-name: --bloom-seat; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat]::before { content: none; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"]::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: anchor-size(--bloom-seat width, 0px);
      height: anchor-size(--bloom-seat height, 0px);
      z-index: 8;
      pointer-events: none;
      background-color: var(--dsw-alias-bg-base, #101010);
      background-image: var(--bloom-ambience);
      background-attachment: fixed;
      mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
    }
  }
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
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-sparkles {
  width: 100vw;
  height: 100vh;
  -webkit-mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
  mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-sparkles {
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
  background-size: 0 0;
  /* One flight per run; starlight.ts schedules the next one. An endless animation keeps
     recalculating style during the 76% of each cycle when the meteor is invisible (#158). */
  animation: bloom-meteor linear;
  will-change: transform, opacity;
}
/* The glow filter sits on a still child, so it is rasterised once into the moving layer.
   On the moving element itself it is recomputed for every meteor on every frame (#158). */
.dsh-bloom-sparkles > b.s-met::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image: inherit;
  filter: drop-shadow(0 0 3px color-mix(in oklch, var(--c) 80%, #fff)) drop-shadow(0 0 10px var(--c));
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met.dsh-bloom-meteor-hidden { display: none; }
.dsh-bloom-sparkles > b.s-met.m2 { --c: var(--meteor-color, var(--bloom-motion-2, var(--bloom-accent, #6b8f71))); }
.dsh-bloom-sparkles > b.s-met.m3 { --c: var(--meteor-color, var(--bloom-motion-3, var(--bloom-accent, #6b8f71))); }

@keyframes bloom-meteor {
  0%    { transform: rotate(var(--rot)) translateX(0); opacity: 0; }
  8.33% { opacity: var(--peak); }
  75%   { opacity: var(--peak); }
  100%  { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
}
/* Same flight under a second name: switching names is what restarts it without a reflow. */
@keyframes bloom-meteor-again {
  0%    { transform: rotate(var(--rot)) translateX(0); opacity: 0; }
  8.33% { opacity: var(--peak); }
  75%   { opacity: var(--peak); }
  100%  { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
}

.dsh-bloom-starfield { position: absolute; inset: 0; width: 100%; height: 100%; }
.dsh-bloom-starfield[hidden] { display: none; }
/* 下雪天是阴的：星星调淡，流星只留一颗，用户存的密度不动 */
body[data-bloom-snowing][data-bloom-ambience-dark="galaxy"] .dsh-bloom-starfield { opacity: 0.4; }
body[data-ds-dark-theme][data-bloom-snowing][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met:nth-of-type(n+2) { display: none; }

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

.dsh-bloom-fireworks {
  display: none;
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0.72;
  -webkit-mask-image: radial-gradient(ellipse 56% 48% at 54% 56%, rgba(0, 0, 0, 0.08) 26%, rgba(0, 0, 0, 0.78) 72%, black 100%);
  mask-image: radial-gradient(ellipse 56% 48% at 54% 56%, rgba(0, 0, 0, 0.08) 26%, rgba(0, 0, 0, 0.78) 72%, black 100%);
}

body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-fireworks {
  display: block;
}

.dsh-bloom-fireworks-canvas {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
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
  left: 0;
  top: 0;
  pointer-events: none;
}
`
