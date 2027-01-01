<h1 align="center">Bloom for DSH</h1>

<p align="center"><a href="README.md">简体中文</a> / <strong>English</strong></p>

<p align="center">A Chinese-inspired glass theme for DeepSeek Harness: 15 Morandi palettes, dual light/dark living backgrounds (Starry Sky / Code Matrix / Night Fireworks / Light Ambience), seasonal composer scenes, a 12-shichen compass clock, and 24 solar-term &amp; festival easter eggs.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=flat&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=flat&color=92a8b3" alt="monthly downloads" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status on main" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=flat&color=5fa8b2" alt="MIT License" /></a>
</p>

<p align="center">
  <strong><a href="#install">Install</a></strong> · <a href="#highlights">Highlights</a> · <a href="#explore-the-colours">15 Palettes</a> · <a href="#make-it-yours">Quick start</a> · <a href="docs/SPECS.md">SPECS</a>
</p>

![Bloom 0.37.0 seasonal typing sparks and send burst demo: localized dirty-rect canvas with real send signal](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.37.0/bloom-demo-v0.37.0.gif)

## Why Bloom?

Bloom focuses strictly on visual craft without getting in your way — **easy on the eyes, zero clutter, zero telemetry, zero runtime dependencies**:

| 15 palettes · light &amp; dark | ≥ 4.5:1 contrast | 0 deps · 0 telemetry |
| :-- | :-- | :-- |
| Poetic Morandi colours with separate light and dark tracks | All 30 light and dark accent/background pairs pass WCAG AA 4.5:1 | Zero runtime dependencies and no analytics or tracking |

## Highlights

### 1. Dual Light &amp; Dark Living Backgrounds
Light and dark modes remember their own ambience independently:
- **Three Dark Night-Sky Modes**:
  - **Starry Sky**: Palette-tinted starfield with customizable meteor **colour (solid / colourful)**, **density (none / sparse / standard / dense)**, and **speed (slow / standard / fast)**.
  - **Code Matrix**: 2D ASCII monospace glyph backdrop sampled from your active palette; clicking empty space sends a 2D wave-equation dispersive ripple (zero idle `rAF` loop, ignores foreground controls).
  - **Night Fireworks**: Chrysanthemum, weeping willow, and double-ring fireworks blooming along the outer night sky (click empty space to launch one on demand); pauses and releases canvas memory when hidden or switched away.
- **Three Light Ambience Modes**:
  - **Stream** (default) / **Wash** / **Clear**, plus **Off** in both schemes.

### 2. Seasonal Composer Scenes &amp; 12-Shichen Compass Clock
Never full-screen clutter — seasonal micro-scenes anchor exclusively along the **top rim of the composer and open menu**:
- **Spring**: Full-width lush grass meadow, leafy flowering branches, scattered wildflowers, and drifting petals.
- **Summer**: Layered jade lotus pads with veins and dewdrops, blooming pink lotuses &amp; buds, water ripples, and glowing fireflies.
- **Autumn**: Falling crimson maple and golden ginkgo leaves resting along the rim.
- **Winter**: Snowflakes near and far drift across the whole window, settle on the composer and shake off when you send a message. Over the starry sky, stars dim and meteors become rare.
- **12-Shichen Compass Clock**: Sits in the bottom-right corner, follows your local time and names the current double-hour plus today's festival, solar term or season, whatever Seasonal Scene is set to. Show or hide it from the quick panel or settings; when the right side is too narrow it tucks away and the panel says why.

### 3. 24 Solar Terms &amp; Traditional Festival Easter Eggs
Festivals appear on the day by default. Use **Festival effects** to keep one festival on all the time or turn them off; it is independent of **Seasonal Scene**:
- **24 Solar Terms**: Automatically displays the day's solar term badge on the shichen compass (e.g., Start of Spring, Summer Solstice, Winter Solstice).
- **Festival Rim Easter Eggs**: On New Year, New Year's Eve &amp; Spring Festival a string of firecrackers coils down the upper sidebar edge, dimmed until you hover: **click to set them off**, and they grow back. Lanterns hang above the composer. Season, festival and background stack: in winter the snow keeps falling and settles on the composer and the lanterns, with fireworks behind. Rising sky lanterns on Lantern Festival, bamboo zongzi leaves &amp; ripples on Dragon Boat Festival, starlit bridge on Qixi, golden full moon &amp; osmanthus on Mid-Autumn Festival, plus a green bough for Qingming and Double Ninth.

