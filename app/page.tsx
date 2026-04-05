import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from './components/navbar'
import { Footer } from './components/footer'
import { Gallery } from './components/gallery'

export const metadata: Metadata = {
  title: 'Alliance Volleyball Club | Toronto & York Region',
  description:
    'Elite volleyball programs for youth and adults across Toronto and York Region. Join Alliance VBC for clinics, leagues, summer camps, and beach volleyball.',
}

const programs = [
  {
    label: 'Youth',
    title: 'Youth Clinic',
    desc: 'Beginner to advanced skill development for young athletes. Serving, passing, setting, and competitive play.',
    href: '/programs#youth-clinic',
  },
  {
    label: 'Competitive',
    title: 'House League',
    desc: 'Weekly structured play for ages 12–15. Builds on intermediate skills with real game situations.',
    href: '/programs#house-league',
  },
  {
    label: 'Elite',
    title: 'Rep Team Clinic',
    desc: 'High-intensity training for ages 13–15. Advanced positional play, strategy, and game-pressure skills.',
    href: '/programs#rep-clinic',
  },
  {
    label: 'Adult',
    title: 'Adult Leagues',
    desc: "Coed and men's competitive leagues for intermediate and advanced adult players. Team registration.",
    href: '/programs#adult',
  },
  {
    label: 'Outdoor',
    title: 'Beach Volleyball',
    desc: 'Sun, sand, and skill. Youth beach programs with beginner and intermediate levels.',
    href: '/programs#beach',
  },
  {
    label: 'Seasonal',
    title: 'Camps & Clinics',
    desc: 'March Break and Summer camps for all skill levels. Fun, structured, and coach-led every day.',
    href: '/programs#camps',
  },
]

const stats = [
  { value: '6+', label: 'Programs Offered' },
  { value: '4', label: 'Locations' },
  { value: 'All', label: 'Skill Levels' },
  { value: '12+', label: 'Age Groups' },
]

const locations = ['Richmond Hill', 'Markham', 'Aurora', 'Vaughan']

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Home" />

      {/* ─── HERO ─── */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'var(--bg-primary)',
        }}
      >
        {/* Gradient mesh background */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            background: `
              radial-gradient(ellipse 80% 60% at 60% 40%, rgba(0, 119, 182, 0.18) 0%, transparent 60%),
              radial-gradient(ellipse 50% 50% at 20% 80%, rgba(0, 180, 216, 0.08) 0%, transparent 50%),
              var(--bg-primary)
            `,
            zIndex: 0,
          }}
        />

        {/* Grid lines decoration */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              linear-gradient(var(--border) 1px, transparent 1px),
              linear-gradient(90deg, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
            opacity: 0.4,
            zIndex: 0,
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '120px', paddingBottom: '80px' }}>
          <div style={{ maxWidth: '780px' }}>
            {/* Label */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--accent-subtle)',
                border: '1px solid rgba(0, 119, 182, 0.2)',
                borderRadius: '100px',
                padding: '5px 14px',
                marginBottom: '28px',
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-bright)', display: 'inline-block', animation: 'pulse 2s infinite' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-bright)' }}>
                Now Registering — Spring 2026
              </span>
            </div>

            <h1
              style={{
                fontWeight: 900,
                letterSpacing: '-0.03em',
                marginBottom: '24px',
                lineHeight: 1.05,
              }}
            >
              Train Hard.{' '}
              <br />
              <span
                style={{
                  color: 'var(--accent-bright)',
                  position: 'relative',
                  display: 'inline-block',
                }}
              >
                Play Together.
              </span>
            </h1>

            <p
              style={{
                fontSize: '1.15rem',
                color: 'var(--text-secondary)',
                maxWidth: '540px',
                marginBottom: '40px',
                lineHeight: 1.7,
              }}
            >
              Alliance Volleyball Club offers premier volleyball programs for youth and adults across Toronto and York Region — from first touches to rep-level training.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '60px' }}>
              <Link href="/programs" className="btn-primary" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
                Explore Programs →
              </Link>
              <Link href="/contact" className="btn-outline" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
                Contact Us
              </Link>
            </div>

            {/* Location pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {locations.map((loc) => (
                <span
                  key={loc}
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '100px',
                    padding: '4px 14px',
                    letterSpacing: '0.03em',
                  }}
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          style={{
            position: 'absolute',
            bottom: '32px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            opacity: 0.4,
          }}
        >
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--text-muted), transparent)' }} />
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
        `}</style>
      </section>

      {/* ─── STATS ─── */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ padding: '40px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0' }}>
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  textAlign: 'center',
                  padding: '24px 16px',
                  borderRight: i < stats.length - 1 ? '1px solid var(--border)' : 'none',
                }}
              >
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-bright)', letterSpacing: '-0.03em', lineHeight: 1 }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '6px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROGRAMS GRID ─── */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '56px' }}>
            <span className="section-label">What We Offer</span>
            <h2 style={{ letterSpacing: '-0.02em' }}>
              Programs for every{' '}
              <span style={{ color: 'var(--accent-bright)' }}>player</span>
            </h2>
            <p style={{ maxWidth: '520px', marginTop: '12px', fontSize: '1.05rem' }}>
              Whether you're just picking up a volleyball or training for rep, there's a program built for you.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {programs.map((prog) => (
              <Link
                key={prog.title}
                href={prog.href}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="card"
                  style={{ height: '100%', cursor: 'pointer' }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', marginBottom: '16px' }}>
                    <span className="tag">{prog.label}</span>
                  </div>
                  <h3 style={{ marginBottom: '10px', fontSize: '1.1rem' }}>{prog.title}</h3>
                  <p style={{ fontSize: '0.88rem', lineHeight: 1.65 }}>{prog.desc}</p>
                  <div style={{ marginTop: '20px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-bright)', letterSpacing: '0.04em' }}>
                    Learn more →
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link href="/programs" className="btn-outline">
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <Gallery />

      {/* ─── CTA BANNER ─── */}
      <section
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
        className="section-sm"
      >
        <div className="container">
          <div
            style={{
              background: 'linear-gradient(135deg, var(--accent) 0%, #0096c7 100%)',
              borderRadius: '20px',
              padding: '56px 48px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '32px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative circles */}
            <div aria-hidden style={{ position: 'absolute', right: '-40px', top: '-40px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
            <div aria-hidden style={{ position: 'absolute', right: '80px', bottom: '-60px', width: '280px', height: '280px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2 style={{ color: 'white', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', letterSpacing: '-0.02em', marginBottom: '10px' }}>
                Ready to join the club?
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.05rem' }}>
                Registration is open for Spring 2026 programs.
              </p>
            </div>

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'white',
                  color: 'var(--accent)',
                  padding: '13px 28px',
                  borderRadius: '8px',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                }}
              >
                Register Now →
              </Link>
              <a
                href="mailto:alliancevb2025@gmail.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(255,255,255,0.15)',
                  color: 'white',
                  padding: '13px 28px',
                  borderRadius: '8px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textDecoration: 'none',
                  border: '1px solid rgba(255,255,255,0.3)',
                  transition: 'all 0.2s ease',
                }}
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}