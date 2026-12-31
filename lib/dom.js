/**
 * DOM 工具层：样式注入、变体读写、宿主查找、<think> 标签收拾。
 *
 * injectCSS 用 data-plugin-css 属性做幂等标记 —— DSH 的 cordis materialize
 * 可能多次调用 apply，重复注入会让同一份 CSS 叠好几份。
 */
import { PLUGIN_ID, STORAGE_BLUR_STRENGTH_KEY, STORAGE_EDGE_GLOW_KEY, STORAGE_FONT_SCALE_KEY, STORAGE_FROST_KEY, STORAGE_KEY, STORAGE_LINE_HEIGHT_KEY, STORAGE_MOTION_KEY, STORAGE_MOTION_POWER_KEY, STORAGE_TEXT_TONE_KEY, STORAGE_UPDATE_CHECK_KEY, } from './meta.js';
import { VARIANTS } from './palette.js';
let motionChoice;
let batteryUnplugged = false;
function readBoolStorage(key, defaultOn = true) {
    try {
        const saved = window.localStorage.getItem(key);
        return defaultOn ? saved !== 'off' : saved === 'on';
    }
    catch {
        return defaultOn;
    }
}
function writeBoolStorage(key, enabled, defaultOn = true) {
    try {
        if (defaultOn ? enabled : !enabled)
            window.localStorage.removeItem(key);
        else
            window.localStorage.setItem(key, defaultOn ? 'off' : 'on');
    }
    catch { /* ignore private mode */ }
}
export const DEFAULT_BLUR_STRENGTH = 22;
export function readFontScale() {
    try {
        const v = window.localStorage.getItem(STORAGE_FONT_SCALE_KEY);
        return v === 'compact' || v === 'large' ? v : 'default';
    }
    catch {
        return 'default';
    }
}
export function applyFontScale(mode) {
    if (mode === 'default')
        document.body?.removeAttribute('data-bloom-font-scale');
    else
        document.body?.setAttribute('data-bloom-font-scale', mode);
    try {
        if (mode === 'default')
            window.localStorage.removeItem(STORAGE_FONT_SCALE_KEY);
        else
            window.localStorage.setItem(STORAGE_FONT_SCALE_KEY, mode);
    }
    catch { /* ignore private mode */ }
}
export function readLineHeight() {
    try {
        const v = window.localStorage.getItem(STORAGE_LINE_HEIGHT_KEY);
        return v === 'compact' || v === 'relaxed' ? v : 'default';
    }
    catch {
        return 'default';
    }
}
export function applyLineHeight(mode) {
    if (mode === 'default')
        document.body?.removeAttribute('data-bloom-line-height');
    else
        document.body?.setAttribute('data-bloom-line-height', mode);
    try {
        if (mode === 'default')
            window.localStorage.removeItem(STORAGE_LINE_HEIGHT_KEY);
        else
            window.localStorage.setItem(STORAGE_LINE_HEIGHT_KEY, mode);
    }
    catch { /* ignore private mode */ }
}
export function readBlurStrength() {
    try {
        const raw = Number(window.localStorage.getItem(STORAGE_BLUR_STRENGTH_KEY));
        if (Number.isFinite(raw) && raw >= 8 && raw <= 36)
            return Math.round(raw);
    }
    catch { /* ignore private mode */ }
    return DEFAULT_BLUR_STRENGTH;
}
export function applyBlurStrength(px) {
    const clamped = Math.max(8, Math.min(36, Math.round(px)));
    if (clamped === DEFAULT_BLUR_STRENGTH)
        document.body?.style.removeProperty('--bloom-glass-blur');
    else
        document.body?.style.setProperty('--bloom-glass-blur', `${clamped}px`);
    try {
        if (clamped === DEFAULT_BLUR_STRENGTH)
            window.localStorage.removeItem(STORAGE_BLUR_STRENGTH_KEY);
        else
            window.localStorage.setItem(STORAGE_BLUR_STRENGTH_KEY, String(clamped));
    }
    catch { /* ignore private mode */ }
}
export function readMotionPower() {
    try {
        return window.localStorage.getItem(STORAGE_MOTION_POWER_KEY) === 'plugged' ? 'plugged' : 'always';
    }
    catch {
        return 'always';
    }
}
export function syncEffectiveMotion() {
    const manualOn = readMotion();
    const powerBlocked = readMotionPower() === 'plugged' && batteryUnplugged;
    if (manualOn && !powerBlocked)
        document.body?.removeAttribute('data-bloom-motion');
    else
        document.body?.setAttribute('data-bloom-motion', 'off');
}
export function applyMotionPower(mode) {
    try {
        if (mode === 'always')
            window.localStorage.removeItem(STORAGE_MOTION_POWER_KEY);
        else
            window.localStorage.setItem(STORAGE_MOTION_POWER_KEY, 'plugged');
    }
    catch { /* ignore private mode */ }
    syncEffectiveMotion();
}
export function initBatteryMotionGuard() {
    const nav = typeof navigator !== 'undefined' ? navigator : null;
    if (!nav || typeof nav.getBattery !== 'function')
        return () => { };
    let disposed = false;
    let batteryRef = null;
    const onChargingChange = () => {
        if (disposed || !batteryRef)
            return;
        batteryUnplugged = batteryRef.charging === false;
        syncEffectiveMotion();
    };
    Promise.resolve(nav.getBattery()).then((bat) => {
        if (disposed || !bat)
            return;
        batteryRef = bat;
        batteryUnplugged = bat.charging === false;
        syncEffectiveMotion();
        bat.addEventListener?.('chargingchange', onChargingChange);
    }).catch(() => { });
    return () => {
        disposed = true;
        batteryRef?.removeEventListener?.('chargingchange', onChargingChange);
        batteryUnplugged = false;
    };
}
export function readFrostEnabled() {
    return readBoolStorage(STORAGE_FROST_KEY, true);
}
export function applyFrostEnabled(enabled) {
    if (enabled)
        document.body?.removeAttribute('data-bloom-frost');
    else
        document.body?.setAttribute('data-bloom-frost', 'off');
    writeBoolStorage(STORAGE_FROST_KEY, enabled, true);
}
export function readEdgeGlowEnabled() {
    return readBoolStorage(STORAGE_EDGE_GLOW_KEY, true);
}
export function applyEdgeGlowEnabled(enabled) {
    if (enabled)
        document.body?.removeAttribute('data-bloom-edge-glow');
    else {
        document.body?.setAttribute('data-bloom-edge-glow', 'off');
        document.body?.removeAttribute('data-bloom-typing');
    }
    writeBoolStorage(STORAGE_EDGE_GLOW_KEY, enabled, true);
}
export function readTextTone() {
    try {
        return window.localStorage.getItem(STORAGE_TEXT_TONE_KEY) === 'soft' ? 'soft' : 'default';
    }
    catch {
        return 'default';
    }
}
export function applyTextTone(tone) {
    if (tone === 'soft')
        document.body?.setAttribute('data-bloom-text-tone', 'soft');
    else
        document.body?.removeAttribute('data-bloom-text-tone');
    try {
        if (tone === 'default')
            window.localStorage.removeItem(STORAGE_TEXT_TONE_KEY);
        else
            window.localStorage.setItem(STORAGE_TEXT_TONE_KEY, 'soft');
    }
    catch { /* ignore private mode */ }
}
export function readUpdateCheckEnabled() {
    return readBoolStorage(STORAGE_UPDATE_CHECK_KEY, true);
}
export function applyUpdateCheckEnabled(enabled) {
    writeBoolStorage(STORAGE_UPDATE_CHECK_KEY, enabled, true);
    if (!enabled)
        document.getElementById('dsh-bloom-update-banner')?.remove();
}
export function readMotion() {
    let saved = null;
    let readable = true;
    try {
        saved = window.localStorage.getItem(STORAGE_MOTION_KEY);
    }
    catch {
        readable = false;
    }
    // A failed write must not restore the unchanged old value when settings rebuild.
    if (motionChoice?.pending && (!readable || motionChoice.baseline === saved))
        return motionChoice.enabled;
    if (!readable)
        return motionChoice?.enabled ?? true;
    const enabled = saved !== 'off';
    motionChoice = { enabled, pending: false, baseline: undefined };
    return enabled;
}
export function applyMotion(enabled) {
    let baseline;
    try {
        baseline = window.localStorage.getItem(STORAGE_MOTION_KEY);
    }
    catch { /* read may be blocked */ }
    try {
        if (enabled)
            window.localStorage.removeItem(STORAGE_MOTION_KEY);
        else
            window.localStorage.setItem(STORAGE_MOTION_KEY, 'off');
        motionChoice = { enabled, pending: false, baseline: undefined };
    }
    catch {
        motionChoice = { enabled, pending: true, baseline };
    }
    if (enabled && !(readMotionPower() === 'plugged' && batteryUnplugged)) {
        document.body?.removeAttribute('data-bloom-motion');
    }
    else {
        document.body?.setAttribute('data-bloom-motion', 'off');
    }
}
export function isMotionAllowed() {
    if (!readMotion())
        return false;
    if (readMotionPower() === 'plugged' && batteryUnplugged)
        return false;
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches)
            return false;
    }
    return true;
}
/**
 * 收拾裸露的 <think> 标签。
 *
 * ⚠️ 这是 workaround，不是根治。根因在 LLM 适配层：某些模型（如 MiniMax-M3）把思考
 * 内容内联在 content 里输出 <think>…</think>，而 DSH 的推理解析没识别它，于是整段
 * 当普通 markdown 渲染，标签就露在正文里。正解是在 provider 适配层解析成 reasoning
 * 字段，交给 DSH 原生的 ReasoningRow 渲染。
 *
 * 之所以敢在主题层做：实测这些标签**各自独占一个段落元素**（56/56，无一混在正文中），
 * 所以只标记、不改任何文本内容 —— 隐藏它们不会丢字。
 * 只加 data-* 属性，不动 DOM 结构，React 重渲染最多是属性丢失，observer 会补回来。
 */
