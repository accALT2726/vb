import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'
import { LocationsClient } from './components/locations-client'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Locations & Events | Alliance VBC',
  description:
    'Find Alliance VBC programs and upcoming events across Toronto and York Region.',
  alternates: { canonical: 'https://www.alliancevbc.ca/locations' },
}

export type VBCEvent = {
  city: string
  name: string
  date: string
  time: string
  description: string
  isWeekly: boolean
  address: string
}

async function getEvents(): Promise<VBCEvent[]> {
  try {
    const url =
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vQTQ8gHOR9hOV6dgfP54BJck9ClMkHLRT1ozVvRQl0uQh6gq8u1hXdnMNj4I-zznA/pub?gid=721363773&single=true&output=csv'
    const res = await fetch(url, { next: { revalidate: 0 } })
    const text = await res.text()
    const [, ...rows] = text.trim().split('\n')

    return rows
      .filter((row) => row.trim())
      .map((row) => {
        const cols = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g) ?? []
        const clean = (s?: string) => (s ?? '').replace(/^"|"$/g, '').trim()
        const [city, name, date, time, description, weeklyCol, address] = cols
        return {
          city:        clean(city),
          name:        clean(name),
          date:        clean(date),
          time:        clean(time),
          description: clean(description),
          isWeekly:    clean(weeklyCol).length > 0,
          address:     clean(address),
        }
      })
      .filter((e) => e.city || e.name)
      .sort((a, b) => {
        const aTime = a.date ? new Date(a.date).getTime() : Infinity
        const bTime = b.date ? new Date(b.date).getTime() : Infinity
        return aTime - bTime
      })
  } catch {
    return []
  }
}

export default async function Locations() {
  const events = await getEvents()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Events" />

      {/* Hero */}
      <div style={{
        paddingTop: '130px',
        paddingBottom: '80px',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
        isolation: 'isolate',
      }}>
        {/* Banner image */}
        <Image
          src="/locationBanner.jpg"
          alt="Alliance VBC locations banner"
          fill
          className="object-cover object-center"
          style={{ zIndex: 0, pointerEvents: 'none' }}
          priority
        />

        {/* Dark overlay */}
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.25) 100%)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />

        {/* Accent glow */}
        <div
          aria-hidden
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 50% 80% at 70% 50%, rgba(0,119,182,0.2) 0%, transparent 70%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 3 }}>
          <span className="section-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Where We Play</span>
          <h1 style={{ letterSpacing: '-0.03em', maxWidth: '640px', marginBottom: '8px', color: 'white' }}>
            Locations & Events
          </h1>
          <p style={{ maxWidth: '580px', fontSize: '1.1rem', lineHeight: 1.75, color: 'rgba(255,255,255,0.82)' }}>
            Alliance VBC runs programs across Toronto and York Region. Check below for upcoming events near you.
          </p>
        </div>
      </div>

      <LocationsClient events={events} />

      {/* CTA */}
      <section
        style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}
        className="section-sm"
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ letterSpacing: '-0.02em', marginBottom: '12px' }}>Questions about an event?</h2>
          <p style={{ fontSize: '1.05rem', maxWidth: '400px', margin: '0 auto 32px' }}>
            Reach out and we'll get back to you.
          </p>
          <Link href="/contact" className="btn-primary">Get in Touch →</Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}