import { createRequire } from 'node:module';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';
/**
 * dsh-bloom-theme —— node 半侧（cordis plugin）。
 *
 * 本半侧不做任何业务，只提供一个空 apply 让 DSH 的 cordis-plugin-loader
 * 认得这个包。真正的主题逻辑全在浏览器半侧（见 src/client.ts），
 * 经 package.json 的 exports["./client"] 由 dsh.client roster 加载。
 *
 * dsh 自己 `@deepseek-ai/dsh-client-ui-trajectory` 这类零业务插件用的就是
 * named export 形式：
 *   function apply() {}
 *   export { apply }
 *
 * ── 为什么这里空了 ──
 * v0.5.0~0.7.0 曾在这里注册 `/bloom stats`（读本地 git 出代码统计卡）。
 * 2026-08-24 移除：那块功能的浏览器端展示从来没真正工作过 —— 顶栏卡片想读
 * `/bloom-stats.json`，而**没有任何代码提供过这个端点**（实测 404），于是永远
 * fallback 到硬编码的 STATS_SAMPLE，任何用户看到的都是本仓库的示例数字
 * （3864 行 / 45 文件 / 47 提交，项目名固定 dsh-bloom-theme）。
 *
 * 根本矛盾是浏览器端拿不到本地 git 数据，而主题不引入 client↔node 实时桥。
 * 与其留一个假数据的「统计」，不如删干净 —— 本仓库的定位是配色 + 质感 +
 * 切换器（见 README「一句话」与 CONTRIBUTING「范围边界」）。
 * `npm run check` 的 /bloom 子命令白名单现已收紧为空，防止再长回来。
 */
