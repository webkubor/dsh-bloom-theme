/**
 * 质感层 —— 这是「Bloom 好看」的真正来源，不是色值。
 *
 * 原版 typora-Bloom-theme 的 base-light/base-dark.css 共 2968 行，做的就是这件事：
 * 14 处氛围渐变 + 20 处长距柔影 + 35 处圆角 + 渐变装饰线。只搬色板（root-*.css，89 行）
 * 得到的是「换了色的原界面」，不是 Bloom。
 *
 * 全部用 var(--bloom-*)（见 bloomTokens），所以这份 CSS 只写一遍，4 个变体 × 明暗自动适配。
 *
 * ⚠️ 选择器脆弱性：DSH 用 CSS Modules，类名形如 `wSkVaW_root`（<hash>_<语义名>）。
 * hash 随 DSH 构建变化，语义名稳定，所以这里一律用 [class*="_语义名"] 后缀匹配。
 * DSH 改版导致失配时，效果只会「退回纯色」——不会错位或不可用，属安全降级。
 */
export const COMPONENT_CSS = `
/* 丝绸流光的转角变量（输入框边缘与配色卡选中态共用）。
   必须注册成 <angle> 才能在 keyframes 里插值 —— 未注册的自定义属性只会整值跳变，
   动画就成了每秒一次的硬切。不支持 @property 的内核上渐变停在 initial-value，
   流光退化成一道静止的弧，不影响可读性。 */
@property --bloom-halo-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
@keyframes dsh-bloom-halo-drift {
  from { --bloom-halo-angle: 0deg; }
  to { --bloom-halo-angle: 360deg; }
}
/* [LES-10][LES-30] */
body[data-bloom-variant] { --dsw-focus-ring-color: var(--bloom-accent); background-color: var(--dsw-alias-bg-base) !important; }

/* 让 body 的氛围层透出来：DSH 这几个全屏容器自带不透明底色会盖住它。
   侧栏与卡片保留自己的 surface 色（原版同样保留），只做描边和光。 */
body[data-bloom-variant] [class*="_frame"],
body[data-bloom-variant] [class*="_centerCol"],
/* :has() 里不能加子组合器（\`> \`）：实测 DSH 的结构是 _root > _body > _scrollBody，
   scrollBody 是孙子。写成子选择器这条一直没命中 —— 会话区一直盖着
   oklch(0.28 0.02 240) 不透明底，body 的流线在中区完全看不见（这就是
   owner 说「没光感」的真正原因）。 */
body[data-bloom-variant] [class*="_root"]:has([class*="_scrollBody"]),
/* 2026-10-02：DSH 0.2.0 给会话滚动区发了语义属性 data-conversation-scroll
   （实测 0.2.0-rc.2 的 chat 包里有 \`[data-conversation-scroll] .EvIC1a_root{...}\`）。
   按本文件下面那条教训——**用宿主语义属性、不用 hash 类名**——把它一并挂上。
   老类名全部保留：Web UI / 旧构建回退时仍然靠它们。 */
body[data-bloom-variant] [data-conversation-scroll],
body[data-bloom-variant] [class*="_scrollBody"] {
  background-color: transparent;
  background-image: none;
}

/* ═══ 2. 冷光线条 ═════════════════════════════════════════════════
   细、冷、低透明度的莫兰迪描边 + 极弱外辉。深色下最出效果。 */

/* ═══ 侧栏 ════════════════════════════════════════════════════════
   之前只给了右侧一道竖线，内部还是一整块死板的纯色。补足：顶部氛围淡染、
   会话项冷光态、分组标题层级。 */
[class*="_sidebarCol"] {
  position: relative;
  /* v0.15 注：原本想加 inset 描边 + 顶部内高光（"莫兰迪纸边"感），但发现
     src/css/glass.ts 137 行已经有 v0.10.x 的 box-shadow 选择器 —— 它的 inset
     描边用 **纯白色 rgba(255,255,255, .22)**，是 owner 给 10 套变体做的"统一白色
     光带"，不是疏忽。我的 v0.15 想把描边换成 morandi 灰蓝（misty 蓝灰）会
     让 10 套变体的描边颜色不一致、踩 owner 跨变体一致的设计意图。

     在没有更高特异性选择器的情况下，"统一白色"是我的越权代价。故保留
     glass.ts 137 那条 v0.10.x 的设计、v0.15 在 sidebar 上**什么也不加**。
     等 owner 拍板要不要跨变体换色（这是个跨 10 个变体的设计决策）再动。
     密度补齐这一版的"质感"留给气泡纸感 + composer hover lift + 入场节奏。 */
  box-shadow:
    1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) 28%, var(--bloom-hairline)),
    8px 0 28px -12px color-mix(in oklch, var(--bloom-accent, #6b8f71) 30%, var(--bloom-glow));
  /* 顶部莫兰迪淡染，跟主区氛围同源，消除"两块拼起来"的割裂感 */
  background-image:
    linear-gradient(180deg, rgba(var(--bloom-morandi), 0.1), transparent 260px),
    radial-gradient(600px circle at 0% 0%, rgba(var(--bloom-morandi), 0.08), transparent 60%);
}

/* 会话条目：圆角 + 过渡。hover / 选中的着色统一在 §6「会话行」那一处，
   这里不再重复一遍（曾经两处各写一遍 6% 和 7%，靠 !important 决定谁赢，
   等于用 !important 压自己人）。 */
[class*="_sidebarCol"] [role="treeitem"],
[class*="_sidebarCol"] [class*="_sessionRow"] {
  border-radius: 8px;
  transition: background 0.15s ease;
}
[class*="_sidebarCol"] [role="treeitem"][aria-selected="true"] [class*="_title"],
[class*="_sidebarCol"] [class*="_selected"] [class*="_title"] {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
/* v0.10.x（owner 反馈「脏」）：左侧 3px 蓝竖条是脏点 —— 莫兰迪克制不应有这种色块。
   删掉 ::before。选中感靠 bg 的 8% 染色传达。 */

/* 新建会话按钮：极淡底色，无 border，文字与图标都用主文字色（owner 反馈「脏」——
   之前 accent 色的 svg + accent 染色 bg + hairline border 三层叠，跟莫兰迪"统一克制"冲突）。
   现在的按钮只靠 8% accent 染色跟会话行区分，没有色块、没有边框、没有彩色文字。
   ⚠️ 选择器必须写 button[class*="_newSession"]：类名是子串匹配，
   hHd-Xa_newSession 的**后代** hHd-Xa_newSessionLabelMask / _newSessionContent /
   _newSessionLabel / _newSessionShortcut 全都含 "_newSession"，裸写
   [class*="_newSession"] 会把同一份底色叠三层（1-(0.92³)≈22%），
   而 Content 比 LabelMask 宽 38px 且是直角 —— 于是按钮里套出一个硬边小条，
   看上去像「盒中盒」（2026-09-29 实拍）。详见 §去硬边框 那条的同款注解。 */
[class*="_sidebarCol"] button[class*="_newSession"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
  border: 0;
  border-radius: 10px;
  transition: background 180ms ease;
}
[class*="_sidebarCol"] button[class*="_newSession"]:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%);
}
/* 图标和文字都用主色 —— 不让 accent 出现在按钮上，跟莫兰迪统一 */
[class*="_sidebarCol"] button[class*="_newSession"] svg {
  color: var(--dsw-alias-label-primary);
}

/* 分组标题（工作区 / 未分组）：拉开与条目的层级。
   _sectionLabel 是 DSH 实际用的类名片段（qDHVXG_sectionLabel），
   12px + 字距让它明显是「标签」而不是一行内容。 */
[class*="_sidebarCol"] [class*="_sectionLabel"] {
  font-size: 12px;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-caption);
}

/* 分区头右侧的搜索/动作图标：默认 60% 亮度降权，hover 才全亮 ——
   和「工作区」标题同排且全亮时，四个元素抢注意力，列表反而不突出。 */
[class*="_sidebarCol"] [class*="_sectionHeader"] [class*="_searchSlot"],
[class*="_sidebarCol"] [class*="_sectionHeader"] [class*="_headerActions"] {
  opacity: 0.6;
  transition: opacity 150ms ease;
}
[class*="_sidebarCol"] [class*="_sectionHeader"] [class*="_searchSlot"]:hover,
[class*="_sidebarCol"] [class*="_sectionHeader"] [class*="_headerActions"]:hover {
  opacity: 1;
}

/* 会话行元信息（时间戳/来源等 _slot）：DSH 默认 0.55 透明度，
   暗色氛围渐变上偏糊，统一提到主题的 secondary 档（明暗自适应）。 */
[class*="_sidebarCol"] [class*="_sessionRow"] [class*="_slot"] {
  color: var(--dsw-alias-label-secondary);
}

/* 会话列表细滚动条：4px、冷光 thumb、hover 才加强。
   系统默认滚动条在 280px 的窄栏里非常抢；DSH 自己只有全局 alias 变量，
   没有给侧栏列表单独收窄。 */
/* [LES-13] 会话列表只纵向滚动，横向溢出一律裁掉 */
[class*="_sidebarCol"] [class*="_list"] { overflow-x: hidden; }
[class*="_sidebarCol"] [class*="_list"]::-webkit-scrollbar { width: 4px; height: 0; }
[class*="_sidebarCol"] [class*="_list"]::-webkit-scrollbar-track { background: transparent; }
[class*="_sidebarCol"] [class*="_list"]::-webkit-scrollbar-thumb {
  background: color-mix(in oklch, var(--bloom-accent) 30%, transparent);
  border-radius: 999px;
}
[class*="_sidebarCol"] [class*="_list"]::-webkit-scrollbar-thumb:hover {
  background: color-mix(in oklch, var(--bloom-accent) 55%, transparent);
}

/* 侧边栏成「面」：右侧一道冷光分界 + 向内的极淡渐变。
   光靠 sidebar-fill 的底色差不足以让它跟消息区分开 —— 消息区有氛围渐变和气泡，
   侧边栏只有一列文字，不给边界就显得平。分界线用 hairline（比实色 border 轻），
   渐变只在顶部 120px 内，避免整列发灰。

   v0.10.x（owner 反馈「没层次感」）：之前光带 1px + 18% alpha 在截图里几乎
   看不见，侧栏和背景完全融成一片。这里两层：① 内部底色 4% accent 给容器
   自己的"色"，与 body 区分；② 顶部 120px 氛围染。右侧冷光线交给下面的
   ::after / ::before 双层（线 + 光晕），因为 box-shadow inset 会被 glass.ts
   的 _sidebarCol 规则覆盖掉（cascade 顺序），改用伪元素才不会被吃掉。 */
body[data-bloom-variant] [class*="_sidebarCol"] {
  /* 宿主那条 0.5px 实线优先级更高，不加 !important 关不掉（实测覆盖后仍是 0.5px） */
  border-right: 0;
  background-color: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 96%);
  background-image: linear-gradient(
    180deg,
    color-mix(in oklch, var(--bloom-accent) 6%, transparent),
    transparent 120px
  );
  background-repeat: no-repeat;
  background-position: left top;
  background-size: 100% 100%;
}
/* 侧栏右缘的冷光交给 glass.ts 的 box-shadow（向外投）——
   这里曾用 ::after 画一条 18px 渐变，但侧栏 overflow:hidden，伪元素只能落在
   容器内侧，看上去是「向内发光」，owner 反馈很奇怪。box-shadow 的外阴影不受
   自身 overflow 裁剪，是唯一能真正往外散的做法。 */

/* 底部设置区与会话列表之间补一道分隔，让「设置」不像是最后一条会话 */
[class*="_sidebarCol"] [class*="_footer"] {
  border-top: 1px solid var(--bloom-hairline);
}

/* 顶栏下沿冷光线 —— 标题区与消息流之间的分界，比实色 border 轻。
   只给 tabs 这一条真正的分界线：_header 会同时命中 headerActions /
   headerUtilities 等右上角子容器，给它们加投影会凭空多出几个浮块。 */
header[class*="_header"] > div[class*="_tabs"] {
  box-shadow: 0 1px 0 var(--bloom-hairline), 0 6px 20px -12px var(--bloom-glow);
}

/* 排队消息条（输入框上方那条待发送预览）。
   DSH 原样式是「完全透明容器 + 70% 不透明白字」—— 在它自己的纯色底上尚可读，
   但本主题给 body 铺了氛围渐变，背景不再均匀，这条就糊进背景里了。
   这是氛围层带来的副作用，必须由本主题自己补一个实体容器兜住。

   ⚠️ 必须用 :has(> [class*="_preview"]) 收窄，不能裸用 [class*="_dock"]：
   GoalBar（dsh-client-ui-goal）的外层类名也叫「*_dock」，但它是**全宽布局容器**
   （原生 width: calc(100% - 各种 inset)），真正该被看见的条是里面那个限宽居中的
   「*_bar」（max-width: var(--dsh-composer-card-max-width)）。
   裸选择器会把边框+毛玻璃画到那个全宽容器上——实测 dock 1810px 而 bar 只有 748px，
   于是「进行中的目标」左右各露出一大截空壳边框，跟下方输入框完全不对齐。
   QueueDock 一定有「_preview」子元素（就是下一条规则要上色的那个），拿它当判据最稳，
   比写死 QueueDock 的哈希类名（会随 DSH 构建变）可靠。 */
div[class*="_dock"]:has(> [class*="_preview"]) {
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 22%);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--bloom-hairline);
  border-radius: 12px;
}
div[class*="_dock"] [class*="_preview"] {
  color: var(--dsw-alias-label-secondary);
}

/* 消息卡 / 工具调用行：只给轻描边，不给阴影 —— 数量多（一次会话 30+ 个），
   加长距阴影会把整个消息流糊成一片。全部限定 div，否则会命中 SVG 元素。 */
/* 工具调用行：常态不描边，hover 才亮起。
   常驻边框有两个毛病：① 同为工具行，可展开的 Bash 有框、Read/Edit 没框，视觉不一致；
   ② 折叠行实测 748×26，画成圆角框又扁又长，且边框贴着内容区边缘而行内图标有内缩，
   看起来像个输入框。保留 transparent 占位是为了 hover 时不发生布局跳动。

   ⚠️ 2026-10-02：DSH 0.2.0 里 _toolRow 匹配 0 个元素（scripts/dsh-drift.mjs 报出来的），
   新名候选是 _toolChanges。用 :is() 并列，权重不变（:is 取最具体项，仍等于单个 [class*=]）。
   两个都写是因为旧构建（Web UI / 更早的桌面版）仍在用老名。 */
div[class*="_card"],
div:is([class*="_toolRow"], [class*="_toolChanges"]),
div[class*="_panel"] {
  border-radius: 10px;
  border: 1px solid transparent;
  transition: border-color 0.16s ease, background 0.16s ease;
}
div[class*="_card"]:hover,
div:is([class*="_toolRow"], [class*="_toolChanges"]):hover {
  border-color: var(--bloom-hairline);
  background: rgba(var(--bloom-morandi), 0.05);
}
/* 展开态：DSH 的终端区（_terminal）自带 1px 边框 + 12px 圆角，
   外层 card 再描一圈就是两个几乎同尺寸的圆角框相套（实测 439px 套 377px）＝框中框。
   展开后连 hover 边框也不要。 */
div[class*="_card"]:has([class*="_terminal"]),
div[class*="_card"]:has(pre),
div[class*="_card"]:has([class*="_terminal"]):hover,
div[class*="_card"]:has(pre):hover {
  border-color: transparent;
  background: transparent;
}


/* ── 输入框的 1px 丝绸流光（聚焦 / 打字）──────────────────────
   2026-11-04 owner：输入过程中要有一个渐变光效。
   2026-12-05 重做（借自 obsidian-prism 的 .st-chat-unified-vessel::after）：
   原来是**整块**渐变在卡片上横向扫过。浅色档当场被 owner 判为「脏色块」，
   于是又补了一条 [LES-21] 浅色专用规则 —— 两条规则、两个 keyframes，
   维护成本换来的却是一个不够好的效果。

   prism 的做法是只画 1px 边缘：padding:1px + mask-composite: exclude 把
   conic-gradient 裁成一道边框，圆角天然跟着 border-radius 走。
   「空气级 1px 丝绸微流光，仅聚焦时沿外沿淡入并缓慢单向游走，绝非 RGB 跑马灯」
   —— 慢（7.5s/圈）、单向、只亮一小段弧，所以是丝绸不是霓虹。
   深浅两档共用同一条规则，不再需要 [LES-21] 那个浅色分支。 */
div[class*="_composer"] div[class*="_card"]::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: 0;
  background: conic-gradient(
    from var(--bloom-halo-angle, 0deg),
    transparent 0deg,
    transparent 196deg,
    color-mix(in oklch, var(--bloom-accent, #6b8f71) 78%, transparent) 266deg,
    color-mix(in oklch, var(--bloom-accent, #6b8f71) 36%, transparent) 324deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 360ms var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  animation: dsh-bloom-halo-drift 7.5s linear infinite;
  animation-play-state: paused;
}
/* 聚焦：淡入并开始游走。这是「你在跟它说话」的信号，不是装饰。 */
div[class*="_composer"] div[class*="_card"]:focus-within::after {
  opacity: 1;
  animation-play-state: running;
}
/* 打字：同一道弧提速到 2.4s 并整体提亮 —— 保留「打字有反应」的语义，
   但反馈落在边缘，不占输入区的可读面积。 */
body[data-bloom-typing="true"] div[class*="_composer"] div[class*="_card"]::after {
  opacity: 1;
  animation-duration: 2.4s;
  animation-play-state: running;
  filter: brightness(1.18) saturate(1.1);
}
/* 一段时间没动静就停在原地，弧光仍在（typing.ts 打标，#158）。 */
body[data-bloom-halo-rest]:not([data-bloom-typing="true"]) div[class*="_composer"] div[class*="_card"]::after {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  div[class*="_composer"] div[class*="_card"]::after { animation: none; }
}

/* 输入卡片：整个界面的视觉主角，给足纸感。
   必须限定在 composer 内 —— 裸的 [class*="_card"] 会命中 30+ 个消息卡片，
   把长距阴影糊得到处都是。 */
div[class*="_composer"] div[class*="_card"] {
  border: 1px solid var(--bloom-hairline);
  border-radius: 16px;
  /* 三层：顶部内高光（模拟光从上方打来）+ 长距柔影 + 外侧冷辉 */
  box-shadow:
    inset 0 1px 0 rgba(var(--bloom-morandi), 0.14),
    var(--bloom-shadow),
    0 0 24px -14px var(--bloom-glow);
  transition: border-color 0.22s ease, box-shadow 0.22s ease;
}
div[class*="_composer"] div[class*="_card"]:focus-within {
  border-color: var(--bloom-hairline-strong);
  box-shadow:
    inset 0 1px 0 rgba(var(--bloom-morandi), 0.2),
    var(--bloom-shadow),
    0 0 0 2px var(--bloom-glow);
}

/* 消息气泡：柔和圆角 + 近距阴影，脱离"贴在背景上"的平面感。
   限定 div：DSH 的全局 Tooltip 是 span[class*="_bubble"]（见 glass.ts 同名注释），
   不能吃到气泡的圆角/阴影/入场动画 —— 尤其动画：带 !important 的 bloom-fade-up
   会在 420ms 里盖掉 tooltip 的定位 transform（[data-side=right] 的 translateY(-50%)），
   气泡先偏移再跳回，也是"提示看不清"的一部分。 */
div[class*="_bubble"] {
  border-radius: 14px;
  /* v0.15：纸感厚度——顶 1px 高光 + 已有短距阴影 = 上下对照。
     高光透明度刻意低于侧栏(0.16 vs 0.22)：气泡面积大、密集出现，
     高光过亮会变成「锡纸」反光，0.16 是「有光、不抢戏」的甜区。 */
  box-shadow:
    inset 0 1px 0 rgba(var(--bloom-morandi), 0.16),
    var(--bloom-shadow-sm);
}

/* TurnTriggerNodeView uses these aliases for its root and hover state.
   Resolve them from the active palette so a variant switch repaints the card. */
body[data-bloom-variant] [data-turn-trigger] {
  --dsw-alias-turn-trigger-bg: color-mix(in oklch, var(--bloom-accent) 6%, var(--dsw-alias-bg-layer-1));
  --dsw-alias-turn-trigger-bg-hover: color-mix(in oklch, var(--bloom-accent) 10%, var(--dsw-alias-bg-layer-1));
}
/* ReasoningRow's expanded sticky disclosure header uses bg-base natively.
   An opaque palette surface avoids both the default block (#66) and text
   showing through the sticky header while the reasoning body scrolls. */
body[data-bloom-variant] [data-variant="think"][data-expanded] [data-open] [data-disclosure-header] {
  background: color-mix(in oklch, var(--bloom-accent) 4%, var(--dsw-alias-bg-layer-1));
}

/* ═══ 3. Markdown 排版质感 ═════════════════════════════════════════
   照搬原版手法：标题渐变短横、hr 两端消隐、引用块左侧主色条。 */
[class*="_markdown"] h1,
[class*="_markdown"] h2,
[class*="_markdown"] h3 {
  position: relative;
}
[class*="_markdown"] h1::after,
[class*="_markdown"] h2::after,
[class*="_markdown"] h3::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -0.34em;
  height: 2px;
  border-radius: 999px;
  background: linear-gradient(90deg, rgba(var(--bloom-morandi), 0.45), transparent);
}
[class*="_markdown"] h1::after { width: 76px; height: 3px; }
[class*="_markdown"] h2::after { width: 56px; }
[class*="_markdown"] h3::after { width: 40px; background: linear-gradient(90deg, rgba(var(--bloom-morandi), 0.28), transparent); }

hr {
  border: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--bloom-hairline-strong), transparent);
}

blockquote {
  border-left: 3px solid rgba(var(--bloom-morandi), 0.55);
  border-radius: 12px;
  background: rgba(var(--bloom-morandi), 0.07);
  box-shadow: var(--bloom-shadow-sm);
}

/* 代码：内联块用莫兰迪淡底（变量已在 alias 层修正为背景色），
   块级代码加冷光描边 + 圆角，消除方角感 */
code {
  border-radius: 6px;
}

/* 代码块：描边/阴影只能给「有实色背景的那一层」——DSH 的结构是
     div.md-code-block（实色底 + 圆角）> div > pre.shiki（背景透明）
   曾经把 border/box-shadow 加在 pre 上：两层各画一个 12px 圆角框 = 框中框，
   而且 pre 背景透明，阴影直接投进容器内部形成一圈脏边。
   md-code-block 是 DSH 的全局类名（非 CSS Modules hash），可以稳定引用。 */
.md-code-block {
  border: 1px solid var(--bloom-hairline);
  box-shadow: var(--bloom-shadow-sm);
  /* 必须是 clip，不能是 hidden（#156）：宿主的复制按钮是 position: sticky; top: 0
     （CodeBlock.module.css 的 .bannerWrap，宿主自己在那儿写了「overflow:hidden on
     .block would kill the sticky banner」）。overflow: hidden 会把代码块变成一个
     滚动容器 —— 哪怕它从不滚动 —— sticky 的 top: 0 就改成相对代码块自身，页面一滚
     复制按钮就跟着滚走，只在顶端能看见。clip 同样裁掉圆角外的溢出，但不创建滚动
     容器，sticky 照常吸顶。表格那边（下方 §表格）早就是 clip，同一套理由。 */
  overflow: clip;
}
.md-code-block pre,
pre.shiki {
  border: 0;
  border-radius: 0;
  box-shadow: none;
}
/* 兜底：不在 md-code-block 里的裸 pre 才自己描边 */
pre:not(.shiki) {
  border-radius: 12px;
}
pre code {
  border-radius: 0;
  background: transparent;
}

/* 表格：严格限定在 [_tableScroll] 容器内，只动 markdown 渲染的聊天表格，
   不影响 DSH 会话列表（Y0dWHa_table）这类其他用途的 <table>。
   DSH 原生规则：th/td 各有一条 border-bottom，th:first-child 与 td:first-child
   的 padding-left:0（让首列对齐正文），空 cell 仍撑出 100px min-width。
   三个肉眼短板：① 表头只有加粗无底色，与主体混淆；② 无列分隔，像列表不像表；
   ③ 空 cell 100px 留白让残缺行（如 P1 状态列空）看着"半残废"。

   ⚠️ 2026-10-02：DSH 0.2.0 把容器名从 _tableScroll 改成了 _tablePane
   （scripts/dsh-drift.mjs 报出来的：这个语义名在 0.2.0 里匹配 0 个元素，
   也就是下面这一整块表格样式一直在静默失效）。用 :is() 并列新旧名 ——
   :is() 的权重取最具体的那一项，和单个 [class*=] 相同，所以这次改动
   没有动任何规则的权重。 */
:is([class*="_tableScroll"], [class*="_tablePane"]) {
  /* #76/#62: the scroll viewport may be wider than its table (native wide-table
     lead padding). Paint the table, otherwise this creates an empty framed tail. */
  border: 0;
  border-radius: 0;
  background: transparent;
  /* 2026-10-24 · #52/#48：容器被主题加了边框圆角，但 DSH 0.2.0 把 _tableScroll
     改名 _tablePane 后不再保证原生横向滚动 —— 宽表格直接戳穿聊天气泡边界（#52），
     多列表格越界后边框圆角失去裁切、格线在角部戳出读作「变形」（#48）。
     overflow-x:auto 同时给回「滚动能力」和「圆角裁切」（auto 会裁剪并尊重 radius，
     hidden 只裁不滚会废掉滚动，两个都不能用错）。
     注意：overflow-x 非 visible 时另一轴的 visible 会被强制成 auto，
     对纯展示表格无副作用。旧名 _tableScroll 原生已是滚动容器，重复声明无害。 */
  overflow-x: auto;
}

/* 上面那条会在层叠里输给 DSH 自己的 .md-table-wide 修饰类（实测 2026-10-24：
   ._tableScroll_哈希.md-table-wide => overflow-x:hidden，权重 (0,2,0) > 单属性选择器
   的 (0,1,0)，宽表被无声裁掉右半边）。双写属性选择器把权重抬到 (0,2,0)。
   ⚠️ 不能指望平权重时靠注入序取胜：DSH 的 Markdown 样式在第一条回答出现时才加载，
   排在插件 <style> 之后（#199，DSH 0.3.0-rc.5 实测）。真正兜底的是下面带
   body[data-bloom-variant] 的规则。hidden 改 auto 对「本就放得下」
   的表格零影响（无溢出就没有滚动条），只在内容实在放不下时把「裁掉」换成「可滚」。 */
[class*="_tableScroll"][class*="_tableScroll"],
[class*="_tablePane"][class*="_tablePane"] {
  overflow-x: auto;
}
/* DSH 0.2.1: >=4 columns uses md-table-wide, otherwise tableFill.
   Keep the wide branch intrinsic, including short four-column tables (#62).
   Match the native hover/focus specificity so its hidden/scroll + padding
   swap cannot change the viewport height or expose a bottom white band (#76). */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]).md-table-wide,
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]).md-table-wide:is(:hover, :focus-visible) {
  overflow-x: auto;
  padding-bottom: 0;
  scrollbar-gutter: stable;
  scrollbar-width: thin;
}
/* [LES-08b] 会话 tab 轨迹区滚动条：几何保留，滑块平时全透明，悬停才显色 */
body[data-bloom-variant] main [class*="_scroll"]::-webkit-scrollbar-thumb,
body[data-bloom-variant] div[class*="_tableScroll"]::-webkit-scrollbar-thumb,
body[data-bloom-variant] div[class*="_tablePane"]::-webkit-scrollbar-thumb {
  background: transparent;
}
body[data-bloom-variant] main [class*="_scroll"]:hover::-webkit-scrollbar-thumb,
body[data-bloom-variant] div[class*="_tableScroll"]:hover::-webkit-scrollbar-thumb,
body[data-bloom-variant] div[class*="_tablePane"]:hover::-webkit-scrollbar-thumb {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 55%);
}

/* [LES-08] 宽表滚动条：几何恒定，平时透明，悬停或聚焦才显色 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]).md-table-wide {
  scrollbar-color: transparent transparent;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]).md-table-wide:is(:hover, :focus-visible) {
  scrollbar-color: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 62%) transparent;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--bloom-hairline);
  border-radius: 10px;
  background: rgba(var(--bloom-morandi), 0.02);
  overflow: visible;
}
/* 宿主相邻表格之间没有间距；加了外框后会粘成一张，按段落间距隔开（#199）。 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) + :is([class*="_tableScroll"], [class*="_tablePane"]) {
  margin-top: var(--dsl-markdown-paragraph-gap, 16px);
}
/* #199: 不在 <table> 上用 overflow: clip（会裁切贴边的首/末列内容），
   改为四角单元格自带 9px 内圆角（10px 外框 - 1px 边框），兜住表头/斑马纹/悬停底色。 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > :is(thead, tbody):not(thead + tbody) > tr:first-child > :is(th, td):first-child {
  border-top-left-radius: 9px;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > :is(thead, tbody):not(thead + tbody) > tr:first-child > :is(th, td):last-child {
  border-top-right-radius: 9px;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > :is(thead, tbody, tfoot):last-child > tr:last-child > :is(th, td):first-child {
  border-bottom-left-radius: 9px;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > :is(thead, tbody, tfoot):last-child > tr:last-child > :is(th, td):last-child {
  border-bottom-right-radius: 9px;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]).md-table-wide > table {
  width: max-content;
  min-width: 0;
  max-width: none;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]):not(.md-table-wide) > table {
  width: 100%;
  max-width: none;
}
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) th,
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) td {
  border-color: var(--bloom-hairline);
  border-right-width: 1px;
  border-right-style: solid;
  border-bottom-width: 1px;
}
/* #199: 选择器带上 > table，权重 (0,3,3) 高于宿主晚加载的首末列规则 (0,2,1)，
   也高于宿主宽表专用的 .md-table-wide > table th:last-child (0,3,2)，
   确保首/末列始终保留 16px 内边距；外框已由 <table> 绘制，末列右边框、末行底边框清零。 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table th:first-child,
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table td:first-child { padding-left: 16px; }
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table th:last-child,
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table td:last-child { border-right: 0; padding-right: 16px; }
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > :is(thead, tbody, tfoot):last-child > tr:last-child > :is(th, td) {
  border-bottom: 0;
}
:is([class*="_tableScroll"], [class*="_tablePane"]) thead th {
  background: rgba(var(--bloom-morandi), 0.10);
  font-weight: 600;
  border-bottom-width: 1px;
  border-bottom-color: var(--bloom-hairline-strong);
  color: var(--dsw-alias-label-secondary, currentColor);
}
/* 底色画在单元格而非 <tr> 上，配合 overflow: visible 让末行悬停也能贴合底部 9px 圆角；
   权重 (0,3,5) 高于 glass.ts 暗色斑马纹 (0,3,4)。 */
body[data-bloom-variant] :is([class*="_tableScroll"], [class*="_tablePane"]) > table > tbody > tr:hover > :is(td, th) {
  background: rgba(var(--bloom-morandi), 0.06);
}
/* 空 cell 视觉降权：透明度 0.35，省得缺值列（P1 状态空）显得行"断了一截" */
:is([class*="_tableScroll"], [class*="_tablePane"]) td:empty { opacity: 0.35; }

/* 推理中的「深度求索中，用时 1分30秒」：DSH 原生 shimmer 直接使用 DeepSeek 静态蓝。
   Bloom 为每个变体提供主色及两种邻近色，做成克制的三色光谱流动：有 Gemini
   式的生命力，但色相始终属于当前主题。以语义后缀而非 CSS Module hash 匹配。

   ⚠️ 2026-09-29（用户「原来好看的渐变动效没了」）：老选择器 [class*="_turnStatus"]
   在当前 DSH 上**命中 0 个元素** —— DSH 把这个组件改名了，现在是
   <button data-turn-process> > span._label，跑完和跑着共用同一个元素。
   失配是静默的：不报错、门禁全绿，只是渐变没了（这正是本文件头部写的
   「失配时退回纯色」那条安全降级的代价）。
   新的钩子用 data-turn-process（宿主语义属性，不带 hash，比类名稳）；
   「跑完的不闪」由 dom.ts 的 markLiveTurn() 打 data-bloom-live-turn 解决 ——
   跑完和跑着是同一个元素，只有文本在变能区分。
   老选择器保留：DSH 回退到旧构建时它仍然生效。

   ⚠️ 两条分开写、!important 只留给老选择器：新钩子那条特异度已经是
   (0,4,2)（body + 属性 + button + 两个 data 属性 + 类名子串），实测压得过
   DSH 的 .l_V-RG_label (0,1,0)，不需要 !important；加了就撞 !important 预算棘轮
   （check.mjs 的 IMPORTANT_BUDGET），而那个预算的存在就是为了逼人回头想
   「有没有更省的办法」。 */
body[data-bloom-variant] button[data-turn-process][data-bloom-live-turn] [class*="_label"] {
  background-image: linear-gradient(
    110deg,
    var(--bloom-motion-1) 0%,
    var(--bloom-motion-2) 24%,
    var(--bloom-motion-3) 43%,
    var(--bloom-motion-1) 60%,
    var(--bloom-motion-2) 78%,
    var(--bloom-motion-3) 100%
  );
  background-size: 260% 100%;
  /* 新组件不再自带 text-fill 那套：实测 label 的 -webkit-text-fill-color 是
     实色（label 色），只给渐变不裁字的话，渐变整个看不见。所以三件套要一起写。 */
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: bloom-deep-dive-spectrum 3.6s ease-in-out infinite alternate;
}
/* 老组件：DSH 旧构建里这个 shimmer 自带 !important，只能跟着加 */
body[data-bloom-variant] [class*="_turnStatus"]:not([class*="_turnStatusClock"]) {
  background-image: linear-gradient(
    110deg,
    var(--bloom-motion-1) 0%,
    var(--bloom-motion-2) 24%,
    var(--bloom-motion-3) 43%,
    var(--bloom-motion-1) 60%,
    var(--bloom-motion-2) 78%,
    var(--bloom-motion-3) 100%
  );
  background-size: 260% 100% !important;
  animation: bloom-deep-dive-spectrum 3.6s ease-in-out infinite alternate !important;
}
[class*="_turnStatusClock"] {
  color: color-mix(in oklch, var(--bloom-motion-2) 58%, var(--dsw-alias-label-caption)) !important;
  -webkit-text-fill-color: color-mix(in oklch, var(--bloom-motion-2) 58%, var(--dsw-alias-label-caption)) !important;
}
@keyframes bloom-deep-dive-spectrum {
  from { background-position: 100% 0; }
  to { background-position: 0 0; }
}

/* ═══ 在跑的步骤文字（"准备运行命令…" / "运行命令" / 思考中的标题）═════════
 *
 * DSH 自己有一套 shimmer：span[data-text-shimmer]（在跑才挂这个属性），
 * 用 currentColor 画一条 50% 透明的横带扫过文字。效果本身是对的，问题是
 * **颜色是继承来的灰**（label-caption）—— 放在 Bloom 的暗底上就是一道灰影，
 * 主题色一点都进不去。
 *
 * 所以这里只换颜色、不换动作：几何、时长、缓动、keyframes 全部沿用 DSH 的
 * （background-size 250% / position 100%→0% / spread 变量），把 currentColor
 * 换成 Bloom 的 motion 三色 —— 暗色下是一道青→蓝→紫的高光扫过，亮色下自动
 * 换成对应的暗色档（motion-* 本身就随明暗翻转）。
 * 换动作等于和 DSH 的动画打架：它的 keyframes 名带 hash，改一次断一次。
 *
 * ⚠️ 钩子用 [data-text-shimmer] 而不是任何类名：这是宿主给的语义属性，
 * 不带 hash、不随版本改名（对照上面 [class*="_turnStatus"] 的教训）。
 * 实测它在跑的时候才出现，跑完就没了 —— 判断「在跑」不需要我们再写一套。 */
body[data-bloom-variant] [data-text-shimmer] {
  background-image: linear-gradient(
    90deg,
    color-mix(in oklch, var(--bloom-motion-1, #6b8f71) 62%, transparent) calc(50% - var(--dsh-text-shimmer-spread, 24px)),
    var(--bloom-motion-2, #6b8f71) 50%,
    color-mix(in oklch, var(--bloom-motion-3, #6b8f71) 62%, transparent) calc(50% + var(--dsh-text-shimmer-spread, 24px))
  );
  /* 文字被 background-clip:text 裁出来后没有阴影能力，用 filter 补一层外辉 ——
     现代做法（drop-shadow 跟随裁剪后的字形），比 text-shadow 干净。
     透明度压到 72%：这是「亮着」而不是「发烫」，亮色下会自动更淡。 */
  filter: drop-shadow(0 0 10px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 72%));
}
/* 正在跑的那一步：不加底色、不加描边。
   曾经给它加过「7% accent 底 + 一道发丝边」的胶囊，owner 一眼否掉
   （2026-09-29：「为啥你要加背景？」）—— 和本文件 §新建会话按钮 写的是同一条
   规矩：莫兰迪靠淡染色区分，不靠色块；状态靠颜色和动效说话，不靠盒子。
   盒子还会和消息流里其它圆角元素撞形，看着像另一个控件。
   真正的信号是这三样：文字的高光扫过 + 外辉、图标染成 accent 并呼吸。 */
body[data-bloom-variant] button:has(> [data-text-shimmer]) [data-step-process-icon] {
  color: var(--bloom-accent, #6b8f71);
  animation: bloom-live-breathe 1.8s ease-in-out infinite;
}
@keyframes bloom-live-breathe {
  0%, 100% { opacity: 0.72; }
  50%      { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  /* DSH 自己会把 shimmer 关掉，这里补齐：颜色保留（别让文字变成纯灰），动效归零。
     ⚠️ 这一段一条 !important 都不加：里面的选择器跟常态那几条完全相同
     （(0,2,0) / (0,3,1)），而本段在它们之后，天然压得住；
     DSH 那边的 (0,1,0) 也压得过。加了只会撞 IMPORTANT_BUDGET 棘轮。 */
  body[data-bloom-variant] [data-text-shimmer] {
    animation: none;
    background-position: 50% center;
    filter: none;
  }
  body[data-bloom-variant] button:has(> [data-text-shimmer]) [data-step-process-icon] {
    animation: none;
  }
  body[data-bloom-variant] button[data-turn-process][data-bloom-live-turn] [class*="_label"],
  [class*="_turnStatus"]:not([class*="_turnStatusClock"]) {
    animation: none !important;
    background-position: 50% 0 !important;
  }
}

/* 选中文本：原版用 accent 混 80%，比 DSH 默认的 85% 更实，能看清 */
::selection {
  background: color-mix(in oklch, var(--bloom-accent), transparent 78%);
}

/* ═══ 4. 裸露的 <think> 标签 ═══════════════════════════════════════
   由 markThinkTags() 打标（见该函数注释：这是 workaround，根因在 LLM 适配层）。
   标签行整行隐藏 —— 实测它们各自独占段落，隐藏不丢内容；
   标签之间的思考内容只降权、不隐藏，用冷光竖线标出，信息仍可读。 */
[data-bloom-think] {
  display: none !important;
}
/* 左侧冷光竖线 + 降低透明度。
   ⚠️ 竖线错位的坑：思考块是一串平铺的兄弟元素（p / ul / ol / h3 / div），各标签
   默认 margin-left 不同（实测 p 被置为 0、ul 为 2px），不强制归零就会让竖线
   错开 2px、连不成一条直线。所以 margin-left 必须 !important 压平。
   另：用背景色块代替竖线会让每段变成一张「卡片」，且色块边缘直接贴住文字，
   观感更差 —— 竖线 + 内边距才是对的做法。 */
[data-bloom-think-body] {
  opacity: 0.62;
  border-left: 2px solid var(--bloom-hairline);
  margin-left: 0 !important;
  padding-left: 14px;
  transition: opacity 0.2s ease, border-color 0.2s ease;
}
[data-bloom-think-body]:hover {
  opacity: 0.92;
  border-left-color: var(--bloom-hairline-strong);
}
/* 列表要保留编号/圆点的缩进，否则 padding 被覆盖后编号会贴到竖线上 */
ul[data-bloom-think-body],
ol[data-bloom-think-body] {
  padding-left: 38px;
}

/* ═══ 6. 微交互动效系统（v0.5.0）══════════════════════════════════
   原则（导师批注）：
   ① 只为「状态反馈」动：hover=可点、active=按下、选中=切换；
   ② 统一时长/缓动走 token（反馈 120ms、常规 140ms、大过渡 180ms；
      ease-out 入场、通用 ease），全站一致，否则就是「东一块西一块」；
   ③ 只动 transform/opacity（GPU 合成不动布局），backdrop-filter 很贵不放进 transition；
   ④ prefers-reduced-motion 一律降级成瞬间（无动画）。
   别加「为了炫而炫」的常驻动画——那个会回到「脏/四不像」。 */
body {
  --bloom-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  --bloom-ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  /* 弹簧：会冲过 1 再回落（1.08 的那一下）。只给「抬起 / 探出」这类有质量感的位移用，
     淡入淡出仍走 ease-out —— 透明度上回弹会闪一下。
     曲线取自 obsidian-prism 的 --ag-spring-sidebar-ease。 */
  --bloom-ease-spring: cubic-bezier(0.22, 1.08, 0.36, 1);
  /* 鼠标跟随光斑的指针坐标（相对色块左上角）。由 switcher.ts 的 pointermove 写入；
     没写过时落在屏幕外，等于不可见 —— 这样初始态不需要额外的 opacity 兜底。 */
  --bloom-px: -99px;
  --bloom-py: -99px;
  /* Keep the legacy token name; expanded content now settles without overshoot. */
  --bloom-ease-back: var(--bloom-ease-out);
  --bloom-dur-fast: 120ms;
  --bloom-dur: 140ms;
  --bloom-dur-slow: 180ms;
}

/* [LES-13] 侧栏会话行：只淡染与按下微缩，不做位移，避免撑出横向滚动条 */
[class*="_sidebarCol"] [role="treeitem"],
[class*="_sidebarCol"] [class*="_sessionRow"] {
  transition:
    background var(--bloom-dur-fast) var(--bloom-ease),
    transform var(--bloom-dur-fast) var(--bloom-ease);
}
[class*="_sidebarCol"] [role="treeitem"]:active { transform: scale(0.996); }

/* [LES-02] 侧栏分组：去硬边框，紧凑 6px 留白避免工作区列表过度稀疏 */
[class*="_sidebarCol"] [class*="_groupSection"] + [class*="_groupSection"] {
  margin-top: 6px;
}

/* 会话行：圆角 + hover 淡染，靠留白区分，不描边不画网格 */
[class*="_sidebarCol"] [class*="_sessionRow"] {
  position: relative;
  border-radius: 8px;
}
[class*="_sidebarCol"] [class*="_sessionRow"]:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 93%);
}

/* [LES-02] 当前选中行：8% 极淡主色染色，不加生硬边框与高亮竖条 */
[class*="_sidebarCol"] [class*="_sessionRow"][class*="_selected"],
[class*="_sidebarCol"] [class*="_sessionRow"][aria-selected="true"],
[class*="_sidebarCol"] [role="treeitem"][aria-selected="true"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
}

/* 输入卡片 hover：只提描边，不抬、不换阴影。
   v0.15 曾在这里加 transform: translateY(-1px) + box-shadow: var(--bloom-shadow)
   想让卡片"浮起来"，实际两半都不对：
   ① box-shadow 从没生效 —— GLASS_CSS 的 body[data-bloom-variant] … _card
      特异性 (0,3,3) 高于这里的 :hover (0,3,2)，阴影永远是玻璃那套；
   ② transform 生效了，但它违反 glass.ts 侧栏注释里的判据：输入卡的
      conversation.input.overlay 槽会注入 fixed 元素（dsh-convmap，issue #15），
      transform 会让卡片成为它们的 containing block —— hover 时浮层跟着错位。
      而且输入框是打字的地方，不是按钮，光标停上去就抖一下只会分神。 */
div[class*="_composer"] div[class*="_card"] {
  transition:
    border-color var(--bloom-dur) var(--bloom-ease),
    box-shadow var(--bloom-dur) var(--bloom-ease);
}
div[class*="_composer"] div[class*="_card"]:hover {
  border-color: var(--bloom-hairline-strong);
}

/* 主题自己的按钮：按下微缩（明确「点到了」） */
.dsh-bloom-trigger:active,
.dsh-bloom-option:active,
[class*="_sidebarCol"] button:active { transform: scale(0.985); }

/* ═══ 焦点环兜底：统一成主题色 ═══
   DSH 有些控件（例如设置面板右上角的关闭按钮）没定义自己的 focus 样式，
   于是露出**浏览器默认**的 focus ring —— Chrome 暗色下是一圈亮蓝
   rgb(153,200,255)，跟 8 套莫兰迪配色全都打架（用户实拍反馈里那个蓝圈）。
   注意它不是 DSH 的 token，改 --dsw-* 改不到，只能靠这条兜底。

   注意：浏览器对可编辑输入元素（contenteditable / textarea）无论鼠标还是键盘
   都会匹配 :focus-visible；而 composer 外层 _card 已经用 :focus-within /
   :has(:focus-visible) 提供圆角焦点环，不能再给内层编辑框套一层直角 outline。
   用 :where(...) 包住排除条件，保持全局 :focus-visible 的 (0,1,0) 特异性不变。 */
:focus-visible:not(:where(div[class*="_composer"] div[class*="_card"] :is([data-composer-input], [contenteditable="true"], textarea))) {
  outline: 2px solid var(--dsw-focus-ring-color, var(--bloom-accent)) !important;
  outline-offset: 2px;
}
div[class*="_composer"] div[class*="_card"] :is([data-composer-input], [contenteditable="true"], textarea):focus-visible {
  outline: none;
}

/* 重新截图/使用观察时可平滑淡入的低频面板入场（默认不绑到常驻元素上） */
@keyframes bloom-panel-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}

/* ═══ 6.5 空状态视觉锚点 (v0.10.x) ═══════════════════════════════════
 *
 * owner 反馈「没层次感」：空状态下「探索未至之境」一行字飘在苍白画布上，
 * 眼睛找不到着陆位置。这里在 scrollBody 没有气泡时（即空状态），在中央
 * 投一团主题色光晕 + 慢呼吸，给视觉一个焦点。光晕跟 message 流重叠的
 * 概率低（消息堆在顶部），不会污染正常态。
 *
 * selector 限制条件：\`:not(:has(div[class*="_bubble"]))\` 确保只在没消息时出现；
 * 有消息时这条规则不匹配，::before 不渲染。\`:has()\` Chrome 105+/Safari 15.4+。
 * 限定 div 同样是为了不把 tooltip（span）算进"有消息"。 */
[class*="_scrollBody"] { position: relative; }
[class*="_scrollBody"]:not(:has(div[class*="_bubble"]))::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: 0.85;
  background: radial-gradient(
    42% 32% at 50% 48%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%) 0%,
    color-mix(in oklch, var(--bloom-aurora-stream-2), transparent 92%) 35%,
    transparent 68%
  );
}
/* 2026-09-27 修 #32「空状态下页面持续上下浮动」：
   原来 50% 帧是 transform: scale(1.05)。这块 ::before 用 inset:0 铺满整个
   消息区（实测 900px 高），scale 以中心为原点，垂直方向上下各动约 11px；
   4.2s infinite 且不依赖任何操作，视线读成「画布自己在抖」而不是呼吸。
   改成只动 opacity：零位移、只走合成器，呼吸感靠明暗传达。
   想找回一点尺寸脉动，scale 上限别超过 1.005（900px 上约 ±2px）。 */
@keyframes bloom-anchor-breathe {
  0%, 100% { opacity: 0.72; }
  50%      { opacity: 1; }
}

/* ═══ 7. 全站统一入场系统 (v0.10.x) ═════════════════════════════════
 *
 * owner 反馈：「除了深度求索中的文字有动效外，别的几乎是没有任何吸引到我的动画」
 * ——所以这一节专门把页面"活起来"：消息气泡/工具行/侧栏/顶栏首次入场都走
 * 同一条 keyframe，长度/缓动全走 §6 的 token；只动 opacity + transform，
 * prefers-reduced-motion 下由下方媒体查询清零。
 *
 * 为什么用 \`animation\` 而不是 transition + \`:not([hidden])\`：
 *   后者在 React 里反复 toggle hidden 时 transition 不会重新计算；
 *   且「元素插入」这件事 transition 表达不了。\`animation\` 在元素 mount 那一刻
 *   唯一一次触发，正好对应「第一次出现在视野中」的语义；React 重渲染复用
 *   DOM 节点时也不会重放，不会污染正常状态切换。
 */
@keyframes bloom-fade-up {
  /* v0.15：入场位移从 16 → 12px——320ms 配合 12px 是行业甜区，
     16px 配合 320ms 会"顿"一下才到位。形状不变，只是更轻。 */
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: none; }
}
@keyframes bloom-fade-down {
  /* v0.15：顶栏从顶部滑下，从 -12 → -8px，配合更短的 200ms 让"开页"更利落。 */
  from { opacity: 0; transform: translateY(-8px); }
  to   { opacity: 1; transform: none; }
}

/* 消息气泡 / 工具调用行 / 滚动体内的卡片 —— 整页停留时间最长的地方。
   气泡限定 div（span 的 _bubble 是全局 Tooltip，动画会盖掉它的定位 transform，
   见 §3 气泡圆角处的注释）。
   \`:not(:has(...))\` 排除含终端 / 代码块的卡：它们是「展开后才有」的元素，
   跟着外层一起进，单独动会让代码块在父卡里飘。
   !important 必要：DSH 在这些元素上有自己的 \`animation\`（比如呼吸 loader），
   后注入的会赢；用 !important 让 Bloom 的入场动画压过它。 */
div[class*="_bubble"],
div:is([class*="_toolRow"], [class*="_toolChanges"]),
div[class*="_scrollBody"] > div[class*="_card"]:not(:has([class*="_terminal"])):not(:has(pre)) {
  animation: bloom-fade-up 240ms var(--bloom-ease-out) backwards !important;
}
/* 侧栏会话行：页面打开时整组淡入（一次性，不是循环） */
[class*="_sidebarCol"] [role="treeitem"] {
  animation: bloom-fade-up 200ms var(--bloom-ease-out) backwards !important;
}
/* 顶栏 —— 从顶部滑下比从下方滑上更贴「页面打开」的语义。
   :has(> _tabs) 是"真顶栏"的唯一判据，见下方 §去硬边框 里的说明。 */
header[class*="_header"] {
  animation: bloom-fade-down 240ms var(--bloom-ease-out) backwards !important;
}
/* 顶栏两按钮入场（newSession / Bloom trigger）：transform / box-shadow
   加到原 transition 里 —— 原来 WIP 只 transition 了 background，
   加 lift 不需要新 transition 字段，hover 时一并平滑。
   ⚠️ 原来还有一条 [class*="_sessionLogButton"]：2026-09-29 实测该语义名在
   DSH 全部包里 0 命中（顶栏现在只挂 Bloom 切换器），属于死规则，已删。 */
button[class*="_newSession"],
.dsh-bloom-trigger {
  animation: bloom-fade-down 200ms var(--bloom-ease-out) backwards !important;
}
button[class*="_newSession"]:hover,
.dsh-bloom-trigger:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 14px -6px var(--bloom-glow);
}

/* ═══ 输入卡三态 ═══════════════════════════════════════════════════
 * owner 要的是"输入框会说话"（2026-09-10）：
 *   静置   —— 光晕边框慢呼吸（还活着，在等你）
 *   聚焦   —— 同一条呼吸，节奏收紧一倍（跟手）
 *   执行中 —— 流光沿边框流转（它在跑）
 *
 * 两个 @property 是必需的：普通自定义属性在 keyframes 里只会**离散跳变**，
 * 声明了 syntax 浏览器才真正插值。--bloom-halo 推 glass.ts 里那圈主题色
 * 外晕的浓度（阴影本体写在那边，这里只给数值）；--bloom-spin 推 conic
 * 渐变的起始角。
 *
 * 「执行中」的判据是 :has([class*="_pending"])：uV2eYG_pending 是 DSH 自己的
 * 待处理指示点（8px 圆点 + 1s 脉冲），只在跑的时候渲染进输入卡 —— idle 态
 * 实测 DOM 里查不到。比按 aria-label="停止" 判稳（那个会随界面语言变）。 */
/* #130 性能修复：移除 @property，避免空闲常驻 52 次/秒样式重算。
   外晕改用固定浓度，执行中流光改用 GPU 可合成的 rotate。 */
@keyframes bloom-ring-spin {
  to { rotate: 360deg; }
}

body[data-bloom-variant] div[class*="_composer"] div[class*="_card"] {
  --bloom-halo: 0.55;
}

/* 执行中：1.5px 的一圈环，conic 起始角在转，看上去像一束光绕着卡边跑。
   mask 两层 + exclude 把实心圆角矩形挖成环，padding 就是环的粗细。
   角度停留在 52%~90% 这一段，所以任一时刻只有约三分之一圈是亮的 ——
   亮满一整圈就成了跑马灯，不是"流光"。 */
body[data-bloom-variant] div[class*="_composer"] div[class*="_card"]:has([class*="_pending"])::after {
  content: '';
  position: absolute;
  inset: -1.5px;
  border-radius: 18px;
  padding: 1.5px;
  pointer-events: none;
  background: conic-gradient(
    from 0deg,
    transparent 0 52%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 20%) 70%,
    color-mix(in oklch, var(--bloom-motion-2, #6b8f71), transparent 45%) 80%,
    transparent 90% 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: bloom-ring-spin 2.6s linear infinite;
}
/* 跑起来时呼吸让位给流光 —— 两套动效同时在同一块边上跑会互相打架 */
body[data-bloom-variant] div[class*="_composer"] div[class*="_card"]:has([class*="_pending"]) {
  --bloom-halo: 0.7;
  animation: none;
}

/* View Transition：主题切换时整页 cross-fade，让颜色"流过去"而不是瞬切。
   只有浏览器支持 \`document.startViewTransition\` 时才触发（switcher.ts 里
   调），这里只控动画时长 / 缓动；不支持和 reduced-motion 一起由下方兜底
   清零。 */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 320ms;
  animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
}

/* ④ 无障碍与手动动效开关（#129/#131）：全部降级为静止
   ⚠️ 手动开关这条必须独立成块：若把它的选择器列表和后面的 @media 用逗号连在
   一起，@media 会被当成选择器列表的一部分，整个块连同无障碍降级一起被浏览器
   丢弃（实测 stylesheet 里只剩 2 个 CSSMediaRule 而不是 3 个），结果【动效】
   开关按下去没反应，prefers-reduced-motion 也失效。 */
body[data-bloom-motion="off"] [class*="_sidebarCol"] [role="treeitem"],
body[data-bloom-motion="off"] .dsh-bloom-switcher,
body[data-bloom-motion="off"] .dsh-bloom-trigger,
body[data-bloom-motion="off"] .dsh-bloom-option,
body[data-bloom-motion="off"] .dsh-bloom-option__swatch,
body[data-bloom-motion="off"] .dsh-bloom-menu,
body[data-bloom-motion="off"] [class*="_composer"] div[class*="_card"],
body[data-bloom-motion="off"] [class*="_composer"] div[class*="_card"]::after,
body[data-bloom-motion="off"] [class*="_composer"] div[class*="_card"]:has([class*="_pending"])::after,
body[data-bloom-motion="off"] div[class*="_bubble"],
body[data-bloom-motion="off"] div:is([class*="_toolRow"], [class*="_toolChanges"]),
body[data-bloom-motion="off"] div[class*="_scrollBody"] > div[class*="_card"],
body[data-bloom-motion="off"] button[class*="_newSession"],
body[data-bloom-motion="off"] [class*="_scrollBody"]:not(:has(div[class*="_bubble"]))::before,
/* 常驻动画补漏（2026-12-05，#146/#158）：下面这些原本不在动效开关里，
   用户把「动效」关掉后它们照跑 —— 流星每颗一个合成层、deep-dive-spectrum 动的是 background-position（重绘属性，不走合成器）。 */
body[data-bloom-motion="off"] .dsh-bloom-sparkles > b.s-met,
body[data-bloom-motion="off"] [class*="_turnStatus"]:not([class*="_turnStatusClock"]),
body[data-bloom-motion="off"] [class*="_turnStatusClock"],
body[data-bloom-motion="off"] [data-text-shimmer],
body[data-bloom-motion="off"] .dsh-bloom-typing-canvas,
body[data-bloom-motion="off"] .dsh-bloom-typing-horizon,
body[data-bloom-motion="off"] .dsh-bloom-hs-tab,
body[data-bloom-motion="off"] .dsh-bloom-hs-cell,
body[data-bloom-motion="off"] button:has(> [data-text-shimmer]) [data-step-process-icon],
/* body 是 html 的直接子节点。避免每次插入菜单或消息时向下搜索整页。 */
html:has(> body[data-bloom-motion="off"])::view-transition-old(root),
html:has(> body[data-bloom-motion="off"])::view-transition-new(root) {
  animation: none !important;
  transition: none !important;
}
/* 动效关掉后流星仍留着 will-change，会白占合成层；一并摘掉。 */
body[data-bloom-motion="off"] .dsh-bloom-sparkles > b.s-met {
  will-change: auto !important;
}
body[data-bloom-motion="off"] [data-text-shimmer] { filter: none !important; }

@media (prefers-reduced-motion: reduce) {
  [class*="_sidebarCol"] [role="treeitem"],
  .dsh-bloom-switcher, .dsh-bloom-trigger, .dsh-bloom-option, .dsh-bloom-menu,
  .dsh-bloom-option__swatch,
  [class*="_composer"] div[class*="_card"],
  [class*="_composer"] div[class*="_card"]::after,
  [class*="_composer"] div[class*="_card"]:has([class*="_pending"])::after,
  div[class*="_bubble"],
  div:is([class*="_toolRow"], [class*="_toolChanges"]),
  div[class*="_scrollBody"] > div[class*="_card"],
  button[class*="_newSession"],
  [class*="_scrollBody"]:not(:has(div[class*="_bubble"]))::before,
  .dsh-bloom-typing-canvas,
  .dsh-bloom-typing-horizon,
  .dsh-bloom-hs-tab,
  .dsh-bloom-hs-cell,
  ::view-transition-old(root), ::view-transition-new(root) {
    animation: none !important;
    transition: none !important;
  }
}

/* ══ 去硬边框：全站统一换成光带 / 浅底 / 阴影（owner 2026-09-10）══
 *
 * 原话：「现在已经不流行通过 border 去做切割了，要不然就是很淡的边框线加光感
 * 流动或者是阴影，比硬的边框好看得多」；以及「不能光靠我一个一个说」。
 *
 * 所以全页扫了一遍 border-width > 0 的元素（39 处 / 9 类），按类别统一处理。
 * 消息气泡与输入卡不在此列 —— 它们的边由 glass.ts 的玻璃体系管，动了会破相。
 */

/* [LES-03] 顶栏下沿辉光：使用外阴影自然衰减，避免伪元素裁剪硬边 */
body[data-bloom-variant] header[class*="_header"] {
  position: relative;
  border-bottom: 0;
  /* 强度实测定档：45% 时边界跳变 32 级、仍读成一条线；78% 跳变 10 级，
     只剩"上面比下面亮一点"的错觉，这才是分隔而不是分割。 */
  box-shadow: 0 28px 48px -28px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 78%);
}
body[data-bloom-variant] header[class*="_header"]::after {
  /* 宿主那条 0.5px 硬线关掉，交给上面的辉光 */
  display: none;
}

/* 描边按钮 → 浅底。新会话 / Session 日志 / 本主题切换器三个长得一样，
   一起处理，免得只改自己的显得突兀。

   ⚠️ 三条约束，都来自 2026-09-29 那次「怎么这么丑」：
   ① 一律写成 button[class*="_…"]。子串匹配会连后代一起命中 —— 侧栏新会话
      按钮的后代 hHd-Xa_newSessionLabelMask / _Content / _Label / _Shortcut
      全都含 "_newSession"，裸写 [class*="_newSession"] 时同一份 8% 底色被
      叠三层（≈22%），Content 还比 LabelMask 宽 38px 且是直角 ——
      按钮里套出一个硬边小条。
   ② 底色只在这里出现一次。侧栏那颗的底色由 §新建会话按钮 那条给（同样是
      transparent 92%），这里不再重复 —— 两处各写一遍、靠特异度决出胜负，
      正是这个仓库 0.10.x 清过一次的老毛病（见 §会话条目 的注解）。
   ③ 三个按钮用同一个值（92% / hover 86%），差一档就会看出"哪个重了一档"。 */
body[data-bloom-variant] button[class*="_newSession"],
body[data-bloom-variant] .dsh-bloom-trigger {
  border-color: transparent;
  /* transform + box-shadow 也进 transition：§7 hover 抬升要平滑，不能 snap。
     §7 那边只改属性，不重声明 transition —— 避免重复定义打架 */
  transition:
    background var(--bloom-dur-fast, .16s) var(--bloom-ease, ease),
    transform var(--bloom-dur-fast, .16s) var(--bloom-ease, ease),
    box-shadow var(--bloom-dur-fast, .16s) var(--bloom-ease, ease);
}
body[data-bloom-variant] .dsh-bloom-trigger {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
}
body[data-bloom-variant] .dsh-bloom-trigger:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%);
}

/* 侧栏底部操作区：上边框 → 向上扩散的极淡阴影 */
body[data-bloom-variant] [class*="_footerActions"] {
  border-top: 0;
  box-shadow: 0 -6px 10px -8px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 78%);
}

/* ═══ composer 发送键（DSH .yhfFVG_primary）══
 * DSH 给这颗按钮写死了 color:#fff —— 不是 token，主题改不到。info-fill 修回
 * 实心 accent 之后，亮色是「浅底 + 白箭头」没问题，暗色就反了：accentD 是亮色，
 * 白箭头浮在亮底上约 1.6:1。glyph 改用 primary-dimmed —— 那一对（fill × dimmed）
 * 是色板按 WCAG 反推校准过的：亮色 dimmed=bgL 近白，暗色 dimmed=bgD 近黑。
 * 顺带说明：早先 info-fill 写成 mix(a,90)（10% 不透明度）时这条也救不了 ——
 * 实测填充 rgb(231,233,218) vs 白箭头 1.24:1，整颗按钮在卡片里看不见
 * （2026-10-08 用户实拍）。根因在 token，已在 tokens.ts 改回实心。 */
body[data-bloom-variant] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
  color: var(--dsw-alias-button-primary-dimmed);
}

/* ═══ 禁用主按钮的图标可读性（2026-09-14 用户实拍「浅色下看不清」）══
 * DSH 禁用主按钮（空输入时的发送键等）的做法是整体叠 opacity .4，图标仍是
 * 「fill 上的前景」label-primary-foreground —— 那个 token 亮色语义就是白
 * （static neutral-bluish-00）。禁用态的底已经被压成 40% 的淡染，白箭头浮在
 * 上面等于没有（禁用 bloom 样式实测原生同样如此，只是莫兰迪的淡底把它衬得更
 * 明显）。README 挂着 WCAG 徽章，这里修正：图标用正文字色（label-primary）
 * 才读得清，明暗自适应 —— 暗色下两者同为亮色，行为不变，只有亮色被纠正。
 * 特异度比上面那条高（多一个 :disabled），两条同时生效：启用态走 dimmed，
 * 禁用态走正文字色。 */
body[data-bloom-variant] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]:disabled {
  color: var(--dsw-alias-label-primary);
}

/* ═══ 精细化外观开关：边缘光晕关闭 + 暗色柔和字色 ═══════════════════════════ */
body[data-bloom-edge-glow="off"] div[class*="_composer"] div[class*="_card"]::after,
body[data-bloom-edge-glow="off"] .dsh-bloom-typing-horizon,
body[data-bloom-edge-glow="off"] .dsh-bloom-typing-sparks {
  display: none;
}

body[data-ds-dark-theme][data-bloom-text-tone="soft"] {
  --dsw-alias-label-primary: color-mix(in oklch, var(--bloom-accent, #9cb3d8) 14%, #d3d8e2);
  --dsw-alias-label-secondary: color-mix(in oklch, var(--bloom-accent, #9cb3d8) 12%, #a2abb9);
  --dsw-alias-label-caption: color-mix(in oklch, var(--bloom-accent, #9cb3d8) 10%, #8690a0);
}

/* ═══ 排版颗粒度：字号与行高独立调节 ══════════════════════════════════════ */
body[data-bloom-font-scale="compact"] main[data-conversation-content] :is([class*="_prose"], [class*="_markdown"], div[class*="_bubble"]) {
  font-size: 13px;
}
body[data-bloom-font-scale="large"] main[data-conversation-content] :is([class*="_prose"], [class*="_markdown"], div[class*="_bubble"]) {
  font-size: 15.5px;
}
body[data-bloom-line-height="compact"] main[data-conversation-content] :is([class*="_prose"], [class*="_markdown"], div[class*="_bubble"]) {
  line-height: 1.5;
}
body[data-bloom-line-height="relaxed"] main[data-conversation-content] :is([class*="_prose"], [class*="_markdown"], div[class*="_bubble"]) {
  line-height: 1.85;
}

/* ═══ 浅色云母素纸层次：顶边高光 + 极轻主题色漫反射 ═════════════════════════ */
body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-glass="solid"]) main[data-conversation-content] div[class*="_bubble"],
body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-glass="solid"]) div[class*="_composer"] div[class*="_card"] {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.94),
    0 1px 2px rgba(15, 23, 42, 0.04),
    0 10px 26px -12px color-mix(in oklch, var(--bloom-accent, #6b8f71) 20%, rgba(15, 23, 42, 0.08));
}
@media (prefers-contrast: more), (forced-colors: active), (prefers-reduced-transparency: reduce) {
  body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-glass="solid"]) main[data-conversation-content] div[class*="_bubble"],
  body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-glass="solid"]) div[class*="_composer"] div[class*="_card"] {
    box-shadow: none;
  }
}
`
