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
  --bloom-surface-shadow: 0 1px 0 rgba(0,0,0,.02);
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
${ROOT} div[class*="_bubble"] { backdrop-filter: none; -webkit-backdrop-filter: none; }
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
