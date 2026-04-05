import type { Metadata } from 'next'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'
import { ContactCards } from './components/contact-cards'

export const metadata: Metadata = {
  title: 'Contact & Register',
  description:
    'Get in touch with Alliance Volleyball Club to register for programs or ask questions. We serve Toronto and York Region including Richmond Hill, Markham, Aurora, and Vaughan.',
}

const faqs = [
  {
    q: 'How do I register for a program?',
    a: 'Email us at alliancevb2025@gmail.com with your name, program of interest, and location preference. We\'ll get back to you with registration details.',
  },
  {
    q: 'What skill level do I need for the Youth Clinic?',
    a: 'The Youth Clinic has beginner, intermediate, and advanced levels — no experience is required to join at the beginner level.',
  },
  {
    q: 'Do adult leagues require a full team to register?',
    a: 'Yes — both the Coed and Men\'s leagues are team registration. Gather a group and register together. Contact us if you need help forming a team.',
  },
  {
    q: 'Is the House League beginner-friendly?',
    a: 'The House League requires completion of an intermediate-level clinic first. It\'s designed for players with solid fundamental skills including overhand serving.',
  },
  {
    q: 'Where are programs held?',
    a: 'Programs run across Toronto and York Region, including Richmond Hill, Markham, Aurora, and Vaughan. Specific locations are provided upon registration.',
  },
]

export default function Contact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Contact" />

      {/* Header */}
      <div
        style={{
          paddingTop: '130px',
          paddingBottom: '64px',
          background: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 50% 80% at 70% 50%, var(--accent-subtle) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-label">Get In Touch</span>
          <h1 style={{ letterSpacing: '-0.03em', marginBottom: '16px' }}>Contact Us</h1>
          <p style={{ maxWidth: '500px', fontSize: '1.05rem' }}>
            Ready to register or have questions? We'd love to hear from you — reach out and we'll get back to you quickly.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>

            {/* Contact info */}
            <div>
              <h2 style={{ letterSpacing: '-0.02em', marginBottom: '32px', fontSize: '1.8rem' }}>
                Reach out directly
              </h2>
              <ContactCards />
            </div>

            {/* FAQ */}
            <div>
              <h2 style={{ letterSpacing: '-0.02em', marginBottom: '32px', fontSize: '1.8rem' }}>
                Frequently asked
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {faqs.map((faq) => (
                  <details
                    key={faq.q}
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                      borderRadius: '12px',
                      overflow: 'hidden',
                    }}
                  >
                    <summary
                      style={{
                        padding: '16px 20px',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        cursor: 'pointer',
                        color: 'var(--text-primary)',
                        listStyle: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        userSelect: 'none',
                      }}
                    >
                      {faq.q}
                      <span style={{ color: 'var(--accent-bright)', fontSize: '1.2rem', flexShrink: 0, marginLeft: '12px' }}>+</span>
                    </summary>
                    <div
                      style={{
                        padding: '0 20px 16px',
                        borderTop: '1px solid var(--border)',
                        paddingTop: '14px',
                      }}
                    >
                      <p style={{ fontSize: '0.88rem', lineHeight: 1.7 }}>{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        details[open] summary span { transform: rotate(45deg); display: inline-block; transition: transform 0.2s ease; }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}