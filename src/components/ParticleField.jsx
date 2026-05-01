import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ParticleField() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = el.clientWidth
    let height = el.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
    camera.position.z = 28

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    // --- Particles ---
    const COUNT = 520
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const phases = new Float32Array(COUNT)

    const palette = [
      new THREE.Color('#7C3AED'),
      new THREE.Color('#A78BFA'),
      new THREE.Color('#C4B5FD'),
      new THREE.Color('#F59E0B'),
      new THREE.Color('#FCD34D'),
    ]

    for (let i = 0; i < COUNT; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const r = 18 + Math.random() * 14

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22

      const c = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b

      phases[i] = Math.random() * Math.PI * 2
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // --- Subtle connecting lines (short range) ---
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x7C3AED,
      transparent: true,
      opacity: 0.07,
    })
    const lineGeometry = new THREE.BufferGeometry()
    const lp = []
    for (let i = 0; i < COUNT; i += 3) {
      for (let j = i + 1; j < Math.min(i + 4, COUNT); j++) {
        const dx = positions[i * 3] - positions[j * 3]
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 6) {
          lp.push(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
          lp.push(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2])
        }
      }
    }
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lp), 3))
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial)
    scene.add(lines)

    // --- Mouse parallax ---
    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // --- Animation ---
    let animId
    let t = 0
    const originalPos = positions.slice()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!prefersReducedMotion) {
        t += 0.004
        const posAttr = geo.attributes.position
        for (let i = 0; i < COUNT; i++) {
          posAttr.array[i * 3 + 1] =
            originalPos[i * 3 + 1] + Math.sin(t + phases[i]) * 0.5
          posAttr.array[i * 3] =
            originalPos[i * 3] + Math.cos(t * 0.6 + phases[i]) * 0.3
        }
        posAttr.needsUpdate = true
        points.rotation.y += mouseX * 0.0008 + 0.0005
        points.rotation.x += mouseY * 0.0006
        lines.rotation.y = points.rotation.y
        lines.rotation.x = points.rotation.x
      }
      renderer.render(scene, camera)
    }
    animate()

    // --- Resize ---
    const onResize = () => {
      if (!el) return
      width = el.clientWidth
      height = el.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      geo.dispose()
      mat.dispose()
      lineGeometry.dispose()
      lineMaterial.dispose()
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
