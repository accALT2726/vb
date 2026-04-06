import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from './components/navbar'
import { Footer } from './components/footer'
import { Gallery } from './components/gallery'
import { PhotoDump } from './components/photo-dump'

export const metadata: Metadata = {
  title: 'Alliance Volleyball Club | Toronto & York Region',
  description: 'Elite volleyball programs for youth and adults in Toronto, Markham, Richmond Hill, and York Region. Join Alliance VBC for clinics, rep training, adult leagues, beach volleyball, and summer camps.',
  alternates: {
    canonical: 'https://www.alliancevbc.ca',
  },
  openGraph: {
    title: 'Alliance Volleyball Club | Toronto & York Region',
    description: 'Elite volleyball programs for youth and adults in Toronto, Markham, Richmond Hill, and York Region.',
    url: 'https://www.alliancevbc.ca',
  },
}

const galleryImages = Array.from({ length: 35 }, (_, i) => `/${i + 1}.jpg`)

export default function Home() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Home" />

      {/* ── HERO ── */}
      <section
        className="grid-cols-1 md:grid-cols-2"
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'grid',
          alignItems: 'center',
          overflow: 'hidden',
          background: 'var(--bg-primary)',
        }}
      >
        {/* bg grid */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: 0.4,
          zIndex: 0,
        }} />

        {/* glow */}
        <div aria-hidden style={{
          position: 'absolute', inset: 0,
          background: [
            'radial-gradient(ellipse 60% 60% at 30% 50%, rgba(0,119,182,0.18) 0%, transparent 60%)',
            'radial-gradient(ellipse 40% 40% at 75% 50%, rgba(0,180,216,0.08) 0%, transparent 50%)',
          ].join(', '),
          zIndex: 0,
        }} />

        {/* LEFT: text */}
        <div style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: '120px',
          paddingBottom: '80px',
          paddingLeft: '48px',
          paddingRight: '32px',
        }}>
          <div style={{ maxWidth: '480px', width: '100%' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'var(--accent-subtle)',
              border: '1px solid rgba(0,119,182,0.2)',
              borderRadius: '100px', padding: '5px 14px', marginBottom: '28px',
              animation: 'fadeUp 0.5s ease 0s both',
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: 'var(--accent-bright)', display: 'inline-block',
                animation: 'pulse 2s infinite',
              }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent-bright)' }}>
                Register Now — Spring 2026
              </span>
            </div>

            {/* Animated heading */}
            <div style={{
              fontWeight: 900,
              letterSpacing: '-0.03em',
              marginBottom: '24px',
              lineHeight: 1.05,
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              textTransform: 'uppercase',
              color: 'var(--text-primary)',
            }}>
              <div style={{ animation: 'fadeUp 0.5s ease 0.15s both' }}>Grow Strong.</div>
              <div style={{ animation: 'fadeUp 0.5s ease 0.3s both' }}>Play Long.</div>
              <div style={{
                color: 'var(--accent-bright)',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                animation: 'fadeUp 0.5s ease 0.45s both',
              }}>
                Shine On!
                <img
                  src="/logo.png"
                  alt="Alliance VBC"
                  style={{
                    height: '0.8em',
                    width: 'auto',
                    animation: 'logoRoll 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.9s both',
                  }}
                />
              </div>
            </div>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', marginBottom: '40px', lineHeight: 1.7, animation: 'fadeUp 0.5s ease 0.6s both' }}>
              Alliance Volleyball Club offers premier programs for youth and adults across Toronto and York Region — from first touches to rep-level training.
            </p>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', animation: 'fadeUp 0.5s ease 0.72s both' }}>
              <Link href="/programs" className="btn-primary" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
                Explore Programs
              </Link>
              <Link href="/contact" className="btn-outline" style={{ fontSize: '0.95rem', padding: '14px 32px' }}>
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT: photo dump — hidden on mobile */}
        <div
          className="hidden md:flex"
          style={{
            position: 'relative',
            zIndex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            minHeight: '100vh',
          }}
        >
          <PhotoDump />
        </div>

        {/* scroll indicator */}
        <div style={{
          position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', opacity: 0.35, zIndex: 20,
        }}>
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Scroll</span>
          <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, var(--text-muted), transparent)' }} />
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
          }
          @keyframes fadeUp {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes logoRoll {
            from { opacity: 0; transform: translateX(-30px) rotate(-180deg); }
            to   { opacity: 1; transform: translateX(0) rotate(0deg); }
          }
        `}</style>
      </section>

      {/* ── GALLERY ── */}
      <section className="section-sm" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ marginBottom: '32px', textAlign: 'center' }}>
            <span className="section-label">In Action</span>
            <h2 style={{ letterSpacing: '-0.02em' }}>
              Life at <span style={{ color: 'var(--accent-bright)' }}>Alliance VBC</span>
            </h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Gallery images={galleryImages} />
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-sm" style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--accent) 0%, #0096c7 100%)',
            borderRadius: '20px', padding: '56px 48px',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexWrap: 'wrap', gap: '32px',
            position: 'relative', overflow: 'hidden',
          }}>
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
              <Link href="/contact" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'white', color: 'var(--accent)',
                padding: '13px 28px', borderRadius: '8px',
                fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              }}>
                Register Now
              </Link>
              <Link href="mailto:alliancevb2025@gmail.com" style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(255,255,255,0.15)', color: 'white',
                padding: '13px 28px', borderRadius: '8px',
                fontWeight: 600, fontSize: '0.9rem', textDecoration: 'none',
                border: '1px solid rgba(255,255,255,0.3)',
              }}>
                Email Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}