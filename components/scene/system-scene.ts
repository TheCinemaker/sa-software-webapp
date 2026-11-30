import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'

const VIOLET = 0x9d7bff
const CYAN = 0x46d3ff
const MAGENTA = 0xe25bff
const BG = 0x050409

// A kamera állomásai: rendszer → rack → jel → kód → automatizálás
const SHOTS = [
  { pos: [5.6, 2.8, 23.5], look: [3.5, 0.3, 0] },
  { pos: [3.8, 1.8, 9.4], look: [0.1, 0.3, 0.6] },
  { pos: [-4.4, 1.9, 11.5], look: [-8.2, 1.2, 0] },
  { pos: [9.4, 1.5, 13.5], look: [12.3, 0.5, 0] },
  { pos: [22.2, 1.2, 13], look: [24.5, 0.1, 0] },
].map((s) => ({ pos: new THREE.Vector3(...(s.pos as [number, number, number])), look: new THREE.Vector3(...(s.look as [number, number, number])) }))

export type SystemScene = {
  setProgress: (value: number) => void
  setPointer: (x: number, y: number) => void
  setRunning: (running: boolean) => void
  resize: () => void
  dispose: () => void
}

export function createSystemScene(canvas: HTMLCanvasElement, options: { reducedMotion: boolean; onReady: () => void }): SystemScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(BG)
  scene.fog = new THREE.FogExp2(BG, 0.019)
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 220)

  const manager = new THREE.LoadingManager()
  const loader = new THREE.TextureLoader(manager)
  const animations: ((time: number) => void)[] = []
  const time = { value: 0 }

  const metal = new THREE.MeshStandardMaterial({ color: 0x15131f, metalness: 0.75, roughness: 0.38 })
  const metalLight = new THREE.MeshStandardMaterial({ color: 0x2a2740, metalness: 0.7, roughness: 0.35 })
  const black = new THREE.MeshBasicMaterial({ color: 0x020205 })
  const glow = (color: number, strength = 1.6) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength) })

  const box = (w: number, h: number, d: number, material: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }

  const edges = (mesh: THREE.Mesh, color: number, opacity: number) => {
    const line = new THREE.LineSegments(
      new THREE.EdgesGeometry(mesh.geometry),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    )
    mesh.add(line)
  }

  // puha fényudvar a tárgyak mögé
  const haloCanvas = document.createElement('canvas')
  haloCanvas.width = haloCanvas.height = 128
  const hg = haloCanvas.getContext('2d')!
  const gradient = hg.createRadialGradient(64, 64, 0, 64, 64, 64)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.45, 'rgba(255,255,255,.28)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  hg.fillStyle = gradient
  hg.fillRect(0, 0, 128, 128)
  const haloTexture = new THREE.CanvasTexture(haloCanvas)

  const halo = (color: number, size: number, opacity: number, x: number, y: number, z: number) => {
    const sprite = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    sprite.scale.setScalar(size)
    sprite.position.set(x, y, z)
    scene.add(sprite)
    return sprite
  }

  /* ---------- fények ---------- */
  scene.add(new THREE.HemisphereLight(0xbfb4ff, 0x08060f, 0.85))
  const key = new THREE.DirectionalLight(0xffffff, 1.1)
  key.position.set(4, 8, 10)
  scene.add(key)
  for (const [color, x, y, z, power] of [
    [VIOLET, -4, 3, 4, 60],
    [CYAN, 5, -1, 4, 45],
    [MAGENTA, -10, 0, 4, 35],
    [CYAN, 12, 3, 4, 35],
    [VIOLET, 23, 2, 4, 45],
  ] as const) {
    const light = new THREE.PointLight(color, power, 18, 1.8)
    light.position.set(x, y, z)
    scene.add(light)
  }

  /* ---------- hullámzó drótháló talaj ---------- */
  {
    const cols = 110
    const rows = 64
    const width = 150
    const depth = 84
    const points: number[] = []
    const at = (i: number, j: number) => [(i / cols - 0.5) * width + 8, 0, (j / rows - 0.5) * depth - 14]
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        if (i < cols) points.push(...at(i, j), ...at(i + 1, j))
        if (j < rows) points.push(...at(i, j), ...at(i, j + 1))
      }
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uTime: time, uA: { value: new THREE.Color(VIOLET) }, uB: { value: new THREE.Color(CYAN) } },
      vertexShader: /* glsl */ `
        uniform float uTime; varying float vFade; varying float vMix; varying float vHeight;
        void main() {
          vec3 p = position;
          float back = smoothstep(-2.0, -26.0, p.z);
          float wave = sin(p.x * .17 + uTime * .45) * cos(p.z * .21 - uTime * .3) * 1.7
                     + sin(p.x * .07 - p.z * .11 + uTime * .2) * 2.4;
          p.y = -4.2 + wave * (.12 + back * 1.35) + back * 1.2;
          vHeight = wave * back;
          vMix = smoothstep(-20.0, 30.0, p.x);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vFade = smoothstep(70.0, 14.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uA; uniform vec3 uB; varying float vFade; varying float vMix; varying float vHeight;
        void main() {
          vec3 color = mix(uA, uB, vMix);
          gl_FragColor = vec4(color, vFade * (.17 + clamp(vHeight * .07, 0.0, .3)));
        }`,
    })
    scene.add(new THREE.LineSegments(geometry, material))
  }

  /* ---------- lebegő részecskék ---------- */
  {
    const count = 700
    const positions = new Float32Array(count * 3)
    let seed = 7
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let i = 0; i < count; i++) {
      positions.set([random() * 70 - 26, random() * 22 - 5, random() * 34 - 24], i * 3)
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const dust = new THREE.Points(
      geometry,
      new THREE.PointsMaterial({ color: 0xbca8ff, size: 0.07, transparent: true, opacity: 0.65, map: haloTexture, depthWrite: false, blending: THREE.AdditiveBlending }),
    )
    scene.add(dust)
    animations.push((t) => (dust.position.y = Math.sin(t * 0.15) * 0.6))
  }

  /* ---------- rack szekrény ---------- */
  const rack = new THREE.Group()
  scene.add(rack)
  for (const x of [-2.35, 2.35]) for (const z of [-1.1, 1.1]) box(0.16, 6.7, 0.16, metalLight, rack, x, -0.35, z)
  for (const y of [3.05, -3.75]) edges(box(4.86, 0.18, 2.36, metal, rack, 0, y, 0), VIOLET, 0.9)
  box(4.5, 6.5, 0.08, new THREE.MeshStandardMaterial({ color: 0x0a0912, metalness: 0.5, roughness: 0.6 }), rack, 0, -0.35, -1.05)
  halo(VIOLET, 15, 0.26, 0, 0.2, -2.6)

  const unit = (y: number, height: number) => {
    const mesh = box(4.5, height, 0.5, metal, rack, 0, y, 0.85)
    edges(mesh, VIOLET, 0.32)
    return mesh
  }

  const leds: { mesh: THREE.Mesh; phase: number; speed: number }[] = []
  const led = (x: number, y: number, color: number, speed: number, z = 1.13) => {
    const mesh = box(0.07, 0.045, 0.02, glow(color, 2.2), rack, x, y, z)
    leds.push({ mesh, phase: (x * 13.7 + y * 7.3) % 6.28, speed })
  }

  // felső vezérlő márkajelzéssel
  unit(2.5, 0.62)
  {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 128
    const g = c.getContext('2d')!
    g.font = '700 66px ui-monospace, Consolas, monospace'
    g.fillStyle = '#e9e3ff'
    g.fillText('SA // CORE', 24, 88)
    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 0.325),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true }),
    )
    label.position.set(-0.75, 2.5, 1.115)
    rack.add(label)
    for (let i = 0; i < 6; i++) led(1.15 + i * 0.18, 2.5, i < 4 ? CYAN : VIOLET, 1.4 + i * 0.3)
  }

  // patch panel és switch portokkal
  const portsX = Array.from({ length: 12 }, (_, i) => -1.87 + i * 0.34)
  for (const [y, color] of [[1.55, VIOLET], [0.45, CYAN]] as const) {
    unit(y, 0.86)
    for (const row of [0.17, -0.2]) {
      for (const x of portsX) {
        box(0.25, 0.2, 0.04, black, rack, x, y + row, 1.12)
        led(x - 0.06, y + row + 0.145, color, color === CYAN ? 2 + ((x * 31) % 5) : 0.6)
      }
    }
  }

  // patch kábelek
  const cableColors = [VIOLET, CYAN, MAGENTA, 0xd8d4ee]
  ;[[0, 3], [1, 0], [2, 5], [4, 2], [5, 8], [6, 4], [7, 11], [9, 7], [10, 10], [11, 6]].forEach(([a, b], i) => {
    const from = new THREE.Vector3(portsX[a], i % 2 ? 1.35 : 1.72, 1.14)
    const to = new THREE.Vector3(portsX[b], i % 3 ? 0.62 : 0.25, 1.14)
    const bulge = 1.55 + (i % 4) * 0.17
    const curve = new THREE.CubicBezierCurve3(
      from,
      new THREE.Vector3(from.x, from.y - 0.15, bulge + 0.25),
      new THREE.Vector3(to.x, to.y - 0.45, bulge + 0.25),
      to,
    )
    const color = cableColors[i % cableColors.length]
    rack.add(new THREE.Mesh(
      new THREE.TubeGeometry(curve, 40, 0.036, 8),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55, roughness: 0.45 }),
    ))
    for (const end of [from, to]) box(0.2, 0.15, 0.24, metalLight, rack, end.x, end.y, 1.22)
  })

  // szerverek
  for (const [y, height] of [[-0.75, 0.9], [-1.85, 0.9], [-2.95, 0.9]] as const) {
    unit(y, height)
    for (let i = 0; i < 16; i++) box(0.09, height * 0.6, 0.02, black, rack, -1.95 + i * 0.17, y, 1.11)
    box(0.9, 0.035, 0.02, glow(y > -1 ? CYAN : VIOLET, 1.5), rack, 1.5, y + 0.2, 1.115)
    for (let i = 0; i < 3; i++) led(1.2 + i * 0.2, y - 0.2, i === 0 ? 0x4ade80 : CYAN, 3 + i * 1.7)
  }
  animations.push((t) => {
    for (const l of leds) l.mesh.visible = l.speed < 1 || Math.sin(t * l.speed * 2.1 + l.phase * 5) > -0.55
  })

  /* ---------- izzó adatkábelek futó impulzusokkal ---------- */
  const dataCable = (points: [number, number, number][], color: number, speed: number, radius = 0.045) => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)))
    const material = new THREE.ShaderMaterial({
      uniforms: { uTime: time, uColor: { value: new THREE.Color(color) }, uSpeed: { value: speed }, uCount: { value: Math.max(2, Math.round(curve.getLength() / 3.2)) } },
      vertexShader: /* glsl */ `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uTime; uniform vec3 uColor; uniform float uSpeed; uniform float uCount; varying vec2 vUv;
        void main() {
          float f = fract(vUv.x * uCount - uTime * uSpeed);
          float pulse = pow(f, 14.0);
          gl_FragColor = vec4(uColor * (.32 + pulse * 3.2) + vec3(pulse * .8), 1.0);
        }`,
    })
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 220, radius, 8), material))
  }

  dataCable([[-2.4, 2.5, 0], [-4.2, 3.9, -0.6], [-6.4, 4.3, -0.5], [-7.8, 3.45, 0]], CYAN, 0.55)
  dataCable([[-2.4, 0.4, 0.4], [-4.6, -1.8, 1.2], [-7.4, -2.6, 0.2], [-10.8, -0.6, -0.4], [-10.7, 1.7, 0.2]], MAGENTA, 0.45)
  dataCable([[2.4, 1.55, 0.2], [4.8, 2.7, -0.4], [7, 1.5, -1.4], [9.6, 2.1, -1.2]], VIOLET, 0.6)
  dataCable([[2.4, 0.4, 0.6], [4.2, -2.2, 1.6], [8.4, -3, 0.8], [12.6, -2.3, -0.2]], CYAN, 0.5)
  dataCable([[2.4, -1.85, 0], [6, -3.7, -2.6], [13, -3.2, -3.6], [19, -2.4, -2], [22, -1.6, -0.6]], VIOLET, 0.7)
  dataCable([[12.6, -2.3, -0.2], [17, -3.4, 1], [22.4, -3, 1.2], [26, -1.6, -0.3]], MAGENTA, 0.5, 0.03)
  // háttér gerinckábelek
  dataCable([[-30, 5, -12], [-8, 1.5, -7], [6, 5.5, -9], [24, 1, -7], [44, 6, -12]], VIOLET, 0.25, 0.025)
  dataCable([[-30, -1, -9], [-10, 4.5, -10], [10, -0.5, -8], [28, 5, -9], [44, 0, -10]], CYAN, 0.18, 0.018)

  /* ---------- Wi-Fi hozzáférési pont ---------- */
  {
    const ap = new THREE.Group()
    ap.position.set(-8.2, 3.2, 0)
    ap.rotation.x = 0.62
    scene.add(ap)
    const white = new THREE.MeshStandardMaterial({ color: 0xd9d6ea, roughness: 0.35, metalness: 0.15 })
    ap.add(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.28, 0.34, 56), white))
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.035, 12, 72), glow(CYAN, 2.4))
    ring.rotation.x = Math.PI / 2
    ring.position.y = 0.185
    ap.add(ring)
    halo(CYAN, 6, 0.4, -8.2, 3.2, -0.8)
    const waves = Array.from({ length: 4 }, () => {
      const wave = new THREE.Mesh(
        new THREE.TorusGeometry(1, 0.012, 8, 100),
        new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }),
      )
      wave.rotation.x = Math.PI / 2 - 0.3
      scene.add(wave)
      return wave
    })
    animations.push((t) => {
      waves.forEach((wave, i) => {
        const k = (t * 0.22 + i / waves.length) % 1
        wave.scale.setScalar(1.2 + k * 4.2)
        wave.position.set(-8.2, 3 - k * 2.6, 0)
        ;(wave.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.75
      })
    })
  }

  /* ---------- dómkamera ---------- */
  {
    const cam = new THREE.Group()
    cam.position.set(-10.7, 1.3, 0.2)
    scene.add(cam)
    const white = new THREE.MeshStandardMaterial({ color: 0xcfcbe0, roughness: 0.4, metalness: 0.2 })
    cam.add(new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.42, 48), white))
    const lensHousing = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 24), metal)
    lensHousing.position.y = -0.38
    cam.add(lensHousing)
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), glow(MAGENTA, 2))
    lens.position.set(0, -0.46, 0.4)
    lens.rotation.x = 0.2
    cam.add(lens)
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.66, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      new THREE.MeshPhysicalMaterial({ color: 0x6d62a8, transparent: true, opacity: 0.3, roughness: 0.06, metalness: 0.2, clearcoat: 1 }),
    )
    dome.position.y = -0.2
    cam.add(dome)
    const coneGeometry = new THREE.ConeGeometry(1.5, 4, 40, 1, true)
    coneGeometry.translate(0, -2, 0)
    const cone = new THREE.Mesh(
      coneGeometry,
      new THREE.MeshBasicMaterial({ color: MAGENTA, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }),
    )
    cone.position.y = -0.5
    cam.add(cone)
    animations.push((t) => {
      cone.rotation.z = 0.35 + Math.sin(t * 0.6) * 0.35
      cone.rotation.x = -0.25
    })
  }

  /* ---------- lebegő képernyők a valódi appokkal ---------- */
  const screen = (src: string, w: number, h: number, pos: [number, number, number], rotY: number, color: number, phase: number, brightness = 0xe6e6e6) => {
    const group = new THREE.Group()
    group.position.set(...pos)
    group.rotation.y = rotY
    scene.add(group)
    const frame = box(w + 0.14, h + 0.14, 0.09, metal, group, 0, 0, -0.06)
    edges(frame, color, 0.95)
    const texture = loader.load(src)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
    const picture = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture, color: brightness, fog: false }),
    )
    group.add(picture)
    const back = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.75, h * 1.75),
      new THREE.MeshBasicMaterial({ map: haloTexture, color, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false }),
    )
    back.position.z = -0.35
    group.add(back)
    animations.push((t) => (group.position.y = pos[1] + Math.sin(t * 0.55 + phase) * 0.12))
  }

  screen('/work/kiemet-desktop.jpg', 4.9, 3.06, [10.2, 2.15, -1.2], -0.16, VIOLET, 0)
  screen('/work/visitkoszeg-desktop.jpg', 5.2, 3.25, [13.1, -0.85, 0.5], -0.3, CYAN, 1.7)
  screen('/work/arcticclean-desktop.jpg', 4.3, 2.69, [15.9, 2.4, -2.2], -0.4, MAGENTA, 3.1)
  screen('/work/visitkoszeg-mobile.jpg', 1.36, 2.94, [8.9, -1.05, 1.7], 0.12, CYAN, 2.2)
  screen('/work/kiemet-mobile.jpg', 1.22, 2.64, [16.8, -0.55, 0.4], -0.5, VIOLET, 4)

  /* ---------- automatizálás: kioszk, check-in, digitális jegy ---------- */
  screen('/work/kiosk.jpg', 2.35, 4.18, [23.2, 0.25, 0], -0.18, VIOLET, 0.8, 0xffffff)
  screen('/terep/checkin.jpg', 4.6, 1.87, [26.6, 1.65, -1.4], -0.42, CYAN, 2.6)
  box(0.22, 1.5, 0.22, metalLight, scene, 23.2, -2.7, -0.1)
  box(1.8, 0.14, 1.1, metalLight, scene, 23.2, -3.45, -0.1)

  {
    const c = document.createElement('canvas')
    c.width = 640
    c.height = 360
    const g = c.getContext('2d')!
    const fill = g.createLinearGradient(0, 0, 640, 360)
    fill.addColorStop(0, '#2a1466')
    fill.addColorStop(1, '#0b1f3d')
    g.fillStyle = fill
    g.fillRect(0, 0, 640, 360)
    g.fillStyle = '#ffffff'
    g.font = '700 52px system-ui, sans-serif'
    g.fillText('DIGITÁLIS JEGY', 40, 88)
    g.font = '400 30px ui-monospace, Consolas, monospace'
    g.fillStyle = '#b9a8ff'
    g.fillText('Apple · Google Wallet', 40, 138)
    g.fillStyle = '#4ade80'
    g.fillText('● ÉRVÉNYES', 40, 312)
    // díszítő mátrixkód
    g.fillStyle = '#ffffff'
    g.fillRect(410, 150, 190, 190)
    let seed = 99
    g.fillStyle = '#0a0714'
    for (let x = 0; x < 17; x++) for (let y = 0; y < 17; y++) {
      seed = (seed * 48271) % 2147483647
      if (seed % 2) g.fillRect(420 + x * 10, 160 + y * 10, 10, 10)
    }
    const url = c.toDataURL()
    screen(url, 3.1, 1.74, [25.9, -1.35, 0.9], -0.35, MAGENTA, 4.4)
  }

  /* ---------- kamera, utófeldolgozás, ciklus ---------- */
  const target = new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType })
  const composer = new EffectComposer(renderer, target)
  composer.addPass(new RenderPass(scene, camera))
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.72, 0.55, 0.78)
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  let progress = 0
  let current = 0
  const pointer = new THREE.Vector2()
  const smoothPointer = new THREE.Vector2()
  const position = new THREE.Vector3()
  const look = new THREE.Vector3()
  let distance = 1

  const resize = () => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return
    const ratio = Math.min(window.devicePixelRatio, width < 700 ? 1.5 : 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    composer.setPixelRatio(ratio)
    composer.setSize(width, height)
    camera.aspect = width / height
    // álló képernyőn hátrébb lép a kamera, és a tárgy a szöveg fölé kerül
    const portrait = camera.aspect < 1
    distance = portrait ? Math.min(2.1, 1.12 / camera.aspect) : Math.max(1, 1.5 / camera.aspect)
    if (portrait) camera.setViewOffset(width, height, 0, height * 0.2, width, height)
    else camera.setViewOffset(width, height, -width * 0.17, 0, width, height)
    camera.updateProjectionMatrix()
    draw(0)
  }

  const draw = (dt: number) => {
    const ease = options.reducedMotion || !dt ? 1 : 1 - Math.exp(-dt * 5)
    current += (progress - current) * ease
    smoothPointer.lerp(pointer, ease * 0.6)
    const i = Math.min(SHOTS.length - 2, Math.floor(current))
    const raw = THREE.MathUtils.clamp((current - i - 0.08) / 0.84, 0, 1)
    const f = raw * raw * (3 - 2 * raw)
    position.lerpVectors(SHOTS[i].pos, SHOTS[i + 1].pos, f)
    look.lerpVectors(SHOTS[i].look, SHOTS[i + 1].look, f)
    position.sub(look).multiplyScalar(distance).add(look)
    position.z += Math.sin(f * Math.PI) * 3.5 // ívben repül az állomások között
    position.x += smoothPointer.x * 0.9
    position.y += -smoothPointer.y * 0.5 + (options.reducedMotion ? 0 : Math.sin(time.value * 0.35) * 0.12)
    camera.position.copy(position)
    camera.lookAt(look)
    for (const animate of animations) animate(time.value)
    composer.render()
  }

  const clock = new THREE.Clock()
  let frame = 0
  let running = false
  const loop = () => {
    frame = requestAnimationFrame(loop)
    const dt = Math.min(clock.getDelta(), 0.05)
    if (!options.reducedMotion) time.value += dt
    draw(dt)
  }

  manager.onLoad = () => {
    draw(0)
    options.onReady()
  }
  time.value = 2.4
  resize()

  return {
    setProgress(value) {
      progress = THREE.MathUtils.clamp(value, 0, SHOTS.length - 1)
    },
    setPointer(x, y) {
      if (!options.reducedMotion) pointer.set(x, y)
    },
    setRunning(next) {
      if (next === running) return
      running = next
      if (next) {
        clock.getDelta()
        loop()
      } else cancelAnimationFrame(frame)
    },
    resize,
    dispose() {
      cancelAnimationFrame(frame)
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh
        mesh.geometry?.dispose()
        const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : []
        for (const material of materials) {
          ;(material as THREE.MeshBasicMaterial).map?.dispose()
          material.dispose()
        }
      })
      composer.dispose()
      target.dispose()
      renderer.dispose()
    },
  }
}
