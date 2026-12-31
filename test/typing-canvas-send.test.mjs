import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'

const { outputFiles } = await build({
  stdin: {
    contents: `
      import { initTypingGlow, TYPING_SPARKS_ID } from './src/typing.ts';
      import { BACKGROUND_CSS } from './src/css/background.ts';
      window.typingFx = { initTypingGlow, TYPING_SPARKS_ID, css: BACKGROUND_CSS };
    `,
    resolveDir: fileURLToPath(new URL('..', import.meta.url)),
  },
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
})

const browser = await chromium.launch({
  executablePath: process.env.BLOOM_CHROMIUM_PATH || undefined,
  args: ['--no-sandbox'],
})
test.after(() => browser.close())

async function setupPage(t, viewport = { width: 1280, height: 860 }) {
  const context = await browser.newContext({ viewport })
  t.after(() => context.close())
  const page = await context.newPage()
  await page.route('https://bloom.test/', route => route.fulfill({
    contentType: 'text/html',
    body: `<!doctype html>
      <html>
        <body data-bloom-variant="mist" data-ds-dark-theme style="margin:0;height:100vh;width:100vw;--bloom-accent:oklch(0.72 0.12 240);--bloom-motion-1:oklch(0.72 0.12 240);--bloom-motion-2:oklch(0.75 0.12 195);">
          <div class="dsh-bloom-overlay"></div>
          <div id="composer-wrap" class="x_composer" style="position:fixed;left:50%;transform:translateX(-50%);bottom:64px;width:620px;max-width:calc(100vw - 48px);">
            <form id="composer-form">
              <div id="card" class="x_card" style="padding:12px;border-radius:16px;">
                <div id="editor" data-composer-input="true" data-phase="plain" contenteditable="true" role="textbox" aria-multiline="true" style="min-height:36px;line-height:22px;"></div>
                <textarea id="ta" style="width:100%;height:36px;margin-top:6px;"></textarea>
                <button id="primary-btn" class="uV2eYG_primary" type="button">Send</button>
              </div>
            </form>
          </div>
        </body>
      </html>`,
  }))
  await page.goto('https://bloom.test/')
  await page.addScriptTag({ content: outputFiles[0].text })
  await page.evaluate(() => {
    const style = document.createElement('style')
    style.textContent = window.typingFx.css
    document.head.appendChild(style)

    window.__canvasTrace = { clearAreas: [], clipped: [], draws: 0 }
    const origClear = CanvasRenderingContext2D.prototype.clearRect
    CanvasRenderingContext2D.prototype.clearRect = function (x, y, w, h) {
      if (this.canvas.classList.contains('dsh-bloom-typing-canvas')) {
        window.__canvasTrace.clearAreas.push({ x, y, w, h, area: w * h })
      }
      return origClear.call(this, x, y, w, h)
    }

    const recordDraw = (ctx, vx1, vy1, vx2, vy2) => {
      if (!ctx.canvas.classList.contains('dsh-bloom-typing-canvas')) return
      const rect = ctx.canvas.getBoundingClientRect()
      window.__canvasTrace.draws += 1
      const eps = 1.5
      if (
        vx1 < rect.left - eps
        || vy1 < rect.top - eps
        || vx2 > rect.right + eps
        || vy2 > rect.bottom + eps
      ) {
        window.__canvasTrace.clipped.push({
          draw: { vx1, vy1, vx2, vy2 },
          canvas: { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom },
        })
      }
    }

    const origDrawImage = CanvasRenderingContext2D.prototype.drawImage
    CanvasRenderingContext2D.prototype.drawImage = function (img, dx, dy, dw, dh) {
      if (arguments.length === 5) recordDraw(this, dx, dy, dx + dw, dy + dh)
      return origDrawImage.apply(this, arguments)
    }

    const origArc = CanvasRenderingContext2D.prototype.arc
    CanvasRenderingContext2D.prototype.arc = function (x, y, r, s, e, ccw) {
      recordDraw(this, x - r, y - r, x + r, y + r)
      return origArc.call(this, x, y, r, s, e, ccw)
    }

    window.disposeTyping = window.typingFx.initTypingGlow()
  })
  return page
}

