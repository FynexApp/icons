'use client'

import { makeIcon } from '../make-icon'
import { blink } from '../motions'

/** The power light blinks. */
export const PcCase = /* @__PURE__ */ makeIcon(
  'PcCase',
  [
    { tag: 'rect', width: 14, height: 20, x: 5, y: 2, rx: 2 },
    { tag: 'path', d: 'M15 14h.01', part: 'led' },
    { tag: 'path', d: 'M9 6h6' },
    { tag: 'path', d: 'M9 10h6' },
  ],
  { default: { led: blink(0, 0.5) } },
)
