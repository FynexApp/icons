'use client'

import { makeIcon } from '../make-icon'
import { draw } from '../motions'

/** The lines of text write themselves. */
export const ScrollText = /* @__PURE__ */ makeIcon(
  'ScrollText',
  [
    { tag: 'path', d: 'M15 12h-5', part: 'line2' },
    { tag: 'path', d: 'M15 8h-5', part: 'line1' },
    { tag: 'path', d: 'M19 17V5a2 2 0 0 0-2-2H4' },
    { tag: 'path', d: 'M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3' },
  ],
  { default: { line1: draw(0, 0.3), line2: draw(0.15, 0.3) } },
)
