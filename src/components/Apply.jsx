import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const FIELDS = [
  { id: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
  { id: 'role', label: 'What You Do', type: 'text', placeholder: 'Founder, creator, builder...' },
  { id: 'story', label: 'Your Story in One Line', type: 'text', placeholder: 'The one thing you\'d want the world to know' },
  { id: 'social', label: 'Instagram / LinkedIn', type: 'text', placeholder: '@handle or URL' },
  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'We\'ll reach out here' },
]

export default function Apply() {
  const [tab, setTab] = useState('self')
  const [form, setForm] = useState({})
  const [sent, setSent] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const handleSubmit = (e) => {
    e.preventDefault()
    // EmailJS or backend integration point
    setSent(true)
  }

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section id="apply" style={{ background: '#0A0A0A', borderTop: '1px solid #1a1a1a' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(60px, 10vw, 120px) 24px' }}>
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Header */}
          <motion.p
            variants={itemVariants}
            className="font-syne text-brand uppercase mb-3"
            style={{ fontSize: '10px', letterSpacing: '0.35em' }}
          >
            05 — Apply
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="font-bebas text-white leading-none mb-4"
            style={{ fontSize: 'clamp(52px, 10vw, 120px)', lineHeight: 0.9 }}
          >
            THINK YOU<br />
            HAVE A STORY?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-dm text-white/50 mb-12"
            style={{ fontSize: 'clamp(14px, 1.6vw, 18px)', maxWidth: '480px', lineHeight: 1.7 }}
          >
            We don't care about your follower count. We care about your story. If you've built something real — we want to hear it.
          </motion.p>

          {/* Tab switcher */}
          <motion.div variants={itemVariants} className="flex gap-0 mb-10">
            {['self', 'nominate'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: '12px 24px',
                  background: tab === t ? '#F5C518' : 'transparent',
                  color: tab === t ? '#0A0A0A' : '#666',
                  border: '1px solid',
                  borderColor: tab === t ? '#F5C518' : '#2a2a2a',
                  fontFamily: 'Syne, sans-serif',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {t === 'self' ? 'I want to be on the show' : 'I know someone who should'}
              </button>
            ))}
          </motion.div>

          {/* Form */}
          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                borderLeft: '3px solid #F5C518',
                paddingLeft: '24px',
                paddingTop: '8px',
                paddingBottom: '8px',
              }}
            >
              <p className="font-bebas text-brand" style={{ fontSize: '42px', lineHeight: 1 }}>
                We got it.
              </p>
              <p className="font-dm text-white/50 mt-2" style={{ fontSize: '15px' }}>
                The mic is waiting. We'll reach out soon.
              </p>
            </motion.div>
          ) : (
            <motion.form
              variants={containerVariants}
              onSubmit={handleSubmit}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}
            >
              {FIELDS.map((field) => (
                <motion.div key={field.id} variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label
                    htmlFor={field.id}
                    className="font-syne text-white/40 uppercase"
                    style={{ fontSize: '10px', letterSpacing: '0.2em' }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.id] || ''}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    required
                    style={{
                      background: '#111',
                      border: '1px solid #2a2a2a',
                      borderRadius: 0,
                      padding: '14px 16px',
                      color: '#F5F5F5',
                      fontFamily: 'DM Sans, sans-serif',
                      fontSize: '15px',
                      outline: 'none',
                      transition: 'border-color 0.2s',
                      width: '100%',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#F5C518')}
                    onBlur={(e) => (e.target.style.borderColor = '#2a2a2a')}
                  />
                </motion.div>
              ))}

              {/* Textarea spans full width */}
              <motion.div
                variants={itemVariants}
                style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '6px' }}
              >
                <label
                  htmlFor="message"
                  className="font-syne text-white/40 uppercase"
                  style={{ fontSize: '10px', letterSpacing: '0.2em' }}
                >
                  Anything else we should know?
                </label>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Optional — go wild."
                  value={form.message || ''}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    background: '#111',
                    border: '1px solid #2a2a2a',
                    borderRadius: 0,
                    padding: '14px 16px',
                    color: '#F5F5F5',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '15px',
                    outline: 'none',
                    resize: 'vertical',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = '#F5C518')}
                  onBlur={(e) => (e.target.style.borderColor = '#2a2a2a')}
                />
              </motion.div>

              {/* Submit */}
              <motion.div variants={itemVariants} style={{ gridColumn: '1 / -1' }}>
                <button
                  type="submit"
                  className="group"
                  style={{
                    background: '#F5C518',
                    color: '#0A0A0A',
                    fontFamily: 'Syne, sans-serif',
                    fontWeight: 700,
                    fontSize: '13px',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    padding: '18px 48px',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = '#0A0A0A'
                    e.target.style.color = '#F5C518'
                    e.target.style.outline = '2px solid #F5C518'
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = '#F5C518'
                    e.target.style.color = '#0A0A0A'
                    e.target.style.outline = 'none'
                  }}
                >
                  Send It →
                </button>
              </motion.div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
