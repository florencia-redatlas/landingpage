'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { type Country } from '@/contexts/LanguageContext'
import { Lang } from '@/i18n'
import { useIsMobile } from '@/hooks/useIsMobile'

const NAVBAR_H        = 72
const NAVBAR_H_MOBILE = 56
const TOP_BAR         = 0

const COUNTRIES: { code: Country; flagUrl: string; label: string }[] = [
  { code: 'PR', flagUrl: 'https://flagcdn.com/pr.svg', label: 'Puerto Rico' },
  { code: 'CO', flagUrl: 'https://flagcdn.com/co.svg', label: 'Colombia' },
]

const LANGUAGES: { code: Lang; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
]

// `sectionId` is the scroll target; `matchIds` are every section that should
// light this tab up — Platform spans both the market-index and the parcel/map
// sections, so it stays active across the two.
const NAV_SECTION_IDS = [
  { key: 'platform'     as const, sectionId: 'features-section', matchIds: ['features-section', 'property-section'] },
  { key: 'reports'      as const, sectionId: 'reports-section',  matchIds: ['reports-section'] },
  { key: 'aiConnectors' as const, sectionId: 'ai-section',       matchIds: ['ai-section']      },
  { key: 'api'          as const, sectionId: 'api-section',      matchIds: ['api-section']     },
  { key: 'plans'        as const, sectionId: 'plans-section',    matchIds: ['plans-section']   },
]

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d31216" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? (
        <>
          <line x1="1" y1="1" x2="21" y2="15" />
          <line x1="21" y1="1" x2="1" y2="15" />
        </>
      ) : (
        <>
          <line x1="0" y1="1" x2="22" y2="1" />
          <line x1="0" y1="8" x2="22" y2="8" />
          <line x1="0" y1="15" x2="22" y2="15" />
        </>
      )}
    </svg>
  )
}

function UserIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export default function Navbar() {
  const { lang, country, t, setLang, setCountry } = useLanguage()
  const [activeId, setActiveId]   = useState<string | null>(null)
  const [heroVisible, setHeroVis] = useState(true)
  const [popupOpen, setPopup]     = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  // Close hamburger when switching to desktop
  useEffect(() => { if (!isMobile) setMenuOpen(false) }, [isMobile])

  // Hero gradient detection
  useEffect(() => {
    const check = () => {
      const heroEl = document.getElementById('hero-section')
      if (!heroEl) return
      const { top, bottom } = heroEl.getBoundingClientRect()
      setHeroVis(top < window.innerHeight * 0.5 && bottom > 0)
    }
    window.addEventListener('scroll', check, { passive: true })
    check()
    return () => window.removeEventListener('scroll', check)
  }, [])

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ALL_IDS = ['hero-section', ...NAV_SECTION_IDS.flatMap((n) => n.matchIds)]
    const sections = ALL_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'hero-section' ? null : entry.target.id)
          }
        })
      },
      { threshold: 0.5 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  // Snapping back from the footer overrides the IntersectionObserver, which can
  // lag on that jump. The controller reports which section it landed on rather
  // than us hardcoding one — the last section has changed as sections came and
  // went, and a stale id here silently leaves no tab active.
  useEffect(() => {
    const activate = (e: Event) => {
      const id = (e as CustomEvent<{ sectionId?: string }>).detail?.sectionId
      if (id) setActiveId(id)
    }
    const deactivate = () => setActiveId(null)
    window.addEventListener('app:snap-from-footer', activate)
    window.addEventListener('app:clear-active-tab', deactivate)
    return () => {
      window.removeEventListener('app:snap-from-footer', activate)
      window.removeEventListener('app:clear-active-tab', deactivate)
    }
  }, [])

  // Close desktop popup on outside click
  useEffect(() => {
    if (!popupOpen) return
    const handle = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) setPopup(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [popupOpen])

  const scrollTo = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setActiveId(sectionId === 'hero-section' ? null : sectionId)
  }

  const currentCountry = COUNTRIES.find((c) => c.code === country)!

  // ── Mobile layout ────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        <nav style={{
          position: 'fixed', top: TOP_BAR, left: 0, right: 0, zIndex: 200,
          height: NAVBAR_H_MOBILE, backgroundColor: '#ffffff',
          display: 'flex', alignItems: 'center',
          paddingLeft: 16, paddingRight: 16,
          justifyContent: 'space-between',
        }}>
          {/* Left: Hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#171717', display: 'flex', alignItems: 'center', lineHeight: 0 }}
          >
            <HamburgerIcon open={menuOpen} />
          </button>

          {/* Center: Logo */}
          <button
            onClick={() => document.getElementById('hero-section')?.scrollIntoView({ behavior: 'smooth' })}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/red-atlas-logo.png" alt="RED ATLAS" style={{ height: 22, display: 'block' }} />
          </button>

          {/* Right: User icon */}
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#171717', display: 'flex', alignItems: 'center', lineHeight: 0, marginLeft: 'auto' }}>
            <UserIcon />
          </button>

          {/* Gradient fade */}
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0, height: 60,
            background: 'linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)',
            pointerEvents: 'none',
            opacity: heroVisible ? 1 : 0,
            transition: 'opacity 0.35s ease',
          }} />
        </nav>

        {/* Mobile hamburger dropdown */}
        {menuOpen && (
          <div style={{
            position: 'fixed',
            top: TOP_BAR + NAVBAR_H_MOBILE,
            left: 0, right: 0,
            backgroundColor: '#ffffff',
            boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
            zIndex: 199,
            padding: '4px 16px 20px',
            borderTop: '1px solid #f0f0f0',
          }}>
            {/* Nav links */}
            {NAV_SECTION_IDS.map(({ key, sectionId, matchIds }) => {
              if (key === 'reports') {
                return (
                  <span
                    key={key}
                    aria-disabled="true"
                    style={{
                      display: 'block', width: '100%', textAlign: 'left',
                      fontFamily: 'var(--font-nunito-sans)',
                      fontWeight: 400, fontSize: 17,
                      color: '#bbbbbb',
                      padding: '14px 0',
                      borderBottom: '1px solid #f0f0f0',
                      cursor: 'not-allowed',
                    }}
                  >
                    {t.nav[key]}
                  </span>
                )
              }
              const isActive = activeId !== null && matchIds.includes(activeId)
              return (
                <button
                  key={key}
                  onClick={() => { scrollTo(sectionId); setMenuOpen(false) }}
                  style={{
                    display: 'block', width: '100%', textAlign: 'left',
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-nunito-sans)',
                    fontWeight: isActive ? 700 : 400, fontSize: 17,
                    color: isActive ? '#171717' : '#444444',
                    padding: '14px 0',
                    borderBottom: '1px solid #f0f0f0',
                  }}
                >
                  {t.nav[key]}
                </button>
              )
            })}

            {/* Country selection */}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              {COUNTRIES.map((c) => (
                <button
                  key={c.code}
                  onClick={() => setCountry(c.code)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '7px 12px',
                    border: `1.5px solid ${country === c.code ? '#171717' : '#e0e0e0'}`,
                    borderRadius: 6, background: country === c.code ? '#f5f5f5' : 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-nunito-sans)',
                    fontWeight: country === c.code ? 700 : 400,
                    fontSize: 13, color: '#171717',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.flagUrl} alt={c.code} style={{ width: 20, height: 14, objectFit: 'cover', borderRadius: 2 }} />
                  {c.label}
                </button>
              ))}
            </div>

            {/* Language selection */}
            <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  style={{
                    padding: '7px 14px',
                    border: `1.5px solid ${lang === l.code ? '#171717' : '#e0e0e0'}`,
                    borderRadius: 6, background: lang === l.code ? '#f5f5f5' : 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-nunito-sans)',
                    fontWeight: lang === l.code ? 700 : 400,
                    fontSize: 13, color: '#171717',
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Sign Up */}
            <button style={{
              display: 'block', width: '100%',
              fontFamily: 'var(--font-nunito-sans)', fontWeight: 600,
              fontSize: 15, color: '#ffffff',
              backgroundColor: '#444444', borderRadius: 3,
              padding: '12px 18px', marginTop: 16,
              border: 'none', cursor: 'pointer',
            }}>
              {t.nav.signUp}
            </button>
          </div>
        )}
      </>
    )
  }

  // ── Desktop layout ────────────────────────────────────────────────────────────
  return (
    <nav
      style={{
        position: 'fixed', top: TOP_BAR, left: 0, right: 0, zIndex: 200,
        height: `${NAVBAR_H}px`, backgroundColor: '#ffffff',
        display: 'flex', alignItems: 'center',
        paddingLeft: '2.222vw', paddingRight: '2.222vw',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => document.getElementById('hero-section')?.scrollIntoView({ behavior: 'smooth' })}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, flexShrink: 0, display: 'block' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/red-atlas-logo.png" alt="RED ATLAS" style={{ height: '28px', display: 'block' }} />
      </button>

      {/* Nav links — centered */}
      <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '24px' }}>
        {NAV_SECTION_IDS.map(({ key, sectionId, matchIds }) => {
          if (key === 'reports') {
            return (
              <span
                key={key}
                aria-disabled="true"
                style={{
                  fontFamily: 'var(--font-nunito-sans)',
                  fontWeight: 400, fontSize: '16px',
                  color: '#bbbbbb',
                  padding: '0 0 4px', whiteSpace: 'nowrap',
                  position: 'relative',
                  cursor: 'not-allowed',
                }}
              >
                {t.nav[key]}
              </span>
            )
          }
          const isActive = activeId !== null && matchIds.includes(activeId)
          return (
            <button
              key={key}
              onClick={() => scrollTo(sectionId)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-nunito-sans)',
                fontWeight: isActive ? 700 : 400, fontSize: '16px',
                color: isActive ? '#171717' : '#666666',
                padding: '0 0 4px', whiteSpace: 'nowrap',
                transition: 'color 0.2s', position: 'relative',
              }}
              onMouseEnter={(e) => { if (!isActive) (e.currentTarget as HTMLButtonElement).style.color = '#d31216' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = isActive ? '#171717' : '#666666' }}
            >
              {t.nav[key]}
              <span style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: '3px', backgroundColor: '#d31216', borderRadius: '5px',
                opacity: isActive ? 1 : 0,
                transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                transition: 'opacity 0.2s, transform 0.2s',
                transformOrigin: 'left',
              }} />
            </button>
          )
        })}
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Language / Country selector */}
      <div ref={popupRef} style={{ position: 'relative', marginRight: '24px' }}>
        <button
          onClick={() => setPopup((o) => !o)}
          style={{
            display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
            gap: '8px', background: 'none', border: 'none', cursor: 'pointer',
            padding: '8px 10px', height: '48px',
            borderRadius: '3px', transition: 'background-color 0.15s',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)' }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={currentCountry.flagUrl} alt={currentCountry.code} style={{ width: 22, height: 15, objectFit: 'cover', borderRadius: 2, display: 'block', flexShrink: 0 }} />
          <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 600, fontSize: '12px', color: '#171717', lineHeight: 1.4, letterSpacing: '0.02em' }}>
            {lang.toUpperCase()}
          </span>
        </button>

        {popupOpen && (
          <div style={{
            position: 'absolute', top: 'calc(100% + 8px)', right: 0,
            backgroundColor: '#ffffff',
            boxShadow: '0 0 4px rgba(0,0,0,0.15)',
            borderRadius: '10px', padding: '8px', width: '196px', zIndex: 300,
          }}>
            {COUNTRIES.map((c) => {
              const sel = country === c.code
              return (
                <button
                  key={c.code}
                  onClick={() => { setCountry(c.code); setPopup(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    width: '100%', padding: '9px 10px',
                    background: sel ? '#f3f3f3' : 'none',
                    border: 'none', borderRadius: '6px', cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={(e) => { if (!sel) e.currentTarget.style.background = '#f9f9f9' }}
                  onMouseLeave={(e) => { if (!sel) e.currentTarget.style.background = 'none' }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.flagUrl} alt={c.label} style={{ width: 24, height: 16, objectFit: 'cover', borderRadius: 2, display: 'block', flexShrink: 0 }} />
                  <span style={{ flex: 1, fontFamily: 'var(--font-nunito-sans)', fontWeight: sel ? 600 : 400, fontSize: '14px', color: '#171717', textAlign: 'left' }}>
                    {c.label}
                  </span>
                  {sel && <CheckIcon />}
                </button>
              )
            })}

            <div style={{ height: '1px', backgroundColor: '#eeeeee', margin: '6px 2px' }} />

            {LANGUAGES.map((l) => {
              const sel = lang === l.code
              return (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setPopup(false) }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    width: '100%', padding: '9px 10px',
                    background: sel ? '#f3f3f3' : 'none',
                    border: 'none', borderRadius: '6px', cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={(e) => { if (!sel) e.currentTarget.style.background = '#f9f9f9' }}
                  onMouseLeave={(e) => { if (!sel) e.currentTarget.style.background = 'none' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '24px', height: '24px', color: '#666666', flexShrink: 0 }}>
                    <GlobeIcon />
                  </span>
                  <span style={{ flex: 1, fontFamily: 'var(--font-nunito-sans)', fontWeight: sel ? 600 : 400, fontSize: '14px', color: '#171717', textAlign: 'left' }}>
                    {l.label}
                  </span>
                  {sel && <CheckIcon />}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Gradient fade below navbar */}
      <div style={{
        position: 'absolute', top: '100%', left: 0, right: 0, height: '80px',
        background: 'linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0) 100%)',
        pointerEvents: 'none',
        opacity: heroVisible ? 1 : 0,
        transition: 'opacity 0.35s ease',
      }} />

      {/* Sign Up */}
      <button
        style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 600,
          fontSize: '14px', color: '#ffffff',
          backgroundColor: '#444444', borderRadius: '3px',
          padding: '0 18px', height: '36px',
          border: 'none', cursor: 'pointer', flexShrink: 0,
          transition: 'background-color 0.2s ease', whiteSpace: 'nowrap',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#171717')}
        onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#444444')}
      >
        {t.nav.signUp}
      </button>
    </nav>
  )
}
