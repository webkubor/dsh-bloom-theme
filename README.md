<h1 align="center">Bloom for DSH</h1>

<p align="center"><strong>简体中文</strong> / <a href="README.en.md">English</a></p>

<p align="center">给 DeepSeek Harness 换一套耐看、有生命力的中国风玻璃皮肤：15 套国风莫兰迪配色、深浅双体系六大氛围（星空 / 代码矩阵 / 满城烟火 / 浅色光影）、四季边框微景、十二时辰罗盘与 24 节气传统节日彩蛋。</p>

<p align="center">
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/v/dsh-bloom-theme?style=flat&color=A873C4&logo=npm" alt="npm" /></a>
  <a href="https://www.npmjs.com/package/dsh-bloom-theme"><img src="https://img.shields.io/npm/dm/dsh-bloom-theme?style=flat&color=92a8b3" alt="每月下载量" /></a>
  <a href="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml?query=branch%3Amain"><img src="https://github.com/webkubor/dsh-bloom-theme/actions/workflows/ci.yml/badge.svg?branch=main" alt="main 分支 CI 状态" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/webkubor/dsh-bloom-theme?style=flat&color=5fa8b2" alt="MIT License" /></a>
</p>

<p align="center">
  <strong><a href="#安装">安装</a></strong> · <a href="#特色亮点一览">特色亮点</a> · <a href="#看看颜色">15 套配色</a> · <a href="#开始搭配">快速上手</a> · <a href="docs/SPECS.md">SPECS</a>
</p>

