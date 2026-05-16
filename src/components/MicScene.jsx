import { useRef, useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Environment, Center } from '@react-three/drei'
import * as THREE from 'three'

// Scroll-driven keyframes: position, rotation, scale, explode factor
const KEYFRAMES = [
  { p: 0.00, pos: [0, 0, 0],   rot: [0, 0, 0],                  scale: 1,    explode: 0 },
  { p: 0.08, pos: [0, 0, 0],   rot: [0, Math.PI * 2, 0],        scale: 1,    explode: 0 },
  { p: 0.18, pos: [2.2, 0, 0], rot: [0.08, Math.PI * 0.4, 0],   scale: 0.85, explode: 0.9 },
  { p: 0.32, pos: [2.2, 0, 0], rot: [0.08, Math.PI * 0.4, 0],   scale: 0.85, explode: 0.9 },
  { p: 0.42, pos: [-2.2, 0, 0],rot: [-0.05, -Math.PI * 0.4, 0], scale: 0.85, explode: 0.6 },
  { p: 0.56, pos: [-2.2, 0, 0],rot: [-0.05, -Math.PI * 0.4, 0], scale: 0.85, explode: 0.6 },
  { p: 0.64, pos: [0, -0.8, -1.5], rot: [0.2, 0, 0],            scale: 0.65, explode: 0 },
  { p: 0.76, pos: [0, -0.8, -1.5], rot: [0.2, 0, 0],            scale: 0.65, explode: 0 },
  { p: 0.84, pos: [0, 0, 0],   rot: [0, 0, 0],                  scale: 1,    explode: 0 },
  { p: 0.90, pos: [0, 2.8, 0], rot: [0, 0, 0],                  scale: 1,    explode: 0 },
  { p: 0.94, pos: [0, 2.8, 0], rot: [0, 0, 0],                  scale: 1,    explode: 0 },
  { p: 1.00, pos: [0, -7, 0],  rot: [0.4, 0.1, 0.05],           scale: 1,    explode: 0 },
]

function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function getAnimState(p) {
  const kfs = KEYFRAMES
  for (let i = 0; i < kfs.length - 1; i++) {
    const k0 = kfs[i], k1 = kfs[i + 1]
    if (p >= k0.p && p <= k1.p) {
      const raw = (p - k0.p) / (k1.p - k0.p)
      const t = easeInOut(raw)
      return {
        pos: k0.pos.map((v, j) => lerp(v, k1.pos[j], t)),
        rot: k0.rot.map((v, j) => lerp(v, k1.rot[j], t)),
        scale: lerp(k0.scale, k1.scale, t),
        explode: lerp(k0.explode, k1.explode, t),
      }
    }
  }
  const last = kfs[kfs.length - 1]
  return { pos: last.pos, rot: last.rot, scale: last.scale, explode: last.explode }
}

export default function MicScene({ progressRef }) {
  const glbPath = `${import.meta.env.BASE_URL}podcast_microphone.glb`
  const { scene } = useGLTF(glbPath)
  const groupRef = useRef()
  const meshesRef = useRef([])
  const origPositions = useRef([])
  const explodeDirections = useRef([])
  const targetPos = useRef(new THREE.Vector3())
  const slowRotY = useRef(0)

  useEffect(() => {
    // Normalize model size
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const maxDim = Math.max(size.x, size.y, size.z)
    if (maxDim > 0) {
      const normalScale = 3 / maxDim
      scene.scale.setScalar(normalScale)
    }
    const box2 = new THREE.Box3().setFromObject(scene)
    const center = box2.getCenter(new THREE.Vector3())
    scene.position.sub(center)

    // Collect meshes + original positions + explode directions
    const meshes = []
    const orig = []
    const dirs = []
    scene.traverse((child) => {
      if (child.isMesh) {
        meshes.push(child)
        orig.push(child.position.clone())

        // Each mesh gets a unique outward explode direction
        const dir = child.position.clone()
        if (dir.length() < 0.01) {
          dir.set(
            (meshes.length % 3 - 1) * 0.6,
            ((meshes.length % 5) - 2) * 0.4,
            (meshes.length % 2 === 0 ? 1 : -1) * 0.5
          )
        }
        dirs.push(dir.normalize())

        // Enhance materials for dramatic lighting
        const mats = Array.isArray(child.material) ? child.material : [child.material]
        mats.forEach((mat) => {
          if (mat) {
            mat.roughness = Math.min((mat.roughness ?? 0.5), 0.35)
            mat.metalness = Math.max((mat.metalness ?? 0.5), 0.65)
            mat.needsUpdate = true
          }
        })
        child.castShadow = true
      }
    })
    meshesRef.current = meshes
    origPositions.current = orig
    explodeDirections.current = dirs
  }, [scene])

  useFrame((state, delta) => {
    if (!groupRef.current) return
    const p = progressRef.current
    const anim = getAnimState(p)

    // Slow continuous rotation in hero phase
    if (p < 0.07) {
      slowRotY.current += delta * 0.35
    }

    // Smooth group position
    targetPos.current.set(...anim.pos)
    groupRef.current.position.lerp(targetPos.current, 0.07)

    // Smooth group rotation
    const targetRotY = p < 0.07 ? slowRotY.current : anim.rot[1]
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, anim.rot[0], 0.07)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.07)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, anim.rot[2], 0.07)

    // Smooth scale
    const currentScale = groupRef.current.scale.x
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(currentScale, anim.scale, 0.07))

    // Explode individual meshes
    const explodeFactor = anim.explode
    meshesRef.current.forEach((mesh, i) => {
      const orig = origPositions.current[i]
      const dir = explodeDirections.current[i]
      if (orig && dir) {
        const target = orig.clone().addScaledVector(dir, explodeFactor * 1.8)
        mesh.position.lerp(target, 0.07)
      }
    })
  })

  return (
    <group ref={groupRef}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(`${import.meta.env.BASE_URL}podcast_microphone.glb`)
