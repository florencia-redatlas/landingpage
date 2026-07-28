'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { useIsMobile } from '@/hooks/useIsMobile'

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  )
}

function TrendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  )
}

function UsersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )
}

function MapIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
      <line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>
    </svg>
  )
}

const ENDPOINT_ICONS = [SearchIcon, TrendIcon, UsersIcon, MapIcon]

// Syntax palette for the response sample, tuned for the light code panel
// (#fafafa). The previous values were picked for a near-black panel and were far
// too pale to read once the section went light, so each role keeps its original
// hue but drops to a dark, legible tint.
const SYNTAX = {
  method: '#0550ae',      // GET
  path: '#555555',        // request path — matches the section's body text
  status: '#1a7f37',      // 200 OK
  punctuation: '#767676', // braces, colons, commas — the muted label grey
  key: '#1f6feb',         // JSON keys
  string: '#0a3069',      // JSON string values
  number: '#953800',      // JSON numeric values
} as const

// The response sample as an ordered token list rather than hand-written JSX.
// The typewriter reveals it by character count across this list, so the syntax
// colours survive the animation (a plain typed string would throw them away).
// Keeping the sample in JS strings also sidesteps the react/no-unescaped-entities
// dance the old JSX needed for its quoted literals.
const CODE_TOKENS: readonly { text: string; color: string }[] = [
  { text: 'GET', color: SYNTAX.method },
  { text: ' /v1/properties?city=Bogotá\n\n', color: SYNTAX.path },
  { text: '200 OK\n\n', color: SYNTAX.status },
  { text: '{\n  ', color: SYNTAX.punctuation },
  { text: '"total"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '24781', color: SYNTAX.number },
  { text: ',\n  ', color: SYNTAX.punctuation },
  { text: '"data"', color: SYNTAX.key },
  { text: ': [{\n    ', color: SYNTAX.punctuation },
  { text: '"id"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '"COL-2024-00142"', color: SYNTAX.string },
  { text: ',\n    ', color: SYNTAX.punctuation },
  { text: '"address"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '"Calle 85 #15-30"', color: SYNTAX.string },
  { text: ',\n    ', color: SYNTAX.punctuation },
  { text: '"area_m2"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '148', color: SYNTAX.number },
  { text: ',\n    ', color: SYNTAX.punctuation },
  { text: '"valuation"', color: SYNTAX.key },
  { text: ': {\n      ', color: SYNTAX.punctuation },
  { text: '"amount"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '1250000000', color: SYNTAX.number },
  { text: ',\n      ', color: SYNTAX.punctuation },
  { text: '"currency"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '"COP"', color: SYNTAX.string },
  { text: ',\n      ', color: SYNTAX.punctuation },
  { text: '"confidence"', color: SYNTAX.key },
  { text: ': ', color: SYNTAX.punctuation },
  { text: '0.94\n', color: SYNTAX.number },
  { text: '    }\n  }]\n}', color: SYNTAX.punctuation },
]

const CODE_LENGTH = CODE_TOKENS.reduce((n, tk) => n + tk.text.length, 0)

// 264 characters at 3 per tick = 88 ticks; at 30ms a tick the whole sample lands
// in ~2.64s (10ms/char). The chars-per-tick stays at 3 rather than dropping to 1
// with a longer tick — fewer, larger steps read as choppy at this type size.
const TYPE_TICK_MS = 30
const TYPE_CHARS_PER_TICK = 3

// The endpoint list and the CTA reveal off typing progress instead of fixed CSS
// delays, so the cascade stays in sync for free if the tick speed or the sample
// length change. The steps are the 4 endpoints plus the CTA as a final 5th,
// spread evenly across 10% → 85% of the total progress — the last step lands
// slightly before the final character rather than waiting on it.
const REVEAL_FROM = 0.1
const REVEAL_TO = 0.85

/** Character count at which reveal step `i` of `count` has been passed. */
function revealThreshold(i: number, count: number): number {
  const spread = count > 1 ? ((REVEAL_TO - REVEAL_FROM) * i) / (count - 1) : 0
  return Math.ceil((REVEAL_FROM + spread) * CODE_LENGTH)
}

/** Shared entrance for the cascade: opacity + lift only, never layout. */
const REVEAL_TRANSITION = 'opacity 0.55s ease, transform 0.55s ease'

/** Whole revealed tokens plus a partial slice of the one currently being typed. */
function renderCode(limit: number): ReactNode[] {
  const out: ReactNode[] = []
  let remaining = limit
  for (let i = 0; i < CODE_TOKENS.length && remaining > 0; i++) {
    const tk = CODE_TOKENS[i]
    out.push(
      <span key={i} style={{ color: tk.color }}>
        {remaining >= tk.text.length ? tk.text : tk.text.slice(0, remaining)}
      </span>
    )
    remaining -= tk.text.length
  }
  return out
}

const CODE_TYPE_STYLE = {
  margin: 0,
  fontFamily: "'Courier New', monospace",
  fontSize: '12px',
  lineHeight: 1.55,
  whiteSpace: 'pre',
} as const

export default function ApiSection() {
  const { t } = useLanguage()
  const a = t.api
  const [isVisible, setIsVisible] = useState(false)
  const [typed, setTyped] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()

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

  // Typewriter for the response sample. Starts when the section is first reached
  // (isVisible latches true and never flips back, so this runs exactly once — it
  // does not restart when the user scrolls away and returns).
  //
  // Timer-driven on purpose: requestAnimationFrame is frozen in hidden/background
  // tabs, which previously left this panel stuck half-typed forever. setInterval
  // is only throttled there, so the reveal still completes.
  useEffect(() => {
    if (!isVisible) return
    // prefers-reduced-motion reuses the same driver with a single, immediate tick
    // that reveals the whole sample at once — no animation, and no setState in the
    // effect body (which React lints against).
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const step = reduced ? CODE_LENGTH : TYPE_CHARS_PER_TICK
    let n = 0
    const id = setInterval(() => {
      n = Math.min(n + step, CODE_LENGTH)
      setTyped(n)
      if (n >= CODE_LENGTH) clearInterval(id)
    }, reduced ? 0 : TYPE_TICK_MS)
    return () => clearInterval(id)
  }, [isVisible])

  const isTyping = isVisible && typed < CODE_LENGTH
  // 4 endpoints + the CTA as the final step of the same cascade.
  const revealSteps = a.endpoints.length + 1
  const ctaRevealed = typed >= revealThreshold(revealSteps - 1, revealSteps)

  return (
    <section
      ref={sectionRef}
      id="api-section"
      style={{
        height: '100vh',
        padding: isMobile ? '45px 13px 26px' : '58px 26px 38px',
        boxSizing: 'border-box',
        backgroundColor: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Content wrapper. Widened from the 880px AiConnectors / Plans convention
          to 984px on request: it trims 30% off the empty side margin at a 1280px
          viewport (174px → 122px per side) and gives band 2's two columns ~472px
          each. Deliberate trade-off — this section's content edges no longer line
          up with the sections above and below. */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        // With the stats band gone this governs exactly one gap: subheading → band 2.
        gap: isMobile ? '26px' : '32px',
        width: '100%',
        maxWidth: '984px',
        margin: '0 auto',
        alignItems: 'center',
      }}>

        {/* ── Band 1: heading + subheading, centred ─────────────────────── */}
        <div style={{ width: '100%', textAlign: 'center' }}>

          {/* Heading */}
          <h2 style={{
            fontFamily: 'var(--font-nunito-sans)', fontWeight: 800, fontSize: '32px',
            color: '#171717', margin: '0 0 16px', lineHeight: 1.2, textAlign: 'center',
            opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.05s, transform 0.6s ease 0.05s',
          }}>
            {a.heading.split('\n').map((line, i, arr) => (
              <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
            ))}
          </h2>

          {/* Subtitle — capped and auto-margined so it wraps into a tidy
              centred block instead of running the full width of the wrapper. */}
          <p style={{
            fontFamily: 'var(--font-nunito-sans)', fontWeight: 400, fontSize: '16px',
            color: '#555555', margin: '0 auto', lineHeight: 1.65,
            maxWidth: '580px', textAlign: 'center',
            opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : 'translateY(16px)',
            transition: 'opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s',
          }}>
            {a.subheading}
          </p>
        </div>

        {/* ── Band 2: the 4 endpoints + code panel, side by side ─────────
            Text column first in source AND on screen (left), terminal second
            (right). The children are ordered in the JSX rather than flipped with
            row-reverse so the DOM order matches the visual order — that keeps the
            keyboard tab order and screen-reader reading order honest, and it makes
            the mobile stack fall out in the same order as the desktop row. */}
        <div style={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          // 'stretch' on desktop (rather than 'center') so the endpoints column
          // takes the full row height set by the taller terminal. That's what lets
          // the first endpoint line up with the terminal's top edge and the CTA —
          // pushed down with marginTop: 'auto' — line up with its bottom edge.
          alignItems: 'stretch',
          gap: isMobile ? '30px' : '48px',
          width: '100%',
        }}>

          {/* The 4 endpoints — stacked vertically in their own column */}
          <div style={{
            flex: '1 1 0', minWidth: 0, width: isMobile ? '100%' : undefined,
            display: 'flex', flexDirection: 'column', gap: '18px',
          }}>
            {a.endpoints.map((ep, i) => {
              const Icon = ENDPOINT_ICONS[i]
              // Latches by comparison: `typed` only ever increases, so once the
              // threshold is passed the item stays revealed with no extra state.
              const revealed = typed >= revealThreshold(i, revealSteps)
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '14px',
                  opacity: revealed ? 1 : 0, transform: revealed ? 'none' : 'translateY(12px)',
                  transition: REVEAL_TRANSITION,
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                    backgroundColor: '#fef2f2', border: '1px solid rgba(211,18,22,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#d31216', marginTop: '1px',
                  }}>
                    <Icon />
                  </div>
                  <div>
                    <div style={{
                      fontFamily: 'var(--font-nunito-sans)', fontWeight: 700,
                      fontSize: '15px', color: '#171717', marginBottom: '3px',
                    }}>
                      {ep.title}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-nunito-sans)', fontWeight: 400,
                      fontSize: '14px', color: '#767676', lineHeight: 1.5,
                    }}>
                      {ep.description}
                    </div>
                  </div>
                </div>
              )
            })}

            {/* CTA — pinned to the BOTTOM of the endpoints column so its bottom
                edge lines up with the terminal panel's bottom edge. marginTop:
                'auto' does that without touching the 18px rhythm between the four
                endpoints (justifyContent: 'space-between' would redistribute those
                gaps too). The leftover height difference between the two columns
                lands entirely in the gap above the button — intended.
                Desktop only: on mobile the column isn't height-constrained by a
                taller sibling, so auto-margin would be inert anyway.
                Left-aligned (alignSelf: flex-start) so its left edge lines up with
                the endpoint icons, keeping the column's single left rag; a
                full-width button would read as a form submit rather than a link
                out of the list. Now that this column is the left one, that same
                flush-left edge is also the section's left content edge. */}
            <a
              href="https://api.atlas.red/en"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                alignSelf: 'flex-start',
                marginTop: isMobile ? undefined : 'auto',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '0 24px', height: '44px', flexShrink: 0,
                backgroundColor: '#444444', color: '#ffffff',
                borderRadius: '6px',
                fontFamily: 'var(--font-nunito-sans)', fontWeight: 600, fontSize: '14px',
                textDecoration: 'none',
                // Last step of the progress-driven cascade — same fade + lift as
                // the endpoints above it, so the button doesn't arrive with a
                // different personality. Opacity/transform only: the layout
                // properties above (marginTop: 'auto', alignSelf) are untouched,
                // so the bottom-edge alignment with the terminal panel holds.
                opacity: ctaRevealed ? 1 : 0, transform: ctaRevealed ? 'none' : 'translateY(12px)',
                transition: `background-color 0.2s ease, ${REVEAL_TRANSITION}`,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#171717' }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#444444' }}
            >
              {a.cta}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Code sample panel */}
          <div style={{
            flex: '1 1 0', minWidth: 0, width: isMobile ? '100%' : undefined,
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.8s ease 0.25s',
          }}>
            <div style={{
              backgroundColor: '#fafafa',
              borderRadius: '12px', overflow: 'hidden',
              border: '1px solid #e5e5e5',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}>
              {/* Terminal header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 16px', borderBottom: '1px solid #e5e5e5',
                backgroundColor: '#f5f5f5',
              }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ff5f57' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#febc2e' }} />
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#28c840' }} />
                </div>
                <span style={{ fontFamily: "'Courier New', monospace", fontSize: '12px', color: '#767676' }}>
                  api.atlas.red
                </span>
              </div>

              {/* Code — slightly tighter type than the old two-column layout so
                  the stacked bands still fit inside the 100vh section.

                  Two stacked <pre>s: a hidden fully-typed copy holds the box open
                  at its final size, and the typed copy is absolutely positioned on
                  top. Nothing reflows as characters appear, so the typewriter can't
                  push the layout around or break the 100vh fit. */}
              <div style={{ padding: '14px 18px', overflowX: 'auto' }}>
                <div style={{ position: 'relative' }}>
                  <pre aria-hidden="true" data-code-reserve style={{ ...CODE_TYPE_STYLE, visibility: 'hidden' }}>
                    {renderCode(CODE_LENGTH)}
                  </pre>
                  <pre data-typed-code style={{ ...CODE_TYPE_STYLE, position: 'absolute', top: 0, left: 0 }}>
                    {renderCode(typed)}
                    {isTyping && (
                      <span className="code-caret" style={{ color: SYNTAX.punctuation }}>▋</span>
                    )}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
