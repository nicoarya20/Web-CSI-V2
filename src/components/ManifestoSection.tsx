import { useEffect, useRef, useState } from 'react'

const lines = [
  'Software connected information.',
  'Intelligence connects decisions.',
  'Organizations are drowning in data.',
  'Yet struggling to act.',
  'The future does not belong to those who collect the most information.',
  'It belongs to those who can transform information into action.',
  'We believe intelligence should not live inside a single application.',
  'It should exist across every interaction.',
  'Every workflow.',
  'Every decision.',
]

export default function ManifestoSection() {
  const [visibleLines, setVisibleLines] = useState<Set<number>>(new Set())
  const lineRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    lineRefs.current.forEach((el, i) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleLines(prev => new Set([...prev, i]))
          }
        },
        { threshold: 0.4 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <section style={{ position: 'relative', padding: '160px 24px', overflow: 'hidden' }}>
      {/* Subtle horizontal lines */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${15 + i * 14}%`,
            height: '1px',
            background: `rgba(0,216,255,${0.02 + i * 0.005})`,
          }} />
        ))}
      </div>

      {/* Left accent line */}
      <div style={{
        position: 'absolute',
        left: '40px',
        top: '10%',
        bottom: '10%',
        width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(0,216,255,0.2), transparent)',
      }} />

      <div style={{ maxWidth: '760px', margin: '0 auto', position: 'relative' }}>
        {/* Section label */}
        <div style={{ marginBottom: '80px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ManifestoIcon />
          <span className="section-label">Our Manifesto</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {lines.map((line, i) => {
            const isVisible = visibleLines.has(i)
            const isShort = line.length < 30
            const isBold = i === 5 || i === 9
            return (
              <div
                key={i}
                ref={el => { lineRefs.current[i] = el }}
                style={{
                  padding: '28px 0',
                  borderBottom: i < lines.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
                  transition: `opacity 0.7s ${i * 0.05}s ease, transform 0.7s ${i * 0.05}s ease`,
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '20px',
                }}
              >
                <span style={{
                  fontSize: '10px',
                  color: 'rgba(0,216,255,0.4)',
                  letterSpacing: '0.1em',
                  fontFamily: 'monospace',
                  minWidth: '24px',
                  flexShrink: 0,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p style={{
                  fontSize: isShort ? 'clamp(22px, 3.5vw, 36px)' : 'clamp(18px, 2.5vw, 26px)',
                  fontWeight: isBold ? '600' : '300',
                  lineHeight: '1.35',
                  color: isBold ? '#fff' : 'rgba(255,255,255,0.75)',
                  letterSpacing: '-0.01em',
                }}>
                  {isBold
                    ? <span className="text-gradient-subtle">{line}</span>
                    : line}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ManifestoIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <rect x="1" y="1" width="18" height="18" rx="1" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="4" y1="6" x2="16" y2="6" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="4" y1="10" x2="13" y2="10" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.4" />
      <line x1="4" y1="14" x2="10" y2="14" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="16" cy="14" r="2" fill="#00d8ff" fillOpacity="0.8" />
    </svg>
  )
}
