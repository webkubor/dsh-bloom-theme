<p align="center">
  <img src="https://img.webkubor.online/projects/dsh-bloom-theme/bloom-banner-v0.27.0.png" alt="Bloom for DSH" width="100%" />
</p>

<h1 align="center">🌊 Bloom for DSH</h1>

<p align="center"><strong>Give DeepSeek Harness a Chinese-inspired glass theme made to last.</strong><br/>15 Chinese-inspired Morandi palettes · three glass materials · living backgrounds</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=for-the-badge&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=for-the-badge&color=92a8b3" alt="monthly downloads" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme"><img src="https://img.shields.io/github/stars/webkubor/dsh-bloom-theme?style=for-the-badge&color=e1af78" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=for-the-badge&color=5fa8b2" alt="MIT License" />
  <a href="https://awesome-dsh-plugin.com"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Listed in Awesome DSH Plugin" /></a>
  <a href="https://dshhub.dev/plugins/dsh-bloom-theme"><img src="https://dshhub.dev/badge/dsh-bloom-theme.svg" alt="Listed on DSH Hub" /></a>
  <img src="https://img.shields.io/badge/WCAG-AA-6a9955?style=for-the-badge" alt="Theme accent and background pairs meet WCAG AA" />
  <img src="https://img.shields.io/badge/dependencies-0-92a8b3?style=for-the-badge" alt="Zero runtime dependencies" />
</p>

<p align="center"><a href="README.md">中文</a> · <a href="https://github.com/webkubor/dsh-bloom-theme">⭐ Star it if you like it</a></p>

<!-- demo-video -->

https://github.com/user-attachments/assets/1aa807f5-e65d-4e9f-aef4-d46b71a04a62

[Watch Bloom 0.30.0 in DSH Web](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.30.0/bloom-demo-v0.30.0.mp4)

![Material, background, and motion settings in Bloom 0.30.0](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.30.0/bloom-preview-v0.30.0.png)

### Why Bloom?

| 15 palettes · light and dark modes | ≥ 4.5:1 | Zero runtime dependencies |
| :-- | :-- | :-- |
| Chinese-inspired Morandi colours, each with light and dark variants | All 30 light and dark accent/background pairs pass the 4.5:1 contrast check | No runtime dependencies; switch from the top bar |

- **Colour that stays easy on the eyes.** OKLCH tuning separates readable text and button colours from softer ambience; panels, composer and background change together.
- **Make the glass yours.** Choose liquid, frosted or matte glass. Light and dark backgrounds remember their own settings; Starry Sky brings theme-coloured stars and meteors to the night.
- **Motion that respects your work.** Subtle typing and thinking effects follow your theme and support reduced-motion preferences.

### Explore the colours

| Light palettes | Dark palettes |
| :-- | :-- |
| ![Light palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![Dark palette comparison](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>Palette previews use v0.23 colour values and are not interface screenshots; see the demo above for the current interface.</sub>

### Install

Search for **`dsh-bloom-theme`** in DeepSeek Harness **Plugins**, install it, and restart DSH when prompted.

With the **official DSH Web CLI**, install into the `web` profile, then start that profile:

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

If DSH Web is already running, restart it as prompted after installation. Each profile manages its own plugins; use the same name in both commands for a custom profile. For an isolated trial, first run `export DSH_HOME="$(mktemp -d)"` in the same terminal, then run the two commands above.

### Make it yours

- Open **Settings → Bloom** to adjust glass materials, light and dark backgrounds, and motion. **About Bloom** shows the loaded version.
- Once inside a conversation, use the theme button in the top bar to change the palette and light/dark mode.
- **The candidate fix in this worktree** also adds **Settings → Bloom → Palette**, so blank conversations have a palette selector. This addition is not released yet; the npm command above installs the official release.

For local development and candidate-package validation, follow [Contributing](CONTRIBUTING.md) and [Bloom Web validation](skills/bloom-web-ui/SKILL.md). Use an isolated test profile to check candidate behaviour.

Like Bloom? [Leave a ⭐ Star](https://github.com/webkubor/dsh-bloom-theme) so more people find it, and share your palette.

<sub>Demo recorded in a pre-release DSH Web build with a redacted example session; the panel still shows v0.26.0 while the new features are demonstrated. Screenshot and recording depend on host support; if the desktop picker cannot open, use your system capture tools.</sub>

[Issues](https://github.com/webkubor/dsh-bloom-theme/issues) · [Troubleshooting](docs/troubleshooting.en.md) · [Changelog](CHANGELOG.md) · [MIT License](LICENSE) · Palette origins: [typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme)

Anonymous button counts go directly to Core with the project name, a random event ID, the event name, and the interface language. No version, conversation content or user identity is sent. Disable counts in the theme panel; browser DNT and GPC preferences are also respected.
