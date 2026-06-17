import { useEffect, useRef, useState } from 'react'

const challenges = [
  {
    id: 'gov',
    category: 'Government',
    headline: 'Millions of interactions.\nFragmented decisions.',
    body: 'Public institutions manage growing citizen expectations while operating across disconnected systems, departments, and workflows.',
    icon: <GovIcon />,
    accent: '#00d8ff',
  },
  {
    id: 'ent',
    category: 'Enterprise',
    headline: 'Data everywhere.\nVisibility nowhere.',
    body: 'Organizations collect information across platforms, teams, and channels — yet decision-making remains slow and fragmented.',
    icon: <EntIcon />,
    accent: '#8f5cff',
  },
  {
    id: 'com',
    category: 'Communities',
    headline: 'Communication scales.\nCoordination breaks.',
    body: 'As communities grow, information moves faster than the systems designed to manage participation, response, and action.',
    icon: <ComIcon />,
    accent: '#00d8ff',
  },
]

export default function ChallengeSection() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section ref={sectionRef} style={{ padding: '140px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Background hex pattern */}
      <HexPattern />

      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">The Challenge</span>
          <h2 style={{
            fontSize: 'clamp(32px, 4vw, 52px)',
            fontWeight: '600',
            letterSpacing: '-0.02em',
            marginTop: '16px',
            lineHeight: '1.1',
          }}>
            The world is running on{' '}
            <span className="text-gradient">information overload.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '17px', marginTop: '16px', maxWidth: '500px', lineHeight: '1.7', fontWeight: '300' }}>
            Every sector faces the same fundamental crisis — more data, less clarity.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {challenges.map((c, i) => (
            <div
              key={c.id}
              className="card-border"
              style={{
                padding: '48px 40px',
                borderRadius: '4px',
                position: 'relative',
                overflow: 'hidden',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(50px)',
                transition: `opacity 0.8s ${i * 0.15 + 0.2}s ease, transform 0.8s ${i * 0.15 + 0.2}s ease`,
              }}
            >
              {/* Card top accent line */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '1px',
                background: `linear-gradient(90deg, transparent, ${c.accent}, transparent)`,
              }} />

              {/* Card number */}
              <div style={{
                position: 'absolute',
                top: '24px',
                right: '28px',
                fontSize: '64px',
                fontWeight: '700',
                color: `rgba(0,216,255,0.04)`,
                lineHeight: 1,
                userSelect: 'none',
                fontFamily: 'monospace',
              }}>
                {String(i + 1).padStart(2, '0')}
              </div>

              {/* Icon */}
              <div style={{ marginBottom: '28px' }}>{c.icon}</div>

              {/* Category tag */}
              <div style={{
                display: 'inline-block',
                padding: '4px 12px',
                background: `rgba(0,216,255,0.07)`,
                border: `1px solid rgba(0,216,255,0.2)`,
                borderRadius: '2px',
                fontSize: '10px',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: c.accent,
                marginBottom: '20px',
              }}>
                {c.category}
              </div>

              {/* Headline */}
              <h3 style={{
                fontSize: 'clamp(20px, 2.2vw, 26px)',
                fontWeight: '600',
                lineHeight: '1.2',
                letterSpacing: '-0.01em',
                marginBottom: '20px',
                whiteSpace: 'pre-line',
                color: '#fff',
              }}>
                {c.headline}
              </h3>

              {/* Body */}
              <p style={{
                fontSize: '14px',
                color: '#aab4c0',
                lineHeight: '1.8',
                fontWeight: '300',
              }}>
                {c.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HexPattern() {
  const hexes = Array.from({ length: 12 }, (_, i) => ({
    x: (i % 4) * 25 + 5,
    y: Math.floor(i / 4) * 35 + 5,
    size: Math.random() * 30 + 20,
    opacity: Math.random() * 0.04 + 0.01,
  }))
  return (
    <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} preserveAspectRatio="xMidYMid slice">
      {hexes.map((h, i) => {
        const cx = `${h.x}%`
        const cy = `${h.y}%`
        const s = h.size
        const points = Array.from({ length: 6 }, (_, j) => {
          const angle = (Math.PI / 3) * j - Math.PI / 6
          return `${parseFloat(cx) * 12 + Math.cos(angle) * s},${parseFloat(cy) * 7 + Math.sin(angle) * s}`
        }).join(' ')
        return (
          <polygon
            key={i}
            points={points}
            fill="none"
            stroke="rgba(0,216,255,1)"
            strokeWidth="0.5"
            opacity={h.opacity}
          />
        )
      })}
    </svg>
  )
}

function GovIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <rect x="1" y="1" width="46" height="46" rx="2" stroke="rgba(0,216,255,0.2)" strokeWidth="1" />
      <rect x="6" y="22" width="6" height="18" fill="rgba(0,216,255,0.15)" stroke="rgba(0,216,255,0.4)" strokeWidth="1" />
      <rect x="15" y="16" width="6" height="24" fill="rgba(0,216,255,0.1)" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <rect x="24" y="10" width="6" height="30" fill="rgba(0,216,255,0.2)" stroke="rgba(0,216,255,0.5)" strokeWidth="1" />
      <rect x="33" y="18" width="6" height="22" fill="rgba(0,216,255,0.12)" stroke="rgba(0,216,255,0.35)" strokeWidth="1" />
      <line x1="4" y1="40" x2="44" y2="40" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <circle cx="27" cy="10" r="2" fill="#00d8ff" />
    </svg>
  )
}

function EntIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <rect x="1" y="1" width="46" height="46" rx="2" stroke="rgba(143,92,255,0.2)" strokeWidth="1" />
      <circle cx="12" cy="14" r="4" stroke="rgba(143,92,255,0.6)" strokeWidth="1" fill="rgba(143,92,255,0.1)" />
      <circle cx="36" cy="14" r="4" stroke="rgba(143,92,255,0.4)" strokeWidth="1" fill="rgba(143,92,255,0.07)" />
      <circle cx="12" cy="34" r="4" stroke="rgba(143,92,255,0.4)" strokeWidth="1" fill="rgba(143,92,255,0.07)" />
      <circle cx="36" cy="34" r="4" stroke="rgba(143,92,255,0.6)" strokeWidth="1" fill="rgba(143,92,255,0.1)" />
      <circle cx="24" cy="24" r="5" stroke="rgba(143,92,255,0.9)" strokeWidth="1.5" fill="rgba(143,92,255,0.2)" />
      <line x1="16" y1="14" x2="32" y2="14" stroke="rgba(143,92,255,0.25)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="12" y1="18" x2="12" y2="30" stroke="rgba(143,92,255,0.25)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="16" y1="34" x2="32" y2="34" stroke="rgba(143,92,255,0.25)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="36" y1="18" x2="36" y2="30" stroke="rgba(143,92,255,0.25)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="16" y1="17" x2="21" y2="22" stroke="rgba(143,92,255,0.2)" strokeWidth="1" />
      <line x1="32" y1="17" x2="27" y2="22" stroke="rgba(143,92,255,0.2)" strokeWidth="1" />
    </svg>
  )
}

function ComIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
      <rect x="1" y="1" width="46" height="46" rx="2" stroke="rgba(0,216,255,0.2)" strokeWidth="1" />
      <circle cx="24" cy="18" r="7" stroke="rgba(0,216,255,0.5)" strokeWidth="1" fill="rgba(0,216,255,0.08)" />
      <circle cx="10" cy="30" r="5" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.05)" />
      <circle cx="38" cy="30" r="5" stroke="rgba(0,216,255,0.35)" strokeWidth="1" fill="rgba(0,216,255,0.05)" />
      <line x1="17" y1="21" x2="13" y2="26" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <line x1="31" y1="21" x2="35" y2="26" stroke="rgba(0,216,255,0.3)" strokeWidth="1" />
      <line x1="15" y1="30" x2="33" y2="30" stroke="rgba(0,216,255,0.15)" strokeWidth="1" strokeDasharray="3 2" />
      <circle cx="24" cy="18" r="2.5" fill="#00d8ff" fillOpacity="0.7" />
    </svg>
  )
}
