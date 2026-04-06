'use client'
import Image from 'next/image'

export function PhotoDump() {
  return (
    <div className="hidden md:flex items-center  relative" style={{
      width: '100%',
      height: '100vh',
      maxHeight: '100vh',
      overflow: 'hidden',
    }}>
      <Image
        src="/6.jpg"
        alt=""
        className="rounded-[5px] object-cover"
        width={700}
        height={700}
        sizes="(max-width: 768px) 0vw, (max-width: 1024px) 40vw, (max-width: 1280px) 45vw, 50vw"
        style={{
          width: 'clamp(300px, 40vw, 700px)',
          height: 'clamp(300px, 40vw, 700px)',
        }}
        priority
      />
    </div>
  )
}