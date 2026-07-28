'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import { properties } from '@/data/properties'
import type { Property } from '@/data/properties'
import HeroSearch from './HeroSearch'
import { useLanguage } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'

const CARD_W   = 160
const CARD_H   = 220
const CARD_GAP = 16
const NAVBAR_H = 72
const TOP_BAR  = 0

// ── 40 showcase cards (mix of types/locations for the filtering animation) ──
const SHOWCASE_IDS = [
  1,  3,  4,  5,  6,  7,  8,  9, 10, 11,
 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
 22, 23, 24, 25, 26, 27, 29, 30, 31, 32,
 33, 35, 36, 37, 38, 39, 40, 42, 44, 45,
]

const SCATTER_CONFIGS = [
  { x: -282, y: -238, rot: -22, z:  4 }, { x: -138, y: -232, rot:  16, z:  2 },
  { x:    5, y: -240, rot: -28, z:  6 }, { x:  142, y: -230, rot:  14, z:  8 },
  { x:  278, y: -235, rot: -18, z: 10 },
  { x: -285, y: -172, rot:  25, z:  3 }, { x: -142, y: -162, rot: -12, z:  7 },
  { x:   -5, y: -175, rot:  20, z:  5 }, { x:  138, y: -162, rot: -30, z:  1 },
  { x:  275, y: -170, rot:  15, z:  9 },
  { x: -278, y:  -98, rot: -18, z: 11 }, { x: -140, y: -108, rot:  28, z: 13 },
  { x:    8, y:  -95, rot: -22, z: 15 }, { x:  145, y: -105, rot:  16, z: 12 },
  { x:  280, y:  -92, rot: -25, z: 14 },
  { x: -282, y:  -30, rot:  22, z: 16 }, { x: -135, y:  -42, rot: -15, z: 18 },
  { x:   -2, y:  -28, rot:  18, z: 20 }, { x:  142, y:  -38, rot: -28, z: 17 },
  { x:  278, y:  -22, rot:  12, z: 19 },
  { x: -275, y:   38, rot: -20, z: 21 }, { x: -138, y:   25, rot:  28, z: 23 },
  { x:    8, y:   35, rot: -15, z: 25 }, { x:  145, y:   48, rot:  22, z: 22 },
  { x:  280, y:   30, rot: -18, z: 24 },
  { x: -280, y:  105, rot:  18, z: 26 }, { x: -138, y:   92, rot: -25, z: 28 },
  { x:    2, y:  108, rot:  20, z: 30 }, { x:  142, y:   98, rot: -12, z: 27 },
  { x:  278, y:  112, rot:  28, z: 29 },
  { x: -272, y:  168, rot: -22, z: 31 }, { x: -135, y:  175, rot:  15, z: 33 },
  { x:    5, y:  162, rot: -28, z: 35 }, { x:  145, y:  172, rot:  20, z: 32 },
  { x:  282, y:  158, rot: -15, z: 34 },
  { x: -278, y:  232, rot:  25, z: 36 }, { x: -138, y:  240, rot: -18, z: 38 },
  { x:    2, y:  228, rot:  22, z: 40 }, { x:  142, y:  238, rot: -25, z: 37 },
  { x:  278, y:  232, rot:  15, z: 39 },
]

const GRID_SCALE = 1.2
const GRID_CW = Math.round(CARD_W * GRID_SCALE + CARD_GAP)
const GRID_CH = Math.round(CARD_H * GRID_SCALE / 2 + CARD_GAP / 2)

const GRID_CONFIGS = [
  { x: -GRID_CW, y: -GRID_CH, rot: -1   },
  { x: 0,        y: -GRID_CH, rot:  0.5 },
  { x:  GRID_CW, y: -GRID_CH, rot: -0.5 },
  { x: -GRID_CW, y:  GRID_CH, rot:  0.5 },
  { x: 0,        y:  GRID_CH, rot: -0.5 },
  { x:  GRID_CW, y:  GRID_CH, rot:  1   },
]

