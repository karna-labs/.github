// The KARNA K in 3D: a stem, and a sun whose two rays are the arms of the
// K. Every product of the family is the same K made of something different,
// on a tile lit by one colour of the Ocean Sunset palette.
//
//   icon.html?p=<product>&size=<pixels>[&bare][&square]
//
// With `bare` the K is drawn on a transparent ground, with no tile.

import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

const P = {
  ink: '#001219', teal: '#005f73', cyan: '#0a9396', aqua: '#94d2bd', wheat: '#e9d8a6',
  gold: '#ee9b00', caramel: '#ca6702', rust: '#bb3e03', iron: '#ae2012', brown: '#9b2226',
}

// The colour that lights each product's tile.
const TILES = {
  labs: P.gold,
  os: P.teal,
  core: P.iron,
  apps: P.cyan,
  website: P.caramel,
  tools: P.rust,
  ide: P.brown,
}

const q = new URLSearchParams(location.search)
const product = q.get('p') ?? 'labs'
const size = Number(q.get('size') ?? 1024)
const bare = q.has('bare')
// With `square` the tile fills its square, for an avatar that the site
// showing it rounds itself.
const square = q.has('square')
document.getElementById('tile').remove()
if (!bare && !square) document.body.classList.add('tiled')

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: bare, preserveDrawingBuffer: true })
renderer.setPixelRatio(1)
renderer.setSize(size, size)
renderer.setClearColor(0x000000, 0)
renderer.toneMapping = THREE.ACESFilmicToneMapping
renderer.outputColorSpace = THREE.SRGBColorSpace
document.body.appendChild(renderer.domElement)

const scene = new THREE.Scene()

// What metal and glass reflect: a dark sky over a sea at sunset, with a
// bright sun low on the left and a band of warm light on the horizon.
{
  const sky = new THREE.Scene()
  sky.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { ink: { value: new THREE.Color(P.ink) }, teal: { value: new THREE.Color(P.teal) }, cyan: { value: new THREE.Color(P.cyan) }, gold: { value: new THREE.Color(P.gold) }, rust: { value: new THREE.Color(P.rust) }, wheat: { value: new THREE.Color(P.wheat) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform vec3 ink; uniform vec3 teal; uniform vec3 cyan; uniform vec3 gold; uniform vec3 rust; uniform vec3 wheat; varying vec3 vP;
      void main(){ float y = vP.y; vec3 c = mix(teal*.8, ink, smoothstep(0.05, .7, y)); c = mix(c, cyan*.5, smoothstep(0.,-.6,y));
      float sun = pow(max(dot(vP, normalize(vec3(-.6,.35,.7))),0.), 30.); float band = exp(-abs(y-.04)*14.);
      float top = pow(max(y,0.),3.);
      c += gold*sun*7. + mix(rust, gold, .5)*band*1.2 + wheat*top*.25; gl_FragColor = vec4(c,1.); }`,
  })))
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(sky, 0.02).texture
}

// The tile: Ink Black, lit by the product's colour.
if (!bare) {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  const base = g.createLinearGradient(0, 0, 0, 512)
  base.addColorStop(0, '#001820')
  base.addColorStop(1, '#00090d')
  g.fillStyle = base
  g.fillRect(0, 0, 512, 512)
  const color = new THREE.Color(TILES[product])
  const rgb = `${Math.round(color.r * 255)},${Math.round(color.g * 255)},${Math.round(color.b * 255)}`
  const wash = g.createLinearGradient(0, 0, 512, 512)
  wash.addColorStop(0, `rgba(${rgb},.42)`)
  wash.addColorStop(0.55, `rgba(${rgb},.08)`)
  wash.addColorStop(1, `rgba(${rgb},.3)`)
  g.fillStyle = wash
  g.fillRect(0, 0, 512, 512)
  const pool = g.createRadialGradient(256, 290, 10, 256, 290, 300)
  pool.addColorStop(0, `rgba(${rgb},.6)`)
  pool.addColorStop(0.55, `rgba(${rgb},.2)`)
  pool.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = pool
  g.fillRect(0, 0, 512, 512)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  scene.background = t
}

const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
camera.position.set(0, 0.5, 10.6)
camera.lookAt(0, 0, 0)
const key = new THREE.DirectionalLight('#fff1d6', 2.2)
key.position.set(-4, 6, 6)
scene.add(key)
const rimLight = new THREE.DirectionalLight(P.aqua, 0.9)
rimLight.position.set(5, -2, -3)
scene.add(rimLight)
const warm = new THREE.PointLight(P.gold, 5, 6, 1.8)
warm.position.set(0, 0, 0.9)
scene.add(warm)

const K = new THREE.Group()
// Turned a little, so it reads as an object and not a drawing.
K.rotation.set(0.12, -0.42, 0.02)
scene.add(K)

// ---------------------------------------------------------------------------
// The K's shape, from the flat mark's 64-unit box at 1/16 scale, centred on
// the sun.

const R = 0.3125 // the stem's and rays' radius
const STEM = { x: -1.09, height: 2.75 }
const SUN = 0.625
const RAY = { from: 1.03, to: 1.81 } // distances of the two cap centres from the sun's centre
const DIRS = [new THREE.Vector2(Math.SQRT1_2, Math.SQRT1_2), new THREE.Vector2(Math.SQRT1_2, -Math.SQRT1_2)]

/** The three strokes of the K, each as two end points. */
const STROKES = [
  [new THREE.Vector3(STEM.x, STEM.height / 2 - R, 0), new THREE.Vector3(STEM.x, -STEM.height / 2 + R, 0)],
  ...DIRS.map((d) => [new THREE.Vector3(d.x * RAY.from, d.y * RAY.from, 0), new THREE.Vector3(d.x * RAY.to, d.y * RAY.to, 0)]),
]

/** A capsule between two points. */
function capsule(a, b, radius, material, segments = 48) {
  const d = new THREE.Vector3().subVectors(b, a)
  const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, d.length(), 16, segments), material)
  mesh.position.copy(a).addScaledVector(d, 0.5)
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())
  return mesh
}

/** Light that blooms: an unlit colour, brighter than white can show. */
const light = (color, intensity) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: false })

/** The sun: gold at the top, rust at the bottom, its rim brighter. */
function sunMaterial(strength = 1.2) {
  return new THREE.ShaderMaterial({
    toneMapped: false,
    uniforms: { top: { value: new THREE.Color(P.gold) }, bottom: { value: new THREE.Color(P.rust) }, rim: { value: new THREE.Color('#ffd27a') } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ vec4 w = modelMatrix*vec4(position,1.); vY = normalize(position).y; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 top; uniform vec3 bottom; uniform vec3 rim; varying vec3 vN; varying vec3 vV; varying float vY;
      void main(){ vec3 c = mix(bottom, top, smoothstep(-.9,.85,vY)); float f = pow(1.-max(dot(normalize(vN),normalize(vV)),0.),2.2); c = mix(c, rim, f*.6); gl_FragColor = vec4(c*${strength.toFixed(2)},1.); }`,
  })
}

