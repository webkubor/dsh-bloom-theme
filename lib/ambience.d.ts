export type Scheme = 'dark' | 'light';
export declare const AMBIENCE_PRESETS: {
    readonly dark: readonly ['galaxy', 'matrix', 'fireworks', 'off', 'corner', 'diagonal'];
    readonly light: readonly ['stream', 'wash', 'clear', 'off'];
};
export declare const VISIBLE_AMBIENCE_PRESETS: {
    readonly dark: readonly ['galaxy', 'matrix', 'fireworks', 'off'];
    readonly light: readonly ['stream', 'wash', 'clear', 'off'];
};
export type AmbiencePreset<S extends Scheme = Scheme> = typeof AMBIENCE_PRESETS[S][number];
export declare const AMBIENCE_ATTRS: Record<Scheme, string>;
export declare function readAmbience(scheme: Scheme): AmbiencePreset;
export declare function writeAmbience(scheme: Scheme, preset: string): boolean;
export declare function initAmbience(): void;
export declare function clearAmbience(): void;
export declare function ambienceChoiceButtons(scheme: Scheme, btnCls: string, labelCls: string): string;
export declare function syncAmbienceChoiceButtons(root?: ParentNode): void;
