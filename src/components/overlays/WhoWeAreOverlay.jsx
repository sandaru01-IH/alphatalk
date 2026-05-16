import { motion, useTransform } from 'framer-motion'

export default function WhoWeAreOverlay({ scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [0.13, 0.19, 0.30, 0.38], [0, 1, 1, 0])
  const x = useTransform(scrollYProgress, [0.13, 0.19], ['-40px', '0px'])

  return (
    <motion.div
      style={{ opacity, x, pointerEvents: 'none' }}
      className="absolute inset-0 flex items-center"
    >
      <div
        className="w-full px-6 md:px-16 lg:px-20"
        style={{ maxWidth: '520px' }}
      >
        {/* Section label */}
        <p
          className="font-syne text-brand uppercase mb-4"
          style={{ fontSize: '10px', letterSpacing: '0.35em' }}
        >
          01 — Who We Are
        </p>

        {/* Big heading */}
        <h2
          className="font-bebas text-white leading-none mb-6"
          style={{ fontSize: 'clamp(64px, 11vw, 110px)', lineHeight: 0.9 }}
        >
          WE ARE<br />
          <span className="text-brand">ALPHATALK.</span>
        </h2>

        {/* Body */}
        <p
          className="font-dm text-white/60 mb-8 leading-relaxed"
          style={{ fontSize: 'clamp(14px, 1.6vw, 17px)' }}
        >
          Two guys from Colombo with a mic, a mission, and zero tolerance for boring conversations.
        </p>

        {/* Host cards */}
        <div className="flex gap-4">
          {['Sandaruwan', 'Samith'].map((name) => (
            <div
              key={name}
              style={{
                borderLeft: '2px solid #F5C518',
                paddingLeft: '12px',
              }}
            >
              {/* Placeholder photo */}
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  background: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span className="font-bebas text-brand" style={{ fontSize: '28px' }}>
                  {name[0]}
                </span>
              </div>
              <p className="font-syne text-white font-semibold" style={{ fontSize: '13px' }}>
                {name}
              </p>
              <p className="font-dm text-white/40" style={{ fontSize: '11px' }}>
                Host
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
