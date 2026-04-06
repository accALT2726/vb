import type { Metadata } from 'next'
import { Fragment } from 'react'
import React from 'react'
import Link from 'next/link'
import { Navbar } from '../components/navbar'
import { Footer } from '../components/footer'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Volleyball Programs in Toronto & York Region | Alliance VBC',
  description:
    'Alliance VBC offers youth clinics, adult leagues, beach volleyball, and seasonal camps across Toronto and York Region. All ages and skill levels welcome.',
  openGraph: {
    title: 'Volleyball Programs in Toronto & York Region | Alliance VBC',
    description:
      'Alliance VBC offers youth clinics, adult leagues, beach volleyball, and seasonal camps across Toronto and York Region. All ages and skill levels welcome.',
    url: 'https://www.alliancevbc.ca/programs',
    siteName: 'Alliance VBC',
    locale: 'en_CA',
    type: 'website',
    images: [
      {
        url: 'https://www.alliancevbc.ca/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Alliance VBC – Volleyball Programs in Toronto and York Region',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Volleyball Programs in Toronto & York Region | Alliance VBC',
    description:
      'Alliance VBC offers youth clinics, adult leagues, beach volleyball, and seasonal camps across Toronto and York Region.',
    images: ['https://www.alliancevbc.ca/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://www.alliancevbc.ca/programs',
  },
}

// ─── Types ────────────────────────────────────────────────────────────────────

interface DescriptionBlock {
  text: string
  boxed: boolean
  boxTitle?: string
}

interface Program {
  id: string
  title: string
  tag: string
  descriptionBlocks: DescriptionBlock[]
  highlights?: string[]
  prereq?: string
  note?: string
  registerLabel: string
  link: string
}

interface Section {
  id: string
  name: string
  programs: Program[]
}

// ─── Content parsers ──────────────────────────────────────────────────────────

/** Splits a string on <...> markers and renders matched segments as <strong> */
function parseBold(text: string): React.ReactNode {
  const parts = text.split(/(<[^>]+>)/)
  if (parts.length === 1) return text
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('<') && part.endsWith('>')
          ? <strong key={i} style={{ fontWeight: 700 }}>{part.slice(1, -1)}</strong>
          : <React.Fragment key={i}>{part}</React.Fragment>
      )}
    </>
  )
}

/**
 * Parses a cell string into React nodes:
 * - Lines starting with | → ▸ bullet list
 * - <text> anywhere      → bold
 * - Plain text            → paragraph lines
 */
function parseContent(raw: string): React.ReactNode {
  if (!raw) return null

  const lines = raw.split('\n').map((l) => l.trim()).filter(Boolean)
  const isBulletList = lines.some((l) => l.startsWith('|'))

  if (isBulletList) {
    return (
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>
        {lines.map((line, i) => {
          const text = line.startsWith('|') ? line.slice(1).trim() : line
          return (
            <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-bright)', flexShrink: 0, fontSize: '0.7rem', paddingTop: '4px' }}>▸</span>
              {parseBold(text)}
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {parseBold(line)}
        </React.Fragment>
      ))}
    </>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

// ─── RFC-4180 CSV parser ──────────────────────────────────────────────────────

function parseCSV(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let field = ''
  let inQuotes = false
  let i = 0

  while (i < text.length) {
    const ch = text[i]
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i += 2 }
        else { inQuotes = false; i++ }
      } else { field += ch; i++ }
    } else {
      if (ch === '"') { inQuotes = true; i++ }
      else if (ch === ',') { row.push(field); field = ''; i++ }
      else if (ch === '\r' && text[i + 1] === '\n') {
        row.push(field); rows.push(row); row = []; field = ''; i += 2
      } else if (ch === '\n') {
        row.push(field); rows.push(row); row = []; field = ''; i++
      } else { field += ch; i++ }
    }
  }
  if (field || row.length > 0) { row.push(field); rows.push(row) }
  return rows
}

// ─── CSV fetch & parse ────────────────────────────────────────────────────────

const CSV_URL =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vT0M8llqOv_L5qLCMh5xWHbWVYd9bYDAcLtFh5qIZ8-GwC-x7rsafMB62BT3Pb-P-t8uuhf8S6n_gNa/pub?output=csv'

