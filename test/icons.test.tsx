import fs from 'node:fs'
import path from 'node:path'

import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import * as Icons from '../src'
import { ICON_CATALOG, ICON_FAMILIES } from '../src/catalog'
import type { AnimatedIcon } from '../src/make-icon'

const ROOT = path.resolve(__dirname, '..')
const ICON_DIR = path.join(ROOT, 'src/icons')

const exported = Object.entries(Icons).filter(
  (entry): entry is [string, AnimatedIcon] => typeof entry[1] === 'function' && 'parts' in entry[1],
)

/** What the grammar allows: transforms, opacity, path length. */
const ALLOWED = new Set(['x', 'y', 'scale', 'scaleX', 'scaleY', 'rotate', 'opacity', 'pathLength', 'transition'])

type Transition = { duration?: number; delay?: number } & Record<string, { duration?: number } | number | undefined>

/** Total length of a gesture, delay included, whatever the shape of the transition. */
function totalDuration(transition: Transition | undefined) {
  if (!transition) return 0
  const own = (transition.duration ?? 0) + (transition.delay ?? 0)
  const nested = Object.values(transition).map((value) => (typeof value === 'object' && value ? (value.duration ?? 0) : 0))
  return Math.max(own, ...nested)
}

/**
 * The second batch of lucide icons, by lucide file name, and the icons ported
 * from the Fynex app. Each one must be exported and listed in the catalog,
 * under its own name or as an alias (`filter-x` is an alias of FunnelX,
 * `sort-asc` of ArrowUpNarrowWide).
 */
const SECOND_BATCH = `
  menu ellipsis ellipsis-vertical grip-vertical log-in log-out arrow-down-right arrow-down-left
  arrow-up-left move-right undo-2 redo-2 maximize-2 minimize-2 zoom-in zoom-out filter-x sort-asc
  heart-off star-off pin pin-off flag paperclip printer scissors archive inbox folder folder-open
  folder-plus file file-plus file-down file-spreadsheet clipboard clipboard-check message-circle
  message-square phone mic mic-off camera video play pause circle-play skip-forward volume-x
  bell-plus at-sign hash map map-pin navigation compass route locate wifi wifi-off battery cloud
  cloud-off cloud-upload cloud-download umbrella snowflake thermometer shopping-cart shopping-bag
  store truck package box receipt percent euro pound-sterling japanese-yen swiss-franc bitcoin
  hand-coins badge-dollar-sign badge-percent vault banknote-arrow-up chart-area chart-bar
  chart-bar-big chart-no-axes-column chart-no-axes-combined chart-network chart-scatter
  trending-down trending-up-down users user-plus user-minus user-check user-x contact handshake key
  key-round fingerprint scan-face lock-open shield-off sliders-vertical toggle-left toggle-right
  list-ordered list-plus list-todo grid-3x3 columns-2 rows-2 kanban timer alarm-clock hourglass
  calendar-range calendar-x sparkle wand-sparkles lightbulb award trophy medal ticket party-popper
`.trim().split(/\s+/)
const FYNEX_PORTS = ['Currency', 'EarthAmericas', 'EarthAsia', 'EarthEurope', 'Euro', 'EuroArea', 'JapaneseYen', 'Krona', 'Map', 'Percent', 'PoundSterling', 'SwissFranc', 'Ribbon', 'Maximize2']

/** The third batch, by lucide file name: the icons of the Fynex control center app. */
const CONTROL_CENTER = `
  hard-drive laptop link network pc-case power power-off radar radio router scroll-text smartphone
  square-terminal sunrise watch
`.trim().split(/\s+/)

/** `grid-3x3` becomes `Grid3x3`, as lucide names it. */
const pascal = (slug: string) => slug.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())