test('typing canvas localizes backing store and dirty-rect clears around composer', async t => {
  const page = await setupPage(t)
  await page.locator('#editor').focus()
  await page.keyboard.type('hello bloom', { delay: 40 })
  await page.waitForTimeout(220)

  const metrics = await page.evaluate(() => {
    const cv = document.querySelector('canvas.dsh-bloom-typing-canvas')
    const cvRect = cv.getBoundingClientRect()
    const cardRect = document.getElementById('card').getBoundingClientRect()
    const vpArea = window.innerWidth * window.innerHeight
    const cvArea = cvRect.width * cvRect.height
    const maxClear = Math.max(0, ...window.__canvasTrace.clearAreas.map(c => c.area))
    return {
      vpArea,
      cvArea,
      cvRatio: cvArea / vpArea,
      clearCount: window.__canvasTrace.clearAreas.length,
      maxClearRatio: maxClear / vpArea,
      draws: window.__canvasTrace.draws,
      clipped: window.__canvasTrace.clipped,
      coversComposerX: cvRect.left < cardRect.left && cvRect.right > cardRect.right,
      coversComposerTop: cvRect.top < cardRect.top - 50 && cvRect.bottom > cardRect.top + 40,
    }
  })

  assert.ok(metrics.draws > 0, 'expected particle draws to run')
  assert.equal(metrics.clipped.length, 0, `expected zero clipped particles, got ${JSON.stringify(metrics.clipped.slice(0, 3))}`)
  assert.equal(metrics.coversComposerX, true)
  assert.equal(metrics.coversComposerTop, true)
  assert.ok(metrics.cvRatio < 0.25, `expected localized canvas < 25% of viewport, got ${(metrics.cvRatio * 100).toFixed(1)}%`)
  assert.ok(metrics.clearCount > 0, 'expected dirty-rect clearRect calls')
  assert.ok(metrics.maxClearRatio < 0.25, `expected dirty-rect clear < 25% of viewport, got ${(metrics.maxClearRatio * 100).toFixed(1)}%`)
})

test('composer growing upward on multiline never clips in-flight drifting or falling particles', async t => {
  const page = await setupPage(t)

  const result = await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    const card = document.getElementById('card')
    editor.focus()
    const beforeCardTop = card.getBoundingClientRect().top

    // Emit initial batch at single-line composer height.
    editor.textContent = 'line one'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'line one', inputType: 'insertText' }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const cv = document.querySelector('canvas.dsh-bloom-typing-canvas')
    const initialRect = cv.getBoundingClientRect()

    // While earlier particles are still drifting/falling, grow composer upward by 110px (multiline Shift+Enter).
    await new Promise(r => setTimeout(r, 180))
    editor.style.height = '146px'
    const grownCardTop = card.getBoundingClientRect().top
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: '\n', inputType: 'insertLineBreak' }))
    await new Promise(r => setTimeout(r, 50))
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'line two', inputType: 'insertText' }))
    await new Promise(r => setTimeout(r, 320))
    const expandedRect = cv.getBoundingClientRect()

    // Wait for all particles to finish naturally, then collapse composer back and trigger a new burst.
    await new Promise(r => setTimeout(r, 2500))
    const idleSparks = Number(cv.dataset.sparkCount ?? '0')
    editor.style.height = '36px'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'a', inputType: 'insertText' }))
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const shrunkRect = cv.getBoundingClientRect()

    return {
      beforeCardTop,
      grownCardTop,
      initialRect: { top: initialRect.top, bottom: initialRect.bottom, height: initialRect.height },
      expandedRect: { top: expandedRect.top, bottom: expandedRect.bottom, height: expandedRect.height },
      shrunkRect: { top: shrunkRect.top, bottom: shrunkRect.bottom, height: shrunkRect.height },
      idleSparks,
      draws: window.__canvasTrace.draws,
      clipped: window.__canvasTrace.clipped,
    }
  })

  assert.ok(result.beforeCardTop - result.grownCardTop >= 95, 'expected composer to grow upward')
  assert.ok(result.expandedRect.top < result.grownCardTop - 60, 'expected canvas top to expand for new multiline top')
  assert.ok(result.expandedRect.bottom >= result.initialRect.bottom - 1, 'expected canvas bottom to retain old falling trajectory')
  assert.ok(result.draws > 10, 'expected frames rendered across growth')
  assert.equal(result.clipped.length, 0, `expected zero clipped particles on multiline growth, got ${JSON.stringify(result.clipped.slice(0, 3))}`)
  assert.equal(result.idleSparks, 0)
  assert.ok(result.shrunkRect.height < result.expandedRect.height - 70, 'expected canvas to shrink back after particles finish')
})

