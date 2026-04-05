'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        marginTop: 'auto',
      }}
    >
      <div className="container" style={{ padding: '64px 24px 32px' }}>
        {/* Top row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '48px',
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <img
                src="/logo.png"
                alt="Alliance VBC"
                style={{ height: '32px', width: 'auto', display: 'block' }}
              />
              <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                Alliance VBC
              </span>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '240px' }}>
              Building athletes and community across Toronto and York Region since day one.
            </p>
          </div>

          {/* Programs */}
          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>Programs</h4>
            {[
              ['Youth Clinic', '/programs#youth-clinic'],
              ['House League', '/programs#house-league'],
              ['Rep Team Clinic', '/programs#rep-clinic'],
              ['Adult Leagues', '/programs#adult'],
              ['Beach Volleyball', '/programs#beach'],
              ['Camps', '/programs#camps'],
            ].map(([label, href]) => (
              <Link key={label} href={href} style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.15s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-bright)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Club */}
          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>Club</h4>
            {[
              ['About Us', '/about'],
              ['Contact', '/contact'],
              ['Register', '/contact'],
            ].map(([label, href]) => (
              <Link key={label} href={href} style={{ display: 'block', fontSize: '0.88rem', color: 'var(--text-secondary)', textDecoration: 'none', marginBottom: '10px', transition: 'color 0.15s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-bright)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '16px' }}>Contact</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Toronto & York Region
            </p>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              Richmond Hill · Markham<br />Aurora · Vaughan
            </p>
            <a
              href="mailto:alliancevb2025@gmail.com"
              style={{ fontSize: '0.88rem', color: 'var(--accent-bright)', textDecoration: 'none' }}
            >
              alliancevb2025@gmail.com
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="divider" style={{ marginBottom: '24px' }} />

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Alliance Volleyball Club. All rights reserved.
          </p>
          <a
            href="https://www.alliancevbc.ca"
            style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textDecoration: 'none' }}
          >
            alliancevbc.ca
          </a>
        </div>
      </div>
    </footer>
  )
}