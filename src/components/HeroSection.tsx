import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseRef = useRef({ x: -9999, y: -9999 })
  const animRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight

    const colors = ['#00d8ff', '#00d8ff', '#00d8ff', '#8f5cff', '#ffffff']
    const particles: Particle[] = Array.from({ length: 120 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4 - 0.1,
      size: Math.random() * 1.8 + 0.3,
      opacity: Math.random() * 0.6 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('resize', onResize)

    function hexToRgb(hex: string) {
      const r = parseInt(hex.slice(1, 3), 16)
      const g = parseInt(hex.slice(3, 5), 16)
      const b = parseInt(hex.slice(5, 7), 16)
      return `${r},${g},${b}`
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)

      // Draw connections between close particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(0,216,255,${(1 - dist / 120) * 0.15})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      // Mouse repulsion / attraction
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      particles.forEach(p => {
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 150 && dist > 0) {
          const force = (150 - dist) / 150
          p.vx += (dx / dist) * force * 0.3
          p.vy += (dy / dist) * force * 0.3
        }

        // Speed limit
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > 2) {
          p.vx = (p.vx / speed) * 2
          p.vy = (p.vy / speed) * 2
        }

        // Dampen
        p.vx *= 0.98
        p.vy *= 0.98

        p.x += p.vx
        p.y += p.vy

        // Wrap
        if (p.x < -10) p.x = W + 10
        if (p.x > W + 10) p.x = -10
        if (p.y < -10) p.y = H + 10
        if (p.y > H + 10) p.y = -10

        // Draw glow
        const rgb = hexToRgb(p.color === '#ffffff' ? '#aab4c0' : p.color)
        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4)
        grd.addColorStop(0, `rgba(${rgb},${p.opacity})`)
        grd.addColorStop(1, `rgba(${rgb},0)`)
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        // Core dot
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rgb},${p.opacity * 1.5})`
        ctx.fill()
      })

      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animRef.current)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      {/* Canvas background */}
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />

      {/* Radial glow center */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '500px',
        background: 'radial-gradient(ellipse, rgba(0,216,255,0.06) 0%, rgba(143,92,255,0.04) 40%, transparent 70%)',
        pointerEvents: 'none',
        animation: 'glow-pulse 6s ease-in-out infinite',
      }} />

      {/* Bottom gradient fade */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '240px',
        background: 'linear-gradient(to bottom, transparent, #050816)',
        pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 24px', maxWidth: '900px' }}>
        {/* Small label */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '32px',
          opacity: 0,
          animation: 'fade-up 0.8s 0.2s ease forwards',
        }}>
          <span style={{ width: '24px', height: '1px', background: '#00d8ff', display: 'inline-block' }} />
          <span className="section-label">COGNITI</span>
          <span style={{ width: '24px', height: '1px', background: '#00d8ff', display: 'inline-block' }} />
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 'clamp(42px, 6.5vw, 88px)',
          fontWeight: '700',
          lineHeight: '1.05',
          letterSpacing: '-0.03em',
          marginBottom: '28px',
          opacity: 0,
          animation: 'fade-up 0.9s 0.45s ease forwards',
        }}>
          <span className="text-gradient">Building Systems</span>
          <br />
          <span style={{ color: '#fff' }}>That Think.</span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: 'clamp(15px, 1.8vw, 19px)',
          color: '#aab4c0',
          lineHeight: '1.7',
          maxWidth: '560px',
          margin: '0 auto 48px',
          fontWeight: '300',
          opacity: 0,
          animation: 'fade-up 0.9s 0.7s ease forwards',
        }}>
          We design intelligence layers that connect people,
          infrastructure, information, and decisions.
        </p>

        {/* CTAs */}
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap',
          opacity: 0,
          animation: 'fade-up 0.9s 0.95s ease forwards',
        }}>
          <a href="#contact" className="btn-primary" style={{ textDecoration: 'none' }}>
            Request a Meeting
          </a>
          <a href="#philosophy" className="btn-ghost" style={{ textDecoration: 'none' }}>
            Explore Our Philosophy
          </a>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute',
          bottom: '-80px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          opacity: 0,
          animation: 'fade-in 1s 1.8s ease forwards',
        }}>
          <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(170,180,192,0.4)', textTransform: 'uppercase' }}>Scroll</span>
          <div style={{ position: 'relative', width: '1px', height: '40px', background: 'rgba(0,216,255,0.15)', overflow: 'hidden' }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '50%',
              background: 'linear-gradient(to bottom, transparent, #00d8ff)',
              animation: 'scan 2s ease-in-out infinite',
            }} />
          </div>
        </div>
      </div>

      {/* Corner accents */}
      <CornerAccent position="top-left" />
      <CornerAccent position="top-right" />
      <CornerAccent position="bottom-left" />
      <CornerAccent position="bottom-right" />
    </section>
  )
}

function CornerAccent({ position }: { position: string }) {
  const isLeft = position.includes('left')
  const isTop = position.includes('top')
  return (
    <div style={{
      position: 'absolute',
      top: isTop ? '24px' : 'auto',
      bottom: isTop ? 'auto' : '24px',
      left: isLeft ? '24px' : 'auto',
      right: isLeft ? 'auto' : '24px',
      width: '40px',
      height: '40px',
      borderTop: isTop ? '1px solid rgba(0,216,255,0.25)' : 'none',
      borderBottom: isTop ? 'none' : '1px solid rgba(0,216,255,0.25)',
      borderLeft: isLeft ? '1px solid rgba(0,216,255,0.25)' : 'none',
      borderRight: isLeft ? 'none' : '1px solid rgba(0,216,255,0.25)',
      opacity: 0,
      animation: 'fade-in 1s 1.5s ease forwards',
    }} />
  )
}
