/**
 * 氛围层 CSS（v0.4.0）—— 壁纸 + 磨砂玻璃，全部由 body 的 data-* 属性驱动，
 * 默认不生效（data 属性不写就不渲染），关掉即完全回到 v0.3 的纯 Bloom。
 *
 * 壁纸：两个 fixed 层（图 + 压暗纱），z-index:-1 画在 body 背景之上、
 * 应用内容之下；同时必须把 body 自己的氛围渐变和底色清掉，否则会盖住壁纸。
 * 玻璃：只接管「面」级容器（侧栏/气泡/输入卡/菜单/顶栏）——这些容器
 * 已经在 COMPONENT_CSS 里被透明化过背景，这里补半透明底 + backdrop-filter。
 */
/**
 * 玻璃层（v0.5.0，主视觉）—— 不再有壁纸/氛围层。
 *
 * 背景即 body 的莫兰迪氛围渐变（见 COMPONENT_CSS 第 1 节，已增强）。
 * 玻璃由三件事读出来，缺一不可：
 *   1. 半透底（透明 60~82%）让氛围渐变的色相透过来；
 *   2. backdrop blur + saturate：面板与背景/内容交界产生霜化；
 *   3. 玻璃边缘——顶部亮高光(inset) + 半透描边 + 柔和深色外辉。
 *
 * 明暗两档透明度：暗色面板更实一点（保亮字可读），亮色更透（玻璃感更足）。
 * 全部用 color-mix(theme token, transparent) 而不是死白/死黑，色相跟着变体走。
 */
