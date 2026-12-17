'use client'

import { makeIcon } from '../make-icon'
import { appear, draw } from '../motions'

/** The links draw themselves, then the nodes appear. */
export const Network = /* @__PURE__ */ makeIcon(
  'Network',
  [
    { tag: 'rect', x: 16, y: 16, width: 6, height: 6, rx: 1, part: 'right' },
    { tag: 'rect', x: 2, y: 16, width: 6, height: 6, rx: 1, part: 'left' },
    { tag: 'rect', x: 9, y: 2, width: 6, height: 6, rx: 1 },
    { tag: 'path', d: 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3', part: 'branch' },
    { tag: 'path', d: 'M12 12V8', part: 'trunk' },
  ],
  { default: { trunk: draw(0, 0.2), branch: draw(0.15, 0.3), left: appear(0.4, 0.25), right: appear(0.4, 0.25) } },
)
