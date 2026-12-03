import assert from 'node:assert/strict'
import test from 'node:test'
import { computeModeMenuPlacement } from '../src/client/mode-menu-placement.ts'

test('keeps home work-mode dropdown below trigger with bounded height on typical desktop viewports', () => {
  const result = computeModeMenuPlacement({ top: 380, bottom: 408 }, 860)
  assert.equal(result.side, 'bottom')
  // Must stay strictly inside the 436px IMCB below the trigger, capped around 346px body
  assert.equal(result.bodyMaxHeight, 346)
})

test('shrinks body height to fit below trigger on medium viewports instead of jumping to window top', () => {
  const result = computeModeMenuPlacement({ top: 330, bottom: 358 }, 640)
  assert.equal(result.side, 'bottom')
  // Available IMCB below trigger is 640 - 358 - 16 = 266; body + card chrome stays inside IMCB
  assert.equal(result.bodyMaxHeight, 244)
  assert.ok(result.bodyMaxHeight + 14 < 640 - 358 - 16)
})

test('flips cleanly above trigger only when space below is critically short and above has more room', () => {
  const result = computeModeMenuPlacement({ top: 350, bottom: 378 }, 500)
  assert.equal(result.side, 'top')
  // Space above is 350 - 16 = 334; body stays strictly within IMCB above trigger
  assert.equal(result.bodyMaxHeight, 312)
  assert.ok(result.bodyMaxHeight + 14 < 350 - 16)
})

test('caps tall sidebar dropdown height and handles degenerate viewport values safely', () => {
  const sidebar = computeModeMenuPlacement({ top: 56, bottom: 90 }, 900)
  assert.equal(sidebar.side, 'bottom')
  assert.equal(sidebar.bodyMaxHeight, 346)

  const tiny = computeModeMenuPlacement({ top: 10, bottom: 40 }, 80)
  assert.equal(tiny.side, 'bottom')
  assert.equal(tiny.bodyMaxHeight, 96)
})