export const GLASS_CSS = `
/* ═══ 顶栏 tab 条：不做玻璃,只留一条发丝底边 ═══════════════════
   这里曾和侧栏/排队条共用「面级玻璃」档位(半透底 + backdrop blur +
   inset 白描边)。但 tab 条只有 27px 高、1400px 宽 —— 那套玻璃在这个尺寸上
   读不出「一块玻璃」,只会变成一条自带底色和白边框的横带,跟下方内容区
   撞出一道突兀的色块边界(用户实拍反馈:「对话和轨迹这里」)。

   玻璃需要面积才成立。窄条带该做的是「分界」而不是「面」,所以只留一条
   morandi 发丝底边,底色完全交给 body 的氛围渐变。 */
body[data-bloom-variant] header[class*="_header"] > div[class*="_tabs"] {
  background-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: inset 0 -1px 0 var(--bloom-hairline, rgba(146,168,179,0.3));
}

/* ═══ 面级面板（排队条 / 预览 dock）═══════════════════════════════
   面积大，档位「略实」；顶部亮高光 + 深色外辉让它像一块立起来的玻璃。 */
body[data-bloom-variant] div[class*="_dock"]:has(> [class*="_preview"]) {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 82%);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.3);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.3);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    inset 0 0 0 1px rgba(255,255,255,0.10),
    0 14px 44px -16px rgba(0,0,0,0.22);
}
body[data-ds-dark-theme] div[class*="_dock"]:has(> [class*="_preview"]) {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #101010), transparent 64%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.05),
    0 16px 48px -18px rgba(0,0,0,0.5);
}

/* ═══ 侧栏玻璃：backdrop-filter 必须走 ::before，绝不能加在 _sidebarCol 自身 ═══
   ⚠️ 这是本项目踩过的最贵的坑，改这块前先读完。

   backdrop-filter（和 transform / filter / perspective / contain / will-change 一样）
   会让元素成为**其 position:fixed 后代的 containing block**。而 DSH 的**设置面板
   挂在侧栏子树里**（_sidebarCol > … > _footArea > _settingsArea > _overlay），
   它的 overlay 是 fixed + inset:0，本来相对视口铺满、panel 800px 居中。

   一旦 _sidebarCol 自己带 backdrop-filter，那个 fixed 就改为相对 280px 宽的侧栏定位：
   遮罩缩到侧栏那一条，panel 被挤成 279px，detail 区 flex 收缩到 18px ——
   于是中文变成逐字竖排。这个「DSH 的 layout bug」从来不是 DSH 的，是我们自己造的，
   而且为它写了 60 行 modal 改造 CSS、来回改了三轮（详见 DEV_NOTES 2026-08-24）。

   伪元素的 backdrop-filter 只作用于伪元素自己，不改变父元素的 containing block
   资格，所以玻璃观感一致、fixed 后代不受影响。

   ⚠️ 第二个坑（修第一个坑时当场踩的）：**不要给侧栏加 isolation: isolate。**
   它确实不创建 containing block，但会创建 **stacking context** —— overlay 的
   z-index:1000 会被困在侧栏内部，而侧栏自身是 z-index:auto，于是设置面板被
   主聊天区的 composer 画在了上面。两个属性伤的是两件不同的事：
     backdrop-filter → containing block（伤 fixed 的**定位基准**）
     isolation        → stacking context（伤 fixed 的**层叠顺序**）
   所以这里只用 position:relative + z-index:-1：伪元素落在 root 层叠上下文里、
   body 氛围渐变之上、所有正常流内容之下，玻璃该模糊的背景一点没变。

   判据（以后加玻璃时对每个目标问一遍）：
   「这个元素的子树里有 position:fixed 的东西吗？」有 → 玻璃必须走 ::before，
   且不得引入 isolation / transform / filter / contain / will-change。
   输入卡的 conversation.input.overlay 槽也会注入 fixed 元素（如 dsh-convmap），
   必须遵守同一判据，不能把滤镜放回卡片本体（issue #15）。 */
body[data-bloom-variant] [class*="_sidebarCol"] {
  position: relative;
  /* v0.10.x：之前 transparent !important 让侧栏和 body 完全同色，没有容器感。
     改成带 accent tint 的底色 —— 6% accent 混进 bg-layer-1，肉眼能看出
     "这块区域有自己的颜色"，但又不至于抢内容。 */
  background-color: color-mix(in oklch, var(--bloom-accent, #6b8f71), var(--dsw-alias-bg-layer-1, #fff) 94%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    inset 0 0 0 1px rgba(255,255,255,0.10),
    /* 右缘冷光必须走 box-shadow：侧栏 overflow:hidden，伪元素画的光带只能落在
       容器内侧，看上去是「向内发光」（owner 2026-09-10 反馈）；外阴影不受自身
       overflow 裁剪，是唯一真正往外散的做法。offset 与 spread 同量（24/-24），
       让光只出现在右侧，不糊到上下边。
       2026-11-03：原 transparent 45%（≈55% accent）在朱砂浅色截图里实测是一条
       ~45px 宽的玫红带（边缘 (219,183,181) vs 侧栏底 (236,232,231)），像渲染残影
       不像分界线。收窄到 16/-16 + 28px 模糊、浓度降到 ≈20%：仍能读出「侧栏有边」，
       但不再是左半屏最亮的东西。 */
    16px 0 28px -16px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 80%),
    0 14px 44px -16px rgba(0,0,0,0.22);
}
body[data-bloom-variant] [class*="_sidebarCol"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  /* ── 底色改用宿主 token（2026-11-21 · owner「侧栏不跟主题色走」）──────
   * 原来这里自己算 color-mix(accent, bg-layer-1 88%) ——
   * 那是**第二个真源**：宿主 token 层被 Bloom 覆盖成带主题色的底色后，
   * 这层仍按自己的配方画，把宿主的颜色整个挡住（实测侧栏 computed
   * background 仍是插件自己算的那个值，跟主题色脱钩）。
   * 现在直接用宿主的 --dsw-specific-sidebar-fill —— 颜色归宿主 token 层
   * （theme-tokens.ts 通过 ctx.theme.overrideTokens 覆盖），本层只负责
   * 玻璃材质（模糊、饱和度）。职责分清，token 一变玻璃层自动跟随。 */
  background-color: var(--dsw-specific-sidebar-fill, #fff);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.3);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.3);
}
body[data-ds-dark-theme] [class*="_sidebarCol"] {
  background-color: var(--dsw-specific-sidebar-fill, #101010);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.10),
    inset 0 0 0 1px rgba(255,255,255,0.05),
    /* 暗色同步收：35%（≈65% accent）→ 72%（≈28%），深底上光更显眼，所以留得比浅色多一点 */
    16px 0 28px -16px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 72%),
    0 16px 48px -18px rgba(0,0,0,0.5);
}
body[data-ds-dark-theme] [class*="_sidebarCol"]::before {
  background-color: var(--dsw-specific-sidebar-fill, #101010);
}

/* v0.6.2: 「对话 / 轨迹」tab 字号上限保护 —— 用户在窄屏 / 浏览器 zoom>100% 下
   反馈 tab 视觉上被放大、撑得过宽。DSH 原生 tab 是 wSkVaW_tab（默认 13px），
   这里兜底 clamp 到 14px，避免任何状态下字号异常撑开。 */
header[class*="_header"] > div[class*="_tabs"] [class*="_tab"] {
  font-size: clamp(13px, 0.9vw, 14px) !important;
  font-weight: 500 !important;
  letter-spacing: normal !important;
  white-space: nowrap !important;
}

/* ═══ 输入卡片（主角）—— 最清晰的一块玻璃，focus 时玻璃边缘点亮 ═══
   v0.9.0: 用户反馈边框「粗粗的」——
     原因不是 1px hairline 本身粗，而是 COMPONENT_CSS 给的 border: 1px solid var(--bloom-hairline)
     又叠了 GLASS_CSS 的 inset 0 0 0 1px rgba(255,255,255,...) 内白圈，
     1px 外框 + 1px 内圈 = 视觉上等于 2px 的厚边框；focus-within 再加 3px 的
     --bloom-glow 光环就更肥。
   修复：去掉 inset 0 0 0 1px 那圈内白线，只保留顶部 1px 高光（玻璃边沿）
     和外阴影；focus 环 3px -> 2px，颜色用 accent x 25% 收敛到主题色相，
     远看像一根细线而不是一圈光晕。border 本身仍走 COMPONENT_CSS 的 hairline。 */
body[data-bloom-variant] div[class*="_composer"] div[class*="_card"] {
  position: relative;
  background-color: transparent;
  /* v0.10.x（owner 反馈「没层次感」）：阴影只完成"功能"没完成"戏剧"。
     单层远影 + 顶部内高光只是让卡片不和背景撞色，不让卡片"提起来"。
     三层叠：① 顶部内高光（光从上方来）；② 紧贴的硬短影（贴着卡边的
     0.5px 影，像把卡片按下去一点弹回来的感觉）；③ 远散的长距柔影
     （把卡片安放在画布上）；④ 主题色 tint 外晕（"这张卡属于这里"——
     莫兰迪主题自己的颜色，不是死的灰黑阴影）。 */
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.28),
    0 1px 2px -1px rgba(0, 0, 0, 0.18),
    0 18px 52px -20px rgba(0,0,0,0.26),
    /* 外晕浓度由 --bloom-halo 驱动（component.ts §7 的呼吸动画在推它）。
       这条只在**浅色**生效（暗色由下方 data-ds-dark-theme 规则整条覆盖）。
       原系数 ×30%：截图实测朱砂浅色卡片周围一圈粉晕 + 粉描边 (221,158,154) +
       红发送键，三层同色相，主角成了光晕（2026-11-03 评审）。降到 ×16%。 */
    0 0 48px -16px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent calc(100% - var(--bloom-halo, 0.73) * 16%));
}
body[data-bloom-variant] div[class*="_composer"] div[class*="_card"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border-radius: inherit;
  /* 底色用宿主 token（theme-tokens.ts 已把 --dsw-alias-bg-layer-1 覆盖成
     带主题色的底），玻璃层只负责材质 —— 跟侧栏同一个道理。 */
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 84%);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.35);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.35);
}
body[data-ds-dark-theme] div[class*="_composer"] div[class*="_card"] {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.12),
    0 1px 2px -1px rgba(0, 0, 0, 0.5),
    0 20px 56px -22px rgba(0,0,0,0.55),
    0 0 64px -20px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent calc(100% - var(--bloom-halo, 0.7) * 40%));
}
body[data-ds-dark-theme] div[class*="_composer"] div[class*="_card"]::before {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #101010), transparent 66%);
}
body[data-bloom-variant] div[class*="_composer"] div[class*="_card"]:focus-within {
  border-color: var(--bloom-hairline-strong);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.3),
    0 1px 2px -1px rgba(0, 0, 0, 0.18),
    0 0 0 2px color-mix(in oklch, var(--bloom-accent) 25%, transparent),
    0 18px 52px -20px rgba(0,0,0,0.26),
    /* 同上只在浅色生效：聚焦信号交给 2px accent 环，外晕不再跟着加浓（26% → 16%） */
    0 0 56px -16px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 84%);
}
/* 浅色输入卡描边走中性色。--bloom-hairline 是 rgba(morandi, .3)，浅底上读成主题色相
   的淡粉/淡绿边。浅色下主题色只留给「发送键 + 聚焦环」两个有语义的位置，描边改用
   正文字色的低比例混合（各变体 txL 都是近黑，跨变体是一致的灰）。暗色不动。
   特异性：base (0,4,3) 高于 COMPONENT_CSS 描边 (0,2,2)；:hover / :focus-within 版
   (0,5,3) 高于 COMPONENT_CSS :hover (0,3,2) 与上面玻璃 :focus-within (0,4,3)。 */
body[data-bloom-variant]:not([data-ds-dark-theme]) div[class*="_composer"] div[class*="_card"] {
  border-color: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 12%, transparent);
}
body[data-bloom-variant]:not([data-ds-dark-theme]) div[class*="_composer"] div[class*="_card"]:hover {
  border-color: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 20%, transparent);
}
body[data-bloom-variant]:not([data-ds-dark-theme]) div[class*="_composer"] div[class*="_card"]:focus-within {
  border-color: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 26%, transparent);
}
body[data-ds-dark-theme] div[class*="_composer"] div[class*="_card"]:focus-within {
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.14),
    0 1px 2px -1px rgba(0, 0, 0, 0.5),
    0 0 0 2px color-mix(in oklch, var(--bloom-accent) 28%, transparent),
    0 20px 56px -22px rgba(0,0,0,0.55),
    0 0 72px -20px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 68%);
}

/* ═══ 消息气泡 —— 柔和玻璃，近距淡影，不压内容 ═══
   ⚠️ 必须限定 div（2026-09-14 用户实拍「浅色下提示看不清」）：
   DSH 的全局 Tooltip 与消息气泡共用「_bubble」语义类名（_bubble_1nw3t_1，span）。
   裸 [class*="_bubble"] 会把 tooltip 的深底 var(--dsw-alias-tooltip-bg) 盖成
   22% 透明度的近白玻璃，而 tooltip 文字是 static 白（--dsw-static-neutral-bluish-00）
   —— 白字白底，实测对比度 1.0。消息气泡是 div、tooltip 是 span，限定标签即分开；
   tooltip 的底色由 tokens.ts 接管的 --dsw-alias-tooltip-bg（深底）自动跟随主题。

   浅色为什么原来看着"很普通"（2026-09-29 owner 实拍，deepseek 对比最明显）：
   这套玻璃边原本三条全是白的 —— 顶部高光 0.16 白 + 1px 白环。暗色底下白高光
   抓得住顶边，浅色底（oklch 96%）上白高光没有更亮的亮度可抓，等于白写；
   真正定义边缘的 1px 白环同理，整条边只剩一个 0.14 的弱影撑着，气泡就"贴"
   在背景上而不是"浮"着。浅色模式的抬起感只能靠阴影扛，阴影一弱就彻底平掉。

   所以浅色改成：抬不透明度（78%→64%，与暗色的 62% 对齐，别让两个模式差一档）、
   白色顶高光加强（0.16→0.9，白底上确实有更亮处可抓）、**1px 环换成暗色发丝**
   （rgba(0,0,0,.05) 是白底上唯一能划出边界的东西）、影子拆成「接触 + 环境」
   两层（单层大 spread 在白底上会糊成一团，边就没了）。

   再调一轮（同日，对照深色截图逐像素比出来的）：浅色底是 oklch 96%，抬亮表面
   只剩 4% 余量 —— 「比背景更亮」这条路在浅色下基本走不通，气泡和背景的分离
   只能由影和边扛。所以环境影把负 spread 收小（-8px→-10px 配更小 blur 不行，
   负 spread 越大影子越缩进气泡底下、边反而糊掉），改成 14px/32px/-10px 并
   提到 0.14；发丝 0.05→0.07，接触影 0.06→0.08。改完浅色才和深色读得同样
   「浮」。 */
body[data-bloom-variant] div[class*="_bubble"] {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 64%);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.25);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.25);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.9),
    inset 0 0 0 1px rgba(0,0,0,0.07),
    0 1px 3px rgba(0,0,0,0.08),
    0 14px 32px -10px rgba(0,0,0,0.14);
}
body[data-ds-dark-theme] div[class*="_bubble"] {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #101010), transparent 62%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.08),
    inset 0 0 0 1px rgba(255,255,255,0.04),
    0 8px 28px -12px rgba(0,0,0,0.4);
}

/* ═══ 下拉/选择器（覆盖型）—— blur 在这里真正可见 ═══ */
/* v0.6.0 patch: 暗色版从 transparent 52% → 12%（48% → 88% 不透明）。
   v0.6.0 早期设到 22%（78% 不透明）已被 verify 证伪：青金/冷色调 + 亮色聊天内容
   透字仍明显（用户截图「字竖排的 layout bug」整段透出）。现在跟 Bloom 自己的
   下拉（transparent 12%）一致。*/
/* ⚠️ 「_menu」必须排除「_menuAnchor」（2026-09-29 实拍「怎么这么丑」）。
   [class*="_menu"] 是子串匹配，cubgiG_menuAnchor 里含 "_menu" → 一起命中。
   而 menuAnchor 是**触发器按钮的行内 wrapper**（span，撑在 chip 位置），
   不是覆盖型面板：给它铺底 + 两道白色 inset 光带 + blur，就得到输入区上方
   那个「标准模式」chip —— 直角、实心、比旁边的工作区 chip 重三倍的黑盒子。
   实测证据：标准模式 chip 的 span.cubgiG_menuAnchor 计算值
   background=oklch(0.34 0.02 240 / 0.88) radius=0px，而并排的
   button.pXSMma_workspace（工作区 chip）是透明底 + radius 8px。
   排除后两者同重，页面即刻恢复正常。
   真面板（_menuList / _menuPopover 之类）类名同样含 "_menu"，不受影响。 */
body[data-bloom-variant] [class*="_menu"]:not([class*="_menuAnchor"]),
body[data-bloom-variant] [class*="_selector"] {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 20%);
  backdrop-filter: blur(28px) saturate(1.4);
  -webkit-backdrop-filter: blur(28px) saturate(1.4);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    inset 0 0 0 1px rgba(255,255,255,0.12),
    0 20px 56px -18px rgba(0,0,0,0.3);
}
body[data-ds-dark-theme] [class*="_menu"]:not([class*="_menuAnchor"]),
body[data-ds-dark-theme] [class*="_selector"] {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-2, #101010), transparent 12%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.1),
    inset 0 0 0 1px rgba(255,255,255,0.05),
    0 24px 64px -20px rgba(0,0,0,0.6);
}

/* 头像菜单也是 MenuSurface，但类名不含 _menu。滤镜交给宿主的独立材质层。 */
body[data-bloom-variant] [data-menu-material="translucent"] {
  --dsw-menu-backdrop-filter: blur(22px) saturate(1.25);
}

/* ── 模型选择弹窗（宿主 ModelSelect，data-menu-material 锚定，零 hash 依赖）──
   2026-12-10 实拍「弹窗有些丑」：上段全局 _menu 玻璃的白色 inset 光带在暖暗色
   下是两圈白线；搜索框完全没被皮肤化——宿主又拿前景色 token 当边框
   （border-color: oklch(0.95 0.008 70)，与 _cardActive 同病），亮边直角。
   材质层（_material，inset:0 盖底）不动类名——宿主留了官方变量
   --dsw-menu-surface-fill / --dsw-menu-backdrop-filter（MenuSurface.module.css），
   在 surface 上重定义即可，亮暗随 token 自适应。
   ⚠️ 「_search」是子串匹配，_7KE1Ra_searchRow 里含 "_search" → 一起命中，
   与上方 _menu ⊃ _menuAnchor 同型坑：搜索框必须 :not([class*="_searchRow"])。 */
[data-menu-material][class*="_menu"]:not([class*="_menuAnchor"]) {
  --dsw-menu-surface-fill: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 8%);
}
[data-menu-material] [class*="_searchRow"] {
  border-bottom: 1px solid color-mix(in oklch, var(--dsw-alias-label-tertiary, #9aa4b2), transparent 86%);
}
[data-menu-material] [class*="_searchRow"] > [class*="_search"]:not([class*="_searchRow"]) {
  border-radius: 9px;
}
[data-menu-material] [role="menuitemradio"]:hover,
[data-menu-material] [role="menuitem"]:hover {
  background-color: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 88%);
}
body[data-ds-dark-theme] [data-menu-material][class*="_menu"]:not([class*="_menuAnchor"]) {
  /* !important：宿主 surface 自带一圈白色 inset 高光（实测 2026-12-10，
     rgba(255,255,255,.24/.12) 顶/左两道光带），暖暗色下是丑点，必须压平换成暖光 */
  box-shadow:
    inset 0 1px 0 rgba(255, 235, 200, 0.06),
    inset 0 0 0 1px rgba(255, 235, 200, 0.04),
    0 24px 64px -20px rgba(0, 0, 0, 0.6) !important;
}
body[data-ds-dark-theme] [data-menu-material] [class*="_searchRow"] > [class*="_search"]:not([class*="_searchRow"]) {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #101010), transparent 40%);
  border: 1px solid rgba(255, 235, 200, 0.14);
}
body[data-ds-dark-theme] [data-menu-material] [class*="_searchRow"] input {
  color: var(--dsw-alias-label-primary, #f0f2f5);
}
body[data-ds-dark-theme] [data-menu-material] [class*="_searchRow"] input::placeholder {
  color: var(--dsw-alias-label-tertiary, #8a8577);
}

/* ═══ 设置面板：无需任何覆盖 ═══
   这里曾经有 60 行把「279px 窄 drawer」改造成居中 modal 的 CSS，前后改了三轮
   （v0.6.0 修 → v0.6.1 以「不覆盖 DSH 原生 layout」回滚并记为「去官方提 issue」
   → 又改回来）。三轮都白做，因为**前提是错的**：

   实测（2026-08-24，摘掉 Bloom 样式后量的）DSH 原生设置面板本来就是
   800×800 的居中 modal，x=464=(1728-800)/2 精确居中，中文描述 383~398px 正常横排。
   **DSH 没有这个 bug。** 那个「窄 drawer + 中文逐字竖排」是 Bloom 自己造成的回归 ——
   见上方 _sidebarCol 的 ::before 注释：侧栏的 backdrop-filter 把设置面板 overlay
   的 fixed containing block 从视口换成了 280px 的侧栏。

   修根因（玻璃移到伪元素）之后，**布局上**这里一行 CSS 都不需要。

   ── 唯一的例外是下面这条，它改的是颜色而不是布局 ── */

/* DSH 拿**前景色 token 当边框色**用的地方（第二例）。设置面板 Agent 预设的
   选中卡片写的是 border-color: var(--dsw-alias-label-primary) —— 那是正文文字色，
   Bloom 在暗色下给它 oklch(0.96 …) 近白，于是选中卡围了一圈刺眼白边。
   选中态本该是主题色。hover 态同样拿 label-dimmed 当边框，一并换成发丝线。 */
body[data-bloom-variant] [class*="_cardActive"] {
  border-color: var(--bloom-accent);
}
body[data-bloom-variant] [class*="_card"]:hover:not([class*="_cardActive"]) {
  border-color: var(--bloom-hairline-strong);
}

/* 「浅色 / 深色 / 跟随系统」选中态的边框：DSH 用 --dsw-static-neutral-bluish-400
   （#adb2b8）画它。那是 static 层的中性灰阶 —— 绕过了 alias 层，主题的
   --dsw-alias-border-* 改不到它，于是在莫兰迪暗底上留下一圈刺眼的灰白边
   （用户实拍反馈「白色边框很突兀」，而且只有选中那一个特别亮）。

   选中态本该是主题色，这里按 accent 接管。并且**不**整体覆盖
   --dsw-static-neutral-bluish-400 —— static 是 DSH 的基础色阶，全局改会波及
   大量无关组件；只在这个具体组件上纠正，影响面可控。 */
body[data-bloom-variant] button[class*="_themeCube"][class*="_selected"] {
  border-color: var(--bloom-accent);
}

body[data-bloom-variant] .md-code-block {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 70%);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.2);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.2);
}
body[data-ds-dark-theme] .md-code-block {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #101010), transparent 56%);
}
body[data-bloom-variant] .md-code-block pre,
body[data-bloom-variant] .md-code-block code { background: transparent; }

/* #76: the viewport must stay unpainted. Avoid backdrop-filter on the
   scrolling wrapper: it turns fixed descendants into locally positioned ones. */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1), transparent 70%);
}
body[data-bloom-variant][data-ds-dark-theme] :is([class*="_tableScroll"], [class*="_tablePane"]) > table {
  background-color: color-mix(in oklch, var(--dsw-alias-bg-layer-1), transparent 56%);
}

/* Host HoverCard preview has BOTH card and preview classes. The general card
   hover wash made file/diff previews transparent (#57). Keep this overlay
   opaque in both states, without changing regular cards or queue previews. */
body[data-bloom-variant] div[class*="_card"][class*="_preview"],
body[data-bloom-variant] div[class*="_card"][class*="_preview"]:hover {
  background: var(--dsw-alias-bg-layer-1);
}

/* ═══ 表格内部分隔线加强（v0.9.0）用户截图反馈列线几乎不可见 ═══
   原 CSS 用 var(--bloom-hairline)（莫兰迪 30% alpha）做列分隔，
   在深色氛围渐变上几乎消失，看起来像没线的「列表」。提到
   hairline-strong（55% alpha）并给 thead 加一档淡底，列与行都立起来。 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) th,
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) td {
  border-color: var(--bloom-hairline-strong);
}
:is([class*="_tableScroll"], [class*="_tablePane"]) thead th {
  background: rgba(var(--bloom-morandi), 0.10);
}
body[data-ds-dark-theme] :is([class*="_tableScroll"], [class*="_tablePane"]) thead th {
  background: rgba(var(--bloom-morandi), 0.08);
}
:is([class*="_tableScroll"], [class*="_tablePane"]) tbody tr:nth-child(even) td {
  background: rgba(var(--bloom-morandi), 0.03);
}
body[data-ds-dark-theme] :is([class*="_tableScroll"], [class*="_tablePane"]) tbody tr:nth-child(even) td {
  background: rgba(var(--bloom-morandi), 0.04);
}

/* ═══ 插件页吸顶头部：实底涂层 → 氛围淡化（#113）═════════════════
   DSH 的插件页头（dsh-client-ui-plugin-manager）在吸顶时用
   .pageBar[data-natural]:before 铺一条不透明的 --dsw-alias-bg-base 涂层，
   作用是滚动时盖住从底下穿过去的列表内容。DSH 原生页面底色均匀，
   这条涂层与页面同色、不可见；Bloom 把页面底透明化换成 body 氛围渐变后，
   涂层仍是不透明纯色 —— 未滚动时页面顶部就横着一条与星空/水彩割裂的
   纯色带（用户截图「插件页面上方是黑色的，主题没有全部覆盖」，
   实测 flat 区 rgb(30,28,32) == silverrose bgD，即 bg-base token）。

   处理：把涂层从不透明纯色改成「bg-base 向下渐隐」——
   顶部保留较高不透明度（滚动遮字的功能仍在），向下 72px 内衰减为透明，
   让氛围层透出来。列表内容从涂层下穿过时仍被顶部较实的部分盖住；
   72px 的选择对应 compact 吸顶态的高度（--plugin-header-compact-height），
   自然态整条涂层更高，但透明段只盖住自身空白区，不影响可读性。
   用宿主语义属性 [data-plugin-bar] 定位（实测 0.2.2-rc.2 仅插件页头使用），
   不依赖 hash 类名；高度沿宿主自己的 --plugin-header-paint-height 变量，
   不硬编码。

   渐隐必须用 mask-image 而不是渐变 background（#100）：三方插件
   （dshmarket 的 hostStickyOffset → paintedCoverBottom）靠读取
   ::before 的 computed background-color 是否不透明来识别「吸顶遮罩」，
   再把自己的吸顶表头对齐到遮罩底边。background 渐变简写会把
   background-color 重置为 transparent，识别失败后回退到页头静止高度，
   滚动进 compact 态时市场导航栏就漂在半空。保持实底颜色 + 用遮罩
   做渐隐，视觉完全等价（遮罩 alpha 与原 color-mix 透明度一一对应），
   同时对外暴露的 background-color 仍是不透明 bg-base。 */
body[data-bloom-variant] [data-plugin-bar]::before {
  background: var(--dsw-alias-bg-base);
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.45) 56%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.45) 56%, transparent 100%);
}
/* 滚动进入 compact 态时涂层变矮（compact-height），渐隐同样按比例收敛：
   顶部一段保持较实，保证标题行在列表滚过时依旧可读。 */
body[data-bloom-variant] [data-plugin-bar][data-compact]::before {
  -webkit-mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.7) 70%, transparent 100%);
  mask-image: linear-gradient(180deg, #000 0%, rgb(0 0 0 / 0.7) 70%, transparent 100%);
}

/* ═══ dshmarket 吸顶搜索区：实底色带 → 毛玻璃（#136）══════════════
   dshmarket 的吸顶搜索头（_head）、分类条（_cats）、全屏态吸顶头
   （_stickyHead）都铺 background: var(--dsw-alias-bg-base) 实底，用来
   遮住滚过的卡片。和 #113 同理：Bloom 下页面底是氛围层，实底就成了
   一条与背景割裂的纯色带。

   处理：改成半透明 bg-base + backdrop-filter 毛玻璃 —— 滚过的卡片
   被模糊压暗，遮挡功能保留，氛围层能透出来；模糊半径沿用 Bloom 的
   --bloom-glass-blur（matte 12px / 其余 24px），减透明度与高对比
   偏好下退回宿主实底。

   选择器约束：
   - 以 dshmarket 自己的根属性 [data-dsh-market-root] 限定作用域，
     不误伤其他插件；
   - 类名用「以 _head 结尾 / 后跟空格」精确匹配，不能用 [class*="_head"]
     —— market 里有 groupHead、opHead、themeCardHead 等十几个同前缀类名；
   - 特异性 (0,3,1) 高于 market 自身 (0,3,0) 的吸顶规则，无需 !important。 */
body[data-bloom-variant] [data-dsh-market-root] :is(
  [class$="_head"], [class*="_head "],
  [class$="_cats"], [class*="_cats "],
  [class$="_stickyHead"], [class*="_stickyHead "]
) {
  /* 色带底色保留比例：足以压住滚过的卡片文字，又不至于盖死氛围层 */
  --bloom-market-head-tint: 62%;
  background: color-mix(in oklch, var(--dsw-alias-bg-base, #fff) var(--bloom-market-head-tint), transparent);
  backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.2);
  -webkit-backdrop-filter: blur(var(--bloom-glass-blur, 24px)) saturate(1.2);
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active) {
  body[data-bloom-variant] [data-dsh-market-root] :is(
    [class$="_head"], [class*="_head "],
    [class$="_cats"], [class*="_cats "],
    [class$="_stickyHead"], [class*="_stickyHead "]
  ) {
    background: var(--dsw-alias-bg-base, #fff);
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }
}

`
