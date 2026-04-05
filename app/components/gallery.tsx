'use client'

import { useState, useCallback, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'

const TOTAL_IMAGES = 35
const images = Array.from({ length: TOTAL_IMAGES }, (_, i) => `/${i + 1}.jpg`)

export function Gallery() {
  const autoplay = Autoplay({ delay: 3500, stopOnInteraction: true, stopOnMouseEnter: true })

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'center', skipSnaps: false, dragFree: false },
    [autoplay]
  )

  const [thumbRef, thumbApi] = useEmblaCarousel({
    containScroll: 'keepSnaps',
    dragFree: true,
    align: 'center',
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaApi) return
      emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  const onSelect = useCallback(() => {
    if (!emblaApi || !thumbApi) return
    const index = emblaApi.selectedScrollSnap()
    setSelectedIndex(index)
    thumbApi.scrollTo(index)
  }, [emblaApi, thumbApi])

  useEffect(() => {
    if (!emblaApi) return
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <section
      style={{
        background: 'var(--bg-primary)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '96px 0',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <span className="section-label">In Action</span>
          <h2 style={{ letterSpacing: '-0.02em' }}>
            Life at{' '}
            <span style={{ color: 'var(--accent-bright)' }}>Alliance VBC</span>
          </h2>
          <p style={{ maxWidth: '480px', marginTop: '12px', fontSize: '1.05rem' }}>
            A glimpse into our programs, games, and the athletes that make this club what it is.
          </p>
        </div>

        {/* Main carousel */}
        <div style={{ position: 'relative' }}>
          <div
            ref={emblaRef}
            style={{ overflow: 'hidden', borderRadius: '16px', border: '1px solid var(--border)' }}
          >
            <div style={{ display: 'flex' }}>
              {images.map((src, i) => (
                <div
                  key={src}
                  style={{
                    flex: '0 0 100%',
                    minWidth: 0,
                    position: 'relative',
                    aspectRatio: '16 / 9',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Alliance VBC photo ${i + 1}`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  {/* Bottom gradient */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '28%',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)',
                      pointerEvents: 'none',
                    }}
                  />
                  {/* Counter badge */}
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '18px',
                      left: '20px',
                      background: 'rgba(0,0,0,0.5)',
                      backdropFilter: 'blur(6px)',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '100px',
                      padding: '4px 12px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'white',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {i + 1} / {TOTAL_IMAGES}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prev arrow */}
          <button
            onClick={scrollPrev}
            aria-label="Previous photo"
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: 'white',
              fontSize: '22px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.18s ease, border-color 0.18s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--accent)'
              e.currentTarget.style.borderColor = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'
            }}
          >
            ‹
          </button>

          {/* Next arrow */}
          <button
            onClick={scrollNext}
            aria-label="Next photo"
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: 'white',
              fontSize: '22px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.18s ease, border-color 0.18s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--accent)'
              e.currentTarget.style.borderColor = 'var(--accent)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(0,0,0,0.5)'
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'
            }}
          >
            ›
          </button>
        </div>

        {/* Thumbnail carousel */}
        <div ref={thumbRef} style={{ overflow: 'hidden', marginTop: '16px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {images.map((src, i) => (
              <button
                key={src}
                onClick={() => onThumbClick(i)}
                aria-label={`Go to photo ${i + 1}`}
                style={{
                  flex: '0 0 80px',
                  height: '52px',
                  padding: 0,
                  border: i === selectedIndex
                    ? '2px solid var(--accent-bright)'
                    : '2px solid transparent',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  opacity: i === selectedIndex ? 1 : 0.45,
                  transition: 'opacity 0.2s ease, border-color 0.2s ease',
                  background: 'var(--bg-card)',
                  flexShrink: 0,
                }}
                onMouseEnter={e => {
                  if (i !== selectedIndex) e.currentTarget.style.opacity = '0.8'
                }}
                onMouseLeave={e => {
                  if (i !== selectedIndex) e.currentTarget.style.opacity = '0.45'
                }}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Dot strip */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginTop: '20px', flexWrap: 'wrap' }}>
          {scrollSnaps.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to photo ${i + 1}`}
              style={{
                width: i === selectedIndex ? '18px' : '5px',
                height: '5px',
                borderRadius: '100px',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: i === selectedIndex ? 'var(--accent-bright)' : 'var(--border-strong)',
                transition: 'width 0.25s ease, background 0.25s ease',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
