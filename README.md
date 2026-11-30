<p align="center">
  <img src="https://img.webkubor.online/projects/dsh-bloom-theme/bloom-banner-v0.27.0.png" alt="Bloom for DSH" width="100%" />
</p>

<h1 align="center">🌊 Bloom for DSH</h1>

<p align="center"><strong>给 DeepSeek Harness 换一套耐看的中国风玻璃主题皮肤。</strong><br/>15 套莫兰迪配色 · 三种玻璃质感 · 随主题变化的背景</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=for-the-badge&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=for-the-badge&color=92a8b3" alt="每月下载量" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme"><img src="https://img.shields.io/github/stars/webkubor/dsh-bloom-theme?style=for-the-badge&color=e1af78" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=for-the-badge&color=5fa8b2" alt="MIT License" />
  <a href="https://awesome-dsh-plugin.com"><img src="https://awesome-dsh-plugin.com/badge.svg" alt="Awesome DSH Plugin 社区收录" /></a>
  <a href="https://dshhub.dev/plugins/dsh-bloom-theme"><img src="https://dshhub.dev/badge/dsh-bloom-theme.svg" alt="DSH Hub 社区收录" /></a>
  <img src="https://img.shields.io/badge/WCAG-AA-6a9955?style=for-the-badge" alt="主题主色与背景配色对达到 WCAG AA" />
  <img src="https://img.shields.io/badge/dependencies-0-92a8b3?style=for-the-badge" alt="零运行时依赖" />
</p>

<p align="center"><a href="README.en.md">English</a> · <a href="https://github.com/webkubor/dsh-bloom-theme">⭐ 喜欢就点个 Star</a></p>

<!-- demo-video -->

https://github.com/user-attachments/assets/1aa807f5-e65d-4e9f-aef4-d46b71a04a62

[观看 Bloom 0.30.0 的 DSH Web 实机演示](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.30.0/bloom-demo-v0.30.0.mp4)

![Bloom 0.30.0 的材质、背景和动效设置](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.30.0/bloom-preview-v0.30.0.png)

### 为什么选择 Bloom？

| 15 套配色 · 明暗双模式 | ≥ 4.5:1 | 0 个运行时依赖 |
| :-- | :-- | :-- |
| 朱砂、青莲、雾蓝……低饱和中国风配色，明暗各有一套 | 15 套配色的明暗主色与底色，共 30 组对比度均 ≥ 4.5:1 | 无额外运行时依赖，顶栏一键切换 |

- **颜色既耐看，也清楚。** 用 OKLCH 调色，把文字和按钮的可读颜色与大面积氛围色分开；换色时，面板、输入区和背景一起变化。
- **玻璃和背景，自由搭配。** 液态、磨砂、毛玻璃三种材质；浅色水彩与深色背景分别记忆。夜晚打开「漫天星辰」，星辉与流星跟随主题色变化。
- **细节不打扰工作。** 输入和思考时有轻柔的主题色动效；系统启用减少动态效果时，支持相应的静态处理。

### 看看颜色

| 浅色配色 | 深色配色 |
| :-- | :-- |
| ![浅色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![深色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>色板来自 v0.23 的真实色值，是配色示意而非界面截图；本版实际界面见上方演示。</sub>

### 安装

在 DeepSeek Harness 的「插件」里搜索 **`dsh-bloom-theme`** 并安装，按提示重启 DSH。

使用 **DSH Web 官方 CLI** 时，在终端安装到 `web` profile，再启动该 profile：

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

如果 DSH Web 已在运行，安装后按提示重启。每个 profile 单独管理插件；换成自建 profile 时，两条命令中的名字应保持一致。若想独立试用，可先在同一终端执行 `export DSH_HOME="$(mktemp -d)"`，再运行以上两条命令。

### 开始搭配

- 打开「**设置 → Bloom**」，调整玻璃材质、浅深色背景与动效；「关于 Bloom」显示当前加载的版本。
- 进入会话后，点顶栏的主题按钮切换配色与明暗模式。
- **当前工作区的候选修复**还在「**设置 → Bloom → 配色**」新增选择器，让空白会话也有换色入口。此项尚未发布；以上 npm 安装命令获取的是正式版。

本地开发与候选包验收见 [贡献指南](CONTRIBUTING.md) 和 [Bloom Web 验收](skills/bloom-web-ui/SKILL.md)；使用独立测试 profile 核对候选行为。

喜欢 Bloom？[点一颗 ⭐ Star](https://github.com/webkubor/dsh-bloom-theme) 让更多人看到它，也欢迎分享你的配色。

<sub>演示录自 DSH Web 的发行前功能构建，录制时面板仍显示 v0.26.0；使用脱敏示例会话。截图和录屏功能依宿主支持；当前桌面端若无法打开选择器，请使用系统截图或录屏工具。</sub>

[问题反馈](https://github.com/webkubor/dsh-bloom-theme/issues) · [排障指南](docs/troubleshooting.md) · [更新记录](CHANGELOG.md) · [MIT License](LICENSE) · 配色灵感：[typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme)

匿名按钮统计直接发送至 Core，载荷为项目名、随机事件 ID、事件名和界面语言；不发送版本、对话内容或用户标识。可在主题面板关闭统计，并遵守浏览器 DNT 与 GPC 设置。