test('select-all delete, cut, and undo keep delete sparks without send shake-off; only real send signals shake off', async t => {
  const page = await setupPage(t)

  const counts = await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    const btn = document.getElementById('primary-btn')
    const ta = document.getElementById('ta')
    const form = document.getElementById('composer-form')
    form.addEventListener('submit', e => e.preventDefault())

    const waitFrames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const resetMotes = () => {
      window.dispatchEvent(new Event('blur'))
      window.dispatchEvent(new Event('focus'))
    }
    const readCount = () => Number(document.querySelector('canvas.dsh-bloom-typing-canvas')?.dataset.sparkCount ?? '0')

    // 1. Select-all delete to empty -> 4 delete sparks, no send shake-off.
    editor.focus()
    editor.textContent = 'some draft text to clear'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'a', inputType: 'insertText' }))
    await waitFrames()
    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    editor.textContent = ''
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteContentBackward' }))
    await waitFrames()
    const selectAllDelete = readCount()

    // 2. Cut to empty -> 4 delete sparks, no send shake-off.
    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    ta.focus()
    ta.value = ''
    ta.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteByCut' }))
    await waitFrames()
    const cutToEmpty = readCount()

    // 3. Undo to empty -> 4 delete sparks, no send shake-off.
    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    ta.value = ''
    ta.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'historyUndo' }))
    await waitFrames()
    const undoToEmpty = readCount()

    // 3b. Lexical-intercepted Backspace, Cut, and Undo (no native input fired) keep 4 delete sparks; empty/composing Backspace emits 0.
    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    editor.focus()
    editor.textContent = 'lexical draft'
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Backspace' }))
    await waitFrames()
    const lexicalBackspace = readCount()

    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    editor.innerHTML = '<p><span>lexical cut</span></p>'
    editor.querySelector('span').firstChild.dispatchEvent(new Event('cut', { bubbles: true }))
    await waitFrames()
    const lexicalCut = readCount()

    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    editor.textContent = 'lexical undo'
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'z', metaKey: true }))
    await waitFrames()
    const lexicalUndo = readCount()

    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    editor.textContent = ''
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Backspace' }))
    editor.textContent = 'pinyin'
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Backspace', isComposing: true }))
    await waitFrames()
    const emptyOrComposingBackspace = readCount()

    // 4. Primary button click without data-sending (e.g. Stop / Retry) -> 0 sparks.
    resetMotes()
    await new Promise(r => setTimeout(r, 45))
    btn.click()
    await waitFrames()
    const stopClick = readCount()

    // 5. Real DSH send: data-phase -> sending + contenteditable -> false + button data-sending (deduped to 14).
    resetMotes()
    await new Promise(r => setTimeout(r, 150))
    editor.setAttribute('contenteditable', 'false')
    editor.setAttribute('data-phase', 'sending')
    btn.setAttribute('data-sending', '')
    await waitFrames()
    const realSendDedup = readCount()
    editor.setAttribute('data-phase', 'plain')
    editor.setAttribute('contenteditable', 'true')
    btn.removeAttribute('data-sending')

    // 6. Slash command submitting phase must NOT trigger send shake-off (0 sparks).
    resetMotes()
    await new Promise(r => setTimeout(r, 150))
    editor.setAttribute('contenteditable', 'false')
    editor.setAttribute('data-phase', 'submitting')
    await waitFrames()
    const submittingCommand = readCount()
    editor.setAttribute('data-phase', 'plain')
    editor.setAttribute('contenteditable', 'true')

    // 7. Primary button data-sending alone -> 14 sparks.
    resetMotes()
    await new Promise(r => setTimeout(r, 150))
    btn.setAttribute('data-sending', '')
    await waitFrames()
    const btnSending = readCount()
    btn.removeAttribute('data-sending')

    // 8. Generic form submit (empty or populated) must NOT trigger send shake-off (0 sparks).
    resetMotes()
    await new Promise(r => setTimeout(r, 150))
    editor.textContent = ''
    ta.value = ''
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    await waitFrames()
    const emptyFormSubmit = readCount()

    await new Promise(r => setTimeout(r, 150))
    editor.textContent = 'ready to send'
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    await waitFrames()
    const populatedFormSubmit = readCount()

    return {
      selectAllDelete,
      cutToEmpty,
      undoToEmpty,
      lexicalBackspace,
      lexicalCut,
      lexicalUndo,
      emptyOrComposingBackspace,
      stopClick,
      realSendDedup,
      submittingCommand,
      btnSending,
      emptyFormSubmit,
      populatedFormSubmit,
    }
  })

  assert.equal(counts.selectAllDelete, 4)
  assert.equal(counts.cutToEmpty, 4)
  assert.equal(counts.undoToEmpty, 4)
  assert.equal(counts.lexicalBackspace, 4)
  assert.equal(counts.lexicalCut, 4)
  assert.equal(counts.lexicalUndo, 4)
  assert.equal(counts.emptyOrComposingBackspace, 0)
  assert.equal(counts.stopClick, 0)
  assert.equal(counts.realSendDedup, 14)
  assert.equal(counts.submittingCommand, 0)
  assert.equal(counts.btnSending, 14)
  assert.equal(counts.emptyFormSubmit, 0)
  assert.equal(counts.populatedFormSubmit, 0)
})

