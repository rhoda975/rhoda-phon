import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier'
import { site } from '../config/site'

const CARD_W = 1.5
const CARD_H = 2.3
const TEX_W = 600
const TEX_H = 920
const STRAP = '#D95B96'

/* ---------- badge artwork (drawn on canvases, no image files needed) ---------- */

function grain(ctx, W, H, n = 5500) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.08)'
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6)
  }
}

function spaced(ctx, text, x, y, spacing, align = 'left', maxWidth) {
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${spacing}px`
  ctx.textAlign = align
  if (maxWidth) ctx.fillText(text, x, y, maxWidth)
  else ctx.fillText(text, x, y)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
}

function background(ctx, W, H, flip) {
  ctx.fillStyle = '#270D20'
  ctx.fillRect(0, 0, W, H)
  const hx = flip ? 0.2 : 0.88
  const g1 = ctx.createRadialGradient(W * hx, H * 0.1, 0, W * hx, H * 0.1, 560)
  g1.addColorStop(0, 'rgba(255,224,238,.95)')
  g1.addColorStop(0.45, 'rgba(243,173,201,.5)')
  g1.addColorStop(1, 'rgba(39,13,32,0)')
  ctx.fillStyle = g1
  ctx.fillRect(0, 0, W, H)
  const g2 = ctx.createRadialGradient(W * 0.3, H * 0.72, 0, W * 0.3, H * 0.72, 520)
  g2.addColorStop(0, 'rgba(217,91,150,.85)')
  g2.addColorStop(1, 'rgba(39,13,32,0)')
  ctx.fillStyle = g2
  ctx.fillRect(0, 0, W, H)
  const g3 = ctx.createLinearGradient(0, H * 0.7, 0, H)
  g3.addColorStop(0, 'rgba(20,5,16,0)')
  g3.addColorStop(1, 'rgba(20,5,16,.7)')
  ctx.fillStyle = g3
  ctx.fillRect(0, 0, W, H)
}

function hole(ctx, W) {
  ctx.fillStyle = '#170612'
  ctx.beginPath()
  ctx.arc(W / 2, 62, 17, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = 'rgba(255,255,255,.25)'
  ctx.lineWidth = 2
  ctx.stroke()
}

function paintFront(c, photo) {
  const ctx = c.getContext('2d')
  const W = c.width
  const H = c.height
  const b = site.badge || {}
  const initials = site.name.split(' ').map((w) => w[0]).join('')
  background(ctx, W, H, false)

  if (b.showPhoto && photo) {
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(48, 110, W - 96, 470, 26)
    ctx.clip()
    const r = Math.max((W - 96) / photo.width, 470 / photo.height)
    ctx.drawImage(photo, 48 + (W - 96 - photo.width * r) / 2, 110, photo.width * r, photo.height * r)
    const fade = ctx.createLinearGradient(0, 330, 0, 580)
    fade.addColorStop(0, 'rgba(39,13,32,0)')
    fade.addColorStop(1, 'rgba(39,13,32,.95)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 330, W, 250)
    ctx.restore()
  } else {
    // large ghost monogram, cropped by the card edge
    ctx.save()
    ctx.fillStyle = 'rgba(60,14,44,.35)'
    ctx.font = '900 430px "Plus Jakarta Sans", Inter, sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText(initials, -40, 520)
    ctx.restore()
  }

  hole(ctx, W)

  // name
  ctx.fillStyle = '#fff'
  let size = 74
  ctx.font = `800 ${size}px "Plus Jakarta Sans", Inter, sans-serif`
  const name = site.name.toUpperCase()
  while (ctx.measureText(name).width > W - 96 && size > 40) {
    size -= 2
    ctx.font = `800 ${size}px "Plus Jakarta Sans", Inter, sans-serif`
  }
  spaced(ctx, name, 48, 660, 1, 'left')

  // rules + labels
  ctx.fillStyle = 'rgba(255,255,255,.75)'
  ctx.fillRect(48, 700, W - 96, 2)
  ctx.fillRect(48, 828, W - 96, 2)

  ctx.fillStyle = '#fff'
  ctx.font = '500 21px "Plus Jakarta Sans", Inter, sans-serif'
  spaced(ctx, 'POSITION', 48, 760, 2, 'left')
  ctx.font = '800 34px "Plus Jakarta Sans", Inter, sans-serif'
  const role = (b.position || 'GROWTH OPERATOR').split(' ')
  const half = Math.ceil(role.length / 2)
  spaced(ctx, role.slice(0, half).join(' '), W - 48, 756, 1, 'right')
  spaced(ctx, role.slice(half).join(' '), W - 48, 796, 1, 'right')

  ctx.font = '500 19px "Plus Jakarta Sans", Inter, sans-serif'
  const f = b.footer || ['HOSPITALITY', 'AI', 'GROWTH']
  spaced(ctx, f[0], 48, 876, 2, 'left')
  spaced(ctx, f[1], W / 2 + 40, 876, 2, 'center')
  spaced(ctx, f[2], W - 48, 876, 2, 'right')

  grain(ctx, W, H)
}

function paintBack(c) {
  const ctx = c.getContext('2d')
  const W = c.width
  const H = c.height
  const initials = site.name.split(' ').map((w) => w[0]).join('')
  background(ctx, W, H, true)
  hole(ctx, W)

  // monogram
  ctx.fillStyle = 'rgba(255,214,232,.95)'
  ctx.font = '900 300px "Plus Jakarta Sans", Inter, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(initials, W / 2, 560)

  // small stacked caption
  ctx.fillStyle = 'rgba(255,214,232,.85)'
  ctx.font = '500 19px "Plus Jakarta Sans", Inter, sans-serif'
  const f = (site.badge && site.badge.footer) || ['HOSPITALITY', 'AI', 'GROWTH']
  f.forEach((w, i) => spaced(ctx, w, W - 90, 600 + i * 26, 3, 'right'))

  grain(ctx, W, H)
}

function useBadgeTextures() {
  const { front, back } = useMemo(() => {
    const make = () => {
      const c = document.createElement('canvas')
      c.width = TEX_W
      c.height = TEX_H
      const t = new THREE.CanvasTexture(c)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = 8
      t.userData.canvas = c
      return t
    }
    return { front: make(), back: make() }
  }, [])

  useEffect(() => {
    let photo = null
    const draw = () => {
      paintFront(front.userData.canvas, photo)
      paintBack(back.userData.canvas)
      front.needsUpdate = true
      back.needsUpdate = true
    }
    draw()
    if (document.fonts?.load) {
      Promise.all([
        document.fonts.load('800 70px "Plus Jakarta Sans"'),
        document.fonts.load('500 20px "Plus Jakarta Sans"'),
        document.fonts.load('900 300px "Plus Jakarta Sans"'),
      ]).then(draw, () => {})
    }
    if (site.badge?.showPhoto) {
      const img = new Image()
      img.onload = () => {
        photo = img
        draw()
      }
      img.src = site.photos.badge
    }
  }, [front, back])

  return { front, back }
}

/* ---------- strap + clasp + card with physics ---------- */

const N = 18
const HALF = 0.17 // half strap width

function Clasp() {
  return (
    <group position={[0, 0, 0.02]}>
      {/* swivel ring */}
      <mesh position={[0, 0.12, 0]}>
        <torusGeometry args={[0.085, 0.018, 10, 24]} />
        <meshStandardMaterial color="#cfd3da" metalness={1} roughness={0.25} />
      </mesh>
      {/* body */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[0.075, 0.24, 0.045]} />
        <meshStandardMaterial color="#b9bec8" metalness={1} roughness={0.3} />
      </mesh>
      {/* hook through the card hole */}
      <mesh position={[0, -0.16, 0]}>
        <torusGeometry args={[0.055, 0.016, 10, 20]} />
        <meshStandardMaterial color="#cfd3da" metalness={1} roughness={0.25} />
      </mesh>
    </group>
  )
}

function Band({ textures }) {
  const strap = useRef()
  const fixed = useRef()
  const j1 = useRef()
  const j2 = useRef()
  const j3 = useRef()
  const card = useRef()
  const vec = useMemo(() => new THREE.Vector3(), [])
  const ang = useMemo(() => new THREE.Vector3(), [])
  const rot = useMemo(() => new THREE.Vector3(), [])
  const dir = useMemo(() => new THREE.Vector3(), [])
  const p = useMemo(() => new THREE.Vector3(), [])
  const tan = useMemo(() => new THREE.Vector3(), [])
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()]),
    []
  )
  const [dragged, drag] = useState(false)
  const [hovered, hover] = useState(false)

  // flat ribbon geometry, updated in place every frame (no allocations)
  const ribbon = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 2 * 3), 3).setUsage(THREE.DynamicDrawUsage))
    const normals = new Float32Array(N * 2 * 3)
    for (let i = 0; i < N * 2; i++) normals[i * 3 + 2] = 1
    g.setAttribute('normal', new THREE.BufferAttribute(normals, 3))
    const idx = []
    for (let i = 0; i < N - 1; i++) {
      const a = i * 2
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
    g.setIndex(idx)
    return g
  }, [])
  useEffect(() => () => ribbon.dispose(), [ribbon])

  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 2, linearDamping: 2 }

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1])
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1])
  useSphericalJoint(j3, card, [[0, 0, 0], [0, 0, 0]])

  useEffect(() => {
    document.body.style.cursor = hovered ? (dragged ? 'grabbing' : 'grab') : 'auto'
    return () => {
      document.body.style.cursor = 'auto'
    }
  }, [hovered, dragged])

  useFrame((state) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera)
      dir.copy(vec).sub(state.camera.position).normalize()
      vec.add(dir.multiplyScalar(state.camera.position.length()))
      ;[card, j1, j2, j3, fixed].forEach((r) => r.current?.wakeUp())
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z })
    }
    if (fixed.current && card.current && j3.current) {
      curve.points[0].copy(j3.current.translation())
      curve.points[1].copy(j2.current.translation())
      curve.points[2].copy(j1.current.translation())
      curve.points[3].copy(fixed.current.translation())
      const pos = ribbon.attributes.position.array
      for (let i = 0; i < N; i++) {
        const t = i / (N - 1)
        curve.getPoint(t, p)
        curve.getTangent(t, tan)
        const nx = -tan.y
        const ny = tan.x
        const len = Math.hypot(nx, ny) || 1
        const ox = (nx / len) * HALF
        const oy = (ny / len) * HALF
        const k = i * 6
        pos[k] = p.x + ox
        pos[k + 1] = p.y + oy
        pos[k + 2] = p.z
        pos[k + 3] = p.x - ox
        pos[k + 4] = p.y - oy
        pos[k + 5] = p.z
      }
      ribbon.attributes.position.needsUpdate = true

      ang.copy(card.current.angvel())
      rot.copy(card.current.rotation())
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z })
    }
  })

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[2, 0, 0]} ref={card} {...segmentProps} type={dragged ? 'kinematicPosition' : 'dynamic'}>
          <CuboidCollider args={[CARD_W / 2, CARD_H / 2, 0.02]} position={[0, -CARD_H / 2, 0]} />
          <group
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              e.target.releasePointerCapture(e.pointerId)
              drag(false)
            }}
            onPointerDown={(e) => {
              e.target.setPointerCapture(e.pointerId)
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())))
            }}
          >
            <Clasp />
            <group position={[0, -CARD_H / 2, 0]}>
              <RoundedBox args={[CARD_W, CARD_H, 0.045]} radius={0.1} smoothness={4}>
                <meshStandardMaterial color="#3a1230" metalness={0.2} roughness={0.5} />
              </RoundedBox>
              <mesh position={[0, 0, 0.0235]}>
                <planeGeometry args={[CARD_W - 0.02, CARD_H - 0.02]} />
                <meshStandardMaterial
                  map={textures.front}
                  roughness={0.45}
                  metalness={0.05}
                  emissive="#ffffff"
                  emissiveMap={textures.front}
                  emissiveIntensity={0.55}
                />
              </mesh>
              <mesh position={[0, 0, -0.0235]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[CARD_W - 0.02, CARD_H - 0.02]} />
                <meshStandardMaterial
                  map={textures.back}
                  roughness={0.45}
                  metalness={0.05}
                  emissive="#ffffff"
                  emissiveMap={textures.back}
                  emissiveIntensity={0.55}
                />
              </mesh>
            </group>
          </group>
        </RigidBody>
      </group>
      <mesh geometry={ribbon} frustumCulled={false}>
        <meshStandardMaterial color={STRAP} roughness={0.8} metalness={0} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
}

function Scene() {
  const textures = useBadgeTextures()
  return <Band textures={textures} />
}

export default function Lanyard({ active = true }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 13], fov: 25 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'never'}
      gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={Math.PI} />
      <Physics gravity={[0, -40, 0]} timeStep={1 / 60} paused={!active}>
        <Scene />
      </Physics>
      <Environment frames={1} resolution={256}>
        <Lightformer intensity={2} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="#F3ADC9" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={3} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
        <Lightformer intensity={10} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
      </Environment>
    </Canvas>
  )
}