const KNOWN_LOCS = [
  'san juan', 'ponce', 'bayamon', 'rincon', 'carolina', 'cabo rojo',
  'guaynabo', 'mayaguez', 'dorado', 'humacao', 'caguas', 'arecibo',
  'aguadilla', 'manati', 'fajardo', 'isabela', 'vega baja', 'toa baja',
  'bogota', 'medellin', 'cali', 'barranquilla', 'cartagena', 'cucuta',
  'bucaramanga', 'pereira', 'manizales', 'santa marta',
  'new york', 'los angeles', 'miami', 'chicago', 'houston',
  'seattle', 'denver', 'boston', 'phoenix',
]

function normalize(s: string): string {
  return s.toLowerCase().normalize('NFD').split('').filter(c => {
    const code = c.charCodeAt(0)
    return code < 0x0300 || code > 0x036f
  }).join('')
}

function smartMatch(property: Property, query: string): boolean {
  if (!query.trim()) return true
  const q = normalize(query)

  const wantsSale  = /\b(en\s+venta|venta|for\s+sale)\b/.test(q)
  const wantsLease = /\b(en\s+alquiler|alquiler|renta|for\s+rent|for\s+lease)\b/.test(q)
  if (wantsSale  && property.type !== 'sale')  return false
  if (wantsLease && property.type !== 'lease') return false

  const wantsHouse = /\b(casa|casas|villa|unifamiliar|residencia|house|homes?)\b/.test(q)
  const wantsApt   = /\b(apartamento|departamento|depto|apart|apto|apt|studio|loft)\b/.test(q)
  if (wantsHouse && property.beds < 3) return false
  if (wantsApt   && property.beds > 2) return false

  const queriedLocs = KNOWN_LOCS.filter(loc => q.includes(loc))
  if (queriedLocs.length > 0) {
    const pl = normalize(property.location)
    if (!queriedLocs.some(loc => pl.includes(loc) || loc.includes(pl))) return false
  }

  return true
}

