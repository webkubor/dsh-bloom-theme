<h1 align="center">Bloom for DSH</h1>

<p align="center"><strong>简体中文</strong> / <a href="README.en.md">English</a></p>

<p align="center">给 DeepSeek Harness 换一套耐看的中国风玻璃主题皮肤：15 套莫兰迪配色、三种玻璃质感、随主题变化的背景。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=flat&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=flat&color=92a8b3" alt="每月下载量" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml/badge.svg?branch=main" alt="main 分支 CI 状态" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=flat&color=5fa8b2" alt="MIT License" /></a>
</p>

<p align="center">
  <strong><a href="#安装">安装</a></strong> · <a href="#开始搭配">快速上手</a> · <a href="LICENSE">MIT License</a>
</p>

![Bloom 0.37.0 四季打字粒子与发送抖落演示：局部脏区清绘、真实发送抖落](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.37.0/bloom-demo-v0.37.0.gif)

## 为什么选择 Bloom？

| 15 套配色 · 明暗双模式 | ≥ 4.5:1 | 0 个运行时依赖 |
| :-- | :-- | :-- |
| 朱砂、青莲、雾蓝……低饱和中国风配色，明暗各有一套 | 15 套配色的明暗主色与底色，共 30 组对比度均 ≥ 4.5:1 | 无额外运行时依赖，顶栏一键切换 |

- **颜色既耐看，也清楚。** 用 OKLCH 调色，把文字和按钮的可读颜色与大面积氛围色分开；换色时，面板、输入区和背景一起变化。
- **玻璃和背景，自由搭配。** 液态、磨砂、毛玻璃三种材质；浅色水彩与深色背景分别记忆。夜晚打开「漫天星辰」，星辉与流星跟随主题色变化。
- **细节不打扰工作。** 输入和思考时有轻柔的主题色动效；系统启用减少动态效果时，支持相应的静态处理。

## 交互细节与效果说明

- **深色背景互斥切换（漫天星辰 / 代码矩阵 / 不显示）**：「漫天星辰」保留星空光点与流星；「代码矩阵」铺开按当前主题色系采样的 2D ASCII 等宽字符底纹，点击空白背景可激发二维波动方程色散水波纹（自动避让按钮/气泡等前景控件，静止零 `rAF` 占用）。
- **打字星辉与上沿流光**：在输入框键入时，沿输入框上沿弹出星辉粒子并点亮微光天际线，停手或失焦后随动画自动销毁。
- **开始页 Home Studio 工作台**：空白会话页展示本机已保存会话数、对话轮次、Token 总量、缓存命中率、最常用模型与 140 天活跃热力图，支持「概览 / 模型 / 模型配额」切换及按项目、时间筛选，进入对话自动隐藏。
- **季节 × 时段玻璃边缘（冬日凝霜）**：顶栏外观下拉菜单与输入框边缘随季节和昼夜变化光影；春天边上凝着露珠，夏天阳光折出一小段彩光，秋天琥珀色的光从一侧渗进来，冬天凝出霜边与冰晶。默认跟随当前季节，也可在右上角外观面板固定某一季或关掉（关闭玻璃、高对比或减透明模式自动退避）。面板的季节标签同时写着当下时辰（如「冬凝 · 亥时」），悬停可看古称与对应钟点。
- **浅色方案公开征集**：设置页底部提供浅色主题建议入口，欢迎推荐配色或附截图提 Feature。

## 看看颜色

| 浅色配色 | 深色配色 |
| :-- | :-- |
| ![浅色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![深色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>色板来自 v0.23 的真实色值，是配色示意而非界面截图；本版实际界面见上方演示。</sub>

## 安装

在 DeepSeek Harness 的「插件」里搜索 **`dsh-bloom-theme`** 并安装，按提示重启 DSH。

使用 **DSH Web 官方 CLI** 时，在终端安装到 `web` profile，再启动该 profile：

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

如果 DSH Web 已在运行，安装后按提示重启。每个 profile 单独管理插件；换成自建 profile 时，两条命令中的名字应保持一致。若想独立试用，可先在同一终端执行 `export DSH_HOME="$(mktemp -d)"`，再运行以上两条命令。

## 开始搭配

- 打开「**设置 → Bloom**」，调整配色、玻璃材质、浅深色背景与动效；「关于 Bloom」显示当前加载的版本。
- 进入会话后，点顶栏的主题按钮切换配色与明暗模式。空白会话没有顶栏按钮时，用「**设置 → Bloom → 配色**」换色。

本地开发与候选包验收见 [贡献指南](CONTRIBUTING.md) 和 [Bloom Web 验收](skills/bloom-web-ui/SKILL.md)；使用独立测试 profile 核对候选行为。

## 作者的其他工具

Bloom 会一直免费。更多作品见 [webkubor.online](https://webkubor.online)：

<table>
  <tr>
    <td align="center" width="25%">
      <a href="https://social-hub.webkubor.online">
        <img src="https://webkubor.online/logos/socialhub.svg" width="40" height="40" alt="Social Hub" /><br />
        <strong>Social Hub</strong>
      </a><br />
      <sub>多平台社交账号本地管理</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://skillhub.webkubor.online">
        <img src="https://skillhub.webkubor.online/apple-touch-icon.png" width="40" height="40" alt="SkillHub" /><br />
        <strong>SkillHub</strong>
      </a><br />
      <sub>AI 助手 Skill 盘点与冲突检测</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://wicket.webkubor.online">
        <img src="https://wicket.webkubor.online/apple-touch-icon.png" width="40" height="40" alt="Wicket" /><br />
        <strong>Wicket</strong>
      </a><br />
      <sub>Mac 本地邮箱与 Agent 授权门禁</sub>
    </td>
    <td align="center" width="25%">
      <a href="https://ky.webkubor.online">
        <img src="https://ky.webkubor.online/assets/ky-logo.png" width="40" height="40" alt="KyVault" /><br />
        <strong>KyVault</strong>
      </a><br />
      <sub>本地密码库与安全密钥调用</sub>
    </td>
  </tr>
</table>

喜欢 Bloom？[点一颗 ⭐ Star](https://github.com/webkubor/dsh-bloom-theme) 让更多人看到它，也欢迎分享你的配色。

<sub>演示录自 DSH Web 的发行前功能构建，录制时面板仍显示 v0.26.0；使用脱敏示例会话。截图和录屏功能依宿主支持；当前桌面端若无法打开选择器，请使用系统截图或录屏工具。</sub>

[问题反馈](https://github.com/webkubor/dsh-bloom-theme/issues) · [排障指南](docs/troubleshooting.md) · [更新记录](CHANGELOG.md) · [MIT License](LICENSE) · 配色灵感：[typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme) · 深色交互与玻璃边缘参考：[obsidian-prism](https://github.com/RMvdesi/obsidian-prism)

DSH 社区目录：[Awesome DSH Plugin](https://awesome-dsh-plugin.com) · [DSH Hub](https://dshhub.dev/plugins/dsh-bloom-theme)

匿名按钮统计直接发送至 Core，载荷为项目名、随机事件 ID、事件名和界面语言；不发送版本、对话内容或用户标识。可在主题面板关闭统计，并遵守浏览器 DNT 与 GPC 设置。
