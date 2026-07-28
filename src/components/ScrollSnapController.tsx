'use client'

import { useEffect, useRef } from 'react'

// Must stay in DOM order — this drives "next/previous section" for wheel snapping.
const SECTION_IDS = ['hero-section', 'features-section', 'property-section', 'ai-section', 'api-section', 'plans-section']

export default function ScrollSnapController() {
  const isScrolling = useRef(false)
  const inFooter    = useRef(false)

  useEffect(() => {
    const getSections = () =>
      SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]

    const getCurrentIndex = (sections: HTMLElement[]) => {
      const mid = window.innerHeight / 2
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].getBoundingClientRect().top <= mid) return i
      }
      return 0
    }

    let fallbackTimer: ReturnType<typeof setTimeout> | null = null
    let arrivalListener: (() => void) | null = null

    const lockUntilArrival = (targetY: number) => {
      isScrolling.current = true
      if (arrivalListener) window.removeEventListener('scroll', arrivalListener)
      if (fallbackTimer) clearTimeout(fallbackTimer)

      arrivalListener = () => {
        if (Math.abs(window.scrollY - targetY) < 8) {
          window.removeEventListener('scroll', arrivalListener!)
          arrivalListener = null
          if (fallbackTimer) { clearTimeout(fallbackTimer); fallbackTimer = null }
          isScrolling.current = false
        }
      }
      window.addEventListener('scroll', arrivalListener, { passive: true })
      fallbackTimer = setTimeout(() => {
        if (arrivalListener) { window.removeEventListener('scroll', arrivalListener); arrivalListener = null }
        isScrolling.current = false
      }, 1500)
    }

    const snapTo = (index: number, sections: HTMLElement[]) => {
      if (index < 0 || index >= sections.length) return
      inFooter.current = false
      const targetY = Math.round(sections[index].getBoundingClientRect().top + window.scrollY)
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      lockUntilArrival(targetY)
    }

    const snapToFooter = () => {
      inFooter.current = true
      const footer = document.getElementById('footer')
      const targetY = footer
        ? Math.round(footer.getBoundingClientRect().top + window.scrollY)
        : document.body.scrollHeight
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      window.dispatchEvent(new CustomEvent('app:clear-active-tab'))
      lockUntilArrival(targetY)
    }

    const snapFromFooterToLast = (sections: HTMLElement[]) => {
      inFooter.current = false
      const last = sections[sections.length - 1]
      const targetY = Math.round(last.getBoundingClientRect().top + window.scrollY)
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      window.dispatchEvent(new CustomEvent('app:snap-from-footer', { detail: { sectionId: last.id } }))
      lockUntilArrival(targetY)
    }

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768) return
      if (isScrolling.current) { e.preventDefault(); return }
      const sections = getSections()
      if (!sections.length) return

      if (inFooter.current) {
        e.preventDefault()
        if (e.deltaY < 0) snapFromFooterToLast(sections)
        return
      }

      const current = getCurrentIndex(sections)
      const delta   = e.deltaY > 0 ? 1 : -1
      const next    = current + delta

      if (next < 0) return

      if (next >= sections.length) {
        if (delta > 0) { e.preventDefault(); snapToFooter() }
        return
      }

      e.preventDefault()
      snapTo(next, sections)
    }

    let touchStartY = 0
    const handleTouchStart = (e: TouchEvent) => { touchStartY = e.touches[0].clientY }
    const handleTouchEnd   = (e: TouchEvent) => {
      if (window.innerWidth < 768) return
      if (isScrolling.current) return
      const delta = touchStartY - e.changedTouches[0].clientY
      if (Math.abs(delta) < 30) return
      const sections = getSections()
      if (!sections.length) return

      if (inFooter.current) {
        if (delta < 0) snapFromFooterToLast(sections)
        return
      }

      const current = getCurrentIndex(sections)
      const next    = delta > 0 ? current + 1 : current - 1
      if (next < 0) return
      if (next >= sections.length) { if (delta > 0) snapToFooter(); return }
      snapTo(next, sections)
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend',   handleTouchEnd,   { passive: true })
    return () => {
      window.removeEventListener('wheel',      handleWheel)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend',   handleTouchEnd)
    }
  }, [])

  return null
}
