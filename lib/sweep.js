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
import { isMotionAllowed } from './dom.js';
const PALETTES = {
    dark: {
        a: [0.6845, 0.4668, 0.5485],
        b: [0.3523, 0.3275, 0.4449],
        c: [0.5, 0.5, 0.5],
        d: [0.8777, 0.2144, 0.525],
    },
    light: {
        a: [0.2145, 0.5587, 0.8347],
        b: [0.258, 0.2285, 0.173],
        c: [0.5, 0.5, 0.5],
        d: [0.3511, 0.9302, 0.6401],
    },
};
const TIGHT = 28;
const CURVE = 0.14;
const SOFT = 1.2;
const PEEK = 0.08;
const DUSK = 0.08;
const ALPHA = 1.08;
const BRIGHTNESS = 1.15;
const SWELL = 0.16;
const GATHER_MS = 420;
const RUN_MS = 1280;
const RELEASE_MS = 240;
const VERT_SRC = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;
const FRAG_SRC = `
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
let sharedBand;
function getBandGL(doc) {
    if (sharedBand !== undefined)
        return sharedBand;
    sharedBand = null;
    try {
        const canvas = doc.createElement('canvas');
        const gl = canvas.getContext('webgl', {
            alpha: true,
            antialias: false,
            premultipliedAlpha: true,
            depth: false,
            stencil: false,
        });
        if (!gl)
            return null;
        const compile = (type, src) => {
            const sh = gl.createShader(type);
            if (!sh)
                return null;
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
        if (!vs || !fs || !prog)
            return null;
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
            return null;
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aLoc = gl.getAttribLocation(prog, 'a');
        gl.enableVertexAttribArray(aLoc);
        gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
        const names = [
            'uRes', 'uTime', 'uProgress', 'uAlpha', 'uTight', 'uTravel', 'uOrigin',
            'uHue', 'uBrightness', 'uSwell', 'uCurve', 'uCenter', 'uDusk',
            'uPalA', 'uPalB', 'uPalC', 'uPalD',
        ];
        const locs = {};
        for (const n of names)
            locs[n] = gl.getUniformLocation(prog, n);
        canvas.setAttribute('aria-hidden', 'true');
        canvas.setAttribute('data-bloom-sweep-band', '');
        canvas.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0';
        canvas.addEventListener('webglcontextlost', () => {
            canvas.remove();
            sharedBand = undefined;
        });
        sharedBand = {
            canvas,
            gl,
            locs,
            born: performance.now(),
            hue: 0.08,
        };
        return sharedBand;
    }
    catch {
        return null;
    }
}
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const hermite = (t) => t * t * (3 - 2 * t);
/**
 * 解析三阶贝塞尔 y(x)，保证释放阶段由慢到快连续可导、无速度折点。
 */
function cubicBezier(x1, y1, x2, y2, x) {
    if (x <= 0)
        return 0;
    if (x >= 1)
        return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
        const inv = 1 - t;
        const bx = 3 * inv * inv * t * x1 + 3 * inv * t * t * x2 + t * t * t - x;
        const dbx = 3 * inv * inv * x1 + 6 * inv * t * (x2 - x1) + 3 * t * t * (1 - x2);
        if (Math.abs(dbx) < 1e-6)
            break;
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
        const c = doc.createElement('canvas');
        c.width = 96;
        c.height = rows;
        const ctx = c.getContext('2d');
        if (!ctx)
            return null;
        const img = ctx.createImageData(96, rows);
        const data = img.data;
        for (let col = 0; col < 96; col++) {
            const l = clamp(((col + 0.5) / 96 - center) / 0.5, -1, 1);
            const d = crest - lag * l * l;
            for (let row = 0; row < rows; row++) {
                const v = clamp(((row + 0.5) * 4 - d + zone) / (2 * zone), 0, 1);
                data[(row * 96 + col) * 4 + 3] = Math.round(255 * hermite(v));
            }
        }
        ctx.putImageData(img, 0, 0);
        return { url: c.toDataURL('image/png'), length, crest };
    }
    catch {
        return null;
    }
}
let activeCleanup = null;
export function disposeThemeSweep() {
    activeCleanup?.();
    if (sharedBand) {
        try {
            sharedBand.canvas.remove();
        }
        catch { }
        sharedBand = undefined;
    }
}
export function runLiquidThemeSweep(applyChange, targetDark, origin) {
    activeCleanup?.();
    const doc = typeof document !== 'undefined' ? document : null;
    const startVT = doc?.startViewTransition;
    if (!origin || !doc || typeof startVT !== 'function' || !isMotionAllowed()) {
        applyChange();
        return;
    }
    const root = doc.documentElement;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    // 以右上侧（切换入口所在列）为抛物线领航顶点，使波脊自然从右上角流向左下角
    const ox = clamp(origin.x, vw * 0.68, vw * 0.96);
    const oy = clamp(origin.y, 0, vh * 0.35);
    const center = clamp(ox / vw, 0.72, 0.94);
    const linger = Math.max(0.2, Math.sqrt(4.6 / TIGHT));
    const travelStart = -0.2;
    const travelEnd = 1 + linger + CURVE;
    const zone = (SOFT * 0.5 * vh) / Math.sqrt(TIGHT);
    const lag = CURVE * vh;
    const mask = buildParabolicMask(doc, zone, vh, lag, center);
    const band = getBandGL(doc);
    const dir = targetDark ? 'to-dark' : 'to-light';
    root.setAttribute('data-bloom-sweep', dir);
    root.style.setProperty('--dsh-sweep-ox', `${ox.toFixed(0)}px`);
    root.style.setProperty('--dsh-sweep-oy', `${oy.toFixed(0)}px`);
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
        if (finished)
            return;
        finished = true;
        if (rafId)
            cancelAnimationFrame(rafId);
        try {
            maskAnim?.cancel();
        }
        catch { }
        try {
            pullAnim?.cancel();
        }
        catch { }
        try {
            transition?.skipTransition?.();
        }
        catch { }
        root.removeAttribute('data-bloom-sweep');
        root.style.removeProperty('--dsh-sweep-ox');
        root.style.removeProperty('--dsh-sweep-oy');
        if (band) {
            try {
                band.gl.clearColor(0, 0, 0, 0);
                band.gl.clear(band.gl.COLOR_BUFFER_BIT);
                band.canvas.remove();
            }
            catch { }
        }
        if (activeCleanup === cleanup)
            activeCleanup = null;
    };
    activeCleanup = cleanup;
    try {
        transition = startVT.call(doc, () => {
            applyChange();
        });
    }
    catch {
        cleanup();
        applyChange();
        return;
    }
    Promise.resolve(transition?.finished).catch(() => { }).finally(cleanup);
    transition?.ready?.then(() => {
        if (finished)
            return;
        try {
            if (mask) {
                const posAt = (p) => `0px ${((travelStart + (travelEnd - travelStart) * p) * vh - mask.crest).toFixed(1)}px`;
                const sizeStr = `${vw}px ${mask.length}px`;
                const imgStr = `url("${mask.url}")`;
                maskAnim = root.animate({
                    webkitMaskImage: [imgStr, imgStr],
                    maskImage: [imgStr, imgStr],
                    webkitMaskSize: [sizeStr, sizeStr],
                    maskSize: [sizeStr, sizeStr],
                    webkitMaskRepeat: ['no-repeat', 'no-repeat'],
                    maskRepeat: ['no-repeat', 'no-repeat'],
                    webkitMaskPosition: [posAt(0), posAt(1)],
                    maskPosition: [posAt(0), posAt(1)],
                }, { duration: 1000, fill: 'both', easing: 'linear', pseudoElement: '::view-transition-old(root)' });
                maskAnim.pause();
                maskAnim.currentTime = 0;
            }
            // 以左下角 (0% 100%) 为锚点轻幅放大 1 → 1.009：全屏像素向右上角平滑吸附且四边零露底缝隙
            pullAnim = root.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(1.009)' },
            ], { duration: 1000, fill: 'both', easing: 'linear', pseudoElement: '::view-transition-group(root)' });
            pullAnim.pause();
            pullAnim.currentTime = 0;
        }
        catch {
            // 某些环境不支持伪元素 WAAPI 时安全降级
        }
        const t0 = performance.now();
        const tick = (now) => {
            if (finished)
                return;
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
            }
            else {
                const s = elapsed - GATHER_MS;
                const c = clamp(s / RUN_MS);
                const release = Math.pow(Math.max(0, 1 - s / RELEASE_MS), 2);
                gather = release;
                // 由慢到快加速释放，中后段舒展掠过底边
                const eased = cubicBezier(0.26, 0.02, 0.16, 1, c);
                progress = PEEK + (1 - PEEK) * eased;
                strength = Math.pow(1 - c, 1.15);
                if (c >= 1) {
                    cleanup();
                    return;
                }
            }
            if (maskAnim)
                maskAnim.currentTime = clamp(progress) * 1000;
            if (pullAnim)
                pullAnim.currentTime = clamp(gather) * 1000;
            if (band) {
                const { gl, locs, born } = band;
                gl.uniform1f(locs.uTime, (now - born) / 1000);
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
