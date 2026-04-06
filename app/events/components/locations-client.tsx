'use client'

import { useState, useMemo } from 'react'
import { IconSearch, IconX, IconExternalLink, IconChevronDown, IconMap } from '@tabler/icons-react'
import type { VBCEvent } from '../page'

function isOngoing(dateStr: string): boolean {
  if (!dateStr) return false
  try {
    const d = new Date(dateStr)
    const t = new Date()
    return (
      d.getFullYear() === t.getFullYear() &&
      d.getMonth() === t.getMonth() &&
      d.getDate() === t.getDate()
    )
  } catch { return false }
}

function getTimeUntil(dateStr: string, timeStr: string): string {
  if (!dateStr) return ''
  try {
    // Try to parse date + time together if time exists
    const dateTimeStr = timeStr ? `${dateStr} ${timeStr}` : dateStr
    const eventDate = new Date(dateTimeStr)
    const now = new Date()

    if (isNaN(eventDate.getTime())) return ''

    const diffMs = eventDate.getTime() - now.getTime()

    // Already happened
    if (diffMs < 0) {
      const agoMs = Math.abs(diffMs)
      const agoHours = Math.floor(agoMs / (1000 * 60 * 60))
      const agoDays = Math.floor(agoMs / (1000 * 60 * 60 * 24))
      if (agoHours < 24) return 'Happening now or just ended'
      if (agoDays === 1) return 'Was yesterday'
      return `Was ${agoDays} days ago`
    }

    const minutes = Math.floor(diffMs / (1000 * 60))
    const hours = Math.floor(diffMs / (1000 * 60 * 60))
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    const weeks = Math.floor(days / 7)
    const months = Math.floor(days / 30)

    if (minutes < 60) return `In ${minutes} minute${minutes !== 1 ? 's' : ''}`
    if (hours < 24) return `In ${hours} hour${hours !== 1 ? 's' : ''}`
    if (days === 1) return 'Tomorrow'
    if (days < 7) return `In ${days} days`
    if (weeks === 1) return 'In 1 week'
    if (weeks < 5) return `In ${weeks} weeks`
    if (months === 1) return 'In 1 month'
    return `In ${months} months`
  } catch {
    return ''
  }
}

function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return dateStr
    return d.toLocaleDateString('en-CA', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return dateStr
  }
}

