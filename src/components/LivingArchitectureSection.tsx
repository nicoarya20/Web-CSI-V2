import { useEffect, useRef, useState } from 'react'

const nodes = [
  { id: 'citizen', label: 'Citizen', x: 50, y: 12, micro: 'Every interaction becomes a signal.' },
  { id: 'ops', label: 'Operations', x: 14, y: 38, micro: 'Workflows gain visibility.' },
  { id: 'knowledge', label: 'Knowledge', x: 86, y: 38, micro: 'Information becomes structured context.' },
  { id: 'infra', label: 'Infrastructure', x: 14, y: 65, micro: 'Assets become part of the intelligence layer.' },
  { id: 'intel', label: 'Intelligence', x: 50, y: 50, micro: 'Patterns become recommendations.', isCenter: true },
  { id: 'decision', label: 'Decision', x: 86, y: 65, micro: 'Leaders act with better context.' },
  { id: 'action', label: 'Action', x: 50, y: 88, micro: 'Decisions move into execution.' },
]

const edges = [
  ['citizen', 'ops'],
  ['citizen', 'intel'],
  ['citizen', 'knowledge'],
  ['ops', 'infra'],
  ['ops', 'intel'],
  ['knowledge', 'intel'],
  ['knowledge', 'decision'],
  ['infra', 'intel'],
  ['intel', 'decision'],
  ['intel', 'action'],
  ['decision', 'action'],
]

