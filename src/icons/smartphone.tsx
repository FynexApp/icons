'use client'

import { makeIcon } from '../make-icon'
import { shake } from '../motions'

/** The phone buzzes. */
export const Smartphone = /* @__PURE__ */ makeIcon(
  'Smartphone',
  [
    { tag: 'rect', width: 14, height: 20, x: 5, y: 2, rx: 2, ry: 2 },
    { tag: 'path', d: 'M12 18h.01' },
  ],
  { default: { group: shake(1) } },
)
