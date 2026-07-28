'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'
import type { BillingPeriod } from '@/i18n'

function CheckCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a9d5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function XCircleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbbbbb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6M9 9l6 6" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" strokeWidth="1" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

// A feature is either offered on both billing periods (plain boolean) or only on
// one of them (per-period map) — see the `plans.tiers[].features` type in src/i18n.
function isFeatureIncluded(
  included: boolean | Record<BillingPeriod, boolean>,
  billing: BillingPeriod
) {
  return typeof included === 'boolean' ? included : included[billing]
}

// Renders text with **bold** markers as <strong>-weight spans, matching the
// Figma design's mixed-weight caption ("Subject to personal **terms** and **conditions**").
function renderBoldText(text: string) {
  return text.split('**').map((part, i) => (
    <span key={i} style={{ fontWeight: i % 2 === 1 ? 700 : 400 }}>{part}</span>
  ))
}

export default function PlansSection() {
  const { t } = useLanguage()
  const p = t.plans
  const [isVisible, setIsVisible] = useState(false)
  const [billing, setBilling] = useState<BillingPeriod>('annual')
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()
  // Fixed option width — the sliding thumb translates by exactly this much.
  const TOGGLE_OPTION_W = isMobile ? 104 : 124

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
      id="plans-section"
      style={{
        height: '100vh',
        padding: isMobile ? '56px 16px 32px' : '72px 32px 48px',
        boxSizing: 'border-box',
        backgroundColor: '#ffffff',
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
        maxWidth: '860px',
        margin: '0 auto',
        textAlign: 'center',
      }}>

        {/* Heading */}
        <h2 style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: isMobile ? '24px' : '28px',
          color: '#171717', margin: '0 0 8px', lineHeight: 1.2,
          opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}>
          {p.heading}
        </h2>

        {/* Subtitle */}
        <p style={{
          fontFamily: 'var(--font-nunito-sans)', fontWeight: 600, fontSize: '16px',
          color: '#666666', margin: '0 0 24px', lineHeight: 1.5, maxWidth: '560px',
          opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
        }}>
          {p.subheading}
        </p>

        {/* Billing toggle */}
        <div style={{
          position: 'relative',
          display: 'inline-flex', backgroundColor: '#f5f5f5', borderRadius: '3px', padding: '1px',
          marginBottom: '28px',
          opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
          transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
        }}>
          {/* The selected state is a single "thumb" that slides between the two
              options, rather than each button painting its own background. The
              options are a fixed width, so translating by exactly that width
              lands the thumb on the other one without measuring anything. */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', top: '1px', bottom: '1px', left: '1px',
              width: `${TOGGLE_OPTION_W}px`,
              backgroundColor: '#ffffff',
              border: '0.5px solid #d31216',
              borderRadius: '3px',
              boxShadow: '0 0 2px rgba(0,0,0,0.15)',
              transform: `translateX(${billing === 'annual' ? TOGGLE_OPTION_W : 0}px)`,
              transition: 'transform 0.32s cubic-bezier(0.33, 1, 0.68, 1)',
              pointerEvents: 'none',
            }}
          />
          {/* Both options share one style block on purpose — hand-maintained
              copies drifted apart before (monthly's selected state was missing
              the border and used a different text colour). */}
          {(['monthly', 'annual'] as const).map((period) => {
            const active = billing === period
            return (
              <button
                key={period}
                onClick={() => setBilling(period)}
                style={{
                  position: 'relative', zIndex: 1,
                  padding: '8px 16px', borderRadius: '3px', cursor: 'pointer',
                  width: `${TOGGLE_OPTION_W}px`,
                  backgroundColor: 'transparent',
                  border: 'none',
                  fontFamily: 'var(--font-nunito-sans)', fontSize: '15px',
                  color: active ? '#d31216' : '#767676',
                  fontWeight: active ? 600 : 400,
                  transition: 'color 0.32s ease',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                }}
              >
                <span>{p.billingToggle[period]}</span>
                {period === 'annual' && (
                  <span style={{ fontSize: '12px', fontWeight: 400 }}>{p.billingToggle.discount}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Pricing cards */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: isMobile ? '14px' : '20px',
          width: '100%',
          maxWidth: '800px',
        }}>
          {p.tiers.map((tier, i) => {
            const delay = `${0.15 + i * 0.08}s`
            return (
              <div
                key={tier.name}
                style={{
                  flex: '1 1 0', minWidth: 0,
                  padding: isMobile ? '18px 18px' : '18px 22px',
                  borderRadius: '9px',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 0 4px rgba(0,0,0,0.15)',
                  display: 'flex', flexDirection: 'column', gap: '18px',
                  textAlign: 'left',
                  opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
                  transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}`,
                }}
              >
                {/* Name + price */}
                <div>
                  <div style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: '19px', color: '#171717', marginBottom: '12px' }}>
                    {tier.name}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontFamily: 'var(--font-nunito-sans)', fontWeight: 700, fontSize: '38px', color: '#171717', lineHeight: 1.2 }}>
                      {tier.pricing[billing].price}
                    </span>
                    <span style={{ fontFamily: 'var(--font-nunito-sans)', fontSize: '13px', color: '#767676', paddingBottom: '4px' }}>
                      {tier.pricing[billing].priceUnit}
                    </span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-nunito-sans)', fontSize: '15px', color: '#171717' }}>
                    {tier.credits}
                  </div>
                </div>

                <div style={{ height: '1px', backgroundColor: '#e5e5e5', width: '100%', flexShrink: 0 }} />

                {/* Features */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {tier.features.map((f, fi) => {
                    const included = isFeatureIncluded(f.included, billing)
                    return (
                      <div key={fi} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        {/* The 20px icon is taller than one 18.9px line (13.5px × 1.4),
                            so flex-start left it hanging ~1.5px low on single-line rows.
                            Centring it inside a box the height of the FIRST line puts its
                            optical centre on that line's centre — correct for one-line and
                            wrapped rows alike, and no magic offset to retune later. */}
                        <div style={{
                          flexShrink: 0,
                          height: `${13.5 * 1.4}px`,
                          display: 'flex',
                          alignItems: 'center',
                        }}>
                          {included ? <CheckCircleIcon /> : <XCircleIcon />}
                        </div>
                        <div style={{
                          fontFamily: 'var(--font-nunito-sans)', fontSize: '13.5px', lineHeight: 1.4,
                          color: included ? '#171717' : '#767676',
                        }}>
                          {f.text}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div style={{ height: '1px', backgroundColor: '#e5e5e5', width: '100%', flexShrink: 0 }} />

                {/* Highlight */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  {/* The star glyph sits lower in its 24px viewBox than the circle icons,
                      so it needs 8px of lift to optically align with the text baseline. */}
                  <div style={{ flexShrink: 0, marginTop: tier.highlightStarred ? '-7px' : '1px' }}>
                    {tier.highlightStarred ? <StarIcon /> : <CheckCircleIcon />}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-nunito-sans)', fontWeight: 600, fontSize: '13.5px', color: '#171717', lineHeight: 1.4,
                  }}>
                    {tier.highlight}
                  </div>
                </div>

                {/* CTA */}
                <div>
                  <button
                    style={{
                      width: '100%', height: '44px', backgroundColor: '#444444', color: '#ffffff',
                      border: 'none', borderRadius: '3px', fontFamily: 'var(--font-nunito-sans)',
                      fontWeight: 700, fontSize: '15px', cursor: 'pointer', transition: 'background-color 0.2s',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#171717' }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#444444' }}
                  >
                    {tier.cta}
                  </button>
                  <div style={{
                    fontFamily: 'var(--font-nunito-sans)', fontSize: '12px', color: '#171717',
                    textAlign: 'center', marginTop: '8px', lineHeight: 1.4,
                  }}>
                    {renderBoldText(tier.terms)}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
