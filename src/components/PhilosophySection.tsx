import { useEffect, useRef, useState } from 'react'

const statements = [
  { text: 'Technology alone does not solve complexity.', strong: false },
  { text: 'People do.', strong: true },
  { text: 'When equipped with the right intelligence.', strong: false },
  { text: 'Artificial Intelligence is not the destination.', strong: false },
  { text: 'It is the interface.', strong: true },
  { text: 'The real challenge is creating systems that help humans make better decisions.', strong: false },
  { text: 'That is what we build.', strong: true },
]

export default function PhilosophySection() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const refs = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    refs.current.forEach((el, i) => {
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setVisibleItems(prev => new Set([...prev, i])) },
        { threshold: 0.5 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  return (
    <section id="philosophy" ref={sectionRef} style={{ padding: '160px 24px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(to bottom, #050816, #030612)' }}>
      {/* Background vertical line */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        bottom: 0,
        width: '1px',
        background: 'linear-gradient(to bottom, transparent 0%, rgba(0,216,255,0.08) 30%, rgba(0,216,255,0.08) 70%, transparent 100%)',
        transform: 'translateX(-50%)',
      }} />

      {/* Ambient glow */}
      <div style={{
        position: 'absolute',
        top: '40%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(143,92,255,0.04) 0%, transparent 70%)',
        animation: 'glow-pulse 8s ease-in-out infinite',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '680px', margin: '0 auto', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: '100px' }}>
          <span className="section-label">Our Philosophy</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {statements.map((s, i) => {
            const isVisible = visibleItems.has(i)
            return (
              <div
                key={i}
                ref={el => { refs.current[i] = el }}
                style={{
                  textAlign: 'center',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `opacity 0.8s ${i * 0.1}s ease, transform 0.8s ${i * 0.1}s ease`,
                }}
              >
                {s.strong ? (
                  <p style={{
                    fontSize: 'clamp(28px, 4vw, 48px)',
                    fontWeight: '700',
                    letterSpacing: '-0.02em',
                    lineHeight: '1.1',
                  }}>
                    <span className="text-gradient">{s.text}</span>
                  </p>
                ) : (
                  <p style={{
                    fontSize: 'clamp(16px, 2vw, 22px)',
                    fontWeight: '300',
                    color: 'rgba(255,255,255,0.6)',
                    lineHeight: '1.5',
                  }}>
                    {s.text}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {/* Final glowing CTA point */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
          marginTop: '100px',
          opacity: visibleItems.has(6) ? 1 : 0,
          transition: 'opacity 0.8s 0.8s ease',
        }}>
          {/* Connecting line with glow */}
          <div style={{ position: 'relative', width: '1px', height: '60px' }}>
            <div style={{ width: '1px', height: '100%', background: 'linear-gradient(to bottom, transparent, #00d8ff)' }} />
            <div style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#00d8ff',
              boxShadow: '0 0 20px rgba(0,216,255,0.8), 0 0 40px rgba(0,216,255,0.4)',
              animation: 'glow-pulse 2s ease-in-out infinite',
            }} />
          </div>

          <a href="#contact" className="btn-primary" style={{ textDecoration: 'none' }}>
            Start the Conversation
          </a>
        </div>
      </div>
    </section>
  )
}
