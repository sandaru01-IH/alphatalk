import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const PLATFORMS = [
  {
    name: 'YouTube',
    handle: '@AlphaTalkLK',
    icon: '▶',
    url: 'https://youtube.com',
    color: '#FF0000',
  },
  {
    name: 'Spotify',
    handle: 'AlphaTalk',
    icon: '♪',
    url: 'https://spotify.com',
    color: '#1DB954',
  },
  {
    name: 'Apple Podcasts',
    handle: 'AlphaTalk',
    icon: '◉',
    url: 'https://podcasts.apple.com',
    color: '#FC3C44',
  },
  {
    name: 'Instagram',
    handle: '@alphatalk.lk',
    icon: '◈',
    url: 'https://instagram.com',
    color: '#E1306C',
  },
]

export default function FindUsOn() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="episodes"
      style={{
        background: '#0d0d0d',
        borderTop: '1px solid #1a1a1a',
        borderBottom: '1px solid #1a1a1a',
      }}
    >
      <div
        style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(60px, 8vw, 100px) 24px' }}
        ref={ref}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-syne text-brand uppercase mb-10"
          style={{ fontSize: '10px', letterSpacing: '0.35em' }}
        >
          Find us on
        </motion.p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1px',
            background: '#1a1a1a',
          }}
        >
          {PLATFORMS.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: '#0A0A0A',
                padding: '32px 28px',
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative',
                overflow: 'hidden',
                transition: 'background 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#111111'
                e.currentTarget.querySelector('.platform-icon').style.color = platform.color
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#0A0A0A'
                e.currentTarget.querySelector('.platform-icon').style.color = '#F5C518'
              }}
            >
              <span
                className="platform-icon font-bebas text-brand"
                style={{ fontSize: '36px', lineHeight: 1, transition: 'color 0.25s' }}
              >
                {platform.icon}
              </span>
              <div>
                <p className="font-syne text-white font-semibold" style={{ fontSize: '16px' }}>
                  {platform.name}
                </p>
                <p className="font-dm text-white/40" style={{ fontSize: '13px' }}>
                  {platform.handle}
                </p>
              </div>
              <span
                className="font-syne text-white/20"
                style={{ fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: 'auto' }}
              >
                Follow →
              </span>

              {/* Hover line */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '2px',
                  background: '#F5C518',
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  transition: 'transform 0.3s ease',
                }}
                className="platform-line"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
