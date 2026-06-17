import { useEffect, useRef, useState } from 'react'

const steps = ['Information', 'Context', 'Intelligence', 'Decision', 'Action']

export default function ShiftSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          intervalRef.current = setInterval(() => {
            setActiveIndex(prev => (prev + 1) % steps.length)
          }, 1800)
        } else {
          if (intervalRef.current) clearInterval(intervalRef.current)
        }
      },
      { threshold: 0.4 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => {
      obs.disconnect()
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <section ref={sectionRef} style={{ padding: '160px 24px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(to bottom, #050816, #060b1a, #050816)' }}>
      {/* Subtle grid */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, opacity: 0.5 }} />

      {/* Center orb glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '300px',
        background: 'radial-gradient(ellipse, rgba(143,92,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        {/* Label + headline */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">The Shift</span>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: '700',
            letterSpacing: '-0.03em',
            marginTop: '16px',
            lineHeight: '1.05',
          }}>
            From Information
            <br />
            <span className="text-gradient">To Action.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '17px', maxWidth: '560px', margin: '20px auto 0', lineHeight: '1.7', fontWeight: '300' }}>
            The next generation of organizations will operate through intelligence layers that understand context, support decisions, and coordinate action.
          </p>
        </div>

        {/* Flow diagram */}
        <div style={{
          position: 'relative',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s 0.3s ease',
        }}>
          {/* Flow arrows + steps */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0',
            flexWrap: 'wrap',
            rowGap: '20px',
          }}>
            {steps.map((step, i) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
                <ShiftNode
                  label={step}
                  isActive={activeIndex === i}
                  isPast={activeIndex > i}
                  index={i}
                />
                {i < steps.length - 1 && (
                  <FlowArrow active={activeIndex > i} />
                )}
              </div>
            ))}
          </div>

          {/* Active step description */}
          <div style={{ textAlign: 'center', marginTop: '64px', minHeight: '60px' }}>
            <StepDescription index={activeIndex} />
          </div>

          {/* Progress bar */}
          <div style={{
            maxWidth: '400px',
            margin: '40px auto 0',
            height: '1px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: '1px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00d8ff, #8f5cff)',
              width: `${((activeIndex + 1) / steps.length) * 100}%`,
              transition: 'width 1.6s ease',
              boxShadow: '0 0 8px rgba(0,216,255,0.5)',
            }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function ShiftNode({ label, isActive, isPast, index }: { label: string; isActive: boolean; isPast: boolean; index: number }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '14px',
      position: 'relative',
    }}>
      {/* Circle */}
      <div style={{
        width: isActive ? '72px' : '56px',
        height: isActive ? '72px' : '56px',
        borderRadius: '50%',
        border: `1px solid ${isActive ? '#00d8ff' : isPast ? 'rgba(0,216,255,0.4)' : 'rgba(255,255,255,0.1)'}`,
        background: isActive
          ? 'rgba(0,216,255,0.12)'
          : isPast
          ? 'rgba(0,216,255,0.04)'
          : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.5s ease',
        boxShadow: isActive ? '0 0 24px rgba(0,216,255,0.3), 0 0 48px rgba(0,216,255,0.1)' : 'none',
        position: 'relative',
      }}>
        {/* Inner pulse ring */}
        {isActive && (
          <div style={{
            position: 'absolute',
            inset: '-6px',
            borderRadius: '50%',
            border: '1px solid rgba(0,216,255,0.3)',
            animation: 'glow-pulse 2s ease-in-out infinite',
          }} />
        )}
        <NodeIcon index={index} isActive={isActive} isPast={isPast} />
      </div>

      {/* Label */}
      <span style={{
        fontSize: '12px',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        fontWeight: isActive ? '600' : '400',
        color: isActive ? '#00d8ff' : isPast ? 'rgba(0,216,255,0.5)' : 'rgba(255,255,255,0.3)',
        transition: 'all 0.5s ease',
        whiteSpace: 'nowrap',
      }}>
        {label}
      </span>
    </div>
  )
}

