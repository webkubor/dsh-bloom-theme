# Changelog

本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

<!-- 注：这里曾有一段手写的 0.6.1 条目。0.6.1 从未真实发布过（无 tag / 无 Release /
     npm 上也没有），那个 compare/v0.6.0...v0.6.1 链接是死链；段落里的改动
     （模型选择器背景、下拉 z-index、DSH 升级检查、下载 PNG 玻璃化）已由
     release-please 从 commit 重新收集进 0.7.0。

     该段落还有一条结论是错的：「设置面板逐字竖排应去官方提 issue 让官方修」——
     实测证明那个 bug 是 Bloom 自己给侧栏加的 backdrop-filter 造成的，DSH 原生
     设置面板本来就是 800×800 居中 modal。详见 DEV_NOTES 2026-08-24。

     今后 CHANGELOG 只由 release-please 生成，不再手写（见 CONTRIBUTING 发版流程）。 -->

## [0.38.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.37.0...v0.38.0) (2027-01-02)


### ✨ 新增特性

* 冬天满屏飘雪，时钟挪到右下角，鞭炮只盘侧栏上半截 ([1216b31](https://github.com/webkubor/dsh-bloom-theme/commit/1216b310ca20275728b869497b3bb95dac152154))
* 四季点缀收窄为输入框与弹出面板局部边框装饰并补夏日荷风微景 ([adec4a8](https://github.com/webkubor/dsh-bloom-theme/commit/adec4a8a82dbaaca86d3934dd6cef518af3fd295))
* 增强元旦红灯笼鞭炮串、夜空烟花与春季落花，并在快捷面板加入背景氛围切换 ([8b7cee6](https://github.com/webkubor/dsh-bloom-theme/commit/8b7cee67a8cde0cbe772f802460b06ac6fbb8dd9))
* 夜空烟花升级大中小三档尺寸、紫粉橙红金双段色变与多发齐射密度 ([7059243](https://github.com/webkubor/dsh-bloom-theme/commit/7059243aa0f4cd101145169d8d6d56b036aa4bd7))
* 新增 24 节气与传统节日岁时彩蛋并重写中英文 README 展示全部特色亮点 ([0863f37](https://github.com/webkubor/dsh-bloom-theme/commit/0863f374de51cbcd4f64f1bdaf5732412e0416b7))
* 新增右侧十二时辰中国风罗盘时钟与四季飘落积攒装饰 ([b68102a](https://github.com/webkubor/dsh-bloom-theme/commit/b68102a4041364f545f521e1355f2c73a69577c1))
* 新增暗色满城烟火氛围、收口皮肤设置项并重做春夏边框微景 ([778dec3](https://github.com/webkubor/dsh-bloom-theme/commit/778dec3c33996979ae5a5f7a23cced754754c98b))
* 节日效果和时辰钟单独可调，侧栏挂上可点燃的鞭炮，时钟只认当地时间 ([6e4110e](https://github.com/webkubor/dsh-bloom-theme/commit/6e4110eab83bd04bb4230b8450dd594cf33a7eb6))
* 节日效果改成开关，冬天飘雪收回输入框范围 ([59dd7ce](https://github.com/webkubor/dsh-bloom-theme/commit/59dd7ceee630e3be7bbb351cc4e9f4ab5afabf45))
* 鞭炮重画成整串盘在侧栏上，四季、节日、背景三层可以叠加 ([40ccd24](https://github.com/webkubor/dsh-bloom-theme/commit/40ccd249247ece1882222fb7b7f93a322bf9e25f))


### 🐛 缺陷修复

* **sidebar:** keep desktop overlays above the conversation composer ([#218](https://github.com/webkubor/dsh-bloom-theme/issues/218)) ([838539d](https://github.com/webkubor/dsh-bloom-theme/commit/838539d93215fb9c5d154e53b08352bc6ff53ba5))
* 不再给宿主元素写死层级，顶栏和侧栏里的弹窗、提示不会再被盖住 ([#220](https://github.com/webkubor/dsh-bloom-theme/issues/220)) ([e2ff881](https://github.com/webkubor/dsh-bloom-theme/commit/e2ff881ad64e08df9f85043b29de10bb5ee96a35))
* 修复实机 UI 审查发现的时辰表英文漏同步、右侧碰撞与节日星芒压住工具栏问题 ([26dc2f9](https://github.com/webkubor/dsh-bloom-theme/commit/26dc2f9c79d0cc3eb17451f1cb4ff7658c4c8a1c))
* 修复时辰表反复全页查找输入框，并修绿 main 的浏览器回归 ([#219](https://github.com/webkubor/dsh-bloom-theme/issues/219)) ([0e78c6f](https://github.com/webkubor/dsh-bloom-theme/commit/0e78c6f78ec97fb361a7ddea0fa9945b0387eb5d))
* 关掉动效后，输入框四季飘落会立即停下 ([fb31306](https://github.com/webkubor/dsh-bloom-theme/commit/fb31306ad3c4d2b0ce6724a6c75b1a15bae5cbba))
* 刚打开页面时烟花画在小画布上，几乎看不见 ([2da54ab](https://github.com/webkubor/dsh-bloom-theme/commit/2da54ab744c4c1266614f84507eb51130cdceee0))
* 刚打开页面时飘雪被压在应用底下 ([ed30e06](https://github.com/webkubor/dsh-bloom-theme/commit/ed30e0665e51e5a3baa7d2bd847cadc6c9eafd2e))
* 去除输入框内层编辑区直角焦点框并重录演示动图 ([07c4543](https://github.com/webkubor/dsh-bloom-theme/commit/07c4543e9f5f98bfc7345ab76d0b8e90940c3ec8))
* 失焦或关闭动效时暂停烟花并恢复鞭炮静态状态 ([#221](https://github.com/webkubor/dsh-bloom-theme/issues/221)) ([dc86d1c](https://github.com/webkubor/dsh-bloom-theme/commit/dc86d1c15b815dfa6973b64a9ed4d693afca67d9))
* 提升时辰表浅色与暗色模式下的对比度与字号，修复浅色表盘内圈发灰 ([3907401](https://github.com/webkubor/dsh-bloom-theme/commit/39074013d231e38f4178e0ab35bae55bd5af128f))
* 放慢夜空烟花节奏并收轻透明度与颗粒，拉大舒展范围减少视觉干扰 ([5535c40](https://github.com/webkubor/dsh-bloom-theme/commit/5535c407295346433c338e72eb21eb001f48e929))
* 补齐关闭玻璃英文翻译并微调色卡内边距避免 Osmanthus 截断 ([bb751e7](https://github.com/webkubor/dsh-bloom-theme/commit/bb751e7fffcd4cff355eb01cda250478af17e97d))
* 补齐浅色模式萤火虫对比度并在 check.mjs 增加时辰表与季节微景双色覆盖门禁 ([98c370d](https://github.com/webkubor/dsh-bloom-theme/commit/98c370db7f5f40d12409bd05fb68f2d4855b0ad0))
* 设置页节日下拉框不再截断文字 ([4e7fe1e](https://github.com/webkubor/dsh-bloom-theme/commit/4e7fe1e4637d9a0ba7792c9cf2f9dcd06ad6d646))
* 输入框季节边框与微景改用 watchAnchorMove 跟踪位移，修复侧栏切换后水平错位 ([a5b42a5](https://github.com/webkubor/dsh-bloom-theme/commit/a5b42a554acd31e16bdbe178ce3b41d3535f49dd))
* 重做夜空烟花为柔光丝滑拖尾并保留星空底图与中心渐隐避让，不再压住正文与侧栏 ([742b065](https://github.com/webkubor/dsh-bloom-theme/commit/742b0658c9d34aab78bb7edfdec61e921100b5b7))

## [0.37.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.36.2...v0.37.0) (2026-12-31)


### ✨ 新增特性

* 打字粒子联动四季与发送抖落，补齐失焦暂停和流式降频 ([33e23ca](https://github.com/webkubor/dsh-bloom-theme/commit/33e23ca20b2b35b1feca91be6f288d019f623c40))


### 🐛 缺陷修复

* 收紧发送抖落为 sending 信号并修复节流残留粒子数 ([4932f49](https://github.com/webkubor/dsh-bloom-theme/commit/4932f4931a83ddb3da093a3fb74846efb60750e4))
* 缩小打字粒子画布清绘范围并改用真实发送信号触发抖落 ([ee161d0](https://github.com/webkubor/dsh-bloom-theme/commit/ee161d0179c5c24c3351305128012bbffb4921dd))

## [0.36.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.36.1...v0.36.2) (2026-12-31)


### 🐛 缺陷修复

* 消除空白会话打字触发的整页样式重算 ([#212](https://github.com/webkubor/dsh-bloom-theme/issues/212)) ([79045e9](https://github.com/webkubor/dsh-bloom-theme/commit/79045e95f9e9b5cdff98a7b42db8f6c40a47b4d2))

## [0.36.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.36.0...v0.36.1) (2026-12-29)


### 🚀 体验与性能优化

* 降低水波纹、滚动、点击响应与玻璃渲染开销 ([#206](https://github.com/webkubor/dsh-bloom-theme/issues/206)) ([22a9927](https://github.com/webkubor/dsh-bloom-theme/commit/22a99274b0d5c7637311e5e7578175b11fae2973))

## [0.36.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.35.3...v0.36.0) (2026-12-26)


### ✨ 新增特性

* **season:** 季节标签改用十二时辰 ([4328587](https://github.com/webkubor/dsh-bloom-theme/commit/4328587f8917fa68ea006792aadca8d0ed26638b))
* **season:** 季节边框补齐春夏秋冬，可在右上角面板切换 ([4328587](https://github.com/webkubor/dsh-bloom-theme/commit/4328587f8917fa68ea006792aadca8d0ed26638b))


### 🐛 缺陷修复

* **starfield:** 降低深色星空静止时的占用 ([4328587](https://github.com/webkubor/dsh-bloom-theme/commit/4328587f8917fa68ea006792aadca8d0ed26638b))
* **switcher:** 右上角面板底部重新排版，更清爽 ([#203](https://github.com/webkubor/dsh-bloom-theme/issues/203)) ([fc0eff7](https://github.com/webkubor/dsh-bloom-theme/commit/fc0eff74ceaa07ef8fa46f936068caa906ad62dc))
* **table:** 修复聊天表格左侧文字被裁 ([4328587](https://github.com/webkubor/dsh-bloom-theme/commit/4328587f8917fa68ea006792aadca8d0ed26638b))

## [0.35.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.35.2...v0.35.3) (2026-12-25)


### 🐛 缺陷修复

* **switcher:** 设置面板「本版更新」恢复显示更新说明，并修正英文界面漏译与截断 ([#197](https://github.com/webkubor/dsh-bloom-theme/issues/197)) ([62a2a62](https://github.com/webkubor/dsh-bloom-theme/commit/62a2a629beae0cb4fffa4026e818db1360109f3e))

## [0.35.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.35.1...v0.35.2) (2026-12-25)


### 🐛 缺陷修复

* **surfaces:** 修复浮动玻璃顶栏被聊天区盖住、按钮点不到 ([#193](https://github.com/webkubor/dsh-bloom-theme/issues/193)) ([6ae8f5c](https://github.com/webkubor/dsh-bloom-theme/commit/6ae8f5c6a47a3031bb6a8a5d5cd5ba1588ed108e))

## [0.35.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.35.0...v0.35.1) (2026-12-24)


### 🚀 体验与性能优化

* **starlight:** 星空改为单画布绘制，流星辉光只栅格化一次 ([#191](https://github.com/webkubor/dsh-bloom-theme/issues/191)) ([8db235e](https://github.com/webkubor/dsh-bloom-theme/commit/8db235e3f1afaaff6971f0250adb70f51caa03f7))

## [0.35.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.34.0...v0.35.0) (2026-12-24)


### ✨ 新增特性

* **meteor:** 流星密度新增「不显示」档，可彻底关闭流星 ([bd3cf07](https://github.com/webkubor/dsh-bloom-theme/commit/bd3cf07d84bbc46bf374a856627949be9834804a)), refs [#186](https://github.com/webkubor/dsh-bloom-theme/issues/186)

## [0.34.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.33.0...v0.34.0) (2026-12-17)

> **一句话摘要**：新增抛物线 WebGL 液态玻璃明暗切换动效与多项细粒度外观/省电开关，修复应用内「立即更新」失败问题，并将首页统计热力图迁出以保持皮肤轻量边界。

### ✨ 新增特性

* **明暗切换液态玻璃波脊动效**：切换深浅色时启用两段式蓄力与抛物线 WebGL 液态玻璃折射波脊（深色玫瑰紫珀 / 浅色天青蓝晶），不支持 WebGL 时自动平滑退化为羽化遮罩过渡（[06ef9e5](https://github.com/webkubor/dsh-bloom-theme/commit/06ef9e59f5f6cadba9f6d3a713a0bf4728ce0437)）。
* **细粒度外观与省电开关**：在「设置 › Bloom」新增毛玻璃模糊强度滑块、字号缩放、行高调节、暗色柔和字色（#183）、季节霜凝边框开关（#174 / #172）、边缘光晕特效开关（#180 / #172）、仅插电启用动效省电策略（#179）及自动检查更新开关（#175）（[4338363](https://github.com/webkubor/dsh-bloom-theme/commit/4338363820e0a571e7eb31a6f4f20bec06d2901b)、[ff0743c](https://github.com/webkubor/dsh-bloom-theme/commit/ff0743c3fb43c5b5122e8b24f9717d89c6b496c7)）。
* **模型选择弹窗皮肤化**：模型列表表面与搜索框接入官方主题变量，压平暖暗色下多余的白色内高光带（[34f6cb1](https://github.com/webkubor/dsh-bloom-theme/commit/34f6cb1c8ec6a1236ee895cf4afc74816fc96ed8)）。

### 🚀 体验与性能优化

* **明暗过渡改为 GPU 合成**：以 View Transition 与硬件羽化遮罩替代逐帧重写样式，过渡更跟手（[be38be8](https://github.com/webkubor/dsh-bloom-theme/commit/be38be8f21834dbff230627909f5bf38f4677ea7)、[9c5c622](https://github.com/webkubor/dsh-bloom-theme/commit/9c5c6220fb329bbf938b1ba96dafbc0720d32242)）。
* **浅色云母层次增强**：优化浅色模式玻璃层次与可读性（[4338363](https://github.com/webkubor/dsh-bloom-theme/commit/4338363820e0a571e7eb31a6f4f20bec06d2901b)）。

### 🐛 缺陷修复

* **修复应用内「立即更新」必败**：为 `pluginManager.updateBundle` 补齐必需的第 3 个参数 `{}`（#176，[ff0743c](https://github.com/webkubor/dsh-bloom-theme/commit/ff0743c3fb43c5b5122e8b24f9717d89c6b496c7)）。
* **收拢皮肤职责边界**：从主题插件下线新建对话页 Home Studio 活动热力图（#185 / #184），统一归口至 `@dsh-plugins/dsh-llm-hub`（[ff0743c](https://github.com/webkubor/dsh-bloom-theme/commit/ff0743c3fb43c5b5122e8b24f9717d89c6b496c7)）。

### 破坏性变更与迁移

* 无接口破坏性变更（向后兼容）；原开始页活动热力图已迁至 `@dsh-plugins/dsh-llm-hub`。

## [0.33.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.32.1...v0.33.0) (2026-12-09)


### ✨ Features

* **hs:** 热力图支持悬停高亮与浮动提示 ([fc3a654](https://github.com/webkubor/dsh-bloom-theme/commit/fc3a654967f758852da5f2f65e6be02637fcd800))

## [0.32.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.32.0...v0.32.1) (2026-12-08)


### 🚀 Performance

* **fx,ui:** render typing snow motes on canvas, add sidebar edge glow, and merge DOM observers ([f72044d](https://github.com/webkubor/dsh-bloom-theme/commit/f72044d855ce30f192887dcf4380096ff6ff999e))

## [0.32.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.31.0...v0.32.0) (2026-12-08)


### ✨ Features

* add matrix dark ambience preset and fix Home Studio tab click ([80fdee2](https://github.com/webkubor/dsh-bloom-theme/commit/80fdee23e70f7d3281a67c09e275b055cb05a642))
* **detail:** add light-theme community callout in Settings ([7274fcc](https://github.com/webkubor/dsh-bloom-theme/commit/7274fcc7a8ccba509e667c9847cd4324f1f53d64))
* **fx,home:** replace CSS ring with 2D glyph-wave ripple and add Home Studio panel ([4175f15](https://github.com/webkubor/dsh-bloom-theme/commit/4175f155da666ae2326516f1b60bf351ca81f898))
* **fx:** add composer top-edge typing sparks and ambient click ripples ([a2281b0](https://github.com/webkubor/dsh-bloom-theme/commit/a2281b0ab507c50a2d2f8f0d817c26bd0028f784))
* **season:** add winter frost rim to composer and polish switcher menu UI ([eb5386b](https://github.com/webkubor/dsh-bloom-theme/commit/eb5386bca9eabfbf7902ba49c58b350ca1973062))
* **switcher:** add seasonal glass rim and winter frost condensation ([f56df42](https://github.com/webkubor/dsh-bloom-theme/commit/f56df4243f5dacaeba67adb8a011b612207ddf81))


### 📝 Documentation

* **readme:** document dark mode effects and obsidian-prism inspiration ([258e016](https://github.com/webkubor/dsh-bloom-theme/commit/258e0161106c6d7a34d4558ef5801ee120836ebc))


### 🎨 Styling

* tighten Home Studio hero spacing to fit cleanly in 920px viewport ([e5a38a3](https://github.com/webkubor/dsh-bloom-theme/commit/e5a38a3913802dabcecbf9b44809f577c4261fc6))

## [0.31.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.7...v0.31.0) (2026-12-05)


### ✨ Features

* **detail:** 设置页图标选项旁加可见文字（[#155](https://github.com/webkubor/dsh-bloom-theme/issues/155)） ([5ff5c21](https://github.com/webkubor/dsh-bloom-theme/commit/5ff5c211287f5884a583fb61aa3fd2810fd0b6dc))
* **glass:** 新增「关闭玻璃」性能档，补齐动效开关漏掉的常驻动画 ([0c12c0b](https://github.com/webkubor/dsh-bloom-theme/commit/0c12c0bc1b00a729c21f2ec1f6a21ae3c47da507))
* **theme:** 配色色块改为宣纸白文印 ([#165](https://github.com/webkubor/dsh-bloom-theme/issues/165)) ([adbba80](https://github.com/webkubor/dsh-bloom-theme/commit/adbba80ce78183e5555dec9a053bea776fcc2ad2))
* **ui:** 配色色块改双档漆片，输入框光效改 1px 丝绸流光 ([3c9f6a5](https://github.com/webkubor/dsh-bloom-theme/commit/3c9f6a5af26f8005967868e410adcc4f21fd83a3))
* 本地预览构建的版本号带 -preview 标记 ([7e8be00](https://github.com/webkubor/dsh-bloom-theme/commit/7e8be006509592d381e7c507c5fd2454f8625719))


### 🐛 Bug Fixes

* **background:** 浅色输入框区域改不透明底，去掉那层 backdrop-filter ([23b3a77](https://github.com/webkubor/dsh-bloom-theme/commit/23b3a7790d90df20ae5444995a1b7c8b61f3eae6))
* **component:** 代码块改用 overflow: clip，保住复制按钮的 sticky ([578f9c1](https://github.com/webkubor/dsh-bloom-theme/commit/578f9c1abef6b0f7141dce4965dded005a5a6807))


### 📝 Documentation

* 修正 corner 座位注释，标注 lessons.md 那条已过时 ([4a39806](https://github.com/webkubor/dsh-bloom-theme/commit/4a39806528296d6665978685c379ee5d714a204d))


### 🧱 重构

* **theme:** 配色色块加名称，色条取代方块，选中态双重提示 ([d8a0648](https://github.com/webkubor/dsh-bloom-theme/commit/d8a064879d0bbe1db2b3d1b384a3cba99f6ab1c9))
* **theme:** 配色色块改回纯色，去掉圆印与汉字 ([5d60278](https://github.com/webkubor/dsh-bloom-theme/commit/5d60278035f5395feee9e4d10f48f8141493fcc7))

## [0.30.7](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.6...v0.30.7) (2026-12-04)


### 🐛 Bug Fixes

* 修复大面积掉帧（backdrop-filter 位移滤镜 / 根变量写入 / 常驻 rAF） ([#149](https://github.com/webkubor/dsh-bloom-theme/issues/149)) ([ee747d7](https://github.com/webkubor/dsh-bloom-theme/commit/ee747d7fe27382d3687186aaa57914841e117867))

## [0.30.6](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.5...v0.30.6) (2026-12-04)


### 🐛 Bug Fixes

* **mobile:** keep the drawer sidebar above the mask and opaque ([#162](https://github.com/webkubor/dsh-bloom-theme/issues/162)) ([bc87085](https://github.com/webkubor/dsh-bloom-theme/commit/bc87085ec4099e444a3b1f9eb949652c58346921))


### 📝 Documentation

* **readme:** 同步设置页配色入口的已发布状态 ([87717e9](https://github.com/webkubor/dsh-bloom-theme/commit/87717e9fc1c34a9ea966bc6ec1888bbf24f4b44c))

## [0.30.5](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.4...v0.30.5) (2026-12-03)


### 📝 Documentation

* **readme:** 首屏按 readme-gate v2 重排 ([bdc47d4](https://github.com/webkubor/dsh-bloom-theme/commit/bdc47d4bdd3089575e84be45111a668071f4a18b))

## [0.30.4](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.3...v0.30.4) (2026-12-01)


### 📝 Documentation

* 修复 Bloom 双语首页发布门禁 ([#153](https://github.com/webkubor/dsh-bloom-theme/issues/153)) ([cceed3b](https://github.com/webkubor/dsh-bloom-theme/commit/cceed3bf5cf37f02fab896cfe23e365bf5165f6e))

## [0.30.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.2...v0.30.3) (2026-11-30)


### 🚀 Performance

* **ui:** 降低玻璃与动效开销，安静阅读面并新增设置页配色入口 ([#146](https://github.com/webkubor/dsh-bloom-theme/issues/146)) ([2e3f512](https://github.com/webkubor/dsh-bloom-theme/commit/2e3f51268486966df2bb2f6ddc5c9dcded9bd23c))

## [0.30.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.1...v0.30.2) (2026-11-30)


### 🧱 重构

* 让公开仓可独立运行与维护 ([d010c48](https://github.com/webkubor/dsh-bloom-theme/commit/d010c486b38f80b39020c92cc27bb0060b881fce))

## [0.30.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.30.0...v0.30.1) (2026-11-25)


### 🐛 Bug Fixes

* send anonymous panel events directly to Core ([#147](https://github.com/webkubor/dsh-bloom-theme/issues/147)) ([ec41a6b](https://github.com/webkubor/dsh-bloom-theme/commit/ec41a6bf85503723e3d11f06f04f97d81b57fafc))

## [0.30.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.29.0...v0.30.0) (2026-11-23)


### ⚠ BREAKING CHANGES

* 移除 `/bloom stats` 命令与顶栏「💎 统计」胶囊。该功能的展示层 从未真正工作过(始终显示硬编码示例数据),不提供替代品。需要代码统计请用专门的 工具(如 tokei / cloc / scc)。

### ✨ Features

* 「↓ 下载 PNG」按钮玻璃化（#dsh-bloom-stats-pop .dl） ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **a11y:** 变体切换器补完整键盘操作，窄屏隐藏中文名 ([528a908](https://github.com/webkubor/dsh-bloom-theme/commit/528a908bbcc2c75b0085163c42b0b76a6fa34f29))
* **adaptive:** 对齐宿主的全部系统适配，玻璃质感做成用户可调项 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714fead04ac983608e4b3b7e914b6d8d2c41))
* **adaptive:** 打印撤装饰 + 发版 0.24.0 ([47cba5c](https://github.com/webkubor/dsh-bloom-theme/commit/47cba5c56c81a568fba8c3c5d883589ae80a43c3))
* add desktop theme profile switch ([6d51acb](https://github.com/webkubor/dsh-bloom-theme/commit/6d51acbc5ed8f5cc7e698e7c0ccc63cd5c508ffb))
* add optical glass refraction lens ([4fca6f8](https://github.com/webkubor/dsh-bloom-theme/commit/4fca6f8ca73babda1343b81639f8760934c3740b))
* add palette-independent SVG fog masks ([50fee21](https://github.com/webkubor/dsh-bloom-theme/commit/50fee21cd26d27bc767e327063c9429cba0874a9))
* add palette-native reasoning spectrum ([37a75f6](https://github.com/webkubor/dsh-bloom-theme/commit/37a75f64ef17a33f1b05eb58fb5fd4e08dfc0968))
* add privacy-safe feedback diagnostics ([9304a83](https://github.com/webkubor/dsh-bloom-theme/commit/9304a838b3e379f29df1ab9c7669b0d0da895394))
* add single and multicolour meteors ([9b9de2d](https://github.com/webkubor/dsh-bloom-theme/commit/9b9de2d14e19b29bb7de2ec7ba211c347cb604d2))
* add user-initiated screen capture ([68f4a45](https://github.com/webkubor/dsh-bloom-theme/commit/68f4a45673dd6ecea794d1d458c495233eb0209b))
* **ambience:** v0.4.0 氛围层——壁纸 + 磨砂玻璃 + 主题包导入导出 ([3c4a950](https://github.com/webkubor/dsh-bloom-theme/commit/3c4a950703889c032a78776ec0e2a75b66819380))
* Bloom 下拉底部 DSH 升级检查区块 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **check:** 截图脱敏做成闸门，不再靠"记得检查一遍" ([80b6141](https://github.com/webkubor/dsh-bloom-theme/commit/80b61417ca2a7e276d6442814198ccdc2c674122))
* compact footer with feedback, stars and share actions ([486cf56](https://github.com/webkubor/dsh-bloom-theme/commit/486cf565789a96838262ea18b9c36e1e2b1b231d))
* **css:** 去硬边框改光感，侧栏冷光改为向外投 ([279942c](https://github.com/webkubor/dsh-bloom-theme/commit/279942cc0f622933705411943971434023396e38))
* **css:** 输入卡三态 —— 静置呼吸 / 聚焦收紧 / 执行中流光绕边 ([1b05f31](https://github.com/webkubor/dsh-bloom-theme/commit/1b05f316a5d2968ebdde52a6340df6480a38104c))
* **density:** 补齐 10 套变体的质感密度（sidebar 越权撤回） ([40f85e1](https://github.com/webkubor/dsh-bloom-theme/commit/40f85e1d922b49f50904f34cb290bdca529f3910))
* **dist:** 声明 dsh.bundle 并随包分发 cordis.patch.yml ([12ab16c](https://github.com/webkubor/dsh-bloom-theme/commit/12ab16cd6af54c2c58daf5003c6f468b826f3fa1))
* enrich edge starlight in starry sky ([55f6a06](https://github.com/webkubor/dsh-bloom-theme/commit/55f6a0657fc99727459e1e7c4d3888e96232532d))
* **glass:** 三档玻璃做成三种材料，而非一种玻璃的三档强度 ([ac7dafa](https://github.com/webkubor/dsh-bloom-theme/commit/ac7dafa4d1d1e9fb1b2e9f3e2a376894375a189c))
* **i18n:** integrate three-language switching and regression fixes ([#53](https://github.com/webkubor/dsh-bloom-theme/issues/53)) ([768a822](https://github.com/webkubor/dsh-bloom-theme/commit/768a82246359f224dedd9d40c14b4e183c82253e))
* make starry sky fireflies more visible ([54d5e44](https://github.com/webkubor/dsh-bloom-theme/commit/54d5e442d3ec2d0df5d4a794f0d20c924dc15c99))
* **meta:** 补齐插件管理器标题、简介与图标 ([d9dda1f](https://github.com/webkubor/dsh-bloom-theme/commit/d9dda1f7237a10e8b8c148277889782bf2aa8ebe))
* **motion:** 在跑的步骤接管主题色 —— 扫光的颜色从灰换成 Bloom 三色 ([3f493af](https://github.com/webkubor/dsh-bloom-theme/commit/3f493af06e289a8700c0ace6eaeb8eee9d578c82))
* **motion:** 面板入场可重播、版本区块同框滑动、补回弹曲线 ([#81](https://github.com/webkubor/dsh-bloom-theme/issues/81)) ([2a7ebd3](https://github.com/webkubor/dsh-bloom-theme/commit/2a7ebd36baef39a03322e8f4b562a7f9692e1690))
* **palette:** 加薰衣草紫 —— 第 10 套莫兰迪配色 ([3b8f484](https://github.com/webkubor/dsh-bloom-theme/commit/3b8f4847b8915fcecaec93df03856ee3254ea2fa))
* **palette:** 十套配色改中国风命名，右列换成出处诗句 ([8785106](https://github.com/webkubor/dsh-bloom-theme/commit/878510635fb6af5e042f357105a92d05013f4e36))
* **palette:** 新增「草色」嫩绿薄荷与「橙黄」饱和橘两套配色 ([7515869](https://github.com/webkubor/dsh-bloom-theme/commit/751586910b08ca1bdb1b9eaf9cf66c48916d20b8))
* **release:** v0.28.0 — 15 套配色全量可选、动效一键控制与性能重构 ([0966d6d](https://github.com/webkubor/dsh-bloom-theme/commit/0966d6dc2879b288c1d30059fdb04638986ef63a))
* **settings,switcher:** 设置页加关于组与导航图标，色块加国风单字与多年份描述 ([a1ebd95](https://github.com/webkubor/dsh-bloom-theme/commit/a1ebd9595296547816026ddf51c0dfe32c0c01b3))
* **settings:** 细节配置迁入「设置 › Bloom 外观」，下拉瘦身 ([#140](https://github.com/webkubor/dsh-bloom-theme/issues/140)) ([44f5013](https://github.com/webkubor/dsh-bloom-theme/commit/44f501385235e5e1b3f6a28eadb20839f9344878))
* **starlight:** 为流星增加密度、速度与颜色配置 ([ac25b93](https://github.com/webkubor/dsh-bloom-theme/commit/ac25b93b833937372a7727bccfb2446caa2aa7c1))
* **starlight:** 引入物理羽化微光星辉粒子层，沉静点缀深色莫兰迪夜空 ([d697bf0](https://github.com/webkubor/dsh-bloom-theme/commit/d697bf0884d10275e55d0251553cb7bb67c1d78d))
* **starlight:** 改为右上角滑出的闪烁光点，对齐 ModelGo BucketSparkles ([961c81f](https://github.com/webkubor/dsh-bloom-theme/commit/961c81fd08a3eb4e7d8587a15002da23b56e156a))
* **starlight:** 落地 A 方案全屏星辰，加入防扎堆间距与深邃三层景深 ([1ffdbc7](https://github.com/webkubor/dsh-bloom-theme/commit/1ffdbc7e95b1242fec374083778bea20abc49c79))
* **switcher:** 下拉里加深浅外观切换，顺手压紧版本区 ([6004934](https://github.com/webkubor/dsh-bloom-theme/commit/6004934b7997710d1ee022787db81a395880aaff))
* **switcher:** 有新版时在触发器上点一个圆点 ([6c83134](https://github.com/webkubor/dsh-bloom-theme/commit/6c831344887529bdc3e34083cf980d3e857d64d1))
* **switcher:** 浮动形态可拖动 + 位置记忆（closes [#14](https://github.com/webkubor/dsh-bloom-theme/issues/14)） ([fac721b](https://github.com/webkubor/dsh-bloom-theme/commit/fac721b4c3115678feaa8f2482180b85f7e2bab5))
* **switcher:** 诗句上渐变色，底部加「分享」一键复制安装说明 ([50c3923](https://github.com/webkubor/dsh-bloom-theme/commit/50c39238eeefcbce17fab1e0e97c30246db82d03))
* **switcher:** 逐行错峰入场 + 目录引导点填掉中段空白 ([#88](https://github.com/webkubor/dsh-bloom-theme/issues/88)) ([36f1c12](https://github.com/webkubor/dsh-bloom-theme/commit/36f1c12391127858cbc404a30dfd10fc06d19790))
* **switcher:** 面板按设计图重做 —— 加标题栏与分组，版本信息收起 ([9a94b78](https://github.com/webkubor/dsh-bloom-theme/commit/9a94b78433577db802c7e82ad6f2df45ff3aaefe))
* **theme:** 修复社区反馈，新增银红与粉霞及自动换色 ([#93](https://github.com/webkubor/dsh-bloom-theme/issues/93)) ([a61ecbd](https://github.com/webkubor/dsh-bloom-theme/commit/a61ecbd854346f1f6238fe102508ef07025c6902))
* **theme:** 移植 Bloom 莫兰迪质感层，修复插件加载失败与多处配色反模式 ([0e40596](https://github.com/webkubor/dsh-bloom-theme/commit/0e40596debc79c3b32c2a92297864a80f81b011f))
* three glass materials with per-scheme ambience and themed surfaces ([d56e2a1](https://github.com/webkubor/dsh-bloom-theme/commit/d56e2a13fd7ad54a79314834ae817f59f2725cdd))
* **types:** export generated TypeScript declarations in package.json ([ed65888](https://github.com/webkubor/dsh-bloom-theme/commit/ed65888b27cb82c02514fd91aa9ae1af331eac21))
* **ui:** 侧边栏 UI 优化 —— 选中态/分区头/元信息/滚动条/新建按钮，v0.3.4 ([4e4d59a](https://github.com/webkubor/dsh-bloom-theme/commit/4e4d59a9818e8c66b217f5a2d2d924f07363ad6c))
* **ui:** 收拾裸露的 &lt;think&gt; 标签，思考内容降权显示 ([b4c0fd6](https://github.com/webkubor/dsh-bloom-theme/commit/b4c0fd664a511abe05cd64c1e0572bd628724a02))
* **ui:** 重做 Bloom 外观界面 + 主题色联动 + 跟随系统实时化 ([c834aee](https://github.com/webkubor/dsh-bloom-theme/commit/c834aee524a529974f9cbff9e3ba85e0355049cc))
* **update:** 支持宿主原位更新接口，并兼容旧版桌面端 ([#94](https://github.com/webkubor/dsh-bloom-theme/issues/94)) ([5b61019](https://github.com/webkubor/dsh-bloom-theme/commit/5b61019b0531ecf6908ade66b9ecbda1690f6754))
* v0.5.0 重做 — 玻璃+莫兰迪，8 变体，动效，TS 前端，README 产品页 ([e26e354](https://github.com/webkubor/dsh-bloom-theme/commit/e26e354fc338689ac6b3c06cc98a8cc7f619fe65))
* validate release showcase media ([de9a13f](https://github.com/webkubor/dsh-bloom-theme/commit/de9a13f6533a6bdfe70cd63589f4816c56a37c91))
* **version:** 版本提示改读桌面应用版本，并加宿主形态标签 ([#72](https://github.com/webkubor/dsh-bloom-theme/issues/72)) ([c94b89e](https://github.com/webkubor/dsh-bloom-theme/commit/c94b89ef8eb38df6fc3a9e2238d38830acf3e523))
* 代码统计卡 — /bloom stats 命令 + 客户端悬停预览 + 一键 PNG ([05d397c](https://github.com/webkubor/dsh-bloom-theme/commit/05d397c2e5f9d64093eedd27436fe302748bc95a))
* 完善配色色系与面板功能，拆分明暗表面并清理语言与元数据 ([#96](https://github.com/webkubor/dsh-bloom-theme/issues/96)) ([a3dce9b](https://github.com/webkubor/dsh-bloom-theme/commit/a3dce9b0344310aa6bc0a5f090f3f25ad2a155ed))
* 桌面端优先 —— DSH 0.2.0 适配 + 漂移门禁 + 用户公告 ([#36](https://github.com/webkubor/dsh-bloom-theme/issues/36)) ([423a162](https://github.com/webkubor/dsh-bloom-theme/commit/423a162617530ac2d81b06f8ea057977be4b332c))
* 界面语言切换（中文 / English / Русский） ([2ae2b31](https://github.com/webkubor/dsh-bloom-theme/commit/2ae2b3107b626bff89fd272447978d64206c78f9))
* 移除代码统计卡 —— 它展示的一直是硬编码假数据 ([3c35468](https://github.com/webkubor/dsh-bloom-theme/commit/3c35468208d0a7f4da0410806684c2814739949c))
* 补齐浅色星辉与背景层次，整理配色菜单并接入官方 Slot ([13d4a69](https://github.com/webkubor/dsh-bloom-theme/commit/13d4a691a1970b82a1276ccc634437af08d94b7d))


### 🐛 Bug Fixes

* **a11y:** 22 个 token 在 7 个变体回落 DSH 原生值 + 对比度全量补齐 ([fbd2f8a](https://github.com/webkubor/dsh-bloom-theme/commit/fbd2f8ac55c72785143ef615a8d88e911879e772))
* align dark background with composer seat ([3eb52a5](https://github.com/webkubor/dsh-bloom-theme/commit/3eb52a5f096ea03d51bfc865dad4b66d7185a35c))
* align switcher within existing header clearance ([11a13b3](https://github.com/webkubor/dsh-bloom-theme/commit/11a13b386776c229d0ffa73d360fad98d6c5de4d))
* **ambience:** 彻底清除底部光晕与鼠标光斑残留，保持暗色纯粹沉静 ([6f5a3b7](https://github.com/webkubor/dsh-bloom-theme/commit/6f5a3b7a5bcc9ccf5b8dc80e50a91bb18ee9c5a5))
* **ambience:** 点壁纸缩略图/填自定义 URL 自动开启氛围层 ([16a6d7b](https://github.com/webkubor/dsh-bloom-theme/commit/16a6d7b371e62d1d22a806ecf7950478176bab1d))
* **ambience:** 重做氛围设置面板视觉——宽菜单 + toggle 开关 + 4宫格缩略图 ([0894644](https://github.com/webkubor/dsh-bloom-theme/commit/08946442603d5cb26a30df171ae52c81b31afea5))
* **banner:** 升级命令必须带具体版本号 —— [@latest](https://github.com/latest) 时好时坏 ([9b3d32e](https://github.com/webkubor/dsh-bloom-theme/commit/9b3d32e64e22924a2e505befdea73b14ce1f79cd))
* **banner:** 升级命令改用 add —— up [@latest](https://github.com/latest) 装不上刚发布的版本 ([d74c9e0](https://github.com/webkubor/dsh-bloom-theme/commit/d74c9e041b1820d024110f84ade72533035bc326))
* **check:** 校验 exports 声明的入口真的存在于产物（closes [#19](https://github.com/webkubor/dsh-bloom-theme/issues/19)） ([4599621](https://github.com/webkubor/dsh-bloom-theme/commit/45996218af61529ebc422bc239d4919182ad78f1))
* **check:** 裸反引号判据是假阴性，反而漏掉它要抓的 bug ([0fad557](https://github.com/webkubor/dsh-bloom-theme/commit/0fad557009f4d01b7b628ac0a33785fdd7964c82))
* **ci:** enrich-release 在 CI 里静默失效 —— shallow clone 拿不到上一个 tag ([95947f9](https://github.com/webkubor/dsh-bloom-theme/commit/95947f9a4e1f24fc8e7a46d03d15594eeca7c63c))
* **ci:** publish 补 npm ci —— v0.3.5 发布挂在 contrast-guard not found ([507bedd](https://github.com/webkubor/dsh-bloom-theme/commit/507beddbdd61af69a7322ccba91f5c81a7d07710))
* **ci:** Release 已存在时跳过，别让重复创建把成功的发布标红 ([ac5ab4e](https://github.com/webkubor/dsh-bloom-theme/commit/ac5ab4ec13add7c7d33b7b4967995a33338dc14b))
* **ci:** Release 补建步骤去掉 npm 门控 —— 它让补建在最需要时失效 ([0cedef3](https://github.com/webkubor/dsh-bloom-theme/commit/0cedef3893f0e9a2cd0a0abb3dbd2a1240750e33))
* **ci:** 删掉撞 npm 生命周期钩子的 publish script —— v0.7.0 发布标红的原因 ([784e73d](https://github.com/webkubor/dsh-bloom-theme/commit/784e73df09caf03622dfa3d8d0cf958fe6711f38))
* **ci:** 补 npm ci —— 接入 contrast-guard 后 CI 装不到 devDependency ([ced8fe2](https://github.com/webkubor/dsh-bloom-theme/commit/ced8fe2a62db4cc425363d880a3d3879a2c47fc0))
* clarify desktop plugin update guidance ([#63](https://github.com/webkubor/dsh-bloom-theme/issues/63)) ([dac4554](https://github.com/webkubor/dsh-bloom-theme/commit/dac4554cb3b676a72fd4cd7eafd5098fdc89706d))
* clarify unsupported screen capture fallback ([40e1f57](https://github.com/webkubor/dsh-bloom-theme/commit/40e1f57b36959f3d1662eea055caf1a733310d0b))
* **client:** register factory under bare PLUGIN_ID (dsh expects 包名, not 包名/client) ([c83f193](https://github.com/webkubor/dsh-bloom-theme/commit/c83f193785c6d75a029102426ddea937138848a6))
* **css:** 侧栏 18 条组标题光带删掉，分组只靠留白 ([bc353d2](https://github.com/webkubor/dsh-bloom-theme/commit/bc353d24329a21aacfe0c73409a68a4df79dc0e6))
* **css:** 顶栏光带打错了元素，"像被玻璃劈开" ([cd6657f](https://github.com/webkubor/dsh-bloom-theme/commit/cd6657f864b18366582a6db7ae73572d13f9f3d7))
* **deploy:** 两条部署链路都还指着旧 scope，同步进了没人读的目录 ([bd79424](https://github.com/webkubor/dsh-bloom-theme/commit/bd794248233ba9bd4247773982d3e6a9738fe6eb))
* **dev:** watch-deploy 默认 profile 从 desktop-local 改回 desktop ([53e7a25](https://github.com/webkubor/dsh-bloom-theme/commit/53e7a25e7f03235d06ccfa86c61d19d262878b0b))
* DSH 0.2.0 三处适配 —— 设置入口漂移 / 发送键 token / 版本桥换名 ([#41](https://github.com/webkubor/dsh-bloom-theme/issues/41)) ([8a9b667](https://github.com/webkubor/dsh-bloom-theme/commit/8a9b66703d09a16a52337a9925e6cf060b57e704))
* **glass:** 侧栏玻璃改走 ::before,修掉自己造成的设置面板布局回归 ([987094d](https://github.com/webkubor/dsh-bloom-theme/commit/987094d11b07ea801fb7dfa7203a2f211af7c8e8))
* **glass:** 撤销输入卡与侧栏浮夸的彩色环境投影，压暗底部大色斑 ([62a7526](https://github.com/webkubor/dsh-bloom-theme/commit/62a752649ad979663729635d761306e65ce0001d))
* **glass:** 输入卡 hover 不再上抬、侧栏右缘光带与浅色卡片光晕收敛 ([7b2f6eb](https://github.com/webkubor/dsh-bloom-theme/commit/7b2f6ebee76fb7a1a691a10bed9acf37883b7833))
* **glass:** 输入卡玻璃移到 ::before，不再破坏后代 fixed 定位（closes [#15](https://github.com/webkubor/dsh-bloom-theme/issues/15)） ([951cd7e](https://github.com/webkubor/dsh-bloom-theme/commit/951cd7e980f0f6a1f36307bb81f315428ba9c29c))
* **glass:** 降透明提示语与实际一致 + 未选档时高亮生效档（0.24.1） ([3314ccb](https://github.com/webkubor/dsh-bloom-theme/commit/3314ccb6600597848574f18ceb861a8d561e6fa4))
* **i18n:** honor selected language across updates and sharing ([ce0e38d](https://github.com/webkubor/dsh-bloom-theme/commit/ce0e38d7bb7dabd64ad6ba13948be988bcf8a1c1))
* **i18n:** 语言改走 DSH 的 locale 服务，不再自建一套 ([#75](https://github.com/webkubor/dsh-bloom-theme/issues/75)) ([eef0b22](https://github.com/webkubor/dsh-bloom-theme/commit/eef0b22edc9ec3c484236b35b480cab4ebe7c9d3))
* include canvas diagnostics in all scope ([6f4b601](https://github.com/webkubor/dsh-bloom-theme/commit/6f4b601ee9088fc8720685c0b30fce498f944588))
* **index:** default export {apply} so dsh ESM import sees object.apply, not {default:{apply}} ([948c9e6](https://github.com/webkubor/dsh-bloom-theme/commit/948c9e654c99e1569264911bc7fcbe344fe4ccfb))
* **index:** default export = apply function (not {apply} object) so cordis sees typeof module === 'function' ([cb561b3](https://github.com/webkubor/dsh-bloom-theme/commit/cb561b3181b321e625f783be918b877c46bedfee))
* **install-copy:** 安装/升级文案不再指向已退役的 web profile ([27d7e24](https://github.com/webkubor/dsh-bloom-theme/commit/27d7e24d1fd6e70b8dc31c570032066f5e82403e))
* keep approval buttons out of the send-bead style ([a54f759](https://github.com/webkubor/dsh-bloom-theme/commit/a54f75948004bdb3364ff2787281eb18de5c58a7))
* keep approval buttons out of the send-bead style ([6b4c651](https://github.com/webkubor/dsh-bloom-theme/commit/6b4c6519368ba18a972b3a68ce5ecd60090f5430))
* keep theme switcher clear of sidebar control ([74b2788](https://github.com/webkubor/dsh-bloom-theme/commit/74b2788779b2be92fc1dd133ff4a4db54d091426))
* **light:** 消息气泡的玻璃边在浅色下等于没画 ([e47cc01](https://github.com/webkubor/dsh-bloom-theme/commit/e47cc01f0fa1a4add5c5d9a6abadc064d5f13f17))
* limit background diagnostic selector details ([d60361d](https://github.com/webkubor/dsh-bloom-theme/commit/d60361d12ed0ff8dbab0806200ca432a2ccaf09c))
* **locale:** ctx.locale 是 Proxy 属性，未声明 inject 时读取直接抛 ([50bae91](https://github.com/webkubor/dsh-bloom-theme/commit/50bae91d872795fc5d9a82b7660a9afb222f6dc3))
* **menu:** Bloom 下拉 z-index 10000 → 99999 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **menu:** 模型选择器背景更深不透明 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **motion:** 撤掉在跑步骤上的胶囊底色 —— 状态不靠盒子说话 ([964af4a](https://github.com/webkubor/dsh-bloom-theme/commit/964af4ab6e289c68596540b5ae90f69741de1e6e))
* **motion:** 重新接上轮次状态的三色光谱 —— DSH 换名后渐变静默消失了 ([8d26427](https://github.com/webkubor/dsh-bloom-theme/commit/8d26427d3473cb3ece3772fd4922ce04b9c4b8ef))
* **package:** add "type": "module" so node parses lib/index.js as ESM (export {apply}) ([1ee17e6](https://github.com/webkubor/dsh-bloom-theme/commit/1ee17e6254389f7c0aec089b22bc1d1a948469d3))
* **preflight:** 判据对齐上游真实约定，别再对着错的目标报错 ([becad88](https://github.com/webkubor/dsh-bloom-theme/commit/becad886ba6e31a9d1277b32727773614262b3c8))
* **preflight:** 变体数判据别钉死 —— eight 之后没人跟着改成 ten ([db9656b](https://github.com/webkubor/dsh-bloom-theme/commit/db9656b6fed7f318dfd1614dcc5051f1c4961971))
* prepare v0.28.0 release media and regressions ([924af04](https://github.com/webkubor/dsh-bloom-theme/commit/924af04539309ae0fc5b2493b2b84503fd48bf9e))
* prepare v0.28.0 release media and regressions ([260e1f9](https://github.com/webkubor/dsh-bloom-theme/commit/260e1f99662ce47df78a75306fa0ee4b317f25b3))
* preserve ambience when storage fails ([8e685d4](https://github.com/webkubor/dsh-bloom-theme/commit/8e685d44bd8eaf902593a8be17cb5890662a52f6))
* **readme:** 11 张截图改成图床直链，npm 页面上一直是坏图 ([a21adab](https://github.com/webkubor/dsh-bloom-theme/commit/a21adabb457df29dd974c68e973f033f74207a0f))
* **release:** auto-merge 挂不上时兜底直接合并 ([82c1b58](https://github.com/webkubor/dsh-bloom-theme/commit/82c1b58d07b29927b8334d9803bb13f89c69f36e))
* **release:** auto-merge 改用 PR_PAT —— GITHUB_TOKEN 调不动这个 mutation ([f2f4762](https://github.com/webkubor/dsh-bloom-theme/commit/f2f4762de759dd7c6884db0e28dcd0c9c2f18de3))
* **release:** auto-merge 的 head 过滤写错 + 让 release PR 自己重编产物 ([be2b423](https://github.com/webkubor/dsh-bloom-theme/commit/be2b423e7bf5dbb2865d2fa9fb4343a9bc36c348))
* **release:** blocked 不再一读到就判死 ([b848b5b](https://github.com/webkubor/dsh-bloom-theme/commit/b848b5b1dbf4eb0e1ef1891ce5c3fcf775556948))
* **release:** mergeable_state 是异步的，unknown 要等而不是放弃 ([37eb794](https://github.com/webkubor/dsh-bloom-theme/commit/37eb79419348364c4457d4d1c36b029e36c8a721))
* **release:** restore unpublished 0.28.0 baseline ([c2e4dce](https://github.com/webkubor/dsh-bloom-theme/commit/c2e4dce8801d00909690b229924f5234267bb939))
* **release:** 以 mergeable_state 为门，不再等所有 check 跑完 ([eb415bc](https://github.com/webkubor/dsh-bloom-theme/commit/eb415bc9c60c8e7fc3b181a80e803d0198e51709))
* **release:** 删掉 checks.listForRef 那层判据，只认 mergeable_state ([76d9685](https://github.com/webkubor/dsh-bloom-theme/commit/76d9685c72d7943f3ec5b56da0a3d807241874fa))
* **release:** 去掉自拼的 remote URL —— 它覆盖掉 checkout 配好的凭据导致 404 ([8c85b67](https://github.com/webkubor/dsh-bloom-theme/commit/8c85b67096c376eb706011047288d27949dac81c))
* **release:** 启用 auto-merge 改走 GraphQL —— REST 里没有这个端点 ([0b80199](https://github.com/webkubor/dsh-bloom-theme/commit/0b80199ddfa9687dc1770f634c573f2758f96d76))
* **release:** 等 check 跑完再挂 auto-merge ([0ec4e4c](https://github.com/webkubor/dsh-bloom-theme/commit/0ec4e4cc1a9a9ecfc30b12cd7210962185f26e2c))
* **release:** 自动解除机器人 review thread 阻塞并添加定时发版巡检 ([39a792c](https://github.com/webkubor/dsh-bloom-theme/commit/39a792cba9c9e89c69092dcc1715251dcd6fe56f))
* **release:** 补上第 4 处版本副本的闸门 —— lib/client.js 编译产物 ([56fed4b](https://github.com/webkubor/dsh-bloom-theme/commit/56fed4ba9bd32d51dcebeb8cb3de0730b58f7ce2))
* **release:** 重编产物的推送改用 PR_PAT —— GITHUB_TOKEN 会把 CI 变成 action_required ([5c3c118](https://github.com/webkubor/dsh-bloom-theme/commit/5c3c1189a14beddf8ddd9633bc3317c1f46bbca1))
* restore dark theme glow and background continuity ([cfd9d2a](https://github.com/webkubor/dsh-bloom-theme/commit/cfd9d2a1851dd39b641e8d294b97c90ebb485aa2))
* restore readable showcase and community badges ([9ae67f3](https://github.com/webkubor/dsh-bloom-theme/commit/9ae67f307aa19d74290ed106e28c36149ad9c20a))
* restore README media and community links ([8066965](https://github.com/webkubor/dsh-bloom-theme/commit/80669653012d6ef7d34ef37d012b097c6f6b3e58))
* **route:** 优化 DSH 版本检测端点错误捕获与类型保护 (0.13.4) ([788b010](https://github.com/webkubor/dsh-bloom-theme/commit/788b010490ca419821f221a5534793f097599fa1))
* **scripts:** desktop-profile 从 desktop-local 改回 desktop ([84bc13f](https://github.com/webkubor/dsh-bloom-theme/commit/84bc13f40c72e0a0b640a41b1b74493dd5e7eec5))
* **scripts:** 脱敏脚本连拍第二张必然误报 ([93e304a](https://github.com/webkubor/dsh-bloom-theme/commit/93e304a60f8ebe2c77124e8744ac41604973474a))
* serve showcase from stable media host ([6440510](https://github.com/webkubor/dsh-bloom-theme/commit/6440510b061a4338abafcfad6af5d3e3c76a348e))
* **share:** 分享文案补上 boot graph 那一步，装进去才会生效 ([9c8de6c](https://github.com/webkubor/dsh-bloom-theme/commit/9c8de6c00fbf3d2d326b1485cd4f0e625dfbf07c))
* **stats:** 中文名从 lib/client.js 读，别再抄第二份 ([e26bfc5](https://github.com/webkubor/dsh-bloom-theme/commit/e26bfc5578931068011a72dcb99458757fb03403))
* **stats:** 剥掉浮层套壳 — 只剩一张卡 ([0ae283e](https://github.com/webkubor/dsh-bloom-theme/commit/0ae283e3b31e7a865c01f887c80705f6b02389d5))
* **switcher:** 「复制升级命令」按钮在 180px 下拉里折成两行 ([c495a01](https://github.com/webkubor/dsh-bloom-theme/commit/c495a013e8322c3e3c6c5d5d1d2165343d390809))
* **switcher:** 动效开关与自动换色下拉框严格同宽同高同位 ([2836230](https://github.com/webkubor/dsh-bloom-theme/commit/2836230105171e92a08b97ef1a7c463b61270097))
* **switcher:** 复制/检查按钮改就地反馈 —— 原来点了像没反应 ([b6ae5ad](https://github.com/webkubor/dsh-bloom-theme/commit/b6ae5adf3186aeb41dae14cbdbac3a20cb33553e))
* **switcher:** 底栏三个入口换成描边图标，不再用 emoji ([2120446](https://github.com/webkubor/dsh-bloom-theme/commit/21204469855eabd636dc731a41d7f19a2fb21dea))
* **switcher:** 打开面板时的系统蓝焦点框、色点玻璃质感、诗句收敛 ([#83](https://github.com/webkubor/dsh-bloom-theme/issues/83)) ([20b4ebe](https://github.com/webkubor/dsh-bloom-theme/commit/20b4ebe12c06a2f802768629db9dfa57eb919e8b))
* **switcher:** 玻璃小样重做——三种材料一眼可辨（0.25.1） ([1c9a5a4](https://github.com/webkubor/dsh-bloom-theme/commit/1c9a5a4ce49d9f090b2c4255348a6fcebe480109))
* **switcher:** 菜单按视口夹取，触发器回到 v0.27.0 药丸与 leading 座位 ([645a6ab](https://github.com/webkubor/dsh-bloom-theme/commit/645a6ab6ee8abfb01ec7467b76b10e9b1b0f12c4))
* **switcher:** 菜单视口夹取、恢复 v0.27.0 观感、动效开关真正生效 ([1f95fc7](https://github.com/webkubor/dsh-bloom-theme/commit/1f95fc7f5940a0ac1388f652728987f3890325d0))
* **switcher:** 配色列表不再内层滚动、动效行与自动换色行协调 ([e7f5347](https://github.com/webkubor/dsh-bloom-theme/commit/e7f53477e42dba1caffef13f44e4f7abf15edd3c))
* **table:** 宽表不再越界——表格容器补 overflow-x:auto(fixes [#52](https://github.com/webkubor/dsh-bloom-theme/issues/52), fixes [#48](https://github.com/webkubor/dsh-bloom-theme/issues/48)) ([30ef10d](https://github.com/webkubor/dsh-bloom-theme/commit/30ef10d7a4b0982fd5b2c9f34d3a5f842cc95bdd))
* **table:** 宽表不再越界([#52](https://github.com/webkubor/dsh-bloom-theme/issues/52) [#48](https://github.com/webkubor/dsh-bloom-theme/issues/48)) ([30ef10d](https://github.com/webkubor/dsh-bloom-theme/commit/30ef10d7a4b0982fd5b2c9f34d3a5f842cc95bdd))
* **table:** 层叠加固——双写属性选择器压过 DSH 的 .md-table-wide hidden ([46adc6c](https://github.com/webkubor/dsh-bloom-theme/commit/46adc6c05c3c01ad4b55a8ecbb1c3adca7f86305))
* **table:** 表格容器补 overflow-x:auto——宽表不再戳穿聊天气泡,多列格线不再越界变形 ([4ab9be9](https://github.com/webkubor/dsh-bloom-theme/commit/4ab9be9d12bc61a5ed0ba43830dc376080af7869))
* **test:** slot 契约对齐 v0.28.0 —— 主题切换器挂到 conversation.session.header.corner ([860b5a5](https://github.com/webkubor/dsh-bloom-theme/commit/860b5a523cd23a90b0b9a843c3cdd23faef4267b))
* **test:** 持久化门禁改用花括号配对判定 try/catch —— 修掉安全代码被误判 ([c7d06f5](https://github.com/webkubor/dsh-bloom-theme/commit/c7d06f597b34bfa30af8b99554bd1bba998942fd))
* **theme-tokens:** 侧栏/面板混入比按目标彩度归一，修复高彩度配色侧栏过重 ([ff354a0](https://github.com/webkubor/dsh-bloom-theme/commit/ff354a08e4b11a55ff8bdb5055e41fa3030b2448))
* **theme:** withdraw rejected Ripple light surface experiment ([5858356](https://github.com/webkubor/dsh-bloom-theme/commit/5858356546e6e042cda5e02580754df019eb73d8))
* **theme:** 修正轮换取色与会话切换重置、浮窗靠右停靠 ([#95](https://github.com/webkubor/dsh-bloom-theme/issues/95)) ([edf435b](https://github.com/webkubor/dsh-bloom-theme/commit/edf435bc9cbe8d982f92f12db131c7abade35544))
* **theme:** 状态色 secondary 语义误解 + 选中卡白边;审计判据改为「是否比原生差」 ([278706b](https://github.com/webkubor/dsh-bloom-theme/commit/278706b4b44cc50b2c2f9855a87148ef610cc519))
* **theme:** 白边、tab 色块与蓝色选中态 —— 五处主题没接管到的地方 ([c5cc0e3](https://github.com/webkubor/dsh-bloom-theme/commit/c5cc0e36460d674a3c75594da2208c94893176be))
* **tokens:** button-primary-dimmed 取 bg，恢复「fill 上的文字色」官方语义（closes [#16](https://github.com/webkubor/dsh-bloom-theme/issues/16)） ([dbec920](https://github.com/webkubor/dsh-bloom-theme/commit/dbec920af86920bfe809d04833ba456c4aebe018))
* **tokens:** 把 --bloom-cursor-x/y 写进 token 清单（通过 check.mjs 的变量未定义闸门） ([638d2cc](https://github.com/webkubor/dsh-bloom-theme/commit/638d2ccca93100acac1a31a68c3240a747adc56c))
* **ui:** 修复工具卡展开态框中框与排队消息条可读性；包名改为 [@kubor](https://github.com/kubor) scope ([2d15fb3](https://github.com/webkubor/dsh-bloom-theme/commit/2d15fb30856ff655090961ec85dad2d783f2bc0c))
* **ui:** 切换器改下拉并挂进顶栏，修复遮挡 Session log 及代码框/表格样式问题 ([1159de9](https://github.com/webkubor/dsh-bloom-theme/commit/1159de9aee2a2119540a93bc8467cf0b55bc7335))
* **ui:** 子串选择器自叠 —— 修掉「盒中盒」与「直角黑盒 chip」两处 ([e5094bb](https://github.com/webkubor/dsh-bloom-theme/commit/e5094bb393191f5157cf9bd732557b4efe7c1003))
* **ui:** 工具行改为 hover 才描边，消除折叠态贴边的扁长框 ([e5d905c](https://github.com/webkubor/dsh-bloom-theme/commit/e5d905c6fbb13459cb7ad988636e42ff7fcb9f3f))
* **ui:** 思考内容改回左侧冷光竖线，强制对齐消除错位 ([f4fc35b](https://github.com/webkubor/dsh-bloom-theme/commit/f4fc35ba05788d2a179902409e70480d3edf15b0))
* **ui:** 思考内容降权改用不影响布局的方式，消除左竖线错位 ([d5ac26e](https://github.com/webkubor/dsh-bloom-theme/commit/d5ac26e7bd55799ef251ec3841553c26f7a5090c))
* **ui:** 表格观感修复 —— 表头/列分隔/空cell降权/作用域收紧，v0.3.5 ([5449ffd](https://github.com/webkubor/dsh-bloom-theme/commit/5449ffdb1b483ae943d90ab16a4affb493bd43be))
* **updater:** dist-tags 端点没有 CORS 头，浏览器里取不到 ([8bfd084](https://github.com/webkubor/dsh-bloom-theme/commit/8bfd084924872cab71bc5d49aa9afcaf919b24fe))
* **updater:** respect host-managed DSH versions ([86139c0](https://github.com/webkubor/dsh-bloom-theme/commit/86139c0f1fcb18429db1a6f495f9426013a0b75b))
* **update:** 提供「打开插件管理」一键跳转，消解桌面端更新交互断层 ([ff14467](https://github.com/webkubor/dsh-bloom-theme/commit/ff144677a5b56e39a2cee39e3712172dc5fcda02))
* **version:** 面板显示 DSH 真实版本号，「填入」改成替换而不是追加 ([0db5e45](https://github.com/webkubor/dsh-bloom-theme/commit/0db5e45b5f1291c3bb7fe5df752b1a205ae93bf6))
* 修复 Bloom 设置页并改用 DSH Web 发布验收 ([#145](https://github.com/webkubor/dsh-bloom-theme/issues/145)) ([72b36d2](https://github.com/webkubor/dsh-bloom-theme/commit/72b36d25f9936b9de6f311561bc4a9fefe84f7f1))
* 切换器不再跑到侧边栏 + 新会话按钮补主题色 + 侧边栏补层次 ([e70e6ad](https://github.com/webkubor/dsh-bloom-theme/commit/e70e6ad9ac60266323234235324cab8ac3f028ab))
* 切换器迁至会话头角座，插件页遮罩与 dshmarket 搜索头适配 ([3d253cf](https://github.com/webkubor/dsh-bloom-theme/commit/3d253cf3ab6d90aff0adc513e5640c3c53ce368c))
* 桌面端底色被宿主压成透明 —— 实底与氛围层移进 body::before ([#39](https://github.com/webkubor/dsh-bloom-theme/issues/39)) ([81370db](https://github.com/webkubor/dsh-bloom-theme/commit/81370dbdd31d597bcbe4e8c610210a3279ecddeb))
* 目标栏空壳边框与窄表格右侧留白 ([468ce39](https://github.com/webkubor/dsh-bloom-theme/commit/468ce39b8cf410393a687fac23fdb902d7da721d))
* 空状态画布浮动 + 热重载轮询刷 404 ([3d940bb](https://github.com/webkubor/dsh-bloom-theme/commit/3d940bb6c48fd73512bd4b0d83b37dd881c057b9)), closes [#31](https://github.com/webkubor/dsh-bloom-theme/issues/31) [#32](https://github.com/webkubor/dsh-bloom-theme/issues/32)


### 📝 Documentation

* add 0.27.0 starry-sky showcase ([4bf1fb8](https://github.com/webkubor/dsh-bloom-theme/commit/4bf1fb879cfef52eee54aa52a1e11d07375054b5))
* add English troubleshooting guide ([#123](https://github.com/webkubor/dsh-bloom-theme/issues/123)) ([5c561e6](https://github.com/webkubor/dsh-bloom-theme/commit/5c561e6aab60462216fe0719e7f3f60984474ee3))
* add starry sky video and 0.27.0 showcase ([c43565e](https://github.com/webkubor/dsh-bloom-theme/commit/c43565e7a7c14643895f0790a4be4f61aa0aba7d))
* add suite matrix to README, add llms.txt and screenshots.json ([5916736](https://github.com/webkubor/dsh-bloom-theme/commit/59167364c65c1222ea797ec89f9916e7b87056a7))
* add theme-aware Star History charts to bilingual READMEs ([fb81f4d](https://github.com/webkubor/dsh-bloom-theme/commit/fb81f4d81aa57854d6450d4bc9b87f6d4df9b711))
* anchor showcase assets to release tag and record lessons ([11e1172](https://github.com/webkubor/dsh-bloom-theme/commit/11e1172667b6af670e8f7e2faf817dd5db18b254))
* **assets:** 补齐 cinnabar/ripple 浅色截图，4 变体 light/dark 8 张图全 ([96e12f2](https://github.com/webkubor/dsh-bloom-theme/commit/96e12f2384bd6708a2c25d2a13a30aae01a9d567))
* **assets:** 重截 17 张展示图 —— 配色改动后旧图已不准 ([4603fe8](https://github.com/webkubor/dsh-bloom-theme/commit/4603fe830e27ec420213f3e161d7db96f623fdb8))
* banner 换用 AI 生成的莫兰迪质感底图 ([19ca8f5](https://github.com/webkubor/dsh-bloom-theme/commit/19ca8f5999b54d15eead8afae99188fcea4ef64f))
* **brand:** 重做 banner —— 旧图上印着「4 VARIANTS」，现在是 10 套 ([fb751b9](https://github.com/webkubor/dsh-bloom-theme/commit/fb751b99e8a29cafcd6d03c815542fe1d0649e80))
* **changelog:** 0.15.0 段加进 CHANGELOG（手写，因为本地直推 tag 跳过了 release-please PR） ([31f7314](https://github.com/webkubor/dsh-bloom-theme/commit/31f73145ec31dd0aff26a44749958cc6307b51a6))
* **changelog:** 删掉手写的 0.6.1 段落 —— 死链且结论有错 ([fbd0ddf](https://github.com/webkubor/dsh-bloom-theme/commit/fbd0ddf57b7a5d7d3f2ae0a97cffe3b36e96570c))
* clarify capture support and planned demo ([44a2bd4](https://github.com/webkubor/dsh-bloom-theme/commit/44a2bd44cc6d6fac9e5f731d2ce1554bbfc4c66c))
* clarify header clearance compatibility ([73ec374](https://github.com/webkubor/dsh-bloom-theme/commit/73ec3749386cd754f4e37e56e45ca81d65118833))
* clarify showcase version and quality metrics ([c9ba19d](https://github.com/webkubor/dsh-bloom-theme/commit/c9ba19d16b50973f010ca0db568c5e5a0f1598c7))
* clone 命令改用 SSH ([ab51f99](https://github.com/webkubor/dsh-bloom-theme/commit/ab51f997e4d716a6e1e208a9c633f691d4c073e3))
* **contributing:** 发版说明必须配图（owner 2026-09-10 要求） ([3b8f484](https://github.com/webkubor/dsh-bloom-theme/commit/3b8f4847b8915fcecaec93df03856ee3254ea2fa))
* **contributing:** 截图必须先脱敏 + 加脱敏脚本 ([ff184a6](https://github.com/webkubor/dsh-bloom-theme/commit/ff184a66563b77b5d8468423f4f1e743d50a22f3))
* correct showcase banner palette count ([35a7f8c](https://github.com/webkubor/dsh-bloom-theme/commit/35a7f8cd2822d885f2f37e7b02e68cb1a839a593))
* draft next version release notes ([fd434d5](https://github.com/webkubor/dsh-bloom-theme/commit/fd434d549c2c09b849a3a20272931f69062d56f9))
* embed playable demo in GitHub README ([d7ef81f](https://github.com/webkubor/dsh-bloom-theme/commit/d7ef81f0d89419ad6ff0474924485ac01444c236))
* embed playable product demo ([bd2ae1c](https://github.com/webkubor/dsh-bloom-theme/commit/bd2ae1caab3a0193376beb6a2112dfcc057e176d))
* README 加 Bloom 系列导航 ([5e9b750](https://github.com/webkubor/dsh-bloom-theme/commit/5e9b750cfe6935ef5ed27441cb039f5de8213ffd))
* README 截图改用 PicX 图床，与 GitHub 仓库解耦 ([6a64fbb](https://github.com/webkubor/dsh-bloom-theme/commit/6a64fbb38c28b1a4bed8db01944f9506dcb83458))
* README 挂上 awesome-dsh-plugin 收录徽章 ([9bec711](https://github.com/webkubor/dsh-bloom-theme/commit/9bec711e20723643766c5ff27632b27ad5bdd9d0))
* README 补快速开始、徽章精简至 6，加 AGENTS.md / SECURITY.md ([7400fa5](https://github.com/webkubor/dsh-bloom-theme/commit/7400fa5a8bca60fd8259d04f823482ba8fc8b7b7))
* **readme:** 刷新配色预览与截图，配色数改回 15 套/12 套精选 ([05a6a1a](https://github.com/webkubor/dsh-bloom-theme/commit/05a6a1a24aed52060544297752ca43ef152d72e7))
* **readme:** 指一下同作者的 dsh-llm-hub，并修正安装命令 ([bce16ba](https://github.com/webkubor/dsh-bloom-theme/commit/bce16ba2c2d1d451e31edf95628062f2a46e229e))
* record desktop capture verification limits ([9bf0e26](https://github.com/webkubor/dsh-bloom-theme/commit/9bf0e2615709590a877007a42869591bc9dc372e))
* **release:** 0.17.3 配图 —— 整页明暗 + 发送键修复特写 ([47c1765](https://github.com/webkubor/dsh-bloom-theme/commit/47c1765405c55527677e75e672594b1eec02590b))
* renumber release steps ([2d42ec7](https://github.com/webkubor/dsh-bloom-theme/commit/2d42ec79282cafac0c35ccfbc2559ac55819553c))
* restore verified theme strengths and metrics ([364608e](https://github.com/webkubor/dsh-bloom-theme/commit/364608e45ee11fc6732847640a7ce22f69e284a3))
* rewrite README around visuals and quick start ([a9a4595](https://github.com/webkubor/dsh-bloom-theme/commit/a9a45950ffd0dcfb87e8aaca6373dbb7577c3a9d))
* **screenshots:** 落霞/青莲重拍成和另外八张同尺寸，配色表列宽拉齐 ([119562f](https://github.com/webkubor/dsh-bloom-theme/commit/119562fad98db95deb962133f56e16be26a771ba))
* **screenshots:** 补拍落霞与青莲，配色表终于是十套 ([486477f](https://github.com/webkubor/dsh-bloom-theme/commit/486477f9f2aa4678f809c6656cfbd32963866e77))
* showcase full theme controls in release demo ([c73e894](https://github.com/webkubor/dsh-bloom-theme/commit/c73e8943e71d25577729847f89c53903db944e5c))
* troubleshoot styling after a host update ([#127](https://github.com/webkubor/dsh-bloom-theme/issues/127)) ([1244d21](https://github.com/webkubor/dsh-bloom-theme/commit/1244d211ae74ac73321b03ec9daed27681cf060d))
* 修正 README 的构建说明 —— 教了一个已删除的命令 ([a9522ad](https://github.com/webkubor/dsh-bloom-theme/commit/a9522ad501137299e2d02e181e3a2c5aed714698))
* 加 banner 与 DSH 生态标识，对齐插件市场抓取机制 ([1b4690c](https://github.com/webkubor/dsh-bloom-theme/commit/1b4690c5f1744099bc2057562df038f7e94db9bd))
* 发版流程收归 release-please,补 08-24 根因复盘 ([0f5ff97](https://github.com/webkubor/dsh-bloom-theme/commit/0f5ff97e2ef266a29e3327f5146f5713136638c7))
* 守则与贡献指南改为会话头角座锚点（[#113](https://github.com/webkubor/dsh-bloom-theme/issues/113)） ([dfec43e](https://github.com/webkubor/dsh-bloom-theme/commit/dfec43ec9cd20b8ca80724ba5c576af0640125b6))
* 安装命令改为官方 npx 写法 ([2c2b27b](https://github.com/webkubor/dsh-bloom-theme/commit/2c2b27b6262eb77a631e012042b51d2d4407b777))
* 底部推荐区改为一张全家桶预览图 + 一行装齐命令 ([9b88b82](https://github.com/webkubor/dsh-bloom-theme/commit/9b88b82b83607e474a21b9b9f22545bb62c911cc))
* 把「web profile / 3080」的过时说法全部改到桌面端 ([ca67902](https://github.com/webkubor/dsh-bloom-theme/commit/ca67902634dbb383d68432673ec114f5f7a33977))
* 推广帖 TL;DR 后补收录背书与下载数 ([0af47b4](https://github.com/webkubor/dsh-bloom-theme/commit/0af47b43797210b65650b4a46f132acd9205e8aa))
* 推广帖草稿重写 + 新增 npm run stats,对外数字一律现拿 ([7ca031f](https://github.com/webkubor/dsh-bloom-theme/commit/7ca031f467f7629110178a61dbb375ee288d24ba))
* 推广讨论帖草稿入版本控制，Accessibility 节补实测对比度表 ([76e8a94](https://github.com/webkubor/dsh-bloom-theme/commit/76e8a94ed4577ecc7e1b3b15b112eaaa9c9ec530))
* 新增英文 README 并加双语切换 ([311482f](https://github.com/webkubor/dsh-bloom-theme/commit/311482f6ec891a90a763b2b87a017b7a7fb3610a))
* 新增面向用户的排障指南 ([#120](https://github.com/webkubor/dsh-bloom-theme/issues/120)) ([5179d23](https://github.com/webkubor/dsh-bloom-theme/commit/5179d23c647f6e042d2d1e772c8f6cb50af244f6))
* 补 CHANGELOG / CONTRIBUTING / issue 模板；修 homepage 死链 ([b3240ea](https://github.com/webkubor/dsh-bloom-theme/commit/b3240ea28c029522511c254b525cebe2e2cd9df3))
* 补充玻璃质感操作并修正诊断取值 ([#124](https://github.com/webkubor/dsh-bloom-theme/issues/124)) ([f8c012b](https://github.com/webkubor/dsh-bloom-theme/commit/f8c012bc2c32f43b0cfc3b6ce5edd088f5caa508))
* 重写 README 为开源展示版，附 7 张实机截图 ([740b899](https://github.com/webkubor/dsh-bloom-theme/commit/740b899073eb5423ff47c1e270e2f9c3f4a318be))
* 重截全部界面图，改用侧栏收起构图并做隐私脱敏 ([ccaa190](https://github.com/webkubor/dsh-bloom-theme/commit/ccaa190d5914e282b7e99aa27fb48bcf1b3a2ca9))


### 🎨 Styling

* compact material controls and align meteor row ([f83a22c](https://github.com/webkubor/dsh-bloom-theme/commit/f83a22c7686b32ce9830ecdc9258354c91d22ccc))


### 🛠️ CI / Build

* add Scorecard PR maturity checks ([6473478](https://github.com/webkubor/dsh-bloom-theme/commit/6473478ccca15d4f929cae3999a9413f1211dff4))
* add Scorecard project maturity to PRs ([a2a506b](https://github.com/webkubor/dsh-bloom-theme/commit/a2a506b43cae54040db1c5474c10950864eaa14a))
* **check:** 版本真源 / 选择器稳定性 / 范围边界三组闸门 ([5c00744](https://github.com/webkubor/dsh-bloom-theme/commit/5c007443ca42ed1ec65dc2c8dcc0956162cb403e))
* let patch releases reuse their minor line media ([8b7309a](https://github.com/webkubor/dsh-bloom-theme/commit/8b7309a89c59333f5c38ead811c119eb2cab1bc1))
* let patch releases reuse their minor line media ([ef7482d](https://github.com/webkubor/dsh-bloom-theme/commit/ef7482d6f092ee66ca5f9fe89fa1c7814dfe58f6))
* **npm:** 将 Bloom Theme 发布切换到 OIDC ([81ab8a0](https://github.com/webkubor/dsh-bloom-theme/commit/81ab8a08d6f5c23d2853663a9dab5774f85e5798))
* **preflight:** 加第 5 组 —— 本地 DSH profile 装的版本 ([5d64350](https://github.com/webkubor/dsh-bloom-theme/commit/5d64350623a37595b816bb4327ba0b79577fe27e))
* **preflight:** 收录检查识别在途 PR,不被第三方合并节奏阻塞 ([7312793](https://github.com/webkubor/dsh-bloom-theme/commit/7312793f9651d547950cb9d287338a56b035c8aa))
* **preflight:** 新增发版前检查 —— 版本五方一致 / git 状态 / 收录同步 ([4a83f0e](https://github.com/webkubor/dsh-bloom-theme/commit/4a83f0e65d264543b7e9c8adde866a3f1be78f94))
* **preflight:** 检查 minimumReleaseAge 豁免 —— 发了 6 个版本本机一个都装不上 ([d2be33f](https://github.com/webkubor/dsh-bloom-theme/commit/d2be33f899dec4c6b96f4d54ff6c60fe66cc8c3c))
* **release:** changelog 补 refactor / build 分节 ([bd1d07f](https://github.com/webkubor/dsh-bloom-theme/commit/bd1d07fbd56ed29327234437402c4985fe2ff02f))
* **release:** Release notes 自动补 commit body —— 原来只剩一行标题 ([5f80d17](https://github.com/webkubor/dsh-bloom-theme/commit/5f80d170fb373e283f4969d172cc7be4c4af16c2))
* **release:** 接 release-please——自动版本/PR/tag/changelog ([c2cde02](https://github.com/webkubor/dsh-bloom-theme/commit/c2cde02238966b2525133c575ff1f76a2da9519b))
* **release:** 用 发布用 PAT 替换默认 GITHUB_TOKEN（release-please 需要开 PR） ([fd3d569](https://github.com/webkubor/dsh-bloom-theme/commit/fd3d569a81bb0113ed59920215698d6dbd528cb2))
* **release:** 给 release PR 自动挂 auto-merge —— 日常发版零人工 ([dd7b254](https://github.com/webkubor/dsh-bloom-theme/commit/dd7b254ed2af417af983daba63879b0cea697dc4))
* require versioned showcase media for releases ([62d2f1a](https://github.com/webkubor/dsh-bloom-theme/commit/62d2f1a910dcfe52b76ac737bcbfffe8d0a534c2))
* use type-aware Scorecard scoring ([ef95aaf](https://github.com/webkubor/dsh-bloom-theme/commit/ef95aaf9d9f5892e81a74d79293ab0f4774b340f))
* use type-aware Scorecard scoring ([5604e40](https://github.com/webkubor/dsh-bloom-theme/commit/5604e40ef16428dc786d977ba1b41696322b2328))
* 加发布前自检与 GitHub Actions；README 补 FAQ 与已知限制 ([e48cfe4](https://github.com/webkubor/dsh-bloom-theme/commit/e48cfe41625a36722566e0ab1f8517d0b97aa01a))
* 推 v* tag 自动发 npm 并建 GitHub Release ([5480826](https://github.com/webkubor/dsh-bloom-theme/commit/5480826b1e4ce41af34a95e047290bfabc62f3a1))


### 🧱 重构

* **check:** 配色对比度改用 contrast-guard，删除重复实现 ([81849b4](https://github.com/webkubor/dsh-bloom-theme/commit/81849b4b7095557ed2c5b5da6a8af69c119e09e6))
* client.ts 2308 行拆成 10 个模块,浏览器侧产物改 esbuild 打包 ([24be367](https://github.com/webkubor/dsh-bloom-theme/commit/24be3679490ffaa585f4fcdc2afd9b7100cb943b))
* **css:** !important 从 53 降到 23，改走 token 与主题作用域 ([56293b9](https://github.com/webkubor/dsh-bloom-theme/commit/56293b9c2b6353192d748d03800f361bf2f161f8))
* **css:** 会话行去重，删掉压自己人的 !important ([9480706](https://github.com/webkubor/dsh-bloom-theme/commit/94807062fdf0f5162d8b67bf12c8e10622125ed0))
* **index:** revert to named export per dsh-client-ui-trajectory convention (apply function) ([ead2db3](https://github.com/webkubor/dsh-bloom-theme/commit/ead2db3c86b1227adfb943a6e0b543d6b937be2a))
* **switcher:** 语言只跟随 DSH，面板底部合并为一行 ([e8c404b](https://github.com/webkubor/dsh-bloom-theme/commit/e8c404b28bd20b063c31bf9962d2ef2d5a0357b9))
* 包名去掉 scope，@webkubor/dsh-bloom-theme → dsh-bloom-theme ([c6b27ae](https://github.com/webkubor/dsh-bloom-theme/commit/c6b27ae59c71353a78d42921b11e021294e221a8))

## [0.29.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.28.0...v0.29.0) (2026-11-19)


### ✨ Features

* **settings:** 细节配置迁入「设置 › Bloom 外观」，下拉瘦身 ([#140](https://github.com/webkubor/dsh-bloom-theme/issues/140)) ([44f5013](https://github.com/webkubor/dsh-bloom-theme/commit/44f501385235e5e1b3f6a28eadb20839f9344878))

## [0.28.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.27.0...v0.28.0) (2026-11-18)


### ✨ Features

* **release:** v0.28.0 — 15 套配色全量可选、动效一键控制与性能重构 ([0966d6d](https://github.com/webkubor/dsh-bloom-theme/commit/0966d6dc2879b288c1d30059fdb04638986ef63a))
* **starlight:** 为流星增加密度、速度与颜色配置 ([ac25b93](https://github.com/webkubor/dsh-bloom-theme/commit/ac25b93b833937372a7727bccfb2446caa2aa7c1))


### 🐛 Bug Fixes

* keep approval buttons out of the send-bead style ([a54f759](https://github.com/webkubor/dsh-bloom-theme/commit/a54f75948004bdb3364ff2787281eb18de5c58a7))
* keep approval buttons out of the send-bead style ([6b4c651](https://github.com/webkubor/dsh-bloom-theme/commit/6b4c6519368ba18a972b3a68ce5ecd60090f5430))
* prepare v0.28.0 release media and regressions ([924af04](https://github.com/webkubor/dsh-bloom-theme/commit/924af04539309ae0fc5b2493b2b84503fd48bf9e))
* prepare v0.28.0 release media and regressions ([260e1f9](https://github.com/webkubor/dsh-bloom-theme/commit/260e1f99662ce47df78a75306fa0ee4b317f25b3))
* **release:** restore unpublished 0.28.0 baseline ([c2e4dce](https://github.com/webkubor/dsh-bloom-theme/commit/c2e4dce8801d00909690b229924f5234267bb939))
* **switcher:** 动效开关与自动换色下拉框严格同宽同高同位 ([2836230](https://github.com/webkubor/dsh-bloom-theme/commit/2836230105171e92a08b97ef1a7c463b61270097))
* **switcher:** 菜单按视口夹取，触发器回到 v0.27.0 药丸与 leading 座位 ([645a6ab](https://github.com/webkubor/dsh-bloom-theme/commit/645a6ab6ee8abfb01ec7467b76b10e9b1b0f12c4))
* **switcher:** 菜单视口夹取、恢复 v0.27.0 观感、动效开关真正生效 ([1f95fc7](https://github.com/webkubor/dsh-bloom-theme/commit/1f95fc7f5940a0ac1388f652728987f3890325d0))
* **switcher:** 配色列表不再内层滚动、动效行与自动换色行协调 ([e7f5347](https://github.com/webkubor/dsh-bloom-theme/commit/e7f53477e42dba1caffef13f44e4f7abf15edd3c))
* **test:** slot 契约对齐 v0.28.0 —— 主题切换器挂到 conversation.session.header.corner ([860b5a5](https://github.com/webkubor/dsh-bloom-theme/commit/860b5a523cd23a90b0b9a843c3cdd23faef4267b))
* **test:** 持久化门禁改用花括号配对判定 try/catch —— 修掉安全代码被误判 ([c7d06f5](https://github.com/webkubor/dsh-bloom-theme/commit/c7d06f597b34bfa30af8b99554bd1bba998942fd))
* 切换器迁至会话头角座，插件页遮罩与 dshmarket 搜索头适配 ([3d253cf](https://github.com/webkubor/dsh-bloom-theme/commit/3d253cf3ab6d90aff0adc513e5640c3c53ce368c))


### 📝 Documentation

* add English troubleshooting guide ([#123](https://github.com/webkubor/dsh-bloom-theme/issues/123)) ([5c561e6](https://github.com/webkubor/dsh-bloom-theme/commit/5c561e6aab60462216fe0719e7f3f60984474ee3))
* renumber release steps ([2d42ec7](https://github.com/webkubor/dsh-bloom-theme/commit/2d42ec79282cafac0c35ccfbc2559ac55819553c))
* troubleshoot styling after a host update ([#127](https://github.com/webkubor/dsh-bloom-theme/issues/127)) ([1244d21](https://github.com/webkubor/dsh-bloom-theme/commit/1244d211ae74ac73321b03ec9daed27681cf060d))
* 守则与贡献指南改为会话头角座锚点（[#113](https://github.com/webkubor/dsh-bloom-theme/issues/113)） ([dfec43e](https://github.com/webkubor/dsh-bloom-theme/commit/dfec43ec9cd20b8ca80724ba5c576af0640125b6))
* 新增面向用户的排障指南 ([#120](https://github.com/webkubor/dsh-bloom-theme/issues/120)) ([5179d23](https://github.com/webkubor/dsh-bloom-theme/commit/5179d23c647f6e042d2d1e772c8f6cb50af244f6))
* 补充玻璃质感操作并修正诊断取值 ([#124](https://github.com/webkubor/dsh-bloom-theme/issues/124)) ([f8c012b](https://github.com/webkubor/dsh-bloom-theme/commit/f8c012bc2c32f43b0cfc3b6ce5edd088f5caa508))


### 🛠️ CI / Build

* add Scorecard PR maturity checks ([6473478](https://github.com/webkubor/dsh-bloom-theme/commit/6473478ccca15d4f929cae3999a9413f1211dff4))
* add Scorecard project maturity to PRs ([a2a506b](https://github.com/webkubor/dsh-bloom-theme/commit/a2a506b43cae54040db1c5474c10950864eaa14a))
* let patch releases reuse their minor line media ([8b7309a](https://github.com/webkubor/dsh-bloom-theme/commit/8b7309a89c59333f5c38ead811c119eb2cab1bc1))
* let patch releases reuse their minor line media ([ef7482d](https://github.com/webkubor/dsh-bloom-theme/commit/ef7482d6f092ee66ca5f9fe89fa1c7814dfe58f6))
* use type-aware Scorecard scoring ([ef95aaf](https://github.com/webkubor/dsh-bloom-theme/commit/ef95aaf9d9f5892e81a74d79293ab0f4774b340f))
* use type-aware Scorecard scoring ([5604e40](https://github.com/webkubor/dsh-bloom-theme/commit/5604e40ef16428dc786d977ba1b41696322b2328))

## [0.27.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.26.0...v0.27.0) (2026-11-07)


### ✨ Features

* add optical glass refraction lens ([4fca6f8](https://github.com/webkubor/dsh-bloom-theme/commit/4fca6f8ca73babda1343b81639f8760934c3740b))
* add palette-independent SVG fog masks ([50fee21](https://github.com/webkubor/dsh-bloom-theme/commit/50fee21cd26d27bc767e327063c9429cba0874a9))
* add privacy-safe feedback diagnostics ([9304a83](https://github.com/webkubor/dsh-bloom-theme/commit/9304a838b3e379f29df1ab9c7669b0d0da895394))
* add single and multicolour meteors ([9b9de2d](https://github.com/webkubor/dsh-bloom-theme/commit/9b9de2d14e19b29bb7de2ec7ba211c347cb604d2))
* add user-initiated screen capture ([68f4a45](https://github.com/webkubor/dsh-bloom-theme/commit/68f4a45673dd6ecea794d1d458c495233eb0209b))
* compact footer with feedback, stars and share actions ([486cf56](https://github.com/webkubor/dsh-bloom-theme/commit/486cf565789a96838262ea18b9c36e1e2b1b231d))
* enrich edge starlight in starry sky ([55f6a06](https://github.com/webkubor/dsh-bloom-theme/commit/55f6a0657fc99727459e1e7c4d3888e96232532d))
* make starry sky fireflies more visible ([54d5e44](https://github.com/webkubor/dsh-bloom-theme/commit/54d5e442d3ec2d0df5d4a794f0d20c924dc15c99))
* three glass materials with per-scheme ambience and themed surfaces ([d56e2a1](https://github.com/webkubor/dsh-bloom-theme/commit/d56e2a13fd7ad54a79314834ae817f59f2725cdd))
* validate release showcase media ([de9a13f](https://github.com/webkubor/dsh-bloom-theme/commit/de9a13f6533a6bdfe70cd63589f4816c56a37c91))


### 🐛 Bug Fixes

* align dark background with composer seat ([3eb52a5](https://github.com/webkubor/dsh-bloom-theme/commit/3eb52a5f096ea03d51bfc865dad4b66d7185a35c))
* align switcher within existing header clearance ([11a13b3](https://github.com/webkubor/dsh-bloom-theme/commit/11a13b386776c229d0ffa73d360fad98d6c5de4d))
* clarify unsupported screen capture fallback ([40e1f57](https://github.com/webkubor/dsh-bloom-theme/commit/40e1f57b36959f3d1662eea055caf1a733310d0b))
* include canvas diagnostics in all scope ([6f4b601](https://github.com/webkubor/dsh-bloom-theme/commit/6f4b601ee9088fc8720685c0b30fce498f944588))
* keep theme switcher clear of sidebar control ([74b2788](https://github.com/webkubor/dsh-bloom-theme/commit/74b2788779b2be92fc1dd133ff4a4db54d091426))
* limit background diagnostic selector details ([d60361d](https://github.com/webkubor/dsh-bloom-theme/commit/d60361d12ed0ff8dbab0806200ca432a2ccaf09c))
* preserve ambience when storage fails ([8e685d4](https://github.com/webkubor/dsh-bloom-theme/commit/8e685d44bd8eaf902593a8be17cb5890662a52f6))
* restore dark theme glow and background continuity ([cfd9d2a](https://github.com/webkubor/dsh-bloom-theme/commit/cfd9d2a1851dd39b641e8d294b97c90ebb485aa2))
* restore readable showcase and community badges ([9ae67f3](https://github.com/webkubor/dsh-bloom-theme/commit/9ae67f307aa19d74290ed106e28c36149ad9c20a))
* restore README media and community links ([8066965](https://github.com/webkubor/dsh-bloom-theme/commit/80669653012d6ef7d34ef37d012b097c6f6b3e58))
* serve showcase from stable media host ([6440510](https://github.com/webkubor/dsh-bloom-theme/commit/6440510b061a4338abafcfad6af5d3e3c76a348e))


### 📝 Documentation

* add 0.27.0 starry-sky showcase ([4bf1fb8](https://github.com/webkubor/dsh-bloom-theme/commit/4bf1fb879cfef52eee54aa52a1e11d07375054b5))
* add starry sky video and 0.27.0 showcase ([c43565e](https://github.com/webkubor/dsh-bloom-theme/commit/c43565e7a7c14643895f0790a4be4f61aa0aba7d))
* anchor showcase assets to release tag and record lessons ([11e1172](https://github.com/webkubor/dsh-bloom-theme/commit/11e1172667b6af670e8f7e2faf817dd5db18b254))
* clarify capture support and planned demo ([44a2bd4](https://github.com/webkubor/dsh-bloom-theme/commit/44a2bd44cc6d6fac9e5f731d2ce1554bbfc4c66c))
* clarify header clearance compatibility ([73ec374](https://github.com/webkubor/dsh-bloom-theme/commit/73ec3749386cd754f4e37e56e45ca81d65118833))
* clarify showcase version and quality metrics ([c9ba19d](https://github.com/webkubor/dsh-bloom-theme/commit/c9ba19d16b50973f010ca0db568c5e5a0f1598c7))
* correct showcase banner palette count ([35a7f8c](https://github.com/webkubor/dsh-bloom-theme/commit/35a7f8cd2822d885f2f37e7b02e68cb1a839a593))
* draft next version release notes ([fd434d5](https://github.com/webkubor/dsh-bloom-theme/commit/fd434d549c2c09b849a3a20272931f69062d56f9))
* embed playable demo in GitHub README ([d7ef81f](https://github.com/webkubor/dsh-bloom-theme/commit/d7ef81f0d89419ad6ff0474924485ac01444c236))
* embed playable product demo ([bd2ae1c](https://github.com/webkubor/dsh-bloom-theme/commit/bd2ae1caab3a0193376beb6a2112dfcc057e176d))
* record desktop capture verification limits ([9bf0e26](https://github.com/webkubor/dsh-bloom-theme/commit/9bf0e2615709590a877007a42869591bc9dc372e))
* restore verified theme strengths and metrics ([364608e](https://github.com/webkubor/dsh-bloom-theme/commit/364608e45ee11fc6732847640a7ce22f69e284a3))
* rewrite README around visuals and quick start ([a9a4595](https://github.com/webkubor/dsh-bloom-theme/commit/a9a45950ffd0dcfb87e8aaca6373dbb7577c3a9d))
* showcase full theme controls in release demo ([c73e894](https://github.com/webkubor/dsh-bloom-theme/commit/c73e8943e71d25577729847f89c53903db944e5c))


### 🎨 Styling

* compact material controls and align meteor row ([f83a22c](https://github.com/webkubor/dsh-bloom-theme/commit/f83a22c7686b32ce9830ecdc9258354c91d22ccc))


### 🛠️ CI / Build

* require versioned showcase media for releases ([62d2f1a](https://github.com/webkubor/dsh-bloom-theme/commit/62d2f1a910dcfe52b76ac737bcbfffe8d0a534c2))

## [0.26.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.25.1...v0.26.0) (2026-11-06)


### ✨ Features

* **meta:** 补齐插件管理器标题、简介与图标 ([d9dda1f](https://github.com/webkubor/dsh-bloom-theme/commit/d9dda1f7237a10e8b8c148277889782bf2aa8ebe))
* **starlight:** 引入物理羽化微光星辉粒子层，沉静点缀深色莫兰迪夜空 ([d697bf0](https://github.com/webkubor/dsh-bloom-theme/commit/d697bf0884d10275e55d0251553cb7bb67c1d78d))
* **starlight:** 改为右上角滑出的闪烁光点，对齐 ModelGo BucketSparkles ([961c81f](https://github.com/webkubor/dsh-bloom-theme/commit/961c81fd08a3eb4e7d8587a15002da23b56e156a))
* **starlight:** 落地 A 方案全屏星辰，加入防扎堆间距与深邃三层景深 ([1ffdbc7](https://github.com/webkubor/dsh-bloom-theme/commit/1ffdbc7e95b1242fec374083778bea20abc49c79))
* 补齐浅色星辉与背景层次，整理配色菜单并接入官方 Slot ([13d4a69](https://github.com/webkubor/dsh-bloom-theme/commit/13d4a691a1970b82a1276ccc634437af08d94b7d))


### 🐛 Bug Fixes

* **ambience:** 彻底清除底部光晕与鼠标光斑残留，保持暗色纯粹沉静 ([6f5a3b7](https://github.com/webkubor/dsh-bloom-theme/commit/6f5a3b7a5bcc9ccf5b8dc80e50a91bb18ee9c5a5))
* **glass:** 撤销输入卡与侧栏浮夸的彩色环境投影，压暗底部大色斑 ([62a7526](https://github.com/webkubor/dsh-bloom-theme/commit/62a752649ad979663729635d761306e65ce0001d))
* **update:** 提供「打开插件管理」一键跳转，消解桌面端更新交互断层 ([ff14467](https://github.com/webkubor/dsh-bloom-theme/commit/ff144677a5b56e39a2cee39e3712172dc5fcda02))

## [0.24.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.24.0...v0.24.1) (2026-11-04)


### 🩹 Fixes

* **glass:** 系统开启「降低透明度」时提示语写的是「柔和」，实际显示的是实底——改为与实际一致
* **glass:** 没手动选过档位时三个按钮全灰，看着像坏了——现在高亮实际生效的那一档


## [0.25.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.25.0...v0.25.1) (2026-11-05)


### 🩹 Fixes

* **switcher:** 玻璃小样重做——细条纹对照让三种材料一眼可辨：通透条纹清晰、柔和糊成雾面、实底完全不透 ([ac7dafa](https://github.com/webkubor/dsh-bloom-theme/commit/ac7dafa))


## [0.25.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.24.1...v0.25.0) (2026-11-05)


### ✨ Features

* **glass:** 三档玻璃改为三种材料——通透（毛玻璃+彩色环境影）、柔和（磨砂颗粒层）、实底（哑光脆边），浅色下不再收敛成同一个观感 ([ac7dafa](https://github.com/webkubor/dsh-bloom-theme/commit/ac7dafa))
* **switcher:** 玻璃档位改为三块实物小样 + 状态描述（aria-live），所见即所选 ([ac7dafa](https://github.com/webkubor/dsh-bloom-theme/commit/ac7dafa))


## [0.24.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.23.0...v0.24.0) (2026-11-04)


### ✨ Features

* **adaptive:** 对齐宿主的全部系统适配——降低透明度、增强对比度、强制颜色、鼠标焦点环、触屏行高、打印（补齐 8 类，Bloom 原来只跟了减少动效 1 类）([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))
* **glass:** 玻璃质感做成用户可调项——面板新增「通透 / 柔和 / 实底」三档，用户显式选择优先于系统开关 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))
* **adaptive:** 原生控件（复选框/单选/进度条）与滚动条跟莫兰迪配色，不再停在宿主品牌蓝 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))


### 🩹 Fixes

* **appearance:** 深浅状态交还宿主——有 ctx.theme 服务时调宿主 setTheme()，不再自己写 body 属性、不再存第二份 localStorage，消除双真源 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))
* **adaptive:** 鼠标操作时不再冒焦点环——原先 Bloom 的全局 :focus-visible!important 盖掉了宿主的 data-input-modality=pointer 处理 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))
* **css:** 触屏上可点行撑到 44px（对齐宿主）；菜单滚到底不再带动外层滚动 ([8455714](https://github.com/webkubor/dsh-bloom-theme/commit/8455714))


## [0.23.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.22.0...v0.23.0) (2026-11-04)


### ✨ Features

* **theme:** 修复社区反馈，新增银红与粉霞及自动换色 ([#93](https://github.com/webkubor/dsh-bloom-theme/issues/93)) ([a61ecbd](https://github.com/webkubor/dsh-bloom-theme/commit/a61ecbd854346f1f6238fe102508ef07025c6902))
* **update:** 支持宿主原位更新接口，并兼容旧版桌面端 ([#94](https://github.com/webkubor/dsh-bloom-theme/issues/94)) ([5b61019](https://github.com/webkubor/dsh-bloom-theme/commit/5b61019b0531ecf6908ade66b9ecbda1690f6754))
* 完善配色色系与面板功能，清理语言与元数据 ([#96](https://github.com/webkubor/dsh-bloom-theme/issues/96)) ([a3dce9b](https://github.com/webkubor/dsh-bloom-theme/commit/a3dce9b0344310aa6bc0a5f090f3f25ad2a155ed))


### 🐛 Bug Fixes

* **theme:** 撤回未通过视觉验收的天青浅色实底试点，恢复莫兰迪渐变、玻璃卡片和柔和光晕。
* **theme:** 修正轮换取色与会话切换重置、浮窗靠右停靠 ([#95](https://github.com/webkubor/dsh-bloom-theme/issues/95)) ([edf435b](https://github.com/webkubor/dsh-bloom-theme/commit/edf435bc9cbe8d982f92f12db131c7abade35544))

## [0.22.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.21.1...v0.22.0) (2026-11-03)


### ✨ Features

* **palette:** 新增「草色」嫩绿薄荷与「橙黄」饱和橘两套配色 ([7515869](https://github.com/webkubor/dsh-bloom-theme/commit/751586910b08ca1bdb1b9eaf9cf66c48916d20b8))


### 🐛 Bug Fixes

* **glass:** 输入卡 hover 不再上抬、侧栏右缘光带与浅色卡片光晕收敛 ([7b2f6eb](https://github.com/webkubor/dsh-bloom-theme/commit/7b2f6ebee76fb7a1a691a10bed9acf37883b7833))


### 🧱 重构

* **switcher:** 语言只跟随 DSH，面板底部合并为一行 ([e8c404b](https://github.com/webkubor/dsh-bloom-theme/commit/e8c404b28bd20b063c31bf9962d2ef2d5a0357b9))

## [0.21.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.21.0...v0.21.1) (2026-11-03)


### 📝 Documentation

* add theme-aware Star History charts to bilingual READMEs ([fb81f4d](https://github.com/webkubor/dsh-bloom-theme/commit/fb81f4d81aa57854d6450d4bc9b87f6d4df9b711))

## [0.21.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.20.1...v0.21.0) (2026-11-03)


### ✨ Features

* **switcher:** 逐行错峰入场 + 目录引导点填掉中段空白 ([#88](https://github.com/webkubor/dsh-bloom-theme/issues/88)) ([36f1c12](https://github.com/webkubor/dsh-bloom-theme/commit/36f1c12391127858cbc404a30dfd10fc06d19790))

## [0.20.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.20.0...v0.20.1) (2026-11-01)


### 🐛 Bug Fixes

* **switcher:** 打开面板时的系统蓝焦点框、色点玻璃质感、诗句收敛 ([#83](https://github.com/webkubor/dsh-bloom-theme/issues/83)) ([20b4ebe](https://github.com/webkubor/dsh-bloom-theme/commit/20b4ebe12c06a2f802768629db9dfa57eb919e8b))

## [0.20.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.19.2...v0.20.0) (2026-11-01)


### ✨ Features

* **motion:** 面板入场可重播、版本区块同框滑动、补回弹曲线 ([#81](https://github.com/webkubor/dsh-bloom-theme/issues/81)) ([2a7ebd3](https://github.com/webkubor/dsh-bloom-theme/commit/2a7ebd36baef39a03322e8f4b562a7f9692e1690))

## [0.19.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.19.1...v0.19.2) (2026-10-31)


### 🐛 Bug Fixes

* **locale:** ctx.locale 是 Proxy 属性，未声明 inject 时读取直接抛 ([50bae91](https://github.com/webkubor/dsh-bloom-theme/commit/50bae91d872795fc5d9a82b7660a9afb222f6dc3))

## [0.19.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.19.0...v0.19.1) (2026-10-31)


### 🐛 Bug Fixes

* **i18n:** 语言改走 DSH 的 locale 服务，不再自建一套 ([#75](https://github.com/webkubor/dsh-bloom-theme/issues/75)) ([eef0b22](https://github.com/webkubor/dsh-bloom-theme/commit/eef0b22edc9ec3c484236b35b480cab4ebe7c9d3))

## [0.19.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.5...v0.19.0) (2026-10-30)


### ✨ Features

* **version:** 版本提示改读桌面应用版本，并加宿主形态标签 ([#72](https://github.com/webkubor/dsh-bloom-theme/issues/72)) ([c94b89e](https://github.com/webkubor/dsh-bloom-theme/commit/c94b89ef8eb38df6fc3a9e2238d38830acf3e523))

## [0.18.5](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.4...v0.18.5) (2026-10-29)


### 📝 Documentation

* clone 命令改用 SSH ([ab51f99](https://github.com/webkubor/dsh-bloom-theme/commit/ab51f997e4d716a6e1e208a9c633f691d4c073e3))

## [0.18.4](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.3...v0.18.4) (2026-10-29)


### 🐛 Bug Fixes

* clarify desktop plugin update guidance ([#63](https://github.com/webkubor/dsh-bloom-theme/issues/63)) ([dac4554](https://github.com/webkubor/dsh-bloom-theme/commit/dac4554cb3b676a72fd4cd7eafd5098fdc89706d))

## [0.18.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.2...v0.18.3) (2026-10-25)


### 📝 Documentation

* README 补快速开始、徽章精简至 6，加 AGENTS.md / SECURITY.md ([7400fa5](https://github.com/webkubor/dsh-bloom-theme/commit/7400fa5a8bca60fd8259d04f823482ba8fc8b7b7))

## [0.18.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.1...v0.18.2) (2026-10-24)


### 🐛 Bug Fixes

* **table:** 宽表不再越界——表格容器补 overflow-x:auto(fixes [#52](https://github.com/webkubor/dsh-bloom-theme/issues/52), fixes [#48](https://github.com/webkubor/dsh-bloom-theme/issues/48)) ([30ef10d](https://github.com/webkubor/dsh-bloom-theme/commit/30ef10d7a4b0982fd5b2c9f34d3a5f842cc95bdd))
* **table:** 宽表不再越界([#52](https://github.com/webkubor/dsh-bloom-theme/issues/52) [#48](https://github.com/webkubor/dsh-bloom-theme/issues/48)) ([30ef10d](https://github.com/webkubor/dsh-bloom-theme/commit/30ef10d7a4b0982fd5b2c9f34d3a5f842cc95bdd))
* **table:** 层叠加固——双写属性选择器压过 DSH 的 .md-table-wide hidden ([46adc6c](https://github.com/webkubor/dsh-bloom-theme/commit/46adc6c05c3c01ad4b55a8ecbb1c3adca7f86305))
* **table:** 表格容器补 overflow-x:auto——宽表不再戳穿聊天气泡,多列格线不再越界变形 ([4ab9be9](https://github.com/webkubor/dsh-bloom-theme/commit/4ab9be9d12bc61a5ed0ba43830dc376080af7869))

## [0.18.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.18.0...v0.18.1) (2026-10-18)


### 🐛 Bug Fixes

* **release:** 自动解除机器人 review thread 阻塞并添加定时发版巡检 ([39a792c](https://github.com/webkubor/dsh-bloom-theme/commit/39a792cba9c9e89c69092dcc1715251dcd6fe56f))

## [0.18.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.6...v0.18.0) (2026-10-18)


### ✨ Features

* **i18n:** integrate three-language switching and regression fixes ([#53](https://github.com/webkubor/dsh-bloom-theme/issues/53)) ([768a822](https://github.com/webkubor/dsh-bloom-theme/commit/768a82246359f224dedd9d40c14b4e183c82253e))
* 界面语言切换（中文 / English / Русский） ([2ae2b31](https://github.com/webkubor/dsh-bloom-theme/commit/2ae2b3107b626bff89fd272447978d64206c78f9))


### 🐛 Bug Fixes

* **i18n:** honor selected language across updates and sharing ([ce0e38d](https://github.com/webkubor/dsh-bloom-theme/commit/ce0e38d7bb7dabd64ad6ba13948be988bcf8a1c1))

## [0.17.6](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.5...v0.17.6) (2026-10-12)


### 🐛 Bug Fixes

* **release:** auto-merge 挂不上时兜底直接合并 ([82c1b58](https://github.com/webkubor/dsh-bloom-theme/commit/82c1b58d07b29927b8334d9803bb13f89c69f36e))
* **release:** blocked 不再一读到就判死 ([b848b5b](https://github.com/webkubor/dsh-bloom-theme/commit/b848b5b1dbf4eb0e1ef1891ce5c3fcf775556948))
* **release:** mergeable_state 是异步的，unknown 要等而不是放弃 ([37eb794](https://github.com/webkubor/dsh-bloom-theme/commit/37eb79419348364c4457d4d1c36b029e36c8a721))
* **release:** 以 mergeable_state 为门，不再等所有 check 跑完 ([eb415bc](https://github.com/webkubor/dsh-bloom-theme/commit/eb415bc9c60c8e7fc3b181a80e803d0198e51709))
* **release:** 删掉 checks.listForRef 那层判据，只认 mergeable_state ([76d9685](https://github.com/webkubor/dsh-bloom-theme/commit/76d9685c72d7943f3ec5b56da0a3d807241874fa))
* **release:** 等 check 跑完再挂 auto-merge ([0ec4e4c](https://github.com/webkubor/dsh-bloom-theme/commit/0ec4e4cc1a9a9ecfc30b12cd7210962185f26e2c))

## [0.17.5](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.4...v0.17.5) (2026-10-12)


### 🐛 Bug Fixes

* **release:** auto-merge 改用 PR_PAT —— GITHUB_TOKEN 调不动这个 mutation ([f2f4762](https://github.com/webkubor/dsh-bloom-theme/commit/f2f4762de759dd7c6884db0e28dcd0c9c2f18de3))
* **release:** auto-merge 的 head 过滤写错 + 让 release PR 自己重编产物 ([be2b423](https://github.com/webkubor/dsh-bloom-theme/commit/be2b423e7bf5dbb2865d2fa9fb4343a9bc36c348))
* **release:** 去掉自拼的 remote URL —— 它覆盖掉 checkout 配好的凭据导致 404 ([8c85b67](https://github.com/webkubor/dsh-bloom-theme/commit/8c85b67096c376eb706011047288d27949dac81c))
* **release:** 启用 auto-merge 改走 GraphQL —— REST 里没有这个端点 ([0b80199](https://github.com/webkubor/dsh-bloom-theme/commit/0b80199ddfa9687dc1770f634c573f2758f96d76))
* **release:** 重编产物的推送改用 PR_PAT —— GITHUB_TOKEN 会把 CI 变成 action_required ([5c3c118](https://github.com/webkubor/dsh-bloom-theme/commit/5c3c1189a14beddf8ddd9633bc3317c1f46bbca1))


### 🛠️ CI / Build

* **release:** 给 release PR 自动挂 auto-merge —— 日常发版零人工 ([dd7b254](https://github.com/webkubor/dsh-bloom-theme/commit/dd7b254ed2af417af983daba63879b0cea697dc4))

## [0.17.4](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.3...v0.17.4) (2026-10-12)


### 🐛 Bug Fixes

* **install-copy:** 安装/升级文案不再指向已退役的 web profile ([27d7e24](https://github.com/webkubor/dsh-bloom-theme/commit/27d7e24d1fd6e70b8dc31c570032066f5e82403e))

## [0.17.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.2...v0.17.3) (2026-10-08)


### 🐛 Bug Fixes

* DSH 0.2.0 三处适配 —— 设置入口漂移 / 发送键 token / 版本桥换名 ([#41](https://github.com/webkubor/dsh-bloom-theme/issues/41)) ([8a9b667](https://github.com/webkubor/dsh-bloom-theme/commit/8a9b66703d09a16a52337a9925e6cf060b57e704))
* **preflight:** 变体数判据别钉死 —— eight 之后没人跟着改成 ten ([db9656b](https://github.com/webkubor/dsh-bloom-theme/commit/db9656b6fed7f318dfd1614dcc5051f1c4961971))


### 📝 Documentation

* **release:** 0.17.3 配图 —— 整页明暗 + 发送键修复特写 ([47c1765](https://github.com/webkubor/dsh-bloom-theme/commit/47c1765405c55527677e75e672594b1eec02590b))

## [0.17.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.1...v0.17.2) (2026-10-02)


### 🐛 Bug Fixes

* **dev:** watch-deploy 默认 profile 从 desktop-local 改回 desktop ([53e7a25](https://github.com/webkubor/dsh-bloom-theme/commit/53e7a25e7f03235d06ccfa86c61d19d262878b0b))
* **scripts:** desktop-profile 从 desktop-local 改回 desktop ([84bc13f](https://github.com/webkubor/dsh-bloom-theme/commit/84bc13f40c72e0a0b640a41b1b74493dd5e7eec5))

## [0.17.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.17.0...v0.17.1) (2026-10-02)


### 🐛 Bug Fixes

* 桌面端底色被宿主压成透明 —— 实底与氛围层移进 body::before ([#39](https://github.com/webkubor/dsh-bloom-theme/issues/39)) ([81370db](https://github.com/webkubor/dsh-bloom-theme/commit/81370dbdd31d597bcbe4e8c610210a3279ecddeb))


### 📝 Documentation

* 把「web profile / 3080」的过时说法全部改到桌面端 ([ca67902](https://github.com/webkubor/dsh-bloom-theme/commit/ca67902634dbb383d68432673ec114f5f7a33977))

## [0.17.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.16.0...v0.17.0) (2026-10-02)


### ✨ Features

* 桌面端优先 —— DSH 0.2.0 适配 + 漂移门禁 + 用户公告 ([#36](https://github.com/webkubor/dsh-bloom-theme/issues/36)) ([423a162](https://github.com/webkubor/dsh-bloom-theme/commit/423a162617530ac2d81b06f8ea057977be4b332c))

## [0.16.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.15.1...v0.16.0) (2026-09-29)


### ✨ Features

* **motion:** 在跑的步骤接管主题色 —— 扫光的颜色从灰换成 Bloom 三色 ([3f493af](https://github.com/webkubor/dsh-bloom-theme/commit/3f493af06e289a8700c0ace6eaeb8eee9d578c82))


### 🐛 Bug Fixes

* **light:** 消息气泡的玻璃边在浅色下等于没画 ([e47cc01](https://github.com/webkubor/dsh-bloom-theme/commit/e47cc01f0fa1a4add5c5d9a6abadc064d5f13f17))
* **motion:** 撤掉在跑步骤上的胶囊底色 —— 状态不靠盒子说话 ([964af4a](https://github.com/webkubor/dsh-bloom-theme/commit/964af4ab6e289c68596540b5ae90f69741de1e6e))
* **motion:** 重新接上轮次状态的三色光谱 —— DSH 换名后渐变静默消失了 ([8d26427](https://github.com/webkubor/dsh-bloom-theme/commit/8d26427d3473cb3ece3772fd4922ce04b9c4b8ef))
* **release:** 补上第 4 处版本副本的闸门 —— lib/client.js 编译产物 ([56fed4b](https://github.com/webkubor/dsh-bloom-theme/commit/56fed4ba9bd32d51dcebeb8cb3de0730b58f7ce2))
* **ui:** 子串选择器自叠 —— 修掉「盒中盒」与「直角黑盒 chip」两处 ([e5094bb](https://github.com/webkubor/dsh-bloom-theme/commit/e5094bb393191f5157cf9bd732557b4efe7c1003))

## [0.15.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.15.0...v0.15.1) (2026-09-28)


### 🐛 Bug Fixes

* 空状态画布浮动 + 热重载轮询刷 404 ([3d940bb](https://github.com/webkubor/dsh-bloom-theme/commit/3d940bb6c48fd73512bd4b0d83b37dd881c057b9)), closes [#31](https://github.com/webkubor/dsh-bloom-theme/issues/31) [#32](https://github.com/webkubor/dsh-bloom-theme/issues/32)


### 📝 Documentation

* 安装命令改为官方 npx 写法 ([2c2b27b](https://github.com/webkubor/dsh-bloom-theme/commit/2c2b27b6262eb77a631e012042b51d2d4407b777))
* 底部推荐区改为一张全家桶预览图 + 一行装齐命令 ([9b88b82](https://github.com/webkubor/dsh-bloom-theme/commit/9b88b82b83607e474a21b9b9f22545bb62c911cc))

## [0.15.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.14.0...v0.15.0) (2026-09-27)


### ✨ Features

* **aurora/cinnabar:** 鼠标跟随光斑，0.15 唯一的亮点 ([40f85e1](https://github.com/webkubor/dsh-bloom-theme/commit/40f85e1))


### 🐛 Bug Fixes

* **tokens:** 把 --bloom-cursor-x/y 写进 token 清单（通过 check.mjs 的变量未定义闸门） ([638d2cc](https://github.com/webkubor/dsh-bloom-theme/commit/638d2cc))

## [0.14.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.13.4...v0.14.0) (2026-09-25)


### ✨ Features

* **types:** export generated TypeScript declarations in package.json ([ed65888](https://github.com/webkubor/dsh-bloom-theme/commit/ed65888b27cb82c02514fd91aa9ae1af331eac21))


### 🐛 Bug Fixes

* **route:** 优化 DSH 版本检测端点错误捕获与类型保护 (0.13.4) ([788b010](https://github.com/webkubor/dsh-bloom-theme/commit/788b010490ca419821f221a5534793f097599fa1))


### 📝 Documentation

* add suite matrix to README, add llms.txt and screenshots.json ([5916736](https://github.com/webkubor/dsh-bloom-theme/commit/59167364c65c1222ea797ec89f9916e7b87056a7))


### 🛠️ CI / Build

* **npm:** 将 Bloom Theme 发布切换到 OIDC ([81ab8a0](https://github.com/webkubor/dsh-bloom-theme/commit/81ab8a08d6f5c23d2853663a9dab5774f85e5798))

## [0.13.4](https://github.com/webkubor/dsh-bloom-theme/compare/v0.13.3...v0.13.4) (2026-09-18)


### 🐛 Bug Fixes

* **deploy:** 两条部署链路都还指着旧 scope，同步进了没人读的目录 ([bd79424](https://github.com/webkubor/dsh-bloom-theme/commit/bd794248233ba9bd4247773982d3e6a9738fe6eb))
* **route:** 优化 DSH 版本检测端点错误捕获与类型保护


### 🧱 重构

* 包名去掉 scope，@webkubor/dsh-bloom-theme → dsh-bloom-theme ([c6b27ae](https://github.com/webkubor/dsh-bloom-theme/commit/c6b27ae59c71353a78d42921b11e021294e221a8))

## [0.13.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.13.2...v0.13.3) (2026-09-15)


### 🐛 Bug Fixes

* **stats:** 中文名从 lib/client.js 读，别再抄第二份 ([e26bfc5](https://github.com/webkubor/dsh-bloom-theme/commit/e26bfc5578931068011a72dcb99458757fb03403))


### 📝 Documentation

* **brand:** 重做 banner —— 旧图上印着「4 VARIANTS」，现在是 10 套 ([fb751b9](https://github.com/webkubor/dsh-bloom-theme/commit/fb751b99e8a29cafcd6d03c815542fe1d0649e80))
* **readme:** 指一下同作者的 dsh-llm-hub，并修正安装命令 ([bce16ba](https://github.com/webkubor/dsh-bloom-theme/commit/bce16ba2c2d1d451e31edf95628062f2a46e229e))
* **screenshots:** 落霞/青莲重拍成和另外八张同尺寸，配色表列宽拉齐 ([119562f](https://github.com/webkubor/dsh-bloom-theme/commit/119562fad98db95deb962133f56e16be26a771ba))
* **screenshots:** 补拍落霞与青莲，配色表终于是十套 ([486477f](https://github.com/webkubor/dsh-bloom-theme/commit/486477f9f2aa4678f809c6656cfbd32963866e77))

## [0.13.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.13.1...v0.13.2) (2026-09-15)


### 🐛 Bug Fixes

* **share:** 分享文案补上 boot graph 那一步，装进去才会生效 ([9c8de6c](https://github.com/webkubor/dsh-bloom-theme/commit/9c8de6c00fbf3d2d326b1485cd4f0e625dfbf07c))

## [0.13.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.13.0...v0.13.1) (2026-09-15)


### 🐛 Bug Fixes

* **switcher:** 底栏三个入口换成描边图标，不再用 emoji ([2120446](https://github.com/webkubor/dsh-bloom-theme/commit/21204469855eabd636dc731a41d7f19a2fb21dea))

## [0.13.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.12.0...v0.13.0) (2026-09-15)


### ✨ Features

* **palette:** 十套配色改中国风命名，右列换成出处诗句 ([8785106](https://github.com/webkubor/dsh-bloom-theme/commit/878510635fb6af5e042f357105a92d05013f4e36))
* **switcher:** 诗句上渐变色，底部加「分享」一键复制安装说明 ([50c3923](https://github.com/webkubor/dsh-bloom-theme/commit/50c39238eeefcbce17fab1e0e97c30246db82d03))


### 🐛 Bug Fixes

* **scripts:** 脱敏脚本连拍第二张必然误报 ([93e304a](https://github.com/webkubor/dsh-bloom-theme/commit/93e304a60f8ebe2c77124e8744ac41604973474a))
* **version:** 面板显示 DSH 真实版本号，「填入」改成替换而不是追加 ([0db5e45](https://github.com/webkubor/dsh-bloom-theme/commit/0db5e45b5f1291c3bb7fe5df752b1a205ae93bf6))

## [0.12.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.11.0...v0.12.0) (2026-09-10)


### ✨ Features

* **check:** 截图脱敏做成闸门，不再靠"记得检查一遍" ([80b6141](https://github.com/webkubor/dsh-bloom-theme/commit/80b61417ca2a7e276d6442814198ccdc2c674122))
* **palette:** 加薰衣草紫 —— 第 10 套莫兰迪配色 ([3b8f484](https://github.com/webkubor/dsh-bloom-theme/commit/3b8f4847b8915fcecaec93df03856ee3254ea2fa))


### 📝 Documentation

* **contributing:** 发版说明必须配图（owner 2026-09-10 要求） ([3b8f484](https://github.com/webkubor/dsh-bloom-theme/commit/3b8f4847b8915fcecaec93df03856ee3254ea2fa))
* **contributing:** 截图必须先脱敏 + 加脱敏脚本 ([ff184a6](https://github.com/webkubor/dsh-bloom-theme/commit/ff184a66563b77b5d8468423f4f1e743d50a22f3))

## [0.11.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.10.0...v0.11.0) (2026-09-10)


### ✨ Features

* **css:** 去硬边框改光感，侧栏冷光改为向外投 ([279942c](https://github.com/webkubor/dsh-bloom-theme/commit/279942cc0f622933705411943971434023396e38))
* **css:** 输入卡三态 —— 静置呼吸 / 聚焦收紧 / 执行中流光绕边 ([1b05f31](https://github.com/webkubor/dsh-bloom-theme/commit/1b05f316a5d2968ebdde52a6340df6480a38104c))
* **switcher:** 有新版时在触发器上点一个圆点 ([6c83134](https://github.com/webkubor/dsh-bloom-theme/commit/6c831344887529bdc3e34083cf980d3e857d64d1))
* **switcher:** 面板按设计图重做 —— 加标题栏与分组，版本信息收起 ([9a94b78](https://github.com/webkubor/dsh-bloom-theme/commit/9a94b78433577db802c7e82ad6f2df45ff3aaefe))


### 🐛 Bug Fixes

* **check:** 裸反引号判据是假阴性，反而漏掉它要抓的 bug ([0fad557](https://github.com/webkubor/dsh-bloom-theme/commit/0fad557009f4d01b7b628ac0a33785fdd7964c82))
* **css:** 侧栏 18 条组标题光带删掉，分组只靠留白 ([bc353d2](https://github.com/webkubor/dsh-bloom-theme/commit/bc353d24329a21aacfe0c73409a68a4df79dc0e6))
* **css:** 顶栏光带打错了元素，"像被玻璃劈开" ([cd6657f](https://github.com/webkubor/dsh-bloom-theme/commit/cd6657f864b18366582a6db7ae73572d13f9f3d7))
* **updater:** dist-tags 端点没有 CORS 头，浏览器里取不到 ([8bfd084](https://github.com/webkubor/dsh-bloom-theme/commit/8bfd084924872cab71bc5d49aa9afcaf919b24fe))
* **updater:** respect host-managed DSH versions ([86139c0](https://github.com/webkubor/dsh-bloom-theme/commit/86139c0f1fcb18429db1a6f495f9426013a0b75b))


### 🧱 重构

* **css:** !important 从 53 降到 23，改走 token 与主题作用域 ([56293b9](https://github.com/webkubor/dsh-bloom-theme/commit/56293b9c2b6353192d748d03800f361bf2f161f8))
* **css:** 会话行去重，删掉压自己人的 !important ([9480706](https://github.com/webkubor/dsh-bloom-theme/commit/94807062fdf0f5162d8b67bf12c8e10622125ed0))

## [0.10.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.9.1...v0.10.0) (2026-09-10)


### ✨ Features

* **switcher:** 下拉里加深浅外观切换，顺手压紧版本区 ([6004934](https://github.com/webkubor/dsh-bloom-theme/commit/6004934b7997710d1ee022787db81a395880aaff))
* **switcher:** 浮动形态可拖动 + 位置记忆（closes [#14](https://github.com/webkubor/dsh-bloom-theme/issues/14)） ([fac721b](https://github.com/webkubor/dsh-bloom-theme/commit/fac721b4c3115678feaa8f2482180b85f7e2bab5))

## [0.9.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.9.0...v0.9.1) (2026-09-10)


### 🐛 Bug Fixes

* **check:** 校验 exports 声明的入口真的存在于产物（closes [#19](https://github.com/webkubor/dsh-bloom-theme/issues/19)） ([4599621](https://github.com/webkubor/dsh-bloom-theme/commit/45996218af61529ebc422bc239d4919182ad78f1))
* **glass:** 输入卡玻璃移到 ::before，不再破坏后代 fixed 定位（closes [#15](https://github.com/webkubor/dsh-bloom-theme/issues/15)） ([951cd7e](https://github.com/webkubor/dsh-bloom-theme/commit/951cd7e980f0f6a1f36307bb81f315428ba9c29c))
* **tokens:** button-primary-dimmed 取 bg，恢复「fill 上的文字色」官方语义（closes [#16](https://github.com/webkubor/dsh-bloom-theme/issues/16)） ([dbec920](https://github.com/webkubor/dsh-bloom-theme/commit/dbec920af86920bfe809d04833ba456c4aebe018)) —— 根因分析与首个修复来自 [@StvLi](https://github.com/StvLi)（[#17](https://github.com/webkubor/dsh-bloom-theme/pull/17)）

## [0.8.8](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.7...v0.8.8) (2026-08-24)


### 🐛 Bug Fixes

* **banner:** 升级命令必须带具体版本号 —— [@latest](https://github.com/latest) 时好时坏 ([9b3d32e](https://github.com/webkubor/dsh-bloom-theme/commit/9b3d32e64e22924a2e505befdea73b14ce1f79cd))

## [0.8.7](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.6...v0.8.7) (2026-08-24)


### 🐛 Bug Fixes

* **banner:** 升级命令改用 add —— up [@latest](https://github.com/latest) 装不上刚发布的版本 ([d74c9e0](https://github.com/webkubor/dsh-bloom-theme/commit/d74c9e041b1820d024110f84ade72533035bc326))

## [0.8.6](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.5...v0.8.6) (2026-08-24)


### 🛠️ CI / Build

* **preflight:** 检查 minimumReleaseAge 豁免 —— 发了 6 个版本本机一个都装不上 ([d2be33f](https://github.com/webkubor/dsh-bloom-theme/commit/d2be33f899dec4c6b96f4d54ff6c60fe66cc8c3c))

## [0.8.5](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.4...v0.8.5) (2026-08-24)


### 🐛 Bug Fixes

* **ci:** enrich-release 在 CI 里静默失效 —— shallow clone 拿不到上一个 tag ([95947f9](https://github.com/webkubor/dsh-bloom-theme/commit/95947f9a4e1f24fc8e7a46d03d15594eeca7c63c))

## [0.8.4](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.3...v0.8.4) (2026-08-24)


### 🛠️ CI / Build

* **release:** Release notes 自动补 commit body —— 原来只剩一行标题 ([5f80d17](https://github.com/webkubor/dsh-bloom-theme/commit/5f80d170fb373e283f4969d172cc7be4c4af16c2))

## [0.8.3](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.2...v0.8.3) (2026-08-24)


### 🐛 Bug Fixes

* **switcher:** 复制/检查按钮改就地反馈 —— 原来点了像没反应 ([b6ae5ad](https://github.com/webkubor/dsh-bloom-theme/commit/b6ae5adf3186aeb41dae14cbdbac3a20cb33553e))

## [0.8.2](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.1...v0.8.2) (2026-08-24)


### 🐛 Bug Fixes

* **switcher:** 「复制升级命令」按钮在 180px 下拉里折成两行 ([c495a01](https://github.com/webkubor/dsh-bloom-theme/commit/c495a013e8322c3e3c6c5d5d1d2165343d390809))


### 📝 Documentation

* 修正 README 的构建说明 —— 教了一个已删除的命令 ([a9522ad](https://github.com/webkubor/dsh-bloom-theme/commit/a9522ad501137299e2d02e181e3a2c5aed714698))
* 推广帖草稿重写 + 新增 npm run stats,对外数字一律现拿 ([7ca031f](https://github.com/webkubor/dsh-bloom-theme/commit/7ca031f467f7629110178a61dbb375ee288d24ba))


### 🛠️ CI / Build

* **preflight:** 加第 5 组 —— 本地 DSH profile 装的版本 ([5d64350](https://github.com/webkubor/dsh-bloom-theme/commit/5d64350623a37595b816bb4327ba0b79577fe27e))

## [0.8.1](https://github.com/webkubor/dsh-bloom-theme/compare/v0.8.0...v0.8.1) (2026-08-24)


### 🐛 Bug Fixes

* **theme:** 状态色 secondary 语义误解 + 选中卡白边;审计判据改为「是否比原生差」 ([278706b](https://github.com/webkubor/dsh-bloom-theme/commit/278706b4b44cc50b2c2f9855a87148ef610cc519))


### 📝 Documentation

* **assets:** 重截 17 张展示图 —— 配色改动后旧图已不准 ([4603fe8](https://github.com/webkubor/dsh-bloom-theme/commit/4603fe830e27ec420213f3e161d7db96f623fdb8))


### 🛠️ CI / Build

* **preflight:** 收录检查识别在途 PR,不被第三方合并节奏阻塞 ([7312793](https://github.com/webkubor/dsh-bloom-theme/commit/7312793f9651d547950cb9d287338a56b035c8aa))
* **preflight:** 新增发版前检查 —— 版本五方一致 / git 状态 / 收录同步 ([4a83f0e](https://github.com/webkubor/dsh-bloom-theme/commit/4a83f0e65d264543b7e9c8adde866a3f1be78f94))
* **release:** changelog 补 refactor / build 分节 ([bd1d07f](https://github.com/webkubor/dsh-bloom-theme/commit/bd1d07fbd56ed29327234437402c4985fe2ff02f))


### 🧱 重构

* client.ts 2308 行拆成 10 个模块,浏览器侧产物改 esbuild 打包 ([24be367](https://github.com/webkubor/dsh-bloom-theme/commit/24be3679490ffaa585f4fcdc2afd9b7100cb943b))

## [0.8.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.7.0...v0.8.0) (2026-08-24)


### ⚠ BREAKING CHANGES

* 移除 `/bloom stats` 命令与顶栏「💎 统计」胶囊。该功能的展示层 从未真正工作过(始终显示硬编码示例数据),不提供替代品。需要代码统计请用专门的 工具(如 tokei / cloc / scc)。

### ✨ Features

* 移除代码统计卡 —— 它展示的一直是硬编码假数据 ([3c35468](https://github.com/webkubor/dsh-bloom-theme/commit/3c35468208d0a7f4da0410806684c2814739949c))


### 🐛 Bug Fixes

* **ci:** 删掉撞 npm 生命周期钩子的 publish script —— v0.7.0 发布标红的原因 ([784e73d](https://github.com/webkubor/dsh-bloom-theme/commit/784e73df09caf03622dfa3d8d0cf958fe6711f38))

## [0.7.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.6.0...v0.7.0) (2026-08-24)


### ✨ Features

* 「↓ 下载 PNG」按钮玻璃化（#dsh-bloom-stats-pop .dl） ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* Bloom 下拉底部 DSH 升级检查区块 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))


### 🐛 Bug Fixes

* **a11y:** 22 个 token 在 7 个变体回落 DSH 原生值 + 对比度全量补齐 ([fbd2f8a](https://github.com/webkubor/dsh-bloom-theme/commit/fbd2f8ac55c72785143ef615a8d88e911879e772))
* **glass:** 侧栏玻璃改走 ::before,修掉自己造成的设置面板布局回归 ([987094d](https://github.com/webkubor/dsh-bloom-theme/commit/987094d11b07ea801fb7dfa7203a2f211af7c8e8))
* **menu:** Bloom 下拉 z-index 10000 → 99999 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **menu:** 模型选择器背景更深不透明 ([f487ad6](https://github.com/webkubor/dsh-bloom-theme/commit/f487ad6a9c8d68340e6dec236485f7d40518280a))
* **theme:** 白边、tab 色块与蓝色选中态 —— 五处主题没接管到的地方 ([c5cc0e3](https://github.com/webkubor/dsh-bloom-theme/commit/c5cc0e36460d674a3c75594da2208c94893176be))


### 📝 Documentation

* **changelog:** 删掉手写的 0.6.1 段落 —— 死链且结论有错 ([fbd0ddf](https://github.com/webkubor/dsh-bloom-theme/commit/fbd0ddf57b7a5d7d3f2ae0a97cffe3b36e96570c))
* 发版流程收归 release-please,补 08-24 根因复盘 ([0f5ff97](https://github.com/webkubor/dsh-bloom-theme/commit/0f5ff97e2ef266a29e3327f5146f5713136638c7))


### 🛠️ CI / Build

* **check:** 版本真源 / 选择器稳定性 / 范围边界三组闸门 ([5c00744](https://github.com/webkubor/dsh-bloom-theme/commit/5c007443ca42ed1ec65dc2c8dcc0956162cb403e))

## [0.6.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.5.0...v0.6.0) (2026-08-23)

### ✨ 新功能
- **8 套莫兰迪配色**（原有 4 + 新增 4：鼠尾草 Sage / 暖石 Stone / 青金 Lapis / 琥珀 Amber），全部用 OKLCH 调色，亮暗自适应一键切换
- **磨砂玻璃面板默认常开**：侧栏/气泡/输入卡/菜单/选择器全部半透 + backdrop 模糊 + 玻璃边缘高光，明暗两档透明度自适应
- **微交互动效系统**：菜单入场、选中色条滑入、hover / 按压反馈；全站统一时长/缓动 token（`--bloom-dur-*` / `--bloom-ease`），尊重 `prefers-reduced-motion`
- **版本/更新指示**：下拉底部显示当前版本（`Bloom v0.5.0` → `v0.6.0`），npm 有新版亮「↑ vX」徽标跳转 Release 页
- **一键代码统计卡（可秀）**：`/bloom stats` 读取本地 git 仓库，输出可分享的开发统计（行数/文件/提交/连击/语言分布）；`--card` 生成自包含 HTML 卡；顶栏配色按钮左侧的「💎 统计」胶囊悬停预览 + 一键下载 PNG（**卡片跟随当前主题**，accent / 背景 / 文字全从主题 token 取）

### 🛠 工程化
- **前端转 TypeScript**：`src/*.ts`（client/index/stats/globals） → `tsc` → `lib/*.js`；`tsconfig.json`；`@types/node`
- **一键脚本**：`npm run build` / `deploy` / `preview` / `dev` / `package` / `publish` / `check`
- **Auto-reload 修复**：客户端 `GET` 自己插件 URL 算 FNV-1a 指纹对比，部署后页面 3 秒内自动刷新（DSH 的 web 服务 HEAD 不返回 etag，所以用 body 指纹）
- **`scripts/sync-version.mjs`** 同步进 `src/client.ts`（不再改编译产物）

### 🎨 文档
- README 重写成产品页：banner / 徽章 / 8 变体矩阵 / 安装 / 特性表 / 一键脚本 / 编码统计卡
- 重新生成 8 变体 × 明暗 = 16 张截图（`assets/screenshots/`）

### 🧹 清理
- 移除壁纸 / 氛围层相关遗留截图（`ambience-*`, `switcher-panel.png`）

## [0.5.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.4.0...v0.5.0) (2026-08-23)

### 🧭 方向调整
- **移除壁纸 / 氛围层**：删除「氛围」设置区（壁纸、压暗、模糊、主题包导入导出），
  改为主打 **玻璃 + 莫兰迪配色** 的单一视觉语言，不再有照片壁纸，面板玻璃改为**默认常开**。

### ✨ 新功能
- **新增 4 组莫兰迪配色**（源自 typora-Bloom-theme 的成功变体，按原版 accent/bg/surface 直接转 OKLCH）：
  鼠尾草 Sage（绿，hue 115）、暖石 Stone（暖灰，hue 29）、青金 Lapis（蓝，hue 258）、琥珀 Amber（暖金，hue 70）。
  变体总数由 4 → **8**，切换器下拉同步扩展。
- **一键代码统计卡（可秀）**：`/bloom stats` 读取本地 git 仓库，输出可分享的开发统计
  （行数/文件/提交/连击/语言分布）；`--card` 生成一张自包含 HTML 卡，可截图/打印分享。纯本地、离线、零依赖。

### 🎨 视觉升级（玻璃）
- 面板玻璃化由新增 `GLASS_CSS` 统一驱动：半透底色（`color-mix(theme token, transparent 52–84%)`）+
  `backdrop-filter: blur(24px) saturate(...)` + **玻璃边缘**（顶部亮高光 inset + 半透描边 + 柔和深色外辉）。
  明暗两档透明度：暗色面板更实（保亮字可读），亮色更透（玻璃感更足）。
- 主体氛围渐变提亮（`--bloom-veil-1/2` 提高透明度档），让玻璃面板有背景可透、有光可折射。
- 输入卡（composer）单独给最清晰的玻璃档位，focus 时玻璃边缘点亮。

### 🧹 清理
- 删除 `WALLPAPERS` / `AMB_DEFAULTS` / `AMB_KEY` 及全部 ambience 读写/壁纸/主题包函数；
  `AMBIENCE_CSS` 重写为 `GLASS_CSS`。主色/背景/环境层 token 布局不变，兼容原有 `body[data-bloom-variant]` 切换。
- 对比度护栏：16 组明暗主色对全部 ≥ 4.5:1（`contrast-guard` 通过）。

## [0.4.0](https://github.com/webkubor/dsh-bloom-theme/compare/v0.3.6...v0.4.0) (2026-08-22)


### ✨ Features

* **a11y:** 变体切换器补完整键盘操作，窄屏隐藏中文名 ([528a908](https://github.com/webkubor/dsh-bloom-theme/commit/528a908bbcc2c75b0085163c42b0b76a6fa34f29))
* add desktop theme profile switch ([6d51acb](https://github.com/webkubor/dsh-bloom-theme/commit/6d51acbc5ed8f5cc7e698e7c0ccc63cd5c508ffb))
* add palette-native reasoning spectrum ([37a75f6](https://github.com/webkubor/dsh-bloom-theme/commit/37a75f64ef17a33f1b05eb58fb5fd4e08dfc0968))
* **ambience:** v0.4.0 氛围层——壁纸 + 磨砂玻璃 + 主题包导入导出 ([3c4a950](https://github.com/webkubor/dsh-bloom-theme/commit/3c4a950703889c032a78776ec0e2a75b66819380))


### 🐛 Bug Fixes

* **ambience:** 点壁纸缩略图/填自定义 URL 自动开启氛围层 ([16a6d7b](https://github.com/webkubor/dsh-bloom-theme/commit/16a6d7b371e62d1d22a806ecf7950478176bab1d))
* **ambience:** 重做氛围设置面板视觉——宽菜单 + toggle 开关 + 4宫格缩略图 ([0894644](https://github.com/webkubor/dsh-bloom-theme/commit/08946442603d5cb26a30df171ae52c81b31afea5))


### 📝 Documentation

* **assets:** 补齐 cinnabar/ripple 浅色截图，4 变体 light/dark 8 张图全 ([96e12f2](https://github.com/webkubor/dsh-bloom-theme/commit/96e12f2384bd6708a2c25d2a13a30aae01a9d567))
* README 挂上 awesome-dsh-plugin 收录徽章 ([9bec711](https://github.com/webkubor/dsh-bloom-theme/commit/9bec711e20723643766c5ff27632b27ad5bdd9d0))
* 推广帖 TL;DR 后补收录背书与下载数 ([0af47b4](https://github.com/webkubor/dsh-bloom-theme/commit/0af47b43797210b65650b4a46f132acd9205e8aa))
* 推广讨论帖草稿入版本控制，Accessibility 节补实测对比度表 ([76e8a94](https://github.com/webkubor/dsh-bloom-theme/commit/76e8a94ed4577ecc7e1b3b15b112eaaa9c9ec530))
## [0.3.6](https://github.com/webkubor/dsh-bloom-theme/compare/v0.3.5...v0.3.6) (2026-08-20)


### 🐛 Bug Fixes

* **ci:** Release 已存在时跳过，别让重复创建把成功的发布标红 ([ac5ab4e](https://github.com/webkubor/dsh-bloom-theme/commit/ac5ab4ec13add7c7d33b7b4967995a33338dc14b))
* **ci:** Release 补建步骤去掉 npm 门控 —— 它让补建在最需要时失效 ([0cedef3](https://github.com/webkubor/dsh-bloom-theme/commit/0cedef3893f0e9a2cd0a0abb3dbd2a1240750e33))

## [0.3.5](https://github.com/webkubor/dsh-bloom-theme/compare/v0.3.4...v0.3.5) (2026-08-19)


### 🐛 Bug Fixes

* **ci:** 补 npm ci —— 接入 contrast-guard 后 CI 装不到 devDependency ([ced8fe2](https://github.com/webkubor/dsh-bloom-theme/commit/ced8fe2a62db4cc425363d880a3d3879a2c47fc0))
* **ui:** 表格观感修复 —— 表头/列分隔/空cell降权/作用域收紧，v0.3.5 ([5449ffd](https://github.com/webkubor/dsh-bloom-theme/commit/5449ffdb1b483ae943d90ab16a4affb493bd43be))
* 目标栏空壳边框与窄表格右侧留白 ([468ce39](https://github.com/webkubor/dsh-bloom-theme/commit/468ce39b8cf410393a687fac23fdb902d7da721d))


### 📝 Documentation

* README 加 Bloom 系列导航 ([5e9b750](https://github.com/webkubor/dsh-bloom-theme/commit/5e9b750cfe6935ef5ed27441cb039f5de8213ffd))


### 🛠️ CI / Build

* **release:** 接 release-please——自动版本/PR/tag/changelog ([c2cde02](https://github.com/webkubor/dsh-bloom-theme/commit/c2cde02238966b2525133c575ff1f76a2da9519b))
* **release:** 用 发布用 PAT 替换默认 GITHUB_TOKEN（release-please 需要开 PR） ([fd3d569](https://github.com/webkubor/dsh-bloom-theme/commit/fd3d569a81bb0113ed59920215698d6dbd528cb2))
* 推 v* tag 自动发 npm 并建 GitHub Release ([5480826](https://github.com/webkubor/dsh-bloom-theme/commit/5480826b1e4ce41af34a95e047290bfabc62f3a1))

## [0.3.5] - 2026-08-19

### 修复

- **聊天 markdown 表格观感**：旧规则 `th, td { border-color }` 只染色不补形，
  在莫兰迪主题下表格看着像"被横线分开的文字块"，不像表。重写为 `_tableScroll`
  容器范围内生效：
  - 表头加 8% morandi 冷光底 + 字重 600 + hairline-strong 底边
  - 列分隔：每个 cell 加 hairline 右 border，最后一列去掉
  - 还原首列 padding-left: 16px（DSH 原生 0 让首行贴边）
  - 空 cell 透明度 0.35，缺值列（如 P1 状态空）不会让整行看着"半残废"
  - 容器外框：1px hairline + 10px 圆角 + 2% morandi 微底
  - hover 行 6% morandi 淡染
- 规则作用域收紧到 `[class*="_tableScroll"]`，**不再用全局 `th, td`** —
  之前的全局规则可能误染会话列表（`Y0dWHa_table`）等其它表格

## [0.3.4] - 2026-08-19

### 变更

侧边栏 UI 优化（全部先在浏览器实时注入验证过计算样式再入库）：

- 选中会话行：底色 18%→24% + 标题字重 500，一眼定位当前会话
- 「工作区」分区头降权：label 12px + 0.06em 字距；右侧搜索/动作图标
  默认 60% 亮度、hover 才全亮
- 会话行元信息（时间戳等）0.55 透明 → `--dsw-alias-label-secondary`，
  暗色氛围渐变上不再发糊
- 会话列表细滚动条：4px 冷光 thumb（accent 30%），hover 加强到 55%
- 新建会话按钮图标着 accent 主色，强化唯一主 CTA 地位

## [0.3.3] - 2026-08-18

### 修复

- 变体切换器不再跑到左边侧边栏：`findSwitcherHost()` 的 fallback `[class*="_headerActions"]`
  会命中侧边栏「工作区」那行的同名容器（`qDHVXG_headerActions`，与顶栏的 `wSkVaW_headerActions`
  是两套 CSS Module 前缀），且它在 DOM 里排在顶栏之前 —— `querySelector` 先命中它，切换器就被
  prepend 到侧边栏。新会话页 DSH 会把顶栏整个隐藏（`_headerHidden`，宽度 0），fallback 必然生效，
  所以「点新会话后切换器跑左边」是稳定复现的。现在限定在 `<header>` 内查找，顶栏隐藏时走浮动兜底
- 新建会话按钮补 `background`：此前只接管了描边与圆角，底色仍是 DSH 原生的 `oklch(0.28 0.02 240)`
  （色相 240 的蓝灰）配青色描边，跟任何一个莫兰迪变体都不同色系，浅色模式下那块冷蓝尤其跳，
  看着像没上主题。现在按 accent 微染，并补 hover 态
- 侧边栏补层次：`--dsw-specific-sidebar-fill` 的色差从 2%/4%（亮/暗）提到 5%/7% —— 2% 在浅色模式下
  肉眼分不出侧边栏与主区；另加右侧 hairline 分界、顶部 120px 内的极淡 accent 渐变、底部设置区上方
  分隔线，让侧边栏成为独立的「面」而不是一列浮在背景上的文字

## [0.3.2] - 2026-08-18

### 新增

- 全新界面截图（7 张），构图改为侧栏收起 + 内容区加宽
- banner 改用 AI 生成的莫兰迪抽象底图，文字经 HTML 精确排版后合成
- 英文 README（`README.en.md`），两份互链
- FAQ 与「已知限制」章节，中英文同步
- 发布前自检 `npm run check` 与 GitHub Actions CI

### 修复

- 工具行改为 hover 才描边 —— 折叠态 748×26 的扁长圆角框过于突兀，且同为工具行的
  Bash 有框、Read/Edit 无框，视觉不一致
- 思考内容降权改回左侧冷光竖线，并以 `margin-left: 0 !important` 压平各标签默认外边距，
  消除 p 在 x=626、ul 在 x=628 的 2px 错位
- 排队消息条补毛玻璃容器 —— DSH 原样式是透明容器 + 70% 文字，在本主题的氛围渐变上会糊掉

## [0.3.1] - 2026-08-18

### 修复

- 工具卡展开态「框中框」：描边移至有实色背景的 `md-code-block` 层，不再叠加在内层透明 `pre` 上
- 表格边距：DSH 单元格左内边距刻意为 0（与正文对齐），移除表头底色；
  同时去掉 `table` 上的 `overflow: hidden`，避免与外层 `_tableScroll_` 的横向滚动打架
- 裸露的 `<think>` 标签隐藏，标签之间的思考内容降权显示

### 变更

- 包名由 `@webkubor/dsh-bloom-theme` 改为 `@kubor/dsh-bloom-theme`
  （npm 个人 scope 必须等于账号名）

## [0.3.0] - 2026-08-18

### 新增

- **双轨配色**：每个变体同时保留「可读轨」（保对比度）与「气质轨」（供氛围渐变），
  这是莫兰迪质感的关键，只移植前者会让 `petal` 从藕粉变成荧光洋红
- **质感层**：氛围渐变、冷光线条、长距柔影三档、Markdown 排版装饰
- 顶栏下拉切换器，挂进 DSH 的 `_headerUtilities`，与原生控件并排
- `dsh.bundle` 声明与随包分发的 `cordis.patch.yml`，安装后自动进 boot graph

### 修复

- **client factory 返回裸 `{}` 导致 DSH 启动白屏** —— 须返回带 `apply` 方法的对象。
  该报错发生在浏览器端，与 `lib/index.js` 的 ESM 导出格式无关
- 亮色主色对比度不足：`petal` 3.55:1 → 4.55:1、`ripple` 3.02:1 → 4.61:1，
  8 组「主色 + 底色」现全部达 WCAG AA
- `markdown-inline-code` 按文字色给值导致暗色下 1.2:1 的浅底白字 —— 它是背景色变量
- 暗色阴影用前景色 `color-mix` 渲染成白雾 —— 暗色阴影须用纯黑
- 暗色文字层级塌陷（secondary/caption/dimmed 为 35/30/35）→ 改为 35/48/58 单调递减
- 无障碍：补 `:focus-visible` 焦点环、`role="radiogroup"` + `aria-checked`、
  `prefers-reduced-motion`；毛玻璃背景透明度由 6% 提至 28% 使 blur 真正生效

[0.3.2]: https://github.com/webkubor/dsh-bloom-theme/releases/tag/v0.3.2
[0.3.1]: https://github.com/webkubor/dsh-bloom-theme/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/webkubor/dsh-bloom-theme/releases/tag/v0.3.0
