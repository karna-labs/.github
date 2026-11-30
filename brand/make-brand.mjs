// Generates the KARNA logo family as SVG files.
//
//   node make-brand.mjs <out-dir> <ibm-plex-sans-files-dir>
//
// The mark is a K: a stem, and a sun with two rays for the arms. Every
// product of the family keeps the K and the sun, and marks itself with a
// figure cut out of the sun and with the colour of its tile.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import opentype from 'opentype.js'

const [outDir, fontDir] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })

const font = (weight) => {
  const b = readFileSync(path.join(fontDir, `ibm-plex-sans-latin-${weight}-normal.woff`))
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))
}
const SEMIBOLD = font(600)
const REGULAR = font(400)

const n = (v) => String(Math.round(v * 100) / 100)

// ---------------------------------------------------------------------------
// Colours

const C = {
  light: '#EDE9E0', // the K on dark grounds
  ink: '#15141B', // the K on light grounds
  sunTop: '#FFD45C',
  sunBottom: '#F0862A',
  amber: '#F2A73B',
  amberOnLight: '#B8650F',
}

// Each product is an hour of the same sky: the colour of its tile.
export const PRODUCTS = {
  labs: { name: 'Labs', title: 'KARNA Labs', tile: ['#24213A', '#0B0B0D'], about: 'The organisation' },
  os: { name: 'OS', title: 'KARNA OS', tile: ['#3B2560', '#120E24'], about: 'The operating system' },
  core: { name: 'Core', title: 'KARNA Core', tile: ['#5A2416', '#1C0C08'], about: 'The core of the system' },
  apps: { name: 'Apps', title: 'KARNA Apps', tile: ['#0F4A44', '#06201E'], about: 'The apps' },
  website: { name: 'Website', title: 'KARNA Website', tile: ['#123B6B', '#081629'], about: 'The website' },
  ide: { name: 'IDE', title: 'KARNA IDE', tile: ['#4A1E5E', '#170A22'], about: 'The IDE (planned)' },
  tools: { name: 'Tools', title: 'KARNA Tools', tile: ['#2F4416', '#0F1707'], about: 'The command-line tool (planned)' },
}

// ---------------------------------------------------------------------------
// The mark, in a 64-unit box

const STEM = { x: 9.5, y: 10, w: 10, h: 44 }
const SUN = { cx: 32, cy: 32, r: 10 }
const ARM = { width: 10, from: 16.5, to: 29 }
const ANGLE = (45 * Math.PI) / 180

function armPath(sign) {
  const dx = Math.cos(ANGLE)
  const dy = Math.sin(ANGLE) * sign
  const a = [SUN.cx + dx * ARM.from, SUN.cy + dy * ARM.from]
  const b = [SUN.cx + dx * ARM.to, SUN.cy + dy * ARM.to]
  return `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`
}

// The figure each product cuts out of the sun, drawn in black inside a mask.
function cutout(product) {
  const { cx, cy, r } = SUN
  const s = 'stroke="#000" fill="none" stroke-linecap="round" stroke-linejoin="round"'
  switch (product) {
    case 'os': // the horizon: the sun rising
      return `<rect x="${n(cx - r - 1)}" y="${n(cy + 2.1)}" width="${n(2 * r + 2)}" height="2.1" fill="#000"/>`
    case 'core': // a ring around a core
      return `<circle cx="${cx}" cy="${cy}" r="4.7" ${s} stroke-width="1.9"/>`
    case 'apps': // four tiles
      return `<rect x="${n(cx - 0.95)}" y="${n(cy - r - 1)}" width="1.9" height="${n(2 * r + 2)}" fill="#000"/><rect x="${n(cx - r - 1)}" y="${n(cy - 0.95)}" width="${n(2 * r + 2)}" height="1.9" fill="#000"/>`
    case 'website': // a globe
      return `<ellipse cx="${cx}" cy="${cy}" rx="3.6" ry="${n(r + 1)}" ${s} stroke-width="1.7"/><path d="M${n(cx - r - 1)} ${cy}H${n(cx + r + 1)}" ${s} stroke-width="1.7"/>`
    case 'ide': // code
      return `<path d="M${n(cx - 2.6)} ${n(cy - 3.6)}L${n(cx - 6)} ${cy}L${n(cx - 2.6)} ${n(cy + 3.6)}M${n(cx + 2.6)} ${n(cy - 3.6)}L${n(cx + 6)} ${cy}L${n(cx + 2.6)} ${n(cy + 3.6)}" ${s} stroke-width="1.8"/>`
    case 'tools': // a prompt
      return `<path d="M${n(cx - 5.2)} ${n(cy - 3.6)}L${n(cx - 1.6)} ${cy}L${n(cx - 5.2)} ${n(cy + 3.6)}M${n(cx + 0.6)} ${n(cy + 3.9)}H${n(cx + 5.6)}" ${s} stroke-width="1.8"/>`
    default:
      return ''
  }
}