function FlowArrow({ active }: { active: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', paddingBottom: '28px', margin: '0 8px' }}>
      <svg width="40" height="10" viewBox="0 0 40 10" fill="none">
        <line
          x1="0" y1="5" x2="32" y2="5"
          stroke={active ? 'rgba(0,216,255,0.6)' : 'rgba(255,255,255,0.1)'}
          strokeWidth="1"
          strokeDasharray={active ? 'none' : '3 3'}
          style={{ transition: 'stroke 0.5s ease' }}
        />
        <path
          d="M28 2L35 5L28 8"
          stroke={active ? '#00d8ff' : 'rgba(255,255,255,0.15)'}
          strokeWidth="1"
          fill="none"
          style={{ transition: 'stroke 0.5s ease' }}
        />
      </svg>
    </div>
  )
}

function NodeIcon({ index, isActive, isPast }: { index: number; isActive: boolean; isPast: boolean }) {
  const color = isActive ? '#00d8ff' : isPast ? 'rgba(0,216,255,0.5)' : 'rgba(255,255,255,0.2)'
  const icons = [
    // Information
    <svg key="info" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="2" y="4" width="16" height="3" rx="1" fill={color} opacity="0.8" />
      <rect x="2" y="9" width="12" height="2" rx="1" fill={color} opacity="0.6" />
      <rect x="2" y="14" width="8" height="2" rx="1" fill={color} opacity="0.4" />
    </svg>,
    // Context
    <svg key="ctx" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7" stroke={color} strokeWidth="1" />
      <circle cx="10" cy="10" r="3" fill={color} opacity="0.5" />
      <line x1="10" y1="3" x2="10" y2="7" stroke={color} strokeWidth="1" />
      <line x1="10" y1="13" x2="10" y2="17" stroke={color} strokeWidth="1" />
      <line x1="3" y1="10" x2="7" y2="10" stroke={color} strokeWidth="1" />
      <line x1="13" y1="10" x2="17" y2="10" stroke={color} strokeWidth="1" />
    </svg>,
    // Intelligence
    <svg key="int" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <polygon points="10,2 17,7 17,13 10,18 3,13 3,7" stroke={color} strokeWidth="1" fill="none" />
      <circle cx="10" cy="10" r="2.5" fill={color} />
      <line x1="10" y1="5" x2="10" y2="7.5" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
      <line x1="14" y1="7" x2="12" y2="9" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
      <line x1="14" y1="13" x2="12" y2="11" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
    </svg>,
    // Decision
    <svg key="dec" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L18 10L10 18L2 10Z" stroke={color} strokeWidth="1" fill="rgba(0,216,255,0.05)" />
      <path d="M7 10L9 12L13 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // Action
    <svg key="act" width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M4 10L16 10M13 7L16 10L13 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7" cy="10" r="2" fill={color} opacity="0.6" />
    </svg>,
  ]
  return icons[index]
}

const descriptions = [
  'Raw signals, data points, and interactions spread across systems.',
  'Signals are structured into meaningful patterns and relationships.',
  'Patterns become recommendations, predictions, and insights.',
  'Leaders act with full situational awareness and confidence.',
  'Decisions are executed, tracked, and learned from at scale.',
]

function StepDescription({ index }: { index: number }) {
  const [displayed, setDisplayed] = useState(index)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    setFading(true)
    const t = setTimeout(() => {
      setDisplayed(index)
      setFading(false)
    }, 300)
    return () => clearTimeout(t)
  }, [index])

  return (
    <p style={{
      color: '#aab4c0',
      fontSize: '15px',
      maxWidth: '420px',
      margin: '0 auto',
      lineHeight: '1.7',
      fontWeight: '300',
      opacity: fading ? 0 : 1,
      transition: 'opacity 0.3s ease',
    }}>
      {descriptions[displayed]}
    </p>
  )
}
