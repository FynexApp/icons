'use client'

import { makeIcon } from '../make-icon'
import { draw } from '../motions'

/** The slash draws itself across the button. */
export const PowerOff = /* @__PURE__ */ makeIcon(
  'PowerOff',
  [
    { tag: 'path', d: 'M18.36 6.64A9 9 0 0 1 20.77 15' },
    { tag: 'path', d: 'M6.16 6.16a9 9 0 1 0 12.68 12.68' },
    { tag: 'path', d: 'M12 2v4' },
    { tag: 'path', d: 'm2 2 20 20', part: 'slash' },
  ],
  { default: { slash: draw(0, 0.45) } },
)