test('throttled typing never leaks stale pendingBurst into subsequent backspace, select-all delete, cut, or undo', async t => {
  const page = await setupPage(t)

  const deltas = await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    const waitFrames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const readCount = () => Number(document.querySelector('canvas.dsh-bloom-typing-canvas')?.dataset.sparkCount ?? '0')

    const triggerThrottledTyping = async () => {
      // Reset between independent sub-cases, NOT between throttled typing and the edit action below.
      window.dispatchEvent(new Event('blur'))
      window.dispatchEvent(new Event('focus'))
      await new Promise(r => setTimeout(r, 45))
      editor.focus()
      editor.textContent = 'seed text for throttle check'
      editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'a', inputType: 'insertText' }))
      // Wait for the seed emitSparks rAF to finish, then fire the throttled input immediately (< 5ms after lastEmitAt).
      const deadline = performance.now() + 2000
      await new Promise((resolve, reject) => {
        const poll = () => {
          if (readCount() > 0) resolve()
          else if (performance.now() > deadline) reject(new Error('seed emit timed out'))
          else requestAnimationFrame(poll)
        }
        requestAnimationFrame(poll)
      })
      const afterSeed = readCount()
      editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'abcdefghijkl', inputType: 'insertText' }))
      await new Promise(r => setTimeout(r, 80))
      return { afterSeed, afterThrottled: readCount() }
    }

    // 1. Single backspace after throttled typing -> +4 only (never leaked 9..12).
    const t1 = await triggerThrottledTyping()
    const beforeBackspace = readCount()
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'Backspace' }))
    await waitFrames()
    const backspaceDelta = readCount() - beforeBackspace

    // 2. Select-all delete after throttled typing -> +4 only.
    const t2 = await triggerThrottledTyping()
    const beforeSelectAll = readCount()
    editor.textContent = ''
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteContentBackward' }))
    await waitFrames()
    const selectAllDelta = readCount() - beforeSelectAll

    // 3. Cut after throttled typing -> +4 only.
    const t3 = await triggerThrottledTyping()
    const beforeCut = readCount()
    editor.innerHTML = '<p><span>cut target</span></p>'
    editor.querySelector('span').firstChild.dispatchEvent(new Event('cut', { bubbles: true }))
    await waitFrames()
    const cutDelta = readCount() - beforeCut

    // 4. Undo after throttled typing -> +4 only (never shake-off).
    const t4 = await triggerThrottledTyping()
    const beforeUndo = readCount()
    editor.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: 'z', metaKey: true }))
    await waitFrames()
    const undoDelta = readCount() - beforeUndo

    return {
      throttledSilent: [t1, t2, t3, t4].every(t => t.afterThrottled === t.afterSeed),
      backspaceDelta,
      selectAllDelta,
      cutDelta,
      undoDelta,
    }
  })

  assert.equal(deltas.throttledSilent, true)
  assert.equal(deltas.backspaceDelta, 4)
  assert.equal(deltas.selectAllDelta, 4)
  assert.equal(deltas.cutDelta, 4)
  assert.equal(deltas.undoDelta, 4)
})