export const THINK_OPEN = '<think>';
export const THINK_CLOSE = '</think>';
function markThinkNode(node) {
    const text = (node.nodeValue || '').trim();
    if (text !== THINK_OPEN && text !== THINK_CLOSE)
        return;
    const el = node.parentElement;
    if (!el)
        return;
    el.dataset.bloomThink = text === THINK_OPEN ? 'open' : 'close';
    return el;
}
function markThinkSiblings(tag) {
    let open = tag;
    if (tag.dataset.bloomThink === 'close') {
        open = tag.previousElementSibling;
        while (open && !open.hasAttribute('data-bloom-think'))
            open = open.previousElementSibling;
    }
    if (!(open instanceof HTMLElement) || open.dataset.bloomThink !== 'open')
        return;
    for (let sib = open.nextElementSibling; sib; sib = sib.nextElementSibling) {
        if (sib.hasAttribute('data-bloom-think'))
            break;
        sib.dataset.bloomThinkBody = 'true';
    }
}
export function markThinkTags(root = document.body) {
    const tags = [];
    const collect = (node) => { const tag = markThinkNode(node); if (tag)
        tags.push(tag); };
    if (root.nodeType === Node.TEXT_NODE)
        collect(root);
    else {
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode()))
            collect(node);
    }
    tags.forEach(markThinkSiblings);
    // A streamed paragraph can arrive after its opening tag was already processed.
    const el = root instanceof HTMLElement ? root : root.parentElement;
    const previous = el?.previousElementSibling;
    if (el && !el.hasAttribute('data-bloom-think') &&
        (previous?.getAttribute('data-bloom-think') === 'open' || previous?.hasAttribute('data-bloom-think-body'))) {
        el.dataset.bloomThinkBody = 'true';
    }
}
export function watchThinkTags() {
    if (window.__dshBloomThinkObserver__)
        return;
    let timer;
    let disposed = false;
    const pending = new Set();
    const flush = () => {
        timer = undefined;
        if (disposed)
            return;
        for (const node of pending) {
            if (!node.isConnected)
                continue;
            let parent = node.parentNode;
            while (parent && !pending.has(parent))
                parent = parent.parentNode;
            if (!parent)
                markThinkTags(node);
        }
        pending.clear();
        markLiveTurn();
    };
    const schedule = (records) => {
        if (disposed)
            return;
        for (const record of records) {
            if (record.type === 'characterData')
                pending.add(record.target);
            else
                record.addedNodes.forEach(node => pending.add(node));
        }
        // Keep streaming work bounded to changed subtrees; never rescan the history.
        if (timer === undefined)
            timer = setTimeout(flush, 300);
    };
    const obs = new MutationObserver(schedule);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.__dshBloomThinkObserver__ = obs;
    window.__dshBloomThinkOff__ = () => {
        disposed = true;
        obs.disconnect();
        pending.clear();
        if (timer !== undefined)
            clearTimeout(timer);
        if (liveTurnTimer !== undefined)
            clearTimeout(liveTurnTimer);
        liveTurnTimer = undefined;
        lastRowText = new WeakMap();
        window.__dshBloomThinkObserver__ = undefined;
        window.__dshBloomThinkOff__ = undefined;
    };
    markThinkTags();
    markLiveTurn();
}
/**
 * 标出「正在跑」的那一行轮次状态 —— "深度求索中，用时 1分30秒"。
 *
 * ## 为什么需要 JS 标
 *
 * 这行字现在由 DSH 渲染成 `<button data-turn-process>` 里的一个 label，
 * **跑完和跑着是同一个元素**：跑完是 "用时 7分11秒"，跑着是 "深度求索中，用时
 * 1分30秒"，两者在 DOM 上只差文本内容，没有状态属性可挂。
 * （实测三种状态：跑完折叠 `data-open`+disabled、跑完展开 `aria-expanded`、
 * 正在跑 `data-open`+disabled —— disabled / data-open 都不能当「在跑」的判据。）
 *
 * 唯一稳定的信号是**文本在变**：计时每 ~1s 跳一次，跑完就不动了。
 * 所以：同一个 row 的文本相比上一次扫描变了 → 标上；2.5s 内没等到下一次变化
 * → 摘掉。切会话时新 row 第一次被看到不算「变过」（WeakMap 里没有旧值），
 * 所以切过去不会先闪一下再停。
 *
 * ## 为什么复用 watchThinkTags 的 observer
 *
 * 两者要的都是「DOM 变了就重扫一遍」，而计时文本本身就是 characterData 变更，
 * 已经在那个 observer 的射程里。再挂一个 observer 只是把同样的事做两遍。
 * 代价是函数名比做的事多一点 —— 已在调用处注明。
 */
