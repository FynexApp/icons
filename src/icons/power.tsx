'use client'

import { makeIcon } from '../make-icon'
import { draw, move } from '../motions'

/** The button is pressed and the ring closes. */
export const Power = /* @__PURE__ */ makeIcon(
  'Power',
  [
    { tag: 'path', d: 'M12 2v10', part: 'bar' },
    { tag: 'path', d: 'M18.4 6.6a9 9 0 1 1-12.77.04', part: 'ring' },
  ],
  { default: { bar: move(0, 1.5, 0.35), ring: draw(0.1, 0.45) } },
)
