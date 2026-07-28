'use client'
import { useEffect, useRef, useState } from 'react'
import type { RefObject, CSSProperties } from 'react'

export type ScrollPhase = 'below' | 'visible' | 'above'

// Observes a section and returns its phase relative to the viewport:
//   'below'   — section hasn't entered yet (or was scrolled back down)
//   'visible' — section is intersecting the viewport
//   'above'   — section has scrolled past and is above the viewport
export function useScrollParallax(externalRef?: RefObject<HTMLElement | null>) {
  const internalRef = useRef<HTMLElement>(null)
  const ref = (externalRef ?? internalRef) as RefObject<HTMLElement | null>
  const [phase, setPhase] = useState<ScrollPhase>('below')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('visible')
        } else {
          setPhase(entry.boundingClientRect.top < 0 ? 'above' : 'below')
        }
      },
      { threshold: 0.12 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])

  // `progress` alias kept for call-sites that destructure it as a number;
  // map phase → approximate progress so old usages degrade gracefully
  const progress = phase === 'below' ? 0 : phase === 'visible' ? 1 : 2

  return { sectionRef: ref, phase, progress }
}

// Returns CSS for a parallax layer that:
//   enters from +enterOffset px below when phase='below'
//   rests at 0 when phase='visible'
//   exits to -exitOffset px above when phase='above'
// delay: optional transition-delay in seconds for staggered elements
export function parallaxLayerStyle(
  phaseOrProgress: ScrollPhase | number,
  enterOffset: number,
  exitOffset: number,
  delay = 0
): CSSProperties {
  let phase: ScrollPhase
  if (typeof phaseOrProgress === 'number') {
    phase = phaseOrProgress < 0.5 ? 'below' : phaseOrProgress > 1.5 ? 'above' : 'visible'
  } else {
    phase = phaseOrProgress
  }

  const visible = phase === 'visible'
  const transitionStr = delay
    ? `opacity 0.65s ease ${delay}s, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${delay}s`
    : `opacity 0.65s ease, transform 0.65s cubic-bezier(0.16,1,0.3,1)`

  return {
    opacity: visible ? 1 : 0,
    transform:
      phase === 'below' ? `translateY(${enterOffset}px)` :
      phase === 'above' ? `translateY(-${exitOffset}px)` :
      'translateY(0)',
    // Only animate when entering — hide is instant so sections snap out without exit artifacts
    transition: visible ? transitionStr : 'none',
  }
}
