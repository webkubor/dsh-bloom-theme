/**
 * 抛物线液态玻璃深浅切换引擎（Parabolic Liquid-Glass Theme Sweep）。
 *
 * 核心物理与光学分层：
 *   1. 两段式时间轴：
 *      - Gather（0..420ms）：右上角轻吸蓄力（progress 0 → 0.08 慢速探头，页面向起点微聚拢，
 *        液态玻璃波脊渐亮，远处微暗 8% 营造景深张力）；
 *      - Run（420..1680ms）：由慢到快释放（cubic-bezier(0.28, 0, 0.16, 1)），波脊沿抛物线
 *        从右上角舒展扫向左下角，聚拢形变在 240ms 内弹性回平。
 *   2. 抛物线羽化遮罩（96 列 Canvas 2D Hermite S 曲线 PNG）：
 *      - 作用在 `::view-transition-old(root)`（z-index: 2），硬件双线性插值拉伸至全屏宽度，
 *        零色带、零全屏发灰，与波脊像素级同频剥离旧主题、露出底层新主题（z-index: 1）。
 *   3. WebGL1 液态玻璃波脊（`dsh-bloom-sweep-band`，z-index: 2147483646）：
 *      - 沿同一条抛物线计算波脊法线、Fresnel 边缘折射与高光（pow 80），
 *      - 切深色采用玫瑰紫珀余弦色盘，切浅色采用天青蓝晶余弦色盘（无白光污染）；
 *      - WebGL 不可用时自动无感退化为纯抛物线羽化遮罩过渡。
 */
export interface SweepOrigin {
    x: number;
    y: number;
}
export declare function disposeThemeSweep(): void;
export declare function runLiquidThemeSweep(applyChange: () => void, targetDark: boolean, origin?: SweepOrigin): void;
