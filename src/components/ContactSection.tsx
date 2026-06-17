import { useEffect, useRef, useState } from 'react'

const inquiryTypes = ['Partnership', 'Government', 'Enterprise', 'Investor', 'Career', 'General']

export default function ContactSection() {
  const [visible, setVisible] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', org: '', email: '', type: '', message: '' })
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} style={{ padding: '140px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.3 }} />
      <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(0,216,255,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '64px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">Contact</span>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: '700', letterSpacing: '-0.025em', marginTop: '16px', lineHeight: '1.05', marginBottom: '16px' }}>
            Let's Start<br />
            <span className="text-gradient">A Conversation.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '16px', lineHeight: '1.7', fontWeight: '300', maxWidth: '500px', margin: '0 auto' }}>
            Whether you are exploring a partnership, discussing an opportunity, or simply curious about what we are building, we would be glad to connect.
          </p>
        </div>

        {/* Form or success */}
        <div style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s 0.3s ease',
        }}>
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Row 1 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <FormField
                  label="Name"
                  value={form.name}
                  onChange={v => setForm({ ...form, name: v })}
                  placeholder="Your name"
                  required
                />
                <FormField
                  label="Organization"
                  value={form.org}
                  onChange={v => setForm({ ...form, org: v })}
                  placeholder="Your organization"
                />
              </div>

              <FormField
                label="Email"
                type="email"
                value={form.email}
                onChange={v => setForm({ ...form, email: v })}
                placeholder="your@email.com"
                required
              />

              {/* Inquiry Type */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#aab4c0' }}>
                  Inquiry Type
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {inquiryTypes.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setForm({ ...form, type })}
                      style={{
                        padding: '8px 16px',
                        background: form.type === type ? 'rgba(0,216,255,0.12)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${form.type === type ? '#00d8ff' : 'rgba(255,255,255,0.1)'}`,
                        borderRadius: '2px',
                        color: form.type === type ? '#00d8ff' : 'rgba(255,255,255,0.45)',
                        fontSize: '12px',
                        letterSpacing: '0.06em',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#aab4c0' }}>
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="What would you like to discuss?"
                  rows={4}
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '2px',
                    color: '#fff',
                    fontSize: '14px',
                    padding: '14px 16px',
                    resize: 'none',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.2s',
                    outline: 'none',
                    lineHeight: '1.6',
                  }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(0,216,255,0.4)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '8px' }}>
                Start The Conversation
              </button>
            </form>
          ) : (
            <SuccessState />
          )}
        </div>
      </div>
    </section>
  )
}

function FormField({ label, type = 'text', value, onChange, placeholder, required }: {
  label: string; type?: string; value: string
  onChange: (v: string) => void; placeholder: string; required?: boolean
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <label style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#aab4c0' }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '2px',
          color: '#fff',
          fontSize: '14px',
          padding: '12px 16px',
          fontFamily: 'inherit',
          transition: 'border-color 0.2s',
          outline: 'none',
        }}
        onFocus={e => { e.target.style.borderColor = 'rgba(0,216,255,0.4)' }}
        onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.1)' }}
      />
    </div>
  )
}

function SuccessState() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          border: '1px solid #00d8ff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(0,216,255,0.3)',
          animation: 'glow-pulse 2s ease-in-out infinite',
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5 12L10 17L19 8" stroke="#00d8ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <p style={{ fontSize: '20px', fontWeight: '500', marginBottom: '12px' }}>Message received.</p>
          <p style={{ fontSize: '14px', color: '#aab4c0', lineHeight: '1.7', maxWidth: '360px', margin: '0 auto' }}>
            Thank you. Your message has been received. Our team will review your inquiry and get back to you shortly.
          </p>
        </div>
      </div>
    </div>
  )
}
