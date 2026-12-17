'use client'

import { makeIcon } from '../make-icon'
import { blink, spin } from '../motions'

/** The beam sweeps a full turn and the blips flash. */
export const Radar = /* @__PURE__ */ makeIcon(
  'Radar',
  [
    { tag: 'path', d: 'M19.07 4.93A10 10 0 0 0 6.99 3.34' },
    { tag: 'path', d: 'M4 6h.01', part: 'blip1' },
    { tag: 'path', d: 'M2.29 9.62A10 10 0 1 0 21.31 8.35' },
    { tag: 'path', d: 'M16.24 7.76A6 6 0 1 0 8.23 16.67' },
    { tag: 'path', d: 'M12 18h.01', part: 'blip2' },
    { tag: 'path', d: 'M17.99 11.66A6 6 0 0 1 15.77 16.67' },
    { tag: 'circle', cx: 12, cy: 12, r: 2 },
    { tag: 'path', d: 'm13.41 10.59 5.66-5.66', part: 'beam' },
  ],
  { default: { beam: spin(360, 0.7), blip1: blink(0.1), blip2: blink(0.3) } },
  { origins: { beam: [12, 12] } },
)
