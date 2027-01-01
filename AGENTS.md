# AGENTS.md — AI 助手工作守则

本文件给进入本仓库的 AI 编码助手提供工作上下文。

## 这是什么

Bloom for DSH —— DeepSeek Harness 的「玻璃 + 莫兰迪」主题皮肤插件。15 套明暗双配色
（OKLCH 调色、30 组主色与底色对比度均达 WCAG AA），顶栏一键切换，零运行时依赖。npm 包名 `dsh-bloom-theme`。
配色数量、名称与菜单顺序以 `src/palette.ts` 为准；当前 15 套全部可选。

## 关键文件

- `src/`：TypeScript 源码（Host 入口 `src/index.ts`，Client 入口 `src/client.ts`）；源码改动从这里开始，脚本与文档按任务范围维护。`lib/` 是构建产物。
- `lib/`：tsc + bundle 的产物，npm 发布的就是它；不要手改。
- `contrast.config.json`：ui-craft 护栏配置 —— 所有配色改动必须过这道门。
- `assets/`：壁纸与静态资源。
- `README.md` / `README.en.md`：双语 README，**两边必须同步改**。

## 常用命令

```bash
npm run build            # typecheck + tsc + bundle
npm run dev              # 完整构建后监听浏览器源码，仅更新本仓 lib/
npm run package          # build + npm pack（发版前自检）
npm run check            # 静态契约、版本和对比度门禁
npm run test:browser     # 隔离夹具的浏览器回归
```

## 约定

- **视觉基线（owner 2026-11-07）**：干净、通透、耐看，正文优先；浅色要有主题色层次与液态玻璃的折射光，不显示星点；星辉与主题色流星只在深色生效。
- **UI 确认门（owner 2026-11-06）**：UI 改完先交真实效果并停下，用户明确同意后才开始版本准备和发布流程。
- **DSH Web 优先**：开发验收和正式发布在真实 DSH Web 中进行，使用独立测试 profile。桌面端仅在明确要求复现桌面问题时启动。
- **配色改动必过对比度护栏**：调任何颜色后跑 ui-craft，不达标不许合入 —— 这是本项目的核心卖点，破了就是砸招牌。
- **零运行时依赖**是承诺，新增 dependency 前先想清楚。
- **先修完再发版（owner 2026-12-25）**：每个新版本都必须先把已发现的问题全部修完才能发布，发版过程中新发现的也一样，不得带着已知问题发出去再补。`npm run preflight` 会检查开放 Issue，不是全绿不放行；放行口径见 CONTRIBUTING「发布流程」。
- 版本与 CHANGELOG 由 release-please 的 Release PR 决定，Publish 工作流负责 npm 发布；不要手工 bump 版本或改历史 CHANGELOG。release-sync 只检查已登记的当前版本副本。
- 安装、升级和恢复正式版使用宿主插件管理界面或官方 `plugin_manager`；先列已有 bundle，再安装本仓绝对路径或精确发布版本。禁止复制或改写 profile 的 `node_modules` / 依赖清单。
- 按安装结果的 `application` / `nextStep` 完成重启并核对实际加载版本；本地 build、刷新页面或相同 Slot ID 都不能证明更新已应用。
- 改宿主元素的外观时不写 `z-index`、`isolation`、`transform`、`filter`、`contain`：里面的弹窗会被盖住或偏位。新接管的宿主元素加进 `src/css/surfaces.ts` 的 `HOSTS`，`test/host-layers.test.mjs` 会自动检查。
- UI 只用官方 Slot：`conversation.session.header.utilities` 提供 Bloom 顶栏定位锚点，完整切换器、菜单与装饰挂在根 `shell.overlay`，避免宿主顶栏裁剪。定位只测量自己的锚点。先 Inspect 确认契约；Slot 由 apply 注册，副作用由上下文 effect/React effect 清理；禁止宿主 DOM 找位、手动重挂与悬浮拖拽兜底。
- **推 main 前跑 `npm run test:browser`，推后看 CI**：main 要求 `check` 通过，但这条规则不约束管理员，用 owner 账号直接 `git push` 会越过它；本机提交钩子也只跑 `check` 和生命周期测试。推完用 `gh run list --branch main --workflow ci.yml --limit 1` 看结果，红了先修好再推下一个。
- main push、定时巡检与默认手动工作流只准备 Release PR。完成真实 DSH Web 验收、当前 head 的 CI 与评审后，按贡献指南放行已核对的版本。
- 日常 UI 验收先读 [bloom-web-ui](./skills/bloom-web-ui/SKILL.md)。通用失败复盘统一在 [lessons.md](./docs/lessons.md)。
- 完整开发、运行时验收与发布门禁见 [CONTRIBUTING.md](./CONTRIBUTING.md)。
