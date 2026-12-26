/**
 * The other seasons change the glass edge itself instead of adding pictures (DESIGN.md: fine edges,
 * quiet planes): dew beads on the rim, one short dispersed ray, amber light soaking in from a side.
 */
const svgUrl = (w: number, h: number, body: string): string =>
  'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`) + '")'

/** A bead: clear body, darker lower rim, small highlight. */
const DEW_DEFS = '<defs><radialGradient id="d" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#c8f2e4" stop-opacity=".32"/><stop offset="1" stop-color="#3fa88a" stop-opacity=".62"/></radialGradient></defs>'
const bead = ([x, y, r]: readonly number[]): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.08}" fill="url(#d)"/><circle cx="${x - r * .32}" cy="${y - r * .38}" r="${r * .24}" fill="#fff" fill-opacity=".95"/>`
/* Dew gathers unevenly: most at the top right, some at the bottom left, a few elsewhere. */
const BEADS = {
  topLeft: [[4.2, 13, 1.5], [11, 3.4, 1.1], [3, 19.5, .8], [30, 2.6, .9]],
  topRight: [[63, 8, 2.9], [54.5, 3.8, 1.7], [68, 17.5, 1.9], [46, 3.2, 1], [59, 13.5, .9], [36, 3.6, 1.5], [69.4, 25, .9], [67.8, 36, 1.4], [20, 2.4, .8]],
  bottomLeft: [[6.5, 66, 2.3], [3.4, 57, 1.2], [15.5, 69, 1.4], [24, 69.6, .8], [37, 68.4, 1.7], [58, 69.4, .9]],
  bottomRight: [[68.6, 60, 1.3], [57, 69, 1.6], [44, 69.8, .8], [69.6, 48, .7]],
}

export function dewLayer(): string {
  const corner = (beads: number[][], at: string): string => `${svgUrl(72, 72, DEW_DEFS + beads.map(bead).join(''))} ${at} / 72px 72px no-repeat`
  return [corner(BEADS.topLeft, 'top left'), corner(BEADS.topRight, 'top right'), corner(BEADS.bottomLeft, 'bottom left'), corner(BEADS.bottomRight, 'bottom right')].join(', ')
}

/** Sunlight enters at the top right: the rim carries the spectrum, this is its faint spill below. */
export function sunLayer(): string {
  const spectrum = '<linearGradient id="c"><stop offset="0" stop-color="#ff7a6b" stop-opacity="0"/><stop offset=".2" stop-color="#ff8f6b"/><stop offset=".4" stop-color="#ffd65a"/><stop offset=".6" stop-color="#6fdc9c"/><stop offset=".78" stop-color="#5cc0ff"/><stop offset="1" stop-color="#a78bff" stop-opacity="0"/></linearGradient>'
  const fade = '<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
  const body = `<defs>${spectrum}${fade}<mask id="m"><rect width="150" height="12" fill="url(#f)"/></mask></defs><path mask="url(#m)" fill="url(#c)" d="M22 0H136L118 12H4Z"/>`
  return svgUrl(150, 12, body) + ' top right / 150px 12px no-repeat, radial-gradient(130px 44px at calc(100% - 40px) 0, rgba(255, 226, 140, .30), transparent)'
}