test('Chinese IME flow, delete, real send, and window resize keep horizon and canvas aligned without clipping', async t => {
  const page = await setupPage(t, { width: 1360, height: 860 })

  const imeFlow = await page.evaluate(async () => {
    const editor = document.getElementById('editor')
    const waitFrames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))
    const readCount = () => Number(document.querySelector('canvas.dsh-bloom-typing-canvas')?.dataset.sparkCount ?? '0')

    editor.focus()
    // Pinyin composing -> 0 sparks.
    editor.textContent = 'ni'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: 'ni', inputType: 'insertCompositionText', isComposing: true }))
    await waitFrames()
    const composing = readCount()

    // Esc cancel -> 0 sparks.
    editor.textContent = ''
    editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '' }))
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteByComposition' }))
    await waitFrames()
    const canceled = readCount()

    // Commit Chinese text + trailing input -> single commit burst.
    editor.textContent = '今天天气不错'
    editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '今天天气不错' }))
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, data: '今天天气不错', inputType: 'insertFromComposition' }))
    await waitFrames()
    const committed = readCount()

    // Delete right after IME commit -> +4 delete sparks, no send shake-off.
    await new Promise(r => setTimeout(r, 45))
    editor.textContent = '今天天气不'
    editor.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'deleteContentBackward' }))
    await waitFrames()
    const afterDelete = readCount()

    // Real send -> +14 shake-off sparks.
    await new Promise(r => setTimeout(r, 150))
    editor.setAttribute('contenteditable', 'false')
    editor.setAttribute('data-phase', 'sending')
    await waitFrames()
    const afterSend = readCount()
    editor.setAttribute('data-phase', 'plain')
    editor.setAttribute('contenteditable', 'true')

    return { composing, canceled, committed, afterDelete, afterSend }
  })

  assert.equal(imeFlow.composing, 0)
  assert.equal(imeFlow.canceled, 0)
  assert.ok(imeFlow.committed >= 7 && imeFlow.committed <= 12, `expected single IME commit burst, got ${imeFlow.committed}`)
  assert.equal(imeFlow.afterDelete - imeFlow.committed, 4)
  assert.equal(imeFlow.afterSend - imeFlow.afterDelete, 14)

  // Shrink window while send-burst particles are active -> horizon & canvas stay aligned inside viewport.
  await page.setViewportSize({ width: 820, height: 640 })
  await page.waitForTimeout(160)

  const afterResize = await page.evaluate(() => {
    const cv = document.querySelector('canvas.dsh-bloom-typing-canvas')
    const horizon = document.querySelector('.dsh-bloom-typing-horizon')
    const cardRect = document.getElementById('card').getBoundingClientRect()
    const cvRect = cv.getBoundingClientRect()
    return {
      vw: window.innerWidth,
      vh: window.innerHeight,
      cardLeft: cardRect.left,
      cardTop: cardRect.top,
      horizonLeft: parseFloat(horizon.style.left),
      horizonTop: parseFloat(horizon.style.top),
      cvRect: { left: cvRect.left, top: cvRect.top, right: cvRect.right, bottom: cvRect.bottom },
    }
  })

  assert.ok(Math.abs(afterResize.horizonLeft - afterResize.cardLeft) <= 2)
  assert.ok(Math.abs(afterResize.horizonTop - afterResize.cardTop) <= 2)
  assert.ok(afterResize.cvRect.left >= 0 && afterResize.cvRect.top >= 0)
  assert.ok(afterResize.cvRect.right <= afterResize.vw + 1)
  assert.ok(afterResize.cvRect.bottom <= afterResize.vh + 1)
})