export default function LivingArchitectureSection() {
  const [activeNode, setActiveNode] = useState<string | null>('intel')
  const [visible, setVisible] = useState(false)
  const [flowEdge, setFlowEdge] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (sectionRef.current) obs.observe(sectionRef.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setFlowEdge(prev => (prev + 1) % edges.length)
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  const getNode = (id: string) => nodes.find(n => n.id === id)!
  const activeNodeData = nodes.find(n => n.id === activeNode)

  const W = 700
  const H = 500
  const toX = (pct: number) => (pct / 100) * W
  const toY = (pct: number) => (pct / 100) * H

  return (
    <section ref={sectionRef} id="architecture" style={{ padding: '140px 24px', position: 'relative', background: 'linear-gradient(to bottom, #050816, #04061a, #050816)', overflow: 'hidden' }}>
      {/* Background glow orbs */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(0,216,255,0.04) 0%, transparent 70%)', animation: 'glow-pulse 8s ease-in-out infinite', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(143,92,255,0.05) 0%, transparent 70%)', animation: 'glow-pulse 6s 3s ease-in-out infinite', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          textAlign: 'center',
          marginBottom: '80px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s ease',
        }}>
          <span className="section-label">Living Architecture</span>
          <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', fontWeight: '700', letterSpacing: '-0.025em', marginTop: '16px', lineHeight: '1.1' }}>
            A Living Architecture<br />
            <span className="text-gradient">For Decisions.</span>
          </h2>
          <p style={{ color: '#aab4c0', fontSize: '17px', maxWidth: '520px', margin: '20px auto 0', lineHeight: '1.7', fontWeight: '300' }}>
            We connect signals, context, knowledge, and workflows into adaptive systems that help organizations move from awareness to action.
          </p>
        </div>

        {/* Main layout: SVG + info panel */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 280px',
          gap: '48px',
          alignItems: 'center',
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.8s 0.3s ease',
        }}>
          {/* SVG Node Network */}
          <div style={{ position: 'relative' }}>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              style={{ width: '100%', height: 'auto', overflow: 'visible' }}
            >
              <defs>
                <filter id="glow-filter">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="strong-glow">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="center-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00d8ff" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00d8ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="edge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00d8ff" stopOpacity="0" />
                  <stop offset="50%" stopColor="#00d8ff" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#00d8ff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Background subtle circles */}
              <circle cx={toX(50)} cy={toY(50)} r="180" fill="none" stroke="rgba(0,216,255,0.03)" strokeWidth="1" />
              <circle cx={toX(50)} cy={toY(50)} r="240" fill="none" stroke="rgba(0,216,255,0.02)" strokeWidth="1" />

              {/* Edges */}
              {edges.map(([a, b], i) => {
                const na = getNode(a)
                const nb = getNode(b)
                const isFlowing = flowEdge === i
                const isConnectedToActive = activeNode === a || activeNode === b
                return (
                  <g key={`${a}-${b}`}>
                    <line
                      x1={toX(na.x)} y1={toY(na.y)}
                      x2={toX(nb.x)} y2={toY(nb.y)}
                      stroke={isConnectedToActive ? 'rgba(0,216,255,0.3)' : 'rgba(0,216,255,0.1)'}
                      strokeWidth={isConnectedToActive ? 1 : 0.5}
                      strokeDasharray={isConnectedToActive ? 'none' : '4 4'}
                      style={{ transition: 'stroke 0.4s, stroke-width 0.4s' }}
                    />
                    {isFlowing && (
                      <circle r="3" fill="#00d8ff" filter="url(#glow-filter)">
                        <animateMotion
                          dur="1.2s"
                          begin="0s"
                          repeatCount="1"
                          fill="freeze"
                          path={`M${toX(na.x)},${toY(na.y)} L${toX(nb.x)},${toY(nb.y)}`}
                        />
                        <animate attributeName="opacity" values="0;1;1;0" dur="1.2s" />
                      </circle>
                    )}
                  </g>
                )
              })}

              {/* Nodes */}
              {nodes.map(node => {
                const isActive = activeNode === node.id
                const cx = toX(node.x)
                const cy = toY(node.y)
                const r = node.isCenter ? 20 : 14
                return (
                  <g
                    key={node.id}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setActiveNode(node.id)}
                    onMouseEnter={() => setActiveNode(node.id)}
                  >
                    {/* Outer glow ring */}
                    {isActive && (
                      <>
                        <circle cx={cx} cy={cy} r={r + 14} fill={`url(#center-grad)`} />
                        <circle cx={cx} cy={cy} r={r + 8} fill="none" stroke="rgba(0,216,255,0.2)" strokeWidth="1">
                          <animate attributeName="r" values={`${r + 6};${r + 12};${r + 6}`} dur="2s" repeatCount="indefinite" />
                          <animate attributeName="stroke-opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                        </circle>
                      </>
                    )}

                    {/* Node circle */}
                    <circle
                      cx={cx} cy={cy} r={r}
                      fill={isActive ? 'rgba(0,216,255,0.15)' : 'rgba(5,8,22,0.8)'}
                      stroke={isActive ? '#00d8ff' : 'rgba(0,216,255,0.3)'}
                      strokeWidth={isActive ? 1.5 : 1}
                      filter={isActive ? 'url(#glow-filter)' : undefined}
                      style={{ transition: 'all 0.4s ease' }}
                    />

                    {/* Center dot */}
                    <circle
                      cx={cx} cy={cy} r={node.isCenter ? 6 : 3}
                      fill={isActive ? '#00d8ff' : 'rgba(0,216,255,0.4)'}
                      filter={isActive ? 'url(#glow-filter)' : undefined}
                      style={{ transition: 'all 0.4s ease' }}
                    />

                    {/* Label */}
                    <text
                      x={cx}
                      y={cy + r + 16}
                      textAnchor="middle"
                      fontSize="10"
                      letterSpacing="1"
                      fill={isActive ? '#00d8ff' : 'rgba(170,180,192,0.7)'}
                      fontFamily="Inter, sans-serif"
                      fontWeight={isActive ? '600' : '400'}
                      style={{ transition: 'fill 0.4s', textTransform: 'uppercase' }}
                    >
                      {node.label.toUpperCase()}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Info Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Active node card */}
            {activeNodeData && (
              <div style={{
                padding: '28px 24px',
                border: '1px solid rgba(0,216,255,0.25)',
                background: 'rgba(0,216,255,0.04)',
                borderRadius: '4px',
                marginBottom: '12px',
                transition: 'all 0.3s ease',
              }}>
                <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#00d8ff', textTransform: 'uppercase', marginBottom: '10px' }}>
                  Active Layer
                </div>
                <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '10px', color: '#fff' }}>
                  {activeNodeData.label}
                </div>
                <p style={{ fontSize: '13px', color: '#aab4c0', lineHeight: '1.7' }}>
                  {activeNodeData.micro}
                </p>
              </div>
            )}

            {/* All node list */}
            {nodes.map(node => (
              <button
                key={node.id}
                onClick={() => setActiveNode(node.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  padding: '10px 16px',
                  borderRadius: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s',
                  background2: activeNode === node.id ? 'rgba(0,216,255,0.05)' : 'transparent',
                } as React.CSSProperties}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,216,255,0.04)' }}
                onMouseLeave={e => { e.currentTarget.style.background = activeNode === node.id ? 'rgba(0,216,255,0.05)' : 'transparent' }}
              >
                <div style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: activeNode === node.id ? '#00d8ff' : 'rgba(0,216,255,0.25)',
                  flexShrink: 0,
                  transition: 'all 0.2s',
                  boxShadow: activeNode === node.id ? '0 0 8px rgba(0,216,255,0.6)' : 'none',
                }} />
                <span style={{
                  fontSize: '12px',
                  color: activeNode === node.id ? '#fff' : 'rgba(170,180,192,0.6)',
                  letterSpacing: '0.06em',
                  fontWeight: activeNode === node.id ? '500' : '300',
                  transition: 'color 0.2s',
                }}>
                  {node.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
