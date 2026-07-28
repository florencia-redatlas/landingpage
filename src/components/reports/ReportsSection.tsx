'use client'

import { useRef, useState, useEffect } from 'react'
import { useScrollParallax, parallaxLayerStyle, type ScrollPhase } from '@/hooks/useScrollParallax'
import { useIsMobile } from '@/hooks/useIsMobile'

const MARKETS = [
  { city: 'San Juan',     country: 'PR', index: 142.7, yoy: 6.2, path: 'M0,20 C12,18 24,14 36,9 C48,4 60,6 72,3 C74,2 77,1 80,1' },
  { city: 'Bogotá',       country: 'CO', index: 128.3, yoy: 3.8, path: 'M0,22 C12,20 24,18 36,15 C48,12 60,9 72,6 C74,5 77,4 80,3' },
  { city: 'Buenos Aires', country: 'AR', index: 96.5,  yoy: 0.8, path: 'M0,14 C12,15 24,13 36,14 C48,15 60,13 72,12 C74,12 77,11 80,12' },
  { city: 'Madrid',       country: 'ES', index: 151.2, yoy: 4.1, path: 'M0,22 C12,18 24,15 36,11 C48,7 60,6 72,3 C74,2 77,1 80,1' },
]

const STATS = [
  { target: 4,   format: (v: number) => String(Math.floor(v)),    label: 'Countries'  },
  { target: 1.4, format: (v: number) => `+${v.toFixed(1)}M`,     label: 'Parcels'    },
  { target: 10,  format: (v: number) => `${Math.floor(v)}Y`,     label: 'Of History' },
]

const COL_HEADERS = ['Market', 'Index', 'Trend', 'Yoy']

// How long this section scales up before the (instant, hidden) jump to the next
// one. PropertySection's arrival zoom picks up from here.
const ZOOM_OUT_MS = 520