### 4. Glass Craft, Motion &amp; Clean Settings
- **Three Glass Materials + Blur Slider**: Liquid (default) / Matte / Frosted / Off with an `8px–36px` blur slider; automatically degrades for reduced transparency, high contrast, and forced colours.
- **Seasonal Typing Sparks &amp; Parabolic Theme Sweep**: Typing illuminates a thin top-edge horizon and emits season-tinted particles; switching light/dark plays a parabolic liquid-glass sweep (respects `prefers-reduced-motion`).
- **Pure Skin Scope**: Never duplicates DSH host typography settings (font size / line height). Settings use a 5-column 15-swatch Morandi grid and grouped cards with dynamic visibility (dark-only controls hide in light mode; blur hides when glass is off; battery saver hides when motion is off).

## Explore the colours

| Light palettes | Dark palettes |
| :-- | :-- |
| ![Light palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![Dark palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>15 palettes: Mist, Cinnabar, Petal, Ripple, Sage, Stone, Lapis, Amber, Afterglow, Lavender, Mint, Tangerine, Silver Rose, Dawn, Osmanthus.</sub>

## Install

Search for **`dsh-bloom-theme`** in DeepSeek Harness **Plugins**, install it, and restart DSH when prompted.

With the **official DSH Web CLI**, install into the `web` profile, then start that profile:

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

If DSH Web is already running, restart it as prompted after installation. Each profile manages its own plugins; use the same name in both commands for a custom profile. For an isolated trial, first run `export DSH_HOME="$(mktemp -d)"` in the same terminal, then run the two commands above.

## Make it yours

- Open **Settings → Bloom** to pick from the 15-swatch palette grid, glass materials, light/dark backgrounds, seasonal scenes, and motion controls.
- Once inside a conversation, use the top-bar theme button for palette, light/dark mode, seasonal scene, festival effects, background and the clock.
- See [docs/SPECS.md](docs/SPECS.md) for architecture boundaries, config matrix, and quality gates; see [Contributing](CONTRIBUTING.md) and [Bloom Web validation](skills/bloom-web-ui/SKILL.md) for local development.

## More from the author

Bloom stays free. See more tools at [webkubor.online](https://webkubor.online):

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://social-hub.webkubor.online">
        <img src="https://webkubor.online/logos/socialhub.svg" width="40" height="40" alt="Social Hub" /><br />
        <strong>Social Hub</strong>
      </a><br />
      <sub>Local multi-account social manager</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://skillhub.webkubor.online">
        <img src="https://skillhub.webkubor.online/apple-touch-icon.png" width="40" height="40" alt="SkillHub" /><br />
        <strong>SkillHub</strong>
      </a><br />
      <sub>AI assistant skill inventory &amp; conflict check</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://wicket.webkubor.online">
        <img src="https://wicket.webkubor.online/apple-touch-icon.png" width="40" height="40" alt="Wicket" /><br />
        <strong>Wicket</strong>
      </a><br />
      <sub>Local Mac mail &amp; agent approval gate</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://ky.webkubor.online">
        <img src="https://ky.webkubor.online/assets/ky-logo.png" width="40" height="40" alt="KyVault" /><br />
        <strong>KyVault</strong>
      </a><br />
      <sub>Local vault &amp; safe agent secret injection</sub>
    </td>
  </tr>
</table>

Like Bloom? [Leave a ⭐ Star](https://github.com/webkubor/dsh-bloom-theme) so more people find it, and share your palette.

[Issues](https://github.com/webkubor/dsh-bloom-theme/issues) · [Troubleshooting](docs/troubleshooting.en.md) · [Changelog](CHANGELOG.md) · [SPECS](docs/SPECS.md) · [MIT License](LICENSE) · Palette origins: [typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme) · Dark interaction &amp; frost rim inspiration: [obsidian-prism](https://github.com/RMvdesi/obsidian-prism)

DSH community directories: [Awesome DSH Plugin](https://awesome-dsh-plugin.com) · [DSH Hub](https://dshhub.dev/plugins/dsh-bloom-theme)

[![Powered by Alma](https://alma.now/badge.svg)](https://alma.now)
