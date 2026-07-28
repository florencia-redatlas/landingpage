'use client'

import { useRef } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useScrollParallax } from '@/hooks/useScrollParallax'
import { useIsMobile } from '@/hooks/useIsMobile'

const FEATURE_IMAGES = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=360&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=360&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=360&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=360&h=220&fit=crop&auto=format',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=360&h=220&fit=crop&auto=format',
  '/permits.jpg',
]

export default function FeaturesSection() {
  const { t } = useLanguage()
  const f = t.features
  const isMobile = useIsMobile()
  const internalRef = useRef<HTMLElement>(null)
  const { sectionRef, phase } = useScrollParallax(internalRef)

  const isVisible = phase === 'visible'

  const slideUp = (delay: number, opacity = 1) => ({
    opacity: isVisible ? opacity : 0,
    transform: isVisible ? 'none' : 'translateY(28px)',
    transition: `opacity 0.32s ease ${delay}s, transform 0.32s ease ${delay}s`,
  })

  const rows = [
    ...f.cards.map((c, i) => ({ ...c, isComing: false, imgIdx: i })),
    { ...f.comingCards[1], badge: undefined as string | undefined, isComing: false, imgIdx: 5 },
  ]

  // ── Mobile layout ─────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section
        ref={sectionRef}
        id="features-section"
        style={{
          backgroundColor: '#ffffff',
          padding: '56px 16px 40px',
          boxSizing: 'border-box',
        }}
      >
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 28, ...slideUp(0) }}>
          <h2 style={{
            fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: 26,
            color: '#171717', margin: '0 0 6px', lineHeight: 1.2,
          }}>
            {f.heading}
          </h2>
          <p style={{
            fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 15,
            color: '#555555', margin: 0, lineHeight: 1.5,
          }}>
            {f.subheading}
          </p>
        </div>

        {/* Feature rows — full width, stacked */}
        <div>
          {rows.map((row, i) => (
            <div key={i}>
              {i > 0 && <div style={{ height: 1, backgroundColor: '#e8e8e8' }} />}
              <div style={{
                display: 'flex', gap: 14, padding: '18px 0',
                alignItems: 'flex-start',
                ...slideUp(0.08 + i * 0.07, row.isComing ? 0.5 : 1),
              }}>
                {/* Image */}
                <div style={{
                  width: 96, height: 68, flexShrink: 0,
                  borderRadius: 7, overflow: 'hidden',
                }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={FEATURE_IMAGES[row.imgIdx]}
                    alt={row.title}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                      filter: row.isComing ? 'grayscale(50%)' : 'none',
                    }}
                  />
                </div>

                {/* Text */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 5 }}>
                    <span style={{
                      fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: 15,
                      color: row.isComing ? '#999999' : '#171717', lineHeight: 1.3,
                    }}>
                      {row.title}
                    </span>
                    {row.badge && (
                      <span style={{
                        fontFamily: 'var(--font-nunito-sans)', fontSize: 10, fontWeight: 600,
                        color: '#d31216', backgroundColor: '#fef2f2',
                        borderRadius: 20, padding: '2px 7px',
                      }}>
                        {row.badge}
                      </span>
                    )}
                    {row.isComing && (
                      <span style={{
                        fontFamily: 'var(--font-nunito-sans)', fontSize: 10, fontWeight: 600,
                        color: '#aaaaaa', backgroundColor: '#f0f0f0',
                        borderRadius: 20, padding: '2px 7px',
                      }}>
                        {f.comingSoon}
                      </span>
                    )}
                  </div>
                  <p style={{
                    fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 13,
                    color: row.isComing ? '#bbbbbb' : '#555555',
                    margin: '0 0 10px', lineHeight: 1.55,
                  }}>
                    {row.description}
                  </p>
                  {!row.isComing && row.cta && (
                    <a
                      href="#"
                      style={{
                        fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: 13,
                        color: '#171717', textDecoration: 'none',
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#d31216' }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#171717' }}
                      onClick={(e) => e.preventDefault()}
                    >
                      {row.cta}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }

  // ── Desktop layout ─────────────────────────────────────────────────────────────
  const pairs = Array.from({ length: Math.ceil(rows.length / 2) }, (_, i) =>
    rows.slice(i * 2, i * 2 + 2)
  )

  return (
    <section
      ref={sectionRef}
      id="features-section"
      style={{
        height: '100vh',
        backgroundColor: '#ffffff',
        padding: '72px 2.222vw 48px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '32px',
        overflow: 'hidden',
      }}
    >
      {/* Heading */}
      <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto', ...slideUp(0) }}>
        <h2 style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: '32px',
          color: '#171717', margin: '0 0 4px', lineHeight: 1.2,
        }}>
          {f.heading}
        </h2>
        <p style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '16px',
          color: '#555555', margin: 0, lineHeight: 1.5,
        }}>
          {f.subheading}
        </p>
      </div>

      {/* Feature pairs */}
      <div style={{ width: '100%' }}>
        {pairs.map((pair, pairIdx) => (
          <div key={pairIdx}>
            {pairIdx > 0 && <div style={{ height: '1px', backgroundColor: '#e8e8e8' }} />}
            <div style={{ display: 'flex' }}>
              {pair.map((row, colIdx) => {
                const itemIdx = pairIdx * 2 + colIdx
                return (
                  <div
                    key={colIdx}
                    style={{
                      flex: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '20px',
                      padding: '28px 0',
                      paddingRight: colIdx === 0 ? '48px' : '0',
                      paddingLeft: colIdx === 1 ? '48px' : '0',
                      ...slideUp(0.12 + itemIdx * 0.1, row.isComing ? 0.5 : 1),
                    }}
                  >
                    {/* Image */}
                    <div style={{ width: '180px', height: '120px', flexShrink: 0, borderRadius: '9px', overflow: 'hidden' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={FEATURE_IMAGES[row.imgIdx]}
                        alt={row.title}
                        style={{
                          width: '100%', height: '100%', objectFit: 'cover', display: 'block',
                          filter: row.isComing ? 'grayscale(50%)' : 'none',
                        }}
                      />
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0', minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                        <span style={{
                          fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: '17px',
                          color: row.isComing ? '#999999' : '#171717', lineHeight: 1.3,
                        }}>
                          {row.title}
                        </span>
                        {row.badge && (
                          <span style={{
                            fontFamily: 'var(--font-nunito-sans)', fontSize: '11px', fontWeight: 600,
                            color: '#d31216', backgroundColor: '#fef2f2',
                            borderRadius: '20px', padding: '2px 8px',
                          }}>
                            {row.badge}
                          </span>
                        )}
                        {row.isComing && (
                          <span style={{
                            fontFamily: 'var(--font-nunito-sans)', fontSize: '11px', fontWeight: 600,
                            color: '#aaaaaa', backgroundColor: '#f0f0f0',
                            borderRadius: '20px', padding: '2px 8px',
                          }}>
                            {f.comingSoon}
                          </span>
                        )}
                      </div>

                      <p style={{
                        fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '15px',
                        color: row.isComing ? '#bbbbbb' : '#555555',
                        margin: '0 0 24px', lineHeight: 1.65,
                      }}>
                        {row.description}
                      </p>

                      {!row.isComing && row.cta && (
                        <a
                          href="#"
                          style={{
                            fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: '14px',
                            color: '#171717', textDecoration: 'none',
                            display: 'inline-flex', alignItems: 'center', gap: '5px',
                            width: 'fit-content', transition: 'color 0.2s',
                          }}
                          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#d31216' }}
                          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#171717' }}
                          onClick={(e) => e.preventDefault()}
                        >
                          {row.cta}
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