export default function ReportsSection() {
  const isMobile = useIsMobile()
  const internalRef = useRef<HTMLElement>(null)
  const { sectionRef, phase } = useScrollParallax(internalRef)
  const isVisible = phase === 'visible'

  const [statsVisible, setStatsVisible] = useState(false)
  const [cardActive, setCardActive] = useState(false)
  const [counts, setCounts] = useState([0, 0, 0])
  const [zooming, setZooming] = useState(false)
  const rafRef = useRef<number>(0)
  const cardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Fires the auto-advance only once per page load, so scrolling back up here
  // doesn't trap the user in a section that keeps pushing them forward.
  const hasAdvancedRef = useRef(false)

  useEffect(() => {
    if (phase === 'visible') {
      setStatsVisible(true)
      const targets = STATS.map(s => s.target)
      const duration = 750
      let startTime = 0
      const tick = (now: number) => {
        if (!startTime) startTime = now
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCounts(targets.map(t => eased * t))
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick)
        } else {
          setCounts(targets)
          cardTimerRef.current = setTimeout(() => setCardActive(true), 300)
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    } else if (phase === 'below') {
      setStatsVisible(false)
      setCardActive(false)
      setCounts([0, 0, 0])
      if (cardTimerRef.current) clearTimeout(cardTimerRef.current)
      cancelAnimationFrame(rafRef.current)
    }
    return () => {
      if (cardTimerRef.current) clearTimeout(cardTimerRef.current)
      cancelAnimationFrame(rafRef.current)
    }
  }, [phase])

  // ── Auto-advance: 2s after the index card lands, zoom through into the next
  // section ("Every parcel, fully resolved"). Desktop only — mobile is a plain
  // scrolling document with no snap behaviour.
  //
  // The jump is deliberately INSTANT, hidden behind the peak of the zoom: a
  // smooth scroll here just reads as "the page scrolled down" and the zoom goes
  // unnoticed. PropertySection listens for the event below and scales in from
  // oversized, so the two halves join into one continuous zoom.
  useEffect(() => {
    if (isMobile || !cardActive || phase !== 'visible' || hasAdvancedRef.current) return
    const zoomTimer = setTimeout(() => {
      hasAdvancedRef.current = true
      setZooming(true)
      setTimeout(() => {
        window.dispatchEvent(new CustomEvent('app:zoom-into-property'))
        document.getElementById('property-section')?.scrollIntoView({ behavior: 'instant' })
      }, ZOOM_OUT_MS)
    }, 2000)
    return () => clearTimeout(zoomTimer)
  }, [cardActive, phase, isMobile])

  // Never leave the section stuck mid-zoom once it's out of view
  useEffect(() => {
    if (phase !== 'visible') setZooming(false)
  }, [phase])

  const fadeIn = (delay: number) => parallaxLayerStyle(phase, 28, 16, delay)

  // ── Mobile ──────────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section
        id="features-section"
        ref={sectionRef as React.RefObject<HTMLElement>}
        style={{ backgroundColor: '#ffffff', padding: '56px 16px 48px', boxSizing: 'border-box' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ ...fadeIn(0), display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 800, fontSize: 28, color: '#171717', margin: 0, lineHeight: 1.2,
            }}>
              Every market,<br />one standard.
            </h2>
            <p style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 400, fontSize: 14, color: '#555555', margin: 0, lineHeight: 1.6,
            }}>
              Pricing, velocity, and inventory indices computed the same way in every geography we cover — comparable across markets, delivered through one schema.
            </p>
            <div style={{ display: 'flex', gap: 24, marginTop: 4 }}>
              {STATS.map(s => (
                <div key={s.label}>
                  <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: 26, color: '#d31216', lineHeight: 1 }}>{s.format(s.target)}</div>
                  <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 14, color: '#171717', marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ ...fadeIn(0.1) }}>
            <IndexCard isVisible={isVisible} />
          </div>
        </div>
      </section>
    )
  }

  // ── Desktop ──────────────────────────────────────────────────────────────────
  return (
    <section
      id="features-section"
      ref={sectionRef as React.RefObject<HTMLElement>}
      style={{
        height: '100vh',
        backgroundColor: '#ffffff',
        padding: '72px 6vw 48px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 36,
        overflow: 'hidden',
      }}
    >
      {/* Zoom wrapper — the whole composition scales up on the hand-off to the
          next section. Kept off the <section> itself so the scroll-snap
          controller keeps measuring an untransformed element. */}
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 36, width: '100%',
        // Accelerating scale reads as "flying into" the next section. The fade
        // is weighted late (ease-in) so the growth stays visible instead of the
        // content vanishing before the zoom registers.
        transform: zooming ? 'scale(2.1)' : 'scale(1)',
        opacity: zooming ? 0 : 1,
        transition: zooming
          ? `transform ${ZOOM_OUT_MS}ms cubic-bezier(0.55, 0, 0.95, 0.45), opacity ${ZOOM_OUT_MS}ms cubic-bezier(0.7, 0, 1, 0.5)`
          : 'none',
      }}>
      {/* Text + stats — centered */}
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <h2 style={{
          ...fadeIn(0),
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 800, fontSize: 'clamp(28px, 3vw, 44px)',
          color: '#171717', margin: 0, lineHeight: 1.15,
        }}>
          Every market, one standard.
        </h2>

        <p style={{
          ...fadeIn(0.08),
          fontFamily: 'var(--font-nunito-sans)',
          fontWeight: 400, fontSize: 15, color: '#555555',
          margin: 0, lineHeight: 1.6,
        }}>
          Pricing, velocity, and inventory indices computed the same way in every geography we cover —<br />comparable across markets, delivered through one schema.
        </p>

        <div style={{
          display: 'flex', flexDirection: 'row', gap: 40, marginTop: 8,
          opacity: statsVisible ? 1 : 0,
          transition: statsVisible ? 'opacity 0.35s ease' : 'none',
        }}>
          {STATS.map((s, i) => (
            <div key={s.label}>
              <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: 32, color: '#d31216', lineHeight: 1 }}>
                {s.format(counts[i])}
              </div>
              <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 15, color: '#171717', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Index card */}
      <div style={{
        width: '100%', maxWidth: 782, padding: '0 24px', boxSizing: 'border-box',
        transform: cardActive ? 'translateY(0)' : 'translateY(240px)',
        opacity: cardActive ? 1 : 0,
        transition: cardActive
          ? 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease'
          : 'none',
      }}>
        <IndexCard isVisible={cardActive} />
      </div>
      </div>
    </section>
  )
}

