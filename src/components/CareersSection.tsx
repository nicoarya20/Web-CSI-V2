import { useEffect, useRef, useState } from 'react'

const roles = [
  {
    title: 'Innovation & Growth Manager',
    dept: 'Strategy',
    type: 'Full-time',
    overview: 'Lead market discovery, strategic partnerships, and growth initiatives. This role connects innovation with real-world adoption.',
    tags: ['Strategy', 'BD', 'Market Validation'],
  },
  {
    title: 'Technical Lead',
    dept: 'Engineering',
    type: 'Full-time',
    overview: 'Lead engineering execution, guide technical decisions, and mentor the development team.',
    tags: ['Architecture', 'Full-Stack', 'Team Lead'],
  },
  {
    title: 'Product Builder',
    dept: 'Product',
    type: 'Full-time',
    overview: 'Build, test, and iterate new ideas quickly. Transform concepts into working prototypes and usable products.',
    tags: ['Prototyping', 'Fast Execution', 'Ownership'],
  },
  {
    title: 'Full Stack Engineer',
    dept: 'Engineering',
    type: 'Full-time',
    overview: 'Design and develop modern web applications, APIs, backend systems, and intelligent digital products.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
  },
]

const applicationSteps = ['Application', 'Conversation', 'Practical Challenge', 'Final Interview', 'Welcome Aboard']

export default function CareersSection() {
  const [visible, setVisible] = useState(false)
  const [openRole, setOpenRole] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="careers" ref={sectionRef} style={{ padding: '140px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div style={{ position: 'absolute', top: 0, right: 0, width: '40%', height: '100%', background: 'radial-gradient(ellipse at right, rgba(143,92,255,0.04) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">Careers</span>
          <h2 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: '700', letterSpacing: '-0.025em', marginTop: '16px', lineHeight: '1.05', marginBottom: '20px' }}>
            Build What<br />
            <span className="text-gradient">Comes Next.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '17px', maxWidth: '500px', lineHeight: '1.7', fontWeight: '300' }}>
            We are building the next generation of intelligence systems. We are looking for curious minds who want to create meaningful impact through technology.
          </p>
        </div>

        {/* Roles */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s 0.3s ease',
        }}>
          {roles.map((role, i) => (
            <RoleRow
              key={role.title}
              role={role}
              index={i}
              isOpen={openRole === i}
              onToggle={() => setOpenRole(openRole === i ? null : i)}
              visible={visible}
              delay={i * 0.1}
            />
          ))}
        </div>

        {/* Application flow */}
        <div style={{
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s 0.6s ease',
        }}>
          <div style={{ marginBottom: '32px' }}>
            <span className="section-label">Application Process</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0', flexWrap: 'wrap', rowGap: '16px' }}>
            {applicationSteps.map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(0,216,255,0.3)',
                    background: 'rgba(0,216,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '11px',
                    color: '#00d8ff',
                    fontFamily: 'monospace',
                  }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <span style={{ fontSize: '11px', color: '#aab4c0', letterSpacing: '0.06em', whiteSpace: 'nowrap', maxWidth: '80px', textAlign: 'center', lineHeight: '1.4' }}>
                    {step}
                  </span>
                </div>
                {i < applicationSteps.length - 1 && (
                  <div style={{ width: '40px', height: '1px', background: 'rgba(0,216,255,0.15)', marginBottom: '26px', flexShrink: 0 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function RoleRow({ role, index, isOpen, onToggle, visible, delay }: {
  role: typeof roles[0]; index: number; isOpen: boolean
  onToggle: () => void; visible: boolean; delay: number
}) {
  return (
    <div
      onClick={onToggle}
      style={{
        border: '1px solid rgba(0,216,255,0.1)',
        borderRadius: '4px',
        overflow: 'hidden',
        cursor: 'pointer',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.6s ${delay}s ease, transform 0.6s ${delay}s ease, border-color 0.3s ease`,
        borderColor: isOpen ? 'rgba(0,216,255,0.3)' : 'rgba(0,216,255,0.1)',
        background: isOpen ? 'rgba(0,216,255,0.03)' : 'transparent',
      }}
    >
      {/* Header row */}
      <div style={{
        padding: '24px 28px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
          <div style={{
            fontSize: '10px',
            fontFamily: 'monospace',
            color: 'rgba(0,216,255,0.35)',
            letterSpacing: '0.1em',
            minWidth: '24px',
          }}>
            {String(index + 1).padStart(2, '0')}
          </div>
          <div>
            <div style={{ fontSize: '16px', fontWeight: '500', color: '#fff', letterSpacing: '-0.01em' }}>
              {role.title}
            </div>
            <div style={{ fontSize: '12px', color: '#aab4c0', marginTop: '4px', letterSpacing: '0.04em' }}>
              {role.dept} · {role.type}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {role.tags.map(tag => (
              <span key={tag} style={{
                fontSize: '10px',
                padding: '3px 10px',
                background: 'rgba(0,216,255,0.06)',
                border: '1px solid rgba(0,216,255,0.15)',
                borderRadius: '2px',
                color: 'rgba(0,216,255,0.7)',
                letterSpacing: '0.06em',
              }}>
                {tag}
              </span>
            ))}
          </div>
          <div style={{
            width: '28px',
            height: '28px',
            border: '1px solid rgba(0,216,255,0.2)',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.3s ease',
            transform: isOpen ? 'rotate(45deg)' : 'none',
            flexShrink: 0,
          }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <line x1="6" y1="2" x2="6" y2="10" stroke="rgba(0,216,255,0.6)" strokeWidth="1" />
              <line x1="2" y1="6" x2="10" y2="6" stroke="rgba(0,216,255,0.6)" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>

      {/* Expanded */}
      {isOpen && (
        <div style={{ padding: '0 28px 28px', borderTop: '1px solid rgba(0,216,255,0.08)' }}>
          <p style={{ fontSize: '14px', color: '#aab4c0', lineHeight: '1.8', marginTop: '20px', marginBottom: '24px', fontWeight: '300' }}>
            {role.overview}
          </p>
          <button className="btn-primary" style={{ fontSize: '11px', padding: '10px 24px' }}>
            Apply Now
          </button>
        </div>
      )}
    </div>
  )
}
