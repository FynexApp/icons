'use client'

import { makeIcon } from '../make-icon'
import { appear, blink } from '../motions'

/** The waves light up and the port lights blink. */
export const Router = /* @__PURE__ */ makeIcon(
  'Router',
  [
    { tag: 'rect', width: 20, height: 8, x: 2, y: 14, rx: 2 },
    { tag: 'path', d: 'M6.01 18H6', part: 'led1' },
    { tag: 'path', d: 'M10.01 18H10', part: 'led2' },
    { tag: 'path', d: 'M15 10v4' },
    { tag: 'path', d: 'M17.84 7.17a4 4 0 0 0-5.66 0', part: 'w1' },
    { tag: 'path', d: 'M20.66 4.34a8 8 0 0 0-11.31 0', part: 'w2' },
  ],
  { default: { w1: appear(0, 0.25), w2: appear(0.12, 0.25), led1: blink(0.1), led2: blink(0.25) } },
)