async function fetchSections(): Promise<{ sections: Section[]; unsectioned: Program[] }> {
  const res = await fetch(CSV_URL, { next: { revalidate: 0 } })
  if (!res.ok) throw new Error(`Failed to fetch programs CSV: ${res.status}`)

  const text = await res.text()
  const rows = parseCSV(text)

  const headerRowIdx = rows.findIndex(
    (r) => r[0]?.trim().toLowerCase() === 'section'
  )
  if (headerRowIdx === -1) return { sections: [], unsectioned: [] }

  const rawHeaders = rows[headerRowIdx].map((h) =>
    h.trim().replace(/\n[\s\S]*/g, '').trim()
  )
  const headers = rawHeaders.map((h) => h.toLowerCase())

  const col = (row: string[], name: string): string => {
    const idx = headers.indexOf(name.toLowerCase())
    return idx !== -1 ? row[idx]?.trim() ?? '' : ''
  }

  // Collect all description columns in sheet order.
  // "description" / "description 2"           → plain block
  // "[description]" / "[description 2]"       → boxed block, no title
  // "[description]-Title"                     → boxed block with title
  // "[description 2]-Some Title"              → boxed block with title
  const descCols: { idx: number; boxed: boolean; boxTitle?: string }[] = []
  rawHeaders.forEach((raw, idx) => {
    const stripped = raw.replace(/^\[|\](?:-.*)?$/g, '').trim().toLowerCase()
    if (stripped === 'description' || /^description\s+\d+$/.test(stripped)) {
      const isBoxed = raw.startsWith('[')
      const titleMatch = raw.match(/\]-(.+)$/)
      descCols.push({
        idx,
        boxed: isBoxed,
        boxTitle: titleMatch ? titleMatch[1].trim() : undefined,
      })
    }
  })

  const sections: Section[] = []
  const unsectioned: Program[] = []
  let currentSection: Section | null = null

  for (let i = headerRowIdx + 1; i < rows.length; i++) {
    const row = rows[i]
    if (row.every((c) => c.trim() === '')) continue

    const sectionCell = col(row, 'section')
    const titleCell = col(row, 'title')

    // Section header row: has Section but no Title
    if (sectionCell && !titleCell) {
      currentSection = { id: slugify(sectionCell), name: sectionCell, programs: [] }
      sections.push(currentSection)
      continue
    }

    // Program row: must have at least a Title
    if (!titleCell) continue

    const descriptionBlocks: DescriptionBlock[] = descCols
      .map(({ idx, boxed, boxTitle }) => ({ text: row[idx]?.trim() ?? '', boxed, boxTitle }))
      .filter((b) => b.text !== '')

    const highlightsRaw = col(row, 'highlights')
    const highlights = highlightsRaw
      ? highlightsRaw.split(';;').map((h) => h.trim()).filter(Boolean)
      : undefined

    const id = sectionCell ? slugify(sectionCell) : slugify(titleCell)

    const program: Program = {
      id,
      title: titleCell,
      tag: col(row, 'tag'),
      descriptionBlocks,
      highlights: highlights?.length ? highlights : undefined,
      prereq: col(row, 'prerequisite') || undefined,
      note: col(row, 'note') || undefined,
      registerLabel: col(row, 'register button label') || `Register for ${titleCell}`,
      link: col(row, 'link') || '/contact',
    }

    if (currentSection) {
      currentSection.programs.push(program)
    } else {
      unsectioned.push(program)
    }
  }

  return { sections, unsectioned }
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────────

function buildJsonLd(sections: Section[], unsectioned: Program[]) {
  const allPrograms = [...sections.flatMap((s) => s.programs), ...unsectioned]
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsOrganization',
    name: 'Alliance VBC',
    url: 'https://www.alliancevbc.ca',
    email: 'alliancevb2025@gmail.com',
    description:
      'Alliance VBC offers youth clinics, adult leagues, beach volleyball, and seasonal camps across Toronto and York Region.',
    areaServed: [
      { '@type': 'City', name: 'Toronto' },
      { '@type': 'AdministrativeArea', name: 'York Region' },
    ],
    sport: 'Volleyball',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Volleyball Programs',
      itemListElement: allPrograms.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Course',
          name: p.title,
          description: p.descriptionBlocks.find((b) => !b.boxed)?.text ?? '',
        },
      })),
    },
  }
}

// ─── ProgramCard ──────────────────────────────────────────────────────────────

