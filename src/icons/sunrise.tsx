'use client'

import { makeIcon } from '../make-icon'
import { appear, move } from '../motions'

/** The arrow climbs and the sun rises over the horizon. */
export const Sunrise = /* @__PURE__ */ makeIcon(
  'Sunrise',
  [
    { tag: 'path', d: 'M12 2v8', part: 'arrow' },
    { tag: 'path', d: 'm4.93 10.93 1.41 1.41', part: 'rays' },
    { tag: 'path', d: 'M2 18h2' },
    { tag: 'path', d: 'M20 18h2' },
    { tag: 'path', d: 'm19.07 10.93-1.41 1.41', part: 'rays' },
    { tag: 'path', d: 'M22 22H2' },
    { tag: 'path', d: 'm8 6 4-4 4 4', part: 'arrow' },
    { tag: 'path', d: 'M16 18a4 4 0 0 0-8 0', part: 'sun' },
  ],
  { default: { arrow: move(0, -1.5, 0.45), sun: move(0, -1, 0.45, 0.05), rays: appear(0.15, 0.3) } },
)