const name = 'bloom';
/** 切换器读 DSH 版本用的只读端点。 */
const DSH_VERSION_PATH = '/api/bloom/dsh-version';
/** 开始窗口本地统计只读端点（仅返回脱敏计数与 Token 汇总）。 */
const HOME_STATS_PATH = '/api/bloom/home-stats';
let statsCache = null;
function readMtimeMs(filePath) {
    try {
        return existsSync(filePath) ? statSync(filePath).mtimeMs : 0;
    }
    catch {
        return 0;
    }
}
function buildHomeStatsJson() {
    const dshHome = process.env.DSH_HOME || join(homedir(), '.dsh');
    const projPath = join(dshHome, 'storages/session_projcache.json');
    const usagePath = join(dshHome, 'storages/dsh_llm_hub_usage.json');
    const projMtime = readMtimeMs(projPath);
    const usageMtime = readMtimeMs(usagePath);
    if (statsCache && statsCache.projMtime === projMtime && statsCache.usageMtime === usageMtime) {
        return statsCache.json;
    }
    const sessions = [];
    const projectsSet = new Set();
    const num = (v) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : 0);
    if (projMtime > 0) {
        try {
            const raw = JSON.parse(readFileSync(projPath, 'utf8'));
            const table = raw?.tables?.sessions;
            if (table && typeof table === 'object') {
                for (const entry of Object.values(table)) {
                    const rows = entry?.rows ?? {};
                    const meta = rows.sessionListMetadata?.val ?? {};
                    const stats = rows.sessionStats?.val ?? {};
                    const tok = rows.tokenUsage?.val?.totals ?? {};
                    const sub = rows.subagent?.val;
                    const createdAt = num(entry?.identity?.createdAt);
                    const lastAt = num(meta?.lastPromptAt) || createdAt;
                    if (lastAt <= 0)
                        continue;
                    const cwd = typeof entry?.identity?.cwd === 'string' ? entry.identity.cwd : '';
                    const project = cwd ? (basename(cwd) || 'root') : 'default';
                    projectsSet.add(project);
                    sessions.push({
                        at: lastAt,
                        project,
                        blank: meta?.blank === true || (num(stats?.turns) === 0 && num(stats?.steps) === 0),
                        subagent: Boolean(sub && typeof sub === 'object' && Object.keys(sub).length > 0),
                        turns: num(stats?.turns),
                        steps: num(stats?.steps),
                        inTok: num(tok?.uncachedInputTokens),
                        outTok: num(tok?.outputTokens),
                        cacheRead: num(tok?.cacheReadTokens),
                        cacheWrite: num(tok?.cacheWriteTokens),
                    });
                }
            }
        }
        catch { /* ignore unreadable storage */ }
    }
    const bucketMap = new Map();
    if (usageMtime > 0) {
        try {
            const raw = JSON.parse(readFileSync(usagePath, 'utf8'));
            const records = raw?.tables?.records;
            if (records && typeof records === 'object') {
                for (const rec of Object.values(records)) {
                    const at = num(rec?.at);
                    const model = typeof rec?.model === 'string' && rec.model ? rec.model : '';
                    if (at <= 0 || !model)
                        continue;
                    const d = new Date(at);
                    const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                    const provider = typeof rec?.provider === 'string' ? rec.provider : '';
                    const key = `${day}\t${model}\t${provider}`;
                    let bucket = bucketMap.get(key);
                    if (!bucket) {
                        bucket = { day, model, provider, calls: 0, total: 0, inTok: 0, outTok: 0, cacheRead: 0 };
                        bucketMap.set(key, bucket);
                    }
                    bucket.calls += 1;
                    const inTok = num(rec?.inputTokens);
                    const outTok = num(rec?.outputTokens);
                    const cacheRead = num(rec?.cacheReadTokens);
                    const total = num(rec?.totalTokens) || (inTok + outTok + cacheRead + num(rec?.cacheWriteTokens));
                    bucket.inTok += inTok;
                    bucket.outTok += outTok;
                    bucket.cacheRead += cacheRead;
                    bucket.total += total;
                }
            }
        }
        catch { /* ignore unreadable usage */ }
    }
    const json = JSON.stringify({
        ok: true,
        now: Date.now(),
        projects: Array.from(projectsSet).sort((a, b) => a.localeCompare(b)),
        sessions,
        modelBuckets: Array.from(bucketMap.values()),
    });
    statsCache = { projMtime, usageMtime, json };
    return json;
}
function detectPlatform() {
    const appMarker = '.app/Contents/';
    const appIndex = process.execPath.indexOf(appMarker);
    if (process.platform === 'darwin' && appIndex !== -1) {
        try {
            const appRoot = process.execPath.slice(0, appIndex + '.app'.length);
            const runtimePath = join(appRoot, 'Contents/Resources/app.asar/dsh/package.json');
            const runtime = JSON.parse(readFileSync(runtimePath, 'utf8'));
            if (runtime.name === '@deepseek-ai/dsh-desktop-runtime' && typeof runtime.version === 'string') {
                return { platform: 'desktop', desktopVersion: runtime.version };
            }
        }
        catch { /* 清单读不出来 —— 形态未知，交给浏览器侧兜底 */ }
        return { platform: 'unknown' };
    }
    return { platform: 'web' };
}
function readDshVersion(detected) {
    try {
        // 桌面宿主由 Electron 启动：它的 fs 可读取 app.asar 内的文件。
        // 内嵌的 @deepseek-ai/dsh 包可能比桌面应用落后（实测 rc.5 桌面端旧端点报 rc.3），
        // 版本提示必须读取桌面运行时清单；读不到时才沿用原来的 npm 包版本。
        if (detected.desktopVersion)
            return { version: detected.desktopVersion };
        const require = createRequire(import.meta.url);
        const pkgPath = require.resolve('@deepseek-ai/dsh/package.json');
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
        if (typeof pkg.version === 'string')
            return { version: pkg.version };
        return { error: 'version field missing or non-string' };
    }
    catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { error: msg };
    }
}
function apply(ctx) {
    ctx.effect?.(() => ctx.webServer?.register({
        kind: 'exact',
        path: DSH_VERSION_PATH,
        handler: (request, response) => {
            if (request.method !== 'GET' && request.method !== 'HEAD') {
                response.writeHead(405, { allow: 'GET, HEAD' });
                response.end();
                return;
            }
            const detected = detectPlatform();
            const result = readDshVersion(detected);
            // 形态未知时**不下发** platform：浏览器侧还能用桌面桥兜底。
            // 下发一个错的 'web' 反而会把桌面端标成 Web（Codex PR #72 P2）。
            const platform = detected.platform === 'unknown' ? {} : { platform: detected.platform };
            const body = JSON.stringify(result.version !== undefined
                ? { ok: true, version: result.version, ...platform }
                : { ok: false, reason: result.error ?? 'unknown', ...platform });
            response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
            response.end(body);
        }
    }, 'dsh-bloom-theme: dsh version route'));
    ctx.effect?.(() => ctx.webServer?.register({
        kind: 'exact',
        path: HOME_STATS_PATH,
        handler: (request, response) => {
            if (request.method !== 'GET' && request.method !== 'HEAD') {
                response.writeHead(405, { allow: 'GET, HEAD' });
                response.end();
                return;
            }
            const body = buildHomeStatsJson();
            response.writeHead(200, {
                'content-type': 'application/json; charset=utf-8',
                'cache-control': 'no-store',
            });
            response.end(request.method === 'HEAD' ? undefined : body);
        }
    }, 'dsh-bloom-theme: home stats route'));
}
export const inject = ['webServer'];
export { apply, name };
