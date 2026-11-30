// Renders the 3D K icons of the KARNA family: 3d/icon.html, drawn by three.js,
// served from this folder and screenshotted by Google Chrome in headless
// mode with software WebGL (SwiftShader), so no graphics card is needed.
//
//   node render-3d.mjs
//
// Writes <product>/icon-3d-1024.png, <product>/icon-3d-512.png and
// <product>/emblem-3d-1024.png (the K alone, transparent) for every product,
// and labs/avatar-3d-500.png. CHROME names the Chrome executable when it is not in the usual
// place.

import { execFileSync, spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.dirname(fileURLToPath(import.meta.url))
const CHROME =
  process.env.CHROME ??
  (process.platform === 'darwin' ? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' : 'google-chrome')
const PORT = 8737
const PRODUCTS = Object.keys(JSON.parse(readFileSync(path.join(ROOT, 'products.json'), 'utf8')))

// A plain static server for this folder: module imports need http, not file.
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' })
await new Promise((resolve) => setTimeout(resolve, 800))

function shoot(query, out, size) {
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--default-background-color=00000000',
      '--virtual-time-budget=12000',
      `--window-size=${size},${size}`,
      `--screenshot=${path.join(ROOT, out)}`,
      `http://127.0.0.1:${PORT}/3d/icon.html?${query}&size=${size}`,
    ],
    { stdio: 'ignore' },
  )
  console.log(out)
}

try {
  for (const product of PRODUCTS) {
    shoot(`p=${product}`, `${product}/icon-3d-1024.png`, 1024)
    shoot(`p=${product}`, `${product}/icon-3d-512.png`, 512)
    shoot(`p=${product}&bare`, `${product}/emblem-3d-1024.png`, 1024)
  }
  // The organisation's avatar: the KARNA Labs K filling its square.
  shoot('p=labs&square', 'labs/avatar-3d-500.png', 500)
  // Small copies for web pages, scaled down from the 512-pixel icons. Chrome
  // cannot open a window that small, so the system's image tool does it
  // where there is one (sips on macOS).
  if (process.platform === 'darwin') {
    for (const product of PRODUCTS) {
      execFileSync('sips', ['-Z', '256', path.join(ROOT, `${product}/icon-3d-512.png`), '--out', path.join(ROOT, `${product}/icon-3d-256.png`)], { stdio: 'ignore' })
      console.log(`${product}/icon-3d-256.png`)
    }
  }
} finally {
  server.kill()
}
