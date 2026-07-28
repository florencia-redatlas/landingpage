'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'

// Brand logo + identity color per connector, keyed by the connector `name` coming
// from i18n so the mapping never depends on array order.
// `color` is the brand's own identity color, used for the card border: tinted (25%
// alpha) at rest, and at full saturation for the outline traced around the card on hover.
const CONNECTOR_BRANDS: Record<string, { src: string; alt: string; color: string }> = {
  Claude:  { src: '/Claude.jpeg', alt: 'Claude',  color: '#D97757' }, // Anthropic clay
  ChatGPT: { src: '/ChatGPT.png', alt: 'ChatGPT', color: '#10A37F' }, // OpenAI green
  Gemini:  { src: '/Gemini.png',  alt: 'Gemini',  color: '#4285F4' }, // Google blue
  Grok:    { src: '/Grok.webp',   alt: 'Grok',    color: '#171717' }, // near-black
}

const FALLBACK_BRAND = { src: '', alt: '', color: '#e5e5e5' }

// Border alpha suffix (8-digit hex). This tinted border stays visible at all times and
// acts as the "track" the full-color SVG stroke is traced over on hover.
const BORDER_REST_ALPHA = '40' // 25%

// Card border geometry. The SVG trace must land exactly on top of the card's own CSS
// border, not beside it, or the two read as a single ~2px smudge.
const CARD_BORDER_WIDTH = 1
const CARD_RADIUS = 12
// An absolutely positioned child is laid out against the padding box, i.e. inside the
// border. Nudging the overlay out by half the border width puts its edges on the
// border's center line, which is exactly where a centered stroke wants to sit.
const TRACE_INSET = CARD_BORDER_WIDTH / 2

// Trace timing. A transition (not @keyframes) so mouse-out retracts the line back the
// way it came for free, and so it degrades safely in background tabs where rAF stalls.
const TRACE_DURATION = '0.6s'
const TRACE_EASING = 'cubic-bezier(0.33, 1, 0.68, 1)'

// prefers-reduced-motion via useSyncExternalStore rather than useEffect + setState:
// no synchronous setState in an effect body (lint), and getServerSnapshot keeps the
// prerender and the hydration pass agreed on `false`.
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
const getReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches
const getReducedMotionServer = () => false

export default function AiConnectorsSection() {
  const { t } = useLanguage()
  const ai = t.aiConnectors
  const [isVisible, setIsVisible] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer
  )

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="ai-section"
      style={{
        height: '100vh',
        padding: isMobile ? '56px 16px 32px' : '72px 32px 48px',
        boxSizing: 'border-box',
        backgroundColor: '#fafafa',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
        maxWidth: '880px',
        margin: '0 auto',
        textAlign: 'center',
      }}>

        {/* Heading */}
        <h2 style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: isMobile ? '26px' : '34px',
          color: '#171717', margin: '0 0 16px', lineHeight: 1.2,
          opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
        }}>
          {ai.heading.split('\n').map((line, i, arr) => (
            <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
          ))}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '16px',
          color: '#555555', margin: '0 0 48px', lineHeight: 1.65, maxWidth: '580px',
          opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
        }}>
          {ai.subheading}
        </p>

        {/* Connector cards */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '14px' : '18px',
          width: '100%',
        }}>
          {ai.connectors.map((connector, i) => {
            const brand = CONNECTOR_BRANDS[connector.name] ?? FALLBACK_BRAND
            const restBorder = `${brand.color}${BORDER_REST_ALPHA}`
            const delay = `${0.18 + i * 0.08}s`
            return (
              <div
                key={connector.name}
                style={{
                  position: 'relative',
                  flex: '1 1 0', minWidth: 0,
                  padding: '28px 20px',
                  borderRadius: `${CARD_RADIUS}px`,
                  backgroundColor: '#ffffff',
                  border: `${CARD_BORDER_WIDTH}px solid ${restBorder}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
                  transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
                }}
                onMouseEnter={() => setHovered(connector.name)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Hover trace: the brand-colored outline is drawn around the card from
                    one point until it closes. No `viewBox` on purpose — with none, SVG
                    user units are CSS px, so a percentage-sized rect with a px `rx`
                    keeps the corners circular at any card width. A fixed viewBox plus
                    preserveAspectRatio="none" would scale the corners non-uniformly and
                    visibly ovalise them.
                    `pathLength={100}` normalises the outline to 100 units so the same
                    dasharray/offset pair works regardless of card size and nothing has
                    to be measured — the same trick the report sparklines use.
                    `overflow: visible` matters: the stroke straddles the overlay's edge,
                    so the default SVG viewport clip would shave off its outer half. */}
                <svg
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: `${-TRACE_INSET}px`,
                    left: `${-TRACE_INSET}px`,
                    width: `calc(100% + ${CARD_BORDER_WIDTH}px)`,
                    height: `calc(100% + ${CARD_BORDER_WIDTH}px)`,
                    overflow: 'visible',
                    pointerEvents: 'none',
                  }}
                >
                  <rect
                    x={0}
                    y={0}
                    width="100%"
                    height="100%"
                    rx={CARD_RADIUS - TRACE_INSET}
                    fill="none"
                    stroke={brand.color}
                    strokeWidth={CARD_BORDER_WIDTH}
                    pathLength={100}
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: hovered === connector.name ? 0 : 100,
                      transition: reducedMotion
                        ? 'none'
                        : `stroke-dashoffset ${TRACE_DURATION} ${TRACE_EASING}`,
                    }}
                  />
                </svg>

                {/* Brand logo — same 48px slot the monogram badge used, so the
                    card's vertical rhythm is unchanged. A uniform borderRadius
                    keeps the opaque Claude JPEG consistent with the
                    transparent PNG/WebP logos. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={brand.src}
                  alt={brand.alt}
                  width={48}
                  height={48}
                  style={{
                    width: '48px', height: '48px', objectFit: 'contain',
                    borderRadius: '10px',
                    marginBottom: '16px', flexShrink: 0,
                  }}
                />

                <div style={{
                  fontFamily: 'var(--font-nunito-sans)', fontWeight: 700,
                  fontSize: '16px', color: '#171717', marginBottom: '8px',
                }}>
                  {connector.name}
                </div>
                <div style={{
                  fontFamily: 'var(--font-nunito-sans)', fontWeight: 400,
                  fontSize: '13px', color: '#767676', lineHeight: 1.5,
                }}>
                  {connector.description}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
