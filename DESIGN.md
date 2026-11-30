# Bloom visual contract

Bloom is a DSH skin for sustained reading and conversation. The owner asked for a visual implementation inspired by Prism's chat screen: dark charcoal planes, colour close to the input, quiet navigation, fine edges and a clearly raised composer. This is an evolution of the existing plugin; DSH owns its layout, controls and content.

## Visual authority

- Owner's reference: RMvdesi/obsidian-prism, `assets/screenshots/chat-mode.webp`, source commit `41cc4817bf6da79688236f42905450bdf93f40b1`.
- Bloom's 15 existing palettes and three material choices remain available.
- Judge the result in the actual DSH Web runtime, including light, dark and 390px views. A reference screenshot or a fixture alone is insufficient.

## Tokens and planes

`src/palette.ts` owns palette identity. `surfacePalette()` in `src/theme-tokens.ts` owns the low-chroma reading, navigation and input planes. Both the official host token overrides and generated fallback CSS consume it, so native and plugin surfaces agree.

Dark reading planes use OKLCH lightness 18–23% with chroma .006; raised input adds five lightness points. Light reading planes keep the existing palette lightness with chroma .004; the input is slightly lighter and navigation slightly darker. Palette accents, text colours and semantic state colours retain their existing definitions and contrast guards.

Colour belongs to interactive emphasis and a local static ambience around the conversation area. The default ambience avoids full-page saturated corner washes. Background Off still removes the ambience; the alternate background modes remain distinct.

## Materials

`src/css/surfaces.ts` defines the shared material recipe. Liquid retains the existing SVG lens with a three-pixel blur and 78% fill. Frosted uses a 24px blur and 88% fill; Matte uses an 8px blur, 96% fill and fine grain. Navigation, header and composer use different planes and shadow depths rather than one identical visual weight.

Filters stay on pseudo-elements. Host elements must not establish a containing block for fixed descendants. Hover and focus must not add a second hard border. System contrast, forced colours, reduced transparency, reduced motion, touch target and keyboard contracts remain in force.

## Interaction

Ordinary feedback lasts 120–140ms. The palette menu opens as one 140ms unit with a four-pixel displacement and no staggered row delay. Layout tracking remains event driven; visual changes add no permanent animation frame loop, pointer tracker or background timer.

Bloom uses the official utilities anchor plus shell overlay for its menu. Settings provides the independent palette entry when the host omits that anchor on a blank conversation. Never move host controls or introduce a floating fallback.

## Acceptance

Build, repository checks, all browser regressions and all 30 palette/mode contrast cases must pass. Show matched before/after captures from an independently installed package in a temporary DSH profile, record the installed manifest and client hash, and operate the real material, palette and motion controls. Keep generated assets in `lib` generated from source. Release requires the project's existing review process; this contract itself does not authorize publication.
