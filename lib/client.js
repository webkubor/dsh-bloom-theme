/* dsh-bloom-theme v0.37.0 —— 由 scripts/bundle.mjs 从 src/*.ts 打包生成，请勿直接编辑。
   源码入口 src/client.ts；改完跑 npm run build。 */
(() => {
  // <define:__BLOOM_CHANGELOG__>
  var define_BLOOM_CHANGELOG_default = { version: "0.37.0", items: [{ kind: "feat", text: "打字粒子联动四季与发送抖落，补齐失焦暂停和流式降频" }, { kind: "fix", text: "收紧发送抖落为 sending 信号并修复节流残留粒子数" }, { kind: "fix", text: "缩小打字粒子画布清绘范围并改用真实发送信号触发抖落" }] };

  // src/meta.ts
  var STORAGE_KEY = "dsh-bloom-variant";
  var STORAGE_MOTION_KEY = "dsh-bloom-motion";
  var STORAGE_FROST_KEY = "dsh-bloom-frost";
  var STORAGE_SEASON_KEY = "dsh-bloom-season";
  var STORAGE_FESTIVAL_KEY = "dsh-bloom-festival";
  var STORAGE_CLOCK_KEY = "dsh-bloom-clock";
  var STORAGE_EDGE_GLOW_KEY = "dsh-bloom-edge-glow";
  var STORAGE_MOTION_POWER_KEY = "dsh-bloom-motion-power";
  var STORAGE_TEXT_TONE_KEY = "dsh-bloom-text-tone";
  var STORAGE_UPDATE_CHECK_KEY = "dsh-bloom-update-check";
  var STORAGE_BLUR_STRENGTH_KEY = "dsh-bloom-blur-strength";
  var PLUGIN_ID = "dsh-bloom-theme";
  var SHICHEN_CLOCK_ID = "dsh-bloom-shichen-clock";
  var PLUGIN_VERSION = "0.37.0";
  var PLUGIN_VERSION_LABEL = "" ? `${PLUGIN_VERSION}-preview` : PLUGIN_VERSION;

  // src/palette.ts
  var PALETTE_GROUPS = [
    { family: "red", variants: ["cinnabar", "dawn"] },
    { family: "orange", variants: ["tangerine", "aurora", "stone", "amber"] },
    { family: "yellow", variants: ["osmanthus"] },
    { family: "green", variants: ["mint", "sage"] },
    { family: "cyan", variants: ["ripple"] },
    { family: "blue", variants: ["mist", "lapis"] },
    { family: "purple", variants: ["lavender", "silverrose"] },
    { family: "pink", variants: ["petal"] }
  ];
  var FEATURED_VARIANTS = PALETTE_GROUPS.flatMap((group) => group.variants);
  var PALETTE_RELEASES = {
    "0.22": ["mint", "tangerine"],
    "0.23": ["silverrose", "dawn", "osmanthus"]
  };
  function isNewVariant(variant, version) {
    return (PALETTE_RELEASES[version.split(".").slice(0, 2).join(".")] || []).includes(variant);
  }
  var PALETTE = {
    mist: {
      accentL: "oklch(50% 0.08 240)",
      accentD: "oklch(72% 0.12 240)",
      morandi: "146, 168, 179",
      bgL: "oklch(96% 0.01 240)",
      bgD: "oklch(28% 0.02 240)",
      txL: "oklch(25% 0.02 240)",
      txD: "oklch(96% 0.01 240)",
      sfL: "oklch(94% 0.01 240)",
      sfD: "oklch(34% 0.02 240)",
      sf2L: "oklch(91% 0.01 240)",
      sf2D: "oklch(40% 0.02 240)",
      motionL: ["oklch(50% 0.08 240)", "oklch(50% 0.10 210)", "oklch(50% 0.09 275)"],
      motionD: ["oklch(72% 0.12 240)", "oklch(74% 0.13 210)", "oklch(74% 0.11 275)"]
    },
    cinnabar: {
      accentL: "oklch(55% 0.18 25)",
      accentD: "oklch(72% 0.12 25)",
      morandi: "215, 75, 75",
      bgL: "oklch(97% 0.005 25)",
      bgD: "oklch(28% 0.02 25)",
      txL: "oklch(25% 0.02 25)",
      txD: "oklch(96% 0.01 25)",
      sfL: "oklch(95% 0.005 25)",
      sfD: "oklch(34% 0.02 25)",
      sf2L: "oklch(92% 0.005 25)",
      sf2D: "oklch(40% 0.02 25)",
      motionL: ["oklch(55% 0.18 25)", "oklch(55% 0.16 65)", "oklch(55% 0.15 350)"],
      motionD: ["oklch(72% 0.12 25)", "oklch(74% 0.14 65)", "oklch(73% 0.13 350)"]
    },
    petal: {
      accentL: "oklch(58% 0.22 350)",
      accentD: "oklch(75% 0.18 350)",
      morandi: "232, 133, 155",
      bgL: "oklch(98% 0.01 350)",
      bgD: "oklch(28% 0.02 350)",
      txL: "oklch(25% 0.02 354)",
      txD: "oklch(98% 0.01 350)",
      sfL: "oklch(96% 0.015 350)",
      sfD: "oklch(34% 0.02 350)",
      sf2L: "oklch(94% 0.015 350)",
      sf2D: "oklch(40% 0.02 350)",
      motionL: ["oklch(56.7% 0.22 350)", "oklch(56.7% 0.17 310)", "oklch(56.7% 0.17 20)"],
      motionD: ["oklch(75% 0.18 350)", "oklch(75% 0.14 310)", "oklch(76% 0.14 20)"]
    },
    ripple: {
      accentL: "oklch(51% 0.12 195)",
      accentD: "oklch(75% 0.12 195)",
      morandi: "95, 168, 178",
      bgL: "oklch(96% 0.01 195)",
      bgD: "oklch(20% 0.02 195)",
      txL: "oklch(25% 0.02 195)",
      txD: "oklch(96% 0.01 195)",
      sfL: "oklch(94% 0.01 195)",
      sfD: "oklch(28% 0.02 195)",
      sf2L: "oklch(92% 0.01 195)",
      sf2D: "oklch(38% 0.02 195)",
      motionL: ["oklch(51% 0.12 195)", "oklch(51% 0.13 225)", "oklch(51% 0.11 165)"],
      motionD: ["oklch(75% 0.12 195)", "oklch(76% 0.14 225)", "oklch(77% 0.12 165)"]
    },
    /* v0.5.0 新增（源自 typora-Bloom-theme 成功变体）：
       色值由 Typora dist/*.css 的 accent/bg/surface/text 直接转 oklch，hue 对齐原版 */
    sage: {
      accentL: "oklch(54.1% 0.111 115)",
      accentD: "oklch(71.9% 0.120 115)",
      morandi: "138, 154, 91",
      bgL: "oklch(97% 0.011 112)",
      bgD: "oklch(20% 0.019 113)",
      txL: "oklch(25% 0.02 116)",
      txD: "oklch(96% 0.011 118)",
      sfL: "oklch(94.9% 0.009 113)",
      sfD: "oklch(27.9% 0.02 116)",
      sf2L: "oklch(91.9% 0.009 113)",
      sf2D: "oklch(34% 0.03 116)",
      motionL: ["oklch(54.1% 0.111 115)", "oklch(54.1% 0.12 83)", "oklch(53.1% 0.10 152)"],
      motionD: ["oklch(71.9% 0.120 115)", "oklch(71.9% 0.13 83)", "oklch(71.9% 0.11 152)"]
    },
    stone: {
      accentL: "oklch(49.9% 0.06 29)",
      accentD: "oklch(75% 0.12 30)",
      morandi: "180, 160, 155",
      bgL: "oklch(95.9% 0.01 25)",
      bgD: "oklch(20.1% 0.019 30)",
      txL: "oklch(25% 0.02 29)",
      txD: "oklch(95.9% 0.01 25)",
      sfL: "oklch(94.1% 0.01 33)",
      sfD: "oklch(27.9% 0.02 28)",
      sf2L: "oklch(91% 0.01 33)",
      sf2D: "oklch(33.9% 0.03 28)",
      motionL: ["oklch(49.9% 0.06 29)", "oklch(49.9% 0.075 0)", "oklch(49.9% 0.07 60)"],
      motionD: ["oklch(75% 0.12 30)", "oklch(75% 0.13 0)", "oklch(75% 0.11 62)"]
    },
    lapis: {
      accentL: "oklch(50% 0.13 258)",
      accentD: "oklch(74% 0.10 255)",
      morandi: "47, 98, 172",
      bgL: "oklch(97.4% 0.006 240)",
      bgD: "oklch(23.1% 0.019 249)",
      txL: "oklch(23% 0.02 249)",
      txD: "oklch(96.1% 0.008 237)",
      sfL: "oklch(95.6% 0.008 242)",
      sfD: "oklch(30.1% 0.022 251)",
      sf2L: "oklch(92.4% 0.013 244)",
      sf2D: "oklch(35.9% 0.025 251)",
      motionL: ["oklch(50% 0.13 258)", "oklch(50% 0.12 226)", "oklch(50% 0.11 295)"],
      motionD: ["oklch(74% 0.10 255)", "oklch(74% 0.11 225)", "oklch(74% 0.10 292)"]
    },
    /* v0.9.0：用户反馈暗色琥珀「过暗、发闷」。
       原版 bgD 21.9% / txD hue 75（暖白），全是 56~75 暖色相、没有冷色衬底，
       整图就「红橙棕一片」。把 bg/sf 提亮一档（保持暖度），让暗色琥珀呼吸出来；
       txD 改成中性微暖，让暖白 vs 暖棕之间还有一丝冷暖差可对比。 */
    amber: {
      accentL: "oklch(55.5% 0.12 70)",
      accentD: "oklch(78% 0.11 70)",
      morandi: "159, 100, 1",
      bgL: "oklch(97.5% 0.008 74)",
      bgD: "oklch(26% 0.018 60)",
      txL: "oklch(24% 0.02 74)",
      txD: "oklch(95% 0.008 70)",
      sfL: "oklch(95.6% 0.01 82)",
      sfD: "oklch(32% 0.020 60)",
      sf2L: "oklch(93% 0.014 78)",
      sf2D: "oklch(38% 0.022 60)",
      motionL: ["oklch(55.5% 0.12 70)", "oklch(55.5% 0.11 38)", "oklch(54.1% 0.12 100)"],
      motionD: ["oklch(78% 0.11 70)", "oklch(78% 0.12 38)", "oklch(78% 0.11 100)"]
    },
    /* v0.12.x：落霞（原「极光」，owner 2026-09-14 反馈「极光颜色不好看」）——
       青绿→蓝→紫的北极光谱整族换成**橙黄系**：明亮金橙（hue 78）为主，
       motion 三色取 78/55/35 的金→橙→珊瑚日落谱，「流线」背景随之变成晚霞。
       与琥珀的区分：琥珀是压暗的棕橙（morandi 159,100,1，C 0.11~0.12），
       落霞提亮一档、彩度更高（morandi 218,158,72，accent C 0.145），读作「金」而非「棕」。
       accent×bg 两档对比度由 ui-craft 守着，改完必须跑 npm run check。 */
    aurora: {
      accentL: "oklch(55% 0.145 72)",
      accentD: "oklch(80% 0.13 72)",
      morandi: "218, 158, 72",
      /* v0.12.1：底色去黄（owner 2026-09-15 反馈「视觉不舒服、不高级、有点脏」）。
         原因是**背景自己带色**：bgL 彩度 0.012 @ hue 80 是全套最高，而 hue 80 正是
         芥末黄区，97.5% 亮度下大面积铺开就成了「发黄的旧纸」。同为金橙的琥珀只有
         0.008 @ hue 74，干净得多 —— 差别不在色相在彩度。
         改法：底色系彩度压到 0.004~0.006（回到近中性），色相 80→72 避开黄绿；
         暖色全部集中到 accent 与 motion 上。高级感来自「底色干净、强调克制」，
         不是把主色摊到整个背景上。 */
      bgL: "oklch(98% 0.004 72)",
      bgD: "oklch(24.5% 0.008 70)",
      txL: "oklch(24% 0.012 72)",
      txD: "oklch(95% 0.005 72)",
      sfL: "oklch(96.2% 0.005 72)",
      sfD: "oklch(30.5% 0.01 70)",
      sf2L: "oklch(93.4% 0.007 72)",
      sf2D: "oklch(36.5% 0.012 70)",
      motionL: ["oklch(55% 0.145 72)", "oklch(56% 0.15 50)", "oklch(56% 0.13 32)"],
      motionD: ["oklch(80% 0.13 72)", "oklch(80% 0.14 50)", "oklch(80% 0.12 32)"]
    },
    /* v0.12.0：薰衣草 —— 灰调紫。hue 295 卡在 mist(240) 与 petal(350) 中间，
       跟两边都拉得开；彩度压到 0.10~0.11（比 petal 的 0.22 低一半），
       紫一旦上彩度就变霓虹，莫兰迪的紫必须是"蒙了一层灰的紫"。
       motion 三色取 265/295/325，是同一束紫光偏冷偏暖的两侧。 */
    lavender: {
      accentL: "oklch(52% 0.11 295)",
      accentD: "oklch(75% 0.11 295)",
      morandi: "164, 148, 190",
      bgL: "oklch(97% 0.012 295)",
      bgD: "oklch(26% 0.02 295)",
      txL: "oklch(25% 0.02 295)",
      txD: "oklch(96% 0.012 295)",
      sfL: "oklch(95% 0.014 295)",
      sfD: "oklch(32% 0.022 295)",
      sf2L: "oklch(92.5% 0.016 295)",
      sf2D: "oklch(38% 0.024 295)",
      motionL: ["oklch(52% 0.11 295)", "oklch(52% 0.10 265)", "oklch(53% 0.12 325)"],
      motionD: ["oklch(75% 0.11 295)", "oklch(75% 0.11 265)", "oklch(76% 0.12 325)"]
    },
    /* v0.22：草色 —— 嫩绿薄荷（owner 2026-11-03 点名要）。hue 160 落在 sage(115, 偏黄的竹青)
       与 ripple(195, 偏蓝的天青) 正中，三者色相各差 35~45°，并排不会读成同一个绿。
       「嫩」靠的是暗色档的高亮度低彩度（L 82% C 0.12），不是堆彩度 —— 薄荷一上 0.15
       就成了荧光绿。亮色 accent 必须压到 L 51% 才过 4.5:1，它在浅底上读作「松针」，
       嫩感交给 morandi 氛围与暗色档去表达（双轨制，见文件头）。
       底色彩度照落霞的教训压到 0.006 以内：绿底大面积铺开最容易显脏。 */
    mint: {
      accentL: "oklch(51% 0.10 160)",
      accentD: "oklch(82% 0.12 160)",
      morandi: "128, 196, 166",
      bgL: "oklch(97.6% 0.006 160)",
      bgD: "oklch(24% 0.012 165)",
      txL: "oklch(24% 0.015 165)",
      txD: "oklch(96% 0.008 160)",
      sfL: "oklch(95.6% 0.008 160)",
      sfD: "oklch(30% 0.015 165)",
      sf2L: "oklch(92.8% 0.01 160)",
      sf2D: "oklch(36% 0.018 165)",
      motionL: ["oklch(51% 0.10 160)", "oklch(52% 0.10 135)", "oklch(51% 0.09 185)"],
      motionD: ["oklch(82% 0.12 160)", "oklch(84% 0.12 135)", "oklch(80% 0.10 185)"]
    },
    /* v0.22：橙黄 —— 爱马仕橙那一档的饱和橘（owner 2026-11-03 点名要）。key / 英文名
       不用品牌名（商标），只取色。hue 47：cinnabar 25 / stone 29 偏红，amber 70 /
       aurora 72 偏金，47 是唯一空着的「正橙」。
       这是全套彩度最高的暖色（暗色 C 0.17），所以底色反而要最中性（0.005），
       橙只出现在 accent / motion 上 —— 落霞 v0.12.1 已经证明暖底会显旧、显脏。
       亮色 accent L 55% 过 4.5:1，读作焦糖橘；鲜亮的爱马仕橙在暗色档 accentD。 */
    tangerine: {
      accentL: "oklch(55% 0.16 47)",
      accentD: "oklch(73% 0.17 50)",
      morandi: "226, 128, 64",
      bgL: "oklch(97.8% 0.005 60)",
      bgD: "oklch(24% 0.01 50)",
      txL: "oklch(24% 0.014 50)",
      txD: "oklch(96% 0.006 60)",
      sfL: "oklch(95.8% 0.006 60)",
      sfD: "oklch(30% 0.012 50)",
      sf2L: "oklch(93% 0.008 58)",
      sf2D: "oklch(36% 0.015 50)",
      motionL: ["oklch(55% 0.16 47)", "oklch(56% 0.15 30)", "oklch(57% 0.13 65)"],
      motionD: ["oklch(73% 0.17 50)", "oklch(74% 0.16 32)", "oklch(78% 0.14 66)"]
    },
    /* 银红：银灰底配低彩度玫红（hue 320），与高彩度藕粉桃夭(350)拉开 30°。
       「银」靠低彩度（C 0.10）与偏灰的底色表达，不靠提亮 ——
       一提亮就变成另一种粉了。 */
    silverrose: {
      accentL: "oklch(50% 0.10 320)",
      accentD: "oklch(78% 0.10 320)",
      morandi: "168, 145, 170",
      bgL: "oklch(97.5% 0.004 320)",
      bgD: "oklch(23% 0.010 320)",
      txL: "oklch(24% 0.012 320)",
      txD: "oklch(96% 0.006 320)",
      sfL: "oklch(95.3% 0.006 320)",
      sfD: "oklch(30% 0.015 320)",
      sf2L: "oklch(92% 0.008 320)",
      sf2D: "oklch(36% 0.018 320)",
      motionL: ["oklch(50% 0.10 320)", "oklch(51% 0.07 340)", "oklch(50% 0.07 24)"],
      motionD: ["oklch(78% 0.10 320)", "oklch(79% 0.08 340)", "oklch(78% 0.08 24)"]
    },
    /* 粉霞：暖珊瑚粉(20)，与桃夭(350)、橙黄(47/50)均拉开约 30°。
       草色与橙黄按用户已有色值原样保留。 */
    /* 2026-11-04：色相 20 → 8。原来和朱砂(25)只差 5°，OKLab ΔE 0.026，并排几乎是同一个红；
       朱砂回到菜单后粉霞往胭脂/玫瑰方向让开（ΔE ≈0.05），和桃夭(350)仍差 18°。 */
    dawn: {
      accentL: "oklch(51% 0.15 8)",
      accentD: "oklch(78% 0.13 8)",
      morandi: "219, 147, 151",
      bgL: "oklch(98% 0.006 8)",
      bgD: "oklch(24% 0.012 8)",
      txL: "oklch(24% 0.013 8)",
      txD: "oklch(96% 0.007 8)",
      sfL: "oklch(95.8% 0.009 8)",
      sfD: "oklch(30% 0.017 8)",
      sf2L: "oklch(93% 0.011 8)",
      sf2D: "oklch(36% 0.021 8)",
      motionL: ["oklch(51% 0.15 8)", "oklch(52% 0.12 8)", "oklch(52% 0.11 50)"],
      motionD: ["oklch(78% 0.13 8)", "oklch(79% 0.12 8)", "oklch(79% 0.11 50)"]
    },
    /* v0.23：轻黄 —— 补上「黄」这一档（owner 2026-11-04：赤橙黄绿青蓝紫每系一种）。
       hue 98：离落霞(72)26°、草色(160)62°，是金与绿之间唯一空着的正黄。
       黄色的硬伤：亮色 accent 要过 4.5:1 只能压到 L 50%，浅底上读作秋香/芥末；
       鲜亮的鹅黄交给暗色档（L 86%）。底色彩度压到 0.006/0.008 —— 黄底一铺开最显旧。 */
    osmanthus: {
      accentL: "oklch(50% 0.12 98)",
      accentD: "oklch(86% 0.14 98)",
      morandi: "214, 186, 92",
      bgL: "oklch(97.8% 0.006 95)",
      bgD: "oklch(24% 0.008 95)",
      txL: "oklch(24% 0.014 95)",
      txD: "oklch(96% 0.008 95)",
      sfL: "oklch(95.8% 0.008 95)",
      sfD: "oklch(30% 0.012 95)",
      sf2L: "oklch(93% 0.01 95)",
      sf2D: "oklch(36% 0.015 95)",
      motionL: ["oklch(50% 0.12 98)", "oklch(52% 0.11 80)", "oklch(51% 0.10 120)"],
      motionD: ["oklch(86% 0.14 98)", "oklch(84% 0.13 80)", "oklch(84% 0.12 120)"]
    }
  };
  var VARIANTS = Object.keys(PALETTE);
  var OTHER_VARIANTS = VARIANTS.filter((v) => v !== "mist");
  var VARIANT_LABELS = {
    // 中文名一律「两字 · 中国风 · 有出处」，且必须对得上实际色相（owner 2026-09-15 定）。
    // key 全部保持不动 —— key 写进了用户的本地偏好，改 key 等于把人家选好的主题弄丢。
    //
    // poem 是配色右侧那一列：原来放英文名（Mist/Cinnabar…），对中文用户没有信息量
    // （owner：「后面的英文没啥意义，不如一句诗词呢」）。换成该色的出处诗句后，
    // 中国风就从名字渗进了界面本身。en 保留给英文 locale。
    //
    // glyph 是色块上的单字印记（owner 2026-11-21「是不是可以有一两个字，比如国风的字，
    // 用两个字代表颜色」）。取该色的雅字，英文界面也用这个单字 —— 汉字本身就是
    // 视觉符号，不随语言失效。只放一个字，太长的字在 40px 方块里会糊。
    mist: { zh: "黛蓝", en: "Mist", glyph: "黛", poem: "山色有无中", poemEn: "Hills half there, half gone" },
    // hue 240 · 王维《汉江临泛》
    cinnabar: { zh: "朱砂", en: "Cinnabar", glyph: "朱", poem: "日出江花红胜火", poemEn: "Blooms redder than fire" },
    // hue 25  · 白居易《忆江南》
    petal: { zh: "桃夭", en: "Petal", glyph: "桃", poem: "灼灼其华", poemEn: "Its blossoms ablaze" },
    // hue 350 ·《诗经·周南·桃夭》
    ripple: { zh: "天青", en: "Ripple", glyph: "天", poem: "雨过天青云破处", poemEn: "After rain, sky breaks blue" },
    // hue 195 · 宋徽宗品汝窑语
    sage: { zh: "竹青", en: "Sage", glyph: "竹", poem: "绿竹猗猗", poemEn: "Bamboo green, growing tall" },
    // hue 115 ·《诗经·卫风·淇奥》
    stone: { zh: "赭石", en: "Stone", glyph: "赭", poem: "秋山敛余照", poemEn: "Hills gather the last light" },
    // hue 29  · 王维《木兰柴》
    lapis: { zh: "青金", en: "Lapis", glyph: "金", poem: "碧海青天夜夜心", poemEn: "Sea, sky, a heart each night" },
    // hue 258 · 李商隐《嫦娥》
    amber: { zh: "琥珀", en: "Amber", glyph: "琥", poem: "玉碗盛来琥珀光", poemEn: "A jade bowl of amber light" },
    // hue 70  · 李白《客中行》
    aurora: { zh: "落霞", en: "Afterglow", glyph: "霞", poem: "落霞与孤鹜齐飞", poemEn: "Sunset and a lonely flight" },
    // hue 72  · 王勃《滕王阁序》
    lavender: { zh: "青莲", en: "Lavender", glyph: "莲", poem: "清水出芙蓉", poemEn: "A lotus from clear water" },
    // hue 295 · 李白《经乱离后天恩流夜郎》
    mint: { zh: "草色", en: "Mint", glyph: "草", poem: "草色遥看近却无", poemEn: "Green from afar, gone up close" },
    // hue 160 · 韩愈《早春呈水部张十八员外》
    tangerine: { zh: "橙黄", en: "Tangerine", glyph: "橙", poem: "最是橙黄橘绿时", poemEn: "Best when oranges turn gold" },
    // hue 47  · 苏轼《赠刘景文》
    silverrose: { zh: "银红", en: "Silver Rose", glyph: "银", poem: "银烛秋光冷画屏", poemEn: "Silver candle, autumn glow" },
    // hue 320 · 杜牧《秋夕》
    dawn: { zh: "粉霞", en: "Dawn", glyph: "晓", poem: "晓看红湿处", poemEn: "At dawn, blossoms glow" },
    // hue 8  · 杜甫《春夜喜雨》
    osmanthus: { zh: "轻黄", en: "Osmanthus", glyph: "桂", poem: "暗淡轻黄体性柔", poemEn: "Pale gold, gentle by nature" }
    // hue 98 · 李清照《鹧鸪天·桂花》
  };
  var mix = (c, p) => `color-mix(in oklch, ${c}, transparent ${p}%)`;

  // src/theme-tokens.ts
  var THEME_TOKEN_SOURCE = "dsh-bloom-theme";
  function surfacePalette(p, dark) {
    const match = /^oklch\(([\d.]+)%\s+[\d.]+\s+([\d.]+)\)$/.exec(dark ? p.bgD : p.bgL);
    const lightness = match ? Number(match[1]) : dark ? 24 : 97;
    const hue = match ? Number(match[2]) : 240;
    const base = dark ? Math.max(18, Math.min(23, lightness - 5)) : lightness;
    const colour = (l) => `oklch(${l.toFixed(2)}% ${dark ? 6e-3 : 4e-3} ${hue})`;
    return {
      base: colour(base),
      layer1: colour(Math.min(99.2, base + (dark ? 5 : 1.5))),
      layer2: colour(base + (dark ? 9 : -2.2)),
      sidebar: colour(base - (dark ? 1 : 1.7))
    };
  }
  function buildThemeTokenOverrides(variant) {
    const p = PALETTE[variant];
    if (!p) return {};
    const light = surfacePalette(p, false);
    const dark = surfacePalette(p, true);
    return {
      "--dsw-specific-sidebar-fill": { light: light.sidebar, dark: dark.sidebar },
      "--dsw-alias-bg-base": { light: light.base, dark: dark.base },
      "--dsw-alias-bg-layer-1": { light: light.layer1, dark: dark.layer1 },
      "--dsw-alias-bg-layer-2": { light: light.layer2, dark: dark.layer2 }
    };
  }
  function applyThemeTokens(service, variant) {
    if (!service || typeof service.overrideTokens !== "function") return () => {
    };
    const overrides = buildThemeTokenOverrides(variant);
    if (!Object.keys(overrides).length) return () => {
    };
    try {
      const dispose = service.overrideTokens(THEME_TOKEN_SOURCE, overrides);
      return typeof dispose === "function" ? dispose : () => {
      };
    } catch {
      return () => {
      };
    }
  }

  // src/tokens.ts
  var readableAccent = (p, dark) => dark ? p.accentD : `color-mix(in oklch, ${p.accentL} 88%, black)`;
  function bloomTokens(p, dark) {
    const tx = dark ? p.txD : p.txL;
    const m = p.morandi;
    const motion = dark ? p.motionD : p.motionL;
    return `
  --bloom-morandi: ${m};
  --bloom-accent: ${readableAccent(p, dark)};
  --bloom-motion-1: ${motion[0]};
  --bloom-motion-2: ${motion[1]};
  --bloom-motion-3: ${motion[2]};
  /* ── 「深度求索中，用时 15 分 26 秒」那行（DSh 0.2.0）─────────────────
   * DSH 把它从「跑完后那行」（button[data-turn-process]）拆成了独立的
   * RunningStatus（div[data-chat-running]），并**改用两个专属 token** 取色：
   *   color: var(--dsw-alias-label-deep-diving)
   *   --dsw-alias-label-shimmer: var(--dsw-alias-label-deep-diving-shimmer)
   * 而这两个 token 在 DSH 里硬绑 deepseek-500 混 blue-950 —— 品牌蓝。
   * 所以不管切哪个变体，那行永远是蓝的（owner 2026-10-08 反馈）。
   *
   * 为什么不加选择器去盖：.running 的 color 是 DSH 自己声明的，覆写要写
   * 组件规则 + !important（会撞 check.mjs 的 IMPORTANT_BUDGET 棘轮）。
   * 而这两个是**语义 token** —— 接管 token 正是本项目对 DSH 的既有做法
   * （见下面 sharedDswTokens 里几十个 --dsw-alias-* 覆盖），零 !important。
   *
   * 取色从 motion 谱来：它本来就是「随变体变的多色谱」，与渐变扫光同一套。
   * shimmer（伴生的高光层）用 motion[2] 压淡，两者都跟着变体走。
   * 透明度只压一点点 —— 原生那两个是 70% 混深蓝、底更暗；直接用 motion 谱
   * 的实色在浅色卡上更实，正文级可读性反而更好。 */
  --dsw-alias-label-deep-diving: color-mix(in oklch, ${motion[1]}, transparent ${dark ? 8 : 6}%);
  --dsw-alias-label-deep-diving-shimmer: color-mix(in oklch, ${motion[2]}, transparent ${dark ? 45 : 35}%);
  /* v0.9.0：落霞流线光带色（v0.12.x 前叫「极光」） —— 从 motion 谱取色，混透明度降饱和后做丝带渐变。
     透明度低是故意的：流线是大尺度、低饱和的氛围效果，不是主色块。
     aurora 变体 v0.12.x 换色后 motion 谱是 78/55/35 → 金→橙→珊瑚，
     「流线」随之变成晚霞色（owner 2026-09-14 反馈原青绿系不好看）。 */
  --bloom-aurora-stream-1: color-mix(in oklch, ${motion[0]}, transparent ${dark ? 55 : 72}%);
  --bloom-aurora-stream-2: color-mix(in oklch, ${motion[1]}, transparent ${dark ? 55 : 72}%);
  --bloom-aurora-stream-3: color-mix(in oklch, ${motion[2]}, transparent ${dark ? 55 : 72}%);
  /* ⚠️ 阴影在暗色下必须用纯黑，不能用前景色混透明度 ——
     暗色的 --text 是近白，mix 出来的"阴影"会变成一团白雾贴在深色背景上。
     原版 root-*-dark.css 同样是写死 rgba(0,0,0,.4~.6)，只有亮色才用 text 混。 */
  --bloom-shadow-sm: 0 2px 8px ${dark ? "rgba(0,0,0,0.4)" : mix(tx, 96)};
  --bloom-shadow: 0 10px 30px ${dark ? "rgba(0,0,0,0.5)" : mix(tx, 94)};
  --bloom-shadow-lg: 0 24px 60px ${dark ? "rgba(0,0,0,0.6)" : mix(tx, 90)};
  /* DSH 的品牌蓝 #679efe(--dsw-alias-state-business-primary)用在顶栏
     「对话 / 轨迹」tab 的选中文字与下划线等处。主题必须接管它,否则 8 套配色
     切来切去,那条选中下划线永远是蓝的、跟主色打架(用户实拍反馈)。
     注意只接管 alias 层 —— --dsw-static-deepseek-400 是 DSH 的品牌标识色,
     不属于主题可覆盖范围。 */
  --dsw-alias-state-business-primary: ${readableAccent(p, dark)};
  /* 玻璃模糊半径 —— glass.ts 里 10 处 backdrop-filter 都读它。
     之前只写了 var(--bloom-glass-blur, 24px) 却从未定义,fallback 一直生效所以
     视觉没问题,但这个变量是**死的**:想统一调玻璃质感根本改不到。定义出来之后
     它才真的是一个可调参数(暗色略薄一点,深色面板本就更"实"、不需要那么重的糊)。 */
  --bloom-glass-blur: ${dark ? "22px" : "24px"};
  /* 鼠标跟随光斑的归一化坐标（0..1） —— client.ts 的 watchCursorGlow 每帧写。
     静态值取中心 50% 是合理的「无光斑时退到画面正中」fallback，不写就静默吃掉，
     aurora/cinnabar 的 radial-gradient 会立刻漂到 0%/0% 角上。 */
  /* 光标 token 已移除：写在根上的继承自定义属性会让整棵样式树失效，见 client.ts。 */
  --bloom-hairline: rgba(${m}, ${dark ? 0.3 : 0.3});
  --bloom-hairline-strong: rgba(${m}, ${dark ? 0.55 : 0.5});
  --bloom-glow: rgba(${m}, ${dark ? 0.34 : 0.2});
  --bloom-code-bg: rgba(${m}, ${dark ? 0.16 : 0.13});
  --bloom-code-fg: ${dark ? p.txD : p.txL};`;
  }
  function borderStack(p, dark) {
    const m = p.morandi;
    const tx = dark ? p.txD : p.txL;
    return dark ? `  --dsw-alias-border-l1: rgba(${m}, 0.10);
  --dsw-alias-border-l2: rgba(${m}, 0.18);
  --dsw-alias-border-l3: rgba(${m}, 0.28);
  --dsw-alias-border-l4: rgba(${m}, 0.40);` : `  --dsw-alias-border-l1: ${mix(tx, 90)};
  --dsw-alias-border-l2: ${mix(tx, 80)};
  --dsw-alias-border-l3: ${mix(tx, 70)};
  --dsw-alias-border-l4: ${mix(tx, 60)};`;
  }
  function labelStack(p, dark) {
    const tx = dark ? p.txD : p.txL;
    return dark ? `  --dsw-alias-label-secondary: ${mix(tx, 30)};
  --dsw-alias-label-tertiary: ${mix(tx, 35)};
  --dsw-alias-label-caption: ${mix(tx, 40)};
  --dsw-alias-label-dimmed: ${mix(tx, 43)};` : `  --dsw-alias-label-secondary: ${mix(tx, 28)};
  --dsw-alias-label-tertiary: ${mix(tx, 32)};
  --dsw-alias-label-caption: ${mix(tx, 35)};
  --dsw-alias-label-dimmed: ${mix(tx, 37)};`;
  }
  function sharedDswTokens(p, dark) {
    const bg = dark ? p.bgD : p.bgL;
    const tx = dark ? p.txD : p.txL;
    const ok = dark ? "oklch(72% 0.12 150)" : "oklch(45% 0.14 150)";
    const err = dark ? "oklch(72% 0.16 25)" : "oklch(45% 0.16 25)";
    const warn = dark ? "oklch(80% 0.12 75)" : "oklch(45% 0.11 75)";
    const t = (c, pct) => `color-mix(in oklch, ${c}, ${bg} ${pct}%)`;
    return `
  /* 状态色（语义色相固定，明暗分档，两档都过 WCAG AA） */
  --dsw-alias-state-success-primary: ${ok};
  --dsw-alias-state-success-secondary: ${ok};
  --dsw-alias-state-success-tertiary: ${t(ok, dark ? 78 : 88)};
  --dsw-alias-state-error-primary: ${err};
  --dsw-alias-state-error-secondary: ${err};
  --dsw-alias-state-warn-primary: ${warn};
  --dsw-alias-state-warn-secondary: ${warn};
  --dsw-alias-state-warn-tertiary: ${t(warn, dark ? 78 : 88)};
  --dsw-alias-state-warn-label: ${dark ? "oklch(88% 0.1 75)" : "oklch(40% 0.09 75)"};
  /* interactive-bg-* 是明确的**背景**语义，保持 transparent 混 —— 它要叠在各种
     底色上（行 hover、按钮 hover），预混 bg 反而会在非 bg 底色上露出色块。 */
  --dsw-alias-interactive-bg-hover-danger: ${mix(err, dark ? 86 : 90)};
  /* business = 主题 accent（bloomTokens 里已接管，这里给 tertiary 配套） */
  --dsw-alias-state-business-tertiary: ${t(readableAccent(p, dark), dark ? 78 : 88)};
  /* 反色 / 浮层 —— 跟着变体的 bg / tx 走，不再是硬编码蓝灰 */
  --dsw-alias-border-inverted: ${mix(bg, dark ? 85 : 85)};
  --dsw-alias-border-inverted2: ${mix(bg, dark ? 70 : 70)};
  --dsw-alias-label-primary-inverted: ${bg};
  --dsw-alias-button-contrast-fill: ${tx};
  --dsw-alias-button-elevated-fill: ${bg};
  --dsw-alias-button-tool-bar-fill-invisible: transparent;
  --dsw-alias-markdown-code-block-banner: ${mix(tx, 96)};
  /* tooltip / toast 两档都要是「深底浅字」：亮色拿 tx 压深，暗色拿 bg 压更深 */
  --dsw-alias-tooltip-bg: color-mix(in oklch, ${dark ? bg : tx}, black ${dark ? 22 : 8}%);
  --dsw-alias-toast-bg: color-mix(in oklch, ${dark ? bg : tx}, black ${dark ? 22 : 8}%);
  --dsw-alias-bg-mask-photo: color-mix(in oklch, ${bg}, black ${dark ? 45 : 30}%);`;
  }
  function mistLight(p) {
    const { txL } = p;
    const { base: bgL, layer1: sfL, layer2: sf2L, sidebar } = surfacePalette(p, false);
    const aL = readableAccent(p, false);
    return `
/* ─── Bloom · mist 雾蓝 亮色（默认 + body[data-bloom-variant=mist]）─────────── */
body, body[data-bloom-variant="mist"] {${bloomTokens(p, false)}${sharedDswTokens(p, false)}
  --dsw-alias-bg-base: ${bgL};
  --dsw-alias-bg-layer-1: ${sfL};
  --dsw-alias-bg-layer-2: ${sf2L};
  --dsw-alias-bg-layer-3: ${sf2L};
  --dsw-alias-bg-overlay: ${sfL};
  --dsw-alias-bg-module-platform: ${sfL};
  --dsw-alias-bg-multi-select: ${sf2L};
  --dsw-alias-bg-skeleton: ${mix(txL, 96)};
  --dsw-alias-bg-mask-1: ${mix(txL, 97)};
  --dsw-alias-bg-mask-2: ${mix(txL, 95)};
  --dsw-alias-bg-mask-3: ${mix(txL, 93)};
  --dsw-alias-bg-mask-drop: ${mix(txL, 88)};
  --dsw-alias-label-primary: ${txL};
  --dsw-alias-label-primary-bluish: ${txL};
  --dsw-alias-label-primary-dimmed: ${mix(txL, 25)};
  --dsw-alias-label-primary-foreground: ${bgL};
${labelStack(p, false)}
  --dsw-alias-brand-primary: ${aL};
  --dsw-alias-brand-primary-invert: ${bgL};
  --dsw-alias-brand-text: ${bgL};
${borderStack(p, false)}
  --dsw-alias-button-primary-fill: ${aL};
  --dsw-alias-button-primary-hover: color-mix(in oklch, ${aL}, black 8%);
  /* dimmed 的官方语义是「主按钮填充上的文字色」，与 fill 反向——
     官方亮色 fill=neutral-bluish-1000(#0f1115) / dimmed=neutral-bluish-100(#ebeef2)，
     官方暗色 fill=neutral-bluish-50(#f9fafb) / dimmed=neutral-bluish-750(#43454a)。
     曾误当作「accent 淡化」写成 mix(accent, 85)，于是任何按官方语义把它用作
     文字色的插件（如 @opendsh/dsh-plugin-scheduled-tasks 的 .dshst-btn-primary
     与 .dshst-tab-active）都得到「accent 文字叠在 accent 填充上」→ 对比度趋 0，
     按钮字不可见（#16）。
     这里取 bg 而非 label 类 token 是刻意的：fill 是 accent，而 accent 与 bg 在
     明暗之间反向翻转（亮色 accent 中深 / bg 浅，暗色 accent 亮 / bg 深），
     两个主题都成立；bloom 内 label-primary-foreground 与 brand-primary-invert
     早已用同一个值表达「品牌色块上的前景」，此处复用，不新造颜色。 */
  --dsw-alias-button-primary-dimmed: ${bgL};
  --dsw-alias-button-tool-bar-fill: ${sfL};
  --dsw-alias-button-tool-bar-hover: ${mix(txL, 95)};
  --dsw-alias-button-floating-fill: ${sfL};
  --dsw-alias-button-floating-hover: ${sf2L};
  /* info 是**实心按钮**的填充：DSH 原生值是品牌色 deepseek-400/500（实心），
     composer 发送键的图标直接写死 color:#fff。曾经写成 mix(a,90) —— 那是
     10% 不透明度（palette.mix 的百分比给的是 transparent 那一份），于是实心
     按钮变成一层 10% 的淡染 + 白图标 = 1.24:1，整颗按钮消失在卡片里
     （2026-10-08 用户实拍：实测填充 rgb(232,232,215)，截图 rgb(231,233,218)）。
     另两处消费者（模型下拉选中行图标、提问卡 badge 文字）也拿它当实色用，
     同样被洗没了。语义就是实心色，这里改回实心，glyph 由 component.ts 补。 */
  --dsw-alias-button-info-fill: ${aL};
  --dsw-alias-button-info-hover: color-mix(in oklch, ${aL}, black 8%);
  --dsw-alias-button-ghost-active-fill: ${mix(aL, 92)};
  --dsw-alias-button-ghost-active-hover: ${mix(aL, 88)};
  --dsw-alias-button-ghost-active-border: ${mix(aL, 78)};
  --dsw-alias-interactive-bg-hover: ${mix(aL, 92)};
  --dsw-alias-interactive-bg-hover-accent: ${mix(aL, 85)};
  --dsw-alias-interactive-bg-hover-solid: ${mix(aL, 88)};
  --dsw-alias-interactive-bg-active: ${mix(aL, 88)};
  /* ⚠️ inline-code 是「背景色」不是文字色 —— DSH 把它 set 到 code 元素的 background。
     曾经按文字色给（亮色 L30% 深色 / 暗色 L88% 浅色），结果亮色深底深字、
     暗色浅底白字（实测 1.2:1，一块刺眼亮斑）。必须给背景值。 */
  --dsw-alias-markdown-inline-code: var(--bloom-code-bg);
  --dsw-alias-markdown-code-block: ${sfL};
  --dsw-alias-markdown-tag: ${mix(aL, 88)};
  --dsw-alias-markdown-placeholder: ${mix(txL, 50)};
  --dsw-alias-markdown-citation: ${mix(txL, 55)};
  --dsw-alias-scrollbar-bg-l1: ${mix(txL, 90)};
  --dsw-alias-scrollbar-bg-l2: ${mix(txL, 80)};
  --dsw-alias-scrollbar-hover-l1: ${mix(txL, 82)};
  --dsw-alias-scrollbar-hover-l2: ${mix(txL, 72)};
  /* specific：消息气泡 / 侧栏 / 输入区 / 菜单 —— 不接管就会回落到 DSH 蓝灰调 */
  --dsw-specific-bubble: color-mix(in oklch, ${bgL}, ${txL} 3%);
  --dsw-specific-bubble-highlight: ${mix(aL, 88)};
  --dsw-specific-input-major: ${bgL};
  --dsw-specific-login-input: ${sfL};
  --dsw-specific-menu: ${sf2L};
  --dsw-specific-selector: ${sfL};
  --dsw-specific-sidebar-fill: ${sidebar};
  --dsw-specific-sidebar-nav-item-active-accent: ${mix(aL, 86)};
  --dsw-specific-sidebar-nav-item-active: ${mix(aL, 93)};
  --dsw-specific-sidebar-nav-item-hover: ${mix(txL, 95)};
  --dsw-specific-tip: ${mix(aL, 90)};
}
`;
  }
  function mistDark(p) {
    const { accentD: aD, txD } = p;
    const { base: bgD, layer1: sfD, layer2: sf2D, sidebar } = surfacePalette(p, true);
    return `
/* ─── Bloom · mist 暗色 ─────────────────────────────────────────── */
body[data-ds-dark-theme], body[data-ds-dark-theme][data-bloom-variant="mist"] {${bloomTokens(p, true)}${sharedDswTokens(p, true)}
  --dsw-alias-bg-base: ${bgD};
  --dsw-alias-bg-layer-1: ${sfD};
  --dsw-alias-bg-layer-2: ${sf2D};
  --dsw-alias-bg-layer-3: ${sf2D};
  --dsw-alias-bg-overlay: ${sfD};
  --dsw-alias-bg-module-platform: ${sfD};
  --dsw-alias-bg-multi-select: ${sf2D};
  --dsw-alias-bg-skeleton: ${mix(txD, 94)};
  --dsw-alias-bg-mask-1: ${mix(txD, 96)};
  --dsw-alias-bg-mask-2: ${mix(txD, 93)};
  --dsw-alias-bg-mask-3: ${mix(txD, 90)};
  --dsw-alias-bg-mask-drop: ${mix(txD, 84)};
  --dsw-alias-label-primary: ${txD};
  --dsw-alias-label-primary-bluish: ${txD};
  --dsw-alias-label-primary-dimmed: ${mix(txD, 30)};
  --dsw-alias-label-primary-foreground: ${bgD};
  /* 四档由 labelStack() 统一给（层级必须单调递减：
     secondary > tertiary > caption > dimmed）。曾经是 35/45/30/35 ——
     caption 比 secondary 还亮、dimmed 跟 secondary 相同，三档在暗色下塌成一档。 */
${labelStack(p, true)}
  --dsw-alias-brand-primary: ${aD};
  --dsw-alias-brand-primary-invert: ${bgD};
  --dsw-alias-brand-text: ${bgD};
${borderStack(p, true)}
  --dsw-alias-button-primary-fill: ${aD};
  --dsw-alias-button-primary-hover: color-mix(in oklch, ${aD}, white 8%);
  /* 见亮色段说明：fill 上的文字色，与 fill 反向（#16） */
  --dsw-alias-button-primary-dimmed: ${bgD};
  --dsw-alias-button-tool-bar-fill: ${sfD};
  --dsw-alias-button-tool-bar-hover: ${mix(txD, 92)};
  --dsw-alias-button-floating-fill: ${sfD};
  --dsw-alias-button-floating-hover: ${sf2D};
  /* 见亮色段说明：实心色，不是 10% 淡染 */
  --dsw-alias-button-info-fill: ${aD};
  --dsw-alias-button-info-hover: color-mix(in oklch, ${aD}, white 8%);
  --dsw-alias-button-ghost-active-fill: ${mix(aD, 88)};
  --dsw-alias-button-ghost-active-hover: ${mix(aD, 82)};
  --dsw-alias-button-ghost-active-border: ${mix(aD, 70)};
  --dsw-alias-interactive-bg-hover: ${mix(aD, 90)};
  --dsw-alias-interactive-bg-hover-accent: ${mix(aD, 84)};
  --dsw-alias-interactive-bg-hover-solid: ${mix(aD, 82)};
  --dsw-alias-interactive-bg-active: ${mix(aD, 86)};
  /* 见亮色块同名变量的说明：这是背景色。 */
  --dsw-alias-markdown-inline-code: var(--bloom-code-bg);
  --dsw-alias-markdown-code-block: oklch(24% 0.02 240);
  --dsw-alias-markdown-tag: ${mix(aD, 85)};
  --dsw-alias-markdown-placeholder: ${mix(txD, 40)};
  --dsw-alias-markdown-citation: ${mix(txD, 35)};
  --dsw-alias-scrollbar-bg-l1: ${mix(txD, 86)};
  --dsw-alias-scrollbar-bg-l2: ${mix(txD, 76)};
  --dsw-alias-scrollbar-hover-l1: ${mix(txD, 75)};
  --dsw-alias-scrollbar-hover-l2: ${mix(txD, 65)};
  --dsw-specific-bubble: color-mix(in oklch, ${bgD}, white 3%);
  --dsw-specific-bubble-highlight: ${mix(aD, 82)};
  --dsw-specific-input-major: ${bgD};
  --dsw-specific-login-input: ${sfD};
  --dsw-specific-menu: ${sf2D};
  --dsw-specific-selector: ${sfD};
  --dsw-specific-sidebar-fill: ${sidebar};
  --dsw-specific-sidebar-nav-item-active-accent: ${mix(aD, 80)};
  --dsw-specific-sidebar-nav-item-active: ${mix(aD, 88)};
  --dsw-specific-sidebar-nav-item-hover: ${mix(txD, 95)};
  --dsw-specific-tip: ${mix(aD, 84)};
}
`;
  }
  function variantBlock(v, dark) {
    const p = PALETTE[v];
    const a = readableAccent(p, dark);
    const { base: bg, layer1: sf, layer2: sf2, sidebar } = surfacePalette(p, dark);
    const tx = dark ? p.txD : p.txL;
    const sel = dark ? `body[data-ds-dark-theme][data-bloom-variant="${v}"]` : `body[data-bloom-variant="${v}"]`;
    return `
/* ─── Bloom · ${v}${dark ? " 暗色" : ""}（仅覆盖主色 + 背景调，骨架继承 mist）─────────── */
${sel} {${bloomTokens(p, dark)}${sharedDswTokens(p, dark)}
  --dsw-alias-bg-base: ${bg};
  --dsw-alias-bg-layer-1: ${sf};
  --dsw-alias-bg-layer-2: ${sf2};
  --dsw-alias-bg-layer-3: ${sf2};
  --dsw-alias-bg-overlay: ${sf};
  --dsw-alias-bg-module-platform: ${sf};
  --dsw-alias-bg-multi-select: ${sf2};
  --dsw-alias-bg-skeleton: ${mix(tx, 95)};
  --dsw-alias-bg-mask-1: ${mix(tx, 97)};
  --dsw-alias-bg-mask-2: ${mix(tx, 95)};
  --dsw-alias-bg-mask-3: ${mix(tx, 93)};
  --dsw-alias-bg-mask-drop: ${mix(tx, 88)};
  --dsw-alias-brand-primary: ${a};
  --dsw-alias-brand-primary-invert: ${bg};
  --dsw-alias-brand-text: ${bg};
  --dsw-alias-button-primary-fill: ${a};
  --dsw-alias-button-primary-hover: color-mix(in oklch, ${a}, ${dark ? "white" : "black"} 8%);
  /* 见亮色段说明：fill 上的文字色，与 fill 反向（#16） */
  --dsw-alias-button-primary-dimmed: ${bg};
  /* 实心按钮填充：使用 accent 主题色 */
  --dsw-alias-button-info-fill: ${a};
  --dsw-alias-button-info-hover: color-mix(in oklch, ${a}, ${dark ? "white" : "black"} 8%);
  --dsw-alias-button-ghost-active-fill: ${mix(a, dark ? 88 : 92)};
  --dsw-alias-button-ghost-active-hover: ${mix(a, dark ? 82 : 88)};
  --dsw-alias-button-ghost-active-border: ${mix(a, dark ? 70 : 78)};
  --dsw-alias-button-tool-bar-fill: ${sf};
  --dsw-alias-button-tool-bar-hover: ${mix(tx, dark ? 92 : 95)};
  --dsw-alias-button-floating-fill: ${sf};
  --dsw-alias-button-floating-hover: ${sf2};
  --dsw-alias-interactive-bg-hover: ${mix(a, dark ? 90 : 92)};
  --dsw-alias-interactive-bg-hover-accent: ${mix(a, dark ? 84 : 85)};
  --dsw-alias-interactive-bg-hover-solid: ${mix(a, dark ? 82 : 88)};
  --dsw-alias-interactive-bg-active: ${mix(a, dark ? 86 : 88)};
  --dsw-alias-markdown-tag: ${mix(a, dark ? 85 : 88)};
  /* 必须逐变体覆盖：否则继承 mist 的蓝灰 hue，ripple/petal 下代码块会跟主色打架 */
  --dsw-alias-markdown-inline-code: var(--bloom-code-bg);
  --dsw-alias-markdown-code-block: ${dark ? `color-mix(in oklch, ${bg}, black 12%)` : sf};
  --dsw-alias-scrollbar-bg-l1: ${mix(tx, dark ? 86 : 90)};
  --dsw-alias-scrollbar-bg-l2: ${mix(tx, dark ? 76 : 80)};
  --dsw-alias-scrollbar-hover-l1: ${mix(tx, dark ? 75 : 82)};
  --dsw-alias-scrollbar-hover-l2: ${mix(tx, dark ? 65 : 72)};
  --dsw-alias-label-primary: ${tx};
  --dsw-alias-label-primary-bluish: ${tx};
  --dsw-alias-label-primary-dimmed: ${mix(tx, dark ? 30 : 25)};
  --dsw-alias-label-primary-foreground: ${bg};
${labelStack(p, dark)}
${borderStack(p, dark)}
  --dsw-alias-markdown-placeholder: ${mix(tx, dark ? 40 : 50)};
  --dsw-alias-markdown-citation: ${mix(tx, dark ? 35 : 55)};
  --dsw-specific-bubble: color-mix(in oklch, ${bg}, ${tx} ${dark ? 4 : 3}%);
  --dsw-specific-bubble-highlight: ${mix(a, dark ? 82 : 88)};
  --dsw-specific-input-major: ${bg};
  --dsw-specific-login-input: ${sf};
  --dsw-specific-menu: ${sf2};
  --dsw-specific-selector: ${sf};
  --dsw-specific-sidebar-fill: ${sidebar};
  --dsw-specific-sidebar-nav-item-active-accent: ${mix(a, dark ? 80 : 86)};
  --dsw-specific-sidebar-nav-item-active: ${mix(a, dark ? 88 : 93)};
  --dsw-specific-sidebar-nav-item-hover: ${mix(tx, dark ? 95 : 95)};
  --dsw-specific-tip: ${mix(a, dark ? 84 : 90)};
}
`;
  }
  function buildBloomCSS() {
    const blocks = [mistLight(PALETTE.mist), mistDark(PALETTE.mist)];
    for (const v of OTHER_VARIANTS) {
      blocks.push(variantBlock(v, false), variantBlock(v, true));
    }
    return blocks.join("\n");
  }

  // src/css/component.ts
  var COMPONENT_CSS = `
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
/* [LES-13] 会话列表横向溢出一律裁掉。用 clip：hidden 会把宿主不滚动的列表变成滚动容器，
   连纵向伸出列表的菜单也一起裁掉；宿主自己设了纵向滚动时，clip 会按 hidden 生效。 */
[class*="_sidebarCol"] [class*="_list"] { overflow-x: clip; }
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
`;

  // src/css/glass.ts
  var GLASS_CSS = `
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

`;

  // src/css/background.ts
  var BACKGROUND_CSS = `
/* [LES-04][LES-10][LES-12][LES-17][LES-27] */
body[data-bloom-variant] {
  
  --bloom-ambience:
    
    radial-gradient(1200px circle at 8% -6%, color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%), transparent 48%),
    
    radial-gradient(1000px circle at 95% -4%, color-mix(in oklch, var(--bloom-aurora-stream-2), transparent 88%), transparent 45%);
}
/* The desktop host clears html[data-platform] body later in the cascade. */
html body[data-bloom-variant]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) {
  background-attachment: fixed;
  background-image: var(--bloom-ambience);
}

/* Local colour leaves the reading and navigation planes calm. */
body[data-bloom-variant][data-ds-dark-theme] {
  --bloom-ambience:
    radial-gradient(ellipse 580px 390px at 60% 57%, color-mix(in oklch, var(--bloom-motion-1), transparent 82%), transparent 72%),
    radial-gradient(ellipse 440px 300px at 72% 70%, color-mix(in oklch, var(--bloom-motion-2), transparent 88%), transparent 75%);
}
body[data-bloom-variant][data-ds-dark-theme][data-bloom-ambience-dark="diagonal"] {
  --bloom-ambience:
    radial-gradient(ellipse 70% 32% at 62% 60%, color-mix(in oklch, var(--bloom-motion-1), transparent 84%), transparent 75%),
    radial-gradient(ellipse 50% 40% at 82% 78%, color-mix(in oklch, var(--bloom-motion-3), transparent 90%), transparent 72%);
}

body[data-bloom-variant]:not([data-ds-dark-theme]) {
  /* [LES-33] */
  --bloom-companion-3: var(--bloom-motion-3, var(--bloom-accent));
  --bloom-tint-1: color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent)) 8%, var(--dsw-alias-bg-base, #fff));
  --bloom-tint-2: color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 6%, var(--dsw-alias-bg-base, #fff));
  --bloom-tint-3: color-mix(in oklch, var(--bloom-companion-3) 6%, var(--dsw-alias-bg-base, #fff));
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.05) 28%, rgba(255,255,255,.30) 58%, rgba(255,255,255,.72) 84%, #fff 100%);
  --bloom-fog-mask: url("#dsh-bloom-fog-stream");
  --bloom-fog-glaze: linear-gradient(rgba(255,255,255,.92), rgba(255,255,255,.92));
  --bloom-ambience:
    radial-gradient(ellipse 72% 62% at 65% 52%, var(--bloom-tint-1), transparent 74%),
    radial-gradient(ellipse 65% 50% at 78% 72%, var(--bloom-tint-3), transparent 76%);
}
@supports (color: oklch(from red l c h)) {
  body[data-bloom-variant]:not([data-ds-dark-theme]) {
    --bloom-companion-3: color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 50%, oklch(from var(--bloom-motion-1, var(--bloom-accent)) l c calc(h + 150)));
  }
}
body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="wash"] {
  --bloom-fog-mask: url("#dsh-bloom-fog-wash");
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.06) 30%, rgba(255,255,255,.34) 60%, rgba(255,255,255,.76) 86%, #fff 100%);
  --bloom-ambience:
    var(--bloom-veil),
    radial-gradient(96% 78% at 50% 6%, var(--bloom-tint-1), transparent 68%),
    radial-gradient(86% 70% at 6% 22%, var(--bloom-tint-2), transparent 70%),
    radial-gradient(86% 70% at 94% 26%, var(--bloom-tint-3), transparent 70%);
}

body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="clear"] {
  --bloom-fog-mask: url("#dsh-bloom-fog-clear");
  --bloom-veil: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,.10) 34%, rgba(255,255,255,.46) 66%, #fff 100%);
  --bloom-ambience:
    var(--bloom-veil),
    linear-gradient(180deg, var(--bloom-tint-1) 0%, var(--bloom-tint-2) 16%, var(--bloom-tint-3) 32%, rgba(255,255,255,0) 62%);
}
body[data-bloom-variant]:not([data-ds-dark-theme])[data-bloom-ambience-light="off"],
body[data-bloom-variant][data-ds-dark-theme][data-bloom-ambience-dark="off"] { --bloom-ambience: none; --bloom-fog-mask: none; --bloom-fog-glaze: none; }


body::before {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  
  background-image: var(--bloom-ambience);
}
/* Dark colour is painted once on the body; the fixed seat repeats that same image. */
body[data-bloom-variant][data-ds-dark-theme]::before { background-image: none; }
body[data-bloom-variant]:not([data-ds-dark-theme]):not([data-bloom-ambience-light="off"])::after {
  content: '';
  display: block;
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: var(--bloom-fog-glaze);
  -webkit-mask-image: var(--bloom-fog-mask);
  mask-image: var(--bloom-fog-mask);
  -webkit-mask-size: 100% 100%;
  mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
}

body[data-bloom-variant] [class*="_root"] [class*="_composerSeat"] {
  background-image: none;
  /* Keep the fixed backdrop aligned to the viewport. */
  will-change: auto;
}
body[data-bloom-variant] [class*="_root"] [class*="_composerSeat"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-color: var(--dsw-alias-bg-base, #101010);
  background-image: var(--bloom-ambience);
  background-attachment: fixed;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
  mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
}

/* Keep the viewport-aligned image outside the scrolling subtree. Only the seat size
   is needed: the active conversation pins its seat to the bottom left (z-index 9).
   Scope anchors per conversation, including embedded sessions. Older engines and
   the home screen keep the original seat pseudo-element. */
@supports (anchor-scope: --bloom-seat) and (height: anchor-size(--bloom-seat height, 0px)) {
  @media screen and (forced-colors: none) and (not (prefers-contrast: more)) and (prefers-reduced-transparency: no-preference) {
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] { anchor-scope: --bloom-seat; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat] { anchor-name: --bloom-seat; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"] [data-conversation-scroll] > [data-composer-seat]::before { content: none; }
    body[data-bloom-variant][data-ds-dark-theme]:not([data-bloom-glass="solid"]):not([data-bloom-ambience-dark="off"]) [data-conversation-content][data-content-phase="active"]::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: anchor-size(--bloom-seat width, 0px);
      height: anchor-size(--bloom-seat height, 0px);
      z-index: 8;
      pointer-events: none;
      background-color: var(--dsw-alias-bg-base, #101010);
      background-image: var(--bloom-ambience);
      background-attachment: fixed;
      mask-image: linear-gradient(to bottom, transparent 0, #000 56px);
    }
  }
}

/* 浅色档：输入框区域用**不透明**底，不再叠 backdrop-filter。
   原来是 rgba(255,255,255,.28) + blur(5px) —— 半透明底把下方的建议文字透上来，
   两者叠在一起看不清（#159）。不透明就不需要模糊，这一层 backdrop-filter 也省掉
   （它叠在整宽层上，是浅色档最贵的一块）。顶部仍用 mask 渐隐，边缘照样柔和。 */
body[data-bloom-variant]:not([data-ds-dark-theme]) [class*="_root"] [class*="_composerSeat"]::before {
  background: var(--dsw-alias-bg-base, #fff);
  -webkit-mask-image: linear-gradient(to bottom, transparent, #000);
  mask-image: linear-gradient(to bottom, transparent, #000);
}
@media (prefers-contrast: more), (forced-colors: active) {
  html body[data-bloom-variant]:is([data-ds-dark-theme],:not([data-ds-dark-theme])) [class*="_root"] [class*="_composerSeat"]::before {
    background: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
@media (prefers-reduced-transparency: reduce) {
  html body[data-bloom-variant]:not([data-bloom-glass]):is([data-ds-dark-theme],:not([data-ds-dark-theme])) [class*="_root"] [class*="_composerSeat"]::before {
    background: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    -webkit-mask-image: none;
    mask-image: none;
  }
}
body[data-bloom-variant="aurora"]::after,
body[data-bloom-variant="cinnabar"]::after { display: none; }
@media (prefers-reduced-motion: reduce) {
  body[data-bloom-variant="aurora"]::after,
  body[data-bloom-variant="cinnabar"]::after { display: none; }
}
.dsh-bloom-sparkles {
  display: none;
  position: fixed;
  top: 0;
  right: 0;
  width: 360px;
  height: 220px;
  /* #116: 全屏(sidebar 收起+galaxy/diagonal)时 z-index:0 会盖住宿主 fixed 的
     z-index:auto tooltip(span._bubble) —— 同为 positioned 且 sparkles 挂载在
     body 末尾(shell.overlay)更晚，0 层画在 auto 提示之上，星系粒子遮住提示。
     改回 -1，与 body::before / composerSeat::before 同级，装饰只垫底，
     玻璃半透明表面仍能透出粒子。 */
  z-index: -1;
  opacity: 0.45;
  overflow: hidden;
  pointer-events: none;
  background: none;
}
body[data-ds-dark-theme] .dsh-bloom-sparkles { display: block; }
body[data-ds-dark-theme][data-bloom-ambience-dark="off"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="matrix"] .dsh-bloom-sparkles { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="diagonal"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-sparkles {
  width: 100vw;
  height: 100vh;
  -webkit-mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
  mask-image: radial-gradient(ellipse 62% 52% at 50% 52%, transparent 38%, black 86%);
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles,
body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-sparkles {
  opacity: 1;
  -webkit-mask-image: radial-gradient(ellipse 56% 46% at 50% 54%, rgba(0, 0, 0, 0.25) 30%, black 80%);
  mask-image: radial-gradient(ellipse 56% 46% at 50% 54%, rgba(0, 0, 0, 0.25) 30%, black 80%);
}

.dsh-bloom-sparkles > b.s-met { display: none; }
@media (prefers-reduced-motion: no-preference) {
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met { display: block; }
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"]:not([data-bloom-meteor-density="dense"]) .dsh-bloom-sparkles > b.s-met:nth-of-type(n+41),
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"][data-bloom-meteor-density="sparse"] .dsh-bloom-sparkles > b.s-met:nth-of-type(n+21),
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"][data-bloom-meteor-density="none"] .dsh-bloom-sparkles > b.s-met { display: none; }
  body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met:not(.dsh-bloom-meteor-hidden) { display: block; }
}
body[data-bloom-meteor-speed="slow"] { --bloom-meteor-pace: 1.6; }
body[data-bloom-meteor-speed="fast"] { --bloom-meteor-pace: 0.6; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met {
  position: absolute;
  border-radius: 999px;
  opacity: 0;
  transform-origin: 0 50%;
  --c: var(--meteor-color, var(--bloom-motion-1, var(--bloom-accent, #6b8f71)));
  background: linear-gradient(90deg, #fff 0%, color-mix(in oklch, var(--c) 70%, #fff) 6%, color-mix(in oklch, var(--c), transparent 35%) 30%, transparent 100%);
  background-size: 0 0;
  /* One flight per run; starlight.ts schedules the next one. An endless animation keeps
     recalculating style during the 76% of each cycle when the meteor is invisible (#158). */
  animation: bloom-meteor linear;
  will-change: transform, opacity;
}
/* The glow filter sits on a still child, so it is rasterised once into the moving layer.
   On the moving element itself it is recomputed for every meteor on every frame (#158). */
.dsh-bloom-sparkles > b.s-met::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image: inherit;
  filter: drop-shadow(0 0 3px color-mix(in oklch, var(--c) 80%, #fff)) drop-shadow(0 0 10px var(--c));
}
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met.dsh-bloom-meteor-hidden { display: none; }
.dsh-bloom-sparkles > b.s-met.m2 { --c: var(--meteor-color, var(--bloom-motion-2, var(--bloom-accent, #6b8f71))); }
.dsh-bloom-sparkles > b.s-met.m3 { --c: var(--meteor-color, var(--bloom-motion-3, var(--bloom-accent, #6b8f71))); }

@keyframes bloom-meteor {
  0%    { transform: rotate(var(--rot)) translateX(0); opacity: 0; }
  8.33% { opacity: var(--peak); }
  75%   { opacity: var(--peak); }
  100%  { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
}
/* Same flight under a second name: switching names is what restarts it without a reflow. */
@keyframes bloom-meteor-again {
  0%    { transform: rotate(var(--rot)) translateX(0); opacity: 0; }
  8.33% { opacity: var(--peak); }
  75%   { opacity: var(--peak); }
  100%  { transform: rotate(var(--rot)) translateX(calc(var(--travel) * -1)); opacity: 0; }
}

.dsh-bloom-starfield { position: absolute; inset: 0; width: 100%; height: 100%; }
.dsh-bloom-starfield[hidden] { display: none; }
/* 下雪天是阴的：星星调淡，流星只留一颗，用户存的密度不动 */
body[data-bloom-snowing][data-bloom-ambience-dark="galaxy"] .dsh-bloom-starfield { opacity: 0.4; }
body[data-ds-dark-theme][data-bloom-snowing][data-bloom-ambience-dark="galaxy"] .dsh-bloom-sparkles > b.s-met:nth-of-type(n+2) { display: none; }

.dsh-bloom-ripples {
  display: none;
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

body[data-ds-dark-theme][data-bloom-ambience-dark="matrix"] .dsh-bloom-ripples {
  display: block;
}

.dsh-bloom-ripple-canvas {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dsh-bloom-fireworks {
  display: none;
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  mix-blend-mode: screen;
  opacity: 0.72;
  -webkit-mask-image: radial-gradient(ellipse 56% 48% at 54% 56%, rgba(0, 0, 0, 0.08) 26%, rgba(0, 0, 0, 0.78) 72%, black 100%);
  mask-image: radial-gradient(ellipse 56% 48% at 54% 56%, rgba(0, 0, 0, 0.08) 26%, rgba(0, 0, 0, 0.78) 72%, black 100%);
}

body[data-ds-dark-theme][data-bloom-ambience-dark="fireworks"] .dsh-bloom-fireworks {
  display: block;
}

.dsh-bloom-fireworks-canvas {
  display: block;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dsh-bloom-typing-sparks {
  position: fixed;
  inset: 0;
  z-index: 2;
  overflow: hidden;
  pointer-events: none;
}

.dsh-bloom-typing-horizon {
  position: absolute;
  height: 1px;
  transform: translateY(-1px);
  opacity: 0;
  transition: opacity 280ms ease;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 38%) 30%,
    color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent, #6b8f71)), transparent 28%) 50%,
    color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 38%) 70%,
    transparent 100%
  );
}

body[data-ds-dark-theme] .dsh-bloom-typing-horizon {
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent, #6b8f71)), #fff 35%) 24%,
    rgba(255, 255, 255, 0.78) 50%,
    color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent, #6b8f71)), #fff 35%) 76%,
    transparent 100%
  );
  box-shadow: 0 0 10px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 35%);
}

.dsh-bloom-typing-horizon[data-active="true"] {
  opacity: 0.9;
}

.dsh-bloom-typing-canvas {
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
}
`;

  // src/css/button.ts
  var BUTTON_CSS = `
/* [LES-35] 仅输入框 trailing 内的发送/停止键是圆珠；审批卡也在 composer 内，不能命中它的文字主按钮。 */
body[data-bloom-variant]:not([data-ds-dark-theme]) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  padding: 0;
  color: color-mix(in oklch, var(--bloom-accent, #666) 70%, #7b7b7b);
  background-color: transparent;
  background-image:
    radial-gradient(ellipse at 28% 13%, rgba(255,255,255,.98), rgba(255,255,255,.45) 28%, transparent 54%),
    radial-gradient(ellipse at 79% 82%, color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 20%, transparent), transparent 64%),
    linear-gradient(145deg, color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent)) 7%, rgba(255,255,255,.92)), color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 14%, rgba(255,255,255,.78)));
  -webkit-backdrop-filter: blur(2px) saturate(1.15);
  backdrop-filter: blur(2px) saturate(1.15);
  box-shadow: inset 0 1px 2px rgba(255,255,255,.98), inset 0 -2px 3px color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 18%, transparent), 0 7px 14px -6px color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent)) 26%, transparent), 0 2px 4px rgba(50,50,50,.10);
}
body[data-bloom-variant]:not([data-ds-dark-theme]) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]:not(:disabled):hover {
  background-image:
    radial-gradient(ellipse at 28% 13%, rgba(255,255,255,1), rgba(255,255,255,.56) 28%, transparent 54%),
    radial-gradient(ellipse at 79% 82%, color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 25%, transparent), transparent 64%),
    linear-gradient(145deg, color-mix(in oklch, var(--bloom-motion-1, var(--bloom-accent)) 8%, rgba(255,255,255,.95)), color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 16%, rgba(255,255,255,.84)));
}
body[data-bloom-variant][data-ds-dark-theme] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  padding: 0;
  color: var(--dsw-alias-label-primary, #eee);
  background-color: transparent;
  background-image:
    radial-gradient(ellipse at 28% 17%, rgba(255,255,255,.26), transparent 62%),
    radial-gradient(ellipse at 79% 82%, color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 16%, transparent), transparent 64%),
    linear-gradient(145deg, color-mix(in oklch, var(--dsw-alias-bg-layer-2, #343943) 88%, var(--bloom-motion-1)), color-mix(in oklch, var(--dsw-alias-bg-layer-1, #1b2028) 90%, var(--bloom-motion-2)));
  /* 深色底层是不透明渐变，常态与悬停都看不到背后的采样。保留高光和圆环。 */
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  box-shadow: inset 0 1px 1px rgba(255,255,255,.34), inset 0 -2px 3px rgba(0,0,0,.28), 0 6px 12px -6px rgba(0,0,0,.35);
}
body[data-bloom-variant][data-ds-dark-theme] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]:not(:disabled):hover {
  background-image:
    radial-gradient(ellipse at 28% 17%, rgba(255,255,255,.34), transparent 62%),
    radial-gradient(ellipse at 79% 82%, color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 22%, transparent), transparent 64%),
    linear-gradient(145deg, color-mix(in oklch, var(--dsw-alias-bg-layer-2, #343943) 84%, var(--bloom-motion-1)), color-mix(in oklch, var(--dsw-alias-bg-layer-1, #1b2028) 86%, var(--bloom-motion-2)));
}
@supports ((mask-composite: exclude) or (-webkit-mask-composite: xor)) {
  body[data-bloom-variant] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] { position: relative; }
  body[data-bloom-variant] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]::before {
    content: '';
    position: absolute;
    inset: 0;
    box-sizing: border-box;
    border-radius: inherit;
    padding: 1px;
    pointer-events: none;
    background: conic-gradient(from -40deg, rgba(255,255,255,.88), color-mix(in oklch, var(--bloom-motion-2, var(--bloom-accent)) 22%, rgba(255,255,255,.50)), rgba(255,255,255,.16), color-mix(in oklch, var(--bloom-motion-3, var(--bloom-accent)) 24%, rgba(255,255,255,.35)), rgba(255,255,255,.88));
    -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
  }
}
body[data-bloom-variant] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]:disabled:not([data-sending]) { opacity: .68; }
body[data-bloom-variant][data-bloom-glass="solid"] div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
@media (prefers-reduced-transparency: reduce) {
  html body[data-bloom-variant]:not([data-bloom-glass]) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]::before { display: none; }
  html body[data-bloom-variant]:not([data-bloom-glass]) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
    background: var(--dsw-alias-bg-layer-1, #fff);
    color: var(--dsw-alias-label-primary, #222);
    border: 1px solid currentColor;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
@media (prefers-contrast: more), (forced-colors: active) {
  html body[data-bloom-variant]:is([data-ds-dark-theme],:not([data-ds-dark-theme])) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"]::before { display: none; }
  html body[data-bloom-variant]:is([data-ds-dark-theme],:not([data-ds-dark-theme])) div[class*="_composer"] div[class*="_trailing"] button[class*="_primary"] {
    background: var(--dsw-alias-bg-layer-1, Canvas);
    color: var(--dsw-alias-label-primary, CanvasText);
    border: 1px solid currentColor;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
`;

  // src/css/liquid.ts
  var ACC = "var(--bloom-accent, #6b8f71)";
  var FLOAT = "0 2px 4px -2px rgba(24,38,54,.14), 0 12px 28px -20px rgba(24,38,54,.22)";
  var BLUR = "blur(3px) saturate(1.2)";
  function liquidSurfaces(s, dark = false) {
    const base = "var(--dsw-alias-bg-layer-1, #17202b)";
    const PANE = dark ? `linear-gradient(145deg, color-mix(in oklch, ${base} 52%, transparent), color-mix(in oklch, ${base} 18%, transparent) 42%, color-mix(in oklch, ${base} 34%, transparent))` : "linear-gradient(145deg, rgba(255,255,255,.46), rgba(255,255,255,.08) 42%, rgba(255,255,255,.22))";
    const MENU = dark ? `linear-gradient(145deg, color-mix(in oklch, ${base} 94%, transparent), color-mix(in oklch, ${base} 90%, transparent))` : "linear-gradient(145deg, rgba(255,255,255,.90), rgba(255,255,255,.84))";
    const RIM = dark ? "inset 0 1px 0 rgba(255,255,255,.24), inset 1px 0 0 rgba(255,255,255,.12), inset 0 -1px 0 rgba(0,0,0,.24), inset -1px 0 0 rgba(0,0,0,.12), inset 0 4px 5px -4px rgba(255,255,255,.3)" : "inset 0 1px 0 rgba(255,255,255,.98), inset 1px 0 0 rgba(255,255,255,.72), inset 0 -1px 0 rgba(60,75,90,.10), inset -1px 0 0 rgba(60,75,90,.06), inset 0 4px 5px -4px #fff";
    const highlight = dark ? "rgba(255,255,255,.20)" : "rgba(255,255,255,.8)";
    const css = `
/* [LES-27] */
${s} header[class*="_header"],
${s} [class*="_sidebarCol"],
${s} div[class*="_composer"] div[class*="_card"] {
  position: relative;
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: ${RIM}, ${FLOAT};
}
${s} header[class*="_header"]::before,
${s} [class*="_sidebarCol"]::before,
${s} div[class*="_composer"] div[class*="_card"]::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border: 0;
  border-radius: inherit;
  pointer-events: none;
  background: ${PANE};
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: none;
}
${s} [class*="_sidebarCol"] {
  box-shadow: 8px 0 26px -14px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "34%" : "16%"}, transparent);
}
${s} header[class*="_header"] {
  box-shadow: none;
}
${s} [class*="_centerCol"] {
  border-left-color: transparent;
}
${s} [class*="_sidebarCol"]::before,
${s} header[class*="_header"]::before {
  /* #125: inset:6px + 14px 圆角会把顶栏/侧栏画成悬空卡片，窗口角上留出
     一块没玻璃的缝，用户实拍「左上角单独圆角了」。面板必须贴边、圆角
     继承宿主容器（窗口本身的圆角），不再自造悬浮卡片观感。 */
  inset: 0;
  border-radius: inherit;
  box-shadow: ${RIM};
}
${s} [class*="_sidebarCol"]::before {
  box-shadow:
    ${RIM},
    inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "30%" : "20%"}, rgba(255,255,255,${dark ? "0.14" : "0.45"})),
    inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "38%" : "18%"}, transparent);
}
${s} [class*="_sidebarCol"] [class*="_root"]:has(> [class*="_regionArea"]),
${s} [class*="_sidebarCol"] :is([class*="_regionArea"], [class*="_listArea"], [class*="_treeBody"], [class*="_list"]) {
  background: none;
}
${s} [class*="_sidebarCol"] [class*="_fade"] {
  background: none;
}
${s} [class*="_sidebarCol"] [class*="_footerActions"] {
  box-shadow: none;
}

/* [LES-25] */
${s} header[class*="_header"]::before {
  bottom: 0;
}
${s} header[class*="_header"] > div[class*="_tabs"] {
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
}
${s} .dsh-bloom-menu {
  position: absolute;
  background: ${MENU};
  border-color: transparent;
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: ${RIM}, 0 12px 32px -14px rgba(24,38,54,.2);
}
${s} .dsh-bloom-head { box-shadow: none; }
${s} div[class*="_bubble"],
${s} div[class*="_dock"]:has(> [class*="_preview"]),
${s} [class*="_menu"]:not([class*="_menuAnchor"]),
${s} [class*="_selector"],
${s} .md-code-block {
  background: ${PANE};
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: ${RIM};
}

${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"],
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_preview"] {
  background: transparent;
  border-color: transparent;
  box-shadow: inset 0 1px 0 ${highlight};
}
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]::before,
${s} [class*="_composerSeat"] [class*="_dock"] > [class*="_preview"]::before {
  background: ${PANE};
  backdrop-filter: ${BLUR};
  -webkit-backdrop-filter: ${BLUR};
  box-shadow: none;
}

/* [LES-21] */
${s} div[class*="_composer"] div[class*="_card"]:hover,
${s} div[class*="_composer"] div[class*="_card"]:focus-within {
  border-color: transparent;
  box-shadow: ${RIM}, ${FLOAT};
}
${s} div[class*="_composer"] div[class*="_card"]:has(:focus-visible) {
  box-shadow: inset 0 0 0 1px color-mix(in oklch, ${ACC} 42%, #fff), ${FLOAT};
}

${s} .dsh-bloom-trigger,
${s} :is(.dsh-bloom-appearance__btn, .dsh-bloom-icon-choice)[data-active="true"] {
  background: ${dark ? PANE : "linear-gradient(150deg, rgba(255,255,255,.8), rgba(255,255,255,.36))"};
  border-color: transparent;
  box-shadow: ${RIM}, 0 2px 6px -4px rgba(24,38,54,.2);
}
`;
    return css;
  }

  // src/css/adaptive.ts
  var scope = (prefix, rules) => rules.map((r) => `${prefix} ${r}`).join(",\n");
  var SHELLS = ['header[class*="_header"]', '[class*="_sidebarCol"]', 'div[class*="_composer"] div[class*="_card"]'];
  var PANES = SHELLS.map((s) => `${s}::before`);
  var FLOATING = [".dsh-bloom-menu", ".dsh-bloom-trigger", '[class*="_menu"]:not([class*="_menuAnchor"])', '[class*="_selector"]'];
  var CONTENT = ['div[class*="_bubble"]', 'div[class*="_dock"]:has(> [class*="_preview"])', ".md-code-block"];
  var DOCK_PANES = ['[class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]::before', '[class*="_composerSeat"] [class*="_dock"] > [class*="_preview"]::before'];
  var SURFACES = [...PANES, ...FLOATING, ...CONTENT, ...DOCK_PANES];
  var DECOR = ['body[data-bloom-variant="aurora"]::before', 'body[data-bloom-variant="aurora"]::after', 'body[data-bloom-variant="cinnabar"]::after', ".dsh-bloom-sparkles"];
  var DECOR_SOLID = DECOR.map(
    (d) => d.startsWith("body[") ? d.replace(/^(body\[data-bloom-variant="[a-z]+"\])/, '$1[data-bloom-glass="solid"]') : `body[data-bloom-glass="solid"] ${d}`
  );
  var ROOT = "html body[data-bloom-variant]";
  var ROOT_ALL = ROOT + ":is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme]))";
  var ROOT_SOLID = ROOT + '[data-bloom-glass="solid"]:is([data-ds-dark-theme],:not([data-ds-dark-theme]))';
  var LIGHT = ":not([data-ds-dark-theme])";
  var DARK = "[data-ds-dark-theme]";
  function grain(dark) {
    const svg = String.raw`<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 ${dark ? 1 : 0} 0 0 0 0 ${dark ? 1 : 0} 0 0 0 0 ${dark ? 1 : 0} 0 0 0 .05 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }
  function diffuseSurfaces(s, matte, dark) {
    const layer = String.raw`var(--dsw-alias-bg-layer-1, ${dark ? "#17202b" : "#fff"})`;
    const blur = matte ? "blur(8px) saturate(1.02)" : "blur(24px) saturate(1.15)";
    const tint = matte ? "38%" : "58%";
    const edge = matte ? "inset 0 1px 0 color-mix(in oklch, var(--dsw-alias-label-primary, #222) 7%, transparent), 0 4px 14px -10px rgba(0,0,0,.18)" : `inset 0 1px 0 rgba(255,255,255,${dark ? ".16" : ".62"}), 0 8px 24px -18px rgba(0,0,0,.2)`;
    return `
${s} { --bloom-glass-blur: ${matte ? "8px" : "24px"}; }
${scope(s, SHELLS)} {
  position: relative;
  background: transparent;
  border-color: transparent;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: none;
}
${scope(s, PANES)} {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border: 0;
  border-radius: inherit;
  pointer-events: none;
}
${scope(s, SURFACES)} {
  background-color: color-mix(in oklch, ${layer} ${tint}, transparent);
  background-image: ${matte ? grain(dark) : "none"};
  background-repeat: repeat;
  backdrop-filter: ${blur};
  -webkit-backdrop-filter: ${blur};
  border-color: transparent;
  box-shadow: ${edge};
}
${scope(s, FLOATING)} {
  background-color: color-mix(in oklch, ${layer} ${matte ? "78%" : "86%"}, transparent);
}
${s} [data-menu-material="translucent"] { --dsw-menu-backdrop-filter: ${blur}; }
${s} .dsh-bloom-menu { position: absolute; }
${s} [class*="_sidebarCol"]::before,
${s} header[class*="_header"]::before {
  /* #125: 同 liquid —— 面板贴边、圆角继承宿主，不再做悬空卡片。 */
  inset: 0;
  border-radius: inherit;
}
${s} header[class*="_header"]::before { bottom: 0; }
${s} [class*="_sidebarCol"] {
  box-shadow: 8px 0 26px -14px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "34%" : "16%"}, transparent);
}
${s} [class*="_sidebarCol"]::before {
  box-shadow:
    ${edge},
    inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "30%" : "20%"}, rgba(255,255,255,${dark ? "0.14" : "0.45"})),
    inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) ${dark ? "38%" : "18%"}, transparent);
}
${s} header[class*="_header"] > div[class*="_tabs"] {
  background: transparent; border-color: transparent; box-shadow: none;
  backdrop-filter: none; -webkit-backdrop-filter: none;
}
${s} [class*="_centerCol"] { border-left-color: transparent; }
${s} [class*="_sidebarCol"] [class*="_root"]:has(> [class*="_regionArea"]),
${s} [class*="_sidebarCol"] :is([class*="_regionArea"], [class*="_listArea"], [class*="_treeBody"], [class*="_list"], [class*="_fade"]) { background: none; }
${s} [class*="_sidebarCol"] [class*="_footerActions"],
${s} .dsh-bloom-head { box-shadow: none; }
${s} div[class*="_composer"] div[class*="_card"]:hover,
${s} div[class*="_composer"] div[class*="_card"]:focus-within { border-color: transparent; box-shadow: none; }
${s} div[class*="_composer"] div[class*="_card"]:has(:focus-visible) {
  box-shadow: inset 0 0 0 1px color-mix(in oklch, var(--bloom-accent) 42%, transparent);
}
`;
  }
  var solidSurfaces = (s) => `
${s} [data-menu-material="translucent"] {
  --dsw-menu-backdrop-filter: none;
  --dsw-menu-surface-fill: var(--dsw-alias-bg-layer-2, #fff);
}
${scope(s, [...SURFACES, ...SHELLS])} {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  background-image: none !important;
}
${scope(s, SHELLS)} { box-shadow: none !important; }
${scope(s, [...PANES, ...CONTENT, ...DOCK_PANES])} {
  background-color: var(--dsw-alias-bg-layer-1, #fff) !important;
  box-shadow: inset 0 0 0 1px var(--bloom-hairline), 0 1px 3px -1px rgba(0,0,0,.16) !important;
}
${scope(s, FLOATING)} {
  background-color: var(--dsw-alias-bg-layer-2, #fff) !important;
}
`;
  var ADAPTIVE_CSS = `
${diffuseSurfaces(ROOT + '[data-bloom-glass="frosted"]' + LIGHT, false, false)}
${diffuseSurfaces(ROOT + '[data-bloom-glass="frosted"]' + DARK, false, true)}
${diffuseSurfaces(ROOT + '[data-bloom-glass="matte"]' + LIGHT, true, false)}
${diffuseSurfaces(ROOT + '[data-bloom-glass="matte"]' + DARK, true, true)}
/* 模型菜单还命中 FLOATING；保留外框、底色和纹理，只让内部材质层采样一次。 */
${ROOT_ALL} [data-menu-material="translucent"]:not([class*="_menuAnchor"]) {
  backdrop-filter: none; -webkit-backdrop-filter: none;
}
@media not (prefers-contrast: more) {
${liquidSurfaces(ROOT + '[data-bloom-glass="liquid"]' + LIGHT)}
${liquidSurfaces(ROOT + '[data-bloom-glass="liquid"]' + DARK, true)}
}
@media (prefers-reduced-transparency: no-preference) and (not (prefers-contrast: more)) {
${liquidSurfaces(ROOT + ":not([data-bloom-glass])" + LIGHT)}
${liquidSurfaces(ROOT + ":not([data-bloom-glass])" + DARK, true)}
}
@media (prefers-reduced-transparency: reduce) {
${solidSurfaces(ROOT + ":not([data-bloom-glass]):is([data-ds-dark-theme],:not([data-ds-dark-theme]))")}
}
/* 用户显式选「关闭玻璃」：不受系统偏好影响，装饰层与雾/氛围一并关掉。 */
${solidSurfaces(ROOT_SOLID)}
${ROOT_SOLID} {
  --bloom-ambience: none;
  --bloom-fog-glaze: none;
  --bloom-fog-mask: none;
  background-image: none !important;
}
html ${DECOR_SOLID.join(",\n  html ")} { display: none !important; }
@media (prefers-contrast: more), (forced-colors: active) {
${solidSurfaces(ROOT_ALL)}
  ${ROOT_ALL} {
    --bloom-ambience: none;
    --bloom-fog-glaze: none;
    --bloom-fog-mask: none;
    --bloom-hairline: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 45%, transparent);
    --bloom-hairline-strong: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 65%, transparent);
    background-image: none !important;
  }
  html ${DECOR.join(",\n  html ")} { display: none !important; }
  html :focus-visible { outline-width: 3px !important; }
}
@media (forced-colors: active) {
  html body[data-bloom-typing="true"] div[class*="_composer"] div[class*="_card"]::after { display: none !important; }
  .dsh-bloom-option[data-active="true"],
  .dsh-bloom-appearance__btn[data-active="true"] { outline: 2px solid Highlight; outline-offset: -2px; }
  .dsh-bloom-telemetry__box-ui { forced-color-adjust: none; background: Canvas; border: 1px solid ButtonText; }
  .dsh-bloom-telemetry__box-ui::after { forced-color-adjust: none; background: ButtonText; }
  .dsh-bloom-telemetry__box:checked + .dsh-bloom-telemetry__box-ui { background: Highlight; border-color: Highlight; }
  .dsh-bloom-telemetry__box:checked + .dsh-bloom-telemetry__box-ui::after { background: HighlightText; }
  .dsh-bloom-dot { forced-color-adjust: none; }
  html :focus-visible { outline-color: Highlight !important; }
}
html[data-input-modality="pointer"] body :focus-visible:not(:read-write) {
  --dsw-focus-ring-color: transparent !important;
}
@media (pointer: coarse) {
  .dsh-bloom-option, .dsh-bloom-appearance__btn, .dsh-bloom-dsh-btn,
  .dsh-bloom-foot__link, .dsh-bloom-rotation__select, .dsh-bloom-festival-select, .dsh-bloom-swatch { min-height: 44px; }
}
body[data-bloom-variant] {
  accent-color: var(--bloom-accent);
  --dsh-scrollbar-thumb: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 70%);
  --dsh-scrollbar-thumb-hover: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 45%);
}
.dsh-bloom-menu { overscroll-behavior: contain; }
@media print {
  ${ROOT_ALL} [data-menu-material="translucent"] { --dsw-menu-backdrop-filter: none; }
  ${ROOT_ALL} { --bloom-ambience: none; --bloom-fog-glaze: none; --bloom-fog-mask: none; background: none !important; }
  html ${DECOR.join(",\n  html ")} { display: none !important; }
  ${scope(ROOT, SURFACES)} { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
  html .dsh-bloom-trigger, html .dsh-bloom-menu { display: none !important; }
}
`;

  // src/css/surfaces.ts
  var ROOT2 = "html body[data-bloom-variant]:is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme]))";
  var HOSTS = [
    '[class*="_sidebarCol"]',
    'header[class*="_header"]',
    'div[class*="_composer"] div[class*="_card"]',
    '[class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]'
  ];
  var scope2 = (suffix = "") => HOSTS.map((selector) => `${ROOT2} ${selector}${suffix}`).join(",\n");
  var grain2 = (light) => {
    const color = light ? "0" : "1";
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 ' + color + " 0 0 0 0 " + color + " 0 0 0 0 " + color + ' 0 0 0 .05 0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  };
  var SURFACES_CSS = `
${ROOT2} {
  /* 纯模糊：SVG 位移图不要进 backdrop-filter，见 liquid.ts 的性能说明 */
  --bloom-surface-filter: blur(3px) saturate(1.2);
  --bloom-surface-opacity: 78%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 12%, transparent);
  --bloom-surface-image: radial-gradient(120% 85% at 12% -28%, rgba(255,255,255,.14), transparent 65%), linear-gradient(150deg, rgba(255,255,255,.05), transparent 32%, transparent 75%, rgba(255,255,255,.025));
}
${ROOT2}[data-ds-dark-theme] {
  --bloom-surface-image: radial-gradient(120% 85% at 12% -28%, rgba(255,255,255,.08), transparent 65%), linear-gradient(150deg, rgba(255,255,255,.025), transparent 32%, transparent 75%, rgba(255,255,255,.02));
}
${ROOT2}[data-bloom-glass="frosted"] {
  --bloom-surface-filter: blur(24px) saturate(1.15);
  --bloom-surface-opacity: 88%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 16%, transparent);
  --bloom-surface-image: none;
}
${ROOT2}[data-bloom-glass="matte"] {
  --bloom-surface-filter: blur(8px) saturate(1.02);
  --bloom-surface-opacity: 96%;
  --bloom-surface-edge: inset 0 0 0 1px color-mix(in oklch, var(--dsw-alias-label-primary, #222) 8%, transparent);
  --bloom-surface-image: ${grain2(true)};
}
${ROOT2}[data-bloom-glass="matte"][data-ds-dark-theme] { --bloom-surface-image: ${grain2(false)}; }
${scope2()} {
  --bloom-surface-plane: var(--dsw-alias-bg-layer-1, #fff);
  --bloom-surface-shadow: 0 4px 10px rgba(0,0,0,.03), 0 16px 40px rgba(0,0,0,.07);
  /* z-index 一律用宿主自己的值：这里写任何数字都会把宿主放在里面的弹窗、菜单、提示
     困在这一层，被输入框或正文盖住（#161 #193 #217）。 */
  position: relative;
  background: transparent;
  background-image: none;
  border-color: transparent;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
${ROOT2} [class*="_sidebarCol"] {
  --bloom-surface-plane: var(--dsw-specific-sidebar-fill);
  --bloom-surface-shadow: inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) 20%, rgba(255,255,255,.45)), inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) 18%, transparent), 8px 0 26px -14px color-mix(in oklch, var(--bloom-accent, #6b8f71) 16%, transparent);
}
${ROOT2}[data-ds-dark-theme] [class*="_sidebarCol"] {
  --bloom-surface-shadow: inset 0 1px 0 rgba(255,255,255,.12), inset -1px 0 0 color-mix(in oklch, var(--bloom-accent, #6b8f71) 32%, rgba(255,255,255,.16)), inset -14px 0 28px -18px color-mix(in oklch, var(--bloom-accent, #6b8f71) 40%, transparent), 8px 0 28px -12px color-mix(in oklch, var(--bloom-accent, #6b8f71) 36%, transparent);
}
${ROOT2} header[class*="_header"] {
  --bloom-surface-plane: var(--dsw-alias-bg-base);
  --bloom-surface-shadow: 0 0 0 transparent;
}
${ROOT2}[data-ds-dark-theme] div[class*="_composer"] div[class*="_card"],
${ROOT2}[data-ds-dark-theme] [class*="_composerSeat"] [class*="_dock"] > [class*="_bar"] {
  --bloom-surface-shadow: 0 4px 12px rgba(0,0,0,.16), 0 20px 48px rgba(0,0,0,.22);
}
${scope2("::before")} {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  border: 0;
  border-radius: inherit;
  background-color: color-mix(in oklch, var(--bloom-surface-plane) var(--bloom-surface-opacity), transparent);
  background-image: var(--bloom-surface-image);
  box-shadow: var(--bloom-surface-edge), var(--bloom-surface-shadow);
  backdrop-filter: var(--bloom-surface-filter);
  -webkit-backdrop-filter: var(--bloom-surface-filter);
}
${scope2(":hover")},
${scope2(":focus-within")} { border-color: transparent; box-shadow: none; }
${ROOT2} div[class*="_bubble"] { backdrop-filter: none; -webkit-backdrop-filter: none; contain: style; }
${ROOT2} .md-code-block { contain: style; }
/* In the host Shiki layout the banner already owns its top corners. Round the
   actual code background instead of clipping the sticky banner on every scroll.
   Keep the generic clip for streaming text, diffs and nonstandard wrappers. */
${ROOT2} .md-code-block:has(> [data-code-block-content]:last-child > div:only-child > pre.shiki:only-child) {
  overflow: visible;
}
${ROOT2} .md-code-block > [data-code-block-content]:last-child > div:only-child > pre.shiki:only-child {
  --bloom-code-inner-radius: max(0px, calc(var(--dsl-code-block-border-radius, var(--dsw-radius-lg, 12px)) - 1px));
  border-bottom-left-radius: var(--bloom-code-inner-radius);
  border-bottom-right-radius: var(--bloom-code-inner-radius);
}
${ROOT2} .md-code-block > [data-code-block-content]:only-child > div:only-child > pre.shiki:only-child {
  border-top-left-radius: var(--bloom-code-inner-radius);
  border-top-right-radius: var(--bloom-code-inner-radius);
}
/* 宿主给高亮完成的 pre.shiki 强制铺实色，标题栏也有底色。只跳过被遮住的
   滤镜；保持原有层叠上下文和 sticky 复制栏，不影响透明的流式、diff 及普通代码。 */
html body[data-bloom-variant]:is([data-bloom-glass="matte"], [data-bloom-glass="frosted"])
  .md-code-block:has(> [data-code-block-content] > div > pre.shiki) {
  isolation: isolate;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
/* [LES-36] */
${scope2()} {
  background-color: transparent;
  background-image: none;
}
${ROOT2} [class*="_sidebarCol"],
${ROOT2} [class*="_composerSeat"] {
  border-right-color: transparent;
  border-left-color: transparent;
}
/* [LES-36] */
html body[data-bloom-variant][data-ds-dark-theme] [class*="_frame"]:not([data-sidebar-drawer]) [class*="_sidebarCol"] {
  background: transparent;
}

/* 桌面侧栏不能自建层叠上下文，否则内部的 fixed 弹窗会被聊天输入框盖住（#217）。 */
${ROOT2} [class*="_frame"]:not([data-sidebar-drawer]) [class*="_sidebarCol"] {
  z-index: auto;
}

/* 窄屏抽屉（<768px）是宿主画在遮罩上的浮层，层级由宿主给。玻璃层会把它改回 relative、
   清空底色，文字和聊天叠成半透明。抽屉期间整块退回宿主自己的组合，桌面宽屏不受影响。 */
${ROOT2} [class*="_frame"][data-sidebar-drawer] [class*="_sidebarCol"] {
  position: absolute;
  inset: 0 auto 0 0;
  grid-area: auto;
  background-color: var(--dsw-specific-sidebar-fill, #14171a);
  background-image: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  box-shadow: 1px 0 0 rgba(255, 255, 255, 0.08), 8px 0 32px -10px rgba(0, 0, 0, 0.45);
}
${ROOT2} [class*="_frame"][data-sidebar-drawer] [class*="_sidebarCol"]::before {
  content: none;
  background: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

@media (prefers-reduced-transparency: reduce) {
  ${ROOT2}:not([data-bloom-glass]) {
    --bloom-surface-filter: none;
    --bloom-surface-opacity: 100%;
    --bloom-surface-image: none;
  }
}
@media (prefers-contrast: more), (forced-colors: active), print {
  ${ROOT2}:is([data-bloom-glass],:not([data-bloom-glass])):is([data-ds-dark-theme],:not([data-ds-dark-theme])) {
    --bloom-surface-filter: none;
    --bloom-surface-opacity: 100%;
    --bloom-surface-image: none;
  }
}
`;

  // src/dom.ts
  var motionChoice;
  var batteryUnplugged = false;
  function readBoolStorage(key, defaultOn = true) {
    try {
      const saved = window.localStorage.getItem(key);
      return defaultOn ? saved !== "off" : saved === "on";
    } catch {
      return defaultOn;
    }
  }
  function writeBoolStorage(key, enabled, defaultOn = true) {
    try {
      if (defaultOn ? enabled : !enabled) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, defaultOn ? "off" : "on");
    } catch {
    }
  }
  var DEFAULT_BLUR_STRENGTH = 22;
  function readBlurStrength() {
    try {
      const raw = Number(window.localStorage.getItem(STORAGE_BLUR_STRENGTH_KEY));
      if (Number.isFinite(raw) && raw >= 8 && raw <= 36) return Math.round(raw);
    } catch {
    }
    return DEFAULT_BLUR_STRENGTH;
  }
  function applyBlurStrength(px) {
    const clamped = Math.max(8, Math.min(36, Math.round(px)));
    if (clamped === DEFAULT_BLUR_STRENGTH) document.body?.style.removeProperty("--bloom-glass-blur");
    else document.body?.style.setProperty("--bloom-glass-blur", `${clamped}px`);
    try {
      if (clamped === DEFAULT_BLUR_STRENGTH) window.localStorage.removeItem(STORAGE_BLUR_STRENGTH_KEY);
      else window.localStorage.setItem(STORAGE_BLUR_STRENGTH_KEY, String(clamped));
    } catch {
    }
  }
  function readMotionPower() {
    try {
      return window.localStorage.getItem(STORAGE_MOTION_POWER_KEY) === "plugged" ? "plugged" : "always";
    } catch {
      return "always";
    }
  }
  function syncEffectiveMotion() {
    const manualOn = readMotion();
    const powerBlocked = readMotionPower() === "plugged" && batteryUnplugged;
    if (manualOn && !powerBlocked) document.body?.removeAttribute("data-bloom-motion");
    else document.body?.setAttribute("data-bloom-motion", "off");
  }
  function applyMotionPower(mode) {
    try {
      if (mode === "always") window.localStorage.removeItem(STORAGE_MOTION_POWER_KEY);
      else window.localStorage.setItem(STORAGE_MOTION_POWER_KEY, "plugged");
    } catch {
    }
    syncEffectiveMotion();
  }
  function initBatteryMotionGuard() {
    const nav = typeof navigator !== "undefined" ? navigator : null;
    if (!nav || typeof nav.getBattery !== "function") return () => {
    };
    let disposed = false;
    let batteryRef = null;
    const onChargingChange = () => {
      if (disposed || !batteryRef) return;
      batteryUnplugged = batteryRef.charging === false;
      syncEffectiveMotion();
    };
    Promise.resolve(nav.getBattery()).then((bat) => {
      if (disposed || !bat) return;
      batteryRef = bat;
      batteryUnplugged = bat.charging === false;
      syncEffectiveMotion();
      bat.addEventListener?.("chargingchange", onChargingChange);
    }).catch(() => {
    });
    return () => {
      disposed = true;
      batteryRef?.removeEventListener?.("chargingchange", onChargingChange);
      batteryUnplugged = false;
    };
  }
  function readFrostEnabled() {
    return readBoolStorage(STORAGE_FROST_KEY, true);
  }
  function applyFrostEnabled(enabled) {
    if (enabled) document.body?.removeAttribute("data-bloom-frost");
    else document.body?.setAttribute("data-bloom-frost", "off");
    writeBoolStorage(STORAGE_FROST_KEY, enabled, true);
  }
  function readEdgeGlowEnabled() {
    return readBoolStorage(STORAGE_EDGE_GLOW_KEY, true);
  }
  function applyEdgeGlowEnabled(enabled) {
    if (enabled) document.body?.removeAttribute("data-bloom-edge-glow");
    else {
      document.body?.setAttribute("data-bloom-edge-glow", "off");
      document.body?.removeAttribute("data-bloom-typing");
    }
    writeBoolStorage(STORAGE_EDGE_GLOW_KEY, enabled, true);
  }
  function readTextTone() {
    try {
      return window.localStorage.getItem(STORAGE_TEXT_TONE_KEY) === "soft" ? "soft" : "default";
    } catch {
      return "default";
    }
  }
  function applyTextTone(tone) {
    if (tone === "soft") document.body?.setAttribute("data-bloom-text-tone", "soft");
    else document.body?.removeAttribute("data-bloom-text-tone");
    try {
      if (tone === "default") window.localStorage.removeItem(STORAGE_TEXT_TONE_KEY);
      else window.localStorage.setItem(STORAGE_TEXT_TONE_KEY, "soft");
    } catch {
    }
  }
  function readUpdateCheckEnabled() {
    return readBoolStorage(STORAGE_UPDATE_CHECK_KEY, true);
  }
  function applyUpdateCheckEnabled(enabled) {
    writeBoolStorage(STORAGE_UPDATE_CHECK_KEY, enabled, true);
    if (!enabled) document.getElementById("dsh-bloom-update-banner")?.remove();
  }
  function readMotion() {
    let saved = null;
    let readable = true;
    try {
      saved = window.localStorage.getItem(STORAGE_MOTION_KEY);
    } catch {
      readable = false;
    }
    if (motionChoice?.pending && (!readable || motionChoice.baseline === saved)) return motionChoice.enabled;
    if (!readable) return motionChoice?.enabled ?? true;
    const enabled = saved !== "off";
    motionChoice = { enabled, pending: false, baseline: void 0 };
    return enabled;
  }
  function applyMotion(enabled) {
    let baseline;
    try {
      baseline = window.localStorage.getItem(STORAGE_MOTION_KEY);
    } catch {
    }
    try {
      if (enabled) window.localStorage.removeItem(STORAGE_MOTION_KEY);
      else window.localStorage.setItem(STORAGE_MOTION_KEY, "off");
      motionChoice = { enabled, pending: false, baseline: void 0 };
    } catch {
      motionChoice = { enabled, pending: true, baseline };
    }
    if (enabled && !(readMotionPower() === "plugged" && batteryUnplugged)) {
      document.body?.removeAttribute("data-bloom-motion");
    } else {
      document.body?.setAttribute("data-bloom-motion", "off");
    }
  }
  function isMotionAllowed() {
    if (!readMotion()) return false;
    if (readMotionPower() === "plugged" && batteryUnplugged) return false;
    if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    }
    return true;
  }
  var THINK_OPEN = "<think>";
  var THINK_CLOSE = "</think>";
  function markThinkNode(node) {
    const text = (node.nodeValue || "").trim();
    if (text !== THINK_OPEN && text !== THINK_CLOSE) return;
    const el = node.parentElement;
    if (!el) return;
    el.dataset.bloomThink = text === THINK_OPEN ? "open" : "close";
    return el;
  }
  function markThinkSiblings(tag) {
    let open = tag;
    if (tag.dataset.bloomThink === "close") {
      open = tag.previousElementSibling;
      while (open && !open.hasAttribute("data-bloom-think")) open = open.previousElementSibling;
    }
    if (!(open instanceof HTMLElement) || open.dataset.bloomThink !== "open") return;
    for (let sib = open.nextElementSibling; sib; sib = sib.nextElementSibling) {
      if (sib.hasAttribute("data-bloom-think")) break;
      sib.dataset.bloomThinkBody = "true";
    }
  }
  function markThinkTags(root = document.body) {
    const tags = [];
    const collect = (node) => {
      const tag = markThinkNode(node);
      if (tag) tags.push(tag);
    };
    if (root.nodeType === Node.TEXT_NODE) collect(root);
    else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while (node = walker.nextNode()) collect(node);
    }
    tags.forEach(markThinkSiblings);
    const el = root instanceof HTMLElement ? root : root.parentElement;
    const previous = el?.previousElementSibling;
    if (el && !el.hasAttribute("data-bloom-think") && (previous?.getAttribute("data-bloom-think") === "open" || previous?.hasAttribute("data-bloom-think-body"))) {
      el.dataset.bloomThinkBody = "true";
    }
  }
  function watchThinkTags() {
    if (window.__dshBloomThinkObserver__) return;
    let timer2;
    let disposed = false;
    const pending = /* @__PURE__ */ new Set();
    const flush = () => {
      timer2 = void 0;
      if (disposed) return;
      for (const node of pending) {
        if (!node.isConnected) continue;
        let parent = node.parentNode;
        while (parent && !pending.has(parent)) parent = parent.parentNode;
        if (!parent) markThinkTags(node);
      }
      pending.clear();
      markLiveTurn();
    };
    const schedule2 = (records) => {
      if (disposed) return;
      for (const record of records) {
        if (record.type === "characterData") pending.add(record.target);
        else record.addedNodes.forEach((node) => pending.add(node));
      }
      if (timer2 === void 0) timer2 = setTimeout(flush, 300);
    };
    const obs = new MutationObserver(schedule2);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.__dshBloomThinkObserver__ = obs;
    window.__dshBloomThinkOff__ = () => {
      disposed = true;
      obs.disconnect();
      pending.clear();
      if (timer2 !== void 0) clearTimeout(timer2);
      if (liveTurnTimer !== void 0) clearTimeout(liveTurnTimer);
      liveTurnTimer = void 0;
      lastRowText = /* @__PURE__ */ new WeakMap();
      window.__dshBloomThinkObserver__ = void 0;
      window.__dshBloomThinkOff__ = void 0;
    };
    markThinkTags();
    markLiveTurn();
  }
  var LIVE_TURN_ATTR = "data-bloom-live-turn";
  var lastRowText = /* @__PURE__ */ new WeakMap();
  var liveTurnTimer;
  function markLiveTurn() {
    const rows = document.querySelectorAll("[data-turn-process]");
    if (!rows.length) return;
    const row2 = rows[rows.length - 1];
    const label = row2.querySelector('[class*="_label"]') || row2;
    const text = (label.textContent || "").trim();
    if (!text) return;
    const prev = lastRowText.get(row2);
    lastRowText.set(row2, text);
    if (prev === void 0 || text === prev) return;
    row2.setAttribute(LIVE_TURN_ATTR, "");
    if (liveTurnTimer) clearTimeout(liveTurnTimer);
    liveTurnTimer = setTimeout(() => {
      if (lastRowText.get(row2) === text) row2.removeAttribute(LIVE_TURN_ATTR);
    }, 2500);
  }
  function isLiveTurnActive(doc = document) {
    return Boolean(doc.querySelector(`[${LIVE_TURN_ATTR}]`));
  }
  function readVariant() {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      return VARIANTS.includes(v) ? v : "mist";
    } catch {
      return "mist";
    }
  }
  function injectCSS(css, idSuffix) {
    const tagId = PLUGIN_ID + "/" + idSuffix;
    if (document.querySelector('style[data-plugin-css="' + tagId + '"]')) return;
    const tag = document.createElement("style");
    tag.dataset.plugin = PLUGIN_ID;
    tag.dataset.pluginCss = tagId;
    tag.textContent = css;
    document.head.appendChild(tag);
  }

  // src/sweep.ts
  var PALETTES = {
    dark: {
      a: [0.6845, 0.4668, 0.5485],
      b: [0.3523, 0.3275, 0.4449],
      c: [0.5, 0.5, 0.5],
      d: [0.8777, 0.2144, 0.525]
    },
    light: {
      a: [0.2145, 0.5587, 0.8347],
      b: [0.258, 0.2285, 0.173],
      c: [0.5, 0.5, 0.5],
      d: [0.3511, 0.9302, 0.6401]
    }
  };
  var TIGHT = 28;
  var CURVE = 0.14;
  var SOFT = 1.2;
  var PEEK = 0.08;
  var DUSK = 0.08;
  var ALPHA = 1.08;
  var BRIGHTNESS = 1.15;
  var SWELL = 0.16;
  var GATHER_MS = 420;
  var RUN_MS = 1280;
  var RELEASE_MS = 240;
  var VERT_SRC = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;
  var FRAG_SRC = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;
uniform vec2  uOrigin;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;
uniform float uCenter;
uniform float uDusk;
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
}

vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float crossAxis = s.x;
  float shape = uRes.y / uRes.x;

  float c = (crossAxis - uCenter) / 0.5;
  float cc = clamp(c, -1.0, 1.0);
  float d = s.y - pos + uCurve * cc * cc;
  float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
  d /= sqrt(1.0 + bend * bend);

  float band = exp(-d * d * uTight);
  float slope = -2.0 * d * uTight * band;
  vec3 norm = normalize(vec3(0.0, -slope * 0.18, 1.0));

  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band), 0.0, 1.0);

  float ripple = sin(crossAxis * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = norm.y * 0.08 + uv.y * 0.90 + crossAxis * 0.16 + ripple + uHue + uTime * 0.04;
  float near = 0.18;
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(norm.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(norm, H), 0.0, 1.0), 80.0);

  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)));
}
`;
  var sharedBand;
  function getBandGL(doc) {
    if (sharedBand !== void 0) return sharedBand;
    sharedBand = null;
    try {
      const canvas = doc.createElement("canvas");
      const gl = canvas.getContext("webgl", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: true,
        depth: false,
        stencil: false
      });
      if (!gl) return null;
      const compile = (type, src) => {
        const sh = gl.createShader(type);
        if (!sh) return null;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          gl.deleteShader(sh);
          return null;
        }
        return sh;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = gl.createProgram();
      if (!vs || !fs || !prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const aLoc = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(aLoc);
      gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
      const names = [
        "uRes",
        "uTime",
        "uProgress",
        "uAlpha",
        "uTight",
        "uTravel",
        "uOrigin",
        "uHue",
        "uBrightness",
        "uSwell",
        "uCurve",
        "uCenter",
        "uDusk",
        "uPalA",
        "uPalB",
        "uPalC",
        "uPalD"
      ];
      const locs = {};
      for (const n of names) locs[n] = gl.getUniformLocation(prog, n);
      canvas.setAttribute("aria-hidden", "true");
      canvas.setAttribute("data-bloom-sweep-band", "");
      canvas.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
      canvas.addEventListener("webglcontextlost", () => {
        canvas.remove();
        sharedBand = void 0;
      });
      sharedBand = {
        canvas,
        gl,
        locs,
        born: performance.now(),
        hue: 0.08
      };
      return sharedBand;
    } catch {
      return null;
    }
  }
  var clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  var hermite = (t) => t * t * (3 - 2 * t);
  function cubicBezier(x1, y1, x2, y2, x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const inv2 = 1 - t;
      const bx = 3 * inv2 * inv2 * t * x1 + 3 * inv2 * t * t * x2 + t * t * t - x;
      const dbx = 3 * inv2 * inv2 * x1 + 6 * inv2 * t * (x2 - x1) + 3 * t * t * (1 - x2);
      if (Math.abs(dbx) < 1e-6) break;
      t = clamp(t - bx / dbx, 0, 1);
    }
    const inv = 1 - t;
    return 3 * inv * inv * t * y1 + 3 * inv * t * t * y2 + t * t * t;
  }
  function buildParabolicMask(doc, zone, vh, lag, center) {
    try {
      const crest = lag + zone;
      const rows = Math.ceil((crest + zone + 1.5 * vh) / 4);
      const length = rows * 4;
      const c = doc.createElement("canvas");
      c.width = 96;
      c.height = rows;
      const ctx = c.getContext("2d");
      if (!ctx) return null;
      const img = ctx.createImageData(96, rows);
      const data = img.data;
      for (let col = 0; col < 96; col++) {
        const l = clamp(((col + 0.5) / 96 - center) / 0.5, -1, 1);
        const d = crest - lag * l * l;
        for (let row2 = 0; row2 < rows; row2++) {
          const v = clamp(((row2 + 0.5) * 4 - d + zone) / (2 * zone), 0, 1);
          data[(row2 * 96 + col) * 4 + 3] = Math.round(255 * hermite(v));
        }
      }
      ctx.putImageData(img, 0, 0);
      return { url: c.toDataURL("image/png"), length, crest };
    } catch {
      return null;
    }
  }
  var activeCleanup = null;
  function disposeThemeSweep() {
    activeCleanup?.();
    if (sharedBand) {
      try {
        sharedBand.canvas.remove();
      } catch {
      }
      sharedBand = void 0;
    }
  }
  function runLiquidThemeSweep(applyChange, targetDark, origin) {
    activeCleanup?.();
    const doc = typeof document !== "undefined" ? document : null;
    const startVT = doc?.startViewTransition;
    if (!origin || !doc || typeof startVT !== "function" || !isMotionAllowed()) {
      applyChange();
      return;
    }
    const root = doc.documentElement;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const ox = clamp(origin.x, vw * 0.68, vw * 0.96);
    const oy = clamp(origin.y, 0, vh * 0.35);
    const center = clamp(ox / vw, 0.72, 0.94);
    const linger = Math.max(0.2, Math.sqrt(4.6 / TIGHT));
    const travelStart = -0.2;
    const travelEnd = 1 + linger + CURVE;
    const zone = SOFT * 0.5 * vh / Math.sqrt(TIGHT);
    const lag = CURVE * vh;
    const mask = buildParabolicMask(doc, zone, vh, lag, center);
    const band = getBandGL(doc);
    const dir = targetDark ? "to-dark" : "to-light";
    root.setAttribute("data-bloom-sweep", dir);
    root.style.setProperty("--dsh-sweep-ox", `${ox.toFixed(0)}px`);
    root.style.setProperty("--dsh-sweep-oy", `${oy.toFixed(0)}px`);
    if (band) {
      const { canvas, gl, locs } = band;
      const cw = Math.round(vw * dpr);
      const ch = Math.round(vh * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      gl.viewport(0, 0, cw, ch);
      const pal = targetDark ? PALETTES.dark : PALETTES.light;
      gl.uniform2f(locs.uRes, cw, ch);
      gl.uniform1f(locs.uTight, TIGHT);
      gl.uniform2f(locs.uTravel, travelStart, travelEnd);
      gl.uniform1f(locs.uHue, band.hue);
      gl.uniform1f(locs.uBrightness, BRIGHTNESS);
      gl.uniform1f(locs.uSwell, SWELL);
      gl.uniform1f(locs.uCurve, CURVE);
      gl.uniform1f(locs.uCenter, center);
      gl.uniform2f(locs.uOrigin, ox * dpr, oy * dpr);
      gl.uniform3f(locs.uPalA, pal.a[0], pal.a[1], pal.a[2]);
      gl.uniform3f(locs.uPalB, pal.b[0], pal.b[1], pal.b[2]);
      gl.uniform3f(locs.uPalC, pal.c[0], pal.c[1], pal.c[2]);
      gl.uniform3f(locs.uPalD, pal.d[0], pal.d[1], pal.d[2]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      doc.body?.appendChild(canvas);
    }
    let rafId = 0;
    let finished = false;
    let transition = null;
    let maskAnim = null;
    let pullAnim = null;
    const cleanup = () => {
      if (finished) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      try {
        maskAnim?.cancel();
      } catch {
      }
      try {
        pullAnim?.cancel();
      } catch {
      }
      try {
        transition?.skipTransition?.();
      } catch {
      }
      root.removeAttribute("data-bloom-sweep");
      root.style.removeProperty("--dsh-sweep-ox");
      root.style.removeProperty("--dsh-sweep-oy");
      if (band) {
        try {
          band.gl.clearColor(0, 0, 0, 0);
          band.gl.clear(band.gl.COLOR_BUFFER_BIT);
          band.canvas.remove();
        } catch {
        }
      }
      if (activeCleanup === cleanup) activeCleanup = null;
    };
    activeCleanup = cleanup;
    try {
      transition = startVT.call(doc, () => {
        applyChange();
      });
    } catch {
      cleanup();
      applyChange();
      return;
    }
    Promise.resolve(transition?.finished).catch(() => {
    }).finally(cleanup);
    transition?.ready?.then(() => {
      if (finished) return;
      try {
        if (mask) {
          const posAt = (p) => `0px ${((travelStart + (travelEnd - travelStart) * p) * vh - mask.crest).toFixed(1)}px`;
          const sizeStr = `${vw}px ${mask.length}px`;
          const imgStr = `url("${mask.url}")`;
          maskAnim = root.animate(
            {
              webkitMaskImage: [imgStr, imgStr],
              maskImage: [imgStr, imgStr],
              webkitMaskSize: [sizeStr, sizeStr],
              maskSize: [sizeStr, sizeStr],
              webkitMaskRepeat: ["no-repeat", "no-repeat"],
              maskRepeat: ["no-repeat", "no-repeat"],
              webkitMaskPosition: [posAt(0), posAt(1)],
              maskPosition: [posAt(0), posAt(1)]
            },
            { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(root)" }
          );
          maskAnim.pause();
          maskAnim.currentTime = 0;
        }
        pullAnim = root.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1.009)" }
          ],
          { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-group(root)" }
        );
        pullAnim.pause();
        pullAnim.currentTime = 0;
      } catch {
      }
      const t0 = performance.now();
      const tick = (now) => {
        if (finished) return;
        const elapsed = Math.max(0, now - t0);
        let gather = 0;
        let progress = 0;
        let strength = 0;
        if (elapsed < GATHER_MS) {
          const o = clamp(elapsed / GATHER_MS);
          const ho = hermite(o);
          gather = ho * o;
          progress = PEEK * ho;
          strength = ho;
        } else {
          const s = elapsed - GATHER_MS;
          const c = clamp(s / RUN_MS);
          const release = Math.pow(Math.max(0, 1 - s / RELEASE_MS), 2);
          gather = release;
          const eased = cubicBezier(0.26, 0.02, 0.16, 1, c);
          progress = PEEK + (1 - PEEK) * eased;
          strength = Math.pow(1 - c, 1.15);
          if (c >= 1) {
            cleanup();
            return;
          }
        }
        if (maskAnim) maskAnim.currentTime = clamp(progress) * 1e3;
        if (pullAnim) pullAnim.currentTime = clamp(gather) * 1e3;
        if (band) {
          const { gl, locs, born } = band;
          gl.uniform1f(locs.uTime, (now - born) / 1e3);
          gl.uniform1f(locs.uProgress, progress);
          gl.uniform1f(locs.uAlpha, clamp(strength * ALPHA, 0, 1.4));
          gl.uniform1f(locs.uDusk, DUSK * clamp(gather));
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }).catch(() => {
      cleanup();
    });
  }

  // src/appearance.ts
  var LEGACY_MODE_KEY = "bloom-appearance-mode";
  var hostTheme = null;
  var changeListeners = /* @__PURE__ */ new Set();
  function onAppearanceChange(listener) {
    changeListeners.add(listener);
    return () => {
      changeListeners.delete(listener);
    };
  }
  function notifyAppearanceChange() {
    const isDark = currentIsDark();
    for (const listener of changeListeners) {
      try {
        listener(isDark);
      } catch {
      }
    }
  }
  function bindHostTheme(service) {
    hostTheme = service ?? null;
    return () => {
      if (hostTheme === service) hostTheme = null;
    };
  }
  function hasHostTheme() {
    return !!(hostTheme && typeof hostTheme.setTheme === "function");
  }
  var legacyOwnsScheme = false;
  function hostBootOwnsScheme() {
    return !!document.documentElement.dataset.dsThemeSource;
  }
  function applyModeLegacy(mode) {
    legacyOwnsScheme = true;
    if (mode === "system") {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.body.toggleAttribute("data-ds-dark-theme", prefersDark);
    } else {
      document.body.toggleAttribute("data-ds-dark-theme", mode === "dark");
    }
  }
  function readLegacyMode() {
    try {
      const stored = localStorage.getItem(LEGACY_MODE_KEY);
      if (stored === "light" || stored === "dark" || stored === "system") return stored;
    } catch {
    }
    return "system";
  }
  function readStoredMode() {
    if (hasHostTheme()) {
      try {
        const pref = hostTheme?.getTheme?.()?.preference;
        if (pref === "light" || pref === "dark" || pref === "system") return pref;
      } catch {
      }
      return "system";
    }
    return readLegacyMode();
  }
  function resolveTargetDark(mode) {
    if (mode === "dark") return true;
    if (mode === "light") return false;
    return typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-color-scheme: dark)").matches : false;
  }
  function runThemeSweep(applyChange, targetDark, origin) {
    if (targetDark === currentIsDark()) {
      applyChange();
      return;
    }
    runLiquidThemeSweep(applyChange, targetDark, origin);
  }
  function setMode(mode, origin) {
    const targetDark = resolveTargetDark(mode);
    const applyChange = () => {
      if (hasHostTheme()) {
        try {
          hostTheme?.setTheme?.(mode);
          notifyAppearanceChange();
          return;
        } catch {
        }
      }
      applyModeLegacy(mode);
      try {
        localStorage.setItem(LEGACY_MODE_KEY, mode);
      } catch {
      }
      notifyAppearanceChange();
    };
    runThemeSweep(applyChange, targetDark, origin);
  }
  var legacyMq = null;
  var legacyMqHandler = null;
  function clearAppearanceSync() {
    disposeThemeSweep();
    if (legacyMq && legacyMqHandler) {
      legacyMq.removeEventListener("change", legacyMqHandler);
      legacyMq = null;
      legacyMqHandler = null;
    }
  }
  function initAppearanceSync() {
    if (hasHostTheme()) {
      clearAppearanceSync();
      syncHostScheme();
      return;
    }
    clearAppearanceSync();
    if (hostBootOwnsScheme()) return;
    applyModeLegacy(readLegacyMode());
    legacyMq = window.matchMedia("(prefers-color-scheme: dark)");
    legacyMqHandler = () => {
      if (readLegacyMode() === "system") applyModeLegacy("system");
    };
    legacyMq.addEventListener("change", legacyMqHandler);
  }
  function syncHostScheme() {
    try {
      const snapshot = hostTheme?.getTheme?.();
      const scheme = snapshot?.active?.colorScheme;
      if (scheme === "dark" && !document.body.hasAttribute("data-ds-dark-theme")) {
        document.body.setAttribute("data-ds-dark-theme", "");
      } else if (scheme === "light" && legacyOwnsScheme) {
        document.body.removeAttribute("data-ds-dark-theme");
      }
      if (scheme === "dark" || scheme === "light") legacyOwnsScheme = false;
    } catch {
    }
  }
  function currentIsDark() {
    if (hasHostTheme()) {
      try {
        const scheme = hostTheme?.getTheme?.()?.active?.colorScheme;
        if (scheme === "dark" || scheme === "light") return scheme === "dark";
      } catch {
      }
    }
    return document.body.hasAttribute("data-ds-dark-theme");
  }
  function hasThemeSupport() {
    return hasHostTheme();
  }

  // src/dom-observer.ts
  function scrollMoves(event, element2) {
    const target = event.target;
    return target === window || target === document || target instanceof Element && target !== element2 && target.contains(element2);
  }
  var ARIA_MODAL = '[role="dialog"][aria-modal="true"]';
  var MODAL = `dialog[open], ${ARIA_MODAL}`;
  var modals = /* @__PURE__ */ new Set();
  var modalListeners = /* @__PURE__ */ new Set();
  var modalObserver;
  function updateModals(records) {
    let changed = false;
    for (const record of records) {
      if (record.type === "childList") {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || !document.body.contains(node)) continue;
          if (node.matches(MODAL)) {
            modals.add(node);
            changed = true;
          }
          if (node.childElementCount) {
            for (const modal of node.querySelectorAll(MODAL)) {
              modals.add(modal);
              changed = true;
            }
          }
        }
        continue;
      }
      const target = record.target;
      const attr = record.attributeName;
      if (attr === "open" || attr === "role" || attr === "aria-modal") {
        if (target.matches(MODAL) && document.body.contains(target)) {
          modals.add(target);
          changed = true;
        } else if (modals.delete(target)) changed = true;
      }
      if (changed) continue;
      for (const modal of modals) {
        if (target.contains(modal)) {
          changed = true;
          break;
        }
      }
    }
    for (const modal of modals) {
      if (!document.body.contains(modal)) {
        modals.delete(modal);
        changed = true;
      }
    }
    if (changed) for (const notify of modalListeners) notify();
  }
  function watchModals(notify) {
    if (!modalObserver) {
      for (const modal of document.body.querySelectorAll(MODAL)) modals.add(modal);
      modalObserver = new MutationObserver(updateModals);
      modalObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["open", "role", "aria-modal", "aria-hidden", "hidden", "class", "style"]
      });
    }
    modalListeners.add(notify);
    return {
      elements: modals,
      dispose() {
        modalListeners.delete(notify);
        if (modalListeners.size) return;
        modalObserver?.disconnect();
        modalObserver = void 0;
        modals.clear();
      }
    };
  }
  var listeners = /* @__PURE__ */ new Set();
  var observer = null;
  function ensureObserver() {
    if (observer || typeof MutationObserver === "undefined" || !document.body) return;
    observer = new MutationObserver((records) => {
      for (const listener of listeners) {
        try {
          listener(records);
        } catch {
        }
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: [
        "data-content-phase",
        "data-phase",
        "data-sending",
        "hidden",
        "aria-modal",
        "data-bloom-variant",
        "data-ds-dark-theme",
        "data-bloom-ambience-dark",
        "data-bloom-ambience-light",
        "data-bloom-motion",
        "data-bloom-frost",
        "data-bloom-clock",
        "data-bloom-festival-choice",
        "data-bloom-glass",
        "data-bloom-season-choice",
        "data-bloom-season-override",
        "data-bloom-festival-override",
        "data-bloom-daypart-override"
      ]
    });
  }
  function subscribeDomMutations(listener) {
    listeners.add(listener);
    ensureObserver();
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0 && observer) {
        observer.disconnect();
        observer = null;
      }
    };
  }

  // src/switcher-layout.ts
  function watchAnchorMove(anchor, changed) {
    let observer2;
    const arm = () => {
      observer2?.disconnect();
      const box = anchor.getBoundingClientRect();
      const { clientWidth, clientHeight } = document.documentElement;
      const margins = [box.top, clientWidth - box.right, clientHeight - box.bottom, box.left];
      const rootMargin = box.width && box.height ? margins.map((n) => `${-Math.floor(n)}px`).join(" ") : "0px";
      let initial;
      observer2 = new IntersectionObserver(([entry]) => {
        if (!entry) return;
        if (initial === void 0) {
          initial = entry.intersectionRatio;
          const current = entry.boundingClientRect;
          if (current.left === box.left && current.top === box.top) return;
        } else if (entry.intersectionRatio === initial) return;
        changed();
        arm();
      }, { rootMargin, threshold: [0, 1] });
      observer2.observe(anchor);
    };
    arm();
    const reset = () => {
      changed();
      arm();
    };
    window.addEventListener("resize", reset);
    const onScroll = (event) => {
      if (scrollMoves(event, anchor)) reset();
    };
    window.addEventListener("scroll", onScroll, true);
    const resize = new ResizeObserver(reset);
    resize.observe(anchor);
    return () => {
      observer2?.disconnect();
      resize.disconnect();
      window.removeEventListener("resize", reset);
      window.removeEventListener("scroll", onScroll, true);
    };
  }
  function watchSwitcherLayout(el, anchor, trigger, position) {
    let frame = 0;
    let disposed = false;
    const update = () => {
      frame = 0;
      if (disposed) return;
      for (const modal of modals2.elements) {
        if (!el.contains(modal) && modal.getClientRects().length && getComputedStyle(modal).visibility !== "hidden") {
          position(true);
          return;
        }
      }
      position(false);
    };
    const schedule2 = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(update);
    };
    const modals2 = watchModals(schedule2);
    update();
    const stopMove = watchAnchorMove(anchor, schedule2);
    const resize = new ResizeObserver(schedule2);
    resize.observe(trigger);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      stopMove();
      resize.disconnect();
      modals2.dispose();
    };
  }

  // src/rotation.ts
  var KEY = `${STORAGE_KEY}-rotation-minutes`;
  var ROTATION_MINUTES = [0, 5, 15, 30, 60];
  var timer;
  var started = false;
  var applyNext;
  var selectedMinutes;
  function readRotationMinutes() {
    if (selectedMinutes !== void 0) return selectedMinutes;
    try {
      const value = Number(window.localStorage.getItem(KEY));
      selectedMinutes = ROTATION_MINUTES.includes(value) ? value : 0;
    } catch {
      selectedMinutes = 0;
    }
    return selectedMinutes;
  }
  function schedule() {
    if (timer) clearTimeout(timer);
    timer = void 0;
    const minutes = readRotationMinutes();
    if (!minutes || document.hidden || !applyNext) return;
    timer = setTimeout(() => {
      timer = void 0;
      const current = document.body.dataset.bloomVariant || readVariant();
      const choices = FEATURED_VARIANTS.filter((v) => v !== current);
      if (choices.length) applyNext?.(choices[Math.floor(Math.random() * choices.length)]);
      else schedule();
    }, minutes * 6e4);
  }
  function startRotation(apply2) {
    applyNext = apply2;
    if (!started) {
      document.addEventListener("visibilitychange", schedule);
      started = true;
      schedule();
    }
  }
  function setRotationMinutes(minutes) {
    if (!ROTATION_MINUTES.includes(minutes)) return;
    selectedMinutes = minutes;
    try {
      window.localStorage.setItem(KEY, String(minutes));
    } catch {
    }
    schedule();
  }
  function stopRotation() {
    if (timer) clearTimeout(timer);
    timer = void 0;
    if (started) document.removeEventListener("visibilitychange", schedule);
    started = false;
    applyNext = void 0;
    selectedMinutes = void 0;
  }
  function resetRotationTimer() {
    if (started) schedule();
  }

  // src/lang-dicts.ts
  var DICT_EN = {
    "动效": "Motion",
    "开启": "On",
    "停用": "Off",
    "填写反馈，自动附上基础诊断": "Open feedback with basic diagnostics included",
    "喜欢 Bloom？欢迎去 GitHub 点个 Star": "Enjoy Bloom? Give it a star on GitHub",
    "点个星": "Star",
    "复制诊断": "Copy diagnostics",
    "已取消": "Cancelled",
    "取消": "Cancel",
    "打开插件管理": "Open Plugins",
    "当前宿主不支持一键更新，请在侧栏「插件」管理中查看": "This version of DSH does not support direct updates; check Plugins on the sidebar",
    "在应用内点「立即更新」即可，无需终端命令": "Click “Update now” right here — no terminal needed",
    "立即更新": "Update now",
    "更新中…": "Updating…",
    "已更新到 v{0}": "Updated to v{0}",
    "已更新到 v{0}，需要重启 DSH 才生效": "Updated to v{0} — restart DSH to apply",
    "稍后": "Later",
    "应用内更新失败：{0}": "In-app update failed: {0}",
    "重试": "Retry",
    "宿主未返回有效的更新结果": "DSH did not return a valid update result",
    "更新已取消，当前版本保持不变": "Update cancelled; the current version is unchanged",
    "安装配置被覆盖，请在「插件」管理中检查": "Installation settings were overridden; check Plugins",
    "宿主未确认更新成功": "DSH did not confirm a successful update",
    "请在侧栏「插件」管理中检查更新；桌面端无需执行终端命令": "Check updates in Plugins on the sidebar; the desktop app does not need terminal commands",
    "帮我把 DSH 升级到 {0}，执行：npm i -g @deepseek-ai/dsh@{1}": "Upgrade DSH to {0} for me — run: npm i -g @deepseek-ai/dsh@{1}",
    "复制升级命令到剪贴板：npm i -g @deepseek-ai/dsh@{0}": "Copy the upgrade command: npm i -g @deepseek-ai/dsh@{0}",
    "dsh plugin --profile <你的profile名> add ": "dsh plugin --profile <profile-name> add ",
    "registry 无可用通道（tags: {0}）": "No usable channel in the registry (tags: {0})",
    "检查到可用版本后，把升级命令直接填进下方输入框": "Once an update is found, this drops the exact upgrade command into the box below",
    "检查到可用版本后复制精确升级命令": "Copies the exact upgrade command once a newer version is found",
    "Bloom 主题 · v{0}": "Bloom theme · v{0}",
    "复制失败，请手动执行：{0}": "Copy failed, run it manually: {0}",
    "Bloom 主题 · v": "Bloom theme · v",
    "Bloom 主题有新版本": "A new Bloom version is out",
    "打开 {0} 的更新面板": "Open {0}’s update panel",
    "请在 {0} 中检查更新": "Please check for updates in {0}",
    "重新检查 DSH 最新版": "Re-check for the latest DSH",
    "关闭（此版本不再提醒）": "Dismiss (no reminders for this version)",
    "Bloom 外观设置": "Bloom appearance",
    "Bloom 外观": "Bloom appearance",
    "更多质感与动效：设置 › Bloom 外观": "More in Settings › Bloom appearance",
    "点「检查更新」看详情": 'Click "Check updates" for details',
    "✓ 已复制：{0}": "✓ Copied: {0}",
    "{0} 管理更新": "Updates managed by {0}",
    "桌面端有可用更新": "A DSH update is available",
    "本地版本读不到": "Local version unreadable",
    "桌面端检查失败": "Update check failed",
    "点击 ↻ 检查": "press ↻ to check",
    "超时 {0}s": "Timed out after {0}s",
    "（可更新到 v": " (updatable to v",
    "✓ 已是最新": "✓ up to date",
    "可更新到 v": "update available: v",
    "复制更新命令": "Copy the upgrade command",
    "当前版本较新": "you are ahead",
    "由桌面端检查": "checked by the app",
    "↑ 可更新": "↑ update available",
    "✓ 已填入": "✓ inserted",
    "✓ 已复制": "✓ Copied",
    "版本与更新": "Version & updates",
    "↻ 检查": "↻ Check",
    "✗ 失败": "✗ failed",
    "复制失败": "Copy failed",
    "更新日志": "Changelog",
    "检查中…": "Checking…",
    "检查失败": "Check failed",
    "检查更新": "Check for updates",
    "深浅模式": "Light or dark",
    "质感": "Material",
    "毛玻璃": "Frosted glass",
    "磨砂玻璃": "Matte glass",
    "液态玻璃": "Liquid glass",
    "关闭玻璃": "Off",
    "背景": "Background",
    "深色背景": "Dark background",
    "浅色背景": "Light background",
    "斜光流转": "Light stream",
    "水彩晕染": "Watercolor",
    "清透留白": "Clear",
    "对角漫染": "Diagonal",
    "漫天星辰": "Starry sky",
    "代码矩阵": "Code matrix",
    "满城烟火": "Night fireworks",
    "流星颜色": "Meteor colours",
    "纯色": "Single colour",
    "彩色": "Multicolour",
    "流星密度": "Meteor density",
    "稀疏": "Sparse",
    "标准": "Standard",
    "密集": "Dense",
    "流星速度": "Meteor speed",
    "慢": "Slow",
    "快": "Fast",
    "角落微光": "Corner",
    "不显示": "Off",
    "系统设置已降低透明效果；已保留你的质感选择。": "System settings reduce transparency; your material choice is preserved.",
    "界面语言": "Interface language",
    "跟随系统": "System",
    "配色投票": "Vote",
    "已复制": "Copied",
    "有新版": "new version",
    "桌面端": "the desktop app",
    "Web": "Web",
    "检查中": "checking",
    "主题": "Theme",
    "关闭": "Close",
    "分享": "Share",
    "新": "New",
    "本版更新": "What's new",
    "完整日志": "Full changelog",
    "修": "Fix",
    "优": "Better",
    "退": "Reverted",
    "反馈": "Feedback",
    "诊断": "Diagnostics",
    "复制排错诊断信息（在 GitHub 提交 Issue 时粘贴）": "Copy diagnostic report for GitHub issues",
    "可用": "available",
    "填入": "Insert",
    "外观": "Appearance",
    "当前": "current",
    "最新": "latest",
    "模式": "Mode",
    "浅色": "Light",
    "深色": "Dark",
    "语言": "Language",
    "配色": "Palette",
    "自动换色": "Auto change",
    "关闭自动换色": "Off",
    "{0} 分钟": "{0} min",
    /* ── 设置页「Bloom 外观」重设计新增（2026-11-21）──────────────────────── */
    "材质": "Material",
    "氛围": "Ambience",
    "流星": "Meteors",
    "颜色": "Color",
    "密度": "Density",
    "速度": "Speed",
    "每 {0} 分钟": "Every {0} min",
    /* ── 设置页「关于 Bloom」组（2026-11-21）────────────────────────────── */
    "关于 Bloom": "About Bloom",
    "版本": "Version",
    "源码仓库": "Source repository",
    "反馈问题": "Report an issue",
    "查看更新日志": "View changelog",
    "提交问题": "Open an issue",
    "浅色方案征集中": "Light theme ideas wanted",
    "浅色主题质感还在打磨中，欢迎推荐配色或附截图提 Feature。": "Light themes are still evolving — share palettes, screenshots, or a feature request.",
    "提建议 / 附图": "Suggest / screenshot",
    "春露": "Spring",
    "夏晴": "Summer",
    "秋珀": "Autumn",
    "冬凝": "Winter",
    "子时": "Zi hour",
    "丑时": "Chou hour",
    "寅时": "Yin hour",
    "卯时": "Mao hour",
    "辰时": "Chen hour",
    "巳时": "Si hour",
    "午时": "Wu hour",
    "未时": "Wei hour",
    "申时": "Shen hour",
    "酉时": "You hour",
    "戌时": "Xu hour",
    "亥时": "Hai hour",
    "夜半": "midnight",
    "鸡鸣": "cockcrow",
    "平旦": "first light",
    "日出": "sunrise",
    "食时": "breakfast",
    "隅中": "mid-morning",
    "日中": "noon",
    "日昳": "early afternoon",
    "晡时": "late afternoon",
    "日入": "sunset",
    "黄昏": "dusk",
    "人定": "people at rest",
    "晨": "Dawn",
    "昼": "Day",
    "暮": "Dusk",
    "夜": "Night",
    "随季节与时段变化：春日晨露微光": "Shifts with season & time: spring dew sheen",
    "随季节与时段变化：夏日晴光棱镜": "Shifts with season & time: summer prism light",
    "随季节与时段变化：秋日暖金琥珀边": "Shifts with season & time: autumn amber edge",
    "随季节与时段变化：冬日玻璃边缘凝霜": "Shifts with season & time: winter frost on glass",
    "无": "none",
    "）": ")",
    "季节边框": "Seasonal edge",
    "四季微景": "Seasonal scene",
    "元旦": "New Year",
    "除夕": "New Year's Eve",
    "春节": "Spring Festival",
    "元宵": "Lantern Festival",
    "清明": "Qingming",
    "端午": "Dragon Boat",
    "七夕": "Qixi",
    "中秋": "Mid-Autumn",
    "重阳": "Double Ninth",
    "小寒": "Minor Cold",
    "大寒": "Major Cold",
    "立春": "Start of Spring",
    "雨水": "Rain Water",
    "惊蛰": "Awakening of Insects",
    "春分": "Spring Equinox",
    "谷雨": "Grain Rain",
    "立夏": "Start of Summer",
    "小满": "Grain Buds",
    "芒种": "Grain in Ear",
    "夏至": "Summer Solstice",
    "小暑": "Minor Heat",
    "大暑": "Major Heat",
    "立秋": "Start of Autumn",
    "处暑": "End of Heat",
    "白露": "White Dew",
    "秋分": "Autumn Equinox",
    "寒露": "Cold Dew",
    "霜降": "Frost's Descent",
    "立冬": "Start of Winter",
    "小雪": "Minor Snow",
    "大雪": "Major Snow",
    "冬至": "Winter Solstice",
    "跟随当前季节": "Follow the current season",
    "自动": "Auto",
    "春": "Spring",
    "夏": "Summer",
    "秋": "Autumn",
    "冬": "Winter",
    "关": "Off",
    "时辰钟": "Shichen clock",
    "显示": "Show",
    "隐藏": "Hide",
    "右侧放不下，已暂时收起；拉宽窗口或收起侧栏就会出现": "No room on the right, so it is tucked away. Widen the window or collapse the sidebar.",
    "节日效果": "Festival effects",
    "点一下，放鞭炮": "Click to set off the firecrackers",
    "放鞭炮": "Set off firecrackers",
    "自动（当天显示）": "Auto (on the day)",
    "已关闭玻璃，背景、四季微景和节日效果一起停用": "Glass is off, so backgrounds, seasonal scenes and festival effects are off too",
    "动效已停用，烟花不会燃放": "Motion is off, so fireworks will not launch",
    "星空": "Starry",
    "代码": "Matrix",
    "烟花": "Fireworks",
    "流光": "Stream",
    "水彩": "Wash",
    "纯净": "Clear",
    "边缘光晕特效": "Composer edge glow",
    "暗色字色": "Dark text tone",
    "柔和": "Soft",
    "省电策略": "Power saving",
    "始终": "Always",
    "仅插电": "Plugged in",
    "自动检查更新": "Auto check updates",
    "模糊强度": "Blur strength",
    "字号": "Font size",
    "行高": "Line height",
    "紧凑": "Compact"
  };

  // src/lang.ts
  var LOCALE_NS = "dsh-bloom-theme";
  var LANG_CHANGE_EVENT = "dsh-bloom-lang-change";
  var LEGACY_LANG_KEY = "dsh-bloom-lang";
  var runtime = null;
  var translate = null;
  var DICT_ZH = Object.fromEntries(
    Object.keys(DICT_EN).map((k) => [k, k])
  );
  var DICTS = {
    zh: DICT_ZH,
    en: DICT_EN
  };
  function bindLocale(locale) {
    runtime = locale;
    translate = locale.bind(LOCALE_NS);
    try {
      window.localStorage?.removeItem(LEGACY_LANG_KEY);
    } catch {
    }
    try {
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
    }
    return () => {
      if (runtime === locale) {
        runtime = null;
        translate = null;
      }
    };
  }
  function getLang() {
    const active = runtime?.getSnapshot?.().active;
    return active?.toLowerCase().startsWith("zh") ? "zh" : "en";
  }
  var skeleton = (parts) => parts.map((s, i) => i ? "{" + (i - 1) + "}" + s : s).join("");
  function tr(input, ...vals) {
    const plain = typeof input === "string";
    const key = plain ? input : skeleton(input);
    let out = key;
    if (translate) {
      out = translate(key);
    } else if (getLang() === "en") {
      out = DICT_EN[key] || key;
    }
    if (!vals.length) return out;
    let dropped = "";
    vals.forEach((v, i) => {
      const hole = "{" + i + "}";
      if (out.includes(hole)) out = out.split(hole).join(String(v));
      else dropped += (dropped ? " " : "") + String(v);
    });
    return dropped ? out + " " + dropped : out;
  }
  var variantName = (v) => {
    const l = VARIANT_LABELS[v];
    if (!l) return v;
    return getLang() === "en" ? l.en || l.zh : l.zh;
  };
  var variantPoem = (v) => {
    const l = VARIANT_LABELS[v];
    if (!l) return "";
    return getLang() === "en" ? l.poemEn || l.poem : l.poem;
  };

  // src/version.ts
  async function fillMainComposer(text) {
    const ce = document.querySelector('[contenteditable]:not([contenteditable="false"])');
    if (ce) {
      const selectAll = () => {
        const range = document.createRange();
        range.selectNodeContents(ce);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      };
      ce.focus({ preventScroll: true });
      await new Promise((r) => setTimeout(r, 0));
      selectAll();
      await new Promise((r) => setTimeout(r, 0));
      if (!document.execCommand("insertText", false, text)) {
        selectAll();
        await new Promise((r) => setTimeout(r, 0));
        const dt = new DataTransfer();
        dt.setData("text/plain", text);
        ce.dispatchEvent(new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true }));
      }
      return true;
    }
    const ta = Array.from(
      document.querySelectorAll("textarea")
    ).find((el) => el.offsetParent !== null);
    if (ta) {
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
      if (!setter) return false;
      setter.call(ta, text);
      ta.dispatchEvent(new Event("input", { bubbles: true }));
      ta.focus();
      ta.setSelectionRange(text.length, text.length);
      return true;
    }
    return false;
  }
  var latestVersion = null;
  async function checkUpdate(signal) {
    try {
      const r = await fetch("https://registry.npmjs.org/dsh-bloom-theme/latest", { cache: "no-store", signal });
      if (!r.ok || signal?.aborted) return;
      const d = await r.json();
      if (signal?.aborted) return;
      latestVersion = d && d.version || null;
    } catch {
    }
    if (!signal?.aborted) refreshUpdateBadge();
  }
  var dshLatestVersion = null;
  var dshCheckError = null;
  var localizedCheckError = null;
  var desktopStatus = null;
  var desktopStatusAsked = false;
  var desktopStatusPolls = 0;
  var pendingPollTimers = /* @__PURE__ */ new Set();
  var versionUpdatesActive = true;
  var versionGeneration = 0;
  var versionRequests = /* @__PURE__ */ new Set();
  function setVersionUpdatesActive(active) {
    versionUpdatesActive = active;
    versionGeneration += 1;
    if (active) return;
    for (const timer2 of pendingPollTimers) clearTimeout(timer2);
    pendingPollTimers.clear();
    for (const controller of versionRequests) controller.abort();
    versionRequests.clear();
    desktopStatus = null;
    dshCheckPromise = null;
    desktopStatusAsked = false;
    desktopStatusPolls = 0;
  }
  var DESKTOP_STATUS_POLL_MS = 1500;
  var DESKTOP_STATUS_POLLS = 4;
  var dshCheckPromise = null;
  var DSH_CACHE_KEY = "bloom-dsh-check-v2";
  var DSH_CACHE_TTL_MS = 6 * 60 * 60 * 1e3;
  var DSH_CHECK_TIMEOUT_MS = 8 * 1e3;
  function parseSemver(value) {
    const match = String(value ?? "").trim().match(
      /^v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?$/
    );
    if (!match) return null;
    return {
      core: [Number(match[1]), Number(match[2]), Number(match[3])],
      prerelease: match[4] ? match[4].split(".") : []
    };
  }
  function isSemver(value) {
    return parseSemver(value) !== null;
  }
  function normalizeSemver(value) {
    if (!isSemver(value)) return null;
    return String(value).trim().replace(/^v/, "");
  }
  var dshVersionFromHost = null;
  var dshVersionRequest = null;
  var dshVersionAnswered = false;
  var dshPlatformFromHost = null;
  async function fetchDshVersionFromHost() {
    if (dshVersionRequest) return dshVersionRequest;
    if (dshVersionAnswered) return dshVersionFromHost;
    dshVersionRequest = (async () => {
      try {
        const res = await fetch("/api/bloom/dsh-version", { headers: { accept: "application/json" } });
        const body = await res.json();
        if (body?.platform === "desktop" || body?.platform === "web") {
          dshPlatformFromHost = body.platform;
        }
        dshVersionAnswered = true;
        if (body?.ok === true && typeof body.version === "string") {
          dshVersionFromHost = body.version;
          return dshVersionFromHost;
        }
      } catch {
      }
      return null;
    })();
    try {
      return await dshVersionRequest;
    } finally {
      dshVersionRequest = null;
    }
  }
  function readHostPlatform() {
    if (dshPlatformFromHost) return dshPlatformFromHost;
    try {
      const hostWindow = window;
      if (hostWindow.dshDesktop || hostWindow.dshDesktopBoot) return "desktop";
    } catch {
    }
    return null;
  }
  function readDshRuntimeInfo() {
    try {
      const hostWindow = window;
      const bridge = hostWindow.__DSH_LOCAL__ || {};
      const desktop = hostWindow.dshDesktop || {};
      const updates = desktop.updates;
      const boot = hostWindow.__DSH_BOOT__ || {};
      const dataVersion = document.documentElement?.dataset?.dshRuntimeVersion;
      const currentVersion = [dshVersionFromHost, bridge.runtimeVersion, dataVersion, boot.version, boot.rev].map(normalizeSemver).find(Boolean) || null;
      const buildRev = typeof boot.rev === "string" && /^[0-9a-f]{7,40}$/i.test(boot.rev) ? boot.rev.slice(0, 7) : null;
      const hasDesktopUpdater = typeof updates?.open === "function";
      const updateManagedBy = typeof bridge.updateManagedBy === "string" && bridge.updateManagedBy.trim() ? bridge.updateManagedBy.trim() : hasDesktopUpdater ? tr("桌面端") : null;
      return {
        currentVersion,
        buildRev,
        updateManagedBy,
        updateMode: typeof bridge.updateMode === "string" ? bridge.updateMode : null,
        requestUpdateCheck: typeof bridge.requestUpdateCheck === "function" ? bridge.requestUpdateCheck.bind(bridge) : hasDesktopUpdater ? () => {
          void updates?.open?.();
        } : null
      };
    } catch {
      return {
        currentVersion: null,
        buildRev: null,
        updateManagedBy: null,
        updateMode: null,
        requestUpdateCheck: null
      };
    }
  }
  async function readDesktopUpdateStatus() {
    try {
      const desktop = window.dshDesktop;
      const status = desktop?.updates?.status;
      if (typeof status !== "function") return null;
      const raw = await status();
      const phase = typeof raw?.phase === "string" ? raw.phase : "";
      if (phase !== "available" && phase !== "error") return null;
      return { phase, version: typeof raw?.version === "string" ? raw.version : null };
    } catch {
      return null;
    }
  }
  function selectDshDistTag(distTags, currentVersion) {
    const parsed = parseSemver(currentVersion);
    const prereleaseChannel = parsed?.prerelease[0];
    if (prereleaseChannel && typeof distTags[prereleaseChannel] === "string") return prereleaseChannel;
    if (prereleaseChannel && typeof distTags.next === "string") return "next";
    return typeof distTags.latest === "string" ? "latest" : null;
  }
  async function checkDshLatest(force = false) {
    if (!versionUpdatesActive) return;
    const generation = versionGeneration;
    const runtime2 = readDshRuntimeInfo();
    if (runtime2.updateManagedBy) {
      dshLatestVersion = null;
      renderDshUpdate();
      return;
    }
    if (!force) {
      try {
        const raw = sessionStorage.getItem(DSH_CACHE_KEY);
        if (raw) {
          const cached2 = JSON.parse(raw);
          if (cached2?.at && Date.now() - cached2.at < DSH_CACHE_TTL_MS && cached2.latest && cached2.currentVersion === runtime2.currentVersion) {
            dshLatestVersion = cached2.latest;
            renderDshUpdate();
            return;
          }
        }
      } catch {
      }
    }
    if (dshCheckPromise) return dshCheckPromise;
    let promise = null;
    promise = (async () => {
      dshCheckError = null;
      localizedCheckError = null;
      const controller = new AbortController();
      versionRequests.add(controller);
      const timer2 = setTimeout(() => controller.abort(), DSH_CHECK_TIMEOUT_MS);
      try {
        const r = await fetch(
          // ⚠️ 不能用 registry 的 /-/package/<pkg>/dist-tags 端点：它**不带 CORS 头**，
          // 浏览器里直接 `Failed to fetch`（2026-09-10 在 DSH 页面实测；同域下
          // /<pkg>/latest 与 /<pkg> 都正常）。
          // 改用简版 packument：同一条能过 CORS 的路径，加 install-v1 的 Accept
          // 头把响应从 119KB 压到 94KB，dist-tags 就在里面。
          "https://registry.npmjs.org/@deepseek-ai/dsh",
          { cache: "no-store", signal: controller.signal, headers: { Accept: "application/vnd.npm.install-v1+json" } }
        );
        if (r.ok) {
          const packument = await r.json();
          if (!versionUpdatesActive || generation !== versionGeneration) return;
          const distTags = packument && packument["dist-tags"] || {};
          const tag = selectDshDistTag(distTags, runtime2.currentVersion);
          const selected = tag ? distTags?.[tag] : null;
          dshLatestVersion = typeof selected === "string" ? selected : null;
          if (dshLatestVersion === null) {
            const tags = Object.keys(distTags).join(",");
            localizedCheckError = () => tr`registry 无可用通道（tags: ${tags || tr("无")}）`;
            dshCheckError = localizedCheckError();
          }
          try {
            sessionStorage.setItem(DSH_CACHE_KEY, JSON.stringify({
              at: Date.now(),
              latest: dshLatestVersion,
              currentVersion: runtime2.currentVersion,
              tag
            }));
          } catch {
          }
        } else {
          if (!versionUpdatesActive || generation !== versionGeneration) return;
          dshLatestVersion = null;
          dshCheckError = `HTTP ${r.status} ${r.statusText}`.trim();
        }
      } catch (err) {
        if (!versionUpdatesActive || generation !== versionGeneration) return;
        dshLatestVersion = null;
        if (err instanceof Error && err.name === "AbortError") {
          localizedCheckError = () => tr`超时 ${DSH_CHECK_TIMEOUT_MS / 1e3}s`;
        }
        dshCheckError = err instanceof Error ? localizedCheckError ? localizedCheckError() : `${err.name}: ${err.message}` : String(err);
      } finally {
        clearTimeout(timer2);
        versionRequests.delete(controller);
        queueMicrotask(() => {
          if (dshCheckPromise === promise) {
            dshCheckPromise = null;
          }
        });
      }
      if (!versionUpdatesActive || generation !== versionGeneration) return;
      renderDshUpdate();
    })();
    dshCheckPromise = promise;
    return dshCheckPromise;
  }
  function renderDshUpdate() {
    if (!versionUpdatesActive) return;
    const generation = versionGeneration;
    const root = document.querySelector(".dsh-bloom-dsh-update");
    const curEl = document.querySelector("[data-dsh-current]");
    const latEl = document.querySelector("[data-dsh-latest]");
    const stEl = document.querySelector("[data-dsh-state]");
    const hintEl = document.querySelector("[data-dsh-hint]");
    const platEl = document.querySelector("[data-dsh-platform]");
    if (!root || !curEl || !latEl || !stEl || !hintEl) return;
    const runtime2 = readDshRuntimeInfo();
    const cur = runtime2.currentVersion || runtime2.buildRev || "?";
    curEl.textContent = cur;
    if (!dshVersionAnswered) {
      void fetchDshVersionFromHost().then((v) => {
        if (v || dshPlatformFromHost) renderDshUpdate();
      });
    }
    if (platEl) {
      const platform = readHostPlatform();
      if (platform) {
        platEl.hidden = false;
        platEl.textContent = platform === "desktop" ? tr("桌面端") : tr("Web");
        platEl.dataset.platform = platform;
      } else {
        platEl.hidden = true;
      }
    }
    const btnRefresh = document.querySelector('[data-act="refresh"]');
    const btnCopy = document.querySelector('[data-act="copy"]');
    if (runtime2.updateManagedBy) {
      root.dataset.updateManagedBy = runtime2.updateManagedBy;
      if (!desktopStatusAsked) {
        desktopStatusAsked = true;
        void readDesktopUpdateStatus().then((s) => {
          if (!versionUpdatesActive || generation !== versionGeneration) return;
          if (s) {
            desktopStatus = s;
            for (const timer2 of pendingPollTimers) clearTimeout(timer2);
            pendingPollTimers.clear();
            renderDshUpdate();
          } else {
            desktopStatusAsked = false;
          }
        });
      }
      if (desktopStatus === null && pendingPollTimers.size === 0 && desktopStatusPolls < DESKTOP_STATUS_POLLS) {
        const timer2 = setTimeout(() => {
          pendingPollTimers.delete(timer2);
          desktopStatusPolls += 1;
          desktopStatusAsked = false;
          renderDshUpdate();
        }, DESKTOP_STATUS_POLL_MS);
        pendingPollTimers.add(timer2);
      }
      if (desktopStatus?.phase === "available") {
        latEl.textContent = desktopStatus.version || tr("有新版");
        stEl.textContent = tr("桌面端有可用更新");
        stEl.setAttribute("data-state", "update");
      } else if (desktopStatus?.phase === "error") {
        latEl.textContent = tr("桌面端检查失败");
        stEl.textContent = tr("点「检查更新」看详情");
        stEl.setAttribute("data-state", "err");
      } else {
        latEl.textContent = tr("由桌面端检查");
        stEl.textContent = tr`${runtime2.updateManagedBy} 管理更新`;
        stEl.setAttribute("data-state", "managed");
      }
      hintEl.hidden = true;
      hintEl.textContent = "";
      if (btnRefresh) {
        btnRefresh.hidden = false;
        btnRefresh.disabled = runtime2.requestUpdateCheck == null;
        btnRefresh.textContent = tr("检查更新");
        btnRefresh.title = runtime2.requestUpdateCheck ? tr`打开 ${runtime2.updateManagedBy} 的更新面板` : tr`请在 ${runtime2.updateManagedBy} 中检查更新`;
      }
      if (btnCopy) {
        btnCopy.hidden = true;
        btnCopy.disabled = true;
      }
    } else {
      delete root.dataset.updateManagedBy;
      if (btnRefresh) {
        btnRefresh.hidden = false;
        btnRefresh.disabled = false;
        btnRefresh.textContent = tr("↻ 检查");
        btnRefresh.title = tr("重新检查 DSH 最新版");
      }
      if (btnCopy) {
        btnCopy.hidden = false;
        btnCopy.disabled = dshLatestVersion == null;
        btnCopy.title = dshLatestVersion ? tr`复制升级命令到剪贴板：npm i -g @deepseek-ai/dsh@${dshLatestVersion}` : tr("检查到可用版本后复制精确升级命令");
      }
      if (dshLatestVersion == null) {
        const error = localizedCheckError?.() || dshCheckError;
        if (error) {
          latEl.textContent = tr("检查失败");
          stEl.textContent = error.length > 22 ? `${error.slice(0, 22)}…` : error;
          stEl.title = error;
          stEl.setAttribute("data-state", "err");
        } else {
          latEl.textContent = tr("点击 ↻ 检查");
          stEl.removeAttribute("data-state");
          stEl.removeAttribute("title");
          stEl.textContent = "";
        }
      } else if (!runtime2.currentVersion) {
        latEl.textContent = dshLatestVersion;
        stEl.textContent = tr("本地版本读不到");
        stEl.setAttribute("data-state", "warn");
      } else {
        stEl.removeAttribute("title");
        latEl.textContent = dshLatestVersion;
        const comparison = cmpVersion(dshLatestVersion, runtime2.currentVersion);
        if (comparison > 0) {
          stEl.textContent = tr("↑ 可更新");
          stEl.setAttribute("data-state", "update");
        } else if (comparison < 0) {
          stEl.textContent = tr("当前版本较新");
          stEl.setAttribute("data-state", "ahead");
        } else {
          stEl.textContent = tr("✓ 已是最新");
          stEl.setAttribute("data-state", "latest");
        }
      }
      hintEl.hidden = true;
      hintEl.textContent = "";
    }
    const settled = !runtime2.updateManagedBy && dshLatestVersion != null && !!runtime2.currentVersion && cmpVersion(dshLatestVersion, runtime2.currentVersion) <= 0;
    if (btnCopy && !runtime2.updateManagedBy) btnCopy.hidden = settled;
    const upToDate = settled && cmpVersion(dshLatestVersion, runtime2.currentVersion) === 0;
    if (upToDate) root.querySelector?.(".dsh-bloom-dsh-spacer")?.after(stEl);
    else root.querySelector?.(".dsh-bloom-dsh-row--latest")?.append(stEl);
    if (btnRefresh && upToDate) btnRefresh.textContent = "↻";
    if (btnRefresh && !btnRefresh.dataset.bloomBound) {
      btnRefresh.dataset.bloomBound = "1";
      btnRefresh.addEventListener("click", async (ev) => {
        ev.stopPropagation();
        const label = btnRefresh.textContent;
        btnRefresh.textContent = tr("检查中");
        btnRefresh.disabled = true;
        stEl.textContent = tr("检查中…");
        stEl.removeAttribute("data-state");
        const liveRuntime = readDshRuntimeInfo();
        if (liveRuntime.updateManagedBy) {
          liveRuntime.requestUpdateCheck?.();
          btnRefresh.disabled = liveRuntime.requestUpdateCheck == null;
          btnRefresh.textContent = tr("检查更新");
          for (const timer2 of pendingPollTimers) clearTimeout(timer2);
          pendingPollTimers.clear();
          desktopStatus = null;
          desktopStatusAsked = false;
          desktopStatusPolls = 0;
          renderDshUpdate();
          return;
        }
        try {
          await checkDshLatest(true);
        } finally {
          dshVersionAnswered = false;
          void fetchDshVersionFromHost().then((v) => {
            if (v || dshPlatformFromHost) renderDshUpdate();
          });
          btnRefresh.disabled = false;
          btnRefresh.textContent = label;
          renderDshUpdate();
        }
      });
    }
    if (btnCopy && !btnCopy.dataset.bloomBound) {
      btnCopy.dataset.bloomBound = "1";
      btnCopy.addEventListener("click", async (ev) => {
        ev.stopPropagation();
        const liveRuntime = readDshRuntimeInfo();
        if (liveRuntime.updateManagedBy) {
          liveRuntime.requestUpdateCheck?.();
          return;
        }
        if (!dshLatestVersion) return;
        const cmd = tr`帮我把 DSH 升级到 ${dshLatestVersion}，执行：npm i -g @deepseek-ai/dsh@${dshLatestVersion}`;
        let ok = await fillMainComposer(cmd);
        if (!ok) {
          try {
            if (navigator.clipboard?.writeText) {
              await navigator.clipboard.writeText(cmd);
              ok = true;
            }
          } catch {
          }
          if (!ok) {
            const ta = document.createElement("textarea");
            ta.value = cmd;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            try {
              ok = document.execCommand("copy");
            } catch {
            }
            ta.remove();
          }
        }
        const label = btnCopy.dataset.bloomLabel || btnCopy.textContent;
        btnCopy.dataset.bloomLabel = label;
        btnCopy.textContent = ok ? tr("✓ 已填入") : tr("✗ 失败");
        btnCopy.classList.add(ok ? "is-done" : "is-fail");
        clearTimeout(+(btnCopy.dataset.bloomTimer || 0));
        const t = setTimeout(() => {
          btnCopy.textContent = label;
          btnCopy.classList.remove("is-done", "is-fail");
          hintEl.hidden = true;
        }, 1800);
        btnCopy.dataset.bloomTimer = String(t);
        hintEl.hidden = false;
        hintEl.textContent = ok ? tr`✓ 已复制：${cmd}` : tr`复制失败，请手动执行：${cmd}`;
      });
    }
  }
  function cmpVersion(a, b) {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    if (!pa || !pb) return 0;
    for (let i = 0; i < 3; i++) {
      const na = pa.core[i], nb = pb.core[i];
      if (na > nb) return 1;
      if (na < nb) return -1;
    }
    if (pa.prerelease.length === 0 && pb.prerelease.length === 0) return 0;
    if (pa.prerelease.length === 0) return 1;
    if (pb.prerelease.length === 0) return -1;
    const length = Math.max(pa.prerelease.length, pb.prerelease.length);
    for (let i = 0; i < length; i++) {
      const left = pa.prerelease[i];
      const right = pb.prerelease[i];
      if (left == null) return -1;
      if (right == null) return 1;
      if (left === right) continue;
      const leftNumeric = /^\d+$/.test(left);
      const rightNumeric = /^\d+$/.test(right);
      if (leftNumeric && rightNumeric) return Number(left) > Number(right) ? 1 : -1;
      if (leftNumeric !== rightNumeric) return leftNumeric ? -1 : 1;
      return left > right ? 1 : -1;
    }
    return 0;
  }
  function refreshUpdateBadge() {
    if (!latestVersion || cmpVersion(latestVersion, PLUGIN_VERSION) <= 0) return;
    const el = document.querySelector(".dsh-bloom-version__update");
    if (!el) return;
    el.hidden = false;
    el.setAttribute("title", tr("可更新到 v") + latestVersion);
    el.textContent = "↑ v" + latestVersion;
    const root = document.querySelector(".dsh-bloom-switcher");
    if (root) root.dataset.bloomUpdate = latestVersion;
    const trigger = document.querySelector(".dsh-bloom-trigger");
    if (trigger) trigger.title = tr("Bloom 主题 · v") + PLUGIN_VERSION + tr("（可更新到 v") + latestVersion + tr("）");
  }

  // src/css/festoon.ts
  function festoonCSS() {
    const css = `
#dsh-bloom-sidebar-festoon {
  position: fixed;
  z-index: 3;
  width: 32px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
  pointer-events: auto;
  opacity: 0.85;
  transition: opacity 220ms ease;
}
body[data-ds-dark-theme] #dsh-bloom-sidebar-festoon { opacity: 0.55; }
body #dsh-bloom-sidebar-festoon:is(:hover, :focus-visible, [data-lit]) { opacity: 1; }
#dsh-bloom-sidebar-festoon[hidden] { display: none; }
#dsh-bloom-sidebar-festoon:disabled { cursor: default; pointer-events: none; }
#dsh-bloom-sidebar-festoon:focus-visible { outline: 2px solid var(--bloom-accent, #6b8f71); border-radius: 8px; }
/* 中线落在侧栏边缘右侧 16px：炮头压住边线，不盖侧栏文字 */
#dsh-bloom-sidebar-festoon canvas { position: absolute; top: 0; left: -74px; width: 180px; max-width: none; pointer-events: none; }
@media print { #dsh-bloom-sidebar-festoon { display: none; } }
`;
    return css;
  }

  // src/css/settings.ts
  function settingsCSS() {
    const css = `
/* ═══ 设置页「Bloom 外观」重新设计（2026-11-21）══════════════════════════
 * owner：设置皮肤的操作界面太丑，要重新设计；能用图标交互布局解决的，
 * 不要通过文字的形式来解决。
 *
 * 新结构（detail.ts 的 row() / groupTitle() 产出）：
 *   .dsh-bloom-group        组标题（小字、弱化）
 *   .dsh-bloom-group__body  组内容
 *   .dsh-bloom-row          一张卡片：左图标+标题 | 右控件
 *   .dsh-bloom-icon-choice  图标选项按钮（文字只进 title / aria-label）
 *
 * 秩序：卡片左对齐、控件右对齐 —— 宽面板下不会「内容全堆在左边」。
 */
.dsh-bloom-group {
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: .04em;
  color: var(--dsw-alias-label-secondary, #777);
  padding: 0 4px;
  margin: 18px 0 6px;
}
.dsh-bloom-group:first-child { margin-top: 0; }
.dsh-bloom-group__body {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 8%, transparent);
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 48%, transparent);
  overflow: hidden;
}

.dsh-bloom-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  padding: 11px 14px;
  border: 0;
  border-radius: 0;
  background: transparent;
  transition: background-color var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-row + .dsh-bloom-row {
  border-top: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 6%, transparent);
}
.dsh-bloom-row:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 6%, transparent);
}
.dsh-bloom-row__lead {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.dsh-bloom-row__icon {
  width: 16px;
  height: 16px;
  flex: none;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-row__label {
  font-size: 13px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #222);
  white-space: nowrap;
}
.dsh-bloom-row__control {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  max-width: 100%;
}

/* 图标选项按钮：分段胶囊容器，支持窄屏自动折行不溢出 */
.dsh-bloom-icon-seg {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 3px;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 5%, transparent);
  max-width: 100%;
}
.dsh-bloom-icon-choice {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* 宽度自适应（#155）：图标旁要放文字，原来固定 30px 放不下。
     min-width 保住纯图标时的点击区，padding 给文字留呼吸。 */
  gap: 5px;
  height: 28px;
  min-width: 30px;
  border: 0;
  border-radius: 7px;
  padding: 0 8px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #999);
  cursor: pointer;
  transition: background-color var(--bloom-dur-fast) var(--bloom-ease), color var(--bloom-dur-fast) var(--bloom-ease), box-shadow var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-icon-choice:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 12%, transparent);
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-icon-choice[data-active="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--bloom-accent, #6b8f71);
  box-shadow:
    0 1px 3px -1px rgba(0,0,0,.18),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-accent, #6b8f71) 38%, transparent);
}
.dsh-bloom-icon-choice:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}
.dsh-bloom-icon-choice__icon { width: 15px; height: 15px; display: block; flex: none; }
/* 图标旁的文字（#155）：原先文字只进 title / aria-label，Electron / Win32 经常
   不出原生 tooltip，宿主自己的提示走带 portal 的 Tooltip 组件 —— 结果就是
   「鼠标放上去不显示文字，看图标根本看不出来是啥」。 */
.dsh-bloom-icon-choice__label {
  font-size: 11px;
  line-height: 1;
  white-space: nowrap;
  color: inherit;
}
@media (prefers-reduced-motion: reduce) { .dsh-bloom-icon-choice { transition: none; } }

/* 氛围两行（浅色 / 深色）：按当前明暗只显示一行，支持折行不溢出 */
.dsh-bloom-ambience-wrap { display: inline-flex; flex-direction: column; gap: 2px; max-width: 100%; }
.dsh-bloom-ambience { display: inline-flex; flex-wrap: wrap; gap: 3px; max-width: 100%; }

/* 流星三行（颜色 / 密度 / 速度）只在「深色 + 漫天星辰」背景下才有意义 ——
   其他背景里流星根本不在画面上，摆出来就是三张看不懂的卡片。
   2026-11-21 重做设置页时一度丢了这条隐藏规则（连同 data-meteor-row 属性），
   导致流星控件在任何背景下都常驻；这里按旧规则补回。 */
.dsh-bloom-row[data-meteor-row] { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-row[data-meteor-row] { display: flex; }
/* 组标题与组容器跟着一起隐藏，否则「流星」标题下会留一块空白 */
.dsh-bloom-group[data-meteor-group],
.dsh-bloom-group__body[data-meteor-group] { display: none; }
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-group[data-meteor-group],
body[data-ds-dark-theme][data-bloom-ambience-dark="galaxy"] .dsh-bloom-group__body[data-meteor-group] { display: block; }

/* 暗色专属项在浅色下隐藏；关闭玻璃时隐藏模糊强度；停用动效时隐藏省电策略 */
body:not([data-ds-dark-theme]) .dsh-bloom-row[data-dark-only-row] { display: none; }
body[data-bloom-glass="solid"] .dsh-bloom-row[data-blur-row] { display: none; }
body[data-bloom-motion="off"] .dsh-bloom-row[data-power-row] { display: none; }

/* 自动换色下拉：跟卡片右对齐 */
:is(.dsh-bloom-rotation__select, .dsh-bloom-festival-select) {
  appearance: none;
  min-height: 28px;
  padding: 4px 26px 4px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 10%, transparent);
  background:
    linear-gradient(45deg, transparent 50%, currentColor 50%) calc(100% - 13px) 12px / 5px 5px no-repeat,
    linear-gradient(135deg, currentColor 50%, transparent 50%) calc(100% - 9px) 12px / 5px 5px no-repeat,
    color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 70%, transparent);
  color: var(--dsw-alias-label-primary, #222);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
:is(.dsh-bloom-rotation__select, .dsh-bloom-festival-select):focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -1px;
}

/* 设置页配色色卡网格：5 列平铺 15 套莫兰迪皮肤，告别原生下拉 */
.dsh-bloom-row--palette {
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  padding: 13px 14px 14px;
}
.dsh-bloom-palette-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}
@media (max-width: 520px) {
  .dsh-bloom-palette-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.dsh-bloom-swatch {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 8px;
  border-radius: 10px;
  border: 1px solid rgba(var(--sw-rgb, 146, 168, 179), 0.24);
  background: color-mix(in oklch, var(--sw-bg, transparent) 24%, rgba(var(--sw-rgb, 146, 168, 179), 0.08));
  color: var(--dsw-alias-label-primary, #1f2937);
  font: inherit;
  font-size: 11.5px;
  line-height: 1.2;
  cursor: pointer;
  text-align: left;
  transition: transform 130ms ease, border-color 130ms ease, background 130ms ease, box-shadow 130ms ease;
}
.dsh-bloom-swatch:hover {
  transform: translateY(-1px);
  border-color: rgba(var(--sw-rgb, 146, 168, 179), 0.62);
  background: rgba(var(--sw-rgb, 146, 168, 179), 0.16);
}
.dsh-bloom-swatch[data-active="true"] {
  border-color: var(--sw-accent, var(--bloom-accent));
  background: rgba(var(--sw-rgb, 146, 168, 179), 0.22);
  box-shadow: 0 0 0 1px var(--sw-accent, var(--bloom-accent)), 0 4px 12px -4px rgba(var(--sw-rgb, 146, 168, 179), 0.45);
  font-weight: 600;
}
.dsh-bloom-swatch:focus-visible {
  outline: 2px solid var(--sw-accent, var(--bloom-accent));
  outline-offset: 2px;
}
.dsh-bloom-swatch__orb {
  flex: none;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: radial-gradient(circle at 32% 30%, #fff 0%, var(--sw-accent) 44%, rgba(var(--sw-rgb, 146, 168, 179), 0.92) 100%);
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.26), 0 0 8px rgba(var(--sw-rgb, 146, 168, 179), 0.45);
}
.dsh-bloom-swatch__name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-bloom-range-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}
.dsh-bloom-range {
  width: 150px;
  accent-color: var(--bloom-accent, #6b8f71);
  cursor: pointer;
}
.dsh-bloom-range__val {
  min-width: 42px;
  padding: 2px 6px;
  border-radius: 6px;
  background: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 6%, transparent);
  text-align: center;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #777);
}

/* ═══ 深浅切换按压微弹 + View Transitions 径向波浪转场 ═══════════════════════ */
.dsh-bloom-appearance__btn:active,
.dsh-bloom-icon-choice:active {
  transform: scale(0.96);
}
@keyframes dsh-bloom-sweep-hold {
  from { opacity: 1; }
  to { opacity: 1; }
}
html[data-bloom-sweep] [data-bloom-sweep-band] {
  view-transition-name: dsh-bloom-sweep-band;
}
html[data-bloom-sweep]::view-transition {
  pointer-events: none;
}
html[data-bloom-sweep]::view-transition-group(*) {
  animation: dsh-bloom-sweep-hold 86400s linear both;
}
html[data-bloom-sweep]::view-transition-image-pair(*) {
  isolation: auto;
}
html[data-bloom-sweep]::view-transition-old(*),
html[data-bloom-sweep]::view-transition-new(*) {
  animation: none;
  mix-blend-mode: normal;
  opacity: 1;
}
html[data-bloom-sweep]::view-transition-group(root) {
  transform-origin: 0% 100%;
}
html[data-bloom-sweep]::view-transition-old(root) {
  z-index: 2;
}
html[data-bloom-sweep]::view-transition-new(root) {
  z-index: 1;
}
html[data-bloom-sweep]::view-transition-group(dsh-bloom-sweep-band) {
  z-index: 2147483646;
}
html[data-bloom-sweep]::view-transition-old(dsh-bloom-sweep-band) {
  display: none;
}

/* 「关于 Bloom」组：版本号与外链。
   2026-11-21（owner「配置项可以多一点，比如更新日志、GitHub 链接等介绍」）。
   外链做成宿主设置页常见的次级文字链：常态低调，hover 才提亮到主题色。 */
.dsh-bloom-about__ver {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-about__link {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #777);
  text-decoration: none;
  border-radius: 6px;
  padding: 2px 4px;
  transition: color var(--bloom-dur-fast) var(--bloom-ease), background-color var(--bloom-dur-fast) var(--bloom-ease);
}
.dsh-bloom-about__link:hover {
  color: var(--bloom-accent, #6b8f71);
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 10%, transparent);
}
.dsh-bloom-about__link:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 1px;
}
.dsh-bloom-about__ext { font-size: 10px; opacity: .7; }
@media (prefers-reduced-motion: reduce) { .dsh-bloom-about__link { transition: none; } }

.dsh-bloom-callout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-top: 4px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px dashed color-mix(in oklch, var(--bloom-accent, #6b8f71) 28%, transparent);
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71) 5%, color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 46%, transparent));
}
.dsh-bloom-callout__body {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.dsh-bloom-callout__title {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary, #222);
}
.dsh-bloom-callout__desc {
  font-size: 11px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-callout .dsh-bloom-about__link {
  flex: none;
  white-space: nowrap;
}

.dsh-bloom-version {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 4px;
  padding: 6px 14px 2px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-version__name {
  font-weight: 600;
  color: var(--dsw-alias-label-secondary, #666);
  text-decoration: none;
}
.dsh-bloom-version__name:hover { color: var(--dsw-alias-brand-primary, #4a90e2); }
.dsh-bloom-version__current { font-variant-numeric: tabular-nums; }
.dsh-bloom-version__update {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 7px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), transparent 84%);
  color: var(--dsw-alias-brand-primary, #4a90e2);
  font-weight: 600;
  text-decoration: none;
}
/* display:inline-flex 会压掉 [hidden] 的 display:none —— 没有新版时这里
   原本留着一颗空胶囊（截图里版本行右侧那条灰短线）。 */
.dsh-bloom-version__update[hidden] { display: none; }
/* 版本行现在只剩「↑ 可更新」徽标（名字和版本号已在底栏），没新版时整行不占位 */
.dsh-bloom-version:not(:has(.dsh-bloom-version__update:not([hidden]))) { display: none; }
.dsh-bloom-version__update:hover { color: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), black 15%); }


/* ── 本版更新（CHANGELOG 注入）─────────────────────────────────
   展开体里的第一块。条目按 --i 错峰入场（每条 18ms），读起来像一行行落下，
   而不是一次全亮。 */
.dsh-bloom-log {
  /* 和 .dsh-bloom-version / DSH 行同一套 14px 左右内边距，不然贴边 */
  margin: 0 14px;
  padding: 12px 0;
  /* 两端渐隐的细线，像一笔收锋，不切断面板 */
  background: linear-gradient(90deg, transparent, var(--bloom-hairline-strong, rgba(0,0,0,.14)) 18% 82%, transparent) top / 100% 1px no-repeat;
}
.dsh-bloom-log__head {
  display: flex; align-items: baseline; justify-content: space-between;
  gap: 8px; margin-bottom: 8px;
}
.dsh-bloom-log__title {
  font-size: 11px; font-weight: 600; letter-spacing: .02em;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-log__all {
  font-size: 10.5px; color: var(--dsw-alias-label-tertiary, #999);
  text-decoration: none; white-space: nowrap;
  transition: color .15s ease;
}
.dsh-bloom-log__all:hover { color: var(--bloom-accent, #6b8f71); text-decoration: underline; }
.dsh-bloom-log__list { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; }
.dsh-bloom-log__item {
  display: flex; gap: 8px; align-items: flex-start;
  font-size: 11.5px; line-height: 1.6;
  color: var(--dsw-alias-label-secondary, #777);
  animation: dsh-bloom-log-in .26s var(--bloom-ease, ease) both;
  animation-delay: calc(var(--i, 0) * 18ms);
}
@keyframes dsh-bloom-log-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: none; }
}
/* 小印章：新增用实印（朱文反白），修复与优化用空印，一眼分得出轻重。 */
.dsh-bloom-log__tag {
  flex: 0 0 auto; box-sizing: border-box;
  width: 16px; height: 16px; margin-top: 1px;
  display: inline-grid; place-items: center;
  font: 600 10px/1 'Songti SC', STSong, SimSun, serif;
  border-radius: 3px;
  border: 1px solid var(--bloom-accent, #6b8f71);
  color: var(--bloom-accent, #6b8f71);
}
.dsh-bloom-log__tag[data-kind="feat"] {
  background: var(--bloom-accent, #6b8f71);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-log__item { animation: none; }
}

/* ── 遥测开关（外形见 .dsh-bloom-tool） ─────────────────────── */
`;
    return css;
  }

  // src/season-art.ts
  var svgUrl = (w, h, body) => 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`) + '")';
  var DEW_DEFS = '<defs><radialGradient id="d" cx=".38" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#c8f2e4" stop-opacity=".32"/><stop offset="1" stop-color="#3fa88a" stop-opacity=".62"/></radialGradient></defs>';
  var bead = ([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.08}" fill="url(#d)"/><circle cx="${x - r * 0.32}" cy="${y - r * 0.38}" r="${r * 0.24}" fill="#fff" fill-opacity=".95"/>`;
  var BEADS = {
    topLeft: [[4.2, 13, 1.5], [11, 3.4, 1.1], [3, 19.5, 0.8], [30, 2.6, 0.9]],
    topRight: [[63, 8, 2.9], [54.5, 3.8, 1.7], [68, 17.5, 1.9], [46, 3.2, 1], [59, 13.5, 0.9], [36, 3.6, 1.5], [69.4, 25, 0.9], [67.8, 36, 1.4], [20, 2.4, 0.8]],
    bottomLeft: [[6.5, 66, 2.3], [3.4, 57, 1.2], [15.5, 69, 1.4], [24, 69.6, 0.8], [37, 68.4, 1.7], [58, 69.4, 0.9]],
    bottomRight: [[68.6, 60, 1.3], [57, 69, 1.6], [44, 69.8, 0.8], [69.6, 48, 0.7]]
  };
  function dewLayer() {
    const corner = (beads, at) => `${svgUrl(72, 72, DEW_DEFS + beads.map(bead).join(""))} ${at} / 72px 72px no-repeat`;
    return [corner(BEADS.topLeft, "top left"), corner(BEADS.topRight, "top right"), corner(BEADS.bottomLeft, "bottom left"), corner(BEADS.bottomRight, "bottom right")].join(", ");
  }
  function sunLayer() {
    const spectrum = '<linearGradient id="c"><stop offset="0" stop-color="#ff7a6b" stop-opacity="0"/><stop offset=".2" stop-color="#ff8f6b"/><stop offset=".4" stop-color="#ffd65a"/><stop offset=".6" stop-color="#6fdc9c"/><stop offset=".78" stop-color="#5cc0ff"/><stop offset="1" stop-color="#a78bff" stop-opacity="0"/></linearGradient>';
    const fade = '<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>';
    const body = `<defs>${spectrum}${fade}<mask id="m"><rect width="150" height="12" fill="url(#f)"/></mask></defs><path mask="url(#m)" fill="url(#c)" d="M22 0H136L118 12H4Z"/>`;
    return svgUrl(150, 12, body) + " top right / 150px 12px no-repeat, radial-gradient(130px 44px at calc(100% - 40px) 0, rgba(255, 226, 140, .30), transparent)";
  }

  // src/css/season-scene.ts
  function frostCornerSvg(stroke, glow, highlight, flipX = false, flipY = false) {
    const tx = flipX ? "translate(96 0) scale(-1 1)" : flipY ? "translate(0 96) scale(1 -1)" : "";
    const xf = flipX && flipY ? "translate(96 96) scale(-1 -1)" : tx;
    const svg = [
      '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96">',
      '<defs><radialGradient id="g" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(2 2) scale(78)">',
      '<stop offset="0" stop-color="' + glow + '" stop-opacity=".28"/>',
      '<stop offset=".45" stop-color="' + glow + '" stop-opacity=".11"/>',
      '<stop offset="1" stop-color="' + glow + '" stop-opacity="0"/>',
      "</radialGradient></defs>",
      '<g transform="' + xf + '"><rect width="96" height="96" fill="url(#g)"/>',
      '<g fill="none" stroke="' + stroke + '" stroke-linecap="round">',
      '<path d="M2 24 C10 17, 17 10, 25 2 M8 37 C14 27, 23 18, 38 7 M2 13 L13 2" stroke-width=".75" stroke-opacity=".46"/>',
      '<path d="M12 14 L8 6 M12 14 L20 10 M21 9 L20 3 M15 22 L7 21 M27 12 L33 13 M19 29 L17 36 M4 48 C10 41, 14 35, 18 28 M47 4 C40 9, 34 14, 27 18" stroke-width=".6" stroke-opacity=".36"/>',
      '<path d="M5 18 L5 13 M17 5 L12 5 M30 4 L28 10 M4 30 L10 28 M42 12 L46 6 M12 42 L6 46" stroke-width=".55" stroke-opacity=".32"/>',
      '</g><g stroke="' + highlight + '" stroke-width=".6" stroke-opacity=".55" stroke-linecap="round">',
      '<path d="M17 17v5M14.5 19.5h5M31 9v3.6M29.2 10.8h3.6M9.5 31v3.6M7.7 32.8h3.6"/>',
      "</g></g></svg>"
    ].join("");
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  function winterFrostLayer(dark) {
    const stroke = dark ? "#dcf0ff" : "#5ea6db";
    const glow = dark ? "#cfeaff" : "#ffffff";
    const hi = dark ? "#ffffff" : "#9ed4f8";
    const topFade = dark ? "rgba(215, 240, 255, .12)" : "rgba(255, 255, 255, .40)";
    const botFade = dark ? "rgba(195, 230, 255, .08)" : "rgba(180, 222, 250, .16)";
    return [
      frostCornerSvg(stroke, glow, hi) + " top left / 72px 72px no-repeat",
      frostCornerSvg(stroke, glow, hi, true, false) + " top right / 72px 72px no-repeat",
      frostCornerSvg(stroke, glow, hi, false, true) + " bottom left / 72px 72px no-repeat",
      frostCornerSvg(stroke, glow, hi, true, true) + " bottom right / 72px 72px no-repeat",
      "linear-gradient(180deg, " + topFade + " 0%, transparent 16%, transparent 86%, " + botFade + " 100%)"
    ].join(", ");
  }
  function seasonSceneCSS() {
    const css = `
/* ═══ 季节 × 时段玻璃边缘气氛 ═════════════════════════════════════════════
 * 全画在伪元素 ::before（1.5px 折光霜边）与 ::after（四角凝霜结晶纹理）上，
 * 保持 .dsh-bloom-menu 本体完全交由 ADAPTIVE_CSS / liquid.ts 控制，
 * 既能呈现出「玻璃边上被冰霜凝住」，也不破坏毛玻璃 / 磨砂 / 液态的材质契约。
 */
.dsh-bloom-menu,
.dsh-bloom-composer-frost {
  --bloom-frost-angle: 138deg;
}
.dsh-bloom-composer-frost {
  position: fixed;
  z-index: 3;
  box-sizing: border-box;
  pointer-events: none;
}
.dsh-bloom-composer-frost[hidden] { display: none; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="dawn"] { --bloom-frost-angle: 118deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="day"] { --bloom-frost-angle: 142deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="dusk"] { --bloom-frost-angle: 224deg; }
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-daypart="night"] { --bloom-frost-angle: 316deg; }

:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before {
  padding: 1.5px;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after {
  opacity: 0;
}

/* 冬（12–2 月）：玻璃四缘冷霜光带 + 四角冰晶霜花凝结 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::before {
  opacity: 1;
  background: linear-gradient(
    var(--bloom-frost-angle),
    rgba(130, 190, 236, 0.72) 0%,
    rgba(255, 255, 255, 0.85) 20%,
    rgba(165, 212, 245, 0.24) 50%,
    rgba(255, 255, 255, 0.72) 82%,
    rgba(140, 198, 240, 0.68) 100%
  );
}
body[data-ds-dark-theme] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::before {
  background: linear-gradient(
    var(--bloom-frost-angle),
    rgba(235, 248, 255, 0.86) 0%,
    rgba(170, 218, 248, 0.44) 22%,
    rgba(205, 236, 255, 0.14) 50%,
    rgba(176, 222, 250, 0.36) 80%,
    rgba(232, 246, 255, 0.76) 100%
  );
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::after {
  opacity: 0.90;
  background: ${winterFrostLayer(false)};
  box-shadow:
    inset 0 0 16px rgba(155, 208, 246, 0.20),
    inset 0 1px 5px rgba(255, 255, 255, 0.50);
}
body[data-ds-dark-theme] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"]::after {
  opacity: 0.95;
  background: ${winterFrostLayer(true)};
  box-shadow:
    inset 0 0 20px rgba(188, 228, 255, 0.15),
    inset 0 1px 5px rgba(235, 247, 255, 0.22);
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="winter"][data-bloom-daypart="night"]::after {
  box-shadow:
    inset 0 0 22px rgba(165, 214, 250, 0.19),
    inset 0 1px 7px rgba(215, 240, 255, 0.26);
}

/* 春：玻璃边凝着露珠，透一点青绿 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="spring"]::before {
  opacity: 0.85;
  background: linear-gradient(var(--bloom-frost-angle), rgba(120, 204, 172, 0.7), rgba(214, 244, 232, 0.35) 50%, rgba(136, 212, 182, 0.65));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="spring"]::after {
  opacity: .92;
  background: ${dewLayer()};
  box-shadow: inset 0 0 14px rgba(110, 204, 168, 0.18);
}
/* 夏：阳光从右上穿过玻璃边，折出一小段细彩光 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="summer"]::before {
  opacity: 0.95;
  background:
    linear-gradient(90deg, transparent calc(100% - 150px), rgba(255, 122, 107, .9) calc(100% - 128px), rgba(255, 214, 90, .95) calc(100% - 100px), rgba(111, 220, 156, .9) calc(100% - 76px), rgba(92, 192, 255, .9) calc(100% - 54px), rgba(167, 139, 255, .8) calc(100% - 34px), transparent calc(100% - 14px)) top / 100% 3px no-repeat,
    linear-gradient(var(--bloom-frost-angle), rgba(255, 220, 130, 0.62), rgba(255, 246, 214, 0.3) 50%, rgba(160, 214, 244, 0.5));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="summer"]::after {
  opacity: .8;
  background: ${sunLayer()};
}
/* 秋：琥珀边，暖金色的光从右侧渗进来 */
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="autumn"]::before {
  opacity: 0.95;
  background: linear-gradient(270deg, rgba(240, 160, 58, 0.95), rgba(226, 150, 74, 0.5) 40%, rgba(214, 160, 104, 0.32));
}
:is(.dsh-bloom-menu, .dsh-bloom-composer-frost)[data-bloom-season="autumn"]::after {
  opacity: 1;
  background:
    linear-gradient(270deg, rgba(255, 206, 120, .5), transparent 7px),
    radial-gradient(38% 130% at 100% 45%, rgba(238, 158, 52, .18), rgba(232, 150, 60, .06) 55%, transparent);
  box-shadow: inset -10px 0 22px -10px rgba(224, 134, 34, 0.34), inset 0 0 12px rgba(232, 164, 84, 0.12);
}

body[data-bloom-glass="solid"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
body[data-bloom-glass="solid"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after { display: none; }
body[data-bloom-frost="off"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
body[data-bloom-frost="off"] :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after,
body[data-bloom-frost="off"] .dsh-bloom-composer-frost { display: none; }
@media (prefers-contrast: more), (forced-colors: active), (prefers-reduced-transparency: reduce) {
  :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::before,
  :is(.dsh-bloom-menu, .dsh-bloom-composer-frost)::after { display: none; }
}

/* 十二时辰中国风罗盘时钟（页面右侧）与四季局部边框装饰层（仅锚定框沿上方，不全屏） */
.dsh-bloom-season-scene {
  position: fixed;
  inset: 0;
  z-index: 4;
  pointer-events: none;
}
.dsh-bloom-season-scene[hidden] { display: none; }
.dsh-bloom-season-scene__anchor {
  position: fixed;
  z-index: 5;
  pointer-events: none;
  overflow: hidden;
}
.dsh-bloom-season-scene__anchor[hidden] { display: none; }
.dsh-bloom-season-scene__fall {
  position: absolute;
  inset: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 100%);
  mask-image: linear-gradient(to bottom, transparent 0%, #000 34%, #000 100%);
}
.dsh-bloom-season-scene__crown {
  position: absolute;
  left: 0;
  bottom: 0;
  pointer-events: none;
  display: block;
}
@keyframes bloom-ss-fall {
  0% { transform: translate3d(0, -10px, 0) rotate(0deg); opacity: 0; }
  22% { opacity: var(--op, 0.88); }
  85% { opacity: var(--op, 0.88); }
  100% { transform: translate3d(var(--dx, 14px), 74px, 0) rotate(140deg); opacity: 0; }
}
@keyframes bloom-ss-firefly {
  0%, 100% { transform: translate3d(0, 0, 0) scale(0.75); opacity: 0.25; }
  50% { transform: translate3d(12px, -10px, 0) scale(1.25); opacity: 0.95; }
}
.ss-flake {
  position: absolute;
  top: -12px;
  width: var(--sz, 4px);
  height: var(--sz, 4px);
  border-radius: 50%;
  background: rgba(240, 248, 255, 0.92);
  box-shadow: 0 0 6px rgba(210, 234, 255, 0.55);
  animation: bloom-ss-fall var(--dur, 10s) linear var(--del, 0s) infinite;
}
.ss-flake--star { box-shadow: 0 0 8px rgba(255, 255, 255, 0.85); }
body:not([data-ds-dark-theme]) .ss-flake { background: rgba(164, 198, 232, 0.85); }
.ss-petal {
  position: absolute;
  top: -14px;
  width: var(--sz, 7px);
  height: calc(var(--sz, 7px) * 0.58);
  border-radius: 60% 40% 60% 40%;
  background: var(--c, #ffd6e4);
  animation: bloom-ss-fall var(--dur, 12s) linear var(--del, 0s) infinite;
}
.ss-leaf {
  position: absolute;
  top: -20px;
  width: var(--sz, 13px);
  height: var(--sz, 13px);
  animation: bloom-ss-fall var(--dur, 11s) linear var(--del, 0s) infinite;
}
.ss-firefly {
  position: absolute;
  width: var(--sz, 8px);
  height: var(--sz, 8px);
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 244, 186, 0.95) 0%, rgba(246, 214, 110, 0.4) 45%, transparent 72%);
  animation: bloom-ss-firefly var(--dur, 7s) ease-in-out var(--del, 0s) infinite;
}
.ss-firefly--jade {
  background: radial-gradient(circle, rgba(216, 255, 238, 0.92) 0%, rgba(122, 224, 188, 0.38) 45%, transparent 72%);
}
body:not([data-ds-dark-theme]) .ss-firefly {
  background: radial-gradient(circle, rgba(212, 140, 22, 0.92) 0%, rgba(226, 168, 52, 0.42) 48%, transparent 74%);
}
body:not([data-ds-dark-theme]) .ss-firefly--jade {
  background: radial-gradient(circle, rgba(32, 148, 108, 0.88) 0%, rgba(68, 178, 138, 0.38) 48%, transparent 74%);
}
@media (prefers-reduced-motion: reduce) {
  .ss-flake, .ss-petal, .ss-leaf, .ss-firefly { animation: none; display: none; }
}

#dsh-bloom-snowfall { position: fixed; inset: 0; z-index: -1; pointer-events: none; }

.dsh-bloom-shichen-clock {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 5;
  pointer-events: none;
  color: #f3d08a;
  opacity: 0.96;
  transition: opacity 220ms ease;
}
.dsh-bloom-shichen-clock[hidden] { display: none; }
.dsh-bloom-shichen-clock__svg { display: block; overflow: visible; }
.dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(24, 30, 38, 0.72); }
.dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(16, 21, 28, 0.54); }
.dsh-bloom-shichen-clock .sc-bg-out { stop-color: rgba(12, 16, 22, 0.28); }
.dsh-bloom-shichen-clock .sc-ring { stroke: rgba(232, 212, 170, 0.38); stroke-width: 1.1; }
.dsh-bloom-shichen-clock .sc-ring-inner { stroke: rgba(232, 212, 170, 0.18); stroke-width: 0.75; stroke-dasharray: 2 3; }
.dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(236, 218, 180, 0.58); stroke-width: 1.15; }
.dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(236, 218, 180, 0.24); stroke-width: 0.7; }
.dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(246, 212, 134, 0.42); }
.dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(255, 224, 148, 0.92); }
.dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(255, 248, 226, 1); }
.dsh-bloom-shichen-clock .sc-tip { fill: #fff7dc; }
.dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(22, 27, 34, 0.94); stroke: rgba(244, 212, 140, 0.82); stroke-width: 1.3; }
.dsh-bloom-shichen-clock .sc-hub-inner { fill: #f7db98; }
.dsh-bloom-shichen-clock .sc-label {
  font-size: 9.2px;
  font-weight: 500;
  font-family: "Songti SC", "STSong", "Noto Serif SC", Georgia, serif;
  fill: rgba(234, 230, 220, 0.64);
  letter-spacing: 0.03em;
}
.dsh-bloom-shichen-clock .sc-label.is-active {
  font-size: 10.8px;
  font-weight: 700;
  fill: #fff6dc;
}
.dsh-bloom-shichen-clock .sc-sub {
  font-size: 9px;
  font-weight: 500;
  font-family: "Songti SC", "STSong", "Noto Serif SC", serif;
  fill: rgba(244, 226, 186, 0.84);
  letter-spacing: 0.1em;
}
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock { color: #9c6414; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-in { stop-color: rgba(255, 253, 249, 0.92); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-mid { stop-color: rgba(248, 243, 234, 0.82); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-bg-out { stop-color: rgba(238, 230, 216, 0.66); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring { stroke: rgba(96, 70, 36, 0.52); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-ring-inner { stroke: rgba(96, 70, 36, 0.24); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-major { stroke: rgba(92, 66, 32, 0.66); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tick-minor { stroke: rgba(92, 66, 32, 0.34); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-halo { opacity: 0.16; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-0 { stop-color: rgba(156, 100, 20, 0.55); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-1 { stop-color: rgba(140, 86, 16, 0.92); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-beam-2 { stop-color: rgba(96, 56, 8, 1); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-tip { fill: #8a520c; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-outer { fill: rgba(255, 252, 246, 0.96); stroke: rgba(138, 86, 18, 0.85); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-hub-inner { fill: #8a520c; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label { fill: rgba(46, 36, 24, 0.74); }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-label.is-active { fill: #6e3f08; }
body:not([data-ds-dark-theme]) .dsh-bloom-shichen-clock .sc-sub { fill: rgba(62, 44, 22, 0.86); }
body[data-bloom-clock="off"] .dsh-bloom-shichen-clock { display: none; }
`;
    return css;
  }

  // src/css/switcher.ts
  var SWITCHER_CSS = `
/* The host positions our empty anchor among the header utilities.
   Native corner controls keep their own slot (#142/#143). */
.dsh-bloom-slot { display: inline-block; flex: none; }
.dsh-bloom-overlay { pointer-events: none; }
.dsh-bloom-overlay #dsh-bloom-update-banner { pointer-events: auto; }
.dsh-bloom-switcher[data-slotted="true"] { --bloom-menu-max-h: calc(100vh - 24px); position: fixed; pointer-events: auto; z-index: 80; }
/* The overlay trigger follows only Bloom's own utilities anchor. left: 0 is
   the menu's pre-measure placeholder; placeMenu() measures the viewport on open
   and right-aligns / clamps the panel to keep its controls on screen. */
.dsh-bloom-switcher[data-slotted="true"] .dsh-bloom-menu { left: 0; right: auto; max-width: calc(100vw - 96px); max-height: var(--bloom-menu-max-h, calc(100vh - 24px)); overflow-y: auto; overscroll-behavior: contain; }
.dsh-bloom-switcher {
  position: relative;
  display: inline-flex;
  align-items: center;
  font: 12px/1.2 -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  user-select: none;
  /* The macOS/Windows frameless header must let its own controls receive clicks. */
  -webkit-app-region: no-drag;
}
.dsh-bloom-switcher * { -webkit-app-region: no-drag; }

.dsh-bloom-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 9px;
  border-radius: 9px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,0.08));
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 30%);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  color: var(--dsw-alias-label-secondary, #555);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
}
.dsh-bloom-trigger:hover {
  border-color: var(--bloom-hairline-strong);
  box-shadow: 0 0 14px -6px var(--bloom-glow);
}
.dsh-bloom-trigger:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary, #4a90e2);
  outline-offset: 2px;
}
.dsh-bloom-trigger__name {
  font-weight: 500;
  color: var(--dsw-alias-label-primary, #222);
}
.dsh-bloom-chevron {
  opacity: 0.55;
  transition: transform 0.2s ease;
}
.dsh-bloom-trigger[aria-expanded="true"] .dsh-bloom-chevron { transform: rotate(180deg); }

.dsh-bloom-dot {
  width: 14px; height: 14px;
  border-radius: 999px;
  flex: none;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.12);
}
/* 色点是这身皮肤的「配色样本」，不能只是一块平涂 —— 它是用户判断「这个配色长什么样」
   的唯一依据。给它玻璃质感：顶部一道内高光（球面反光）+ 底部柔光晕（离开发光面）。
   跟整套皮肤的玻璃语言一致，而不是十个平涂小方块。
 *
 * ⚠️ 不要在这里用 color-mix 配 var(--bloom-morandi)：
 * --bloom-morandi 存的是 RGB 三元组（"146, 168, 179"，供 rgba(var(...)) 用），
 * 不是色值 —— 塞进 oklch 语法非法，**整条 box-shadow 一起失效**（computed 变 none）。
 * 实测踩过：规则命中、优先级也对，但画面上一点影子都没有。
 * （--bloom-accent 才是色值，可以用 color-mix。） */
.dsh-bloom-option .dsh-bloom-dot {
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.38),
    inset 0 -1px 1px rgba(0, 0, 0, 0.14),
    0 0 0 1px rgba(146, 168, 179, 0.22),
    0 1px 4px rgba(0, 0, 0, 0.22);
  transition: box-shadow var(--bloom-dur-fast, 130ms) var(--bloom-ease, cubic-bezier(0.2,0.8,0.2,1));
}
.dsh-bloom-option:hover .dsh-bloom-dot,
.dsh-bloom-option[data-active="true"] .dsh-bloom-dot {
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.45),
    inset 0 -1px 1px rgba(0, 0, 0, 0.14),
    0 0 0 1px rgba(146, 168, 179, 0.38),
    0 2px 7px rgba(0, 0, 0, 0.28);
}

/* 面板头部：标题、配色胶囊与关闭按钮 */
.dsh-bloom-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 14px 10px;
  border-bottom: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 7%, transparent);
}
/* 有新版时的小红点：徽标本体在「版本与更新」折叠区里，默认看不见，
   所以在触发器和那一行入口各点一个 6px 圆点。用 accent 而不是红色 ——
   这是"有更新"不是"出错了"，莫兰迪主题里一点纯红会非常突兀。 */
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-trigger::after,
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-more::after {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--bloom-accent, #6b8f71);
  box-shadow: 0 0 6px -1px var(--bloom-glow);
  flex: 0 0 auto;
}
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-trigger::after {
  margin-left: 1px;
}
.dsh-bloom-switcher[data-bloom-update] .dsh-bloom-more::after {
  margin-left: 4px;
}

.dsh-bloom-head__title { font-size: 14px; font-weight: 600; color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-head__current {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: auto;
  padding: 3px 10px;
  border-radius: 999px;
  /* 浅色底代替描边：一圈线在头部会和标题争视觉重量 */
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
  font-size: 12px;
}
.dsh-bloom-season-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  line-height: 1.2;
  white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #666);
  background: color-mix(in oklch, var(--dsw-alias-label-primary, #222) 5%, transparent);
  border: 1px solid color-mix(in oklch, var(--dsw-alias-label-primary, #222) 8%, transparent);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="winter"] .dsh-bloom-season-pill {
  color: #2f6c96;
  background: rgba(190, 228, 255, 0.24);
  border-color: rgba(145, 202, 242, 0.42);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="winter"] .dsh-bloom-season-pill {
  color: #cbe7ff;
  background: rgba(168, 218, 255, 0.12);
  border-color: rgba(205, 236, 255, 0.24);
}
/* 标签与输入框、面板边框用同一套季节光：春露青绿、夏日顶边彩光、秋珀从右侧渗入。 */
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="spring"] .dsh-bloom-season-pill {
  color: #1d6a52;
  background: rgba(140, 216, 186, .22);
  border-color: rgba(104, 192, 160, .5);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="spring"] .dsh-bloom-season-pill {
  color: #c4f0df;
  background: rgba(120, 204, 172, .14);
  border-color: rgba(150, 224, 196, .32);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="summer"] .dsh-bloom-season-pill {
  color: #735300;
  background: linear-gradient(90deg, transparent 30%, #ff8f6b 45%, #ffd65a 58%, #6fdc9c 70%, #5cc0ff 82%, transparent 96%) top / 100% 1.5px no-repeat, rgba(255, 220, 124, .24);
  border-color: rgba(232, 190, 88, .5);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="summer"] .dsh-bloom-season-pill {
  color: #ffe9b4;
  background: linear-gradient(90deg, transparent 30%, #ff8f6b 45%, #ffd65a 58%, #6fdc9c 70%, #5cc0ff 82%, transparent 96%) top / 100% 1.5px no-repeat, rgba(255, 220, 124, .12);
  border-color: rgba(255, 228, 156, .3);
}
body:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="autumn"] .dsh-bloom-season-pill {
  color: #81450a;
  background: linear-gradient(270deg, rgba(240, 160, 58, .34), rgba(240, 170, 84, .1) 75%);
  border-color: rgba(228, 152, 66, .55);
}
body[data-ds-dark-theme]:not([data-bloom-frost="off"]) .dsh-bloom-menu[data-bloom-season="autumn"] .dsh-bloom-season-pill {
  color: #ffd9a8;
  background: linear-gradient(270deg, rgba(240, 160, 58, .3), rgba(240, 170, 84, .07) 75%);
  border-color: rgba(246, 184, 108, .36);
}
.dsh-bloom-season-pill__season { display: inline-flex; align-items: center; gap: 4px; }
.dsh-bloom-season-pill__icon { flex: none; display: block; opacity: .9; }
.dsh-bloom-close {
  appearance: none; border: 0; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-tertiary, #999);
  font-size: 13px; line-height: 1; padding: 4px; border-radius: 6px;
}
.dsh-bloom-close:hover { background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 90%); }

/* 分组标题：「主题」「模式」—— 弱化的小标题，把长列表切成两块 */
.dsh-bloom-section {
  padding: 10px 14px 4px;
  font-size: 12px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-section[hidden] { display: none; }

/* 底栏：版本信息与快捷功能区保持单行布局 */
.dsh-bloom-more {
  display: inline-flex; align-items: center; gap: 5px;
  appearance: none; border: 0; background: transparent; cursor: pointer;
  padding: 0;
  font: inherit; font-size: 11px; line-height: 1;
  color: var(--dsw-alias-label-tertiary, #999);
  transition: color .15s ease;
}
.dsh-bloom-more__name { font-weight: 600; color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-more__ver { font-variant-numeric: tabular-nums; }
.dsh-bloom-more:hover, .dsh-bloom-more:hover .dsh-bloom-more__name { color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-more:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 2px;
  border-radius: 4px;
}
.dsh-bloom-more[aria-expanded="true"] .dsh-bloom-more__arrow { transform: rotate(-90deg); }
.dsh-bloom-more__arrow { transition: transform .16s ease; }
.dsh-bloom-more-body[hidden] { display: none; }

.dsh-bloom-menu {
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  /* v0.6.0 patch: 提到 99999，确保 Bloom 下拉菜单覆盖在 DSH 原生顶栏 tabs
     （"对话 / 轨迹"，z-index 更高）之上，不被截断 */
  z-index: 99999;
  /* v0.12.x: 236 → 312。最宽的是「版本与更新」里的 DSH 检查行：
     label 28 + 版本号 63 + 状态 chip 62 + 两个按钮 92 + 5×gap 30 = 275，
     加左右 padding 28 ≈ 303 —— 236px 时 flex 把没有 nowrap 的状态 chip
     压到 min-content（1 字宽），「版本未知」被折成竖排字（owner 2026-09-14
     实拍反馈「下面怎么就变窄了」）。宽度按最宽内容实算留出余量。
     v0.31.0: 312 → 340。色块从 40px 长到 52px 后要装下「字条 + 印点」，
     格子太窄字条会顶到印点上；340px 时每格约 58px，留出右侧 8px 的印点位。 */
  min-width: 340px;
  padding: 0 0 6px;
  border-radius: 12px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,0.08));
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff), transparent 6%);
  backdrop-filter: blur(14px) saturate(1.1);
  -webkit-backdrop-filter: blur(14px) saturate(1.1);
  box-shadow:
    inset 0 1px 0 rgba(var(--bloom-morandi), 0.14),
    var(--bloom-shadow);
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.dsh-bloom-menu > .dsh-bloom-foot {
  position: sticky;
  bottom: 0;
  z-index: 1;
  background: var(--dsw-alias-bg-layer-2, #fff);
  box-shadow: 0 -8px 12px color-mix(in oklch, var(--dsw-alias-bg-layer-2, #fff), transparent 28%);
}
.dsh-bloom-menu[hidden] { display: none; }
/* 菜单入场：从右上角 scale+fade 打开。
 *
 * ⚠️ 重播靠的是 JS 里的 playEnter()（见 switcher.ts）：先摘掉 .is-entering、
 * 读一次 offsetWidth 强制重排、再加回来。只靠 :not([hidden]) 这个选择器不行 ——
 * 同一个元素第二次显示时，animation 已经处于结束态，浏览器不会重播，
 * 表现就是「第一次打开有动画，后面几次都是硬弹出来」。 */
.dsh-bloom-menu { transform-origin: top right; }
/* A single short entrance keeps every option immediately available. */
@keyframes bloom-menu-in {
  from { opacity: 0; transform: translateY(-4px) scale(0.99); }
  to { opacity: 1; transform: none; }
}
.dsh-bloom-menu.is-entering {
  animation: bloom-menu-in 140ms var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}

/* Expanded version details use one short, non-elastic transition. */
.dsh-bloom-more-body {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    grid-template-rows var(--bloom-dur-slow, 180ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1)),
    opacity var(--bloom-dur, 200ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1)),
    transform var(--bloom-dur-slow, 180ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}
.dsh-bloom-more-body > * { min-height: 0; overflow: hidden; }
.dsh-bloom-more-body[data-open="true"] {
  grid-template-rows: 1fr;
  opacity: 1;
  transform: none;
}
/* 首帧之前不能有过渡：否则初始渲染会从 0fr 播一次莫名其妙的展开 */
.dsh-bloom-more-body[data-instant="true"] { transition: none; }

.dsh-bloom-rotation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 7px 14px;
  color: var(--dsw-alias-label-secondary, #555);
}
.dsh-bloom-rotation__select {
  font: inherit;
  color: var(--dsw-alias-label-primary, #222);
  background: var(--dsw-alias-bg-layer-2, #fff);
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.15));
  border-radius: 6px;
  padding: 4px 6px;
  /* 与「动效」开关同宽：两者右对齐，宽度不一致会让左边缘错开 */
  width: 112px;
  box-sizing: border-box;
}
.dsh-bloom-rotation__select:focus-visible {
  outline: 2px solid var(--bloom-accent, #34698c);
  outline-offset: 2px;
}

/* 「动效」开关：与上方「自动换色」的 select 同一套控件语言 ——
   同宽（112px）、同边框、同底色、同圆角、同内高，两者右对齐后
   左右边缘严格对齐，不会看起来错开。选中项用主题色高亮表语义。 */
.dsh-bloom-rotation__label { white-space: nowrap; }
.dsh-bloom-motion-seg {
  display: inline-flex;
  width: 112px;
  height: 27px;                /* 与 select 的实际行高一致，避免上下错位 */
  box-sizing: border-box;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.15));
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-2, #fff);
  overflow: hidden;
}
.dsh-bloom-motion-btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary, inherit);
  font: inherit;
  flex: 1;
  padding: 4px 6px;
  border-radius: 5px;
  cursor: pointer;
  line-height: 1.2;
  white-space: nowrap;
  text-align: center;
  transition: background-color .14s ease, color .14s ease;
}
.dsh-bloom-motion-btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 90%);
}
.dsh-bloom-motion-btn[data-active="true"] {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 86%);
  color: var(--bloom-accent, #6b8f71);
  font-weight: 600;
}
.dsh-bloom-motion-btn:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}
.dsh-bloom-options {
  display: grid;
  /* 5 列 × 3 行：15 套配色正好排满，没有落单的一行（6 列会剩 3 个）。
     格子从 ~43px 长到 ~58px（v0.31.0 跟着 312→340 一起放大），装得下字条与印点。
     变体名与诗句留在 aria-label / title（悬停可见）。 */
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 10px 8px;
  /* 15 个配色一起完整展开，不给列表加内层滚动条 —— 菜单本体已有
     max-height + overflow-y: auto（见上面 slotted 规则），超出视口时
     整个菜单一起滚动，配色区不会单独被切成小窗。 */
  padding: 2px 12px 0;
}
.dsh-bloom-option {
  /* 色块 + 名称：名字直接印在色块下方，不用 hover 也能一眼认出是哪套配色。
     2026-12-05 owner 实看纯色块后：「现在不行」—— 15 个色块光堆着没有任何文字，
     扫视时认不出是哪个，只能一个个 hover 看字幕。 */
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 7px;
  width: 100%;
  flex: none;
  box-sizing: border-box;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary, #999);
  font: inherit;
  cursor: pointer;
}
/* 名称：跟色块一起构成「这是什么配色」的答案。选中时跟着色块一起提亮。 */
.dsh-bloom-option__name {
  font-size: 11px;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--bloom-dur-fast, 120ms) var(--bloom-ease-out, cubic-bezier(0.22,1,0.36,1));
}
/* 英文名更长（Osmanthus、Silver Rose），缩半号才能在格子里显示完整 */
.dsh-bloom-menu[lang="en"] .dsh-bloom-option__name { font-size: 10px; letter-spacing: -.02em; }
.dsh-bloom-option:hover .dsh-bloom-option__name { color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__name {
  color: var(--dsw-alias-label-primary, #222);
  font-weight: 600;
}
/* 漆面印色 + 纸角：这一格回答「这套配色是什么颜色、装上之后在哪读字」。
   印色铺满 —— 它是 15 套之间唯一真正拉开差距的颜色（bg 全是近中性，彩度 0.005–0.01，
   铺满只会让 15 格长得一样）。纸角占右下 52%×46%，露出该配色的底色与文字色。
   三层光代替三层元素：顶 1px 高光、左上打来的柔光、底边内暗边 ——
   这是「色块」和「漆片」的区别，全部是光，不占一个 DOM 节点。 */
.dsh-bloom-option__swatch {
  position: relative;
  width: 100%;
  height: 52px;
  border-radius: 12px;
  overflow: hidden;
  /* 左上 = 浅色档主色，右下 = 深色档主色，135° 对角切。
     两半都取自 accent —— 15 套之间只有这一族颜色真正拉开差距（bg 全是近中性）。
     拼在一起回答「这套配色在浅色和深色下分别是什么颜色」，这才是明暗双配色主题该给的信息。 */
  background-color: var(--bloom-ink, #6b8f71);
  background-image:
    radial-gradient(124% 132% at 16% 0%, color-mix(in oklch, var(--bloom-ink, #6b8f71) 72%, white) 0%, transparent 58%),
    linear-gradient(135deg, transparent 0 50%, var(--bloom-ink-d, #6b8f71) 50% 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink, #6b8f71) 58%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink, #6b8f71) 74%, black);
  transition:
    transform var(--bloom-dur, 200ms) var(--bloom-ease-spring, cubic-bezier(0.22, 1.08, 0.36, 1)),
    box-shadow var(--bloom-dur-fast, 120ms) var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}
/* 深色宿主上**主色必须是深色档**：accentL（亮度 50–55%）压在深面板上只有 2.7–2.9:1，
   过不了 1.4.11。所以深色下铺底的一半换成 accentD，对角那一半换成 accentL ——
   两半还是同一对颜色，只是谁当底跟着面板走。 */
body[data-ds-dark-theme] .dsh-bloom-option__swatch {
  background-color: var(--bloom-ink-d, #6b8f71);
  background-image:
    radial-gradient(124% 132% at 16% 0%, color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 70%, white) 0%, transparent 58%),
    linear-gradient(135deg, transparent 0 50%, var(--bloom-ink, #6b8f71) 50% 100%);
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 55%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 78%, black);
}

/* ── 借自 obsidian-prism 的两件光学效果 ──────────────────────────
   两条都只用「padding:1px + mask-composite: exclude」把渐变裁成 1px 边框，
   圆角天然跟着 border-radius 走，不需要额外元素。 */

/* ① 鼠标跟随的棱镜光斑（.ag-prism-rim）：以指针为圆心的径向渐变打在边框上，
   核是提亮的一小点，向外褪成该配色的印色。指针坐标由 switcher.ts 写进
   --bloom-px / --bloom-py；没写过时落在 -99px，等于不可见。 */
.dsh-bloom-option__swatch::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 2;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: 0;
  background: radial-gradient(
    48px circle at var(--bloom-px, -99px) var(--bloom-py, -99px),
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 55%, white) 0%,
    var(--bloom-ink, #6b8f71) 40%,
    transparent 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 180ms var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}
.dsh-bloom-option:hover .dsh-bloom-option__swatch::before { opacity: 1; }

/* ② 选中态的 1px 丝绸流光（.st-chat-unified-vessel::after）：一段锥形渐变沿边缘
   缓慢单向游走，7.5s 一圈。prism 原文写着「绝非 RGB 跑马灯」—— 慢、单向、只亮
   一小段弧，所以是丝绸不是霓虹。--bloom-halo-angle 要靠 @property 注册才能插值，
   不支持时渐变停在 0deg，流光退化成一道静止的弧，不影响可读性。 */
.dsh-bloom-option__swatch::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  opacity: 0;
  background: conic-gradient(
    from var(--bloom-halo-angle, 0deg),
    transparent 0deg,
    transparent 188deg,
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 82%, transparent) 262deg,
    color-mix(in oklch, var(--bloom-ink, #6b8f71) 40%, transparent) 322deg,
    transparent 360deg
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 320ms var(--bloom-ease-out, cubic-bezier(0.22, 1, 0.36, 1));
  animation: dsh-bloom-halo-drift 7.5s linear infinite;
  animation-play-state: paused;
}
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch::after {
  opacity: 1;
  animation-play-state: running;
}
/* 减动效：流光停在起始角，只留一道静止的弧 —— 选中态仍要读得出来，
   但不该有人因为一道转圈的边框头晕。 */
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-option__swatch::after { animation: none; }
  .dsh-bloom-option:hover .dsh-bloom-option__swatch { transform: none; }
}
/* 共用配色字幕：网格下方一行「名字 · 诗」，hover/focus 某个色块时更新。
   2026-11-21（owner「横版色块浮动上去是不是应该有这个颜色的描述」）：
   原先是色块内浮层，但 40px 格子放不下名字，文字缩成 "Tan…"；
   这行字幕位置恒定、宽度=面板内宽，永不被 overflow-y:auto 裁切。 */
.dsh-bloom-caption {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-height: 20px;
  margin: 8px 12px 2px;
  padding: 6px 10px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 48%, transparent);
  border: 1px solid color-mix(in oklch, var(--bloom-accent, #6b8f71) 18%, transparent);
  box-shadow: inset 2px 0 0 var(--bloom-accent, #6b8f71);
  color: var(--dsw-alias-label-primary, #222);
  font-size: 11px;
  line-height: 1.4;
  overflow: hidden;
}
.dsh-bloom-caption__name { font-weight: 600; white-space: nowrap; }
.dsh-bloom-caption__poem { color: var(--dsw-alias-label-secondary, #777); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dsh-bloom-caption:empty { display: none; }
/* 悬停：整格抬起 2px，纸角往左上探出一点 —— 弹簧曲线（prism 的 .ag-spring-ease，
   0.22 / 1.08 / 0.36 会冲过 1 再回落，比 ease-out 有肉感）。
   不做整格 scale：15 格的网格里缩放会让相邻格跟着抖。 */
.dsh-bloom-option:hover .dsh-bloom-option__swatch { transform: translateY(-2px); }
/* 键盘焦点：印色内描边，压在纸面的留白里。
   这里只覆盖 outline-offset —— 全局 :focus-visible 的 outline 颜色带 !important
   （见 component.ts），颜色得走 --dsw-focus-ring-color 这条通道；
   forced-colors 下 html :focus-visible 的 Highlight !important 仍然赢，
   鼠标点击则被 input-modality=pointer 那条压成透明。 */
.dsh-bloom-option:focus-visible {
  --dsw-focus-ring-color: var(--bloom-ink, #6b8f71);
  outline-offset: -4px;
}
body[data-ds-dark-theme] .dsh-bloom-option:focus-visible {
  --dsw-focus-ring-color: var(--bloom-ink-d, #6b8f71);
}
/* 选中态：双环 —— 2px 面板色缝 + 2px 印色环。
   为什么不用右下角 ✓ 徽点：右下角已经站着印点（发送键），徽点压上去必然重叠。
   macOS / Figma / Linear 的色板也都是 ring-only。缝用面板色（--dsw-alias-bg-layer-1），
   环用该配色自己的印色 —— 「哪一格被选中」和「选中的是什么颜色」一眼都读得出。 */
.dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch {
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink, #6b8f71) 58%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink, #6b8f71) 74%, black),
    0 0 0 2px var(--dsw-alias-bg-layer-1, #fff),
    0 0 0 4px var(--bloom-ink, #6b8f71);
}
body[data-ds-dark-theme] .dsh-bloom-option[data-active="true"] .dsh-bloom-option__swatch {
  box-shadow:
    inset 0 1px 0 color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 55%, white),
    inset 0 -12px 20px -13px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 60%, black),
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-ink-d, #6b8f71) 78%, black),
    0 0 0 2px var(--dsw-alias-bg-layer-1, #1c1c1e),
    0 0 0 4px var(--bloom-ink-d, #6b8f71);
}
/* 「新」标记：本版新上的配色 —— 纸面右上角一个小圆点（文字太重，不占地方） */
.dsh-bloom-option__new {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--bloom-accent, #6b8f71);
  box-shadow: 0 0 0 1.5px color-mix(in oklch, var(--dsw-alias-bg-layer-1, #fff) 70%, transparent);
}

/* v0.5.0：氛围区（壁纸 / 玻璃 toggle / 主题包控件）已移除，菜单只保留变体列表。 */

/* 版本 / 更新指示（菜单底部）：一眼看到当前版本，有新版亮「↑ vX」 chip */
/* 外观切换（浅色/深色/跟随）——分段控件，跟变体列表用同一条分隔线语言 */
/* 模式分段控件：等宽三格，外面一圈细框（设计图的样子）。
   这里不再自带分隔线和标题 —— 标题由 .dsh-bloom-section 提供。 */
.dsh-bloom-appearance {
  padding: 0 14px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary, #777);
}
.dsh-bloom-appearance[hidden] { display: none; }

/* 质感提示：系统把透明效果降级时，说明「保留了你的选择」。 */
.dsh-bloom-hint { margin: 7px 2px 2px; font-size: 11px; line-height: 1.55; color: var(--dsw-alias-label-tertiary, #999); }
.dsh-bloom-hint[hidden] { display: none; }
.dsh-bloom-appearance__seg {
  display: flex;
  box-sizing: border-box;      /* 内边距算进宽度，右缘才和色板、字幕对齐 */
  width: 100%;                 /* 撑满面板宽度，里面三个按钮才能真正三等分
                                  （inline-flex 时宽度被内容决定，"跟随系统"四个字
                                  把那格撑到别人的两倍） */
  /* 整条用一层浅底当容器，不描边；选中项靠更实的底色浮起来 —— 
     线框 + 格间竖线在小尺寸下线太多，显得脏 */
  padding: 3px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
}
.dsh-bloom-appearance__btn {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  flex: 1;                     /* 三等分 */
  padding: 0;
  cursor: pointer;
  line-height: 0;              /* 图标没有文字行高 */
  white-space: nowrap;
  text-align: center;
  transition: background-color .14s ease, color .14s ease;
  /* 图标按钮的点击区：视觉是 16px 图标，但可点区域要够大（桌面指针 28px 起） */
  min-height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dsh-bloom-appearance__btn[hidden] { display: none; }
.dsh-bloom-appearance__btn { border-radius: 7px; }
/* 模式图标：与面板里的 chevron 同一种描边语言（1.4 线宽、currentColor）。
   16px 视口，实际渲染 15px —— 三个图标一排，视觉重量和上方的色点一致。 */
.dsh-bloom-appearance__icon {
  width: 15px;
  height: 15px;
  display: block;
  color: var(--dsw-alias-label-tertiary, #999);
  transition: color .14s ease;
}
.dsh-bloom-appearance__btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 92%);
}
.dsh-bloom-appearance__btn:hover .dsh-bloom-appearance__icon {
  color: var(--dsw-alias-label-secondary, #777);
}
/* 选中态用主题强调色，和上方变体的选中打勾是同一套视觉权重 */
.dsh-bloom-appearance__btn[data-active="true"] {
  background: var(--dsw-alias-bg-layer-1, #fff);
  color: var(--bloom-accent, #6b8f71);
  font-weight: 600;
  box-shadow:
    inset 0 0 0 1px color-mix(in oklch, var(--bloom-accent, #6b8f71) 30%, transparent),
    0 1px 3px -1px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 70%);
}
.dsh-bloom-appearance__btn[data-active="true"] .dsh-bloom-appearance__icon {
  color: var(--bloom-accent, #6b8f71);
}
.dsh-bloom-appearance__btn:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: -2px;
}

/* 氛围分段：深浅各一行，只显示与宿主当前深浅一致的那行 */
body[data-ds-dark-theme] .dsh-bloom-ambience[data-scheme="light"],
body:not([data-ds-dark-theme]) .dsh-bloom-ambience[data-scheme="dark"] { display: none; }
.dsh-bloom-ambience {
  display: flex;
  width: 100%;
  padding: 3px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  gap: 2px;
  margin-top: 6px;
  box-sizing: border-box;
}

/* 快捷面板里的季节边框：与设置页是同一个选项。 */
.dsh-bloom-season-choice__row { padding: 0 14px; }
.dsh-bloom-ambience-choice, .dsh-bloom-clock-choice, .dsh-bloom-festival-choice__row { padding: 0 14px; }
.dsh-bloom-festival-select { width: 156px; }
.dsh-bloom-festival-choice__row .dsh-bloom-festival-select { width: 100%; }
.dsh-bloom-note { margin: 5px 14px 0; font-size: 11px; line-height: 1.45; color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-note[hidden] { display: none; }
.dsh-bloom-row .dsh-bloom-note { margin: 0; flex-basis: 100%; text-align: right; }
.dsh-bloom-group__body > .dsh-bloom-note { margin: 0; padding: 11px 14px; }
body[data-ds-dark-theme] .dsh-bloom-ambience-choice[data-scheme="light"] { display: none; }
body:not([data-ds-dark-theme]) .dsh-bloom-ambience-choice[data-scheme="dark"] { display: none; }
.dsh-bloom-season-choice__label { font-size: 11px; line-height: 1; color: var(--dsw-alias-label-secondary, #777); }
.dsh-bloom-menu[lang="en"] .dsh-bloom-season-choice__label { font-size: 10px; letter-spacing: -.02em; }
.dsh-bloom-appearance__btn[data-active="true"] .dsh-bloom-season-choice__label { color: var(--bloom-accent, #6b8f71); }
/* 「关闭玻璃」时背景和四季微景都不画，选项换成一句说明。 */
body[data-bloom-glass="solid"] :is(.dsh-bloom-season-choice, .dsh-bloom-festival-choice, .dsh-bloom-ambience-choice, .dsh-bloom-row[data-glass-row]) { display: none; }

/* ── DSH 升级检查区块（紧贴 Bloom 版本行下方）── */
/* 展开区分三组：本版更新 / DSH 版本 / 工具，组间 12px 留白加一条细线。
   DSH 已是最新时只有一行；有新版才出现「最新」行和填入按钮。
   版本区：两行封顶（当前+按钮 / 最新），按钮收进第一行右侧。
   原来是三行——版本、最新、两个大按钮各占一行，菜单被撑得很长（owner 反馈"太拥挤"）。 */
.dsh-bloom-dsh-spacer { flex: 1; }
/* 只压淡文字，不压状态 chip，保住它的对比度 */
.dsh-bloom-dsh-row--latest > :is(.dsh-bloom-dsh-label, .dsh-bloom-dsh-ver) { opacity: .72; }
.dsh-bloom-dsh-update {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 14px;
  padding: 9px 12px;
  border-radius: 9px;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary, #999);
}
/* 状态并到第一行后，「最新」行没有新信息，收起。 */
.dsh-bloom-dsh-row--latest:not(:has([data-dsh-state])) { display: none; }
/* 状态并到第一行时不再套底色，紧挨着刷新，读作一句「✓ 已是最新 ↻」。 */
.dsh-bloom-dsh-update .dsh-bloom-dsh-spacer + .dsh-bloom-dsh-state[data-state] { padding: 0; background: none; font-size: 11px; }
/* 两枚等宽小格，和上方分段条、色板同一套圆角与底色。 */
.dsh-bloom-tools {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  margin: 6px 14px 12px;
}
.dsh-bloom-tool {
  box-sizing: border-box; min-width: 0; min-height: 50px; margin: 0; padding: 8px 4px 7px;
  width: auto;
  display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 7px;
  appearance: none; border: 0; border-radius: 9px; cursor: pointer;
  background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 94%);
  color: var(--dsw-alias-label-secondary, #777);
  font: inherit; font-size: 11px; line-height: 1.2; text-align: center; text-decoration: none;
  transition: background-color .14s ease, color .14s ease;
}
.dsh-bloom-tool:hover { background: color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 87%); color: var(--dsw-alias-label-primary, #222); }
.dsh-bloom-tool:focus-visible, .dsh-bloom-tool:has(:focus-visible) { outline: 2px solid var(--bloom-accent, #6b8f71); outline-offset: -2px; }
.dsh-bloom-tool .dsh-bloom-foot__icon { width: 16px; height: 16px; }
.dsh-bloom-tool .dsh-bloom-telemetry__box-ui { margin: 2px 0; }
.dsh-bloom-dsh-row {
  display: flex;
  align-items: center;
  gap: 6px;
  font-variant-numeric: tabular-nums;
}
.dsh-bloom-dsh-label {
  flex: 0 0 28px;
  color: var(--dsw-alias-label-tertiary, #999);
}
.dsh-bloom-dsh-ver {
  font-weight: 500;
  color: var(--dsw-alias-label-secondary, #555);
  font-family: ui-monospace, SFMono-Regular, 'Menlo', monospace;
  font-size: 10.5px;
  white-space: nowrap;
}
/* 状态 chip：绝不允许折行 —— 折行后 flex-shrink 会把它压到 1 字宽，
   「版本未知」变成竖排字。推右交给 .dsh-bloom-dsh-spacer（flex:1），
   不再用 margin-left:auto，两份「吃光自由空间」会互相抵消语义。 */
.dsh-bloom-dsh-state {
  /* 放在「最新」那一行：和两个按钮同行时只剩一个字宽，「已是最新」读不全。
     报错原文可能很长，超出整行才省略，全文在 title。 */
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dsw-alias-label-tertiary, #999), transparent 88%);
  color: var(--dsw-alias-label-secondary, #666);
}
/* 没有状态时（检查中）chip 只剩背景，截图里是「DSH —」后面一条灰短线 */
.dsh-bloom-dsh-state:empty { display: none; }
.dsh-bloom-dsh-state[data-state="update"] {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a), transparent 78%);
  color: var(--bloom-accent, #c47b4a);
  font-weight: 600;
}
/* 状态 chip 的绿/红必须明暗分档 —— oklch(60%) 是「中间亮度」，两头都不够:
   亮底上实测 ≈2.9:1、暗底上 ≈3.4:1，10px 字号更需要对比度。
   亮色压暗到 45%/48%，暗色提亮到 78%/72%，两档都过 AA。 */
.dsh-bloom-dsh-state[data-state="latest"] {
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 88%);
  color: oklch(45% 0.13 150);
}
.dsh-bloom-dsh-state[data-state="managed"],
.dsh-bloom-dsh-state[data-state="ahead"] {
  background: color-mix(in oklch, var(--dsw-alias-brand-primary, #4a90e2), transparent 88%);
  color: var(--dsw-alias-brand-primary, #4a90e2);
}
.dsh-bloom-dsh-state[data-state="err"] {
  background: color-mix(in oklch, oklch(48% 0.17 28), transparent 88%);
  color: oklch(48% 0.17 28);
}
/* 宿主形态标签（桌面端 / Web）：与状态 chip 同风格，但用中性色 ——
   它不是「有更新」那种状态提示，只是告诉用户自己装的是哪一版宿主。
   对比度同状态 chip 的明暗分档：亮色 45%、暗色 78%，都过 AA。 */
.dsh-bloom-dsh-platform {
  flex: none;
  white-space: nowrap;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: 999px;
  background: color-mix(in oklch, oklch(45% 0.06 250), transparent 88%);
  color: oklch(45% 0.06 250);
}
.dsh-bloom-dsh-platform[data-platform="desktop"] {
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 88%);
  color: oklch(45% 0.13 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-platform {
  background: color-mix(in oklch, oklch(78% 0.05 250), transparent 88%);
  color: oklch(78% 0.05 250);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-platform[data-platform="desktop"] {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-state[data-state="latest"] {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-state[data-state="err"] {
  background: color-mix(in oklch, oklch(72% 0.16 28), transparent 88%);
  color: oklch(72% 0.16 28);
}
.dsh-bloom-dsh-actions {
  display: flex;
  gap: 4px;
  margin-top: 4px;
}
/* 菜单 min-width 312px 时 actions 区实际可用 ≈ 284px。两个按钮原本都 flex:1
   平分,而「复制升级命令」6 字 × 10.5px + 左右 padding 装不下就折成两行,
   加上 line-height:1 两行字直接贴在一起。修法三件套:
     · 文案缩到「复制命令」(完整说明进 title)
     · white-space: nowrap 兜底 —— 以后换文案/换字号也不会再折行
     · 宽度按内容分配:次要按钮取内容宽,主按钮吃掉剩余空间 */
.dsh-bloom-dsh-btn {
  flex: 0 0 auto;
  white-space: nowrap;
  padding: 4px 8px;
  font: 600 10.5px/1 -apple-system, sans-serif;
  border-radius: 6px;
  border: 1px solid var(--bloom-hairline, rgba(0,0,0,.08));
  background: transparent;
  color: var(--dsw-alias-label-secondary, #666);
  cursor: pointer;
  transition: background .15s var(--bloom-ease), color .15s var(--bloom-ease), border-color .15s var(--bloom-ease);
}
/* 重新检查是次要操作，不描边，免得和版本号抢。 */
.dsh-bloom-dsh-btn[data-act="refresh"] { border-color: transparent; padding-inline: 6px; margin-right: -6px; font-weight: 500; }
.dsh-bloom-dsh-btn[data-act="refresh"]:has(+ .dsh-bloom-dsh-btn--primary:not([hidden])) { margin-right: 0; }
.dsh-bloom-dsh-btn:hover {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a) 14%, transparent);
  border-color: color-mix(in oklch, var(--bloom-accent, #c47b4a) 40%, transparent);
  color: var(--dsw-alias-label-primary, #222);
}
/* 主操作按钮改实心 —— 原本是 accent 22% 底 + accent 文字,同色系互叠只有
   4.09:1(10.5px 字)。实心 accent 底 + 反色文字实测 ≈7:1,而且 PALETTE 的
   accent×bg 组合本来就由 ui-craft 守着 ≥4.5,这条路天然达标。
   它也确实是主操作,视觉上该比「↻ 检查」重。 */
.dsh-bloom-dsh-btn--primary {
  flex: 1 1 auto;
  background: var(--bloom-accent, #c47b4a);
  border-color: var(--bloom-accent, #c47b4a);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
.dsh-bloom-dsh-btn--primary:hover {
  background: color-mix(in oklch, var(--bloom-accent, #c47b4a), black 10%);
  color: var(--dsw-alias-label-primary-foreground, #fff);
}
/* 复制成功/失败的就地反馈态。点击的是按钮,反馈就出现在按钮上 ——
   原先只在下方另起一行 10px 小字,而点击时视线在按钮上,极易整个错过。 */
.dsh-bloom-dsh-btn.is-done {
  background: oklch(45% 0.13 150);
  border-color: oklch(45% 0.13 150);
  color: #fff;
}
.dsh-bloom-dsh-btn.is-fail {
  background: oklch(45% 0.16 25);
  border-color: oklch(45% 0.16 25);
  color: #fff;
}
body[data-ds-dark-theme] .dsh-bloom-dsh-btn.is-done {
  background: oklch(72% 0.14 150);
  border-color: oklch(72% 0.14 150);
  color: oklch(18% 0.02 150);
}
body[data-ds-dark-theme] .dsh-bloom-dsh-btn.is-fail {
  background: oklch(72% 0.16 25);
  border-color: oklch(72% 0.16 25);
  color: oklch(18% 0.02 25);
}
/* 按压反馈 —— 之前点下去毫无变化,连「点到了」都要靠猜 */
.dsh-bloom-dsh-btn:active { transform: scale(0.97); }
.dsh-bloom-dsh-btn:disabled { opacity: 0.6; cursor: default; }
/* 主按钮按内容宽度，不再吃满剩余空间：查到版本前它是禁用的，
   原来却是一大块实心 accent，比真正有用的信息还抢眼。禁用时退回描边样式。 */
.dsh-bloom-dsh-btn--primary { flex: 0 0 auto; }
.dsh-bloom-dsh-btn--primary:disabled {
  background: transparent;
  border-color: var(--bloom-hairline, rgba(0,0,0,.08));
  color: var(--dsw-alias-label-tertiary, #999);
}

/* hint 的绿必须明暗分档:oklch(60%) 是「中间亮度」,实测在暗色菜单底上只有
   3.3:1(而且是 10px 字)。这与 state chip 那次是同一个硬编码色值,当时漏了这处。 */
.dsh-bloom-dsh-hint {
  margin-top: 4px;
  padding: 4px 6px;
  border-radius: 5px;
  background: color-mix(in oklch, oklch(45% 0.13 150), transparent 90%);
  color: oklch(45% 0.13 150);
  font-size: 10px;
  text-align: center;
}
body[data-ds-dark-theme] .dsh-bloom-dsh-hint {
  background: color-mix(in oklch, oklch(78% 0.14 150), transparent 88%);
  color: oklch(78% 0.14 150);
}

.dsh-bloom-foot {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 2px;
  padding: 7px 14px 9px;
  font-size: 11px;
  box-shadow: 0 -6px 10px -8px color-mix(in oklch, var(--bloom-accent, #6b8f71), transparent 82%);
}
.dsh-bloom-foot__link {
  color: var(--dsw-alias-label-secondary, #777);
  text-decoration: none;
  transition: color .15s ease;
  border: 0;
  padding: 0;
  background: none;
  font: inherit;
  cursor: pointer;
}
.dsh-bloom-foot__link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  line-height: 1;
}
.dsh-bloom-foot__icon {
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
  opacity: .78;
}
.dsh-bloom-foot__link:hover { color: var(--bloom-accent, #6b8f71); }
.dsh-bloom-foot__link:hover .dsh-bloom-foot__icon { opacity: 1; }
.dsh-bloom-foot__link:focus-visible {
  outline: 2px solid var(--bloom-accent, #6b8f71);
  outline-offset: 2px;
  border-radius: 4px;
}
/* 底栏一行装「版本入口 + 两个快链」，任何语言都不许折行（英文原文案曾把投票挤成两行） */
.dsh-bloom-foot__links { display: inline-flex; align-items: center; flex-wrap: wrap; gap: 4px 12px; min-width: 0; }
.dsh-bloom-more { white-space: nowrap; }
.dsh-bloom-foot__link { min-height: 28px; white-space: nowrap; }
@media (prefers-reduced-motion: reduce) {
  .dsh-bloom-trigger, .dsh-bloom-chevron, .dsh-bloom-option { transition: none !important; }
  /* 设计约束④：减弱动效时一律瞬间到位，不留任何位移/回弹 */
  .dsh-bloom-menu.is-entering { animation: none; }
  .dsh-bloom-menu.is-entering .dsh-bloom-option,
  .dsh-bloom-menu.is-entering .dsh-bloom-section,
  .dsh-bloom-menu.is-entering .dsh-bloom-appearance { animation: none; }
  .dsh-bloom-more-body { transition: none; transform: none; }
}

/* 窄屏降级：DSH 顶栏在 < 900px 时空间紧张，隐藏中文名只留色点+chevron，
   避免挤压 Session log 等原生控件。色点本身 12px 渐变辨识度足够。 */
@media (max-width: 900px) {
  .dsh-bloom-trigger__name { display: none; }
  .dsh-bloom-trigger { padding: 0 7px; gap: 4px; }
}
/* 设置入口提示行 —— 细节行迁去设置后，下拉里留一行指路 */
.dsh-bloom-settings-hint {
  margin: 10px 14px 14px;
  font-size: 11px;
  line-height: 1.45;
  color: var(--dsw-alias-label-secondary, #888);
}

/* 看版本信息时先收起这句指路，把高度让给正文。 */
.dsh-bloom-menu:has(.dsh-bloom-more-body[data-open="true"]) > .dsh-bloom-settings-hint { visibility: hidden; height: 0; margin-block: 0 6px; overflow: hidden; }

/* 设置 › Bloom 外观 内容容器 */
.dsh-bloom-detail {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  max-width: 600px;
}
.dsh-bloom-detail .dsh-bloom-more-body { grid-template-rows: 1fr; }
.dsh-bloom-detail .dsh-bloom-more { display: none; }
.dsh-bloom-detail .dsh-bloom-foot { border-top: 1px solid var(--dsw-alias-hairline, rgba(0,0,0,.08)); margin-top: 8px; padding: 8px 14px 2px; }

/* 设置左导航的 Bloom 图标 —— 之前这个槽位只渲染了一个空 span（全仓没有对应
   CSS 规则），所以 owner 看到的是「设置页左边没有图标」。这里补上五瓣花的形状
   与颜色：跟随导航文字色 currentColor，激活时再借 --bloom-accent 提亮。 */
.dsh-bloom-settings-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  color: var(--dsw-alias-label-secondary, #6b7280);
}
.dsh-bloom-settings-icon__svg { display: block; width: 100%; height: 100%; }
` + settingsCSS() + seasonSceneCSS() + festoonCSS();

  // src/glass.ts
  var KEY2 = `${STORAGE_KEY}-glass-mode`;
  var GLASS_MODES = ["frosted", "matte", "liquid", "off"];
  var cached;
  var needsMigration = false;
  function normalizeGlassMode(value) {
    switch (value) {
      case "frosted":
      case "matte":
      case "liquid":
      case "off":
        return value;
      case "glass":
        return "liquid";
      case "soft":
        return "matte";
      case "solid":
        return "frosted";
      default:
        return "auto";
    }
  }
  function readGlassMode() {
    if (cached !== void 0) return cached;
    let value = null;
    try {
      value = localStorage.getItem(KEY2);
    } catch {
    }
    cached = normalizeGlassMode(value);
    needsMigration = value === "glass" || value === "soft" || value === "solid";
    return cached;
  }
  function writeGlassMode(mode) {
    cached = normalizeGlassMode(mode);
    needsMigration = false;
    try {
      localStorage.setItem(KEY2, cached);
    } catch {
    }
    applyGlassMode();
  }
  function applyGlassMode() {
    const mode = readGlassMode();
    if (mode === "auto") {
      document.body.removeAttribute("data-bloom-glass");
    } else {
      document.body.setAttribute("data-bloom-glass", mode === "off" ? "solid" : mode);
    }
  }
  function matchesMedia(query) {
    try {
      return window.matchMedia(query).matches;
    } catch {
      return false;
    }
  }
  function effectiveGlassMode() {
    if (matchesMedia("(forced-colors: active)") || matchesMedia("(prefers-contrast: more)")) return "solid";
    const mode = readGlassMode();
    if (mode === "off") return "solid";
    if (mode !== "auto") return mode;
    if (systemPrefersReducedTransparency()) return "solid";
    return "liquid";
  }
  function isGlassOff() {
    return document.body?.dataset.bloomGlass === "solid" || matchesMedia("(forced-colors: active)") || matchesMedia("(prefers-contrast: more)");
  }
  function systemPrefersReducedTransparency() {
    return matchesMedia("(prefers-reduced-transparency: reduce)");
  }
  function initGlassMode() {
    const mode = readGlassMode();
    if (needsMigration) {
      try {
        localStorage.setItem(KEY2, mode);
        needsMigration = false;
      } catch {
      }
    }
    applyGlassMode();
    let mq = null;
    try {
      mq = window.matchMedia("(prefers-reduced-transparency: reduce)");
    } catch {
    }
    if (!mq) return () => {
    };
    const onChange = () => {
      if (readGlassMode() === "auto") applyGlassMode();
    };
    mq.addEventListener("change", onChange);
    return () => mq?.removeEventListener("change", onChange);
  }

  // src/ambience.ts
  var AMBIENCE_PRESETS = {
    dark: ["galaxy", "matrix", "fireworks", "off", "corner", "diagonal"],
    light: ["stream", "wash", "clear", "off"]
  };
  var VISIBLE_AMBIENCE_PRESETS = {
    dark: ["galaxy", "matrix", "fireworks", "off"],
    light: ["stream", "wash", "clear", "off"]
  };
  var DEFAULTS = { dark: "galaxy", light: "stream" };
  var SCHEMES = ["dark", "light"];
  var memory = {};
  var AMBIENCE_ATTRS = {
    dark: "data-bloom-ambience-dark",
    light: "data-bloom-ambience-light"
  };
  var storageKey = (scheme) => `${STORAGE_KEY}-ambience-${scheme}`;
  function isPreset(scheme, value) {
    return value !== null && AMBIENCE_PRESETS[scheme].includes(value);
  }
  function readAmbience(scheme) {
    let saved = null;
    let readable = true;
    try {
      saved = localStorage.getItem(storageKey(scheme));
    } catch {
      readable = false;
    }
    const cached2 = memory[scheme];
    if (cached2?.pending && cached2.baseline !== void 0 && cached2.baseline === saved) return cached2.value;
    if (!readable && cached2?.value) return cached2.value;
    const value = isPreset(scheme, saved) ? saved : DEFAULTS[scheme];
    memory[scheme] = { value, pending: false, baseline: void 0 };
    return value;
  }
  function apply(scheme, preset) {
    document.body?.setAttribute(AMBIENCE_ATTRS[scheme], preset);
  }
  function writeAmbience(scheme, preset) {
    if (!isPreset(scheme, preset)) return false;
    let baseline;
    try {
      baseline = localStorage.getItem(storageKey(scheme));
    } catch {
    }
    try {
      localStorage.setItem(storageKey(scheme), preset);
      memory[scheme] = { value: preset, pending: false, baseline: void 0 };
    } catch {
      memory[scheme] = { value: preset, pending: true, baseline };
    }
    apply(scheme, preset);
    return true;
  }
  function initAmbience() {
    for (const scheme of SCHEMES) apply(scheme, readAmbience(scheme));
  }
  var AMBIENCE_LABELS = {
    dark: [["galaxy", "星空"], ["matrix", "代码"], ["fireworks", "烟花"], ["off", "关"]],
    light: [["stream", "流光"], ["wash", "水彩"], ["clear", "纯净"], ["off", "关"]]
  };
  function ambienceChoiceButtons(scheme, btnCls, labelCls) {
    const cur = readAmbience(scheme);
    return AMBIENCE_LABELS[scheme].map(([id, zh]) => {
      const on = cur === id;
      const label = tr(zh);
      return `<button type="button" class="${btnCls}" data-ambience-scheme="${scheme}" data-ambience="${id}" role="radio" aria-checked="${on}" data-active="${on}" title="${label}"><span class="${labelCls}">${label}</span></button>`;
    }).join("");
  }
  function syncAmbienceChoiceButtons(root = document) {
    for (const scheme of SCHEMES) {
      const cur = readAmbience(scheme);
      for (const btn of Array.from(root.querySelectorAll(`[data-ambience-scheme="${scheme}"][data-ambience]`))) {
        const on = btn.dataset.ambience === cur;
        btn.dataset.active = String(on);
        btn.setAttribute("aria-checked", String(on));
      }
    }
  }

  // src/diagnostics.ts
  function safeBodyDataset(body) {
    const allowed = {
      bloomVariant: VARIANTS,
      bloomGlass: ["frosted", "matte", "liquid", "solid"],
      bloomAmbienceLight: AMBIENCE_PRESETS.light,
      bloomAmbienceDark: AMBIENCE_PRESETS.dark,
      bloomTyping: ["true", "false"]
    };
    const result = {};
    for (const [key, values] of Object.entries(allowed)) {
      const value = body?.dataset[key];
      if (value !== void 0 && values.includes(value)) result[key] = value;
    }
    return result;
  }
  function safeColor(value) {
    const trimmed = value.trim();
    if (!trimmed || /[\\"'?]/.test(trimmed) || /url|image-set|var\s*\(/i.test(trimmed)) return "";
    return typeof CSS !== "undefined" && CSS.supports("color", trimmed) ? trimmed : "";
  }
  function safeBackgroundImage(value) {
    const trimmed = value.trim();
    if (!trimmed || trimmed === "none") return trimmed;
    if (/[\\"'?]/.test(trimmed) || /url|image-set|var\s*\(/i.test(trimmed)) return "[redacted]";
    if (!/^(?:repeating-)?(?:linear|radial|conic)-gradient\(/i.test(trimmed)) return "[redacted]";
    return typeof CSS !== "undefined" && CSS.supports("background-image", trimmed) ? trimmed : "[redacted]";
  }
  function sampleElement(selector, props) {
    if (typeof document === "undefined") return null;
    try {
      const el = document.querySelector(selector);
      if (!el) return { found: false, selector };
      const cs = window.getComputedStyle(el);
      const sampled = { found: true, selector };
      for (const p of props) {
        const value = cs.getPropertyValue(p);
        sampled[p] = p.includes("color") ? safeColor(value) : value;
      }
      return sampled;
    } catch {
      return null;
    }
  }
  function collectDiagnostics() {
    const isDark = currentIsDark();
    const variant = readVariant();
    const body = typeof document !== "undefined" ? document.body : null;
    const bodyStyles = body && typeof window !== "undefined" ? window.getComputedStyle(body) : null;
    const sidebarAudit = sampleElement(
      '[role="treeitem"], div[class*="_workspace"] div[class*="_item"], div[class*="_sidebarCol"] div[class*="_groupSection"]',
      ["height", "min-height", "line-height", "padding", "margin", "margin-top", "display"]
    );
    const headerAudit = sampleElement(
      'header[class*="_header"], div[class*="_header"]',
      ["height", "background-color", "overflow", "contain"]
    );
    const pluginsAudit = sampleElement(
      'div[class*="_plugin"], div[class*="_tabs"]',
      ["background-color", "color"]
    );
    const tokens = {};
    if (bodyStyles) {
      for (const key of ["--bloom-accent", "--bloom-morandi", "--dsw-alias-bg-layer-1", "--dsw-alias-label-primary"]) {
        const val = safeColor(bodyStyles.getPropertyValue(key));
        if (val) tokens[key] = val;
      }
    }
    return {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      bloom: {
        version: PLUGIN_VERSION,
        variant,
        appearance: isDark ? "dark" : "light",
        glassMode: readGlassMode(),
        ambience: { dark: readAmbience("dark"), light: readAmbience("light") },
        rotationMinutes: readRotationMinutes(),
        bodyDataset: safeBodyDataset(body),
        slots: {
          switcherAnchorMounted: typeof document !== "undefined" && !!document.querySelector('.dsh-bloom-slot[data-bloom-slot="switcher"]'),
          overlayMounted: typeof document !== "undefined" && !!document.querySelector('.dsh-bloom-overlay[data-bloom-slot="decorations"]')
        }
      },
      host: {
        platform: typeof navigator !== "undefined" ? navigator.platform : "unknown",
        userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
        devicePixelRatio: typeof window !== "undefined" ? window.devicePixelRatio : 1,
        viewport: typeof window !== "undefined" ? { width: window.innerWidth, height: window.innerHeight } : null,
        language: typeof navigator !== "undefined" ? navigator.language : "unknown"
      },
      domAudit: {
        sidebar: sidebarAudit,
        header: headerAudit,
        plugins: pluginsAudit,
        body: bodyStyles ? {
          backgroundColor: safeColor(bodyStyles.backgroundColor),
          backgroundImage: safeBackgroundImage(bodyStyles.backgroundImage),
          color: safeColor(bodyStyles.color)
        } : null
      },
      tokens
    };
  }
  function formatDiagnosticsMarkdown(data) {
    const diag = data || collectDiagnostics();
    const summary = `Bloom v${diag.bloom.version} · ${diag.bloom.variant} · ${diag.bloom.appearance} · ${diag.host.platform}`;
    return [
      `<details>`,
      `<summary>Bloom 诊断信息（${summary}）</summary>`,
      "",
      "```json",
      JSON.stringify(diag, null, 2),
      "```",
      "</details>"
    ].join("\n");
  }
  async function copyDiagnostics(btn) {
    const text = formatDiagnosticsMarkdown();
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
    }
    if (!ok && typeof document !== "undefined") {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
      }
      ta.remove();
    }
    if (btn) {
      const slot = btn.querySelector("span") ?? btn;
      const original = slot.textContent;
      slot.textContent = ok ? tr("已复制") : tr("复制失败");
      setTimeout(() => {
        slot.textContent = original;
      }, 1800);
    }
    return ok;
  }

  // src/feedback.ts
  var ISSUE_URL = "https://github.com/webkubor/dsh-bloom-theme/issues/new";
  function buildFeedbackUrl(diagnostics, language) {
    const zh = language === "zh";
    const body = zh ? `### 问题或建议

请在这里描述。

### 截图或录屏

如愿意分享，请将文件拖入此处。

### 基础诊断

${diagnostics}` : `### Issue or suggestion

Describe it here.

### Screenshot or recording

Drag a file here if you wish to share one.

### Basic diagnostics

${diagnostics}`;
    const url = new URL(ISSUE_URL);
    url.searchParams.set("body", body);
    return url.toString();
  }

  // src/solar-festival.ts
  var FESTIVAL_LABELS = {
    new_year: "元旦",
    chuxi: "除夕",
    spring_festival: "春节",
    lantern: "元宵",
    qingming: "清明",
    dragon_boat: "端午",
    qixi: "七夕",
    mid_autumn: "中秋",
    double_ninth: "重阳"
  };
  var SOLAR_TERMS = [
    [1, "小寒", 5.4055],
    [1, "大寒", 20.12],
    [2, "立春", 3.87],
    [2, "雨水", 18.73],
    [3, "惊蛰", 5.63],
    [3, "春分", 20.646],
    [4, "清明", 4.81],
    [4, "谷雨", 20.1],
    [5, "立夏", 5.52],
    [5, "小满", 21.04],
    [6, "芒种", 5.678],
    [6, "夏至", 21.37],
    [7, "小暑", 7.108],
    [7, "大暑", 22.83],
    [8, "立秋", 7.5],
    [8, "处暑", 23.13],
    [9, "白露", 7.646],
    [9, "秋分", 23.042],
    [10, "寒露", 8.318],
    [10, "霜降", 23.438],
    [11, "立冬", 7.438],
    [11, "小雪", 22.36],
    [12, "大雪", 7.18],
    [12, "冬至", 21.94]
  ];
  var VALID_FESTIVALS = new Set(Object.keys(FESTIVAL_LABELS));
  function isFestivalId(value) {
    return value !== void 0 && VALID_FESTIVALS.has(value);
  }
  function solarTermDay(year, c) {
    const y = year % 100;
    return Math.floor(y * 0.2422 + c) - Math.floor((y - 1) / 4);
  }
  function resolveSolarTerm(date = /* @__PURE__ */ new Date()) {
    const year = date.getFullYear();
    if (year < 2e3 || year > 2099) return null;
    const month = date.getMonth() + 1;
    const day = date.getDate();
    for (const [m, name, c] of SOLAR_TERMS) {
      if (m === month && solarTermDay(year, c) === day) return name;
    }
    return null;
  }
  var lunarFmt;
  function readLunarMonthDay(date) {
    try {
      if (lunarFmt === void 0) {
        lunarFmt = new Intl.DateTimeFormat("en-US-u-ca-chinese", { month: "numeric", day: "numeric" });
      }
      if (!lunarFmt) return null;
      const parts = lunarFmt.formatToParts(date);
      const rawMonth = parts.find((p) => p.type === "month")?.value ?? "";
      const rawDay = parts.find((p) => p.type === "day")?.value ?? "";
      const leap = /bis|闰/i.test(rawMonth);
      const monthNum = parseInt(rawMonth.replace(/[^\d]/g, ""), 10);
      const dayNum = parseInt(rawDay.replace(/[^\d]/g, ""), 10);
      if (!Number.isFinite(monthNum) || !Number.isFinite(dayNum)) return null;
      return { month: monthNum, day: dayNum, leap };
    } catch {
      lunarFmt = null;
      return null;
    }
  }
  function resolveFestival(date = /* @__PURE__ */ new Date()) {
    const choice = typeof document !== "undefined" ? document.body?.dataset.bloomFestivalChoice : void 0;
    if (choice === "off") return null;
    return isFestivalId(choice) ? choice : resolveCalendarFestival(date);
  }
  function resolveCalendarFestival(date) {
    const override = typeof document !== "undefined" ? document.body?.dataset.bloomFestivalOverride : void 0;
    if (override === "off") return null;
    if (isFestivalId(override)) return override;
    const lunar = readLunarMonthDay(date);
    if (lunar && !lunar.leap) {
      const tomorrow = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
      const nextLunar = readLunarMonthDay(tomorrow);
      if (nextLunar && !nextLunar.leap && nextLunar.month === 1 && nextLunar.day === 1) return "chuxi";
      if (lunar.month === 1 && lunar.day >= 1 && lunar.day <= 3) return "spring_festival";
      if (lunar.month === 1 && lunar.day === 15) return "lantern";
      if (lunar.month === 5 && lunar.day === 5) return "dragon_boat";
      if (lunar.month === 7 && lunar.day === 7) return "qixi";
      if (lunar.month === 8 && lunar.day === 15) return "mid_autumn";
      if (lunar.month === 9 && lunar.day === 9) return "double_ninth";
    }
    if (date.getMonth() === 0 && date.getDate() === 1) return "new_year";
    if (resolveSolarTerm(date) === "清明") return "qingming";
    return null;
  }
  function resolveCalendarMoment(date = /* @__PURE__ */ new Date()) {
    const festival = resolveCalendarFestival(date);
    const solarTerm = resolveSolarTerm(date);
    const festivalLabel = festival ? FESTIVAL_LABELS[festival] : null;
    const badge = festival && festivalLabel ? { id: festival, label: festivalLabel, kind: "festival" } : solarTerm ? { id: solarTerm, label: solarTerm, kind: "solar_term" } : null;
    return { festival, festivalLabel, solarTerm, badge };
  }

  // src/season.ts
  var SEASON_KEY = {
    spring: "春露",
    summer: "夏晴",
    autumn: "秋珀",
    winter: "冬凝"
  };
  var DAYPART_KEY = {
    dawn: "晨",
    day: "昼",
    dusk: "暮",
    night: "夜"
  };
  var SHICHEN = [
    ["子时", "夜半"],
    ["丑时", "鸡鸣"],
    ["寅时", "平旦"],
    ["卯时", "日出"],
    ["辰时", "食时"],
    ["巳时", "隅中"],
    ["午时", "日中"],
    ["未时", "日昳"],
    ["申时", "晡时"],
    ["酉时", "日入"],
    ["戌时", "黄昏"],
    ["亥时", "人定"]
  ];
  function resolveShichen(date = /* @__PURE__ */ new Date()) {
    const index = Math.floor((date.getHours() + 1) % 24 / 2);
    const [name, alias] = SHICHEN[index];
    const clock = (hour) => `${String((hour + 24) % 24).padStart(2, "0")}:00`;
    return { name: tr(name), title: `${tr(name)} · ${tr(alias)} ${clock(index * 2 - 1)}–${clock(index * 2 + 1)}` };
  }
  var SEASON_HINT_KEY = {
    spring: "随季节与时段变化：春日晨露微光",
    summer: "随季节与时段变化：夏日晴光棱镜",
    autumn: "随季节与时段变化：秋日暖金琥珀边",
    winter: "随季节与时段变化：冬日玻璃边缘凝霜"
  };
  var SEASON_ICON_BODY = {
    winter: '<path d="M6 1.2v9.6M1.8 3.6l8.4 4.8M10.2 3.6 1.8 8.4M4.8 2.1 6 3.2l1.2-1.1M4.8 9.9 6 8.8l1.2 1.1M2.3 5l1.5-.3-.5-1.4M9.7 7l-1.5.3.5 1.4M9.7 5l-1.5-.3.5-1.4M2.3 7l1.5.3-.5 1.4"/>',
    spring: '<path d="M2.2 9.4C2.4 5.2 5.4 2.4 9.8 2.2c-.2 4.4-3 7.4-7.6 7.2ZM2.2 9.4l4-4"/>',
    summer: '<circle cx="6" cy="6" r="2.2"/><path d="M6 1.2v1.3M6 9.5v1.3M1.2 6h1.3M9.5 6h1.3M2.6 2.6l.9.9M8.5 8.5l.9.9M9.4 2.6l-.9.9M3.5 8.5l-.9.9"/>',
    autumn: '<path d="M6 1.4 7.3 4l2.7-.6-1.2 2.4 1.6 1.6-3 .6V10.6H4.6V8l-3-.6 1.6-1.6L2 3.4 4.7 4Z"/>'
  };
  function isSeason(value) {
    return value === "spring" || value === "summer" || value === "autumn" || value === "winter";
  }
  function isDaypart(value) {
    return value === "dawn" || value === "day" || value === "dusk" || value === "night";
  }
  var SEASON_CHOICES = ["auto", "spring", "summer", "autumn", "winter", "off"];
  function readSeasonChoice() {
    if (!readFrostEnabled()) return "off";
    const live = document.body?.dataset.bloomSeasonChoice;
    if (isSeason(live)) return live;
    return "auto";
  }
  function initSeasonChoice() {
    let stored;
    try {
      stored = window.localStorage.getItem(STORAGE_SEASON_KEY) ?? void 0;
    } catch {
    }
    if (isSeason(stored)) document.body.dataset.bloomSeasonChoice = stored;
    else delete document.body.dataset.bloomSeasonChoice;
  }
  function applySeasonChoice(choice) {
    if (choice !== "off") {
      if (choice === "auto") delete document.body.dataset.bloomSeasonChoice;
      else document.body.dataset.bloomSeasonChoice = choice;
      try {
        if (choice === "auto") window.localStorage.removeItem(STORAGE_SEASON_KEY);
        else window.localStorage.setItem(STORAGE_SEASON_KEY, choice);
      } catch {
      }
    }
    applyFrostEnabled(choice !== "off");
  }
  var CHOICE_LABEL = { auto: "自动", spring: "春", summer: "夏", autumn: "秋", winter: "冬", off: "关" };
  var CHOICE_TITLE = { auto: "跟随当前季节", spring: "春露", summer: "夏晴", autumn: "秋珀", winter: "冬凝", off: "停用" };
  function seasonChoiceButtons(className, labelClass) {
    const current = readSeasonChoice();
    return SEASON_CHOICES.map((choice) => {
      const on = choice === current;
      return `<button type="button" class="${className}" data-frost="${choice}" role="radio" aria-checked="${on}" data-active="${on}" title="${tr(CHOICE_TITLE[choice])}" aria-label="${tr(CHOICE_TITLE[choice])}"><span class="${labelClass}">${tr(CHOICE_LABEL[choice])}</span></button>`;
    }).join("");
  }
  function syncSeasonChoiceButtons(root) {
    const current = readSeasonChoice();
    root.querySelectorAll("[data-frost]").forEach((button) => {
      const on = button.dataset.frost === current;
      button.dataset.active = String(on);
      button.setAttribute("aria-checked", String(on));
    });
  }
  function resolveSeason(date = /* @__PURE__ */ new Date()) {
    const override = typeof document !== "undefined" ? document.body?.dataset.bloomSeasonOverride : void 0;
    if (isSeason(override)) return override;
    const chosen = typeof document !== "undefined" ? document.body?.dataset.bloomSeasonChoice : void 0;
    if (isSeason(chosen)) return chosen;
    return calendarSeason(date);
  }
  function calendarSeason(date = /* @__PURE__ */ new Date()) {
    const month = date.getMonth();
    if (month >= 2 && month <= 4) return "spring";
    if (month >= 5 && month <= 7) return "summer";
    if (month >= 8 && month <= 10) return "autumn";
    return "winter";
  }
  function resolveDaypart(date = /* @__PURE__ */ new Date()) {
    const override = typeof document !== "undefined" ? document.body?.dataset.bloomDaypartOverride : void 0;
    if (isDaypart(override)) return override;
    const hour = date.getHours();
    if (hour >= 5 && hour < 8) return "dawn";
    if (hour >= 8 && hour < 17) return "day";
    if (hour >= 17 && hour < 20) return "dusk";
    return "night";
  }
  function getSeasonSnapshot(date = /* @__PURE__ */ new Date()) {
    const season = resolveSeason(date);
    const daypart = resolveDaypart(date);
    const shichen = resolveShichen(date);
    const time = getLang() === "en" ? tr(DAYPART_KEY[daypart]) : shichen.name;
    const today = calendarSeason(date);
    const badge = resolveCalendarMoment(date).badge;
    const iconSVG = `<svg class="dsh-bloom-season-pill__icon" width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEASON_ICON_BODY[today]}</svg>`;
    return {
      season,
      daypart,
      pillHTML: `<span class="dsh-bloom-season-pill__season">${iconSVG}${tr(badge?.label ?? SEASON_KEY[today])} ·</span><span data-shichen>${time}</span>`,
      pillTitle: readFrostEnabled() ? `${shichen.title}
${tr(SEASON_HINT_KEY[season])}` : shichen.title
    };
  }
  var COMPOSER_FROST_ID = "dsh-bloom-composer-frost";
  var disposeComposerFrost;
  function buildComposerFrostLayer(doc) {
    const el = doc.createElement("div");
    el.id = COMPOSER_FROST_ID;
    el.className = COMPOSER_FROST_ID;
    el.setAttribute("aria-hidden", "true");
    el.hidden = true;
    return el;
  }
  var CARD = 'div[class*="_composer"] div[class*="_card"]';
  var SEAT_CARD = '[data-composer-seat] div[class*="_card"]';
  var COMPOSER_CARD = `${CARD}, ${SEAT_CARD}`;
  var FROST_TARGETS = `${COMPOSER_CARD}, #${COMPOSER_FROST_ID}`;
  function findComposerCard() {
    return document.querySelector(CARD) ?? document.querySelector(SEAT_CARD);
  }
  function changesFrostTargets(record) {
    if (record.type === "attributes") return record.attributeName === "data-bloom-frost";
    for (const node of record.addedNodes) {
      if (node instanceof Element && (node.matches(FROST_TARGETS) || node.querySelector(FROST_TARGETS))) return true;
    }
    return false;
  }
  function initComposerFrost() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeComposerFrost?.();
    let disposed = false;
    let ownsLayer = false;
    let rafId = 0;
    let lastSig = "";
    let targetsDirty = true;
    let layer = null;
    let observedCard = null;
    let stopMove;
    const getOrCreateLayer = () => {
      const matches = Array.from(document.querySelectorAll(`#${COMPOSER_FROST_ID}`));
      const preferred = matches.find((el) => el.closest(".dsh-bloom-overlay") !== null) ?? matches[0];
      if (preferred) {
        for (const el of matches) {
          if (el !== preferred) el.remove();
        }
        if (preferred.closest(".dsh-bloom-overlay") !== null) ownsLayer = false;
        return preferred;
      }
      const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
      if (!host) return null;
      const created = buildComposerFrostLayer(document);
      host.appendChild(created);
      ownsLayer = true;
      return created;
    };
    const sync = () => {
      if (disposed) return;
      const refresh = targetsDirty || !layer?.isConnected || observedCard?.isConnected === false;
      if (refresh) {
        const next = getOrCreateLayer();
        if (layer !== next) lastSig = "";
        layer = next;
      }
      if (!layer) return;
      if (refresh) {
        targetsDirty = false;
        const card2 = readFrostEnabled() ? findComposerCard() : null;
        if (observedCard !== card2) {
          stopMove?.();
          stopMove = void 0;
          observedCard = card2;
          if (card2) stopMove = watchAnchorMove(card2, scheduleSync);
        }
      }
      for (const modal of modals2.elements) {
        if (modal.matches(ARIA_MODAL)) {
          if (!layer.hidden) layer.hidden = true;
          return;
        }
      }
      const card = observedCard;
      const r = card?.getBoundingClientRect();
      if (!card || !r || r.width < 120 || r.height <= 0) {
        if (!layer.hidden) layer.hidden = true;
        return;
      }
      const radius = window.getComputedStyle(card).borderRadius || "16px";
      const now = /* @__PURE__ */ new Date();
      const season = resolveSeason(now);
      const daypart = resolveDaypart(now);
      const sig = `${Math.round(r.left)}:${Math.round(r.top)}:${Math.round(r.width)}:${Math.round(r.height)}:${radius}:${season}:${daypart}`;
      if (sig !== lastSig) {
        lastSig = sig;
        layer.style.left = `${r.left.toFixed(1)}px`;
        layer.style.top = `${r.top.toFixed(1)}px`;
        layer.style.width = `${r.width.toFixed(1)}px`;
        layer.style.height = `${r.height.toFixed(1)}px`;
        layer.style.borderRadius = radius;
        layer.dataset.bloomSeason = season;
        layer.dataset.bloomDaypart = daypart;
      }
      if (layer.hidden) layer.hidden = false;
    };
    const scheduleSync = () => {
      if (rafId || disposed) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        sync();
      });
    };
    const modals2 = watchModals(scheduleSync);
    const stopDomObserver = subscribeDomMutations((records) => {
      for (const rec of records) {
        const n = rec.target;
        const el = n instanceof Element ? n : n?.parentElement;
        if (!el?.closest(`#${COMPOSER_FROST_ID}, #dsh-bloom-typing-sparks, #dsh-bloom-ripples, #dsh-bloom-sparkles`)) {
          if (!targetsDirty && changesFrostTargets(rec)) targetsDirty = true;
          scheduleSync();
          if (targetsDirty) return;
        }
      }
    });
    const onScroll = (event) => {
      if (observedCard && scrollMoves(event, observedCard)) scheduleSync();
    };
    window.addEventListener("resize", scheduleSync, { passive: true });
    window.addEventListener("focus", scheduleSync, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.addEventListener("transitionend", scheduleSync, { passive: true, capture: true });
    sync();
    const dispose = () => {
      disposed = true;
      modals2.dispose();
      stopDomObserver();
      stopMove?.();
      stopMove = void 0;
      observedCard = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("resize", scheduleSync);
      window.removeEventListener("focus", scheduleSync);
      window.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("transitionend", scheduleSync, true);
      for (const cur of Array.from(document.querySelectorAll(`#${COMPOSER_FROST_ID}`))) {
        if (ownsLayer && cur.closest(".dsh-bloom-overlay") === null) cur.remove();
        else cur.hidden = true;
      }
      if (disposeComposerFrost === dispose) disposeComposerFrost = void 0;
    };
    disposeComposerFrost = dispose;
    return dispose;
  }

  // src/decor-controls.ts
  function readFestivalChoice() {
    const live = document.body?.dataset.bloomFestivalChoice;
    return live === "off" || isFestivalId(live) ? live : "auto";
  }
  function applyFestivalChoice(choice) {
    if (choice === "auto") delete document.body.dataset.bloomFestivalChoice;
    else document.body.dataset.bloomFestivalChoice = choice;
    try {
      if (choice === "auto") window.localStorage.removeItem(STORAGE_FESTIVAL_KEY);
      else window.localStorage.setItem(STORAGE_FESTIVAL_KEY, choice);
    } catch {
    }
  }
  function festivalSelectHTML() {
    const current = readFestivalChoice();
    const option = (value, label) => `<option value="${value}"${value === current ? " selected" : ""}>${label}</option>`;
    const festivals = Object.keys(FESTIVAL_LABELS).map((id) => option(id, tr(FESTIVAL_LABELS[id]))).join("");
    return `<select class="dsh-bloom-festival-select" data-festival-choice aria-label="${tr("节日效果")}">${option("auto", tr("自动（当天显示）"))}${festivals}${option("off", tr("关"))}</select>`;
  }
  function readClockEnabled() {
    return document.body?.dataset.bloomClock !== "off";
  }
  function applyClockEnabled(enabled) {
    if (enabled) delete document.body.dataset.bloomClock;
    else document.body.dataset.bloomClock = "off";
    try {
      if (enabled) window.localStorage.removeItem(STORAGE_CLOCK_KEY);
      else window.localStorage.setItem(STORAGE_CLOCK_KEY, "off");
    } catch {
    }
  }
  function initDecorChoices() {
    let clock = null;
    let festival;
    try {
      clock = window.localStorage.getItem(STORAGE_CLOCK_KEY);
      festival = window.localStorage.getItem(STORAGE_FESTIVAL_KEY) ?? void 0;
    } catch {
    }
    applyClockEnabled(clock !== "off");
    applyFestivalChoice(festival === "off" || isFestivalId(festival) ? festival : "auto");
  }
  function clockNote() {
    const crowded = document.getElementById(SHICHEN_CLOCK_ID)?.dataset.crowded === "true";
    return readClockEnabled() && crowded ? tr("右侧放不下，已暂时收起；拉宽窗口或收起侧栏就会出现") : resolveShichen().title;
  }
  function decorNote() {
    if (isGlassOff()) return tr("已关闭玻璃，背景、四季微景和节日效果一起停用");
    const dark = document.body.hasAttribute("data-ds-dark-theme");
    return dark && readAmbience("dark") === "fireworks" && !isMotionAllowed() ? tr("动效已停用，烟花不会燃放") : "";
  }
  function clockChoiceButtons(className, labelClass) {
    const enabled = readClockEnabled();
    return [[true, "on", tr("显示")], [false, "off", tr("隐藏")]].map(([value, id, label]) => `<button type="button" class="${className}" data-clock="${id}" role="radio" aria-checked="${value === enabled}" data-active="${value === enabled}" title="${label}"><span class="${labelClass}">${label}</span></button>`).join("");
  }
  var noteHTML = (kind, text) => `<p class="dsh-bloom-note" data-note="${kind}"${text ? "" : " hidden"}>${text}</p>`;
  var clockNoteHTML = () => noteHTML("clock", clockNote());
  var decorNoteHTML = () => noteHTML("decor", decorNote());
  function decorPanelHTML() {
    const btn = ["dsh-bloom-appearance__btn", "dsh-bloom-season-choice__label"];
    const ambience = (scheme) => `<div class="dsh-bloom-ambience-choice" data-scheme="${scheme}" role="radiogroup" aria-label="${tr("背景")}"><div class="dsh-bloom-appearance__seg">${ambienceChoiceButtons(scheme, ...btn)}</div></div>`;
    return `<div class="dsh-bloom-section dsh-bloom-season-choice">${tr("四季微景")}</div>
    <div class="dsh-bloom-season-choice dsh-bloom-season-choice__row" role="radiogroup" aria-label="${tr("四季微景")}">
      <div class="dsh-bloom-appearance__seg">${seasonChoiceButtons(...btn)}</div>
    </div>
    <div class="dsh-bloom-section dsh-bloom-festival-choice">${tr("节日效果")}</div>
    <div class="dsh-bloom-festival-choice dsh-bloom-festival-choice__row">${festivalSelectHTML()}</div>
    <div class="dsh-bloom-section">${tr("背景")}</div>
    ${ambience("dark")}${ambience("light")}
    ${decorNoteHTML()}
    <div class="dsh-bloom-section">${tr("时辰钟")}</div>
    <div class="dsh-bloom-clock-choice" role="radiogroup" aria-label="${tr("时辰钟")}"><div class="dsh-bloom-appearance__seg">${clockChoiceButtons(...btn)}</div></div>
    ${clockNoteHTML()}`;
  }
  function syncDecorControls(root) {
    syncSeasonChoiceButtons(root);
    syncAmbienceChoiceButtons(root);
    const enabled = readClockEnabled();
    root.querySelectorAll("[data-clock]").forEach((button) => {
      const on = button.dataset.clock === "on" === enabled;
      button.dataset.active = String(on);
      button.setAttribute("aria-checked", String(on));
    });
    root.querySelectorAll("[data-festival-choice]").forEach((select) => {
      select.value = readFestivalChoice();
    });
    for (const [kind, text] of [["clock", clockNote()], ["decor", decorNote()]]) {
      root.querySelectorAll(`[data-note="${kind}"]`).forEach((note) => {
        note.textContent = text;
        note.hidden = !text;
      });
    }
  }
  function handleDecorClick(target) {
    const button = target.closest("[data-frost], [data-clock], [data-ambience-scheme][data-ambience]");
    if (!button) return false;
    const { frost, clock, ambienceScheme, ambience } = button.dataset;
    if (frost) applySeasonChoice(frost);
    else if (clock) applyClockEnabled(clock === "on");
    else writeAmbience(ambienceScheme, ambience);
    return true;
  }
  function handleDecorChange(target) {
    const select = target.closest("[data-festival-choice]");
    if (select) applyFestivalChoice(select.value);
    return Boolean(select);
  }

  // src/switcher.ts
  var CHANGELOG = typeof define_BLOOM_CHANGELOG_default !== "undefined" ? define_BLOOM_CHANGELOG_default : { version: PLUGIN_VERSION, items: [] };
  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function changelogHTML() {
    const tag = (k) => k === "feat" ? tr("新") : k === "fix" ? tr("修") : k === "revert" ? tr("退") : tr("优");
    const list = CHANGELOG.items.length && getLang() === "zh" ? `<ul class="dsh-bloom-log__list">${CHANGELOG.items.map((it, i) => `<li class="dsh-bloom-log__item" style="--i:${i}"><span class="dsh-bloom-log__tag" data-kind="${it.kind}">${tag(it.kind)}</span><span>${escapeHTML(it.text.replace(/\s*\(#\d+\)$/, ""))}</span></li>`).join("")}</ul>` : "";
    return `<div class="dsh-bloom-log">
        <div class="dsh-bloom-log__head">
          <span class="dsh-bloom-log__title">${tr("本版更新")} · v${CHANGELOG.version}</span>
          <a class="dsh-bloom-log__all" href="https://github.com/webkubor/dsh-bloom-theme/releases" target="_blank" rel="noopener">${tr("完整日志")} ›</a>
        </div>
        ${list}
      </div>`;
  }
  var dotStyle = (v) => `background:linear-gradient(135deg, rgb(${PALETTE[v].morandi}) 0%, ${PALETTE[v].accentL} 100%)`;
  var swatchStyle = (v) => {
    const p = PALETTE[v];
    return `--bloom-ink:${p.accentL};--bloom-ink-d:${p.accentD}`;
  };
  var variantListeners = /* @__PURE__ */ new Set();
  function onVariantChange(fn) {
    variantListeners.add(fn);
    return () => {
      variantListeners.delete(fn);
    };
  }
  function notifyVariantChange(variant) {
    for (const fn of variantListeners) {
      try {
        fn(variant);
      } catch {
      }
    }
  }
  function applyVariant(variant) {
    if (!VARIANTS.includes(variant)) variant = "mist";
    const apply2 = () => {
      document.body.dataset.bloomVariant = variant;
      try {
        window.localStorage.setItem(STORAGE_KEY, variant);
      } catch {
      }
      resetRotationTimer();
      notifyVariantChange(variant);
      const root = document.querySelector(".dsh-bloom-switcher");
      if (!root) return;
      root.querySelectorAll(".dsh-bloom-option").forEach((el) => {
        const on = el.dataset.variant === variant;
        el.setAttribute("data-active", String(on));
        el.setAttribute("aria-selected", String(on));
      });
      const name = root.querySelector(".dsh-bloom-trigger__name");
      if (name) name.textContent = variantName(variant);
      const dot = root.querySelector(".dsh-bloom-trigger .dsh-bloom-dot");
      if (dot) dot.setAttribute("style", dotStyle(variant));
      const headName = root.querySelector("[data-head-name]");
      if (headName) headName.textContent = variantName(variant);
      const headDot = root.querySelector(".dsh-bloom-head__current .dsh-bloom-dot");
      if (headDot) headDot.setAttribute("style", dotStyle(variant));
    };
    const motion = document.body.dataset.bloomMotion !== "off" && readMotion() && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (motion && typeof document.startViewTransition === "function") {
      document.startViewTransition(apply2);
    } else {
      apply2();
    }
  }
  var icon = (body) => `<svg class="dsh-bloom-foot__icon" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  var ICON_STAR = icon('<path d="m7 1.3 1.7 3.5 3.8.6-2.8 2.7.7 3.9L7 10.2l-3.4 1.8.7-3.9L1.5 5.4l3.8-.6z"/>');
  var ICON_CHAT = icon('<path d="M12.1 8.1a1.8 1.8 0 0 1-1.8 1.8H5.6L2.9 12.1V3.7a1.8 1.8 0 0 1 1.8-1.8h5.6a1.8 1.8 0 0 1 1.8 1.8z"/>');
  var ICON_DIAGNOSE = icon('<rect x="2.8" y="2.5" width="8.4" height="9.5" rx="1.6"/><path d="M5 2.5V1.5a.8.8 0 0 1 .8-.8h1.6a.8.8 0 0 1 .8.8v1M5 6h4M5 8.5h2.5"/>');
  var ICON_VOTE = icon('<path d="M7 1.6a5.4 5.4 0 1 0 0 10.8c1 0 1.3-.7 1-1.4-.4-1 .2-1.8 1.2-1.8h1.4c1 0 1.8-.8 1.8-1.9C12.4 4 10 1.6 7 1.6Z"/><path d="M4.3 6.6h.01M6 4.3h.01M8.7 4.4h.01"/>');
  function buildSwitcherHTML(currentVariant) {
    const shown = FEATURED_VARIANTS.includes(currentVariant) ? FEATURED_VARIANTS : [currentVariant, ...FEATURED_VARIANTS];
    const options = shown.map((v) => {
      const on = v === currentVariant;
      const label = `${variantName(v)} · ${variantPoem(v)}`;
      return `<button type="button" class="dsh-bloom-option" role="option" data-variant="${v}" aria-selected="${on}" data-active="${on}" aria-label="${label}" title="${label}" style="${swatchStyle(v)}"><span class="dsh-bloom-option__swatch" aria-hidden="true"></span><span class="dsh-bloom-option__name" aria-hidden="true">${variantName(v)}</span>${isNewVariant(v, PLUGIN_VERSION) ? `<span class="dsh-bloom-option__new" aria-hidden="true"></span>` : ""}</button>`;
    }).join("");
    const snap = getSeasonSnapshot();
    return `<div class="dsh-bloom-switcher" data-plugin="${PLUGIN_ID}" data-bloom-season="${snap.season}" data-bloom-daypart="${snap.daypart}">
  <button type="button" class="dsh-bloom-trigger" aria-label="${tr("Bloom 主题 · v{0}", PLUGIN_VERSION_LABEL)}" aria-haspopup="dialog" aria-expanded="false" title="${tr("Bloom 主题 · v{0}", PLUGIN_VERSION_LABEL)}">
    <span class="dsh-bloom-dot" style="${dotStyle(currentVariant)}"></span>
    <span class="dsh-bloom-trigger__name">${variantName(currentVariant)}</span>
    <svg class="dsh-bloom-chevron" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 4l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </button>
  <div class="dsh-bloom-menu" lang="${getLang()}" role="dialog" aria-label="${tr("Bloom 外观设置")}" data-bloom-season="${snap.season}" data-bloom-daypart="${snap.daypart}" hidden>
    <div class="dsh-bloom-head">
      <span class="dsh-bloom-head__title">${tr("外观")}</span>
      <span class="dsh-bloom-head__current">
        <span class="dsh-bloom-dot" style="${dotStyle(currentVariant)}"></span>
        <span data-head-name>${variantName(currentVariant)}</span>
      </span>
      <span class="dsh-bloom-season-pill" data-season-pill title="${snap.pillTitle}">${snap.pillHTML}</span>
      <button type="button" class="dsh-bloom-close" aria-label="${tr("关闭")}">✕</button>
    </div>
    <div class="dsh-bloom-section">${tr("主题")}</div>
    <div class="dsh-bloom-options" role="listbox" aria-label="${tr("配色")}">${options}</div>
    <div class="dsh-bloom-caption" data-caption role="status" aria-live="polite"><span class="dsh-bloom-caption__name" data-caption-name>${variantName(currentVariant)}</span><span class="dsh-bloom-caption__poem" data-caption-poem>${variantPoem(currentVariant)}</span></div>
    <div class="dsh-bloom-section" data-mode-section hidden>${tr("模式")}</div>
    <div class="dsh-bloom-appearance" role="group" aria-label="${tr("深浅模式")}" hidden>
      <div class="dsh-bloom-appearance__seg">
        <button type="button" class="dsh-bloom-appearance__btn" data-mode="light" aria-label="${tr("浅色")}" title="${tr("浅色")}">
          <svg class="dsh-bloom-appearance__icon" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="3.1" fill="currentColor"/>
            <g stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
              <path d="M8 1.4v1.6M8 13v1.6M1.4 8h1.6M13 8h1.6M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M12.7 3.3l-1.1 1.1M4.4 11.6l-1.1 1.1"/>
            </g>
          </svg>
        </button>
        <button type="button" class="dsh-bloom-appearance__btn" data-mode="dark" aria-label="${tr("深色")}" title="${tr("深色")}">
          <svg class="dsh-bloom-appearance__icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M13.4 10.1A5.9 5.9 0 0 1 5.9 2.6a5.9 5.9 0 1 0 7.5 7.5z" fill="currentColor"/>
          </svg>
        </button>
        <button type="button" class="dsh-bloom-appearance__btn" data-mode="system" aria-label="${tr("跟随系统")}" title="${tr("跟随系统")}">
          <svg class="dsh-bloom-appearance__icon" viewBox="0 0 16 16" aria-hidden="true">
            <rect x="1.6" y="2.6" width="12.8" height="8.6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.3"/>
            <path d="M5.6 13.4h4.8" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>
    ${decorPanelHTML()}
    <div class="dsh-bloom-settings-hint" role="note">${tr("更多质感与动效：设置 › Bloom 外观")}</div>
    <div class="dsh-bloom-more-body" hidden data-open="false" data-instant="true">
      <div class="dsh-bloom-more-inner">
      ${changelogHTML()}
      <div class="dsh-bloom-version" role="separator">
        <span class="dsh-bloom-version__update" hidden></span>
      </div>
      <div class="dsh-bloom-dsh-update" role="separator">
        <div class="dsh-bloom-dsh-row">
          <span class="dsh-bloom-dsh-label">DSH</span>
          <span class="dsh-bloom-dsh-ver" data-dsh-current>—</span>
          <span class="dsh-bloom-dsh-platform" data-dsh-platform hidden></span>
          <span class="dsh-bloom-dsh-spacer"></span>
          <button type="button" class="dsh-bloom-dsh-btn" data-act="refresh" title="${tr("重新检查 DSH 最新版")}" aria-label="${tr("重新检查 DSH 最新版")}">↻</button>
          <button type="button" class="dsh-bloom-dsh-btn dsh-bloom-dsh-btn--primary" data-act="copy" title="${tr("检查到可用版本后，把升级命令直接填进下方输入框")}">${tr("填入")}</button>
        </div>
        <div class="dsh-bloom-dsh-row dsh-bloom-dsh-row--latest">
          <span class="dsh-bloom-dsh-label">${tr("最新")}</span>
          <span class="dsh-bloom-dsh-ver" data-dsh-latest>${tr("检查中…")}</span>
          <span class="dsh-bloom-dsh-state" data-dsh-state></span>
        </div>
        <div class="dsh-bloom-dsh-hint" data-dsh-hint hidden></div>
      </div>
      <div class="dsh-bloom-tools">
        <button type="button" class="dsh-bloom-tool dsh-bloom-diagnose" title="${tr("复制排错诊断信息（在 GitHub 提交 Issue 时粘贴）")}">${ICON_DIAGNOSE}<span>${tr("复制诊断")}</span></button>
        <a class="dsh-bloom-tool" href="https://github.com/webkubor/dsh-bloom-theme/discussions/26" target="_blank" rel="noopener noreferrer">${ICON_VOTE}<span>${tr("配色投票")}</span></a>
      </div>
      </div>
    </div>
    <div class="dsh-bloom-foot">
      <button type="button" class="dsh-bloom-more" aria-expanded="false" title="${tr("版本与更新")}">
        <span class="dsh-bloom-more__name">Bloom</span><span class="dsh-bloom-more__ver">v${PLUGIN_VERSION_LABEL}</span>
        <svg class="dsh-bloom-more__arrow" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
          <path d="M4 2l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <span class="dsh-bloom-foot__links">
        <a class="dsh-bloom-foot__link dsh-bloom-feedback" href="https://github.com/webkubor/dsh-bloom-theme/issues/new" target="_blank" rel="noopener noreferrer" title="${tr("填写反馈，自动附上基础诊断")}">${ICON_CHAT}<span>${tr("反馈")}</span></a>
        <a class="dsh-bloom-foot__link dsh-bloom-star" href="https://github.com/webkubor/dsh-bloom-theme" target="_blank" rel="noopener noreferrer" title="${tr("喜欢 Bloom？欢迎去 GitHub 点个 Star")}">${ICON_STAR}<span>${tr("点个星")}</span></a>
      </span>
    </div>
  </div>
</div>`;
  }
  function closeMenu(root) {
    const menu = root.querySelector(".dsh-bloom-menu");
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menu.classList.remove("is-entering");
    root.querySelector(".dsh-bloom-trigger")?.setAttribute("aria-expanded", "false");
  }
  function playEnter(menu) {
    menu.classList.remove("is-entering");
    void menu.offsetWidth;
    menu.classList.add("is-entering");
  }
  function setMoreOpen(root, open) {
    const more = root.querySelector(".dsh-bloom-more");
    const body = root.querySelector(".dsh-bloom-more-body");
    if (!more || !body) return;
    body.dataset.instant = "false";
    body.hidden = false;
    body.dataset.open = String(open);
    more.setAttribute("aria-expanded", String(open));
    if (!open) {
      window.setTimeout(() => {
        if (body.dataset.open !== "true") body.hidden = true;
      }, 300);
    }
  }
  function syncSeasonPill(el) {
    const snap = getSeasonSnapshot();
    el.setAttribute("data-bloom-season", snap.season);
    el.setAttribute("data-bloom-daypart", snap.daypart);
    const menu = el.querySelector(".dsh-bloom-menu");
    if (menu) {
      menu.setAttribute("data-bloom-season", snap.season);
      menu.setAttribute("data-bloom-daypart", snap.daypart);
    }
    const pill = el.querySelector("[data-season-pill]");
    if (pill) {
      pill.title = snap.pillTitle;
      pill.innerHTML = snap.pillHTML;
    }
    syncDecorControls(el);
  }
  function rerenderMenu(el, variant) {
    const holder = document.createElement("div");
    holder.innerHTML = buildSwitcherHTML(variant);
    const fresh = holder.querySelector(".dsh-bloom-menu");
    const cur = el.querySelector(".dsh-bloom-menu");
    const moreWasOpen = el.querySelector(".dsh-bloom-more")?.getAttribute("aria-expanded") === "true";
    if (fresh && cur) {
      fresh.hidden = cur.hidden;
      cur.replaceWith(fresh);
    }
    if (moreWasOpen) {
      const more = el.querySelector(".dsh-bloom-more");
      const body = el.querySelector(".dsh-bloom-more-body");
      if (more) more.setAttribute("aria-expanded", "true");
      if (body) {
        body.dataset.instant = "true";
        body.hidden = false;
        body.dataset.open = "true";
      }
    }
    const name = el.querySelector(".dsh-bloom-trigger__name");
    if (name) name.textContent = variantName(variant);
    const trigger = el.querySelector(".dsh-bloom-trigger");
    if (trigger) trigger.setAttribute("title", tr("Bloom 主题 · v{0}", PLUGIN_VERSION_LABEL));
    syncAppearanceRow(el);
    fresh?.querySelectorAll(".dsh-bloom-option").forEach((opt) => opt.setAttribute("tabindex", "-1"));
    refreshUpdateBadge();
    renderDshUpdate();
  }
  function syncAppearanceRow(el) {
    const row2 = el.querySelector(".dsh-bloom-appearance");
    if (!row2) return;
    const sec = el.querySelector("[data-mode-section]");
    row2.hidden = false;
    if (sec) sec.hidden = false;
    const stored = readStoredMode();
    for (const btn of Array.from(row2.querySelectorAll(".dsh-bloom-appearance__btn"))) {
      const on = btn.dataset.mode === stored;
      btn.dataset.active = String(on);
      btn.setAttribute("aria-pressed", String(on));
    }
  }
  var switcherCleanups = /* @__PURE__ */ new Map();
  function placeMenu(el) {
    const menu = el.querySelector(".dsh-bloom-menu");
    const trigger = el.querySelector(".dsh-bloom-trigger");
    if (!menu || !trigger || menu.hidden) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const host = el.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const gap = 6;
    const margin = 8;
    const menuWidth = menu.offsetWidth;
    const contentHeight = menu.scrollHeight;
    const spaceBelow = vh - triggerRect.bottom - gap - margin;
    const spaceAbove = triggerRect.top - gap - margin;
    const openUp = spaceBelow < Math.min(contentHeight, 160) && spaceAbove > spaceBelow;
    const maxHeight = Math.max(160, Math.min(vh - 2 * margin - 1, openUp ? spaceAbove : spaceBelow));
    const preferredLeft = triggerRect.left;
    const rightAligns = preferredLeft + menuWidth <= vw - margin;
    const viewportLeft = Math.min(
      Math.max(margin, rightAligns ? preferredLeft : triggerRect.right - menuWidth),
      Math.max(margin, vw - menuWidth - margin)
    );
    menu.style.left = `${viewportLeft - host.left}px`;
    menu.style.top = "0px";
    menu.style.right = "auto";
    menu.style.maxHeight = `${maxHeight}px`;
    const renderedHeight = menu.offsetHeight;
    const preferredTop = openUp ? triggerRect.top - gap - renderedHeight : triggerRect.bottom + gap;
    let viewportTop = Math.min(
      Math.max(margin, preferredTop),
      Math.max(margin, vh - margin - renderedHeight)
    );
    menu.style.top = `${viewportTop - host.top}px`;
    for (let i = 0; i < 3; i++) {
      const overflow = menu.getBoundingClientRect().bottom - (vh - margin);
      if (overflow <= 0) break;
      viewportTop -= overflow;
      menu.style.top = `${viewportTop - host.top}px`;
    }
  }
  function clearMenuPlacement(el) {
    const menu = el.querySelector(".dsh-bloom-menu");
    if (!menu) return;
    menu.style.removeProperty("left");
    menu.style.removeProperty("top");
    menu.style.removeProperty("right");
    menu.style.removeProperty("max-height");
  }
  function disposeSwitcher(el) {
    switcherCleanups.get(el)?.();
    switcherCleanups.delete(el);
  }
  function cleanupSwitcher() {
    for (const el of switcherCleanups.keys()) disposeSwitcher(el);
  }
  function buildSwitcherEl(initialVariant) {
    const wrapper = document.createElement("div");
    wrapper.innerHTML = buildSwitcherHTML(initialVariant);
    const el = wrapper.firstElementChild;
    let disposed = false;
    let repositionFrame = 0;
    const menuTrigger = el.querySelector(".dsh-bloom-trigger");
    const onViewportChange = (event) => {
      if (repositionFrame || menuTrigger.getAttribute("aria-expanded") !== "true") return;
      if (event.type === "scroll" && !scrollMoves(event, el)) return;
      repositionFrame = requestAnimationFrame(() => {
        repositionFrame = 0;
        placeMenu(el);
      });
    };
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("scroll", onViewportChange, true);
    const onLanguageChange = () => {
      if (el.isConnected) rerenderMenu(el, readVariant());
    };
    window.addEventListener(LANG_CHANGE_EVENT, onLanguageChange);
    startRotation(applyVariant);
    const openMenu = () => {
      const wanted = readVariant();
      const options = el.querySelectorAll(".dsh-bloom-option");
      const currentlyShown = [...options].map((opt) => opt.dataset.variant);
      const expected = FEATURED_VARIANTS.includes(wanted) ? FEATURED_VARIANTS : [wanted, ...FEATURED_VARIANTS];
      if (expected.some((v, i) => v !== currentlyShown[i]) || currentlyShown.length !== expected.length) rerenderMenu(el, wanted);
      const menu = el.querySelector(".dsh-bloom-menu");
      const trigger = el.querySelector(".dsh-bloom-trigger");
      menu.hidden = false;
      playEnter(menu);
      trigger.setAttribute("aria-expanded", "true");
      syncAppearanceRow(el);
      syncSeasonPill(el);
      placeMenu(el);
      const active = menu.querySelector('.dsh-bloom-option[data-active="true"]') || menu.querySelector(".dsh-bloom-option");
      active?.focus();
    };
    const syncCaption = (variant) => {
      if (!variant) return;
      const name = el.querySelector("[data-caption-name]");
      const poem = el.querySelector("[data-caption-poem]");
      if (name) name.textContent = variantName(variant);
      if (poem) poem.textContent = variantPoem(variant);
    };
    el.addEventListener("pointerover", (e) => {
      const opt = e.target.closest(".dsh-bloom-option");
      syncCaption(opt?.dataset.variant);
    });
    el.addEventListener("focusin", (e) => {
      const opt = e.target.closest(".dsh-bloom-option");
      syncCaption(opt?.dataset.variant);
    });
    el.addEventListener("pointermove", (e) => {
      const swatch = e.target.closest(".dsh-bloom-option__swatch");
      if (!swatch) return;
      const box = swatch.getBoundingClientRect();
      swatch.style.setProperty("--bloom-px", `${e.clientX - box.left}px`);
      swatch.style.setProperty("--bloom-py", `${e.clientY - box.top}px`);
    });
    el.addEventListener("change", (e) => {
      handleDecorChange(e.target);
    });
    el.addEventListener("click", (e) => {
      const target = e.target;
      if (target.closest(".dsh-bloom-close")) {
        closeMenu(el);
        el.querySelector(".dsh-bloom-trigger")?.focus();
        return;
      }
      const diagnose = target.closest(".dsh-bloom-diagnose");
      if (diagnose) {
        e.stopPropagation();
        void copyDiagnostics(diagnose);
        return;
      }
      const feedback = target.closest(".dsh-bloom-feedback");
      if (feedback) {
        try {
          feedback.href = buildFeedbackUrl(formatDiagnosticsMarkdown(), getLang());
        } catch {
        }
        return;
      }
      const more = target.closest(".dsh-bloom-more");
      if (more) {
        const nowOpen = more.getAttribute("aria-expanded") === "true";
        setMoreOpen(el, !nowOpen);
        return;
      }
      if (handleDecorClick(target)) {
        syncSeasonPill(el);
        return;
      }
      const modeBtn = target.closest(".dsh-bloom-appearance__btn[data-mode]");
      if (modeBtn) {
        const rect2 = modeBtn.getBoundingClientRect();
        setMode(modeBtn.dataset.mode, {
          x: Math.round(rect2.left + rect2.width / 2),
          y: Math.round(rect2.top + rect2.height / 2)
        });
        syncAppearanceRow(el);
        return;
      }
      const trigger = e.target.closest(".dsh-bloom-trigger");
      if (trigger) {
        const menu = el.querySelector(".dsh-bloom-menu");
        if (menu.hidden) openMenu();
        else closeMenu(el);
        return;
      }
      const opt = e.target.closest(".dsh-bloom-option");
      if (opt) {
        applyVariant(opt.dataset.variant);
        closeMenu(el);
        el.querySelector(".dsh-bloom-trigger")?.focus();
        return;
      }
    });
    el.addEventListener("keydown", (e) => {
      const menu = el.querySelector(".dsh-bloom-menu");
      const trigger = el.querySelector(".dsh-bloom-trigger");
      const options = [...menu.querySelectorAll(".dsh-bloom-option")];
      const idx = options.indexOf(document.activeElement);
      const meteorChoice = e.target instanceof Element ? e.target.closest("[data-meteor-color]") : null;
      if (meteorChoice && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
        const other = el.querySelector(`[data-meteor-color="${meteorChoice.dataset.meteorColor === "solid" ? "colorful" : "solid"}"]`);
        if (other) {
          e.preventDefault();
          other.click();
          other.focus();
        }
        return;
      }
      if (e.key === "Tab" && !menu.hidden) {
        const stops = Array.from(menu.querySelectorAll('button:not([disabled]), select, a[href], [tabindex="0"]')).filter((node) => node.tabIndex >= 0 && node.getClientRects().length > 0);
        const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
        if (edge && document.activeElement === edge) {
          e.preventDefault();
          closeMenu(el);
          trigger?.focus();
        }
        return;
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        if (e.key === "Escape") {
          closeMenu(el);
          trigger?.focus();
        }
        return;
      }
      if (document.activeElement === trigger && menu.hidden) {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openMenu();
        }
        return;
      }
      if (menu.hidden) return;
      switch (e.key) {
        case "Escape":
          closeMenu(el);
          trigger?.focus();
          break;
        case "ArrowDown":
          e.preventDefault();
          options[(idx + 1) % options.length]?.focus();
          break;
        case "ArrowUp":
          e.preventDefault();
          options[(idx - 1 + options.length) % options.length]?.focus();
          break;
        case "Home":
          e.preventDefault();
          options[0]?.focus();
          break;
        case "End":
          e.preventDefault();
          options[options.length - 1]?.focus();
          break;
        case "Enter":
        case " ":
          if (idx >= 0) {
            e.preventDefault();
            applyVariant(options[idx].dataset.variant);
            closeMenu(el);
            trigger?.focus();
          }
          break;
      }
    });
    el.querySelectorAll(".dsh-bloom-option").forEach((opt) => {
      opt.setAttribute("tabindex", "-1");
    });
    const onOutsideClick = (e) => {
      if (menuTrigger.getAttribute("aria-expanded") === "true" && !el.contains(e.target)) closeMenu(el);
    };
    document.addEventListener("click", onOutsideClick);
    const offAppearance = onAppearanceChange(() => {
      if (disposed) return;
      syncAppearanceRow(el);
    });
    switcherCleanups.set(el, () => {
      disposed = true;
      window.removeEventListener(LANG_CHANGE_EVENT, onLanguageChange);
      document.removeEventListener("click", onOutsideClick);
      offAppearance();
      cancelAnimationFrame(repositionFrame);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("scroll", onViewportChange, true);
      clearMenuPlacement(el);
    });
    return el;
  }
  function mountSwitcher(host, anchor) {
    const el = buildSwitcherEl(readVariant());
    el.dataset.slotted = "true";
    host.append(el);
    const trigger = el.querySelector(".dsh-bloom-trigger");
    let last = "";
    let size = "";
    const position = (covered) => {
      const triggerRect = trigger.getBoundingClientRect();
      const width = Math.ceil(triggerRect.width);
      const height = Math.ceil(triggerRect.height);
      const measured = `${width}|${height}`;
      if (measured !== size) {
        size = measured;
        anchor.style.width = `${width}px`;
        anchor.style.height = `${height}px`;
      }
      const box = anchor.getBoundingClientRect();
      const visibility = box.width && box.height && !covered ? "visible" : "hidden";
      if (el.style.visibility !== visibility) el.style.visibility = visibility;
      if (covered && trigger.getAttribute("aria-expanded") === "true") closeMenu(el);
      const key = `${box.left}|${box.top}|${box.width}|${box.height}|${window.innerWidth}|${window.innerHeight}`;
      if (key === last) return;
      last = key;
      el.style.left = `${box.left}px`;
      el.style.top = `${box.top}px`;
      el.style.setProperty("--bloom-menu-max-h", `${Math.max(160, window.innerHeight - box.bottom - 18)}px`);
      placeMenu(el);
    };
    const stopLayout = watchSwitcherLayout(el, anchor, trigger, position);
    refreshUpdateBadge();
    renderDshUpdate();
    void checkDshLatest();
    return () => {
      stopLayout();
      disposeSwitcher(el);
      el.remove();
      anchor.style.removeProperty("width");
      anchor.style.removeProperty("height");
    };
  }

  // src/starfield.ts
  var FRAME_MS = 1e3 / 30;
  var PRESET_CLUSTERS = {
    galaxy: ["s-tr", "s-bl", "s-amb", "s-galaxy-edge"],
    diagonal: ["s-tr", "s-bl"]
  };
  function visibleStars(stars, preset) {
    const clusters = PRESET_CLUSTERS[preset ?? ""] ?? ["s-tr"];
    return stars.filter((star) => clusters.includes(star.cluster));
  }
  function easing(x1, y1, x2, y2) {
    const at = (a, b, u) => 3 * a * u * (1 - u) ** 2 + 3 * b * u * u * (1 - u) + u ** 3;
    const table = Array.from({ length: 65 }, (_, i) => {
      let lo = 0, hi = 1;
      for (let n = 0; n < 20; n++) {
        const mid = (lo + hi) / 2;
        if (at(x1, x2, mid) < i / 64) lo = mid;
        else hi = mid;
      }
      return at(y1, y2, lo);
    });
    return (t) => {
      const i = Math.min(63, Math.floor(t * 64));
      return table[i] + (table[i + 1] - table[i]) * (t * 64 - i);
    };
  }
  var easeDrift = easing(0.25, 0.6, 0.35, 1);
  var easeInOut = easing(0.42, 0, 0.58, 1);
  var TWINKLE = [[0, 0], [0.2, 1], [0.35, 0.3], [0.55, 1], [0.75, 0.15], [1, 0]];
  var FIREFLY = [[0, 0.24], [0.22, 1], [0.42, 0.4], [0.66, 0.9], [0.84, 0.3], [1, 0.24]];
  function starFrame(star, time, galaxy) {
    const p = (time + star.driftPhase) / star.drift % 1;
    const first = p < 0.25;
    const k = easeDrift(first ? p / 0.25 : (p - 0.25) / 0.75);
    const travel = first ? 0.35 * k : 0.35 + 0.65 * k;
    const scale = first ? 0.3 + 0.6 * k : 0.9 + 0.1 * k;
    const frames = galaxy && (star.cluster === "s-amb" || star.cluster === "s-galaxy-edge") ? FIREFLY : TWINKLE;
    const q = (time + star.twinklePhase) / star.twinkle % 1;
    let i = 1;
    while (q > frames[i][0]) i++;
    const [from, a] = frames[i - 1], [to, b] = frames[i];
    const opacity = star.peak * (a + (b - a) * easeInOut((q - from) / (to - from)));
    return { dx: star.dx * travel, dy: star.dy * travel, scale, opacity };
  }
  function starPaint(star, galaxy, palette) {
    const cosmic = galaxy && (star.cluster === "s-amb" || star.cluster === "s-bl" && star.tint);
    if (cosmic) {
      const color = star.tint ? palette.second : palette.third;
      return { fill: `color-mix(in oklch, ${color} ${star.tint ? 55 : 45}%, #fff)`, glow: color, radius: star.glow * 1.6 };
    }
    if (star.tint) {
      return { fill: `color-mix(in oklch, ${palette.accent} 40%, #fff)`, glow: `color-mix(in oklch, ${palette.accent}, transparent 15%)`, radius: star.glow };
    }
    return { fill: "#fff", glow: "rgba(255, 255, 255, 0.7)", radius: star.glow };
  }
  var disposers = /* @__PURE__ */ new WeakMap();
  function disposeStarfield(layer) {
    disposers.get(layer)?.();
  }
  function mountStarfield(layer, stars) {
    const doc = layer.ownerDocument;
    const view = doc.defaultView;
    const canvas = doc.createElement("canvas");
    canvas.className = "dsh-bloom-starfield";
    layer.append(canvas);
    const ctx = canvas.getContext("2d");
    if (!view || !ctx || !doc.body) return;
    const atlas = doc.createElement("canvas");
    const reduced = view.matchMedia("(prefers-reduced-motion: reduce)");
    let shown = [];
    let cells = [];
    let atlasKey = "";
    let galaxy = false;
    let width = 0, height = 0, dpr = 1;
    let raf = 0, timer2 = 0, last = 0;
    const buildAtlas = () => {
      const style = view.getComputedStyle(doc.body);
      const read = (name, fallback) => style.getPropertyValue(name).trim() || fallback;
      const accent = read("--bloom-accent", "#6b8f71");
      const palette = { accent, second: read("--bloom-motion-2", accent), third: read("--bloom-motion-3", accent) };
      const preset = doc.body.dataset.bloomAmbienceDark;
      const key = JSON.stringify([preset, dpr, palette]);
      if (key === atlasKey) return;
      atlasKey = key;
      galaxy = preset === "galaxy";
      shown = visibleStars(stars, preset);
      const paints = shown.map((star) => starPaint(star, galaxy, palette));
      let x = 0, y = 0, row2 = 0;
      cells = shown.map((star, i) => {
        const size = Math.ceil((star.size + paints[i].radius * 2) * dpr) + 2;
        if (x + size > 1024) {
          x = 0;
          y += row2;
          row2 = 0;
        }
        const cell = { x, y, size };
        x += size;
        row2 = Math.max(row2, size);
        return cell;
      });
      atlas.width = 1024;
      atlas.height = y + row2;
      const paint2 = atlas.getContext("2d");
      if (!paint2) return;
      shown.forEach((star, i) => {
        const { x: left, y: top, size } = cells[i];
        paint2.fillStyle = paints[i].fill;
        paint2.shadowColor = paints[i].glow;
        paint2.shadowBlur = paints[i].radius * dpr;
        paint2.beginPath();
        paint2.arc(left + size / 2, top + size / 2, star.size / 2 * dpr, 0, Math.PI * 2);
        paint2.fill();
      });
    };
    const paint = (time) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      shown.forEach((star, i) => {
        const frame = time === null ? { dx: 0, dy: 0, scale: 1, opacity: 0.4 } : starFrame(star, time, galaxy);
        if (frame.opacity < 0.01) return;
        const left = star.cluster === "s-tr" ? width - star.x - star.size : star.x / 100 * width;
        const top = star.cluster === "s-tr" ? star.y : star.y / 100 * height;
        const { x, y, size } = cells[i];
        const drawn = size * frame.scale;
        ctx.globalAlpha = Math.min(1, frame.opacity);
        ctx.drawImage(
          atlas,
          x,
          y,
          size,
          size,
          (left + star.size / 2 + frame.dx) * dpr - drawn / 2,
          (top + star.size / 2 + frame.dy) * dpr - drawn / 2,
          drawn,
          drawn
        );
      });
    };
    const pixelRatio = () => Math.min(view.devicePixelRatio || 1, 2);
    let winBlurred = false;
    let liveTurn = false;
    let liveTurnAt = 0;
    const frameGap = (now) => {
      if (now - liveTurnAt >= 300) {
        liveTurnAt = now;
        liveTurn = isLiveTurnActive(doc);
      }
      return liveTurn ? FRAME_MS * 2.5 : FRAME_MS;
    };
    const tick = (now) => {
      if (doc.hidden || winBlurred) {
        stop();
        return;
      }
      if (pixelRatio() !== dpr) {
        sync();
        return;
      }
      const gap = frameGap(now);
      if (now - last < gap - 3) {
        raf = view.requestAnimationFrame(tick);
        return;
      }
      last = now;
      paint(now / 1e3);
      schedule2(gap);
    };
    const schedule2 = (gap = FRAME_MS) => {
      timer2 = view.setTimeout(() => {
        raf = view.requestAnimationFrame(tick);
      }, Math.max(8, gap - 12));
    };
    const stop = () => {
      view.clearTimeout(timer2);
      view.cancelAnimationFrame(raf);
      raf = 0;
    };
    const sync = () => {
      stop();
      if (!layer.isConnected) {
        dispose();
        return;
      }
      width = layer.clientWidth;
      height = layer.clientHeight;
      const off = doc.body.dataset.bloomMotion === "off" && !reduced.matches;
      canvas.hidden = off;
      if (!width || !height || off) return;
      dpr = pixelRatio();
      const w = Math.round(width * dpr), h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      buildAtlas();
      if (reduced.matches) paint(null);
      else if (!doc.hidden && !winBlurred) {
        paint(view.performance.now() / 1e3);
        raf = view.requestAnimationFrame(tick);
      }
    };
    const onBlur = () => {
      winBlurred = true;
      stop();
    };
    const onFocus = () => {
      winBlurred = false;
      if (!doc.hidden) sync();
    };
    const onVisibility = () => {
      if (doc.hidden) stop();
      else if (!winBlurred) sync();
    };
    const dispose = () => {
      stop();
      resize.disconnect();
      stopAttributes();
      reduced.removeEventListener("change", sync);
      view.removeEventListener("blur", onBlur);
      view.removeEventListener("focus", onFocus);
      doc.removeEventListener("visibilitychange", onVisibility);
      canvas.width = canvas.height = atlas.width = atlas.height = 0;
      disposers.delete(layer);
    };
    disposers.set(layer, dispose);
    const resize = new view.ResizeObserver(sync);
    resize.observe(layer);
    const stopAttributes = subscribeDomMutations((records) => {
      for (const r of records) {
        if (r.type === "attributes" && r.target === doc.body) {
          const a = r.attributeName;
          if (a === "data-bloom-variant" || a === "data-ds-dark-theme" || a === "data-bloom-ambience-dark" || a === "data-bloom-motion") {
            sync();
            return;
          }
        }
      }
    });
    reduced.addEventListener("change", sync);
    view.addEventListener("blur", onBlur);
    view.addEventListener("focus", onFocus);
    doc.addEventListener("visibilitychange", onVisibility);
  }

  // src/starlight.ts
  function createChoiceStore(suffix, values, fallback) {
    const key = `${STORAGE_KEY}-${suffix}`;
    const isValue = (raw) => typeof raw === "string" && values.includes(raw);
    let current = fallback;
    let pendingWrite = false;
    let priorValue;
    return {
      read() {
        try {
          const stored = localStorage.getItem(key);
          if (pendingWrite && priorValue !== void 0 && priorValue === stored) return current;
          current = isValue(stored) ? stored : fallback;
          pendingWrite = false;
          priorValue = void 0;
        } catch {
        }
        return current;
      },
      write(value) {
        if (!isValue(value)) return false;
        let previous;
        try {
          previous = localStorage.getItem(key);
        } catch {
        }
        current = value;
        try {
          localStorage.setItem(key, value);
          pendingWrite = false;
          priorValue = void 0;
        } catch {
          pendingWrite = true;
          priorValue = previous;
        }
        return true;
      }
    };
  }
  var METEOR_DENSITIES = ["none", "sparse", "standard", "dense"];
  var METEOR_VISIBLE = { none: 0, sparse: 20, standard: 40, dense: Infinity };
  var isMeteorHidden = (density, index) => index >= METEOR_VISIBLE[density];
  var METEOR_SPEEDS = ["slow", "standard", "fast"];
  var METEOR_DENSITY_ATTR = "data-bloom-meteor-density";
  var METEOR_SPEED_ATTR = "data-bloom-meteor-speed";
  var colorModeStore = createChoiceStore("meteor-color-mode", ["colorful", "solid"], "colorful");
  var densityStore = createChoiceStore("meteor-density", METEOR_DENSITIES, "standard");
  var speedStore = createChoiceStore("meteor-speed", METEOR_SPEEDS, "standard");
  var readMeteorColorMode = () => colorModeStore.read();
  var writeMeteorColorMode = (mode) => colorModeStore.write(mode);
  var readMeteorDensity = () => densityStore.read();
  var writeMeteorDensity = (density) => densityStore.write(density);
  var readMeteorSpeed = () => speedStore.read();
  var writeMeteorSpeed = (speed) => speedStore.write(speed);
  function applyChoiceAttr(doc, attr, value) {
    if (!doc.body) return;
    if (value === "standard") doc.body.removeAttribute(attr);
    else doc.body.setAttribute(attr, value);
  }
  function applyMeteorDensity(doc, density) {
    applyChoiceAttr(doc, METEOR_DENSITY_ATTR, density);
    doc.querySelectorAll(".s-met").forEach((meteor, index) => {
      meteor.dataset.meteorIndex = String(index + 1);
      const hidden = isMeteorHidden(density, index);
      meteor.classList.toggle("dsh-bloom-meteor-hidden", hidden);
    });
  }
  function applyMeteorSpeed(doc, speed) {
    applyChoiceAttr(doc, METEOR_SPEED_ATTR, speed);
  }
  var LAYER_ID = "dsh-bloom-sparkles";
  var CORNER_COUNT = 64;
  var CORNER_W = 360;
  var CORNER_H = 220;
  var METEOR_MAX = 60;
  var MOTION_VARS = ["--bloom-motion-1", "--bloom-motion-2", "--bloom-motion-3"];
  function rand(seed) {
    let s = seed >>> 0;
    return () => {
      s = s * 1664525 + 1013904223 >>> 0;
      return s / 4294967296;
    };
  }
  function sampleMotionColor(doc, streamIndex) {
    const view = doc.defaultView;
    if (!view || !doc.body) return "";
    const prop = readMeteorColorMode() === "solid" ? "--bloom-accent" : MOTION_VARS[streamIndex] ?? MOTION_VARS[0];
    return view.getComputedStyle(doc.body).getPropertyValue(prop).trim();
  }
  function createStars(seed = 7) {
    const stars = [];
    const r = rand(seed * 9973 + 17);
    for (let i = 0; i < CORNER_COUNT; i++) {
      const x = 88 + r() * 12;
      const y = -3 + r() * 10;
      const ang = (95 + r() * 90) * Math.PI / 180;
      const k = r();
      const dist = 50 + k * k * 560;
      const big = r() < 0.15;
      const size = big ? 1.8 + r() * 0.9 : 0.7 + r() * 1;
      const star = makeStar(r, "s-tr", size, Math.cos(ang) * dist, Math.sin(ang) * dist * 0.75, 6, 7, 1.1, 1.6, 0.55);
      star.x = CORNER_W - x / 100 * CORNER_W - size;
      star.y = y / 100 * CORNER_H;
      stars.push(star);
    }
    const q = rand(seed * 7919 + 3);
    for (let i = 0; i < 26; i++) {
      const x = 2 + q() * 24;
      const y = 74 + q() * 24;
      const ang = (275 + q() * 85) * Math.PI / 180;
      const dist = 30 + Math.pow(q(), 1.6) * 460;
      stars.push(createParticle(q, x, y, ang, dist, "s-bl"));
    }
    for (let i = 0; i < 28; i++) {
      const x = q() * 100;
      const y = q() * 100;
      const ang = q() * 360 * Math.PI / 180;
      const dist = 25 + q() * 160;
      stars.push(createParticle(q, x, y, ang, dist, "s-amb"));
    }
    for (let i = 0; i < 36; i++) {
      const x = 68 + q() * 31;
      const y = 58 + q() * 40;
      const ang = (150 + q() * 120) * Math.PI / 180;
      const dist = 35 + Math.pow(q(), 1.6) * 420;
      stars.push(createParticle(q, x, y, ang, dist, "s-amb"));
    }
    for (let i = 0; i < 44; i++) {
      const x = 4 + q() * 92;
      const y = 76 + q() * 23;
      const ang = (195 + q() * 150) * Math.PI / 180;
      const dist = 25 + Math.pow(q(), 1.6) * 320;
      stars.push(createParticle(q, x, y, ang, dist, "s-amb"));
    }
    const edge = rand(seed * 104729 + 11);
    for (let i = 0; i < 72; i++) {
      const side = i % 4;
      const along = 2 + edge() * 96;
      const inset = 1 + edge() * 16;
      const x = side === 0 || side === 1 ? along : side === 2 ? inset : 100 - inset;
      const y = side === 2 || side === 3 ? along : side === 0 ? inset : 100 - inset;
      const angle = edge() * 2 * Math.PI;
      const distance = 20 + edge() * 150;
      stars.push(createParticle(edge, x, y, angle, distance, "s-galaxy-edge"));
    }
    return stars;
  }
  function buildSparkles(doc, seed = 7) {
    applyMeteorDensity(doc, readMeteorDensity());
    applyMeteorSpeed(doc, readMeteorSpeed());
    const layer = doc.createElement("div");
    layer.id = LAYER_ID;
    layer.className = "dsh-bloom-sparkles";
    layer.setAttribute("aria-hidden", "true");
    mountStarfield(layer, createStars(seed));
    const m = rand(seed * 6151 + 29);
    for (let i = 0; i < METEOR_MAX; i++) layer.appendChild(makeMeteor(doc, m, i));
    const density = readMeteorDensity();
    layer.querySelectorAll(".s-met").forEach((meteor, index) => {
      meteor.dataset.meteorIndex = String(index + 1);
      const hidden = isMeteorHidden(density, index);
      meteor.classList.toggle("dsh-bloom-meteor-hidden", hidden);
    });
    layer.addEventListener("animationstart", (event) => {
      const el = event.target;
      if (!el || el.tagName !== "B") return;
      const match = /\bm([123])\b/.exec(el.className);
      const color = sampleMotionColor(doc, match ? Number(match[1]) - 1 : 0);
      if (color) el.style.setProperty("--meteor-color", color);
    });
    layer.addEventListener("animationend", (event) => {
      const el = event.target;
      const cycle = cycles.get(el);
      if (!cycle) return;
      el.style.animationDelay = paced(cycle.rest * (doc.body.hasAttribute("data-bloom-snowing") ? 3 : 1));
      el.style.animationName = el.style.animationName ? "" : "bloom-meteor-again";
    });
    layer.addEventListener("animationcancel", (event) => {
      const el = event.target;
      const cycle = cycles.get(el);
      if (cycle) el.style.animationDelay = paced(cycle.first);
    });
    return layer;
  }
  var FLIGHT = 0.24;
  var cycles = /* @__PURE__ */ new WeakMap();
  var paced = (seconds) => `calc(${seconds.toFixed(2)}s * var(--bloom-meteor-pace, 1))`;
  function makeMeteor(doc, r, i) {
    const meteor = doc.createElement("b");
    meteor.className = `s-met m${i % 3 + 1}`;
    meteor.dataset.meteorIndex = String(i + 1);
    const fromTop = r() < 0.62;
    const left = fromTop ? 8 + r() * 100 : 70 + r() * 34;
    const top = fromTop ? -6 + r() * 10 : r() * 62;
    const len = 140 + r() * 200;
    const dur = 4.5 + r() * 7;
    const st = meteor.style;
    st.left = `${left.toFixed(2)}%`;
    st.top = `${top.toFixed(2)}%`;
    st.width = `${len.toFixed(0)}px`;
    st.height = `${(1.8 + r() * 1.4).toFixed(2)}px`;
    st.setProperty("--rot", `${(-28 - r() * 16).toFixed(1)}deg`);
    st.setProperty("--travel", `${(920 + r() * 980).toFixed(0)}px`);
    st.setProperty("--peak", (0.75 + r() * 0.25).toFixed(2));
    const elapsed = r() * dur;
    const first = elapsed < dur * FLIGHT ? -elapsed : dur - elapsed;
    cycles.set(meteor, { first, rest: dur * (1 - FLIGHT) });
    st.animationDuration = paced(dur * FLIGHT);
    st.animationDelay = paced(first);
    const color = sampleMotionColor(doc, i % 3);
    if (color) st.setProperty("--meteor-color", color);
    return meteor;
  }
  function makeStar(r, cluster, size, dx, dy, durBase, durSpan, twBase, twSpan, tintRatio) {
    const peak = 0.35 + r() * 0.65;
    const drift = durBase + r() * durSpan;
    const twinkle = twBase + r() * twSpan;
    const tint = r() < tintRatio;
    return { cluster, tint, size, glow: size * 2.4, x: 0, y: 0, dx, dy, peak, drift, twinkle, driftPhase: r() * drift, twinklePhase: r() * twinkle };
  }
  function createParticle(r, x, y, ang, dist, cluster) {
    const galaxyOnly = cluster === "s-amb" || cluster === "s-galaxy-edge";
    const big = r() < (galaxyOnly ? 0.32 : 0.15);
    const size = big ? 1.8 + r() * 0.9 : 0.7 + r() * 1;
    const star = makeStar(r, cluster, size, Math.cos(ang) * dist, Math.sin(ang) * dist * 0.75, 6.5, 7.5, 1.2, 1.8, 0.55);
    if (galaxyOnly) {
      star.peak = Math.max(0.55, star.peak);
      star.glow = Math.max(3, star.glow);
    }
    star.x = x;
    star.y = y;
    return star;
  }

  // src/liquid-lens.ts
  var SVG_NS = "http://www.w3.org/2000/svg";
  var XLINK_NS = "http://www.w3.org/1999/xlink";
  var LIQUID_LENS_ID = "dsh-bloom-liquid-lens";
  function channelMap(channel) {
    const vertical = channel === "g";
    const color = (v) => vertical ? `rgb(0,${v},0)` : `rgb(${v},0,0)`;
    const stops = [[0, 232], [0.035, 160], [0.08, 128], [0.92, 128], [0.965, 96], [1, 24]];
    const svg = `<svg xmlns="${SVG_NS}" width="128" height="128"><defs><linearGradient id="r" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([at, value]) => `<stop offset="${at}" stop-color="${color(value)}"/>`).join("")}</linearGradient></defs><rect width="128" height="128" fill="url(#r)"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }
  function buildLiquidLens(doc) {
    const svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:fixed;pointer-events:none";
    const defs = doc.createElementNS(SVG_NS, "defs");
    const filter = doc.createElementNS(SVG_NS, "filter");
    filter.id = LIQUID_LENS_ID;
    filter.setAttribute("x", "0%");
    filter.setAttribute("y", "0%");
    filter.setAttribute("width", "100%");
    filter.setAttribute("height", "100%");
    filter.setAttribute("color-interpolation-filters", "sRGB");
    filter.setAttribute("primitiveUnits", "objectBoundingBox");
    for (const channel of ["r", "g"]) {
      const image = doc.createElementNS(SVG_NS, "feImage");
      image.setAttribute("href", channelMap(channel));
      image.setAttributeNS(XLINK_NS, "xlink:href", channelMap(channel));
      image.setAttribute("width", "1");
      image.setAttribute("height", "1");
      image.setAttribute("preserveAspectRatio", "none");
      image.setAttribute("result", channel);
      filter.append(image);
    }
    const map = doc.createElementNS(SVG_NS, "feComposite");
    for (const [key, value] of Object.entries({ in: "r", in2: "g", operator: "arithmetic", k2: "1", k3: "1", result: "lens" })) map.setAttribute(key, value);
    const neutral = doc.createElementNS(SVG_NS, "feComponentTransfer");
    neutral.setAttribute("in", "lens");
    neutral.setAttribute("result", "neutral");
    for (const channel of ["R", "G"]) {
      const transfer = doc.createElementNS(SVG_NS, `feFunc${channel}`);
      transfer.setAttribute("type", "linear");
      transfer.setAttribute("slope", "1");
      transfer.setAttribute("intercept", String(0.5 - 128 / 255));
      neutral.append(transfer);
    }
    const bend = doc.createElementNS(SVG_NS, "feDisplacementMap");
    for (const [key, value] of Object.entries({ in: "SourceGraphic", in2: "neutral", scale: "0.016", xChannelSelector: "R", yChannelSelector: "G" })) bend.setAttribute(key, value);
    filter.append(map, neutral, bend);
    defs.append(filter);
    svg.append(defs);
    return svg;
  }

  // src/fog.ts
  var NS = "http://www.w3.org/2000/svg";
  var PREFIX = "dsh-bloom-fog-";
  function element(doc, name, attrs = {}) {
    const node = doc.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    return node;
  }
  function buildFogDefinitions(doc) {
    const svg = element(doc, "svg", { width: 0, height: 0, "aria-hidden": "true", focusable: "false" });
    svg.style.cssText = "position:fixed;pointer-events:none";
    const defs = element(doc, "defs");
    const gradient = element(doc, "radialGradient", { id: `${PREFIX}soft` });
    for (const [offset, opacity] of [["0%", ".50"], ["25%", ".40"], ["65%", ".12"], ["100%", "0"]]) {
      gradient.append(element(doc, "stop", { offset, "stop-color": "white", "stop-opacity": opacity }));
    }
    const noise = element(doc, "filter", { id: `${PREFIX}noise`, filterUnits: "userSpaceOnUse", primitiveUnits: "userSpaceOnUse", x: "-.15", y: "-.15", width: "1.3", height: "1.3", "color-interpolation-filters": "sRGB" });
    noise.append(
      element(doc, "feTurbulence", { type: "fractalNoise", baseFrequency: "8 10", numOctaves: 2, seed: 13, result: "texture" }),
      element(doc, "feDisplacementMap", { in: "SourceGraphic", in2: "texture", scale: ".09", xChannelSelector: "R", yChannelSelector: "G", result: "broken" }),
      element(doc, "feColorMatrix", { in: "texture", type: "matrix", values: "0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.4 0 0 0 -.25", result: "grain" }),
      element(doc, "feComposite", { in: "broken", in2: "grain", operator: "in" })
    );
    defs.append(gradient, noise);
    const masks = Object.fromEntries(["stream", "wash", "clear"].map((name) => {
      const mask = element(doc, "mask", { id: `${PREFIX}${name}`, maskUnits: "objectBoundingBox", maskContentUnits: "objectBoundingBox", x: 0, y: 0, width: 1, height: 1, "mask-type": "luminance" });
      defs.append(mask);
      return [name, mask];
    }));
    const fields = {
      stream: [[0.12, 0.18, 0.27, 0.19, 1], [0.87, 0.82, 0.27, 0.19, 0.85]],
      wash: [[0.24, 0.1, 0.24, 0.15, 0.9], [0.78, 0.13, 0.22, 0.16, 0.85], [0.2, 0.88, 0.22, 0.15, 0.8], [0.78, 0.89, 0.23, 0.15, 0.85]],
      clear: [[-0.02, 0.34, 0.21, 0.3, 0.55], [1.02, 0.66, 0.21, 0.3, 0.55]]
    };
    for (const [name, shapes] of Object.entries(fields)) {
      const group = element(doc, "g", { filter: `url(#${PREFIX}noise)` });
      for (const [cx, cy, rx, ry, opacity] of shapes) {
        group.append(element(doc, "ellipse", { cx, cy, rx, ry, opacity, fill: `url(#${PREFIX}soft)` }));
      }
      masks[name].append(group);
    }
    svg.append(defs);
    return svg;
  }

  // src/typing.ts
  var TYPING_ATTR = "data-bloom-typing";
  var TYPING_SPARKS_ID = "dsh-bloom-typing-sparks";
  var CANVAS_CLASS = "dsh-bloom-typing-canvas";
  var IDLE_MS = 900;
  var HALO_REST_ATTR = "data-bloom-halo-rest";
  var HALO_ACTIVE_MS = 15e3;
  var SPARK_THROTTLE_MS = 32;
  var LIVE_TURN_FRAME_MS = 66;
  var LIVE_TURN_CHECK_MS = 250;
  var IME_DUP_WINDOW_MS = 40;
  var SEND_BURST_COUNT = 14;
  var SEND_BURST_COOLDOWN_MS = 120;
  var MAX_ACTIVE_SPARKS = 96;
  var SPRITE_SIZE = 24;
  var MAX_SPRITE_CACHE = 16;
  var CANVAS_PAD_X = 48;
  var CANVAS_PAD_TOP = 76;
  var CANVAS_PAD_BOTTOM = 64;
  var DIRTY_PAD = 3;
  var SEASON_SPARKS = {
    winter: {
      dark: ["rgba(244, 249, 255, 0.96)", "#cde6ff", "#a7d4ff"],
      light: ["#5a9fd4", "#8cc2eb"]
    },
    spring: {
      dark: ["rgba(232, 255, 246, 0.94)", "#8de2c6", "#64c8a8"],
      light: ["#2f9b78", "#5dc2a0"]
    },
    summer: {
      dark: ["rgba(255, 248, 224, 0.95)", "#ffd978", "#84d2ff"],
      light: ["#d89b28", "#4ea9e8"]
    },
    autumn: {
      dark: ["rgba(255, 238, 212, 0.94)", "#f5b864", "#e58f48"],
      light: ["#c97b24", "#e09b44"]
    }
  };
  var disposeCurrent;
  function buildTypingSparksLayer(doc) {
    const el = doc.createElement("div");
    el.id = TYPING_SPARKS_ID;
    el.className = TYPING_SPARKS_ID;
    el.setAttribute("aria-hidden", "true");
    return el;
  }
  function isComposerInput(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (el.closest('[class*="_composer"]') === null) return false;
    if (el.hasAttribute("data-composer-input")) return true;
    const tag = el.tagName;
    if (tag === "TEXTAREA") return true;
    if (tag === "INPUT") {
      const type = el.type;
      return type === "text" || type === "search" || type === "email";
    }
    return el.isContentEditable;
  }
  function resolveEventElement(target) {
    if (target instanceof HTMLElement) return target;
    if (target instanceof Node) return target.parentElement;
    return null;
  }
  function isEditableComposerInput(el) {
    if (!isComposerInput(el)) return false;
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
      return !el.disabled && !el.readOnly;
    }
    return el.isContentEditable;
  }
  function setTyping(on) {
    const body = document.body;
    if (!body) return;
    if (on) body.setAttribute(TYPING_ATTR, "true");
    else body.removeAttribute(TYPING_ATTR);
  }
  function clamp2(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }
  function estimateCaretX(target, cardRect) {
    if (target instanceof HTMLTextAreaElement || target instanceof HTMLInputElement) {
      const len = target.value.length;
      const pos = target.selectionStart ?? len;
      const ratio = len > 0 ? clamp2(pos / Math.max(len, 28), 0.08, 0.92) : 0.16;
      return cardRect.left + cardRect.width * ratio;
    }
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && target.contains(sel.anchorNode)) {
      const rect2 = sel.getRangeAt(0).getBoundingClientRect();
      if (rect2.left > 0) return clamp2(rect2.left, cardRect.left + 12, cardRect.right - 12);
    }
    return cardRect.left + cardRect.width * (0.2 + Math.random() * 0.6);
  }
  function findComposerInput(root) {
    const candidate = root.querySelector('[data-composer-input], textarea, [contenteditable="true"], input[type="text"], input[type="search"], input[type="email"]');
    return candidate && isComposerInput(candidate) ? candidate : null;
  }
  function isSendingPhase(phase) {
    return phase === "sending";
  }
  function composerBand(cardRect) {
    return {
      left: cardRect.left - CANVAS_PAD_X,
      top: cardRect.top - CANVAS_PAD_TOP,
      right: cardRect.right + CANVAS_PAD_X,
      bottom: cardRect.top + CANVAS_PAD_BOTTOM
    };
  }
  function moteBounds(m) {
    const pad = Math.ceil(m.size * 0.5 + m.glow * 0.55) + DIRTY_PAD;
    const reachX = Math.abs(m.dx) + Math.abs(m.sway) * 1.4 + pad;
    return {
      left: m.x - reachX,
      top: m.y + m.rise - pad,
      right: m.x + reachX,
      bottom: m.y + m.fall + pad
    };
  }
  function unionRect(a, b) {
    if (!a) return { ...b };
    return {
      left: Math.min(a.left, b.left),
      top: Math.min(a.top, b.top),
      right: Math.max(a.right, b.right),
      bottom: Math.max(a.bottom, b.bottom)
    };
  }
  function clampRectToViewport(rect2) {
    const vw = Math.max(1, window.innerWidth);
    const vh = Math.max(1, window.innerHeight);
    const left = clamp2(Math.floor(rect2.left), 0, vw - 1);
    const top = clamp2(Math.floor(rect2.top), 0, vh - 1);
    const right = clamp2(Math.ceil(rect2.right), left + 1, vw);
    const bottom = clamp2(Math.ceil(rect2.bottom), top + 1, vh);
    return { left, top, right, bottom };
  }
  function rectContains(outer, inner) {
    return outer.left <= inner.left && outer.top <= inner.top && outer.right >= inner.right && outer.bottom >= inner.bottom;
  }
  function readInputLength(el) {
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) return el.value.length;
    return (el.textContent ?? "").trim().length;
  }
  function resolveBurstCount(e) {
    if (e.type === "compositionend") {
      const text2 = e.data ?? "";
      return Math.min(18, 7 + Math.ceil(text2.length * 0.35));
    }
    if (!(e instanceof InputEvent)) return 7;
    const text = e.data ?? "";
    if (text.length > 1) return Math.min(18, 7 + Math.ceil(text.length * 0.35));
    if (e.inputType.startsWith("delete") || e.inputType === "historyUndo") return 4;
    return 7 + Math.floor(Math.random() * 4);
  }
  function sampleSparkPalette() {
    const body = document.body;
    if (!body) return { key: "fallback", season: null, colors: ["#ffffff", "#9dc2ff", "#9fe0d6"] };
    const dark = body.hasAttribute("data-ds-dark-theme");
    const style = getComputedStyle(body);
    const accent = style.getPropertyValue("--bloom-accent").trim() || "#6b8f71";
    const m1 = style.getPropertyValue("--bloom-motion-1").trim() || accent;
    const m2 = style.getPropertyValue("--bloom-motion-2").trim() || accent;
    const frostOn = readFrostEnabled();
    if (frostOn) {
      const season = resolveSeason();
      const tones = dark ? SEASON_SPARKS[season].dark : SEASON_SPARKS[season].light;
      const colors2 = dark ? [...tones, m1] : [...tones, m1, accent];
      return { key: `${dark ? "d" : "l"}:${season}:${accent}:${m1}`, season, colors: colors2 };
    }
    const colors = dark ? ["rgba(255, 255, 255, 0.95)", m1, m2, accent] : [m1, m2, accent, m1];
    return { key: `${dark ? "d" : "l"}:off:${accent}:${m1}:${m2}`, season: null, colors };
  }
  function bakeMoteSprite(color) {
    const c = document.createElement("canvas");
    c.width = SPRITE_SIZE;
    c.height = SPRITE_SIZE;
    const sctx = c.getContext("2d");
    if (!sctx || typeof sctx.createRadialGradient !== "function") return null;
    const half = SPRITE_SIZE / 2;
    const g = sctx.createRadialGradient(half, half, 0, half, half, half);
    g.addColorStop(0, color);
    g.addColorStop(0.34, color);
    g.addColorStop(0.62, "rgba(255, 255, 255, 0)");
    g.addColorStop(1, "rgba(255, 255, 255, 0)");
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
    return c;
  }
  function initTypingGlow() {
    if (typeof document === "undefined") return () => {
    };
    disposeCurrent?.();
    let idleTimer;
    let haloTimer;
    let emitRafId = 0;
    let animRafId = 0;
    let resizeRafId = 0;
    let lastEmitAt = 0;
    let lastPaintAt = 0;
    let lastImeCommitAt = 0;
    let lastSendBurstAt = 0;
    let liveTurnAt = 0;
    let liveTurn = false;
    let winBlurred = false;
    let pendingBurst = 0;
    let pendingWideBurst = false;
    let pendingTarget = null;
    let lastCard = null;
    let toneSeq = 0;
    let ownsLayer = false;
    let paletteFastKey = "";
    let paletteKey = "";
    let paletteSeason = null;
    let paletteCache = [];
    let paletteAt = 0;
    let canvas = null;
    let ctx = null;
    let canvasX = 0;
    let canvasY = 0;
    let canvasW = 0;
    let canvasH = 0;
    let canvasDpr = 1;
    let dirtyRect = null;
    const phaseByInput = /* @__PURE__ */ new WeakMap();
    const sendingByButton = /* @__PURE__ */ new WeakSet();
    const spriteCache = /* @__PURE__ */ new Map();
    const motes = [];
    const clearIdle = () => {
      if (idleTimer !== void 0) {
        window.clearTimeout(idleTimer);
        idleTimer = void 0;
      }
    };
    const deactivateHorizon = () => {
      const layer = document.getElementById(TYPING_SPARKS_ID);
      const horizon = layer?.querySelector(".dsh-bloom-typing-horizon");
      if (horizon) horizon.removeAttribute("data-active");
    };
    const getOrCreateLayer = () => {
      const matches = Array.from(document.querySelectorAll(`#${TYPING_SPARKS_ID}`));
      const existing = matches.find((el) => el.closest(".dsh-bloom-overlay") !== null) ?? matches[0];
      if (existing) {
        for (const el of matches) {
          if (el !== existing) el.remove();
        }
        if (existing.closest(".dsh-bloom-overlay") !== null) ownsLayer = false;
        return existing;
      }
      const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
      if (!host) return null;
      const created = buildTypingSparksLayer(document);
      host.appendChild(created);
      ownsLayer = true;
      return created;
    };
    const computeRequiredRect = (cardRect) => {
      let bounds = cardRect && cardRect.width > 0 && cardRect.height > 0 ? composerBand(cardRect) : null;
      for (let i = 0; i < motes.length; i++) {
        bounds = unionRect(bounds, moteBounds(motes[i]));
      }
      if (!bounds) return { left: 0, top: 0, right: 1, bottom: 1 };
      return clampRectToViewport(bounds);
    };
    const fitCanvas = (cv, targetRect, allowShrink) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = Math.max(1, window.innerWidth);
      const vh = Math.max(1, window.innerHeight);
      let rect2 = targetRect;
      if (!allowShrink && canvasW > 0 && canvasH > 0) {
        const current = { left: canvasX, top: canvasY, right: canvasX + canvasW, bottom: canvasY + canvasH };
        if (dpr === canvasDpr && current.right <= vw && current.bottom <= vh && rectContains(current, targetRect)) {
          return false;
        }
        rect2 = clampRectToViewport(unionRect(current, targetRect));
      }
      const x = rect2.left;
      const y = rect2.top;
      const w = Math.max(1, rect2.right - rect2.left);
      const h = Math.max(1, rect2.bottom - rect2.top);
      const pw = Math.max(1, Math.round(w * dpr));
      const ph = Math.max(1, Math.round(h * dpr));
      const resized = cv.width !== pw || cv.height !== ph;
      const moved = x !== canvasX || y !== canvasY || w !== canvasW || h !== canvasH || dpr !== canvasDpr;
      if (!resized && !moved) return false;
      cv.style.left = `${x}px`;
      cv.style.top = `${y}px`;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      if (resized) {
        cv.width = pw;
        cv.height = ph;
        dirtyRect = null;
      } else if (ctx) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, cv.width, cv.height);
        dirtyRect = null;
      }
      canvasX = x;
      canvasY = y;
      canvasW = w;
      canvasH = h;
      canvasDpr = dpr;
      return true;
    };
    const ensureCanvas = (layer, cardRect) => {
      if (!canvas || !canvas.isConnected || canvas.parentElement !== layer) {
        const existing = layer.querySelector(`canvas.${CANVAS_CLASS}`);
        canvas = existing ?? document.createElement("canvas");
        canvas.className = CANVAS_CLASS;
        if (!canvas.parentElement) layer.appendChild(canvas);
        ctx = canvas.getContext("2d");
        canvasX = 0;
        canvasY = 0;
        canvasW = 0;
        canvasH = 0;
        dirtyRect = null;
      }
      const cleared = fitCanvas(canvas, computeRequiredRect(cardRect), motes.length === 0);
      return { cv: canvas, cleared };
    };
    const syncCountAttr = () => {
      if (canvas) canvas.dataset.sparkCount = String(motes.length);
    };
    const clearDirty = () => {
      if (!ctx || !dirtyRect || canvasW <= 0 || canvasH <= 0) {
        dirtyRect = null;
        return;
      }
      const cl = Math.max(canvasX, Math.floor(dirtyRect.left) - DIRTY_PAD);
      const ct = Math.max(canvasY, Math.floor(dirtyRect.top) - DIRTY_PAD);
      const cr = Math.min(canvasX + canvasW, Math.ceil(dirtyRect.right) + DIRTY_PAD);
      const cb = Math.min(canvasY + canvasH, Math.ceil(dirtyRect.bottom) + DIRTY_PAD);
      if (cr > cl && cb > ct) {
        ctx.setTransform(canvasDpr, 0, 0, canvasDpr, -canvasX * canvasDpr, -canvasY * canvasDpr);
        ctx.clearRect(cl, ct, cr - cl, cb - ct);
      }
      dirtyRect = null;
    };
    const stopAnim = () => {
      if (animRafId !== 0) {
        window.cancelAnimationFrame(animRafId);
        animRafId = 0;
      }
      clearDirty();
      syncCountAttr();
    };
    const getSprite = (color) => {
      if (spriteCache.has(color)) return spriteCache.get(color) ?? null;
      if (spriteCache.size >= MAX_SPRITE_CACHE) spriteCache.clear();
      const sprite = bakeMoteSprite(color);
      spriteCache.set(color, sprite);
      return sprite;
    };
    const renderFrame = (now) => {
      animRafId = 0;
      if (!ctx || !canvas || !canvas.isConnected || motes.length === 0 || !isMotionAllowed() || document.hidden || winBlurred) {
        motes.length = 0;
        stopAnim();
        return;
      }
      if (now - liveTurnAt >= LIVE_TURN_CHECK_MS) {
        liveTurnAt = now;
        liveTurn = isLiveTurnActive();
      }
      if (liveTurn && lastPaintAt > 0 && now - lastPaintAt < LIVE_TURN_FRAME_MS) {
        animRafId = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastPaintAt = now;
      clearDirty();
      ctx.setTransform(canvasDpr, 0, 0, canvasDpr, -canvasX * canvasDpr, -canvasY * canvasDpr);
      const canDrawImage = typeof ctx.drawImage === "function";
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      let write = 0;
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const t = (now - m.birth) / m.dur;
        if (t >= 1) continue;
        motes[write++] = m;
        let alpha;
        let scale;
        let offX;
        let offY;
        if (t < 0.16) {
          const p = t / 0.16;
          const ease = 1 - Math.pow(1 - p, 2);
          alpha = m.peak * ease;
          scale = 0.45 + 0.55 * ease;
          offX = m.dx * 0.3 * ease;
          offY = m.rise * ease;
        } else if (t < 0.58) {
          const p = (t - 0.16) / 0.42;
          const ease = p * (2 - p);
          alpha = m.peak * (1 - 0.22 * ease);
          scale = 1 - 0.06 * ease;
          offX = m.dx * (0.3 + 0.38 * ease) + m.sway * ease;
          offY = m.rise * (1 - 0.7 * ease) + m.fall * 0.48 * ease;
        } else {
          const p = (t - 0.58) / 0.42;
          const ease = 1 - Math.pow(1 - p, 2);
          alpha = m.peak * 0.78 * (1 - ease);
          scale = 0.94 - 0.44 * ease;
          offX = m.dx * (0.68 + 0.32 * ease) + m.sway * (1 + 0.4 * ease);
          offY = m.rise * 0.3 * (1 - ease) + m.fall * (0.48 + 0.52 * ease);
        }
        if (alpha <= 0.01) continue;
        const px = m.x + offX;
        const py = m.y + offY;
        const r = Math.max(0.45, m.size * scale * 0.5);
        const sprite = canDrawImage ? getSprite(m.color) : null;
        const drawR = sprite ? r + m.glow * 0.55 : r + m.glow * 0.45;
        if (px + drawR <= 0 || py + drawR <= 0 || px - drawR >= vw || py - drawR >= vh) continue;
        if (px - drawR < minX) minX = px - drawR;
        if (py - drawR < minY) minY = py - drawR;
        if (px + drawR > maxX) maxX = px + drawR;
        if (py + drawR > maxY) maxY = py + drawR;
        if (sprite) {
          ctx.globalAlpha = alpha;
          ctx.drawImage(sprite, px - drawR, py - drawR, drawR * 2, drawR * 2);
        } else {
          ctx.globalAlpha = alpha * 0.35;
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(px, py, drawR, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      motes.length = write;
      ctx.globalAlpha = 1;
      if (minX <= maxX && minY <= maxY) {
        dirtyRect = { left: minX, top: minY, right: maxX, bottom: maxY };
      }
      syncCountAttr();
      if (motes.length > 0) {
        animRafId = window.requestAnimationFrame(renderFrame);
      } else {
        lastPaintAt = 0;
        stopAnim();
      }
    };
    const emitSparks = () => {
      emitRafId = 0;
      const target = pendingTarget;
      const count = pendingBurst;
      const wideBurst = pendingWideBurst;
      pendingTarget = null;
      pendingBurst = 0;
      pendingWideBurst = false;
      if (!target || !target.isConnected || count <= 0) return;
      if (!isMotionAllowed() || document.hidden || winBlurred) return;
      const composer = target.closest('[class*="_composer"]');
      const card = composer?.querySelector('div[class*="_card"]') ?? composer ?? target;
      const cardRect = card.getBoundingClientRect();
      if (cardRect.width <= 0 || cardRect.height <= 0) return;
      lastCard = card;
      const topEdge = cardRect.top;
      const caretX = estimateCaretX(target, cardRect);
      const layer = getOrCreateLayer();
      if (!layer) return;
      let horizon = layer.querySelector(".dsh-bloom-typing-horizon");
      if (!horizon) {
        horizon = document.createElement("span");
        horizon.className = "dsh-bloom-typing-horizon";
        layer.appendChild(horizon);
      }
      horizon.style.left = `${cardRect.left.toFixed(1)}px`;
      horizon.style.top = `${topEdge.toFixed(1)}px`;
      horizon.style.width = `${cardRect.width.toFixed(1)}px`;
      horizon.dataset.active = "true";
      const hadMotes = motes.length > 0;
      const { cv, cleared } = ensureCanvas(layer, cardRect);
      const now = performance.now();
      const body = document.body;
      const fastKey = `${body?.hasAttribute("data-ds-dark-theme") ? "d" : "l"}:${readFrostEnabled() ? resolveSeason() : "off"}`;
      if (paletteCache.length === 0 || fastKey !== paletteFastKey || now - paletteAt > 400) {
        const next = sampleSparkPalette();
        paletteFastKey = fastKey;
        if (next.key !== paletteKey) {
          paletteKey = next.key;
          paletteSeason = next.season;
          paletteCache = next.colors;
          spriteCache.clear();
        }
        paletteAt = now;
      }
      if (paletteSeason) cv.dataset.season = paletteSeason;
      else delete cv.dataset.season;
      const overflow = motes.length + count - MAX_ACTIVE_SPARKS;
      if (overflow > 0) motes.splice(0, Math.min(overflow, motes.length));
      const focusCount = wideBurst ? 0 : Math.ceil(count * 0.42);
      for (let i = 0; i < count; i++) {
        const x = i < focusCount ? clamp2(caretX + (Math.random() - 0.5) * 110, cardRect.left + 8, cardRect.right - 8) : cardRect.left + (0.02 + Math.random() * 0.96) * cardRect.width;
        const size = Math.random() < 0.2 ? 1.9 + Math.random() * 0.7 : 0.9 + Math.random() * 0.9;
        const spawnLift = wideBurst ? 2 + Math.random() * 24 : 4 + Math.pow(Math.random(), 0.9) * 44;
        const tone = toneSeq++ % paletteCache.length;
        motes.push({
          x,
          y: topEdge - spawnLift,
          size,
          dx: (Math.random() - 0.5) * (wideBurst ? 26 : 16),
          rise: -(3 + Math.random() * 10),
          fall: (wideBurst ? 22 : 16) + Math.random() * 28,
          sway: (Math.random() - 0.5) * 18,
          peak: 0.48 + Math.random() * 0.46,
          glow: size * 1.4,
          birth: now,
          dur: 1400 + Math.random() * 900,
          color: paletteCache[tone] ?? "#ffffff"
        });
      }
      syncCountAttr();
      lastEmitAt = now;
      if (cleared && hadMotes) {
        if (animRafId !== 0) {
          window.cancelAnimationFrame(animRafId);
          animRafId = 0;
        }
        lastPaintAt = 0;
        renderFrame(now);
      } else if (animRafId === 0 && motes.length > 0) {
        lastPaintAt = 0;
        animRafId = window.requestAnimationFrame(renderFrame);
      }
    };
    const scheduleIdle = () => {
      clearIdle();
      idleTimer = window.setTimeout(() => {
        idleTimer = void 0;
        setTyping(false);
        deactivateHorizon();
      }, IDLE_MS);
    };
    const wakeHalo = () => {
      window.clearTimeout(haloTimer);
      document.body?.removeAttribute(HALO_REST_ATTR);
      haloTimer = window.setTimeout(() => document.body?.setAttribute(HALO_REST_ATTR, ""), HALO_ACTIVE_MS);
    };
    const onFocusIn = (e) => {
      if (isComposerInput(e.target)) wakeHalo();
    };
    const queueSparks = (target, count, wide = false) => {
      if (!isMotionAllowed() || document.hidden || winBlurred) return;
      const now = performance.now();
      if (emitRafId === 0) {
        if (!wide && lastEmitAt > 0 && now - lastEmitAt < SPARK_THROTTLE_MS) return;
        pendingBurst = count;
        pendingWideBurst = wide;
        pendingTarget = target;
        emitRafId = window.requestAnimationFrame(emitSparks);
        return;
      }
      pendingBurst = Math.max(pendingBurst, count);
      if (wide) pendingWideBurst = true;
      pendingTarget = target;
    };
    const triggerSendBurst = (target) => {
      if (!readEdgeGlowEnabled()) return;
      const now = performance.now();
      if (lastSendBurstAt > 0 && now - lastSendBurstAt < SEND_BURST_COOLDOWN_MS) return;
      lastSendBurstAt = now;
      wakeHalo();
      scheduleIdle();
      queueSparks(target, SEND_BURST_COUNT, true);
    };
    const onInput = (e) => {
      if (!isComposerInput(e.target)) return;
      wakeHalo();
      if (!readEdgeGlowEnabled()) return;
      const isComposing = e instanceof InputEvent && (e.isComposing || e.inputType === "insertCompositionText" || e.inputType === "deleteByComposition");
      setTyping(true);
      scheduleIdle();
      if (isComposing) return;
      const isDelete = e instanceof InputEvent && (e.inputType.startsWith("delete") || e.inputType === "historyUndo");
      const now = performance.now();
      if (!isDelete && lastImeCommitAt > 0 && now - lastImeCommitAt < IME_DUP_WINDOW_MS) return;
      queueSparks(e.target, resolveBurstCount(e));
    };
    const onCompositionEnd = (e) => {
      if (!isComposerInput(e.target)) return;
      lastImeCommitAt = performance.now();
      const data = e.data ?? "";
      if (!data.trim()) return;
      wakeHalo();
      if (!readEdgeGlowEnabled()) return;
      setTyping(true);
      scheduleIdle();
      queueSparks(e.target, resolveBurstCount(e));
    };
    const queueDeleteSparks = (target) => {
      wakeHalo();
      if (!readEdgeGlowEnabled()) return;
      setTyping(true);
      scheduleIdle();
      queueSparks(target, 4);
    };
    const onKeyDown = (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (!isEditableComposerInput(e.target)) return;
      const isDeleteKey = e.key === "Backspace" || e.key === "Delete";
      const isUndoKey = (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "z";
      if (!isDeleteKey && !isUndoKey) return;
      if (readInputLength(e.target) === 0) return;
      queueDeleteSparks(e.target);
    };
    const onCut = (e) => {
      const el = resolveEventElement(e.target);
      if (!isEditableComposerInput(el)) return;
      const composer = el.closest('[class*="_composer"]');
      const root = (composer && findComposerInput(composer)) ?? el;
      if (readInputLength(root) === 0) return;
      queueDeleteSparks(root);
    };
    const stopDomObserver = subscribeDomMutations((records) => {
      for (const rec of records) {
        if (rec.type !== "attributes" || !(rec.target instanceof HTMLElement)) continue;
        if (rec.attributeName === "data-phase" && isComposerInput(rec.target)) {
          const nextPhase = rec.target.getAttribute("data-phase") ?? "";
          const prevPhase = phaseByInput.get(rec.target) ?? "";
          phaseByInput.set(rec.target, nextPhase);
          if (isSendingPhase(nextPhase) && !isSendingPhase(prevPhase)) {
            triggerSendBurst(rec.target);
          }
        } else if (rec.attributeName === "data-sending") {
          const sending = rec.target.hasAttribute("data-sending");
          const wasSending = sendingByButton.has(rec.target);
          if (sending) sendingByButton.add(rec.target);
          else sendingByButton.delete(rec.target);
          if (!sending || wasSending) continue;
          const composer = rec.target.closest('[class*="_composer"]');
          if (!composer || !rec.target.matches('button[class*="_primary"]')) continue;
          const input = findComposerInput(composer);
          if (input) triggerSendBurst(input);
        }
      }
    });
    const findActiveCard = () => {
      if (lastCard && lastCard.isConnected) return lastCard;
      const composer = document.querySelector('[class*="_composer"]');
      if (!composer) return null;
      const card = composer.querySelector('div[class*="_card"]') ?? composer;
      lastCard = card;
      return card;
    };
    const onWinResize = () => {
      if (resizeRafId !== 0) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        const activeCard = findActiveCard();
        const cardRect = activeCard ? activeCard.getBoundingClientRect() : null;
        const layer = document.getElementById(TYPING_SPARKS_ID);
        const horizon = layer?.querySelector(".dsh-bloom-typing-horizon");
        if (horizon && cardRect && cardRect.width > 0) {
          horizon.style.left = `${cardRect.left.toFixed(1)}px`;
          horizon.style.top = `${cardRect.top.toFixed(1)}px`;
          horizon.style.width = `${cardRect.width.toFixed(1)}px`;
        }
        if (canvas && canvas.isConnected) {
          const cleared = fitCanvas(canvas, computeRequiredRect(cardRect), motes.length === 0);
          if (cleared && motes.length > 0) {
            if (animRafId !== 0) {
              window.cancelAnimationFrame(animRafId);
              animRafId = 0;
            }
            lastPaintAt = 0;
            renderFrame(performance.now());
          }
        }
      });
    };
    const onFocusOut = (e) => {
      if (!isComposerInput(e.target)) return;
      clearIdle();
      setTyping(false);
      deactivateHorizon();
    };
    const onWinBlur = () => {
      winBlurred = true;
      lastEmitAt = 0;
      pendingBurst = 0;
      pendingWideBurst = false;
      pendingTarget = null;
      clearIdle();
      setTyping(false);
      deactivateHorizon();
      if (emitRafId !== 0) {
        window.cancelAnimationFrame(emitRafId);
        emitRafId = 0;
      }
      motes.length = 0;
      stopAnim();
    };
    const onWinFocus = () => {
      winBlurred = false;
    };
    document.addEventListener("input", onInput, true);
    document.addEventListener("compositionend", onCompositionEnd, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("cut", onCut, true);
    document.addEventListener("focusout", onFocusOut, true);
    document.addEventListener("focusin", onFocusIn, true);
    window.addEventListener("blur", onWinBlur);
    window.addEventListener("focus", onWinFocus);
    window.addEventListener("resize", onWinResize, { passive: true });
    wakeHalo();
    const dispose = () => {
      stopDomObserver();
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("compositionend", onCompositionEnd, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("cut", onCut, true);
      document.removeEventListener("focusout", onFocusOut, true);
      document.removeEventListener("focusin", onFocusIn, true);
      window.removeEventListener("blur", onWinBlur);
      window.removeEventListener("focus", onWinFocus);
      window.removeEventListener("resize", onWinResize);
      window.clearTimeout(haloTimer);
      document.body?.removeAttribute(HALO_REST_ATTR);
      clearIdle();
      if (emitRafId !== 0) {
        window.cancelAnimationFrame(emitRafId);
        emitRafId = 0;
      }
      if (resizeRafId !== 0) {
        window.cancelAnimationFrame(resizeRafId);
        resizeRafId = 0;
      }
      motes.length = 0;
      spriteCache.clear();
      stopAnim();
      pendingTarget = null;
      lastCard = null;
      pendingBurst = 0;
      pendingWideBurst = false;
      canvas = null;
      ctx = null;
      canvasX = 0;
      canvasY = 0;
      canvasW = 0;
      canvasH = 0;
      dirtyRect = null;
      setTyping(false);
      const layer = document.getElementById(TYPING_SPARKS_ID);
      if (layer) {
        if (ownsLayer) layer.remove();
        else layer.replaceChildren();
      }
      if (disposeCurrent === dispose) disposeCurrent = void 0;
    };
    disposeCurrent = dispose;
    return dispose;
  }

  // src/ripple.ts
  var RIPPLES_ID = "dsh-bloom-ripples";
  var RIPPLE_THROTTLE_MS = 60;
  var CELL_W = 8;
  var CELL_H = 15;
  var FONT_SIZE = 10;
  var GLYPHS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var DIGITS_LEN = 10;
  var LETTERS_LEN = 52;
  var WAVE_STEP = 1 / 600;
  var MAX_ADVANCE = 0.05;
  var REST_HEIGHT = 3e-3;
  var SPEED_NEAR = 960;
  var SPEED_FAR = 78;
  var SPEED_FALLOFF = 220;
  var WAVE_DAMPING = 1.05;
  var WAVE_GAIN = 3.4;
  var GLOW_DECAY = 0.85;
  var CLOUD_SCALE = 100;
  var PATCH_SCALE = 60;
  var TURBULENCE = 0.45;
  var TURBULENCE_SCALE = 180;
  var TAU = Math.PI * 2;
  var LITTLE_ENDIAN = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  var FOREGROUND_SELECTOR = [
    "button",
    "a",
    "input",
    "textarea",
    "select",
    "label",
    "summary",
    "details",
    "dialog",
    "img",
    "video",
    "audio",
    "canvas",
    "svg",
    "pre",
    "code",
    "table",
    '[contenteditable="true"]',
    '[role="button"]',
    '[role="link"]',
    '[role="menuitem"]',
    '[role="menuitemradio"]',
    '[role="option"]',
    '[role="radio"]',
    '[role="checkbox"]',
    '[role="switch"]',
    '[role="tab"]',
    '[role="treeitem"]',
    '[role="combobox"]',
    '[role="listbox"]',
    '[role="dialog"]',
    '[role="alertdialog"]',
    '[role="tooltip"]',
    '[class*="_composer"]',
    '[class*="_dock"]',
    'div[class*="_bubble"]',
    '[class*="_toolRow"]',
    '[class*="_toolChanges"]',
    '[class*="_sidebarCol"]',
    'header[class*="_header"]',
    "[data-turn-process]",
    "[data-turn-trigger]",
    "[data-disclosure-header]",
    ".dsh-bloom-switcher",
    ".dsh-bloom-menu",
    ".dsh-bloom-detail",
    "#dsh-bloom-update-banner"
  ].join(",");
  var disposeCurrent2;
  function hash2(a, b) {
    let h = a * 374761393 + b * 668265263 | 0;
    h = Math.imul(h ^ h >>> 13, 1274126177) | 0;
    return ((h ^ h >>> 16) >>> 0) / 4294967296;
  }
  function valueNoise(x, y) {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const top = hash2(x0, y0) + (hash2(x0 + 1, y0) - hash2(x0, y0)) * sx;
    const bot = hash2(x0, y0 + 1) + (hash2(x0 + 1, y0 + 1) - hash2(x0, y0 + 1)) * sx;
    return top + (bot - top) * sy;
  }
  function fractalNoise(x, y) {
    return (valueNoise(x, y) * 4 + valueNoise(x * 2.1 + 7, y * 2.1 + 3) * 2 + valueNoise(x * 4.3 + 13, y * 4.3 + 11)) / 7;
  }
  function smooth01(v) {
    const c = v < 0 ? 0 : v > 1 ? 1 : v;
    return c * c * (3 - 2 * c);
  }
  function glyphIndexAt(col, row2) {
    const isDigit = hash2(col * 7 + 13, row2 * 11 + 3) < 0.3;
    const pick = hash2(col * 131 + 5, row2 * 197 + 17);
    return isDigit ? Math.floor(pick * DIGITS_LEN) : DIGITS_LEN + Math.floor(pick * LETTERS_LEN);
  }
  function createWaveField(cols, rows) {
    const cells = cols * rows;
    const height = new Float32Array(cells);
    const velocity = new Float32Array(cells);
    const speedSq = new Float32Array(cells);
    const speedFactor = new Float32Array(cells);
    const damping = new Float32Array(cells);
    const sources = [];
    const invW2 = 1 / (CELL_W * CELL_W);
    const invH2 = 1 / (CELL_H * CELL_H);
    const decayMul = 1 - 0.35 * WAVE_STEP;
    let moving = false;
    let behind = 0;
    let basePrimed = false;
    let actC0 = cols;
    let actC1 = -1;
    let actR0 = rows;
    let actR1 = -1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        const n = fractalNoise(c * CELL_W / TURBULENCE_SCALE + 19, r * CELL_H / TURBULENCE_SCALE + 43);
        speedFactor[idx] = Math.min(1.4, Math.max(0.35, 1 + TURBULENCE * (n - 0.5) * 3));
        const edge = Math.min(c, r, cols - 1 - c, rows - 1 - r);
        const border = Math.max(0, 1 - edge / 6);
        damping[idx] = WAVE_DAMPING + border * border * 12;
      }
    }
    const primeFar = () => {
      if (basePrimed) return;
      for (let i = 0; i < cells; i++) {
        const s = SPEED_FAR * speedFactor[i];
        speedSq[i] = s * s;
      }
      basePrimed = true;
    };
    const boostSpeeds = (col, row2) => {
      primeFar();
      const reachPx = SPEED_FALLOFF * 4.2;
      const maxSq = reachPx * reachPx;
      const rC = Math.ceil(reachPx / CELL_W);
      const rR = Math.ceil(reachPx / CELL_H);
      const r0 = Math.max(0, row2 - rR);
      const r1 = Math.min(rows - 1, row2 + rR);
      const c0 = Math.max(0, col - rC);
      const c1 = Math.min(cols - 1, col + rC);
      const boost = SPEED_NEAR - SPEED_FAR;
      for (let r = r0; r <= r1; r++) {
        const dy = (r - row2) * CELL_H;
        const dy2 = dy * dy;
        const rowOff = r * cols;
        for (let c = c0; c <= c1; c++) {
          const dx = (c - col) * CELL_W;
          const d2 = dx * dx + dy2;
          if (d2 > maxSq) continue;
          const idx = rowOff + c;
          const sp = (SPEED_FAR + boost * Math.exp(-Math.sqrt(d2) / SPEED_FALLOFF)) * speedFactor[idx];
          const sq = sp * sp;
          if (sq > speedSq[idx]) speedSq[idx] = sq;
        }
      }
    };
    const drive = () => {
      let keep = 0;
      for (let s = 0; s < sources.length; s++) {
        const src = sources[s];
        if (src.delay > 0) {
          src.delay -= WAVE_STEP;
          sources[keep++] = src;
          continue;
        }
        const env = Math.sin(Math.PI * src.time / src.duration);
        const rate = Math.cos(TAU * src.frequency * src.time) * TAU * src.frequency;
        const inv2r2 = 1 / (2 * src.radius * src.radius);
        const gain = 1.35 * src.amplitude * env * rate * WAVE_STEP;
        const rC = Math.ceil(src.radius * 3 / CELL_W);
        const rR = Math.ceil(src.radius * 3 / CELL_H);
        const r0 = Math.max(0, src.row - rR);
        const r1 = Math.min(rows - 1, src.row + rR);
        const c0 = Math.max(0, src.col - rC);
        const c1 = Math.min(cols - 1, src.col + rC);
        if (r0 < actR0) actR0 = r0;
        if (r1 > actR1) actR1 = r1;
        if (c0 < actC0) actC0 = c0;
        if (c1 > actC1) actC1 = c1;
        for (let r = r0; r <= r1; r++) {
          const dy = (r - src.row) * CELL_H;
          const ey = Math.exp(-(dy * dy) * inv2r2);
          const rowOff = r * cols;
          for (let c = c0; c <= c1; c++) {
            const dx = (c - src.col) * CELL_W;
            const ex = Math.exp(-(dx * dx) * inv2r2);
            let v = height[rowOff + c] + gain * ey * ex;
            const av = Math.abs(v);
            if (av > 0.9) v = (v < 0 ? -1 : 1) * (0.9 + 0.7 * Math.tanh((av - 0.9) / 0.7));
            height[rowOff + c] = v;
          }
        }
        src.time += WAVE_STEP;
        if (src.time < src.duration) sources[keep++] = src;
      }
      sources.length = keep;
    };
    const step = () => {
      let peak = 0;
      if (actC0 <= actC1 && actR0 <= actR1) {
        const rStart = Math.max(0, actR0 - 1);
        const rEnd = Math.min(rows - 1, actR1 + 1);
        const cStart = Math.max(0, actC0 - 1);
        const cEnd = Math.min(cols - 1, actC1 + 1);
        for (let r = rStart; r <= rEnd; r++) {
          const rowOff = r * cols;
          const aboveRow = r > 0 ? rowOff - cols : rowOff;
          const belowRow = r + 1 < rows ? rowOff + cols : rowOff;
          let here = height[rowOff + cStart];
          let left = cStart > 0 ? height[rowOff + cStart - 1] : here;
          for (let c = cStart; c <= cEnd; c++) {
            const idx = rowOff + c;
            const right = c + 1 < cols ? height[idx + 1] : here;
            const above = height[aboveRow + c];
            const below = height[belowRow + c];
            const lap = (left + right - 2 * here) * invW2 + (above + below - 2 * here) * invH2;
            velocity[idx] += (speedSq[idx] * lap - damping[idx] * velocity[idx]) * WAVE_STEP;
            left = here;
            here = right;
          }
        }
        let nC0 = cols, nC1 = -1, nR0 = rows, nR1 = -1;
        for (let r = rStart; r <= rEnd; r++) {
          const rowOff = r * cols;
          for (let c = cStart; c <= cEnd; c++) {
            const idx = rowOff + c;
            const vel = velocity[idx];
            const h = (height[idx] + vel * WAVE_STEP) * decayMul;
            const a = Math.abs(h);
            const av = Math.abs(vel);
            if (a > peak) peak = a;
            if (a > 1e-5 || av > 5e-5) {
              height[idx] = h;
              if (c < nC0) nC0 = c;
              if (c > nC1) nC1 = c;
              if (r < nR0) nR0 = r;
              if (r > nR1) nR1 = r;
            } else if (h !== 0 || vel !== 0) {
              height[idx] = 0;
              velocity[idx] = 0;
            }
          }
        }
        actC0 = nC0;
        actC1 = nC1;
        actR0 = nR0;
        actR1 = nR1;
      }
      drive();
      moving = sources.length > 0 || peak > REST_HEIGHT;
      if (!moving) {
        height.fill(0);
        velocity.fill(0);
        speedSq.fill(0);
        basePrimed = false;
        actC0 = cols;
        actC1 = -1;
        actR0 = rows;
        actR1 = -1;
      }
    };
    return {
      height,
      active: () => moving,
      disturb(col, row2, opts = {}) {
        if (cols <= 0 || rows <= 0) return;
        const c = Math.max(0, Math.min(cols - 1, Math.floor(col)));
        const r = Math.max(0, Math.min(rows - 1, Math.floor(row2)));
        boostSpeeds(c, r);
        sources.push({
          col: c,
          row: r,
          time: 0,
          delay: opts.delay ?? 0,
          duration: opts.duration ?? 0.42,
          radius: opts.radius ?? 34,
          amplitude: opts.amplitude ?? 1.25,
          frequency: opts.frequency ?? 6
        });
        moving = true;
      },
      advance(dtSec) {
        if (!moving) return;
        behind = Math.min(MAX_ADVANCE, behind + Math.max(0, dtSec));
        while (behind >= WAVE_STEP && moving) {
          step();
          behind -= WAVE_STEP;
        }
      },
      clear() {
        sources.length = 0;
        height.fill(0);
        velocity.fill(0);
        speedSq.fill(0);
        moving = false;
        behind = 0;
        basePrimed = false;
        actC0 = cols;
        actC1 = -1;
        actR0 = rows;
        actR1 = -1;
      }
    };
  }
  function parseCssColor(color, fallback) {
    if (!color || typeof document === "undefined") return fallback;
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 1;
      const ctx = c.getContext("2d");
      if (!ctx) return fallback;
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const d = ctx.getImageData(0, 0, 1, 1).data;
      if (d[3] === 0) return fallback;
      return [d[0], d[1], d[2]];
    } catch {
      return fallback;
    }
  }
  function buildGlyphAtlas(scale) {
    const gw = Math.max(1, Math.round(CELL_W * scale));
    const gh = Math.max(1, Math.round(CELL_H * scale));
    const c = document.createElement("canvas");
    c.width = gw * GLYPHS.length;
    c.height = gh;
    const ctx = c.getContext("2d");
    if (!ctx) return null;
    ctx.scale(scale, scale);
    ctx.font = `500 ${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    for (let i = 0; i < GLYPHS.length; i++) {
      ctx.fillText(GLYPHS[i], i * CELL_W + CELL_W * 0.5, CELL_H * 0.54);
    }
    const img = ctx.getImageData(0, 0, c.width, gh).data;
    const area = gw * gh;
    const mask = new Uint8Array(area * GLYPHS.length);
    for (let i = 0; i < GLYPHS.length; i++) {
      const base = i * area;
      const ox = i * gw;
      for (let y = 0; y < gh; y++) {
        const rowStart = (y * c.width + ox) * 4;
        for (let x = 0; x < gw; x++) {
          mask[base + y * gw + x] = img[rowStart + x * 4 + 3];
        }
      }
    }
    return { gw, gh, scale, mask };
  }
  function buildRipplesLayer(doc) {
    const el = doc.createElement("div");
    el.id = RIPPLES_ID;
    el.className = RIPPLES_ID;
    el.setAttribute("aria-hidden", "true");
    const cv = doc.createElement("canvas");
    cv.className = "dsh-bloom-ripple-canvas";
    el.appendChild(cv);
    return el;
  }
  var PROSE_SELECTOR = "p, li, blockquote, h1, h2, h3, h4, h5, h6";
  function isAmbientBackgroundTarget(target, x, y) {
    if (!(target instanceof Element) || !document.body?.contains(target)) return false;
    if (target.closest(FOREGROUND_SELECTOR)) return false;
    if (!target.closest(PROSE_SELECTOR)) return true;
    if (x === void 0 || y === void 0) return false;
    const caret = document.caretPositionFromPoint?.(x, y);
    const range = caret ? document.createRange() : document.caretRangeFromPoint?.(x, y);
    if (!range) return false;
    const node = caret?.offsetNode ?? range.startContainer;
    if (!(node instanceof Text)) return true;
    const offset = caret?.offset ?? range.startOffset;
    range.setStart(node, Math.max(0, offset - 1));
    range.setEnd(node, Math.min(node.length, offset + 1));
    for (const rect2 of range.getClientRects()) {
      if (x >= rect2.left && x < rect2.right && y >= rect2.top && y < rect2.bottom) return false;
    }
    return true;
  }
  function isMatrixAmbienceActive() {
    const body = document.body;
    if (!body) return false;
    return !isGlassOff() && body.hasAttribute("data-ds-dark-theme") && body.dataset.bloomAmbienceDark === "matrix";
  }
  function initAmbientRipple() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeCurrent2?.();
    let ownsLayer = false;
    let rafId = 0;
    let lastFrameAt = 0;
    let lastClickAt = 0;
    let lastCanvas = null;
    let cols = 0;
    let rows = 0;
    let widthCss = 0;
    let heightCss = 0;
    let wave = null;
    let glow = new Float32Array(0);
    let baseMask = new Float32Array(0);
    let glyphs = new Uint8Array(0);
    let image = null;
    let pixels = null;
    let atlas = null;
    let colors = new Uint32Array(0);
    let offsets = new Uint32Array(0);
    let coverage = new Uint8Array(0);
    let starts = new Uint32Array(0);
    let refreshBase = true;
    const getOrCreateLayer = () => {
      const matches = Array.from(document.querySelectorAll(`#${RIPPLES_ID}`));
      let layer = matches.find((el) => el.closest(".dsh-bloom-overlay") !== null) ?? matches[0] ?? null;
      if (layer) {
        for (const el of matches) {
          if (el !== layer) el.remove();
        }
        if (layer.closest(".dsh-bloom-overlay") !== null) ownsLayer = false;
      } else {
        const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
        if (!host) return null;
        layer = buildRipplesLayer(document);
        host.appendChild(layer);
        ownsLayer = true;
      }
      let canvas = layer.querySelector("canvas.dsh-bloom-ripple-canvas");
      if (!canvas) {
        canvas = document.createElement("canvas");
        canvas.className = "dsh-bloom-ripple-canvas";
        layer.appendChild(canvas);
      }
      return { layer, canvas };
    };
    const sampleTheme = () => {
      const body = document.body;
      const dark = body?.hasAttribute("data-ds-dark-theme") ?? true;
      const cs = body ? window.getComputedStyle(body) : null;
      const rawInk = cs?.getPropertyValue("--dsw-alias-label-tertiary").trim() || "";
      const rawAcc = cs?.getPropertyValue("--bloom-accent").trim() || "";
      const rawM1 = cs?.getPropertyValue("--bloom-motion-1").trim() || rawAcc;
      const rawM2 = cs?.getPropertyValue("--bloom-motion-2").trim() || rawAcc;
      const rawM3 = cs?.getPropertyValue("--bloom-motion-3").trim() || rawAcc;
      const ink = parseCssColor(rawInk, dark ? [168, 174, 188] : [96, 108, 128]);
      const acc = parseCssColor(rawAcc, dark ? [130, 178, 162] : [64, 118, 98]);
      const m1 = parseCssColor(rawM1, acc);
      const m2 = parseCssColor(rawM2, acc);
      const m3 = parseCssColor(rawM3, acc);
      const spectrum = [m1, acc, m2, m3];
      const isHero = document.querySelector('[data-content-phase="hero"]') !== null || document.querySelector('div[class*="_bubble"]') === null;
      const matrixOn = isMatrixAmbienceActive();
      const motionOk = isMotionAllowed();
      const idleAlpha = !motionOk || !matrixOn ? 0 : isHero ? 0.11 : 0.032;
      return { dark, ink, spectrum, idleAlpha };
    };
    let cachedTheme;
    const refreshTheme = () => {
      cachedTheme = sampleTheme();
      refreshBase = true;
    };
    const syncGrid = (canvas) => {
      const w = Math.max(0, window.innerWidth);
      const h = Math.max(0, window.innerHeight);
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const atlasChanged = !atlas || Math.abs(atlas.scale - scale) > 0.05;
      if (atlasChanged) {
        atlas = buildGlyphAtlas(scale);
      }
      const nextCols = Math.max(1, Math.floor(w / CELL_W));
      const nextRows = Math.max(1, Math.floor(h / CELL_H));
      const bufW = atlas ? nextCols * atlas.gw : Math.max(1, Math.round(w * scale));
      const bufH = atlas ? nextRows * atlas.gh : Math.max(1, Math.round(h * scale));
      if (atlasChanged || canvas !== lastCanvas || nextCols !== cols || nextRows !== rows || canvas.width !== bufW || canvas.height !== bufH) {
        lastCanvas = canvas;
        widthCss = w;
        heightCss = h;
        cols = nextCols;
        rows = nextRows;
        canvas.width = bufW;
        canvas.height = bufH;
        const cells = cols * rows;
        wave = createWaveField(cols, rows);
        glow = new Float32Array(cells);
        baseMask = new Float32Array(cells);
        glyphs = new Uint8Array(cells);
        colors = new Uint32Array(cells);
        refreshBase = true;
        if (atlas) {
          const { gw, gh, mask } = atlas;
          offsets = new Uint32Array(mask.length);
          coverage = new Uint8Array(mask.length);
          starts = new Uint32Array(GLYPHS.length + 1);
          let n = 0;
          for (let g = 0; g < GLYPHS.length; g++) {
            starts[g] = n;
            for (let y = 0; y < gh; y++) {
              for (let x = 0; x < gw; x++) {
                const a = mask[(g * gh + y) * gw + x];
                if (!a) continue;
                offsets[n] = y * bufW + x;
                coverage[n++] = a;
              }
            }
          }
          starts[GLYPHS.length] = n;
        }
        const fCols = Math.max(1, cols * 0.05);
        const fRows = Math.max(1, rows * 0.05);
        for (let r = 0; r < rows; r++) {
          const y = r * CELL_H + CELL_H * 0.5;
          const ey = smooth01((Math.min(r, rows - 1 - r) + 0.5) / fRows);
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const x = c * CELL_W + CELL_W * 0.5;
            const ex = smooth01((Math.min(c, cols - 1 - c) + 0.5) / fCols);
            const cloud = 0.28 + 0.72 * smooth01((fractalNoise(x / CLOUD_SCALE, y / CLOUD_SCALE) - 0.38) / 0.24);
            const patch = 0.35 + 0.65 * smooth01((fractalNoise(x / PATCH_SCALE + 31, y / PATCH_SCALE + 17) - 0.35) / 0.3);
            baseMask[idx] = ex * ey * cloud * patch;
            glyphs[idx] = glyphIndexAt(c, r);
          }
        }
        const ctx = canvas.getContext("2d");
        if (ctx) {
          image = ctx.createImageData(bufW, bufH);
          pixels = new Uint32Array(image.data.buffer);
        }
      }
    };
    const paintFrame = (dtSec) => {
      const canvas = lastCanvas?.isConnected ? lastCanvas : getOrCreateLayer()?.canvas;
      if (!canvas) return false;
      syncGrid(canvas);
      const ctx = canvas.getContext("2d");
      if (!ctx || !atlas || !image || !pixels || !wave) return false;
      const { dark, ink, spectrum, idleAlpha } = cachedTheme;
      const decay = dtSec > 0 ? Math.exp(-dtSec / GLOW_DECAY) : 1;
      const hArr = wave.height;
      const { gw, gh } = atlas;
      const bufW = image.width;
      const inv2W = 1 / (2 * CELL_W);
      const inv2H = 1 / (2 * CELL_H);
      let anyGlow = false;
      let x0 = cols, x1 = -1, y0 = rows, y1 = -1;
      for (let r = 0; r < rows; r++) {
        const rowOff = r * cols;
        const pixelRow = r * gh * bufW;
        for (let c = 0; c < cols; c++) {
          const idx = rowOff + c;
          const here = hArr[idx];
          const prevG = glow[idx];
          if (!refreshBase && here === 0 && prevG === 0) continue;
          let lit = 0;
          let strength = 0;
          if (here !== 0 || prevG !== 0) {
            strength = Math.tanh(WAVE_GAIN * Math.abs(here));
            const decayed = prevG * decay;
            lit = decayed > strength ? decayed : strength;
            if (lit < 0.01) lit = 0;
            glow[idx] = lit;
            if (lit > 0) anyGlow = true;
          }
          const baseA = idleAlpha * baseMask[idx];
          let alpha = baseA;
          let cr = ink[0];
          let cg = ink[1];
          let cb = ink[2];
          if (lit > 0) {
            const waveBoost = Math.min(0.68, (lit * 0.28 + strength * 0.72) * (dark ? 0.92 : 0.76));
            alpha = Math.min(0.85, baseA + waveBoost);
            const left = c > 0 ? hArr[idx - 1] : here;
            const right = c < cols - 1 ? hArr[idx + 1] : here;
            const above = r > 0 ? hArr[idx - cols] : here;
            const below = r < rows - 1 ? hArr[idx + cols] : here;
            const gx = (right - left) * inv2W;
            const gy = (below - above) * inv2H;
            let hue = Math.atan2(gy, gx + 1e-6) / TAU + Math.tanh(here * 2.2) * 0.25;
            hue -= Math.floor(hue);
            const sf = hue * 4;
            const si = Math.min(3, Math.floor(sf));
            const st = sf - si;
            const sa = spectrum[si];
            const sb = spectrum[si + 1 & 3];
            const tr2 = sa[0] + (sb[0] - sa[0]) * st;
            const tg = sa[1] + (sb[1] - sa[1]) * st;
            const tb = sa[2] + (sb[2] - sa[2]) * st;
            const mix2 = Math.min(1, 0.45 + strength * 0.55);
            cr += (tr2 - cr) * mix2;
            cg += (tg - cg) * mix2;
            cb += (tb - cb) * mix2;
            if (dark && strength > 0.35) {
              const lift = (strength - 0.35) * 0.35;
              cr += (255 - cr) * lift;
              cg += (255 - cg) * lift;
              cb += (255 - cb) * lift;
            }
          }
          const a8 = alpha < 8e-3 ? 0 : Math.round(alpha * 255) & 255;
          const R = Math.round(cr) & 255;
          const G = Math.round(cg) & 255;
          const B = Math.round(cb) & 255;
          const rgb = LITTLE_ENDIAN ? B << 16 | G << 8 | R : R << 24 | G << 16 | B << 8;
          const color = a8 === 0 ? 0 : (LITTLE_ENDIAN ? a8 << 24 | rgb : rgb | a8) >>> 0;
          if (colors[idx] === color) continue;
          colors[idx] = color;
          const g = glyphs[idx];
          const out = pixelRow + c * gw;
          for (let m = starts[g]; m < starts[g + 1]; m++) {
            const av = coverage[m] * a8 >> 8;
            pixels[out + offsets[m]] = !av ? 0 : LITTLE_ENDIAN ? av << 24 | rgb : rgb | av;
          }
          if (c < x0) x0 = c;
          if (c > x1) x1 = c;
          if (r < y0) y0 = r;
          if (r > y1) y1 = r;
        }
      }
      refreshBase = false;
      if (x1 >= x0) {
        ctx.putImageData(image, 0, 0, x0 * gw, y0 * gh, (x1 - x0 + 1) * gw, (y1 - y0 + 1) * gh);
      }
      const active = wave.active() || anyGlow;
      if (!active) canvas.removeAttribute("data-active");
      else if (!canvas.hasAttribute("data-active")) canvas.dataset.active = "true";
      return active;
    };
    let winBlurred = false;
    let liveTurn = false;
    let liveTurnAt = 0;
    const tick = (now) => {
      rafId = 0;
      if (document.hidden || winBlurred || !wave) return;
      if (now - liveTurnAt >= 250) {
        liveTurnAt = now;
        liveTurn = isLiveTurnActive();
      }
      if (liveTurn && lastFrameAt > 0 && now - lastFrameAt < 64) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      const dt = lastFrameAt > 0 ? Math.min(0.05, Math.max(1e-3, (now - lastFrameAt) / 1e3)) : 0.016;
      lastFrameAt = now;
      wave.advance(dt);
      const keepGoing = paintFrame(dt);
      if (keepGoing && isMotionAllowed()) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        lastFrameAt = 0;
      }
    };
    const scheduleSingleDraw = () => {
      if (!isMatrixAmbienceActive()) {
        if (!lastCanvas) {
          getOrCreateLayer();
          return;
        }
        lastCanvas.removeAttribute("data-active");
        lastCanvas.width = lastCanvas.height = 0;
        lastCanvas = null;
        wave = image = pixels = null;
        glow = baseMask = new Float32Array(0);
        glyphs = new Uint8Array(0);
        colors = new Uint32Array(0);
        return;
      }
      refreshTheme();
      if (!rafId && !document.hidden && !winBlurred) {
        paintFrame(0);
      }
    };
    const onVisibility = () => {
      if (document.hidden) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
          lastFrameAt = 0;
        }
        return;
      }
      if (!winBlurred && isMatrixAmbienceActive() && !rafId) {
        if (wave?.active() && isMotionAllowed()) rafId = window.requestAnimationFrame(tick);
        else if (refreshBase) scheduleSingleDraw();
      }
    };
    const onWinBlur = () => {
      winBlurred = true;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        lastFrameAt = 0;
      }
    };
    const onWinFocus = () => {
      winBlurred = false;
      if (!document.hidden && isMatrixAmbienceActive() && !rafId) {
        if (wave?.active() && isMotionAllowed()) rafId = window.requestAnimationFrame(tick);
        else if (refreshBase) scheduleSingleDraw();
      }
    };
    const onPointerDown = (e) => {
      if (e.button !== 0 || !isMatrixAmbienceActive() || !isMotionAllowed() || document.hidden || winBlurred) return;
      if (!isAmbientBackgroundTarget(e.target, e.clientX, e.clientY)) return;
      const now = performance.now();
      if (lastClickAt > 0 && now - lastClickAt < RIPPLE_THROTTLE_MS) return;
      lastClickAt = now;
      const pair = getOrCreateLayer();
      if (!pair) return;
      refreshTheme();
      syncGrid(pair.canvas);
      if (!wave) return;
      const col = Math.floor(e.clientX / CELL_W);
      const row2 = Math.floor(e.clientY / CELL_H);
      wave.disturb(col, row2, { duration: 0.42, frequency: 6, radius: 34, amplitude: 1.35 });
      wave.disturb(col, row2, { delay: 0.04, duration: 0.52, frequency: 4.4, radius: 52, amplitude: 0.95 });
      pair.canvas.dataset.active = "true";
      pair.canvas.dataset.lastX = String(Math.round(e.clientX));
      pair.canvas.dataset.lastY = String(Math.round(e.clientY));
      if (!rafId) {
        lastFrameAt = now;
        rafId = window.requestAnimationFrame(tick);
      }
    };
    const onResize = () => {
      if (isMatrixAmbienceActive() && (widthCss !== window.innerWidth || heightCss !== window.innerHeight)) {
        scheduleSingleDraw();
      }
    };
    const stopBodyObserver = subscribeDomMutations((records) => {
      let relevant = false;
      for (const r of records) {
        if (r.type === "attributes" && r.target === document.body) {
          const a = r.attributeName;
          if (a === "data-bloom-variant" || a === "data-ds-dark-theme" || a === "data-bloom-ambience-dark" || a === "data-bloom-ambience-light" || a === "data-bloom-motion" || a === "data-bloom-glass") {
            relevant = true;
            break;
          }
        }
      }
      if (!relevant) return;
      if (!isMatrixAmbienceActive()) {
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
          lastFrameAt = 0;
        }
        scheduleSingleDraw();
        return;
      }
      if (!rafId) scheduleSingleDraw();
      else refreshTheme();
    });
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("blur", onWinBlur);
    window.addEventListener("focus", onWinFocus);
    scheduleSingleDraw();
    const dispose = () => {
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("blur", onWinBlur);
      window.removeEventListener("focus", onWinFocus);
      stopBodyObserver();
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      wave?.clear();
      const layer = document.getElementById(RIPPLES_ID);
      if (layer) {
        const cv = layer.querySelector("canvas.dsh-bloom-ripple-canvas");
        if (cv) {
          cv.width = 0;
          cv.height = 0;
        }
        if (ownsLayer) layer.remove();
      }
      if (disposeCurrent2 === dispose) disposeCurrent2 = void 0;
    };
    disposeCurrent2 = dispose;
    return dispose;
  }

  // src/fireworks.ts
  var FIREWORKS_ID = "dsh-bloom-fireworks";
  var COLOR_SHIFTS = [
    [[255, 245, 210], [255, 64, 129], [192, 72, 255], "#ff4081"],
    // 炽白 → 烈粉 → 霓虹紫
    [[255, 244, 200], [186, 85, 255], [255, 92, 168], "#ba55ff"],
    // 炽白 → 电光紫 → 樱桃粉
    [[255, 248, 215], [255, 118, 36], [255, 42, 76], "#ff7624"],
    // 炽白 → 炽橙 → 烈焰红
    [[255, 240, 210], [255, 48, 79], [255, 186, 48], "#ff304f"],
    // 炽白 → 朱红 → 鎏金橙
    [[255, 252, 224], [255, 204, 51], [255, 112, 67], "#ffcc33"],
    // 炽白 → 亮金 → 晚霞橙
    [[232, 255, 255], [56, 228, 255], [168, 92, 255], "#38e4ff"],
    // 冰白 → 霓青 → 幻紫
    [[255, 238, 248], [255, 88, 178], [255, 184, 77], "#ff58b2"]
    // 粉白 → 玫粉 → 暖金
  ];
  function sampleShift(c0, c1, c2, progress) {
    let r, g, b;
    if (progress < 0.32) {
      const t = progress / 0.32;
      r = c0[0] + (c1[0] - c0[0]) * t;
      g = c0[1] + (c1[1] - c0[1]) * t;
      b = c0[2] + (c1[2] - c0[2]) * t;
    } else {
      const t = (progress - 0.32) / 0.68;
      r = c1[0] + (c2[0] - c1[0]) * t;
      g = c1[1] + (c2[1] - c1[1]) * t;
      b = c1[2] + (c2[2] - c1[2]) * t;
    }
    return `rgb(${r | 0},${g | 0},${b | 0})`;
  }
  var MAX_SPARKS = 680;
  var disposeFireworks;
  function isFireworksActive() {
    const body = document.body;
    if (!body) return false;
    return !isGlassOff() && body.hasAttribute("data-ds-dark-theme") && body.dataset.bloomAmbienceDark === "fireworks";
  }
  function isMotionAllowed2() {
    const body = document.body;
    if (body?.getAttribute("data-bloom-motion") === "off" || body?.getAttribute("data-bloom-motion") === "reduced") {
      return false;
    }
    return !(typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }
  function buildFireworksLayer(doc) {
    const wrap = doc.createElement("div");
    wrap.id = FIREWORKS_ID;
    wrap.className = "dsh-bloom-fireworks";
    wrap.setAttribute("aria-hidden", "true");
    const canvas = doc.createElement("canvas");
    canvas.className = "dsh-bloom-fireworks-canvas";
    wrap.appendChild(canvas);
    return wrap;
  }
  function initFireworks() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeFireworks?.();
    let disposed = false;
    let rafId = 0;
    let lastTs = 0;
    let nextLaunchAt = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const shells = [];
    const sparks = [];
    const flashes = [];
    const getCanvas = () => {
      const existing = document.querySelector(`#${FIREWORKS_ID} canvas`);
      if (existing) return existing;
      const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
      if (!host) return null;
      const layer = buildFireworksLayer(document);
      host.appendChild(layer);
      return layer.querySelector("canvas");
    };
    const releaseCanvas = () => {
      const cv = document.querySelector(`#${FIREWORKS_ID} canvas`);
      if (cv) {
        cv.width = 0;
        cv.height = 0;
      }
      width = 0;
      height = 0;
      shells.length = 0;
      sparks.length = 0;
      flashes.length = 0;
    };
    const resizeCanvas = (cv) => {
      const w = Math.max(320, window.innerWidth);
      const h = Math.max(240, window.innerHeight);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);
      if (w === width && h === height && nextDpr === dpr && cv.width > 0) return;
      width = w;
      height = h;
      dpr = nextDpr;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
    };
    const spawnShell = (targetX, targetY) => {
      if (width <= 0 || height <= 0 || shells.length >= 4) return;
      const sidebar = document.querySelector('[class*="_sidebarCol"]');
      const minX = sidebar ? Math.min(width * 0.35, sidebar.getBoundingClientRect().right + 48) : width * 0.08;
      const span = Math.max(240, width - minX - 48);
      let tx = targetX;
      if (tx === void 0) {
        const band = Math.random();
        if (band < 0.44) tx = minX + span * (0.06 + Math.random() * 0.28);
        else if (band < 0.88) tx = minX + span * (0.66 + Math.random() * 0.28);
        else tx = minX + span * (0.34 + Math.random() * 0.32);
      }
      const ty = targetY ?? height * (0.12 + Math.random() * 0.26);
      const startX = Math.max(minX, Math.min(width - 36, tx + (Math.random() - 0.5) * 90));
      const startY = height * (0.9 + Math.random() * 0.06);
      const flight = 48 + Math.random() * 18;
      const pick = COLOR_SHIFTS[Math.floor(Math.random() * COLOR_SHIFTS.length)];
      const r = Math.random();
      const style = r < 0.42 ? "peony" : r < 0.72 ? "willow" : r < 0.88 ? "double" : "ring";
      const sr = Math.random();
      const scale = sr < 0.28 ? 0.72 : sr < 0.68 ? 1.12 : 1.56;
      shells.push({
        x: startX,
        y: startY,
        vx: (tx - startX) / flight,
        vy: (ty - startY) / flight - 0.5 * 0.022 * flight,
        targetY: ty,
        color: pick[3],
        scale,
        style,
        trail: []
      });
    };
    const burst = (shell) => {
      const pick = COLOR_SHIFTS[Math.floor(Math.random() * COLOR_SHIFTS.length)];
      const room = Math.max(0, MAX_SPARKS - sparks.length);
      if (room < 18) return;
      const sc = shell.scale;
      flashes.push({
        x: shell.x,
        y: shell.y,
        r: 10 * sc,
        maxR: (shell.style === "willow" ? 150 : 128) * sc,
        life: 0,
        maxLife: 34,
        color: pick[3]
      });
      if (shell.style === "ring" || shell.style === "double") {
        const outerCount = Math.min(Math.round(42 * sc), Math.floor(room * 0.65));
        const innerCount = Math.min(Math.round(22 * sc), room - outerCount);
        for (let i = 0; i < outerCount; i++) {
          const a = i / outerCount * Math.PI * 2 + (Math.random() - 0.5) * 0.05;
          const sp = (2.3 + Math.random() * (shell.style === "double" ? 0.75 : 0.35)) * sc;
          sparks.push({
            x: shell.x,
            y: shell.y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life: 0,
            maxLife: 118 + Math.random() * 38,
            size: (1.25 + Math.random() * 0.55) * Math.min(1.2, 0.8 + sc * 0.25),
            c0: pick[0],
            c1: pick[1],
            c2: pick[2],
            gravity: 0.014,
            drag: 0.981,
            twinkle: true,
            trail: []
          });
        }
        for (let i = 0; i < innerCount; i++) {
          const a = i / innerCount * Math.PI * 2;
          const sp = (1.25 + Math.random() * 0.3) * sc;
          sparks.push({
            x: shell.x,
            y: shell.y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life: 0,
            maxLife: 96 + Math.random() * 30,
            size: (1.05 + Math.random() * 0.45) * Math.min(1.15, 0.78 + sc * 0.22),
            c0: pick[0],
            c1: pick[2],
            c2: pick[1],
            gravity: 0.012,
            drag: 0.982,
            twinkle: false,
            trail: []
          });
        }
        return;
      }
      const isWillow = shell.style === "willow";
      const count = Math.min(Math.round((isWillow ? 52 : 62) * sc), room);
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = ((isWillow ? 1.15 : 1.35) + Math.random() * (isWillow ? 2.1 : 2.6)) * sc;
        sparks.push({
          x: shell.x,
          y: shell.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 0,
          maxLife: (isWillow ? 148 : 116) + Math.random() * 44,
          size: (isWillow ? 1.15 + Math.random() * 0.5 : 1.25 + Math.random() * 0.65) * Math.min(1.2, 0.8 + sc * 0.24),
          c0: pick[0],
          c1: isWillow ? [255, 206, 92] : pick[1],
          c2: isWillow ? [255, 118, 62] : pick[2],
          gravity: isWillow ? 0.024 : 0.015,
          drag: isWillow ? 0.98 : 0.982,
          twinkle: !isWillow && i % 3 === 0,
          trail: []
        });
      }
    };
    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    const frame = (ts) => {
      rafId = 0;
      if (disposed || document.hidden || !isFireworksActive() || !isMotionAllowed2()) {
        releaseCanvas();
        return;
      }
      const cv = getCanvas();
      if (!cv) return;
      resizeCanvas(cv);
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const dt = lastTs ? Math.min(2.2, (ts - lastTs) / 16.67) : 1;
      lastTs = ts;
      if (ts >= nextLaunchAt) {
        spawnShell();
        if (Math.random() < 0.28) spawnShell();
        nextLaunchAt = ts + 1250 + Math.random() * 950;
      }
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.life += dt;
        if (f.life >= f.maxLife) {
          flashes.splice(i, 1);
          continue;
        }
        const t = f.life / f.maxLife;
        const r = f.r + (f.maxR - f.r) * (1 - Math.pow(1 - t, 3));
        const alpha = (1 - t) * (1 - t) * 0.14;
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        g.addColorStop(0, f.color);
        g.addColorStop(0.22, f.color);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.globalAlpha = alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.trail.push([s.x, s.y]);
        if (s.trail.length > 8) s.trail.shift();
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 0.022 * dt;
        for (let j = 1; j < s.trail.length; j++) {
          const frac = j / s.trail.length;
          ctx.strokeStyle = s.color;
          ctx.globalAlpha = frac * 0.48;
          ctx.lineWidth = 0.7 + frac * 1.1;
          ctx.beginPath();
          ctx.moveTo(s.trail[j - 1][0], s.trail[j - 1][1]);
          ctx.lineTo(s.trail[j][0], s.trail[j][1]);
          ctx.stroke();
        }
        ctx.fillStyle = "#fff9e6";
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        if (s.vy >= -0.35 || s.y <= s.targetY) {
          shells.splice(i, 1);
          burst(s);
        }
      }
      ctx.lineCap = "round";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.trail.push([p.x, p.y]);
        if (p.trail.length > 7) p.trail.shift();
        p.life += dt;
        if (p.life >= p.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        p.vx *= Math.pow(p.drag, dt);
        p.vy = p.vy * Math.pow(p.drag, dt) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const progress = p.life / p.maxLife;
        const ratio = 1 - progress;
        const flicker = p.twinkle && ratio < 0.55 ? 0.45 + 0.55 * Math.sin(p.life * 1.25) : 1;
        const spread = Math.min(1, p.life / 16) ** 2;
        const alpha = Math.max(0, Math.pow(ratio, 1.35) * 0.9 * flicker * spread);
        const col = sampleShift(p.c0, p.c1, p.c2, progress);
        for (let j = 1; j < p.trail.length; j++) {
          const frac = j / p.trail.length;
          ctx.strokeStyle = col;
          ctx.globalAlpha = alpha * frac * 0.58;
          ctx.lineWidth = Math.max(0.55, p.size * frac * 0.85);
          ctx.beginPath();
          ctx.moveTo(p.trail[j - 1][0], p.trail[j - 1][1]);
          ctx.lineTo(p.trail[j][0], p.trail[j][1]);
          ctx.stroke();
        }
        ctx.fillStyle = col;
        ctx.globalAlpha = alpha * 0.28;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5 * (0.5 + 0.5 * ratio), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = progress < 0.16 ? "#fffaf0" : col;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.45 + 0.55 * ratio), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      rafId = requestAnimationFrame(frame);
    };
    const sync = () => {
      if (disposed) return;
      if (document.hidden || !isFireworksActive() || !isMotionAllowed2()) {
        stop();
        releaseCanvas();
        return;
      }
      if (!rafId) {
        lastTs = 0;
        nextLaunchAt = performance.now() + 260;
        rafId = requestAnimationFrame(frame);
      }
    };
    const onResize = () => {
      const cv = document.querySelector(`#${FIREWORKS_ID} canvas`);
      if (cv && isFireworksActive()) resizeCanvas(cv);
    };
    const onPointerDown = (e) => {
      if (disposed || e.button !== 0 || !isFireworksActive() || !isMotionAllowed2()) return;
      const target = e.target;
      if (target?.closest('button, a, input, textarea, select, [contenteditable], .dsh-bloom-menu, .dsh-bloom-detail, [role="dialog"]')) return;
      spawnShell(e.clientX, Math.min(e.clientY, height * 0.65));
    };
    const stopObserver = subscribeDomMutations((records) => {
      for (const r of records) {
        if (r.type === "attributes") {
          const a = r.attributeName;
          if (a === "data-ds-dark-theme" || a === "data-bloom-ambience-dark" || a === "data-bloom-motion" || a === "data-bloom-glass") {
            sync();
            return;
          }
        }
      }
    });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", sync);
    sync();
    const dispose = () => {
      disposed = true;
      stop();
      stopObserver();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", sync);
      releaseCanvas();
      document.getElementById(FIREWORKS_ID)?.remove();
      if (disposeFireworks === dispose) disposeFireworks = void 0;
    };
    disposeFireworks = dispose;
    return dispose;
  }

  // src/ui.ts
  function createBloomComponents(React, installUpdateCheck2) {
    let overlay = null;
    const onOverlayChange = /* @__PURE__ */ new Set();
    function Switcher() {
      const anchor = React.useRef(null);
      React.useEffect(() => {
        let dispose;
        const sync = () => {
          dispose?.();
          dispose = overlay && anchor.current ? mountSwitcher(overlay, anchor.current) : void 0;
        };
        onOverlayChange.add(sync);
        sync();
        return () => {
          onOverlayChange.delete(sync);
          dispose?.();
        };
      }, []);
      return React.createElement("div", {
        ref: anchor,
        className: "dsh-bloom-slot",
        "data-bloom-slot": "switcher",
        "aria-hidden": true
      });
    }
    function Decorations() {
      const host = React.useRef(null);
      React.useEffect(() => {
        const container = host.current;
        if (!container) return;
        const sparkles = buildSparkles(container.ownerDocument);
        const lens = buildLiquidLens(container.ownerDocument);
        const fog = buildFogDefinitions(container.ownerDocument);
        const ripples = buildRipplesLayer(container.ownerDocument);
        const typingSparks = buildTypingSparksLayer(container.ownerDocument);
        const composerFrost = buildComposerFrostLayer(container.ownerDocument);
        const fireworks = buildFireworksLayer(container.ownerDocument);
        for (const id of [RIPPLES_ID, TYPING_SPARKS_ID, COMPOSER_FROST_ID, FIREWORKS_ID]) {
          container.ownerDocument.querySelectorAll(`#${id}`).forEach((el) => {
            if (!container.contains(el)) el.remove();
          });
        }
        container.append(lens, fog, sparkles, ripples, fireworks, typingSparks, composerFrost);
        const stopUpdates = installUpdateCheck2(container);
        overlay = container;
        onOverlayChange.forEach((sync) => sync());
        return () => {
          overlay = null;
          onOverlayChange.forEach((sync) => sync());
          stopUpdates();
          disposeStarfield(sparkles);
          sparkles.remove();
          lens.remove();
          fog.remove();
          ripples.remove();
          fireworks.remove();
          typingSparks.remove();
          composerFrost.remove();
        };
      }, []);
      return React.createElement("div", { ref: host, className: "dsh-bloom-overlay", "data-bloom-slot": "decorations" });
    }
    return { Switcher, Decorations };
  }

  // src/detail.ts
  var ICON = {
    glass: '<path d="M2.6 5.2h10.8M2.6 8h10.8M2.6 10.8h10.8M4.6 2.6v10.8M8 2.6v10.8M11.4 2.6v10.8" stroke="currentColor" stroke-width="1" opacity=".85"/>',
    matte: '<rect x="2.4" y="3.4" width="11.2" height="9.2" rx="2" fill="currentColor" opacity=".22"/><rect x="2.4" y="3.4" width="11.2" height="9.2" rx="2" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    liquid: '<path d="M8 2.2c2.2 2.6 3.6 4.4 3.6 6a3.6 3.6 0 1 1-7.2 0c0-1.6 1.4-3.4 3.6-6z" fill="currentColor" opacity=".85"/>',
    festival: '<path d="M8 1.8v1.8M8 12.4v2M6 3.6h4M6 12.4h4"/><ellipse cx="8" cy="8" rx="5" ry="4.4"/><path d="M8 3.6c-2.6 2.6-2.6 6.2 0 8.8M8 3.6c2.6 2.6 2.6 6.2 0 8.8"/>',
    clock: '<circle cx="8" cy="8" r="5.6"/><path d="M8 4.8V8l2.2 1.6"/>',
    background: '<rect x="2.2" y="3.2" width="11.6" height="9.6" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.2 10.2 5.4 7l2.6 2.4 2.2-1.8 3.6 3" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    meteor: '<path d="M13.4 2.6 6.8 9.2M11.2 4.8l2.6-2.6M9 7l-2.6 2.6" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/><circle cx="4.6" cy="11.4" r="1.6" fill="currentColor"/>',
    solid: '<circle cx="8" cy="8" r="4.2" fill="currentColor"/>',
    colorful: '<circle cx="6" cy="8" r="3" fill="currentColor" opacity=".85"/><circle cx="10" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.2"/>',
    densityNone: '<circle cx="8" cy="8" r="4.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.8 11.2 11.2 4.8" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    sparse: '<circle cx="4.4" cy="8" r="1.3" fill="currentColor"/><circle cx="11.6" cy="8" r="1.3" fill="currentColor"/>',
    dense: '<circle cx="4" cy="5.4" r="1.2" fill="currentColor"/><circle cx="8" cy="5.4" r="1.2" fill="currentColor"/><circle cx="12" cy="5.4" r="1.2" fill="currentColor"/><circle cx="6" cy="10.4" r="1.2" fill="currentColor"/><circle cx="10" cy="10.4" r="1.2" fill="currentColor"/>',
    standard: '<circle cx="4.4" cy="8" r="1.3" fill="currentColor"/><circle cx="8" cy="8" r="1.3" fill="currentColor"/><circle cx="11.6" cy="8" r="1.3" fill="currentColor"/>',
    slow: '<path d="M3.4 8h6.2M9.6 5.4 12.6 8l-3 2.6" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    fast: '<path d="M2.6 8h8.2M9.2 5 12.6 8l-3.4 3M12.4 4.4v7.2" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    rotation: '<path d="M13 8a5 5 0 1 1-1.6-3.7" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M12.4 2.4v3h-3" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    motion: '<path d="M2 8h3l2-4 2.2 8L11.4 8H14" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    motionOff: '<path d="M2.6 8h2.2l1.6-3.2 1.9 6.4L10 8h1.6" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/><path d="M12.6 3.4 3.4 12.6" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    /* 氛围预设：每个预设一个专属图形，靠形状区分（颜色由氛围层自己渲染） */
    ambDiagonal: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.4 13.6 13.6 2.4v11.2z" fill="currentColor" opacity=".38"/>',
    ambGalaxy: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="5" cy="5.4" r=".9" fill="currentColor"/><circle cx="9.6" cy="4.4" r=".7" fill="currentColor" opacity=".8"/><circle cx="11" cy="9" r=".9" fill="currentColor"/><circle cx="6.4" cy="10.4" r=".7" fill="currentColor" opacity=".8"/>',
    ambMatrix: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.4 6.2 4.6 8l1.8 1.8M9.6 6.2 11.4 8 9.6 9.8" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    ambFireworks: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 4.2v2.2M8 9.6v2.2M4.2 8h2.2M9.6 8h2.2M5.3 5.3l1.5 1.5M9.2 9.2l1.5 1.5M10.7 5.3 9.2 6.8M6.8 9.2l-1.5 1.5" stroke="currentColor" stroke-width="1.15" stroke-linecap="round"/>',
    ambCorner: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M13.6 12.8a4 4 0 0 0-4-4" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="1.1" fill="currentColor"/>',
    ambStream: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.4 9.6c2.4-2.6 4.4 2.6 6.8 0s4.4 2.6 4.4 2.6" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    ambWash: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6" cy="6.6" r="2.4" fill="currentColor" opacity=".32"/><circle cx="9.8" cy="9.4" r="2.8" fill="currentColor" opacity=".24"/>',
    ambClear: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.4 8.2 7.3 10l3.4-3.6" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    ambOff: '<rect x="2.4" y="2.4" width="11.2" height="11.2" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.6 5.6l4.8 4.8M10.4 5.6l-4.8 4.8" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    /* 「关于 Bloom」组：版本、更新日志、仓库、反馈 —— owner 2026-11-21
       「配置项可以多一点，比如更新日志、GitHub 链接等介绍」。 */
    about: '<circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 7.2v4M8 4.9v.1" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
    changelog: '<rect x="3" y="2.6" width="10" height="10.8" rx="1.8" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.6 5.8h4.8M5.6 8h4.8M5.6 10.2h3.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>',
    repo: '<path d="M4.6 5.4v7.2M4.6 5.4a1.4 1.4 0 1 0 0-.1M4.6 5.4h4.2a1.4 1.4 0 0 1 1.4 1.4v5.8M6 8.6h2.8" stroke="currentColor" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    feedback: '<path d="M2.8 5.4a1.8 1.8 0 0 1 1.8-1.8h6.8a1.8 1.8 0 0 1 1.8 1.8v3.8a1.8 1.8 0 0 1-1.8 1.8H7.4L4.6 13V11H4.6a1.8 1.8 0 0 1-1.8-1.8z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>'
  };
  var GLASS_ICON = {
    frosted: "glass",
    matte: "matte",
    liquid: "liquid",
    off: "solid"
  };
  var GLASS_LABEL = {
    frosted: "毛玻璃",
    matte: "磨砂玻璃",
    liquid: "液态玻璃",
    off: "关闭玻璃"
  };
  function icon2(name, cls = "dsh-bloom-row__icon") {
    return `<svg class="${cls}" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
  }
  function row(iconName, label, control, extra = "") {
    return `<div class="dsh-bloom-row"${extra}>
    <span class="dsh-bloom-row__lead">${icon2(iconName)}<span class="dsh-bloom-row__label">${label}</span></span>
    <span class="dsh-bloom-row__control">${control}</span>
  </div>`;
  }
  function groupTitle(label, extra = "") {
    return `<div class="dsh-bloom-group"${extra}>${label}</div>`;
  }
  var AMBIENCE_LABELS2 = {
    diagonal: "对角漫染",
    galaxy: "漫天星辰",
    matrix: "代码矩阵",
    fireworks: "满城烟火",
    corner: "角落微光",
    stream: "斜光流转",
    wash: "水彩晕染",
    clear: "清透留白",
    off: "不显示"
  };
  var AMBIENCE_ICONS = {
    diagonal: "ambDiagonal",
    galaxy: "ambGalaxy",
    matrix: "ambMatrix",
    fireworks: "ambFireworks",
    corner: "ambCorner",
    stream: "ambStream",
    wash: "ambWash",
    clear: "ambClear",
    off: "ambOff"
  };
  function buildRotationRowHTML() {
    const rotationOptions = ROTATION_MINUTES.map((m) => `<option value="${m}"${readRotationMinutes() === m ? " selected" : ""}>${m === 0 ? tr("关闭自动换色") : tr("每 {0} 分钟", m)}</option>`).join("");
    return row("rotation", tr("自动换色"), `<select class="dsh-bloom-rotation__select" aria-label="${tr("自动换色")}">${rotationOptions}</select>`);
  }
  function buildDetailRowsHTML() {
    const glassChoices = GLASS_MODES.map((mode) => {
      const ic = GLASS_ICON[mode];
      const label = tr(GLASS_LABEL[mode]);
      const on = mode === readGlassMode();
      return `<button type="button" class="dsh-bloom-icon-choice" data-glass="${mode}" role="radio" aria-checked="${on}" data-active="${on}" title="${label}" aria-label="${label}">${icon2(ic, "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${label}</span></button>`;
    }).join("");
    const ambience = Object.keys(VISIBLE_AMBIENCE_PRESETS).map((scheme) => {
      const current = readAmbience(scheme);
      const buttons = VISIBLE_AMBIENCE_PRESETS[scheme].map((preset) => {
        const label = tr(AMBIENCE_LABELS2[preset]);
        return `<button type="button" class="dsh-bloom-icon-choice" data-preset="${preset}" role="radio" aria-checked="${preset === current}" data-active="${preset === current}" title="${label}" aria-label="${label}">${icon2(AMBIENCE_ICONS[preset], "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${label}</span></button>`;
      }).join("");
      const hint = scheme === "dark" ? tr("深色背景") : tr("浅色背景");
      return `<div class="dsh-bloom-ambience" data-scheme="${scheme}" role="radiogroup" aria-label="${hint}">${buttons}</div>`;
    }).join("");
    const meteorColor = readMeteorColorMode();
    const meteorDensity = readMeteorDensity();
    const meteorSpeed = readMeteorSpeed();
    const motionOn = readMotion();
    const edgeGlowOn = readEdgeGlowEnabled();
    const motionPower = readMotionPower();
    const textTone = readTextTone();
    const blurStrength = readBlurStrength();
    const updateCheckOn = readUpdateCheckEnabled();
    return `${groupTitle(tr("质感"))}
    <div class="dsh-bloom-group__body">
      ${row("glass", tr("材质"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("质感")}">${glassChoices}</span>`)}
      <p class="dsh-bloom-hint" data-glass-hint hidden></p>
      ${row("glass", tr("模糊强度"), `<span class="dsh-bloom-range-wrap"><input class="dsh-bloom-range" data-blur-range type="range" min="8" max="36" step="1" value="${blurStrength}" aria-label="${tr("模糊强度")}" /><span class="dsh-bloom-range__val" data-blur-val>${blurStrength}px</span></span>`, " data-blur-row")}
      ${row("glass", tr("四季微景"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("四季微景")}">${seasonChoiceButtons("dsh-bloom-icon-choice", "dsh-bloom-icon-choice__label")}</span>`, " data-glass-row")}
      ${row("festival", tr("节日效果"), festivalSelectHTML(), " data-glass-row")}
      ${row("clock", tr("时辰钟"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("时辰钟")}">${clockChoiceButtons("dsh-bloom-icon-choice", "dsh-bloom-icon-choice__label")}</span>${clockNoteHTML()}`, " data-clock-row")}
      ${row("motion", tr("边缘光晕特效"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("边缘光晕特效")}">
        <button type="button" class="dsh-bloom-icon-choice" data-edge-glow="on" role="radio" aria-checked="${edgeGlowOn}" data-active="${edgeGlowOn}" title="${tr("开启")}" aria-label="${tr("开启")}"><span class="dsh-bloom-icon-choice__label">${tr("开启")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-edge-glow="off" role="radio" aria-checked="${!edgeGlowOn}" data-active="${!edgeGlowOn}" title="${tr("停用")}" aria-label="${tr("停用")}"><span class="dsh-bloom-icon-choice__label">${tr("停用")}</span></button>
      </span>`)}
      ${row("colorful", tr("暗色字色"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("暗色字色")}">
        <button type="button" class="dsh-bloom-icon-choice" data-text-tone="default" role="radio" aria-checked="${textTone === "default"}" data-active="${textTone === "default"}" title="${tr("标准")}" aria-label="${tr("标准")}"><span class="dsh-bloom-icon-choice__label">${tr("标准")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-text-tone="soft" role="radio" aria-checked="${textTone === "soft"}" data-active="${textTone === "soft"}" title="${tr("柔和")}" aria-label="${tr("柔和")}"><span class="dsh-bloom-icon-choice__label">${tr("柔和")}</span></button>
      </span>`, " data-dark-only-row")}
    </div>
    ${groupTitle(tr("背景"))}
    <div class="dsh-bloom-group__body">
      ${row("background", tr("氛围"), `<span class="dsh-bloom-ambience-wrap">${ambience}</span>`, " data-glass-row")}
      ${decorNoteHTML()}
    </div>
    ${groupTitle(tr("流星"), " data-meteor-group")}
    <div class="dsh-bloom-group__body" data-meteor-group>
      ${row("meteor", tr("颜色"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("流星颜色")}">
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-color="solid" role="radio" aria-checked="${meteorColor === "solid"}" data-active="${meteorColor === "solid"}" title="${tr("纯色")}" aria-label="${tr("纯色")}">${icon2("solid", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("纯色")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-color="colorful" role="radio" aria-checked="${meteorColor === "colorful"}" data-active="${meteorColor === "colorful"}" title="${tr("彩色")}" aria-label="${tr("彩色")}">${icon2("colorful", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("彩色")}</span></button>
      </span>`, ' data-meteor-row="color"')}
      ${row("meteor", tr("密度"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("流星密度")}">
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-density="none" role="radio" aria-checked="${meteorDensity === "none"}" data-active="${meteorDensity === "none"}" title="${tr("不显示")}" aria-label="${tr("不显示")}">${icon2("densityNone", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("不显示")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-density="sparse" role="radio" aria-checked="${meteorDensity === "sparse"}" data-active="${meteorDensity === "sparse"}" title="${tr("稀疏")}" aria-label="${tr("稀疏")}">${icon2("sparse", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("稀疏")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-density="standard" role="radio" aria-checked="${meteorDensity === "standard"}" data-active="${meteorDensity === "standard"}" title="${tr("标准")}" aria-label="${tr("标准")}">${icon2("standard", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("标准")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-density="dense" role="radio" aria-checked="${meteorDensity === "dense"}" data-active="${meteorDensity === "dense"}" title="${tr("密集")}" aria-label="${tr("密集")}">${icon2("dense", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("密集")}</span></button>
      </span>`, ' data-meteor-row="density"')}
      ${row("meteor", tr("速度"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("流星速度")}">
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-speed="slow" role="radio" aria-checked="${meteorSpeed === "slow"}" data-active="${meteorSpeed === "slow"}" title="${tr("慢")}" aria-label="${tr("慢")}">${icon2("slow", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("慢")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-speed="standard" role="radio" aria-checked="${meteorSpeed === "standard"}" data-active="${meteorSpeed === "standard"}" title="${tr("标准")}" aria-label="${tr("标准")}">${icon2("standard", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("标准")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-meteor-speed="fast" role="radio" aria-checked="${meteorSpeed === "fast"}" data-active="${meteorSpeed === "fast"}" title="${tr("快")}" aria-label="${tr("快")}">${icon2("fast", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("快")}</span></button>
      </span>`, ' data-meteor-row="speed"')}
    </div>
    ${groupTitle(tr("动效"))}
    <div class="dsh-bloom-group__body">
      ${row("motion", tr("动效"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("动效")}">
        <button type="button" class="dsh-bloom-icon-choice" data-motion="on" role="radio" aria-checked="${motionOn}" data-active="${motionOn}" title="${tr("开启")}" aria-label="${tr("开启")}">${icon2("motion", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("开启")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-motion="off" role="radio" aria-checked="${!motionOn}" data-active="${!motionOn}" title="${tr("停用")}" aria-label="${tr("停用")}">${icon2("motionOff", "dsh-bloom-icon-choice__icon")}<span class="dsh-bloom-icon-choice__label">${tr("停用")}</span></button>
      </span>`)}
      ${row("motion", tr("省电策略"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("省电策略")}">
        <button type="button" class="dsh-bloom-icon-choice" data-motion-power="always" role="radio" aria-checked="${motionPower === "always"}" data-active="${motionPower === "always"}" title="${tr("始终")}" aria-label="${tr("始终")}"><span class="dsh-bloom-icon-choice__label">${tr("始终")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-motion-power="plugged" role="radio" aria-checked="${motionPower === "plugged"}" data-active="${motionPower === "plugged"}" title="${tr("仅插电")}" aria-label="${tr("仅插电")}"><span class="dsh-bloom-icon-choice__label">${tr("仅插电")}</span></button>
      </span>`, " data-power-row")}
    </div>
    ${buildAboutHTML(updateCheckOn)}`;
  }
  var REPO_URL = "https://github.com/webkubor/dsh-bloom-theme";
  function buildAboutHTML(updateCheckOn) {
    const link = (href, label) => `<a class="dsh-bloom-about__link" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="dsh-bloom-about__ext" aria-hidden="true">↗</span></a>`;
    return `${groupTitle(tr("关于 Bloom"))}
    <div class="dsh-bloom-group__body">
      ${row("about", tr("版本"), `<span class="dsh-bloom-about__ver">v${PLUGIN_VERSION_LABEL}</span>`)}
      ${row("about", tr("自动检查更新"), `<span class="dsh-bloom-icon-seg" role="radiogroup" aria-label="${tr("自动检查更新")}">
        <button type="button" class="dsh-bloom-icon-choice" data-update-check="on" role="radio" aria-checked="${updateCheckOn}" data-active="${updateCheckOn}" title="${tr("开启")}" aria-label="${tr("开启")}"><span class="dsh-bloom-icon-choice__label">${tr("开启")}</span></button>
        <button type="button" class="dsh-bloom-icon-choice" data-update-check="off" role="radio" aria-checked="${!updateCheckOn}" data-active="${!updateCheckOn}" title="${tr("停用")}" aria-label="${tr("停用")}"><span class="dsh-bloom-icon-choice__label">${tr("停用")}</span></button>
      </span>`)}
      ${row("changelog", tr("更新日志"), link(`${REPO_URL}/releases`, tr("查看更新日志")))}
      ${row("repo", tr("源码仓库"), link(REPO_URL, "GitHub"))}
      ${row("feedback", tr("反馈问题"), link(`${REPO_URL}/issues/new`, tr("提交问题")))}
      <div class="dsh-bloom-callout">
        <div class="dsh-bloom-callout__body">
          <div class="dsh-bloom-callout__title">${tr("浅色方案征集中")}</div>
          <div class="dsh-bloom-callout__desc">${tr("浅色主题质感还在打磨中，欢迎推荐配色或附截图提 Feature。")}</div>
        </div>
        ${link(`${REPO_URL}/issues/new?template=feature_request.yml`, tr("提建议 / 附图"))}
      </div>
    </div>`;
  }
  function bindDetailEvents(el) {
    const onInput = (e) => {
      const range = e.target.closest("[data-blur-range]");
      if (!range) return;
      const px = Number(range.value);
      applyBlurStrength(px);
      const val = el.querySelector("[data-blur-val]");
      if (val) val.textContent = `${Math.round(px)}px`;
    };
    const onChange = (e) => {
      if (handleDecorChange(e.target)) return;
      const control = e.target.closest(".dsh-bloom-rotation__select");
      if (control) {
        setRotationMinutes(Number(control.value));
        return;
      }
    };
    const onClick = (e) => {
      const target = e.target;
      const meteorBtn = target.closest("[data-meteor-color]");
      if (meteorBtn) {
        const mode = meteorBtn.dataset.meteorColor;
        if (mode === "solid" || mode === "colorful") {
          writeMeteorColorMode(mode);
          el.querySelectorAll("[data-meteor-color]").forEach((button) => {
            const active = button.dataset.meteorColor === mode;
            button.dataset.active = String(active);
            button.setAttribute("aria-checked", String(active));
          });
        }
        e.stopPropagation();
        return;
      }
      const densityBtn = target.closest("[data-meteor-density]");
      if (densityBtn) {
        const density = densityBtn.dataset.meteorDensity;
        if (METEOR_DENSITIES.includes(density)) {
          writeMeteorDensity(density);
          applyMeteorDensity(document, density);
          el.querySelectorAll("[data-meteor-density]").forEach((button) => {
            const active = button.dataset.meteorDensity === density;
            button.dataset.active = String(active);
            button.setAttribute("aria-checked", String(active));
          });
        }
        e.stopPropagation();
        return;
      }
      const speedBtn = target.closest("[data-meteor-speed]");
      if (speedBtn) {
        const speed = speedBtn.dataset.meteorSpeed;
        if (METEOR_SPEEDS.includes(speed)) {
          writeMeteorSpeed(speed);
          applyMeteorSpeed(document, speed);
          el.querySelectorAll("[data-meteor-speed]").forEach((button) => {
            const active = button.dataset.meteorSpeed === speed;
            button.dataset.active = String(active);
            button.setAttribute("aria-checked", String(active));
          });
        }
        e.stopPropagation();
        return;
      }
      const ambienceBtn = target.closest(".dsh-bloom-icon-choice[data-preset]");
      if (ambienceBtn) {
        e.stopPropagation();
        const row2 = ambienceBtn.closest(".dsh-bloom-ambience");
        const scheme = row2?.dataset.scheme;
        if (row2 && scheme && writeAmbience(scheme, ambienceBtn.dataset.preset ?? "")) {
          row2.querySelectorAll(".dsh-bloom-icon-choice[data-preset]").forEach((b) => {
            const on = b === ambienceBtn;
            b.dataset.active = String(on);
            b.setAttribute("aria-checked", String(on));
          });
          syncDecorControls(el);
        }
        return;
      }
      const motionBtn = target.closest("[data-motion]");
      if (motionBtn) {
        e.stopPropagation();
        const on = motionBtn.dataset.motion === "on";
        applyMotion(on);
        el.querySelectorAll("[data-motion]").forEach((b) => {
          const active = b.dataset.motion === "on" === on;
          b.dataset.active = String(active);
          b.setAttribute("aria-checked", String(active));
        });
        syncDecorControls(el);
        return;
      }
      if (handleDecorClick(target)) {
        e.stopPropagation();
        syncDecorControls(el);
        return;
      }
      const edgeBtn = target.closest("[data-edge-glow]");
      if (edgeBtn) {
        e.stopPropagation();
        const on = edgeBtn.dataset.edgeGlow === "on";
        applyEdgeGlowEnabled(on);
        el.querySelectorAll("[data-edge-glow]").forEach((b) => {
          const active = b.dataset.edgeGlow === "on" === on;
          b.dataset.active = String(active);
          b.setAttribute("aria-checked", String(active));
        });
        return;
      }
      const toneBtn = target.closest("[data-text-tone]");
      if (toneBtn) {
        e.stopPropagation();
        const tone = toneBtn.dataset.textTone === "soft" ? "soft" : "default";
        applyTextTone(tone);
        el.querySelectorAll("[data-text-tone]").forEach((b) => {
          const active = b.dataset.textTone === tone;
          b.dataset.active = String(active);
          b.setAttribute("aria-checked", String(active));
        });
        return;
      }
      const powerBtn = target.closest("[data-motion-power]");
      if (powerBtn) {
        e.stopPropagation();
        const mode = powerBtn.dataset.motionPower === "plugged" ? "plugged" : "always";
        applyMotionPower(mode);
        el.querySelectorAll("[data-motion-power]").forEach((b) => {
          const active = b.dataset.motionPower === mode;
          b.dataset.active = String(active);
          b.setAttribute("aria-checked", String(active));
        });
        return;
      }
      const updBtn = target.closest("[data-update-check]");
      if (updBtn) {
        e.stopPropagation();
        const on = updBtn.dataset.updateCheck === "on";
        applyUpdateCheckEnabled(on);
        el.querySelectorAll("[data-update-check]").forEach((b) => {
          const active = b.dataset.updateCheck === "on" === on;
          b.dataset.active = String(active);
          b.setAttribute("aria-checked", String(active));
        });
        return;
      }
      const glassBtn = target.closest(".dsh-bloom-icon-choice[data-glass]");
      if (glassBtn) {
        const mode = glassBtn.dataset.glass;
        if (GLASS_MODES.includes(mode)) {
          writeGlassMode(mode);
          syncGlassRow(el);
          syncDecorControls(el);
        }
        e.stopPropagation();
        return;
      }
    };
    el.addEventListener("input", onInput);
    el.addEventListener("change", onChange);
    el.addEventListener("click", onClick);
    syncGlassRow(el);
    return () => {
      el.removeEventListener("input", onInput);
      el.removeEventListener("change", onChange);
      el.removeEventListener("click", onClick);
    };
  }
  function syncGlassRow(el) {
    const seg = Array.from(el.querySelectorAll(".dsh-bloom-icon-seg")).find((node) => node.querySelector("[data-glass]"));
    if (!seg) return;
    const stored = readGlassMode();
    const effective = effectiveGlassMode();
    const shown = stored === "auto" ? effective === "solid" ? "liquid" : effective : stored;
    for (const btn of Array.from(seg.querySelectorAll(".dsh-bloom-icon-choice[data-glass]"))) {
      const on = btn.dataset.glass === shown;
      btn.dataset.active = String(on);
      btn.setAttribute("aria-checked", String(on));
    }
    const hint = el.querySelector("[data-glass-hint]");
    if (!hint) return;
    const systemDowngraded = effective === "solid" && stored !== "off";
    hint.hidden = !systemDowngraded;
    if (systemDowngraded) {
      hint.textContent = tr("系统设置已降低透明效果；已保留你的质感选择。");
    }
  }

  // src/bloom-icon.ts
  function bloomIconSVG() {
    return `<svg class="dsh-bloom-settings-icon__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
    <g>
      <ellipse cx="12" cy="7.4" rx="2.6" ry="4.6"/>
      <ellipse cx="12" cy="7.4" rx="2.6" ry="4.6" transform="rotate(72 12 12)"/>
      <ellipse cx="12" cy="7.4" rx="2.6" ry="4.6" transform="rotate(144 12 12)"/>
      <ellipse cx="12" cy="7.4" rx="2.6" ry="4.6" transform="rotate(216 12 12)"/>
      <ellipse cx="12" cy="7.4" rx="2.6" ry="4.6" transform="rotate(288 12 12)"/>
      <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none"/>
    </g>
  </svg>`;
  }

  // src/settings.ts
  var BLOOM_SECTION_ID = "dsh-bloom-theme.appearance";
  function buildPaletteSwatchesHTML(current) {
    const dark = typeof document !== "undefined" && document.body?.hasAttribute("data-ds-dark-theme");
    return FEATURED_VARIANTS.map((variant) => {
      const p = PALETTE[variant];
      const active = variant === current;
      const accent = dark ? p.accentD : p.accentL;
      const bg = dark ? p.bgD : p.bgL;
      return `<button type="button" class="dsh-bloom-swatch" role="radio" aria-checked="${active}" data-variant="${variant}" data-active="${active}" style="--sw-accent:${accent};--sw-bg:${bg};--sw-rgb:${p.morandi}">
      <span class="dsh-bloom-swatch__orb" aria-hidden="true"></span>
      <span class="dsh-bloom-swatch__name">${variantName(variant)}</span>
    </button>`;
    }).join("");
  }
  function buildDetailHTML() {
    const current = document.body?.dataset.bloomVariant ?? readVariant();
    return `<div class="dsh-bloom-group">${tr("主题")}</div>
    <div class="dsh-bloom-group__body">
      <div class="dsh-bloom-row dsh-bloom-row--palette">
        <span class="dsh-bloom-row__lead"><span class="dsh-bloom-row__icon" aria-hidden="true">${bloomIconSVG()}</span><span class="dsh-bloom-row__label">${tr("配色")}</span></span>
        <div class="dsh-bloom-palette-grid" role="radiogroup" aria-label="${tr("配色")}">${buildPaletteSwatchesHTML(current)}</div>
      </div>
      ${buildRotationRowHTML()}
    </div>${buildDetailRowsHTML()}`;
  }
  function registerBloomSettings(ctx, ns, React) {
    ctx.slots.inject("settings.section", () => ctx.slots.register({
      name: "settings.section",
      id: BLOOM_SECTION_ID,
      order: 50,
      label: () => tr("Bloom"),
      locale: ns
    }, createBloomSettings(React)));
    ctx.slots.inject("settings.section.icon", () => ctx.slots.register({
      name: "settings.section.icon",
      id: BLOOM_SECTION_ID,
      order: 50,
      label: () => tr("Bloom"),
      locale: ns
    }, createBloomIcon(React)));
  }
  function createBloomIcon(React) {
    return function BloomIcon({ size = 16 }) {
      return React.createElement("span", {
        className: "dsh-bloom-settings-icon",
        style: { width: `${size}px`, height: `${size}px` },
        "aria-hidden": "true",
        dangerouslySetInnerHTML: { __html: bloomIconSVG() }
      });
    };
  }
  function createBloomSettings(React) {
    return function BloomAppearance() {
      const ref = React.useRef(null);
      React.useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const rebuild = () => {
          el.innerHTML = buildDetailHTML();
          el.rebuildDetail = rebuild;
        };
        rebuild();
        const unbind = bindDetailEvents(el);
        const onPaletteClick = (e) => {
          const btn = e.target.closest(".dsh-bloom-swatch[data-variant]");
          if (btn?.dataset.variant) applyVariant(btn.dataset.variant);
        };
        const stopPaletteSync = onVariantChange((variant) => {
          el.querySelectorAll(".dsh-bloom-swatch[data-variant]").forEach((btn) => {
            const on = btn.dataset.variant === variant;
            btn.dataset.active = String(on);
            btn.setAttribute("aria-checked", String(on));
          });
        });
        el.addEventListener("click", onPaletteClick);
        const onLanguageChange = () => rebuild();
        window.addEventListener(LANG_CHANGE_EVENT, onLanguageChange);
        return () => {
          window.removeEventListener(LANG_CHANGE_EVENT, onLanguageChange);
          el.removeEventListener("click", onPaletteClick);
          stopPaletteSync();
          unbind();
        };
      }, []);
      return React.createElement("div", { ref, className: "dsh-bloom-detail" });
    };
  }

  // src/shichen-clock.ts
  var DIZHI = [
    ["子鼠", "Zi"],
    ["丑牛", "Chou"],
    ["寅虎", "Yin"],
    ["卯兔", "Mao"],
    ["辰龙", "Chen"],
    ["巳蛇", "Si"],
    ["午马", "Wu"],
    ["未羊", "Wei"],
    ["申猴", "Shen"],
    ["酉鸡", "You"],
    ["戌狗", "Xu"],
    ["亥猪", "Hai"]
  ];
  var SEASON_TAG = {
    spring: "春",
    summer: "夏",
    autumn: "秋",
    winter: "冬"
  };
  var disposeClock;
  function clockAngles(date) {
    const h = date.getHours();
    const m = date.getMinutes();
    const deg = ((h + m / 60) * 15 % 360 + 360) % 360;
    const index = Math.floor((h + 1) % 24 / 2);
    return { index, deg };
  }
  function polar(cx, cy, r, deg) {
    const rad = (deg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  }
  function arcPath(cx, cy, r, startDeg, endDeg) {
    const [sx, sy] = polar(cx, cy, r, startDeg);
    const [ex, ey] = polar(cx, cy, r, endDeg);
    return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${r} ${r} 0 0 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`;
  }
  function renderClockSVG(date) {
    const { index, deg } = clockAngles(date);
    const shichen = resolveShichen(date);
    const season = calendarSeason(date);
    const isEn = getLang() === "en";
    const cx = 100;
    const cy = 100;
    const ringR = 66;
    const labelR = 85;
    const ticks = [];
    for (let i = 0; i < 60; i++) {
      const a = i * 6;
      const major = i % 5 === 0;
      const [x1, y1] = polar(cx, cy, ringR - (major ? 4.5 : 2), a);
      const [x2, y2] = polar(cx, cy, ringR, a);
      ticks.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${major ? "sc-tick-major" : "sc-tick-minor"}"/>`);
    }
    const labels = DIZHI.map(([zh, en], i) => {
      const a = i * 30;
      const [x, y] = polar(cx, cy, labelR, a);
      const active = i === index;
      const text = isEn ? en : zh;
      return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="sc-label${active ? " is-active" : ""}" text-anchor="middle" dominant-baseline="central">${text}</text>`;
    }).join("");
    const [tipX, tipY] = polar(cx, cy, ringR, deg);
    const [tailX, tailY] = polar(cx, cy, 12, deg + 180);
    const [innerX, innerY] = polar(cx, cy, 10, deg);
    const trail = arcPath(cx, cy, ringR, deg - 36, deg);
    const { badge } = resolveCalendarMoment(date);
    const prefix = badge ? tr(badge.label) : isEn ? tr(SEASON_TAG[season] ?? "") : SEASON_TAG[season] ?? "";
    const sub = `${prefix} · ${shichen.name}`;
    return `<svg class="dsh-bloom-shichen-clock__svg" viewBox="0 0 200 200" width="156" height="156" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="sc-bg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" class="sc-bg-in"/>
        <stop offset="72%" class="sc-bg-mid"/>
        <stop offset="100%" class="sc-bg-out"/>
      </radialGradient>
      <linearGradient id="sc-beam" x1="${cx}" y1="${cy}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" gradientUnits="userSpaceOnUse">
        <stop offset="0%" class="sc-beam-0"/>
        <stop offset="68%" class="sc-beam-1"/>
        <stop offset="100%" class="sc-beam-2"/>
      </linearGradient>
      <linearGradient id="sc-trail" x1="${polar(cx, cy, ringR, deg - 36)[0].toFixed(1)}" y1="${polar(cx, cy, ringR, deg - 36)[1].toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="currentColor" stop-opacity="0"/>
        <stop offset="100%" stop-color="currentColor" stop-opacity="0.92"/>
      </linearGradient>
      <filter id="sc-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${ringR}" fill="url(#sc-bg)"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR}" class="sc-ring"/>
    <circle cx="${cx}" cy="${cy}" r="${ringR - 13}" class="sc-ring-inner"/>
    ${ticks.join("")}
    <path d="${trail}" class="sc-trail" stroke="url(#sc-trail)" stroke-width="2.6" stroke-linecap="round" filter="url(#sc-glow)"/>
    <line x1="${innerX.toFixed(1)}" y1="${innerY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" class="sc-beam-halo" stroke="url(#sc-beam)" stroke-width="5.2" stroke-linecap="round" opacity="0.34" filter="url(#sc-glow)"/>
    <line x1="${tailX.toFixed(1)}" y1="${tailY.toFixed(1)}" x2="${tipX.toFixed(1)}" y2="${tipY.toFixed(1)}" class="sc-hand" stroke="url(#sc-beam)" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="${tipX.toFixed(1)}" cy="${tipY.toFixed(1)}" r="3.4" class="sc-tip"/>
    <circle cx="${cx}" cy="${cy}" r="5.5" class="sc-hub-outer"/>
    <circle cx="${cx}" cy="${cy}" r="2.3" class="sc-hub-inner"/>
    ${labels}
    <text x="${cx}" y="${cy + 27}" class="sc-sub" text-anchor="middle">${sub}</text>
  </svg>`;
  }
  function buildShichenClockLayer(doc) {
    const el = doc.createElement("div");
    el.id = SHICHEN_CLOCK_ID;
    el.className = SHICHEN_CLOCK_ID;
    el.setAttribute("aria-hidden", "true");
    el.hidden = true;
    return el;
  }
  function addsComposerCard(record) {
    for (const node of record.addedNodes) {
      if (node instanceof Element && (node.matches(COMPOSER_CARD) || node.querySelector(COMPOSER_CARD))) return true;
    }
    return false;
  }
  function initShichenClock() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeClock?.();
    let disposed = false;
    let ownsLayer = false;
    let layer = null;
    let lastKey = "";
    let timer2;
    let card = null;
    let cardDirty = true;
    const getOrCreateLayer = () => {
      const matches = Array.from(document.querySelectorAll(`#${SHICHEN_CLOCK_ID}`));
      const preferred = matches.find((el) => el.closest(".dsh-bloom-overlay") !== null) ?? matches[0];
      if (preferred) {
        for (const el of matches) {
          if (el !== preferred) el.remove();
        }
        if (preferred.closest(".dsh-bloom-overlay") !== null) ownsLayer = false;
        return preferred;
      }
      const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
      if (!host) return null;
      const created = buildShichenClockLayer(document);
      host.appendChild(created);
      ownsLayer = true;
      return created;
    };
    const cardResize = new ResizeObserver(() => sync());
    const isCrowded = () => {
      if (window.innerWidth < 1140) return true;
      if (cardDirty || card && !(card.isConnected && card.matches(COMPOSER_CARD))) {
        card = findComposerCard();
        cardDirty = false;
        cardResize.disconnect();
        if (card) cardResize.observe(card);
      }
      const cardRight = card?.getBoundingClientRect().right ?? 0;
      return cardRight > 0 && window.innerWidth - cardRight < 184;
    };
    const sync = () => {
      if (disposed) return;
      if (!layer?.isConnected) {
        layer = getOrCreateLayer();
        lastKey = "";
      }
      if (!layer) return;
      const enabled = readClockEnabled();
      const crowded = enabled && isCrowded();
      if (layer.dataset.crowded !== String(crowded)) {
        layer.dataset.crowded = String(crowded);
        syncDecorControls(document);
      }
      const modalOpen = Array.from(modals2.elements).some((m) => m.matches(ARIA_MODAL));
      if (!enabled || modalOpen || crowded) {
        if (!layer.hidden) layer.hidden = true;
        return;
      }
      const now = /* @__PURE__ */ new Date();
      const season = calendarSeason(now);
      const badgeId = resolveCalendarMoment(now).badge?.id ?? "";
      const lang = getLang();
      const dark = document.body?.hasAttribute("data-ds-dark-theme") ? "d" : "l";
      const key = `${now.getHours()}:${now.getMinutes()}:${season}:${badgeId}:${lang}:${dark}`;
      if (key !== lastKey) {
        lastKey = key;
        layer.dataset.bloomSeason = season;
        layer.innerHTML = renderClockSVG(now);
      }
      if (layer.hidden) layer.hidden = false;
    };
    const rescan = () => {
      cardDirty = true;
      sync();
    };
    const modals2 = watchModals(sync);
    const stopDomObserver = subscribeDomMutations((records) => {
      if (records.some(addsComposerCard)) {
        rescan();
        return;
      }
      for (const rec of records) {
        if (rec.type === "attributes" && (rec.attributeName === "data-bloom-frost" || rec.attributeName === "data-bloom-clock" || rec.attributeName === "data-bloom-season-choice" || rec.attributeName === "data-bloom-season-override" || rec.attributeName === "data-bloom-festival-override" || rec.attributeName === "data-ds-dark-theme")) {
          sync();
          return;
        }
      }
    });
    const onVisible = () => {
      if (!document.hidden) rescan();
    };
    window.addEventListener("resize", rescan, { passive: true });
    window.addEventListener("focus", rescan, { passive: true });
    window.addEventListener(LANG_CHANGE_EVENT, sync);
    document.addEventListener("transitionend", sync, { passive: true, capture: true });
    document.addEventListener("visibilitychange", onVisible);
    timer2 = window.setInterval(rescan, 6e4);
    sync();
    const dispose = () => {
      disposed = true;
      if (timer2 !== void 0) window.clearInterval(timer2);
      modals2.dispose();
      stopDomObserver();
      cardResize.disconnect();
      window.removeEventListener("resize", rescan);
      window.removeEventListener("focus", rescan);
      window.removeEventListener(LANG_CHANGE_EVENT, sync);
      document.removeEventListener("transitionend", sync, true);
      document.removeEventListener("visibilitychange", onVisible);
      for (const cur of Array.from(document.querySelectorAll(`#${SHICHEN_CLOCK_ID}`))) {
        if (ownsLayer && cur.closest(".dsh-bloom-overlay") === null) cur.remove();
        else {
          cur.hidden = true;
          cur.replaceChildren();
        }
      }
      if (disposeClock === dispose) disposeClock = void 0;
    };
    disposeClock = dispose;
    return dispose;
  }

  // src/festival-scene.ts
  function seededRand(seed) {
    let s = seed >>> 0;
    return () => {
      s = s * 1664525 + 1013904223 >>> 0;
      return s / 4294967296;
    };
  }
  function buildFestivalFallHTML(festival, compact = false) {
    const rand2 = seededRand(festival.charCodeAt(0) * 7919 + festival.length * 131 + (compact ? 29 : 11));
    if (festival === "chuxi" || festival === "spring_festival" || festival === "new_year") {
      const tints2 = ["#e63946", "#f4a261", "#d97706", "#ff6b6b", "#fbbf24"];
      const n2 = compact ? 8 : 16;
      return Array.from({ length: n2 }, (_, i) => {
        const left = (5 + rand2() * 90).toFixed(1);
        const size = (4.2 + rand2() * 3.4).toFixed(1);
        const dur = (3 + rand2() * 2.6).toFixed(1);
        const delay = (-rand2() * 5.8).toFixed(1);
        const drift = (-16 + rand2() * 32).toFixed(0);
        return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints2[i % tints2.length]}"></i>`;
      }).join("");
    }
    if (festival === "lantern" || festival === "mid_autumn" || festival === "qixi") {
      const n2 = compact ? 6 : 11;
      return Array.from({ length: n2 }, (_, i) => {
        const left = (6 + rand2() * 88).toFixed(1);
        const top = (14 + rand2() * 56).toFixed(1);
        const size = (5.5 + rand2() * 4.5).toFixed(1);
        const dur = (3.4 + rand2() * 3).toFixed(1);
        const delay = (-rand2() * 6).toFixed(1);
        const cls = festival === "qixi" && i % 2 === 0 ? "ss-firefly ss-firefly--jade" : "ss-firefly";
        return `<i class="${cls}" style="left:${left}%;top:${top}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s"></i>`;
      }).join("");
    }
    const tints = festival === "dragon_boat" ? ["#78d8a4", "#a8ecc4", "#ffd97d"] : ["#b6e8c6", "#d8f4e2", "#e4f0ff"];
    const n = compact ? 6 : 10;
    return Array.from({ length: n }, (_, i) => {
      const left = (6 + rand2() * 88).toFixed(1);
      const size = (4.2 + rand2() * 2.8).toFixed(1);
      const dur = (3.2 + rand2() * 2.6).toFixed(1);
      const delay = (-rand2() * 5.5).toFixed(1);
      const drift = (8 + rand2() * 20).toFixed(0);
      return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints[i % tints.length]}"></i>`;
    }).join("");
  }
  function drawLantern(ctx, x, y, r, dark) {
    const rx = r * 1.12;
    const ry = r * 0.9;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = "butt";
    const halo = ctx.createRadialGradient(0, 0, r * 0.5, 0, 0, r * 2);
    halo.addColorStop(0, dark ? "rgba(255, 120, 60, 0.26)" : "rgba(240, 110, 60, 0.16)");
    halo.addColorStop(1, "rgba(255, 110, 50, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2, 0, Math.PI * 2);
    ctx.fill();
    const silk = ctx.createRadialGradient(0, r * 0.22, r * 0.08, 0, 0, rx);
    silk.addColorStop(0, "#ffc76a");
    silk.addColorStop(0.28, "#f8693a");
    silk.addColorStop(0.62, "#d2261f");
    silk.addColorStop(1, "#7c0d10");
    ctx.fillStyle = silk;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = Math.max(0.5, r * 0.035);
    ctx.strokeStyle = "rgba(92, 8, 8, 0.5)";
    for (const turn of [0.28, 0.56, 0.84, 1.12, 1.4]) {
      ctx.beginPath();
      ctx.ellipse(0, 0, rx * Math.sin(turn), ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    const sheen = ctx.createRadialGradient(-rx * 0.4, -ry * 0.5, 0, -rx * 0.4, -ry * 0.5, r * 0.55);
    sheen.addColorStop(0, "rgba(255, 232, 210, 0.36)");
    sheen.addColorStop(1, "rgba(255, 232, 210, 0)");
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    const half = r * 0.44;
    const brass = ctx.createLinearGradient(-half, 0, half, 0);
    brass.addColorStop(0, "#7d4d0c");
    brass.addColorStop(0.35, "#ffe39a");
    brass.addColorStop(0.6, "#dba038");
    brass.addColorStop(1, "#6f420a");
    ctx.fillStyle = brass;
    const lip = r * 0.2;
    for (const top of [-ry - lip * 0.5, ry - lip * 0.5]) {
      ctx.beginPath();
      ctx.roundRect(-half, top, half * 2, lip, lip * 0.35);
      ctx.fill();
    }
    const knot = ry + lip * 0.5;
    ctx.lineWidth = Math.max(0.5, r * 0.045);
    for (let i = -4; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? "#c9241f" : "#8f1414";
      ctx.beginPath();
      ctx.moveTo(i * r * 0.03, knot);
      ctx.quadraticCurveTo(i * r * 0.055, knot + r * 0.4, i * r * 0.06, knot + r * (0.86 - Math.abs(i) * 0.02));
      ctx.stroke();
    }
    ctx.fillStyle = brass;
    ctx.fillRect(-r * 0.13, knot + r * 0.16, r * 0.26, r * 0.1);
    ctx.restore();
  }
  function drawSnowCap(ctx, x, y, r, dark) {
    const snow = ctx.createLinearGradient(0, y - r * 1.15, 0, y - r * 0.5);
    snow.addColorStop(0, "#ffffff");
    snow.addColorStop(1, dark ? "#c9dcf2" : "#b4cce6");
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(x - r * 0.84, y - r * 0.55);
    ctx.quadraticCurveTo(x - r * 0.66, y - r * 1.04, x - r * 0.4, y - r * 1.06);
    ctx.quadraticCurveTo(x, y - r * 1.3, x + r * 0.4, y - r * 1.06);
    ctx.quadraticCurveTo(x + r * 0.66, y - r * 1.04, x + r * 0.84, y - r * 0.55);
    ctx.quadraticCurveTo(x + r * 0.62, y - r * 0.6, x + r * 0.5, y - r * 0.72);
    ctx.quadraticCurveTo(x + r * 0.28, y - r * 0.52, x + r * 0.06, y - r * 0.74);
    ctx.quadraticCurveTo(x - r * 0.2, y - r * 0.56, x - r * 0.42, y - r * 0.72);
    ctx.quadraticCurveTo(x - r * 0.62, y - r * 0.56, x - r * 0.84, y - r * 0.55);
    ctx.fill();
  }
  function drawFestoon(ctx, w, y0, dark, snowy) {
    const roomy = w > 340;
    const right = w - 8;
    const left = right - (roomy ? 110 : 62);
    const top = y0 - 72;
    const sag = 12;
    const ropeY = (x) => {
      const t = (x - left) / (right - left);
      return top + 4 * sag * t * (1 - t);
    };
    const hang = (x, r) => {
      const cy = ropeY(x) + r + 7;
      ctx.beginPath();
      ctx.moveTo(x, ropeY(x));
      ctx.lineTo(x, cy - r * 0.9);
      ctx.stroke();
      drawLantern(ctx, x, cy, r, dark);
      if (snowy) drawSnowCap(ctx, x, cy, r, dark);
    };
    ctx.strokeStyle = dark ? "rgba(255, 214, 124, 0.72)" : "rgba(190, 104, 20, 0.72)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.quadraticCurveTo((left + right) / 2, top + 2 * sag, right, top);
    ctx.stroke();
    hang(right - 30, 17);
    if (roomy) hang(right - 78, 14);
  }
  function drawFestivalCrown(ctx, w, crownH, festival, dark, snowy = false) {
    const y0 = crownH - 1;
    ctx.save();
    ctx.lineCap = "round";
    if (festival === "chuxi" || festival === "spring_festival" || festival === "new_year") {
      drawFestoon(ctx, w, y0, dark, snowy);
      ctx.restore();
      return;
    }
    if (festival === "lantern") {
      const spots = w > 340 ? [[0.58, 24, 8], [0.76, 18, 7], [0.9, 22, 7.5]] : [[0.22, 22, 7.5], [0.78, 22, 7.5]];
      for (const [u, h, r] of spots) {
        const cx = w * u;
        const cy = y0 - h;
        const g = ctx.createRadialGradient(cx, cy + 2, 1, cx, cy, r * 2.1);
        g.addColorStop(0, "rgba(255, 224, 132, 0.85)");
        g.addColorStop(0.5, "rgba(255, 168, 76, 0.45)");
        g.addColorStop(1, "rgba(255, 140, 60, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = dark ? "#ffcf70" : "#e69b38";
        ctx.beginPath();
        ctx.roundRect(cx - r * 0.65, cy - r * 0.85, r * 1.3, r * 1.45, [r * 0.5, r * 0.5, 2, 2]);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    if (festival === "mid_autumn") {
      const mx = w - Math.min(62, w * 0.16);
      const my = y0 - 24;
      const glow = ctx.createRadialGradient(mx, my, 4, mx, my, 24);
      glow.addColorStop(0, "rgba(255, 232, 152, 0.96)");
      glow.addColorStop(0.45, "rgba(255, 214, 118, 0.42)");
      glow.addColorStop(1, "rgba(255, 200, 96, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mx, my, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = dark ? "#ffe699" : "#eab644";
      ctx.beginPath();
      ctx.arc(mx, my, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = dark ? "rgba(132, 198, 138, 0.85)" : "rgba(68, 136, 82, 0.84)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(18, y0);
      ctx.quadraticCurveTo(56, y0 - 22, 106, y0 - 14);
      ctx.stroke();
      ctx.fillStyle = dark ? "#ffe078" : "#e0a21c";
      for (const [ox, oy] of [[44, 14], [52, 18], [68, 20], [76, 16], [92, 16], [98, 13]]) {
        ctx.beginPath();
        ctx.arc(ox, y0 - oy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    if (festival === "dragon_boat") {
      ctx.strokeStyle = dark ? "rgba(116, 224, 186, 0.46)" : "rgba(46, 152, 118, 0.42)";
      ctx.lineWidth = 1.2;
      for (const u of [0.24, 0.5, 0.76]) {
        ctx.beginPath();
        ctx.ellipse(w * u, y0, 24, 4.2, 0, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
      const drawLeafCluster = (bx, dir) => {
        for (const [ang, len] of [[-0.45, 32], [-0.85, 26], [-0.18, 24]]) {
          ctx.save();
          ctx.translate(bx, y0);
          ctx.rotate(dir === 1 ? ang : Math.PI - ang);
          ctx.fillStyle = dark ? "rgba(84, 192, 138, 0.86)" : "rgba(48, 142, 92, 0.84)";
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(len * 0.5, -5.5, len, 0);
          ctx.quadraticCurveTo(len * 0.5, 5.5, 0, 0);
          ctx.fill();
          ctx.restore();
        }
      };
      drawLeafCluster(26, 1);
      drawLeafCluster(w - 26, -1);
      ctx.restore();
      return;
    }
    const accent = festival === "qixi" ? dark ? "rgba(208, 176, 255, 0.68)" : "rgba(138, 98, 214, 0.58)" : dark ? "rgba(142, 214, 158, 0.76)" : "rgba(72, 148, 92, 0.74)";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(20, y0 - 4);
    ctx.quadraticCurveTo(w * 0.5, y0 - 30, w - 20, y0 - 4);
    ctx.stroke();
    ctx.restore();
  }

  // src/firecracker-art.ts
  var POP_SPAN_MS = 2600;
  var REGROW_MS = 700;
  var SCRAP_MS = 1100;
  var SHOW_MS = POP_SPAN_MS + SCRAP_MS + REGROW_MS;
  var STEP = 4.6;
  var LENGTH = 14;
  var GIRTH = 5.4;
  var SWING = 7;
  var COIL = 96;
  var SCRAPS = ["#e0332a", "#b81a18", "#f2604a", "#f3c567"];
  function crackerSprite(shade, scale) {
    const sprite = document.createElement("canvas");
    sprite.width = Math.ceil((LENGTH + 4) * scale);
    sprite.height = Math.ceil((GIRTH + 2) * scale);
    const ctx = sprite.getContext("2d");
    if (!ctx) return sprite;
    ctx.scale(scale, scale);
    ctx.translate(1, 1);
    const round = (stops) => {
      const fill = ctx.createLinearGradient(0, 0, 0, GIRTH);
      for (const [at, color] of stops) fill.addColorStop(at, color);
      return fill;
    };
    const body = round([[0, "#a81617"], [0.26, "#ff6a55"], [0.44, "#e42d24"], [0.76, "#b91717"], [1, "#6a090a"]]);
    const foil = round([[0, "#8a5a12"], [0.28, "#ffe9a6"], [0.5, "#e5ac3c"], [1, "#6b3f08"]]);
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.roundRect(0, 0, LENGTH, GIRTH, 1.1);
    ctx.fill();
    ctx.fillStyle = foil;
    ctx.fillRect(LENGTH - 3.4, 0, 1.5, GIRTH);
    ctx.fillStyle = "#7a1210";
    ctx.beginPath();
    ctx.ellipse(LENGTH, GIRTH / 2, 1.3, GIRTH / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d8b48a";
    ctx.beginPath();
    ctx.ellipse(LENGTH + 0.15, GIRTH / 2, 0.8, GIRTH / 2 - 0.9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = "source-atop";
    ctx.fillStyle = `rgba(40, 0, 0, ${shade})`;
    ctx.fillRect(-1, -1, LENGTH + 4, GIRTH + 2);
    return sprite;
  }
  function layoutCrackers(height, scale) {
    const rand2 = seededRand(20270101);
    const xAt = (y) => Math.sin(y / COIL * Math.PI * 2) * SWING;
    const rope = [];
    const crackers = [];
    const scraps = [];
    const last = height - 24;
    for (let y = 0; y <= height - 6; y += 3) rope.push([xAt(y), y]);
    for (let y = 12; y < last; y += STEP) {
      const order = (last - y) / last;
      const lean = Math.atan2(xAt(y + 1) - xAt(y), 1);
      for (const side of [-1, 1]) {
        const droop = 0.5 + rand2() * 0.42;
        crackers.push({
          x: xAt(y) + side * 0.8,
          y: y + (side === 1 ? STEP / 2 : 0),
          angle: (side === 1 ? droop : Math.PI - droop) - lean,
          shade: Math.floor(rand2() * 3),
          order
        });
      }
      for (let i = 0; i < 2; i++) {
        scraps.push({
          x: xAt(y),
          y,
          vx: (rand2() - 0.5) * 150,
          vy: -30 - rand2() * 90,
          spin: (rand2() - 0.5) * 16,
          size: 1.6 + rand2() * 2.4,
          color: SCRAPS[Math.floor(rand2() * SCRAPS.length)],
          order
        });
      }
    }
    return { crackers, scraps, rope, sprites: [0, 0.09, 0.18].map((shade) => crackerSprite(shade, scale)) };
  }
  function paintCrackers(ctx, string, elapsed) {
    const regrow = elapsed === null ? 1 : Math.max(0, (elapsed - POP_SPAN_MS - SCRAP_MS) / REGROW_MS);
    const burnt = (order) => elapsed !== null && regrow === 0 && elapsed >= order * POP_SPAN_MS;
    ctx.save();
    ctx.globalAlpha = regrow || 1;
    ctx.lineCap = "round";
    for (const [color, width] of [["#5a0a0a", 5], ["#d9a441", 1]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      const bottom = string.rope.length * 3;
      for (const [x, y] of string.rope) if (!burnt((bottom - y) / bottom)) ctx.lineTo(x, y);
      ctx.stroke();
    }
    for (let i = string.crackers.length - 1; i >= 0; i--) {
      const { x, y, angle, shade, order } = string.crackers[i];
      if (burnt(order)) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (Math.cos(angle) < 0) ctx.scale(1, -1);
      ctx.shadowColor = "rgba(40, 0, 0, .4)";
      ctx.shadowBlur = 1.5;
      ctx.shadowOffsetY = 1;
      ctx.drawImage(string.sprites[shade], 0, -GIRTH / 2 - 1, LENGTH + 4, GIRTH + 2);
      ctx.restore();
    }
    ctx.restore();
    if (elapsed !== null && regrow === 0) paintBlast(ctx, string, elapsed);
  }
  function paintBlast(ctx, string, elapsed) {
    ctx.save();
    for (const { x, y, vx, vy, spin, size, color, order } of string.scraps) {
      const age = elapsed - order * POP_SPAN_MS;
      if (age < 0 || age > SCRAP_MS) continue;
      const t = age / 1e3;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - age / SCRAP_MS) * 2);
      ctx.translate(x + vx * t * (1 - t * 0.35), y + vy * t + 190 * t * t);
      ctx.rotate(spin * t);
      ctx.scale(1, Math.abs(Math.cos(spin * t * 1.7)) * 0.8 + 0.2);
      ctx.fillStyle = color;
      ctx.fillRect(-size / 2, -size / 2, size, size * 1.3);
      ctx.restore();
    }
    for (const { x, y, angle, order } of string.crackers) {
      const age = elapsed - order * POP_SPAN_MS;
      if (age < 0 || age > 420) continue;
      const cx = x + Math.cos(angle) * 9;
      const cy = y + Math.sin(angle) * 9;
      const flash = age < 110;
      const r = flash ? 7 + age * 0.09 : 9 + age * 0.03;
      const a = flash ? 0.85 : 0.16 * (1 - age / 420);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      glow.addColorStop(0, flash ? `rgba(255, 250, 220, ${a})` : `rgba(176, 168, 160, ${a})`);
      glow.addColorStop(0.35, flash ? `rgba(255, 190, 70, ${a * 0.6})` : `rgba(168, 160, 154, ${a * 0.6})`);
      glow.addColorStop(1, "rgba(200, 120, 60, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // src/sidebar-festoon.ts
  var SIDEBAR_FESTOON_ID = "dsh-bloom-sidebar-festoon";
  var SIDEBAR = '[class*="_sidebarCol"]';
  var HEADER = 'header[class*="_header"]';
  var TARGETS = `${SIDEBAR}, ${HEADER}, ${COMPOSER_CARD}`;
  var WIDTH = 32;
  var CANVAS_WIDTH = 180;
  var BOTTOM_GAP = 16;
  var MAX_HEIGHT = 320;
  var DOCK_RANGE = 120;
  var WITH_CRACKERS = ["new_year", "chuxi", "spring_festival"];
  var disposeFestoon;
  function initSidebarFestoon() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeFestoon?.();
    let disposed = false;
    let drawn = null;
    let frame = 0;
    let sidebar = null;
    let card = null;
    let header = null;
    let stopMoves = [];
    let dirty = true;
    let height = 0;
    let ratio = 0;
    let string;
    const el = document.createElement("button");
    el.type = "button";
    el.id = SIDEBAR_FESTOON_ID;
    el.hidden = true;
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    el.append(canvas);
    const paint = (elapsed) => {
      const ctx = canvas.getContext("2d");
      if (!ctx || !drawn) return;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, CANVAS_WIDTH, height);
      ctx.translate(CANVAS_WIDTH / 2, 0);
      if (string) return paintCrackers(ctx, string, elapsed);
      ctx.strokeStyle = "#c98f2e";
      ctx.beginPath();
      ctx.lineTo(0, 0);
      ctx.lineTo(0, 92);
      ctx.stroke();
      for (const y of [34, 100]) drawLantern(ctx, 0, y, 15, document.body.hasAttribute("data-ds-dark-theme"));
    };
    const stopBlast = () => {
      window.cancelAnimationFrame(frame);
      delete el.dataset.lit;
    };
    const redraw = (nextHeight) => {
      stopBlast();
      height = nextHeight;
      ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = CANVAS_WIDTH * ratio;
      canvas.height = height * ratio;
      canvas.style.height = el.style.height = `${height}px`;
      string = drawn && WITH_CRACKERS.includes(drawn) ? layoutCrackers(height, ratio) : void 0;
      paint(null);
    };
    const findHosts = () => {
      dirty = false;
      stopMoves.forEach((stop) => stop());
      sidebar = document.querySelector(SIDEBAR);
      header = document.querySelector(HEADER);
      card = findComposerCard();
      stopMoves = [sidebar, header, card].filter((node) => node !== null).map((node) => watchAnchorMove(node, place));
    };
    const place = () => {
      if (disposed) return;
      const edge = sidebar?.getBoundingClientRect();
      const room = (card?.getBoundingClientRect().left ?? window.innerWidth) - (edge?.right ?? 0);
      const masked = Array.from(modals2.elements).some((modal) => modal.matches(ARIA_MODAL));
      el.hidden = !drawn || !edge?.width || masked || room < WIDTH || Boolean(sidebar?.closest("[data-sidebar-drawer]"));
      if (el.hidden || !edge) return;
      const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      el.style.left = `${edge.right}px`;
      el.style.top = `${top}px`;
      const seat = card?.getBoundingClientRect();
      const docked = seat && seat.bottom > window.innerHeight - DOCK_RANGE;
      const floor = docked ? seat.top : Math.min(edge.bottom, window.innerHeight);
      const fit = Math.min(MAX_HEIGHT, Math.max(0, Math.round(floor - top - BOTTOM_GAP)));
      if (fit !== height || ratio !== Math.min(2, window.devicePixelRatio || 1)) redraw(fit);
    };
    const sync = () => {
      if (disposed) return;
      if (!el.isConnected) (document.querySelector(".dsh-bloom-overlay") ?? document.body).append(el);
      if (dirty || sidebar?.isConnected === false || card?.isConnected === false || header?.isConnected === false) findHosts();
      const today = resolveFestival();
      const festival = !isGlassOff() && today && (WITH_CRACKERS.includes(today) || today === "lantern") ? today : null;
      if (festival !== drawn) {
        drawn = festival;
        height = 0;
      }
      const clickable = festival !== null && WITH_CRACKERS.includes(festival) && isMotionAllowed();
      el.disabled = !clickable;
      el.title = clickable ? tr("点一下，放鞭炮") : "";
      el.setAttribute("aria-label", tr("放鞭炮"));
      place();
    };
    el.addEventListener("click", () => {
      if (el.dataset.lit) return;
      el.dataset.lit = "true";
      const start = performance.now();
      const burn = (now) => {
        const elapsed = Math.max(0, now - start);
        if (elapsed >= SHOW_MS) {
          stopBlast();
          paint(null);
          return;
        }
        paint(elapsed);
        frame = window.requestAnimationFrame(burn);
      };
      frame = window.requestAnimationFrame(burn);
    });
    const modals2 = watchModals(place);
    const stopDomObserver = subscribeDomMutations((records) => {
      for (const { type, addedNodes, target, attributeName } of records) {
        if (type === "childList") {
          for (const node of addedNodes) {
            if (node instanceof Element && (node.matches(TARGETS) || node.querySelector(TARGETS))) dirty = true;
          }
        } else if (target === document.body && attributeName?.startsWith("data-bloom-")) {
          sync();
          return;
        }
      }
      if (dirty) sync();
    });
    const daily = window.setInterval(sync, 6e4);
    window.addEventListener("resize", sync, { passive: true });
    window.addEventListener(LANG_CHANGE_EVENT, sync);
    sync();
    const dispose = () => {
      disposed = true;
      window.clearInterval(daily);
      stopBlast();
      stopMoves.forEach((stop) => stop());
      modals2.dispose();
      stopDomObserver();
      window.removeEventListener("resize", sync);
      window.removeEventListener(LANG_CHANGE_EVENT, sync);
      el.remove();
      if (disposeFestoon === dispose) disposeFestoon = void 0;
    };
    disposeFestoon = dispose;
    return dispose;
  }

  // src/snowfall.ts
  var SNOWFALL_ID = "dsh-bloom-snowfall";
  var SNOWING_ATTR = "data-bloom-snowing";
  var WATCHED = /* @__PURE__ */ new Set([
    "data-bloom-frost",
    "data-bloom-season-choice",
    "data-bloom-season-override",
    "data-bloom-motion",
    "data-bloom-glass",
    "data-ds-dark-theme"
  ]);
  var FRAME_MS2 = 1e3 / 30;
  var AREA_PER_FLAKE = 11e3;
  var MAX_FLAKES = 160;
  var SPRITE = 32;
  var disposeSnowfall;
  function makeFlake(width, height) {
    const near = Math.random() ** 2.2;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.3 + near * 3.6,
      speed: 16 + near * 38,
      alpha: 0.34 + Math.random() * 0.3,
      sway: 5 + near * 14,
      phase: Math.random() * Math.PI * 2
    };
  }
  function flakeSprite(dark) {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = SPRITE;
    const ctx = sprite.getContext("2d");
    if (!ctx) return sprite;
    const half = SPRITE / 2;
    const glow = ctx.createRadialGradient(half, half, 0, half, half, half);
    const stops = dark ? [[0, "rgb(236 244 255)"], [0.45, "rgb(236 244 255 / .8)"], [1, "rgb(236 244 255 / 0)"]] : [[0, "rgb(128 170 224)"], [0.3, "rgb(128 170 224 / .8)"], [1, "rgb(128 170 224 / 0)"]];
    for (const [at, color] of stops) glow.addColorStop(at, color);
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, SPRITE, SPRITE);
    return sprite;
  }
  function initSnowfall() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeSnowfall?.();
    const canvas = document.createElement("canvas");
    canvas.id = SNOWFALL_ID;
    canvas.setAttribute("aria-hidden", "true");
    let disposed = false;
    let wanted = false;
    let frame = 0;
    let last = 0;
    let flakes = [];
    let sprite;
    let scale = 1;
    const stop = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      flakes = [];
      canvas.width = canvas.height = 0;
      canvas.remove();
    };
    const resize = () => {
      if (!frame) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(MAX_FLAKES, Math.round(canvas.width * canvas.height / AREA_PER_FLAKE));
      flakes = Array.from({ length: count }, () => makeFlake(canvas.width, canvas.height));
    };
    const draw = (now) => {
      frame = window.requestAnimationFrame(draw);
      if (now - last < FRAME_MS2 - 2) return;
      const seconds = Math.min(0.1, (now - last) / 1e3);
      last = now;
      const ctx = canvas.getContext("2d");
      if (!ctx || !sprite) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const flake of flakes) {
        flake.y += flake.speed * seconds;
        flake.phase += seconds * 0.7;
        if (flake.y > canvas.height + flake.radius) {
          flake.y = -flake.radius;
          flake.x = Math.random() * canvas.width;
        }
        const radius = flake.radius * scale;
        ctx.globalAlpha = flake.alpha;
        ctx.drawImage(sprite, flake.x + Math.sin(flake.phase) * flake.sway - radius, flake.y - radius, radius * 2, radius * 2);
      }
    };
    const sync = () => {
      if (disposed) return;
      const winter = readFrostEnabled() && !isGlassOff() && resolveSeason() === "winter";
      document.body.toggleAttribute(SNOWING_ATTR, winter);
      wanted = winter && !document.hidden && isMotionAllowed();
      const host = document.querySelector(".dsh-bloom-overlay");
      if (!wanted || !host) return stop();
      const dark = document.body.hasAttribute("data-ds-dark-theme");
      sprite = flakeSprite(dark);
      scale = dark ? 1 : 1.4;
      if (canvas.parentElement !== host) host.append(canvas);
      if (frame) return;
      last = performance.now();
      frame = window.requestAnimationFrame(draw);
      resize();
    };
    const stopDomObserver = subscribeDomMutations((records) => {
      const changed = records.some((r) => r.type === "attributes" && r.target === document.body && WATCHED.has(r.attributeName ?? ""));
      if (changed || wanted && !canvas.isConnected) sync();
    });
    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    motionQuery?.addEventListener("change", sync);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", sync);
    sync();
    const dispose = () => {
      disposed = true;
      stop();
      stopDomObserver();
      motionQuery?.removeEventListener("change", sync);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      document.body.removeAttribute(SNOWING_ATTR);
      if (disposeSnowfall === dispose) disposeSnowfall = void 0;
    };
    disposeSnowfall = dispose;
    return dispose;
  }

  // src/season-leaves.ts
  function drawMapleLeaf(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.9);
    ctx.lineTo(-size * 0.14, size * 0.35);
    ctx.lineTo(-size * 0.78, size * 0.38);
    ctx.lineTo(-size * 0.44, 0);
    ctx.lineTo(-size * 0.92, -size * 0.35);
    ctx.lineTo(-size * 0.32, -size * 0.36);
    ctx.lineTo(0, -size);
    ctx.lineTo(size * 0.32, -size * 0.36);
    ctx.lineTo(size * 0.92, -size * 0.35);
    ctx.lineTo(size * 0.44, 0);
    ctx.lineTo(size * 0.78, size * 0.38);
    ctx.lineTo(size * 0.14, size * 0.35);
    ctx.closePath();
    ctx.fill();
  }
  function drawGinkgoLeaf(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.85);
    ctx.quadraticCurveTo(-size * 0.15, size * 0.2, -size * 0.82, -size * 0.28);
    ctx.quadraticCurveTo(-size * 0.42, -size * 0.92, -size * 0.06, -size * 0.62);
    ctx.lineTo(0, -size * 0.28);
    ctx.lineTo(size * 0.06, -size * 0.62);
    ctx.quadraticCurveTo(size * 0.42, -size * 0.92, size * 0.82, -size * 0.28);
    ctx.quadraticCurveTo(size * 0.15, size * 0.2, 0, size * 0.85);
    ctx.closePath();
    ctx.fill();
  }

  // src/season-scene.ts
  var SEASON_SCENE_ID = "dsh-bloom-season-scene";
  var MENU_SEL = '.dsh-bloom-menu[data-open="true"]';
  var WATCH_TARGETS = [COMPOSER_CARD, MENU_SEL, "#" + SEASON_SCENE_ID].join(", ");
  var SNOW_BINS = 72;
  var SNOW_MAX_H = 15.5;
  var LOCAL_H = 88;
  var CROWN_H = 48;
  var FESTIVAL_CROWN_H = 80;
  var MAX_REST_LEAVES = 12;
  var LEAF_COLORS = ["#d65a3e", "#c94a36", "#e4a446", "#d88a3c", "#ebb956"];
  var disposeScene;
  function findOpenMenu() {
    return document.querySelector(MENU_SEL);
  }
  function isReducedMotion() {
    if (document.body?.getAttribute("data-bloom-motion") === "reduced") return true;
    return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function changesSceneTargets(record) {
    if (record.type === "attributes") {
      const a = record.attributeName;
      return a === "data-bloom-frost" || a === "data-bloom-glass" || a === "data-bloom-season-choice" || a === "data-bloom-season-override" || a === "data-bloom-festival-override" || a === "data-bloom-festival-choice" || a === "data-bloom-motion" || a === "data-ds-dark-theme" || a === "data-open";
    }
    for (const node of record.addedNodes) {
      if (node instanceof Element && (node.matches(WATCH_TARGETS) || node.querySelector(WATCH_TARGETS))) return true;
    }
    return false;
  }
  function buildLocalFallHTML(season, compact = false) {
    const rand2 = seededRand(season.charCodeAt(0) * 9973 + (compact ? 41 : 17));
    if (season === "winter") {
      const n2 = compact ? 10 : 20;
      return Array.from({ length: n2 }, (_, i) => {
        const left = (4 + rand2() * 92).toFixed(1);
        const size = (2.2 + rand2() * 2.8).toFixed(1);
        const dur = (2.8 + rand2() * 2.6).toFixed(1);
        const delay = (-rand2() * 5.2).toFixed(1);
        const drift = (-14 + rand2() * 28).toFixed(0);
        const op = (0.55 + rand2() * 0.4).toFixed(2);
        const cls = i % 4 === 0 ? "ss-flake ss-flake--star" : "ss-flake";
        return `<i class="${cls}" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--op:${op}"></i>`;
      }).join("");
    }
    if (season === "spring") {
      const tints = ["#ff8fb8", "#ffb3d1", "#ff6b9d", "#ffd6e8", "#ffeef5"];
      const n2 = compact ? 10 : 24;
      return Array.from({ length: n2 }, (_, i) => {
        const left = (2 + rand2() * 96).toFixed(1);
        const size = (5.6 + rand2() * 4.4).toFixed(1);
        const dur = (2.8 + rand2() * 2.6).toFixed(1);
        const delay = (-rand2() * 5.6).toFixed(1);
        const drift = (14 + rand2() * 36).toFixed(0);
        return `<i class="ss-petal" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;--c:${tints[i % tints.length]}"></i>`;
      }).join("");
    }
    if (season === "autumn") {
      const n2 = compact ? 5 : 10;
      return Array.from({ length: n2 }, (_, i) => {
        const left = (6 + rand2() * 88).toFixed(1);
        const size = (9 + rand2() * 5.5).toFixed(1);
        const dur = (3.2 + rand2() * 2.6).toFixed(1);
        const delay = (-rand2() * 5.8).toFixed(1);
        const drift = (14 + rand2() * 32).toFixed(0);
        const color = LEAF_COLORS[i % LEAF_COLORS.length];
        const shape = i % 2 === 0 ? '<path d="M12 2L14.6 7.8L20.5 7.2L16.2 11.4L19.4 16L13.5 15.2L12 21L10.5 15.2L4.6 16L7.8 11.4L3.5 7.2L9.4 7.8Z"/>' : '<path d="M12 20C11.4 14.5 6 12 4 7.5C6.8 3.6 10.6 4.4 11.5 6.8L12 9.4L12.5 6.8C13.4 4.4 17.2 3.6 20 7.5C18 12 12.6 14.5 12 20Z"/>';
        return `<svg class="ss-leaf" viewBox="0 0 24 24" style="left:${left}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s;--dx:${drift}px;fill:${color}">${shape}</svg>`;
      }).join("");
    }
    const n = compact ? 6 : 12;
    return Array.from({ length: n }, (_, i) => {
      const left = (6 + rand2() * 88).toFixed(1);
      const top = (14 + rand2() * 56).toFixed(1);
      const size = (6 + rand2() * 5).toFixed(1);
      const dur = (3.4 + rand2() * 3).toFixed(1);
      const delay = (-rand2() * 6).toFixed(1);
      const cls = i % 3 === 0 ? "ss-firefly ss-firefly--jade" : "ss-firefly";
      return `<i class="${cls}" style="left:${left}%;top:${top}%;--sz:${size}px;--dur:${dur}s;--del:${delay}s"></i>`;
    }).join("");
  }
  function drawSnowCrown(ctx, w, profile, dark, scale = 1) {
    const n = profile.length;
    const pad = 10;
    const span = Math.max(40, w - pad * 2);
    const baseY = CROWN_H - 2;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const edgeFade = Math.sin(Math.PI * u) ** 0.55;
      const h = Math.min(SNOW_MAX_H, profile[i] * scale) * edgeFade;
      pts.push([pad + u * span, baseY - h]);
    }
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pad, baseY + 1);
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i === 0) ctx.lineTo(x, y);
      else {
        const [px, py] = pts[i - 1];
        ctx.quadraticCurveTo(px, py, (px + x) * 0.5, (py + y) * 0.5);
      }
    }
    ctx.lineTo(pad + span, baseY + 1);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, baseY - SNOW_MAX_H, 0, baseY + 2);
    if (dark) {
      grad.addColorStop(0, "rgba(248, 252, 255, 0.94)");
      grad.addColorStop(0.65, "rgba(220, 236, 252, 0.86)");
      grad.addColorStop(1, "rgba(170, 204, 236, 0.40)");
    } else {
      grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
      grad.addColorStop(0.65, "rgba(232, 243, 253, 0.90)");
      grad.addColorStop(1, "rgba(194, 218, 242, 0.54)");
    }
    ctx.fillStyle = grad;
    ctx.shadowColor = dark ? "rgba(180, 218, 255, 0.28)" : "rgba(140, 178, 216, 0.26)";
    ctx.shadowBlur = 7;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const [x, y] = pts[i];
      if (i === 0) ctx.moveTo(x, y + 0.6);
      else ctx.lineTo(x, y + 0.6);
    }
    ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
  }
  function drawSpringCrown(ctx, w, growth, dark) {
    const g = Math.max(0.25, Math.min(1, growth));
    const y0 = CROWN_H - 1;
    const rand2 = seededRand(Math.round(w) * 131 + 2027);
    const stemDark = dark ? "rgba(92, 168, 114, 0.90)" : "rgba(48, 118, 68, 0.88)";
    const stemLight = dark ? "rgba(138, 214, 152, 0.92)" : "rgba(74, 156, 92, 0.88)";
    const leafColors = dark ? ["rgba(104, 192, 128, 0.88)", "rgba(136, 218, 150, 0.90)", "rgba(168, 232, 162, 0.86)"] : ["rgba(62, 146, 86, 0.86)", "rgba(88, 174, 104, 0.88)", "rgba(122, 194, 112, 0.84)"];
    const grassColors = dark ? ["rgba(78, 164, 104, 0.78)", "rgba(116, 206, 134, 0.86)", "rgba(156, 228, 148, 0.84)"] : ["rgba(52, 132, 74, 0.78)", "rgba(82, 166, 96, 0.86)", "rgba(118, 192, 108, 0.82)"];
    const flowerColors = dark ? ["#ffb8d2", "#ffe07d", "#fff4e6", "#d5c0ff", "#ff9db8"] : ["#e66e98", "#e5aa24", "#fff7e8", "#987ce0", "#ef82a4"];
    const flowerCore = dark ? "#ffe680" : "#d98a18";
    const drawLeaf = (x, y, ang, len, ci) => {
      if (len < 2) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.45, -len * 0.4, len, 0);
      ctx.quadraticCurveTo(len * 0.45, len * 0.4, 0, 0);
      ctx.fillStyle = leafColors[ci % leafColors.length];
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(len * 0.14, 0);
      ctx.lineTo(len * 0.82, 0);
      ctx.strokeStyle = dark ? "rgba(220, 255, 226, 0.42)" : "rgba(255, 255, 240, 0.42)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.restore();
    };
    const drawBlossom = (x, y, r, color, petals = 5) => {
      if (r < 1.5) return;
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = color;
      for (let k = 0; k < petals; k++) {
        const a = k * Math.PI * 2 / petals - Math.PI / 2;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * r * 0.76, Math.sin(a) * r * 0.76, r * 0.58, r * 0.42, a, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
      ctx.fillStyle = flowerCore;
      ctx.fill();
      ctx.restore();
    };
    ctx.save();
    ctx.lineCap = "round";
    const bladeCount = Math.max(28, Math.min(110, Math.floor((w - 20) / 6.2)));
    for (let i = 0; i < bladeCount; i++) {
      const u = (i + 0.3 + rand2() * 0.4) / bladeCount;
      const bx = 10 + u * (w - 20);
      const h = (8 + rand2() * 14) * (1 + 0.38 * Math.pow(Math.abs(u - 0.5) * 2, 1.5)) * (w > 340 && u < 0.38 ? 0.38 : 1) * g;
      const sway = (rand2() - 0.5) * 11;
      ctx.beginPath();
      ctx.moveTo(bx, y0 + 1);
      ctx.quadraticCurveTo(bx + sway * 0.45, y0 - h * 0.55, bx + sway, y0 - h);
      ctx.strokeStyle = grassColors[i % grassColors.length];
      ctx.lineWidth = i % 3 === 0 ? 1.85 : 1.35;
      ctx.stroke();
    }
    const drawBranch = (startX, dir, span, archH) => {
      const s = span * g;
      const h = archH * g;
      const x1 = startX + dir * s * 0.28;
      const y1 = y0 - h * 0.85;
      const x2 = startX + dir * s * 0.66;
      const y2 = y0 - h * 1.08;
      const x3 = startX + dir * s;
      const y3 = y0 - h * 0.56;
      ctx.beginPath();
      ctx.moveTo(startX, y0);
      ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      ctx.strokeStyle = stemDark;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      const ptAt = (t) => {
        const mt = 1 - t;
        const px = mt * mt * mt * startX + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x3;
        const py = mt * mt * mt * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y3;
        return [px, py];
      };
      const leafStops = [0.16, 0.28, 0.4, 0.52, 0.64, 0.76, 0.88, 0.98];
      for (let idx = 0; idx < leafStops.length; idx++) {
        const [px, py] = ptAt(leafStops[idx]);
        const baseAng = dir === 1 ? -0.58 : -Math.PI + 0.58;
        const len = (11 + idx % 3 * 3.5) * g;
        drawLeaf(px, py, baseAng + (idx % 2 === 0 ? -0.45 : 0.48) * dir, len, idx);
        if (idx % 2 === 1) drawLeaf(px, py, baseAng - 0.85 * dir, len * 0.85, idx + 1);
      }
      for (const [t, r, ci] of [[0.24, 6.8, 0], [0.42, 8.2, 4], [0.58, 7.6, 0], [0.74, 8.6, 1], [0.9, 6.4, 4]]) {
        const [px, py] = ptAt(t);
        drawBlossom(px, py - 2.5, r * g, flowerColors[ci], 5);
        drawBlossom(px + dir * 7, py - 6.5, r * 0.68 * g, flowerColors[(ci + 1) % flowerColors.length], 5);
      }
    };
    if (w > 340) drawBranch(w - 14, -1, Math.min(340, w * 0.52), 38);
    else {
      drawBranch(14, 1, Math.min(140, w * 0.45), 28);
      drawBranch(w - 14, -1, Math.min(140, w * 0.45), 28);
    }
    const flowerCount = Math.max(7, Math.min(16, Math.floor(w / 46)));
    for (let i = 0; i < flowerCount; i++) {
      const startU = w > 340 ? 0.4 : 0.08;
      const u = startU + (i + 0.2 + rand2() * 0.6) / flowerCount * (0.94 - startU);
      const fx = w * u;
      const fh = (12 + rand2() * 14) * g;
      const lean = (rand2() - 0.5) * 8;
      ctx.beginPath();
      ctx.moveTo(fx, y0);
      ctx.quadraticCurveTo(fx + lean * 0.4, y0 - fh * 0.55, fx + lean, y0 - fh);
      ctx.strokeStyle = stemLight;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      drawLeaf(fx + lean * 0.45, y0 - fh * 0.46, lean >= 0 ? -0.6 : -2.5, 8.5 * g, i);
      const r = (3.4 + rand2() * 2.4) * g;
      drawBlossom(fx + lean, y0 - fh, r, flowerColors[i % flowerColors.length], i % 3 === 0 ? 6 : 5);
    }
    ctx.restore();
  }
  function drawSummerCrown(ctx, w, dark) {
    const y0 = CROWN_H - 1;
    const padDark = dark ? "rgba(52, 146, 112, 0.84)" : "rgba(38, 126, 92, 0.82)";
    const padMid = dark ? "rgba(78, 184, 142, 0.86)" : "rgba(58, 158, 118, 0.84)";
    const padRim = dark ? "rgba(156, 238, 206, 0.78)" : "rgba(104, 196, 158, 0.76)";
    const stemColor = dark ? "rgba(106, 202, 160, 0.88)" : "rgba(52, 144, 104, 0.86)";
    const petalOuter = dark ? "#ff8fb1" : "#e4628d";
    const petalMid = dark ? "#ffb8ce" : "#f28eb0";
    const petalInner = dark ? "#ffe6ee" : "#ffd8e4";
    const coreGold = dark ? "#ffe074" : "#e6a81c";
    const drawLotusPad = (cx, cy, rx2, ry, tilt, highlight = false) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      const grad = ctx.createRadialGradient(-rx2 * 0.2, -ry * 0.3, 1, 0, 0, rx2);
      grad.addColorStop(0, highlight ? padMid : padDark);
      grad.addColorStop(1, padDark);
      ctx.fillStyle = grad;
      ctx.strokeStyle = padRim;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx2, ry, 0, 0.16, Math.PI * 2 - 0.16);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = dark ? "rgba(182, 248, 222, 0.34)" : "rgba(220, 255, 238, 0.36)";
      ctx.lineWidth = 0.75;
      for (const a of [-2.4, -1.7, -1, -0.4, 0.5, 1.3, 2.2]) {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * rx2 * 0.78, Math.sin(a) * ry * 0.78);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(235, 255, 250, 0.85)";
      ctx.beginPath();
      ctx.arc(-rx2 * 0.28, -ry * 0.22, 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    const drawLotusFlower = (x, y, scale) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const drawPetal = (ang, len, wid, fill) => {
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.quadraticCurveTo(wid, -len * 0.45, 0, -len);
        ctx.quadraticCurveTo(-wid, -len * 0.45, 0, 2);
        ctx.fill();
        ctx.restore();
      };
      drawPetal(-0.92, 13, 4.4, petalOuter);
      drawPetal(0.92, 13, 4.4, petalOuter);
      drawPetal(-0.54, 15.5, 5, petalMid);
      drawPetal(0.54, 15.5, 5, petalMid);
      drawPetal(-0.22, 16.5, 4.8, petalInner);
      drawPetal(0.22, 16.5, 4.8, petalInner);
      drawPetal(0, 17.5, 4.4, petalInner);
      ctx.fillStyle = coreGold;
      ctx.beginPath();
      ctx.ellipse(0, -3.5, 3.6, 2.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    const drawLotusBud = (baseX, topX, topY, tilt) => {
      ctx.beginPath();
      ctx.moveTo(baseX, y0);
      ctx.quadraticCurveTo((baseX + topX) * 0.5, (y0 + topY) * 0.52, topX, topY);
      ctx.strokeStyle = stemColor;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.save();
      ctx.translate(topX, topY);
      ctx.rotate(tilt);
      ctx.fillStyle = petalOuter;
      ctx.beginPath();
      ctx.moveTo(0, -10.5);
      ctx.quadraticCurveTo(6.4, -2.5, 3.8, 5);
      ctx.quadraticCurveTo(0, 7, -3.8, 5);
      ctx.quadraticCurveTo(-6.4, -2.5, 0, -10.5);
      ctx.fill();
      ctx.fillStyle = petalInner;
      ctx.beginPath();
      ctx.moveTo(0, -8.8);
      ctx.quadraticCurveTo(2.8, -2, 1.7, 4);
      ctx.quadraticCurveTo(0, 5.2, -1.7, 4);
      ctx.quadraticCurveTo(-2.8, -2, 0, -8.8);
      ctx.fill();
      ctx.restore();
    };
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = dark ? "rgba(130, 236, 206, 0.34)" : "rgba(48, 162, 134, 0.34)";
    ctx.lineWidth = 1.15;
    const rippleSpots = w > 320 ? [[0.24, 24], [0.46, 30], [0.68, 22], [0.84, 18]] : [[0.34, 20], [0.66, 18]];
    for (const [u, rad] of rippleSpots) {
      ctx.beginPath();
      ctx.ellipse(w * u, y0, rad, 4.2, 0, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    drawLotusPad(48, y0 - 7, 28, 9.5, -0.1, false);
    drawLotusPad(26, y0 - 4, 20, 7.2, 0.08, true);
    drawLotusPad(78, y0 - 4.5, 19, 6.8, -0.06, true);
    ctx.beginPath();
    ctx.moveTo(52, y0);
    ctx.quadraticCurveTo(47, y0 - 16, 44, y0 - 25);
    ctx.strokeStyle = stemColor;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    drawLotusFlower(44, y0 - 24, 0.92);
    const rx = w - 54;
    drawLotusPad(rx - 18, y0 - 8, 30, 10, -0.08, false);
    drawLotusPad(rx + 18, y0 - 6, 24, 8.2, 0.1, true);
    drawLotusPad(rx - 44, y0 - 4.5, 18, 6.2, -0.12, true);
    ctx.beginPath();
    ctx.moveTo(rx - 12, y0);
    ctx.quadraticCurveTo(rx - 18, y0 - 17, rx - 14, y0 - 27);
    ctx.strokeStyle = stemColor;
    ctx.lineWidth = 1.9;
    ctx.stroke();
    drawLotusFlower(rx - 14, y0 - 26, 1.05);
    drawLotusBud(rx + 8, rx + 20, y0 - 24, 0.24);
    if (w > 380) {
      const mx = w * 0.52;
      drawLotusPad(mx - 12, y0 - 5.5, 22, 7.6, -0.06, true);
      drawLotusPad(mx + 16, y0 - 4, 16, 5.6, 0.09, false);
      drawLotusBud(mx + 2, mx - 5, y0 - 21, -0.18);
    }
    ctx.restore();
  }
  function drawAutumnCrown(ctx, w, restLeaves, maxCount = MAX_REST_LEAVES) {
    const y0 = CROWN_H - 2;
    const subset = restLeaves.slice(0, maxCount);
    for (const r of subset) {
      ctx.save();
      ctx.translate(r.u * w, y0 - r.offsetY);
      ctx.rotate(r.rot);
      ctx.globalAlpha = 0.94;
      ctx.fillStyle = r.color;
      if (r.kind === "maple") drawMapleLeaf(ctx, r.size);
      else drawGinkgoLeaf(ctx, r.size);
      ctx.restore();
    }
  }
  function createAnchorSlot(doc, compact) {
    const box = doc.createElement("div");
    box.className = "dsh-bloom-season-scene__anchor";
    box.hidden = true;
    const fall = doc.createElement("div");
    fall.className = "dsh-bloom-season-scene__fall";
    const crown = doc.createElement("canvas");
    crown.className = "dsh-bloom-season-scene__crown";
    box.append(fall, crown);
    return { box, fall, crown, lastKey: "", compact };
  }
  function buildSeasonSceneLayer(doc) {
    const wrap = doc.createElement("div");
    wrap.id = SEASON_SCENE_ID;
    wrap.className = SEASON_SCENE_ID;
    wrap.setAttribute("aria-hidden", "true");
    wrap.hidden = true;
    return wrap;
  }
  function initSeasonScene() {
    if (typeof document === "undefined" || typeof window === "undefined") return () => {
    };
    disposeScene?.();
    let disposed = false;
    let ownsLayer = false;
    let wrap = null;
    let composerSlot = null;
    let menuSlot = null;
    let observedCard = null;
    let stopMove;
    let targetsDirty = true;
    let seeded = false;
    let activeSeason = null;
    let activeFestival = null;
    let accumTimer;
    const snowProfile = new Float32Array(SNOW_BINS);
    let springGrowth = 0.28;
    let restLeaves = [];
    const getOrCreateLayer = () => {
      const matches = Array.from(document.querySelectorAll(`#${SEASON_SCENE_ID}`));
      const preferred = matches.find((el) => el.closest(".dsh-bloom-overlay") !== null) ?? matches[0];
      if (preferred) {
        for (const el of matches) {
          if (el !== preferred) el.remove();
        }
        if (preferred.closest(".dsh-bloom-overlay") !== null) ownsLayer = false;
        return preferred;
      }
      const host = document.querySelector(".dsh-bloom-overlay") ?? document.body;
      if (!host) return null;
      const created = buildSeasonSceneLayer(document);
      host.appendChild(created);
      ownsLayer = true;
      return created;
    };
    const ensureSlots = () => {
      if (!wrap) return;
      if (!composerSlot || !composerSlot.box.isConnected) {
        composerSlot = createAnchorSlot(document, false);
        wrap.appendChild(composerSlot.box);
      }
      if (!menuSlot || !menuSlot.box.isConnected) {
        menuSlot = createAnchorSlot(document, true);
        menuSlot.box.style.zIndex = "82";
        wrap.appendChild(menuSlot.box);
      }
    };
    const stopTimer = () => {
      if (accumTimer !== void 0) {
        window.clearInterval(accumTimer);
        accumTimer = void 0;
      }
    };
    const renderSlot = (slot, rect2) => {
      if (!slot || !seeded) return;
      if (!rect2 || rect2.width < 120 || rect2.height <= 0) {
        if (!slot.box.hidden) slot.box.hidden = true;
        return;
      }
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect2.width);
      const h = activeFestival ? FESTIVAL_CROWN_H : CROWN_H;
      const key = `${Math.round(rect2.left)}:${Math.round(rect2.top)}:${w}:${h}`;
      if (key !== slot.lastKey) {
        slot.lastKey = key;
        slot.box.style.left = `${rect2.left.toFixed(1)}px`;
        slot.box.style.top = `${(rect2.top - LOCAL_H + 2).toFixed(1)}px`;
        slot.box.style.width = `${w}px`;
        slot.box.style.height = `${LOCAL_H}px`;
        slot.crown.style.width = `${w}px`;
        slot.crown.style.height = `${h}px`;
        slot.crown.width = Math.round(w * dpr);
        slot.crown.height = Math.round(h * dpr);
      }
      const ctx = slot.crown.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const dark = document.body?.hasAttribute("data-ds-dark-theme") ?? true;
        if (activeFestival) drawFestivalCrown(ctx, w, h, activeFestival, dark, activeSeason === "winter");
        ctx.translate(0, h - CROWN_H);
        if (activeSeason === "winter") drawSnowCrown(ctx, w, snowProfile, dark, slot.compact ? 0.62 : 1);
        else if (activeSeason === "spring") drawSpringCrown(ctx, w, springGrowth, dark);
        else if (activeSeason === "autumn") drawAutumnCrown(ctx, w, restLeaves, slot.compact ? 4 : MAX_REST_LEAVES);
        else if (activeSeason === "summer") drawSummerCrown(ctx, w, dark);
      }
      if (slot.box.hidden) slot.box.hidden = false;
    };
    const repaintBoth = () => {
      renderSlot(composerSlot, observedCard?.isConnected ? observedCard.getBoundingClientRect() : null);
      const menu = findOpenMenu();
      renderSlot(menuSlot, menu?.isConnected ? menu.getBoundingClientRect() : null);
    };
    const seedSeason = (season, festival) => {
      const sameSeason = seeded && season === activeSeason;
      seeded = true;
      activeSeason = season;
      activeFestival = festival;
      const warmup = document.body?.hasAttribute("data-bloom-season-warmup") ?? false;
      const reduced = isReducedMotion();
      const fallHtml = (c) => {
        if (reduced) return "";
        if (season) return buildLocalFallHTML(season, c);
        return festival ? buildFestivalFallHTML(festival, c) : "";
      };
      if (composerSlot) composerSlot.fall.innerHTML = fallHtml(false);
      if (menuSlot) menuSlot.fall.innerHTML = fallHtml(true);
      if (sameSeason) return;
      stopTimer();
      if (season === "winter") {
        const base = warmup || reduced ? 12.2 : 3.2;
        for (let i = 0; i < SNOW_BINS; i++) {
          const u = i / (SNOW_BINS - 1);
          const wave = Math.sin(u * Math.PI * 3.1) * 0.22 + Math.cos(u * Math.PI * 6.4) * 0.12;
          snowProfile[i] = Math.max(1, base * (0.86 + wave));
        }
        if (!reduced && !warmup) {
          accumTimer = window.setInterval(() => {
            if (disposed || document.hidden || !observedCard?.isConnected) return;
            let allFull = true;
            for (let i = 0; i < SNOW_BINS; i++) {
              if (snowProfile[i] < SNOW_MAX_H - 0.5) {
                snowProfile[i] = Math.min(SNOW_MAX_H, snowProfile[i] + 0.3 + Math.random() * 0.42);
                allFull = false;
              }
            }
            repaintBoth();
            if (allFull) stopTimer();
          }, 2200);
        }
      } else if (season === "spring") {
        springGrowth = warmup || reduced ? 0.98 : 0.34;
        if (!reduced && !warmup) {
          accumTimer = window.setInterval(() => {
            if (disposed || document.hidden || !observedCard?.isConnected) return;
            springGrowth = Math.min(1, springGrowth + 0.08);
            repaintBoth();
            if (springGrowth >= 1) stopTimer();
          }, 2e3);
        }
      } else if (season === "autumn") {
        const rand2 = seededRand(20270101);
        const count = warmup || reduced ? 10 : 3;
        restLeaves = Array.from({ length: count }, (_, i) => ({
          u: 0.08 + (i + 0.5) / count * 0.84 + (rand2() - 0.5) * 0.04,
          offsetY: 2 + i % 3 * 2.8,
          size: 6.4 + i % 3 * 1.4,
          rot: (rand2() - 0.5) * 1.3,
          kind: i % 2 === 0 ? "maple" : "ginkgo",
          color: LEAF_COLORS[i % LEAF_COLORS.length]
        }));
        if (!reduced && !warmup) {
          accumTimer = window.setInterval(() => {
            if (disposed || document.hidden || !observedCard?.isConnected) return;
            if (restLeaves.length >= MAX_REST_LEAVES) {
              stopTimer();
              return;
            }
            const idx = restLeaves.length;
            restLeaves.push({
              u: 0.08 + Math.random() * 0.84,
              offsetY: 2 + Math.random() * 6,
              size: 6.4 + idx % 3 * 1.4,
              rot: (Math.random() - 0.5) * 1.3,
              kind: idx % 2 === 0 ? "maple" : "ginkgo",
              color: LEAF_COLORS[idx % LEAF_COLORS.length]
            });
            repaintBoth();
          }, 2600);
        }
      }
    };
    const sync = () => {
      if (disposed) return;
      const refresh = targetsDirty || !wrap?.isConnected || observedCard?.isConnected === false;
      if (refresh) {
        wrap = getOrCreateLayer();
        ensureSlots();
        if (composerSlot) composerSlot.lastKey = "";
        if (menuSlot) menuSlot.lastKey = "";
      }
      if (!wrap) return;
      const modalOpen = Array.from(modals2.elements).some((m) => m.matches(ARIA_MODAL));
      const festival = resolveFestival();
      if (!readFrostEnabled() && !festival || isGlassOff() || modalOpen || document.hidden) {
        if (!wrap.hidden) wrap.hidden = true;
        return;
      }
      if (refresh) {
        targetsDirty = false;
        const card = findComposerCard();
        if (observedCard !== card) {
          stopMove?.();
          stopMove = void 0;
          observedCard = card;
          if (card) stopMove = watchAnchorMove(card, () => {
            if (!disposed && !wrap?.hidden) repaintBoth();
          });
        }
      }
      const season = readFrostEnabled() ? resolveSeason() : null;
      if (!seeded || season !== activeSeason || festival !== activeFestival) seedSeason(season, festival);
      if (season) wrap.dataset.bloomSeason = season;
      else delete wrap.dataset.bloomSeason;
      if (festival) wrap.dataset.bloomFestival = festival;
      else delete wrap.dataset.bloomFestival;
      if (wrap.hidden) wrap.hidden = false;
      repaintBoth();
    };
    const modals2 = watchModals(sync);
    const stopDomObserver = subscribeDomMutations((records) => {
      for (const rec of records) {
        const n = rec.target;
        const el = n instanceof Element ? n : n?.parentElement;
        if (el?.closest(`#${SEASON_SCENE_ID}, #dsh-bloom-shichen-clock, #dsh-bloom-composer-frost`)) continue;
        if (changesSceneTargets(rec)) {
          targetsDirty = true;
          sync();
          return;
        }
      }
    });
    const onResize = () => {
      if (composerSlot) composerSlot.lastKey = "";
      if (menuSlot) menuSlot.lastKey = "";
      sync();
    };
    const onScroll = (event) => {
      if (observedCard && scrollMoves(event, observedCard)) repaintBoth();
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    document.addEventListener("transitionend", repaintBoth, { passive: true, capture: true });
    document.addEventListener("visibilitychange", sync);
    sync();
    const dispose = () => {
      disposed = true;
      stopTimer();
      modals2.dispose();
      stopDomObserver();
      stopMove?.();
      stopMove = void 0;
      observedCard = null;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("transitionend", repaintBoth, true);
      document.removeEventListener("visibilitychange", sync);
      for (const cur of Array.from(document.querySelectorAll(`#${SEASON_SCENE_ID}`))) {
        if (ownsLayer && cur.closest(".dsh-bloom-overlay") === null) cur.remove();
        else {
          cur.hidden = true;
          cur.replaceChildren();
        }
      }
      if (disposeScene === dispose) disposeScene = void 0;
    };
    disposeScene = dispose;
    return dispose;
  }

  // src/teardown.ts
  var BODY_ATTRS = ["data-bloom-variant", "data-bloom-glass", "data-bloom-ambience-dark", "data-bloom-ambience-light", "data-bloom-typing", "data-bloom-halo-rest", "data-bloom-update", "data-bloom-motion", "data-bloom-frost", "data-bloom-season-choice", "data-bloom-snowing", "data-bloom-clock", "data-bloom-festival-choice", "data-bloom-edge-glow", "data-bloom-text-tone", "data-bloom-font-scale", "data-bloom-line-height", "data-bloom-home-studio"];
  var NODE_ATTRS = ["data-bloom-think", "data-bloom-think-body", "data-bloom-live-turn"];
  function teardownBloom() {
    if (typeof document === "undefined") return;
    setVersionUpdatesActive(false);
    cleanupSwitcher();
    clearAppearanceSync();
    window.__dshBloomThinkOff__?.();
    window.__dshBloomThinkObserver__?.disconnect();
    window.__dshBloomThinkObserver__ = void 0;
    window.__dshBloomGlassOff__?.();
    window.__dshBloomGlassOff__ = void 0;
    stopRotation();
    delete window.__BLOOM_DEBUG__;
    document.querySelectorAll(`style[data-plugin="${PLUGIN_ID}"]`).forEach((n) => n.remove());
    document.querySelectorAll(".dsh-bloom-switcher, #dsh-bloom-sparkles, #dsh-bloom-starlight, #dsh-bloom-ripples, #dsh-bloom-fireworks, #dsh-bloom-typing-sparks, #dsh-bloom-home-studio, #dsh-bloom-composer-frost, #dsh-bloom-shichen-clock, #dsh-bloom-season-scene, #dsh-bloom-snowfall, #dsh-bloom-sidebar-festoon, #dsh-bloom-update-banner").forEach((n) => n.remove());
    const body = document.body;
    if (body) {
      for (const a of BODY_ATTRS) body.removeAttribute(a);
      body.style.removeProperty("--bloom-glass-blur");
    }
    for (const a of NODE_ATTRS) document.querySelectorAll(`[${a}]`).forEach((n) => n.removeAttribute(a));
  }

  // src/inspect.ts
  var SURFACES2 = {
    sidebar: '[class*="_sidebarCol"]',
    header: 'header[class*="_header"]',
    composer: 'div[class*="_composer"] div[class*="_card"]',
    composerSeat: '[class*="_composerSeat"]',
    composerDock: '[class*="_composerSeat"] [class*="_dock"] > [class*="_bar"]',
    sendButton: 'div[class*="_composer"] button[class*="_primary"]',
    menu: ".dsh-bloom-menu"
  };
  var STYLES = ["position", "background-color", "background-image", "backdrop-filter", "border-top-width", "border-top-color", "box-shadow", "outline-style", "outline-width", "outline-color", "animation-name", "opacity", "overflow-x", "mask-image"];
  var SCOPES = ["summary", "tables", "surfaces", "canvas", "all"];
  var PAGE_ID = globalThis.crypto?.randomUUID?.() ?? `bloom-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  function rect(element2) {
    if (!element2) return null;
    const r = element2.getBoundingClientRect();
    return Object.fromEntries(["x", "y", "width", "height", "right", "bottom"].map((key) => [key, Math.round(r[key] * 100) / 100]));
  }
  function safeCSS(value) {
    return value.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/g, (_match, _quote, resource) => {
      const fragment = resource.match(/#(dsh-bloom-[a-z0-9-]+)$/i);
      return fragment ? `url("#${fragment[1]}")` : 'url("[resource]")';
    });
  }
  function styles(element2, pseudo) {
    const cs = getComputedStyle(element2, pseudo);
    return Object.fromEntries(STYLES.map((key) => [key, safeCSS(cs.getPropertyValue(key))]));
  }
  function backgroundCascade(element2) {
    if (!element2) return [];
    const found = [];
    function visit(rules, sheet) {
      for (const rule of Array.from(rules)) {
        if (rule instanceof CSSStyleRule) {
          let matches = false;
          try {
            matches = element2.matches(rule.selectorText);
          } catch {
          }
          if (!matches) continue;
          const declarations = ["background", "background-color", "background-image"].map((property) => ({ property, value: safeCSS(rule.style.getPropertyValue(property)).slice(0, 400), priority: rule.style.getPropertyPriority(property) })).filter((item) => item.value);
          if (declarations.length) found.push({ sheet, selector: rule.selectorText.includes("_sidebarCol") ? "sidebar-specific" : "generic", declarations });
        } else if (rule instanceof CSSMediaRule) {
          if (matchMedia(rule.conditionText).matches) visit(rule.cssRules, sheet);
        } else if (rule instanceof CSSSupportsRule) {
          if (CSS.supports(rule.conditionText)) visit(rule.cssRules, sheet);
        } else if ("cssRules" in rule) {
          visit(rule.cssRules, sheet);
        }
      }
    }
    Array.from(document.styleSheets).forEach((sheet, i) => {
      try {
        visit(sheet.cssRules, i);
      } catch {
      }
    });
    const important = found.filter((rule) => rule.declarations.some((item) => item.priority === "important"));
    return [...important, ...found.filter((rule) => !rule.declarations.some((item) => item.priority === "important")).slice(-20)].slice(-40);
  }
  function scrollerFor(element2) {
    let parent = element2.parentElement;
    while (parent && parent !== document.body) {
      const cs = getComputedStyle(parent);
      if (["auto", "scroll"].includes(cs.overflowX) && parent.scrollWidth > parent.clientWidth + 1) return parent;
      parent = parent.parentElement;
    }
    return null;
  }
  function tableMetrics(table, index) {
    const scroller = scrollerFor(table);
    const row2 = table.rows[1] || table.rows[0];
    const lastCell = row2?.cells[row2.cells.length - 1];
    const range = lastCell ? document.createRange() : null;
    if (range && lastCell) range.selectNodeContents(lastCell);
    const content = range?.getBoundingClientRect();
    const bounds = scroller?.getBoundingClientRect();
    const maxScroll = scroller ? scroller.scrollWidth - scroller.clientWidth : 0;
    return {
      index,
      rows: table.rows.length,
      columns: row2?.cells.length ?? 0,
      rect: rect(table),
      hasWideContainer: !!table.closest(".md-table-wide"),
      scroller: scroller ? {
        rect: rect(scroller),
        clientWidth: scroller.clientWidth,
        scrollWidth: scroller.scrollWidth,
        scrollLeft: scroller.scrollLeft,
        maxScrollLeft: maxScroll,
        atRightEdge: scroller.scrollLeft >= maxScroll - 1
      } : null,
      lastCell: lastCell ? { rect: rect(lastCell), clientWidth: lastCell.clientWidth, scrollWidth: lastCell.scrollWidth, styles: styles(lastCell) } : null,
      lastContentRect: content ? { left: content.left, right: content.right, width: content.width } : null,
      lastContentWithinScroller: content && bounds ? content.left >= bounds.left - 1 && content.right <= bounds.right + 1 : null
    };
  }
  function collectRuntimeSnapshot(scope3 = "summary", cascade = false) {
    const body = document.body;
    const composer = document.querySelector(SURFACES2.composer);
    const editor = composer?.querySelector('textarea, [contenteditable="true"]');
    const draft = editor instanceof HTMLTextAreaElement ? editor.value : editor?.textContent ?? "";
    const result = {
      page: { id: PAGE_ID, origin: location.origin, pathname: location.pathname, visibility: document.visibilityState, focused: document.hasFocus() },
      viewport: { width: innerWidth, height: innerHeight, devicePixelRatio, documentScrollWidth: document.documentElement.scrollWidth, bodyScrollWidth: body?.scrollWidth ?? 0 },
      bloom: {
        version: PLUGIN_VERSION,
        variant: body?.dataset.bloomVariant ?? null,
        appearance: body?.hasAttribute("data-ds-dark-theme") ? "dark" : "light",
        appearancePreference: readStoredMode(),
        appearanceSource: hasThemeSupport() ? "host" : "legacy",
        glass: readGlassMode(),
        rotationMinutes: readRotationMinutes(),
        ambience: { light: readAmbience("light"), dark: readAmbience("dark") },
        typing: body?.dataset.bloomTyping === "true",
        menuOpen: !!document.querySelector(".dsh-bloom-menu:not([hidden])"),
        lensPresent: !!document.getElementById("dsh-bloom-liquid-lens"),
        fogPresent: ["stream", "wash", "clear"].every((id) => !!document.getElementById(`dsh-bloom-fog-${id}`)),
        captureCapabilities: {
          secureContext: globalThis.isSecureContext === true,
          displayMedia: typeof navigator.mediaDevices?.getDisplayMedia === "function",
          mediaRecorder: typeof globalThis.MediaRecorder === "function",
          fileShare: typeof navigator.share === "function" && typeof navigator.canShare === "function",
          clipboardText: typeof navigator.clipboard?.writeText === "function"
        }
      },
      input: { found: !!editor, rect: rect(editor ?? null), empty: draft.trim().length === 0, length: draft.length, knownTestDraft: draft === "BLOOM UI TEST", focused: !!editor && (document.activeElement === editor || editor.contains(document.activeElement)), typingAnimation: composer ? getComputedStyle(composer, "::after").animationName : null }
    };
    if (scope3 === "canvas" || scope3 === "all") {
      const seat = document.querySelector(SURFACES2.composerSeat);
      const chain = [];
      for (let element2 = seat; element2 && chain.length < 16; element2 = element2.parentElement) {
        const style = getComputedStyle(element2);
        const known = ["composerSeat", "scrollBody", "centerCol", "frame", "root", "body"].filter((name) => element2.className && typeof element2.className === "string" && element2.className.includes(`_${name}`));
        chain.push({ tag: element2.tagName.toLowerCase(), kind: known, rect: rect(element2), color: style.backgroundColor, image: safeCSS(style.backgroundImage), attachment: style.backgroundAttachment, position: style.position, zIndex: style.zIndex, opacity: style.opacity, transform: style.transform, isolation: style.isolation });
      }
      const state = (element2) => element2 ? { rect: rect(element2), ...styles(element2) } : null;
      result.canvas = { chain, html: state(document.documentElement), body: state(body), bodyCascade: cascade ? backgroundCascade(body) : void 0, seatBefore: seat ? styles(seat, "::before") : null };
    }
    if (scope3 === "tables" || scope3 === "all") {
      const tables = Array.from(document.querySelectorAll("table"));
      result.tables = tables.slice(0, 24).map(tableMetrics);
      result.tableCount = tables.length;
      result.tablesTruncated = tables.length > 24;
    }
    if (scope3 === "surfaces" || scope3 === "all") {
      result.background = body ? { before: styles(body, "::before"), after: styles(body, "::after") } : { before: null, after: null };
      if (cascade) result.sidebarCascade = backgroundCascade(document.querySelector(SURFACES2.sidebar));
      result.surfaces = Object.fromEntries(Object.entries(SURFACES2).map(([key, selector]) => {
        const element2 = document.querySelector(selector);
        const inline = element2 instanceof HTMLElement ? Object.fromEntries(["background", "background-color", "background-image"].map((name) => [name, { value: safeCSS(element2.style.getPropertyValue(name)), priority: element2.style.getPropertyPriority(name) }])) : null;
        return [key, element2 ? { rect: rect(element2), element: styles(element2), before: styles(element2, "::before"), after: styles(element2, "::after"), inline } : null];
      }));
      result.glassSummary = Object.fromEntries(Object.entries(SURFACES2).map(([key, selector]) => {
        const element2 = document.querySelector(selector);
        if (!element2) return [key, null];
        const host = getComputedStyle(element2);
        const before = getComputedStyle(element2, "::before");
        const bounds = element2.getBoundingClientRect();
        return [key, {
          filter: host.backdropFilter || "none",
          fill: host.backgroundColor,
          hostBackgroundImage: host.backgroundImage === "none" ? "none" : "image",
          beforeFilter: before.backdropFilter || "none",
          beforeFill: before.backgroundColor,
          beforeImage: before.backgroundImage === "none" ? "none" : "image",
          radius: before.borderTopLeftRadius,
          size: [Math.round(bounds.width), Math.round(bounds.height)]
        }];
      }));
    }
    return result;
  }
  function createBloomInspectProvider() {
    return {
      manifest: {
        id: "BloomDiagnostics",
        description: "Read-only Bloom runtime state and layout metrics; no message content, draft content, URLs with query strings, or mutations.",
        methods: [{
          name: "snapshot",
          description: "Read current theme, viewport, input-state lengths, and optional table or surface geometry. Desktop target rejects other origins; verify the returned page identity.",
          inputSchema: {
            type: "object",
            properties: {
              target: { type: "string", enum: ["desktop", "any"] },
              scope: { type: "string", enum: SCOPES },
              pageId: { type: "string", description: "Optional diagnostic page id returned by a previous snapshot." },
              foreground: { type: "boolean", description: "Require a visible, focused page when identifying the current window." },
              editorLeft: { type: "number", description: "Optional native editor x coordinate relative to the selected window." },
              editorWidth: { type: "number", description: "Optional native editor width for distinguishing pages." },
              cascade: { type: "boolean", description: "Include sanitized sidebar or body background cascade for the selected diagnostic scope." }
            },
            additionalProperties: false
          },
          outputSchema: {
            type: "object",
            required: ["page", "viewport", "bloom", "input"],
            properties: { page: { type: "object" }, viewport: { type: "object" }, bloom: { type: "object" }, input: { type: "object" }, tables: { type: "array", items: { type: "object" } }, tableCount: { type: "integer" }, tablesTruncated: { type: "boolean" }, surfaces: { type: "object" }, canvas: { type: "object" }, background: { type: "object" }, glassSummary: { type: "object" }, sidebarCascade: { type: "array", items: { type: "object" } } },
            additionalProperties: false
          }
        }]
      },
      query(method, input, context) {
        if (method !== "snapshot") throw new Error("Unknown Bloom diagnostics method");
        if (context?.signal?.aborted) throw new Error("Bloom diagnostics query cancelled");
        const target = input?.target ?? "desktop";
        const scope3 = input?.scope ?? "summary";
        if (!["desktop", "any"].includes(target) || !SCOPES.includes(scope3)) throw new Error("Invalid Bloom diagnostics options");
        if (target === "desktop" && location.origin !== "dsh-app://app") throw new Error("This page is not the requested desktop origin");
        if (input?.pageId && input.pageId !== PAGE_ID) throw new Error("This is a different diagnostic page");
        if (input?.foreground && (document.visibilityState !== "visible" || !document.hasFocus())) throw new Error("This page is not in the foreground");
        if (input?.editorLeft !== void 0 || input?.editorWidth !== void 0) {
          const editor = document.querySelector(SURFACES2.composer)?.querySelector('textarea, [contenteditable="true"]');
          if (!editor) throw new Error("This page has no matching editor");
          const bounds = editor.getBoundingClientRect();
          if (input.editorLeft !== void 0 && Math.abs(bounds.x - input.editorLeft) > 8 || input.editorWidth !== void 0 && Math.abs(bounds.width - input.editorWidth) > 8) {
            throw new Error("This is a different editor geometry");
          }
        }
        return collectRuntimeSnapshot(scope3, input?.cascade === true);
      }
    };
  }
  function bindBloomInspect(ctx) {
    if (typeof ctx?.inject !== "function") return;
    ctx.inject(["cordisInspect"], (scope3) => {
      if (typeof scope3.cordisInspect?.register !== "function") return;
      scope3.effect(() => scope3.cordisInspect.register(createBloomInspectProvider()), "dsh-bloom-theme: read-only diagnostics");
    });
  }

  // src/client.ts
  function installSkin() {
    let disposed = false;
    const controller = new AbortController();
    const boot = () => {
      if (disposed) return;
      const variant = readVariant();
      injectCSS(buildBloomCSS(), "bloom.css");
      injectCSS(COMPONENT_CSS, "components.css");
      injectCSS(GLASS_CSS + BACKGROUND_CSS + BUTTON_CSS, "glass.css");
      injectCSS(ADAPTIVE_CSS + SURFACES_CSS, "adaptive.css");
      injectCSS(SWITCHER_CSS, "switcher.css");
      document.body.dataset.bloomVariant = variant;
      applyMotion(readMotion());
      initSeasonChoice();
      initDecorChoices();
      applyFrostEnabled(readFrostEnabled());
      applyEdgeGlowEnabled(readEdgeGlowEnabled());
      applyTextTone(readTextTone());
      document.body.removeAttribute("data-bloom-font-scale");
      document.body.removeAttribute("data-bloom-line-height");
      applyBlurStrength(readBlurStrength());
      initAppearanceSync();
      initAmbience();
      window.__dshBloomGlassOff__ ?? (window.__dshBloomGlassOff__ = initGlassMode());
      setVersionUpdatesActive(true);
      if (readUpdateCheckEnabled()) void checkUpdate(controller.signal);
      watchThinkTags();
      window.__BLOOM_DEBUG__ = { dump: collectDiagnostics, copy: () => copyDiagnostics() };
    };
    if (document.body) boot();
    else document.addEventListener("DOMContentLoaded", boot, { once: true });
    return () => {
      disposed = true;
      controller.abort();
      document.removeEventListener("DOMContentLoaded", boot);
      teardownBloom();
    };
  }
  var UpdateFailure = class extends Error {
    constructor(key, localizable) {
      super(key);
      this.key = key;
      this.localizable = localizable;
    }
  };
  var pluginManager = null;
  var layout = null;
  var refreshUpdateCapability;
  function bindPluginManager(ctx) {
    if (typeof ctx?.inject !== "function") return;
    ctx.inject(["remote", "remote.pluginManager"], (scope3) => {
      const service = scope3?.remote?.pluginManager;
      if (service && typeof service.updateBundle === "function") {
        scope3.effect(() => {
          pluginManager = service;
          refreshUpdateCapability?.();
          return () => {
            if (pluginManager === service) {
              pluginManager = null;
              refreshUpdateCapability?.();
            }
          };
        });
      }
    });
  }
  function installUpdateCheck(host) {
    if (typeof window === "undefined" || typeof fetch !== "function") return;
    let disposed = false;
    const controller = new AbortController();
    const timers = /* @__PURE__ */ new Set();
    const later = (fn, ms) => {
      const timer2 = setTimeout(() => {
        timers.delete(timer2);
        if (!disposed) fn();
      }, ms);
      timers.add(timer2);
      return timer2;
    };
    const REGISTRY = "https://registry.npmjs.org/" + PLUGIN_ID + "/latest";
    const CHECK_TTL_MS = 24 * 60 * 60 * 1e3;
    const LS_LAST = "dsh-bloom-update-check";
    const LS_DISMISSED = "dsh-bloom-update-dismissed";
    const updateCmd = (v) => tr("dsh plugin --profile <你的profile名> add ") + PLUGIN_ID + "@" + v;
    const RELEASES_URL = "https://github.com/webkubor/dsh-bloom-theme/releases";
    function isNewer(a, b) {
      const [va, pa] = a.split("-"), [vb, pb] = b.split("-");
      const na = va.split(".").map(Number), nb = vb.split(".").map(Number);
      for (let i = 0; i < 3; i++) {
        if ((na[i] || 0) !== (nb[i] || 0)) return (na[i] || 0) > (nb[i] || 0);
      }
      if (!pa && pb) return true;
      if (pa && !pb) return false;
      if (pa && pb) return pa > pb;
      return false;
    }
    const ls = {
      get(k) {
        try {
          return window.localStorage.getItem(k);
        } catch {
          return null;
        }
      },
      set(k, v) {
        try {
          window.localStorage.setItem(k, v);
        } catch {
        }
      }
    };
    const isDesktopHost = () => typeof window.dshDesktop !== "undefined" || typeof window.dshDesktopBoot !== "undefined" || location.protocol === "dsh-app:" || /Electron/i.test(navigator.userAgent);
    let bannerVersion = null;
    let outcome = { kind: "available" };
    const refreshCapability = () => {
      if (outcome.kind === "available" && bannerVersion && document.getElementById("dsh-bloom-update-banner")) showBanner(bannerVersion, true);
    };
    refreshUpdateCapability = refreshCapability;
    const onLanguageChange = () => {
      if (bannerVersion && document.getElementById("dsh-bloom-update-banner")) showBanner(bannerVersion, true);
    };
    window.addEventListener(LANG_CHANGE_EVENT, onLanguageChange);
    function showBanner(latest, refresh = false) {
      if (disposed || !document.body) return;
      const existing = document.getElementById("dsh-bloom-update-banner");
      if (existing && !refresh) return;
      const dismissed = ls.get(LS_DISMISSED);
      if (dismissed === latest) return;
      const isDesktop = isDesktopHost();
      const canUpdate = !!pluginManager?.updateBundle;
      const canOpenPlugins = typeof layout?.selectPanel === "function";
      if (bannerVersion !== latest) outcome = { kind: "available" };
      bannerVersion = latest;
      const el = existing || document.createElement("div");
      el.id = "dsh-bloom-update-banner";
      el.setAttribute("role", "status");
      el.innerHTML = `
      <style>
        /* ⚠️ 这里的颜色**只准用真实存在的 token**。
           原先写的是 var(--bloom-glass-bg, rgba(255,255,255,0.72)) 和
           var(--bloom-tx, inherit) —— 这两个变量**从来没被定义过**，于是：
             背景 fallback 成 rgba(255,255,255,0.72)（一个「亮色」假设的浅白底）
             文字 fallback 成 inherit（继承 DSH 暗色主题的近白色）
           浅白底 + 近白字，实测标题 1.62:1、命令框 1.93:1、「（当前 x.y.z）」
           叠了 opacity:.65 只剩 1.38:1 —— 不是「有点淡」，是几乎不可读。

           这块样式是内联 <style>，不在 src/css/ 里，所以 CSS 常量白名单和视觉审计
           都没扫到它 —— 它烂了很久没人发现，正因为它躲在闸门外面。
           现在一律走 --dsw-alias-* / --bloom-*（都是 tokens.ts 里真实定义的，
           且已按明暗分档），不再自造变量名。 */
        #dsh-bloom-update-banner{position:fixed;right:20px;bottom:20px;z-index:2147483000;
          max-width:340px;padding:14px 16px;border-radius:14px;
          background:color-mix(in oklch,var(--dsw-alias-bg-layer-1,#fff),transparent 12%);
          backdrop-filter:blur(18px) saturate(1.3);-webkit-backdrop-filter:blur(18px) saturate(1.3);
          border:1px solid var(--bloom-hairline,rgba(146,168,179,0.35));
          box-shadow:var(--bloom-shadow,0 10px 30px rgba(0,0,0,0.18));
          font:12.5px/1.6 system-ui,-apple-system,'PingFang SC','Segoe UI',sans-serif;
          color:var(--dsw-alias-label-primary,#222);animation:bloom-up-in .45s cubic-bezier(.2,.9,.3,1.2)}
        @keyframes bloom-up-in{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}
        #dsh-bloom-update-banner a{color:var(--bloom-accent,#34698c);font-weight:600;text-decoration:none}
        #dsh-bloom-update-banner a:hover{text-decoration:underline}
        #dsh-bloom-update-banner code{font:11px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;
          display:block;margin:8px 0;padding:6px 8px;border-radius:8px;word-break:break-all;
          background:var(--bloom-code-bg,rgba(146,168,179,0.13));
          color:var(--dsw-alias-label-primary,#222)}
        #dsh-bloom-update-banner code[hidden]{display:none}
        /* 次要信息用 label-secondary 这个**已按明暗分档且过 AA** 的 token，
           不再用 opacity 硬压 —— opacity 会把对比度再乘一次，1.62 直接掉到 1.38。 */
        #dsh-bloom-update-banner .bloom-upd-cur{color:var(--dsw-alias-label-secondary,#666)}
        #dsh-bloom-update-banner .bloom-upd-actions{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}
        #dsh-bloom-update-banner button{font:12px/1 system-ui,sans-serif;padding:7px 12px;border-radius:9px;
          cursor:pointer;border:1px solid var(--bloom-hairline-strong,rgba(146,168,179,0.55));
          background:transparent;color:var(--dsw-alias-label-primary,#222);transition:all .18s}
        #dsh-bloom-update-banner button:hover{border-color:var(--bloom-accent,#34698c);
          color:var(--bloom-accent,#34698c)}
        #dsh-bloom-update-banner button:active{transform:scale(.97)}
        /* 主按钮:accent 底 + label-primary-foreground(即 bg 色)文字。
           PALETTE 的 accent×bg 组合本来就由 ui-craft 守着 ≥4.5,这条路天然达标;
           原先写死 color:#fff,在亮色档的 accent 上只有 2.3:1。 */
        #dsh-bloom-update-banner button[data-primary]{background:var(--bloom-accent,#34698c);
          color:var(--dsw-alias-label-primary-foreground,#fff);border-color:transparent}
        #dsh-bloom-update-banner button[data-primary]:hover{filter:brightness(1.12)}
        #dsh-bloom-update-banner .bloom-upd-x{position:absolute;top:6px;right:8px;border:none!important;
          background:none!important;padding:4px!important;font-size:14px!important;line-height:1!important}
      </style>
      <div class="bloom-upd-x" title="${tr("关闭（此版本不再提醒）")}">×</div>
      <div class="bloom-upd-body">🌸 <strong>${tr("Bloom 主题有新版本")}</strong>
        ${latest} ${tr("可用")}<span class="bloom-upd-cur">（${tr("当前")} ${PLUGIN_VERSION}）</span></div>
      ${canUpdate ? `<div class="bloom-upd-hint" style="font-size:11px;line-height:1.4;margin:6px 0 2px;color:var(--dsw-alias-label-secondary,#666);padding:4px 8px;border-radius:6px;background:var(--bloom-code-bg,rgba(146,168,179,0.13))">${tr("在应用内点「立即更新」即可，无需终端命令")}</div>` : isDesktop ? `<div class="bloom-upd-hint" style="font-size:11px;line-height:1.4;margin:6px 0 2px;color:var(--dsw-alias-label-secondary,#666);padding:4px 8px;border-radius:6px;background:var(--bloom-code-bg,rgba(146,168,179,0.13))">${tr("当前宿主不支持一键更新，请在侧栏「插件」管理中查看")}</div>` : ""}
      <code${canUpdate || isDesktop ? " hidden" : ""}></code>
      <div class="bloom-upd-actions">
        ${canUpdate ? `<button data-primary data-act="install">${tr("立即更新")}</button>
             <button data-act="open">${tr("更新日志")}</button>` : isDesktop ? `${canOpenPlugins ? `<button data-primary data-act="plugins">${tr("打开插件管理")}</button>` : ""}
               <button data-act="open">${tr("更新日志")}</button>` : `<button data-primary data-act="copy">${tr("复制更新命令")}</button>
               <button data-act="open">${tr("更新日志")}</button>`}
      </div>`;
      el.querySelector("code").textContent = updateCmd(latest);
      el.querySelector(".bloom-upd-x").addEventListener("click", () => {
        ls.set(LS_DISMISSED, latest);
        el.remove();
      });
      el.querySelector('[data-act="plugins"]')?.addEventListener("click", () => {
        layout?.selectPanel("plugins");
      });
      el.querySelector('[data-act="copy"]')?.addEventListener("click", (e) => {
        const btn = e.currentTarget;
        navigator.clipboard?.writeText(updateCmd(latest)).then(() => {
          if (disposed) return;
          btn.textContent = tr("✓ 已复制");
          later(() => btn.textContent = tr("复制更新命令"), 1600);
        }).catch(() => {
        });
      });
      el.querySelector('[data-act="install"]')?.addEventListener("click", async (e) => {
        const btn = e.currentTarget;
        if (btn.disabled) return;
        if (outcome.kind === "installing") return;
        outcome = { kind: "installing" };
        btn.disabled = true;
        btn.textContent = tr("更新中…");
        try {
          const response = await pluginManager?.updateBundle?.(PLUGIN_ID, latest, {});
          if (disposed) return;
          if (response?.ok === false) throw new UpdateFailure(response.error.message, false);
          if (!response || response.ok !== true) throw new UpdateFailure("宿主未返回有效的更新结果", true);
          const update = response.value;
          if (!update?.result) throw new UpdateFailure("宿主未返回有效的更新结果", true);
          const result = update.result;
          if (result.error) throw new UpdateFailure(result.error.code + (result.error.diagnostic ? "：" + result.error.diagnostic : ""), false);
          if (result.application === "cancelled") throw new UpdateFailure("更新已取消，当前版本保持不变", true);
          if (result.application === "overridden") throw new UpdateFailure("安装配置被覆盖，请在「插件」管理中检查", true);
          if (result.application !== "applied" && result.application !== "restart-required") throw new UpdateFailure("宿主未确认更新成功", true);
          if (update.step !== "install" || update.to !== latest || update.restore) throw new UpdateFailure("宿主未确认更新成功", true);
          const needRestart = result.application === "restart-required";
          outcome = { kind: "installed", version: latest, restart: needRestart };
          const current = document.getElementById("dsh-bloom-update-banner");
          if (current) showInstalled(current, latest, needRestart);
        } catch (error) {
          if (disposed) return;
          const failure = error instanceof UpdateFailure ? error : new UpdateFailure(error instanceof Error ? error.message : String(error), false);
          outcome = { kind: "failed", reason: failure.key, localizableReason: failure.localizable };
          const current = document.getElementById("dsh-bloom-update-banner");
          if (current) showInstallFailed(current, latest, failure.key, failure.localizable);
        }
      });
      el.querySelector('[data-act="open"]').addEventListener("click", () => {
        window.open(RELEASES_URL + "/tag/v" + latest, "_blank", "noopener");
      });
      host.appendChild(el);
      if (outcome.kind === "installing") {
        const button = el.querySelector('[data-act="install"]');
        if (button) {
          button.disabled = true;
          button.textContent = tr("更新中…");
        }
      } else if (outcome.kind === "installed") showInstalled(el, outcome.version || latest, !!outcome.restart);
      else if (outcome.kind === "failed") showInstallFailed(el, latest, outcome.reason || "", !!outcome.localizableReason);
    }
    function showInstalled(el, version, needRestart) {
      const body = el.querySelector(".bloom-upd-body");
      const actions = el.querySelector(".bloom-upd-actions");
      if (!body || !actions) return;
      el.querySelector(".bloom-upd-hint")?.remove();
      body.textContent = needRestart ? tr`已更新到 v${version}，需要重启 DSH 才生效` : tr`已更新到 v${version}`;
      actions.innerHTML = `<button data-act="dismiss">${tr("稍后")}</button>`;
      actions.querySelector('[data-act="dismiss"]')?.addEventListener("click", () => el.remove());
    }
    function showInstallFailed(el, version, reason, localizable) {
      const body = el.querySelector(".bloom-upd-body");
      const actions = el.querySelector(".bloom-upd-actions");
      if (!body || !actions) return;
      el.querySelector(".bloom-upd-hint")?.remove();
      body.style.whiteSpace = "pre-line";
      const detail = localizable ? tr(reason) : reason;
      body.textContent = tr`应用内更新失败：${detail}` + (isDesktopHost() ? "\n" + tr("请在侧栏「插件」管理中检查更新；桌面端无需执行终端命令") : "");
      actions.innerHTML = `<button data-act="retry">${tr("重试")}</button>` + (isDesktopHost() ? "" : `<button data-act="copy">${tr("复制更新命令")}</button>`) + `<button data-act="open">${tr("更新日志")}</button>`;
      actions.querySelector('[data-act="retry"]')?.addEventListener("click", () => {
        outcome = { kind: "available" };
        el.remove();
        showBanner(version);
      });
      actions.querySelector('[data-act="copy"]')?.addEventListener("click", (e) => {
        const btn = e.currentTarget;
        navigator.clipboard?.writeText(updateCmd(version)).then(() => {
          if (disposed) return;
          btn.textContent = tr("✓ 已复制");
          later(() => btn.textContent = tr("复制更新命令"), 1600);
        }).catch(() => {
        });
      });
      actions.querySelector('[data-act="open"]')?.addEventListener("click", () => {
        window.open(RELEASES_URL + "/tag/v" + version, "_blank", "noopener");
      });
    }
    function check() {
      if (!readUpdateCheckEnabled()) return;
      try {
        const last = JSON.parse(ls.get(LS_LAST) || "null");
        if (last && Date.now() - last.at < CHECK_TTL_MS && last.latest === PLUGIN_VERSION) return;
      } catch {
      }
      if (disposed) return;
      const timer2 = later(() => controller.abort(), 5e3);
      fetch(REGISTRY, { cache: "no-store", signal: controller.signal }).then((r) => r.ok ? r.json() : Promise.reject(new Error("HTTP " + r.status))).then((manifest) => {
        if (disposed) return;
        const latest = manifest && manifest.version;
        if (typeof latest !== "string") return;
        ls.set(LS_LAST, JSON.stringify({ at: Date.now(), latest }));
        if (isNewer(latest, PLUGIN_VERSION)) showBanner(latest);
      }).catch(() => {
      }).finally(() => {
        clearTimeout(timer2);
        timers.delete(timer2);
      });
    }
    later(check, 4e3);
    return () => {
      disposed = true;
      controller.abort();
      for (const timer2 of timers) clearTimeout(timer2);
      timers.clear();
      window.removeEventListener(LANG_CHANGE_EVENT, onLanguageChange);
      if (refreshUpdateCapability === refreshCapability) refreshUpdateCapability = void 0;
      document.getElementById("dsh-bloom-update-banner")?.remove();
    };
  }
  function bindLocaleToHost(ctx) {
    if (typeof ctx?.inject !== "function") return;
    ctx.inject(["locale"], (scope3) => attachLocale(scope3));
  }
  function attachLocale(ctx) {
    const locale = ctx.locale;
    if (!locale || typeof locale.bind !== "function") return;
    ctx.effect?.(() => {
      try {
        return locale.register(LOCALE_NS, DICTS) ?? (() => {
        });
      } catch {
        return () => {
        };
      }
    }, "dsh-bloom-theme: dictionaries");
    let unbindLocale;
    try {
      unbindLocale = bindLocale(locale);
    } catch {
    }
    if (unbindLocale) {
      ctx.effect?.(() => unbindLocale, "dsh-bloom-theme: bind locale");
    }
    ctx.effect?.(
      () => {
        try {
          return locale.subscribe?.(() => {
            try {
              window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
            } catch {
            }
          }) ?? (() => {
          });
        } catch {
          return () => {
          };
        }
      },
      "dsh-bloom-theme: follow locale"
    );
  }
  function bindThemeToHost(ctx) {
    if (typeof ctx?.inject !== "function") return;
    if (typeof ctx.on === "function") {
      if (typeof ctx.effect === "function") {
        ctx.effect(
          () => ctx.on("theme/change", () => notifyAppearanceChange()),
          "dsh-bloom-theme: theme change"
        );
      } else {
        ctx.on("theme/change", () => notifyAppearanceChange());
      }
    }
    ctx.inject(["theme"], (scope3) => {
      const service = scope3?.theme;
      if (!service || typeof service.setTheme !== "function") return;
      scope3.effect?.(() => {
        const release = bindHostTheme(service);
        initAppearanceSync();
        return release;
      }, "dsh-bloom-theme: host theme");
    });
  }
  function bindThemeTokens(ctx) {
    if (typeof ctx?.inject !== "function") return;
    ctx.inject(["theme"], (scope3) => {
      const service = scope3?.theme;
      if (!service || typeof service.overrideTokens !== "function") return;
      scope3.effect?.(() => {
        let dispose = applyThemeTokens(service, readVariant());
        const unwatch = onVariantChange(() => {
          dispose();
          dispose = applyThemeTokens(service, readVariant());
        });
        return () => {
          unwatch();
          dispose();
        };
      }, "dsh-bloom-theme: theme tokens");
    });
  }
  window.__ModuleLoader__.load({
    id: PLUGIN_ID,
    factory: (require2) => {
      const React = require2("react");
      const { Switcher, Decorations } = createBloomComponents(React, installUpdateCheck);
      const exports = {};
      Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
      exports.inject = ["slots"];
      exports.apply = function apply2(ctx) {
        if (typeof document === "undefined") return;
        bindLocaleToHost(ctx);
        bindThemeToHost(ctx);
        bindThemeTokens(ctx);
        bindPluginManager(ctx);
        ctx.inject(["layout"], (scope3) => {
          scope3.effect(() => {
            const service = scope3.layout;
            layout = service;
            refreshUpdateCapability?.();
            return () => {
              if (layout === service) {
                layout = null;
                refreshUpdateCapability?.();
              }
            };
          }, "dsh-bloom-theme: plugin navigation");
        });
        ctx.effect(() => installSkin(), "dsh-bloom-theme: skin");
        bindBloomInspect(ctx);
        ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
          name: "conversation.session.header.utilities",
          id: "dsh-bloom-theme.switcher",
          order: 100,
          label: "Bloom"
        }, Switcher));
        ctx.slots.inject("shell.overlay", () => ctx.slots.register({
          name: "shell.overlay",
          id: "dsh-bloom-theme.decorations",
          order: -100
        }, Decorations));
        registerBloomSettings(ctx, LOCALE_NS, React);
        ctx.effect?.(() => initTypingGlow(), "dsh-bloom-theme: typing glow");
        ctx.effect?.(() => initAmbientRipple(), "dsh-bloom-theme: ambient ripple");
        ctx.effect?.(() => initComposerFrost(), "dsh-bloom-theme: composer frost");
        ctx.effect?.(() => initShichenClock(), "dsh-bloom-theme: shichen clock");
        ctx.effect?.(() => initSidebarFestoon(), "dsh-bloom-theme: sidebar festoon");
        ctx.effect?.(() => initSeasonScene(), "dsh-bloom-theme: season scene");
        ctx.effect?.(() => initSnowfall(), "dsh-bloom-theme: snowfall");
        ctx.effect?.(() => initFireworks(), "dsh-bloom-theme: fireworks");
        ctx.effect?.(() => initBatteryMotionGuard(), "dsh-bloom-theme: battery motion");
      };
      return exports;
    }
  });
})();
