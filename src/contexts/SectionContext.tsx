'use client'

import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from 'react'
import type { ScrollPhase } from '@/hooks/useScrollParallax'

export const SECTION_IDS = [
  'hero-section',
  'features-section',
  'audiences-section',
  'listings-section',
]

interface SectionContextValue {
  currentIndex: number
  goTo: (index: number) => void
  isTransitioning: boolean
}

const SectionContext = createContext<SectionContextValue>({
  currentIndex: 0,
  goTo: () => {},
  isTransitioning: false,
})

export function SectionProvider({ children }: { children: ReactNode }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const transitioningRef = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= SECTION_IDS.length) return
    if (transitioningRef.current) return
    transitioningRef.current = true
    setIsTransitioning(true)
    setCurrentIndex(index)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      transitioningRef.current = false
      setIsTransitioning(false)
    }, 900)
  }, [])

  return (
    <SectionContext.Provider value={{ currentIndex, goTo, isTransitioning }}>
      {children}
    </SectionContext.Provider>
  )
}

export function useSectionContext() {
  return useContext(SectionContext)
}

// Hook for sections to use instead of useScrollParallax
export function useActivePhase(isActive: boolean): ScrollPhase {
  const [phase, setPhase] = useState<ScrollPhase>('below')

  useEffect(() => {
    if (isActive) {
      const t = setTimeout(() => setPhase('visible'), 120)
      return () => clearTimeout(t)
    } else {
      setPhase('below')
    }
  }, [isActive])

  return phase
}
