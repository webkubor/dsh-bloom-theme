/**
 * Ambience dimension: background light and particles, chosen separately per colour scheme.
 *
 * Dark schemes use starlight presets; light schemes use themed glass presets.
 * Both choices are persisted and written to <body> at once; CSS selects the one
 * matching the host's current scheme, so this module never observes theme changes.
 * See [LES-12] in docs/lessons.md.
 */
import { STORAGE_KEY } from './meta.js';
import { tr } from './lang.js';
export const AMBIENCE_PRESETS = {
    dark: ['galaxy', 'matrix', 'fireworks', 'off', 'corner', 'diagonal'],
    light: ['stream', 'wash', 'clear', 'off'],
};
export const VISIBLE_AMBIENCE_PRESETS = {
    dark: ['galaxy', 'matrix', 'fireworks', 'off'],
    light: ['stream', 'wash', 'clear', 'off'],
};
const DEFAULTS = { dark: 'galaxy', light: 'stream' };
const SCHEMES = ['dark', 'light'];
const memory = {};
export const AMBIENCE_ATTRS = {
    dark: 'data-bloom-ambience-dark',
    light: 'data-bloom-ambience-light',
};
const storageKey = (scheme) => `${STORAGE_KEY}-ambience-${scheme}`;
function isPreset(scheme, value) {
    return value !== null && AMBIENCE_PRESETS[scheme].includes(value);
}
export function readAmbience(scheme) {
    let saved = null;
    let readable = true;
    try {
        saved = localStorage.getItem(storageKey(scheme));
    }
    catch {
        readable = false;
    }
    const cached = memory[scheme];
    // A rejected write must not be overwritten by the unchanged old stored value.
    if (cached?.pending && cached.baseline !== undefined && cached.baseline === saved)
        return cached.value;
    // While reads are denied, a session choice (however it was recorded) stays visible.
    if (!readable && cached?.value)
        return cached.value;
    const value = (isPreset(scheme, saved) ? saved : DEFAULTS[scheme]);
    memory[scheme] = { value, pending: false, baseline: undefined };
    return value;
}
function apply(scheme, preset) {
    document.body?.setAttribute(AMBIENCE_ATTRS[scheme], preset);
}
export function writeAmbience(scheme, preset) {
    if (!isPreset(scheme, preset))
        return false;
    let baseline;
    try {
        baseline = localStorage.getItem(storageKey(scheme));
    }
    catch { /* private mode */ }
    try {
        localStorage.setItem(storageKey(scheme), preset);
        memory[scheme] = { value: preset, pending: false, baseline: undefined };
    }
    catch {
        memory[scheme] = { value: preset, pending: true, baseline };
    }
    apply(scheme, preset);
    return true;
}
export function initAmbience() {
    for (const scheme of SCHEMES)
        apply(scheme, readAmbience(scheme));
}
export function clearAmbience() {
    for (const scheme of SCHEMES)
        document.body?.removeAttribute(AMBIENCE_ATTRS[scheme]);
}
const AMBIENCE_LABELS = {
    dark: [['galaxy', '星空'], ['matrix', '代码'], ['fireworks', '烟花'], ['off', '关']],
    light: [['stream', '流光'], ['wash', '水彩'], ['clear', '纯净'], ['off', '关']],
};
export function ambienceChoiceButtons(scheme, btnCls, labelCls) {
    const cur = readAmbience(scheme);
    return AMBIENCE_LABELS[scheme].map(([id, zh]) => {
        const on = cur === id;
        const label = tr(zh);
        return `<button type="button" class="${btnCls}" data-ambience-scheme="${scheme}" data-ambience="${id}" role="radio" aria-checked="${on}" data-active="${on}" title="${label}"><span class="${labelCls}">${label}</span></button>`;
    }).join('');
}
export function syncAmbienceChoiceButtons(root = document) {
    for (const scheme of SCHEMES) {
        const cur = readAmbience(scheme);
        for (const btn of Array.from(root.querySelectorAll(`[data-ambience-scheme="${scheme}"][data-ambience]`))) {
            const on = btn.dataset.ambience === cur;
            btn.dataset.active = String(on);
            btn.setAttribute('aria-checked', String(on));
        }
    }
}
