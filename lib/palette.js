/**
 * 莫兰迪配色的色板与标签 —— 纯数据 + 一个色彩工具函数，不 import 任何东西。
 *
 * **双轨制不能退回单轨**（见 CONTRIBUTING「改配色时注意」）：
 *   accentL / accentD  可读轨 —— 文字、按钮填充、边框，必须过 WCAG AA
 *   morandi            气质轨 —— 只用于 rgba(morandi, 0.05~0.2) 的大面积氛围渐变、
 *                      冷光细线、边框阶梯（暗色档）
 * 拿可读轨铺大面积、或拿气质轨做文字色，都会失去莫兰迪质感。
 */
// Menu order is derived from color families; supported historical keys come from PALETTE.
export const PALETTE_GROUPS = [
    { family: 'red', variants: ['cinnabar', 'dawn'] },
    { family: 'orange', variants: ['tangerine', 'aurora', 'stone', 'amber'] },
    { family: 'yellow', variants: ['osmanthus'] },
    { family: 'green', variants: ['mint', 'sage'] },
    { family: 'cyan', variants: ['ripple'] },
    { family: 'blue', variants: ['mist', 'lapis'] },
    { family: 'purple', variants: ['lavender', 'silverrose'] },
    { family: 'pink', variants: ['petal'] },
];
export const FEATURED_VARIANTS = PALETTE_GROUPS.flatMap(group => group.variants);
// Release-specific badges expire automatically when the release line changes.
// Local builds of the published release do not mislabel unreleased palettes as new.
const PALETTE_RELEASES = {
    '0.22': ['mint', 'tangerine'],
    '0.23': ['silverrose', 'dawn', 'osmanthus'],
};
export function isNewVariant(variant, version) {
    return (PALETTE_RELEASES[version.split('.').slice(0, 2).join('.')] || []).includes(variant);
}
/**
 * Bloom 色板 —— 双轨制（这是从 typora-Bloom-theme 继承来的关键设计，别退回单轨）。
 *
 *   accentL/accentD  「可读轨」：文字、按钮填充、边框。原版注释写得很清楚：
 *                     `Morandi Mist (Blue) - Deepened for better contrast`
 *                     ——它是被刻意加深过的版本，为的是过 WCAG，不是给人看气质的。
 *   morandi          「气质轨」：原版的 --accent-rgb。真正的莫兰迪色（低饱和、发灰），
 *                     只用于大面积氛围渐变，rgba(morandi, 0.05~0.08) 这种极低透明度。
 *
 * 原版 14 处 gradient 全部用气质轨，从不用可读轨铺面。
 * 一旦把 accent 拿去刷大面积，petal 就会从藕粉变成荧光洋红 —— 莫兰迪感就没了。
 *
 * 亮色 accent 的 L 值已按 WCAG AA(4.5:1) 反推校准（底色为各变体的 bgL）。
 * accent × bg 对比度守卫覆盖 15 变体 × 明暗（30 组，全部 ≥ 4.5:1）；下表列出其中 10 套参考值——
 * 这一对同时也是主按钮的 fill × dimmed（见 tokens.ts 的 button-primary-dimmed）：
 *
 *   变体       亮色     暗色        变体       亮色     暗色
 *   mist     5.28:1   5.96:1      stone    5.48:1   7.77:1
 *   cinnabar 4.87:1   5.63:1      lapis    5.63:1   7.31:1
 *   petal    4.55:1   6.07:1      amber    4.54:1   7.65:1
 *   ripple   4.61:1   8.51:1      aurora   5.10:1   7.74:1
 *   sage     4.53:1   7.42:1      lavender 5.24:1   6.81:1
 *
 * 上表中最紧的是 sage 亮色 4.53:1 —— 改任何变体的 accentL/bgL 前先重算，
 * 别只看「颜色好不好看」。（此前这段注释停在 petal 3.55 / ripple 3.02，
 * 那是校准**前**的值，且自相矛盾地标着「达标」。）
 */
