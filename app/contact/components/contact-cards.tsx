'use client'

export function ContactCards() {
  return (
    <div>
      {/* Email card */}
      <a
        href="mailto:alliancevb2025@gmail.com"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          padding: '20px 24px',
          textDecoration: 'none',
          marginBottom: '16px',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--accent)'
          e.currentTarget.style.background = 'var(--accent-subtle)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)'
          e.currentTarget.style.background = 'var(--bg-card)'
        }}
      >
        <div style={{ width: '44px', height: '44px', background: 'var(--accent-subtle)', border: '1px solid rgba(0,119,182,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
          ✉️
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>Email</div>
          <div style={{ fontWeight: 600, color: 'var(--accent-bright)', fontSize: '0.95rem' }}>alliancevb2025@gmail.com</div>
        </div>
      </a>

      {/* Website card */}
      <a
        href="https://www.alliancevbc.ca"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          padding: '20px 24px',
          textDecoration: 'none',
          marginBottom: '16px',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = 'var(--accent)'
          e.currentTarget.style.background = 'var(--accent-subtle)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)'
          e.currentTarget.style.background = 'var(--bg-card)'
        }}
      >
        <div style={{ width: '44px', height: '44px', background: 'var(--accent-subtle)', border: '1px solid rgba(0,119,182,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
          🌐
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>Website</div>
          <div style={{ fontWeight: 600, color: 'var(--accent-bright)', fontSize: '0.95rem' }}>www.alliancevbc.ca</div>
        </div>
      </a>

      {/* Location card */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          borderRadius: '14px',
          padding: '20px 24px',
          marginBottom: '32px',
        }}
      >
        <div style={{ width: '44px', height: '44px', background: 'var(--accent-subtle)', border: '1px solid rgba(0,119,182,0.2)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
          📍
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>Locations</div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>Toronto · Richmond Hill · Markham · Aurora · Vaughan</div>
        </div>
      </div>

      {/* Tip box */}
      <div
        style={{
          background: 'var(--accent-subtle)',
          border: '1px solid rgba(0,119,182,0.2)',
          borderRadius: '12px',
          padding: '16px 20px',
        }}
      >
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--accent-bright)' }}>Tip:</strong> When emailing, include your name, the program you're interested in, your skill level, and preferred location — it helps us respond faster.
        </p>
      </div>
    </div>
  )
}