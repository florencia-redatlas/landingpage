'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollParallax, parallaxLayerStyle } from '@/hooks/useScrollParallax'
import { useIsMobile } from '@/hooks/useIsMobile'

const F = 'var(--font-nunito-sans)'

// ── Primitives ────────────────────────────────────────────────────────────────

type StatusType = 'For Sale' | 'For Lease' | 'Sold' | 'Leased'

const STATUS_COLORS: Record<StatusType, { bg: string; border: string; color: string }> = {
  'For Sale':  { bg: '#fffafa', border: '#d31216', color: '#d31216' },
  'For Lease': { bg: '#f9fbfe', border: '#115fcc', color: '#115fcc' },
  'Sold':      { bg: '#fff0f0', border: '#950f12', color: '#950f12' },
  'Leased':    { bg: '#eef1f8', border: '#053374', color: '#053374' },
}

function StatusPill({ status }: { status: StatusType }) {
  const c = STATUS_COLORS[status]
  return (
    <span style={{
      backgroundColor: c.bg,
      border: `0.5px solid ${c.border}`,
      color: c.color,
      borderRadius: 3,
      padding: '4px 8px',
      fontFamily: F, fontWeight: 400, fontSize: 12, lineHeight: 1.4,
      whiteSpace: 'nowrap',
    }}>{status}</span>
  )
}

function Divider() {
  return <div style={{ height: 1, backgroundColor: '#e5e5e5', flexShrink: 0 }} />
}

function ShareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <circle cx="18" cy="5" r="3" stroke="white" strokeWidth="1.5"/>
      <circle cx="6" cy="12" r="3" stroke="white" strokeWidth="1.5"/>
      <circle cx="18" cy="19" r="3" stroke="white" strokeWidth="1.5"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function BookmarkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M5 4C5 3.44772 5.44772 3 6 3H18C18.5523 3 19 3.44772 19 4V21L12 17L5 21V4Z"
        stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M3 13L13 3M13 3H7M13 3V9" stroke="#d31216" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

// ── Property Card ─────────────────────────────────────────────────────────────

interface ListingRow { count: number; status: StatusType; price: string; suffix?: string }
interface CompRow { count: number; status: StatusType }
interface StatItem { label: string; value: string }

export interface PropertyCardData {
  id: string
  photo: string
  badge: string
  name: string
  address: string
  listings: [ListingRow, ListingRow]
  parcelUnits: number
  comps: [CompRow, CompRow]
  stats: [StatItem, StatItem, StatItem]
  sourcesCount: number
  city: string
  /** position on the /PuertoRico-map.png photo, as a fraction (0–1) of the raw image's own width/height */
  pin: { fx: number; fy: number }
}

const PHOTO_H_DEFAULT = 190
// Fixed (not max-) height so the reveal grows by exactly as much as the photo
// shrinks below — this is what keeps the card the same total height on hover.
const COMPS_REVEAL_H = 64
const PHOTO_H_HOVER = PHOTO_H_DEFAULT - COMPS_REVEAL_H

