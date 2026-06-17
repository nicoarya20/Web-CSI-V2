import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: 'Philosophy', href: '#philosophy' },
    { label: 'Deployments', href: '#deployments' },
    { label: 'Careers', href: '#careers' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.4s ease',
        background: scrolled
          ? 'rgba(5,8,22,0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(0,216,255,0.08)'
          : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
          {/* Logo */}
          <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <LogoMark />
            <span style={{
              fontSize: '15px',
              fontWeight: '600',
              letterSpacing: '0.18em',
              color: '#fff',
              textTransform: 'uppercase',
            }}>
              COGNITI
            </span>
          </a>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }} className="hidden-mobile">
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.55)',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  fontWeight: '400',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary"
              style={{ textDecoration: 'none', fontSize: '11px', padding: '10px 24px' }}
            >
              Request a Meeting
            </a>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'none' }}
            className="show-mobile"
            aria-label="Menu"
          >
            <div style={{ width: '22px', height: '1px', background: menuOpen ? 'transparent' : '#fff', marginBottom: '6px', transition: 'all 0.3s' }} />
            <div style={{ width: '22px', height: '1px', background: '#00d8ff', marginBottom: menuOpen ? '0' : '6px', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(3.5px)' : 'none' }} />
            <div style={{ width: '22px', height: '1px', background: menuOpen ? '#00d8ff' : '#fff', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-3.5px)' : 'none' }} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{
            padding: '20px 0 24px',
            borderTop: '1px solid rgba(0,216,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            {links.map(l => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', textDecoration: 'none' }}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', fontSize: '12px' }}>
              Request a Meeting
            </a>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  )
}

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="12" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.4" />
      <circle cx="14" cy="14" r="7" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.7" />
      <circle cx="14" cy="14" r="2.5" fill="#00d8ff" />
      <line x1="14" y1="2" x2="14" y2="7" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="14" y1="21" x2="14" y2="26" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="2" y1="14" x2="7" y2="14" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" />
      <line x1="21" y1="14" x2="26" y2="14" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.6" />
      <circle cx="5.5" cy="5.5" r="1" fill="#8f5cff" fillOpacity="0.8" />
      <circle cx="22.5" cy="5.5" r="1" fill="#8f5cff" fillOpacity="0.8" />
    </svg>
  )
}
