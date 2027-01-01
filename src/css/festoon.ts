/** 侧栏节日挂饰。图案画在 canvas 里，这里只管位置和可点范围。 */
export function festoonCSS(): string {
  const css = `
#dsh-bloom-sidebar-festoon {
  position: fixed;
  z-index: 3;
  width: 32px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  pointer-events: auto;
  opacity: 0.85;
  transition: opacity 220ms ease;
}
body[data-ds-dark-theme] #dsh-bloom-sidebar-festoon { opacity: 0.55; }
body #dsh-bloom-sidebar-festoon:is(:hover, :focus-visible, [data-lit]) { opacity: 1; }
#dsh-bloom-sidebar-festoon[hidden] { display: none; }
#dsh-bloom-sidebar-festoon:disabled { cursor: default; pointer-events: none; }
#dsh-bloom-sidebar-festoon:focus-visible { outline: 2px solid var(--bloom-accent, #6b8f71); border-radius: 8px; }
/* 中线落在侧栏边缘右侧 16px：炮头压住边线，不盖侧栏文字 */
#dsh-bloom-sidebar-festoon canvas { position: absolute; top: 0; left: -74px; width: 180px; max-width: none; pointer-events: none; }
@media print { #dsh-bloom-sidebar-festoon { display: none; } }
`
  return css
}
