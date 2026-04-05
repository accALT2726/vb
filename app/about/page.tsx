import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Alliance Volleyball Club — our mission, values, and commitment to volleyball development across Toronto and York Region.',
}

const values = [
  {
    title: 'Skill Development',
    desc: 'We focus on building technically sound athletes at every stage, from foundational fundamentals through to advanced competitive play.',
  },
  {
    title: 'Community First',
    desc: 'Volleyball is better together. We create environments where teammates, coaches, and families connect and support each other.',
  },
  {
    title: 'Competitive Spirit',
    desc: 'We push athletes to reach their potential through structured competition, strategic development, and a drive to improve.',
  },
  {
    title: 'Inclusive Growth',
    desc: 'From first-timers to rep-level athletes, every player has a place and a path forward in our programs.',
  },
]

const locations = [
  { city: 'Richmond Hill', region: 'York Region' },
  { city: 'Markham', region: 'York Region' },
  { city: 'Aurora', region: 'York Region' },
  { city: 'Vaughan', region: 'York Region' },
  { city: 'Toronto', region: 'GTA' },
]

export default function About() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="About" />

      {/* Hero */}
      <div
        style={{
          paddingTop: '130px',
          paddingBottom: '80px',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 20% 50%, var(--accent-subtle) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-label">Who We Are</span>
          <h1 style={{ letterSpacing: '-0.03em', maxWidth: '640px', marginBottom: '20px' }}>
            Volleyball done{' '}
            <span style={{ color: 'var(--accent-bright)' }}>right</span>
          </h1>
          <p style={{ maxWidth: '580px', fontSize: '1.1rem', lineHeight: 1.75 }}>
            Alliance Volleyball Club is dedicated to developing volleyball players and building community across Toronto and York Region. We believe in quality coaching, structured development, and a love for the game.
          </p>
        </div>
      </div>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '80px',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="section-label">Our Mission</span>
              <h2 style={{ letterSpacing: '-0.02em', marginBottom: '20px' }}>
                Developing athletes, building character
              </h2>
              <p style={{ fontSize: '1rem', lineHeight: 1.8, marginBottom: '20px' }}>
                At Alliance VBC, every program is built around a simple idea: give athletes the right environment, the right coaching, and the right challenge — and they'll grow in ways that extend far beyond the court.
              </p>
              <p style={{ fontSize: '1rem', lineHeight: 1.8, marginBottom: '32px' }}>
                We offer structured programs for every stage of development, from youth players discovering the sport for the first time, to adults competing in organized leagues, to rep-bound athletes training at high intensity.
              </p>
              <Link href="/programs" className="btn-primary">Explore Programs →</Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {values.map((v) => (
                <div
                  key={v.title}
                  style={{
                    padding: '20px 24px',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '12px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '6px' }}>{v.title}</h3>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.65 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* Locations */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="section-label">Where We Play</span>
            <h2 style={{ letterSpacing: '-0.02em', marginBottom: '12px' }}>Serving your community</h2>
            <p style={{ fontSize: '1.05rem', maxWidth: '440px', margin: '0 auto' }}>
              Programs available across Toronto and York Region — find one near you.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px' }}>
            {locations.map((loc) => (
              <div
                key={loc.city}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '20px 28px',
                  textAlign: 'center',
                  minWidth: '160px',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '4px' }}>{loc.city}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{loc.region}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }} className="section-sm">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ letterSpacing: '-0.02em', marginBottom: '12px' }}>Want to know more?</h2>
          <p style={{ marginBottom: '32px', fontSize: '1.05rem', maxWidth: '400px', margin: '0 auto 32px' }}>
            We'd love to hear from you. Reach out with any questions about our programs.
          </p>
          <Link href="/contact" className="btn-primary">Get in Touch →</Link>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .mission-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </div>
  )
}