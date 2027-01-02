/**
 * 插件身份与版本 —— 最底层模块，不 import 任何东西。
 *
 * PLUGIN_ID 必须与 package.json 的 name 完全一致，否则 DSH 报
 * `loaded without registering`（`npm run check` 第 1 组会校验）。
 *
 * 浏览器端拿不到 package.json（DSH 只 serve roster 里的 client.js，
 * `/plugins/<id>/package.json` 返回空），所以版本号只能内置。
 */

export const STORAGE_KEY = 'dsh-bloom-variant'
export const STORAGE_MOTION_KEY = 'dsh-bloom-motion'
export const STORAGE_FROST_KEY = 'dsh-bloom-frost'
export const STORAGE_SEASON_KEY = 'dsh-bloom-season'
export const STORAGE_FESTIVAL_KEY = 'dsh-bloom-festival'
export const STORAGE_CLOCK_KEY = 'dsh-bloom-clock'
export const STORAGE_EDGE_GLOW_KEY = 'dsh-bloom-edge-glow'
export const STORAGE_MOTION_POWER_KEY = 'dsh-bloom-motion-power'
export const STORAGE_TEXT_TONE_KEY = 'dsh-bloom-text-tone'
export const STORAGE_UPDATE_CHECK_KEY = 'dsh-bloom-update-check'
export const STORAGE_BLUR_STRENGTH_KEY = 'dsh-bloom-blur-strength'

export const PLUGIN_ID = 'dsh-bloom-theme'
export const SHICHEN_CLOCK_ID = 'dsh-bloom-shichen-clock'

/** 当前装的版本 —— 由 release-please 在 release PR 里连同 package.json 一起 bump
 *  （靠行尾的 x-release-please-version 标记，见 release-please-config.json 的
 *  extra-files）。本地 dev 另有 scripts/sync-version.mjs 做兜底同步。勿手改。 */
export const PLUGIN_VERSION = '0.38.0' // x-release-please-version

/**
 * UI 上显示的版本 —— 本地预览构建带 `-preview` 后缀。
 *
 * 为什么要分开：本地用 `link:` 装的时候，版本号跟 npm 发布版一模一样（都是 0.30.7），
 * 菜单里写着「Bloom v0.30.7」，你分不出这是线上版还是本机正在改的预览版。
 * `BLOOM_PREVIEW=1 npm run build` 会让 bundle 注入这个标记（见 scripts/bundle.mjs）。
 *
 * ⚠️ 只用于显示。更新检查、version-sync 门禁、诊断数据必须继续用 PLUGIN_VERSION ——
 * 带后缀的版本号过不了 semver 比较，也对不上 package.json。
 */
declare const __BLOOM_PREVIEW__: string | undefined
export const PLUGIN_VERSION_LABEL =
  typeof __BLOOM_PREVIEW__ !== 'undefined' && __BLOOM_PREVIEW__
    ? `${PLUGIN_VERSION}-preview`
    : PLUGIN_VERSION
