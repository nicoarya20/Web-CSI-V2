import { useEffect, useRef, useState } from 'react'

const deployments = [
  {
    id: 'public',
    category: 'Public Services',
    description: 'Digital transformation initiatives for citizen engagement, operational visibility, and service coordination.',
    region: 'Indonesia',
    icon: <PublicIcon />,
    index: '01',
  },
  {
    id: 'infra',
    category: 'Infrastructure',
    description: 'Integrated monitoring environments connecting assets, operations, and situational awareness.',
    region: 'Indonesia',
    icon: <InfraIcon />,
    index: '02',
  },
  {
    id: 'logistics',
    category: 'Logistics',
    description: 'Operational intelligence deployments supporting visibility, workflow optimization, and decision support.',
    region: 'International',
    icon: <LogisticsIcon />,
    index: '03',
  },
  {
    id: 'hospitality',
    category: 'Hospitality',
    description: 'Intelligence-driven engagement frameworks for modern guest experiences.',
    region: 'Southeast Asia',
    icon: <HospitalityIcon />,
    index: '04',
  },
  {
    id: 'communities',
    category: 'Communities',
    description: 'Connected environments that improve communication, participation, and collective action.',
    region: 'Indonesia',
    icon: <CommIcon />,
    index: '05',
  },
]

export default function DeploymentsSection() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.1 })
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="deployments" ref={sectionRef} style={{ padding: '140px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Dot grid background */}
      <div className="dot-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />

      <div style={{ maxWidth: '1160px', margin: '0 auto', position: 'relative' }}>
        {/* Header */}
        <div style={{
          maxWidth: '640px',
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">Selected Deployments</span>
          <h2 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: '700', letterSpacing: '-0.025em', marginTop: '16px', lineHeight: '1.1', marginBottom: '20px' }}>
            Built for real-world environments<br />
            <span className="text-gradient">where decisions matter.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '16px', lineHeight: '1.7', fontWeight: '300' }}>
            Deployed across sectors where complexity is real and the cost of poor decisions is high.
          </p>
        </div>

        {/* Cards grid — 3 + 2 layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {deployments.slice(0, 3).map((d, i) => (
            <DeploymentCard key={d.id} d={d} visible={visible} delay={i * 0.12} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px', maxWidth: '66.7%' }}>
          {deployments.slice(3).map((d, i) => (
            <DeploymentCard key={d.id} d={d} visible={visible} delay={(i + 3) * 0.12} />
          ))}
        </div>
      </div>
    </section>
  )
}

function DeploymentCard({ d, visible, delay }: { d: typeof deployments[0]; visible: boolean; delay: number }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className="card-border"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '40px 32px',
        borderRadius: '4px',
        position: 'relative',
        overflow: 'hidden',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.7s ${delay}s ease, transform 0.7s ${delay}s ease`,
        cursor: 'default',
      }}
    >
      {/* Top accent */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: hovered ? '0' : '100%',
        right: hovered ? '0' : '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #00d8ff, transparent)',
        transition: 'left 0.5s ease, right 0.5s ease',
      }} />

      {/* Index */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontSize: '11px',
        fontFamily: 'monospace',
        color: 'rgba(0,216,255,0.2)',
        letterSpacing: '0.1em',
      }}>
        {d.index}
      </div>

      {/* Icon */}
      <div style={{ marginBottom: '24px', transform: hovered ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s ease' }}>
        {d.icon}
      </div>

      {/* Category */}
      <div style={{
        fontSize: '10px',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: '#00d8ff',
        marginBottom: '12px',
        fontWeight: '500',
      }}>
        {d.category}
      </div>

      {/* Description */}
      <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.75', marginBottom: '24px', fontWeight: '300' }}>
        {d.description}
      </p>

      {/* Region badge */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="6" cy="6" r="5" stroke="rgba(0,216,255,0.4)" strokeWidth="1" />
          <path d="M1 6Q3 4 6 6Q9 8 11 6" stroke="rgba(0,216,255,0.4)" strokeWidth="0.8" fill="none" />
          <line x1="6" y1="1" x2="6" y2="11" stroke="rgba(0,216,255,0.3)" strokeWidth="0.8" />
        </svg>
        <span style={{ fontSize: '11px', color: 'rgba(0,216,255,0.6)', letterSpacing: '0.1em' }}>{d.region}</span>
      </div>
    </div>
  )
}

function PublicIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <rect x="8" y="18" width="28" height="20" rx="1" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.04)" />
      <path d="M4 18L22 6L40 18" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" fill="none" />
      <rect x="17" y="26" width="10" height="12" rx="1" stroke="rgba(0,216,255,0.4)" strokeWidth="1" fill="rgba(0,216,255,0.08)" />
      <rect x="10" y="22" width="6" height="6" rx="0.5" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <rect x="28" y="22" width="6" height="6" rx="0.5" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <circle cx="22" cy="14" r="2" fill="#00d8ff" fillOpacity="0.6" />
    </svg>
  )
}

function InfraIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <rect x="4" y="28" width="8" height="12" rx="1" stroke="rgba(0,216,255,0.4)" strokeWidth="1" fill="rgba(0,216,255,0.06)" />
      <rect x="16" y="20" width="8" height="20" rx="1" stroke="rgba(0,216,255,0.5)" strokeWidth="1" fill="rgba(0,216,255,0.08)" />
      <rect x="28" y="14" width="8" height="26" rx="1" stroke="rgba(0,216,255,0.6)" strokeWidth="1" fill="rgba(0,216,255,0.1)" />
      <rect x="4" y="4" width="36" height="8" rx="1" stroke="rgba(0,216,255,0.25)" strokeWidth="1" fill="rgba(0,216,255,0.03)" />
      <line x1="8" y1="12" x2="8" y2="28" stroke="rgba(0,216,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="20" y1="12" x2="20" y2="20" stroke="rgba(0,216,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="32" y1="12" x2="32" y2="14" stroke="rgba(0,216,255,0.2)" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="32" cy="17" r="2" fill="#00d8ff" />
    </svg>
  )
}

function LogisticsIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <circle cx="8" cy="22" r="5" stroke="rgba(0,216,255,0.5)" strokeWidth="1" fill="rgba(0,216,255,0.08)" />
      <circle cx="36" cy="22" r="5" stroke="rgba(0,216,255,0.5)" strokeWidth="1" fill="rgba(0,216,255,0.08)" />
      <circle cx="22" cy="10" r="5" stroke="rgba(0,216,255,0.4)" strokeWidth="1" fill="rgba(0,216,255,0.06)" />
      <circle cx="22" cy="34" r="5" stroke="rgba(0,216,255,0.4)" strokeWidth="1" fill="rgba(0,216,255,0.06)" />
      <line x1="13" y1="22" x2="31" y2="22" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <line x1="22" y1="15" x2="22" y2="29" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <line x1="11" y1="18" x2="18" y2="14" stroke="rgba(0,216,255,0.2)" strokeWidth="1" />
      <line x1="33" y1="18" x2="26" y2="14" stroke="rgba(0,216,255,0.2)" strokeWidth="1" />
      <circle cx="22" cy="22" r="3" fill="#00d8ff" fillOpacity="0.4" stroke="#00d8ff" strokeWidth="1" />
      <circle cx="22" cy="22" r="1.2" fill="#00d8ff" />
    </svg>
  )
}

function HospitalityIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <path d="M22 6 L28 14 L38 15.5 L31 22 L33 32 L22 27 L11 32 L13 22 L6 15.5 L16 14 Z" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.5" fill="rgba(0,216,255,0.05)" />
      <path d="M22 10 L26 16 L33 17 L28 22 L29.5 29 L22 25.5 L14.5 29 L16 22 L11 17 L18 16 Z" stroke="#00d8ff" strokeWidth="0.5" strokeOpacity="0.3" fill="rgba(0,216,255,0.04)" />
      <circle cx="22" cy="20" r="3" fill="#00d8ff" fillOpacity="0.7" />
    </svg>
  )
}

function CommIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="14" r="7" stroke="rgba(0,216,255,0.5)" strokeWidth="1" fill="rgba(0,216,255,0.06)" />
      <circle cx="10" cy="32" r="5" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.04)" />
      <circle cx="22" cy="32" r="5" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.04)" />
      <circle cx="34" cy="32" r="5" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.04)" />
      <line x1="16" y1="19" x2="13" y2="27" stroke="rgba(0,216,255,0.25)" strokeWidth="1" />
      <line x1="22" y1="21" x2="22" y2="27" stroke="rgba(0,216,255,0.25)" strokeWidth="1" />
      <line x1="28" y1="19" x2="31" y2="27" stroke="rgba(0,216,255,0.25)" strokeWidth="1" />
      <circle cx="22" cy="14" r="3" fill="#00d8ff" fillOpacity="0.5" />
    </svg>
  )
}
