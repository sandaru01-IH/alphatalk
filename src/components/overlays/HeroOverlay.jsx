import { motion, useTransform } from 'framer-motion'

export default function HeroOverlay({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0, 0.06, 0.12], [1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.12], ['0px', '-40px'])

  return (
    <motion.div
      style={{ opacity, y, pointerEvents: 'none' }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
    >
      {/* Tag line above */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-syne text-brand uppercase tracking-[0.3em] mb-6"
        style={{ fontSize: '11px' }}
      >
        A sub-brand of AlphaGrid Global
      </motion.p>

      {/* Main title */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="font-bebas text-white leading-none"
        style={{ fontSize: 'clamp(80px, 18vw, 180px)', letterSpacing: '0.02em' }}
      >
        alpha<span className="text-brand">talk</span>
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="font-syne text-white/80 italic mt-4"
        style={{ fontSize: 'clamp(18px, 3vw, 28px)', fontWeight: 400 }}
      >
        "Be you! To you!"
      </motion.p>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="font-dm text-white/40 mt-3"
        style={{ fontSize: '14px', letterSpacing: '0.05em' }}
      >
        Real conversations. No scripts. No filters.
      </motion.p>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span
          className="font-syne text-white/30 uppercase"
          style={{ fontSize: '9px', letterSpacing: '0.3em' }}
        >
          Scroll to begin
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.25 }}
              className="block bg-brand rounded-full"
              style={{ width: 2, height: 6 }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Waveform decoration */}
      <div
        className="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-0.5 overflow-hidden"
        style={{ height: '40px', opacity: 0.15 }}
      >
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="bg-brand"
            style={{
              width: '3px',
              height: `${Math.abs(Math.sin((i * 0.4) + Date.now() * 0.001)) * 100}%`,
              minHeight: '4px',
              animation: `wave ${0.8 + (i % 5) * 0.15}s ease-in-out ${i * 0.03}s infinite alternate`,
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
