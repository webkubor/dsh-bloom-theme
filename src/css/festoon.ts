/** 侧栏节日挂饰。红金两色在明暗下都用同一组，浅色只加深金绳。 */
export function festoonCSS(): string {
  const css = `
#dsh-bloom-sidebar-festoon {
  position: fixed;
  z-index: 3;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  pointer-events: auto;
}
#dsh-bloom-sidebar-festoon[hidden] { display: none; }
#dsh-bloom-sidebar-festoon:disabled { cursor: default; pointer-events: none; }
#dsh-bloom-sidebar-festoon:focus-visible { outline: 2px solid var(--bloom-accent, #6b8f71); border-radius: 8px; }
#dsh-bloom-sidebar-festoon svg { display: block; overflow: visible; fill: none; stroke-linecap: round; transform-origin: 50% 0; animation: bloom-festoon-sway 5.6s ease-in-out infinite; }
.sf-rope { stroke: #e9b44c; stroke-width: 1.6; }
.sf-glow { fill: rgba(255, 170, 70, .16); }
.sf-lantern { fill: #d9322b; }
.sf-rib { stroke: rgba(255, 214, 120, .7); stroke-width: 1; }
.sf-cap { stroke: #f6c85f; stroke-width: 3; }
.sf-tassel { stroke: #f6c85f; stroke-width: 1.3; }
.sf-pair { fill: #d9322b; stroke: #f6c85f; stroke-width: 1.5; }
.sf-pair rect { stroke: none; }
.sf-flash { fill: #ffd75e; opacity: 0; }
.sf-ember { fill: #ffb43c; }
body:not([data-ds-dark-theme]) .sf-rope { stroke: #b97a14; }
body:not([data-ds-dark-theme]) .sf-flash { fill: #f08a1c; }
#dsh-bloom-sidebar-festoon[data-lit] .sf-pair { animation: bloom-cracker-gone .16s linear calc(var(--i) * 110ms) forwards; }
#dsh-bloom-sidebar-festoon[data-lit] .sf-flash { animation: bloom-cracker-flash .34s ease-out calc(var(--i) * 110ms); }
@keyframes bloom-festoon-sway { 0%, 100% { transform: rotate(-1.1deg); } 50% { transform: rotate(1.1deg); } }
@keyframes bloom-cracker-gone { to { opacity: 0; transform: scale(.2); } }
@keyframes bloom-cracker-flash {
  0% { opacity: 1; transform: scale(.4); }
  45% { opacity: 1; transform: scale(1.5) rotate(18deg); }
  100% { opacity: 0; transform: scale(1.9) rotate(30deg); }
}
body[data-bloom-motion="off"] #dsh-bloom-sidebar-festoon svg { animation: none; }
@media (prefers-reduced-motion: reduce) { #dsh-bloom-sidebar-festoon svg { animation: none; } }
@media print { #dsh-bloom-sidebar-festoon { display: none; } }
`
  return css
}
