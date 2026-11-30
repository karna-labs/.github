// Renders the PNG files of the KARNA logo family from its SVG files, with
// Google Chrome in headless mode (nothing else to install).
//
//   node render.mjs <brand-dir> <ibm-plex-sans-files-dir>
//
// CHROME names the Chrome executable when it is not in the usual place.

import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const [brandDir, fontDir] = process.argv.slice(2).map((p) => path.resolve(p))
const CHROME =
  process.env.CHROME ??
  (process.platform === 'darwin'
    ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
    : 'google-chrome')
const work = mkdtempSync(path.join(tmpdir(), 'karna-brand-'))
const PRODUCTS = JSON.parse(readFileSync(path.join(brandDir, 'products.json'), 'utf8'))
mkdirSync(path.join(brandDir, 'web'), { recursive: true })

/** Screenshots a page of the given size into a PNG file. */
function shoot(html, out, width, height, { opaque = false } = {}) {
  const page = path.join(work, 'page.html')
  writeFileSync(page, html)
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
    ...(opaque ? [] : ['--default-background-color=00000000']),
    `--screenshot=${out}`,
    pathToFileURL(page).href,
  ], { stdio: 'ignore' })
  console.log(path.relative(brandDir, out))
}

/** One SVG file drawn at the given size. */
function png(svgFile, out, size, opaque = false) {
  const src = pathToFileURL(path.join(brandDir, svgFile)).href
  shoot(`<!doctype html><style>html,body{margin:0;background:transparent}img{display:block}</style><img src="${src}" width="${size}" height="${size}">`, path.join(brandDir, out), size, size, { opaque })
}

for (const product of Object.keys(PRODUCTS)) {
  png(`${product}/icon.svg`, `${product}/icon-512.png`, 512)
}
png('labs/avatar.svg', 'labs/avatar-500.png', 500, true)

// The website's icons, from the KARNA OS tile.
png('os/icon.svg', 'web/favicon-32.png', 32)
png('os/icon-square.svg', 'web/apple-touch-icon.png', 180, true)
png('os/icon-maskable.svg', 'web/icon-192.png', 192, true)
png('os/icon-maskable.svg', 'web/icon-512.png', 512, true)

// The link preview: the KARNA OS logo, one line about it, and the family.
const font = (w) => pathToFileURL(path.join(fontDir, `ibm-plex-sans-latin-${w}-normal.woff`)).href
const file = (p) => pathToFileURL(path.join(brandDir, p)).href
const family = ['labs', 'os', 'core', 'apps', 'website']
shoot(
  `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Plex;font-weight:400;src:url(${font(400)})}
@font-face{font-family:Plex;font-weight:500;src:url(${font(500)})}
html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;font-family:Plex;color:#E9D8A6;
background:radial-gradient(circle at 84% 24%,rgba(238,155,0,.5),rgba(187,62,3,.22) 18%,rgba(174,32,18,.08) 34%,transparent 48%),linear-gradient(180deg,#001219 0%,#001219 46%,#003A4A 72%,#005F73 88%,#0A9396 100%)}
.ground{position:absolute;left:-80px;right:-80px;top:520px;height:400px;border-radius:50%/120px;background:linear-gradient(180deg,#003646,#001219 40%);box-shadow:0 -1.5px 0 rgba(238,155,0,.85)}
.logo{position:absolute;left:84px;top:118px;height:112px}
h1{position:absolute;left:92px;top:262px;margin:0;font-weight:400;font-size:44px;line-height:1.22;letter-spacing:-.01em;max-width:840px}
p{position:absolute;left:92px;top:398px;margin:0;font-size:24px;color:#94D2BD;letter-spacing:.01em}
.family{position:absolute;right:84px;top:446px;display:flex;gap:16px}
.family img{width:56px;height:56px}
</style>
<div class="ground"></div>
<img class="logo" src="${file('os/logo-dark.svg')}">
<h1>Privacy first. India first.<br>An assistant that runs on the device.</h1>
<p>Developer preview, runs in an emulator · Apache License 2.0</p>
<div class="family">${family.map((x) => `<img src="${file(`${x}/icon.svg`)}">`).join('')}</div>`,
  path.join(brandDir, 'web/og-image.png'),
  1200,
  630,
  { opaque: true },
)

rmSync(work, { recursive: true, force: true })