export function PropertyCard({ data, forceHover = false }: { data: PropertyCardData; forceHover?: boolean }) {
  const [mouseHovered, setMouseHovered] = useState(false)
  const hovered = mouseHovered || forceHover

  return (
    <div
      onMouseEnter={() => setMouseHovered(true)}
      onMouseLeave={() => setMouseHovered(false)}
      style={{
        width: 300,
        borderRadius: 10,
        boxShadow: '0px 4px 10px rgba(16,16,16,0.09)',
        backgroundColor: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* Photo */}
      <div style={{
        position: 'relative',
        height: hovered ? PHOTO_H_HOVER : PHOTO_H_DEFAULT,
        transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        <img src={data.photo} alt={data.name} style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover', display: 'block',
        }} />

        {/* Hover dim: sits above the photo, below the badge/icons/name/address */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundColor: '#171717',
          opacity: hovered ? 0.3 : 0,
          transition: 'opacity 0.3s ease',
        }} />

        {/* Top bar */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: 12,
        }}>
          <span style={{
            backgroundColor: 'rgba(23,23,23,0.6)', borderRadius: 3,
            padding: '4px 8px', fontFamily: F, fontWeight: 600,
            fontSize: 12, color: '#ffffff', lineHeight: 1.4, whiteSpace: 'nowrap',
          }}>{data.badge}</span>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <ShareIcon />
            <BookmarkIcon />
          </div>
        </div>

        {/* Bottom gradient + name/address */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(0deg, rgba(23,23,23,0.8) 38%, rgba(23,23,23,0) 98%)',
          borderLeft: '2px solid white',
          padding: '32px 12px 12px',
          display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          <span style={{ fontFamily: F, fontWeight: 700, fontSize: 18, color: '#ffffff', lineHeight: '22px', whiteSpace: 'nowrap' }}>
            {data.name}
          </span>
          <span style={{
            fontFamily: F, fontWeight: 400, fontSize: 14, color: '#f9f9f9', lineHeight: '17px',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>
            {data.address}
          </span>
        </div>
      </div>

      {/* Info */}
      <div style={{ padding: 12 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

          {/* Listings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {data.listings.map((l, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontFamily: F, fontWeight: 400, fontSize: 14, color: '#171717' }}>
                    {l.count} Listing{l.count === 1 ? '' : 's'}
                  </span>
                  <StatusPill status={l.status} />
                </div>
                <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                  <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#767676' }}>From</span>
                  <span style={{ fontFamily: F, fontWeight: 700, fontSize: 16, color: '#171717' }}>{l.price}</span>
                  {l.suffix && <span style={{ fontFamily: F, fontWeight: 600, fontSize: 12, color: '#171717' }}>{l.suffix}</span>}
                </div>
              </div>
            ))}
          </div>

          <Divider />

          {/* Hover-only: comps section */}
          <div style={{
            height: hovered ? COMPS_REVEAL_H : 0,
            overflow: 'hidden',
            transition: 'height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#767676' }}>Also on this parcel:</span>
                <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#171717' }}>{data.parcelUnits} Units</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {data.comps.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span style={{ fontFamily: F, fontWeight: 400, fontSize: 14, color: '#171717' }}>{c.count} Comps</span>
                    <StatusPill status={c.status} />
                  </div>
                ))}
              </div>
            </div>
            <Divider />
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {data.stats.map(s => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#767676' }}>{s.label}</span>
                <span style={{ fontFamily: F, fontWeight: 600, fontSize: 14, color: '#171717' }}>{s.value}</span>
              </div>
            ))}
          </div>

          <Divider />

          {/* Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#666' }}>{data.sourcesCount} sources integrated</span>
            <div style={{
              display: 'flex', gap: 4, alignItems: 'center',
              opacity: hovered ? 1 : 0,
              transition: 'opacity 0.25s ease',
            }}>
              <span style={{ fontFamily: F, fontWeight: 400, fontSize: 12, color: '#d31216' }}>View Profile</span>
              <ExternalLinkIcon />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

// ── Showcase data: real Puerto Rico shopping centers ─────────────────────────

export const SHOWCASE_PROPERTIES: PropertyCardData[] = [
  {
    id: 'carolina',
    photo: 'https://www.figma.com/api/mcp/asset/eaea421c-63f1-4a3f-a58f-ebd3f1d86e66',
    badge: 'Shopping Center',
    name: 'Plaza Carolina',
    address: '2 Avenida Jesus M Fragoso, Sabana Abajo',
    listings: [
      { count: 4, status: 'For Sale', price: '$130,000' },
      { count: 2, status: 'For Lease', price: '$5,200', suffix: '/mo' },
    ],
    parcelUnits: 12,
    comps: [{ count: 2, status: 'Sold' }, { count: 5, status: 'Leased' }],
    stats: [
      { label: 'Atlas Value', value: '$2.28 M' },
      { label: 'Cap Rate', value: '6.4%' },
      { label: 'Last Sold', value: '$1.9M · 2016' },
    ],
    sourcesCount: 12,
    city: 'Carolina',
    pin: { fx: 0.643, fy: 0.429 },
  },
  {
    id: 'ponce',
    photo: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&h=450&fit=crop&auto=format',
    badge: 'Shopping Center',
    name: 'Plaza del Caribe',
    address: 'Autopista PR-2, Km 224.5, Ponce',
    listings: [
      { count: 3, status: 'For Sale', price: '$210,000' },
      { count: 3, status: 'For Lease', price: '$4,800', suffix: '/mo' },
    ],
    parcelUnits: 9,
    comps: [{ count: 1, status: 'Sold' }, { count: 3, status: 'Leased' }],
    stats: [
      { label: 'Atlas Value', value: '$3.05 M' },
      { label: 'Cap Rate', value: '7.1%' },
      { label: 'Last Sold', value: '$2.4M · 2019' },
    ],
    sourcesCount: 10,
    city: 'Ponce',
    pin: { fx: 0.469, fy: 0.543 },
  },
  {
    id: 'mayaguez',
    photo: 'https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=600&h=450&fit=crop&auto=format',
    badge: 'Shopping Center',
    name: 'Mayagüez Mall',
    address: 'PR-2, Km 159.4, Mayagüez',
    listings: [
      { count: 2, status: 'For Sale', price: '$95,000' },
      { count: 4, status: 'For Lease', price: '$3,600', suffix: '/mo' },
    ],
    parcelUnits: 7,
    comps: [{ count: 3, status: 'Sold' }, { count: 2, status: 'Leased' }],
    stats: [
      { label: 'Atlas Value', value: '$1.86 M' },
      { label: 'Cap Rate', value: '6.9%' },
      { label: 'Last Sold', value: '$1.4M · 2015' },
    ],
    sourcesCount: 9,
    city: 'Mayagüez',
    pin: { fx: 0.318, fy: 0.484 },
  },
  {
    id: 'humacao',
    photo: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&h=450&fit=crop&auto=format',
    badge: 'Shopping Center',
    name: 'Palma Real Shopping Center',
    address: 'PR-3, Palmas del Mar, Humacao',
    listings: [
      { count: 5, status: 'For Sale', price: '$175,000' },
      { count: 1, status: 'For Lease', price: '$6,500', suffix: '/mo' },
    ],
    parcelUnits: 14,
    comps: [{ count: 4, status: 'Sold' }, { count: 3, status: 'Leased' }],
    stats: [
      { label: 'Atlas Value', value: '$2.65 M' },
      { label: 'Cap Rate', value: '6.2%' },
      { label: 'Last Sold', value: '$2.1M · 2021' },
    ],
    sourcesCount: 11,
    city: 'Humacao',
    pin: { fx: 0.698, fy: 0.504 },
  },
]

// ── Puerto Rico map ───────────────────────────────────────────────────────────
// Real map screenshot (from app.atlas.red) instead of a hand-drawn illustration.
// It has generous ocean margin around the island, so it's rendered object-fit:
// cover and pins are positioned by replicating that same cover-fit math.

const MAP_IMG_SRC = '/PuertoRico-map.png'
const MAP_IMG_W = 1290
const MAP_IMG_H = 1231
const MAP_OBJECT_POSITION = { x: 0.5, y: 0.46 } // keeps the island centered in the panel

function MapPin({ active }: { active: boolean }) {
  return (
    <>
      {active && (
        <span style={{
          position: 'absolute', inset: -6, borderRadius: '50%',
          border: '1.5px solid #d31216',
          transformOrigin: '50% 50%',
          animation: 'coveragePing 2s ease-out infinite',
        }} />
      )}
      <span style={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        backgroundColor: active ? '#d31216' : '#ffffff',
        border: `${active ? 1.5 : 1}px solid ${active ? '#ffffff' : '#171717'}`,
        transition: 'background-color 0.3s ease',
      }} />
    </>
  )
}

// ── Showcase: map + cycling card ──────────────────────────────────────────────

function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return [ref, size] as const
}

const CARD_W = 300
const CARD_H_APPROX = 389 // only used to convert the pin offset into a transform-origin %
const DEFAULT_HOLD_MS = 1300 // 1) shows the base card
const HOVER_HOLD_MS = 2000   // 2) shows the hover state, then 3) exits to the next spot

export function PropertyShowcase({ properties }: { properties: PropertyCardData[] }) {
  const [panelRef, panel] = useElementSize<HTMLDivElement>()
  const [activeIdx, setActiveIdx] = useState(0)
  const [step, setStep] = useState<'default' | 'hover'>('default')
  const [paused, setPaused] = useState(false)

  // every new card restarts the choreography at step 1 (default)
  useEffect(() => { setStep('default') }, [activeIdx])

  useEffect(() => {
    if (paused) return
    if (step === 'default') {
      const t = setTimeout(() => setStep('hover'), DEFAULT_HOLD_MS)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setActiveIdx(i => (i + 1) % properties.length), HOVER_HOLD_MS)
    return () => clearTimeout(t)
  }, [step, paused, properties.length])

  const active = properties[activeIdx]

  // Replicate object-fit:cover's own math so pins land exactly on the photo
  // regardless of the panel's aspect ratio.
  const coverScale = Math.max(panel.w / MAP_IMG_W, panel.h / MAP_IMG_H) || 0
  const renderedW = MAP_IMG_W * coverScale
  const renderedH = MAP_IMG_H * coverScale
  const imgOffsetX = (panel.w - renderedW) * MAP_OBJECT_POSITION.x
  const imgOffsetY = (panel.h - renderedH) * MAP_OBJECT_POSITION.y

  const pinScreenPos = (fx: number, fy: number) => ({
    left: imgOffsetX + fx * renderedW,
    top: imgOffsetY + fy * renderedH,
  })

  // Offset of this property's map pin from the panel center, translated into a
  // transform-origin percentage on the card — so scaling from 0→1 reads as the
  // card growing out of its own pin, even though the card itself stays centered.
  const activePos = pinScreenPos(active.pin.fx, active.pin.fy)
  const offsetX = activePos.left - panel.w / 2
  const offsetY = activePos.top - panel.h / 2
  const originX = 50 + (offsetX / CARD_W) * 100
  const originY = 50 + (offsetY / CARD_H_APPROX) * 100

  return (
    <div ref={panelRef} style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MAP_IMG_SRC}
        alt="Puerto Rico"
        style={{
          position: 'absolute', inset: 0, width: '100%', height: '100%',
          objectFit: 'cover',
          objectPosition: `${MAP_OBJECT_POSITION.x * 100}% ${MAP_OBJECT_POSITION.y * 100}%`,
          display: 'block',
        }}
      />

      {panel.w > 0 && properties.map(spot => {
        const pos = pinScreenPos(spot.pin.fx, spot.pin.fy)
        return (
          <div key={spot.id} style={{
            position: 'absolute', left: pos.left, top: pos.top,
            transform: 'translate(-50%, -50%)',
            width: 10, height: 10,
          }}>
            <MapPin active={spot.id === active.id} />
          </div>
        )
      })}

      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            style={{ transformOrigin: `${originX}% ${originY}%` }}
            initial={{ scale: 0.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.08, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            <PropertyCard data={active} forceHover={step === 'hover'} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

// Reusable text column used by PropertySection's own layout.
export function PropertyTextBlock() {
  return (
    <>
      <h2 style={{
        fontFamily: F, fontWeight: 800,
        fontSize: 'clamp(28px, 2.8vw, 42px)',
        color: '#171717', margin: 0, lineHeight: 1.15,
      }}>
        Every parcel,<br />fully resolved.
      </h2>

      <p style={{
        fontFamily: F, fontWeight: 400, fontSize: 15, color: '#555555',
        margin: 0, lineHeight: 1.6, maxWidth: 400,
      }}>
        Ownership, transactions, permits, documents, and valuation — reconciled into a single record, linked to the parcel, and versioned over time.
      </p>
    </>
  )
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function PropertySection() {
  const isMobile = useIsMobile()
  const internalRef = useRef<HTMLElement>(null)
  const { sectionRef, phase } = useScrollParallax(internalRef)

  // Arrival half of the zoom hand-off from ReportsSection: that section scales
  // up and jumps here instantly, so this one starts oversized and settles to 1×
  // for the two to read as a single continuous zoom. Bumping the key remounts
  // the wrapper, which is what restarts the CSS animation.
  const [zoomKey, setZoomKey] = useState(0)
  useEffect(() => {
    const onZoomIn = () => setZoomKey((k) => k + 1)
    window.addEventListener('app:zoom-into-property', onZoomIn)
    return () => window.removeEventListener('app:zoom-into-property', onZoomIn)
  }, [])

  const fadeIn = (delay: number) => parallaxLayerStyle(phase, 28, 16, delay)

  // ── Mobile ──────────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <section
        id="property-section"
        ref={sectionRef as React.RefObject<HTMLElement>}
        style={{ backgroundColor: '#ffffff', padding: '56px 16px 48px', boxSizing: 'border-box' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ ...fadeIn(0), display: 'flex', flexDirection: 'column', gap: 12 }}>
            <PropertyTextBlock />
          </div>
          <div style={{ ...fadeIn(0.1) }}>
            <PropertyCard data={SHOWCASE_PROPERTIES[0]} />
          </div>
        </div>
      </section>
    )
  }

  // ── Desktop ──────────────────────────────────────────────────────────────────
  return (
    <section
      id="property-section"
      ref={sectionRef as React.RefObject<HTMLElement>}
      style={{
        height: '100vh',
        backgroundColor: '#ffffff',
        display: 'flex',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {/* Zoom-arrival wrapper — kept off the <section> itself so the scroll-snap
          controller keeps measuring an untransformed element. */}
      <div
        key={zoomKey}
        className={zoomKey > 0 ? 'zoom-arrive' : undefined}
        style={{ display: 'flex', width: '100%', height: '100%' }}
      >
      {/* Left: map + cycling card — 20% wider than the original even split */}
      <div style={{
        flex: '0 0 60%',
        position: 'relative',
        background: 'linear-gradient(160deg, #A6BAC7 0%, #8CA3B3 100%)',
        overflow: 'hidden',
      }}>
        <div style={{ ...fadeIn(0.1), position: 'absolute', inset: 0 }}>
          <PropertyShowcase properties={SHOWCASE_PROPERTIES} />
        </div>
      </div>

      {/* Right: text content */}
      <div style={{
        flex: '0 0 40%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '72px 6vw 72px 5vw',
        boxSizing: 'border-box',
        gap: 20,
      }}>
        <div style={{ ...fadeIn(0), display: 'flex', flexDirection: 'column', gap: 20 }}>
          <PropertyTextBlock />
        </div>
      </div>
      </div>
    </section>
  )
}
