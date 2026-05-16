import { motion, useTransform } from 'framer-motion'

const PLATFORMS = ['YouTube', 'Spotify', 'Apple Podcasts']

export default function EpisodesOverlay({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0.61, 0.65, 0.73, 0.79], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0.61, 0.65], ['30px', '0px'])

  return (
    <motion.div
      id="episodes"
      style={{ opacity, y, pointerEvents: 'none' }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center"
    >
      {/* Section label */}
      <p
        className="font-syne text-brand uppercase mb-4"
        style={{ fontSize: '10px', letterSpacing: '0.35em' }}
      >
        03 — Episodes
      </p>

      {/* Big "EPISODE ZERO" treatment */}
      <div className="relative">
        {/* Ghost text behind */}
        <p
          className="font-bebas text-white/[0.03] absolute select-none"
          style={{
            fontSize: 'clamp(100px, 22vw, 240px)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            whiteSpace: 'nowrap',
            lineHeight: 1,
          }}
        >
          EPISODE
        </p>

        <h2
          className="font-bebas text-white leading-none relative z-10"
          style={{ fontSize: 'clamp(72px, 14vw, 140px)', lineHeight: 0.9 }}
        >
          EPISODE
          <br />
          <span className="text-brand">ZERO.</span>
        </h2>
      </div>

      <p
        className="font-dm text-white/50 mt-6 max-w-sm"
        style={{ fontSize: 'clamp(13px, 1.6vw, 16px)', lineHeight: 1.7 }}
      >
        The first conversation hasn't started yet.
        <br />But it's coming.
      </p>

      {/* Platform badges */}
      <div className="flex gap-3 mt-8 flex-wrap justify-center">
        {PLATFORMS.map((p) => (
          <div
            key={p}
            style={{
              border: '1px solid #2a2a2a',
              padding: '8px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <span
              className="block bg-brand rounded-full"
              style={{ width: 6, height: 6 }}
            />
            <span className="font-syne text-white/60" style={{ fontSize: '11px', letterSpacing: '0.1em' }}>
              {p}
            </span>
          </div>
        ))}
      </div>

      <p
        className="font-syne text-brand uppercase mt-6"
        style={{ fontSize: '10px', letterSpacing: '0.25em' }}
      >
        Season 01 · Dropping Soon
      </p>
    </motion.div>
  )
}
