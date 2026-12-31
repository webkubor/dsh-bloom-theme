<h1 align="center">Bloom for DSH</h1>

<p align="center"><a href="README.md">简体中文</a> / <strong>English</strong></p>

<p align="center">Give DeepSeek Harness a Chinese-inspired glass theme made to last: 15 Morandi palettes, three glass materials and living backgrounds.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=flat&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=flat&color=92a8b3" alt="monthly downloads" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status on main" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=flat&color=5fa8b2" alt="MIT License" /></a>
</p>

<p align="center">
  <strong><a href="#install">Install</a></strong> · <a href="#make-it-yours">Quick start</a> · <a href="LICENSE">MIT License</a>
</p>

![Bloom 0.37.0 seasonal typing sparks and send burst demo: localized dirty-rect canvas with real send signal](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.37.0/bloom-demo-v0.37.0.gif)

## Why Bloom?

| 15 palettes · light and dark modes | ≥ 4.5:1 | Zero runtime dependencies |
| :-- | :-- | :-- |
| Chinese-inspired Morandi colours, each with light and dark variants | All 30 light and dark accent/background pairs pass the 4.5:1 contrast check | No runtime dependencies; switch from the top bar |

- **Colour that stays easy on the eyes.** OKLCH tuning separates readable text and button colours from softer ambience; panels, composer and background change together.
- **Make the glass yours.** Choose liquid, frosted or matte glass. Light and dark backgrounds remember their own settings; Starry Sky brings theme-coloured stars and meteors to the night.
- **Motion that respects your work.** Subtle typing and thinking effects follow your theme and support reduced-motion preferences.

## Interactive Effects & Details

- **Dark background modes (Starry sky / Code matrix / Off)**: *Starry sky* renders palette-tinted stars and meteors; *Code matrix* paints a 2D ASCII monospace glyph backdrop sampled from your active palette and emits a 2D wave-equation dispersive ripple on ambient background clicks (zero idle `rAF` loop, ignoring foreground controls).
- **Typing sparks & top-edge horizon glow**: Typing in the composer emits starlight particles and illuminates a thin top-edge horizon glow, cleaning up automatically after animation or blur.
- **Hero Home Studio panel**: On blank hero screens, displays local session counts, turns, total tokens, cache hit rate, top model, and a 140-day activity heatmap with *Overview / Models / Quota* tabs and project/date filters; auto-hides in active chats.
- **Seasonal & time-of-day glass rim**: The switcher dropdown and composer card reflect the current season and time of day along their glass borders; dew beads in spring, a short band of refracted sunlight in summer, amber light from one side in autumn, frost crystals in winter. It follows the current season by default; pin a season or turn it off in the top-right appearance panel (automatically disabled under Solid glass, high contrast, or reduced transparency). Hover the panel's season label for the traditional Chinese double-hour (shichen).
- **Light theme ideas wanted**: Bottom of **Settings → Bloom** includes a quick link to submit light-theme palette suggestions or screenshots.

## Explore the colours

| Light palettes | Dark palettes |
| :-- | :-- |
| ![Light palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![Dark palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>Palette previews use v0.23 colour values and are not interface screenshots; see the demo above for the current interface.</sub>

## Install

Search for **`dsh-bloom-theme`** in DeepSeek Harness **Plugins**, install it, and restart DSH when prompted.

With the **official DSH Web CLI**, install into the `web` profile, then start that profile:

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

If DSH Web is already running, restart it as prompted after installation. Each profile manages its own plugins; use the same name in both commands for a custom profile. For an isolated trial, first run `export DSH_HOME="$(mktemp -d)"` in the same terminal, then run the two commands above.

## Make it yours

- Open **Settings → Bloom** to adjust the palette, glass materials, light and dark backgrounds, and motion. **About Bloom** shows the loaded version.
- Once inside a conversation, use the theme button in the top bar to change the palette and light/dark mode. A blank conversation has no top-bar button, so use **Settings → Bloom → Palette** there.

For local development and candidate-package validation, follow [Contributing](CONTRIBUTING.md) and [Bloom Web validation](skills/bloom-web-ui/SKILL.md). Use an isolated test profile to check candidate behaviour.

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

<sub>Demo recorded in a pre-release DSH Web build with a redacted example session; the panel still shows v0.26.0 while the new features are demonstrated. Screenshot and recording depend on host support; if the desktop picker cannot open, use your system capture tools.</sub>

[Issues](https://github.com/webkubor/dsh-bloom-theme/issues) · [Troubleshooting](docs/troubleshooting.en.md) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE) · Palette origins: [typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme) · Dark interaction & frost rim inspiration: [obsidian-prism](https://github.com/RMvdesi/obsidian-prism)

DSH community directories: [Awesome DSH Plugin](https://awesome-dsh-plugin.com) · [DSH Hub](https://dshhub.dev/plugins/dsh-bloom-theme)

Anonymous button counts go directly to Core with the project name, a random event ID, the event name, and the interface language. No version, conversation content or user identity is sent. Disable counts in the theme panel; browser DNT and GPC preferences are also respected.
