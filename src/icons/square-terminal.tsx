'use client'

import { makeIcon } from '../make-icon'
import { blink, move } from '../motions'

/** The prompt nudges forward and the cursor blinks. */
export const SquareTerminal = /* @__PURE__ */ makeIcon(
  'SquareTerminal',
  [
    { tag: 'path', d: 'm7 11 2-2-2-2', part: 'prompt' },
    { tag: 'path', d: 'M11 13h4', part: 'cursor' },
    { tag: 'rect', width: 18, height: 18, x: 3, y: 3, rx: 2, ry: 2 },
  ],
  { default: { prompt: move(1, 0), cursor: blink(0.15) } },
)