function EventRow({ e }: { e: VBCEvent }) {
  const [showMap, setShowMap] = useState(false)
  const ongoing = isOngoing(e.date)
  const timeUntil = getTimeUntil(e.date, e.time)

  return (
    <div className={`event-row${ongoing ? ' event-row-ongoing' : ''}`}>

      {/* Event name */}
      {e.name && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {ongoing && <span className="ongoing-dot" />}
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--accent-bright)' }}>
            {e.name}
          </span>
          {ongoing && (
            <span style={{
              fontSize: '0.75rem', fontWeight: 700,
              color: '#16a34a',
              background: 'rgba(34,197,94,0.12)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '999px',
              padding: '3px 10px',
            }}>
              Happening Today
            </span>
          )}
          {e.isWeekly && (
            <span style={{
              fontSize: '0.75rem', fontWeight: 700,
              color: 'var(--accent-bright)',
              background: 'var(--accent-subtle)',
              border: '1px solid rgba(0,119,182,0.25)',
              borderRadius: '999px',
              padding: '3px 10px',
            }}>
              Every Week
            </span>
          )}
        </div>
      )}

      {/* Date */}
      {e.date && (
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Date: </span>
          {formatDate(e.date)}
        </div>
      )}

      {/* Time */}
      {e.time && (
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Time: </span>
          {e.time}
        </div>
      )}

      {/* Countdown */}
      {timeUntil && (
        <div style={{
          display: 'inline-block',
          fontSize: '0.85rem',
          fontWeight: 700,
          color: ongoing ? '#16a34a' : 'var(--accent-bright)',
          background: ongoing ? 'rgba(34,197,94,0.1)' : 'var(--accent-subtle)',
          border: `1px solid ${ongoing ? 'rgba(34,197,94,0.3)' : 'rgba(0,119,182,0.2)'}`,
          borderRadius: '8px',
          padding: '5px 12px',
          width: 'fit-content',
        }}>
          {timeUntil}
        </div>
      )}

      {/* Description */}
      {e.description && (
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Details: </span>
          {e.description}
        </div>
      )}

      {/* Address + See map toggle */}
      {e.address && (
        <>
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap',
          }}>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Address: </span>
              {e.address}
            </div>
            <button
              onClick={() => setShowMap((v) => !v)}
              className="see-map-btn"
              aria-expanded={showMap}
            >
              {showMap
                ? <><IconChevronDown size={13} style={{ transform: 'rotate(180deg)' }} /> Hide Map</>
                : <><IconMap size={13} /> See Map</>
              }
            </button>
          </div>

          {/* Inline map */}
          {showMap && (
            <div style={{
              marginTop: '6px',
              borderRadius: '10px',
              overflow: 'hidden',
              border: '1px solid var(--border)',
            }}>
              <iframe
                title={`Map – ${e.address}`}
                width="100%"
                height="220"
                style={{ display: 'block', border: 'none' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(e.address)}&output=embed`}
              />
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px',
                  padding: '10px',
                  fontSize: '0.85rem', fontWeight: 600,
                  color: 'var(--accent-bright)',
                  background: 'var(--bg-secondary)',
                  borderTop: '1px solid var(--border)',
                  textDecoration: 'none',
                  transition: 'background .15s',
                }}
                onMouseEnter={(el) => (el.currentTarget.style.background = 'var(--accent-subtle)')}
                onMouseLeave={(el) => (el.currentTarget.style.background = 'var(--bg-secondary)')}
              >
                <IconExternalLink size={13} />
                Open in Google Maps
              </a>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export function LocationsClient({ events }: { events: VBCEvent[] }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    if (!q) return events
    return events.filter(
      (e) =>
        e.city.toLowerCase().includes(q) ||
        e.name.toLowerCase().includes(q) ||
        e.date.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.address.toLowerCase().includes(q)
    )
  }, [query, events])

  const cities = useMemo(
    () => [...new Set(filtered.map((e) => e.city).filter(Boolean))],
    [filtered]
  )

  return (
    <section className="section">
      <div className="container">

        <style>{`
          @keyframes pulse-dot {
            0%, 100% { opacity: 1; transform: scale(1); }
            50%       { opacity: 0.4; transform: scale(1.5); }
          }
          .ongoing-dot {
            width: 8px; height: 8px; border-radius: 50%;
            background: #22c55e;
            animation: pulse-dot 1.6s ease-in-out infinite;
            flex-shrink: 0;
            display: inline-block;
          }
          .city-card {
            background: var(--bg-card);
            border: 1px solid var(--border);
            border-radius: 16px;
            overflow: hidden;
            transition: box-shadow .2s, transform .15s;
          }
          .city-card:hover {
            box-shadow: 0 6px 24px rgba(0,119,182,0.1);
            transform: translateY(-2px);
          }
          .event-row {
            display: flex;
            flex-direction: column;
            gap: 8px;
            padding: 16px 20px;
            border-top: 1px solid var(--border);
          }
          .event-row-ongoing {
            background: rgba(34,197,94,0.04);
            border-left: 3px solid rgba(34,197,94,0.5);
            padding-left: 17px;
          }
          .see-map-btn {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 6px 14px;
            border-radius: 999px;
            border: 1px solid rgba(0,119,182,0.3);
            background: var(--accent-subtle);
            color: var(--accent-bright);
            font-size: 0.82rem;
            font-weight: 600;
            cursor: pointer;
            white-space: nowrap;
            flex-shrink: 0;
            transition: background .15s, border-color .15s;
          }
          .see-map-btn:hover {
            background: var(--accent-bright);
            color: white;
            border-color: var(--accent-bright);
          }
          .cities-grid {
            display: grid;
            gap: 20px;
            grid-template-columns: 1fr;
          }
          @media (min-width: 640px) {
            .cities-grid { grid-template-columns: repeat(2, 1fr); }
          }
          @media (min-width: 1024px) {
            .cities-grid { grid-template-columns: repeat(3, 1fr); }
          }
          .search-input:focus {
            border-color: var(--accent-bright) !important;
            outline: none;
          }
        `}</style>

        {/* Search */}
        <div style={{ position: 'relative', maxWidth: '480px', marginBottom: '40px' }}>
          <IconSearch
            size={16}
            style={{
              position: 'absolute', left: '14px', top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)', pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            className="search-input"
            placeholder="Search by city, event, address…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '11px 40px',
              borderRadius: '10px',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem',
              transition: 'border-color .2s',
            }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              style={{
                position: 'absolute', right: '12px', top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)', background: 'none',
                border: 'none', cursor: 'pointer', display: 'flex',
              }}
            >
              <IconX size={15} />
            </button>
          )}
        </div>

        {/* Empty state */}
        {cities.length === 0 && (
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {query ? `No events matching "${query}".` : 'No upcoming events — check back soon.'}
          </p>
        )}

        {/* City cards */}
        <div className="cities-grid">
          {cities.map((city) => {
            const cityEvents = filtered.filter(
              (e) => e.city.toLowerCase() === city.toLowerCase()
            )
            const hasOngoing = cityEvents.some((e) => isOngoing(e.date))

            return (
              <div key={city} className="city-card">
                {/* Card header */}
                <div style={{
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: hasOngoing
                    ? 'linear-gradient(to right, rgba(34,197,94,0.08), transparent)'
                    : 'var(--bg-secondary)',
                }}>
                  <h2 style={{
                    margin: 0, fontSize: '1.05rem', fontWeight: 700,
                    letterSpacing: '-0.01em', color: 'var(--text-primary)',
                  }}>
                    {city}
                  </h2>
                  <span style={{
                    fontSize: '0.78rem', fontWeight: 600,
                    color: 'var(--text-muted)',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: '999px',
                    padding: '3px 12px',
                  }}>
                    {cityEvents.length} event{cityEvents.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {cityEvents.map((e, i) => (
                  <EventRow key={i} e={e} />
                ))}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}