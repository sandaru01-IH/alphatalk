import { useEffect, useRef, useState } from 'react'
import { motion, useTransform, useMotionValueEvent } from 'framer-motion'

export default function MicDropOverlay({ scrollYProgress }) {
  const [dropped, setDropped] = useState(false)
  const [shaking, setShaking] = useState(false)
  const containerRef = useRef(null)

  const opacity = useTransform(scrollYProgress, [0.90, 0.93, 1.0], [0, 1, 1])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v >= 0.96 && !dropped) {
      setDropped(true)
      setTimeout(() => {
        setShaking(true)
        setTimeout(() => setShaking(false), 600)
      }, 100)
    }
    if (v < 0.92) {
      setDropped(false)
      setShaking(false)
    }
  })

  const lineVariants = {
    hidden: { scaleX: 0, originX: 0 },
    visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } },
  }

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, pointerEvents: 'none' }}
      className={`absolute inset-0 flex flex-col items-center justify-center text-center ${shaking ? 'shake' : ''}`}
    >
      {/* Flash effect */}
      <motion.div
        animate={dropped ? { opacity: [0, 0.6, 0] } : { opacity: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: '#F5C518',
          pointerEvents: 'none',
        }}
      />

      {/* Content slams in */}
      <div style={{ position: 'relative', zIndex: 10 }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={dropped ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="font-syne text-brand uppercase mb-4"
          style={{ fontSize: '10px', letterSpacing: '0.35em' }}
        >
          The stage is yours
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '100%' }}
            animate={dropped ? { y: 0 } : { y: '100%' }}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="font-bebas text-white leading-none"
            style={{ fontSize: 'clamp(48px, 11vw, 110px)' }}
          >
            YOUR STORY.
          </motion.h2>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '100%' }}
            animate={dropped ? { y: 0 } : { y: '100%' }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="font-bebas text-brand leading-none"
            style={{ fontSize: 'clamp(48px, 11vw, 110px)' }}
          >
            YOUR STAGE.
          </motion.h2>
        </div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: '100%' }}
            animate={dropped ? { y: 0 } : { y: '100%' }}
            transition={{ delay: 0.45, duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="font-bebas text-white leading-none mb-8"
            style={{ fontSize: 'clamp(48px, 11vw, 110px)' }}
          >
            ALPHATALK.
          </motion.h2>
        </div>

        {/* Decorative line */}
        <motion.div
          variants={lineVariants}
          initial="hidden"
          animate={dropped ? 'visible' : 'hidden'}
          style={{
            height: '2px',
            background: '#F5C518',
            marginBottom: '28px',
            width: '80px',
            margin: '0 auto 28px',
          }}
        />

        {/* CTA button */}
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={dropped ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          href="#apply"
          onClick={(e) => {
            e.preventDefault()
            document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' })
          }}
          style={{
            display: 'inline-block',
            background: '#F5C518',
            color: '#0A0A0A',
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '12px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            textDecoration: 'none',
            padding: '16px 36px',
            pointerEvents: 'auto',
            cursor: 'pointer',
          }}
        >
          Apply to Be a Guest →
        </motion.a>
      </div>
    </motion.div>
  )
}