export default function HeroSection() {
  const { t } = useLanguage()
  const isMobile = useIsMobile()
  const [searchQuery, setSearchQuery] = useState('')
  const [animEntered, setAnimEntered] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerW, setContainerW] = useState(0)
  const [containerH, setContainerH] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setAnimEntered(true), 80)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => { setContainerW(el.offsetWidth); setContainerH(el.offsetHeight) }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const groupScale = useMemo(() => {
    if (!containerW || !containerH) return 1
    const sx = (containerW / 2 - 16) / (285 + CARD_W / 2)
    const sy = (containerH / 2 - 70) / (240 + CARD_H / 2)
    return Math.min(sx, sy, 1)
  }, [containerW, containerH])

  const showcaseProps = useMemo(
    () => SHOWCASE_IDS.map(id => properties.find(p => p.id === id)!).filter(Boolean),
    []
  )

  const filteredStates = useMemo(
    () => showcaseProps.map(p => !smartMatch(p, searchQuery)),
    [searchQuery, showcaseProps]
  )

  const matchingIndices = useMemo(
    () => filteredStates.reduce((acc, isFiltered, i) => { if (!isFiltered) acc.push(i); return acc }, [] as number[]),
    [filteredStates]
  )

  const isGridMode = searchQuery !== '' && matchingIndices.length <= 6

  // ── Mobile layout ─────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section
        id="hero-section"
        style={{
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          paddingBottom: 40,
        }}
      >
        {/* Text + Search */}
        <div style={{
          padding: `${TOP_BAR + 56 + 24}px 16px 20px`,
          display: 'flex', flexDirection: 'column', gap: 16,
          opacity: animEntered ? 1 : 0,
          transform: animEntered ? 'translateY(0)' : 'translateY(-12px)',
          transition: 'opacity 0.65s ease 0.2s, transform 0.65s ease 0.2s',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h1 style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 800, fontSize: 28, color: '#171717',
              margin: 0, lineHeight: 1.2,
            }}>
              {t.hero.headline.split('\n').map((line, i) => (
                <span key={i} style={{ display: 'block' }}>{line}</span>
              ))}
            </h1>
            <p style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontSize: 14, color: '#555555',
              margin: 0, lineHeight: 1.55,
            }}>
              {t.hero.subheadline}
            </p>
          </div>
          <HeroSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>

        {/* Cards — horizontal scroll */}
        <div style={{
          height: CARD_H + 40,
          overflowX: 'scroll',
          overflowY: 'hidden',
          display: 'flex',
          gap: CARD_GAP,
          padding: '8px 16px 32px',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
          opacity: animEntered ? 1 : 0,
          transition: 'opacity 0.5s ease 0.35s',
        } as React.CSSProperties}>
          {showcaseProps.map((property) => (
            <div
              key={property.id}
              style={{
                flexShrink: 0,
                width: CARD_W,
                height: CARD_H,
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 4px 10px rgba(16,16,16,0.09)',
              }}
            >
              <CardContent property={property} />
            </div>
          ))}
        </div>
      </section>
    )
  }

  // ── Desktop layout ─────────────────────────────────────────────────────────────
  return (
    <section
      id="hero-section"
      style={{
        height: '100vh',
        backgroundColor: '#ffffff',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'row',
      }}
    >
      {/* Left column: title + subtitle + search */}
      <div
        style={{
          width: '50%',
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: `${TOP_BAR + NAVBAR_H + 24}px 1.5vw 48px 4vw`,
          gap: '24px',
          opacity: animEntered ? 1 : 0,
          transform: animEntered ? 'translateX(0)' : 'translateX(-20px)',
          transition: 'opacity 0.65s ease 0.2s, transform 0.65s ease 0.2s',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h1
            style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 800,
              fontSize: 'clamp(26px, 3vw, 46px)',
              color: '#171717',
              margin: 0,
              lineHeight: 1.18,
            }}
          >
            {t.hero.headline.split('\n').map((line, i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  textTransform: i === 1 ? 'capitalize' : 'none',
                }}
              >
                {line}
              </span>
            ))}
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 400,
              fontSize: '14px',
              color: '#555555',
              margin: 0,
              lineHeight: 1.55,
              whiteSpace: 'nowrap',
            }}
          >
            {t.hero.subheadline}
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: '520px' }}>
          <HeroSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
        </div>
      </div>

      {/* Right column: scattered / grid cards */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          position: 'relative',
          overflow: 'hidden',
          opacity: animEntered ? 1 : 0,
          transition: 'opacity 0.5s ease 0.15s',
        }}
      >
        {showcaseProps.map((property, i) => {
          const isFiltered = filteredStates[i]
          const visibleRank = matchingIndices.indexOf(i)
          const inGrid = isGridMode && visibleRank >= 0 && visibleRank < 6

          let rawX: number, rawY: number, rot: number, zIndex: number
          if (isFiltered) {
            const orig = SCATTER_CONFIGS[i]
            rawX = orig.x >= 0 ? orig.x + 400 : orig.x - 400
            rawY = orig.y
            rot = orig.rot * 1.8
            zIndex = 0
          } else if (inGrid) {
            const g = GRID_CONFIGS[visibleRank]
            rawX = g.x; rawY = g.y; rot = g.rot
            zIndex = visibleRank + 10
          } else {
            const scatterIdx = searchQuery === '' ? i : visibleRank
            const s = SCATTER_CONFIGS[scatterIdx] ?? SCATTER_CONFIGS[0]
            rawX = s.x; rawY = s.y; rot = s.rot; zIndex = s.z
          }

          const tx = inGrid ? rawX : rawX * groupScale
          const ty = inGrid ? rawY : rawY * groupScale

          const scatterDelay = (searchQuery === '' ? i : visibleRank) * 0.04
          const transition = isFiltered
            ? 'transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.22s ease'
            : inGrid
              ? `transform 0.7s cubic-bezier(0.16,1,0.3,1) ${visibleRank * 0.07}s, opacity 0.3s ease`
              : `transform 0.65s cubic-bezier(0.16,1,0.3,1) ${scatterDelay}s, opacity 0.55s ease ${scatterDelay}s`

          return (
            <div
              key={property.id}
              style={{
                position: 'absolute',
                left: '50%',
                top: 'calc(50% + 54px)',
                width: CARD_W,
                height: CARD_H,
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 4px 10px rgba(16,16,16,0.09)',
                zIndex,
                transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) rotate(${rot}deg) scale(${!animEntered ? 0.88 : inGrid ? GRID_SCALE : 1})`,
                opacity: isFiltered ? 0 : animEntered ? 1 : 0,
                transition,
                willChange: 'transform, opacity',
              }}
            >
              <CardContent property={property} />
            </div>
          )
        })}
      </div>
    </section>
  )
}

const PHOTO_H = 110

function CardContent({ property }: { property: Property }) {
  let statusLabel: string, pillBg: string, pillBorder: string, pillColor: string
  if (property.status === 'sold') {
    statusLabel = 'Sold';     pillBg = '#f5f5f5'; pillBorder = '#999999'; pillColor = '#767676'
  } else if (property.status === 'leased') {
    statusLabel = 'Leased';   pillBg = '#f5f5f5'; pillBorder = '#999999'; pillColor = '#767676'
  } else if (property.type === 'sale') {
    statusLabel = 'For Sale'; pillBg = '#fffafa'; pillBorder = '#d31216'; pillColor = '#d31216'
  } else {
    statusLabel = 'For Lease'; pillBg = '#f9fbfe'; pillBorder = '#115fcc'; pillColor = '#115fcc'
  }

  const isMonthly = property.price.includes('/mo')
  const priceDisplay = isMonthly ? property.price.replace('/mo', '') : property.price

  return (
    <div style={{ width: CARD_W, height: CARD_H, display: 'flex', flexDirection: 'column' }}>
      {/* ── Photo section ── */}
      <div style={{ position: 'relative', height: PHOTO_H, flexShrink: 0, overflow: 'hidden' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={property.imageUrl}
          alt={`Property in ${property.location}`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />

        {/* Classification tag — top left */}
        {property.subtype && (
          <div style={{
            position: 'absolute', top: 6, left: 6,
            backgroundColor: 'rgba(23,23,23,0.6)',
            borderRadius: 2, padding: '2px 5px',
          }}>
            <span style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 600, fontSize: 8, color: '#ffffff', whiteSpace: 'nowrap',
            }}>{property.subtype}</span>
          </div>
        )}

        {/* Bottom gradient overlay with location + beds */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(to top, rgba(23,23,23,0.80) 0%, rgba(23,23,23,0) 100%)',
          padding: '26px 7px 7px',
        }}>
          <div style={{
            fontFamily: 'var(--font-nunito-sans)',
            fontWeight: 700, fontSize: 10, color: '#ffffff', lineHeight: 1.2,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{property.location}</div>
          <div style={{
            fontFamily: 'var(--font-nunito-sans)',
            fontWeight: 400, fontSize: 8, color: '#f9f9f9', lineHeight: 1.3,
          }}>{property.beds} {property.beds === 1 ? 'bed' : 'beds'}</div>
        </div>
      </div>

      {/* ── White content section ── */}
      <div style={{
        flex: 1,
        backgroundColor: '#ffffff',
        padding: '8px 8px 7px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        overflow: 'hidden',
      }}>
        {/* Status pill + price */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
          <span style={{
            fontFamily: 'var(--font-nunito-sans)',
            fontWeight: 400, fontSize: 7.5, color: pillColor,
            backgroundColor: pillBg, border: `0.5px solid ${pillBorder}`,
            borderRadius: 2, padding: '1px 4px', whiteSpace: 'nowrap', flexShrink: 0,
          }}>{statusLabel}</span>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
            <span style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 700, fontSize: 10.5, color: '#171717', whiteSpace: 'nowrap',
            }}>{priceDisplay}</span>
            {isMonthly && <span style={{
              fontFamily: 'var(--font-nunito-sans)',
              fontWeight: 400, fontSize: 8, color: '#171717',
            }}>/mo</span>}
          </div>
        </div>

        {/* Days on market */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 8, color: '#171717' }}>
            {property.daysOnMarket} {property.daysOnMarket === 1 ? 'Day' : 'Days'} on Market
          </span>
        </div>

        {/* Beds */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#555555" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8"/><path d="M3 14h18"/><path d="M9 10v4m6-4v4"/>
          </svg>
          <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 8, color: '#171717' }}>
            {property.beds} {property.beds === 1 ? 'Bed' : 'Beds'}
          </span>
        </div>

        {/* Divider + footer */}
        <div>
          <div style={{ height: 1, backgroundColor: '#e5e5e5', marginBottom: 4 }} />
          <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: 7, color: '#767676' }}>
            12 sources integrated
          </div>
        </div>
      </div>
    </div>
  )
}
