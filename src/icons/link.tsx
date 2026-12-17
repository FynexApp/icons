'use client'

import { makeIcon } from '../make-icon'
import { move } from '../motions'

/** The two links pull apart and click back together. */
export const Link = /* @__PURE__ */ makeIcon(
  'Link',
  [
    { tag: 'path', d: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71', part: 'top' },
    { tag: 'path', d: 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71', part: 'bottom' },
  ],
  { default: { top: move(1, -1), bottom: move(-1, 1) } },
)
