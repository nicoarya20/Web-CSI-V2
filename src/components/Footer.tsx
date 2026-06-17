export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(0,216,255,0.08)', padding: '60px 24px', position: 'relative', overflow: 'hidden' }}>
      {/* Top fade */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0,216,255,0.15), transparent)' }} />

      <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '40px', marginBottom: '48px' }}>
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '280px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <FooterLogo />
              <span style={{ fontSize: '14px', fontWeight: '600', letterSpacing: '0.2em', color: '#fff', textTransform: 'uppercase' }}>
                COGNITI
              </span>
            </div>
            <p style={{ fontSize: '13px', color: 'rgba(170,180,192,0.5)', lineHeight: '1.7', fontWeight: '300' }}>
              Intelligence Infrastructure Company.<br />
              Building systems that think.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
            <FooterGroup title="Company" links={[
              { label: 'Philosophy', href: '#philosophy' },
              { label: 'Deployments', href: '#deployments' },
              { label: 'Careers', href: '#careers' },
            ]} />
            <FooterGroup title="Connect" links={[
              { label: 'Request a Meeting', href: '#contact' },
              { label: 'Partnership Inquiry', href: '#contact' },
              { label: 'Investor Conversation', href: '#contact' },
            ]} />
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.04)', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '11px', color: 'rgba(170,180,192,0.35)', letterSpacing: '0.06em' }}>
            © 2025 COGNITI.ID — All rights reserved.
          </span>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00d8ff', boxShadow: '0 0 6px rgba(0,216,255,0.8)', display: 'inline-block' }} />
            <span style={{ fontSize: '10px', color: 'rgba(0,216,255,0.5)', letterSpacing: '0.1em' }}>Intelligence Infrastructure</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <span style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(0,216,255,0.5)', fontWeight: '500' }}>
        {title}
      </span>
      {links.map(l => (
        <a
          key={l.label}
          href={l.href}
          style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s', letterSpacing: '0.02em' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#fff' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
        >
          {l.label}
        </a>
      ))}
    </div>
  )
}

function FooterLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
      <circle cx="14" cy="14" r="12" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.3" />
      <circle cx="14" cy="14" r="7" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.5" />
      <circle cx="14" cy="14" r="2.5" fill="#00d8ff" />
      <line x1="14" y1="2" x2="14" y2="7" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.5" />
      <line x1="14" y1="21" x2="14" y2="26" stroke="#00d8ff" strokeWidth="1" strokeOpacity="0.5" />
    </svg>
  )
}
