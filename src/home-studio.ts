/**
 * 开始窗口 Home Studio 面板（参考 obsidian-prism home-studio-panel）。
 *
 * 只在空会话开始页（[data-content-phase="hero"] 或 [class*="_composerHero"]）显示，
 * 只读拉取 /api/bloom/home-stats（本机 ~/.dsh/storages 真实聚合），绝不编造假数据；
 * 进入正式对话或存在模态弹窗时自动隐藏。
 */

import { subscribeDomMutations } from './dom-observer.js'

export const HOME_STUDIO_ID = 'dsh-bloom-home-studio'
const HOME_STUDIO_ATTR = 'data-bloom-home-studio'
const HOME_STATS_URL = '/api/bloom/home-stats'
const FALLBACK_USAGE_URL = '/api/dsh-llm-hub/usage/summary'
const BALANCE_URL = '/api/dsh-llm-hub/balance'
const PIAI_STATUS_URL = '/api/dsh-llm-hub/pi-ai/status'

interface SessionStat {
  at: number
  project: string
  blank: boolean
  subagent: boolean
  turns: number
  steps: number
  inTok: number
  outTok: number
  cacheRead: number
  cacheWrite: number
}

interface ModelBucket {
  day: string
  model: string
  provider: string
  calls: number
  total: number
  inTok: number
  outTok: number
  cacheRead: number
}

interface HomeStatsPayload {
  ok: true
  now: number
  projects: string[]
  sessions: SessionStat[]
  modelBuckets: ModelBucket[]
}

let disposeCurrent: (() => void) | undefined

