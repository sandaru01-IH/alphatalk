import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'YouTube', href: 'https://youtube.com' },
  { label: 'Spotify', href: 'https://spotify.com' },
]

export default function Footer() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer
      ref={ref}
      style={{
        background: '#0A0A0A',
        borderTop: '1px solid #1a1a1a',
        padding: 'clamp(60px, 8vw, 100px) 24px 40px',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Big tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2
            className="font-bebas text-brand leading-none"
            style={{ fontSize: 'clamp(52px, 12vw, 120px)' }}
          >
            "Be you! To you!"
          </h2>
        </motion.div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid #1a1a1a', marginBottom: '40px' }} />

        {/* Bottom row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
          }}
        >
          {/* Left: branding */}
          <div>
            <div className="flex items-center gap-0 mb-2">
              <span className="font-bebas text-white" style={{ fontSize: '22px', letterSpacing: '0.05em' }}>
                alpha
              </span>
              <span className="font-bebas text-brand" style={{ fontSize: '22px', letterSpacing: '0.05em' }}>
                talk
              </span>
            </div>
            <p className="font-dm text-white/30" style={{ fontSize: '12px' }}>
              A sub-brand of{' '}
              <a
                href="https://alphagridglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-brand transition-colors duration-200"
                style={{ textDecoration: 'none' }}
              >
                AlphaGrid Global
              </a>
            </p>
            <p className="font-dm text-white/20 mt-1" style={{ fontSize: '12px' }}>
              Colombo, Sri Lanka
            </p>
          </div>

          {/* Center: nav links */}
          <div className="flex gap-6 flex-wrap">
            {['Episodes', 'Sessions', 'Guests', 'Apply'].map((link) => (
              <button
                key={link}
                onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.3)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#F5C518')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.3)')}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Right: social links */}
          <div className="flex gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.3)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.target.style.color = '#F5C518')}
                onMouseLeave={(e) => (e.target.style.color = 'rgba(255,255,255,0.3)')}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div style={{ marginTop: '40px', borderTop: '1px solid #111111', paddingTop: '24px' }}>
          <p className="font-dm text-white/15 text-center" style={{ fontSize: '11px' }}>
            © 2026 AlphaTalk. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
