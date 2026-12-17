'use client'

import { makeIcon } from '../make-icon'
import { appear } from '../motions'

/** The waves broadcast from the inside out. */
export const Radio = /* @__PURE__ */ makeIcon(
  'Radio',
  [
    { tag: 'path', d: 'M4.9 19.1C1 15.2 1 8.8 4.9 4.9', part: 'outerLeft' },
    { tag: 'path', d: 'M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5', part: 'innerLeft' },
    { tag: 'circle', cx: 12, cy: 12, r: 2 },
    { tag: 'path', d: 'M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5', part: 'innerRight' },
    { tag: 'path', d: 'M19.1 4.9C23 8.8 23 15.1 19.1 19', part: 'outerRight' },
  ],
  { default: { innerLeft: appear(0, 0.25), innerRight: appear(0, 0.25), outerLeft: appear(0.12, 0.25), outerRight: appear(0.12, 0.25) } },
)
