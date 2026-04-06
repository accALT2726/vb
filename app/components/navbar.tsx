'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { IconSun, IconMoon, IconMenu2, IconX } from '@tabler/icons-react'
import { useTheme } from './theme-provider'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Programs', href: '/programs' },
  { label: 'Events', href: '/events' },
  { label: 'Contact', href: '/contact' },
]

interface NavbarProps {
  page?: string
  className?: string
}

export function Navbar({ page = 'Home', className }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const { theme, toggle } = useTheme()
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Open: mount first, then trigger animation on next frame
  // Close: trigger exit animation, then unmount after transition ends
  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setMenuOpen(true)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setMenuVisible(true))
    })
  }

  const closeMenu = () => {
    setMenuVisible(false)
    closeTimer.current = setTimeout(() => setMenuOpen(false), 320)
  }

  const toggleMenu = () => {
    if (menuOpen) closeMenu()
    else openMenu()
  }

  const scrolledBg = theme === 'dark'
    ? 'rgba(10, 10, 15, 0.75)'
    : 'rgba(255, 255, 255, 0.82)'

  const scrolledBorder = theme === 'dark'
    ? '1px solid rgba(255,255,255,0.08)'
    : '1px solid rgba(0,0,0,0.08)'

  const scrolledShadow = theme === 'dark'
    ? 'inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.3)'
    : '0 4px 24px rgba(0,0,0,0.08)'

  return (
    <>
      <style>{`
        .nav-desktop { display: flex; }
        .nav-hamburger { display: none; }

        @media (max-width: 768px) {
          .nav-desktop { display: none; }
          .nav-hamburger {
            display: flex;
            align-items: center;
            justify-content: center;
          }
        }

        .nav-hamburger {
          background: transparent;
          border: 1px solid rgba(128,128,128,0.2);
          border-radius: 8px;
          padding: 8px;
          cursor: pointer;
          color: var(--text-primary);
          min-width: 44px;
          min-height: 44px;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
          position: relative;
          z-index: 9999;
          transition: background 0.18s ease, border-color 0.18s ease;
        }

        .nav-hamburger:active {
          background: rgba(0,180,216,0.12);
          border-color: rgba(0,180,216,0.3);
        }

        /* ── Slide-down mobile menu ── */
        .nav-mobile-menu {
          border-top: 1px solid rgba(128,128,128,0.12);
          overflow: hidden;
          transform-origin: top center;
          transition:
            opacity 0.28s cubic-bezier(0.4, 0, 0.2, 1),
            transform 0.32s cubic-bezier(0.4, 0, 0.2, 1);
          /* Start state (exiting) */
          opacity: 0;
          transform: translateY(-10px) scaleY(0.95);
        }

        .nav-mobile-menu.entering {
          opacity: 1;
          transform: translateY(0) scaleY(1);
        }

        /* ── Staggered nav links ── */
        .nav-mobile-menu .mobile-link {
          display: block;
          padding: 13px 24px;
          border-bottom: 1px solid rgba(128,128,128,0.08);
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
          letter-spacing: -0.01em;
          opacity: 0;
          transform: translateX(-8px);
          transition:
            color 0.15s ease,
            background 0.15s ease,
            opacity 0.25s ease,
            transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-mobile-menu.entering .mobile-link { opacity: 1; transform: translateX(0); }

        .nav-mobile-menu .mobile-link:nth-child(1) { transition-delay: 0.06s; }
        .nav-mobile-menu .mobile-link:nth-child(2) { transition-delay: 0.10s; }
        .nav-mobile-menu .mobile-link:nth-child(3) { transition-delay: 0.14s; }
        .nav-mobile-menu .mobile-link:nth-child(4) { transition-delay: 0.18s; }

        .nav-mobile-menu .mobile-link:active {
          background: rgba(0,180,216,0.08);
        }

        /* ── Bottom CTA row ── */
        .nav-mobile-bottom {
          padding: 16px 24px 28px;
          display: flex;
          gap: 12px;
          opacity: 0;
          transform: translateY(6px);
          transition:
            opacity 0.25s ease 0.22s,
            transform 0.28s cubic-bezier(0.4, 0, 0.2, 1) 0.22s;
        }

        .nav-mobile-menu.entering .nav-mobile-bottom {
          opacity: 1;
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .mission-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .contact-grid h2 { font-size: 1.4rem !important; margin-bottom: 20px !important; }
        }
      `}</style>

      <header
        className={className}
        style={{
          position: 'relative', top: 0, left: 0, right: 0,
          zIndex: 9998,
          isolation: 'isolate',
          transition: 'all 0.3s ease',
          background: scrolled ? scrolledBg : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(1.6)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(1.6)' : 'none',
          borderBottom: scrolled ? scrolledBorder : '1px solid transparent',
          boxShadow: scrolled ? scrolledShadow : 'none',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src="/logo.png" alt="Alliance VBC" style={{ height: '50px', width: 'auto', display: 'block' }} />
            <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
              Alliance <span style={{ color: 'var(--accent-bright)', fontWeight: 600 }}>VBC</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="nav-desktop" style={{ alignItems: 'center', gap: '4px' }}>
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  padding: '8px 16px', borderRadius: '8px', textDecoration: 'none',
                  fontSize: '0.88rem', fontWeight: 600, letterSpacing: '0.01em',
                  color: page === link.label ? 'var(--accent-bright)' : 'var(--text-secondary)',
                  background: page === link.label ? 'rgba(0,180,216,0.12)' : 'transparent',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  if (page !== link.label) {
                    e.currentTarget.style.color = 'var(--text-primary)'
                    e.currentTarget.style.background = theme === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (page !== link.label) {
                    e.currentTarget.style.color = 'var(--text-secondary)'
                    e.currentTarget.style.background = 'transparent'
                  }
                }}
              >
                {link.label}
              </Link>
            ))}

            <div style={{ width: '1px', height: '20px', background: 'rgba(128,128,128,0.2)', margin: '0 8px' }} />

            <button
              onPointerDown={(e) => { e.preventDefault(); toggle(); }}
              aria-label="Toggle theme"
              style={{
                width: '38px', height: '38px', borderRadius: '8px',
                border: '1px solid rgba(128,128,128,0.2)',
                background: 'transparent', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--text-secondary)', transition: 'all 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0,180,216,0.12)'
                e.currentTarget.style.borderColor = 'rgba(0,180,216,0.3)'
                e.currentTarget.style.color = 'var(--accent-bright)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(128,128,128,0.2)'
                e.currentTarget.style.color = 'var(--text-secondary)'
              }}
            >
              {theme === 'dark' ? <IconSun size={17} /> : <IconMoon size={17} />}
            </button>

            <Link
              href="https://docs.google.com/forms/d/e/1FAIpQLSeKx2x0FdMowfttSM3x_7N-akjFcKjWoyRl8mf-k5qap6jIVg/viewform"
              target="_blank"
              className="btn-primary"
              style={{ marginLeft: '8px', padding: '10px 20px', fontSize: '0.85rem' }}
            >
              Register Now
            </Link>
          </nav>

          {/* Mobile hamburger — icon rotates on open */}
          <button
            onPointerDown={(e) => { e.preventDefault(); toggleMenu(); }}
            className="nav-hamburger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.22s ease, opacity 0.18s ease',
              transform: menuVisible ? 'rotate(90deg)' : 'rotate(0deg)',
            }}>
              {menuOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
            </span>
          </button>
        </div>

        {/* Mobile menu — CSS-driven slide + fade + stagger */}
        {menuOpen && (
          <div
            className={`nav-mobile-menu ${menuVisible ? 'entering' : ''}`}
            style={{
              background: theme === 'dark' ? 'rgba(10,10,15,0.97)' : 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
            }}
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="mobile-link"
                onClick={() => closeMenu()}
                style={{
                  color: page === link.label ? 'var(--accent-bright)' : 'var(--text-primary)',
                }}
              >
                {link.label}
              </Link>
            ))}

            <div className="nav-mobile-bottom">
              <Link
                href="https://docs.google.com/forms/d/e/1FAIpQLSeKx2x0FdMowfttSM3x_7N-akjFcKjWoyRl8mf-k5qap6jIVg/viewform"
                target="_blank"
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => closeMenu()}
              >
                Register Now
              </Link>
              <button
                onPointerDown={(e) => { e.preventDefault(); toggle(); }}
                className="btn-outline"
                style={{ padding: '10px 16px', display: 'flex', alignItems: 'center' }}
              >
                {theme === 'dark' ? <IconSun size={17} /> : <IconMoon size={17} />}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}