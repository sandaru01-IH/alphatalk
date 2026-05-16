import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = ['Episodes', 'Sessions', 'Guests', 'Apply']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase())
    el?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #1a1a1a' : 'none',
          padding: '20px 40px',
        }}
      >
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-0 select-none"
            style={{ textDecoration: 'none' }}
          >
            <span
              className="font-bebas text-white tracking-wide"
              style={{ fontSize: '26px', letterSpacing: '0.05em' }}
            >
              alpha
            </span>
            <span
              className="font-bebas text-brand tracking-wide"
              style={{ fontSize: '26px', letterSpacing: '0.05em' }}
            >
              talk
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="font-syne text-white/60 hover:text-brand transition-colors duration-200 relative group"
                style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {link}
                <span
                  className="absolute -bottom-1 left-0 w-full bg-brand"
                  style={{ height: '1px', transform: 'scaleX(0)', transformOrigin: 'left', transition: 'transform 0.25s ease' }}
                />
              </button>
            ))}
            <button
              onClick={() => scrollTo('Apply')}
              className="font-syne bg-brand text-dark font-semibold"
              style={{
                fontSize: '11px',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '10px 20px',
                border: 'none',
                cursor: 'pointer',
              }}
            >
              Apply Now
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 p-2 z-[60] relative"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="block bg-white"
              style={{ width: 24, height: 2, display: 'block' }}
            />
            <motion.span
              animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              className="block bg-brand"
              style={{ width: 24, height: 2, display: 'block' }}
            />
            <motion.span
              animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="block bg-white"
              style={{ width: 24, height: 2, display: 'block' }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-brand flex flex-col items-start justify-center"
            style={{ padding: '0 40px' }}
          >
            <div className="mb-12">
              <span className="font-syne text-dark/40" style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Menu
              </span>
            </div>
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ delay: i * 0.08 + 0.1, duration: 0.4 }}
                onClick={() => scrollTo(link)}
                className="font-bebas text-dark leading-none hover:text-dark/60 transition-colors duration-200"
                style={{ fontSize: 'clamp(60px, 14vw, 100px)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {link}
              </motion.button>
            ))}
            <div className="mt-12">
              <span className="font-dm text-dark/50" style={{ fontSize: '13px' }}>
                A sub-brand of AlphaGrid Global
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