function glow(radius, opacity = 0.7) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(255,190,70,1)')
  grad.addColorStop(0.3, 'rgba(238,155,0,.45)')
  grad.addColorStop(0.65, 'rgba(187,62,3,.12)')
  grad.addColorStop(1, 'rgba(187,62,3,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, opacity, depthWrite: false, toneMapped: false }))
  s.scale.setScalar(radius * 2)
  return s
}

/** The K's strokes in one material. */
function strokes(material) {
  for (const [a, b] of STROKES) K.add(capsule(a, b, R, material))
}

/** The sun, with its glow. */
function addSun(material = sunMaterial(), glowSize = 2.2) {
  K.add(new THREE.Mesh(new THREE.SphereGeometry(SUN, 96, 64), material), glow(glowSize, 0.7))
}

// ---------------------------------------------------------------------------
// The family: one K, seven materials

const BUILD = {
  // KARNA Labs: polished gold.
  labs() {
    strokes(new THREE.MeshPhysicalMaterial({ color: '#e9a640', metalness: 1, roughness: 0.3, clearcoat: 0.5, clearcoatRoughness: 0.2, envMapIntensity: 1.1 }))
    addSun()
  },

  // KARNA OS: glazed ceramic in Wheat over the sea at sunset.
  os() {
    strokes(new THREE.MeshPhysicalMaterial({ color: P.wheat, metalness: 0, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, sheen: 0.4, sheenColor: new THREE.Color(P.aqua), envMapIntensity: 1.2 }))
    addSun()
    K.position.y = 0.3
    const horizon = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.03), light(P.gold, 1.2))
    horizon.position.set(0, -1.75, -2.5)
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ color: '#00161e', toneMapped: false }))
    sea.rotation.x = -Math.PI / 2
    sea.position.set(0, -1.77, 1.5)
    scene.add(sea, horizon)
    for (let i = 0; i < 16; i++) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.2 + i * 0.08, 0.03), light(P.gold, 0.95 - i * 0.045))
      dash.rotation.x = -Math.PI / 2
      dash.position.set((i % 2 ? 0.05 : -0.05) * i * 0.3, -1.76, -2.2 + i * 0.3)
      scene.add(dash)
    }
  },

  // KARNA Core: dark obsidian, with molten light along its edges.
  core() {
    strokes(new THREE.MeshPhysicalMaterial({ color: '#120808', metalness: 0.6, roughness: 0.12, clearcoat: 1, envMapIntensity: 1.6, emissive: P.rust, emissiveIntensity: 0.06 }))
    // Seams of molten light down the middle of each stroke.
    for (const [a, b] of STROKES) K.add(capsule(a, b, 0.05, light(P.gold, 1.6)).translateZ(R * 0.98))
    addSun(sunMaterial(1.45), 2.6)
  },

  // KARNA Apps: built from blocks, each one an app.
  apps() {
    const colors = [P.aqua, P.wheat, P.gold, P.cyan, P.teal]
    let k = 0
    const block = new RoundedBoxGeometry(0.5, 0.5, 0.5, 4, 0.12)
    for (const [a, b] of STROKES) {
      const d = new THREE.Vector3().subVectors(b, a)
      const ends = [a.clone().addScaledVector(d.clone().normalize(), -R * 0.6), b.clone().addScaledVector(d.clone().normalize(), R * 0.6)]
      const span = ends[1].clone().sub(ends[0])
      const n = Math.max(2, Math.round(span.length() / 0.52) + 1)
      for (let i = 0; i < n; i++) {
        const color = colors[k++ % colors.length]
        const cube = new THREE.Mesh(block, new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, clearcoat: 1, envMapIntensity: 1, emissive: color, emissiveIntensity: 0.08 }))
        cube.position.copy(ends[0]).addScaledVector(span, i / (n - 1))
        cube.rotation.set(0.15 * (i % 2), 0.2 * ((i + 1) % 2), Math.atan2(span.y, span.x))
        K.add(cube)
      }
    }
    addSun()
  },

  // KARNA Website: a wireframe of light around glass, its joints glowing.
  website() {
    const wireMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(P.aqua).multiplyScalar(1.5), wireframe: true, toneMapped: false })
    for (const [a, b] of STROKES) {
      const wire = capsule(a, b, R * 1.02, wireMaterial)
      wire.geometry = new THREE.CapsuleGeometry(R * 1.02, a.distanceTo(b), 3, 8)
      const glass = capsule(a, b, R * 0.97, new THREE.MeshPhysicalMaterial({ color: P.teal, transparent: true, opacity: 0.35, roughness: 0.1, clearcoat: 1, depthWrite: false, envMapIntensity: 1.2 }))
      K.add(glass, wire)
      for (const end of [a, b]) {
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), light(P.gold, 1.6))
        node.position.copy(end)
        node.position.z = R
        K.add(node)
      }
    }
    addSun()
  },

  // KARNA Tools: machined steel, riveted, its sun a gear.
  tools() {
    const steel = new THREE.MeshStandardMaterial({ color: '#9aa6a6', metalness: 1, roughness: 0.48, envMapIntensity: 1.1 })
    strokes(steel)
    const rivet = new THREE.MeshPhysicalMaterial({ color: '#e9c98f', metalness: 1, roughness: 0.25 })
    for (const [a, b] of STROKES) {
      for (const t of [0.15, 0.85]) {
        const r = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), rivet)
        r.position.copy(a).lerp(b, t)
        r.position.z = R * 0.97
        K.add(r)
      }
    }
    const gear = new THREE.Group()
    gear.add(new THREE.Mesh(new THREE.SphereGeometry(SUN * 0.86, 64, 48), sunMaterial()))
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2
      const tooth = new THREE.Mesh(new RoundedBoxGeometry(0.2, 0.26, 0.3, 3, 0.05), sunMaterial())
      tooth.position.set(Math.cos(a) * SUN * 0.92, Math.sin(a) * SUN * 0.92, 0)
      tooth.rotation.z = a - Math.PI / 2
      gear.add(tooth)
    }
    K.add(gear, glow(2.0, 0.6))
  },

  // KARNA IDE: a neon sign, tubes of light.
  ide() {
    const tube = light(P.aqua, 2.6)
    for (const [a, b] of STROKES) K.add(capsule(a, b, R * 0.42, tube))
    const ring = new THREE.Mesh(new THREE.TorusGeometry(SUN * 0.95, R * 0.4, 24, 96), light(P.gold, 2.6))
    K.add(ring)
    K.scale.setScalar(0.92)
  },
}

BUILD[product]()

const composer = new EffectComposer(renderer)
composer.addPass(new RenderPass(scene, camera))
if (!bare) composer.addPass(new UnrealBloomPass(new THREE.Vector2(size, size), 0.45, 0.4, 0.92))
composer.addPass(new OutputPass())
if (bare) renderer.render(scene, camera)
else composer.render()
document.title = 'ready'