function IndexCard({ isVisible }: { isVisible: boolean }) {
  return (
    <div style={{
      border: '1px solid #e8e8e8',
      borderRadius: 10,
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      backgroundColor: '#ffffff',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
    }}>
      {/* Header */}
      <div style={{
        padding: '24px 24px 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: 20, color: '#171717' }}>
            Atlas market index
          </div>
          <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 14, color: '#767676', marginTop: 2 }}>
            Residential · standardized across markets
          </div>
        </div>
        <span style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 14,
          color: '#767676', backgroundColor: '#F5F5F5',
          borderRadius: 3,
          border: '0.5px solid rgba(118,118,118,0.4)',
          padding: '4px 8px', whiteSpace: 'nowrap', flexShrink: 0,
        }}>Trailing 12 mo</span>
      </div>

      {/* Table */}
      <div style={{ padding: '0 24px' }}>
        {/* Column headers */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 96px 96px 96px',
          height: 60,
          alignItems: 'center',
          backgroundColor: '#f9f9f9',
        }}>
          {COL_HEADERS.map((h, idx) => (
            <span key={h} style={{
              fontFamily: 'var(--font-nunito-sans)', fontWeight: 600,
              fontSize: 14, color: '#666',
              textAlign: idx === 0 ? 'left' : 'center',
              paddingLeft: idx === 0 ? 18 : 0,
            }}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {MARKETS.map((m, i) => {
          const rowDelay = 0.3 + i * 0.13
          const trendColor = m.yoy >= 1 ? '#16a34a' : '#727272'
          return (
            <div key={m.city} style={{
              display: 'grid', gridTemplateColumns: '1fr 96px 96px 96px',
              height: 60,
              alignItems: 'center',
              borderBottom: '0.5px solid #cccccc',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'none' : 'translateY(8px)',
              transition: isVisible
                ? `opacity 0.35s ease ${rowDelay}s, transform 0.35s ease ${rowDelay}s`
                : 'none',
            }}>
              <div style={{ paddingLeft: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FlagIcon country={m.country} />
                <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 600, fontSize: 14, color: '#171717' }}>{m.city}</span>
              </div>

              <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 14, color: '#171717', textAlign: 'center' }}>{m.index}</span>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
                  <path
                    d={m.path}
                    stroke={trendColor}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={100}
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: isVisible ? 0 : 100,
                      transition: isVisible
                        ? `stroke-dashoffset 0.55s ease ${rowDelay + 0.1}s`
                        : 'none',
                    }}
                  />
                </svg>
              </div>

              <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 14, color: trendColor, textAlign: 'center', display: 'block' }}>
                {m.yoy}
              </span>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div style={{
        padding: '0 24px 24px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 12, color: '#aaaaaa' }}>
          New markets — onboarding
        </span>
        <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 12, color: '#767676' }}>
          78 municipios · 1,240 submarkets
        </span>
      </div>
    </div>
  )
}

function FlagIcon({ country }: { country: string }) {
  const W = 20, H = 13
  const s: React.CSSProperties = { flexShrink: 0, display: 'block', borderRadius: 2, overflow: 'hidden' }
  switch (country) {
    case 'PR': return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={s}>
        <rect width={W} height={H} fill="#EF3340" />
        <rect y="2.6" width={W} height="2.6" fill="#fff" />
        <rect y="7.8" width={W} height="2.6" fill="#fff" />
        <polygon points="0,0 9,6.5 0,13" fill="#0035AD" />
        <polygon points="4.5,4.3 5,5.8 6.6,5.8 5.3,6.7 5.8,8.2 4.5,7.3 3.2,8.2 3.7,6.7 2.4,5.8 4,5.8" fill="#fff" />
      </svg>
    )
    case 'CO': return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={s}>
        <rect width={W} height={H} fill="#CE1126" />
        <rect width={W} height={H * 0.75} fill="#003087" />
        <rect width={W} height={H * 0.5} fill="#FCD116" />
      </svg>
    )
    case 'AR': return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={s}>
        <rect width={W} height={H} fill="#74ACDF" />
        <rect y={H / 3} width={W} height={H / 3} fill="#fff" />
        <circle cx={W / 2} cy={H / 2} r="2.1" fill="#F6B40E" />
      </svg>
    )
    case 'ES': return (
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={s}>
        <rect width={W} height={H} fill="#AA151B" />
        <rect y={H / 4} width={W} height={H / 2} fill="#F1BF00" />
      </svg>
    )
    default: return null
  }
}
