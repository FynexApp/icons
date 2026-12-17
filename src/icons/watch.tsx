'use client'

import { makeIcon } from '../make-icon'
import { spin } from '../motions'

/** The hands go round once. */
export const Watch = /* @__PURE__ */ makeIcon(
  'Watch',
  [
    { tag: 'circle', cx: 12, cy: 12, r: 6 },
    { tag: 'polyline', points: '12 10 12 12 13 13', part: 'hands' },
    { tag: 'path', d: 'm16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05' },
    { tag: 'path', d: 'm7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05' },
  ],
  { default: { hands: spin(360) } },
  { origins: { hands: [12, 12] } },
)