describe('icon set', () => {
  it('exports a component for every catalog entry, and nothing outside the catalog', () => {
    const canonical = new Set(exported.map(([, icon]) => icon.displayName))
    expect([...canonical].sort()).toEqual(ICON_CATALOG.map((item) => item.name).sort())
    for (const item of ICON_CATALOG) {
      const icon = (Icons as Record<string, unknown>)[item.name]
      expect(icon, item.name).toBeDefined()
      expect(ICON_FAMILIES[item.family], item.name).toBeDefined()
      expect(item.motion.length, `${item.name} describes its motion`).toBeGreaterThan(8)
      for (const alias of item.aliases) expect((Icons as Record<string, unknown>)[alias], alias).toBe(icon)
    }
  })

  it('describes every icon in French too, with search keywords in both languages', () => {
    for (const item of ICON_CATALOG) {
      expect(item.motionFr.length, `${item.name} describes its motion in French`).toBeGreaterThan(8)
      expect(item.motionFr, item.name).not.toBe(item.motion)
      for (const lang of ['en', 'fr'] as const) {
        const words = item.keywords[lang]
        expect(words.length, `${item.name} has ${lang} keywords`).toBeGreaterThanOrEqual(2)
        expect(new Set(words).size, `${item.name} repeats a ${lang} keyword`).toBe(words.length)
        for (const word of words) expect(word, `${item.name}: "${word}"`).toMatch(/^\S(.*\S)?$/)
      }
      // English stays plain ASCII; only French words carry accents.
      for (const word of item.keywords.en) expect(word, `${item.name}: "${word}"`).toMatch(/^[ -~]+$/)
    }
  })

  it('names every original drawing in the lucide license notice, which covers all the other shapes', () => {
    const notice = fs.readFileSync(path.join(ROOT, 'LICENSE-lucide.md'), 'utf8')
    const originals = ICON_CATALOG.filter((item) => item.original)
    expect(originals.length).toBeGreaterThan(0)
    for (const item of originals) expect(notice, item.name).toContain(`\`${item.name}\``)
  })

  it('exports every icon of the second batch and lists it in the catalog', () => {
    expect(SECOND_BATCH).toHaveLength(131)
    const listed = new Set(ICON_CATALOG.flatMap((item) => [item.name, ...item.aliases]))
    for (const name of [...SECOND_BATCH.map(pascal), ...FYNEX_PORTS]) {
      expect((Icons as Record<string, unknown>)[name], `${name} is exported`).toBeDefined()
      expect(listed.has(name), `${name} is in the catalog`).toBe(true)
    }
  })

  it('exports every icon of the control center batch and lists it in the catalog', () => {
    expect(CONTROL_CENTER).toHaveLength(15)
    const listed = new Set(ICON_CATALOG.flatMap((item) => [item.name, ...item.aliases]))
    for (const name of CONTROL_CENTER.map(pascal)) {
      expect((Icons as Record<string, unknown>)[name], `${name} is exported`).toBeDefined()
      expect(listed.has(name), `${name} is in the catalog`).toBe(true)
    }
  })

  it('has unique names, slugs and aliases', () => {
    const names = ICON_CATALOG.flatMap((item) => [item.name, ...item.aliases])
    expect(new Set(names).size).toBe(names.length)
    const slugs = ICON_CATALOG.map((item) => item.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('has one file per catalog entry, named after its slug', () => {
    const files = fs
      .readdirSync(ICON_DIR)
      .filter((file) => file !== 'index.ts')
      .map((file) => file.replace(/\.tsx$/, ''))
      .sort()
    expect(files).toEqual(ICON_CATALOG.map((item) => item.slug).sort())
    for (const item of ICON_CATALOG) {
      const source = fs.readFileSync(path.join(ICON_DIR, `${item.slug}.tsx`), 'utf8')
      expect(source, item.slug).toContain(`export const ${item.name} = /* @__PURE__ */ makeIcon(`)
    }
  })

  it('keeps every icon file self-contained, client-side and free of lucide', () => {
    for (const file of fs.readdirSync(ICON_DIR).filter((name) => name.endsWith('.tsx'))) {
      const source = fs.readFileSync(path.join(ICON_DIR, file), 'utf8')
      expect(source.startsWith("'use client'\n"), file).toBe(true)
      const imports = [...source.matchAll(/from '([^']+)'/g)].map((match) => match[1])
      for (const specifier of imports) expect(['../make-icon', '../motions'], `${file}: ${specifier}`).toContain(specifier)
    }
  })

  it.each(exported)('%s renders on the 24 grid with at least one animated part', (name, Icon) => {
    const { container } = render(<Icon />)
    const svg = container.querySelector('svg')!
    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24')
    expect(svg.getAttribute('width')).toBe('24')
    expect(svg.children.length).toBe(Icon.parts.length)
    expect(Icon.parts.length).toBeGreaterThan(0)
    expect(Icon.displayName, name).toBeTruthy()

    const animations = Icon.animations.default
    const partNames = new Set(Icon.parts.map((part) => part.part).filter(Boolean))
    const animated = Object.keys(animations)
    expect(animated.length, `${name} has at least one animated part`).toBeGreaterThan(0)
    // No orphan variant, no part without a variant.
    for (const key of animated) expect(key === 'group' || partNames.has(key), `${name}.${key}`).toBe(true)
    for (const part of partNames) expect(animations[part as string], `${name}.${part}`).toBeDefined()

    for (const [key, variants] of Object.entries(animations)) {
      const animate = variants.animate as Record<string, unknown>
      const initial = variants.initial as Record<string, unknown>
      expect(animate, `${name}.${key}`).toBeDefined()
      for (const property of Object.keys(animate)) expect(ALLOWED.has(property), `${name}.${key}.${property}`).toBe(true)
      // Every animated property has its resting value, otherwise the icon never comes back.
      for (const property of Object.keys(animate)) {
        if (property !== 'transition') expect(initial[property], `${name}.${key}.${property} at rest`).toBeDefined()
      }
      const duration = totalDuration(animate.transition as Transition)
      expect(duration, `${name}.${key} lasts ${duration}s`).toBeGreaterThanOrEqual(0.2)
      expect(duration, `${name}.${key} lasts ${duration}s`).toBeLessThanOrEqual(0.8)
    }
  })
})