function esc(raw: unknown): string {
  return String(raw ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function fmtCompact(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '0'
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return String(Math.round(n))
}

function dayKey(ts: number): string {
  const d = new Date(ts)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function buildHomeStudioLayer(doc: Document): HTMLElement {
  const el = doc.createElement('section')
  el.id = HOME_STUDIO_ID
  el.className = HOME_STUDIO_ID
  el.hidden = true
  el.setAttribute('aria-label', 'Home Studio')
  return el
}

function findHeroCard(): HTMLElement | null {
  const heroRoot =
    document.querySelector<HTMLElement>('[data-content-phase="hero"]') ??
    document.querySelector<HTMLElement>('[class*="_composerHero"]')?.closest<HTMLElement>('[data-conversation-content]')
  if (!heroRoot) return null
  if (heroRoot.hidden || window.getComputedStyle(heroRoot).display === 'none') return null
  if (document.querySelector('[role="dialog"][aria-modal="true"]')) return null
  const card =
    heroRoot.querySelector<HTMLElement>('div[class*="_composer"] div[class*="_card"]') ??
    heroRoot.querySelector<HTMLElement>('[data-composer-seat] div[class*="_card"]') ??
    heroRoot.querySelector<HTMLElement>('[class*="_composer"]')
  if (!card) return null
  const r = card.getBoundingClientRect()
  if (r.width < 120 || r.height <= 0) return null
  return card
}

export function initHomeStudio(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {}
  disposeCurrent?.()

  let disposed = false
  let ownsLayer = false
  let activeTab: 'overview' | 'models' | 'quota' = 'overview'
  let projectFilter = 'all'
  let includeBlank = false
  let rangeDays: 0 | 30 | 7 = 0
  let stats: HomeStatsPayload | null = null
  let loading = false
  let quotaState: { loaded: boolean; loading: boolean; balance: any; piai: any } = {
    loaded: false,
    loading: false,
    balance: null,
    piai: null,
  }
  let ro: ResizeObserver | null = null
  let observedCard: HTMLElement | null = null
  let renderedLayer: HTMLElement | null = null
  let rafId = 0
  let lastRenderSig = ''
  let lastGeomSig = ''

  const controller = typeof AbortController === 'function' ? new AbortController() : null

  const getOrCreateLayer = (): HTMLElement | null => {
    const matches = Array.from(document.querySelectorAll<HTMLElement>(`#${HOME_STUDIO_ID}`))
    const preferred = matches.find((el) => el.closest('.dsh-bloom-overlay') !== null) ?? matches[0]
    if (preferred) {
      for (const el of matches) {
        if (el !== preferred) el.remove()
      }
      if (preferred.closest('.dsh-bloom-overlay') !== null) ownsLayer = false
      return preferred
    }
    const host = document.querySelector('.dsh-bloom-overlay') ?? document.body
    if (!host) return null
    const created = buildHomeStudioLayer(document)
    host.appendChild(created)
    ownsLayer = true
    return created
  }

  const fetchJson = async (url: string): Promise<any> => {
    try {
      const res = await window.fetch(url, {
        credentials: 'same-origin',
        signal: controller?.signal,
      })
      if (!res.ok) return null
      return await res.json()
    } catch {
      return null
    }
  }

  const loadStats = async () => {
    if (loading || stats || disposed || typeof window.fetch !== 'function') return
    loading = true
    const data = await fetchJson(HOME_STATS_URL)
    if (disposed) return
    if (data?.ok && Array.isArray(data.sessions)) {
      stats = data as HomeStatsPayload
      loading = false
      render()
      return
    }
    const fallback = await fetchJson(FALLBACK_USAGE_URL)
    loading = false
    if (disposed || !fallback) return
    const rawModels = Array.isArray(fallback.models) ? fallback.models : []
    if (rawModels.length > 0 || Number(fallback.totalTokens) > 0) {
      const today = dayKey(Date.now())
      stats = {
        ok: true,
        now: Date.now(),
        projects: [],
        sessions: [],
        modelBuckets: rawModels.map((m: any) => ({
          day: today,
          model: String(m.model || 'unknown'),
          provider: String(m.provider || ''),
          calls: Number(m.calls) || 0,
          total: Number(m.totalTokens) || 0,
          inTok: Number(m.inputTokens) || 0,
          outTok: Number(m.outputTokens) || 0,
          cacheRead: Number(m.cacheReadTokens) || 0,
        })),
      }
      render()
    }
  }

  const loadQuota = async () => {
    if (quotaState.loading || quotaState.loaded || disposed || typeof window.fetch !== 'function') return
    quotaState.loading = true
    render()
    const [bal, piai] = await Promise.all([fetchJson(BALANCE_URL), fetchJson(PIAI_STATUS_URL)])
    if (disposed) return
    quotaState = { loaded: true, loading: false, balance: bal, piai }
    render()
  }

  const computeView = () => {
    if (!stats) return null
    const now = stats.now || Date.now()
    const cutoffMs = rangeDays > 0 ? now - rangeDays * 86400_000 : 0
    const cutoffDay = cutoffMs > 0 ? dayKey(cutoffMs) : ''

    const filteredSessions = stats.sessions.filter((s) => {
      if (projectFilter !== 'all' && s.project !== projectFilter) return false
      if (!includeBlank && s.blank) return false
      if (cutoffMs > 0 && s.at < cutoffMs) return false
      return true
    })

    const allSessionsForCounts = stats.sessions.filter((s) => {
      if (projectFilter !== 'all' && s.project !== projectFilter) return false
      if (cutoffMs > 0 && s.at < cutoffMs) return false
      return true
    })

    const validCount = allSessionsForCounts.filter((s) => !s.blank).length
    const blankCount = allSessionsForCounts.filter((s) => s.blank).length

    let turns = 0
    let steps = 0
    let totalTok = 0
    let mainTok = 0
    let subTok = 0
    let inTok = 0
    let cacheRead = 0
    let cacheWrite = 0
    const activeDays = new Set<string>()
    const dayTotals = new Map<string, number>()

    for (const s of filteredSessions) {
      turns += s.turns
      steps += s.steps
      const t = s.inTok + s.outTok + s.cacheRead + s.cacheWrite
      totalTok += t
      if (s.subagent) subTok += t
      else mainTok += t
      inTok += s.inTok
      cacheRead += s.cacheRead
      cacheWrite += s.cacheWrite
      const dk = dayKey(s.at)
      activeDays.add(dk)
      dayTotals.set(dk, (dayTotals.get(dk) ?? 0) + t)
    }

    const filteredBuckets = stats.modelBuckets.filter((b) => !cutoffDay || b.day >= cutoffDay)
    const modelMap = new Map<string, { model: string; calls: number; total: number }>()
    for (const b of filteredBuckets) {
      const prev = modelMap.get(b.model)
      if (prev) {
        prev.calls += b.calls
        prev.total += b.total
      } else {
        modelMap.set(b.model, { model: b.model, calls: b.calls, total: b.total })
      }
      if (filteredSessions.length === 0) {
        totalTok += b.total
        inTok += b.inTok
        cacheRead += b.cacheRead
        activeDays.add(b.day)
        dayTotals.set(b.day, (dayTotals.get(b.day) ?? 0) + b.total)
      }
    }

    const models = Array.from(modelMap.values()).sort((a, b) => b.total - a.total)
    const topModel = models[0]?.model ?? '仅会话汇总'
    const cacheDenom = inTok + cacheRead + cacheWrite
    const cacheRate = cacheDenom > 0 ? ((cacheRead / cacheDenom) * 100).toFixed(1) : '0.0'
    const mainPct = totalTok > 0 ? Math.round((mainTok / totalTok) * 100) : 100
    const subPct = Math.max(0, 100 - mainPct)

    // 20 周 × 7 天 = 140 天热力图矩阵（按列：从左到右 20 周）
    const endDay = new Date(now)
    endDay.setHours(0, 0, 0, 0)
    const cells: { day: string; tok: number; lv: number }[] = []
    let maxDayTok = 0
    for (let offset = 139; offset >= 0; offset--) {
      const dt = new Date(endDay.getTime() - offset * 86400_000)
      const dk = dayKey(dt.getTime())
      const tok = dayTotals.get(dk) ?? 0
      if (tok > maxDayTok) maxDayTok = tok
      cells.push({ day: dk, tok, lv: 0 })
    }
    if (maxDayTok > 0) {
      for (const cell of cells) {
        if (cell.tok <= 0) continue
        const r = cell.tok / maxDayTok
        cell.lv = r >= 0.72 ? 4 : r >= 0.42 ? 3 : r >= 0.16 ? 2 : 1
      }
    }

    const books = Math.max(0, Math.round(totalTok / 90_000)).toLocaleString('en-US')

    return {
      sessionCount: filteredSessions.length,
      validCount,
      blankCount,
      turns,
      steps,
      totalTok,
      mainPct,
      subPct,
      activeDays: activeDays.size,
      cacheRate,
      topModel,
      models,
      cells,
      books,
    }
  }

  const syncGeometry = (el: HTMLElement, card: HTMLElement) => {
    const r = card.getBoundingClientRect()
    const left = Math.round(r.left)
    const width = Math.round(r.width)
    // 统计面板只能占用输入卡片下方的空间，小屏内滚动。
    const top = Math.ceil(r.bottom + 12)
    const availH = Math.max(0, window.innerHeight - top - 10)
    const geomSig = `${left}:${top}:${width}:${availH}`
    if (geomSig === lastGeomSig) return
    lastGeomSig = geomSig
    el.style.left = `${left}px`
    el.style.top = `${top}px`
    el.style.width = `${width}px`
    el.style.maxHeight = `${availH}px`
  }

  const setOpen = (layer: HTMLElement, open: boolean) => {
    layer.hidden = !open
    const body = document.body
    if (!body) return
    if (open) {
      if (body.getAttribute(HOME_STUDIO_ATTR) !== 'open') body.setAttribute(HOME_STUDIO_ATTR, 'open')
    } else {
      body.removeAttribute(HOME_STUDIO_ATTR)
    }
  }

  const render = () => {
    if (disposed) return
    const layer = getOrCreateLayer()
    if (!layer) return
    const card = findHeroCard()
    if (!card) {
      setOpen(layer, false)
      return
    }
    if (!stats) {
      setOpen(layer, false)
      void loadStats()
      return
    }
    if (stats.sessions.length === 0 && stats.modelBuckets.length === 0) {
      setOpen(layer, false)
      return
    }

    const view = computeView()
    if (!view) {
      setOpen(layer, false)
      return
    }

    if (observedCard !== card && typeof ResizeObserver === 'function') {
      ro?.disconnect()
      ro = new ResizeObserver(() => scheduleSync())
      ro.observe(card)
      observedCard = card
    }
    if (layer !== renderedLayer) {
      renderedLayer = layer
      lastGeomSig = ''
      lastRenderSig = ''
    }
    syncGeometry(layer, card)
    setOpen(layer, true)

    const renderSig = `${activeTab}|${projectFilter}|${includeBlank}|${rangeDays}|${stats.now}|${quotaState.loading}|${quotaState.loaded}`
    if (renderSig === lastRenderSig && layer.childElementCount > 0) return
    lastRenderSig = renderSig

    const tabsHtml = `
      <div class="dsh-bloom-hs-tabs" role="tablist">
        <button type="button" class="dsh-bloom-hs-tab" role="tab" aria-selected="${activeTab === 'overview'}" data-hs-tab="overview">概览</button>
        <button type="button" class="dsh-bloom-hs-tab" role="tab" aria-selected="${activeTab === 'models'}" data-hs-tab="models">模型</button>
        <button type="button" class="dsh-bloom-hs-tab" role="tab" aria-selected="${activeTab === 'quota'}" data-hs-tab="quota">模型配额</button>
      </div>`

    const projectOpts = [
      `<option value="all"${projectFilter === 'all' ? ' selected' : ''}>全部项目</option>`,
      ...stats.projects.map((p) => `<option value="${esc(p)}"${projectFilter === p ? ' selected' : ''}>${esc(p)}</option>`),
    ].join('')

    const controlsHtml = activeTab === 'quota' ? '' : `
      <div class="dsh-bloom-hs-controls">
        <select class="dsh-bloom-hs-select" data-hs-project aria-label="项目筛选">${projectOpts}</select>
        <button type="button" class="dsh-bloom-hs-chip" data-hs-blank aria-pressed="${includeBlank}">含空白</button>
        <div class="dsh-bloom-hs-ranges" role="group" aria-label="时间范围">
          <button type="button" class="dsh-bloom-hs-range" data-hs-range="0" aria-pressed="${rangeDays === 0}">全部</button>
          <button type="button" class="dsh-bloom-hs-range" data-hs-range="30" aria-pressed="${rangeDays === 30}">30 天</button>
          <button type="button" class="dsh-bloom-hs-range" data-hs-range="7" aria-pressed="${rangeDays === 7}">7 天</button>
        </div>
      </div>`

    let bodyHtml = ''
    if (activeTab === 'overview') {
      const heatHtml = view.cells
        .map((c, idx) => {
          const col = Math.floor(idx / 7)
          const row = idx % 7
          return `<span class="dsh-bloom-hs-cell" data-idx="${idx}" data-lv="${c.lv}" data-day="${esc(c.day)}" data-tok="${c.tok}" style="--col:${col};--row:${row}" aria-label="${esc(c.day)} ${fmtCompact(c.tok)} tokens"></span>`
        })
        .join('')
      bodyHtml = `
        <div class="dsh-bloom-hs-grid">
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">会话数</span>
            <strong class="dsh-bloom-hs-v">${view.sessionCount}</strong>
            <span class="dsh-bloom-hs-sub">有效 ${view.validCount} · 空白 ${view.blankCount}</span>
          </div>
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">对话轮次</span>
            <strong class="dsh-bloom-hs-v">${view.turns}</strong>
            <span class="dsh-bloom-hs-sub">共 ${view.steps} 步</span>
          </div>
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">Token 总量</span>
            <strong class="dsh-bloom-hs-v">${fmtCompact(view.totalTok)}</strong>
            <span class="dsh-bloom-hs-sub">主会话 ${view.mainPct}% · 子代理 ${view.subPct}%</span>
          </div>
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">活跃天数</span>
            <strong class="dsh-bloom-hs-v">${view.activeDays}</strong>
            <span class="dsh-bloom-hs-sub">近 140 天</span>
          </div>
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">缓存命中率</span>
            <strong class="dsh-bloom-hs-v">${view.cacheRate}%</strong>
            <span class="dsh-bloom-hs-sub">仅本地</span>
          </div>
          <div class="dsh-bloom-hs-card">
            <span class="dsh-bloom-hs-k">最常用模型</span>
            <strong class="dsh-bloom-hs-v dsh-bloom-hs-v--model" title="${esc(view.topModel)}">${esc(view.topModel)}</strong>
            <span class="dsh-bloom-hs-sub">${view.models.length > 0 ? `${view.models[0].calls} 次调用` : '本地统计'}</span>
          </div>
        </div>
        <div class="dsh-bloom-hs-heat-wrap">
          <div class="dsh-bloom-hs-heat" aria-label="140天活跃热力图">${heatHtml}</div>
          <div class="dsh-bloom-hs-tip" role="tooltip"></div>
        </div>
        <div class="dsh-bloom-hs-foot">
          <span>你的 Token 用量相当于 ${view.books} 本《善恶的彼岸》。</span>
          <span class="dsh-bloom-hs-note">仅统计本机已保存会话（不含云端）</span>
        </div>`
    } else if (activeTab === 'models') {
      const topMax = view.models[0]?.total || 1
      const rowsHtml = view.models.length
        ? view.models.slice(0, 6).map((m) => {
            const pct = Math.max(4, Math.round((m.total / topMax) * 100))
            return `<div class="dsh-bloom-hs-mrow">
              <div class="dsh-bloom-hs-mhead">
                <span class="dsh-bloom-hs-mname">${esc(m.model)}</span>
                <span class="dsh-bloom-hs-mval">${fmtCompact(m.total)} · ${m.calls} 次</span>
              </div>
              <div class="dsh-bloom-hs-bar"><span style="width:${pct}%"></span></div>
            </div>`
          }).join('')
        : '<div class="dsh-bloom-hs-empty">当前筛选范围内暂无模型调用明细</div>'
      bodyHtml = `<div class="dsh-bloom-hs-models">${rowsHtml}</div>`
    } else {
      if (quotaState.loading) {
        bodyHtml = '<div class="dsh-bloom-hs-empty">正在查询本机网关与余额状态…</div>'
      } else {
        const items: string[] = []
        const infos = quotaState.balance?.balanceInfos ?? quotaState.balance?.data?.balance_infos
        if (Array.isArray(infos) && infos.length) {
          for (const inf of infos) {
            items.push(`<div class="dsh-bloom-hs-qrow"><span>DeepSeek (${esc(inf.currency || 'CNY')})</span><strong>${esc(inf.total_balance ?? inf.available_balance ?? '-')}</strong></div>`)
          }
        }
        const providers = Array.isArray(quotaState.piai?.providers) ? quotaState.piai.providers : []
        for (const pv of providers.slice(0, 5)) {
          const ok = pv.reachable !== false && pv.configured !== false
          items.push(`<div class="dsh-bloom-hs-qrow"><span>${esc(pv.id || pv.name || 'provider')}</span><strong>${ok ? '已就绪' : '未配置'}</strong></div>`)
        }
        bodyHtml = items.length
          ? `<div class="dsh-bloom-hs-quota">${items.join('')}</div>`
          : '<div class="dsh-bloom-hs-empty">未检测到本地配额或网关余额插件数据</div>'
      }
    }

    layer.innerHTML = `${tabsHtml}${controlsHtml}${bodyHtml}`
  }

  const scheduleSync = () => {
    if (rafId || disposed) return
    rafId = window.requestAnimationFrame(() => {
      rafId = 0
      render()
    })
  }

  const onClick = (e: Event) => {
    const t = e.target as HTMLElement | null
    if (!t || !t.closest(`#${HOME_STUDIO_ID}`)) return
    const tabBtn = t.closest<HTMLElement>('[data-hs-tab]')
    if (tabBtn) {
      e.stopPropagation()
      const next = tabBtn.dataset.hsTab as typeof activeTab
      if (next && next !== activeTab) {
        activeTab = next
        if (next === 'quota') void loadQuota()
        render()
      }
      return
    }
    const blankBtn = t.closest<HTMLElement>('[data-hs-blank]')
    if (blankBtn) {
      e.stopPropagation()
      includeBlank = !includeBlank
      render()
      return
    }
    const rangeBtn = t.closest<HTMLElement>('[data-hs-range]')
    if (rangeBtn) {
      e.stopPropagation()
      const val = Number(rangeBtn.dataset.hsRange)
      if (val === 0 || val === 30 || val === 7) {
        rangeDays = val
        render()
      }
    }
  }

  const onChange = (e: Event) => {
    const sel = (e.target as HTMLElement | null)?.closest<HTMLSelectElement>('[data-hs-project]')
    if (sel && sel.closest(`#${HOME_STUDIO_ID}`)) {
      projectFilter = sel.value || 'all'
      render()
    }
  }

  const clearHeatHover = (root: HTMLElement | null) => {
    if (!root) return
    for (const el of Array.from(root.querySelectorAll<HTMLElement>('.dsh-bloom-hs-cell.is-hover, .dsh-bloom-hs-cell.is-neighbor'))) {
      el.classList.remove('is-hover', 'is-neighbor')
    }
    const tip = root.querySelector<HTMLElement>('.dsh-bloom-hs-tip')
    if (tip) tip.removeAttribute('data-visible')
  }

  const fmtDayLabel = (dayStr: string): string => {
    const parts = dayStr.split('-')
    if (parts.length !== 3) return dayStr
    return `${Number(parts[1])}月${Number(parts[2])}日`
  }

  const onPointerOver = (e: Event) => {
    const cell = (e.target as HTMLElement | null)?.closest<HTMLElement>('.dsh-bloom-hs-cell')
    if (!cell) return
    const wrap = cell.closest<HTMLElement>('.dsh-bloom-hs-heat-wrap')
    if (!wrap || !wrap.closest(`#${HOME_STUDIO_ID}`)) return
    clearHeatHover(wrap)
    cell.classList.add('is-hover')
    const idx = Number(cell.dataset.idx)
    if (Number.isFinite(idx)) {
      const col = Math.floor(idx / 7)
      const row = idx % 7
      const neighbors = [
        row > 0 ? idx - 1 : -1,
        row < 6 ? idx + 1 : -1,
        col > 0 ? idx - 7 : -1,
        idx + 7,
      ]
      for (const nIdx of neighbors) {
        if (nIdx < 0) continue
        wrap.querySelector<HTMLElement>(`.dsh-bloom-hs-cell[data-idx="${nIdx}"]`)?.classList.add('is-neighbor')
      }
    }
    const tip = wrap.querySelector<HTMLElement>('.dsh-bloom-hs-tip')
    if (tip) {
      const wrapRect = wrap.getBoundingClientRect()
      const cellRect = cell.getBoundingClientRect()
      const left = Math.max(36, Math.min(wrapRect.width - 36, cellRect.left - wrapRect.left + cellRect.width / 2))
      const top = cellRect.top - wrapRect.top
      const tok = Number(cell.dataset.tok || '0')
      const dayLabel = fmtDayLabel(cell.dataset.day || '')
      tip.innerHTML = `<span class="dsh-bloom-hs-tip-d">${esc(dayLabel)}</span><span class="dsh-bloom-hs-tip-v">${tok > 0 ? `${fmtCompact(tok)} tokens` : '暂无会话'}</span>`
      tip.style.left = `${left.toFixed(1)}px`
      tip.style.top = `${top.toFixed(1)}px`
      tip.dataset.visible = 'true'
    }
  }

  const onPointerOut = (e: Event) => {
    const me = e as MouseEvent
    const fromHeat = (me.target as HTMLElement | null)?.closest<HTMLElement>('.dsh-bloom-hs-heat-wrap')
    if (!fromHeat || !fromHeat.closest(`#${HOME_STUDIO_ID}`)) return
    const toHeat = (me.relatedTarget as HTMLElement | null)?.closest<HTMLElement>('.dsh-bloom-hs-heat-wrap')
    if (toHeat === fromHeat) return
    clearHeatHover(fromHeat)
  }

  getOrCreateLayer()
  document.addEventListener('click', onClick)
  document.addEventListener('change', onChange)
  document.addEventListener('pointerover', onPointerOver)
  document.addEventListener('pointerout', onPointerOut)

  const isIgnoredTarget = (n: Node | null): boolean => {
    const el = n instanceof Element ? n : n?.parentElement
    if (!el) return false
    return !!el.closest(`#${HOME_STUDIO_ID}, #dsh-bloom-typing-sparks, #dsh-bloom-ripples, #dsh-bloom-sparkles`)
  }

  const stopDomObserver = subscribeDomMutations((records) => {
    for (const rec of records) {
      if (!isIgnoredTarget(rec.target)) {
        scheduleSync()
        return
      }
    }
  })
  window.addEventListener('resize', scheduleSync, { passive: true })

  render()

  const dispose = () => {
    disposed = true
    controller?.abort()
    stopDomObserver()
    ro?.disconnect()
    ro = null
    observedCard = null
    if (rafId) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
    window.removeEventListener('resize', scheduleSync)
    document.removeEventListener('click', onClick)
    document.removeEventListener('change', onChange)
    document.removeEventListener('pointerover', onPointerOver)
    document.removeEventListener('pointerout', onPointerOut)
    renderedLayer = null
    document.body?.removeAttribute(HOME_STUDIO_ATTR)
    for (const cur of Array.from(document.querySelectorAll<HTMLElement>(`#${HOME_STUDIO_ID}`))) {
      if (ownsLayer && cur.closest('.dsh-bloom-overlay') === null) cur.remove()
      else { cur.hidden = true; cur.replaceChildren() }
    }
    if (disposeCurrent === dispose) disposeCurrent = undefined
  }
  disposeCurrent = dispose
  return dispose
}