let uid = 0
/** The mark's drawing (no root element), for a K of the given colour. */
function markBody(product, kColor) {
  const id = `k${++uid}`
  const cut = cutout(product)
  const mask = cut
    ? `<mask id="${id}m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/>${cut}</mask>`
    : ''
  return [
    `<defs><linearGradient id="${id}s" x1="${n(SUN.cx - SUN.r)}" y1="${n(SUN.cy - SUN.r)}" x2="${n(SUN.cx + SUN.r)}" y2="${n(SUN.cy + SUN.r)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.sunTop}"/><stop offset="1" stop-color="${C.sunBottom}"/></linearGradient>${mask}</defs>`,
    `<rect x="${STEM.x}" y="${STEM.y}" width="${STEM.w}" height="${STEM.h}" rx="${STEM.w / 2}" fill="${kColor}"/>`,
    `<path d="${armPath(-1)}${armPath(1)}" stroke="${kColor}" stroke-width="${ARM.width}" stroke-linecap="round"/>`,
    `<circle cx="${SUN.cx}" cy="${SUN.cy}" r="${SUN.r}" fill="url(#${id}s)"${mask ? ` mask="url(#${id}m)"` : ''}/>`,
  ].join('')
}

const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}" width="${n(w)}" height="${n(h)}" fill="none" role="img" aria-label="${title}"><title>${title}</title>${body}</svg>\n`

/** The mark on its own, for a dark or a light ground, or in the colour of the text around it. */
function mark(product, ground) {
  const k = ground === 'dark' ? C.light : ground === 'light' ? C.ink : 'currentColor'
  return svg(64, 64, markBody(product, k), PRODUCTS[product].title)
}

