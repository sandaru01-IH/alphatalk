import { motion, useTransform } from 'framer-motion'

const TYPES = [
  { label: 'The Builder', desc: 'Making something from nothing.' },
  { label: 'The Visionary', desc: 'Sees what others haven\'t yet.' },
  { label: 'The Disruptor', desc: 'Breaking rules that needed breaking.' },
]

export default function WhoWeTalkToOverlay({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0.39, 0.44, 0.54, 0.60], [0, 1, 1, 0])
  const x = useTransform(scrollYProgress, [0.39, 0.44], ['40px', '0px'])

  return (
    <motion.div
      style={{ opacity, x, pointerEvents: 'none' }}
      className="absolute inset-0 flex items-center justify-end"
    >
      <div
        className="px-6 md:px-16 lg:px-20"
        style={{ maxWidth: '520px', width: '100%' }}
      >
        {/* Section label */}
        <p
          className="font-syne text-brand uppercase mb-4"
          style={{ fontSize: '10px', letterSpacing: '0.35em' }}
        >
          02 — Who We Talk To
        </p>

        {/* Heading */}
        <h2
          className="font-bebas text-white leading-none mb-8"
          style={{ fontSize: 'clamp(56px, 9vw, 100px)', lineHeight: 0.9 }}
        >
          THE PEOPLE<br />
          <span className="text-brand">WHO BUILD.</span>
        </h2>

        <p
          className="font-dm text-white/50 mb-8 leading-relaxed"
          style={{ fontSize: 'clamp(13px, 1.5vw, 16px)' }}
        >
          From first-time founders to world leaders — if you built something real, you belong on this mic.
        </p>

        {/* Type cards */}
        <div className="flex flex-col gap-3">
          {TYPES.map((type) => (
            <div
              key={type.label}
              style={{
                background: '#111111',
                borderLeft: '2px solid #F5C518',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <p className="font-syne text-white font-semibold" style={{ fontSize: '13px' }}>
                  {type.label}
                </p>
                <p className="font-dm text-white/40" style={{ fontSize: '12px' }}>
                  {type.desc}
                </p>
              </div>
              <span className="text-brand font-syne" style={{ fontSize: '18px' }}>→</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
