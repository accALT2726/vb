'use client'

import { ReactNode, useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import { IconChevronLeft, IconChevronRight, IconX, IconMaximize } from '@tabler/icons-react'

interface GalleryProps {
  images: string[]
  className?: string
  children?: ReactNode
  aspectRatio?: '16/9' | '4/3' | '1/1' | '3/2'
  showThumbnails?: boolean
  captions?: string[]
}

export function Gallery({
  images,
  className,
  children,
  aspectRatio = '16/9',
  showThumbnails = true,
  captions,
}: GalleryProps) {
  const [curImage, setCurImage] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const [dragStart, setDragStart] = useState<number | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const thumbsRef = useRef<HTMLDivElement>(null)
  const didDrag = useRef(false)

  if (!images?.length) return null

  const prev = useCallback(() =>
    setCurImage(i => (i - 1 + images.length) % images.length), [images.length])
  const next = useCallback(() =>
    setCurImage(i => (i + 1) % images.length), [images.length])
  const goTo = useCallback((i: number) => setCurImage(i), [])

  useEffect(() => {
    if (!lightbox) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') setLightbox(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (lightbox) return
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightbox, prev, next])

  const onDragStart = (x: number) => {
    setDragStart(x)
    setIsDragging(false)
    setDragOffset(0)
    didDrag.current = false
  }

  const onDragMove = (x: number) => {
    if (dragStart === null) return
    const diff = x - dragStart
    if (Math.abs(diff) > 4) {
      setIsDragging(true)
      didDrag.current = true
    }
    setDragOffset(diff)
  }

  const onDragEnd = (offset = dragOffset) => {
    if (didDrag.current) {
      if (offset < -50) next()
      else if (offset > 50) prev()
    }
    setDragStart(null)
    setIsDragging(false)
    setDragOffset(0)
  }

  const aspectClass: Record<string, string> = {
    '16/9': 'aspect-video',
    '4/3': 'aspect-[4/3]',
    '1/1': 'aspect-square',
    '3/2': 'aspect-[3/2]',
  }

  const GalleryCore = ({ isLightbox = false }: { isLightbox?: boolean }) => (
    <div
      className={`relative w-full overflow-hidden select-none ${
        isLightbox ? 'rounded-xl' : 'rounded-2xl'
      } group`}
      onMouseDown={e => onDragStart(e.clientX)}
      onMouseMove={e => onDragMove(e.clientX)}
      onMouseUp={e => onDragEnd(e.clientX - (dragStart ?? e.clientX))}
      onTouchStart={e => onDragStart(e.touches[0].clientX)}
      onTouchMove={e => onDragMove(e.touches[0].clientX)}
      onTouchEnd={() => onDragEnd()}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      <div className={`${isLightbox ? 'h-[70vh]' : aspectClass[aspectRatio]} w-full`}>
        <div
          style={{
            display: 'flex',
            width: `${images.length * 100}%`,
            height: '100%',
            transform: `translateX(calc(-${curImage * (100 / images.length)}% + ${isDragging ? dragOffset : 0}px))`,
            transition: isDragging ? 'none' : 'transform 380ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            willChange: 'transform',
          }}
        >
          {images.map((src, i) => (
            <div
              key={i}
              style={{ width: `${100 / images.length}%`, height: '100%', flexShrink: 0 }}
              className="relative"
            >
              <Image
                src={src}
                alt={captions?.[i] ?? `Photo ${i + 1}`}
                fill
                className="object-cover"
                sizes={isLightbox ? '95vw' : '896px'}
                priority={i === 0}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      <button
        onMouseDown={e => e.stopPropagation()}
        onClick={e => { e.stopPropagation(); prev() }}
        aria-label="Previous image"
        className="absolute top-1/2 left-3 -translate-y-1/2 z-20
          w-10 h-10 rounded-xl flex items-center justify-center
          bg-black/30 hover:bg-black/60
          border border-white/10 hover:border-white/30
          text-white backdrop-blur-sm
          opacity-0 group-hover:opacity-100
          transition-all duration-200 ease-out
          hover:scale-105 active:scale-95"
      >
        <IconChevronLeft size={20} stroke={2} />
      </button>

      <button
        onMouseDown={e => e.stopPropagation()}
        onClick={e => { e.stopPropagation(); next() }}
        aria-label="Next image"
        className="absolute top-1/2 right-3 -translate-y-1/2 z-20
          w-10 h-10 rounded-xl flex items-center justify-center
          bg-black/30 hover:bg-black/60
          border border-white/10 hover:border-white/30
          text-white backdrop-blur-sm
          opacity-0 group-hover:opacity-100
          transition-all duration-200 ease-out
          hover:scale-105 active:scale-95"
      >
        <IconChevronRight size={20} stroke={2} />
      </button>

      {!isLightbox && (
        <button
          onMouseDown={e => e.stopPropagation()}
          onClick={e => { e.stopPropagation(); setLightbox(true) }}
          aria-label="View fullscreen"
          className="absolute top-3 right-3 z-20
            w-9 h-9 rounded-lg flex items-center justify-center
            bg-black/30 hover:bg-black/60
            border border-white/10 hover:border-white/30
            text-white backdrop-blur-sm
            opacity-0 group-hover:opacity-100
            transition-all duration-200 ease-out
            hover:scale-105 active:scale-95"
        >
          <IconMaximize size={16} />
        </button>
      )}

      <div className="absolute bottom-3 inset-x-3 z-20 flex items-end justify-between gap-3 pointer-events-none">
        {captions?.[curImage] && (
          <p className="text-white/90 text-sm font-medium leading-snug drop-shadow max-w-[80%] line-clamp-2">
            {captions[curImage]}
          </p>
        )}
        <span className="ml-auto bg-black/50 backdrop-blur-sm text-white/90 text-xs font-semibold px-2.5 py-1 rounded-full border border-white/10 tabular-nums shrink-0">
          {curImage + 1} / {images.length}
        </span>
      </div>

      {children}
    </div>
  )

  return (
    <>
      <div className={`${className} w-full`}>
        <GalleryCore />

        {showThumbnails && images.length > 1 && (
          <div
            ref={thumbsRef}
            className="mt-2 flex items-center gap-1.5 overflow-x-auto scroll-smooth pb-1
              scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none]"
            role="tablist"
            aria-label="Image thumbnails"
          >
            {images.map((src, i) => {
              const dist = Math.abs(i - curImage)
              const scale = dist === 0 ? 1 : dist === 1 ? 0.81 : dist === 2 ? 0.67 : 0.58
              const opacity = dist === 0 ? 1 : dist === 1 ? 0.75 : dist === 2 ? 0.55 : 0.4
              return (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === curImage}
                  aria-label={captions?.[i] ?? `Go to photo ${i + 1}`}
                  onClick={() => goTo(i)}
                  style={{
                    width: 64,
                    height: 64,
                    flexShrink: 0,
                    opacity,
                    transition: 'opacity 300ms ease',
                    position: 'relative',
                  }}
                  className="focus-visible:outline-none hover:opacity-100"
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      transform: `scale(${scale})`,
                      transition: 'transform 300ms cubic-bezier(0.25,0.46,0.45,0.94)',
                      borderRadius: 8,
                      overflow: 'hidden',
                    }}
                  >
                    <Image
                      src={src}
                      alt={captions?.[i] ?? `Thumbnail ${i + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md
            flex flex-col items-center justify-center gap-4 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            onClick={() => setLightbox(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10
              w-10 h-10 rounded-xl flex items-center justify-center
              bg-white/10 hover:bg-white/20 border border-white/10
              text-white transition-all duration-150 hover:scale-105 active:scale-95"
          >
            <IconX size={20} />
          </button>

          <div
            className="w-full max-w-5xl"
            onClick={e => e.stopPropagation()}
          >
            <GalleryCore isLightbox />

            {images.length > 1 && (
              <div className="mt-3 flex items-center gap-1.5 overflow-x-auto justify-center">
                {images.map((src, i) => {
                  const dist = Math.abs(i - curImage)
                  const scale = dist === 0 ? 1 : dist === 1 ? 0.82 : dist === 2 ? 0.68 : 0.57
                  const opacity = dist === 0 ? 1 : dist === 1 ? 0.75 : dist === 2 ? 0.55 : 0.4
                  return (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Go to photo ${i + 1}`}
                      style={{
                        width: 56,
                        height: 56,
                        flexShrink: 0,
                        opacity,
                        transition: 'opacity 300ms ease',
                        position: 'relative',
                      }}
                      className="focus-visible:outline-none hover:opacity-100"
                    >
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          transform: `scale(${scale})`,
                          transition: 'transform 300ms cubic-bezier(0.25,0.46,0.45,0.94)',
                          borderRadius: 8,
                          overflow: 'hidden',
                        }}
                      >
                        <Image
                          src={src}
                          alt={`Thumbnail ${i + 1}`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}