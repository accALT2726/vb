import type { Metadata } from 'next'
import Image from 'next/image'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'
import { ContactCards } from './components/contact-cards'

export const metadata: Metadata = {
  title: 'Contact & Register | Alliance Volleyball Club',
  description:
    'Have questions or ready to sign up? Contact Alliance Volleyball Club to register for youth clinics, adult leagues, and house leagues across Toronto, Richmond Hill, Markham, Aurora, and Vaughan.',
  alternates: {
    canonical: 'https://www.alliancevbc.ca/contact',
  },
  openGraph: {
    title: 'Contact & Register | Alliance Volleyball Club',
    description:
      'Have questions or ready to sign up? Contact Alliance Volleyball Club to register for youth clinics, adult leagues, and house leagues across Toronto, Richmond Hill, Markham, Aurora, and Vaughan.',
    url: 'https://www.alliancevbc.ca/contact',
    siteName: 'Alliance VBC',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: 'https://www.alliancevbc.ca/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alliance VBC – Volleyball Club in Toronto and York Region',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Register | Alliance Volleyball Club',
    description:
      'Have questions or ready to sign up? Contact Alliance Volleyball Club to register for youth clinics, adult leagues, and house leagues across Toronto, Richmond Hill, Markham, Aurora, and Vaughan.',
    images: ['https://www.alliancevbc.ca/og-image.jpg'],
  },
}

const sportsOrgSchema = {
  '@context': 'https://schema.org',
  '@type': 'SportsOrganization',
  name: 'Alliance Volleyball Club',
  alternateName: 'Alliance VBC',
  url: 'https://www.alliancevbc.ca',
  email: 'alliancevb2025@gmail.com',
  description:
    'Alliance VBC develops volleyball players and builds community across Toronto and York Region through youth clinics, adult leagues, beach volleyball, and seasonal camps.',
  sport: 'Volleyball',
  areaServed: [
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'City', name: 'Richmond Hill' },
    { '@type': 'City', name: 'Markham' },
    { '@type': 'City', name: 'Aurora' },
    { '@type': 'City', name: 'Vaughan' },
  ],
}

export default function Contact() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsOrgSchema) }}
      />

      <Navbar page="Contact" />

      {/* Header */}
      <div style={{
        paddingTop: '130px',
        paddingBottom: '64px',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
      }}>
        <Image
          src="/vball.avif"
          alt="Volleyball players at an Alliance Volleyball Club program in Toronto and York Region"
          fill
          className="object-cover object-center"
          style={{ zIndex: 0, pointerEvents: 'none' }}
          priority
        />
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.3) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 50% 80% at 70% 50%, rgba(0,119,182,0.25) 0%, transparent 70%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <span className="section-label">Get In Touch</span>
          <h1 style={{ letterSpacing: '-0.03em', marginBottom: '16px', color: 'white' }}>Contact Us</h1>
          <p style={{ maxWidth: '500px', fontSize: '1.05rem', color: 'rgba(255,255,255,0.8)' }}>
            Ready to register or have questions? We would love to hear from you — reach out and we will get back to you quickly.
          </p>
        </div>
      </div>

      {/* Main content */}
      <section className="section">
        <div className="container">
          <h2 style={{ letterSpacing: '-0.02em', marginBottom: '32px', fontSize: '1.8rem' }}>
            Reach out directly
          </h2>
          <ContactCards />
        </div>
      </section>

      <Footer />
    </div>
  )
}