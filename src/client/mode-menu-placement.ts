/** Placement geometry for keeping the mode dropdown anchored in-place below its trigger. */

export interface ModeMenuPlacement {
  readonly side: 'bottom' | 'top'
  readonly bodyMaxHeight: number
}

export interface ModeMenuPlacementOptions {
  /** Maximum outer card height before scrolling options internally. */
  readonly maxCardHeight?: number
  /** Minimum height below the trigger required to keep opening downward. */
  readonly minBelowHeight?: number
  /** Viewport edge inset matching ui-primitives Menu's portal bottom/top margin. */
  readonly edgeMargin?: number
  /** Gap between the trigger edge and the menu card. */
  readonly anchorGap?: number
  /** Vertical padding, border, and subpixel buffer between menuBody and outer portal card. */
  readonly chromeAllowance?: number
}

const DEFAULT_MAX_CARD_HEIGHT = 368
const DEFAULT_MIN_BELOW_HEIGHT = 176
const DEFAULT_EDGE_MARGIN = 12
const DEFAULT_ANCHOR_GAP = 4
const DEFAULT_CHROME_ALLOWANCE = 22
const MIN_BODY_HEIGHT = 96

/**
 * Compute dropdown direction and body max-height so the portaled menu always
 * fits inside its anchor's inset-modified containing block instead of falling
 * back to `--dsh-menu-window` at the top of the viewport.
 */
export function computeModeMenuPlacement(
  triggerRect: Pick<DOMRectReadOnly, 'top' | 'bottom'>,
  viewportHeight: number,
  options: ModeMenuPlacementOptions = {},
): ModeMenuPlacement {
  const maxCardHeight = options.maxCardHeight ?? DEFAULT_MAX_CARD_HEIGHT
  const minBelowHeight = options.minBelowHeight ?? DEFAULT_MIN_BELOW_HEIGHT
  const edgeMargin = options.edgeMargin ?? DEFAULT_EDGE_MARGIN
  const anchorGap = options.anchorGap ?? DEFAULT_ANCHOR_GAP
  const chromeAllowance = options.chromeAllowance ?? DEFAULT_CHROME_ALLOWANCE

  const safeViewport = Number.isFinite(viewportHeight) && viewportHeight > 0 ? viewportHeight : 800
  const spaceBelow = Math.floor(safeViewport - triggerRect.bottom - anchorGap - edgeMargin)
  const spaceAbove = Math.floor(triggerRect.top - anchorGap - edgeMargin)

  const side: 'bottom' | 'top' = spaceBelow < minBelowHeight && spaceAbove > spaceBelow ? 'top' : 'bottom'
  const available = Math.max(0, side === 'bottom' ? spaceBelow : spaceAbove)
  const cappedCardHeight = Math.min(maxCardHeight, available)
  const bodyMaxHeight = Math.max(MIN_BODY_HEIGHT, cappedCardHeight - chromeAllowance)
  return { side, bodyMaxHeight }
}