/** The mark on its tile: the app icon and the avatar. */
function tile(product, { radius = 15, scale = 0.74, horizon = true } = {}) {
  const [top, bottom] = PRODUCTS[product].tile
  const id = `t${++uid}`
  const off = (64 - 64 * scale) / 2
  // The ground of the Udaya design: a band of earth below a curved horizon,
  // lit along its edge by the sun.
  const ground = horizon
    ? `<path d="M-4 60Q32 47 68 60V68H-4Z" fill="#000" fill-opacity=".38"/><path d="M-4 60Q32 47 68 60" stroke="${C.amber}" stroke-opacity=".7" stroke-width="1.1"/>`
    : ''
  // The sun's glow, behind the mark.
  const gx = off + SUN.cx * scale
  const gy = off - 1.5 + SUN.cy * scale
  const glow = `<radialGradient id="${id}g" cx="${n(gx)}" cy="${n(gy)}" r="24" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.amber}" stop-opacity=".42"/><stop offset=".45" stop-color="${C.amber}" stop-opacity=".12"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>`
  return svg(
    64,
    64,
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient><clipPath id="${id}c"><rect width="64" height="64" rx="${radius}"/></clipPath>${glow}</defs>` +
      `<g clip-path="url(#${id}c)"><rect width="64" height="64" fill="url(#${id})"/><rect width="64" height="64" fill="url(#${id}g)"/>${ground}</g>` +
      `<g transform="translate(${n(off)} ${n(off - 1.5)}) scale(${scale})">${markBody(product, C.light)}</g>`,
    PRODUCTS[product].title,
  )
}

// ---------------------------------------------------------------------------
// Lettering

function textPath(fontFace, text, x, baseline, size, tracking, fill) {
  let pen = x
  const parts = []
  const glyphs = fontFace.stringToGlyphs(text)
  glyphs.forEach((g, i) => {
    const p = g.getPath(pen, baseline, size)
    parts.push(p.toPathData(2))
    pen += (g.advanceWidth / fontFace.unitsPerEm) * size
    if (i < glyphs.length - 1) {
      pen += (fontFace.getKerningValue(g, glyphs[i + 1]) / fontFace.unitsPerEm) * size
      pen += tracking * size
    }
  })
  return { d: `<path d="${parts.join('')}" fill="${fill}"/>`, end: pen }
}

/** The mark, "KARNA" and the product's name, on one line. */
function lockup(product, ground) {
  const k = ground === 'dark' ? C.light : C.ink
  const accent = ground === 'dark' ? C.amber : C.amberOnLight
  const size = 30
  const baseline = 32 + size * 0.36
  const word = textPath(SEMIBOLD, 'KARNA', 74, baseline, size, 0.06, k)
  const name = textPath(REGULAR, PRODUCTS[product].name, word.end + size * 0.34, baseline, size, 0.02, accent)
  const width = name.end + 6
  return svg(width, 64, markBody(product, k) + word.d + name.d, PRODUCTS[product].title)
}

/** "KARNA" alone, beside the mark, for places where the product is clear. */
function wordmark(ground) {
  const k = ground === 'dark' ? C.light : C.ink
  const size = 30
  const word = textPath(SEMIBOLD, 'KARNA', 74, 32 + size * 0.36, size, 0.06, k)
  return svg(word.end + 6, 64, markBody('labs', k) + word.d, 'KARNA')
}

// ---------------------------------------------------------------------------
// Files

for (const product of Object.keys(PRODUCTS)) {
  const dir = path.join(outDir, product)
  mkdirSync(dir, { recursive: true })
  writeFileSync(path.join(dir, 'mark-dark.svg'), mark(product, 'dark'))
  writeFileSync(path.join(dir, 'mark-light.svg'), mark(product, 'light'))
  writeFileSync(path.join(dir, 'icon.svg'), tile(product))
  writeFileSync(path.join(dir, 'logo-dark.svg'), lockup(product, 'dark'))
  writeFileSync(path.join(dir, 'logo-light.svg'), lockup(product, 'light'))
}
writeFileSync(path.join(outDir, 'wordmark-dark.svg'), wordmark('dark'))
writeFileSync(path.join(outDir, 'wordmark-light.svg'), wordmark('light'))
// The avatar: a square tile with no rounding (GitHub rounds it itself).
writeFileSync(path.join(outDir, 'labs', 'avatar.svg'), tile('labs', { radius: 0 }))
// For the website: the mark in the text's colour, and app icons that fill
// their square (the system rounds or masks them; a maskable icon keeps the
// mark inside the middle 80 per cent).
for (const product of Object.keys(PRODUCTS)) {
  writeFileSync(path.join(outDir, product, 'mark-current.svg'), mark(product, 'current'))
  writeFileSync(path.join(outDir, product, 'icon-square.svg'), tile(product, { radius: 0 }))
  writeFileSync(path.join(outDir, product, 'icon-maskable.svg'), tile(product, { radius: 0, scale: 0.6 }))
}
writeFileSync(path.join(outDir, 'products.json'), JSON.stringify(PRODUCTS, null, 2))
console.log('written to', outDir)
