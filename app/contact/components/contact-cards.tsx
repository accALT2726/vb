'use client'

import { IconMail, IconWorld, IconMapPin, IconBrandInstagram, IconClipboardList } from '@tabler/icons-react'

const card = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  borderRadius: '14px',
  padding: '20px 24px',
  textDecoration: 'none',
  marginBottom: '16px',
} as const

export function ContactCards() {
  return (
    <div>
      <style>{`
        .cc { transition: border-color .2s, background .2s, transform .15s, box-shadow .2s; }
        .cc:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.08); }
        .cc-register:hover { border-color: var(--accent) !important; background: var(--accent-subtle) !important; }
        .cc-email:hover { border-color: #ea4335 !important; background: #fff5f5 !important; }
        .cc-instagram:hover { border-color: #c13584 !important; background: #fff0f8 !important; }
        .cc-website:hover { border-color: var(--accent) !important; background: var(--accent-subtle) !important; }
      `}</style>

      

      {/* Email — Gmail red */}
      <a
        href="mailto:alliancevb2025@gmail.com"
        className="cc cc-email"
        style={{ ...card, background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <div style={{
          width: '44px', height: '44px', borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          background: '#ea4335', color: 'white',
        }}>
          <IconMail size={22} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Email
          </div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
            alliancevb2025@gmail.com
          </div>
        </div>
      </a>

      {/* Instagram — real brand gradient */}
      <a
        href="https://www.instagram.com/alliancevb2025/"
        target="_blank"
        rel="noopener noreferrer"
        className="cc cc-instagram"
        style={{ ...card, background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <div style={{
          width: '44px', height: '44px', borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
          color: 'white',
        }}>
          <IconBrandInstagram size={22} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Instagram
          </div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
            @alliancevb2025
          </div>
        </div>
      </a>

      {/* Website — blue */}
      <a
        href="https://www.alliancevbc.ca"
        target="_blank"
        rel="noopener noreferrer"
        className="cc cc-website"
        style={{ ...card, background: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <div style={{
          width: '44px', height: '44px', borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          background: '#0077b6', color: 'white',
        }}>
          <IconWorld size={22} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Website
          </div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
            www.alliancevbc.ca
          </div>
        </div>
      </a>

      {/* Locations — non-clickable */}
      <div style={{ ...card, background: 'var(--bg-card)', border: '1px solid var(--border)', marginBottom: '32px' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          background: '#2ecc71', color: 'white',
        }}>
          <IconMapPin size={22} />
        </div>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>
            Locations
          </div>
          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
            Toronto · Richmond Hill · Markham · Aurora · Vaughan
          </div>
        </div>
      </div>

      {/* Tip box */}
      <div style={{ background: 'var(--accent-subtle)', border: '1px solid rgba(0,119,182,0.2)', borderRadius: '12px', padding: '16px 20px' }}>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
          <strong style={{ color: 'var(--accent-bright)' }}>Tip:</strong> When emailing, include your name, the program you are interested in, your skill level, and preferred location — it helps us respond faster.
        </p>
      </div>
    </div>
  )
}