![Bloom 0.37.0 四季打字粒子与发送抖落演示：局部脏区清绘、真实发送抖落](https://raw.githubusercontent.com/webkubor/dsh-bloom-theme/main/assets/showcase/v0.37.0/bloom-demo-v0.37.0.gif)

## 为什么选择 Bloom？

DSH 默认界面偏素、长对话看久了容易累；市面上很多主题要么只换个底色，要么满屏特效糊住正文。Bloom 只做纯粹的皮肤视觉——**好看、耐看、零打扰、零遥测、零运行时依赖**：

| 15 套国风配色 · 明暗双轨 | ≥ 4.5:1 对比度 | 0 依赖 · 0 遥测 |
| :-- | :-- | :-- |
| 黛蓝、朱砂、桃夭、天青、竹青……每套自带诗词出处，明暗各有一套色板 | 15 套 × 明暗共 30 组主色与底色全部通过 WCAG AA 4.5:1 校验 | 纯前端无运行时依赖，无任何匿名统计与外发埋点 |

## 特色亮点一览

### 1. 深浅双体系 · 六大背景氛围
深色与浅色各记各的偏好，切换明暗自动切到对应体系，互不串台：
- **暗色三大夜空体系**：
  - **漫天星辰**：随主题色染色的星空光点与流星雨，支持独立调节流星**颜色（纯色 / 彩色）**、**密度（无 / 稀疏 / 标准 / 密集）**与**速度（慢 / 标准 / 快）**。
  - **代码矩阵**：按当前莫兰迪色板采样的 2D ASCII 等宽字符底纹，点击空白背景激发二维波动方程色散水波纹（自动避让按钮与气泡，静止零 `rAF` 占用）。
  - **满城烟火**：夜空绽放**菊花、垂柳、双环**等大小不一、边落边变色的烟花，点击空白夜空可随时放一发；优先落在画面两侧与上部夜空，不抢正文视线，切走或隐藏立刻停帧释放显存。
- **浅色三大光影体系**：
  - **斜光流转**（默认）/ **水彩晕染** / **清透留白**，另均支持一键选「不显示」。

### 2. 四季边框微景 + 十二时辰国风罗盘
绝不全屏乱飘挡字——所有季节微景**只锚定在输入框与弹出菜单上沿**，让界面随现实时间自然流转：
- **春**：整排摇曳青草坪、左右舒展的枝繁叶茂花枝、各色小野花与轻落花瓣。
- **夏**：层叠青荷叶（带叶脉与露珠）、盛开粉荷与含苞嫩荷、水波微漪与漂浮流萤。
- **秋**：朱砂枫叶与金黄银杏叶局部轻落，在输入框上沿慢慢叠起一层落叶。
- **冬**：大小远近不一的雪花飘满整个窗口，落到输入框上慢慢积起来，发送消息时触发真实抖落；配星空时星星调淡、流星偶尔一颗。
- **右下角十二时辰罗盘**：按当地时间走针，写出当前时辰和当天的节日、节气或季节。四季微景怎么选都不影响它。快捷面板和设置页各有「显示 / 隐藏」开关；右侧放不下时会暂时收起，并在面板里说明原因。

### 3. 岁时节令彩蛋（24 节气 + 传统节日）
默认在节日当天自动出现，也可以在「节日效果」里指定一个节日一直显示，或者关掉。它和「四季微景」各管各的：
- **二十四节气**：立春、清明、夏至、秋分、冬至等 24 天，右下角罗盘自动亮出当日节气印记。
- **传统节日框沿彩蛋**：
  - **元旦 / 除夕 / 春节**：一串鞭炮盘在侧栏边沿上半截，平时压暗、鼠标移上去变亮，**点一下就从下往上炸开**，炸完自己长回来；输入框右上角挂两盏灯笼。四季、节日、背景一层层叠加：冬天过节时雪照下、框上照积，灯笼顶也落雪，背后还能放烟花。
  - **元宵**：侧栏边沿挂两盏灯笼，框沿升起暖琥珀孔明灯。
  - **端午**：苍翠粽叶与碧波涟漪。
  - **七夕**：星尘鹊桥弧光与微星。
  - **中秋**：暖金满月 + 左侧金桂花枝。
  - **清明 / 重阳**：框沿一弯青枝。

### 4. 质感、动效与克制细节
- **三档玻璃 + 可调模糊**：液态玻璃（默认）/ 磨砂玻璃 / 毛玻璃 / 关闭玻璃，配 `8px–36px` 模糊强度滑块；支持系统降低透明度、高对比与强制颜色无障碍自动降级。
- **四季联动打字粒子 & 抛物线深浅转场**：打字时输入框上沿亮起微光天际线并弹出随季节变色的粒子，发送时轻柔抖落；切换明暗支持抛物线液态玻璃波脊转场（遵循 `prefers-reduced-motion`）。
- **只做皮肤，不抢宿主配置**：不重复做字号/行高之类 DSH 自身排版项；设置页采用 5 列 15 色卡网格与分组卡片布局，按明暗与前置开关动态显隐（浅色不显示「暗色字色」，关闭玻璃隐藏模糊滑块，停用动效隐藏省电策略），支持定时自动换色与暗色柔和字色。

## 看看颜色

| 浅色配色 | 深色配色 |
| :-- | :-- |
| ![浅色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-light.png) | ![深色配色对比示意](https://img.webkubor.online/projects/dsh-bloom-theme/v0.23.0/palettes-dark.png) |

<sub>15 套配色：黛蓝、朱砂、桃夭、天青、竹青、赭石、青金、琥珀、落霞、青莲、草色、橙黄、银红、粉霞、轻黄。</sub>

## 安装

在 DeepSeek Harness 的「插件」里搜索 **`dsh-bloom-theme`** 并安装，按提示重启 DSH。

使用 **DSH Web 官方 CLI** 时，在终端安装到 `web` profile，再启动该 profile：

```bash
dsh plugin --profile web add dsh-bloom-theme
dsh --profile web
```

如果 DSH Web 已在运行，安装后按提示重启。每个 profile 单独管理插件；换成自建 profile 时，两条命令中的名字应保持一致。若想独立试用，可先在同一终端执行 `export DSH_HOME="$(mktemp -d)"`，再运行以上两条命令。

## 开始搭配

- 打开「**设置 → Bloom**」，通过 15 套色卡网格、玻璃质感、浅/深色背景氛围、四季微景与动效开关自由搭配。
- 进入会话后，点顶栏主题按钮可随时切换配色、深浅模式、四季微景、节日效果、背景和时辰钟。
- 完整架构边界、配置矩阵与性能门禁见 [docs/SPECS.md](docs/SPECS.md)；本地开发与验收见 [贡献指南](CONTRIBUTING.md) 和 [Bloom Web 验收](skills/bloom-web-ui/SKILL.md)。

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

[问题反馈](https://github.com/webkubor/dsh-bloom-theme/issues) · [排障指南](docs/troubleshooting.md) · [更新记录](CHANGELOG.md) · [规格说明](docs/SPECS.md) · [MIT License](LICENSE) · 配色灵感：[typora-Bloom-theme](https://github.com/webkubor/typora-Bloom-theme) · 深色交互与玻璃边缘参考：[obsidian-prism](https://github.com/RMvdesi/obsidian-prism)

DSH 社区目录：[Awesome DSH Plugin](https://awesome-dsh-plugin.com) · [DSH Hub](https://dshhub.dev/plugins/dsh-bloom-theme)

[![Powered by Alma](https://alma.now/badge.svg)](https://alma.now)
