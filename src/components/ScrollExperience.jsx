import { useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { useScroll, useMotionValueEvent } from 'framer-motion'
import MicScene from './MicScene'
import HeroOverlay from './overlays/HeroOverlay'
import WhoWeAreOverlay from './overlays/WhoWeAreOverlay'
import WhoWeTalkToOverlay from './overlays/WhoWeTalkToOverlay'
import EpisodesOverlay from './overlays/EpisodesOverlay'
import SessionsOverlay from './overlays/SessionsOverlay'
import MicDropOverlay from './overlays/MicDropOverlay'

export default function ScrollExperience() {
  const containerRef = useRef(null)
  const progressRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    progressRef.current = v
  })

  return (
    <div ref={containerRef} style={{ height: '650vh', position: 'relative', isolation: 'isolate' }}>
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          background: '#0A0A0A',
        }}
      >
        {/* 3D Canvas — full background */}
        <Canvas
          style={{ position: 'absolute', inset: 0 }}
          camera={{ position: [0, 0, 6], fov: 50 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.25} color="#ffffff" />
          <directionalLight position={[-4, 3, 4]} intensity={0.8} color="#ffffff" />
          <pointLight position={[0, -5, -2]} intensity={6} color="#F5C518" />
          <pointLight position={[3, -2, -3]} intensity={1.5} color="#F5C518" />
          <pointLight position={[-3, 2, 2]} intensity={0.4} color="#ffffff" />
          <Environment preset="studio" />
          <MicScene progressRef={progressRef} />
        </Canvas>

        {/* Content overlays — stacked, each controls its own visibility */}
        <HeroOverlay scrollYProgress={scrollYProgress} />
        <WhoWeAreOverlay scrollYProgress={scrollYProgress} />
        <WhoWeTalkToOverlay scrollYProgress={scrollYProgress} />
        <EpisodesOverlay scrollYProgress={scrollYProgress} />
        <SessionsOverlay scrollYProgress={scrollYProgress} />
        <MicDropOverlay scrollYProgress={scrollYProgress} />

        {/* Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(10,10,10,0.7) 100%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  )
}