function ProgramCard({ id, title, tag, descriptionBlocks, highlights, prereq, note, registerLabel, link }: Program) {
  return (
    <div
      id={id}
      style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: '16px',
        overflow: 'hidden',
        scrollMarginTop: '100px',
        display: 'flex',
        flexDirection: 'column',
        boxShadow:
          '0 8px 32px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(255,255,255,0.04)',
        position: 'relative',
      }}
    >
      {/* top shine */}
      <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)', zIndex: 1 }} />
      {/* left shine */}
      <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, width: '1px', height: '100%', background: 'linear-gradient(180deg, rgba(255,255,255,0.25), transparent, rgba(255,255,255,0.08))', zIndex: 1 }} />

      <div style={{ padding: '28px 28px 0', position: 'relative', zIndex: 2 }}>
        <span className="tag" style={{ marginBottom: '10px', display: 'inline-block' }}>{tag}</span>
        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.01em' }}>{title}</h3>
      </div>

      <div style={{ padding: '16px 28px 28px', display: 'flex', flexDirection: 'column', flex: 1, gap: '12px', position: 'relative', zIndex: 2 }}>

        {descriptionBlocks.map((block, i) =>
          block.boxed ? (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                padding: '14px 16px',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
              }}
            >
              {block.boxTitle && (
                <div style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--accent-bright)',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  marginBottom: '6px',
                }}>
                  {block.boxTitle}
                </div>
              )}
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {parseContent(block.text)}
              </div>
            </div>
          ) : (
            <div key={i} style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
              {parseContent(block.text)}
            </div>
          )
        )}

        {highlights && (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '7px' }}>
            {highlights.map((h) => (
              <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--accent-bright)', flexShrink: 0, fontSize: '0.7rem', paddingTop: '4px' }}>▸</span>
                {parseBold(h)}
              </li>
            ))}
          </ul>
        )}

        {prereq && (
          <div style={{
            background: 'rgba(0,119,182,0.08)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            border: '1px solid rgba(0,119,182,0.2)',
            borderRadius: '8px',
            padding: '12px 14px',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
          }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-bright)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Prerequisite — </span>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{parseContent(prereq)}</span>
          </div>
        )}

        {note && (
          <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            {parseContent(note)}
          </div>
        )}

        <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ padding: '10px 22px', fontSize: '0.85rem' }}
          >
            {registerLabel} →
          </a>
        </div>
      </div>
    </div>
  )
}

// ─── ProgramSection ───────────────────────────────────────────────────────────

function ProgramSection({ section }: { section: Section }) {
  if (!section.programs.length) return null
  return (
    <section className="section" id={section.id}>
      <div className="container">
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ letterSpacing: '-0.02em' }}>{section.name}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
          {section.programs.map((p) => (
            <ProgramCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function Programs() {
  const { sections, unsectioned } = await fetchSections()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar page="Programs" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(sections, unsectioned)) }}
      />

      {/* Page header */}
      <div style={{
        paddingTop: '130px',
        paddingBottom: '64px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div aria-hidden style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 80% at 80% 50%, var(--accent-subtle) 0%, transparent 70%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-label">Alliance VBC</span>
          <h1 style={{ letterSpacing: '-0.03em', marginBottom: '16px' }}>Our Programs</h1>
          <p style={{ maxWidth: '560px', fontSize: '1.05rem' }}>
            From first touches to elite training — programs for every age, level, and goal across Toronto and York Region.
          </p>
        </div>
      </div>

      {/* Named sections from the sheet */}
      {sections.map((section, idx) => (
        <Fragment key={section.id}>
          {idx > 0 && <div className="divider" />}
          <ProgramSection section={section} />
        </Fragment>
      ))}

      {/* Unsectioned programs — dumped at the bottom */}
      {unsectioned.length > 0 && (
        <>
          {sections.length > 0 && <div className="divider" />}
          <section className="section" id="other">
            <div className="container">
              <div style={{ marginBottom: '40px' }}>
                <h2 style={{ letterSpacing: '-0.02em' }}>Other Programs</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
                {unsectioned.map((p) => (
                  <ProgramCard key={p.id} {...p} />
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* CTA */}
      <section style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }} className="section-sm">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ letterSpacing: '-0.02em', marginBottom: '12px' }}>Questions or ready to register?</h2>
          <p style={{ fontSize: '1.05rem', maxWidth: '440px', margin: '0 auto 32px' }}>
            Reach out to us directly — we'll help you find the right program.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn-primary">Get in Touch →</Link>
            <a href="mailto:alliancevb2025@gmail.com" className="btn-outline">alliancevb2025@gmail.com</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}