export const PALETTE = {
    mist: {
        accentL: 'oklch(50% 0.08 240)', accentD: 'oklch(72% 0.12 240)',
        morandi: '146, 168, 179',
        bgL: 'oklch(96% 0.01 240)', bgD: 'oklch(28% 0.02 240)',
        txL: 'oklch(25% 0.02 240)', txD: 'oklch(96% 0.01 240)',
        sfL: 'oklch(94% 0.01 240)', sfD: 'oklch(34% 0.02 240)',
        sf2L: 'oklch(91% 0.01 240)', sf2D: 'oklch(40% 0.02 240)',
        motionL: ['oklch(50% 0.08 240)', 'oklch(50% 0.10 210)', 'oklch(50% 0.09 275)'],
        motionD: ['oklch(72% 0.12 240)', 'oklch(74% 0.13 210)', 'oklch(74% 0.11 275)'],
    },
    cinnabar: {
        accentL: 'oklch(55% 0.18 25)', accentD: 'oklch(72% 0.12 25)',
        morandi: '215, 75, 75',
        bgL: 'oklch(97% 0.005 25)', bgD: 'oklch(28% 0.02 25)',
        txL: 'oklch(25% 0.02 25)', txD: 'oklch(96% 0.01 25)',
        sfL: 'oklch(95% 0.005 25)', sfD: 'oklch(34% 0.02 25)',
        sf2L: 'oklch(92% 0.005 25)', sf2D: 'oklch(40% 0.02 25)',
        motionL: ['oklch(55% 0.18 25)', 'oklch(55% 0.16 65)', 'oklch(55% 0.15 350)'],
        motionD: ['oklch(72% 0.12 25)', 'oklch(74% 0.14 65)', 'oklch(73% 0.13 350)'],
    },
    petal: {
        accentL: 'oklch(58% 0.22 350)', accentD: 'oklch(75% 0.18 350)',
        morandi: '232, 133, 155',
        bgL: 'oklch(98% 0.01 350)', bgD: 'oklch(28% 0.02 350)',
        txL: 'oklch(25% 0.02 354)', txD: 'oklch(98% 0.01 350)',
        sfL: 'oklch(96% 0.015 350)', sfD: 'oklch(34% 0.02 350)',
        sf2L: 'oklch(94% 0.015 350)', sf2D: 'oklch(40% 0.02 350)',
        motionL: ['oklch(56.7% 0.22 350)', 'oklch(56.7% 0.17 310)', 'oklch(56.7% 0.17 20)'],
        motionD: ['oklch(75% 0.18 350)', 'oklch(75% 0.14 310)', 'oklch(76% 0.14 20)'],
    },
    ripple: {
        accentL: 'oklch(51% 0.12 195)', accentD: 'oklch(75% 0.12 195)',
        morandi: '95, 168, 178',
        bgL: 'oklch(96% 0.01 195)', bgD: 'oklch(20% 0.02 195)',
        txL: 'oklch(25% 0.02 195)', txD: 'oklch(96% 0.01 195)',
        sfL: 'oklch(94% 0.01 195)', sfD: 'oklch(28% 0.02 195)',
        sf2L: 'oklch(92% 0.01 195)', sf2D: 'oklch(38% 0.02 195)',
        motionL: ['oklch(51% 0.12 195)', 'oklch(51% 0.13 225)', 'oklch(51% 0.11 165)'],
        motionD: ['oklch(75% 0.12 195)', 'oklch(76% 0.14 225)', 'oklch(77% 0.12 165)'],
    },
    /* v0.5.0 新增（源自 typora-Bloom-theme 成功变体）：
       色值由 Typora dist/*.css 的 accent/bg/surface/text 直接转 oklch，hue 对齐原版 */
    sage: {
        accentL: 'oklch(54.1% 0.111 115)', accentD: 'oklch(71.9% 0.120 115)',
        morandi: '138, 154, 91',
        bgL: 'oklch(97% 0.011 112)', bgD: 'oklch(20% 0.019 113)',
        txL: 'oklch(25% 0.02 116)', txD: 'oklch(96% 0.011 118)',
        sfL: 'oklch(94.9% 0.009 113)', sfD: 'oklch(27.9% 0.02 116)',
        sf2L: 'oklch(91.9% 0.009 113)', sf2D: 'oklch(34% 0.03 116)',
        motionL: ['oklch(54.1% 0.111 115)', 'oklch(54.1% 0.12 83)', 'oklch(53.1% 0.10 152)'],
        motionD: ['oklch(71.9% 0.120 115)', 'oklch(71.9% 0.13 83)', 'oklch(71.9% 0.11 152)'],
    },
    stone: {
        accentL: 'oklch(49.9% 0.06 29)', accentD: 'oklch(75% 0.12 30)',
        morandi: '180, 160, 155',
        bgL: 'oklch(95.9% 0.01 25)', bgD: 'oklch(20.1% 0.019 30)',
        txL: 'oklch(25% 0.02 29)', txD: 'oklch(95.9% 0.01 25)',
        sfL: 'oklch(94.1% 0.01 33)', sfD: 'oklch(27.9% 0.02 28)',
        sf2L: 'oklch(91% 0.01 33)', sf2D: 'oklch(33.9% 0.03 28)',
        motionL: ['oklch(49.9% 0.06 29)', 'oklch(49.9% 0.075 0)', 'oklch(49.9% 0.07 60)'],
        motionD: ['oklch(75% 0.12 30)', 'oklch(75% 0.13 0)', 'oklch(75% 0.11 62)'],
    },
    lapis: {
        accentL: 'oklch(50% 0.13 258)', accentD: 'oklch(74% 0.10 255)',
        morandi: '47, 98, 172',
        bgL: 'oklch(97.4% 0.006 240)', bgD: 'oklch(23.1% 0.019 249)',
        txL: 'oklch(23% 0.02 249)', txD: 'oklch(96.1% 0.008 237)',
        sfL: 'oklch(95.6% 0.008 242)', sfD: 'oklch(30.1% 0.022 251)',
        sf2L: 'oklch(92.4% 0.013 244)', sf2D: 'oklch(35.9% 0.025 251)',
        motionL: ['oklch(50% 0.13 258)', 'oklch(50% 0.12 226)', 'oklch(50% 0.11 295)'],
        motionD: ['oklch(74% 0.10 255)', 'oklch(74% 0.11 225)', 'oklch(74% 0.10 292)'],
    },
    /* v0.9.0：用户反馈暗色琥珀「过暗、发闷」。
       原版 bgD 21.9% / txD hue 75（暖白），全是 56~75 暖色相、没有冷色衬底，
       整图就「红橙棕一片」。把 bg/sf 提亮一档（保持暖度），让暗色琥珀呼吸出来；
       txD 改成中性微暖，让暖白 vs 暖棕之间还有一丝冷暖差可对比。 */
    amber: {
        accentL: 'oklch(55.5% 0.12 70)', accentD: 'oklch(78% 0.11 70)',
        morandi: '159, 100, 1',
        bgL: 'oklch(97.5% 0.008 74)', bgD: 'oklch(26% 0.018 60)',
        txL: 'oklch(24% 0.02 74)', txD: 'oklch(95% 0.008 70)',
        sfL: 'oklch(95.6% 0.01 82)', sfD: 'oklch(32% 0.020 60)',
        sf2L: 'oklch(93% 0.014 78)', sf2D: 'oklch(38% 0.022 60)',
        motionL: ['oklch(55.5% 0.12 70)', 'oklch(55.5% 0.11 38)', 'oklch(54.1% 0.12 100)'],
        motionD: ['oklch(78% 0.11 70)', 'oklch(78% 0.12 38)', 'oklch(78% 0.11 100)'],
    },
    /* v0.12.x：落霞（原「极光」，owner 2026-09-14 反馈「极光颜色不好看」）——
       青绿→蓝→紫的北极光谱整族换成**橙黄系**：明亮金橙（hue 78）为主，
       motion 三色取 78/55/35 的金→橙→珊瑚日落谱，「流线」背景随之变成晚霞。
       与琥珀的区分：琥珀是压暗的棕橙（morandi 159,100,1，C 0.11~0.12），
       落霞提亮一档、彩度更高（morandi 218,158,72，accent C 0.145），读作「金」而非「棕」。
       accent×bg 两档对比度由 ui-craft 守着，改完必须跑 npm run check。 */
    aurora: {
        accentL: 'oklch(55% 0.145 72)', accentD: 'oklch(80% 0.13 72)',
        morandi: '218, 158, 72',
        /* v0.12.1：底色去黄（owner 2026-09-15 反馈「视觉不舒服、不高级、有点脏」）。
           原因是**背景自己带色**：bgL 彩度 0.012 @ hue 80 是全套最高，而 hue 80 正是
           芥末黄区，97.5% 亮度下大面积铺开就成了「发黄的旧纸」。同为金橙的琥珀只有
           0.008 @ hue 74，干净得多 —— 差别不在色相在彩度。
           改法：底色系彩度压到 0.004~0.006（回到近中性），色相 80→72 避开黄绿；
           暖色全部集中到 accent 与 motion 上。高级感来自「底色干净、强调克制」，
           不是把主色摊到整个背景上。 */
        bgL: 'oklch(98% 0.004 72)', bgD: 'oklch(24.5% 0.008 70)',
        txL: 'oklch(24% 0.012 72)', txD: 'oklch(95% 0.005 72)',
        sfL: 'oklch(96.2% 0.005 72)', sfD: 'oklch(30.5% 0.01 70)',
        sf2L: 'oklch(93.4% 0.007 72)', sf2D: 'oklch(36.5% 0.012 70)',
        motionL: ['oklch(55% 0.145 72)', 'oklch(56% 0.15 50)', 'oklch(56% 0.13 32)'],
        motionD: ['oklch(80% 0.13 72)', 'oklch(80% 0.14 50)', 'oklch(80% 0.12 32)'],
    },
    /* v0.12.0：薰衣草 —— 灰调紫。hue 295 卡在 mist(240) 与 petal(350) 中间，
       跟两边都拉得开；彩度压到 0.10~0.11（比 petal 的 0.22 低一半），
       紫一旦上彩度就变霓虹，莫兰迪的紫必须是"蒙了一层灰的紫"。
       motion 三色取 265/295/325，是同一束紫光偏冷偏暖的两侧。 */
    lavender: {
        accentL: 'oklch(52% 0.11 295)', accentD: 'oklch(75% 0.11 295)',
        morandi: '164, 148, 190',
        bgL: 'oklch(97% 0.012 295)', bgD: 'oklch(26% 0.02 295)',
        txL: 'oklch(25% 0.02 295)', txD: 'oklch(96% 0.012 295)',
        sfL: 'oklch(95% 0.014 295)', sfD: 'oklch(32% 0.022 295)',
        sf2L: 'oklch(92.5% 0.016 295)', sf2D: 'oklch(38% 0.024 295)',
        motionL: ['oklch(52% 0.11 295)', 'oklch(52% 0.10 265)', 'oklch(53% 0.12 325)'],
        motionD: ['oklch(75% 0.11 295)', 'oklch(75% 0.11 265)', 'oklch(76% 0.12 325)'],
    },
    /* v0.22：草色 —— 嫩绿薄荷（owner 2026-11-03 点名要）。hue 160 落在 sage(115, 偏黄的竹青)
       与 ripple(195, 偏蓝的天青) 正中，三者色相各差 35~45°，并排不会读成同一个绿。
       「嫩」靠的是暗色档的高亮度低彩度（L 82% C 0.12），不是堆彩度 —— 薄荷一上 0.15
       就成了荧光绿。亮色 accent 必须压到 L 51% 才过 4.5:1，它在浅底上读作「松针」，
       嫩感交给 morandi 氛围与暗色档去表达（双轨制，见文件头）。
       底色彩度照落霞的教训压到 0.006 以内：绿底大面积铺开最容易显脏。 */
    mint: {
        accentL: 'oklch(51% 0.10 160)', accentD: 'oklch(82% 0.12 160)',
        morandi: '128, 196, 166',
        bgL: 'oklch(97.6% 0.006 160)', bgD: 'oklch(24% 0.012 165)',
        txL: 'oklch(24% 0.015 165)', txD: 'oklch(96% 0.008 160)',
        sfL: 'oklch(95.6% 0.008 160)', sfD: 'oklch(30% 0.015 165)',
        sf2L: 'oklch(92.8% 0.01 160)', sf2D: 'oklch(36% 0.018 165)',
        motionL: ['oklch(51% 0.10 160)', 'oklch(52% 0.10 135)', 'oklch(51% 0.09 185)'],
        motionD: ['oklch(82% 0.12 160)', 'oklch(84% 0.12 135)', 'oklch(80% 0.10 185)'],
    },
    /* v0.22：橙黄 —— 爱马仕橙那一档的饱和橘（owner 2026-11-03 点名要）。key / 英文名
       不用品牌名（商标），只取色。hue 47：cinnabar 25 / stone 29 偏红，amber 70 /
       aurora 72 偏金，47 是唯一空着的「正橙」。
       这是全套彩度最高的暖色（暗色 C 0.17），所以底色反而要最中性（0.005），
       橙只出现在 accent / motion 上 —— 落霞 v0.12.1 已经证明暖底会显旧、显脏。
       亮色 accent L 55% 过 4.5:1，读作焦糖橘；鲜亮的爱马仕橙在暗色档 accentD。 */
    tangerine: {
        accentL: 'oklch(55% 0.16 47)', accentD: 'oklch(73% 0.17 50)',
        morandi: '226, 128, 64',
        bgL: 'oklch(97.8% 0.005 60)', bgD: 'oklch(24% 0.01 50)',
        txL: 'oklch(24% 0.014 50)', txD: 'oklch(96% 0.006 60)',
        sfL: 'oklch(95.8% 0.006 60)', sfD: 'oklch(30% 0.012 50)',
        sf2L: 'oklch(93% 0.008 58)', sf2D: 'oklch(36% 0.015 50)',
        motionL: ['oklch(55% 0.16 47)', 'oklch(56% 0.15 30)', 'oklch(57% 0.13 65)'],
        motionD: ['oklch(73% 0.17 50)', 'oklch(74% 0.16 32)', 'oklch(78% 0.14 66)'],
    },
    /* 银红：银灰底配低彩度玫红（hue 320），与高彩度藕粉桃夭(350)拉开 30°。
       「银」靠低彩度（C 0.10）与偏灰的底色表达，不靠提亮 ——
       一提亮就变成另一种粉了。 */
    silverrose: {
        accentL: 'oklch(50% 0.10 320)', accentD: 'oklch(78% 0.10 320)',
        morandi: '168, 145, 170',
        bgL: 'oklch(97.5% 0.004 320)', bgD: 'oklch(23% 0.010 320)',
        txL: 'oklch(24% 0.012 320)', txD: 'oklch(96% 0.006 320)',
        sfL: 'oklch(95.3% 0.006 320)', sfD: 'oklch(30% 0.015 320)',
        sf2L: 'oklch(92% 0.008 320)', sf2D: 'oklch(36% 0.018 320)',
        motionL: ['oklch(50% 0.10 320)', 'oklch(51% 0.07 340)', 'oklch(50% 0.07 24)'],
        motionD: ['oklch(78% 0.10 320)', 'oklch(79% 0.08 340)', 'oklch(78% 0.08 24)'],
    },
    /* 粉霞：暖珊瑚粉(20)，与桃夭(350)、橙黄(47/50)均拉开约 30°。
       草色与橙黄按用户已有色值原样保留。 */
    /* 2026-11-04：色相 20 → 8。原来和朱砂(25)只差 5°，OKLab ΔE 0.026，并排几乎是同一个红；
       朱砂回到菜单后粉霞往胭脂/玫瑰方向让开（ΔE ≈0.05），和桃夭(350)仍差 18°。 */
    dawn: {
        accentL: 'oklch(51% 0.15 8)', accentD: 'oklch(78% 0.13 8)',
        morandi: '219, 147, 151',
        bgL: 'oklch(98% 0.006 8)', bgD: 'oklch(24% 0.012 8)',
        txL: 'oklch(24% 0.013 8)', txD: 'oklch(96% 0.007 8)',
        sfL: 'oklch(95.8% 0.009 8)', sfD: 'oklch(30% 0.017 8)',
        sf2L: 'oklch(93% 0.011 8)', sf2D: 'oklch(36% 0.021 8)',
        motionL: ['oklch(51% 0.15 8)', 'oklch(52% 0.12 8)', 'oklch(52% 0.11 50)'],
        motionD: ['oklch(78% 0.13 8)', 'oklch(79% 0.12 8)', 'oklch(79% 0.11 50)'],
    },
    /* v0.23：轻黄 —— 补上「黄」这一档（owner 2026-11-04：赤橙黄绿青蓝紫每系一种）。
       hue 98：离落霞(72)26°、草色(160)62°，是金与绿之间唯一空着的正黄。
       黄色的硬伤：亮色 accent 要过 4.5:1 只能压到 L 50%，浅底上读作秋香/芥末；
       鲜亮的鹅黄交给暗色档（L 86%）。底色彩度压到 0.006/0.008 —— 黄底一铺开最显旧。 */
    osmanthus: {
        accentL: 'oklch(50% 0.12 98)', accentD: 'oklch(86% 0.14 98)',
        morandi: '214, 186, 92',
        bgL: 'oklch(97.8% 0.006 95)', bgD: 'oklch(24% 0.008 95)',
        txL: 'oklch(24% 0.014 95)', txD: 'oklch(96% 0.008 95)',
        sfL: 'oklch(95.8% 0.008 95)', sfD: 'oklch(30% 0.012 95)',
        sf2L: 'oklch(93% 0.01 95)', sf2D: 'oklch(36% 0.015 95)',
        motionL: ['oklch(50% 0.12 98)', 'oklch(52% 0.11 80)', 'oklch(51% 0.10 120)'],
        motionD: ['oklch(86% 0.14 98)', 'oklch(84% 0.13 80)', 'oklch(84% 0.12 120)'],
    },
};
export const VARIANTS = Object.keys(PALETTE);
export const OTHER_VARIANTS = VARIANTS.filter(v => v !== 'mist');
export const VARIANT_LABELS = {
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
    mist: { zh: '黛蓝', en: 'Mist', glyph: '黛', poem: '山色有无中', poemEn: 'Hills half there, half gone' }, // hue 240 · 王维《汉江临泛》
    cinnabar: { zh: '朱砂', en: 'Cinnabar', glyph: '朱', poem: '日出江花红胜火', poemEn: 'Blooms redder than fire' }, // hue 25  · 白居易《忆江南》
    petal: { zh: '桃夭', en: 'Petal', glyph: '桃', poem: '灼灼其华', poemEn: 'Its blossoms ablaze' }, // hue 350 ·《诗经·周南·桃夭》
    ripple: { zh: '天青', en: 'Ripple', glyph: '天', poem: '雨过天青云破处', poemEn: 'After rain, sky breaks blue' }, // hue 195 · 宋徽宗品汝窑语
    sage: { zh: '竹青', en: 'Sage', glyph: '竹', poem: '绿竹猗猗', poemEn: 'Bamboo green, growing tall' }, // hue 115 ·《诗经·卫风·淇奥》
    stone: { zh: '赭石', en: 'Stone', glyph: '赭', poem: '秋山敛余照', poemEn: 'Hills gather the last light' }, // hue 29  · 王维《木兰柴》
    lapis: { zh: '青金', en: 'Lapis', glyph: '金', poem: '碧海青天夜夜心', poemEn: 'Sea, sky, a heart each night' }, // hue 258 · 李商隐《嫦娥》
    amber: { zh: '琥珀', en: 'Amber', glyph: '琥', poem: '玉碗盛来琥珀光', poemEn: 'A jade bowl of amber light' }, // hue 70  · 李白《客中行》
    aurora: { zh: '落霞', en: 'Afterglow', glyph: '霞', poem: '落霞与孤鹜齐飞', poemEn: 'Sunset and a lonely flight' }, // hue 72  · 王勃《滕王阁序》
    lavender: { zh: '青莲', en: 'Lavender', glyph: '莲', poem: '清水出芙蓉', poemEn: 'A lotus from clear water' }, // hue 295 · 李白《经乱离后天恩流夜郎》
    mint: { zh: '草色', en: 'Mint', glyph: '草', poem: '草色遥看近却无', poemEn: 'Green from afar, gone up close' }, // hue 160 · 韩愈《早春呈水部张十八员外》
    tangerine: { zh: '橙黄', en: 'Tangerine', glyph: '橙', poem: '最是橙黄橘绿时', poemEn: 'Best when oranges turn gold' }, // hue 47  · 苏轼《赠刘景文》
    silverrose: { zh: '银红', en: 'Silver Rose', glyph: '银', poem: '银烛秋光冷画屏', poemEn: 'Silver candle, autumn glow' }, // hue 320 · 杜牧《秋夕》
    dawn: { zh: '粉霞', en: 'Dawn', glyph: '晓', poem: '晓看红湿处', poemEn: 'At dawn, blossoms glow' }, // hue 8  · 杜甫《春夜喜雨》
    osmanthus: { zh: '轻黄', en: 'Osmanthus', glyph: '桂', poem: '暗淡轻黄体性柔', poemEn: 'Pale gold, gentle by nature' }, // hue 98 · 李清照《鹧鸪天·桂花》
};
/** oklch 混透明度的简写（在 oklch 空间里混合，色相/彩度不漂移） */
export const mix = (c, p) => `color-mix(in oklch, ${c}, transparent ${p}%)`;
