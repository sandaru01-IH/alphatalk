import { motion, useTransform } from 'framer-motion'

const SESSIONS = [
  { code: 'S01·E01', title: 'Pilot Recording', status: 'Coming Soon', location: 'Colombo, Sri Lanka' },
  { code: 'S01·E02', title: 'TBA', status: 'Open for Guests', location: 'Colombo, Sri Lanka' },
  { code: 'S01·E03', title: 'TBA', status: 'Open for Guests', location: 'Colombo, Sri Lanka' },
]

export default function SessionsOverlay({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0.80, 0.83, 0.86, 0.89], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0.80, 0.83], ['30px', '0px'])

  return (
    <motion.div
      id="sessions"
      style={{ opacity, y, pointerEvents: 'none' }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <div style={{ width: '100%', maxWidth: '680px', padding: '0 24px' }}>
        {/* Section label */}
        <p
          className="font-syne text-brand uppercase mb-4"
          style={{ fontSize: '10px', letterSpacing: '0.35em' }}
        >
          04 — Sessions
        </p>

        <h2
          className="font-bebas text-white leading-none mb-8"
          style={{ fontSize: 'clamp(56px, 9vw, 96px)', lineHeight: 0.9 }}
        >
          RECORDING<br />
          <span className="text-brand">SESSIONS.</span>
        </h2>

        {/* Session rows */}
        <div className="flex flex-col">
          {SESSIONS.map((s, i) => (
            <div
              key={i}
              style={{
                borderTop: '1px solid #1a1a1a',
                padding: '16px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div className="flex items-center gap-6">
                <span
                  className="font-bebas text-white/20"
                  style={{ fontSize: '24px', minWidth: '70px' }}
                >
                  {s.code}
                </span>
                <div>
                  <p className="font-syne text-white font-semibold" style={{ fontSize: '14px' }}>
                    {s.title}
                  </p>
                  <p className="font-dm text-white/40" style={{ fontSize: '12px' }}>
                    {s.location}
                  </p>
                </div>
              </div>
              <span
                style={{
                  background: s.status === 'Coming Soon' ? '#1a1a1a' : 'rgba(245,197,24,0.12)',
                  color: s.status === 'Coming Soon' ? '#666' : '#F5C518',
                  border: `1px solid ${s.status === 'Coming Soon' ? '#2a2a2a' : 'rgba(245,197,24,0.3)'}`,
                  padding: '4px 10px',
                  fontSize: '10px',
                  fontFamily: 'Syne, sans-serif',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {s.status}
              </span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #1a1a1a' }} />
        </div>

        <p className="font-dm text-white/30 mt-6" style={{ fontSize: '12px' }}>
          Want a seat in the room?{' '}
          <span className="text-brand underline" style={{ cursor: 'pointer' }}>
            Apply below.
          </span>
        </p>
      </div>
    </motion.div>
  )
}
