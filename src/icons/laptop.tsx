'use client'

import { makeIcon } from '../make-icon'
import { draw } from '../motions'

/** The hinge draws itself across the base. */
export const Laptop = /* @__PURE__ */ makeIcon(
  'Laptop',
  [
    { tag: 'path', d: 'M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z' },
    { tag: 'path', d: 'M20.054 15.987H3.946', part: 'hinge' },
  ],
  { default: { hinge: draw(0, 0.45) } },
)