const LIVE_TURN_ATTR = 'data-bloom-live-turn';
let lastRowText = new WeakMap();
let liveTurnTimer;
export function markLiveTurn() {
    const rows = document.querySelectorAll('[data-turn-process]');
    if (!rows.length)
        return;
    // DOM 顺序就是时间顺序，最后一个 = 当前这一轮
    const row = rows[rows.length - 1];
    const label = row.querySelector('[class*="_label"]') || row;
    const text = (label.textContent || '').trim();
    if (!text)
        return;
    const prev = lastRowText.get(row);
    lastRowText.set(row, text);
    if (prev === undefined || text === prev)
        return; // 初次见到 / 没变 → 不算在跑
    row.setAttribute(LIVE_TURN_ATTR, '');
    if (liveTurnTimer)
        clearTimeout(liveTurnTimer);
    liveTurnTimer = setTimeout(() => {
        if (lastRowText.get(row) === text)
            row.removeAttribute(LIVE_TURN_ATTR);
    }, 2500);
}
export function isLiveTurnActive(doc = document) {
    return Boolean(doc.querySelector(`[${LIVE_TURN_ATTR}]`));
}
/* v0.5.0：氛围层（壁纸 / 玻璃开关 / 主题包）整体移除，玻璃改为默认常开。 */
export function readVariant() {
    try {
        const v = window.localStorage.getItem(STORAGE_KEY);
        return VARIANTS.includes(v) ? v : 'mist';
    }
    catch {
        return 'mist';
    }
}
export function injectCSS(css, idSuffix) {
    const tagId = PLUGIN_ID + '/' + idSuffix;
    if (document.querySelector('style[data-plugin-css="' + tagId + '"]'))
        return;
    const tag = document.createElement('style');
    tag.dataset.plugin = PLUGIN_ID;
    tag.dataset.pluginCss = tagId;
    tag.textContent = css;
    document.head.appendChild(tag);
}
