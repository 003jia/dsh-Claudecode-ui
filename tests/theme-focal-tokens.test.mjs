import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const clientDir = join(dirname(fileURLToPath(import.meta.url)), '../src/client')
const readCss = (name) => readFileSync(join(clientDir, name), 'utf8')

test('design.css defines white light surfaces and distinct focal button accent tokens for both themes', () => {
  const css = readCss('design.css')
  for (const token of [
    '--claude-canvas: #ffffff;',
    '--claude-sidebar: #ffffff;',
    '--claude-ambient-glow: none;',
    '--claude-canvas: #1e1d1a;',
    '--claude-focus-accent: #d95f39;',
    '--claude-focus-accent: #ee7f58;',
    '--claude-focus-soft:',
    '--claude-focus-glow:',
    '--claude-ambient-glow:',
    '--claude-ease-fluid:',
  ]) {
    assert.ok(css.includes(token), `Expected design.css to define ${token}`)
  }
  assert.match(css, /:focus-visible\s*\{[^}]*--claude-focus-accent/s)
  assert.match(css, /button\[aria-expanded='true'\][^{]*\{[^}]*--claude-focus-soft/s)
  assert.match(css, /\[data-row-key\^='session:'\]\[aria-selected='true'\][^{]*\{[^}]*--claude-focus-accent/s)
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/)
})

test('focal primary buttons and fluid motion hooks are wired across composer, shell, mode menu, context, and task runtime', () => {
  const composer = readCss('composer-v2.css')
  assert.ok(composer.includes('background: var(--claude-focus-accent);'))
  assert.ok(composer.includes('@keyframes claude-focal-pulse'))
  assert.ok(composer.includes('transform: rotate(90deg);'))

  const shell = readCss('shell.module.css')
  assert.ok(!shell.includes('.suggestion:last-child'), 'Legacy list border-bottom: 0 should not clip last suggestion card')
  assert.ok(shell.includes('--claude-focus-accent'))

  const modeMenu = readCss('mode-menu.module.css')
  assert.ok(modeMenu.includes("background: var(--claude-focus-accent, var(--claude-accent));"))

  const context = readCss('context-window.module.css')
  assert.ok(!context.includes('--context-surface: #292722;'), 'Dark context panel should inherit theme tokens instead of hardcoded gray')
  assert.ok(context.includes('var(--claude-focus-accent'))

  const runtime = readCss('task-runtime.module.css')
  assert.ok(runtime.includes('background: var(--claude-focus-accent);'))
})
